import assert from 'node:assert/strict';
import test from 'node:test';
import { compatibilityManifest, SUPPORTED_PRETAG_SOURCES, SUPPORTED_TAGS, supportedCompatibilityCatalog } from '../scripts/osgk-release-bundle.mjs';

test('finite predecessor catalog covers every promised identity reproducibly', () => {
  const first = supportedCompatibilityCatalog(process.cwd());
  const second = supportedCompatibilityCatalog(process.cwd());
  assert.equal(first.tagged.length, SUPPORTED_TAGS.length);
  assert.deepEqual(first, second);
  const sources = new Set(first.manifests.map(({ sourceCommit }) => sourceCommit));
  for (const source of SUPPORTED_PRETAG_SOURCES) assert.ok(sources.has(source));
  assert.equal(first.manifests.length, sources.size);
  for (const item of first.manifests) {
    assert.ok(item.managedFiles.length > 0);
    assert.ok(item.managedFiles.every(({ path }) => path.startsWith('.openspec-kit/') || path.startsWith('.agents/skills/osgk-')));
  }
});

test('historical manifest uses current bytes, modes, block, and no ancestry metadata', () => {
  const value = compatibilityManifest(process.cwd(), SUPPORTED_PRETAG_SOURCES[0]);
  assert.equal(value.sourceCommit, SUPPORTED_PRETAG_SOURCES[0]);
  assert.match(value.agentsBlock.sha256, /^[0-9a-f]{64}$/);
  assert.ok(value.managedFiles.every(({ type, sha256 }) => type === 'regular-file' && /^[0-9a-f]{64}$/.test(sha256)));
  assert.equal('checkpoint' in value, false);
});
