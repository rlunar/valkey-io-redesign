#!/usr/bin/env bash
# Reproduces the demo film end to end: build the site, record the 1080p footage with the
# walkthrough's film track, render with HyperFrames, and copy the MP4 into the site.
# Needs: pnpm, gum, ffmpeg, Google Chrome, Node from valkey.io/.nvmrc. About 4 minutes.
set -euo pipefail
cd "$(dirname "$0")/.."
command -v gum >/dev/null || { echo "gum is required"; exit 1; }

# Chrome must not inherit Node's library path (a Node from mise/nvm can shadow libstdc++).
wrap=$(mktemp -d)/chrome
printf '#!/usr/bin/env bash\nunset LD_LIBRARY_PATH LD_PRELOAD\nexec %s "$@"\n' "$(command -v google-chrome || command -v chromium)" > "$wrap"
chmod +x "$wrap"
export HYPERFRAMES_BROWSER_PATH=$wrap CHROME=$wrap

gum spin --title "Build the site" --show-error -- pnpm build
gum spin --title "Record the 1080p footage" --show-error -- walkthrough/run.sh --track film --out out-film
mkdir -p video/assets/footage video/renders
cp walkthrough/out-film/film/video.mp4 video/assets/footage/film.mp4
gum log -l info "Footage copied. If the shots look off, check the data-media-start offsets against walkthrough/out-film/film/chapters.json."

(cd video && gum spin --title "Render the film" --show-error -- npm run render -- -o renders/one-valkey.mp4)
node scripts/copy-film.mjs
gum log -l info "Done: video/renders/one-valkey.mp4. Run pnpm build to put it on /video/."
