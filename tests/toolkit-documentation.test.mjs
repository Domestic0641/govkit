import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const gettingStarted = await readFile('docs/getting-started.md', 'utf8');
const setup = await readFile('docs/toolkit-setup.md', 'utf8');
const installed = await readFile('.openspec-kit/docs/getting-started.md', 'utf8');
const release = await readFile('docs/release-readiness.md', 'utf8');

test('setup presents one release-bundle route and PR-first upgrade', () => {
  assert.match(gettingStarted, /osgk-updater\.mjs.*upgrade/s);
  assert.match(gettingStarted, /verify-asset/);
  assert.match(gettingStarted, /asks once before pushing/);
  assert.doesNotMatch(gettingStarted, /git\/tags\/|credential pipe|osgk-bootstrap/);
});

test('ownership and recovery explain current-state authority', () => {
  for (const pattern of [/no\s+checkpoint ancestry/i, /linked worktree/i, /Project-owned/i, /No ancestry reconstruction/i]) assert.match(setup, pattern);
  assert.match(installed, /--prepare/); assert.match(installed, /Managed drift/);
});

test('release guidance separates deterministic qualification from publication', () => {
  assert.match(release, /reviewed release tuple/); assert.match(release, /separate explicit authority/); assert.match(release, /immutable/);
});
