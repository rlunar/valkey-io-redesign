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

if ! command -v gum >/dev/null; then
  if [[ "${CI:-}" == "true" ]]; then
    # CI runners have no gum: plain-text stand-in for the two subcommands used here.
    gum() {
      local sub="$1"; shift
      case "${sub}" in
        style)
          local text=""
          while (($#)); do
            case "$1" in
              --bold|--italic|--underline) ;;
              --*) shift ;;
              *) text="$1" ;;
            esac
            shift
          done
          printf '%s\n' "${text}" ;;
        spin)
          while (($#)) && [[ "$1" != "--" ]]; do shift; done
          shift; echo "::group::$*"; "$@"; local rc=$?; echo "::endgroup::"; return "${rc}" ;;
      esac
    }
  else
    echo "gum is required: brew install gum" >&2; exit 1
  fi
fi
cd "${ROOT}"
NODE_VERSION_FILE="${ROOT}/.nvmrc"

# Load the Node version from .nvmrc through nvm when the active Node is too old.
ensure_node() {
  local ok='const [a,b,c]=process.versions.node.split(".").map(Number); (a>22||(a===22&&(b>23||(b===23&&c>=4)))).toString()'
  if command -v node >/dev/null 2>&1 && [[ "$(node -p "${ok}")" == "true" ]]; then
    return 0
  fi
  export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
  if [[ ! -s "${NVM_DIR}/nvm.sh" ]]; then
    gum style --bold --foreground 196 "Node >= 22.23.4 is required and nvm was not found at ${NVM_DIR}." >&2
    return 1
  fi
  set +u
  # shellcheck disable=SC1091
  . "${NVM_DIR}/nvm.sh" --no-use
  if ! nvm use "$(cat "${NODE_VERSION_FILE}")" >/dev/null 2>&1; then
    gum spin --spinner dot --title "Installing Node $(cat "${NODE_VERSION_FILE}") with nvm" --show-output -- \
      bash -c ". '${NVM_DIR}/nvm.sh' --no-use && nvm install \"\$(cat '${NODE_VERSION_FILE}')\""
    nvm use "$(cat "${NODE_VERSION_FILE}")" >/dev/null
  fi
  # nvm leaves an earlier tool-manager Node (mise, etc.) first on PATH; put nvm's Node first.
  local node_path
  node_path="$(nvm which "$(cat "${NODE_VERSION_FILE}")" 2>/dev/null || true)"
  [[ -x "${node_path}" ]] && export PATH="$(dirname "${node_path}"):${PATH}"
  hash -r
  set -u
  [[ "$(node -p "${ok}")" == "true" ]] || { gum style --bold --foreground 196 "Node $(node -v) at $(command -v node) is still too old (nvm which: ${node_path:-none}, NVM_DIR=${NVM_DIR})." >&2; return 1; }
  gum style --foreground 245 "Using Node $(node -v) via nvm."
}

cleanup() { [[ -n "${PREVIEW_PID}" ]] && kill "${PREVIEW_PID}" 2>/dev/null || true; }
trap cleanup EXIT

ok()   { gum style --foreground 42  "  ✓ $1"; }
bad()  { gum style --foreground 196 "  ✗ $1"; FAILS=$((FAILS + 1)); }
warn() { gum style --foreground 214 "  ! $1"; }
step() { gum style --bold --foreground 212 "$1"; }

gum style --border rounded --border-foreground 212 --bold --foreground 212 \
  --padding "0 2" --margin "1 0" "valkey.io mockup test"

step "1. Tooling"
ensure_node
for c in node pnpm curl; do
  command -v "$c" >/dev/null && ok "$c found" || { bad "$c missing"; exit 1; }
done
if node -p 'const [a,b,c]=process.versions.node.split(".").map(Number); (a>22||(a===22&&(b>23||(b===23&&c>=4)))).toString()' | grep -q true; then
  ok "node $(node -v) (Astro 7 needs >= 22.23.4)"
else
  bad "node $(node -v) is too old. Try: nvm use 24"; exit 1
fi

step "2. Install"
gum spin --spinner dot --title "pnpm install" --show-output -- pnpm install --frozen-lockfile
step "3. Unit tests"
if node --test scripts/search.test.ts scripts/import-content.test.mjs scripts/svg-size.test.mjs scripts/brand-icons.test.mjs >/tmp/valkey-io-unit.log 2>&1; then
  ok "unit tests: search ranking + command page generator ($(sed -n 's/^ℹ pass //p' /tmp/valkey-io-unit.log) passed)"
else
  bad "unit tests failed (see /tmp/valkey-io-unit.log)"
fi

step "3b. SVG size limit (500 KB)"
if svg_out="$(node scripts/check-svg-size.mjs 2>&1)"; then ok "${svg_out}"; else bad "SVG over the limit"; printf '%s\n' "${svg_out}" >&2; exit 1; fi

step "4. Build"
gum spin --spinner dot --title "pnpm build" --show-output -- pnpm build
[[ -f dist/index.html ]] && ok "dist/index.html exists" || { bad "build produced no index.html"; exit 1; }

step "5. Built files"
for f in index.html commands/index.html commands/set/index.html topics/index.html \
         topics/persistence/index.html community/index.html 404.html sitemap-index.xml; do
  [[ -f "dist/${f}" ]] && ok "${f}" || bad "missing dist/${f}"
done
[[ -s dist/search-index.json ]] && ok "search-index.json ($(node -p "require('./dist/search-index.json').length") docs)" || bad "search-index.json missing"

step "6. Internal links in built pages"
missing=0
while IFS= read -r href; do
  path="${href%%[#?]*}"
  [[ -z "${path}" || "${path}" == "/" ]] && continue
  if [[ -e "dist${path}" || -e "dist${path%/}/index.html" ]]; then continue; fi
  (( missing < 15 )) && warn "dangling: ${path}"
  missing=$((missing + 1))
done < <(grep -rhoE 'href="/[^"]*"' dist --include=*.html | sed -E 's/href="//;s/"$//' | grep -vE '^/(_astro|pagefind)' | sort -u)
(( missing == 0 )) && ok "no dangling internal links" || warn "${missing} dangling link target(s) (first 15 shown). Not failures yet."

step "7. Serve locally (${BASE})"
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

step "8. Routes and content"
check() { # path, expected substring
  local code body
  code="$(curl -s -o /tmp/valkey-io-body -w '%{http_code}' "${BASE}$1")"
  if [[ "${code}" != "200" ]]; then bad "$1 returned ${code}"; return; fi
  if grep -qF -- "$2" /tmp/valkey-io-body; then ok "$1 has \"$2\""; else bad "$1 missing \"$2\""; fi
}
check /                      "The datastore"
check /commands/             "Filter commands"
check /commands/set/         "IFEQ"
check /commands/get/         "History"
check /commands/hset/        "HSET"
check /topics/               "Persistence"
check /topics/               "What do you want to do?"
check /topics/               "linked from"
check /topics/               "New in recent releases"
check /topics/replication/     "since-badge"
check /                        "lfprojects-banner.svg"
check /commands/set/           "lfprojects-banner.svg"
check /topics/acl/             "Since Valkey 9.2"
check /download/releases/v9-2-1/ "Documented features new in 9.2"
check /topics/               "data-topic-filter"
check /topics/persistence/   "Append Only"
check /topics/replication/   "replica"
check /community/            "Ways to contribute"
check /blog/                  "Technical Deep Dive"
check /blog/category/how-to/  "How-to"
check /blog/connect-to-valkey-with-glide/ "code-tabs"
check /glide/                 "Valkey GLIDE"
check /valkey-admin/          "Valkey Admin"
check /spring/                "Spring Data Valkey"
check /planet/                "Planet Valkey"
check /commands/bf.add/       "Valkey Bloom"
check /commands/cluster-info/ "CLUSTER INFO"
check "/commands/?group=Stream" "XADD"
check /topics/cluster-tutorial/ "Cluster"
check /blog/new-hash-table/   "hashtable-structure.png"
check /projects/              "Projects"
check /presentation/       "One Valkey website"
check /video/              "One Valkey, in 96 seconds"
check /landing/               "page-table"
check /commands/phset/         "No valkey-doc page yet"
check /commands/set/           "edit/main/commands/set.md"
check /topics/faq/             "under review"
check /authors/kyledvs/        "Posts by Kyle Davis"
check /atom.xml                "<entry>"
check /blog/new-hash-table/    "About the author"
check /blog/                   "/assets/media/authors/kyledvs.jpg"
check /blog/valkey-9.2-release/ "About the authors"
check /blog/9.1-memory-efficiency/ "embstr_memory_after_9.1.svg"
check /blog/ValkeyConf2026/    "ValkeyConf"
check /blog/falkordb-6-2-graph-queries/ "/assets/media/authors/gkorland.png"
check /download/               "Binary artifacts"
check /download/releases/      "9.0.x"
check /download/releases/v9-0-1/ "valkey/valkey:9.0.1"
check /download/releases/      "Which versions get fixes"
check /download/releases/      "support-badge supported"
check /download/releases/v9-0-1/ "Newer patch available"
check /download/releases/v9-2-0-rc1/ "release candidate for testing"
check /download/releases/v9-2-1/ "Bug and security fixes until"
check /events/                 "events-data"
check /events/contributor-summit-2025/ "Contributor Summit"
check /events/valkeyconf-china-2026/ "What&#39;s New in Valkey 9.2"
check /clients/                "Feature definitions"
check /clients/                "data-catalog-root"
check /clients/                "pip install valkey-glide"
check /integrations/           "Queues &amp; background jobs"
check /assets/js/libraries.js  "LibrariesCatalog"
check /participants/           "About the organization"
check /leadership/             "Technical Steering Committee"
check /performance/            "perf-dashboard.valkey.io"
check /try-valkey/             "Load emulator"
check /connect/                "GitHub discussions"
check /code_of_conduct/        "Code of Conduct"
check /brand/                  "Written permission required"
check /brand/                  "trademarks@lfprojects.org"
check /brand/                  "Forbidden uses"
check /tldr/                   "What the mockup covers"
check /tldr/                   "Astro"
check /how-it-works/           "How this site is built"
check /designs/                "Light by default, dark on request"
check /designs/                "Structure borrowed, brand kept"
check /how-it-works/           "Which files become which pages"
check /how-it-works/           "scripts/import-content.mjs"
check /brand/logos/svg/valkey-icon-white.svg "<svg"
check /brand/icons/manifest.json "data-structures"
check /community/meetup-groups/ "Meetup"
check /community/scale-2026/   "SCaLE"
check /get-started/            "From zero to your first app"
check /es/                     "hecho para moverse"
check /zh-cn/                  "lang=\"zh-CN\""
check /pt-br/get-started/      "Do zero ao seu primeiro app"
check /de/get-started/         "Von null zur ersten App"
check /                        "hreflang=\"x-default\""
check /topics/acl/             "data-lang-picker"
check /get-started/run-valkey/ "PONG"
check /get-started/first-commands/ "EXISTS greeting user:1 jobs"
check /get-started/connect/    "Hello from Swift"
check /get-started/next-steps/ "Production checklist"
check /use-cases/              "What you can build with Valkey"
check /use-cases/queues/       "XREADGROUP GROUP workers w1"
check /use-cases/vector-search/ "valkey/valkey-bundle"
check /                        "What people build with Valkey"
check /glossary/               "Hash slot"
check /topics/replication/     "/glossary/#aof"
check /topics/cluster-tutorial/ "/glossary/#hash-slot"
check /cli/                    "valkey-cli quick reference"
check /cli/                    "cluster-use-empty-primaries"
check /cli/                    "/commands/acl-setuser/"
check /tutorials/              "Hands-on"
check /tutorials/rate-limiting/ "EXPIRE"
check /tutorials/sessions/     "HSET"
check /tutorials/job-queue/    "XREADGROUP"
check /search-index.json      "\"kind\":\"command\""
# Crawler and agent files (src/lib/agent-core.ts). Closed to crawlers unless ALLOW_CRAWLERS=true.
check /robots.txt             "Disallow: /"
check /                       'name="robots" content="noindex, nofollow"'
check /commands/set/          'name="robots" content="noindex, nofollow"'
check /llms.txt               "# Valkey"
check /llms.txt               "/commands.md"
check /commands.md            "[SET](/commands/set.md)"
check /commands/set.md        "Canonical: https://valkey.io/commands/set/"
check /commands/set.md        "CC BY-SA 4.0"
check /commands/bf.add.md     "# BF.ADD"
check /topics.md              "/topics/persistence.md"
check /topics/persistence.md  "# Persistence"
check /blog.md                "/blog/connect-to-valkey-with-glide.md"
check /blog/connect-to-valkey-with-glide.md "pip3 install valkey-glide"
check /blog/connect-to-valkey-with-glide.md "Python:"
check /api/index.json         "/api/commands.json"
check /api/commands.json      "\"markdown\": \"/commands/set.md\""
check /api/topics.json        "/topics/persistence.md"
check /api/blog.json          "\"category\""
check /commands/set/          'type="text/markdown" href="/commands/set.md"'
check /commands/set/          '"@type":"TechArticle"'
check /blog/connect-to-valkey-with-glide/ '"@type":"BlogPosting"'
check /                       '"@type":"WebSite"'
check /sitemap-0.xml          "<lastmod>"
# Topology diagrams (src/components/Topology.astro)
check /topics/replication/     'data-topology="replication"'
check /topics/sentinel/        'data-topology="sentinel"'
check /topics/cluster-tutorial/ 'slots 10923–16383'
check /use-cases/              'data-topology="standalone"'
check /use-cases/              'data-topology="cluster"'
check /community/meetup-groups/ '10 Valkey meetup groups'
check /community/meetup-groups/ 'valkey-india-blr'
check /community/meetup-groups/ 'valkey-india-hyd'
check /community/meetup-groups/ 'Charter and guidelines'
check /community/meetup-groups/ 'Introduction and Purpose'
check /learn/deep-dives/       'How Valkey works: follow one command'
check /learn/deep-dives/how-valkey-works/ 'data-deepdive="how-valkey-works"'
check /learn/deep-dives/how-valkey-works/ 'Every step in words'
check /learn/deep-dives/how-valkey-works/ '3600 1 300 100 60 10000'
check /                       'href="/learn/deep-dives/"'
check /                       'data-hero-terminal'
check /                       'ZADD scores 120 ann 95 bob 150 cy'
check /                       'data-topology="caching"'
check /                       'data-monitor-terminal'
check /                       '[0 127.0.0.1:51798] &quot;GET&quot; &quot;product:42&quot;'
for uc in caching sessions queues rate-limiting leaderboards messaging vector-search; do
  check "/use-cases/${uc}/" "data-topology=\"${uc}\""
done
for f in /commands/set.md /topics/persistence.md /blog/connect-to-valkey-with-glide.md; do
  curl -s "${BASE}${f}" >/tmp/valkey-io-body
  grep -qE '<(ul class|div class|p class|/?CodeTabs)' /tmp/valkey-io-body && bad "${f} still has page HTML or MDX" || ok "${f} is plain Markdown"
done
code="$(curl -s -o /dev/null -w '%{http_code}' "${BASE}/does-not-exist/")"
[[ "${code}" == "404" ]] && ok "unknown URL returns 404" || bad "unknown URL returned ${code}"

step "9. Accessibility basics"
for p in / /commands/ /topics/ /community/ /blog/ /blog/connect-to-valkey-with-glide/ /glide/ /valkey-admin/ /spring/ /planet/ /projects/; do
  curl -s "${BASE}${p}" >/tmp/valkey-io-body
  grep -q '<html lang=' /tmp/valkey-io-body && grep -q 'name="description"' /tmp/valkey-io-body \
    && ok "${p} has lang and description" || bad "${p} lacks lang or description"
  [[ "$(grep -o '<h1' /tmp/valkey-io-body | wc -l)" -eq 1 ]] && ok "${p} has one h1" || bad "${p} should have exactly one h1"
done

step "10. Mobile layout (360/390/768 px)"
if mobile_out="$(node scripts/check-mobile.mjs "${BASE}" 2>&1)"; then
  case "${mobile_out}" in SKIP*) warn "${mobile_out}" ;; *) ok "${mobile_out}" ;; esac
else
  bad "mobile layout problems:"; echo "${mobile_out}" | sed 's/^/      /'
fi

if ${SHOTS}; then
  step "11. Screenshots"
  chrome="$(command -v google-chrome || command -v chromium || true)"
  if [[ -z "${chrome}" ]]; then warn "no Chrome/Chromium found; skipped"; else
    mkdir -p shots
    for p in "" tutorials/ tutorials/rate-limiting/ commands/ commands/set/ topics/ community/ blog/ blog/connect-to-valkey-with-glide/ glide/ valkey-admin/ spring/ planet/ projects/; do
      name="$(echo "home/${p}" | tr '/' '_')"
      "${chrome}" --headless --no-sandbox --disable-gpu --screenshot="shots/${name}.png" \
        --virtual-time-budget=4000 --window-size=1280,2200 "${BASE}/${p}" >/dev/null 2>&1 && ok "shots/${name}.png"
    done
  fi
fi

echo
if (( FAILS == 0 )); then
  gum style --bold --foreground 42 "All checks passed."
else
  gum style --bold --foreground 196 "${FAILS} check(s) failed."; exit 1
fi
