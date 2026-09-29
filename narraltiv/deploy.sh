#!/bin/bash
# Deploy the prebuilt narraltiv patch set to the demo server.
# Needs: client/dist and server/dist built (pnpm run build / build:server),
# and narraltiv/.env with DEPLOY_HOST and DEPLOY_URL (see .env.example).
set -euo pipefail
cd "$(dirname "$0")/.."
TAG="${1:?usage: deploy.sh <tag, e.g. nt4>}"
# shellcheck disable=SC1091
source narraltiv/.env
HOST="${DEPLOY_HOST:?DEPLOY_HOST missing in narraltiv/.env}"
URL="${DEPLOY_URL:?DEPLOY_URL missing in narraltiv/.env}"
B=$(mktemp -d)
trap 'rm -rf "$B"' EXIT

# Client bundle, server build, schema and persisted queries always travel together.
mkdir -p "$B/server-src"
cp -R client/dist "$B/client-dist"
cp -R server/dist "$B/server-dist"
cp server/src/core/server/graph/schema/schema.graphql "$B/server-src/"
cp -R server/src/core/server/graph/persisted/__generated__ "$B/persisted"
cat > "$B/Dockerfile" <<'DOCKER'
# narraltiv: Coral 9.11.8 plus the narraltiv patch set (prebuilt JS only).
FROM coralproject/talk:9.11.8
USER root
RUN rm -rf /usr/src/app/client/dist /usr/src/app/server/dist
COPY client-dist /usr/src/app/client/dist
COPY server-dist /usr/src/app/server/dist
COPY persisted /usr/src/app/server/dist/core/server/graph/persisted/__generated__
COPY server-src/schema.graphql /usr/src/app/server/src/core/server/graph/schema/schema.graphql
USER node
DOCKER

rsync -az --delete "$B/" "$HOST:/srv/coral-demo/build/talk/"
ssh -o BatchMode=yes "$HOST" TAG="$TAG" URL="$URL" 'bash -s' <<'REMOTE'
set -euo pipefail
cd /srv/coral-demo
D=backup/$(date +%y%m%d-%H%M)
mkdir -p "$D"
docker exec coral-mongo mongodump --quiet --db coral --archive > "$D/coral.mongodump.archive"
cp docker-compose.yml "$D/"
docker build -q -t "narraltiv/talk:9.11.8-$TAG" build/talk >/dev/null
sed -i -E "s#image: narraltiv/talk:9\.11\.8-[a-z0-9-]+#image: narraltiv/talk:9.11.8-$TAG#" docker-compose.yml
docker compose up -d talk
for i in $(seq 1 40); do
  curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:5000/api/health | grep -q 200 && break
  sleep 2
done
echo "backup: $D"
grep "image: narraltiv/talk" docker-compose.yml
curl -s -o /dev/null -w "health %{http_code}\n" "$URL/api/health"
REMOTE
