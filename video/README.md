# One Valkey: guided demo film

90 s, 1920x1080, 30 fps, silent. A HyperFrames project; `SPEC.md` is the brief, `STORYLINES.md` the alternatives, `REVIEW.md` the review notes.

The rendered MP4 and the recorded footage are not in git (`*.mp4` is ignored). Reproduce both with:

```sh
video/make.sh      # builds the site, records the footage, renders, copies to public/media/
```

The source offsets in `compositions/window.html` and `compositions/type.html` (`data-media-start`) match one recording; re-record and they may need adjusting (`walkthrough/out-film/film/chapters.json` lists where each chapter starts).

Render (Chrome must not inherit Node's `LD_LIBRARY_PATH`; `~/bin/chrome-clean` is a wrapper that unsets it):

```sh
HYPERFRAMES_BROWSER_PATH=~/bin/chrome-clean npx hyperframes render -o renders/one-valkey.mp4
```
