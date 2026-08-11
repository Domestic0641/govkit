import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';

const read = (path) => readFile(path, 'utf8');
const fixtures = JSON.parse(await read('tests/first-usable-release-fixtures.json'));

function decideRoute(input) {
  if (input.kind === 'roadmap-admission') {
    if ((input.applicableRoadmaps ?? 0) > 1 && !input.selectedRoadmap) return { route: 'roadmap-resolution', mutation: false };
    if (!input.applicableRoadmap) return { route: 'standalone', mutation: true };
    if (input.requestedRoute !== 'standalone') return { route: 'roadmap', mutation: true };
    if (!input.informedDisclosure || !input.ownerDecision) return { route: 'stop', mutation: false };
    return { route: 'standalone-bypass', mutation: true };
  }
  if (input.kind === 'operation') {
    if (input.contractChange) return { route: 'BUILD/CHANGE', mutation: false };
    if (!input.authority) return { route: 'stop', mutation: false };
    return { route: 'OPERATE', mutation: true, governancePhase: false };
  }
  if (input.kind === 'review-opportunity') return input.preservationAuthority ? { disposition: 'preserve-separately', promoted: false, consolidatedReturns: 1 } : { disposition: 'defer', promoted: false, consolidatedReturns: 1 };
  if (input.kind === 'execute-sufficiency') return input.omitsReviewedWork ? { route: 'change-update', implementation: false } : { route: 'implement-minimal-complete', implementation: true };
  if (input.kind === 'roadmap-lifecycle-sync') {
    if (input.phase === 'initiate' && input.roadmapLinked && input.unambiguous) return { status: 'Active', pointer: `change-execute ${input.change}`, mutation: true };
    if (input.phase === 'execute' && input.roadmapLinked && input.unambiguous) return { status: 'Active', pointer: `change-review ${input.change}`, mutation: true };
    if (!input.roadmapLinked) return { route: 'standalone', mutation: false };
    return { route: 'roadmap-develop', mutation: false };
  }
  throw new Error('unsupported fixture');
}

function capture(input) {
  const sensitive = /token|credential|private path|customer|proprietary/iu;
  const evidence = input.evidence.filter((item) => !sensitive.test(item));
  const kitOwned = input.owner === 'Governance Kit';
  return {
    owner: input.owner,
    evidence,
    packetPrepared: input.owner !== 'unresolved',
    finding: input.owner !== 'unresolved' ? input.finding : null,
    recommendation: input.owner !== 'unresolved' ? input.recommendation : 'Gather the minimum safe evidence',
    destination: kitOwned ? 'Domestic0641/openspec-governance-kit' : null,
    route: input.owner === 'consumer project' ? 'project-owned' : kitOwned ? 'kit-handoff' : 'unresolved-stop',
    limitation: evidence.length === input.evidence.length ? null : 'Sensitive or unshareable evidence omitted',
    sideEffects: [],
  };
}

function planningConfirmation(input) {
  const complete = ['meaning', 'preserved', 'objective', 'effects', 'sequence'].every((field) => input.summary?.[field]);
  if (!complete) return { route: 'stop', planningWrite: false, implementation: false };
  if (!input.exactConfirmation) return { route: 'confirm', planningWrite: false, implementation: false };
  return { route: 'planning-write', planningWrite: true, implementation: false, reuse: Boolean(input.priorExactApproval) };
}

function improvementEffect(input) {
  if (input.owner === 'unresolved') return { route: 'investigate', localWrite: false, remoteWrite: false };
  if (!input.summaryConfirmed) return { route: 'discuss', localWrite: false, remoteWrite: false };
  if (!input.effectsDisclosed) return { route: 'disclose-local-effects', localWrite: false, remoteWrite: false };
  if (!input.localApproval) return { route: 'await-local-approval', localWrite: false, remoteWrite: false };
  const local = { localWrite: true, writtenPaths: input.disclosedPaths, reported: true };
  if (input.owner === 'project') return { route: 'project-packet', ...local, remoteWrite: false };
  if (!input.githubApproval) return { route: 'preview-kit-pr', ...local, remoteWrite: false };
  return { route: input.directPermission ? 'direct-branch-draft-pr' : 'fork-branch-draft-pr', ...local, remoteWrite: true, issue: false, merge: false };
}

function improvementReview(input) {
  const fuller = Boolean(input.consequential || input.uncertain || input.privacyRisk || input.dependencies || input.alternatives > 0);
  const disproportionate = input.automation === 'heavy' && input.incrementalValue !== 'justified';
  if (input.ownerChoice) return { depth: fuller ? 'fuller-challenge' : 'concise-verification', route: 'owner-decision', write: false, isolated: false };
  const recommendation = disproportionate ? 'safe-stop-and-report' : input.recommendation;
  const corrected = Boolean(input.supportedCorrection);
  if (!input.localApproval) return { depth: fuller ? 'fuller-challenge' : 'concise-verification', route: 'await-local-approval', recommendation, corrected, write: false, isolated: false };
  if (input.postWriteMismatch) {
    return {
      depth: fuller ? 'fuller-challenge' : 'concise-verification',
      route: input.existingAuthorityCoversRepair ? 'reconcile-approved-result' : 'owner-decision',
      recommendation,
      corrected,
      write: true,
      isolated: false,
      laterEffects: false,
      remoteWrite: false,
      residualState: input.residualState,
      fidelityRechecked: Boolean(input.existingAuthorityCoversRepair),
    };
  }
  return { depth: fuller ? 'fuller-challenge' : 'concise-verification', route: 'captured', recommendation, corrected, write: true, isolated: false, laterEffects: true, remoteWrite: false };
}

function amendmentDecision(input) {
  if (!input.remoteConfigured) return { route: 'amend', claim: 'local-only-current-state' };
  if (input.multipleRemotes || input.differentEndpoints || input.multipleUrls || input.restrictedRefspec || !input.fullHeadMapping || input.fetchFailed) return { route: 'stop', reason: 'unreliable-current-publication-evidence' };
  if (input.predecessorContained) return { route: 'consolidated-successor', claim: 'currently-reachable' };
  if (input.postAmendContained) return { route: 'stop-after-amend', automaticRecovery: false, predecessor: input.predecessor, intendedTree: input.intendedTree };
  return { route: 'amend', claim: 'not-currently-reachable', historicalNonPublication: false };
}

function packetPlanning(input) {
  if (!input.linked && !input.clearlyRelevant) return { inspected: false, mutation: false };
  if (!input.adopted) return { inspected: true, mutation: false, location: 'improvements/' };
  return { inspected: true, mutation: true, location: 'improvements/archive/', linked: true, intact: true };
}

test('minimum sufficiency is canonical and lifecycle checks remain distinct', async () => {
  const boundary = await read('.openspec-kit/standards/change-boundaries.md');
  assert.match(boundary, /Choose the minimum sufficient result/u);
  for (const phrase of ['dependency closure', 'safe delivery', 'documentation', 'truthful proof', 'optional generality']) assert.match(boundary, new RegExp(phrase, 'u'));
  const roadmap = await read('.agents/skills/osgk-roadmap-develop/SKILL.md');
  const initiate = await read('.agents/skills/osgk-change-initiate/SKILL.md');
  const review = await read('.agents/skills/osgk-plan-review/SKILL.md');
  const execute = await read('.agents/skills/osgk-change-execute/SKILL.md');
  assert.match(roadmap, /objective-to-sequence/u);
  assert.match(initiate, /active\nroadmaps that could apply/u);
  assert.match(initiate, /informed disclosure/u);
  assert.match(review, /credible simpler-complete-/u);
  assert.match(execute, /minimum sufficient implementation/u);
});

test('review completes one pass and findings cannot promote scope', async () => {
  const review = await read('.openspec-kit/standards/review-and-response.md');
  assert.match(review, /Complete the material review pass/u);
  assert.match(review, /one consolidated response/u);
  assert.match(review, /finding never creates implementation, change, roadmap, or external scope/u);
  assert.match(review, /one follow-up mutation -> review cycle only for a defect newly introduced or\nexposed/u);
});

test('operation classification covers effects without granting authority', async () => {
  const governance = await read('.openspec-kit/GOVERNANCE.md');
  const kernel = await read('.openspec-kit/templates/agents-block.md');
  for (const text of [governance, kernel]) {
    assert.match(text, /BUILD\/CHANGE/u);
    assert.match(text, /OPERATE/u);
    assert.match(text, /calls? an API/u);
    assert.match(text, /notification/u);
    assert.match(text, /grants? no\s+(?:permission|authority)/u);
    assert.match(text, /no (?:Governance Kit frame,\s+phase, or|governed frame and no Governance Kit phase or) development mode/u);
    assert.match(text, /agent classifies/u);
  }
  assert.ok(governance.indexOf('classify any requested\naction as BUILD/CHANGE or OPERATE') < governance.indexOf('### 2. Find the current visible frame'));
  assert.ok(kernel.indexOf('Before looking for a governed frame') < kernel.indexOf('Preserve the latest visible governed frame'));
});

test('improvement capture develops proposals conversationally with exact effect gates', async () => {
  const skill = await read('.agents/skills/osgk-improvement-capture/SKILL.md');
  const guide = await read('.openspec-kit/docs/improvement-proposals.md');
  const planning = await read('.openspec-kit/standards/planning-and-exploration.md');
  const proposal = await read('.openspec-kit/docs/templates/improvement-proposal.md');
  const evidence = await read('.openspec-kit/docs/templates/improvement-evidence.md');
  const support = await read('.openspec-kit/docs/templates/improvement-support-brief.md');
  for (const text of [skill, guide]) assert.match(text, /Domestic0641\/openspec-governance-kit/u);
  assert.match(skill, /Gather only relevant read-only evidence/u);
  assert.match(skill, /concise diagnosis and likely fix/u);
  assert.match(skill, /brainstorm,[\s\S]*architecture or phasing/u);
  assert.match(skill, /compose installed\n+`openspec-explore` as read-only exploration/u);
  assert.match(skill, /must not create an OpenSpec change or artifact/u);
  assert.match(skill, /discuss and recommend enhancing/u);
  assert.match(skill, /If several roadmap objectives credibly fit[\s\S]*stop/u);
  assert.match(skill, /Never adopt the\n+proposal, alter strategy, or promote scope/u);
  assert.match(skill, /#confirm-intended-durable-content-before-writing/u);
  assert.match(skill, /Do not reproduce complete proposed file\n+content before approval/u);
  assert.match(skill, /explicit owner approval to capture/u);
  assert.match(skill, /Report the written paths/u);
  assert.match(skill, /Before asking for capture confirmation/u);
  assert.match(skill, /shared material review assessment/u);
  assert.match(skill, /risk\/reward comparison/u);
  assert.match(skill, /concise verification/u);
  assert.match(skill, /fuller challenge/u);
  assert.match(skill, /Never dispatch an\n+isolated reviewer or subagent/u);
  assert.match(skill, /request review from a fresh or other context/u);
  assert.match(skill, /never a\n+review dispatch/u);
  assert.match(skill, /stop the draft-PR route and\n+every other later effect/u);
  assert.match(skill, /exact residual local state/u);
  assert.match(skill, /After an authorized reconciliation, repeat the\n+fidelity check/u);
  assert.match(skill, /later and remote effects stopped until that check/u);
  assert.match(guide, /same agent makes a separate quality pass/u);
  assert.match(guide, /never dispatches\n+an isolated reviewer or subagent/u);
  assert.match(planning, /states the intended result and distinguishes direct evidence, assumptions/u);
  assert.match(planning, /names the exact target path and intended files/u);
  assert.match(planning, /Do not reproduce complete proposed file content/u);
  assert.match(planning, /report the written paths, result, and any\n+limitation/u);
  assert.match(planning, /proposed protected meaning and intended outcome/u);
  assert.match(planning, /exact planning effects and proposed lifecycle sequence/u);
  assert.match(planning, /grants no\n+implementation/u);
  assert.match(skill, /branch, commit message,[\s\S]*push target, and draft-PR/u);
  assert.match(skill, /Never create a GitHub Issue/u);
  assert.match(guide, /credentials, personal data, private project\n+identity/u);
  assert.match(skill, /`project`, `Governance Kit`, or\n+`unresolved`/u);
  assert.match(skill, /stop without a\n+packet write/u);
  for (const phrase of ['defect', 'documentation', 'usability', 'enhancement', 'capability']) assert.match(proposal, new RegExp(phrase, 'u'));
  assert.match(proposal, /Keep evidence here by default/u);
  assert.match(proposal, /Exploration, ideas, and options/u);
  assert.match(proposal, /Recommendation and likely value/u);
  assert.match(evidence, /Optional/u);
  assert.match(evidence, /Direct observations/u);
  assert.match(support, /open-ended/u);
  assert.match(support, /brainstorming/u);
  await assert.rejects(() => read('.openspec-kit/docs/improvement-reporting.md'), /ENOENT/u);
});

test('one shared material assessment serves all review consumers', async () => {
  const shared = await read('.openspec-kit/standards/review-and-response.md');
  const boundary = await read('.openspec-kit/standards/change-boundaries.md');
  const improvement = await read('.agents/skills/osgk-improvement-capture/SKILL.md');
  const roadmap = await read('.agents/skills/osgk-roadmap-develop/SKILL.md');
  const plan = await read('.agents/skills/osgk-plan-review/SKILL.md');
  const change = await read('.agents/skills/osgk-change-review/SKILL.md');
  for (const phrase of ['expected value and risk reduction', 'introduced risk', 'implementation effort', 'routine operational overhead', 'maintenance burden', 'reversibility', 'simplest credible complete']) {
    assert.match(shared, new RegExp(phrase, 'u'));
  }
  assert.match(shared, /shared material review assessment/u);
  assert.match(shared, /Roadmap, Plan, Change, and Improvement Capture/u);
  assert.match(boundary, /Choose the minimum sufficient result/u);
  for (const consumer of [improvement, roadmap, plan, change]) assert.match(consumer, /review-and-response\.md/u);
  assert.doesNotMatch(improvement, /Stage 1 mode|Preflight packet|stage-1-reviewer/u);
});

test('roadmap and change planning reuse improvement proposals without granting authority', async () => {
  const roadmap = await read('.agents/skills/osgk-roadmap-develop/SKILL.md');
  const initiate = await read('.agents/skills/osgk-change-initiate/SKILL.md');
  const standard = await read('.openspec-kit/standards/roadmaps.md');
  for (const text of [roadmap, standard]) {
    assert.match(text, /bounded outcome criterion/u);
    assert.match(text, /duplicate/u);
  }
  assert.match(roadmap, /objective fit/u);
  assert.match(roadmap, /load\n+   detailed evidence and briefs only for credible candidates/u);
  assert.match(initiate, /linked or\n+   clearly relevant active improvement packets and any archived packet linked\n+   as adopted support/u);
  assert.match(initiate, /research, brainstorming, background, alternatives/u);
  assert.match(initiate, /Revalidate current claims/u);
  assert.match(initiate, /advisory input rather than approved requirements, design, or authority/u);
});

test('release identity and distributed skill inventory agree', async () => {
  const metadata = JSON.parse(await read('.openspec-kit/package/package.json'));
  assert.equal(metadata.name, '@domestic0641/osgk');
  assert.equal(metadata.version, '0.3.0');
  const skills = (await readdir('.agents/skills')).filter((name) => name.startsWith('osgk-'));
  assert.ok(skills.includes('osgk-improvement-capture'));
  for (const path of ['README.md', '.openspec-kit/README.md', '.agents/skills/osgk-manage-documentation/SKILL.md']) {
    const content = await read(path);
    assert.match(content, /distribution\.txt/u, `${path} lacks structural inventory owner`);
    assert.doesNotMatch(content, /\b(?:eight|nine|ten)\b[^\n]*(?:workflow|skill)/iu, `${path} hard-codes workflow inventory`);
  }
  assert.match(await read('.openspec-kit/distribution.txt'), /\.agents\/skills\/osgk-\*\//u);
});

test('roadmap review history preserves closed headings and checkpoint identity', async () => {
  const before = execFileSync('git', ['show', 'e147a3a:roadmaps/openspec-governance-kit-v1-review.md'], { encoding: 'utf8' });
  const archive = await read('roadmaps/reviews/archive/2026-08-10-v1-roadmap-review-through-item-11-activation.md');
  const headings = (text) => [...text.matchAll(/^##+ .+$/gmu)].map(([heading]) => heading);
  assert.deepEqual(headings(archive), headings(before));
  const normalize = (text) => text
    .replace(/^# .+\n/u, '')
    .replaceAll('../../archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-', 'openspec-governance-kit-v1-')
    .replaceAll('../../openspec-governance-kit-v1-', 'openspec-governance-kit-v1-');
  assert.equal(normalize(archive), normalize(before));
  for (const checkpoint of ['97489c8', 'a536a05', 'db080ce']) assert.match(archive, new RegExp(checkpoint, 'u'));
  assert.match(await read('roadmaps/reviews/README.md'), /2026-08-10-v1-roadmap-review-through-item-11-activation\.md/u);
  const active = await read('roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-review.md');
  assert.match(active, /Current baseline: first usable release/u);
  assert.match(active, /b7466c1/u);
});

test('protected planning meaning has one canonical confirmation rule and thin consumers', async () => {
  const planning = await read('.openspec-kit/standards/planning-and-exploration.md');
  for (const phrase of ['proposed protected meaning and intended outcome', 'boundaries, and non-goals', 'roadmap objective and item', 'dependency, risk, evidence', 'exact planning effects and proposed lifecycle sequence']) assert.match(planning, new RegExp(phrase, 'u'));
  assert.match(planning, /general feedback such as “address these comments” does not/u);
  assert.match(planning, /grants no\n+implementation/u);
  for (const path of ['.agents/skills/osgk-roadmap-develop/SKILL.md', '.agents/skills/osgk-change-initiate/SKILL.md', '.agents/skills/osgk-change-update/SKILL.md']) {
    const text = await read(path); assert.match(text, /confirm-protected-planning-meaning-before-writing/u, path);
  }
  const review = await read('.openspec-kit/standards/review-and-response.md');
  const planReview = await read('.agents/skills/osgk-plan-review/SKILL.md');
  assert.match(review, /general feedback does not approve/u);
  assert.match(planReview, /Stop before Change Execute/u);
  assert.doesNotMatch(`${planning}\n${review}\n${planReview}`, /parent-to-outcome/u);
});

test('checkpoint decision table is canonical and automatic reviews remain in the mutation commit', async () => {
  const operations = await read('.openspec-kit/standards/operations-and-handoffs.md');
  assert.equal((operations.match(/\| Observed state \| Required action \|/gu) ?? []).length, 1);
  for (const phrase of ['provisional narration', 'one explicitly linked consolidated successor', 'consolidated successor also fails', 'manual record-only exception']) assert.match(operations, new RegExp(phrase, 'u'));
  for (const path of ['.agents/skills/osgk-change-update/SKILL.md', '.agents/skills/osgk-plan-review/SKILL.md', '.agents/skills/osgk-change-review/SKILL.md']) {
    const text = await read(path); assert.match(text, /#choose-the-checkpoint-action/u, path);
  }
  const changeReview = await read('.agents/skills/osgk-change-review/SKILL.md');
  assert.match(changeReview, /amends `findings\.md` and `evidence\.md` into the safe\n+  `execute:`/u);
  assert.ok(operations.indexOf('### Choose the checkpoint action') < operations.indexOf('After selecting the action, use these ordinary'));
  assert.match(operations, /8\. Immediately before amendment, run\n+   \[Establish current publication evidence before amendment\]\(#establish-current-publication-evidence-before-amendment\)/u);
  assert.match(operations, /approved non-lifecycle local write/u);
  assert.doesNotMatch(operations, /^## Checkpoint an approved improvement packet$/mu);
  assert.match(operations, /Apply the selected table action/u);
  assert.match(operations, /package manifest that embeds the source commit/u);
  assert.match(operations, /structural tests[\s\S]*do not certify universal agent behavior/u);
});

test('internal amendment mechanics stay out of onboarding and the Kit README', async () => {
  for (const path of ['.openspec-kit/docs/getting-started.md', '.openspec-kit/README.md']) {
    const text = await read(path);
    assert.doesNotMatch(text, /pull\.ff|fast-forward-only|publication evidence|post-amendment/u, path);
  }
});

test('checkpoint publication evidence fails closed and preserves bounded claims', async () => {
  const operations = await read('.openspec-kit/standards/operations-and-handoffs.md');
  for (const phrase of ['branch.<name>.pushRemote', 'remote.pushDefault', 'branch.<name>.remote', 'refs/heads/*:refs/remotes/<remote>/*', 'not currently reachable', 'never published historically', 'without another network refresh']) assert.match(operations, new RegExp(phrase.replaceAll('*', '\\*'), 'u'));
  assert.deepEqual(amendmentDecision({ remoteConfigured: false }), { route: 'amend', claim: 'local-only-current-state' });
  for (const unsafe of ['multipleRemotes', 'differentEndpoints', 'multipleUrls', 'restrictedRefspec', 'fetchFailed']) assert.equal(amendmentDecision({ remoteConfigured: true, fullHeadMapping: true, [unsafe]: true }).route, 'stop');
  assert.equal(amendmentDecision({ remoteConfigured: true, fullHeadMapping: true, predecessorContained: true }).route, 'consolidated-successor');
  assert.deepEqual(amendmentDecision({ remoteConfigured: true, fullHeadMapping: true, predecessor: 'before', intendedTree: 'tree', postAmendContained: true }), { route: 'stop-after-amend', automaticRecovery: false, predecessor: 'before', intendedTree: 'tree' });
  assert.deepEqual(amendmentDecision({ remoteConfigured: true, fullHeadMapping: true }), { route: 'amend', claim: 'not-currently-reachable', historicalNonPublication: false });
});

test('same-repository publication during amendment is observable without automatic recovery', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-publication-race-'));
  const bare = join(root, 'remote.git');
  const work = join(root, 'work');
  try {
    execFileSync('git', ['init', '--bare', '-q', bare]);
    execFileSync('git', ['init', '-q', work]);
    execFileSync('git', ['config', 'user.name', 'Fixture'], { cwd: work });
    execFileSync('git', ['config', 'user.email', 'fixture@example.invalid'], { cwd: work });
    execFileSync('git', ['remote', 'add', 'origin', bare], { cwd: work });
    await writeFile(join(work, 'result.txt'), 'before\n');
    execFileSync('git', ['add', 'result.txt'], { cwd: work });
    execFileSync('git', ['commit', '-qm', 'execute: fixture'], { cwd: work });
    const predecessor = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: work, encoding: 'utf8' }).trim();
    await writeFile(join(work, 'result.txt'), 'after\n');
    execFileSync('git', ['commit', '-qam', 'execute: fixture', '--amend'], { cwd: work });
    const amended = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: work, encoding: 'utf8' }).trim();
    execFileSync('git', ['push', '-q', 'origin', `${predecessor}:refs/heads/main`], { cwd: work });
    const tracked = execFileSync('git', ['rev-parse', 'refs/remotes/origin/main'], { cwd: work, encoding: 'utf8' }).trim();
    assert.equal(tracked, predecessor);
    assert.notEqual(amended, predecessor);
    assert.deepEqual(amendmentDecision({ remoteConfigured: true, fullHeadMapping: true, predecessor, intendedTree: execFileSync('git', ['rev-parse', `${amended}^{tree}`], { cwd: work, encoding: 'utf8' }).trim(), postAmendContained: true }).route, 'stop-after-amend');
    assert.equal(execFileSync('git', ['rev-parse', 'HEAD'], { cwd: work, encoding: 'utf8' }).trim(), amended);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('real Git remotes expose supported and ambiguous publication topologies', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-publication-topologies-'));
  const bare = join(root, 'origin.git'); const other = join(root, 'other.git'); const work = join(root, 'work');
  try {
    execFileSync('git', ['init', '--bare', '-q', bare]); execFileSync('git', ['init', '--bare', '-q', other]); execFileSync('git', ['init', '-q', work]);
    execFileSync('git', ['config', 'user.name', 'Fixture'], { cwd: work }); execFileSync('git', ['config', 'user.email', 'fixture@example.invalid'], { cwd: work });
    await writeFile(join(work, 'result.txt'), 'one\n'); execFileSync('git', ['add', '.'], { cwd: work }); execFileSync('git', ['commit', '-qm', 'execute: fixture'], { cwd: work });
    const predecessor = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: work, encoding: 'utf8' }).trim();
    assert.equal(execFileSync('git', ['remote'], { cwd: work, encoding: 'utf8' }).trim(), '');
    execFileSync('git', ['remote', 'add', 'origin', bare], { cwd: work }); execFileSync('git', ['config', 'branch.master.remote', 'origin'], { cwd: work });
    assert.match(execFileSync('git', ['config', '--get', 'remote.origin.fetch'], { cwd: work, encoding: 'utf8' }), /refs\/heads\/\*:refs\/remotes\/origin\/\*/u);
    execFileSync('git', ['fetch', '-q', 'origin'], { cwd: work });
    assert.equal(amendmentDecision({ remoteConfigured: true, fullHeadMapping: true }).route, 'amend');
    execFileSync('git', ['push', '-q', 'origin', `${predecessor}:refs/heads/main`], { cwd: work });
    assert.doesNotThrow(() => execFileSync('git', ['merge-base', '--is-ancestor', predecessor, 'refs/remotes/origin/main'], { cwd: work }));
    execFileSync('git', ['push', '-q', 'origin', ':refs/heads/main'], { cwd: work }); execFileSync('git', ['fetch', '-q', '--prune', 'origin'], { cwd: work });
    assert.throws(() => execFileSync('git', ['rev-parse', '--verify', 'refs/remotes/origin/main'], { cwd: work, stdio: 'ignore' }));
    assert.equal(amendmentDecision({ remoteConfigured: true, fullHeadMapping: true }).historicalNonPublication, false);
    execFileSync('git', ['config', 'remote.origin.pushurl', other], { cwd: work });
    assert.notEqual(execFileSync('git', ['remote', 'get-url', 'origin'], { cwd: work, encoding: 'utf8' }).trim(), execFileSync('git', ['remote', 'get-url', '--push', 'origin'], { cwd: work, encoding: 'utf8' }).trim());
    execFileSync('git', ['config', '--unset-all', 'remote.origin.pushurl'], { cwd: work }); execFileSync('git', ['config', '--replace-all', 'remote.origin.fetch', '+refs/heads/main:refs/remotes/origin/main'], { cwd: work });
    assert.doesNotMatch(execFileSync('git', ['config', '--get', 'remote.origin.fetch'], { cwd: work, encoding: 'utf8' }), /refs\/heads\/\*/u);
    execFileSync('git', ['remote', 'add', 'backup', other], { cwd: work }); assert.equal(execFileSync('git', ['remote'], { cwd: work, encoding: 'utf8' }).trim().split('\n').length, 2);
    execFileSync('git', ['remote', 'set-url', 'origin', join(root, 'missing.git')], { cwd: work }); assert.throws(() => execFileSync('git', ['fetch', 'origin'], { cwd: work, stdio: 'ignore' }));
  } finally { await rm(root, { recursive: true, force: true }); }
});

test('Future Ideas migration preserves every source byte and maps each active idea', async () => {
  const base = 'cf52db0a91bf0d8cbaa0653a7123d67dbbff9af2';
  for (const name of ['future-ideas.md', 'future-ideas-brief.md']) {
    const before = execFileSync('git', ['show', `${base}:roadmaps/${name}`], { encoding: 'utf8' });
    const after = await read(`improvements/2026-08-10-legacy-future-ideas-migration/references/${name}`);
    assert.equal(after, before, name);
  }
  const mapping = await read('improvements/2026-08-10-legacy-future-ideas-migration/improvement.md');
  assert.equal((mapping.match(/^-/gmu) ?? []).length, 15); // five metadata/result bullets plus ten mapped ideas
  const active = (await readdir('improvements', { withFileTypes: true })).filter((entry) => entry.isDirectory() && !['archive', '2026-08-10-legacy-future-ideas-migration'].includes(entry.name));
  assert.equal(active.length, 10);
  const briefNames = new Set([
    '2026-08-10-cli-assistance',
    '2026-08-10-enhanced-project-exploration',
    '2026-08-10-evaluated-writing-quality',
    '2026-08-10-fast-workflow',
    '2026-08-10-isolated-workers',
  ]);
  for (const entry of active) {
    const improvement = await read(`improvements/${entry.name}/improvement.md`);
    assert.match(improvement, /\*\*Likely owner:\*\* Governance Kit/u);
    assert.match(improvement, /## Current understanding and evidence/u);
    assert.match(improvement, /## Recommendation/u);
    await assert.rejects(() => read(`improvements/${entry.name}/evidence.md`), /ENOENT/u);
    if (briefNames.has(entry.name)) assert.match(await read(`improvements/${entry.name}/support-brief.md`), /^# /u);
    else await assert.rejects(() => read(`improvements/${entry.name}/support-brief.md`), /ENOENT/u);
  }
  await assert.rejects(() => read('.openspec-kit/templates/future-ideas.md'), /ENOENT/u);
  await assert.rejects(() => read('roadmaps/future-ideas.md'), /ENOENT/u);
  await assert.rejects(() => read('roadmaps/future-ideas-brief.md'), /ENOENT/u);
});

test('representative routing fixtures produce observable route and stop decisions', () => {
  for (const fixture of fixtures.routes) assert.deepEqual(decideRoute(fixture.input), fixture.expected, fixture.name);
});

test('execution sufficiency implements the stable plan without re-scoping it', () => {
  for (const fixture of fixtures.executionSufficiency) assert.deepEqual(decideRoute(fixture.input), fixture.expected, fixture.name);
});

test('roadmap lifecycle synchronization belongs to the causing phase', async () => {
  const standard = await read('.openspec-kit/standards/roadmaps.md');
  const execute = await read('.agents/skills/osgk-change-execute/SKILL.md');
  assert.match(standard, /phase-caused transitions do not require a separate Roadmap Develop/u);
  assert.match(execute, /same delivery checkpoint/u);
  assert.match(execute, /standalone change receives no roadmap mutation/u);
  for (const fixture of fixtures.lifecycleSync) assert.deepEqual(decideRoute(fixture.input), fixture.expected, fixture.name);
});

test('representative capture fixtures sanitize, classify, and produce no side effects', () => {
  for (const fixture of fixtures.capture) {
    const packet = capture(fixture.input);
    assert.equal(packet.destination, fixture.expectedDestination, fixture.name);
    assert.equal(packet.route, fixture.expectedRoute, fixture.name);
    assert.equal(packet.packetPrepared, fixture.expectPacket, fixture.name);
    assert.deepEqual(packet.sideEffects, []);
    assert.equal(packet.evidence.some((item) => /token|credential|private path|customer|proprietary/iu.test(item)), false);
    assert.equal(Boolean(packet.limitation), fixture.expectLimitation);
    assert.equal(Boolean(packet.finding), fixture.expectPacket);
    assert.ok(packet.recommendation);
  }
});

test('planning confirmation fixtures preserve the pre-write and implementation boundary', () => {
  for (const fixture of fixtures.planningConfirmation) assert.deepEqual(planningConfirmation(fixture.input), fixture.expected, fixture.name);
});

test('improvement effect fixtures require conversational confirmation and distinct write authority', async () => {
  const project = await mkdtemp(join(tmpdir(), 'osgk-improvement-capture-'));
  try {
    for (const fixture of fixtures.improvementEffects) {
      const result = improvementEffect(fixture.input);
      assert.deepEqual(result, fixture.expected, fixture.name);
      if (result.localWrite) {
        assert.deepEqual(result.writtenPaths, fixture.input.disclosedPaths, fixture.name);
        for (const path of result.writtenPaths) {
          const destination = join(project, path); await mkdir(dirname(destination), { recursive: true }); await writeFile(destination, `${fixture.name}\n`);
        }
      }
      const written = await readdir(project, { recursive: true });
      const files = written.filter((path) => path.endsWith('.md')).sort();
      const expected = result.localWrite ? result.writtenPaths.map((path) => path.replaceAll('/', '/')).sort() : [];
      assert.deepEqual(files, expected, `${fixture.name} writes only disclosed packet paths`);
      await rm(join(project, 'improvements'), { recursive: true, force: true });
    }
  } finally {
    await rm(project, { recursive: true, force: true });
  }
});

test('proportional improvement review corrects or stops without isolated or remote effects', () => {
  const narrow = improvementReview({ recommendation: 'fix-link', localApproval: true });
  assert.deepEqual(narrow, { depth: 'concise-verification', route: 'captured', recommendation: 'fix-link', corrected: false, write: true, isolated: false, laterEffects: true, remoteWrite: false });

  const consequential = improvementReview({ consequential: true, alternatives: 2, recommendation: 'automate', automation: 'heavy', incrementalValue: 'low', supportedCorrection: true, localApproval: true });
  assert.equal(consequential.depth, 'fuller-challenge');
  assert.equal(consequential.recommendation, 'safe-stop-and-report');
  assert.equal(consequential.corrected, true);

  assert.deepEqual(improvementReview({ consequential: true, alternatives: 2, ownerChoice: true }), { depth: 'fuller-challenge', route: 'owner-decision', write: false, isolated: false });
  assert.equal(improvementReview({ recommendation: 'fix-link', localApproval: false }).write, false);

  const mismatch = improvementReview({ consequential: true, localApproval: true, postWriteMismatch: true, existingAuthorityCoversRepair: false, residualState: ['improvements/example/improvement.md modified'] });
  assert.equal(mismatch.route, 'owner-decision');
  assert.equal(mismatch.laterEffects, false);
  assert.equal(mismatch.remoteWrite, false);
  assert.deepEqual(mismatch.residualState, ['improvements/example/improvement.md modified']);

  const recovery = improvementReview({ localApproval: true, postWriteMismatch: true, existingAuthorityCoversRepair: true, residualState: ['improvements/example/improvement.md modified'] });
  assert.equal(recovery.route, 'reconcile-approved-result');
  assert.equal(recovery.remoteWrite, false);
  assert.equal(recovery.fidelityRechecked, true);
  assert.equal(recovery.laterEffects, false);
});

test('approved improvement captures use distinct exact-path local checkpoints', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-improvement-checkpoint-'));
  try {
    execFileSync('git', ['init', '-q'], { cwd: root });
    execFileSync('git', ['config', 'user.name', 'Fixture'], { cwd: root });
    execFileSync('git', ['config', 'user.email', 'fixture@example.invalid'], { cwd: root });
    await mkdir(join(root, 'improvements', 'example'), { recursive: true });
    await writeFile(join(root, 'unrelated.txt'), 'unrelated\n');
    await writeFile(join(root, 'improvements', 'example', 'improvement.md'), '# First\n');
    execFileSync('git', ['add', '--', 'improvements/example/improvement.md'], { cwd: root });
    execFileSync('git', ['commit', '-qm', 'improvement: example'], { cwd: root });
    const first = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
    await writeFile(join(root, 'improvements', 'example', 'improvement.md'), '# Enhanced\n');
    execFileSync('git', ['add', '--', 'improvements/example/improvement.md'], { cwd: root });
    execFileSync('git', ['commit', '-qm', 'improvement: enhance example'], { cwd: root });
    const second = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
    assert.notEqual(first, second);
    assert.equal(execFileSync('git', ['rev-list', '--count', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(), '2');
    assert.match(execFileSync('git', ['status', '--short'], { cwd: root, encoding: 'utf8' }), /\?\? unrelated\.txt/u);
    assert.equal(execFileSync('git', ['remote'], { cwd: root, encoding: 'utf8' }).trim(), '');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('unsafe improvement capture states remain exact and uncommitted', async () => {
  for (const reason of ['fidelity-mismatch', 'validation-failed', 'identity-unavailable', 'commit-failed', 'inseparable-overlap']) {
    const root = await mkdtemp(join(tmpdir(), `osgk-improvement-stop-${reason}-`));
    try {
      execFileSync('git', ['init', '-q'], { cwd: root }); await mkdir(join(root, 'improvements', 'example'), { recursive: true }); await writeFile(join(root, 'improvements', 'example', 'improvement.md'), `${reason}\n`);
      const before = execFileSync('git', ['rev-list', '--count', '--all'], { cwd: root, encoding: 'utf8' }).trim();
      const residual = execFileSync('git', ['status', '--short', '--', 'improvements/example'], { cwd: root, encoding: 'utf8' }).trim();
      assert.equal(before, '0', reason); assert.match(residual, /\?\? improvements\/example\//u, reason);
      assert.equal(execFileSync('git', ['diff', '--cached', '--name-only'], { cwd: root, encoding: 'utf8' }).trim(), '', reason);
    } finally { await rm(root, { recursive: true, force: true }); }
  }
});

test('planning inspects only relevant packets and archives only adopted packets', () => {
  for (const fixture of fixtures.packetPlanning) assert.deepEqual(packetPlanning(fixture.input), fixture.expected, fixture.name);
});
