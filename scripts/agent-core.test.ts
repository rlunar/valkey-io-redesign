// Run: node --test scripts/agent-core.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { blogPostingLd, cleanBody, crawlersAllowed, jsonLdScript, llmsTxt, robotsTxt, techArticleLd, toAgentMarkdown, websiteLd } from '../src/lib/agent-core.ts';

test('crawlers stay closed unless ALLOW_CRAWLERS=true', () => {
  assert.equal(crawlersAllowed({}), false);
  assert.equal(crawlersAllowed({ ALLOW_CRAWLERS: '1' }), false);
  assert.equal(crawlersAllowed({ ALLOW_CRAWLERS: 'true' }), true);
});

test('robots.txt: closed disallows everything, open points at the sitemap', () => {
  const closed = robotsTxt(false, 'https://valkey.io');
  assert.match(closed, /^User-agent: \*$/m);
  assert.match(closed, /^Disallow: \/$/m);
  assert.doesNotMatch(closed, /Sitemap:/);
  const open = robotsTxt(true, 'https://valkey.io');
  assert.match(open, /^Allow: \/$/m);
  assert.match(open, /^Sitemap: https:\/\/valkey\.io\/sitemap-index\.xml$/m);
  assert.doesNotMatch(open, /Disallow/);
});

test('command body: meta strip, syntax box and source note become Markdown', () => {
  const body = [
    '<ul class="meta-strip"><li>Since 6.0.0</li><li>Server</li><li>Complexity: O(1)</li></ul>',
    '',
    '<div class="syntax"><b>ACL CAT</b> [category]</div>',
    '',
    'The command shows `x &lt; y`.',
    '',
    '<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/acl-cat.md">valkey-doc/commands/acl-cat.md</a> (CC BY-SA 4.0).</p>',
  ].join('\n');
  const md = cleanBody(body);
  assert.match(md, /^- Since 6\.0\.0\n- Server\n- Complexity: O\(1\)$/m);
  assert.match(md, /```\nACL CAT \[category\]\n```/);
  assert.match(md, /Description: \[valkey-doc\/commands\/acl-cat\.md\]\(https:\/\/github\.com\/valkey-io\/valkey-doc\/blob\/main\/commands\/acl-cat\.md\) \(CC BY-SA 4\.0\)\./);
  assert.doesNotMatch(md, /<[a-z]/);
  // Markdown text outside the importer's HTML is left alone.
  assert.match(md, /`x &lt; y`/);
});

test('topic body: anchor spans go, code blocks are untouched', () => {
  const body = '<span id="ValkeyModule_Alloc"></span>\n\n### Alloc\n\n```c\n<span id="keep"></span>\n```\n';
  const md = cleanBody(body);
  assert.doesNotMatch(md, /ValkeyModule_Alloc"/);
  assert.match(md, /```c\n<span id="keep"><\/span>\n```/);
});

test('MDX post: imports and CodeTabs wrappers dropped, code kept', () => {
  const body = [
    "import CodeTabs from '../../components/CodeTabs.astro';",
    '',
    "<CodeTabs labels={['Python', 'Go']} title=\"Install\">",
    '```bash',
    'pip install valkey-glide',
    "import x from 'y';",
    '```',
    '</CodeTabs>',
  ].join('\n');
  const md = cleanBody(body);
  assert.doesNotMatch(md, /CodeTabs/);
  assert.match(md, /^\*\*Install\*\*$/m);
  assert.match(md, /^Python:\n\n```bash\npip install valkey-glide/m, 'each block is labelled with its tab');
  assert.match(md, /import x from 'y';/, 'imports inside code blocks stay');
});

test('CodeTabs: labels follow block order, extra blocks stay unlabelled', () => {
  const body = "<CodeTabs labels={['Python', 'Go']} title=\"Get\">\n```python\na\n```\n```go\nb\n```\n```text\nc\n```\n</CodeTabs>";
  assert.equal(cleanBody(body), '**Get**\n\nPython:\n\n```python\na\n```\nGo:\n\n```go\nb\n```\n```text\nc\n```\n');
});

test('agent Markdown has title, summary and canonical URL', () => {
  const md = toAgentMarkdown({ title: 'SET', description: 'Sets the\nstring value.', canonical: 'https://valkey.io/commands/set/', body: 'Body.' });
  assert.equal(md, '# SET\n\n> Sets the string value.\n\nCanonical: https://valkey.io/commands/set/\n\nBody.\n');
});

test('llms.txt follows the llmstxt.org layout', () => {
  const txt = llmsTxt({ title: 'Valkey', summary: 'A datastore.', notes: ['Note.'], sections: [{ title: 'Docs', links: [{ title: 'Topics', href: '/topics.md', note: 'All topics.' }, { title: 'CLI', href: '/cli/' }] }] });
  assert.equal(txt, '# Valkey\n\n> A datastore.\n\nNote.\n\n## Docs\n\n- [Topics](/topics.md): All topics.\n- [CLI](/cli/)\n');
});

test('JSON-LD cannot close its script tag', () => {
  assert.equal(jsonLdScript({ headline: '</script><b>' }), '{"headline":"\\u003c/script>\\u003cb>"}');
});

test('schema.org builders use absolute URLs and the docs licence', () => {
  const site = 'https://valkey.io';
  assert.equal(websiteLd(site)['@type'], 'WebSite');
  const doc = techArticleLd({ site, path: '/commands/set/', title: 'SET', section: 'Commands' });
  assert.equal(doc.url, 'https://valkey.io/commands/set/');
  assert.equal(doc.license, 'https://creativecommons.org/licenses/by-sa/4.0/');
  assert.equal('description' in doc, false);
  const post = blogPostingLd({ site, path: '/blog/x/', title: 'X', date: new Date('2025-10-20T00:00:00Z'), authors: [{ name: 'A', url: 'https://github.com/a' }], image: '/img/x.png' });
  assert.equal(post.datePublished, '2025-10-20');
  assert.equal(post.image, 'https://valkey.io/img/x.png');
  assert.deepEqual(post.author, [{ '@type': 'Person', name: 'A', url: 'https://github.com/a' }]);
  const anon = blogPostingLd({ site, path: '/blog/y/', title: 'Y', date: new Date('2025-01-01'), authors: [] });
  assert.equal((anon.author as { '@type': string }[])[0]['@type'], 'Organization');
});
