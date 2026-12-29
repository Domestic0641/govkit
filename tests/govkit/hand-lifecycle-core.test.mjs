// everyday: in-memory unit tests for pure hand-over dispatch, review-packet, record and output decisions.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {
  UNITS, isOut, RECENT_DAYS, validateHandUnit, validateFreshReview, validateDispatchFlags,
  planReviewGuard, deliveryReviewGuard, checkPlanningConflict, classifyActiveHand,
  selectTaskProfile, checkLaunchCeiling, dirtyReviewFiles, reviewMode, decideStart, reviewPacket,
  buildHandRecord, buildHandOutput, workerTitleFor, pickReopenTarget,
  earlierReviewsOf, dispatchNotesAndTail, dispatchHeader, roleFields,
  takeInMeta, decideTakeIn, receiptLines, standaloneReturnOutput, loopReturnOutput, draftReturnOutput,
  workerOwnership, decideWorkerAction, isRecentWorker, formatWorkerLine,
} from '../../govkit/bin/lib/hand-lifecycle-core.mjs';

const SLOTS = {
  executor: {provider: 'pi', model: 'm-exec', thinking: 'medium'},
  'strong-executor': {provider: 'pi', model: 'm-strong', thinking: 'high'},
  'high.planner': {provider: 'pi', model: 'm-plan', thinking: 'high'},
};
const GATES = {instructionSurfaces: ['AGENTS.md'], protectedSurfaces: {prefixes: ['capabilities/'], capabilityDeltasAlwaysProtected: true}};
const codeOf = fn => { try { fn(); return null; } catch (e) { return /^([a-z-]+)\s+\(/.exec(e.message)?.[1] ?? e.message; } };

test('validateHandUnit checks unit, direction/fresh and loop precedence', () => {
  assert.deepEqual(UNITS.tasks, ['execute']);
  assert.equal(codeOf(() => validateHandUnit({unit: 'bogus', direction: 'x'})), 'no-such-unit');
  assert.equal(codeOf(() => validateHandUnit({unit: 'research', direction: 'x'})), 'no-direction-here');
  assert.equal(codeOf(() => validateHandUnit({unit: 'research', fresh: true})), 'no-direction-here');
  assert.equal(codeOf(() => validateHandUnit({unit: 'plan-review', loop: {run: 'r1', task: 1, attempt: 1, profile: 'executor'}})), 'bad-loop-hand');
  assert.deepEqual(validateHandUnit({unit: 'tasks', loop: {run: 'r1', task: 2, attempt: 1, profile: 'strong-executor'}}), {
    looped: {run: 'r1', task: 2, attempt: 1, profile: 'strong-executor'},
  });
  assert.equal(isOut({unit: 'tasks', state: 'running'}), true);
  assert.equal(isOut({unit: 'planning', state: 'running'}), false);
  assert.equal(RECENT_DAYS, 7);
  assert.deepEqual(decideStart({raw: {target: 'plan p1', action: 'execute'}, targetLabel: 'plan p1', allowed: ['execute']}), {
    started: {target: 'plan p1', action: 'execute'}, autoNotice: null, deferred: false, action: 'execute', missing: false,
  });
  assert.deepEqual(decideStart({raw: {target: 'plan p1', action: 'planning'}, targetLabel: 'plan p1', allowed: ['execute']}), {
    started: {target: 'plan p1', action: 'planning'}, autoNotice: null, deferred: true, action: 'execute', missing: false,
  });
  assert.deepEqual(decideStart({raw: null, targetLabel: 'plan p1', allowed: ['execute'], autoResult: [{target: 'plan p1', action: 'execute'}, 'started: execute for plan p1']}), {
    started: {target: 'plan p1', action: 'execute'}, autoNotice: 'started: execute for plan p1', deferred: false, action: 'execute', missing: false,
  });
  assert.deepEqual(decideStart({raw: null, targetLabel: 'plan p1', allowed: ['execute'], autoResult: null}), {missing: true});
  assert.deepEqual(reviewMode({unit: 'plan-review', due: 'check', forcedFresh: false, known: true}), {isCheck: true, fresh: false, again: true});
  assert.deepEqual(reviewMode({unit: 'plan-review', due: 'first', forcedFresh: false, known: false}), {isCheck: false, fresh: true, again: false});
});

test('validateFreshReview and validateDispatchFlags enforce unit-specific flags', () => {
  assert.doesNotThrow(() => validateFreshReview({unit: 'plan-review', freshReview: 'check again'}));
  assert.equal(codeOf(() => validateFreshReview({unit: 'tasks', freshReview: 'yes'})), 'no-fresh-review-here');
  assert.equal(codeOf(() => validateDispatchFlags({unit: 'tasks', minutes: 0})), 'bad-minutes');
  assert.equal(codeOf(() => validateDispatchFlags({unit: 'tasks', brief: 'b.md'})), 'no-brief-here');
  assert.equal(codeOf(() => validateDispatchFlags({unit: 'tasks', profile: 'strong-executor'})), 'no-profile-here');
  assert.deepEqual(validateDispatchFlags({unit: 'research', profile: 'strong-executor', why: 'hard question'}), {name: 'strong-executor', reason: 'hard question'});
  assert.equal(validateDispatchFlags({unit: 'tasks', minutes: 15}), null);
});

test('planReviewGuard and deliveryReviewGuard return the right refusals', () => {
  assert.equal(codeOf(() => planReviewGuard({due: 'owner', planStop: {msg: 'stop'}, planName: 'p1'})), 'two-rounds');
  assert.equal(codeOf(() => planReviewGuard({due: 'first', waiting: {id: 'plan-review-1'}, planName: 'p1'})), 'review-unfiled');
  assert.equal(codeOf(() => planReviewGuard({due: 'first', openFindings: [{entry: 2, n: 1}], planName: 'p1'})), 'open-findings');
  assert.equal(codeOf(() => planReviewGuard({due: null, planName: 'p1'})), 'review-in-context');
  assert.doesNotThrow(() => planReviewGuard({due: null, freshReview: 'owner asked', planName: 'p1'}));
  assert.equal(codeOf(() => deliveryReviewGuard({deliveryStop: {msg: '2 rounds'}, planName: 'p1'})), 'two-rounds');
  assert.equal(codeOf(() => deliveryReviewGuard({revCovers: true, planName: 'p1'})), 'review-current');
});

test('checkPlanningConflict and classifyActiveHand classify active, disjoint, waiting and stale workers', () => {
  const base = {id: 'tasks-1', unit: 'tasks', target: 'plan p1', plan: 'p1', state: 'running'};
  assert.equal(codeOf(() => checkPlanningConflict([base], 'plan p1', 'p1')), 'worker-out');
  assert.doesNotThrow(() => checkPlanningConflict([{...base, state: 'returned'}], 'plan p1', 'p1'));
  assert.deepEqual(classifyActiveHand({h: {...base, unit: 'research', numbers: [1]}, unit: 'research', targetLabel: 'plan p1', myNumbers: [2], state: 'running', hasWakeup: true}), {kind: 'ignore'});
  assert.equal(classifyActiveHand({h: base, unit: 'tasks', targetLabel: 'plan p1', state: 'running', hasWakeup: true}).kind, 'conflict');
  assert.equal(classifyActiveHand({h: base, unit: 'tasks', targetLabel: 'plan p1', state: 'unknown', detail: 'down', hasWakeup: false}).why.includes('govkit hand wait tasks-1'), true);
  assert.equal(classifyActiveHand({h: base, unit: 'tasks', targetLabel: 'plan p1', state: 'idle', hasResult: true, hasWakeup: true}).kind, 'conflict');
  assert.deepEqual(classifyActiveHand({h: base, unit: 'tasks', targetLabel: 'plan p1', state: 'idle', hasResult: false, hasWakeup: true}), {kind: 'stale'});
});

test('selectTaskProfile and checkLaunchCeiling enforce planner-tier and worker ceiling policy', () => {
  assert.deepEqual(selectTaskProfile({unit: 'tasks', looped: {run: 'r1', task: 2, attempt: 1, profile: 'strong-executor'}, got: {numbers: [2]}}), {
    instructions: false,
    taskProfile: {name: 'strong-executor', reason: "the loop's attempt 1 of run r1"},
  });
  assert.equal(codeOf(() => selectTaskProfile({unit: 'tasks', got: {instructions: true, numbers: [1], taskProfile: {name: 'executor'}, assignment: {write: ['AGENTS.md']}}, gatesConfig: GATES})), 'planner-tier-only');
  assert.equal(selectTaskProfile({unit: 'tasks', got: {instructions: true, numbers: [1], taskProfile: {name: 'high.planner', reason: 'rules'}, assignment: {write: ['AGENTS.md']}}, gatesConfig: GATES}).instructions, true);
  assert.equal(checkLaunchCeiling({unit: 'tasks', instructions: false, role: SLOTS['strong-executor'], slots: SLOTS, planName: 'p1'}), null);
  assert.equal(codeOf(() => checkLaunchCeiling({unit: 'tasks', instructions: false, role: SLOTS['high.planner'], slots: SLOTS, planName: 'p1'})), 'ceiling-exceeded');
  assert.equal(checkLaunchCeiling({unit: 'tasks', instructions: false, role: SLOTS['high.planner'], slots: SLOTS, owner: 'yes use it', planName: 'p1'}), 'yes use it');
  assert.equal(checkLaunchCeiling({unit: 'tasks', instructions: false, role: SLOTS['high.planner'], slots: SLOTS, approvalCovers: true, planName: 'p1'}), null);
});

test('reviewPacket distinguishes fresh, re-review and check modes for plan and delivery reviews', () => {
  const hdr = pairs => pairs.map(([key, value]) => ({key, value}));
  const entry = (number, kind, route, base = 'aaa') => ({number, header: hdr([['kind', kind], ['route', route], ['base', base], ['reviewer', 'independent']]), body: '- [open] fix it', raw: `entry: ${number}`});
  const baseArgs = {
    repo: '/r', rel: 'plans/p1/change.md', planName: 'p1', text: '# plan', plan: {ratings: {present: false}},
    cardText: 'CARD', whatBlocks: 'BLOCKS', levelTextStr: 'LEVEL', citedResearch: [{n: 3, entry: {raw: 'R3'}}],
  };
  const fresh = reviewPacket({...baseArgs, unit: 'plan-review', earlier: [], known: false, due: 'first', unapproved: true});
  assert.equal(fresh.bounded, undefined);
  assert.equal(fresh.inputs[0].heading, 'Approval');
  assert.ok(fresh.inputs.some(x => x.heading === 'Research #3'));

  const last = entry(4, 'plan-review', 'findings', 'abc123');
  const forced = reviewPacket({...baseArgs, unit: 'plan-review', earlier: [last], last, known: true, due: 'check', forcedFresh: true, approval: {number: 2}, approvalCommit: 'def456'});
  assert.match(forced.intro, /owner requested a fresh review/);
  assert.equal(forced.bounded, undefined);

  const check = reviewPacket({...baseArgs, unit: 'plan-review', earlier: [last], last, fromRef: 'abc123', headRef: 'bbb222', earlierCommitRef: 'ccc333', known: true, due: 'check', forcedFresh: false});
  assert.equal(check.bounded, 4);
  assert.equal(check.inputs[0].heading, 'Earlier review, by commit and entry');
  assert.equal(check.inputs[2].heading, 'Diff since the earlier review (abc123..bbb222)');
  assert.equal(check.inputs.some(x => x.heading === 'Review level'), false);

  const dr = reviewPacket({...baseArgs, unit: 'delivery-review', earlier: [entry(5, 'delivery-review', 'findings', 'abc123')], last: entry(5, 'delivery-review', 'findings', 'abc123'), fromRef: 'abc123', headRef: 'bbb222', known: true, due: 'findings', forcedFresh: false, criteria: '## Complete review criteria\n\nAll good', dc: {text: '# Check\n\nok'}, files: ['a.mjs'], evidence: [entry(6, 'evidence', 'pending')]});
  assert.equal(dr.bounded, 5);
  assert.ok(dr.inputs.some(x => x.heading === 'Evidence entry 6 (added since)'));
  assert.ok(dr.inputs.some(x => x.heading === 'Mechanical check'));
});

test('buildHandRecord and buildHandOutput assemble resumed, loop and waiting outputs accurately', () => {
  const role = {role: 'worker', profile: 'executor', profileWhy: 'default', provider: 'pi', providerLevel: 'host', model: 'm-exec', modelLevel: 'host', thinking: 'medium', thinkingLevel: 'host'};
  const prior = {...role, id: 'tasks-prior', workspace: 'ws-prior', ref: 'a-prior', model: 'm-old', thinking: 'low'};
  const rec = buildHandRecord({
    id: 'tasks-2', unit: 'tasks', action: 'execute', targetLabel: 'plan p1', planName: 'p1',
    got: {numbers: [1], assignment: {task: 1}}, head: 'h1', review: false,
    looped: {run: 'r1', task: 1, attempt: 1, profile: 'executor'}, who: prior, launcherKind: 'paseo',
    started: '2026-12-29T00:00:00.000Z', logFile: '/log', expected: {minutes: 20, source: 'starting figure'},
    ref: prior.ref, workspace: prior.workspace, meId: 'me', prior,
  });
  assert.equal(rec.owner, 'loop');
  assert.equal(rec.resumedFrom, 'tasks-prior');
  assert.equal(rec.model, 'm-old');
  assert.equal(rec.workspace, 'ws-prior');
  assert.equal(rec.launcher, 'paseo');
  assert.equal(roleFields(role, 'cli').launcher, 'cli');

  const out = buildHandOutput({
    id: 'tasks-2', unit: 'tasks', title: workerTitleFor('tasks', {numbers: [1]}, 'p1'),
    ref: 'a-prior', ws: {id: 'ws-prior'}, wsTitle: 'p1', who: prior, review: false,
    reopened: {ok: true}, prior, shownPacket: 'packet.md', looped: rec.loop,
    expected: {minutes: 20, source: 'starting figure'}, expectedWordsText: 'starting figure',
    wait: false, noticeSet: true, timerSet: true, record: {...rec, watcher: {ref: 'w1'}},
    timerLabel: 't1', timerId: 'hb1', firstAtClock: '00:40', hasMe: true, launcherKind: 'paseo',
  });
  assert.match(out, /resumed: the session of tasks-prior/);
  assert.match(out, /watcher: started/);
  assert.match(out, /first check: 00:40 UTC/);
  assert.match(out, /returns to the loop/);

  const waitOut = buildHandOutput({
    id: 'tasks-3', unit: 'tasks', title: 't', ref: 'a3', ws: {id: null, why: 'none'}, wsTitle: 'p1',
    who: role, review: false, shownPacket: 'p.md', expected: {minutes: 20, source: 'given'},
    expectedWordsText: 'given', wait: true, noticeSet: false, timerSet: false, record: rec,
    hasMe: false, launcherKind: 'paseo',
  });
  assert.match(waitOut, /Then: govkit hand wait tasks-3/);
  assert.equal(pickReopenTarget({unit: 'tasks', fresh: false, directed: null, isFixRound: true, reopenTask: null, numbers: [4]}), 4);
  assert.equal(pickReopenTarget({unit: 'tasks', fresh: true, directed: {n: 4}, isFixRound: true, reopenTask: 4, numbers: [4]}), null);
});

test('pure helpers cover dirtyReviewFiles, earlierReviewsOf, dispatchNotesAndTail and dispatchHeader', () => {
  assert.deepEqual(dirtyReviewFiles(' M plans/p1/change.md\n M src/a.js\n?? .govkit/x\n', 'plan-review', 'p1'), ['plans/p1/change.md']);
  assert.deepEqual(dirtyReviewFiles(' M plans/p1/change.md\n M src/a.js\n', 'delivery-review', 'p1'), ['plans/p1/change.md', 'src/a.js']);
  const hdr = pairs => pairs.map(([key, value]) => ({key, value}));
  const rev = earlierReviewsOf('plan-review', [
    {number: 1, header: hdr([['kind', 'plan-review'], ['route', 'findings'], ['reviewer', 'self']])},
    {number: 2, header: hdr([['kind', 'plan-review'], ['route', 'passed'], ['reviewer', 'independent']])},
  ]);
  assert.equal(rev.length, 1);
  assert.equal(rev[0].number, 2);
  assert.equal(dispatchNotesAndTail({unit: 'tasks', bounded: 3, hasShape: true, named: ['code-design']}).notes.length, 4);
  assert.equal(dispatchHeader({isPlanLedger: true, planName: 'p1', level: 'full', unit: 'plan-review', action: 'plan-review', date: '2026-12-29', session: 's', base: 'abc'}).plan, 'p1');
});

test('takeInMeta and decideTakeIn route moved, invalid, standalone, loop, task and draft returns', () => {
  const start = '2026-12-29T00:00:00.000Z', startMs = Date.parse(start);
  const meta = takeInMeta({
    h: {id: 'tasks-1', unit: 'tasks', why: 'old', started: start, resumedFrom: 'tasks-0'},
    s: {state: 'idle', cost: 0.25}, usage: {tokens: 10},
    times: {created: startMs - 600000, updated: startMs + 300000},
    left: {left: {'a.js': 'h1'}}, came: 'notice', ended: '2026-12-29T00:05:00.000Z',
  });
  assert.equal('why' in meta.base, false);
  assert.equal(meta.after.minutes, 5);
  assert.equal(meta.after.came, 'notice');
  assert.deepEqual(meta.after.left, {'a.js': 'h1'});

  const base = {h: {unit: 'tasks', numbers: [1], assignment: {snapshot: {}}}, raw: 'ok', resultWhy: null, standaloneInvalid: null, hasQuestion: false, live: true, deliveryMoved: false, seenWhy: null, stopWhy: null};
  assert.deepEqual(decideTakeIn({...base, h: {unit: 'plan-review'}, resultWhy: 'bad'}), {route: 'fail', why: 'bad', extra: {includeLeft: true, taken: true}});
  assert.deepEqual(receiptLines({complete: true, problems: []}, 'p1'), ['receipt: complete']);
  assert.deepEqual(decideTakeIn({...base, h: {unit: 'tasks'}, raw: null, resultWhy: 'missing'}), {route: 'fail', why: 'missing', extra: {includeLeft: true}});
  assert.deepEqual(decideTakeIn({...base, h: {unit: 'research', standalone: true}, hasQuestion: true}), {route: 'standalone'});
  assert.equal(decideTakeIn({...base, h: {unit: 'research', standalone: true}, hasQuestion: false}).route, 'fail');
  assert.deepEqual(decideTakeIn({...base, live: false}), {route: 'not-started'});
  assert.equal(decideTakeIn({...base, h: {unit: 'delivery-review'}, deliveryMoved: true}).route, 'fail');
  assert.deepEqual(decideTakeIn({...base, h: {unit: 'tasks', owner: 'loop', assignment: {}}}), {route: 'loop'});
  assert.equal(decideTakeIn({...base, h: {unit: 'tasks', numbers: [2], assignment: null}}).route, 'fail');
  assert.match(decideTakeIn({...base, stopWhy: 'protected file'}).why, /left as they are for the planner/);
  assert.deepEqual(decideTakeIn(base), {route: 'draft'});

  assert.match(standaloneReturnOutput({id: 'r-1', questionNum: 4, reportNum: 5, text: 'summary: s'}), /committed: #4, #5/);
  assert.match(loopReturnOutput({id: 't-1', h: {assignment: {task: 2}, loop: {attempt: 1}}, passed: true, text: 'summary: s'}), /Not filed: the loop runs the proof/);
  const draftOut = draftReturnOutput({
    id: 't-2', h: {action: 'execute', resumedFrom: 't-1'}, shownDraftPath: 'draft.md',
    extra: ['x.mjs'], committed: [7, 8], text: 'summary: s', filed: ['follow-up: f'],
    cost: 'cost: $0.1', receipt: {complete: false, problems: ['missing proof']}, planName: 'p1',
  });
  assert.match(draftOut, /extra files \(outside Write, kept for delivery review\): x\.mjs/);
  assert.match(draftOut, /committed: #7, #8/);
  assert.match(draftOut, /covers the whole session, the hand t-1 included/);
  assert.match(draftOut, /receipt: incomplete: missing proof/);
});

test('workerOwnership refuses takeover when the handing session is still open and allows closed/gone takeover', () => {
  const h = {id: 'tasks-1', ref: 'worker-1', session: 'owner-1'};
  assert.deepEqual(workerOwnership({h, canName: false, own: null, ownerSessionState: 'open'}), {mayAct: true, takeover: false, why: null});
  assert.equal(workerOwnership({h, canName: true, own: null, ownerSessionState: 'open'}).mayAct, false);
  assert.match(workerOwnership({h, canName: true, own: {id: 'worker-1'}, ownerSessionState: 'open'}).why, /is the worker/);
  assert.deepEqual(workerOwnership({h, canName: true, own: {id: 'owner-1'}, ownerSessionState: 'open'}), {mayAct: true, takeover: false, why: null});
  const blocked = workerOwnership({h, canName: true, own: {id: 'other-2'}, ownerSessionState: 'open'});
  assert.equal(blocked.mayAct, false);
  assert.equal(blocked.takeover, false);
  assert.match(blocked.why, /still open/);
  assert.deepEqual(workerOwnership({h, canName: true, own: {id: 'other-2'}, ownerSessionState: 'closed'}), {mayAct: true, takeover: true, why: null});
  assert.deepEqual(workerOwnership({h, canName: true, own: {id: 'other-2'}, ownerSessionState: 'gone'}), {mayAct: true, takeover: true, why: null});
  assert.deepEqual(workerOwnership({h: {...h, session: null}, canName: true, own: {id: 'other-2'}, ownerSessionState: null}), {mayAct: true, takeover: true, why: null});
});

test('decideWorkerAction handles unknown, ended, overdue and running horizons', () => {
  const now = Date.parse('2026-12-29T02:00:00.000Z');
  const h = {id: 'tasks-1', unit: 'tasks', started: '2026-12-29T01:00:00.000Z', expected: {minutes: 20}};
  const own = {mayAct: true, takeover: false, why: null};
  assert.equal(decideWorkerAction({h, s: {state: 'unknown', detail: 'down'}, ownership: own, now, firstCheckAt: h.started, timed: false, canWakeup: true, nextWakeAt: true, notified: false}).action, 'unknown');
  assert.equal(decideWorkerAction({h, s: {state: 'idle'}, ownership: {mayAct: false, takeover: false, why: 'open'}, now, firstCheckAt: h.started, timed: false, canWakeup: true, nextWakeAt: true, notified: false}).action, 'ended-shown');
  assert.deepEqual(decideWorkerAction({h, s: {state: 'idle'}, ownership: own, now, firstCheckAt: h.started, timed: true, canWakeup: true, nextWakeAt: true, notified: true}), {action: 'take-in', came: 'check'});
  assert.deepEqual(decideWorkerAction({h, s: {state: 'idle'}, ownership: own, now, firstCheckAt: h.started, timed: false, canWakeup: true, nextWakeAt: true, notified: true}), {action: 'take-in', came: 'notice'});
  assert.deepEqual(decideWorkerAction({h, s: {state: 'idle'}, ownership: {mayAct: true, takeover: true, why: null}, now, firstCheckAt: h.started, timed: false, canWakeup: true, nextWakeAt: true, notified: true}), {action: 'take-in', came: 'later'});
  assert.equal(decideWorkerAction({h, s: {state: 'running'}, ownership: own, now, firstCheckAt: '2026-12-29T00:59:00.000Z', timed: false, canWakeup: true, nextWakeAt: true, notified: false}).action, 'overdue');
  const running = decideWorkerAction({h, s: {state: 'running'}, ownership: own, now, firstCheckAt: '2026-12-29T02:10:00.000Z', timed: false, canWakeup: true, nextWakeAt: false, notified: false});
  assert.equal(running.action, 'running');
  assert.equal(running.shouldRewake, true);
});

test('formatWorkerLine and isRecentWorker cover running, ended-not-filed, unknown, failed+closed, standalone and older hidden', () => {
  const now = Date.parse('2026-12-29T12:00:00.000Z');
  const base = {id: 'tasks-1', unit: 'tasks', plan: 'p1', target: 'plan p1', ref: 'a1', model: 'm-1', started: '2026-12-29T11:50:00.000Z'};
  assert.match(formatWorkerLine({...base, state: 'running'}, {workerState: {state: 'running'}, now}), /out for 10 minutes/);
  assert.match(formatWorkerLine({...base, state: 'running'}, {workerState: {state: 'idle'}, now}), /ended \(idle\), not filed; run: govkit next p1/);
  assert.match(formatWorkerLine({...base, plan: null, state: 'running'}, {workerState: {state: 'idle'}, now}), /for standalone · ended \(idle\), not filed; run: govkit next --timed/);
  assert.match(formatWorkerLine({...base, state: 'running'}, {workerState: {state: 'unknown', detail: 'down'}, now}), /unknown: down/);
  assert.match(formatWorkerLine({...base, state: 'returned'}, {now}), /· filed ·/);
  assert.match(formatWorkerLine({...base, state: 'failed', why: 'boom', closed: true}, {now}), /failed: boom \(session closed\)/);
  assert.equal(isRecentWorker({...base, state: 'running', started: '2020-01-01T00:00:00.000Z'}, now), true);
  assert.equal(isRecentWorker({...base, state: 'returned', ended: '2020-01-01T00:00:00.000Z'}, now), false);
  assert.equal(isRecentWorker({...base, state: 'returned', ended: '2026-12-28T00:00:00.000Z'}, now), true);
});
