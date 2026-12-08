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
