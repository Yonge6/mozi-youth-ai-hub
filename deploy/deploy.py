#!/usr/bin/env python3
"""把 dist/ 发布到 https://moziai.wonderelian.com。
先 npm run build（含文字检查），提交改动，再运行：python3 deploy/deploy.py
dist 打成临时私密 Gist，阿里云控制台命令助手（ego 浏览器里登录“深圳三慢科技”账号）让服务器下载、核对、切换，发完删 Gist；
最后从公网逐个读回文件和本机对比，不一致就换回上一版。"""
import base64, gzip, hashlib, io, json, os, shutil, subprocess, sys, tarfile, tempfile, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
RUN = '/Users/wdm0003/Game/wonderelian-main/deploy/console/run.py'
SITE = 'https://moziai.wonderelian.com'
def sh(*a, **k): return subprocess.run(a, check=True, capture_output=True, text=True, **k).stdout.strip()
def one_line(script, *args):
    packed = base64.b64encode(gzip.compress(open(os.path.join(HERE, script), 'rb').read(), mtime=0)).decode()
    return f"printf %s '{packed}' | base64 -d | gunzip | bash -s -- " + ' '.join(f"'{a}'" for a in args)
def console(prefix, line, to):
    with tempfile.TemporaryDirectory() as t:
        f = os.path.join(t, 'cmd.sh'); open(f, 'w').write(line)
        r = subprocess.run([sys.executable, RUN, prefix, f, str(to)], capture_output=True, text=True)
    print(r.stdout); print(r.stderr, file=sys.stderr); return r.returncode == 0
if sh('git', 'status', '--porcelain', cwd=ROOT): sys.exit('有没提交的改动，先提交再发布（版本名用提交号）。')
name = sh('git', 'rev-parse', '--short=7', 'HEAD', cwd=ROOT)
subprocess.run(['npm', 'run', 'build'], cwd=ROOT, check=True)
DIST = os.path.join(tempfile.mkdtemp(prefix='moziai-'), 'dist'); shutil.copytree(os.path.join(ROOT, 'dist'), DIST)
files = sorted(os.path.relpath(os.path.join(d, f), DIST) for d, _, fs in os.walk(DIST) for f in fs)
manifest = ''.join(f"{hashlib.sha256(open(os.path.join(DIST, f), 'rb').read()).hexdigest()}  ./{f}\n" for f in files)
buf = io.BytesIO()
with tarfile.open(fileobj=buf, mode='w:gz') as t:
    for f in files: t.add(os.path.join(DIST, f), arcname=f)
    m = manifest.encode(); ti = tarfile.TarInfo('manifest.sha256'); ti.size = len(m); ti.mode = 0o644; t.addfile(ti, io.BytesIO(m))
tgz = buf.getvalue(); sha = hashlib.sha256(tgz).hexdigest()
with tempfile.TemporaryDirectory() as tmp:
    b64 = os.path.join(tmp, 'moziai-bundle.b64'); open(b64, 'w').write(base64.b64encode(tgz).decode())
    gid = sh('gh', 'gist', 'create', b64, '-d', 'temporary deploy bundle').rstrip('/').split('/')[-1]
    try:
        raw = next(iter(json.loads(sh('gh', 'api', f'gists/{gid}'))['files'].values()))['raw_url']
        ok = console('moziai-release', one_line('server-release.sh', raw, sha, name), 300)
    finally:
        gone = subprocess.run(['gh', 'gist', 'delete', gid, '--yes'], capture_output=True)
        print('临时 Gist 已删除' if gone.returncode == 0 else f'临时 Gist 删除失败：{gid}')
if not ok: sys.exit('服务器发布没成功（脚本会自动换回上一版），见上面的输出。')
bad = []
for f in files:
    try:
        req = urllib.request.Request(f'{SITE}/{f}?v={name}', headers={'User-Agent': 'Mozilla/5.0', 'Accept-Encoding': 'identity'})
        if urllib.request.urlopen(req, timeout=30).read() != open(os.path.join(DIST, f), 'rb').read(): bad.append(f)
    except Exception as e: bad.append(f'{f}（{e}）')
print(f'公网读回：{len(files) - len(bad)}/{len(files)} 个文件和本机一致' + ('' if not bad else '；不一致：' + '、'.join(bad)))
if bad:
    rb = console('moziai-rollback', one_line('server-rollback.sh', name), 60)
    sys.exit('公网读回不一致，' + ('已换回上一版。' if rb else '换回也失败了，请人工检查。'))
