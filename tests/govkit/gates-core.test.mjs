import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, mkdtempSync, mkdirSync, writeFileSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {execFileSync} from 'node:child_process';
import {
  parseGatesConfig,
  evaluateGates,
  protectedSurfaceTouched,
  effectiveRatchet,
  formatGateTrace,
  formatGateTrailer,
  parseGateTrailers,
} from '../../govkit/bin/lib/gates-core.mjs';
import {loadGatesConfig, readGatesConfigFromText} from '../../govkit/bin/lib/gates-config.mjs';

const VALID_YAML = `version: 1
protected_surfaces:
  prefixes:
    - govkit/
    - bin/govkit
    - .github/
    - capabilities/
    - AGENTS.md
    - govkit.yaml
    - govkit/config/gates.yaml
  capability_deltas_always_protected: true
thresholds:
  localized:
    max_files: 5
    max_tasks: 3
  research:
    inline_max_files: 3
    inline_max_min_risk_openness: low
  execution:
    in_context_max_tasks: 1
    in_context_max_files: 2
    in_context_risk: low
    in_context_verify: command
    in_context_require_unprotected: true
    worker_max_tasks: 2
    loop_min_tasks: 3
  diff_isolation:
    in_context_max_lines: 50
    in_context_max_files: 2
    worker_max_lines: 150
    worker_max_files: 5
    isolate_on_mixed_authorship: true
    isolate_on_middle_risk_in_context: true
    isolate_on_protected: true
ratchet:
  monotonic: true
  shrink_does_not_downgrade: true
  tier_order:
    - low
    - middle
    - high
  escalation_order:
    - in-context
    - worker
    - loop
    - isolated
gates:
  0:
    name: intake-and-localization
  1:
    name: research-mode
  2:
    name: planning-and-ratings
  3:
    name: plan-review
  4:
    name: pre-build-floor
  5:
    name: execution-mode
  6:
    name: delivery-and-evidence
  7:
    name: completion-and-merge
    auto_merge_requires:
      risk: low
      reach: low
      require_all_prior_gates_pass: true
      require_no_protected_surface: true
`;

function baseSnapshot(overrides = {}) {
  return {
    policyDigest: 'sha256:trusted-1',
    ratings: {risk: 'low', openness: 'low', reach: 'low'},
    files: ['src/a.js'],
    taskCount: 1,
    diffLines: 12,
    mixedAuthorship: false,
    capabilityDeltas: [],
    verify: 'command',
    simple: false,
    sections: ['intent', 'plan.meaning', 'plan.tasks', 'delivery'],
    records: {
      changeArtifact: true,
      planReview: true,
      planApproval: true,
      ownerApprovalForProtected: false,
      waiverRequested: false,
      limitRaiseRequested: false,
      ownerAccepted: false,
    },
    scenarios: [{id: 'R1.1', proofStatus: 'passed', task: 1, command: 'node --test'}],
    taskProofs: [{task: 1, status: 'passed', command: 'node --test'}],
    projectCheck: {status: 'passed'},
    allowedEdits: [{file: 'src/a.js', withinScope: true, excludedEdit: false}],
    history: [],
    ...overrides,
  };
}

function git(repo, args) {
  return execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']}).trim();
}

test('parseGatesConfig validates schema and fails closed on invalid config', () => {
  const repoYaml = readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8');
  const shipped = readGatesConfigFromText(repoYaml, 'govkit/config/gates.yaml');
  assert.match(shipped.digest, /^sha256:[0-9a-f]{64}$/);
  assert.equal(shipped.config.version, 1);

  const cfg = parseGatesConfig(VALID_YAML);
  assert.equal(cfg.version, 1);
  assert.equal(cfg.thresholds.localized.maxFiles, 5);
  assert.equal(cfg.thresholds.localized.maxTasks, 3);
  assert.ok(cfg.protectedSurfaces.prefixes.includes('govkit/config/gates.yaml'));

  assert.throws(() => parseGatesConfig('version: 2\n'), /version/i);
  assert.throws(() => parseGatesConfig('version: 1\nprotected_surfaces:\n  capability_deltas_always_protected: true\n'), /protected_surfaces|prefixes/i);
  assert.throws(() => parseGatesConfig(VALID_YAML.replace('max_files: 5', 'max_files: 0')), /max_files/i);
  assert.throws(() => parseGatesConfig(VALID_YAML.replace('  7:\n', '  8:\n')), /gate/i);
  assert.throws(() => parseGatesConfig('version: 1\ngates: {0: {name: x}}\n'), /inline/i);
});

test('loadGatesConfig reads trusted default revision with SHA-256 digest and ignores weaker branch edits', () => {
  const repo = mkdtempSync(join(tmpdir(), 'gates-cfg-'));
  try {
    git(repo, ['init', '-b', 'main']);
    git(repo, ['config', 'user.email', 'test@example.com']);
    git(repo, ['config', 'user.name', 'Test']);
    mkdirSync(join(repo, 'govkit', 'config'), {recursive: true});
    writeFileSync(join(repo, 'govkit', 'config', 'gates.yaml'), VALID_YAML);
    git(repo, ['add', '.']);
    git(repo, ['commit', '-m', 'init main']);

    // Create a change branch with a weakened gates.yaml
    git(repo, ['checkout', '-b', 'change/weaken']);
    const weaker = VALID_YAML.replace('max_files: 5', 'max_files: 99').replace('reach: low', 'reach: high');
    writeFileSync(join(repo, 'govkit', 'config', 'gates.yaml'), weaker);
    git(repo, ['commit', '-am', 'weaken on branch']);

    const loaded = loadGatesConfig(repo, {defaultRef: 'main'});
    assert.match(loaded.digest, /^sha256:[0-9a-f]{64}$/);
    assert.equal(loaded.config.thresholds.localized.maxFiles, 5);
    assert.equal(loaded.config.gates[7].autoMergeRequires.reach, 'low');

    // Invalid config on trusted default revision fails closed
    git(repo, ['checkout', 'main']);
    writeFileSync(join(repo, 'govkit', 'config', 'gates.yaml'), 'version: 99\n');
    git(repo, ['commit', '-am', 'break main config']);
    assert.throws(() => loadGatesConfig(repo, {defaultRef: 'main'}), /version/i);
  } finally {
    rmSync(repo, {recursive: true, force: true});
  }
});

test('evaluateGates invalidates prior checked/reused results when trusted policy digest changes', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  const res = evaluateGates(baseSnapshot({
    policyDigest: 'sha256:new-policy',
    priorPolicyDigest: 'sha256:old-policy',
    reusedProofs: true,
  }), cfg);
  assert.equal(res.byGate[6].status, 'fail');
  assert.ok(res.byGate[6].reasons.some(r => /policy-digest-mismatch|stale/i.test(r)));
  assert.equal(res.passed, false);
});

test('Gate 0 localized boundary: <=5 files and <=3 tasks', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  const ok = evaluateGates(baseSnapshot({files: ['a', 'b', 'c', 'd', 'e'], taskCount: 3}), cfg);
  assert.equal(ok.byGate[0].localized, true);

  const tooManyFiles = evaluateGates(baseSnapshot({files: ['a', 'b', 'c', 'd', 'e', 'f'], taskCount: 3}), cfg);
  assert.equal(tooManyFiles.byGate[0].localized, false);

  const tooManyTasks = evaluateGates(baseSnapshot({files: ['a'], taskCount: 4}), cfg);
  assert.equal(tooManyTasks.byGate[0].localized, false);
});

test('Gate 1 research mode: inline when <=3 files and min(risk, openness)===low, else worker', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  assert.equal(evaluateGates(baseSnapshot({files: ['a', 'b', 'c'], ratings: {risk: 'low', openness: 'high', reach: 'low'}}), cfg).byGate[1].mode, 'inline');
  assert.equal(evaluateGates(baseSnapshot({files: ['a', 'b', 'c', 'd'], ratings: {risk: 'low', openness: 'low', reach: 'low'}}), cfg).byGate[1].mode, 'worker');
  assert.equal(evaluateGates(baseSnapshot({files: ['a', 'b'], ratings: {risk: 'middle', openness: 'middle', reach: 'low'}}), cfg).byGate[1].mode, 'worker');
});

test('Gate 5 execution mode and diff isolation rules', () => {
  const cfg = parseGatesConfig(VALID_YAML);

  // in-context: taskCount===1 && fileCount<=2 && risk==='low' && verify==='command' && !protected
  const inCtx = evaluateGates(baseSnapshot({files: ['a.js', 'b.js'], taskCount: 1, diffLines: 20}), cfg);
  assert.equal(inCtx.byGate[5].mode, 'in-context');
  assert.equal(inCtx.byGate[5].isolated, false);

  // worker for 1-2 tasks when not in-context (e.g. 2 tasks or verify !== command)
  const w2 = evaluateGates(baseSnapshot({files: ['a.js'], taskCount: 2, diffLines: 20}), cfg);
  assert.equal(w2.byGate[5].mode, 'worker');

  // loop for >=3 tasks
  const loopRes = evaluateGates(baseSnapshot({files: ['a.js'], taskCount: 3, diffLines: 20}), cfg);
  assert.equal(loopRes.byGate[5].mode, 'loop');

  // mixed authorship -> isolated even below 50L/2F
  const mixed = evaluateGates(baseSnapshot({files: ['a.js'], taskCount: 1, diffLines: 5, mixedAuthorship: true}), cfg);
  assert.equal(mixed.byGate[5].isolated, true);

  // middle-risk in-context -> isolated even below 50L/2F
  const midRisk = evaluateGates(baseSnapshot({files: ['a.js'], taskCount: 1, diffLines: 5, ratings: {risk: 'middle', openness: 'low', reach: 'low'}}), cfg);
  assert.equal(midRisk.byGate[5].isolated, true);
});

test('protectedSurfaceTouched and Gate 3/4 protected floors (including gates.yaml and capability deltas)', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  const t1 = protectedSurfaceTouched(['govkit/config/gates.yaml'], [], cfg);
  assert.equal(t1.protected, true);
  assert.deepEqual(t1.matchedPaths, ['govkit/config/gates.yaml']);

  const t2 = protectedSurfaceTouched(['src/app.js'], [{capability: 'auth', changed: ['R1']}], cfg);
  assert.equal(t2.protected, true);
  assert.equal(t2.hasCapabilityDeltas, true);

  // Unapproved protected surface fails Gate 4 and cannot skip Gate 3 on simple
  const unapproved = evaluateGates(baseSnapshot({
    files: ['govkit/config/gates.yaml'],
    simple: true,
    records: {
      changeArtifact: true,
      planReview: false,
      planApproval: true,
      ownerApprovalForProtected: false,
      waiverRequested: false,
      limitRaiseRequested: false,
      ownerAccepted: false,
    },
  }), cfg);
  assert.equal(unapproved.byGate[3].status, 'fail');
  assert.equal(unapproved.byGate[4].status, 'fail');

  // Non-localized or ratcheted risk > low cannot skip Gate 3 even if caller passes simple: true
  const nonLocalized = evaluateGates(baseSnapshot({
    files: ['a.js', 'b.js', 'c.js', 'd.js', 'e.js', 'f.js'],
    simple: true,
    records: {...baseSnapshot().records, planReview: false},
  }), cfg);
  assert.equal(nonLocalized.byGate[3].mode, 'required');
  assert.equal(nonLocalized.byGate[3].status, 'fail');

  const ratchetedMid = evaluateGates(baseSnapshot({
    simple: true,
    history: [{risk: 'middle'}],
    records: {...baseSnapshot().records, planReview: false},
  }), cfg);
  assert.equal(ratchetedMid.byGate[3].mode, 'required');
  assert.equal(ratchetedMid.byGate[3].status, 'fail');

  // Gate 6 reviewerMode uses worker_max_lines / worker_max_files from config
  const wOk = evaluateGates(baseSnapshot({files: ['a.js', 'b.js'], taskCount: 2, diffLines: 150, hasWorker: true}), cfg);
  assert.equal(wOk.byGate[6].reviewerMode, 'same-context');
  const wOver = evaluateGates(baseSnapshot({files: ['a.js', 'b.js'], taskCount: 2, diffLines: 151, hasWorker: true}), cfg);
  assert.equal(wOver.byGate[6].reviewerMode, 'isolated');
  assert.equal(wOver.byGate[6].exceedsWorkerBounds, true);
});

test('Gate 6 attributable scenario-to-proof, vetoes, scope exclusion, and zero-scenario fallback', () => {
  const cfg = parseGatesConfig(VALID_YAML);

  for (const bad of ['missing', 'stale', 'unknown', 'human-only']) {
    const r = evaluateGates(baseSnapshot({scenarios: [{id: 'R1.1', proofStatus: bad, task: 1}]}), cfg);
    assert.equal(r.byGate[6].status, 'fail', `expected fail on ${bad}`);
  }

  const waiver = evaluateGates(baseSnapshot({records: {...baseSnapshot().records, waiverRequested: true}}), cfg);
  assert.equal(waiver.byGate[6].status, 'fail');
  assert.ok(waiver.byGate[6].reasons.some(x => /waiver/i.test(x)));

  const limitRaise = evaluateGates(baseSnapshot({records: {...baseSnapshot().records, limitRaiseRequested: true}}), cfg);
  assert.equal(limitRaise.byGate[6].status, 'fail');
  assert.ok(limitRaise.byGate[6].reasons.some(x => /limit-raise/i.test(x)));

  const excluded = evaluateGates(baseSnapshot({allowedEdits: [{file: 'src/a.js', withinScope: true, excludedEdit: true}]}), cfg);
  assert.equal(excluded.byGate[6].status, 'fail');
  assert.ok(excluded.byGate[6].reasons.some(x => /excluded/i.test(x)));

  // Zero-scenario fallback: requires both projectCheck passed and taskProofs passed
  const zeroOk = evaluateGates(baseSnapshot({scenarios: []}), cfg);
  assert.equal(zeroOk.byGate[6].status, 'pass');

  const zeroMissingTask = evaluateGates(baseSnapshot({scenarios: [], taskProofs: []}), cfg);
  assert.equal(zeroMissingTask.byGate[6].status, 'fail');

  const zeroBadProject = evaluateGates(baseSnapshot({scenarios: [], projectCheck: {status: 'missing'}}), cfg);
  assert.equal(zeroBadProject.byGate[6].status, 'fail');
});

test('Gate 7 auto-merge (risk low + reach low) vs owner-accept', () => {
  const cfg = parseGatesConfig(VALID_YAML);

  const auto = evaluateGates(baseSnapshot(), cfg);
  assert.equal(auto.byGate[7].mode, 'auto-merge');
  assert.equal(auto.byGate[7].status, 'pass');
  assert.equal(auto.passed, true);

  const ownerNeeded = evaluateGates(baseSnapshot({ratings: {risk: 'low', openness: 'low', reach: 'middle'}}), cfg);
  assert.equal(ownerNeeded.byGate[7].mode, 'owner-accept');
  assert.equal(ownerNeeded.byGate[7].status, 'fail');

  const ownerAccepted = evaluateGates(baseSnapshot({
    ratings: {risk: 'low', openness: 'low', reach: 'middle'},
    records: {...baseSnapshot().records, ownerAccepted: true},
  }), cfg);
  assert.equal(ownerAccepted.byGate[7].mode, 'owner-accept');
  assert.equal(ownerAccepted.byGate[7].status, 'pass');
});

test('monotonic ratchet prevents downgrade on post-escalation shrink', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  const escalated = effectiveRatchet(
    [{risk: 'high', openness: 'middle', reach: 'middle', executionMode: 'loop', isolated: true, localized: false}],
    {risk: 'low', openness: 'low', reach: 'low', executionMode: 'in-context', isolated: false, localized: true},
    cfg,
  );
  assert.equal(escalated.ratcheted, true);
  assert.equal(escalated.risk, 'high');
  assert.equal(escalated.openness, 'middle');
  assert.equal(escalated.reach, 'middle');
  assert.equal(escalated.executionMode, 'loop');
  assert.equal(escalated.isolated, true);
  assert.equal(escalated.localized, false);

  const res = evaluateGates(baseSnapshot({
    files: ['a.js'],
    taskCount: 1,
    diffLines: 5,
    ratings: {risk: 'low', openness: 'low', reach: 'low'},
    history: [{risk: 'middle', openness: 'low', reach: 'low', executionMode: 'worker', isolated: true, localized: false}],
  }), cfg);
  assert.equal(res.byGate[0].localized, false);
  assert.equal(res.byGate[5].mode, 'worker');
  assert.equal(res.byGate[5].isolated, true);
  assert.equal(res.byGate[7].mode, 'owner-accept');
});

test('formatGateTrace, formatGateTrailer, and parseGateTrailers round-trip and fail closed', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  const res = evaluateGates(baseSnapshot(), cfg);
  const trace = formatGateTrace(res.gates);
  assert.match(trace, /G0 intake-and-localization: pass/);
  assert.match(trace, /G7 completion-and-merge: pass/);

  const trailer = formatGateTrailer({
    gate: 5,
    status: 'pass',
    mode: 'worker',
    isolated: true,
    ratchet: false,
    digest: 'sha256:abc123',
  });
  assert.equal(trailer, 'Govkit-Gate: gate=5 status=pass mode=worker isolated=true ratchet=false digest=sha256:abc123');

  const parsed = parseGateTrailers(`feat: something\n\n${trailer}\nGovkit-Gate: gate=7 status=pass mode=auto-merge digest=sha256:abc123\n`);
  assert.equal(parsed.length, 2);
  assert.deepEqual(parsed[0], {gate: 5, status: 'pass', mode: 'worker', isolated: true, ratchet: false, digest: 'sha256:abc123'});
  assert.deepEqual(parsed[1], {gate: 7, status: 'pass', mode: 'auto-merge', digest: 'sha256:abc123'});

  assert.throws(() => parseGateTrailers('Govkit-Gate: gate=9 status=pass\n'), /gate/i);
  assert.throws(() => parseGateTrailers('Govkit-Gate: status=pass\n'), /gate/i);
});
