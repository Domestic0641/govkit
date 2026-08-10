import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const guidePath = '.openspec-kit/docs/openspec-integration.md';

test('OpenSpec guide documents the exact public integration boundary', async () => {
  const guide = await readFile(guidePath, 'utf8');

  for (const required of [
    '@fission-ai/openspec@1.8.0',
    'openspec-preflight.mjs --change <change-name>',
    '.agents/skills/openspec-*',
    '.agents/skills/osgk-*',
    'openspec archive <change-name> --json --yes',
    'current `osgk` install and recognized-current upgrade paths project',
    'shared by every repository',
    'ordinary Git restoration',
  ]) {
    assert.ok(guide.includes(required), `missing integration guidance: ${required}`);
  }

  assert.doesNotMatch(guide, /\.codex\/skills|private runtime|private selector/i);
  assert.doesNotMatch(guide, /\bC01\b|\bC02\b|future installation workflow|does not implement that installer/iu);
});

test('human and agent entry points link the reusable guide', async () => {
  for (const path of ['README.md', 'AGENTS.md', '.openspec-kit/README.md',
    '.openspec-kit/templates/agents-block.md', 'docs/README.md']) {
    const content = await readFile(path, 'utf8');
    assert.match(content, /openspec-integration\.md/, `${path} does not link the guide`);
  }
});

test('managed block and reusable template remain byte-identical', async () => {
  const root = await readFile('AGENTS.md', 'utf8');
  const template = await readFile('.openspec-kit/templates/agents-block.md', 'utf8');
  const managed = root.slice(root.indexOf('<!-- BEGIN OPENSPEC GOVERNANCE KIT -->'));
  assert.equal(managed.trimEnd(), template.trimEnd());
});
