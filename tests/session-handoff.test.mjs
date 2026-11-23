import './support/git-isolation.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp, writeFile, rm, readFile, utimes } from 'node:fs/promises';
import { existsSync, statSync, readdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, basename } from 'node:path';
import { execFileSync } from 'node:child_process';
import { sessionHandoff, handoffResult } from '../.openspec-kit/lib/session-handoff/index.mjs';

/** An injected admitting reading, so tests that count Paseo calls do not depend on the host's memory. */
const admit = async () => ({ status: 'admitted' });

const packet = 'Owner-approved continuation\nUnicode: π\n' + 'x'.repeat(140_000);

for (const operation of ['start', 'wait', 'collect', 'end', 'detach']) {
  test(`manual ${operation} preserves the complete packet`, async () => {
    assert.deepEqual(await sessionHandoff(operation, { packet }), {
      implementation: 'manual', status: 'fallback', reason: 'manual-handoff', manualHandoff: packet,
    });
  });
}

test('every non-success result carries the original packet', async () => {
  for (const status of ['fallback', 'refused', 'ambiguous']) {
    assert.equal(handoffResult('paseo', status, 'failure', packet).manualHandoff, packet);
  }
  for (const options of [{ implementation: 'unknown', packet }, { packet: null }]) {
    const result = await sessionHandoff('start', options);
    assert.equal(result.status, 'refused');
    assert.equal(result.manualHandoff, options.packet);
  }
  assert.equal((await sessionHandoff('unknown', { packet })).manualHandoff, packet);
});

test('manual CLI reads a large UTF-8 packet from a file and returns it intact', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'osgk-manual-handoff-'));
  try {
    const path = join(dir, 'packet.txt');
    await writeFile(path, packet, { mode: 0o600 });
    const result = JSON.parse(execFileSync(process.execPath, [
      '.openspec-kit/bin/session-handoff.mjs', 'start', '--implementation', 'manual', '--packet-file', path,
    ], { encoding: 'utf8', maxBuffer: 1_000_000 }));
    assert.equal(result.manualHandoff, packet);
    assert.equal(result.status, 'fallback');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});


import { mkdir } from 'node:fs/promises';
import { snapshotRepository, compareSnapshots } from '../.openspec-kit/lib/session-handoff/snapshot.mjs';

test('repository post-check rejects each protected mutation and admits only residue', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'osgk-review-snapshot-'));
  const git = (...args) => execFileSync('git', ['-C', directory, ...args], { encoding: 'utf8' });
  try {
    git('init', '-b', 'main');
    await writeFile(join(directory, 'tracked'), 'original');
    await writeFile(join(directory, '.gitignore'), 'ignored\n');
    git('add', '.'); git('commit', '-m', 'baseline');
    await writeFile(join(directory, 'ignored'), 'original');
    const baseline = await snapshotRepository(directory);
    assert.equal(compareSnapshots(baseline, await snapshotRepository(directory)).status, 'completed');
    const cases = [
      ['commit', async () => { git('commit', '--allow-empty', '-m', 'unexpected'); }, async () => { git('reset', '--hard', baseline.head); }],
      ['staged', async () => { await writeFile(join(directory, 'tracked'), 'staged'); git('add', 'tracked'); }, async () => { git('reset', '--hard', baseline.head); }],
      ['tracked', async () => { await writeFile(join(directory, 'tracked'), 'modified'); }, async () => { git('checkout', '--', 'tracked'); }],
      ['untracked', async () => { await writeFile(join(directory, 'new'), 'unexpected'); }, async () => { await rm(join(directory, 'new')); }],
      ['own branch', async () => { git('update-ref', 'refs/heads/main', git('commit-tree', 'HEAD^{tree}', '-p', 'HEAD', '-m', 'moved').trim()); }, async () => { git('reset', '--hard', baseline.head); }],
      ['ignored', async () => { await writeFile(join(directory, 'ignored'), 'modified'); }, async () => { await writeFile(join(directory, 'ignored'), 'original'); }],
      ['config', async () => { git('config', 'osgk.unexpected', 'true'); }, async () => { git('config', '--unset', 'osgk.unexpected'); }],
    ];
    for (const [label, mutate, restore] of cases) {
      const before = await snapshotRepository(directory);
      await mutate();
      assert.equal(compareSnapshots(before, await snapshotRepository(directory)).status, 'refused', label);
      await restore();
    }
    const beforeParallel = await snapshotRepository(directory);
    const other = `${directory}-other`;
    git('branch', 'parallel'); git('worktree', 'add', other, 'parallel');
    execFileSync('git', ['-C', other, 'commit', '--allow-empty', '-m', 'parallel work'], { encoding: 'utf8' });
    await writeFile(join(other, 'tracked'), 'stash');
    execFileSync('git', ['-C', other, 'stash', 'push', '-m', 'parallel'], { encoding: 'utf8' });
    const parallel = compareSnapshots(beforeParallel, await snapshotRepository(directory));
    assert.equal(parallel.status, 'completed', `parallel work elsewhere: ${parallel.differences}`);
    git('stash', 'drop'); git('worktree', 'remove', '--force', other);
    const beforeResidue = await snapshotRepository(directory);
    await mkdir(join(directory, '.pi', 'git'), { recursive: true });
    await writeFile(join(directory, '.pi', 'git', 'runtime'), 'allowed');
    assert.equal(compareSnapshots(beforeResidue, await snapshotRepository(directory)).status, 'completed');
  } finally { await rm(directory, { recursive: true, force: true }); }
});


test('Paseo lifecycle sequence sends a large packet by private file and detaches once', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-launch-stub-'));
  const repository = join(root, 'repository'); const workspace = join(root, 'workspace');
  await mkdir(repository); await mkdir(workspace);
  try {
    for (const named of [false, true]) {
      const calls = []; let sentPath; let sentText;
      const options = {
        implementation: 'paseo', platform: 'linux', env: {}, feedback: packet, checkAdmission: admit,
        repository, change: 'x', branch: 'change/x', checkpoint: 'abc', entry: 'osgk-change-execute',
        approval: { ownerWords: 'Start execution' },
        ...(named ? { model: 'provider/model', thinking: 'high' } : {}),
        launcher: { executable: '/stub/paseo' },
        inspectCheckout: () => ({ repositoryRoot: repository }),
        inspectWorktrees: () => [{ cwd: workspace, branch: 'change/x', checkpoint: 'abc' }],
        run: async args => {
          calls.push(args);
          if (args[0] === 'provider') return JSON.stringify(args[1] === 'ls' ? [{ provider: 'pi', status: 'available' }, { provider: 'pi-reviewer', status: 'available' }] : [{ id: 'provider/model', thinkingOptionIds: ['low', 'high'] }, { id: 'm', thinkingOptionIds: ['low'] }]);
          if (args[0] === 'project') return JSON.stringify([{ projectId: 'p1', name: 'repository', path: repository }]);
          if (args[0] === 'workspace') return JSON.stringify([{ workspaceId: 'w1', cwd: workspace, project: 'repository', name: 'change/x', isolation: 'worktree' }]);
          if (args[0] === 'run') return JSON.stringify({ agentId: 'new-session' });
          if (args[0] === 'inspect') return JSON.stringify({ Id: 'new-session', Archived: false, Provider: 'pi', Model: 'provider/model', Thinking: 'high', Cwd: workspace, ParentAgentId: 'parent' });
          if (args[0] === 'send') { sentPath = args[args.indexOf('--prompt-file') + 1]; sentText = await (await import('node:fs/promises')).readFile(sentPath, 'utf8'); }
          return '{}';
        },
      };
      const result = await sessionHandoff('start', options);
      if (!named) { assert.equal(result.status, 'refused'); assert.equal(result.reason, 'model-choice-required'); assert.equal(calls.length, 0); continue; }
      assert.equal(result.status, 'launched');
      assert.deepEqual(calls.map(args => args[0]), ['project', 'workspace', 'ls', 'provider', 'provider', 'ls', 'run', 'inspect', 'wait', 'send', 'agent']);
      assert.equal(calls.find(a => a[0] === 'run')[calls.find(a => a[0] === 'run').indexOf('--provider') + 1], 'pi');
      assert.equal(calls.find(a => a[0] === 'run').includes('--model'), named);
      assert.equal(calls.find(a => a[0] === 'run').includes('--thinking'), named);
      assert(!calls.flat().includes('--cwd')); assert(!calls.flat().includes('--new-workspace'));
      assert(!calls.flat().some(value => value.includes(packet)));
      assert.equal(sentText, composeLifecyclePacket({ ...options, workspaceId: 'w1', selection: result.selection }));
      assert(sentText.startsWith('Launch approval:') && sentText.endsWith(packet));
      assert(sentText.includes('\n\nInvoke the osgk-change-execute skill (.agents/skills/osgk-change-execute/SKILL.md) for target x.\n\n## Owner feedback\n\n'));
      await assert.rejects((await import('node:fs/promises')).access(sentPath));
    }
  } finally { await rm(root, { recursive: true, force: true }); }
});

test('Paseo launch refuses unsupported environments before invoking the CLI', async () => {
  for (const extra of [{ platform: 'win32' }, { env: { PASEO_HOST: 'ssh://remote' } }, { provider: 'pi-reviewer' },
    { launcher: { executable: null, error: 'launcher-not-found' } }]) {
    let calls = 0;
    const result = await sessionHandoff('start', { implementation: 'paseo', feedback: packet, platform: 'linux', env: {},
      change: 'x', branch: 'change/x', checkpoint: 'abc', entry: 'osgk-change-execute',
      approval: { ownerWords: 'start' },
      run: () => { calls++; throw new Error('must not run'); }, ...extra });
    assert.equal(calls, 0); assert(result.manualHandoff.startsWith('Launch approval:') && result.manualHandoff.endsWith(packet));
  }
});

test('Paseo mismatch, timeout and failed send never retry a start', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-refuse-stub-'));
  const repository = join(root, 'repository'); const workspace = join(root, 'workspace');
  await mkdir(repository); await mkdir(workspace);
  try {
    for (const failure of ['checkpoint', 'cwd', 'timeout', 'send', 'start']) {
      const calls = [];
      const result = await sessionHandoff('start', {
        implementation: 'paseo', feedback: packet, platform: 'linux', env: {}, repository, checkAdmission: admit,
        change: 'x', branch: 'change/x', checkpoint: 'abc', entry: 'osgk-change-execute',
        approval: { ownerWords: 'start' }, model: 'm', thinking: 'low',
        launcher: { executable: '/stub/paseo' }, inspectCheckout: () => ({ repositoryRoot: repository }),
        inspectWorktrees: () => [{ cwd: workspace, branch: 'change/x', checkpoint: failure === 'checkpoint' ? 'other' : 'abc' }],
        run: async args => {
          calls.push(args);
          if (args[0] === 'provider') return JSON.stringify(args[1] === 'ls' ? [{ provider: 'pi', status: 'available' }, { provider: 'pi-reviewer', status: 'available' }] : [{ id: 'provider/model', thinkingOptionIds: ['low', 'high'] }, { id: 'm', thinkingOptionIds: ['low'] }]);
          if (args[0] === 'project') return JSON.stringify([{ projectId: 'p1', name: 'repository', path: repository }]);
          if (args[0] === 'workspace') return JSON.stringify([{ workspaceId: 'w1', cwd: workspace, project: 'repository', name: 'change/x', isolation: 'worktree' }]);
          if (args[0] === 'run') { if (failure === 'start') throw new Error('timeout'); return '{"agentId":"new-session"}'; }
          if (args[0] === 'wait' && failure === 'timeout') throw new Error('timeout');
          if (args[0] === 'inspect') return JSON.stringify({ Id: 'new-session', Archived: false, Provider: 'pi', Model: 'm', Thinking: 'low', Cwd: failure === 'cwd' ? repository : workspace });
          if (args[0] === 'send') throw new Error('failed send');
          return '{}';
        },
      });
      assert(result.manualHandoff.startsWith('Launch approval:') && result.manualHandoff.endsWith(packet), failure);
      assert.equal(calls.filter(args => args[0] === 'run').length, failure === 'checkpoint' ? 0 : 1);
      if (failure !== 'send') assert(!calls.some(args => args[0] === 'send'), failure);
    }
  } finally { await rm(root, { recursive: true, force: true }); }
});


import { checkReviewerProfile as checkProfile, REVIEW_LABEL } from '../.openspec-kit/lib/session-handoff/review.mjs';

function reviewerConfig(bridge, change = config => config) {
  return change({ agents: { providers: {
    pi: { command: ['/bin/pi'] },
    'pi-reviewer': { extends: 'pi', command: ['/bin/pi', '--no-extensions', '--extension', bridge, '--no-skills',
      '--no-prompt-templates', '--no-context-files', '--no-mcp', '--no-themes', '--tools', 'read,grep,find,ls'],
    paseoTools: { enabled: false } },
  } } });
}

async function reviewFixture(body) {
  const root = await mkdtemp(join(tmpdir(), 'osgk-review-stub-'));
  const repository = join(root, 'repository'); const workspace = join(root, 'workspace');
  const bridge = join(root, '.pi/agent/npm/node_modules/pi-claude-bridge/src/index.ts');
  await mkdir(repository); await mkdir(workspace); await mkdir(join(bridge, '..'), { recursive: true });
  await writeFile(bridge, ''); await writeFile(join(root, 'other.ts'), '');
  try { await body({ root, repository, workspace, bridge }); } finally { await rm(root, { recursive: true, force: true }); }
}

function reviewOptions({ root, repository, workspace, bridge }, { failure, calls, config } = {}) {
  let sent = '';
  const options = {
    implementation: 'paseo-review', coverage: 'new', round: 1, choice: 'local', model: 'provider/model', thinking: 'low', feedback: packet, platform: 'linux', env: { HOME: root }, checkAdmission: admit,
    repository, change: 'x', branch: 'change/x', checkpoint: 'abc', reviewKind: 'change', baseline: 'base', config: config ?? reviewerConfig(bridge),
    launcher: { executable: '/stub/paseo' }, readContract: () => (failure === 'contract' ? null : STUB_CONTRACT),
    writeDiff: async ({ directory }) => {
      if (failure === 'diff') throw new Error('bad baseline');
      const path = join(directory, 'delivery.diff'); await writeFile(path, 'stub diff'); options.diffPath = path; return path;
    },
    inspectCheckout: () => ({ repositoryRoot: repository }),
    inspectWorktrees: () => [{ cwd: workspace, branch: 'change/x', checkpoint: 'abc' }],
    snapshot: (() => { let n = 0; return async () => {
      if (failure === 'snapshot-error' && n++) throw new Error('unreadable');
      return { head: failure?.includes('mutation') && n++ ? 'changed' : 'same' };
    }; })(),
    run: async args => {
      calls?.push(args);
      if (args[0] === 'provider') return JSON.stringify(args[1] === 'ls' ? [{ provider: 'pi', status: 'available' }, { provider: 'pi-reviewer', status: 'available' }] : [{ id: 'provider/model', thinkingOptionIds: ['low', 'high'] }, { id: 'm', thinkingOptionIds: ['low'] }]);
          if (args[0] === 'project') return JSON.stringify([{ projectId: 'p1', name: 'repository', path: repository }]);
      if (args[0] === 'workspace') return JSON.stringify([{ workspaceId: 'w1', cwd: workspace, project: 'repository', name: 'change/x', isolation: 'worktree' }]);
      if (args[0] === 'run') {
        if (failure?.includes('start-malformed')) return 'not json';
        return JSON.stringify(failure?.includes('start-no-id') ? {} : { agentId: 'new-review' });
      }
      if (args[0] === 'wait' && failure?.includes('timeout') && args[2] !== '30') throw new Error('timeout');
      if (args[0] === 'wait') return options.wait ? options.wait(args) : JSON.stringify({ agentId: args[1], status: 'idle' });
      if (args[0] === 'inspect') return JSON.stringify({ Id: 'new-review', Archived: false, Cwd: workspace, Provider: 'pi-reviewer',
        Model: failure === 'pair' ? 'provider/default' : 'provider/model', Thinking: 'low' });
      if (args[0] === 'archive' && failure === 'cleanup') throw new Error('archive failed');
      if (args[0] === 'send') sent = options.sent = readFileSync(args[args.indexOf('--prompt-file') + 1], 'utf8');
      if (args[0] === 'logs' && args.length === 2 && options.logSize) return 'x'.repeat(options.logSize());
      if (args[0] === 'logs') {
        const body = failure === 'empty' ? ''
          : failure === 'oversized' ? 'z'.repeat(256 * 1024 + 1)
          : failure === 'numbered' ? '<<<OSGK-REVIEW-RESULT\nNo findings.\n**Limitation 1: none**\nOSGK-REVIEW-RESULT>>>'
          : failure === 'prose' ? '<<<OSGK-REVIEW-RESULT\nLimitations of this review are minor.\nOSGK-REVIEW-RESULT>>>'
          : failure?.includes('malformed') ? 'no markers'
          : failure === 'no-limitations' ? '<<<OSGK-REVIEW-RESULT\nNo findings.\nOSGK-REVIEW-RESULT>>>'
          : '<<<OSGK-REVIEW-RESULT\nNo findings.\n## Limitations\nNone.\nOSGK-REVIEW-RESULT>>>';
        return failure === 'unlocated' ? body : `[User] ${await sent}\n${body}`;
      }
      return '{}';
    },
  };
  return options;
}

const STUB_CONTRACT = '## Stage 1 — inspect and challenge\nStub contract.';

test('pi-reviewer profile check enforces configured read-only access', async () => {
  await reviewFixture(async ({ root, bridge }) => {
    const checkReviewerProfile = (config, home = root) => checkProfile(config, home);
    assert.equal(checkReviewerProfile(reviewerConfig(bridge)).ok, true);
    assert.equal(checkReviewerProfile(reviewerConfig(bridge, c => { c.agents.providers['pi-reviewer'].command[3] = join(root, 'other.ts'); return c; })).reason,
      'reviewer-bridge-entry-missing');
    const cases = {
      'reviewer-profile-missing': c => { delete c.agents.providers['pi-reviewer']; return c; },
      'reviewer-paseo-tools-not-disabled': c => { delete c.agents.providers['pi-reviewer'].paseoTools; return c; },
      'reviewer-env-present': c => { c.agents.providers['pi-reviewer'].env = { A: '1' }; return c; },
      'reviewer-binary-differs': c => { c.agents.providers['pi-reviewer'].command[0] = '/other/pi'; return c; },
      'reviewer-flags-differ': c => { c.agents.providers['pi-reviewer'].command.splice(-1, 1, 'read,bash'); return c; },
      'reviewer-bridge-entry-missing': c => { c.agents.providers['pi-reviewer'].command[3] = '/missing/bridge.ts'; return c; },
    };
    for (const [reason, change] of Object.entries(cases)) {
      assert.equal(checkReviewerProfile(reviewerConfig(bridge, change)).reason, reason);
    }
    const extra = reviewerConfig(bridge, c => { c.agents.providers['pi-reviewer'].command.splice(4, 0, '--extension', bridge); return c; });
    assert.equal(checkReviewerProfile(extra).ok, false);
  });
});

test('local review starts fresh, collects one labeled result and ends the session', async () => {
  await reviewFixture(async paths => {
    const calls = [];
    const options = reviewOptions(paths, { calls });
    const result = await sessionHandoff('start', options);
    const sentText = await options.sent;
    assert.equal(sentText, composeReviewPacket(STUB_CONTRACT, reviewIdentity(options), packet));
    assert(sentText.includes(`Delivery diff: ${options.diffPath} (git diff --stat and git diff base..abc, written by the helper).`));
    assert(!options.diffPath.startsWith(paths.workspace));
    assert(!existsSync(options.diffPath));
    assert(sentText.startsWith(STUB_CONTRACT));
    assert(sentText.includes('Isolated Change Review Stage 1 for change x at change/x@abc, review baseline base.'));
    assert(sentText.indexOf('## Feedback to assess') > sentText.indexOf('## Review identity'));
    assert(!sentText.includes('Supplemental'));
    assert.equal(result.status, 'completed');
    assert.equal(result.reason, 'review-collected');
    assert.deepEqual(result.validation.problems, []);
    assert(sentText.includes('<<<OSGK-REVIEW-RESULT') && sentText.includes('OSGK-REVIEW-RESULT>>>') && sentText.includes('Limitations'));
    assert.equal(result.intake, reviewIntake(options));
    assert(result.intake.startsWith('Stage 1 result received for Change Review of x at abc.'));
    assert.equal(result.label, REVIEW_LABEL);
    assert.equal(result.review, 'No findings.\n## Limitations\nNone.');
    assert.equal(result.manualHandoff, undefined);
    assert.deepEqual(calls.map(args => args[0]), ['project', 'workspace', 'provider', 'provider', 'ls', 'run', 'inspect', 'wait', 'send', 'wait', 'logs', 'stop', 'archive']);
    const run = calls.find(args => args[0] === 'run');
    assert.equal(run[run.indexOf('--provider') + 1], 'pi-reviewer');
    assert(calls.filter(args => ['send', 'wait', 'logs', 'stop', 'archive', 'inspect'].includes(args[0])).every(args => args[1] === 'new-review'));
    assert(!calls.flat().some(value => value.includes(packet)));
  });
});

test('format warnings preserve text and the frozen external handoff', async () => {
  await reviewFixture(async paths => {
    for (const failure of ['numbered', 'no-limitations', 'malformed', 'prose']) {
      const options = reviewOptions(paths, { failure });
      const result = await sessionHandoff('start', options);
      assert.equal(result.status, 'completed');
      assert.equal(result.validation.bytes, Buffer.byteLength(result.review));
      assert.equal(result.validation.limit, 256 * 1024);
      if (failure === 'numbered') {
        assert.equal(result.reason, 'review-collected');
        assert.deepEqual(result.validation.problems, []);
        assert.equal(result.manualHandoff, undefined);
      } else {
        assert.equal(result.reason, 'review-collected-with-warnings');
        assert.deepEqual(result.validation.problems, failure === 'malformed'
          ? ['missing-markers', 'missing-limitations'] : ['missing-limitations']);
        assert(result.review.length > 0);
        assert.equal(result.intake, reviewIntake({ ...options, flagged: true }));
        assert(result.intake.startsWith('Validation flagged problems'));
        assert.equal(result.manualHandoff, await options.sent);
        assert.equal(result.externalReviewer, true);
        assert.equal(result.stage1ContractIncluded, true);
        assert.equal(result.askBeforePublication, false);
      }
    }
  });
});

test('collection and safety failures return the external handoff without partial results', async () => {
  await reviewFixture(async paths => {
    const diffCalls = [];
    const diffResult = await sessionHandoff('start', reviewOptions(paths, { failure: 'diff', calls: diffCalls }));
    assert.equal(diffResult.reason, 'review-diff-unavailable');
    assert(!diffCalls.some(args => ['run', 'send'].includes(args[0])));
    for (const failure of ['timeout', 'empty', 'oversized', 'unlocated', 'mutation', 'malformed+mutation', 'timeout+mutation', 'cleanup', 'pair', 'snapshot-error',
      'start-malformed', 'start-no-id', 'start-malformed+mutation', 'start-no-id+mutation']) {
      const calls = [];
      const result = await sessionHandoff('start', reviewOptions(paths, { failure, calls }));
      assert.notEqual(result.status, 'completed', failure); assert.equal(result.intake, undefined, failure);
      assert.equal(result.review, undefined, failure);
      assert.equal(result.externalReviewer, true, failure);
      assert(result.manualHandoff.startsWith(STUB_CONTRACT) && result.manualHandoff.endsWith(packet), failure);
      assert.equal(result.stage1ContractIncluded, true, failure);
      assert.equal(calls.filter(args => args[0] === 'run').length, 1, failure);
      if (!failure.startsWith('start-')) assert(calls.some(args => args[0] === 'archive'), failure);
      if (['empty', 'oversized', 'unlocated'].includes(failure)) assert.equal(result.reason, `review-result-${failure}`);
      if (failure === 'snapshot-error') assert.equal(result.reason, 'review-post-check-unavailable');
      if (failure.startsWith('start-')) assert(!calls.some(args => ['stop', 'archive', 'send'].includes(args[0])), failure);
      if (failure.includes('mutation')) assert.equal(result.reason, 'review-post-check-failed', failure);
      if (failure === 'cleanup') assert.equal(result.reason, 'review-cleanup-failed');
      if (failure === 'pair') { assert.equal(result.reason, 'observed-pair-mismatch'); assert(!calls.some(args => args[0] === 'send')); }
    }
  });
});

test('external choice, bad profiles and publication needs start no session', async () => {
  await reviewFixture(async paths => {
    const variants = [
      { choice: 'external' }, { choice: 'external', needsPublication: true }, { thinking: undefined },
      { readContract: () => null },
      { config: reviewerConfig(paths.bridge, c => { delete c.agents.providers['pi-reviewer']; return c; }) },
      { config: reviewerConfig(paths.bridge, c => { c.agents.providers['pi-reviewer'].command[1] = '--extensions'; return c; }) },
    ];
    for (const extra of variants) {
      const calls = [];
      const result = await sessionHandoff('start', { ...reviewOptions(paths, { calls }), ...extra });
      assert.equal(calls.length, 0);
      assert.equal(result.externalReviewer, true);
      const contractIncluded = !extra.readContract;
      assert.equal(result.stage1ContractIncluded, contractIncluded);
      assert.equal(result.manualHandoff, composeReviewPacket(contractIncluded ? STUB_CONTRACT : null, reviewIdentity(reviewOptions(paths)), packet));
      assert.equal(result.askBeforePublication, Boolean(extra.needsPublication));
    }
  });
});

import { readStage1Contract, composeReviewPacket, reviewIdentity, reviewIntake, awaitReview, reviewStateRoot,
  WAIT_SECONDS, STALL_SECONDS, OVERALL_SECONDS, FINISH_RESERVE_SECONDS } from '../.openspec-kit/lib/session-handoff/review.mjs';
import { composeLifecyclePacket, composeWorkPacket, readSourceSession } from '../.openspec-kit/lib/session-handoff/paseo.mjs';

const approval = { ownerWords: 'Approve' };

test('Paseo packets are composed from fields; free text and misplaced meaning start nothing', async () => {
  const base = { platform: 'linux', env: {}, change: 'x', branch: 'change/x', checkpoint: 'abc', approval,
    launcher: { executable: '/stub/paseo' } };
  const cases = [
    [{ implementation: 'paseo', entry: 'osgk-change-execute', packet: 'Implement tasks 1-3 only.' }, 'free-packet-text-refused'],
    [{ implementation: 'paseo-review', coverage: 'new', round: 1, choice: 'local', reviewKind: 'plan', packet: 'Focus on X.' }, 'free-packet-text-refused'],
    [{ implementation: 'paseo', entry: 'osgk-change-initiate', readSource: () => null }, 'source-session-unavailable'],
    [{ implementation: 'paseo', entry: 'osgk-manage-documentation' }, 'lifecycle-entry-unknown'],
    [{ implementation: 'paseo-review', coverage: 'new', round: 1, choice: 'local', model: 'm', thinking: 'low', reviewKind: 'change' }, 'review-identity-missing'],
  ];
  for (const [extra, reason] of cases) {
    let calls = 0;
    const result = await sessionHandoff('start', { ...base, ...extra, readContract: () => STUB_CONTRACT, run: () => { calls++; } });
    assert.equal(result.reason, reason, reason); assert.equal(calls, 0, reason);
  }
});

test('the Initiate packet is the header, the routing line and the source-session reference only', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'osgk-source-'));
  try {
    const sessionFile = join(dir, 'session.jsonl'); await writeFile(sessionFile, '');
    const env = { PASEO_AGENT_ID: 'agent-1', OSGK_PI_ACTION_CONTEXT: JSON.stringify({ sessionId: 'pi-1', sessionFile }) };
    const sourceSession = readSourceSession(env);
    assert.deepEqual(sourceSession, { paseoAgentId: 'agent-1', piSessionId: 'pi-1', sessionFile });
    assert.equal(readSourceSession({ OSGK_PI_ACTION_CONTEXT: JSON.stringify({ sessionFile: join(dir, 'missing') }) }), null);
    assert.equal(readSourceSession({}), null);
    const parts = composeLifecyclePacket({ approval, change: 'x', entry: 'osgk-change-initiate', branch: 'change/x',
      checkpoint: 'abc', workspaceId: 'w1', model: 'm', thinking: 'low', sourceSession }).split('\n\n');
    assert(parts[0].startsWith('Launch approval:') && parts[0].includes('in workspace w1.'));
    assert.equal(parts[1], 'Invoke the osgk-change-initiate skill (.agents/skills/osgk-change-initiate/SKILL.md) for target x.');
    assert.equal(parts[2], '## Source session');
    assert(parts[3].startsWith(`Paseo agent agent-1; Pi session pi-1, file ${sessionFile}.`));
    assert.equal(parts.length, 4);
  } finally { await rm(dir, { recursive: true, force: true }); }
});

test('the Paseo CLI takes request fields without a packet file', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'osgk-cli-fields-'));
  try {
    const path = join(dir, 'request.json');
    await writeFile(path, JSON.stringify({ choice: 'external', coverage: 'new', round: 1, reviewKind: 'plan', change: 'x', branch: 'change/x', checkpoint: 'abc', feedback: 'F' }));
    const stdout = execFileSync(process.execPath, ['.openspec-kit/bin/session-handoff.mjs', 'start',
      '--implementation', 'paseo-review', '--request-file', path], { encoding: 'utf8' });
    const result = JSON.parse(stdout);
    assert.equal(result.reason, 'external-choice');
    assert(result.manualHandoff.includes('## Review identity') && result.manualHandoff.endsWith('## Feedback to assess\n\nF'));
  } finally { await rm(dir, { recursive: true, force: true }); }
});

test('Paseo stderr stays out of the helper output when a caller merges the streams', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'osgk-paseo-stderr-'));
  try {
    const stub = join(dir, 'paseo');
    await writeFile(stub, '#!/bin/sh\necho "Using workspace stub" >&2\necho "[]"\n', { mode: 0o755 });
    const output = execFileSync('sh', ['-c', `"${process.execPath}" .openspec-kit/bin/session-handoff.mjs profile --kind plan 2>&1`],
      { encoding: 'utf8', env: { ...process.env, PASEO_CLI: stub } });
    assert.equal(JSON.parse(output).status, 'completed');
    assert(!output.includes('Using workspace'));
  } finally { await rm(dir, { recursive: true, force: true }); }
});

test('the shared Stage 1 contract is read whole from the standard', () => {
  const contract = readStage1Contract(process.cwd());
  assert(contract.startsWith('## Stage 1 — inspect and challenge\n'));
  assert(contract.includes('Stage 1 returns only material findings and limitations.'));
  assert(contract.includes('#### For a delivered target'));
  assert(!/^## (?!Stage 1 — inspect)/m.test(contract));
  assert.equal(readStage1Contract('/nonexistent'), null);
});

test('Paseo exposes only start and close-source and refuses other operations without running a command', async () => {
  for (const implementation of ['paseo', 'paseo-review']) {
    for (const operation of ['wait', 'collect', 'end', 'detach']) {
      let calls = 0;
      const result = await sessionHandoff(operation, { implementation, packet, run: () => { calls++; } });
      assert.equal(result.reason, 'paseo-start-only'); assert.equal(result.manualHandoff, packet); assert.equal(calls, 0);
    }
  }
});

test('one command derives the target from the worktree', async () => {
  const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
  const directory = await mkdtemp(join(tmpdir(), 'osgk-derive-'));
  const git = (...args) => execFileSync('git', ['-C', directory, ...args], { encoding: 'utf8' }).trim();
  try {
    git('init', '-b', 'change/demo'); git('-c', 'user.email=t@example.invalid', '-c', 'user.name=T', 'commit', '--allow-empty', '-m', 'c');
    const head = git('rev-parse', 'HEAD');
    const review = await main(['start', '--kind', 'change', '--coverage', 'new', '--round', '1', '--baseline', 'HEAD', '--choice', 'external'], directory);
    assert.equal(review.reason, 'external-choice');
    assert(review.manualHandoff.includes(`Isolated Change Review Stage 1 for change demo at change/demo@${head}, review baseline ${head}.`));
    assert(review.manualHandoff.includes(`Change files: openspec/changes/demo/ at ${head}.`));
    const launch = await main(['start', '--entry', 'osgk-manage-documentation', '--approval', 'go', '--model', 'm', '--thinking', 'low'], directory);
    assert.equal(launch.reason, 'lifecycle-entry-unknown');
    assert(launch.manualHandoff.includes(`for change demo (submit --target demo) / osgk-manage-documentation at change/demo@${head}`));
    assert.equal((await main(['start', '--kind', 'plan', '--bogus', 'x'], directory)).status, 'refused');
  } finally { await rm(directory, { recursive: true, force: true }); }
});

test('a work session carries the owner-approved task verbatim and starts nothing without it', async () => {
  const task = 'Run the real compaction check: establish READ-ONLY, make 8 reads, stop.';
  const sourceSession = { paseoAgentId: 'a1', piSessionId: 'p1', sessionFile: '/s.jsonl' };
  const parts = composeWorkPacket({ approval, change: 'x', branch: 'change/x', checkpoint: 'abc', workspaceId: 'w1',
    model: 'm', thinking: 'low', sourceSession, task, taskSource: 'owner' }).split('\n\n');
  assert(parts[0].startsWith('Work session approval:') && parts[0].includes('not a lifecycle handoff'));
  assert.deepEqual(parts.slice(1, 3), ['## Owner-approved task', task]);
  assert.equal(parts[3], '## Source session'); assert.equal(parts.length, 5);
  const base = { implementation: 'paseo', platform: 'linux', env: {}, change: 'x', branch: 'change/x', checkpoint: 'abc',
    approval, work: true, model: 'm', thinking: 'low', readSource: () => null, launcher: { executable: '/stub/paseo' } };
  for (const [extra, reason] of [[{ task: '' }, 'work-task-required-without-entry'],
    [{ task, entry: 'osgk-change-execute' }, 'work-task-required-without-entry'],
    [{ task, approval: {} }, 'approval-missing'],
    [{ task, model: undefined }, 'model-choice-required'], [{ task, thinking: undefined }, 'model-choice-required']]) {
    let calls = 0;
    const result = await sessionHandoff('start', { ...base, ...extra, run: () => { calls++; } });
    assert.equal(result.reason, reason); assert.equal(calls, 0);
  }
  const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
  const dir = await mkdtemp(join(tmpdir(), 'osgk-work-'));
  try {
    const path = join(dir, 'task.txt'); await writeFile(path, task);
    const cli = await main(['start', '--work', '--task-file', path, '--model', 'm', '--thinking', 'low'], process.cwd());
    assert.equal(cli.reason, 'approval-missing');
    assert.match(cli.problems[0].fix, /existing request words or the recorded approval/);
    assert(cli.manualHandoff.includes(`## Task (written by the agent from the owner's request)\n\n${task}`));
    const owner = await main(['start', '--work', '--task-file', path, '--task-source', 'owner', '--model', 'm', '--thinking', 'low'], process.cwd());
    assert(owner.manualHandoff.includes(`## Owner-approved task\n\n${task}`));
  } finally { await rm(dir, { recursive: true, force: true }); }
});

test('the helper writes the delivery diff, and a bad baseline refuses before Paseo', async () => {
  const { writeReviewDiff } = await import('../.openspec-kit/lib/session-handoff/review.mjs');
  const directory = await mkdtemp(join(tmpdir(), 'osgk-diff-repo-'));
  const out = await mkdtemp(join(tmpdir(), 'osgk-diff-out-'));
  const git = (...args) => execFileSync('git', ['-C', directory, ...args], { encoding: 'utf8' });
  try {
    git('init', '-q');
    await writeFile(join(directory, 'a.txt'), 'one\n'); git('add', '.'); git('commit', '-qm', 'base');
    const base = git('rev-parse', 'HEAD').trim();
    await writeFile(join(directory, 'a.txt'), 'two\n'); git('commit', '-qam', 'tip');
    const tip = git('rev-parse', 'HEAD').trim();
    const text = await readFile(await writeReviewDiff({ cwd: directory, baseline: base, checkpoint: tip, directory: out }), 'utf8');
    assert(text.includes('a.txt | 2 +-') && text.includes('-one') && text.includes('+two'));
  } finally { await rm(directory, { recursive: true, force: true }); await rm(out, { recursive: true, force: true }); }
});

import { validatePair, buildTitle } from '../.openspec-kit/lib/session-handoff/launch.mjs';

const inventoryRun = async args => JSON.stringify(args[1] === 'ls'
  ? [{ provider: 'pi', status: 'available' }]
  : [{ id: 'exact/model', thinkingOptionIds: ['low'] }]);

test('launch validates exact IDs and thinking without starting', async () => {
  const calls = []; const run = args => { calls.push(args); return inventoryRun(args); };
  assert.equal((await validatePair({ run, provider: 'pi', model: 'exact/model', thinking: 'low' })).ok, true);
  for (const model of ['unknown', 'opus 5.5']) {
    const result = await validatePair({ run, provider: 'pi', model, thinking: 'low' });
    assert.equal(result.reason, 'model-unavailable'); assert.deepEqual(result.validIds, ['exact/model']);
  }
  assert.equal((await validatePair({ run, provider: 'pi', model: 'exact/model', thinking: 'high' })).reason, 'thinking-unsupported');
  assert.equal((await validatePair({ run, provider: 'missing', model: 'exact/model', thinking: 'low' })).reason, 'provider-unavailable');
  assert(!calls.some(a => a[0] === 'run'));
});

test('launch titles show the session kind, omit the change and handoff text, and keep the marker', () => {
  for (const [entry, title] of [['osgk-change-initiate', 'Plan #3'], ['osgk-plan-review', 'Plan #3'], ['osgk-change-update', 'Plan #3'],
    ['osgk-change-review', 'Plan #3'], ['osgk-change-execute', 'Execute #3'], ['osgk-change-complete', 'Complete #3'], [undefined, 'Work #3']])
    assert.equal(buildTitle({ kind: kindForEntry(entry), number: 3, marker: '1234abcd' }).title, `${title} [1234abcd]`);
  assert.equal(buildTitle({ kind: 'Review', number: 2, marker: '1234abcd' }).title, 'Review #2 [1234abcd]');
  assert.equal(buildTitle({ kind: 'Plan', marker: '1234abcd' }).title, 'Plan [1234abcd]');
  assert.throws(() => buildTitle({ kind: 'secret-change', number: 1, marker: '1234abcd' }), /invalid-session-kind/);
  assert.throws(() => buildTitle({ kind: 'Execute', number: 12, marker: '1234abcd', limit: 10 }), /title-cannot-fit/);
});


import { launchSession, isTitleRejection, kindForEntry } from '../.openspec-kit/lib/session-handoff/launch.mjs';

function titleFailure() {
  return Object.assign(new Error('validation failed'), { status: 1, stderr: JSON.stringify({ error: {
    code: 'AGENT_CREATE_FAILED', message: 'Failed to create agent: ' + JSON.stringify([{
      origin: 'string', code: 'too_big', maximum: 200, inclusive: true, path: ['config', 'title'],
      message: 'Too big: expected string to have <=200 characters',
    }]),
  } }) });
}

async function launchCase({ failure = new Error('title transport timeout'), entries = [], inspect = {}, secondFailure, listFailure, title } = {}) {
  const calls = []; let starts = 0;
  const observed = { Id: 'new', Archived: false, Cwd: process.cwd(), Provider: 'pi', Model: 'exact/model', Thinking: 'low', ...inspect };
  const result = await launchSession({ provider: 'pi', model: 'exact/model', thinking: 'low', workspaceId: 'w',
    cwd: process.cwd(), kind: 'Plan', marker: '1234abcd', title,
    run: async args => {
      calls.push(args);
      if (args[0] === 'provider') return inventoryRun(args);
      if (args[0] === 'run') { starts++; if (starts === 1 && failure) throw failure; if (secondFailure) throw secondFailure; return '{"agentId":"new"}'; }
      if (args[0] === 'ls') { if (listFailure) throw Error('list failed'); return JSON.stringify(entries); }
      if (args[0] === 'inspect') { if (inspect === 'failure') throw Error('inspect failed'); return JSON.stringify(observed); }
      throw Error('unexpected call');
    } });
  for (const args of calls.filter(a => a[0] === 'run')) {
    for (const [flag, value] of [['--provider', 'pi'], ['--model', 'exact/model'], ['--thinking', 'low'], ['--workspace', 'w']])
      assert.equal(args[args.indexOf(flag) + 1], value);
  }
  assert(starts <= 2); assert(!calls.some(a => a[0] === 'send'));
  return { result, calls, starts };
}
const candidate = { id: 'new', name: 'OSGK launch [1234abcd]', cwd: process.cwd() };

test('source-qualified title recovery retries once with unchanged identity', async () => {
  const title = 'Plan #1 ' + 'x'.repeat(250) + ' [1234abcd]';
  const { result, starts } = await launchCase({ failure: titleFailure(), title });
  assert.equal(result.status, 'launched'); assert.equal(starts, 2); assert.equal(result.attempts.length, 2);
  assert(result.attempts[1].title.length < title.length); assert(result.attempts[1].title.endsWith('[1234abcd]'));
  assert.equal((await launchCase({ failure: titleFailure(), secondFailure: titleFailure(), title })).result.status, 'refused');
  assert.equal(isTitleRejection(titleFailure(), 'short'), false);
  for (const error of [Object.assign(titleFailure(), { signal: 'SIGTERM' }), Object.assign(titleFailure(), { code: 'ETIMEDOUT' }),
    Object.assign(titleFailure(), { stderr: '{"error":{"code":"AGENT_CREATE_FAILED","message":"title too long"}}' }),
    Object.assign(titleFailure(), { stderr: titleFailure().stderr.replace('200 characters', '201 characters') }),
    Object.assign(titleFailure(), { stderr: (() => { const e = JSON.parse(titleFailure().stderr); const a = JSON.parse(e.error.message.slice('Failed to create agent: '.length)); a[0].unknown = 1; e.error.message = 'Failed to create agent: ' + JSON.stringify(a); return JSON.stringify(e); })() })]) {
    assert.equal(isTitleRejection(error, title), false);
    assert.equal((await launchCase({ failure: error, title })).starts, 1);
  }
});

test('launch numbers the title per kind from sessions listed for the workspace cwd, archived included', async () => {
  const other = { id: 'o', name: 'Plan #9 [aaaaaaaa]', cwd: tmpdir() };
  const { result, calls } = await launchCase({ entries: [{ id: 'a', name: 'Plan #1 [aaaaaaaa]', cwd: process.cwd() },
    { id: 'b', name: 'Plan #2 [bbbbbbbb]', cwd: process.cwd(), status: 'archived' }, { id: 'e', name: 'Execute #1 [cccccccc]', cwd: process.cwd() },
    { id: 'old', name: '#7 plan-review [dddddddd]', cwd: process.cwd() }, { id: 'noname', cwd: process.cwd() }, other] });
  assert.equal(result.titleNumber, 3);
  const start = calls.find(a => a[0] === 'run');
  assert.equal(start[start.indexOf('--title') + 1], 'Plan #3 [1234abcd]');
  assert(calls.findIndex(a => a[0] === 'ls') < calls.findIndex(a => a[0] === 'run'));
});

test('launch proceeds with an unnumbered title when the listing fails or is not an array', async () => {
  const failed = await launchCase({ listFailure: true, failure: null });
  assert.equal(failed.result.status, 'launched'); assert.equal(failed.result.titleNumber, null);
  assert.equal((r => r[r.indexOf('--title') + 1])(failed.calls.find(a => a[0] === 'run')), 'Plan [1234abcd]');
  const r = await launchCase({ entries: { not: 'an array' }, failure: null });
  assert.equal(r.result.status, 'launched'); assert.equal(r.result.titleNumber, null);
});

test('an entry with a missing or unresolvable cwd is not counted and does not remove the number', async () => {
  const { result, calls } = await launchCase({ failure: null, entries: [{ id: 'a', name: 'Plan #1 [aaaaaaaa]', cwd: process.cwd() },
    { id: 'gone', name: 'Plan #2 [bbbbbbbb]', cwd: '/nonexistent/path' }, { id: 'none', name: 'Plan #3 [cccccccc]' }, { id: 'null', name: 'Plan #4 [dddddddd]', cwd: null }] });
  assert.equal(result.status, 'launched'); assert.equal(result.titleNumber, 2);
  const start = calls.find(a => a[0] === 'run');
  assert.equal(start[start.indexOf('--title') + 1], 'Plan #2 [1234abcd]');
});

test('uncertain launch reconciles and inspects before adoption without relying on listing model', async () => {
  const { result, calls, starts } = await launchCase({ entries: [candidate] });
  assert.equal(result.reason, 'session-adopted'); assert.equal(starts, 1);
  assert(calls.findIndex(a => a[0] === 'inspect') > calls.findIndex(a => a[0] === 'ls'));
  assert.equal(result.attempts[0].adoptedSessionId, 'new');
  for (const field of ['Id', 'Archived', 'Provider', 'Model', 'Thinking', 'Cwd']) {
    for (const value of [undefined, field === 'Archived' ? true : 'wrong']) {
      const r = await launchCase({ entries: [candidate], inspect: { [field]: value } });
      assert.equal(r.result.reason, 'launch-outcome-unknown', field); assert.equal(r.starts, 1);
    }
  }
  assert.equal((await launchCase({ entries: [candidate], inspect: 'failure' })).result.reason, 'launch-outcome-unknown');
  assert.equal((await launchCase({ entries: [candidate, { ...candidate, id: 'other' }] })).result.reason, 'launch-duplicate-observed');
  assert.equal((await launchCase({ listFailure: true })).result.reason, 'launch-outcome-unknown');
});

test('unknown errors, model rejection, malformed start and delayed creation never retry', async () => {
  for (const failure of [new Error('title timeout'), new Error('transport title too long'), new Error('unknown model'), new Error('bad JSON')]) {
    const { result, starts } = await launchCase({ failure });
    assert.equal(result.status, 'ambiguous'); assert.equal(result.marker, '1234abcd'); assert.equal(starts, 1);
  }
  // A later session cannot change the already returned decision or trigger a second start.
  const late = []; const returned = await launchCase({ entries: late }); late.push(candidate);
  assert.equal(returned.starts, 1); assert.equal(returned.result.status, 'ambiguous');
});

import { renderReadableYaml } from '../.openspec-kit/lib/agent-action-runtime/yaml.mjs';
import { loadProfiles, selectPair, inspectProfiles, reviewWorkflow, hostProfilePath, seedHostProfile } from '../.openspec-kit/lib/session-handoff/profiles.mjs';
import { stat } from 'node:fs/promises';
import { dirname } from 'node:path';
import { parseReadableYaml } from '../.openspec-kit/lib/agent-action-runtime/yaml.mjs';
const profileBase = { version: 1, 'launch-approval': 'always-ask', roles: {
  planner: { workflows: ['osgk-plan-review', 'osgk-change-review', 'stage-1-plan-review'], default: { model: 'exact/model', thinking: 'low' },
    'first-line': { model: 'exact/model', thinking: 'high' } },
} };
async function profilesFrom(base = profileBase, overlay) {
  return loadProfiles({ root: '/test', readFile: async path => {
    if (path.includes('/.osgk/')) { if (overlay === undefined) throw Object.assign(Error('missing'), { code: 'ENOENT' }); return typeof overlay === 'string' ? overlay : renderReadableYaml(overlay); }
    return renderReadableYaml(base);
  } });
}
test('profiles merge named tiers and workflows, add roles, and fail closed on malformed input', async () => {
  const p = await profilesFrom(profileBase, { version: 1, 'launch-approval': 'ask-on-escalation', roles: {
    planner: { 'first-line': { model: 'other/model', thinking: 'low' } },
    custom: { workflows: ['custom'], default: { model: 'custom/model', thinking: 'low' } },
  } });
  assert.equal(p.usable, true); assert.equal(p.roles.planner.default.model, 'exact/model');
  assert.equal(p.roles.planner['first-line'].model, 'other/model');
  assert.equal(selectPair({ profiles: p, workflow: 'custom' }).pair.model, 'custom/model');
  for (const overlay of ['broken: [', { version: 2, roles: {} }, { version: 1, roles: { planner: { surprising: {} } } },
    { version: 1, roles: { planner: { default: { model: 'only' } } } },
    { version: 1, roles: { custom: { workflows: ['stage-1-plan-review'], default: { model: 'x', thinking: 'low' } } } },
    { version: 1, roles: { other: { workflows: ['osgk-plan-review'], default: { model: 'x', thinking: 'low' } } } }]) {
    const invalid = await profilesFrom(profileBase, overlay); assert.equal(invalid.usable, false);
    assert(invalid.reason.startsWith('profile-invalid:'));
  }
});
test('stage-1-plan-review resolves planner at every tier; references, cycles and uncovered workflows', async () => {
  const p = await profilesFrom(); const approval = { ownerWords: 'yes' };
  assert.equal(selectPair({ profiles: p, workflow: 'stage-1-plan-review', approval }).pair.model, 'exact/model');
  assert.equal(selectPair({ profiles: p, workflow: 'stage-1-plan-review', tier: 'first-line', escalationApproval: 'yes' }).pair.thinking, 'high');
  for (const workflow of ['stage-1-plan-review', 'osgk-plan-review'])
    assert.equal(selectPair({ profiles: p, workflow, tier: 'extraordinary', escalationApproval: 'yes' }).reason, 'owner-pair-required');
  assert.equal(selectPair({ profiles: p, workflow: 'uncovered' }).reason, 'model-choice-required');
  const cyclic = structuredClone(p); cyclic.roles.planner.default = { role: 'planner' };
  assert.equal(selectPair({ profiles: cyclic, workflow: 'stage-1-plan-review', approval }).status, 'unusable');
  cyclic.roles.planner.default = { role: 'unknown' };
  assert.equal(selectPair({ profiles: cyclic, workflow: 'stage-1-plan-review', approval }).status, 'unusable');
});
test('profile approval table covers lifecycle and review, explicit choices win', async () => {
  for (const setting of ['always-ask', 'ask-on-escalation', 'always-external', 'never-ask', 'unknown', undefined]) {
    const base = structuredClone(profileBase); base['launch-approval'] = setting;
    const p = await profilesFrom(base);
    assert.equal(p.launchApproval, ['always-external', 'ask-on-escalation'].includes(setting) ? setting : 'always-ask');
    for (const workflow of ['osgk-plan-review', 'stage-1-plan-review']) {
      const choose = extra => selectPair({ profiles: p, workflow, ...extra });
      const plain = choose({});
      assert.equal(plain.status, setting === 'always-external' ? 'external' : setting === 'ask-on-escalation' ? 'selected' : 'owner-pair-required');
      assert.equal(choose({ approval: { ownerWords: 'yes' } }).status,
        setting === 'always-external' ? 'external' : 'selected');
      assert.equal(choose({ tier: 'first-line' }).reason, setting === 'always-external' ? 'always-external' : 'escalation-approval-required');
      assert.equal(choose({ tier: 'first-line', escalationApproval: 'yes' }).status, setting === 'always-external' ? 'external' : 'selected');
      assert.equal(choose({ ownerPair: { model: 'owner/model', thinking: 'low' } }).source, 'owner-named');
      assert.equal(choose({ choice: 'external' }).reason, 'external-choice');
    }
  }
});

test('review profile preview resolves a different role for each review kind', async () => {
  const profiles = await profilesFrom({ version: 1, 'launch-approval': 'ask-on-escalation', roles: {
    plan: { workflows: ['stage-1-plan-review'], default: { model: 'exact/model', thinking: 'low' } },
    change: { workflows: ['stage-1-change-review'], default: { model: 'exact/model', thinking: 'low' } },
  } });
  assert.equal(reviewWorkflow('plan'), 'stage-1-plan-review');
  for (const reviewKind of ['plan', 'change']) {
    const result = await inspectProfiles({ repository: process.cwd(), reviewKind, profiles,
      platform: 'linux', env: {}, run: async args => JSON.stringify(args[1] === 'ls'
        ? [{ provider: 'pi-reviewer', status: 'available' }]
        : [{ id: 'exact/model', thinkingOptionIds: ['low'] }]) });
    assert.equal(result.status, 'completed'); assert.equal(result.role, reviewKind);
    assert.equal(result.tiers.default.ok, true);
  }
});

test('shipped model roles load through the production YAML reader', async () => {
  const p = await loadProfiles({ root: process.cwd(), env: {} });
  assert.equal(p.usable, true);
  assert(['always-ask', 'ask-on-escalation', 'always-external'].includes(p.launchApproval));
  for (const role of Object.values(p.roles)) {
    assert.equal(typeof role.default.model, 'string'); assert(role.default.model.length > 0);
    assert.equal(typeof role.default.thinking, 'string'); assert(role.default.thinking.length > 0);
  }
  for (const workflow of ['osgk-change-initiate', 'osgk-plan-review', 'osgk-change-execute',
    'osgk-change-review', 'osgk-change-complete', 'osgk-improvement-capture', 'osgk-roadmap-develop', 'stage-1-plan-review', 'stage-1-change-review']) {
    assert.equal(Object.values(p.roles).filter(role => role.workflows?.includes(workflow)).length, 1);
    for (const tier of ['default', 'first-line', 'extraordinary']) {
      // Resolve the pair even when the configured policy selects an external handoff.
      const result = selectPair({ profiles: { ...p, launchApproval: 'ask-on-escalation' }, workflow, tier,
        escalationApproval: 'shape check only' });
      assert(['selected', 'owner-pair-required'].includes(result.status));
      if (result.status === 'selected') {
        assert.equal(typeof result.pair.model, 'string'); assert(result.pair.model.length > 0);
        assert.equal(typeof result.pair.thinking, 'string'); assert(result.pair.thinking.length > 0);
      } else assert.equal(result.reason, 'owner-pair-required');
    }
  }
});


const HOME_ENV = { HOME: '/home/o', XDG_CONFIG_HOME: '/host' };
const kitAt = '/test/.openspec-kit/config/model-roles.yaml';
const projectAt = '/test/.osgk/model-roles.yaml';
const changeAt = name => `/test/openspec/changes/${name}/model-roles.yaml`;
/** A readFile keyed by exact resolved path; unlisted paths are ENOENT, and reads are recorded. */
function layered({ base = profileBase, host, project, changes = {}, env = HOME_ENV, platform = 'linux' } = {}) {
  const files = new Map([[kitAt, base], [hostProfilePath({ env, platform }), host], [projectAt, project],
    ...Object.entries(changes).map(([name, value]) => [changeAt(name), value])]);
  const reads = [];
  const readFile = async path => {
    reads.push(path);
    if (!files.has(path) || files.get(path) === undefined) throw Object.assign(Error('missing'), { code: 'ENOENT' });
    const value = files.get(path);
    return typeof value === 'string' ? value : renderReadableYaml(value);
  };
  return { readFile, reads };
}
const plannerTier = (model, extra = {}) => ({ version: 1, ...extra, roles: { planner: { default: { model, thinking: 'low' } } } });

/** Write a minimal kit default and optional files under a temporary root. */
async function kitFixture(files) {
  const root = await mkdtemp(join(tmpdir(), 'osgk-layers-'));
  for (const [relative, value] of Object.entries(files)) {
    const target = join(root, relative);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, typeof value === 'string' ? value : renderReadableYaml(value));
  }
  return root;
}

test('profiles merge kit, host, project and change in order and record their origins', async () => {
  const all = await loadProfiles({ root: '/test', change: 'a', env: HOME_ENV, platform: 'linux',
    readFile: layered({ host: plannerTier('host/model', { 'launch-approval': 'ask-on-escalation' }),
      project: plannerTier('project/model'), changes: { a: plannerTier('change/model') } }).readFile });
  assert.equal(all.usable, true);
  assert.equal(all.roles.planner.default.model, 'change/model');
  assert.equal(all.origins.planner.default, 'change');
  assert.equal(all.launchApproval, 'ask-on-escalation');
  assert.equal(all.launchApprovalLayer, 'host');
  assert.deepEqual(all.source, ['.openspec-kit/config/model-roles.yaml', '/host/osgk/model-roles.yaml',
    '.osgk/model-roles.yaml', 'openspec/changes/a/model-roles.yaml']);

  const otherChange = await loadProfiles({ root: '/test', change: 'b', env: HOME_ENV, platform: 'linux',
    readFile: layered({ host: plannerTier('host/model'), project: plannerTier('project/model'), changes: { a: plannerTier('change/model') } }).readFile });
  assert.equal(otherChange.roles.planner.default.model, 'project/model');
  assert.equal(otherChange.origins.planner.default, 'project');

  const noProject = await loadProfiles({ root: '/test', env: HOME_ENV, platform: 'linux',
    readFile: layered({ host: plannerTier('host/model') }).readFile });
  assert.equal(noProject.roles.planner.default.model, 'host/model');
  assert.equal(noProject.origins.planner.default, 'host');

  const kitOnly = await loadProfiles({ root: '/test', env: HOME_ENV, platform: 'linux', readFile: layered({}).readFile });
  assert.equal(kitOnly.roles.planner.default.model, 'exact/model');
  assert.equal(kitOnly.origins.planner.default, 'kit');
  assert.equal(kitOnly.launchApprovalLayer, 'kit');
});

test('optional layers are skipped when absent and a malformed layer fails closed', async () => {
  const bare = await loadProfiles({ root: '/test', change: 'a', env: HOME_ENV, platform: 'linux', readFile: layered({}).readFile });
  assert.equal(bare.usable, true);
  assert.deepEqual(bare.source, ['.openspec-kit/config/model-roles.yaml']);
  for (const files of [{ host: 'broken: [' }, { project: 'broken: [' }, { changes: { a: 'broken: [' } }]) {
    const bad = await loadProfiles({ root: '/test', change: 'a', env: HOME_ENV, platform: 'linux', readFile: layered(files).readFile });
    assert.equal(bad.usable, false);
    assert(bad.reason.startsWith('profile-invalid:'));
  }
  const incomplete = await loadProfiles({ root: '/test', env: HOME_ENV, platform: 'linux',
    readFile: layered({ host: { version: 1, roles: { added: { default: { model: 'only' } } } } }).readFile });
  assert.equal(incomplete.usable, false);
  assert(incomplete.reason.startsWith('profile-invalid:'));
});

test('a failing layer names its file whether the read, parse or validation failed', async () => {
  const parsed = await loadProfiles({ root: '/test', change: 'a', env: HOME_ENV, platform: 'linux',
    readFile: layered({ host: 'broken: [' }).readFile });
  assert.equal(parsed.usable, false);
  assert(parsed.reason.startsWith('profile-invalid:'));
  assert(parsed.source.includes('/host/osgk/model-roles.yaml'));

  const changeOverlay = await loadProfiles({ root: '/test', change: 'a', env: HOME_ENV, platform: 'linux',
    readFile: layered({ changes: { a: 'broken: [' } }).readFile });
  assert.equal(changeOverlay.usable, false);
  assert(changeOverlay.source.includes('openspec/changes/a/model-roles.yaml'));

  const { readFile } = layered({ project: plannerTier('project/model') });
  const unreadable = await loadProfiles({ root: '/test', change: 'a', env: HOME_ENV, platform: 'linux',
    readFile: async path => {
      if (path === projectAt) throw Object.assign(Error('EACCES'), { code: 'EACCES' });
      return readFile(path);
    } });
  assert.equal(unreadable.usable, false);
  assert.equal(unreadable.reason, 'profile-invalid:EACCES');
  assert(unreadable.source.includes('.osgk/model-roles.yaml'));

  const invalid = await loadProfiles({ root: '/test', change: 'a', env: HOME_ENV, platform: 'linux',
    readFile: layered({ host: { version: 1, roles: { added: { default: { model: 'only' } } } } }).readFile });
  assert.equal(invalid.usable, false);
  assert(invalid.reason.startsWith('profile-invalid:'));
  assert(invalid.source.includes('/host/osgk/model-roles.yaml'));

  const missingKit = await loadProfiles({ root: '/test', env: HOME_ENV, platform: 'linux',
    readFile: async () => { throw Object.assign(Error('missing'), { code: 'ENOENT' }); } });
  assert.equal(missingKit.usable, false);
  assert(missingKit.source.includes('.openspec-kit/config/model-roles.yaml'));
});

test('an unsafe change name reads no file outside openspec/changes', async () => {
  for (const change of ['../x', 'a/b', '', 'A-change', 'a_b']) {
    const { readFile, reads } = layered({ project: plannerTier('project/model') });
    const p = await loadProfiles({ root: '/test', change, env: HOME_ENV, platform: 'linux', readFile });
    assert.equal(p.usable, true);
    assert.equal(p.roles.planner.default.model, 'project/model');
    assert(!reads.some(path => path.includes('/openspec/changes/')));
  }
});

test('the host path follows XDG_CONFIG_HOME then HOME, and Windows skips the host layer', async () => {
  assert.equal(hostProfilePath({ env: { XDG_CONFIG_HOME: '/x' }, platform: 'linux' }), '/x/osgk/model-roles.yaml');
  assert.equal(hostProfilePath({ env: { XDG_CONFIG_HOME: 'relative', HOME: '/h' }, platform: 'linux' }), '/h/.config/osgk/model-roles.yaml');
  assert.equal(hostProfilePath({ env: {}, platform: 'linux' }), undefined);
  assert.equal(hostProfilePath({ env: { HOME: '/h' }, platform: 'darwin' }), '/h/.config/osgk/model-roles.yaml');
  assert.equal(hostProfilePath({ env: { XDG_CONFIG_HOME: '/x' }, platform: 'win32' }), undefined);
  const windows = await loadProfiles({ root: '/test', env: HOME_ENV, platform: 'win32',
    readFile: layered({ host: plannerTier('host/model') }).readFile });
  assert.equal(windows.roles.planner.default.model, 'exact/model');
  assert(!windows.source.some(path => path.includes('osgk/model-roles.yaml')));
  const underHome = await loadProfiles({ root: '/test', env: { HOME: '/home/o' }, platform: 'linux',
    readFile: layered({ host: plannerTier('host/model'), env: { HOME: '/home/o' } }).readFile });
  assert(underHome.source.includes('~/.config/osgk/model-roles.yaml'));
  assert.equal(underHome.roles.planner.default.model, 'host/model');
});

test('origins, references and the preview report the supplying layer', async () => {
  const base = { version: 1, 'launch-approval': 'always-ask', roles: {
    executor: { workflows: ['osgk-change-execute'], default: { model: 'kit/model', thinking: 'low' } },
    alias: { workflows: [], default: { role: 'executor' } } } };
  const project = { version: 1, roles: { executor: { default: { role: 'alias' } },
    alias: { default: { model: 'project/model', thinking: 'high' } } } };
  const p = await loadProfiles({ root: '/test', env: HOME_ENV, platform: 'linux', readFile: layered({ base, project }).readFile });
  const approval = { ownerWords: 'yes' };
  const selected = selectPair({ profiles: p, workflow: 'osgk-change-execute', approval });
  assert.equal(selected.status, 'selected');
  assert.equal(selected.pair.model, 'project/model');
  assert.equal(selected.pair.thinking, 'high');
  assert.equal(selected.layer, 'project');
  const ownerNamed = selectPair({ profiles: p, workflow: 'osgk-change-execute', ownerPair: { model: 'owner/m', thinking: 'low' } });
  assert.equal(ownerNamed.source, 'owner-named');
  assert.equal(ownerNamed.layer, undefined);
  const preview = await inspectProfiles({ repository: process.cwd(), entry: 'osgk-change-execute', profiles: p,
    platform: 'linux', env: {}, run: async args => JSON.stringify(args[1] === 'ls' ? [{ provider: 'pi', status: 'available' }]
      : [{ id: 'project/model', thinkingOptionIds: ['high'] }]) });
  assert.equal(preview.status, 'completed');
  assert.equal(preview.setting, 'always-ask');
  assert.equal(preview.settingLayer, 'kit');
  assert.deepEqual(preview.source, p.source);
  assert.equal(preview.tiers.default.layer, 'project');
  assert.equal(preview.tiers.default.ok, true);
});

test('the profile preview forwards the change, env and platform to profile loading', async () => {
  const root = await kitFixture({
    '.openspec-kit/config/model-roles.yaml': { version: 1, 'launch-approval': 'ask-on-escalation',
      roles: { executor: { workflows: ['osgk-change-execute'], default: { model: 'kit/model', thinking: 'low' } } } },
    'openspec/changes/x/model-roles.yaml': { version: 1, roles: { executor: { default: { model: 'change/model', thinking: 'high' } } } },
  });
  try {
    const result = await inspectProfiles({ repository: root, change: 'x', entry: 'osgk-change-execute', platform: 'linux',
      env: { HOME: join(root, 'home') }, run: async args => JSON.stringify(args[1] === 'ls'
        ? [{ provider: 'pi', status: 'available' }] : [{ id: 'change/model', thinkingOptionIds: ['high'] }]) });
    assert.equal(result.status, 'completed');
    assert.equal(result.setting, 'ask-on-escalation');
    assert.equal(result.settingLayer, 'kit');
    assert.equal(result.tiers.default.layer, 'change');
    assert.equal(result.tiers.default.pair.model, 'change/model');
    assert(result.source.includes('openspec/changes/x/model-roles.yaml'));
  } finally { await rm(root, { recursive: true, force: true }); }
});

test('the lifecycle launch path passes the change name to profile loading', async () => {
  const root = await kitFixture({
    '.openspec-kit/config/model-roles.yaml': { version: 1, 'launch-approval': 'always-ask',
      roles: { executor: { workflows: ['osgk-change-execute'], default: { model: 'kit/model', thinking: 'low' } } } },
    'openspec/changes/x/model-roles.yaml': { version: 1, roles: { executor: { default: { model: 'change/model', thinking: 'high' } } } },
  });
  try {
    const calls = [];
    const result = await sessionHandoff('start', {
      implementation: 'paseo', repository: root, platform: 'linux', env: {}, change: 'x', branch: 'change/x', checkpoint: 'abc', checkAdmission: admit,
      entry: 'osgk-change-execute', approval: { ownerWords: 'yes' },
      launcher: { executable: '/stub' }, inspectCheckout: () => ({ repositoryRoot: root }),
      inspectWorktrees: () => [{ cwd: root, branch: 'change/x', checkpoint: 'abc' }],
      run: async args => {
        calls.push(args);
        if (args[0] === 'project') return JSON.stringify([{ projectId: 'p', name: root.split('/').at(-1), path: root }]);
        if (args[0] === 'workspace') return JSON.stringify([{ workspaceId: 'w', cwd: root, project: root.split('/').at(-1), name: 'change/x', isolation: 'worktree' }]);
        if (args[0] === 'provider') return JSON.stringify(args[1] === 'ls' ? [{ provider: 'pi', status: 'available' }]
          : [{ id: 'change/model', thinkingOptionIds: ['high'] }]);
        if (args[0] === 'run') return '{"agentId":"new"}';
        if (args[0] === 'inspect') return JSON.stringify({ Id: 'new', Archived: false, Cwd: root, Provider: 'pi', Model: 'change/model', Thinking: 'high' });
        return '{}';
      },
    });
    assert.equal(result.status, 'launched', JSON.stringify(result));
    assert.equal(result.selection.layer, 'change');
    assert.equal(result.selection.pair.model, 'change/model');
    const run = calls.find(args => args[0] === 'run');
    assert.equal(run[run.indexOf('--model') + 1], 'change/model');
    assert.equal(run[run.indexOf('--thinking') + 1], 'high');
  } finally { await rm(root, { recursive: true, force: true }); }
});

test('the review launch path passes the change name to profile loading', async () => {
  await reviewFixture(async paths => {
    await mkdir(join(paths.repository, '.openspec-kit/config'), { recursive: true });
    await mkdir(join(paths.repository, 'openspec/changes/x'), { recursive: true });
    await writeFile(join(paths.repository, '.openspec-kit/config/model-roles.yaml'), renderReadableYaml({ version: 1,
      'launch-approval': 'always-ask', roles: { reviewer: { workflows: ['stage-1-change-review'],
        default: { model: 'provider/model', thinking: 'low' } } } }));
    await writeFile(join(paths.repository, 'openspec/changes/x/model-roles.yaml'), renderReadableYaml({ version: 1,
      roles: { reviewer: { default: { model: 'provider/model', thinking: 'high' } } } }));
    const calls = [];
    const options = reviewOptions(paths, { calls });
    delete options.model; delete options.thinking;
    options.approval = { ownerWords: 'yes' };
    const inner = options.run;
    options.run = async (args, timeout) => args[0] === 'inspect'
      ? JSON.stringify({ Id: 'new-review', Archived: false, Cwd: paths.workspace, Provider: 'pi-reviewer', Model: 'provider/model', Thinking: 'high' })
      : inner(args, timeout);
    const result = await sessionHandoff('start', options);
    assert.equal(result.status, 'completed', JSON.stringify(result));
    const run = calls.find(args => args[0] === 'run');
    assert.equal(run[run.indexOf('--provider') + 1], 'pi-reviewer');
    assert.equal(run[run.indexOf('--model') + 1], 'provider/model');
    assert.equal(run[run.indexOf('--thinking') + 1], 'high');
  });
});


test('seedHostProfile creates the host file once without workflows and never rewrites it', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-seed-'));
  try {
    const env = { XDG_CONFIG_HOME: join(root, 'config') };
    const kitPath = join(root, 'kit.yaml');
    await writeFile(kitPath, renderReadableYaml({ version: 1, 'launch-approval': 'ask-on-escalation',
      roles: { planner: { workflows: ['osgk-plan-review'], default: { model: 'exact/model', thinking: 'low' } } } }));
    const hostPath = join(root, 'config/osgk/model-roles.yaml');
    assert.deepEqual(await seedHostProfile({ kitDefaultsPath: kitPath, env, platform: 'linux' }), { status: 'created', path: hostPath });
    const seeded = await readFile(hostPath, 'utf8');
    assert(seeded.startsWith('# OSGK host model roles'));
    assert(!seeded.includes('workflows'));
    const parsed = parseReadableYaml(seeded);
    assert.equal(parsed.version, 1);
    assert.equal(parsed['launch-approval'], 'ask-on-escalation');
    assert.equal(parsed.roles.planner.default.model, 'exact/model');
    assert.equal(parsed.roles.planner.workflows, undefined);
    assert.equal((await stat(hostPath)).mode & 0o777, 0o600);
    assert.equal((await stat(dirname(hostPath))).mode & 0o777, 0o700);
    const before = await readFile(hostPath);
    assert.deepEqual(await seedHostProfile({ kitDefaultsPath: kitPath, env, platform: 'linux' }), { status: 'exists', path: hostPath });
    assert.deepEqual(await readFile(hostPath), before);
  } finally { await rm(root, { recursive: true, force: true }); }
});

test('a concurrent creator wins the exclusive create and keeps its bytes', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-seed-race-'));
  try {
    const env = { XDG_CONFIG_HOME: join(root, 'config') };
    const kitPath = join(root, 'kit.yaml');
    await writeFile(kitPath, renderReadableYaml(profileBase));
    const hostPath = join(root, 'config/osgk/model-roles.yaml');
    // The other creator writes between the existence check and our exclusive create.
    const result = await seedHostProfile({ kitDefaultsPath: kitPath, env, platform: 'linux', readFile: async path => {
      if (path === kitPath) {
        await mkdir(dirname(hostPath), { recursive: true });
        await writeFile(hostPath, 'other owner content');
        return renderReadableYaml(profileBase);
      }
      return readFile(path, 'utf8');
    } });
    assert.deepEqual(result, { status: 'exists', path: hostPath });
    assert.equal(await readFile(hostPath, 'utf8'), 'other owner content');
  } finally { await rm(root, { recursive: true, force: true }); }
});

test('seeding skips Windows and a host without a profile path, and reports failure without throwing', async () => {
  assert.deepEqual(await seedHostProfile({ kitDefaultsPath: '/missing', env: { HOME: '/h' }, platform: 'win32' }),
    { status: 'skipped', reason: 'windows-unsupported' });
  assert.deepEqual(await seedHostProfile({ kitDefaultsPath: '/missing', env: {}, platform: 'linux' }),
    { status: 'skipped', reason: 'no-host-path' });
  const root = await mkdtemp(join(tmpdir(), 'osgk-seed-failed-'));
  try {
    const result = await seedHostProfile({ kitDefaultsPath: join(root, 'missing.yaml'), env: { XDG_CONFIG_HOME: root }, platform: 'linux' });
    assert.equal(result.status, 'failed');
    assert.equal(typeof result.reason, 'string');
    assert(!existsSync(join(root, 'osgk/model-roles.yaml')));
  } finally { await rm(root, { recursive: true, force: true }); }
});

test('a host file seeded from the shipped defaults loads with the shipped tiers', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-seed-shipped-'));
  try {
    const env = { XDG_CONFIG_HOME: join(root, 'config') };
    const shippedPath = join(process.cwd(), '.openspec-kit/config/model-roles.yaml');
    const created = await seedHostProfile({ kitDefaultsPath: shippedPath, env, platform: 'linux' });
    assert.equal(created.status, 'created');
    const shipped = await loadProfiles({ root: process.cwd(), env: {} });
    const loaded = await loadProfiles({ root: process.cwd(), env });
    assert.equal(loaded.usable, true);
    assert.equal(loaded.launchApproval, shipped.launchApproval);
    assert.deepEqual(Object.keys(loaded.roles).sort(), Object.keys(shipped.roles).sort());
    for (const [name, role] of Object.entries(shipped.roles)) {
      for (const tier of ['default', 'first-line', 'extraordinary']) assert.deepEqual(loaded.roles[name][tier], role[tier]);
      // The seeded file carries no workflows, so the Kit's mappings are still in force.
      assert.deepEqual(loaded.roles[name].workflows, role.workflows);
      assert.equal(loaded.origins[name].default, 'host');
    }
  } finally { await rm(root, { recursive: true, force: true }); }
});

async function lifecycleRoleCase(extra = {}) {
  const calls = []; let sent;
  const profiles = await profilesFrom({ ...profileBase, roles: { worker: {
    workflows: ['osgk-change-execute'], default: { model: 'exact/model', thinking: 'low' } } } });
  const result = await sessionHandoff('start', {
    implementation: 'paseo', repository: process.cwd(), platform: 'linux', env: {}, change: 'x', branch: 'change/x', checkpoint: 'abc', checkAdmission: admit,
    entry: 'osgk-change-execute', approval: { ownerWords: 'yes' }, profiles,
    launcher: { executable: '/stub' }, inspectCheckout: () => ({ repositoryRoot: process.cwd() }),
    inspectWorktrees: () => [{ cwd: process.cwd(), branch: 'change/x', checkpoint: 'abc' }],
    run: async args => {
      calls.push(args);
      if (args[0] === 'project') return JSON.stringify([{ projectId: 'p', name: process.cwd().split('/').at(-1), path: process.cwd() }]);
      if (args[0] === 'workspace') return JSON.stringify([{ workspaceId: 'w', cwd: process.cwd(), project: process.cwd().split('/').at(-1), name: 'change/x', isolation: 'worktree' }]);
      if (args[0] === 'provider') return inventoryRun(args);
      if (args[0] === 'run') return '{"agentId":"new"}';
      if (args[0] === 'inspect') return JSON.stringify({ Id: 'new', Archived: false, Cwd: process.cwd(), Provider: 'pi', Model: extra.badModel ? 'wrong' : 'exact/model', Thinking: 'low' });
      if (args[0] === 'send') sent = await readFile(args[args.indexOf('--prompt-file') + 1], 'utf8');
      return '{}';
    }, ...extra,
  });
  return { result, calls, sent };
}
test('lifecycle role launches need the configured approval and withhold packets on identity mismatch', async () => {
  const good = await lifecycleRoleCase(); assert.equal(good.result.status, 'launched', JSON.stringify(good.result));
  assert.equal(good.result.selection.source, 'model-role'); assert(good.sent.includes('role worker; tier default'));
  assert.equal(good.result.attempts.length, 1);
  const missing = await lifecycleRoleCase({ approval: {} });
  assert.equal(missing.result.reason, 'launch-confirmation-required'); assert.equal(missing.calls.length, 0);
  const mismatch = await lifecycleRoleCase({ badModel: true }); assert.equal(mismatch.result.reason, 'observed-pair-mismatch');
  assert(!mismatch.calls.some(a => a[0] === 'send'));
  const external = await lifecycleRoleCase({ profiles: { ...(await profilesFrom()), launchApproval: 'always-external' }, entry: 'osgk-plan-review' });
  assert.equal(external.result.reason, 'always-external'); assert.equal(external.calls.length, 0);
  const work = await lifecycleRoleCase({ work: true, entry: undefined, task: 'Approved task' });
  assert.equal(work.result.reason, 'model-choice-required'); assert.equal(work.calls.length, 0);
  const preview = await sessionHandoff('profile', { implementation: 'paseo', repository: process.cwd(),
    profiles: await profilesFrom(), entry: 'osgk-plan-review', platform: 'linux', env: {}, run: inventoryRun });
  assert.equal(preview.status, 'completed'); assert.equal(preview.tiers.default.ok, true);
  assert.deepEqual(preview.tiers.default.validIds, ['exact/model']);
});

test('review role approval, recovery and identity cleanup preserve the contained contract', async () => {
  await reviewFixture(async paths => {
    for (const mode of ['confirmed', 'unconfirmed', 'external', 'adopt', 'mismatch']) {
      const calls = []; const options = reviewOptions(paths, { calls });
      delete options.model; delete options.thinking;
      options.reviewKind = 'plan';
      options.profiles = await profilesFrom();
      options.approval = mode === 'unconfirmed' ? {} : { ownerWords: 'yes' };
      if (mode === 'external') options.profiles.launchApproval = 'always-external';
      const originalRun = options.run; let title;
      options.run = async (args, timeout) => {
        if (args[0] === 'provider') { calls.push(args); return JSON.stringify(args[1] === 'ls'
          ? [{ provider: 'pi-reviewer', status: 'available' }] : [{ id: 'exact/model', thinkingOptionIds: ['low'] }]); }
        if (args[0] === 'run') {
          title = args[args.indexOf('--title') + 1];
          if (mode === 'adopt') { calls.push(args); throw Error('timeout'); }
        }
        if (args[0] === 'ls') { calls.push(args); return JSON.stringify([{ id: 'new-review', name: title, cwd: paths.workspace }]); }
        if (args[0] === 'inspect') { calls.push(args); return JSON.stringify({ Id: 'new-review', Archived: false,
          Cwd: paths.workspace, Provider: 'pi-reviewer', Model: mode === 'mismatch' ? 'wrong' : 'exact/model', Thinking: 'low' }); }
        return originalRun(args, timeout);
      };
      const result = await sessionHandoff('start', options);
      if (mode === 'unconfirmed' || mode === 'external') {
        assert.equal(result.reason, mode === 'unconfirmed' ? 'launch-confirmation-required' : 'always-external'); assert.equal(calls.length, 0);
      } else {
        assert.equal(result.status, mode === 'mismatch' ? 'refused' : 'completed', mode);
        assert.equal(result.cleanup, true); assert.equal(result.postCheck, 'completed');
        assert.equal(calls.filter(a => a[0] === 'run').length, 1);
        if (mode === 'adopt') assert.equal(result.attempts[0].adoptedSessionId, 'new-review');
        if (mode === 'mismatch') assert(!calls.some(a => a[0] === 'send'));
      }
    }
  });
});


test('review guard refuses invalid coverage and rounds without a packet or command', async () => {
  const { startReview } = await import('../.openspec-kit/lib/session-handoff/review.mjs');
  const cases = [
    ...[undefined, 'bounded', 'unbounded', 'foo'].map(coverage => [
      { coverage, round: 1 }, 'review-coverage-not-isolated', coverage ?? null, ['new', 'effectively-new'],
    ]),
    ...[undefined, '', 0, -1, '1.5', 'abc', '01'].map(round => [
      { coverage: 'new', round }, 'review-round-missing', round ?? null, 'a positive integer',
    ]),
    [{ coverage: 'new', round: 4 }, 'review-round-limit', 4, 'rounds 1–3, or a higher round with --owner-decision'],
  ];
  for (const choice of ['local', 'external']) {
    for (const [fields, reason, received, accepted] of cases) {
      let calls = 0;
      const result = await startReview({ ...fields, choice, run: () => { calls++; },
        readContract: () => { throw new Error('guard must run before setup'); } });
      assert.equal(result.status, 'refused');
      assert.equal(result.reason, reason);
      assert.equal(result.received, received);
      assert.deepEqual(result.accepted, accepted);
      assert(result.recovery.length > 0);
      assert.equal(result.externalReviewer, undefined);
      assert.equal(result.manualHandoff, '');
      assert.equal(calls, 0);
    }
  }
});

test('review guard admits isolated coverage in rounds 1–3 and owner-approved later rounds', async () => {
  const { startReview } = await import('../.openspec-kit/lib/session-handoff/review.mjs');
  for (const coverage of ['new', 'effectively-new']) {
    for (const round of [1, 2, 3, '3']) {
      assert.equal((await startReview({ coverage, round, ownerDecision: 'owner decision in review record', choice: 'external' })).reason, 'external-choice');
    }
    assert.equal((await startReview({ coverage, round: 4, ownerDecision: 'owner decision in review record',
      choice: 'external' })).reason, 'external-choice');
  }
  for (const round of [1, 2, 3, '3']) assert.equal((await startReview({ coverage: 'new', round, choice: 'external' })).reason, 'external-choice');
});

test('review starts: new dispatches, effectively new needs the owner, an owner request dispatches at any coverage', async () => {
  const { startReview } = await import('../.openspec-kit/lib/session-handoff/review.mjs');
  const start = fields => startReview({ round: 1, choice: 'external', ...fields });
  assert.equal((await start({ coverage: 'new' })).reason, 'external-choice');
  const needsOwner = await start({ coverage: 'effectively-new' });
  assert.equal(needsOwner.status, 'refused'); assert.equal(needsOwner.reason, 'review-effectively-new-needs-owner'); assert(needsOwner.recovery.length > 0);
  assert.equal(needsOwner.manualHandoff, '');
  assert.equal((await start({ coverage: 'effectively-new', ownerDecision: 'plan-review.md Round 3 yes' })).reason, 'external-choice');
  for (const coverage of ['new', 'bounded', 'effectively-new']) {
    assert.equal((await start({ coverage, ownerRequest: 'please review the plan' })).reason, 'external-choice', coverage);
  }
  for (const fields of [{ coverage: 'bounded' }, { coverage: 'bounded', ownerRequest: '  ' }, { coverage: 'unbounded', ownerRequest: 'review it' }]) {
    assert.equal((await start(fields)).reason, 'review-coverage-not-isolated', JSON.stringify(fields));
  }
  // The round limit is unchanged by an owner request.
  assert.equal((await startReview({ coverage: 'bounded', round: 4, ownerRequest: 'review it', choice: 'external' })).reason, 'review-round-limit');
});

test('review CLI forwards coverage, round and owner decision and returns friendly guard refusals', async () => {
  const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
  for (const coverage of ['bounded', 'foo']) {
    const result = await main(['start', '--kind', 'plan', '--coverage', coverage, '--round', '2']);
    assert.equal(result.reason, 'review-coverage-not-isolated');
    assert.equal(result.received, coverage);
    assert(result.recovery.includes('in this session') && result.recovery.includes('--owner-request'));
  }
  assert.equal((await main(['start', '--kind', 'plan', '--coverage', 'bounded', '--round', '2', '--owner-request', 'review the plan', '--choice', 'external'])).reason, 'external-choice');
  assert.equal((await main(['start', '--kind', 'plan', '--coverage', 'effectively-new', '--round', '2', '--choice', 'external'])).reason, 'review-effectively-new-needs-owner');
  const args = ['start', '--kind', 'plan', '--coverage', 'effectively-new', '--round', '4', '--choice', 'external'];
  assert.equal((await main(args)).reason, 'review-round-limit');
  assert.equal((await main([...args, '--owner-decision', 'owner-record'])).reason, 'external-choice');
});

import { checkAdmission, CONFIG_PATH } from '../.openspec-kit/lib/session-handoff/admission.mjs';
import { closeSource, markPlanner, findRoleAgents } from '../.openspec-kit/lib/session-handoff/paseo.mjs';

const MEMINFO = kb => `MemTotal:       24000000 kB\nMemAvailable:   ${kb} kB\n`;
const PSI = avg => `some avg10=${avg} avg60=0.00 avg300=0.00 total=1\nfull avg10=0.00 avg60=0.00 avg300=0.00 total=0\n`;
const KIT_CONFIG = 'session-cost-mib: 1536\nreserve-mib: 3072\npressure-limit-percent: 20\n';

/** Fake /proc and config readings; a missing entry behaves like an absent file. */
function admissionInput({ meminfo = MEMINFO(10 * 1024 * 1024), psi = PSI('1.50'), config = KIT_CONFIG, agents = 3, env = {}, platform = 'linux' } = {}) {
  const calls = [];
  const files = { '/proc/meminfo': meminfo, '/proc/pressure/memory': psi, ['/kit/' + CONFIG_PATH]: config };
  return { calls, input: { platform, env, root: '/kit',
    readFile: async path => { if (files[path] == null) throw Object.assign(new Error('absent'), { code: 'ENOENT' }); return files[path]; },
    run: async args => { calls.push(args); if (agents === 'fail') throw new Error('no daemon'); return JSON.stringify(Array.from({ length: agents }, (_, i) => ({ id: `a${i}` }))); } } };
}

test('the shipped admission config is readable and holds the D1 defaults', async () => {
  const text = await readFile(new URL('../' + CONFIG_PATH, import.meta.url), 'utf8');
  const { parseReadableYaml } = await import('../.openspec-kit/lib/agent-action-runtime/yaml.mjs');
  assert.deepEqual(parseReadableYaml(text), { 'session-cost-mib': 1536, 'reserve-mib': 3072, 'pressure-limit-percent': 20 });
});

test('admission admits, or refuses naming every failed trigger with the measured values', async () => {
  const admitted = await checkAdmission(admissionInput().input);
  assert.equal(admitted.status, 'admitted');
  assert.deepEqual(admitted.measured, { memAvailableMib: 10240, pressure: 1.5 });
  assert.deepEqual(admitted.thresholds, { sessionCostMib: 1536, reserveMib: 3072, pressureLimitPercent: 20 });
  for (const [options, failed] of [
    [{ meminfo: MEMINFO(4600 * 1024) }, ['memory']],            // 4600 - 1536 = 3064 < 3072
    [{ psi: PSI('20.01') }, ['pressure']],
    [{ meminfo: MEMINFO(1024), psi: PSI('50.00') }, ['memory', 'pressure']],
  ]) {
    const refused = await checkAdmission(admissionInput(options).input);
    assert.equal(refused.status, 'refused'); assert.equal(refused.reason, 'host-memory-insufficient');
    assert.deepEqual(refused.failed, failed); assert(refused.measured && refused.thresholds);
  }
  assert.equal((await checkAdmission(admissionInput({ meminfo: MEMINFO(4608 * 1024) }).input)).status, 'admitted'); // exactly at the reserve
  assert.equal((await checkAdmission(admissionInput({ psi: PSI('20.00') }).input)).status, 'admitted');
  const many = admissionInput({ agents: 500 }); // many agents open, memory sufficient: admitted, and the agent list is never read
  assert.equal((await checkAdmission(many.input)).status, 'admitted'); assert.deepEqual(many.calls, []);
});

test('admission never assumes: unreadable readings refuse, absent pressure support is only reported', async () => {
  const noMem = await checkAdmission(admissionInput({ meminfo: 'garbled' }).input);
  assert.equal(noMem.reason, 'host-memory-insufficient'); assert.equal(noMem.measured.memAvailableMib, 'unreadable'); assert.deepEqual(noMem.failed, ['memory']);
  const absentMem = await checkAdmission(admissionInput({ meminfo: null }).input);
  assert.equal(absentMem.measured.memAvailableMib, 'unreadable'); assert.deepEqual(absentMem.failed, ['memory']);
  const garbledPsi = await checkAdmission(admissionInput({ psi: 'garbled' }).input);
  assert.equal(garbledPsi.measured.pressure, 'unreadable'); assert.deepEqual(garbledPsi.failed, ['pressure']);
  const noPsi = await checkAdmission(admissionInput({ psi: null }).input);
  assert.equal(noPsi.status, 'admitted'); assert.equal(noPsi.measured.pressure, 'unavailable');
});

test('environment overrides beat the Kit file, and malformed values are refused rather than ignored', async () => {
  const highReserve = await checkAdmission(admissionInput({ env: { OSGK_SESSION_RESERVE_MIB: '999999' } }).input);
  assert.deepEqual(highReserve.failed, ['memory']); assert.equal(highReserve.thresholds.reserveMib, 999999);
  for (const env of [{ OSGK_SESSION_RESERVE_MIB: 'lots' }, { OSGK_SESSION_COST_MIB: '-1' }, { OSGK_SESSION_PRESSURE_LIMIT: '1.5' }, { OSGK_SESSION_PRESSURE_LIMIT: '' }]) {
    const refused = await checkAdmission(admissionInput({ env }).input);
    assert.equal(refused.reason, 'session-admission-config-invalid', JSON.stringify(env));
  }
  for (const config of [null, 'session-cost-mib: 1536\n', KIT_CONFIG.replace('3072', '"big"')]) {
    assert.equal((await checkAdmission(admissionInput({ config }).input)).reason, 'session-admission-config-invalid');
  }
});

test('admission is skipped, and says so, off Linux without reading anything', async () => {
  const { input, calls } = admissionInput({ platform: 'win32' });
  assert.deepEqual(await checkAdmission({ ...input, readFile: () => { throw new Error('must not read'); } }), { status: 'skipped', reason: 'admission-linux-only' });
  assert.equal(calls.length, 0);
});

test('a refusal starts nothing on the lifecycle and the review path, and a skip is reported', async () => {
  const calls = [];
  const lifecycle = await sessionHandoff('start', { implementation: 'paseo', repository: process.cwd(), platform: 'linux',
    env: { OSGK_SESSION_RESERVE_MIB: '999999' }, change: 'x', branch: 'change/x', checkpoint: 'abc', entry: 'osgk-change-execute',
    approval: { ownerWords: 'yes' }, model: 'm', thinking: 'low', launcher: { executable: '/stub' },
    run: async args => { calls.push(args); return '[]'; } });
  assert.equal(lifecycle.status, 'refused'); assert.equal(lifecycle.reason, 'host-memory-insufficient');
  assert.deepEqual(lifecycle.admission.failed, ['memory']); assert(lifecycle.manualHandoff.includes('osgk-change-execute'));
  assert.deepEqual(calls, []);
  await reviewFixture(async paths => {
    const reviewCalls = [];
    const options = reviewOptions(paths, { calls: reviewCalls });
    const refused = { status: 'refused', reason: 'host-memory-insufficient', failed: ['memory'], measured: { memAvailableMib: 100 }, thresholds: { reserveMib: 3072 } };
    const result = await sessionHandoff('start', { ...options, checkAdmission: async () => refused });
    assert.equal(result.reason, 'host-memory-insufficient'); assert.deepEqual(result.admission, refused);
    assert(result.manualHandoff); assert.deepEqual(reviewCalls, []);
    const skipped = await sessionHandoff('start', { ...options, checkAdmission: async () => ({ status: 'skipped', reason: 'admission-linux-only' }) });
    assert.equal(skipped.admission.status, 'skipped');
    const noPressure = await sessionHandoff('start', { ...options, checkAdmission: async () => ({ status: 'admitted', measured: { memAvailableMib: 9000, pressure: 'unavailable' }, thresholds: {} }) });
    assert.equal(noPressure.admission.measured.pressure, 'unavailable'); // an admitted launch still says the pressure check did not run
    const plain = await sessionHandoff('start', { ...options, checkAdmission: async () => ({ status: 'admitted', measured: { memAvailableMib: 9000, pressure: 0 }, thresholds: {} }) });
    assert.equal(plain.admission, undefined);
  });
  // The Windows skip proceeds to the existing Linux-only fallback, which does not run the check at all.
  const windows = await sessionHandoff('start', { implementation: 'paseo', repository: process.cwd(), platform: 'win32', env: {},
    change: 'x', branch: 'change/x', checkpoint: 'abc', entry: 'osgk-change-execute',
    approval: { ownerWords: 'yes' }, model: 'm', thinking: 'low', run: () => { throw new Error('must not run'); } });
  assert.equal(windows.reason, 'linux-local-only');
});

// ---- Planner and executor labels, the return route and closing by label ----

/**
 * A fake Paseo daemon. Agents carry labels as `k=v` strings; `ls --label` filters by them and `inspect` never shows them,
 * as the real CLI does. Every call is recorded.
 */
async function world(seed = {}, { change = 'x', sendFails = false, profile = 'ask-on-escalation', env = {}, entry = 'osgk-plan-review', approval, extra = {}, waiter = {} } = {}) {
  const root = await mkdtemp(join(tmpdir(), 'osgk-world-'));
  const repository = join(root, 'repository'); const workspace = join(root, 'workspace'); const elsewhere = join(root, 'elsewhere');
  await mkdir(repository); await mkdir(workspace); await mkdir(elsewhere);
  const agents = new Map(); const calls = []; const sends = []; const timeouts = []; const deferred = [];
  const add = (Id, fields) => agents.set(Id, { Id, Name: `#1 change-execute [5c7a7c40]`, Cwd: workspace, Provider: 'pi', Model: 'provider/model',
    Thinking: 'high', Status: 'idle', Archived: false, labels: [], ...fields });
  for (const [id, fields] of Object.entries(typeof seed === 'function' ? seed({ workspace, elsewhere }) : seed)) add(id, fields);
  const labelled = (role, owner = change) => [`osgk-change=${owner}`, `osgk-role=${role}`];
  const run = async (args, timeout) => {
    calls.push(args); timeouts.push(timeout);
    if (args[0] === 'provider') return JSON.stringify(args[1] === 'ls' ? [{ provider: 'pi', status: 'available' }] : [{ id: 'provider/model', thinkingOptionIds: ['high'] }]);
    if (args[0] === 'project') return JSON.stringify([{ projectId: 'p1', name: 'repository', path: repository }]);
    if (args[0] === 'workspace') return JSON.stringify([{ workspaceId: 'w1', cwd: workspace, project: 'repository', name: `change/${change}`, isolation: 'worktree' }]);
    if (args[0] === 'ls') {
      const wanted = args.flatMap((a, n) => (args[n - 1] === '--label' ? [a] : []));
      return JSON.stringify([...agents.values()].filter(a => wanted.every(l => a.labels.includes(l))).map(a => ({ id: a.Id, name: a.Name, cwd: a.Cwd })));
    }
    if (args[0] === 'inspect') { const found = agents.get(args[1]); if (!found) throw Error('unknown agent'); const { labels, ...shown } = found; return JSON.stringify(shown); }
    if (args[0] === 'run') {
      add('new-session', { Name: args[args.indexOf('--title') + 1], Status: 'running', labels: args.flatMap((a, n) => (args[n - 1] === '--label' ? [a] : [])) });
      return JSON.stringify({ agentId: 'new-session' });
    }
    if (args[0] === 'send') {
      if (sendFails && args[1] !== 'new-session') throw Error('send failed');
      sends.push({ id: args[1], text: await readFile(args[args.indexOf('--prompt-file') + 1], 'utf8') });
      waiter.afterSend?.(agents.get(args[1]), sends.length);
      return '{}';
    }
    // `waiter.outcome` is how the waiter's `paseo wait` ends: idle (the planner becomes idle), timeout or fail; `waiter.after` may then change the planner.
    if (args[0] === 'wait' && waiter.outcome) {
      if (waiter.outcome === 'fail') throw Error('wait failed');
      if (waiter.outcome === 'timeout') return JSON.stringify({ status: 'timeout' });
      if (waiter.outcome === 'idle') { const target = agents.get(args[1]); if (target) target.Status = 'idle'; waiter.after?.(agents, args); return JSON.stringify({ status: 'idle' }); }
    }
    if (args[0] === 'wait') return JSON.stringify({ status: agents.get(args[1])?.Status === 'running' ? 'timeout' : 'idle' });
    if (args[0] === 'archive') agents.get(args[1]).Archived = true;
    if (args[0] === 'agent' && args[1] === 'update') {
      // Paseo sets a label by key: a new key=value replaces any existing label with the same key.
      const target = agents.get(args[2]);
      for (const pair of args.flatMap((a, n) => (args[n - 1] === '--label' ? [a] : []))) {
        target.labels = [...target.labels.filter(l => l.split('=')[0] !== pair.split('=')[0]), pair];
      }
    }
    return '{}';
  };
  const profiles = await profilesFrom({ version: 1, 'launch-approval': profile, roles: {
    planner: { workflows: ['osgk-change-initiate', 'osgk-plan-review', 'osgk-change-update', 'osgk-change-review'], default: { model: 'provider/model', thinking: 'high' } },
    worker: { workflows: ['osgk-change-execute', 'osgk-change-complete'], default: { model: 'provider/model', thinking: 'high' } } } });
  const options = { implementation: 'paseo', platform: 'linux', env: { PASEO_AGENT_ID: 'exec', ...env }, repository, change, branch: `change/${change}`,
    checkpoint: 'abc', entry, profiles, approval: approval ?? { ownerWords: 'yes' },
    readSource: () => ({ paseoAgentId: 'src', piSessionId: 'p', sessionFile: '/s.jsonl' }),
    checkAdmission: admit, launcher: { executable: '/stub/paseo' }, inspectCheckout: () => ({ repositoryRoot: repository }),
    inspectWorktrees: () => [{ cwd: workspace, branch: `change/${change}`, checkpoint: 'abc' }], run,
    // No test spawns a real waiter: a queued return is recorded here.
    defer: async details => { deferred.push(details); return { resultFile: '/state/returns/r-1/result.json', pid: 4242 }; },
    // The temporary directories are not Git repositories: the workspace and repository form one repository, `elsewhere` another.
    gitCommonDir: dir => (dir === elsewhere || dir.startsWith(`${elsewhere}/`) ? 'repo-elsewhere' : 'repo-main'), ...extra };
  return { options, calls, sends, timeouts, deferred, agents, workspace, elsewhere, labelled, start: more => sessionHandoff('start', { ...options, ...more }),
    clean: () => rm(root, { recursive: true, force: true }) };
}
const labelsOf = args => args.flatMap((a, n) => (args[n - 1] === '--label' ? [a] : []));
const executor = (extra = {}) => ({ labels: ['osgk-change=x', 'osgk-role=executor'], Name: '#2 change-execute [26d83444]', Status: 'running', ...extra });
const planner = (extra = {}) => ({ labels: ['osgk-change=x', 'osgk-role=planner'], Name: '#1 change-initiate [5c7a7c40]', ...extra });

test('launches label the role and change; other entries and work sessions carry no label', async () => {
  for (const [entry, expected, more] of [
    ['osgk-change-initiate', ['osgk-change=x', 'osgk-role=planner']],
    ['osgk-plan-review', ['osgk-change=x', 'osgk-role=planner'], { env: { PASEO_AGENT_ID: undefined } }],
    ['osgk-change-update', ['osgk-change=x', 'osgk-role=planner'], { freshPlanner: 'effectively-new' }],
    ['osgk-change-execute', ['osgk-change=x', 'osgk-role=executor']],
    ['osgk-change-review', ['osgk-change=x', 'osgk-role=planner']], ['osgk-change-complete', []],
  ]) {
    const w = await world({}, { entry });
    try {
      const result = await w.start({ entry, ...more });
      assert.equal(result.status, 'launched', `${entry} ${JSON.stringify(result)}`);
      const started = w.calls.find(args => args[0] === 'run');
      assert.deepEqual(labelsOf(started), expected, entry);
      assert(started.indexOf('--thinking') < started.lastIndexOf('--label') || !expected.length);
      assert.equal(started.at(-1), 'OSGK session-handoff launch. Take no action and reply only ready; your task arrives in the next message.');
    } finally { await w.clean(); }
  }
  const work = await world({}, {});
  try {
    const result = await work.start({ entry: undefined, work: true, task: 'Do it.', model: 'provider/model', thinking: 'high' });
    assert.equal(result.status, 'launched', JSON.stringify(result));
    assert.deepEqual(labelsOf(work.calls.find(args => args[0] === 'run')), []);
  } finally { await work.clean(); }
});

test('the executor returns the packet to its one idle planner by send; no session, admission or pair', async () => {
  const w = await world(() => ({ exec: executor(), plan: planner() }), { extra: { checkAdmission: async () => { throw Error('admission must not run'); } } });
  try {
    const result = await w.start({});
    assert.equal(result.status, 'returned', JSON.stringify(result)); assert.equal(result.reason, 'packet-delivered-to-planner');
    assert.equal(result.sessionId, 'plan'); assert.equal(Object.hasOwn(result, 'manualHandoff'), false);
    assert.equal(result.plannerFallback, undefined); assert.equal(result.admission, undefined); assert.equal(result.selection, undefined);
    assert(!w.calls.some(args => ['run', 'provider'].includes(args[0])));
    assert.equal(w.sends.length, 1); assert.equal(w.sends[0].id, 'plan');
    assert(w.sends[0].text.startsWith('Return approval: "yes", for change x (submit --target x) / osgk-change-plan-review'.replace('osgk-change-plan-review', 'osgk-plan-review')));
    assert(!w.sends[0].text.includes('Launch approval'));
    assert(!w.sends[0].text.includes('close-source') && !w.sends[0].text.includes('Source session close'));
    assert(w.calls.findIndex(args => args[0] === 'project') < w.calls.findIndex(args => args[0] === 'ls'));
  } finally { await w.clean(); }
});

test('an executor\'s Change Review returns to the planner and falls back like Plan Review; return packets name no executor', async () => {
  const w = await world(() => ({ exec: executor(), plan: planner() }), { entry: 'osgk-change-review', extra: { checkAdmission: async () => { throw Error('admission must not run'); } } });
  try {
    const result = await w.start({});
    assert.equal(result.status, 'returned', JSON.stringify(result)); assert.equal(result.sessionId, 'plan');
    assert.equal(w.sends.length, 1); assert(w.sends[0].text.startsWith('Return approval:')); assert(w.sends[0].text.includes('/ osgk-change-review at'));
    assert(!w.sends[0].text.includes('close-source'));
    assert.equal(w.agents.get('exec').Archived, false);
  } finally { await w.clean(); }
  for (const [reason, seed, named] of [
    ['planner-not-found', () => ({ exec: executor() }), []],
    ['planner-ambiguous', () => ({ exec: executor(), p1: planner(), p2: planner() }), ['p1', 'p2']],
  ]) {
    const f = await world(seed, { entry: 'osgk-change-review' });
    try {
      const result = await f.start({});
      assert.equal(result.status, 'launched', `${reason} ${JSON.stringify(result)}`); assert.equal(result.plannerFallback, reason);
      assert.deepEqual(labelsOf(f.calls.find(args => args[0] === 'run')), ['osgk-change=x', 'osgk-role=planner']);
      const text = f.sends.find(sent => sent.id === 'new-session').text;
      assert(text.startsWith('Launch approval:')); assert(!text.includes('close-source --agent exec'), reason);
      for (const id of ['p1', 'p2']) assert.equal(text.includes(`close-source --agent ${id}`), named.includes(id), `${reason} ${id}`);
    } finally { await f.clean(); }
  }
});

test('every fallback launches a labelled fresh planner and reports why; closing names only live planners here', async () => {
  const cases = [
    ['planner-not-found', () => ({ exec: executor() }), {}, []],
    ['planner-ambiguous', () => ({ exec: executor(), p1: planner(), p2: planner() }), {}, ['p1', 'p2']],
    ['planner-provider-mismatch', () => ({ exec: executor(), plan: planner({ Provider: 'codex' }) }), {}, ['plan']],
    ['planner-wrong-worktree', ({ elsewhere }) => ({ exec: executor(), plan: planner({ Cwd: elsewhere }) }), {}, []],
    ['fresh-planner-owner-request', () => ({ exec: executor(), plan: planner() }), { freshPlanner: 'owner-request' }, ['plan']],
  ];
  for (const [reason, seed, more, named] of cases) {
    const w = await world(seed);
    try {
      const result = await w.start(more);
      assert.equal(result.status, 'launched', `${reason} ${JSON.stringify(result)}`); assert.equal(result.plannerFallback, reason);
      assert.deepEqual(labelsOf(w.calls.find(args => args[0] === 'run')), ['osgk-change=x', 'osgk-role=planner']);
      assert(!w.sends.some(sent => sent.id !== 'new-session'), reason);
      const text = w.sends.find(sent => sent.id === 'new-session').text;
      assert(text.startsWith('Launch approval:')); assert(!text.includes('close-source --agent exec'), reason);
      for (const id of ['plan', 'p1', 'p2']) assert.equal(text.includes(`close-source --agent ${id}`), named.includes(id), `${reason} ${id}`);
    } finally { await w.clean(); }
  }
});

test('a return passes the placement checks first and follows the launch-approval setting', async () => {
  const seed = () => ({ exec: executor(), plan: planner() });
  const mismatch = await world(seed);
  try {
    const result = await mismatch.start({ inspectWorktrees: () => [{ cwd: mismatch.workspace, branch: 'change/x', checkpoint: 'other' }] });
    assert.equal(result.reason, 'packet-checkpoint-or-worktree-mismatch');
    assert(!mismatch.calls.some(args => ['ls', 'inspect', 'send'].includes(args[0])));
  } finally { await mismatch.clean(); }
  const external = await world(seed, { profile: 'always-external' });
  try {
    const result = await external.start({});
    assert.equal(result.reason, 'always-external'); assert.equal(external.sends.length, 0);
    assert(!external.calls.some(args => ['ls', 'send', 'run'].includes(args[0])));
    const paired = await external.start({ model: 'provider/model', thinking: 'high' });
    assert.equal(paired.status, 'launched'); assert.equal(paired.plannerFallback, undefined); // an owner pair is a launch, never a return
    assert.equal(external.sends.every(sent => sent.id === 'new-session'), true);
  } finally { await external.clean(); }
  const ask = await world(seed, { profile: 'always-ask', approval: { ownerWords: 'go' } });
  try {
    const asked = await ask.start({ approval: {} });
    assert.equal(asked.status, 'refused'); assert.equal(asked.reason, 'launch-confirmation-required'); assert.deepEqual(asked.attempts, []);
    assert.equal(ask.sends.length, 0);
    const pairedAsk = await ask.start({ approval: {}, model: 'provider/model', thinking: 'high' });
    assert.equal(pairedAsk.reason, 'launch-confirmation-required'); assert.equal(ask.sends.length, 0); // an owner pair does not bypass always-ask
    const yes = await ask.start({ approval: { ownerWords: 'yes, return it' } });
    assert.equal(yes.status, 'returned'); assert.equal(ask.sends.length, 1);
  } finally { await ask.clean(); }
  const escalation = await world(seed, { profile: 'ask-on-escalation' });
  try { assert.equal((await escalation.start({})).status, 'returned'); } finally { await escalation.clean(); }
});

test('a failed return send reports ambiguous once, never retries, and keeps the manual packet', async () => {
  const w = await world(() => ({ exec: executor(), plan: planner() }), { sendFails: true });
  try {
    const result = await w.start({});
    assert.equal(result.status, 'ambiguous'); assert.equal(result.reason, 'return-send-failed-no-retry');
    assert(result.manualHandoff.startsWith('Return approval:'));
    assert.equal(w.calls.filter(args => args[0] === 'send').length, 1); assert(!w.calls.some(args => args[0] === 'run'));
  } finally { await w.clean(); }
});

test('only this change\'s executor returns; other sources and entries launch as before', async () => {
  const cases = [
    ['no calling agent', () => ({ plan: planner() }), { env: { PASEO_AGENT_ID: undefined } }],
    ['planner source', () => ({ exec: planner({ Name: '#3 plan-review [5c7a7c40]' }), old: planner() }), {}],
    ['unlabelled source', () => ({ exec: executor({ labels: [] }), plan: planner() }), {}],
    ['other change source', () => ({ exec: executor({ labels: ['osgk-change=y', 'osgk-role=executor'] }), plan: planner() }), {}],
    ['uninspectable source', () => ({ plan: planner() }), {}],
  ];
  for (const [label, seed, more] of cases) {
    const w = await world(seed);
    try {
      const result = await w.start(more);
      assert.equal(result.status, 'launched', `${label} ${JSON.stringify(result)}`); assert.equal(result.plannerFallback, undefined, label);
      assert(!w.sends.some(sent => sent.id !== 'new-session'), label);
    } finally { await w.clean(); }
  }
  const execute = await world(() => ({ exec: executor(), plan: planner() }), { entry: 'osgk-change-execute' });
  try {
    assert.equal((await execute.start({})).status, 'launched'); assert(!execute.sends.some(sent => sent.id === 'plan'));
  } finally { await execute.clean(); }
});

test('Change Update starts only as an effectively new fresh planner and names the calling planner for closing', async () => {
  const bare = await world({}, { entry: 'osgk-change-update' });
  try {
    assert.equal((await bare.start({})).reason, 'change-update-fresh-planner-required');
    assert.equal((await bare.start({ freshPlanner: 'owner-request' })).reason, 'change-update-fresh-planner-required');
    assert.equal((await bare.start({ freshPlanner: 'whenever' })).reason, 'fresh-planner-reason-unknown');
    assert.deepEqual(bare.calls, []);
  } finally { await bare.clean(); }
  const w = await world(() => ({ exec: planner({ Name: '#3 plan-review [5c7a7c40]', Status: 'running' }), idle: planner(), busy: planner({ Status: 'running' }) }),
    { entry: 'osgk-change-update' });
  try {
    const result = await w.start({ freshPlanner: 'effectively-new' });
    assert.equal(result.status, 'launched', JSON.stringify(result));
    assert.deepEqual(labelsOf(w.calls.find(args => args[0] === 'run')), ['osgk-change=x', 'osgk-role=planner']);
    const text = w.sends.find(sent => sent.id === 'new-session').text;
    assert(text.includes('close-source --agent exec') && text.includes("this change's planner"));
    assert(text.includes('close-source --agent idle')); assert(!text.includes('close-source --agent busy'));
    assert(text.includes('osgk-change-update'));
  } finally { await w.clean(); }
});

test('an Execute launch names older idle executors of this change in this worktree, never a busy one or other roles', async () => {
  const cases = [
    ['older idle executor', () => ({ old: executor({ Status: 'idle' }) }), {}, ['old']],
    ['busy executor', () => ({ old: executor() }), {}, []],
    ['calling executor', () => ({ exec: executor(), old: executor({ Status: 'idle' }) }), {}, ['exec', 'old']],
    ['planner is not an executor', () => ({ plan: planner() }), {}, []],
    ['unlabelled', () => ({ old: executor({ labels: [], Status: 'idle' }) }), {}, []],
    ['other change', () => ({ old: executor({ labels: ['osgk-change=y', 'osgk-role=executor'], Status: 'idle' }) }), {}, []],
    ['other cwd', ({ elsewhere }) => ({ old: executor({ Cwd: elsewhere, Status: 'idle' }) }), {}, []],
    ['archived', () => ({ old: executor({ Archived: true, Status: 'idle' }) }), {}, []],
    ['no agent id', () => ({ old: executor({ Status: 'idle' }) }), { env: { PASEO_AGENT_ID: undefined } }, ['old']],
    ['work packet', () => ({ old: executor({ Status: 'idle' }) }), { entry: undefined, work: true, task: 'Do it.', model: 'provider/model', thinking: 'high' }, []],
  ];
  for (const [label, seed, more, named] of cases) {
    const w = await world(seed, { entry: 'osgk-change-execute' });
    try {
      const result = await w.start(more);
      assert.equal(result.status, 'launched', `${label} ${JSON.stringify(result)}`);
      const text = w.sends.find(sent => sent.id === 'new-session').text;
      assert.equal(text.includes('## Source session close'), named.length > 0, label);
      for (const id of ['old', 'exec', 'plan']) assert.equal(text.includes(`close-source --agent ${id}`), named.includes(id), `${label} ${id}`);
      if (named.length) assert(text.includes("this change's executor, an older session"));
    } finally { await w.clean(); }
  }
});

test('a planner source is not named for closing when it hands off to Execute or Complete', async () => {
  for (const entry of ['osgk-change-execute', 'osgk-change-complete']) {
    const w = await world(() => ({ exec: planner({ Name: '#3 plan-review [5c7a7c40]', Status: 'running' }) }), { entry });
    try {
      const result = await w.start({});
      assert.equal(result.status, 'launched', `${entry} ${JSON.stringify(result)}`);
      assert(!w.sends.find(sent => sent.id === 'new-session').text.includes('Source session close'), entry);
    } finally { await w.clean(); }
  }
});

test('ordinary launches keep their refusal order: admission and selection before placement', async () => {
  const w = await world({}, { entry: 'osgk-change-execute' });
  try {
    const result = await w.start({ checkAdmission: async () => ({ status: 'refused', reason: 'host-memory-insufficient', failed: ['memory'] }),
      inspectWorktrees: () => [] });
    assert.equal(result.reason, 'host-memory-insufficient'); assert.equal(w.calls.length, 0);
  } finally { await w.clean(); }
});

/** A close-source call from the receiving session `me` against a fake world. */
async function closing(seed, more = {}, { change = 'x' } = {}) {
  const w = await world(seed, { change });
  const result = await closeSource({ change, repository: w.workspace, platform: 'linux', env: { PASEO_AGENT_ID: 'me' }, launcher: { executable: '/stub' },
    run: w.run ?? w.options.run, readFile: async () => MEMINFO(1024), ...more });
  return { w, result };
}

test('close-source closes a labelled executor or planner with a current title, and reports memory', async () => {
  for (const [id, fields] of [['exec', executor({ Status: 'idle' })], ['plan', planner()]]) {
    const { w, result } = await closing(() => ({ [id]: fields }), { agent: id });
    try {
      assert.equal(result.status, 'closed', JSON.stringify(result));
      assert(/^#\d+ [a-z-]+ \[[a-f0-9]{8}\]$/.test(w.agents.get(id).Name));
      assert.equal(w.agents.get(id).Archived, true);
      const names = w.calls.map(args => args[0]);
      assert(names.includes('stop') && names.includes('archive') && !names.includes('send') && !names.includes('delete'));
      assert.deepEqual(Object.keys(result.memAvailableMib), ['before', 'after']);
    } finally { await w.clean(); }
  }
});

test('close-source refuses unlabelled, foreign, misplaced, busy, self and archived agents without stopping anything', async () => {
  const cases = [
    ['close-source-not-role', () => ({ a: executor({ labels: [], Status: 'idle' }) }), {}],
    ['close-source-not-role', () => ({ a: executor({ labels: ['osgk-change=y', 'osgk-role=executor'], Status: 'idle' }) }), {}],
    ['close-source-not-role', ({ elsewhere }) => ({ a: executor({ Cwd: elsewhere, Status: 'idle' }) }), {}],
    ['close-source-not-role', () => ({ a: executor({ labels: ['osgk-change=x', 'osgk-role=reviewer'], Status: 'idle' }) }), {}],
    ['close-source-already-archived', () => ({ a: executor({ Archived: true }) }), {}],
    ['close-source-unknown', () => ({}), {}],
    ['close-source-still-running', () => ({ a: executor() }), {}],
    ['close-source-self', () => ({ a: executor({ Status: 'idle' }) }), { env: { PASEO_AGENT_ID: 'a' } }],
  ];
  for (const [reason, seed, more] of cases) {
    const { w, result } = await closing(seed, { agent: 'a', ...more });
    try {
      assert.equal(result.status, 'refused', reason); assert.equal(result.reason, reason);
      for (const args of w.calls) assert(!['send', 'delete', 'stop', 'archive'].includes(args[0]), `${reason} called ${args[0]}`);
    } finally { await w.clean(); }
  }
  assert.equal((await closeSource({ agent: 'a', change: 'x', repository: '/r', platform: 'win32', env: {}, run: () => { throw Error('no'); } })).reason, 'linux-local-only');
  assert.equal((await closeSource({ change: 'x', repository: '/r', platform: 'linux', env: {}, launcher: { executable: '/stub' }, run: () => { throw Error('no'); } })).reason, 'close-source-identity-missing');
});

test('mark-planner labels only the calling agent in this worktree, and is idempotent', async () => {
  const w = await world(({ elsewhere }) => ({ me: { Name: '#1 change-initiate [5c7a7c40]', Status: 'running' }, away: { Cwd: elsewhere }, gone: { Archived: true }, other: {} }));
  const mark = (id, more = {}) => markPlanner({ change: 'x', repository: w.workspace, platform: 'linux', env: id ? { PASEO_AGENT_ID: id } : {},
    launcher: { executable: '/stub' }, run: w.options.run, ...more });
  try {
    for (let n = 0; n < 2; n++) {
      const marked = await mark('me');
      assert.equal(marked.status, 'marked', JSON.stringify(marked)); assert.deepEqual(w.agents.get('me').labels.filter((l, i, all) => all.indexOf(l) === i), w.labelled('planner'));
    }
    assert.deepEqual((await findRoleAgents(w.options.run, 'x', 'planner')).map(a => a.id), ['me']);
    assert.equal((await mark(null)).reason, 'mark-planner-identity-missing');
    assert.equal((await mark('away')).reason, 'mark-planner-wrong-worktree');
    assert.equal((await mark('gone')).reason, 'mark-planner-unknown');
    assert.equal((await mark('nobody')).reason, 'mark-planner-unknown');
    for (const id of ['away', 'gone', 'other']) assert.deepEqual(w.agents.get(id).labels, [], id);
    assert.equal((await mark('me', { platform: 'win32' })).reason, 'linux-local-only');
    // Only the calling agent is ever updated.
    assert(w.calls.filter(args => args[0] === 'agent').every(args => args[2] === 'me'));
  } finally { await w.clean(); }
});

test('without Paseo, mark-planner and close-source report manual-unsupported and change nothing', async () => {
  for (const operation of ['mark-planner', 'close-source']) {
    const result = await sessionHandoff(operation, { implementation: 'manual', packet: '', run: () => { throw Error('must not run'); } });
    assert.equal(result.status, 'fallback'); assert.equal(result.reason, 'manual-unsupported');
  }
});

test('the CLI forwards the fresh-planner reason and mark-planner, and has no planner switch', async () => {
  const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
  const directory = await mkdtemp(join(tmpdir(), 'osgk-plannercli-'));
  const git = (...args) => execFileSync('git', ['-C', directory, ...args], { encoding: 'utf8' }).trim();
  try {
    git('init', '-b', 'change/demo'); git('-c', 'user.email=t@example.invalid', '-c', 'user.name=T', 'commit', '--allow-empty', '-m', 'c');
    const closed = await main(['close-source', '--planner'], directory);
    assert.equal(closed.status, 'refused'); assert.equal(closed.reason, 'unknown-option'); assert.equal(closed.option, '--planner'); assert(!closed.usage.includes('--planner'));
    const marked = await main(['mark-planner'], directory);
    assert.equal(marked.implementation, 'paseo'); assert.notEqual(marked.reason, 'paseo-start-only');
    const update = await main(['start', '--entry', 'osgk-change-update', '--approval', 'w'], directory);
    assert.equal(update.reason, 'change-update-fresh-planner-required');
    const unknown = await main(['start', '--entry', 'osgk-change-update', '--fresh-planner', 'now', '--approval', 'w'], directory);
    assert.equal(unknown.reason, 'fresh-planner-reason-unknown');
  } finally { await rm(directory, { recursive: true, force: true }); }
});

test('a lifecycle launch passes its kind through to a numbered title and does not count old-form titles', async () => {
  const w = await world(({ workspace }) => ({ exec: { Name: 'Execute #1 [5c7a7c40]', Status: 'running' },
    older: { Name: 'Execute #2 [6d8b8d51]', Status: 'idle' }, old: { Name: '#9 change-execute [7e9c9e62]', Status: 'idle' } }),
  { entry: 'osgk-change-execute' });
  try {
    const result = await w.start({});
    assert.equal(result.status, 'launched');
    const run = w.calls.find(a => a[0] === 'run');
    assert.match(run[run.indexOf('--title') + 1], /^Execute #3 \[[a-f0-9]{8}\]$/);
  } finally { await w.clean(); }
});

test('the CLI lists the coverage refusal with every option error and names malformed options', async () => {
  const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
  const directory = await mkdtemp(join(tmpdir(), 'osgk-optioncli-'));
  const git = (...args) => execFileSync('git', ['-C', directory, ...args], { encoding: 'utf8' }).trim();
  try {
    git('init', '-b', 'change/demo'); git('-c', 'user.email=t@example.invalid', '-c', 'user.name=T', 'commit', '--allow-empty', '-m', 'c');
    for (const args of [['--coverage', 'revision', '--round', '2', '--reason', 'x'], ['--coverage', 'bounded', '--round']]) {
      const result = await main(['start', '--kind', 'plan', ...args], directory);
      assert.equal(result.status, 'refused'); assert(result.problems.some(p => p.code === 'review-coverage-not-isolated'));
      assert(result.received && result.accepted && result.recovery);
    }
    const unknown = await main(['start', '--kind', 'plan', '--coverage', 'new', '--round', '1', '--reason', 'x'], directory);
    assert.equal(unknown.reason, 'unknown-option'); assert.equal(unknown.option, '--reason');
    assert(unknown.recovery && unknown.usage); assert.equal(unknown.implementation, 'paseo-review');
    const missing = await main(['start', '--kind', 'plan', '--coverage', 'new', '--round'], directory);
    assert.equal(missing.reason, 'option-missing-value'); assert.equal(missing.option, '--round');
    const next = await main(['start', '--kind', 'plan', '--coverage', 'new', '--round', '--owner-decision', 'x'], directory);
    assert.equal(next.reason, 'option-missing-value'); assert.equal(next.option, '--round');
    const profile = await main(['profile', '--kind', 'plan'], directory);
    assert.notEqual(profile.reason, 'review-coverage-not-isolated'); assert.notEqual(profile.reason, 'unknown-option');
    const profileExtra = await main(['profile', '--kind', 'plan', '--bogus', 'x'], directory);
    assert.equal(profileExtra.reason, 'unknown-option');
    const owner = await main(['start', '--kind', 'plan', '--coverage', 'bounded', '--owner-request', 'words', '--bogus', 'x'], directory);
    assert.equal(owner.reason, 'unknown-option');
    assert(unknown.usage.includes('a bounded round is reviewed in the presiding session'));
    const duplicate = await main(['start', '--kind', 'plan', '--coverage', 'bounded', '--coverage', 'bounded', '--round', '1'], directory);
    assert(duplicate.problems.some(p => p.code === 'review-coverage-not-isolated')); assert.equal(duplicate.reason, 'duplicate-option'); assert.equal(duplicate.implementation, 'paseo-review');
    const duplicateOther = await main(['start', '--kind', 'plan', '--coverage', 'new', '--round', '1', '--round', '2'], directory);
    assert.equal(duplicateOther.reason, 'duplicate-option'); assert.equal(duplicateOther.option, '--round'); assert.equal(duplicateOther.implementation, 'paseo-review');
  } finally { await rm(directory, { recursive: true, force: true }); }
});

// Non-change (Improvement Capture / Roadmap Develop) launches into the default workspace.
async function nonChangeCase(extra = {}) {
  const calls = []; let sent;
  const primary = await mkdtemp(join(tmpdir(), 'osgk-primary-'));
  const defaultCwd = extra.defaultCwd ?? primary;
  const profiles = await profilesFrom({ version: 1, 'launch-approval': 'ask-on-escalation', roles: { planner: {
    workflows: ['osgk-improvement-capture', 'osgk-roadmap-develop'], default: { model: 'exact/model', thinking: 'low' } } } });
  const { observedCwd, defaultCwd: _ignored, primaryBranch = 'main', defaultBranch = 'main', workspace = {}, ...rest } = extra;
  const result = await sessionHandoff('start', {
    implementation: 'paseo', repository: '/stub/change-worktree', platform: 'linux', checkAdmission: admit, profiles,
    env: { PASEO_AGENT_ID: 'caller' }, branch: 'change/other', change: 'other', checkpoint: 'wrong',
    entry: 'osgk-improvement-capture', target: 'my-improvement',
    approval: { ownerWords: 'open an improvement session' },
    launcher: { executable: '/stub' },
    readSource: () => ({ paseoAgentId: 'caller', piSessionId: 's1', sessionFile: '/stub/s1.jsonl' }),
    inspectCheckout: cwd => cwd === primary ? { repositoryRoot: primary, branch: primaryBranch, checkpoint: 'abc123' }
      : { repositoryRoot: primary, branch: 'change/other', checkpoint: 'wrong' },
    inspectDefault: () => defaultBranch,
    run: async args => {
      calls.push(args);
      if (args[0] === 'project') return JSON.stringify([{ projectId: 'p', name: basename(primary), path: primary }]);
      if (args[0] === 'workspace') return JSON.stringify([{ workspaceId: 'wks_default', cwd: defaultCwd, project: basename(primary), name: 'default', isolation: 'local', ...workspace }]);
      if (args[0] === 'provider') return inventoryRun(args);
      if (args[0] === 'run') return '{"agentId":"new"}';
      if (args[0] === 'inspect') return JSON.stringify({ Id: 'new', Archived: false, Cwd: observedCwd ?? primary, Provider: 'pi', Model: 'exact/model', Thinking: 'low' });
      if (args[0] === 'send') sent = await readFile(args[args.indexOf('--prompt-file') + 1], 'utf8');
      return '{}';
    }, ...rest,
  });
  await rm(primary, { recursive: true, force: true });
  return { result, calls, sent };
}
const noLaunch = c => { assert(!c.calls.some(a => ['run', 'send'].includes(a[0]))); assert.equal(typeof c.result.manualHandoff, 'string'); };

test('a non-change launch from a change worktree lands in the default workspace and delivers the packet', async () => {
  const c = await nonChangeCase();
  assert.equal(c.result.status, 'launched', JSON.stringify(c.result));
  const run = c.calls.find(a => a[0] === 'run');
  assert.equal(run[run.indexOf('--workspace') + 1], 'wks_default');
  assert(!run.includes('--cwd') && !run.includes('--label'));
  assert(/--title.*Improvement/.test(run.join(' ')));
  assert.equal(c.result.workspaceId, 'wks_default');
  assert(c.sent.startsWith('Launch approval: "open an improvement session", for improvement my-improvement (submit --target my-improvement) / osgk-improvement-capture at main@abc123 in workspace wks_default.'));
  assert(c.sent.includes('Selection: model-role; role planner; tier default.'));
  assert(c.sent.includes('Invoke the osgk-improvement-capture skill (.agents/skills/osgk-improvement-capture/SKILL.md) for target my-improvement.'));
  assert(c.sent.includes('## Source session\n\nPaseo agent caller; Pi session s1, file /stub/s1.jsonl.'));
  assert(!c.calls.some(a => ['agent', 'stop', 'archive'].includes(a[0])), 'no label, close or detach call');
  const roadmap = await nonChangeCase({ entry: 'osgk-roadmap-develop', target: 'my-roadmap' });
  assert.equal(roadmap.result.status, 'launched'); assert(roadmap.sent.includes('for roadmap my-roadmap'));
  assert(roadmap.calls.find(a => a[0] === 'run').join(' ').includes('Roadmap'));
});

test('a non-change launch without a source session still launches', async () => {
  const c = await nonChangeCase({ readSource: () => null });
  assert.equal(c.result.status, 'launched'); assert(!c.sent.includes('## Source session'));
});

test('a launched session in another cwd receives no non-change packet', async () => {
  const c = await nonChangeCase({ observedCwd: '/stub/change-worktree' });
  assert.equal(c.result.status, 'refused'); assert.equal(c.result.reason, 'observed-pair-mismatch');
  assert(!c.calls.some(a => a[0] === 'send')); assert.equal(typeof c.result.manualHandoff, 'string');
});

test('non-change launches refuse without a launch when target, branch or workspace is wrong', async () => {
  for (const [extra, reason] of [
    [{ target: undefined }, 'non-change-target-required'],
    [{ target: 'Bad_Name' }, 'non-change-target-required'],
    [{ primaryBranch: null }, 'default-checkout-detached'],
    [{ defaultBranch: null }, 'default-branch-unknown'],
    [{ primaryBranch: 'feature' }, 'default-checkout-not-on-default-branch'],
    [{ workspace: { isolation: 'worktree' } }, 'default-workspace-identity-mismatch'],
    [{ defaultCwd: '/stub/elsewhere' }, 'workspace-missing'],
  ]) {
    const c = await nonChangeCase(extra);
    assert.equal(c.result.status, 'refused', reason); assert.equal(c.result.reason, reason); noLaunch(c);
  }
  const unknown = await nonChangeCase({ entry: 'osgk-nonexistent' });
  assert.equal(unknown.result.reason, 'lifecycle-entry-unknown'); assert.equal(unknown.calls.length, 0);
});

test('a non-change launch needs recorded approval and applies always-ask unchanged', async () => {
  const none = await nonChangeCase({ approval: undefined });
  assert.equal(none.result.reason, 'approval-missing'); assert.equal(none.calls.length, 0);
  assert.match(none.result.problems[0].fix, /existing request words or the recorded approval; ask the owner only when no request or recorded approval covers this launch/);
  const profiles = await profilesFrom({ version: 1, 'launch-approval': 'always-ask', roles: { planner: {
    workflows: ['osgk-improvement-capture'], default: { model: 'exact/model', thinking: 'low' } } } });
  const ask = await nonChangeCase({ profiles, approval: undefined });
  assert.equal(ask.result.reason, 'launch-confirmation-required'); noLaunch(ask);
  const asked = await nonChangeCase({ profiles, approval: { ownerWords: 'yes, open it' } });
  assert.equal(asked.result.status, 'launched', JSON.stringify(asked.result));
  assert(asked.sent.startsWith('Launch approval: "yes, open it", for improvement my-improvement'));
});

test('the CLI accepts --target and forwards it for a non-change entry', async () => {
  const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
  const result = await main(['start', '--entry', 'osgk-improvement-capture', '--target', 'Bad_Name', '--approval', 'x'], process.cwd());
  assert.equal(result.reason, 'non-change-target-required');
  assert(result.manualHandoff.includes('osgk-improvement-capture'));
});

// A named Initiate launch (--target) works from any checkout: a fresh change worktree, or the default workspace.
async function initiateCase(extra = {}) {
  const calls = []; let sent;
  const primary = await mkdtemp(join(tmpdir(), 'osgk-primary-'));
  const tree = await mkdtemp(join(tmpdir(), 'osgk-tree-'));
  const profiles = await profilesFrom({ version: 1, 'launch-approval': 'ask-on-escalation', roles: { planner: {
    workflows: ['osgk-change-initiate'], default: { model: 'exact/model', thinking: 'low' } } } });
  const { worktrees = [{ branch: 'change/demo', checkpoint: 'abc123', cwd: tree }], callerBranch = 'main', lookup, ...rest } = extra;
  const result = await sessionHandoff('start', {
    implementation: 'paseo', repository: primary, platform: 'linux', checkAdmission: admit, profiles,
    env: { PASEO_AGENT_ID: 'caller' }, branch: callerBranch, change: callerBranch.startsWith('change/') ? callerBranch.slice(7) : null, checkpoint: 'abc123',
    entry: 'osgk-change-initiate', target: 'demo',
    approval: { ownerWords: 'initiate demo; the planning meaning is confirmed' },
    launcher: { executable: '/stub' },
    readSource: () => ({ paseoAgentId: 'caller', piSessionId: 's1', sessionFile: '/stub/s1.jsonl' }),
    inspectCheckout: () => ({ repositoryRoot: primary, branch: 'main', checkpoint: 'abc123' }),
    inspectWorktrees: lookup ?? (() => worktrees),
    inspectDefault: () => 'main',
    run: async args => {
      calls.push(args);
      if (args[0] === 'project') return JSON.stringify([{ projectId: 'p', name: basename(primary), path: primary }]);
      if (args[0] === 'workspace') return JSON.stringify([
        { workspaceId: 'wks_default', cwd: primary, project: basename(primary), name: 'default', isolation: 'local' },
        { workspaceId: 'wks_demo', cwd: tree, project: basename(primary), name: 'change/demo', isolation: 'worktree' }]);
      if (args[0] === 'provider') return inventoryRun(args);
      if (args[0] === 'run') return '{"agentId":"new"}';
      if (args[0] === 'inspect') return JSON.stringify({ Id: 'new', Archived: false, Cwd: calls.find(a => a[0] === 'run')?.includes('wks_demo') ? tree : primary, Provider: 'pi', Model: 'exact/model', Thinking: 'low' });
      if (args[0] === 'send') sent = await readFile(args[args.indexOf('--prompt-file') + 1], 'utf8');
      return '{}';
    }, ...rest,
  });
  await rm(primary, { recursive: true, force: true }); await rm(tree, { recursive: true, force: true });
  return { result, calls, sent };
}

test('a named Initiate launch from the default branch binds the fresh change worktree', async () => {
  const c = await initiateCase();
  assert.equal(c.result.status, 'launched', JSON.stringify(c.result));
  const run = c.calls.find(a => a[0] === 'run');
  assert.equal(run[run.indexOf('--workspace') + 1], 'wks_demo');
  assert(run.includes('osgk-change=demo') && run.includes('osgk-role=planner'), 'planner labels applied');
  assert(c.sent.includes('for change demo (submit --target demo) / osgk-change-initiate at change/demo@abc123 in workspace wks_demo.'));
  assert(c.sent.includes('The owner\'s confirmed planning meaning, the discovery behind it and any External Governed Work Packet are in that session.'));
});

test('a named Initiate launch with no worktree lands in the default workspace with Initiate wording', async () => {
  const c = await initiateCase({ worktrees: [] });
  assert.equal(c.result.status, 'launched', JSON.stringify(c.result));
  const run = c.calls.find(a => a[0] === 'run');
  assert.equal(run[run.indexOf('--workspace') + 1], 'wks_default');
  assert(!run.includes('--label'), 'no role labels on the default route');
  assert(!c.calls.some(a => ['stop', 'archive', 'agent'].includes(a[0])), 'no close or label call');
  assert(c.sent.startsWith('Launch approval: "initiate demo; the planning meaning is confirmed", for change demo (submit --target demo) / osgk-change-initiate at main@abc123 in workspace wks_default.'));
  assert(c.sent.includes('Invoke the osgk-change-initiate skill (.agents/skills/osgk-change-initiate/SKILL.md) for target demo.'));
  assert(c.sent.includes('The owner\'s confirmed planning meaning, the discovery behind it and any External Governed Work Packet are in that session.'));
  assert(!c.sent.includes('The owner\'s request and the discovery'));
});

test('a named Initiate launch refuses before any Paseo command when its guards fail', async () => {
  for (const [extra, reason] of [
    [{ target: 'Demo_1' }, 'initiate-target-invalid'],
    [{ callerBranch: 'change/other' }, 'initiate-target-branch-mismatch'],
    [{ lookup: () => { throw new Error('git failed'); } }, 'initiate-target-lookup-failed'],
    [{ lookup: () => null }, 'initiate-target-lookup-failed'],
    [{ inspectCheckout: () => { throw new Error('not a repository'); } }, 'initiate-target-lookup-failed'],
    [{ worktrees: [{ branch: 'change/demo', checkpoint: 'ahead', cwd: '/stub/tree' }] }, 'initiate-target-checkpoint-mismatch'],
  ]) {
    const c = await initiateCase(extra);
    assert.equal(c.result.status, 'refused', reason); assert.equal(c.result.reason, reason);
    assert.equal(c.calls.length, 0, reason); assert.equal(typeof c.result.manualHandoff, 'string');
  }
});

test('a named Initiate launch with two registered worktrees for the target gets the place() refusal and no launch', async () => {
  const c = await initiateCase({ worktrees: [
    { branch: 'change/demo', checkpoint: 'abc123', cwd: '/stub/tree-a' },
    { branch: 'change/demo', checkpoint: 'abc123', cwd: '/stub/tree-b' }] });
  assert.equal(c.result.status, 'refused', JSON.stringify(c.result));
  assert.equal(c.result.reason, 'packet-checkpoint-or-worktree-mismatch');
  assert(!c.calls.some(a => a[0] === 'run'), 'no session launched');
});

test('a named Initiate launch without a readable source session returns the manual fallback on both routes', async () => {
  for (const worktrees of [undefined, []]) {
    const c = await initiateCase({ worktrees, readSource: () => null });
    assert.equal(c.result.status, 'fallback'); assert.equal(c.result.reason, 'source-session-unavailable'); assert.equal(c.calls.length, 0);
  }
});

test('Initiate without a target still derives the change from the caller branch', async () => {
  const c = await initiateCase({ target: undefined });
  assert.equal(c.result.reason, 'handoff-authority-or-identity-missing'); assert.equal(c.calls.length, 0);
});

// Command-level: the real main() against a fixture Git repository and a PASEO_CLI stub (no daemon).
const STUB = `#!/usr/bin/env node
const { readFileSync, appendFileSync } = require('node:fs');
const args = process.argv.slice(2);
const state = JSON.parse(readFileSync(process.env.STUB_STATE, 'utf8'));
const log = entry => appendFileSync(process.env.STUB_LOG, JSON.stringify(entry) + '\\n');
const runs = () => readFileSync(process.env.STUB_LOG, 'utf8').split('\\n').filter(Boolean).map(line => JSON.parse(line)).filter(entry => entry.args[0] === 'run');
log({ args, prompt: args[0] === 'send' ? readFileSync(args[args.indexOf('--prompt-file') + 1], 'utf8') : undefined });
const out = value => process.stdout.write(JSON.stringify(value));
if (args[0] === 'project') out(state.projects);
else if (args[0] === 'workspace') out(state.workspaces);
else if (args[0] === 'provider' && args[1] === 'ls') out([{ provider: 'pi', status: 'available' }]);
else if (args[0] === 'provider') out([{ id: 'claude-bridge/claude-opus-5-5', thinkingOptionIds: ['low', 'medium'] }]);
else if (args[0] === 'ls') out(state.callerCwd && args.includes('--label') && readFileSync(process.env.STUB_LOG, 'utf8').includes('"agent","update"') ? [{ id: 'caller' }] : []);
else if (args[0] === 'run') out({ agentId: 'new' });
else if (args[0] === 'inspect' && args[1] === 'caller') out({ Id: 'caller', Archived: false, Cwd: state.callerCwd, Provider: 'pi', Status: 'running' });
else if (args[0] === 'inspect') {
  const last = runs().at(-1).args;
  out({ Id: 'new', Archived: false, Cwd: state.workspaces.find(w => w.workspaceId === last[last.indexOf('--workspace') + 1]).cwd, Provider: 'pi', Model: 'claude-bridge/claude-opus-5-5', Thinking: 'low' });
} else out({});
`;

async function commandFixture({ worktree = true } = {}) {
  const root = await mkdtemp(join(tmpdir(), 'osgk-cmd-'));
  const git = (cwd, ...args) => execFileSync('git', ['-C', cwd, ...args], { encoding: 'utf8' }).trim();
  const primary = join(root, 'project'); const remote = join(root, 'remote.git');
  git(root, 'init', '-q', '--bare', '-b', 'main', remote);
  git(root, 'init', '-q', '-b', 'main', primary); git(primary, 'remote', 'add', 'origin', remote);
  await mkdir(join(primary, '.openspec-kit/config'), { recursive: true });
  for (const file of ['model-roles.yaml', 'session-admission.yaml']) {
    await writeFile(join(primary, '.openspec-kit/config', file), await readFile(join('.openspec-kit/config', file), 'utf8'));
  }
  git(primary, 'add', '.'); git(primary, 'commit', '-m', 'fixture');
  git(primary, 'push', '-u', 'origin', 'main'); git(primary, 'remote', 'set-head', 'origin', 'main');
  const trees = {};
  for (const name of worktree ? ['demo', 'other'] : ['other']) {
    trees[name] = join(root, `wt-${name}`); git(primary, 'worktree', 'add', '-b', `change/${name}`, trees[name], 'main');
  }
  const project = basename(primary);
  const workspaces = [{ workspaceId: 'wks_default', cwd: primary, project, name: 'default', isolation: 'local' },
    ...Object.entries(trees).map(([name, cwd]) => ({ workspaceId: `wks_${name}`, cwd, project, name: `change/${name}`, isolation: 'worktree' }))];
  await writeFile(join(root, 'state.json'), JSON.stringify({ projects: [{ projectId: 'p', name: project, path: primary }], workspaces }));
  await writeFile(join(root, 'session.jsonl'), '');
  const stub = join(root, 'paseo'); await writeFile(stub, STUB, { mode: 0o755 });
  const log = join(root, 'log.jsonl'); await writeFile(log, '');
  return { root, primary, trees, git, log, stub,
    calls: async () => (await readFile(log, 'utf8')).split('\n').filter(Boolean).map(line => JSON.parse(line)) };
}

/** Run main() with the stub and fixture settings in process.env, then restore it. */
async function withCommandEnv(fixture, action) {
  const saved = { ...process.env };
  Object.assign(process.env, { PASEO_CLI: fixture.stub, STUB_STATE: join(fixture.root, 'state.json'), STUB_LOG: fixture.log, HOME: fixture.root,
    OSGK_PI_ACTION_CONTEXT: JSON.stringify({ sessionFile: join(fixture.root, 'session.jsonl'), sessionId: 's1' }),
    OSGK_SESSION_COST_MIB: '0', OSGK_SESSION_RESERVE_MIB: '0', OSGK_SESSION_PRESSURE_LIMIT: '100' });
  for (const name of ['PASEO_AGENT_ID', 'PASEO_HOST', 'XDG_CONFIG_HOME']) delete process.env[name];
  try { return await action(); } finally {
    for (const name of Object.keys(process.env)) if (!(name in saved)) delete process.env[name];
    Object.assign(process.env, saved);
  }
}

test('a planner return without approval records automatic provenance under ask-on-escalation', async () => {
  const w = await world(() => ({ exec: executor(), plan: planner() }), { approval: {} });
  try {
    const result = await w.start({});
    assert.equal(result.status, 'returned', JSON.stringify(result));
    assert(w.sends[0].text.startsWith('Return approval: no launch approval needed under ask-on-escalation, for change x'));
    assert(!w.sends[0].text.includes('undefined'));
  } finally { await w.clean(); }
});

test('a higher-tier lifecycle start without approval needs escalation approval and records its words', async () => {
  const profiles = await profilesFrom({ version: 1, 'launch-approval': 'ask-on-escalation', roles: {
    planner: { workflows: ['osgk-plan-review'], default: { model: 'provider/model', thinking: 'high' }, 'first-line': { model: 'provider/model', thinking: 'high' } } } });
  const w = await world({}, { approval: {}, extra: { profiles } });
  try {
    const refused = await w.start({ tier: 'first-line' });
    assert.equal(refused.reason, 'escalation-approval-required'); assert(!w.calls.some(args => args[0] === 'run'));
    const launched = await w.start({ tier: 'first-line', escalationApproval: 'owner OK for first-line' });
    assert.equal(launched.status, 'launched', JSON.stringify(launched));
    assert(w.sends.at(-1).text.startsWith('Launch approval: no launch approval needed under ask-on-escalation; escalation approval "owner OK for first-line", for change x'));
  } finally { await w.clean(); }
});

const initiateArgs = (...extra) => ['start', '--entry', 'osgk-change-initiate', ...extra, '--approval', 'initiate demo; the planning meaning is confirmed'];

test('from the default branch, a named Initiate launch reaches the fresh change worktree', async () => {
  const f = await commandFixture();
  try {
    const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
    const result = await withCommandEnv(f, () => main(initiateArgs('--target', 'demo'), f.primary));
    assert.equal(result.status, 'launched', JSON.stringify(result));
    const calls = await f.calls();
    const run = calls.find(c => c.args[0] === 'run').args;
    assert.equal(run[run.indexOf('--workspace') + 1], 'wks_demo');
    const head = f.git(f.trees.demo, 'rev-parse', 'HEAD');
    assert(calls.find(c => c.args[0] === 'send').prompt.includes(`/ osgk-change-initiate at change/demo@${head} in workspace wks_demo.`));
    // The same run, once the worktree has moved ahead of the default branch, is refused before any Paseo command.
    f.git(f.trees.demo, 'commit', '--allow-empty', '-m', 'ahead');
    await writeFile(f.log, '');
    const ahead = await withCommandEnv(f, () => main(initiateArgs('--target', 'demo'), f.primary));
    assert.equal(ahead.reason, 'initiate-target-checkpoint-mismatch'); assert.equal((await f.calls()).length, 0);
  } finally { await rm(f.root, { recursive: true, force: true }); }
});

test('a named Initiate launch from another checkout needs no approval under ask-on-escalation and its header has no undefined', async () => {
  const f = await commandFixture();
  try {
    const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
    const result = await withCommandEnv(f, () => main(['start', '--entry', 'osgk-change-initiate', '--target', 'demo'], f.primary));
    assert.equal(result.status, 'launched', JSON.stringify(result));
    const sent = await sentOf(f);
    assert(sent.startsWith('Launch approval: no launch approval needed under ask-on-escalation, for change demo'));
    assert(!sent.includes('undefined'));
  } finally { await rm(f.root, { recursive: true, force: true }); }
});

test('from the default branch, a named Initiate launch without a worktree reaches the default workspace', async () => {
  const f = await commandFixture({ worktree: false });
  try {
    const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
    const result = await withCommandEnv(f, () => main(initiateArgs('--target', 'demo'), f.primary));
    assert.equal(result.status, 'launched', JSON.stringify(result));
    const calls = await f.calls();
    const run = calls.find(c => c.args[0] === 'run').args;
    assert.equal(run[run.indexOf('--workspace') + 1], 'wks_default');
    const head = f.git(f.primary, 'rev-parse', 'HEAD');
    const sent = calls.find(c => c.args[0] === 'send').prompt;
    assert(sent.includes(`for change demo (submit --target demo) / osgk-change-initiate at main@${head} in workspace wks_default.`));
    assert(sent.includes('The owner\'s confirmed planning meaning'));
  } finally { await rm(f.root, { recursive: true, force: true }); }
});

test('a named Initiate launch is refused before any Paseo command from another change or with a bad name', async () => {
  const f = await commandFixture();
  try {
    const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
    const other = await withCommandEnv(f, () => main(initiateArgs('--target', 'demo'), f.trees.other));
    assert.equal(other.reason, 'initiate-target-branch-mismatch');
    const bad = await withCommandEnv(f, () => main(initiateArgs('--target', 'Demo_1'), f.primary));
    assert.equal(bad.reason, 'initiate-target-invalid');
    assert.equal((await f.calls()).length, 0);
    assert(other.manualHandoff.includes('osgk-change-initiate'));
  } finally { await rm(f.root, { recursive: true, force: true }); }
});

test('without --target, Initiate derives the change from the caller branch as before', async () => {
  const f = await commandFixture();
  try {
    const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
    const fromMain = await withCommandEnv(f, () => main(initiateArgs(), f.primary));
    assert.equal(fromMain.reason, 'handoff-authority-or-identity-missing'); assert.equal((await f.calls()).length, 0);
    const fromChange = await withCommandEnv(f, () => main(initiateArgs(), f.trees.demo));
    assert.equal(fromChange.status, 'launched', JSON.stringify(fromChange));
    const run = (await f.calls()).find(c => c.args[0] === 'run').args;
    assert.equal(run[run.indexOf('--workspace') + 1], 'wks_demo');
  } finally { await rm(f.root, { recursive: true, force: true }); }
});

// Launch-friction fixes: whole-call validation, --help, --approval, --role, --workspace and derivations, through main() with the stub.
const words = command => [...command.matchAll(/'([^']*)'|"([^"]*)"|(\S+)/g)].map(m => m[1] ?? m[2] ?? m[3]);
const sentOf = async f => (await f.calls()).find(c => c.args[0] === 'send')?.prompt;
const runsOf = async f => (await f.calls()).filter(c => c.args[0] === 'run').map(c => c.args);
const flagValue = (args, flag) => args[args.indexOf(flag) + 1];

test('--help prints usage with exit 0 in every form, before any other check', async () => {
  const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
  for (const args of [['--help'], ['-h'], ['start', '--help'], ['start', '--kind', 'plan', '--help'], ['start', '--kind', 'change', '--coverage', 'bounded', '-h'],
    ['start', '--work', '--bogus', '--help'], ['profile', '--help']]) {
    const result = await main(args);
    assert.equal(result.status, 'help', args.join(' ')); assert(result.usage.includes('--approval') && result.usage.includes('--role') && result.usage.includes('--workspace'));
  }
  const cli = execFileSync(process.execPath, ['.openspec-kit/bin/session-handoff.mjs', 'start', '--kind', 'plan', '--help'], { encoding: 'utf8' });
  assert.equal(JSON.parse(cli).status, 'help');
  const { usage } = await main(['--help']);
  assert(usage.includes('start --entry <osgk-skill> [--approval') && usage.includes('--target <name> [--approval'));
  assert(usage.includes('--target <name> --approval "<owner words>"') && usage.includes('start --work --task-file <f> --approval'));
});

test('a call with several problems is refused whole, before any Paseo command, with a corrected command', async () => {
  const f = await commandFixture();
  try {
    const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
    const result = await withCommandEnv(f, () => main(['start', '--work', '--approval-source', 'owner-request', '--owner-words', 'go on', '--handoff', 'h', '--bogus', 'x', '--model', 'm'], f.trees.demo));
    assert.equal(result.status, 'refused'); assert.equal(result.reason, 'option-retired'); assert.deepEqual(result.attempts, []);
    const codes = result.problems.map(p => p.code);
    for (const code of ['option-retired', 'unknown-option', 'work-task-required-without-entry', 'model-choice-required']) assert(codes.includes(code), code);
    assert.equal(result.problems.filter(p => p.code === 'option-retired').length, 3);
    assert(result.problems.filter(p => p.code === 'option-retired').every(p => p.fix.includes('--approval')));
    assert(result.problems.every(p => p.field && p.fix));
    assert.equal(result.correctedCommand, `node .openspec-kit/bin/session-handoff.mjs start --work --model m --approval 'go on' --thinking "<thinking>" --task-file "<file>"`);
    assert(result.usage.includes('--approval')); assert.equal((await f.calls()).length, 0);
  } finally { await rm(f.root, { recursive: true, force: true }); }
});

test('a refused call is corrected from its corrected command and launches; the approval and values carry over', async () => {
  const f = await commandFixture();
  try {
    const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
    const refused = await withCommandEnv(f, () => main(['start', '--entry', 'osgk-change-initiate', '--approval-source', 's', '--owner-words', 'go on', '--handoff', 'h'], f.trees.demo));
    assert.equal(refused.reason, 'option-retired'); assert.equal((await f.calls()).length, 0);
    assert(refused.correctedCommand.includes("--approval 'go on'"));
    const retry = words(refused.correctedCommand).slice(2);
    const launched = await withCommandEnv(f, () => main(retry, f.trees.demo));
    assert.equal(launched.status, 'launched', JSON.stringify(launched));
    assert((await sentOf(f)).startsWith('Launch approval: "go on", for change demo'));
  } finally { await rm(f.root, { recursive: true, force: true }); }
});

test('a lifecycle start needs no approval under ask-on-escalation and is launch-confirmation-required under always-ask; a review needs it only under always-ask', async () => {
  const f = await commandFixture();
  try {
    const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
    const none = await withCommandEnv(f, () => main(['start', '--entry', 'osgk-change-initiate', '--note', 'plan stable'], f.trees.demo));
    assert.equal(none.status, 'launched', JSON.stringify(none));
    assert((await sentOf(f)).includes('Launch approval: no launch approval needed under ask-on-escalation (agent note: plan stable), for change demo'));
    const bare = await withCommandEnv(f, () => main(['start', '--entry', 'osgk-change-initiate'], f.trees.demo));
    assert.equal(bare.status, 'launched', JSON.stringify(bare));
    assert((await f.calls()).filter(c => c.args[0] === 'send').at(-1).prompt.startsWith('Launch approval: no launch approval needed under ask-on-escalation, for change demo'));
    const review = ['start', '--kind', 'plan', '--coverage', 'new', '--round', '1'];
    assert.notEqual((await withCommandEnv(f, () => main(review, f.trees.demo))).reason, 'launch-confirmation-required');
    await mkdir(join(f.trees.demo, '.osgk'), { recursive: true });
    await writeFile(join(f.trees.demo, '.osgk/model-roles.yaml'), 'version: 1\nlaunch-approval: always-ask\nroles:\n  planner:\n    default:\n      model: claude-bridge/claude-opus-5-5\n      thinking: low\n');
    const before = (await f.calls()).length;
    const ask = await withCommandEnv(f, () => main(['start', '--entry', 'osgk-change-initiate'], f.trees.demo));
    assert.equal(ask.reason, 'launch-confirmation-required');
    const askReview = await withCommandEnv(f, () => main(review, f.trees.demo));
    assert.equal(askReview.reason, 'launch-confirmation-required'); assert.deepEqual(askReview.attempts, []);
    assert(askReview.correctedCommand.includes('--approval "<owner words>"'));
    assert.equal((await f.calls()).length, before);
    const yes = await withCommandEnv(f, () => main([...review, '--approval', 'yes'], f.trees.demo));
    assert.notEqual(yes.reason, 'launch-confirmation-required');
  } finally { await rm(f.root, { recursive: true, force: true }); }
});

test('the packet header carries the owner words and the note', async () => {
  const f = await commandFixture();
  try {
    const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
    const result = await withCommandEnv(f, () => main(['start', '--entry', 'osgk-change-initiate', '--approval', 'Okay, go.', '--note', 'plan round 3 stable'], f.trees.demo));
    assert.equal(result.status, 'launched', JSON.stringify(result));
    const head = f.git(f.trees.demo, 'rev-parse', 'HEAD');
    assert((await sentOf(f)).startsWith(`Launch approval: "Okay, go." (plan round 3 stable), for change demo (submit --target demo) / osgk-change-initiate at change/demo@${head} in workspace wks_demo.`));
  } finally { await rm(f.root, { recursive: true, force: true }); }
});

test('review values stay exactly as given in the corrected command and carry no placeholder fix', async () => {
  const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
  const result = await main(['start', '--kind', 'plan', '--coverage', 'bounded', '--round', '2', '--owner-decision', 'record x', '--owner-request', 'review it please', '--bogus', 'z']);
  assert.equal(result.status, 'refused');
  for (const [flag, value] of [['--coverage', 'bounded'], ['--round', '2'], ['--owner-decision', "'record x'"], ['--owner-request', "'review it please'"]]) {
    assert(result.correctedCommand.includes(`${flag} ${value}`), flag);
  }
  assert(!result.correctedCommand.includes('--bogus'));
  const coverage = main(['start', '--kind', 'plan', '--coverage', 'foo', '--round', '2']);
  const problem = (await coverage).problems.find(p => p.code === 'review-coverage-not-isolated');
  assert(problem && !problem.fix.includes('<'));
  assert((await coverage).correctedCommand.includes('--coverage foo'));
});

test('--baseline expands a short commit ID and refuses an unknown one with the other problems', async () => {
  const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
  const directory = await mkdtemp(join(tmpdir(), 'osgk-baseline-'));
  const git = (...args) => execFileSync('git', ['-C', directory, ...args], { encoding: 'utf8' }).trim();
  try {
    git('init', '-b', 'change/demo'); git('-c', 'user.email=t@example.invalid', '-c', 'user.name=T', 'commit', '--allow-empty', '-m', 'c');
    const head = git('rev-parse', 'HEAD');
    const review = await main(['start', '--kind', 'change', '--coverage', 'new', '--round', '1', '--baseline', head.slice(0, 8), '--choice', 'external'], directory);
    assert.equal(review.reason, 'external-choice'); assert(review.manualHandoff.includes(`review baseline ${head}.`));
    const unknown = await main(['start', '--kind', 'change', '--coverage', 'new', '--round', '1', '--baseline', 'deadbeef', '--bogus', 'x'], directory);
    assert.deepEqual(unknown.problems.map(p => p.code).sort(), ['baseline-unknown', 'unknown-option']);
  } finally { await rm(directory, { recursive: true, force: true }); }
});

test('-h and --help count only in flag positions, not as an option value', async () => {
  const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
  const result = await main(['start', '--work', '--note', '-h']);
  assert.equal(result.status, 'refused'); assert.notEqual(result.status, 'help');
  assert.equal((await main(['start', '--work', '--note', 'x', '-h'])).status, 'help');
});

test('a library refusal carries problems, a corrected command and usage', async () => {
  const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
  const directory = await mkdtemp(join(tmpdir(), 'osgk-identity-'));
  const git = (...args) => execFileSync('git', ['-C', directory, ...args], { encoding: 'utf8' }).trim();
  try {
    git('init', '-b', 'change/demo'); git('-c', 'user.email=t@example.invalid', '-c', 'user.name=T', 'commit', '--allow-empty', '-m', 'c');
    const result = await main(['start', '--kind', 'change', '--coverage', 'new', '--round', '1'], directory);
    assert.equal(result.reason, 'review-identity-missing'); assert.deepEqual(result.attempts, []);
    assert.equal(result.problems[0].code, 'review-identity-missing');
    assert(result.correctedCommand.includes('--baseline') && result.correctedCommand.includes('--coverage new') && result.usage);
  } finally { await rm(directory, { recursive: true, force: true }); }
});

test('--role resolves the default tier, including through a role reference, and every other form is refused first', async () => {
  const f = await commandFixture();
  try {
    const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
    await mkdir(join(f.trees.demo, '.osgk'), { recursive: true });
    await writeFile(join(f.trees.demo, '.osgk/model-roles.yaml'), 'version: 1\nroles:\n  alias:\n    default:\n      role: planner\n');
    const task = join(f.root, 'task.txt'); await writeFile(task, 'Read-only check.');
    const base = ['start', '--work', '--task-file', task, '--approval', 'start a worker session'];
    const direct = await withCommandEnv(f, () => main([...base, '--role', 'planner'], f.trees.demo));
    assert.equal(direct.status, 'launched', JSON.stringify(direct)); assert.equal(direct.selection.source, 'owner-role');
    const alias = await withCommandEnv(f, () => main([...base, '--role', 'alias'], f.trees.demo));
    assert.equal(alias.status, 'launched', JSON.stringify(alias));
    for (const run of await runsOf(f)) { assert.equal(flagValue(run, '--model'), 'claude-bridge/claude-opus-5-5'); assert.equal(flagValue(run, '--thinking'), 'low'); }
    assert.equal((await runsOf(f)).length, 2);
    await writeFile(f.log, '');
    for (const extra of [['--role', 'nobody'], ['--role', 'planner', '--model', 'm', '--thinking', 'low'], []]) {
      const refused = await withCommandEnv(f, () => main([...base, ...extra], f.trees.demo));
      assert.equal(refused.reason, 'model-choice-required', extra.join(' ')); assert.deepEqual(refused.attempts, []);
      assert(refused.problems.some(p => p.fix.includes('--role') && p.fix.includes('--model')));
    }
    const lifecycle = await withCommandEnv(f, () => main(['start', '--entry', 'osgk-change-initiate', '--approval', 'go', '--role', 'planner'], f.trees.demo));
    assert(lifecycle.problems.some(p => p.code === 'option-outside-work' && p.field === '--role'));
    assert.equal((await f.calls()).length, 0);
  } finally { await rm(f.root, { recursive: true, force: true }); }
});

/** A second project's checkout, registered as a workspace in the fixture's Paseo state. */
async function addForeignWorkspace(f, records = 1) {
  const cwd = join(f.root, 'foreign');
  execFileSync('git', ['init', '-q', '-b', 'main', cwd]);
  execFileSync('git', ['-C', cwd, '-c', 'user.email=t@example.invalid', '-c', 'user.name=T', 'commit', '--allow-empty', '-q', '-m', 'f']);
  const state = JSON.parse(await readFile(join(f.root, 'state.json'), 'utf8'));
  for (let i = 0; i < records; i++) state.workspaces.push({ workspaceId: `wks_foreign${i}`, cwd, project: 'foreign', name: 'foreign', isolation: 'local' });
  await writeFile(join(f.root, 'state.json'), JSON.stringify(state));
  return cwd;
}

test('--workspace launches a work session into another project through the helper and names the target in the header', async () => {
  const f = await commandFixture();
  try {
    const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
    const cwd = await addForeignWorkspace(f);
    const task = join(f.root, 'task.txt'); await writeFile(task, 'Read-only check.');
    const args = ['start', '--work', '--task-file', task, '--approval', 'start a session in foreign', '--role', 'planner', '--workspace', cwd];
    const result = await withCommandEnv(f, () => main(args, f.primary));
    assert.equal(result.status, 'launched', JSON.stringify(result));
    const [run] = await runsOf(f); assert.equal(flagValue(run, '--workspace'), 'wks_foreign0');
    const head = execFileSync('git', ['-C', cwd, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
    const sent = await sentOf(f); const header = sent.split('\n\n')[0];
    assert(header.startsWith(`Work session approval: "start a session in foreign", in workspace wks_foreign0 at ${cwd}, repository ${cwd} on main@${head}.`));
    assert(!header.includes(f.primary) && sent.includes('## Source session'));
    assert(sent.includes("## Task (written by the agent from the owner's request)\n\nRead-only check."));
    assert((await f.calls()).map(c => c.args[0]).indexOf('inspect') < (await f.calls()).map(c => c.args[0]).indexOf('send'));
    // The caller was on the default branch, not a change branch, and no launch happened in its own workspace.
    await writeFile(f.log, '');
    await writeFile(f.stub, STUB.replace(/Cwd: state\.workspaces\.find\(.*?\)\.cwd,/, "Cwd: '/elsewhere',"), { mode: 0o755 });
    const mismatch = await withCommandEnv(f, () => main(args, f.primary));
    assert.equal(mismatch.reason, 'observed-pair-mismatch'); assert.equal(await sentOf(f), undefined);
  } finally { await rm(f.root, { recursive: true, force: true }); }
});

test('the dagster-etl work form launches under ask-on-escalation on the job approval', async () => {
  const f = await commandFixture();
  try {
    const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
    const cwd = await addForeignWorkspace(f);
    const task = join(f.root, 'task.txt'); await writeFile(task, 'Run the job.');
    const args = ['start', '--work', '--task-file', task, '--model', 'claude-bridge/claude-opus-5-5', '--thinking', 'low', '--workspace', cwd, '--approval', 'job approved: nightly etl', '--work-id', 'job-1'];
    // The launching agent runs in the target's repository, so it becomes the work's planner just before the launch.
    const state = JSON.parse(await readFile(join(f.root, 'state.json'), 'utf8'));
    await writeFile(join(f.root, 'state.json'), JSON.stringify({ ...state, callerCwd: cwd }));
    const result = await withCommandEnv(f, () => { process.env.PASEO_AGENT_ID = 'caller'; return main(args, f.primary); });
    assert.equal(result.status, 'launched', JSON.stringify(result));
    assert((await sentOf(f)).startsWith('Work session approval: "job approved: nightly etl"'));
    const names = (await f.calls()).map(c => c.args[0]);
    const update = (await f.calls()).find(c => c.args[0] === 'agent');
    assert.deepEqual(update.args, ['agent', 'update', 'caller', '--json', '--label', 'osgk-work-planner-job-1=yes']);
    assert(names.indexOf('agent') < names.indexOf('run'));
  } finally { await rm(f.root, { recursive: true, force: true }); }
});

test('--workspace refuses an unregistered or ambiguous workspace with its candidates, and outside --work', async () => {
  const f = await commandFixture();
  try {
    const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
    const task = join(f.root, 'task.txt'); await writeFile(task, 'Read-only check.');
    const base = ['start', '--work', '--task-file', task, '--approval', 'go', '--role', 'planner'];
    const missing = await withCommandEnv(f, () => main([...base, '--workspace', join(f.root, 'nowhere')], f.primary));
    assert.equal(missing.reason, 'workspace-not-registered'); assert.deepEqual(missing.attempts, []);
    assert.equal((await runsOf(f)).length, 0);
    const cwd = await addForeignWorkspace(f, 2);
    const ambiguous = await withCommandEnv(f, () => main([...base, '--workspace', cwd], f.primary));
    assert.equal(ambiguous.reason, 'workspace-ambiguous'); assert.deepEqual(ambiguous.candidates.map(c => c.workspaceId), ['wks_foreign0', 'wks_foreign1']);
    assert.equal((await runsOf(f)).length, 0);
    const outside = await withCommandEnv(f, () => main(['start', '--entry', 'osgk-change-initiate', '--approval', 'go', '--workspace', cwd], f.trees.demo));
    assert(outside.problems.some(p => p.code === 'option-outside-work' && p.field === '--workspace'));
  } finally { await rm(f.root, { recursive: true, force: true }); }
});

test('a default workspace with any title launches, and duplicate records resolve to the change project or refuse listing every record', async () => {
  const f = await commandFixture({ worktree: false });
  try {
    const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
    const state = JSON.parse(await readFile(join(f.root, 'state.json'), 'utf8'));
    state.workspaces[0].name = 'main checkout';
    await writeFile(join(f.root, 'state.json'), JSON.stringify(state));
    const titled = await withCommandEnv(f, () => main(initiateArgs('--target', 'demo'), f.primary));
    assert.equal(titled.status, 'launched', JSON.stringify(titled));
    const project = state.workspaces[0].project;
    state.workspaces.push({ workspaceId: 'wks_dup', cwd: f.primary, project: 'stranger', name: 'dup', isolation: 'local' });
    await writeFile(join(f.root, 'state.json'), JSON.stringify(state)); await writeFile(f.log, '');
    const resolved = await withCommandEnv(f, () => main(initiateArgs('--target', 'demo'), f.primary));
    assert.equal(resolved.status, 'launched', JSON.stringify(resolved)); assert.equal(flagValue((await runsOf(f))[0], '--workspace'), 'wks_default');
    state.workspaces.push({ workspaceId: 'wks_dup2', cwd: f.primary, project, name: 'dup2', isolation: 'local' });
    await writeFile(join(f.root, 'state.json'), JSON.stringify(state)); await writeFile(f.log, '');
    const refused = await withCommandEnv(f, () => main(initiateArgs('--target', 'demo'), f.primary));
    assert.equal(refused.reason, 'duplicate-workspaces'); assert.equal((await runsOf(f)).length, 0);
    assert.deepEqual(refused.records.map(r => r.workspaceId), ['wks_default', 'wks_dup', 'wks_dup2']);
    assert(refused.fix.includes('Archive'));
  } finally { await rm(f.root, { recursive: true, force: true }); }
});

test('an unset origin/HEAD is recorded once with set-head --auto, and a remote without a HEAD refuses with that fix', async () => {
  const { defaultBranchOf } = await import('../.openspec-kit/lib/session-handoff/paseo.mjs');
  const f = await commandFixture({ worktree: false });
  try {
    f.git(f.primary, 'remote', 'set-head', 'origin', '-d');
    assert.throws(() => f.git(f.primary, 'symbolic-ref', '--quiet', 'refs/remotes/origin/HEAD'));
    assert.equal(defaultBranchOf(f.primary), 'main');
    assert.equal(f.git(f.primary, 'symbolic-ref', '--short', 'refs/remotes/origin/HEAD'), 'origin/main');
    const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
    f.git(f.primary, 'remote', 'set-head', 'origin', '-d');
    const launched = await withCommandEnv(f, () => main(initiateArgs('--target', 'demo'), f.primary));
    assert.equal(launched.status, 'launched', JSON.stringify(launched));
    f.git(f.primary, 'remote', 'set-head', 'origin', '-d');
    f.git(join(f.root, 'remote.git'), 'symbolic-ref', 'HEAD', 'refs/heads/ghost');
    assert.equal(defaultBranchOf(f.primary), null);
    await writeFile(f.log, '');
    const refused = await withCommandEnv(f, () => main(initiateArgs('--target', 'demo'), f.primary));
    assert.equal(refused.reason, 'default-branch-unknown'); assert(refused.fix.includes('remote set-head origin --auto'));
    assert.equal((await runsOf(f)).length, 0);
  } finally { await rm(f.root, { recursive: true, force: true }); }
});

import { returnToWorkPlanner } from '../.openspec-kit/lib/session-handoff/paseo.mjs';

const workPlanner = (extra = {}) => ({ labels: ['osgk-work=job-1', 'osgk-role=planner'], Name: 'work planner', ...extra });
const workStart = (w, more = {}) => w.start({ entry: undefined, work: true, task: 'Do it.', model: 'provider/model', thinking: 'high', ...more });

test('work launches with --work-id carry osgk-work labels and never osgk-change', async () => {
  const w = await world({ exec: {} });
  try {
    assert.equal((await workStart(w, { workId: 'job-1' })).status, 'launched');
    assert.deepEqual(labelsOf(w.calls.find(args => args[0] === 'run')), ['osgk-work=job-1', 'osgk-role=worker']);
    const w2 = await world({ exec: {} });
    try {
      const reviewer = await workStart(w2, { workId: 'job-1', role: 'reviewer', model: undefined, thinking: undefined,
        profiles: await profilesFrom({ ...profileBase, roles: { reviewer: { workflows: [], default: { model: 'provider/model', thinking: 'high' } } } }) });
      assert.equal(reviewer.status, 'launched', JSON.stringify(reviewer));
      assert.deepEqual(labelsOf(w2.calls.find(args => args[0] === 'run')), ['osgk-work=job-1', 'osgk-role=reviewer']);
    } finally { await w2.clean(); }
    const w3 = await world({});
    try {
      await workStart(w3);
      assert.deepEqual(labelsOf(w3.calls.find(args => args[0] === 'run')), []);
      for (const [more, code] of [[{ workId: 'bad id!' }, 'work-id-invalid'], [{ work: false, workId: 'job-1', entry: 'osgk-plan-review' }, 'option-outside-work']]) {
        const before = w3.calls.length;
        const refused = await workStart(w3, more);
        assert.equal(refused.status, 'refused'); assert.equal(refused.problems[0].code, code);
        assert.equal(w3.calls.length, before);
      }
    } finally { await w3.clean(); }
  } finally { await w.clean(); }
});

const touched = w => w.calls.filter(args => ['run', 'agent'].includes(args[0])).map(args => args[0]);

test('E1: a work start registers the launcher as planner per work id, just before the launch', async () => {
  const w = await world({ exec: executor() });
  try {
    assert.equal((await workStart(w, { workId: 'job-1' })).status, 'launched');
    assert.deepEqual(w.calls.find(args => args[0] === 'agent'), ['agent', 'update', 'exec', '--json', '--label', 'osgk-work-planner-job-1=yes']);
    assert.deepEqual(touched(w), ['agent', 'run']);
    assert.deepEqual(w.agents.get('exec').labels, ['osgk-change=x', 'osgk-role=executor', 'osgk-work-planner-job-1=yes']);
    // A second id adds its own label and keeps the first (the per-id key, not one fixed key).
    assert.equal((await workStart(w, { workId: 'job-2' })).status, 'launched');
    assert.deepEqual(w.agents.get('exec').labels,
      ['osgk-change=x', 'osgk-role=executor', 'osgk-work-planner-job-1=yes', 'osgk-work-planner-job-2=yes']);
    // Relaunching for a registered id labels nothing more.
    const updates = w.calls.filter(args => args[0] === 'agent').length;
    assert.equal((await workStart(w, { workId: 'job-1' })).status, 'launched');
    assert.equal(w.calls.filter(args => args[0] === 'agent').length, updates);
  } finally { await w.clean(); }
});

test('E1: an existing planner in the repository, or --role planner, labels nothing', async () => {
  for (const [name, seed, more] of [
    ['either label style: old', () => ({ exec: {}, wp: workPlanner() }), {}],
    ['either label style: new', () => ({ exec: {}, wp: { labels: ['osgk-work-planner-job-1=yes'] } }), {}],
    ['the caller itself', () => ({ exec: { labels: ['osgk-work-planner-job-1=yes'] } }), {}],
    ['--role planner', () => ({}), { role: 'planner', model: undefined, thinking: undefined, env: { PASEO_AGENT_ID: undefined } }],
  ]) {
    const w = await world(seed);
    try {
      const { env, ...rest } = more;
      const profiles = rest.role ? await profilesFrom({ ...profileBase, roles: { planner: { workflows: [], default: { model: 'provider/model', thinking: 'high' } } } }) : undefined;
      const result = await workStart(w, { workId: 'job-1', ...rest, ...(profiles ? { profiles } : {}), ...(env ? { env: { ...w.options.env, ...env } } : {}) });
      assert.equal(result.status, 'launched', `${name} ${JSON.stringify(result)}`);
      assert(!w.calls.some(args => args[0] === 'agent'), name);
    } finally { await w.clean(); }
  }
});

test('E1: no planner can be registered, so the start refuses with the manual handoff and launches nothing', async () => {
  const cases = [
    ['no PASEO_AGENT_ID', () => ({ exec: {} }), { env: { PASEO_AGENT_ID: undefined } }, {}],
    ['caller outside the target repository', ({ elsewhere }) => ({ exec: { Cwd: elsewhere } }), {}, {}],
    ['caller unknown', () => ({}), {}, {}],
    ['label not confirmed', () => ({ exec: {} }), {}, { noLabel: true }],
    ['lookup fails', () => ({ exec: {} }), {}, { lookupFails: true }],
  ];
  for (const [name, seed, more, flags] of cases) {
    const w = await world(seed);
    const run = async args => {
      if (flags.noLabel && args[0] === 'agent') return '{}';
      if (flags.lookupFails && args[0] === 'ls') throw Error('daemon down');
      return w.options.run(args);
    };
    try {
      const { env, ...rest } = more;
      const result = await workStart(w, { workId: 'job-1', run, ...rest, ...(env ? { env: { ...w.options.env, ...env } } : {}) });
      assert.equal(result.status, 'refused', `${name} ${JSON.stringify(result)}`); assert.equal(result.reason, 'work-planner-not-registered', name);
      assert(result.manualHandoff, name);
      assert(!w.calls.some(args => args[0] === 'run'), name); assert.equal(w.sends.length, 0, name);
    } finally { await w.clean(); }
  }
  // A start refused by placement leaves no label.
  const placed = await world({ exec: {} });
  try {
    const result = await workStart(placed, { workId: 'job-1', inspectWorktrees: () => [] });
    assert.equal(result.reason, 'packet-checkpoint-or-worktree-mismatch');
    assert(!placed.calls.some(args => args[0] === 'agent')); assert.deepEqual(placed.agents.get('exec').labels, []);
  } finally { await placed.clean(); }
});

test('E3: a work return reaches a planner in another worktree of the same Git repository only', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-repo-'));
  const git = (cwd, ...args) => execFileSync('git', ['-C', cwd, '-c', 'user.email=t@example.invalid', '-c', 'user.name=T', ...args], { encoding: 'utf8' });
  const main = join(root, 'main'); const linked = join(root, 'linked'); const other = join(root, 'other');
  git(root, 'init', '-q', '-b', 'main', main); git(main, 'commit', '--allow-empty', '-q', '-m', 'm');
  git(main, 'worktree', 'add', '-q', '-b', 'side', linked);
  git(root, 'init', '-q', '-b', 'main', other);
  const w = await world({ worker: { Cwd: linked }, wp: workPlanner({ Cwd: main }),
    both: { labels: ['osgk-work-planner-job-9=yes', 'osgk-work=job-9', 'osgk-role=planner'], Cwd: main },
    elsewhere1: { labels: ['osgk-work-planner-job-7=yes'], Cwd: other }, mine7: { labels: ['osgk-work-planner-job-7=yes'], Cwd: main } });
  const real = { gitCommonDir: undefined };
  try {
    const opts = (more = {}) => returnOptions(w, { repository: linked, ...real, ...more });
    // Old labels, planner in the main worktree, caller in a linked one.
    let result = await returnToWorkPlanner(opts());
    assert.equal(result.status, 'returned', JSON.stringify(result)); assert.equal(result.sessionId, 'wp');
    // The new label alone, and an agent carrying both styles counts once.
    for (const id of ['job-7', 'job-9']) {
      w.sends.length = 0;
      result = await returnToWorkPlanner(opts({ workId: id }));
      assert.equal(result.status, 'returned', `${id} ${JSON.stringify(result)}`); assert.equal(result.sessionId, id === 'job-7' ? 'mine7' : 'both');
    }
    // A planner in a separate repository is ignored: not found, and it never makes a local planner ambiguous (job-7 above).
    w.agents.delete('mine7'); w.sends.length = 0;
    result = await returnToWorkPlanner(opts({ workId: 'job-7' }));
    assert.equal(result.status, 'fallback'); assert.equal(result.reason, 'planner-not-found'); assert.equal(w.sends.length, 0);
    // Its repository cannot be read: not counted either.
    result = await returnToWorkPlanner(opts({ workId: 'job-1', repository: join(root, 'missing') }));
    assert.equal(result.reason, 'planner-not-found');
  } finally { await w.clean(); await rm(root, { recursive: true, force: true }); }
});

test('mark-planner --work-id adds the per-id planner label to the caller and keeps change labels', async () => {
  const w = await world(({ elsewhere }) => ({ me: {}, away: { Cwd: elsewhere }, exec: executor(), plan: planner() }));
  const mark = (id, more = {}) => markPlanner({ workId: 'job-1', repository: w.workspace, platform: 'linux', env: { PASEO_AGENT_ID: id },
    launcher: { executable: '/stub' }, run: w.options.run, ...more });
  try {
    const marked = await mark('me');
    assert.equal(marked.status, 'marked', JSON.stringify(marked));
    assert.deepEqual(w.agents.get('me').labels, ['osgk-work-planner-job-1=yes']);
    assert.equal((await mark('away')).reason, 'mark-planner-wrong-worktree');
    // A change's executor or planner gains the label and keeps its change role (no role conflict any more).
    for (const id of ['exec', 'plan']) {
      const result = await mark(id, { change: 'x' });
      assert.equal(result.status, 'marked', `${id} ${JSON.stringify(result)}`);
      assert.deepEqual(w.agents.get(id).labels.slice(0, 2), ['osgk-change=x', `osgk-role=${id === 'exec' ? 'executor' : 'planner'}`]);
      assert(w.agents.get(id).labels.includes('osgk-work-planner-job-1=yes'), id);
    }
    assert.equal((await mark('me')).status, 'marked'); // idempotent
    assert.deepEqual(w.agents.get('me').labels, ['osgk-work-planner-job-1=yes']);
  } finally { await w.clean(); }
});

const returnOptions = (w, more = {}) => ({ workId: 'job-1', packetText: 'Result: blocked on X.', repository: w.workspace, platform: 'linux',
  env: { PASEO_AGENT_ID: 'worker' }, launcher: { executable: '/stub' }, run: w.options.run, profiles: w.options.profiles,
  inspectCheckout: () => ({ repositoryRoot: w.workspace }), readSource: w.options.readSource, checkAdmission: admit, inspectWorktrees: w.options.inspectWorktrees,
  gitCommonDir: w.options.gitCommonDir, ...more });

test('return sends once to the idle labelled planner and starts nothing', async () => {
  const w = await world({ worker: {}, wp: workPlanner(), other: executor() });
  try {
    const result = await returnToWorkPlanner(returnOptions(w));
    assert.equal(result.status, 'returned', JSON.stringify(result)); assert.equal(result.sessionId, 'wp');
    assert.equal(w.sends.length, 1); assert.equal(w.sends[0].id, 'wp');
    assert(!w.calls.some(args => args[0] === 'run'));
    const text = w.sends[0].text;
    assert(text.includes('Work return for job-1') && text.includes('## Returned result (written by the returning session)\n\nResult: blocked on X.'));
    assert.equal(text.split('## Source session').length, 2);
  } finally { await w.clean(); }
});

test('return delivers from a linked worktree whose path differs from the primary checkout', async () => {
  const w = await world({ worker: {}, wp: workPlanner() });
  try {
    const result = await returnToWorkPlanner(returnOptions(w, { inspectCheckout: () => ({ repositoryRoot: '/primary/checkout' }) }));
    assert.equal(result.status, 'returned', JSON.stringify(result)); assert.equal(result.sessionId, 'wp');
  } finally { await w.clean(); }
});

test('return CLI refuses an unreadable --packet-file before any Paseo command', async () => {
  const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
  const result = await main(['return', '--work-id', 'job-1', '--packet-file', '/nonexistent/packet.md'], process.cwd());
  assert.equal(result.status, 'refused'); assert.equal(result.problems[0].code, 'return-packet-unreadable');
});

test('return fallbacks: only planner-not-found with approval starts one fresh planner', async () => {
  const cases = [
    ['planner-not-found', () => ({ worker: {} })],
    ['planner-ambiguous', () => ({ worker: {}, a: workPlanner(), b: workPlanner() })],
    ['planner-provider-mismatch', () => ({ worker: {}, a: workPlanner({ Provider: 'claude' }) })],
    // A planner in another repository is not this work's planner (it was `planner-wrong-worktree` when the route compared worktrees).
    ['planner-not-found', ({ elsewhere }) => ({ worker: {}, a: workPlanner({ Cwd: elsewhere }) })],
  ];
  const profiles = await profilesFrom({ ...profileBase, roles: { planner: { workflows: [], default: { model: 'provider/model', thinking: 'high' } } } });
  for (const [reason, seed] of cases) {
    for (const approved of [false, true]) {
      const w = await world(seed);
      try {
        const result = await returnToWorkPlanner(returnOptions(w, { profiles, ...(approved ? { approval: { ownerWords: 'yes' } } : {}) }));
        const label = `${reason} approved=${approved} ${JSON.stringify(result)}`;
        if (reason === 'planner-not-found' && approved) {
          assert.equal(result.status, 'launched', label); assert.equal(result.plannerFallback, reason);
          assert.deepEqual(labelsOf(w.calls.find(args => args[0] === 'run')), ['osgk-work=job-1', 'osgk-role=planner']);
          const text = w.sends.find(sent => sent.id === 'new-session').text;
          assert(text.includes('you are a fresh planner for work job-1') && text.includes('Result: blocked on X.'));
          assert.equal(text.split('Work return for').length, 2); assert.equal(text.split('## Source session').length, 2);
          assert(!text.includes('Task (written by the agent'));
        } else {
          assert.equal(result.status, 'fallback', label); assert.equal(result.reason, reason, label); assert(result.manualHandoff, label);
          assert(!w.calls.some(args => args[0] === 'run'), label); assert.equal(w.sends.length, 0, label);
        }
      } finally { await w.clean(); }
    }
  }
  const lookup = await world({ worker: {} });
  try {
    const result = await returnToWorkPlanner(returnOptions(lookup, { approval: { ownerWords: 'yes' },
      run: async args => { if (args[0] === 'ls') throw Error('daemon down'); return lookup.options.run(args); } }));
    assert.equal(result.reason, 'planner-lookup-failed'); assert.equal(result.status, 'fallback');
  } finally { await lookup.clean(); }
});

test('return honours launch-approval, never retries a failed send, and refuses bad input before Paseo', async () => {
  const external = await world({ worker: {}, wp: workPlanner() });
  try {
    const result = await returnToWorkPlanner(returnOptions(external, { profiles: { ...external.options.profiles, launchApproval: 'always-external' } }));
    assert.equal(result.reason, 'launch-approval-always-external'); assert.equal(external.sends.length, 0);
  } finally { await external.clean(); }
  const ask = await world({ worker: {}, wp: workPlanner() });
  try {
    const result = await returnToWorkPlanner(returnOptions(ask, { profiles: { ...ask.options.profiles, launchApproval: 'always-ask' } }));
    assert.equal(result.status, 'refused'); assert.equal(result.reason, 'launch-confirmation-required'); assert.equal(ask.sends.length, 0);
  } finally { await ask.clean(); }
  const failing = await world({ worker: {}, wp: workPlanner() }, { sendFails: true });
  try {
    const result = await returnToWorkPlanner(returnOptions(failing));
    assert.equal(result.status, 'ambiguous'); assert.equal(result.reason, 'return-send-failed-no-retry');
    assert.equal(failing.calls.filter(args => args[0] === 'send').length, 1);
  } finally { await failing.clean(); }
  const bad = await world({ worker: {} });
  try {
    for (const [more, code] of [[{ workId: '-no' }, 'work-id-invalid'], [{ packetText: '  ' }, 'return-packet-empty']]) {
      const refused = await returnToWorkPlanner(returnOptions(bad, more));
      assert.equal(refused.status, 'refused'); assert.equal(refused.reason, code);
    }
    assert.equal(bad.calls.length, 0);
  } finally { await bad.clean(); }
  const manual = await sessionHandoff('return', { implementation: 'manual', packet: 'p', run: () => { throw Error('must not run'); } });
  assert.equal(manual.reason, 'manual-unsupported');
});

test('a project overlay with planner, reviewer and worker roles and no workflows resolves through --role', async () => {
  const roles = Object.fromEntries(['planner', 'reviewer', 'worker'].map(r => [r, { workflows: [], default: { model: 'provider/model', thinking: 'high' } }]));
  const profiles = await profilesFrom({ ...profileBase, roles });
  const { rolePair } = await import('../.openspec-kit/lib/session-handoff/profiles.mjs');
  for (const role of Object.keys(roles)) assert.deepEqual(rolePair(profiles, role), { model: 'provider/model', thinking: 'high' });
});

/** A fake clock: each wait advances it by its own timeout, so no test waits in real time. */
function clock(start = 1_000_000) { let t = start; return { now: () => t, advance: seconds => { t += seconds * 1000; } }; }
const waitScript = (clk, status) => args => {
  if (args[3] !== '30') clk.advance(Number(args[3]));
  return JSON.stringify({ agentId: args[1], status: args[3] === '30' ? 'idle' : status(clk) });
};
const reviewState = (clk, extra = {}) => ({ sessionId: 'new-review', startedAt: clk.now(), lastSize: 0, lastGrowthAt: clk.now(), ...extra });
const callBudget = clk => clk.now() + (WAIT_SECONDS - FINISH_RESERVE_SECONDS) * 1000;

test('awaitReview waits in short intervals and stays pending while the log grows', async () => {
  const clk = clock(); const state = reviewState(clk); const waits = []; let size = 0;
  const run = async args => {
    if (args[0] === 'wait') { waits.push(Number(args[3])); clk.advance(Number(args[3])); return JSON.stringify({ status: 'timeout' }); }
    size += 10; return 'x'.repeat(size);
  };
  const outcome = await awaitReview(state, { run, now: clk.now, budgetDeadline: callBudget(clk) });
  assert.equal(outcome.outcome, 'pending');
  assert.deepEqual(waits, [...Array(9).fill(60), 15]);
  assert.equal(state.lastSize, 100); assert.equal(state.lastGrowthAt, clk.now());
});

test('awaitReview ends a flat log only after the first 600 s, never earlier in a start', async () => {
  const flat = async (clk, args) => { if (args[0] === 'wait') { clk.advance(Number(args[3])); return JSON.stringify({ status: 'timeout' }); } return 'same'; };
  const start = clock(); const early = reviewState(start, { lastSize: 4 });
  assert.equal((await awaitReview(early, { run: args => flat(start, args), now: start.now, budgetDeadline: callBudget(start) })).outcome, 'pending');
  assert(start.now() - early.startedAt > STALL_SECONDS * 1000, 'the log was flat for longer than the stall limit');
  const poll = clock(); const late = reviewState(poll, { startedAt: poll.now() - 540_000, lastGrowthAt: poll.now() - 540_000, lastSize: 4 });
  assert.equal((await awaitReview(late, { run: args => flat(poll, args), now: poll.now, budgetDeadline: callBudget(poll) })).outcome, 'stalled');
  const moving = clock(); const growing = reviewState(moving, { startedAt: moving.now() - 540_000, lastGrowthAt: moving.now() - 540_000, lastSize: 4 });
  let size = 4;
  const grow = async args => (args[0] === 'wait' ? flat(moving, args) : 'x'.repeat(++size));
  assert.equal((await awaitReview(growing, { run: grow, now: moving.now, budgetDeadline: callBudget(moving) })).outcome, 'pending');
});

test('log-read failures alone never end a working reviewer as stalled', async () => {
  const clk = clock();
  const late = reviewState(clk, { startedAt: clk.now() - 540_000, lastGrowthAt: clk.now() - 540_000, lastSize: 4 });
  const run = async args => {
    if (args[0] === 'wait') { clk.advance(Number(args[3])); return JSON.stringify({ status: 'running' }); }
    throw new Error('stdout maxBuffer length exceeded');
  };
  assert.equal((await awaitReview(late, { run, now: clk.now, budgetDeadline: callBudget(clk) })).outcome, 'pending');
  assert.equal(late.lastSize, 4);
});

test('awaitReview reports idle as done, other statuses as failed, and the overall limit', async () => {
  const clk = clock();
  const statusRun = status => async args => (args[0] === 'wait' ? JSON.stringify({ agentId: 'new-review', status }) : '');
  assert.equal((await awaitReview(reviewState(clk), { run: statusRun('idle'), now: clk.now, budgetDeadline: callBudget(clk) })).outcome, 'done');
  for (const status of ['error', 'closed', undefined]) {
    assert.equal((await awaitReview(reviewState(clk), { run: statusRun(status), now: clk.now, budgetDeadline: callBudget(clk) })).outcome, 'failed', String(status));
  }
  const calls = [];
  const old = reviewState(clk, { startedAt: clk.now() - OVERALL_SECONDS * 1000 });
  assert.equal((await awaitReview(old, { run: async args => { calls.push(args); return '{}'; }, now: clk.now, budgetDeadline: callBudget(clk) })).outcome, 'overall');
  assert.equal(calls.length, 0);
});

test('an idle reviewer with no located result stays refused, never a stall', async () => {
  await reviewFixture(async paths => {
    const result = await sessionHandoff('start', reviewOptions(paths, { failure: 'unlocated' }));
    assert.equal(result.status, 'refused');
    assert.equal(result.reason, 'review-result-unlocated');
  });
});

/** Review options with a fake clock, scripted wait statuses and a growing log. */
function clockedOptions(paths, { status = () => 'timeout', grow = true, ...rest } = {}) {
  const clk = clock(); let size = 0;
  const options = reviewOptions(paths, rest);
  Object.assign(options, { now: clk.now, logSize: () => (grow ? (size += 50) : 100) });
  options.wait = waitScript(clk, status);
  return { options, clk };
}

test('a start still on track at its budget returns pending with a private state file and no log text', async () => {
  await reviewFixture(async paths => {
    const calls = [];
    const { options, clk } = clockedOptions(paths, { calls });
    const began = clk.now();
    const result = await sessionHandoff('start', options);
    assert(clk.now() - began <= WAIT_SECONDS * 1000, 'start returns inside its call budget');
    assert.equal(result.status, 'pending'); assert.equal(result.reason, 'review-running');
    assert.equal(result.sessionId, 'new-review');
    assert.equal(result.poll, 'node .openspec-kit/bin/session-handoff.mjs review-poll --session new-review');
    assert.equal(result.manualHandoff, undefined); assert.equal(result.review, undefined);
    assert.deepEqual(Object.keys(result).sort(), ['elapsedSeconds', 'implementation', 'logBytes', 'poll', 'reason', 'sessionId', 'status']);
    assert(!calls.some(args => ['stop', 'archive'].includes(args[0])), 'the reviewer keeps running');
    const root = reviewStateRoot({ HOME: paths.root }); const file = join(root, 'new-review.json');
    assert(!root.startsWith(paths.workspace) && !root.startsWith(paths.repository));
    assert.equal(statSync(file).mode & 0o777, 0o600); assert.equal(statSync(root).mode & 0o777, 0o700);
    const state = JSON.parse(await readFile(file, 'utf8'));
    assert.equal(state.sessionId, 'new-review'); assert.equal(state.packet, await options.sent);
    assert.equal(state.lastSize, result.logBytes); assert(state.diffDirectory.startsWith(root));
    assert(existsSync(options.diffPath), 'the delivery diff outlives a pending start');
    assert(!JSON.stringify(result).includes('xxxx'));
  });
});

test('a start that finishes inside its budget leaves no state and removes its diff', async () => {
  await reviewFixture(async paths => {
    const result = await sessionHandoff('start', reviewOptions(paths, {}));
    assert.equal(result.reason, 'review-collected');
    const root = reviewStateRoot({ HOME: paths.root });
    assert.deepEqual(readdirSync(root), []);
  });
});

test('a start whose reviewer fails or stops growing late ends cleanly', async () => {
  await reviewFixture(async paths => {
    const calls = [];
    const failed = clockedOptions(paths, { calls, status: () => 'error' });
    const result = await sessionHandoff('start', failed.options);
    assert.equal(result.reason, 'review-stalled'); assert.equal(result.status, 'ambiguous');
    assert.equal(result.externalReviewer, true); assert(result.manualHandoff.startsWith(STUB_CONTRACT));
    assert(calls.some(args => args[0] === 'archive'));
    assert.deepEqual(readdirSync(reviewStateRoot({ HOME: paths.root })), []);
  });
});

/** Start a review that stays pending; `poll` then calls review-poll for it with the given wait status script. */
async function pendingReview(paths, startExtra = {}) {
  const calls = [];
  const { options, clk } = clockedOptions(paths, { calls, ...startExtra });
  const first = await sessionHandoff('start', options);
  assert.equal(first.status, 'pending');
  const root = reviewStateRoot({ HOME: paths.root });
  const poll = (status = () => 'timeout', extra = {}) => {
    options.wait = waitScript(clk, status); calls.length = 0;
    return sessionHandoff('review-poll', { ...options, sessionId: 'new-review', ...extra });
  };
  return { first, options, clk, calls, poll, root, file: join(root, 'new-review.json') };
}

test('review-poll returns pending while the log grows, then collects and post-checks', async () => {
  await reviewFixture(async paths => {
    const { first, options, calls, poll, root, file } = await pendingReview(paths);
    const second = await poll();
    assert.equal(second.status, 'pending'); assert.equal(second.sessionId, first.sessionId);
    assert(second.elapsedSeconds > first.elapsedSeconds); assert(second.logBytes > first.logBytes);
    assert.equal(second.manualHandoff, undefined);
    assert(existsSync(file));
    const done = await poll(() => 'idle');
    assert.equal(done.status, 'completed'); assert.equal(done.reason, 'review-collected');
    assert.equal(done.review, 'No findings.\n## Limitations\nNone.');
    assert.equal(done.postCheck, 'completed'); assert.equal(done.cleanup, true);
    assert(calls.some(args => args[0] === 'archive'));
    assert.deepEqual(readdirSync(root), []);
    assert(!existsSync(options.diffPath));
    assert.equal((await poll(() => 'idle')).reason, 'review-session-unknown');
  });
});

test('review-poll refuses unknown, mismatched and malformed sessions before any Paseo call', async () => {
  await reviewFixture(async paths => {
    const { poll, file } = await pendingReview(paths);
    for (const [change, expected] of [[{ sessionId: 'other-review' }, 'review-session-unknown'], [{ branch: 'change/y' }, 'review-session-unknown'],
      [{ change: 'y' }, 'review-session-unknown'], [{ repository: '/elsewhere' }, 'review-session-unknown'],
      [{ sessionId: '../new-review' }, 'review-session-invalid'], [{ sessionId: 'a/b' }, 'review-session-invalid'], [{ sessionId: '' }, 'review-session-invalid'],
      [{ sessionId: 'x'.repeat(65) }, 'review-session-invalid'], [{ sessionId: undefined }, 'review-session-invalid']]) {
      let ran = 0;
      const result = await poll(undefined, { ...change, run: async () => { ran += 1; return '{}'; } });
      assert.equal(result.status, 'refused'); assert.equal(result.reason, expected, JSON.stringify(change));
      assert.equal(ran, 0, JSON.stringify(change));
    }
    assert(existsSync(file), 'refusals leave the pending review untouched');
  });
});

test('each poll saves its progress, so a later call resumes with the same start time', async () => {
  await reviewFixture(async paths => {
    const { poll, file } = await pendingReview(paths);
    const before = JSON.parse(await readFile(file, 'utf8'));
    await poll();
    const after = JSON.parse(await readFile(file, 'utf8'));
    assert.equal(after.startedAt, before.startedAt); assert(after.lastSize > before.lastSize); assert(after.lastGrowthAt > before.lastGrowthAt);
    assert.equal(statSync(file).mode & 0o777, 0o600);
    assert((await poll()).elapsedSeconds >= (after.lastGrowthAt - after.startedAt) / 1000);
  });
});

test('a poll ends a stalled or failed reviewer with the same fallback as start, frozen packet included', async () => {
  await reviewFixture(async paths => {
    for (const [name, status, grow] of [['failed', () => 'error', true], ['flat log', () => 'timeout', false], ['overall limit', () => 'timeout', true]]) {
      const { options, clk, poll, root, calls } = await pendingReview(paths, { grow });
      if (name === 'overall limit') clk.advance(OVERALL_SECONDS);
      if (name === 'flat log') clk.advance(WAIT_SECONDS);
      const result = await poll(status);
      assert.equal(result.status, 'ambiguous', name);
      assert.equal(result.reason, name === 'overall limit' ? 'review-timeout' : 'review-stalled', name);
      assert.equal(result.manualHandoff, composeReviewPacket(STUB_CONTRACT, reviewIdentity(options), packet), name);
      assert.equal(result.manualHandoff, await options.sent, name);
      assert.equal(result.externalReviewer, true); assert.equal(result.review, undefined);
      assert(calls.some(args => args[0] === 'stop') && calls.some(args => args[0] === 'archive'), name);
      assert.deepEqual(readdirSync(root), [], name);
    }
  });
});

test('a poll result has the fields and fallback packet a start would have', async () => {
  const normalized = value => JSON.parse(JSON.stringify(value).replaceAll(/diff-[A-Za-z0-9]+/g, 'diff-X').replaceAll(/Review \[[0-9a-f]+\]/g, 'Review [X]'));
  for (const failure of ['no-limitations', 'unlocated']) {
    await reviewFixture(async paths => {
      const direct = await sessionHandoff('start', reviewOptions(paths, { failure }));
      const { poll } = await pendingReview(paths, { failure });
      const polled = await poll(() => 'idle');
      assert.equal(polled.status, direct.status, failure);
      assert.deepEqual(normalized(polled), normalized(direct), failure);
      assert(polled.manualHandoff.includes('## Feedback to assess'), failure);
    });
  }
});

test('a worktree change between polls is reported by the post-check', async () => {
  await reviewFixture(async paths => {
    const { poll, root } = await pendingReview(paths);
    const result = await poll(() => 'idle', { snapshot: async () => ({ head: 'changed' }) });
    assert.equal(result.status, 'refused'); assert.equal(result.reason, 'review-post-check-failed');
    assert.equal(result.postCheck, 'refused'); assert.equal(result.externalReviewer, true);
    assert.deepEqual(readdirSync(root), []);
  });
});

test('state and diffs of a review nobody polled are removed by the next call, without a Paseo call for them', async () => {
  await reviewFixture(async paths => {
    const { poll, clk, root, file, calls } = await pendingReview(paths);
    const orphan = join(root, 'diff-orphan'); await mkdir(orphan);
    const old = new Date(Date.now() - 2 * 3600_000); await utimes(orphan, old, old);
    const fresh = join(root, 'diff-fresh'); await mkdir(fresh);
    clk.advance(OVERALL_SECONDS + WAIT_SECONDS + 1);
    const result = await poll(undefined, { now: () => Date.now() });
    assert.equal(result.reason, 'review-session-unknown');
    assert.deepEqual(readdirSync(root), ['diff-fresh']);
    assert(!existsSync(file)); assert.equal(calls.length, 0);
  });
});

test('review-poll is in the usage text and refuses a missing --session whole, with a corrected command and no Paseo call', async () => {
  const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
  const { usage } = await main(['--help']);
  assert(usage.includes('review-poll --session <id>'));
  assert(usage.includes('A review start may return pending: run the returned review-poll command under the same limit until a final result; polling is not a retry.'));
  const missing = await main(['review-poll'], tmpdir());
  assert.equal(missing.status, 'refused'); assert.equal(missing.reason, 'session-required');
  assert.equal(missing.implementation, 'paseo-review');
  assert.equal(missing.correctedCommand, 'node .openspec-kit/bin/session-handoff.mjs review-poll --session "<id>"');
  const extra = await main(['review-poll', '--session', 'abc', '--round', '2'], tmpdir());
  assert.equal(extra.reason, 'unknown-option'); assert.equal(extra.option, '--round');
  assert.equal(extra.correctedCommand, 'node .openspec-kit/bin/session-handoff.mjs review-poll --session abc');
});

// ---- Queued return delivery (detached waiter), self-return and one work planner ----

import { deliverToPlanner } from '../.openspec-kit/lib/session-handoff/paseo.mjs';
import { startDeferredReturn, runDeferredReturn, stateRoot, waitSeconds } from '../.openspec-kit/lib/session-handoff/deferred-return.mjs';
import { chmod } from 'node:fs/promises';

const noSleep = async () => {};

test('E1: a busy planner queues the return on the change route: one waiter, no send, no session, no admission', async () => {
  for (const entry of ['osgk-plan-review', 'osgk-change-review']) {
    const w = await world(() => ({ exec: executor(), plan: planner({ Status: 'running' }) }), { entry, extra: { checkAdmission: async () => { throw Error('admission must not run'); } } });
    try {
      const argv = ['start', '--entry', entry];
      const result = await w.start({ argv });
      assert.equal(result.status, 'queued', JSON.stringify(result)); assert.equal(result.reason, 'planner-busy-delivery-queued');
      assert.equal(result.sessionId, 'plan'); assert.equal(result.resultFile, '/state/returns/r-1/result.json'); assert.equal(result.plannerFallback, undefined);
      assert.equal(Object.hasOwn(result, 'manualHandoff'), false); assert.equal(result.admission, undefined);
      assert.equal(w.sends.length, 0); assert(!w.calls.some(args => ['run', 'provider'].includes(args[0])));
      assert.equal(w.deferred.length, 1);
      const [job] = w.deferred;
      assert.equal(job.plannerId, 'plan'); assert(job.packet.startsWith('Return approval:'));
      assert.deepEqual(job.recheck, { kind: 'change', change: 'x', cwd: w.workspace });
      assert.deepEqual(job.fallback, { kind: 'change', argv, cwd: w.workspace });
    } finally { await w.clean(); }
  }
  // The waiter cannot start: the earlier busy fallback still holds.
  const broken = await world(() => ({ exec: executor(), plan: planner({ Status: 'running' }) }));
  try {
    const result = await broken.start({ defer: async () => { throw Error('no waiter'); } });
    assert.equal(result.status, 'launched'); assert.equal(result.plannerFallback, 'planner-busy');
    assert.equal(broken.sends.filter(sent => sent.id === 'plan').length, 0);
  } finally { await broken.clean(); }
  // The approval check now runs before the busy check, so a queued return never lacks the approval it needs.
  const ask = await world(() => ({ exec: executor(), plan: planner({ Status: 'running' }) }), { profile: 'always-ask', approval: { ownerWords: '' } });
  try {
    const result = await ask.start({ approval: undefined });
    assert.equal(result.status, 'refused', JSON.stringify(result)); assert.equal(ask.deferred.length, 0);
  } finally { await ask.clean(); }
  assert.equal(handoffResult('paseo', 'queued', 'r', 'p').manualHandoff, undefined);
});

const EXECUTOR_ROUTES = ['start --entry osgk-plan-review', 'start --entry osgk-change-review'];
const asExecutor = (w, more = {}) => returnOptions(w, { env: { PASEO_AGENT_ID: 'exec' }, change: 'x', ...more });

test('C2: a change executor with no work planner is refused with no packet, launch or send, with or without approval', async () => {
  const profiles = await profilesFrom({ ...profileBase, roles: { planner: { workflows: [], default: { model: 'provider/model', thinking: 'high' } } } });
  for (const approved of [false, true]) {
    const w = await world({ exec: executor() });
    try {
      const result = await returnToWorkPlanner(asExecutor(w, { profiles, ...(approved ? { approval: { ownerWords: 'yes' } } : {}) }));
      const label = `approved=${approved} ${JSON.stringify(result)}`;
      assert.equal(result.status, 'refused', label); assert.equal(result.reason, 'return-from-change-executor', label);
      assert.equal(result.manualHandoff, '', label); assert(!JSON.stringify(result).includes('Result: blocked on X.'), label);
      assert(!w.calls.some(args => args[0] === 'run'), label); assert.equal(w.sends.length, 0, label);
      assert.equal(result.problems[0].code, 'return-from-change-executor');
      for (const route of EXECUTOR_ROUTES) assert(result.problems[0].fix.includes(route), label);
    } finally { await w.clean(); }
  }
});

test('P1: a change executor still returns to a found work planner (idle sends, busy queues)', async () => {
  const idle = await world({ exec: executor(), wp: workPlanner() });
  try {
    const result = await returnToWorkPlanner(asExecutor(idle));
    assert.equal(result.status, 'returned', JSON.stringify(result)); assert.equal(idle.sends.length, 1);
  } finally { await idle.clean(); }
  const busy = await world({ exec: executor(), wp: workPlanner({ Status: 'running' }) });
  try {
    const result = await returnToWorkPlanner(asExecutor(busy, { defer: busy.options.defer }));
    assert.equal(result.status, 'queued', JSON.stringify(result)); assert.equal(busy.sends.length, 0);
  } finally { await busy.clean(); }
});

test('P2: a caller that is not this change\'s executor keeps the planner-not-found fallback', async () => {
  const profiles = await profilesFrom({ ...profileBase, roles: { planner: { workflows: [], default: { model: 'provider/model', thinking: 'high' } } } });
  const cases = [
    ['a non-executor', { worker: {} }, { env: { PASEO_AGENT_ID: 'worker' }, change: 'x' }],
    ['no PASEO_AGENT_ID', { exec: executor() }, { env: {}, change: 'x' }],
    ['no change', { exec: executor() }, { env: { PASEO_AGENT_ID: 'exec' } }],
    ['another change\'s executor', { exec: executor({ labels: ['osgk-change=y', 'osgk-role=executor'] }) }, { env: { PASEO_AGENT_ID: 'exec' }, change: 'x' }],
    ['a planner', { exec: planner() }, { env: { PASEO_AGENT_ID: 'exec' }, change: 'x' }],
  ];
  for (const [name, seed, more] of cases) {
    for (const approved of [false, true]) {
      const w = await world(seed);
      try {
        const result = await returnToWorkPlanner(returnOptions(w, { profiles, ...more, ...(approved ? { approval: { ownerWords: 'yes' } } : {}) }));
        const label = `${name} approved=${approved} ${JSON.stringify(result)}`;
        if (approved) { assert.equal(result.status, 'launched', label); assert.equal(result.plannerFallback, 'planner-not-found', label); }
        else { assert.equal(result.status, 'fallback', label); assert.equal(result.reason, 'planner-not-found', label); assert(result.manualHandoff, label); }
      } finally { await w.clean(); }
    }
  }
  const failed = await world({ exec: executor() });
  try {
    const result = await returnToWorkPlanner(asExecutor(failed, { run: async args => { if (args[0] === 'inspect') throw Error('inspect failed'); return failed.options.run(args); } }));
    assert.equal(result.status, 'fallback'); assert.equal(result.reason, 'planner-not-found');
  } finally { await failed.clean(); }
});

test('C3: the return help text names both executor routes', async () => {
  const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
  const { usage } = await main(['--help']);
  assert(usage.includes('change executors do not use it'));
  for (const route of EXECUTOR_ROUTES) assert(usage.includes(route), route);
});

test('E1: a busy work planner queues the return with the result file and the manual packet', async () => {
  const w = await world({ worker: {}, a: workPlanner({ Status: 'running' }) });
  try {
    const result = await returnToWorkPlanner(returnOptions(w, { defer: w.options.defer }));
    assert.equal(result.status, 'queued', JSON.stringify(result)); assert.equal(result.resultFile, '/state/returns/r-1/result.json');
    assert.equal(result.sessionId, 'a'); assert(result.manualHandoff.includes('Result: blocked on X.'));
    assert.equal(w.sends.length, 0); assert(!w.calls.some(args => args[0] === 'run'));
    assert.deepEqual(w.deferred[0].recheck, { kind: 'work', workId: 'job-1', repositoryCwd: w.workspace }); assert.deepEqual(w.deferred[0].fallback, { kind: 'work' });
    // With approval the busy planner is still not replaced; a waiter that cannot start is the old planner-busy fallback.
    const failed = await returnToWorkPlanner(returnOptions(w, { approval: { ownerWords: 'yes' }, defer: async () => { throw Error('no waiter'); } }));
    assert.equal(failed.status, 'fallback'); assert.equal(failed.reason, 'planner-busy'); assert(failed.manualHandoff);
    assert(!w.calls.some(args => args[0] === 'run'));
  } finally { await w.clean(); }
  // Under always-ask without approval nothing is queued.
  const ask = await world({ worker: {}, a: workPlanner({ Status: 'running' }) });
  try {
    const result = await returnToWorkPlanner(returnOptions(ask, { profiles: { ...ask.options.profiles, launchApproval: 'always-ask' }, defer: ask.options.defer }));
    assert.equal(result.reason, 'launch-confirmation-required'); assert.equal(ask.deferred.length, 0);
  } finally { await ask.clean(); }
});

/** A waiter job in a temporary state directory, started with a stub spawn. */
async function queued(w, { recheck, fallback = null, packet = 'PKT', timeoutSeconds = 100, state, plannerId = 'plan' }) {
  const spawned = [];
  const child = { pid: 4321, unref() { this.unrefed = true; } };
  const env = { XDG_STATE_HOME: state };
  const started = await startDeferredReturn({ plannerId, packet, recheck, fallback, timeoutSeconds, env, launcher: { executable: '/stub' },
    spawn: (...args) => { spawned.push(args); return child; } });
  return { ...started, dir: join(started.resultFile, '..'), spawned, child, env };
}
const changeCheck = w => ({ kind: 'change', change: 'x', cwd: w.workspace });
const result = async file => JSON.parse(await readFile(file, 'utf8'));

test('E2: the waiter sends once when the planner is idle, writes each outcome, and removes the packet files', async () => {
  const state = await mkdtemp(join(tmpdir(), 'osgk-state-'));
  try {
    const w = await world(() => ({ plan: planner({ Status: 'running' }) }), { waiter: { outcome: 'idle' } });
    try {
      const job = await queued(w, { recheck: changeCheck(w), state });
      assert.equal((await result(job.resultFile)).status, 'waiting');
      assert.equal(job.spawned.length, 1); assert.equal(job.spawned[0][2].detached, true); assert.equal(job.spawned[0][2].stdio, 'ignore'); assert.equal(job.child.unrefed, true);
      assert.equal(job.spawned[0][1][1], job.dir);
      assert(job.resultFile.startsWith(stateRoot(job.env))); assert.equal(statSync(job.dir).mode & 0o777, 0o700); assert.equal(statSync(job.resultFile).mode & 0o777, 0o600);
      assert.equal(statSync(join(job.dir, 'packet.txt')).mode & 0o777, 0o600);
      const done = await runDeferredReturn(job.dir, { run: w.options.run, sleep: noSleep });
      assert.equal(done.status, 'returned'); assert.equal((await result(job.resultFile)).status, 'returned');
      assert.deepEqual(w.sends.map(sent => [sent.id, sent.text]), [['plan', 'PKT']]);
      assert(!existsSync(join(job.dir, 'packet.txt'))); assert(!existsSync(join(job.dir, 'job.json')));
      const wait = w.calls.findIndex(args => args[0] === 'wait'); const seconds = Number(w.calls[wait][3]);
      assert(seconds > 0 && seconds <= 100, String(seconds)); assert.equal(w.timeouts[wait], (seconds + 60) * 1000);
    } finally { await w.clean(); }
  } finally { await rm(state, { recursive: true, force: true }); }
});

test('E2: a wait that times out or fails, or a recheck that finds another planner, sends nothing and keeps the packet', async () => {
  const state = await mkdtemp(join(tmpdir(), 'osgk-state-'));
  const gone = agents => agents.delete('plan');
  const cases = [
    ['planner-wait-timeout', { outcome: 'timeout' }],
    ['planner-wait-failed', { outcome: 'fail' }],
    ['planner-recheck-failed', { outcome: 'idle', after: gone }, 'planner-gone'],
    ['planner-recheck-failed', { outcome: 'idle', after: agents => { agents.set('p2', { ...agents.get('plan'), Id: 'p2' }); } }, 'planner-not-only'],
    ['planner-recheck-failed', { outcome: 'idle', after: agents => { gone(agents); agents.set('other', { ...planner(), Id: 'other', Cwd: agents.get('exec')?.Cwd, Provider: 'pi', Status: 'idle', Archived: false }); } }, 'planner-id-differs'],
    ['planner-recheck-failed', { outcome: 'idle', after: agents => { agents.get('plan').Provider = 'codex'; } }, 'planner-provider-mismatch'],
    ['planner-recheck-failed', { outcome: 'idle', after: agents => { agents.get('plan').Cwd = '/tmp'; } }, 'planner-wrong-worktree'],
  ];
  try {
    for (const [status, waiter, reason] of cases) {
      const w = await world(() => ({ plan: planner({ Status: 'running' }), exec: executor() }), { waiter });
      try {
        const job = await queued(w, { recheck: changeCheck(w), state });
        const done = await runDeferredReturn(job.dir, { run: w.options.run, sleep: noSleep });
        assert.equal(done.status, status, JSON.stringify(done)); if (reason) assert.equal(done.reason, reason);
        assert.equal(done.manualHandoff, 'PKT'); assert.equal(w.sends.length, 0);
        assert.deepEqual(await result(job.resultFile), done); assert(!existsSync(join(job.dir, 'packet.txt')) && !existsSync(join(job.dir, 'job.json')));
      } finally { await w.clean(); }
    }
    // A failed send is ambiguous and never resent; it launches nothing.
    const sendFail = await world(() => ({ plan: planner({ Status: 'running' }) }), { sendFails: true, waiter: { outcome: 'idle' } });
    try {
      const job = await queued(sendFail, { recheck: changeCheck(sendFail), state, fallback: { kind: 'change', argv: ['start'], cwd: sendFail.workspace } });
      const fallbacks = [];
      const done = await runDeferredReturn(job.dir, { run: sendFail.options.run, sleep: noSleep, runFallback: async spec => { fallbacks.push(spec); return {}; } });
      assert.equal(done.status, 'ambiguous'); assert.equal(done.reason, 'return-send-failed-no-retry'); assert.equal(done.manualHandoff, 'PKT');
      assert.equal(sendFail.calls.filter(args => args[0] === 'send').length, 1); assert.equal(fallbacks.length, 0);
    } finally { await sendFail.clean(); }
  } finally { await rm(state, { recursive: true, force: true }); }
});

test('E2: the same planner found running again is waited for again, and the packet is sent once', async () => {
  const state = await mkdtemp(join(tmpdir(), 'osgk-state-'));
  try {
    let turns = 0;
    const w = await world(() => ({ plan: planner({ Status: 'running' }) }), { waiter: { outcome: 'idle', after: agents => { if (++turns === 1) agents.get('plan').Status = 'running'; } } });
    try {
      const job = await queued(w, { recheck: changeCheck(w), state });
      const done = await runDeferredReturn(job.dir, { run: w.options.run, sleep: noSleep });
      assert.equal(done.status, 'returned'); assert.equal(w.calls.filter(args => args[0] === 'wait').length, 2); assert.equal(w.sends.length, 1);
      assert(!existsSync(join(stateRoot(job.env), 'locks', 'plan.lock')));
    } finally { await w.clean(); }
  } finally { await rm(state, { recursive: true, force: true }); }
});

test('E2: a waiter that crashes after reading its job writes a complete result and applies the change-route fallback', async () => {
  const state = await mkdtemp(join(tmpdir(), 'osgk-state-'));
  try {
    for (const kind of ['change', 'work']) {
      const w = await world(() => ({ plan: planner({ Status: 'running' }) }), { waiter: { outcome: 'idle' } });
      try {
        const fallback = kind === 'change' ? { kind, argv: ['start', '--entry', 'osgk-plan-review'], cwd: w.workspace } : { kind };
        const job = await queued(w, { recheck: changeCheck(w), state, fallback, packet: 'PKT-CRASH' });
        const before = await result(job.resultFile);
        let calls = 0; const runs = [];
        // The clock fails once, inside the wait loop, after job.json has been read.
        const now = () => { if (++calls === 1) throw Error('boom'); return Date.now(); };
        const done = await runDeferredReturn(job.dir, { run: w.options.run, sleep: noSleep, now, runFallback: async spec => { runs.push(spec); return { status: 'launched' }; } });
        assert.equal(done.status, 'planner-wait-failed', JSON.stringify(done)); assert.equal(done.reason, 'waiter-crashed'); assert.equal(done.diagnostic, 'boom');
        assert.equal(done.manualHandoff, 'PKT-CRASH'); assert.equal(done.plannerId, 'plan'); assert.equal(done.startedAt, before.startedAt); assert.equal(done.deadline, before.deadline);
        assert.equal(w.sends.length, 0);
        assert.equal(runs.length, kind === 'change' ? 1 : 0);
        if (kind === 'change') { assert.equal(runs[0].reason, 'planner-wait-failed'); assert.deepEqual(done.fallbackLaunch, { status: 'launched' }); }
        assert.deepEqual(await result(job.resultFile), done);
        assert(!existsSync(join(job.dir, 'packet.txt')) && !existsSync(join(job.dir, 'job.json')));
      } finally { await w.clean(); }
    }
  } finally { await rm(state, { recursive: true, force: true }); }
});

test('E2: two waiters for one planner send one at a time, once each; a lock of a dead process is removed', async () => {
  const state = await mkdtemp(join(tmpdir(), 'osgk-state-'));
  try {
    const seen = [];
    const w = await world(() => ({ plan: planner({ Status: 'running' }) }), { waiter: { outcome: 'idle',
      afterSend: agent => { seen.push(agent.Status); agent.Status = 'running'; } } });
    try {
      const a = await queued(w, { recheck: changeCheck(w), state, packet: 'PKT-A' }); const b = await queued(w, { recheck: changeCheck(w), state, packet: 'PKT-B' });
      await writeFile(join(stateRoot(a.env), 'locks', 'plan.lock'), '999999999');
      const tick = () => new Promise(resolve => setTimeout(resolve, 1));
      const [first, second] = await Promise.all([runDeferredReturn(a.dir, { run: w.options.run, sleep: tick, lockRetryMs: 1 }), runDeferredReturn(b.dir, { run: w.options.run, sleep: tick, lockRetryMs: 1 })]);
      assert.deepEqual([first.status, second.status], ['returned', 'returned']);
      assert.deepEqual(w.sends.map(sent => sent.text).sort(), ['PKT-A', 'PKT-B']); assert.deepEqual(seen, ['idle', 'idle']);
      assert(!existsSync(join(stateRoot(a.env), 'locks', 'plan.lock')));
    } finally { await w.clean(); }
  } finally { await rm(state, { recursive: true, force: true }); }
});

test('E2: a failed change-route wait reruns the original start once with the reason; a work-route wait launches nothing', async () => {
  const state = await mkdtemp(join(tmpdir(), 'osgk-state-'));
  try {
    for (const kind of ['change', 'work']) {
      const w = await world(() => ({ plan: planner({ Status: 'running' }) }), { waiter: { outcome: 'timeout' } });
      try {
        const fallback = kind === 'change' ? { kind, argv: ['start', '--entry', 'osgk-plan-review'], cwd: w.workspace } : { kind };
        const job = await queued(w, { recheck: changeCheck(w), state, fallback });
        const runs = [];
        const done = await runDeferredReturn(job.dir, { run: w.options.run, sleep: noSleep, runFallback: async spec => { runs.push(spec); return { status: 'launched' }; } });
        assert.equal(done.status, 'planner-wait-timeout');
        if (kind === 'work') { assert.equal(runs.length, 0); assert.equal(done.fallbackLaunch, undefined); continue; }
        assert.equal(runs.length, 1); assert.equal(runs[0].reason, 'planner-wait-timeout'); assert.deepEqual(runs[0].fallback.argv, ['start', '--entry', 'osgk-plan-review']);
        assert.deepEqual((await result(job.resultFile)).fallbackLaunch, { status: 'launched' });
      } finally { await w.clean(); }
    }
    // The rerun start skips the return, reports the reason, and keeps every launch check.
    const reason = 'planner-wait-timeout';
    const rerun = await world(() => ({ exec: executor(), plan: planner() }), { env: { OSGK_RETURN_FALLBACK: reason } });
    try {
      const launched = await rerun.start({});
      assert.equal(launched.status, 'launched', JSON.stringify(launched)); assert.equal(launched.plannerFallback, reason);
      assert(!rerun.sends.some(sent => sent.id === 'plan')); assert.equal(rerun.deferred.length, 0);
      const stale = await rerun.start({ inspectWorktrees: () => [{ cwd: rerun.workspace, branch: 'change/x', checkpoint: 'changed' }] });
      assert.equal(stale.status, 'refused'); assert.equal(stale.reason, 'packet-checkpoint-or-worktree-mismatch');
    } finally { await rerun.clean(); }
    const unknown = await world(() => ({ exec: executor(), plan: planner() }), { env: { OSGK_RETURN_FALLBACK: 'because' } });
    try {
      const refused = await unknown.start({});
      assert.equal(refused.status, 'refused'); assert.equal(refused.reason, 'return-fallback-reason-unknown'); assert.equal(unknown.calls.length, 0);
    } finally { await unknown.clean(); }
  } finally { await rm(state, { recursive: true, force: true }); }
});

test('E2: starting a waiter removes old final results only, honours the wait limit setting, and a start failure leaves nothing', async () => {
  const state = await mkdtemp(join(tmpdir(), 'osgk-state-'));
  try {
    const root = stateRoot({ XDG_STATE_HOME: state });
    const seed = async (name, status, ageDays) => {
      await mkdir(join(root, name), { recursive: true }); const file = join(root, name, 'result.json');
      await writeFile(file, JSON.stringify({ status })); const when = new Date(Date.now() - ageDays * 86_400_000); await utimes(file, when, when);
    };
    await seed('r-old-final', 'returned', 8); await seed('r-old-waiting', 'waiting', 30); await seed('r-new-final', 'returned', 1);
    const w = await world({});
    try {
      await queued(w, { recheck: changeCheck(w), state });
      assert(!existsSync(join(root, 'r-old-final'))); assert(existsSync(join(root, 'r-old-waiting'))); assert(existsSync(join(root, 'r-new-final')));
      const before = readdirSync(root).length;
      await assert.rejects(startDeferredReturn({ plannerId: 'plan', packet: 'P', recheck: changeCheck(w), env: { XDG_STATE_HOME: state }, launcher: { executable: '/stub' }, spawn: () => { throw Error('spawn failed'); } }));
      assert.equal(readdirSync(root).length, before);
    } finally { await w.clean(); }
    assert.equal(waitSeconds({}), 86_400); assert.equal(waitSeconds({ OSGK_RETURN_WAIT_SECONDS: '600' }), 600);
    assert.equal(waitSeconds({ OSGK_RETURN_WAIT_SECONDS: '0' }), 86_400); assert.equal(waitSeconds({ OSGK_RETURN_WAIT_SECONDS: '99999999' }), 86_400);
  } finally { await rm(state, { recursive: true, force: true }); }
});

test('E3: a planner that is the sender is named and never queued; the work route returns the manual packet', async () => {
  const w = await world({ wp: workPlanner({ Status: 'running' }) });
  try {
    for (const status of ['running', 'idle']) {
      w.agents.get('wp').Status = status;
      const out = await returnToWorkPlanner(returnOptions(w, { env: { PASEO_AGENT_ID: 'wp' }, defer: w.options.defer }));
      assert.equal(out.status, 'fallback', JSON.stringify(out)); assert.equal(out.reason, 'planner-is-sender'); assert(out.manualHandoff);
      assert.equal(w.deferred.length, 0); assert.equal(w.sends.length, 0);
    }
    const change = await deliverToPlanner({ run: w.options.run, find: async () => [{ id: 'me', provider: 'pi', status: 'running', cwd: w.workspace }], cwd: w.workspace,
      launchApproval: async () => 'ask-on-escalation', packet: 'P', env: { PASEO_AGENT_ID: 'me' }, defer: w.options.defer });
    assert.deepEqual(change, { fallback: 'planner-is-sender' });
  } finally { await w.clean(); }
  const rerun = await world(() => ({ exec: executor(), plan: planner() }), { env: { OSGK_RETURN_FALLBACK: 'planner-is-sender' } });
  try {
    const launched = await rerun.start({});
    assert.equal(launched.status, 'launched'); assert.equal(launched.plannerFallback, 'planner-is-sender');
  } finally { await rerun.clean(); }
});

test('E4: a work start refuses when several planners are registered; none or one behaves as before', async () => {
  const two = await world({ exec: {}, a: workPlanner(), b: { labels: ['osgk-work-planner-job-1=yes'] } });
  try {
    const refused = await workStart(two, { workId: 'job-1' });
    assert.equal(refused.status, 'refused', JSON.stringify(refused)); assert.equal(refused.reason, 'work-planner-ambiguous');
    assert.deepEqual([...refused.plannerIds].sort(), ['a', 'b']); assert(!two.calls.some(args => args[0] === 'run'));
  } finally { await two.clean(); }
  const none = await world({ exec: {} });
  try {
    assert.equal((await workStart(none, { workId: 'job-1' })).status, 'launched');
    assert.deepEqual(none.agents.get('exec').labels, ['osgk-work-planner-job-1=yes']);
  } finally { await none.clean(); }
});

test('E4: mark-planner --work-id refuses another planner, and --replace moves the role caller-first', async () => {
  const seed = () => ({ me: {}, o1: { labels: ['osgk-work-planner-job-1=yes'] }, o2: { labels: ['osgk-work=job-1', 'osgk-role=planner'] },
    o3: { labels: ['osgk-work-planner-job-1=yes', 'osgk-work=job-1', 'osgk-role=planner'] } });
  const w = await world(seed);
  const mark = (more = {}, run = w.options.run) => markPlanner({ workId: 'job-1', repository: w.workspace, platform: 'linux', env: { PASEO_AGENT_ID: 'me' },
    launcher: { executable: '/stub' }, run, gitCommonDir: w.options.gitCommonDir, ...more });
  try {
    const refused = await mark();
    assert.equal(refused.status, 'refused', JSON.stringify(refused)); assert.equal(refused.reason, 'mark-planner-other-planner');
    assert.deepEqual([...refused.plannerIds].sort(), ['o1', 'o2', 'o3']); assert(!w.calls.some(args => args[0] === 'agent')); assert.deepEqual(w.agents.get('me').labels, []);
    // An overwrite that cannot be confirmed leaves the caller labelled and says so.
    const incomplete = await mark({ replace: true }, async (args, timeout) => { if (args[0] === 'agent' && args[2] === 'o2') throw Error('daemon'); return w.options.run(args, timeout); });
    assert.equal(incomplete.status, 'ambiguous'); assert.equal(incomplete.reason, 'mark-planner-replace-incomplete'); assert(incomplete.plannerIds.includes('o2'));
    const order = w.calls.filter(args => args[0] === 'agent').map(args => args[2]);
    assert.equal(order[0], 'me');
    const moved = await mark({ replace: true });
    assert.equal(moved.status, 'marked', JSON.stringify(moved)); assert.deepEqual(moved.replaced, ['o2']); // the failed attempt already moved o1 and o3
    assert(w.agents.get('me').labels.includes('osgk-work-planner-job-1=yes'));
    assert(w.agents.get('o1').labels.includes('osgk-work-planner-job-1=replaced')); assert(w.agents.get('o2').labels.includes('osgk-role=replaced-planner'));
    assert(w.agents.get('o3').labels.includes('osgk-work-planner-job-1=replaced') && w.agents.get('o3').labels.includes('osgk-role=replaced-planner'));
    assert.equal((await mark()).status, 'marked'); // now the only planner, idempotent without --replace
    assert.equal((await findWorkPlannerIds(w)).join(), 'me');
  } finally { await w.clean(); }
});
const findWorkPlannerIds = async w => (await (await import('../.openspec-kit/lib/session-handoff/paseo.mjs')).findWorkPlanners(w.options.run, 'job-1', w.workspace, w.options.gitCommonDir)).map(agent => agent.id);

test('E4: --replace is accepted only for mark-planner --work-id and refused at parsing elsewhere', async () => {
  const { main } = await import('../.openspec-kit/bin/session-handoff.mjs');
  for (const args of [['mark-planner', '--replace'], ['close-source', '--agent', 'a', '--replace'], ['return', '--work-id', 'job-1', '--packet-file', '/none', '--replace']]) {
    const refused = await main(args, process.cwd());
    assert.equal(refused.status, 'refused', args.join(' ')); assert(refused.problems.some(problem => problem.code === 'option-outside-mark-planner-work'), args.join(' '));
  }
  assert(JSON.stringify((await main(['--help'])).usage).includes('mark-planner [--work-id <id> [--replace]]'));
});
