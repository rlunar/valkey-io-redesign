// WCAG 2 contrast helpers for colors that come from data (for example GitHub language colors on
// /clients/), where a fixed text color cannot be chosen in CSS ahead of time.

const BLACK_DENIM = '#1A2026';
const PURE_WHITE = '#FFFFFF';

function luminance(hex: string): number {
  const [r, g, b] = hex.replace('#', '').match(/../g)!.map((x) => parseInt(x, 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two #RRGGBB colors (1 to 21). */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}


function mix(hex: string, toward: string, t: number): string {
  const a = hex.replace('#', '').match(/../g)!.map((x) => parseInt(x, 16));
  const b = toward.replace('#', '').match(/../g)!.map((x) => parseInt(x, 16));
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

/** Badge colors for a data-driven background: the better text color, and the background nudged
 *  (darker under white text, lighter under BlackDenim) in 5% steps until the text reaches 4.5:1. */
export function badgeColors(bg: string): { bg: string; fg: string } {
  if (!/^#[0-9a-f]{6}$/i.test(bg)) return { bg, fg: 'var(--valkey-pure-white)' };
  const dark = contrastRatio(bg, BLACK_DENIM) > contrastRatio(bg, PURE_WHITE);
  const text = dark ? BLACK_DENIM : PURE_WHITE;
  const away = dark ? PURE_WHITE : '#000000';
  let out = bg;
  for (let step = 1; contrastRatio(out, text) < 4.5 && step <= 20; step++) out = mix(bg, away, step * 0.05);
  return { bg: out, fg: dark ? 'var(--valkey-black-denim)' : 'var(--valkey-pure-white)' };
}
