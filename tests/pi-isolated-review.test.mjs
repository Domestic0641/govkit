import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const source = await readFile('.openspec-kit/pi/extensions/osgk-isolated-review.ts', 'utf8');
const projection = await readFile('.pi/extensions/osgk-isolated-review.ts', 'utf8');

test('Pi isolated-review adapter exposes only the frozen profile inputs', () => {
  assert.match(source, /name: "osgk_isolated_review"/u);
  assert.match(source, /packet: Type\.String/u);
  assert.match(source, /profile: Type\.Union/u);
  assert.match(source, /model: Type\.String/u);
  assert.match(source, /reasoning: Type\.String/u);
  assert.doesNotMatch(source, /parameters:[\s\S]{0,800}(provider|cwd|tools|agent|taskCount|session): Type\./u);
});

test('Pi isolated-review adapter fixes provider, tools, session, timeout, and role labels', () => {
  assert.match(source, /const PROVIDER = "openai-codex"/u);
  assert.match(source, /const READ_ONLY_TOOLS = \["read", "grep", "find", "ls"\]/u);
  assert.match(source, /SessionManager\.inMemory\(cwd\)/u);
  assert.match(source, /noExtensions: true/u);
  assert.match(source, /noSkills: true/u);
  assert.match(source, /noContextFiles: true/u);
  assert.match(source, /Stage 1 Advisory/u);
  assert.match(source, /Fresh Reader Result/u);
  assert.match(source, /runtime-identity-mismatch/u);
  assert.match(source, /invalid-child-output/u);
});

test('project projection delegates to the canonical distributed asset', () => {
  assert.equal(projection, 'export { default } from "../../.openspec-kit/pi/extensions/osgk-isolated-review.ts";\n');
});
