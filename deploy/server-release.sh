#!/bin/bash
# 在 wonderelian.com 共用服务器上发布 moziai.wonderelian.com（儿童与青少年 AI 课程导航）。
# 由阿里云控制台命令助手运行：server-release.sh <包的网址> <包的 sha256> <版本名>
# 线上目录是 /srv/wonderelian/moziai.wonderelian.com；旧版备份成 .moziai-before-<版本名>，核对不过自动换回。
set -euo pipefail
URL=${1:?}; SHA=${2:?}; NAME=${3:?}
[[ "$SHA" =~ ^[0-9a-f]{64}$ ]] || { echo "sha256 格式不对"; exit 1; }
[[ "$NAME" =~ ^[0-9a-f]{7,12}$ ]] || { echo "版本名格式不对"; exit 1; }
BASE=/srv/wonderelian; LIVE=$BASE/moziai.wonderelian.com; NEW=$BASE/.moziai-new-$NAME; OLD=$BASE/.moziai-before-$NAME
exec 9>$BASE/.moziai-deploy.lock; flock -w 120 9 || { echo "另一次发布正在进行"; exit 1; }
[ -e "$OLD" ] && { echo "备份目录已存在：$OLD，停止"; exit 1; }
TMP=$(mktemp -d); trap 'rm -rf "${TMP:?}" "${NEW:?}"' EXIT
curl -fsSL --retry 3 -m 180 "$URL" -o "$TMP/b.b64"
base64 -d "$TMP/b.b64" > "$TMP/b.tgz"
echo "$SHA  $TMP/b.tgz" | sha256sum -c - >/dev/null || { echo "包校验不通过"; exit 1; }
rm -rf "$NEW"; mkdir -p "$NEW"; tar xzf "$TMP/b.tgz" -C "$NEW"
( cd "$NEW" && sha256sum -c manifest.sha256 --quiet ) || { echo "文件核对不通过，线上没动"; exit 1; }
rm -f "$NEW/manifest.sha256"; chmod -R a+rX "$NEW"
echo "新版本 $(find "$NEW" -type f | wc -l) 个文件，全部核对通过"
mv "$LIVE" "$OLD" && mv "$NEW" "$LIVE"
check() { curl -fsS -m 15 --resolve moziai.wonderelian.com:443:127.0.0.1 "https://moziai.wonderelian.com/$1" -o "$TMP/r" && cmp -s "$TMP/r" "$LIVE/$1"; }
if check index.html && check llms.txt && check resource-counts.json; then
  echo "PREV=$OLD"; echo "已切到新版本 $NAME"; echo WONDER_DEPLOY_OK
else
  rm -rf "$LIVE"; mv "$OLD" "$LIVE"; echo "按访客方式核对不通过，已换回上一版"; exit 1
fi
