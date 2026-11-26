#!/usr/bin/env bash
# Build and smoke-test the valkey.io mockup locally. Binds to 127.0.0.1 only.
# Usage: scripts/test_mockup.sh [--shots]   (--shots saves screenshots to ./shots)
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PORT="${PORT:-4399}"
HOST="127.0.0.1"
BASE="http://${HOST}:${PORT}"
SHOTS=false
[[ "${1:-}" == "--shots" ]] && SHOTS=true
PREVIEW_PID=""
FAILS=0

command -v gum >/dev/null || { echo "gum is required: brew install gum" >&2; exit 1; }
cd "${ROOT}"

cleanup() { [[ -n "${PREVIEW_PID}" ]] && kill "${PREVIEW_PID}" 2>/dev/null || true; }
trap cleanup EXIT

ok()   { gum style --foreground 42  "  ✓ $1"; }
bad()  { gum style --foreground 196 "  ✗ $1"; FAILS=$((FAILS + 1)); }
warn() { gum style --foreground 214 "  ! $1"; }
step() { gum style --bold --foreground 212 "$1"; }

gum style --border rounded --border-foreground 212 --bold --foreground 212 \
  --padding "0 2" --margin "1 0" "valkey.io mockup test"

step "1. Tooling"
for c in node pnpm curl; do
  command -v "$c" >/dev/null && ok "$c found" || { bad "$c missing"; exit 1; }
done
if node -p 'const [a,b,c]=process.versions.node.split(".").map(Number); (a>22||(a===22&&(b>23||(b===23&&c>=4)))).toString()' | grep -q true; then
  ok "node $(node -v) (Astro 7 needs >= 22.23.4)"
else
  bad "node $(node -v) is too old. Try: nvm use 24"; exit 1
fi

step "2. Install and build"
gum spin --spinner dot --title "pnpm install" --show-output -- pnpm install --frozen-lockfile
gum spin --spinner dot --title "pnpm build" --show-output -- pnpm build
[[ -f dist/index.html ]] && ok "dist/index.html exists" || { bad "build produced no index.html"; exit 1; }

step "3. Built files"
for f in index.html commands/index.html commands/set/index.html topics/index.html \
         topics/persistence/index.html community/index.html 404.html sitemap-index.xml; do
  [[ -f "dist/${f}" ]] && ok "${f}" || bad "missing dist/${f}"
done
[[ -d dist/pagefind ]] && ok "search index (pagefind)" || bad "pagefind index missing"

step "4. Internal links in built pages"
missing=0
while IFS= read -r href; do
  path="${href%%[#?]*}"
  [[ -z "${path}" || "${path}" == "/" ]] && continue
  if [[ -e "dist${path}" || -e "dist${path%/}/index.html" ]]; then continue; fi
  warn "dangling (expected for unbuilt pages): ${path}"
  missing=$((missing + 1))
done < <(grep -rhoE 'href="/[^"]*"' dist --include=*.html | sed -E 's/href="//;s/"$//' | grep -vE '^/(_astro|pagefind)' | sort -u)
(( missing == 0 )) && ok "no dangling internal links" || warn "${missing} dangling link(s). Mockup stubs, not failures."

step "5. Serve locally (${BASE})"
if (echo > "/dev/tcp/${HOST}/${PORT}") 2>/dev/null; then
  bad "port ${PORT} already in use. Set PORT=... and retry"; exit 1
fi
pnpm exec astro preview --host "${HOST}" --port "${PORT}" >/tmp/valkey-io-preview.log 2>&1 &
PREVIEW_PID=$!
for _ in $(seq 1 30); do curl -fs -o /dev/null "${BASE}/" && break; sleep 0.5; done
curl -fs -o /dev/null "${BASE}/" && ok "preview server up" || { bad "server did not start (see /tmp/valkey-io-preview.log)"; exit 1; }
if command -v ss >/dev/null && ss -ltn "sport = :${PORT}" | grep -q "0.0.0.0:${PORT}\|\*:${PORT}"; then
  bad "server is listening on all interfaces"
else
  ok "listening on loopback only"
fi

step "6. Routes and content"
check() { # path, expected substring
  local code body
  code="$(curl -s -o /tmp/valkey-io-body -w '%{http_code}' "${BASE}$1")"
  if [[ "${code}" != "200" ]]; then bad "$1 returned ${code}"; return; fi
  if grep -q "$2" /tmp/valkey-io-body; then ok "$1 has \"$2\""; else bad "$1 missing \"$2\""; fi
}
check /                      "The datastore"
check /commands/             "Filter commands"
check /commands/set/         "Arguments"
check /commands/get/         "Returns the value"
check /commands/hset/        "HSET"
check /topics/               "Persistence"
check /topics/persistence/   "append-only"
check /topics/replication/   "replica"
check /community/            "Pick what fits your time"
code="$(curl -s -o /dev/null -w '%{http_code}' "${BASE}/does-not-exist/")"
[[ "${code}" == "404" ]] && ok "unknown URL returns 404" || bad "unknown URL returned ${code}"

step "7. Accessibility basics"
for p in / /commands/ /topics/ /community/; do
  curl -s "${BASE}${p}" >/tmp/valkey-io-body
  grep -q '<html lang=' /tmp/valkey-io-body && grep -q 'name="description"' /tmp/valkey-io-body \
    && ok "${p} has lang and description" || bad "${p} lacks lang or description"
  [[ "$(grep -o '<h1' /tmp/valkey-io-body | wc -l)" -eq 1 ]] && ok "${p} has one h1" || bad "${p} should have exactly one h1"
done

if ${SHOTS}; then
  step "8. Screenshots"
  chrome="$(command -v google-chrome || command -v chromium || true)"
  if [[ -z "${chrome}" ]]; then warn "no Chrome/Chromium found; skipped"; else
    mkdir -p shots
    for p in "" commands/ commands/set/ topics/ community/; do
      name="$(echo "home/${p}" | tr '/' '_')"
      "${chrome}" --headless --no-sandbox --disable-gpu --screenshot="shots/${name}.png" \
        --window-size=1280,2200 "${BASE}/${p}" >/dev/null 2>&1 && ok "shots/${name}.png"
    done
  fi
fi

echo
if (( FAILS == 0 )); then
  gum style --bold --foreground 42 "All checks passed."
else
  gum style --bold --foreground 196 "${FAILS} check(s) failed."; exit 1
fi
