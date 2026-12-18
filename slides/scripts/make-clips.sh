#!/usr/bin/env bash
# Cut short clips from the rrweb walkthrough video (walkthrough/out/desktop) into public/clips.
# Run walkthrough/run.sh first. Usage: scripts/make-clips.sh [max-seconds]
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=../walkthrough/out/desktop
MAX=${1:-12}
# id or id:max-seconds
CLIPS=(home-caching navigation search theme languages get-started get-started-steps:20 tutorials use-cases deep-dive commands command-page topology clients projects blog blog-languages:24 meetup-map topics:12 glossary cli releases events brand about-site agents)
[[ -f $SRC/video.mp4 ]] || { gum log -l error "no $SRC/video.mp4: run walkthrough/run.sh"; exit 1; }
mkdir -p public/clips
for spec in "${CLIPS[@]}"; do
  id=${spec%%:*}; max=$MAX; [[ $spec == *:* ]] && max=${spec##*:}
  start=$(jq -r --arg id "$id" '.[]|select(.id==$id)|.videoMs' "$SRC/chapters.json")
  next=$(jq -r --arg id "$id" '[.[].videoMs] as $m | (map(.id)|index($id)) as $i | $m[$i+1] // empty' "$SRC/chapters.json")
  [[ -n $start ]] || { gum log -l error "chapter $id not found"; exit 1; }
  len=$max
  if [[ -n $next ]]; then len=$(awk -v s="$start" -v n="$next" -v m="$max" 'BEGIN{d=(n-s)/1000; print (d<m)?d:m}'); fi
  gum spin --title "clip $id (${len}s)" -- ffmpeg -loglevel error -y -ss "$(awk -v s="$start" 'BEGIN{print s/1000}')" -t "$len" \
    -i "$SRC/video.mp4" -an -vf "scale=960:-2,fps=24" -c:v libx264 -crf 31 -preset slow -movflags +faststart "public/clips/$id.mp4"
done
du -sh public/clips
