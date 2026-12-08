#!/usr/bin/env bash
# Record the valkey.io mockup walkthrough from scratch: install, build the
# site if needed, serve it on 127.0.0.1 only, run the tour, write out/.
#
# Usage: walkthrough/run.sh [--rebuild] [record.mjs options]
#   --rebuild            rebuild the site first (default: only when dist/ is missing)
#   --track desktop|mobile|all, --only chapter-id,..., --no-video, --headed
# Outputs (walkthrough/out/): replay/ (open with `npm run replay`), desktop/video.mp4,
# mobile/video.mp4, report.json. Needs Chrome, ffmpeg, gum, pnpm.
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SITE="$(cd "${HERE}/.." && pwd)"
PORT="${WT_PORT:-4398}"
HOST="127.0.0.1"
BASE="http://${HOST}:${PORT}"
REBUILD=false
OUT="out"
ARGS=()
PREV=""
for a in "$@"; do
  [[ "${a}" == "--rebuild" ]] && REBUILD=true || ARGS+=("${a}")
  [[ "${PREV}" == "--out" ]] && OUT="${a}"
  PREV="${a}"
done
PREVIEW_PID=""

if ! command -v gum >/dev/null; then
  if [[ "${CI:-}" == "true" ]]; then
    gum() { # plain-text stand-in for the subcommands used here
      local sub="$1"; shift
      case "${sub}" in
        style) local text=""; while (($#)); do case "$1" in --bold|--italic) ;; --*) shift ;; *) text="$1" ;; esac; shift; done; printf '%s\n' "${text}" ;;
        spin) while (($#)) && [[ "$1" != "--" ]]; do shift; done; shift; echo "::group::$*"; "$@"; local rc=$?; echo "::endgroup::"; return "${rc}" ;;
      esac
    }
  else
    echo "gum is required: brew install gum" >&2; exit 1
  fi
fi
step() { gum style --bold --foreground 212 "$1"; }
cleanup() { [[ -n "${PREVIEW_PID}" ]] && kill "${PREVIEW_PID}" 2>/dev/null || true; }
trap cleanup EXIT

# Node from the site's .nvmrc (mise can put an older Node first on PATH).
ensure_node() {
  local ok='const [a,b,c]=process.versions.node.split(".").map(Number); (a>22||(a===22&&(b>23||(b===23&&c>=4)))).toString()'
  if command -v node >/dev/null 2>&1 && [[ "$(node -p "${ok}")" == "true" ]]; then return 0; fi
  export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
  [[ -s "${NVM_DIR}/nvm.sh" ]] || { gum style --foreground 196 "Node >= 22.23.4 is required and nvm was not found." >&2; return 1; }
  set +u; . "${NVM_DIR}/nvm.sh" --no-use; nvm use "$(cat "${SITE}/.nvmrc")" >/dev/null 2>&1 || nvm install "$(cat "${SITE}/.nvmrc")" >/dev/null
  export PATH="$(dirname "$(nvm which "$(cat "${SITE}/.nvmrc")")"):${PATH}"; hash -r; set -u
}

step "1. Tools"
ensure_node
for t in ffmpeg pnpm; do command -v "${t}" >/dev/null || { gum style --foreground 196 "${t} is required" >&2; exit 1; }; done
if [[ ! -d "${HERE}/node_modules" ]]; then
  gum spin --spinner dot --title "Installing walkthrough dependencies" --show-output -- bash -c "cd '${HERE}' && npm ci --no-audit --no-fund"
fi
# Playwright's video recorder needs its own small ffmpeg build (one-time download into ~/.cache/ms-playwright).
if ! compgen -G "${PLAYWRIGHT_BROWSERS_PATH:-$HOME/.cache/ms-playwright}/ffmpeg-*" >/dev/null; then
  gum spin --spinner dot --title "Downloading Playwright's ffmpeg (once, 2 MB)" --show-output -- bash -c "cd '${HERE}' && npx --no-install playwright-core install ffmpeg"
fi

step "2. Site"
if [[ "${REBUILD}" == "true" || ! -d "${SITE}/dist" ]]; then
  gum spin --spinner dot --title "Building the site" --show-output -- bash -c "cd '${SITE}' && pnpm install --frozen-lockfile >/dev/null && pnpm build >/tmp/walkthrough-build.log 2>&1 || (tail -20 /tmp/walkthrough-build.log; exit 1)"
fi
if curl -sf -o /dev/null "${BASE}/"; then gum style --foreground 196 "Port ${PORT} is already in use (set WT_PORT)." >&2; exit 1; fi
(cd "${SITE}" && exec pnpm exec astro preview --host "${HOST}" --port "${PORT}" >/tmp/walkthrough-preview.log 2>&1) &
PREVIEW_PID=$!
for _ in $(seq 1 60); do curl -sf -o /dev/null "${BASE}/" && break; sleep 0.5; done
curl -sf -o /dev/null "${BASE}/" || { gum style --foreground 196 "The site did not start; see /tmp/walkthrough-preview.log" >&2; exit 1; }
if command -v ss >/dev/null && ss -ltn "sport = :${PORT}" | grep -q "0.0.0.0:${PORT}\|\*:${PORT}"; then
  gum style --foreground 196 "The preview server is listening on all interfaces; refusing to continue." >&2; exit 1
fi
gum style --foreground 245 "Serving ${BASE} (loopback only)"

step "3. Record"
cd "${HERE}"
node record.mjs --base "${BASE}" "${ARGS[@]+"${ARGS[@]}"}"

step "4. Done"
gum style "Replay:  cd walkthrough && npm run replay   (http://127.0.0.1:4410/, serves out/replay)"
for t in desktop mobile; do
  [[ -f "${OUT}/${t}/video.mp4" ]] && gum style "Video:   walkthrough/${OUT}/${t}/video.mp4 ($(du -h "${OUT}/${t}/video.mp4" | cut -f1))"
done
[[ -f "${OUT}/CHAPTERS.md" ]] && gum style "Chapters: walkthrough/${OUT}/CHAPTERS.md"
[[ -f "${OUT}/report.json" ]] && gum style "Report:  walkthrough/${OUT}/report.json"
exit 0
