import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp, writeFile, rm, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { sessionHandoff, handoffResult } from '../.openspec-kit/lib/session-handoff/index.mjs';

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
    git('config', 'user.email', 'test@example.invalid');
    git('config', 'user.name', 'Snapshot Test');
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
        implementation: 'paseo', platform: 'linux', env: {}, feedback: packet,
        repository, change: 'x', branch: 'change/x', checkpoint: 'abc', entry: 'osgk-change-execute',
        approval: { source: 'explicit session request', ownerWords: 'Start execution', handoff: 'Plan Review to Execute' },
        ...(named ? { model: 'provider/model', thinking: 'high' } : {}),
        launcher: { executable: '/stub/paseo' },
        inspectCheckout: () => ({ repositoryRoot: repository }),
        inspectWorktrees: () => [{ cwd: workspace, branch: 'change/x', checkpoint: 'abc' }],
        run: async args => {
          calls.push(args);
          if (args[0] === 'project') return JSON.stringify([{ projectId: 'p1', name: 'repository', path: repository }]);
          if (args[0] === 'workspace') return JSON.stringify([{ workspaceId: 'w1', cwd: workspace, project: 'repository', name: 'change/x', isolation: 'worktree' }]);
          if (args[0] === 'run') return JSON.stringify({ agentId: 'new-session' });
          if (args[0] === 'inspect') return JSON.stringify({ Id: 'new-session', Cwd: workspace, ParentAgentId: 'parent' });
          if (args[0] === 'send') { sentPath = args[args.indexOf('--prompt-file') + 1]; sentText = await (await import('node:fs/promises')).readFile(sentPath, 'utf8'); }
          return '{}';
        },
      };
      const result = await sessionHandoff('start', options);
      if (!named) { assert.equal(result.status, 'refused'); assert.equal(result.reason, 'model-choice-required'); assert.equal(calls.length, 0); continue; }
      assert.equal(result.status, 'launched');
      assert.deepEqual(calls.map(args => args[0]), ['project', 'workspace', 'run', 'wait', 'inspect', 'send', 'agent']);
      assert.equal(calls[2][calls[2].indexOf('--provider') + 1], 'pi');
      assert.equal(calls[2].includes('--model'), named);
      assert.equal(calls[2].includes('--thinking'), named);
      assert(!calls.flat().includes('--cwd')); assert(!calls.flat().includes('--new-workspace'));
      assert(!calls.flat().some(value => value.includes(packet)));
      assert.equal(sentText, composeLifecyclePacket({ ...options, workspaceId: 'w1' }));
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
      approval: { source: 'explicit', ownerWords: 'start', handoff: 'execute' },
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
        implementation: 'paseo', feedback: packet, platform: 'linux', env: {}, repository,
        change: 'x', branch: 'change/x', checkpoint: 'abc', entry: 'osgk-change-execute',
        approval: { source: 'explicit', ownerWords: 'start', handoff: 'execute' }, model: 'm', thinking: 'low',
        launcher: { executable: '/stub/paseo' }, inspectCheckout: () => ({ repositoryRoot: repository }),
        inspectWorktrees: () => [{ cwd: workspace, branch: 'change/x', checkpoint: failure === 'checkpoint' ? 'other' : 'abc' }],
        run: async args => {
          calls.push(args);
          if (args[0] === 'project') return JSON.stringify([{ projectId: 'p1', name: 'repository', path: repository }]);
          if (args[0] === 'workspace') return JSON.stringify([{ workspaceId: 'w1', cwd: workspace, project: 'repository', name: 'change/x', isolation: 'worktree' }]);
          if (args[0] === 'run') { if (failure === 'start') throw new Error('timeout'); return '{"agentId":"new-session"}'; }
          if (args[0] === 'wait' && failure === 'timeout') throw new Error('timeout');
          if (args[0] === 'inspect') return JSON.stringify({ Id: 'new-session', Cwd: failure === 'cwd' ? repository : workspace });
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
    implementation: 'paseo-review', choice: 'local', model: 'provider/model', thinking: 'low', feedback: packet, platform: 'linux', env: { HOME: root },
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
      if (args[0] === 'project') return JSON.stringify([{ projectId: 'p1', name: 'repository', path: repository }]);
      if (args[0] === 'workspace') return JSON.stringify([{ workspaceId: 'w1', cwd: workspace, project: 'repository', name: 'change/x', isolation: 'worktree' }]);
      if (args[0] === 'run') {
        if (failure?.includes('start-malformed')) return 'not json';
        return JSON.stringify(failure?.includes('start-no-id') ? {} : { agentId: 'new-review' });
      }
      if (args[0] === 'wait' && failure?.includes('timeout') && args[2] !== '30') throw new Error('timeout');
      if (args[0] === 'inspect') return JSON.stringify({ Id: 'new-review', Cwd: workspace, Provider: 'pi-reviewer',
        Model: failure === 'pair' ? 'provider/default' : 'provider/model', Thinking: 'low' });
      if (args[0] === 'archive' && failure === 'cleanup') throw new Error('archive failed');
      if (args[0] === 'send') sent = options.sent = (await import('node:fs/promises')).readFile(args[args.indexOf('--prompt-file') + 1], 'utf8');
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
    assert.deepEqual(calls.map(args => args[0]), ['project', 'workspace', 'run', 'wait', 'inspect', 'send', 'wait', 'logs', 'stop', 'archive']);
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

import { readStage1Contract, composeReviewPacket, reviewIdentity, reviewIntake } from '../.openspec-kit/lib/session-handoff/review.mjs';
import { composeLifecyclePacket, composeWorkPacket, readSourceSession } from '../.openspec-kit/lib/session-handoff/paseo.mjs';

const approval = { source: 'approval of Initiate confirmed planning meaning', ownerWords: 'Approve', handoff: 'Initiate continuation' };

test('Paseo packets are composed from fields; free text and misplaced meaning start nothing', async () => {
  const base = { platform: 'linux', env: {}, change: 'x', branch: 'change/x', checkpoint: 'abc', approval,
    launcher: { executable: '/stub/paseo' } };
  const cases = [
    [{ implementation: 'paseo', entry: 'osgk-change-execute', packet: 'Implement tasks 1-3 only.' }, 'free-packet-text-refused'],
    [{ implementation: 'paseo-review', choice: 'local', reviewKind: 'plan', packet: 'Focus on X.' }, 'free-packet-text-refused'],
    [{ implementation: 'paseo', entry: 'osgk-change-initiate', readSource: () => null }, 'source-session-unavailable'],
    [{ implementation: 'paseo', entry: 'osgk-roadmap-develop' }, 'lifecycle-entry-unknown'],
    [{ implementation: 'paseo-review', choice: 'local', model: 'm', thinking: 'low', reviewKind: 'change' }, 'review-identity-missing'],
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
    await writeFile(path, JSON.stringify({ choice: 'external', reviewKind: 'plan', change: 'x', branch: 'change/x', checkpoint: 'abc', feedback: 'F' }));
    const stdout = execFileSync(process.execPath, ['.openspec-kit/bin/session-handoff.mjs', 'start',
      '--implementation', 'paseo-review', '--request-file', path], { encoding: 'utf8' });
    const result = JSON.parse(stdout);
    assert.equal(result.reason, 'external-choice');
    assert(result.manualHandoff.includes('## Review identity') && result.manualHandoff.endsWith('## Feedback to assess\n\nF'));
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

test('Paseo exposes only start and refuses other operations without running a command', async () => {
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
    const review = await main(['start', '--kind', 'change', '--baseline', 'base', '--choice', 'external'], directory);
    assert.equal(review.reason, 'external-choice');
    assert(review.manualHandoff.includes(`Isolated Change Review Stage 1 for change demo at change/demo@${head}, review baseline base.`));
    assert(review.manualHandoff.includes(`Change files: openspec/changes/demo/ at ${head}.`));
    const launch = await main(['start', '--entry', 'osgk-roadmap-develop', '--model', 'm', '--thinking', 'low'], directory);
    assert.equal(launch.reason, 'lifecycle-entry-unknown');
    assert(launch.manualHandoff.includes(`for change demo (submit --target demo) / osgk-roadmap-develop at change/demo@${head}`));
    assert.equal((await main(['start', '--kind', 'plan', '--bogus', 'x'], directory)).status, 'refused');
  } finally { await rm(directory, { recursive: true, force: true }); }
});

test('a work session carries the owner-approved task verbatim and starts nothing without it', async () => {
  const task = 'Run the real compaction check: establish READ-ONLY, make 8 reads, stop.';
  const sourceSession = { paseoAgentId: 'a1', piSessionId: 'p1', sessionFile: '/s.jsonl' };
  const parts = composeWorkPacket({ approval, change: 'x', branch: 'change/x', checkpoint: 'abc', workspaceId: 'w1',
    model: 'm', thinking: 'low', sourceSession, task }).split('\n\n');
  assert(parts[0].startsWith('Work session approval:') && parts[0].includes('not a lifecycle handoff'));
  assert.deepEqual(parts.slice(1, 3), ['## Owner-approved task', task]);
  assert.equal(parts[3], '## Source session'); assert.equal(parts.length, 5);
  const base = { implementation: 'paseo', platform: 'linux', env: {}, change: 'x', branch: 'change/x', checkpoint: 'abc',
    approval, work: true, model: 'm', thinking: 'low', readSource: () => null, launcher: { executable: '/stub/paseo' } };
  for (const [extra, reason] of [[{ task: '' }, 'work-task-required-without-entry'],
    [{ task, entry: 'osgk-change-execute' }, 'work-task-required-without-entry'],
    [{ task, approval: { source: 's' } }, 'handoff-authority-or-identity-missing'],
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
    assert.equal(cli.reason, 'handoff-authority-or-identity-missing');
    assert(cli.manualHandoff.includes(`## Owner-approved task\n\n${task}`));
  } finally { await rm(dir, { recursive: true, force: true }); }
});

test('the helper writes the delivery diff, and a bad baseline refuses before Paseo', async () => {
  const { writeReviewDiff } = await import('../.openspec-kit/lib/session-handoff/review.mjs');
  const directory = await mkdtemp(join(tmpdir(), 'osgk-diff-repo-'));
  const out = await mkdtemp(join(tmpdir(), 'osgk-diff-out-'));
  const git = (...args) => execFileSync('git', ['-C', directory, ...args], { encoding: 'utf8' });
  try {
    git('init', '-q'); git('config', 'user.email', 'f@example.test'); git('config', 'user.name', 'F');
    await writeFile(join(directory, 'a.txt'), 'one\n'); git('add', '.'); git('commit', '-qm', 'base');
    const base = git('rev-parse', 'HEAD').trim();
    await writeFile(join(directory, 'a.txt'), 'two\n'); git('commit', '-qam', 'tip');
    const tip = git('rev-parse', 'HEAD').trim();
    const text = await readFile(await writeReviewDiff({ cwd: directory, baseline: base, checkpoint: tip, directory: out }), 'utf8');
    assert(text.includes('a.txt | 2 +-') && text.includes('-one') && text.includes('+two'));
  } finally { await rm(directory, { recursive: true, force: true }); await rm(out, { recursive: true, force: true }); }
});
