import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';

test('distribution declares the kit root custom skills and managed launchers', async () => {
  const entries = (await readFile('.openspec-kit/distribution.txt', 'utf8'))
    .split(/\r?\n/)
    .filter(Boolean);

  assert.deepEqual(entries, ['.openspec-kit/', '.agents/skills/osgk-*/', 'osgk', 'osgk.cmd', '.pi/extensions/osgk.ts']);
  assert.match(await readFile('.openspec-kit/bin/osgk-updater.mjs', 'utf8'), /osgk/u);
});

test('custom namespace contains every kit skill once and no aliases', async () => {
  const names = await readdir('.agents/skills');
  const custom = names.filter((name) => name.startsWith('osgk-')).sort();
  const generated = names.filter((name) => name.startsWith('openspec-'));

  assert.deepEqual(custom, [
    'osgk-change-complete',
    'osgk-change-execute',
    'osgk-change-initiate',
    'osgk-change-review',
    'osgk-change-update',
    'osgk-improvement-capture',
    'osgk-manage-documentation',
    'osgk-plan-review',
    'osgk-roadmap-develop',
    'osgk-same-context-rewrite',
  ]);
  assert.ok(!custom.includes('osgk-toolkit-sync'));
  assert.ok(generated.length > 0, 'source should contain generated OpenSpec skills');
  assert.ok(generated.every((name) => !custom.includes(name)));

  for (const name of custom) {
    const unprefixed = name.slice('osgk-'.length);
    assert.ok(!names.includes(unprefixed), `unprefixed alias remains: ${unprefixed}`);

    const skill = await readFile(`.agents/skills/${name}/SKILL.md`, 'utf8');
    assert.match(skill, new RegExp(`^name: ${name}$`, 'm'));
  }
});
