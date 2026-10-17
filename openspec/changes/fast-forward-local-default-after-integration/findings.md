# Findings

## P4-1: Live-check flags prevent required Governance session binding

### Stage 2 assessment and approved correction

The original run stopped for trust; its sole rerun stopped because the fixed
`--no-extensions` flag prevented native Governance binding. Source inspection
of `.openspec-kit/lib/agent-action-runtime/session.mjs` confirms that trust
alone cannot provide the missing native envelope. Both runs are invalid
harness observations, not behavioral failures.

The owner authorized up to three more retries, then approved the exact
recommendation: remove `--no-extensions`, retain the same model, prompt,
scratch-only boundary and pass conditions, and apply Change Update → Plan
Review → automatic Execute continuation. This supersedes only the original
retry cap and extension-disabled method. No real remote publication, new host,
installation or trust-file write is authorized.

Correction class: bounded proof-protocol correction within this change.
Baseline remains one scratch Git fixture and one live retention check. The
smallest faithful repair enables the existing project extension; no production
code or extra proof machinery is needed. No roadmap meaning changes.

### Correction packet and checkpoint

Source base: 9ceab2826549b3ed29474a141c347450bf5adba9. Change Update edits only
design Decision 5 and task 3.2, with this qualified incoming review record.
Evidence from automated checks and production delivery is preserved. Invalid
transcripts remain immutable. Only the disabled-extension claim and retry cap
are superseded. Specification behavior, acceptance conditions, authority and
external-effect boundaries are unchanged; skip_specs remains absent.

The record text was rewritten to separate diagnosis, exact owner approval,
preserved meaning and downstream action. Design prose was rewritten to make
the new claim limit explicit; task wording retains its exact design reference.
All three targets are reconciled; no ambiguity remains.

Use one local update successor, preserving relied-upon delivery and evidence
commits. The updated plan returns to bounded context-integrated Plan Review
before Execute resumes under the owner's explicit continuation approval.

### Plan Review return: round 4

Preflight at b849f0ca: exact branch and placement verified; clean worktree;
OpenSpec planning complete, strict validation passed, full ledger inspected
(5/6 complete, only 3.2 pending). Canonical artifact locations and unchanged
spec delta were reconciled with the existing stable readiness result. Archive
rehearsal against main bd39e943 passed with no paths or whitespace findings.

Coverage: bounded to P4-1; Verification rigor; context-integrated Stage 1.
The correction preserves all four pass conditions, exact prompt/model,
containment and no-retry-on-behavior-failure rule. The source check establishes
that enabling the existing extension removes the known binding contradiction;
only the live run can establish actual readiness. No production or automated
proof assumption changes. The three additional retries are bounded to invalid
runs. No Human Acceptance is introduced or inferred.

Stage 2: P4-1 correction is stable. All prior automated proof is preserved.
The Manual Check 1 preview is unchanged except enabled session binding and the
owner-approved retry envelope. Resume Execute task 3.2 automatically under the
explicit approval; do not treat plan stability as new effect authority.

Checkpoint action: b849f0ca is now reviewed and preserved; subsequent delivery
and observation records use an Execute successor, not amendment.

## Change Review Preflight: initial completed delivery

- Entry provenance: automatic from the frozen Execute packet in evidence.md,
  delivery checkpoint 13b59e3a8bc238aabc26ba8f29e020785ea76d66.
- Placement: canonical change branch and exact checkpoint in the registered
  worktree; actual Paseo session verification passed, worktree clean.
- Runtime and readiness: fresh OpenSpec 1.14.1 preflight passed; Status resolves
  this change in the repository root, planning complete; Apply reports all
  6/6 tasks complete. Strict validation and diff whitespace checks passed.
- Review baseline: stable plan 275103a3, with bounded protocol correction
  b849f0ca reviewed in 9bba21d6. No prior independent delivery review exists.
- Coverage: new. The full delivered implementation, documentation, test and
  live-check evidence surfaces listed in the frozen Execute packet require
  first delivery review. The protocol-only review does not supply a delivery
  baseline. Scope is bounded by the named paths and observed Git history.
- Stage 1 selection: isolated read-only, required for automatic new delivery.
  Suggested rigor: Focused, covering Git safety, result/status preservation,
  caller/primary contract, fixed proof conditions and documentation fidelity.
- Evidence dependencies: cleanup library and renderer, two focused test files,
  specified Operations passages, change plan and evidence. Other active
  worktrees remain separate; no concurrent changes entered this clean branch.
- Reason for session move: the Execute session must not dispatch isolated
  Stage 1 directly. The receiving planner continues this automatic provenance,
  freezes the contained packet, dispatches Stage 1 and presides over Stage 2.
- Planner selection: configured planner role default tier,
  claude-bridge/claude-opus-5-5, low thinking, ask-on-escalation. The profile
  helper verified the live pair; no escalation or owner-model substitution.

The review handoff explanation was rewritten around the practical next step
and independent review boundary. Exact provenance, coverage, role/pair and
checkpoint were retained. No review outcome, acceptance or completion is
claimed.

Checkpoint decision: source owner Execute; 13b59e3a is the frozen relied-upon
delivery and is preserved. Append this preflight in one Execute successor for
durable session transfer, then use session-handoff for Change Review. No push,
archive or production mutation is included.

## Change Review: initial completed delivery at 75ade937

Stage 1: isolated read-only, `paseo-session: contained (pi-reviewer)`,
requested and observed claude-bridge/claude-opus-5-5 low; baseline 275103a3;
result validated, post-check completed (cannot detect pushes or outside writes).
It found no material production defect and reported two evidence-record gaps.

Presiding checks at 75ade937: focused suites 9/9, `./osgk-test` 89/89, strict
validation and `git diff --check 275103a3 HEAD` passed. No source or test path
changed after delivery 7413f186.

### CR-1: Setup script does not reproduce the passing live run

Accepted. `evidence/live-check.py` always creates a new `mkdtemp` fixture, writes
the first invalid run's file names and keeps the superseded claim limit, while
the approved runs reused and corrected `/tmp/osgk-local-default-live-f7t_28h5`.
evidence.md's statement that the script records the correction is inaccurate.
The behavioral verdicts remain supported within the tested conditions; the
provenance record is not. Implementation-only evidence correction: state the
in-place fixture reuse and exact corrections, and either fix the script
(new output names, current claim limit, recorded fixture correction) or mark it
as the original-run script. Preserve all transcripts; do not rerun.

### CR-2: Scenario-to-test mapping missing

Accepted. Task 3.1 requires mapping each spec scenario to its test step;
evidence.md gives only a general statement. Implementation-only evidence
correction: add a table pairing each scenario in the spec delta with its test
step or integrate-route test. No test changes.

### Disposition and route

Both are bounded Execute record corrections; no plan, spec, roadmap or
production change. Acceptance readiness waits for them. Change Review has no
Execute authority; the owner may invoke Change Execute for CR-1 and CR-2, then
return to this Change Review with bounded coverage.


## Change Review: bounded correction at be92a630

Automatic entry from the frozen CR-1/CR-2 Execute packet; baseline
98d14a8e33f36b725359f817bd66c6a48b17a2dc, delivery
be92a6307633f8daeea51bd840b085318a00c485. Fresh exact-version preflight
(OpenSpec 1.14.1), Status, Apply and actual-session placement passed; clean
canonical worktree, all 6/6 tasks complete.

Preflight coverage: bounded. Scope is evidence.md plus explanatory Python
comments; no executable statements changed. Risk is inaccurate provenance or
coverage claims, not new Git behavior. Complexity and uncertainty are low;
all changes are reversible and directly comparable with retained results,
spec scenarios and test steps. The withdrawn replay claim is the only
invalidated claim. Production, test assumptions, successful transcript and
prior independent delivery review remain unchanged. Marking the script as a
non-replay snapshot is the smallest accepted alternative to rebuilding it.
No overlapping mutation affects these paths or dependent proof. Select
context-integrated Stage 1, Verification rigor; no session move or dispatch.

Stage 1 inspected both changed surfaces against CR-1/CR-2, the six spec
scenarios and existing test bodies. The snapshot warning accurately discloses
fresh-fixture creation, original output names and superseded claim limit;
the evidence identifies actual in-place reuse and corrected adapters. All six
scenario rows identify existing steps without claiming new observations.
No production, plan, documentation architecture or evidence strategy changed.
The combined corrections add no apparatus or burden. No new material finding.

Stage 2: CR-1 and CR-2 resolved. The successful observation remains supported
within its tested conditions, not evidence of reliability. Prior automated
9/9 focused and 89/89 repository results and production review are preserved;
no source or assumption changed to warrant rerunning them. Strict validation
and whitespace checks passed. Completion remains a separate workflow.

Archive applicability: OpenSpec 1.14.1 Show reports two ADDED requirements
and six scenarios, matching the unchanged delta. Neither addition replaces an
accepted requirement or omits an accepted scenario; accepted caller-preservation
and primary-removal protections remain compatible as reconciled in proposal.
No MODIFIED/REMOVED/RENAMED operation exists. Strict validation agrees.

Human Acceptance: not applicable, per the reviewed plan's updated Acceptance
preview (plan-review.md); none was planned. The earlier Execute packet's
"pending" wording does not introduce an acceptance obligation. Manual Check 1
is completed evidence, not inferred Human Acceptance. Review is stable and
ready for the separately authorized Change Complete workflow.

Writing reconciliation: the review result and owner launch request were
rewritten around resolved records, preserved proof and the next permission.
Exact checkpoints, claim limits, acceptance source and launch boundary remain;
no unresolved writing target. Preserve reviewed delivery be92a630 and put
these review records in one linked Execute successor.


## Owner acceptance and completion handoff

After receiving the automated results, live-run verdicts and limitations,
the owner stated: "Okay, HA approved, complete."
This explicitly accepts the reviewed delivery and authorizes continuation to
Change Complete. No separate Human Acceptance obligation was planned; this
records the owner's additional acceptance, not a new test or a reliability
claim. No evidence limitation is waived.

The same response approves the offered Change Complete session launch on Pi,
openai-codex/gpt-6.1-sol, low reasoning. The receiver must independently qualify
Governance, placement, completion guards and publication effects. No archive,
integration or publication has been performed by this source session.

Writing reconciliation: the acceptance and handoff text was rewritten to
separate owner approval from proof and downstream completion safeguards;
the exact owner words, model and limitations were retained.
