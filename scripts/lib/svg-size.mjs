// Rule: no SVG in this project may be larger than 500 KB.
import fs from 'node:fs';
import path from 'node:path';

/** 500 KB. An SVG that big is almost always a raster image embedded as base64. */
export const MAX_BYTES = 500 * 1024;

const SKIP_DIRS = new Set(['node_modules', 'dist', '.astro', 'cdk.out', '.venv', '.git', 'shots']);

/** Recursively list SVG files under `root`, skipping build output and dependencies. */
export function* walkSvgs(root) {
  if (!fs.existsSync(root)) return;
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) yield* walkSvgs(path.join(root, entry.name));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.svg')) {
      yield path.join(root, entry.name);
    }
  }
}

/** Return [{ file, bytes }] for every SVG over `max` bytes, largest first. */
export function findOversizeSvgs(root, max = MAX_BYTES) {
  const out = [];
  for (const file of walkSvgs(root)) {
    const bytes = fs.statSync(file).size;
    if (bytes > max) out.push({ file, bytes });
  }
  return out.sort((a, b) => b.bytes - a.bytes);
}

export const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;

export const HINT =
  'SVGs must be 500 KB or smaller. If it embeds a base64 JPEG/PNG, downscale and recompress the raster ' +
  '(or export a WebP/AVIF next to the page and reference it); if it is real vector art, simplify it with svgo.';
