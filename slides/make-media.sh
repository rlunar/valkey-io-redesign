#!/usr/bin/env bash
# Regenerates the deck's media, which is not in git: the clips (cut from the rrweb walkthrough
# video) and the screenshots (taken from the built site). The Slidev source is in git.
# Needs: pnpm, gum, ffmpeg, jq, Google Chrome. Usage: slides/make-media.sh
set -euo pipefail
cd "$(dirname "$0")/.."
command -v gum >/dev/null || { echo "gum is required"; exit 1; }

# Chrome must not inherit Node's library path (a Node from mise/nvm can shadow libstdc++).
wrap=$(mktemp -d)/chrome
printf '#!/usr/bin/env bash\nunset LD_LIBRARY_PATH LD_PRELOAD\nexec %s "$@"\n' "$(command -v google-chrome || command -v chromium)" > "$wrap"
chmod +x "$wrap"
export CHROME=$wrap

gum spin --title "Build the site" --show-error -- pnpm build
gum spin --title "Record the desktop walkthrough" --show-error -- walkthrough/run.sh --track desktop
gum spin --title "Screenshots" --show-error -- node slides/scripts/make-shots.mjs
slides/scripts/make-clips.sh
gum log -l info "Media ready in slides/public/clips and slides/public/shots. Run pnpm build to put the deck in dist/presentation."
