import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { piTrustCoverage } from '../.openspec-kit/lib/pi-trust.mjs';

const fixture = async t => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-pi-trust-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const project = join(root, 'workspaces', 'change', 'repo'), agent = join(root, 'agent');
  await mkdir(project, { recursive: true }); await mkdir(agent);
  return { root, project, agent, env: { HOME: root, PI_CODING_AGENT_DIR: agent } };
};
const save = (agent, name, value) => writeFile(join(agent, name), typeof value === 'string' ? value : JSON.stringify(value));

test('Pi trust uses exact and closest parent boolean decisions, skipping null', async t => {
  const f = await fixture(t), canonical = await realpath(f.project), parent = dirname(canonical);
  await save(f.agent, 'trust.json', { [dirname(parent)]: false, [parent]: true, [canonical]: null });
  let result = await piTrustCoverage(f.project, { env: f.env });
  assert.deepEqual(result, { status: 'trusted', path: canonical, decisionPath: parent, suggestedFolder: parent });
  await save(f.agent, 'trust.json', { [parent]: false, [canonical]: true });
  result = await piTrustCoverage(f.project, { env: f.env });
  assert.equal(result.status, 'trusted'); assert.equal(result.decisionPath, canonical);
  await save(f.agent, 'trust.json', { [parent]: false });
  assert.equal((await piTrustCoverage(f.project, { env: f.env })).status, 'declined');
});

test('Pi trust distinguishes no decision, default always, missing files and malformed inputs', async t => {
  const f = await fixture(t);
  let result = await piTrustCoverage(f.project, { env: f.env });
  assert.equal(result.status, 'no-saved-decision');
  await save(f.agent, 'settings.json', { defaultProjectTrust: 'always' });
  assert.equal((await piTrustCoverage(f.project, { env: f.env })).status, 'default-trusted');
  await save(f.agent, 'trust.json', '{');
  assert.equal((await piTrustCoverage(f.project, { env: f.env })).status, 'unknown');
  await save(f.agent, 'trust.json', {}); await save(f.agent, 'settings.json', '{');
  assert.equal((await piTrustCoverage(f.project, { env: f.env })).status, 'unknown');
});

test('Pi trust honors PI_CODING_AGENT_DIR, canonical paths and injected readers', async t => {
  const f = await fixture(t), canonical = await realpath(f.project), parent = dirname(canonical), reads = [];
  const result = await piTrustCoverage(join(f.project, '..', 'repo'), {
    env: f.env, realpath,
    readFile: async (...args) => { reads.push(args[0]); return readFile(...args); },
  });
  assert.equal(result.path, canonical); assert.equal(result.suggestedFolder, parent);
  assert.ok(reads.every(path => path.startsWith(f.agent)));
  assert.equal(result.status, 'no-saved-decision');
});
