# Review: One Valkey guided demo

Built: storyline A's opening (six tabs, one C# question) with C's ending (type on the beat). Not built: B ("Six sites collapse"), kept in `STORYLINES.md`.

## Creative calls
- The old sites are drawn stand-ins labelled by domain; the new site is always real footage recorded at 1080p by `walkthrough/record.mjs --track film`.
- World 1 and 2 share one browser window, so the merge is the tabs collapsing plus a colour flood.
- Titles sit in the bottom band for both worlds so the window can stay at 75% of the frame width.
- The ending runs on a 120 BPM grid (15 frames a beat). With no music, the cuts are the rhythm.

## Measured
- `check`: no errors. Warnings kept: `film_silent` (no music source: HeyGen is not signed in here), `text_below_floor` for the tab text of the drawn old sites (texture, 28 px after the last change; one 24 px "Valkey" label reported for 4 s that I could not locate).
- Rendered MP4: 90 s, 2700 frames, H.264, 11 MB. Frames at 3, 9, 22, 33, 50, 57, 73, 80 s checked by eye.

## Not checked
- Sound: there is none. To add a bed, give HyperFrames a track (`<audio id=... data-volume=...>`) or sign in to HeyGen for catalog music.
- Phone-width sheet and `snapshot --review` strips were not read in full.
- Dev machine only: a render on another machine needs the footage file (see README).

## Weakest shot
Shot 7b ("See how it works"): the deep-dive footage at 2x speed is a wall of small text. With more time: crop to the diagram and punch in.

## Spec drift
- Shot times moved to the footage lengths (S5 12.1 s, S6 6.7 s, ending starts at 68.8 s, total 90 s).
- The window stays 1440 px wide in both worlds (the spec's shrink-to-86% idea was dropped to keep it above 75% width).
- The punch-ins use `fromTo(..., immediateRender: false)` on the footage; `to()` on the wrapper did not seek correctly in the snapshot tool.
