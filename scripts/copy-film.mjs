// Copies the rendered demo film into public/media/ before the site build, so the
// MP4 stays out of git. Render it with video/make.sh. Without a render this does
// nothing, and /video/ says the film is not part of the build.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const src = path.join(root, 'video', 'renders', 'one-valkey.mp4');
const outDir = path.join(root, 'public', 'media');
const out = path.join(outDir, 'one-valkey.mp4');

if (!fs.existsSync(src)) {
  if (!fs.existsSync(out)) console.log('copy-film: no render at video/renders/one-valkey.mp4 (run video/make.sh); /video/ will show a note instead of the film');
  process.exit(0);
}
fs.mkdirSync(outDir, { recursive: true });
fs.copyFileSync(src, out);
const poster = spawnSync('ffmpeg', ['-loglevel', 'error', '-y', '-ss', '14.5', '-i', src, '-frames:v', '1', '-vf', 'scale=1280:-1', '-q:v', '4', path.join(outDir, 'one-valkey-poster.jpg')]);
console.log(`copy-film: ${path.relative(root, out)} (${(fs.statSync(out).size / 1e6).toFixed(1)} MB)${poster.status === 0 ? ' and its poster' : ', no poster (ffmpeg missing)'}`);
