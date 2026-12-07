#!/bin/bash
# 把 moziai 换回发布前的备份：server-rollback.sh <版本名>
set -euo pipefail
NAME=${1:?}; [[ "$NAME" =~ ^[0-9a-f]{7,12}$ ]] || exit 1
BASE=/srv/wonderelian; LIVE=$BASE/moziai.wonderelian.com; OLD=$BASE/.moziai-before-$NAME
exec 9>$BASE/.moziai-deploy.lock; flock -w 120 9
[ -d "$OLD" ] || { echo "没有备份 $OLD"; exit 1; }
mv "$LIVE" "$BASE/.moziai-bad-$NAME" && mv "$OLD" "$LIVE" && echo "已换回上一版" && echo WONDER_DEPLOY_OK
