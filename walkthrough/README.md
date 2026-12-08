# valkey.io mockup walkthrough

A scripted, reproducible tour of the whole mockup. One command builds the site if needed, serves it on `127.0.0.1`, drives it with Playwright, records the DOM with rrweb and the screen with Playwright's video, and writes:

| Output | What it is |
|---|---|
| `out/replay/` | An rrweb replay page: play, pause, scrub, speed 1x/2x/4x, a chapter list, desktop and phone tabs. Self-contained (the site files it needs are copied next to it). |
| `out/desktop/video.mp4`, `out/mobile/video.mp4` | The same tour as video (H.264, 1280x720 and 390x844) with on-screen captions and a visible cursor. |
| `out/CHAPTERS.md` | Table of contents with the time of each chapter in the video. |
| `out/report.json` | Features covered, pages visited, and sitemap pages the tour never opens. |

`out/` is git-ignored: regenerate it instead of committing media.

## Run it

```sh
walkthrough/run.sh                    # everything, about 7 minutes in real time
walkthrough/run.sh --only search,theme --track desktop --no-video   # a few chapters while editing
cd walkthrough && npm run replay      # then open http://127.0.0.1:4410/
```

Options: `--rebuild` (rebuild the site first), `--track desktop|mobile|all`, `--only id,id`, `--no-video`, `--headed` (watch it happen). A partial run (`--only`) overwrites `out/<track>/` and the replay, so use `--out out-dev` to keep a full recording.

Needs: Chrome (`CHROME=/path` to choose), `ffmpeg`, `gum`, `pnpm`, Node from the site's `.nvmrc`. The first run installs the npm packages here (`npm ci`) and downloads Playwright's small ffmpeg build (2 MB, into `~/.cache/ms-playwright`) that its video recorder needs. Playwright's browsers are not downloaded: it drives your installed Chrome.

## How it works

- `tour.mjs`: the tour as data. A chapter has steps; a step has a caption (`say`) and actions (`do`). Captions stay on screen long enough to read (1.2 s plus 0.3 s a word).
- `lib/driver.mjs`: the actions (`goto`, `click`, `hover`, `type`, `key`, `scroll`, `expectText`, `expectJs`, ...). The pointer glides like a hand, and every `expect*` waits for something real on the page and fails the run with the chapter, step and action when it does not appear. So the walkthrough is also an end-to-end test of the mockup.
- `lib/inject.mjs`: injected into every page: the rrweb recorder, the caption bar and the cursor. Events go to Node, so they survive page loads.
- `lib/replay.mjs`: builds `out/replay/`. The recorded origin is replaced by a copy of the images and fonts from `dist/`; the replay needs no site and no network.
- `features.mjs`: every feature the tour must show. `tour.test.mjs` (also run by the site's `pnpm test`) fails when a feature has no chapter, an action is unknown, or the tour opens a page that is not in `dist/`.
- Deterministic by construction: only the local site is reachable (everything else is blocked), fixed viewport, UTC, English, light theme, no real clock dependence. Timing-dependent animations are waited for, not slept through.

## Add or change a chapter

1. Add the feature to `features.mjs` if it is new.
2. Add a chapter to `tour.mjs` with `covers: ['feature-id']`.
3. `node --test tour.test.mjs`, then `walkthrough/run.sh --only your-chapter --track desktop --no-video --out out-dev` while iterating.

Pages the tour does not open are listed in `out/report.json` (`sitemap.sections`). Pages that exist once per item (commands, blog posts, authors) are visited by example.

## Known limits of the rrweb replay

rrweb records the DOM, not pixels: the search dialog shows as an open overlay without the browser's modal backdrop, and CSS `:hover` styles that are not also a class are not replayed. The video is the pixel-exact version; the replay is the one you can scrub and inspect.
