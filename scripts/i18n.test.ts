// Run: node --test scripts/i18n.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { alternates, localizePath, splitPath, switchTarget, locales } from '../src/i18n/locales.ts';
import { en } from '../src/i18n/en.ts';
import { es } from '../src/i18n/es.ts';
import { zhCn } from '../src/i18n/zh-cn.ts';
import { ptBr } from '../src/i18n/pt-br.ts';
import { de } from '../src/i18n/de.ts';

const dicts = { es, 'zh-cn': zhCn, 'pt-br': ptBr, de } as Record<string, Record<string, string>>;
const vars = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
// Strings that are the same in every language (names, single words used as-is).
const SAME = new Set(['nav.blog', 'home.run.docker', 'nav.clients', 'nav.tutorials', 'nav.community', 'nav.download', 'home.run.download', 'home.uc.kicker', 'home.clients.kicker', 'home.clients.more', 'footer.community', 'footer.releases']);

test('every dictionary has every English key, with the same placeholders', () => {
  for (const [code, d] of Object.entries(dicts)) {
    assert.deepEqual(Object.keys(d).sort(), Object.keys(en).sort(), `${code}: keys`);
    for (const k of Object.keys(en) as (keyof typeof en)[]) {
      assert.ok(d[k].trim(), `${code}.${k} is empty`);
      assert.deepEqual(vars(d[k]), vars(en[k]), `${code}.${k}: placeholders`);
    }
  }
});

test('no string is left in English by mistake', () => {
  for (const [code, d] of Object.entries(dicts)) {
    const same = (Object.keys(en) as (keyof typeof en)[]).filter((k) => d[k] === en[k] && !SAME.has(k) && /[a-z]{4,}\s+[a-z]{3,}/.test(en[k]));
    assert.deepEqual(same, [], `${code}: untranslated`);
  }
});

test('splits a locale prefix off the path', () => {
  assert.deepEqual(splitPath('/es/get-started/'), { locale: 'es', path: '/get-started/' });
  assert.deepEqual(splitPath('/zh-cn/'), { locale: 'zh-cn', path: '/' });
  assert.deepEqual(splitPath('/topics/acl/'), { locale: 'en', path: '/topics/acl/' });
  assert.deepEqual(splitPath('/de'), { locale: 'de', path: '/' });
  assert.deepEqual(splitPath('/en/x/'), { locale: 'en', path: '/en/x/' }, 'English has no prefix');
});

test('links translated pages, keeps English URLs for the rest', () => {
  assert.equal(localizePath('/get-started/', 'pt-br'), '/pt-br/get-started/');
  assert.equal(localizePath('/', 'de'), '/de/');
  assert.equal(localizePath('/topics/', 'de'), '/topics/');
  assert.equal(localizePath('/get-started/', 'en'), '/get-started/');
});

test('the picker goes to the same page or that language home with ?from=', () => {
  assert.equal(switchTarget('/get-started/', 'es'), '/es/get-started/');
  assert.equal(switchTarget('/topics/acl/', 'zh-cn'), '/zh-cn/?from=%2Ftopics%2Facl%2F');
  assert.equal(switchTarget('/topics/acl/', 'en'), '/topics/acl/');
});

test('hreflang alternates cover every language plus x-default', () => {
  const a = alternates('/');
  assert.equal(a.length, locales.length + 1);
  assert.deepEqual(a.at(-1), { hreflang: 'x-default', href: '/' });
  assert.deepEqual(alternates('/topics/acl/'), []);
});
