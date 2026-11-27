// Run: node --test scripts/glossary.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { glossary, autoPhrases, caseSensitive } from '../src/data/glossary.mjs';
import { markTree, pageUrl, wantsGlossary } from '../src/lib/rehype-glossary.mjs';

const t = (value) => ({ type: 'text', value });
const el = (tagName, ...children) => ({ type: 'element', tagName, properties: {}, children });
const root = (...children) => ({ type: 'root', children });
const links = (node, out = []) => { if (node.tagName === 'a' && node.properties.className?.includes('gloss')) out.push([node.properties.href, node.children[0].value]); (node.children ?? []).forEach((c) => links(c, out)); return out; };

test('glossary entries are well formed and unique', () => {
  const ids = new Set();
  for (const g of glossary) {
    assert.match(g.id, /^[a-z0-9-]+$/, g.id);
    assert.ok(!ids.has(g.id), `duplicate ${g.id}`); ids.add(g.id);
    assert.ok(g.short.length > 20 && g.short.length < 200, `${g.id}: short is one sentence`);
    assert.ok(g.tags.length, `${g.id}: tags`);
  }
  const phrases = autoPhrases().map((p) => p.phrase.toLowerCase());
  assert.equal(new Set(phrases).size, phrases.length, 'no phrase belongs to two terms');
});

test('marks the first mention of each term only', () => {
  const tree = root(el('p', t('Enable the AOF. The AOF and RDB files are both read at startup.')));
  assert.deepEqual(markTree(tree), ['aof', 'rdb']);
  assert.deepEqual(links(tree), [['/glossary/#aof', 'AOF'], ['/glossary/#rdb', 'RDB']]);
  assert.equal(tree.children[0].children.map((c) => c.value ?? `[${c.children[0].value}]`).join(''), 'Enable the [AOF]. The AOF and [RDB] files are both read at startup.');
});

test('prefers the longest phrase and respects word boundaries', () => {
  const tree = root(el('p', t('Use sharded Pub/Sub, hash tags and consumer groups; a slotted key is not a hash slot.')));
  markTree(tree);
  assert.deepEqual(links(tree).map(([, text]) => text), ['sharded Pub/Sub', 'hash tags', 'consumer groups', 'hash slot']);
});

test('acronyms are case-sensitive, phrases are not', () => {
  assert.ok(caseSensitive('ACL') && caseSensitive('MOVED redirection') && !caseSensitive('Eviction') && !caseSensitive('Sharded Pub/Sub'));
  const tree = root(el('p', t('The data was moved; acl is lowercase here. EVICTION happens at maxmemory.')));
  markTree(tree);
  assert.deepEqual(links(tree).map(([, text]) => text), ['EVICTION', 'maxmemory']);
});

test('skips code, links and headings', () => {
  const tree = root(el('h2', t('RDB')), el('p', el('code', t('RDB')), t(' '), el('a', t('RDB'))), el('p', t('An RDB file.')));
  markTree(tree);
  assert.deepEqual(links(tree), [['/glossary/#rdb', 'RDB file']], 'only the paragraph text, longest alias');
  assert.equal(tree.children[2].children[1].tagName, 'a');
});

test('does not link a page to its own entry, and caps marks per page', () => {
  const tree = root(el('p', t('ACL users, TLS and the AOF.')));
  assert.deepEqual(markTree(tree, { selfUrl: '/topics/acl/' }), ['tls', 'aof']);
  const many = root(el('p', t('ACL AOF RDB TTL LRU LFU RESP TLS')));
  assert.equal(markTree(many, { max: 3 }).length, 3);
});

test('only topic and tutorial files are marked', () => {
  assert.equal(pageUrl('/x/src/content/docs/topics/acl.md'), '/topics/acl/');
  assert.equal(pageUrl('/x/src/content/tutorials/sessions.mdx'), '/tutorials/sessions/');
  assert.ok(!wantsGlossary('/x/src/content/docs/commands/set.md'));
  assert.ok(!wantsGlossary('/x/src/content/blog/post.md'));
});
