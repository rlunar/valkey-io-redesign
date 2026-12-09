# SPEC: "One Valkey" guided demo of the valkey.io mockup

Storyline: A's opening (six tabs, one C# question) with C's ending (type on the beat).

GOAL:    A developer who has hunted across six Valkey sites sees one site answer "How do I connect to Valkey from C#?" in four clicks, then leaves with five words: Docs. Commands. Clients. Blog. Meetups. One site.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps, MP4, no voiceover. Length 92 s (limit 120 s).
TIME:    92 s x 30 = 2760 frames. Ending runs on a 120 BPM grid: 15 frames per beat, 60 per bar, starting at 2130 (t = 71 s). Beat n lands at 2130 + round(n * 15).

## LOOK

Three worlds, each entered through an object on screen. The brand is Valkey's own (`valkey-brand`), so its purple/blue gradient is the brand's material, not a default.

- World 1, "the old way" (0 to 12.5 s): ground flat #D3DDE7 (Misty Ice), 3% fibre-free flat, no gradient. One browser window, 1500 x 860 px at (210, 80), white, 1 px #B6C3D1 border, radius 14 px, shadow 0 28 60 rgba(26,32,38,.20). Ink #1A2026. Six tabs, each with its own header colour and its own search box: valkey.io #6983FF, valkey-doc #E0A2AF, glide.valkey.io #BCB5E7, valkey-admin.valkey.io #30176E, spring.valkey.io #642637, planet.valkey.io #6983FF. These are drawn stand-ins and are labelled by domain only; they are not copies of the live sites.
- World 2, "one Valkey" (12.5 to 71 s): the ground floods to the brand gradient `linear-gradient(135deg, #1A2026 0%, #30176E 58%, #6983FF 100%)` in 0.4 s `power2.inOut`. The same browser window stays the carrier and grows to 1480 x 832 content (16:9 footage) at (220, 60). Footage is real, recorded at 1920 x 1080 by `walkthrough/record.mjs --track film`.
- World 3, "type on the beat" (71 to 84 s): flat colour fields, one per word, no gradient: Docs #30176E, Commands #6983FF, Clients #E0A2AF, Blog #BCB5E7, Meetups #1A2026, One site. #30176E. Ink on #E0A2AF and #BCB5E7 is #1A2026, ink on the others #FFFDFA. Footage in a 1040 x 585 frame at the right, 80 px from the right edge, vertically centred, radius 14 px, shadow 0 24 60 rgba(0,0,0,.28).
- End card (84 to 92 s): #FFFDFA ground, the Valkey horizontal colour logo at 520 px wide (27% of the frame), carried in by the colour-flood wipe from the last field.
- Type: display Play Bold (brand), title 76 px (7% of frame height) with -1% tracking; kinetic words 260 px (24% of height), tracking -2%; UI text and small captions Inter 600 at 34 px (>= 28 px floor); code Cascadia Code 30 px. Accent #6983FF on one word per title.
- Cursor: drawn, black arrow with white outline, 56 px tall (5% of frame), enters from off-screen; in footage the walkthrough cursor is 22 px and is hidden by the film's own cursor overlay only where a punch-in makes it small.

## OBJECTS

- Browser window: top bar 64 px #EEF1F4, three 14 px dots, tab strip with real domain text at Inter 600 26 px, address bar rect (radius 10, not a pill) showing the path.
- Tab: 250 x 52 px, own colour dot, domain, a close mark.
- The old sites' search box: white input with 1 px border, magnifier, the typed query, then the line "No results" in #642637.
- Cursor and click: the cursor presses 6 px down on click; the click causes the next thing on the same frame. No click rings.

## MOTION

- Arrivals: `expo.out` 0.5 to 0.7 s. Camera and colour: `power2.inOut` 0.4 to 0.6 s. Exits and zoom-throughs: `power3.in`, 40 to 50% shorter than the entrance.
- Titles land per word: blur 6 px to 0 and opacity 0 to 1 in 4 frames, words 2 frames apart, no translate; then dead still until their exit (blur-out, 5 frames).
- Springs only on position and scale: damping 0.7 on the tab drop; none on opacity.
- Punch-ins: scale 1 to 1.55 on the footage wrapper in 16 frames `power2.inOut`, held while the UI acts, back out in 12 frames. Never on the timed `<video>`.
- Transitions (five kinds, each caused by something on screen): tabs collapse into one tab (morph), ground colour flood, blur swap between footage shots on one stage, hard cut on the beat inside the ending, iris from the end card's click... see SHOTS.

## SHOTS

Frames at 30 fps. Hand-off column names the object that opens the next shot.

| # | Frames | Seconds | Hero move | The viewer reads | Sound | Hand-off |
|---|---|---|---|---|---|---|
| 1 | 0 to 195 | 0 to 6.5 | The cursor drifts over six tabs; the title "How do I connect to Valkey from C#?" blurs in per word at frame 6 and lands by 36 | Six sites, one question | near silence, paper-room tone | the cursor clicks tab 4 |
| 2 | 195 to 375 | 6.5 to 12.5 | The cursor clicks three tabs; each page shows its own header and its own search box; typed "C#" gives "No results" three times; title "Six sites. Six searches." at 255 | Each site has its own search; none answers | three soft key ticks, three muted taps | the six tabs slide together |
| 3 | 375 to 555 | 12.5 to 18.5 | The six tabs collapse into one tab "Valkey"; the ground floods to the brand gradient (375 to 387); the window page becomes the real home footage; title "One Valkey." at 417 | One site replaces six | the bed gains one layer; a single low swell | footage plays on |
| 4 | 555 to 810 | 18.5 to 27 | Search opens (Ctrl+K), the query "connect with glide" is typed, the post is the top result, Enter; punch-in on the search box | Search finds the sample | key ticks on typing, one click on Enter | the page becomes the post |
| 5 | 810 to 1200 | 27 to 40 | The post's code tabs: the cursor clicks C#, the install line `dotnet add package Valkey.Glide` appears, then the C# program; punch-in on the code | The C# sample, in the post | click on the tab | the address bar changes |
| 6 | 1200 to 1440 | 40 to 48 | Get started: four steps, then the Docker line `valkey/valkey:9-alpine`; punch-in on the Docker command | The next step is a command | click | blur swap |
| 7 | 1440 to 1980 | 48 to 66 | Three 6-second footage cuts with a verb title each: "Look it up." (commands filter, set page), "See how it works." (queue diagram, deep dive), "Meet the projects." (projects hub, GLIDE) | The site is more than one page | tick per title | the window pulls back |
| 8 | 1980 to 2130 | 66 to 71 | The browser window shrinks and slides left while the real home page scrolls; the ground colour floods to #30176E | Everything is in one place | riser (once) | the window becomes the first word's field |
| 9 | 2130 to 2520 | 71 to 84 | Five words, one every 2 s (4 beats): word enters on the downbeat as per-word blur-in (4 frames), the footage frame cuts in on beat 2 (hard cut), colour field changes on the bar; "One site." stacks all five words at 130 px, then the last four words exit, leaving "One site." at 300 px | Docs. Commands. Clients. Blog. Meetups. One site. | pulse; word hits on beats | colour flood to white |
| 10 | 2520 to 2760 | 84 to 92 | The logo is carried in: the cursor clicks the Valkey icon, a fill rises through it, the wordmark wipes in beside it; below: "Design mockup" in Inter 34 px, held from frame 2640 to the end | The brand, and the honest label | one impact | hold 3 s |

Footage pairs (from `walkthrough/out-film/film/chapters.json`): shot 4 `film-search`, 5 `film-csharp`, 6 `film-start`, 7 `film-commands`, `film-learn`, `film-projects`, 8 `film-home`, 9 `film-commands` (Docs: set page; Commands: filter), `film-clients` (Clients), `film-csharp` (Blog), `film-map` (Meetups).

## SOUND

Music bed from the catalog if a source is available (feel: quiet pulse that opens up at shot 3 and runs a clear 120 BPM from shot 9; no vocals). Without a source the film is delivered silent and the delivery note says how to add one. Effects only where the table above names them; two takes of each sound, rotated. No synthesised tones.

## BANNED

Everything in the default list, plus for this film:
- a small browser window floating in the middle of an empty ground (the window fills at least 75% of frame width in every shot);
- purple gradients outside World 2 and the end of shot 8 (the type world uses flat fields);
- the logo docked in a corner, or shown small before the end card;
- three cards in a row; a title over a dimmed screenshot;
- fake product UI for the new site: it is always the real footage; only the old sites are drawn;
- invented numbers: any figure shown is "6 sites", "7 languages", "10 meetup groups", "498 commands" from the mockup;
- "unlock", "seamless", "supercharge", "in seconds";
- click rings, breathing loops, titles that keep moving after they land.

## QA

Frames to check, and what each must show:
- 0: the six tabs and the question already on screen (never empty).
- 150: the cursor on tab 4, title still.
- 330: "No results" visible in three tabs' remembered state or the third tab, title "Six sites. Six searches." readable.
- 400: mid colour flood, no gap between the old and new ground.
- 700: the search dialog with the query and the top result "Connect to Valkey ...".
- 1000: the C# program, text >= 28 px after the punch-in.
- 1300: the Docker command with `valkey/valkey:9-alpine`.
- 1700, 1850: the verb titles readable over the footage.
- 2000: window pulling back, home page legible.
- 2130, 2190, 2250, 2310, 2370: one word each, field colour correct, footage cut on beat 2.
- 2460: "One site." alone.
- 2700: logo at 27% width, "Design mockup" readable.
- Phone width (360 px) sheet: every title still readable.
