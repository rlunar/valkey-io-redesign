// Search-ahead ranking used in the browser. No dependencies and only erasable
// TypeScript, so `node --test` can run it directly (see scripts/search.test.ts).
//
// This is the JavaScript-first step. Phase 4 swaps `search()` for a call to the
// Valkey Search + Rust API and keeps the same SearchDoc / SearchHit shapes.

export type Kind = 'command' | 'topic' | 'blog' | 'page';

export interface SearchDoc {
  kind: Kind;
  title: string;
  url: string;
  description?: string;
  keywords?: string[];
  headings?: string[];
  date?: string;
}

export interface SearchHit {
  doc: SearchDoc;
  score: number;
  /** [start, end) ranges in doc.title to highlight */
  marks: [number, number][];
}

interface Prepared {
  doc: SearchDoc;
  title: string;
  titleWords: string[];
  keywords: string[];
  headings: string[];
  description: string[];
}

const KIND_BOOST: Record<Kind, number> = { command: 4, topic: 3, page: 2, blog: 1 };

export const normalize = (s: string): string =>
  s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');

export const tokenize = (s: string): string[] =>
  normalize(s).split(/[^a-z0-9]+/).filter(Boolean);

/** Levenshtein distance, stopping early once it exceeds `max`. */
export function editDistance(a: string, b: string, max = 2): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      cur.push(v);
      if (v < best) best = v;
    }
    if (best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

/** How well one query token matches a list of words: 0 means no match.
 *  `minPrefix` stops short fragments matching body text ("rep" vs "Reply"). */
function matchWords(token: string, words: string[], isLast: boolean, minPrefix = 1): number {
  let best = 0;
  for (const w of words) {
    if (w === token) return 1;
    if (token.length < minPrefix) continue;
    // Prefix matching for the token being typed, so "ex" finds "expire".
    if (isLast && w.startsWith(token)) best = Math.max(best, 0.8);
    else if (token.length >= 3 && w.startsWith(token)) best = Math.max(best, 0.6);
    else if (token.length >= 4 && w.includes(token)) best = Math.max(best, 0.4);
    else if (token.length >= 4 && editDistance(token, w.slice(0, token.length + 1), 1) <= 1) best = Math.max(best, 0.35);
  }
  return best;
}

export function prepare(docs: SearchDoc[]): Prepared[] {
  return docs.map((doc) => ({
    doc,
    title: normalize(doc.title),
    titleWords: tokenize(doc.title),
    keywords: (doc.keywords ?? []).flatMap(tokenize),
    headings: (doc.headings ?? []).flatMap(tokenize),
    description: tokenize(doc.description ?? ''),
  }));
}

function highlight(title: string, tokens: string[]): [number, number][] {
  const lower = normalize(title);
  const marks: [number, number][] = [];
  for (const t of tokens) {
    const re = new RegExp(`(^|[^a-z0-9])(${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'g');
    for (const m of lower.matchAll(re)) {
      const start = (m.index ?? 0) + m[1].length;
      marks.push([start, start + m[2].length]);
    }
  }
  marks.sort((a, b) => a[0] - b[0]);
  return marks.filter((m, i) => i === 0 || m[0] >= marks[i - 1][1]);
}

export function search(index: Prepared[], query: string, limit = 8): SearchHit[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];
  const q = normalize(query).trim();
  const hits: SearchHit[] = [];

  for (const p of index) {
    let score = 0;
    let matched = 0;
    tokens.forEach((t, i) => {
      const last = i === tokens.length - 1;
      const s = Math.max(
        matchWords(t, p.titleWords, last) * 10,
        matchWords(t, p.keywords, last) * 6,
        matchWords(t, p.headings, last, 4) * 3,
        matchWords(t, p.description, last, 4) * 2,
      );
      if (s > 0) matched++;
      score += s;
    });
    // Every token must match somewhere, allowing one miss in longer queries.
    if (matched < tokens.length - (tokens.length >= 3 ? 1 : 0)) continue;

    if (p.title === q) score += 50; // "set" puts SET first
    else if (p.title.startsWith(q)) score += 20;
    score += KIND_BOOST[p.doc.kind];
    if (p.doc.kind === 'blog' && p.doc.date) score += Math.max(0, 2 - (Date.now() - Date.parse(p.doc.date)) / 3.15e10);
    hits.push({ doc: p.doc, score, marks: highlight(p.doc.title, tokens) });
  }
  return hits.sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title)).slice(0, limit);
}
