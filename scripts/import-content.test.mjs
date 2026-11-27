// Tests for the command page generator (scripts/lib/commands.mjs) and an
// end-to-end run of scripts/import-content.mjs --only commands on fixtures.
// Run: node --test scripts/import-content.test.mjs   (or: pnpm test)
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';
import {
  buildCommandPage, fixFences, jsonOnlyBody, normalizeSource, resolveGroup,
  rewriteDocLinks, splitYamlFrontmatter, summarizeGroups, syntax,
} from './lib/commands.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPOS = path.join(HERE, 'fixtures/repos');
const groupsJson = JSON.parse(fs.readFileSync(path.join(REPOS, 'valkey-doc/groups.json'), 'utf8'));
const cmd = (repo, base) => JSON.parse(fs.readFileSync(path.join(REPOS, repo, 'src/commands', `${base}.json`), 'utf8'));
const doc = (base) => splitYamlFrontmatter(normalizeSource(fs.readFileSync(path.join(REPOS, 'valkey-doc/commands', `${base}.md`), 'utf8')))[1];
const usage = (repo, base) => { const j = cmd(repo, base); const k = Object.keys(j)[0]; const c = j[k]; return syntax(c.container ? `${c.container} ${k}` : k, c.arguments); };
const parsePage = (md) => { const [fm, body] = splitYamlFrontmatter(md); return { fm, body }; };

describe('syntax(): usage line from command JSON arguments', () => {
  // Expected values match the Usage line on https://valkey.io/commands/<cmd>/ (spacing aside).
  const cases = [
    ['set', 'SET key value [NX | XX | IFEQ comparison-value | IFNE comparison-not-equal] [GET] [EX seconds | PX milliseconds | EXAT unix-time-seconds | PXAT unix-time-milliseconds | KEEPTTL]'],
    ['zadd', 'ZADD key [NX | [XX] [GT | LT]] [CH] [INCR] score member [score member ...]'],
    ['mset', 'MSET key value [key value ...]'],
    ['cluster-info', 'CLUSTER INFO'],
    ['cluster-slaves', 'CLUSTER SLAVES node-id'],
    ['bitfield_ro', 'BITFIELD_RO key [GET encoding offset [GET encoding offset ...]]'],
    ['client-tracking', 'CLIENT TRACKING <ON | OFF> [REDIRECT client-id] [PREFIX prefix [PREFIX prefix ...]] [BCAST] [OPTIN] [OPTOUT] [NOLOOP]'],
    ['phset', 'PHSET key path [FNX | FXX] FIELDS numfields field value [field value ...]'],
  ];
  for (const [base, want] of cases) test(base, () => assert.equal(usage('valkey', base), want));
  test('module command (bf.add)', () => assert.equal(usage('valkey-bloom', 'bf.add'), 'BF.ADD key value'));
  test('no arguments', () => assert.equal(syntax('PING'), 'PING'));
  test('display_text wins over name', () => assert.equal(syntax('X', [{ name: 'a', display_text: 'b', type: 'string' }]), 'X b'));
  test('required oneof is wrapped in < >', () => assert.equal(syntax('X', [{ type: 'oneof', arguments: [{ type: 'pure-token', token: 'A' }, { type: 'pure-token', token: 'B' }] }]), 'X <A | B>'));
  test('multiple with token repeats only the value', () => assert.equal(syntax('X', [{ name: 'k', type: 'key', token: 'KEYS', multiple: true }]), 'X KEYS k [k ...]'));
  test('multiple_token repeats the token', () => assert.equal(syntax('X', [{ name: 'k', type: 'key', token: 'KEY', multiple: true, multiple_token: true }]), 'X KEY k [KEY k ...]'));
});

describe('resolveGroup(): display names from groups.json', () => {
  test('underscore key maps to hyphenated groups.json key', () => {
    const g = resolveGroup(groupsJson, 'sorted_set');
    assert.equal(g.name, groupsJson['sorted-set'].display);
    assert.equal(g.description, groupsJson['sorted-set'].description);
  });
  test('plain key', () => assert.equal(resolveGroup(groupsJson, 'string').name, groupsJson.string.display));
  test('fallback for groups missing from groups.json', () => {
    assert.equal(resolveGroup(groupsJson, 'pathhash').name, 'Path hash');
    assert.equal(resolveGroup(groupsJson, 'sentinel').name, 'Sentinel');
  });
  test('unknown key is prettified', () => assert.deepEqual(resolveGroup({}, 'foo_bar'), { name: 'Foo bar', description: '' }));
});

describe('rewriteDocLinks(): valkey-doc links to site URLs', () => {
  const r = (md, from = 'commands') => rewriteDocLinks(md, { from, imagePrefix: `/${from}/`, images: new Set() });
  const cases = [
    ['[SET](set.md)', '[SET](/commands/set/)'],
    ['[GET](get.md#examples)', '[GET](/commands/get/#examples)'],
    ['[lock](../topics/distlock.md)', '[lock](/topics/distlock/)'],
    ['[acl](../topics/acl.md#selectors)', '[acl](/topics/acl/#selectors)'],
    ['[all](../commands/)', '[all](/commands/)'],
    ['[clients](../clients/)', '[clients](https://valkey.io/clients/)'],
    ['[idx](index.md)', '[idx](/commands/)'],
    ['[up](./MSET.md)', '[up](/commands/mset/)'],
    ['[t](https://valkey.io/topics/persistence/)', '[t](/topics/persistence/)'],
    ['[ext](https://example.com/x.md)', '[ext](https://example.com/x.md)'],
    ['[abs](/already/)', '[abs](/already/)'],
    ['[here](#reply)', '[here](#reply)'],
    ['[ref]: ../topics/acl.md', '[ref]: /topics/acl/'],
  ];
  for (const [input, want] of cases) test(input, () => assert.equal(r(input), want));
  test('topic-relative links resolve under /topics/', () => assert.equal(r('[p](persistence.md)', 'topics'), '[p](/topics/persistence/)'));
  test('relative images are prefixed and collected', () => {
    const images = new Set();
    const out = rewriteDocLinks('![a](chart.png) <img src="./b.gif"> ![c](https://x/y.png)', { from: 'topics', imagePrefix: '/topics/', images });
    assert.equal(out, '![a](/topics/chart.png) <img src="/topics/b.gif"> ![c](https://x/y.png)');
    assert.deepEqual([...images], ['chart.png', 'b.gif']);
  });
});

describe('source normalization', () => {
  test('BOM, CRLF and leading blank lines before front matter', () => {
    const [fm, body] = splitYamlFrontmatter(normalizeSource('\uFEFF\n---\r\ntitle: "Hashes"\r\n---\r\nBody\r\n'));
    assert.equal(fm.title, 'Hashes');
    assert.equal(body, 'Body\n');
  });
  test('no front matter', () => assert.deepEqual(splitYamlFrontmatter('Just text'), [{}, 'Just text']));
  test('fence languages are lowercased and aliased', () => {
    assert.equal(fixFences('```C\nint x;\n```'), '```c\nint x;\n```');
    assert.equal(fixFences('```conf\nport 6379\n```'), '```ini\nport 6379\n```');
    assert.equal(fixFences('```\nplain\n```'), '```\nplain\n```');
  });
});

describe('jsonOnlyBody(): reference for commands without a valkey-doc page', () => {
  const c = cmd('valkey', 'phset').PHSET;
  const body = jsonOnlyBody(c);
  test('starts with the summary', () => assert.ok(body.startsWith(c.summary)));
  test('arguments table lists nested arguments', () => {
    assert.match(body, /## Arguments/);
    assert.match(body, /\| `key` \| key \|/);
    assert.match(body, /\| &nbsp;&nbsp;`FNX` \| pure-token \|/);
    assert.match(body, /\| &nbsp;&nbsp;&nbsp;&nbsp;`field` \| string \|/);
    assert.match(body, /`data` \| block, multiple \|/);
  });
  test('empty Since/Description columns are dropped', () => assert.match(body, /\| Argument \| Type \|\n\|---\|---\|\n/));
  test('reply alternatives from reply_schema', () => assert.match(body, /## Reply\n\nOne of the following:\n\n- string\n- null/));
  test('single described reply', () => {
    assert.match(jsonOnlyBody({ reply_schema: { type: 'array', description: 'Values in order.' } }), /## Reply\n\n- array: Values in order\./);
  });
  test('const reply is shown as code', () => assert.match(jsonOnlyBody({ reply_schema: { const: 'OK' } }), /- `OK`/));
});

describe('buildCommandPage()', () => {
  test('SET: documented core command', () => {
    const { markdown, entry, images } = buildCommandPage({ base: 'set', json: cmd('valkey', 'set'), ownerRepo: 'valkey', groupsJson, docBody: doc('set') });
    const { fm, body } = parsePage(markdown);
    assert.equal(fm.title, 'SET');
    assert.equal(fm.slug, 'commands/set');
    assert.equal(fm.editUrl, 'https://github.com/valkey-io/valkey-doc/edit/main/commands/set.md');
    assert.equal(fm.sidebar.hidden, true);
    assert.equal(fm.banner, undefined);
    assert.match(body, /<li>Since 1\.0\.0<\/li><li>String<\/li><li>Complexity: O\(1\)<\/li><li>ACL: @slow @string @write<\/li>/);
    assert.match(body, /<div class="syntax"><b>SET<\/b> key value \[NX \| XX/);
    assert.match(body, /\]\(\/topics\/distlock\/\)/, 'topic links rewritten');
    assert.doesNotMatch(body, /\]\([a-z-]+\.md\)/, 'no raw .md links left');
    const rows = body.split('## History')[1].trim().split('\n').filter((l) => /^\| \d/.test(l));
    assert.equal(rows.length, cmd('valkey', 'set').SET.history.length);
    assert.match(body, /valkey-doc\/commands\/set\.md<\/a> \(CC BY-SA 4\.0\)/);
    assert.deepEqual(entry, { name: 'SET', slug: 'set', group: 'String', groupKey: 'string', since: '1.0.0', module: undefined, summary: cmd('valkey', 'set').SET.summary, complexity: 'O(1)', deprecated: undefined, undocumented: undefined });
    assert.equal(images.size, 0);
  });

  test('CLUSTER INFO: container command title', () => {
    const { markdown, entry } = buildCommandPage({ base: 'cluster-info', json: cmd('valkey', 'cluster-info'), ownerRepo: 'valkey', groupsJson, docBody: doc('cluster-info') });
    assert.equal(parsePage(markdown).fm.title, 'CLUSTER INFO');
    assert.match(markdown, /<b>CLUSTER INFO<\/b><\/div>/);
    assert.equal(entry.slug, 'cluster-info');
  });

  test('BF.ADD: module command keeps the dot and links the module repo', () => {
    const { markdown, entry } = buildCommandPage({ base: 'bf.add', json: cmd('valkey-bloom', 'bf.add'), ownerRepo: 'valkey-bloom', moduleName: 'Valkey Bloom', groupsJson, docBody: doc('bf.add') });
    assert.equal(parsePage(markdown).fm.slug, 'commands/bf.add');
    assert.match(markdown, /<li>Valkey Bloom 1\.0\.0<\/li>/);
    assert.match(markdown, /<a href="https:\/\/github.com\/valkey-io\/valkey-bloom">Module repo<\/a>/);
    assert.match(markdown, /valkey-bloom\/blob\/main\/src\/commands\/bf\.add\.json/);
    assert.equal(entry.module, 'Valkey Bloom');
  });

  test('CLUSTER SLAVES: deprecated with replaced_by', () => {
    const { markdown, entry } = buildCommandPage({ base: 'cluster-slaves', json: cmd('valkey', 'cluster-slaves'), ownerRepo: 'valkey', groupsJson, docBody: doc('cluster-slaves') });
    assert.match(markdown, /<li>Deprecated since 5\.0\.0<\/li>/);
    assert.match(markdown, /:::caution\[Deprecated\]\nInstead of `CLUSTER SLAVES`, use `CLUSTER REPLICAS`\./);
    assert.equal(entry.deprecated, true);
  });

  test('PHSET: no valkey-doc page', () => {
    const { markdown, entry } = buildCommandPage({ base: 'phset', json: cmd('valkey', 'phset'), ownerRepo: 'valkey', groupsJson, docBody: null });
    const { fm, body } = parsePage(markdown);
    assert.equal(fm.editUrl, false);
    assert.match(fm.banner.content, /No valkey-doc page yet/);
    assert.match(fm.banner.content, /pulls\?q=PHSET/);
    assert.match(body, /<li>Path hash<\/li>/);
    assert.match(body, /## Arguments/);
    assert.match(body, /Generated from <a href="https:\/\/github.com\/valkey-io\/valkey\/blob\/unstable\/src\/commands\/phset\.json">/);
    assert.equal(entry.undocumented, true);
    assert.equal(entry.groupKey, 'pathhash');
  });

  test('HTML in the usage line is escaped', () => {
    const { markdown } = buildCommandPage({ base: 'client-tracking', json: cmd('valkey', 'client-tracking'), ownerRepo: 'valkey', groupsJson, docBody: null });
    assert.match(markdown, /<b>CLIENT TRACKING<\/b> &lt;ON \| OFF&gt;/);
  });

  test('output is valid YAML front matter for Starlight', () => {
    const { markdown } = buildCommandPage({ base: 'zadd', json: cmd('valkey', 'zadd'), ownerRepo: 'valkey', groupsJson, docBody: null });
    assert.ok(markdown.startsWith('---\n'));
    assert.doesNotThrow(() => parseYaml(markdown.split('---\n')[1]));
  });
});

describe('summarizeGroups()', () => {
  test('counts per group, largest first, with descriptions', () => {
    const list = [{ group: 'String' }, { group: 'Path hash' }, { group: 'String' }];
    assert.deepEqual(summarizeGroups(list, groupsJson), [
      { name: 'String', count: 2, description: groupsJson.string.description },
      { name: 'Path hash', count: 1, description: 'Operations on the Path Hash data type' },
    ]);
  });
});

describe('import-content.mjs --only commands (fixtures, end to end)', () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'valkey-io-import-'));
  const log = execFileSync(process.execPath, [path.join(HERE, 'import-content.mjs'), '--repos', REPOS, '--only', 'commands', '--offline'], { cwd: out, encoding: 'utf8' });
  const pages = fs.readdirSync(path.join(out, 'src/content/docs/commands')).sort();
  const data = JSON.parse(fs.readFileSync(path.join(out, 'src/data/generated/commands.json'), 'utf8'));

  test('one page per command with JSON metadata', () => {
    assert.deepEqual(pages, ['bf.add.md', 'bitfield_ro.md', 'client-tracking.md', 'cluster-info.md', 'cluster-slaves.md', 'mset.md', 'phset.md', 'set.md', 'zadd.md']);
  });
  test('internal commands are skipped', () => assert.ok(!pages.includes('ft._debug.md')));
  test('doc pages without JSON are skipped with a warning', () => {
    assert.ok(!pages.includes('orphan.md'));
    assert.match(log, /command orphan: no JSON metadata, skipped/);
  });
  test('commands.json lists every page, sorted by name', () => {
    assert.equal(data.commands.length, pages.length);
    const names = data.commands.map((c) => c.name);
    assert.deepEqual(names, [...names].sort((a, b) => a.localeCompare(b)));
    assert.deepEqual(data.commands.filter((c) => c.undocumented).map((c) => c.name), ['BITFIELD_RO', 'CLIENT TRACKING', 'PHSET', 'ZADD']);
  });
  test('group counts add up', () => assert.equal(data.groups.reduce((n, g) => n + g.count, 0), pages.length));
  test('manifest records the import', () => {
    const m = JSON.parse(fs.readFileSync(path.join(out, 'src/data/generated/manifest.json'), 'utf8'));
    assert.equal(m.counts.commands, pages.length);
  });
  test('re-running produces identical output', () => {
    const before = Object.fromEntries(pages.map((p) => [p, fs.readFileSync(path.join(out, 'src/content/docs/commands', p), 'utf8')]));
    execFileSync(process.execPath, [path.join(HERE, 'import-content.mjs'), '--repos', REPOS, '--only', 'commands', '--offline'], { cwd: out, encoding: 'utf8' });
    for (const p of pages) assert.equal(fs.readFileSync(path.join(out, 'src/content/docs/commands', p), 'utf8'), before[p], p);
    fs.rmSync(out, { recursive: true, force: true });
  });
});
