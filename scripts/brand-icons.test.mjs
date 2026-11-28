import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { commandGroupIcon, tutorialGoalIcon, useCaseIcon } from '../src/lib/brand-icons.mjs';

const manifest = JSON.parse(fs.readFileSync(new URL('../public/brand/icons/manifest.json', import.meta.url), 'utf8'));
const known = new Set(Object.values(manifest).flat());
const commands = JSON.parse(fs.readFileSync(new URL('../src/data/generated/commands.json', import.meta.url), 'utf8'));

for (const [label, map] of Object.entries({ useCaseIcon, commandGroupIcon, tutorialGoalIcon })) {
  test(`${label} only uses icons that exist, in both styles`, () => {
    for (const [key, icon] of Object.entries(map)) {
      assert.ok(known.has(icon), `${label}["${key}"] -> unknown icon "${icon}"`);
      for (const style of ['outline', 'duotone']) assert.ok(fs.existsSync(new URL(`../public/brand/icons/${style}/${icon}.svg`, import.meta.url)), `${style}/${icon}.svg missing`);
    }
  });
}

test('every command group has an icon', () => {
  for (const g of commands.groups) assert.ok(commandGroupIcon[g.name], `no icon for command group "${g.name}"`);
});
