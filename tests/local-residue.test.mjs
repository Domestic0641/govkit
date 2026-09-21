import assert from 'node:assert/strict';
import test from 'node:test';
import { assessLocalResidue, proveTerminalIntegration, recheckLocalResidue } from '../.openspec-kit/lib/local-residue.mjs';

const safe = { owned: true, tipUnchanged: true, clean: true, unoccupied: true, nondivergent: true, unambiguous: true, noDependency: true, noRecoveryValue: true, producer: 'upgrade', repository: 'o/r', branch: 'osgk/upgrade-x', qualifiedBase: 'main', expectedTip: 'abc' };

test('exact containment qualifies terminal local residue', () => {
  assert.equal(assessLocalResidue({ ...safe, baseContainsTip: true }).action, 'remove-local');
});

test('exact merged PR evidence supports squash or rebase integration', () => {
  const pullRequest = { repository: 'o/r', headRef: safe.branch, headSha: 'abc', baseRef: 'main', state: 'MERGED', number: 12 };
  assert.equal(proveTerminalIntegration({ ...safe, pullRequest, integrationPresent: true }).method, 'verified-merged-pr');
  assert.equal(assessLocalResidue({ ...safe, pullRequest: { ...pullRequest, state: 'CLOSED' }, integrationPresent: true }).reason, 'closed-unmerged');
});

test('dirty, occupied, divergent and recovery-bearing state is retained', () => {
  for (const key of ['clean', 'unoccupied', 'nondivergent', 'noRecoveryValue']) assert.equal(assessLocalResidue({ ...safe, baseContainsTip: true, [key]: false }).action, 'retain');
});

test('completed change residue waits for Paseo workspace release', () => {
  assert.equal(assessLocalResidue({ ...safe, producer: 'completed-change', baseContainsTip: true, workspaceReleased: false }).reason, 'workspace-still-owned-by-paseo');
});

test('expected-tip races cancel mutation', () => {
  const before = assessLocalResidue({ ...safe, baseContainsTip: true });
  assert.equal(recheckLocalResidue(before, { ...safe, expectedTip: 'def', baseContainsTip: true }).reason, 'facts-changed-before-mutation');
});
