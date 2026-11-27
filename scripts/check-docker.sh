#!/usr/bin/env bash
# Task 4 check. Builds and starts your compose stack, then tests it.
# Run from the project root:  bash scripts/check-docker.sh
set -u
pass=0; fail=0
ok()  { echo "PASS  $1"; pass=$((pass+1)); }
bad() { echo "FAIL  $1"; fail=$((fail+1)); }

[ -f server/Dockerfile ] && ok "server/Dockerfile exists" || bad "server/Dockerfile exists"
for want in "FROM node:20-alpine" "npm ci" "prisma generate" "EXPOSE 3000" "CMD"; do
  grep -q "$want" server/Dockerfile 2>/dev/null && ok "Dockerfile has: $want" || bad "Dockerfile has: $want"
done
grep -qE "^\s*image:\s*postgres:15" docker-compose.yml && ok "compose has a postgres:15 db service" || bad "compose has a postgres:15 db service"
grep -q "/var/lib/postgresql/data" docker-compose.yml && ok "db service mounts the data folder" || bad "db service mounts the data folder"
grep -qE "^volumes:" docker-compose.yml && ok "named volume declared at the top level" || bad "named volume declared at the top level"

docker compose down -v >/dev/null 2>&1
if docker compose up --build -d >/tmp/compose-up.log 2>&1; then ok "docker compose up --build succeeds"; else bad "docker compose up --build succeeds"; tail -5 /tmp/compose-up.log; fi

up=0
for i in $(seq 1 40); do
  if [ "$(curl -s localhost:3000/health)" = '{"ok":true}' ]; then up=1; break; fi
  sleep 2
done
[ $up = 1 ] && ok "api answers /health on port 3000" || bad "api answers /health on port 3000"

curl -s "localhost:3000/events?limit=2" | grep -q "Intro to Robotics" && ok "api reads seeded events from the db container" || bad "api reads seeded events from the db container"
curl -s -o /dev/null -X POST localhost:3000/events -H 'Content-Type: application/json' -d '{"title":"Volume Check","capacity":5}'
docker compose down >/dev/null 2>&1
docker compose up -d >/dev/null 2>&1
for i in $(seq 1 40); do [ "$(curl -s localhost:3000/health)" = '{"ok":true}' ] && break; sleep 2; done
curl -s "localhost:3000/events?limit=20" | grep -q "Volume Check" && ok "data survives docker compose down and up (volume works)" || bad "data survives docker compose down and up (volume works)"
curl -s -o /dev/null -w "%{http_code}" localhost:8080/ | grep -q 200 && ok "client is served on port 8080" || bad "client is served on port 8080"

docker compose down -v >/dev/null 2>&1
echo; echo "passed $pass, failed $fail"
[ $fail = 0 ]
