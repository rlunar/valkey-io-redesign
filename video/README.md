# One Valkey: guided demo film

90 s, 1920x1080, 30 fps, silent. A HyperFrames project; `SPEC.md` is the brief, `STORYLINES.md` the alternatives, `REVIEW.md` the review notes.

Footage is recorded from the mockup, so it is not in git (`*.mp4` is ignored):

```sh
# from valkey.io/ : build the site, then record the 1080p film track
pnpm build
walkthrough/run.sh --track film --out out-film
cp walkthrough/out-film/film/video.mp4 video/assets/footage/film.mp4
```

The source offsets in `compositions/window.html` and `compositions/type.html` (`data-media-start`) match one recording; re-record and they may need adjusting (`walkthrough/out-film/film/chapters.json` lists where each chapter starts).


Render (Chrome must not inherit Node's `LD_LIBRARY_PATH`; `~/bin/chrome-clean` is a wrapper that unsets it):

```sh
HYPERFRAMES_BROWSER_PATH=~/bin/chrome-clean npx hyperframes render -o renders/one-valkey.mp4
```
