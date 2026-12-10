# One Valkey website deck

Slidev deck (Valkey brand) on consolidating the Valkey sites into one valkey.io. Screenshots in `public/shots/` come from the mockup build.

```sh
npm install
npm run dev
```

## Parts

- `components/MergeSites.vue`, `ImportFlow.vue`, `RedirectMap.vue`: d3 animations (d3-selection, d3-transition). MergeSites and RedirectMap follow the click count; ImportFlow loops. Reduced motion shows the final state.
- `components/Clip.vue`: looping muted clip that plays only while its slide is shown.
- `public/clips/*.mp4`: cut from the rrweb walkthrough video by `scripts/make-clips.sh` (run `walkthrough/run.sh` first). They are the pixel video of the rrweb-driven tour, not the rrweb replay itself.

## Media is not in git

The deck source (`slides.md`, `style.css`, `components/`, `public/brand/`) is in git. The clips (`public/clips/`) and screenshots (`public/shots/`) are generated and git-ignored. Without them the slides show broken media but the deck still builds.

```sh
slides/make-media.sh   # build the site, record the walkthrough, take screenshots, cut clips
```
