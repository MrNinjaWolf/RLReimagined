#!/usr/bin/env bash
# Boot-tests the pack on a real NeoForge dedicated server.
#
#   tools/test-server.sh          # install/update server, sync mods, boot, stop, report
#   FRESH=1 tools/test-server.sh  # also delete the test world + generated configs first
#   TEST_CMDS=tools/smoke-tests.txt tools/test-server.sh
#                                 # after boot, run each line as a server console command
#                                 # (a line '@wait N' pauses N seconds)
#
# Server files live in ./server-test/ (git-ignored). Needs java 21, curl, packwiz.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PACK="$ROOT/pack"
SRV="$ROOT/server-test"
PORT="${PORT:-8089}"

NEO_VER="$(sed -n 's/^neoforge = "\(.*\)"/\1/p' "$PACK/pack.toml")"
mkdir -p "$SRV"
cd "$SRV"

if [[ "${FRESH:-0}" == "1" ]]; then
  echo ">> FRESH=1: removing world, configs and logs"
  rm -rf world config defaultconfigs kubejs logs crash-reports mods
fi

# 1. NeoForge server (reinstalled when the pack's NeoForge version changes)
if [[ "$(cat .neoforge-version 2>/dev/null)" != "$NEO_VER" ]]; then
  echo ">> Installing NeoForge $NEO_VER server"
  curl -sSfL -o neoforge-installer.jar \
    "https://maven.neoforged.net/releases/net/neoforged/neoforge/$NEO_VER/neoforge-$NEO_VER-installer.jar"
  java -jar neoforge-installer.jar --installServer . > installer.out 2>&1 \
    || { tail -20 installer.out; exit 1; }
  echo "$NEO_VER" > .neoforge-version
fi

# 2. packwiz installer (fetched directly; the bootstrap's self-update uses an API that may be blocked)
[[ -f packwiz-installer-bootstrap.jar ]] || curl -sSfL -o packwiz-installer-bootstrap.jar \
  https://github.com/packwiz/packwiz-installer-bootstrap/releases/latest/download/packwiz-installer-bootstrap.jar
[[ -f packwiz-installer.jar ]] || curl -sSfL -o packwiz-installer.jar \
  https://github.com/packwiz/packwiz-installer/releases/latest/download/packwiz-installer.jar

# 3. Serve the pack locally and sync server-side files
(cd "$PACK" && packwiz refresh > /dev/null)
(cd "$PACK" && exec packwiz serve --port "$PORT") > serve.log 2>&1 &
SERVE_PID=$!
trap 'kill $SERVE_PID 2>/dev/null || true' EXIT
for _ in $(seq 1 20); do curl -sf "http://localhost:$PORT/pack.toml" > /dev/null && break; sleep 0.5; done
echo ">> Syncing pack (server side)"
java -jar packwiz-installer-bootstrap.jar --bootstrap-no-update -g -s server \
  "http://localhost:$PORT/pack.toml" 2>&1 | grep -E "Finished|rror|Failed" || true

# 4. Boot, wait for "Done" (or a crash), then stop
echo "eula=true" > eula.txt
[[ -f server.properties ]] || printf 'online-mode=false\nlevel-seed=ashen\n' > server.properties
echo "-Xmx6G" > user_jvm_args.txt
rm -rf logs/latest.log crash-reports
echo ">> Booting server"
START=$(date +%s)
( for _ in $(seq 1 300); do
    grep -qE 'Done \([0-9.]+s\)!|Crash report|Failed to start|Missing or unsupported mandatory dependencies' \
      logs/latest.log 2>/dev/null && break
    sleep 2
  done
  if [[ -n "${TEST_CMDS:-}" ]] && grep -qE 'Done \([0-9.]+s\)!' logs/latest.log 2>/dev/null; then
    grep -vE '^\s*(#|$)' "$ROOT/$TEST_CMDS" | while IFS= read -r cmd; do
      if [[ "$cmd" == @wait* ]]; then sleep "${cmd#@wait }"; else echo "$cmd"; sleep 0.5; fi
    done
    sleep 3
  fi
  echo stop ) | timeout 900 ./run.sh nogui > boot.out 2>&1 || true

# 5. Report
echo
echo "================ RESULT ================"
if grep -qE 'Done \([0-9.]+s\)!' logs/latest.log 2>/dev/null; then
  echo "BOOT: OK  ($(grep -oE 'Done \([0-9.]+s\)' logs/latest.log)), wall time $(( $(date +%s) - START ))s"
else
  echo "BOOT: FAILED"; tail -40 boot.out
fi
echo "Mods: $(grep -oE 'Found [0-9]+ mod files with [0-9]+ mods' logs/debug.log 2>/dev/null | tail -1)"
echo "Errors (excluding known-harmless offline auth key):"
grep -E '/(ERROR|FATAL)\]' logs/latest.log 2>/dev/null | grep -v 'yggdrasil public key' | cut -c1-240 | head -30 || true
ls crash-reports 2>/dev/null && echo "!! crash reports present" || true
echo "KubeJS script problems:"
grep -hiE '\b(ERROR|WARN)\b' logs/kubejs/startup.log logs/kubejs/server.log 2>/dev/null | cut -c1-240 | head -30 || true
grep -hE 'Added [0-9]+ recipes|Removed [0-9]+ recipes|recipes in' logs/kubejs/server.log 2>/dev/null | tail -3 || true
if [[ -n "${TEST_CMDS:-}" ]]; then
  echo "Console output after boot:"
  sed -n '/Done (/,$p' logs/latest.log | grep -E 'MinecraftServer/\]|DedicatedServer/\]' | sed 's/^.*\]: //' | grep -vE 'Stopping|Saving|saved|ThreadedAnvil' | head -60
fi
