# Plan Review: classify-governance-failure-recovery

## Round 1 at `454fdc9c`

### Preflight

- Entry: automatic handoff from Change Initiate; the owner said "Proceed".
- Placement: branch `change/classify-governance-failure-recovery`, tip
  `454fdc9c`, clean. Base `c424fb5c` = `main` = `origin/main`.
- Readiness: `isPlanningComplete: true`; strict validation passes.
- Archive rehearsal (`--target-ref main`): `passed`, no paths.
- Coverage: `new`. Rigor: Focused. Stage 1: isolated, `pi-reviewer`,
  `claude-bridge/claude-opus-5-5` / medium (configured `plan-reviewer`
  default). Requested equals observed. Session
  `ca5cd9b9-a557-45bd-aed2-1f06f5fe372d`. Validation: no problems.

### Stage 2 dispositions

| Finding | Disposition | Correction class |
| --- | --- | --- |
| RF-1: `prepareDelivery` catch swallows the mismatch cause, so the agent sees `receipt-uncertain` | Accepted. The design must carry `osgkCause` through the `prepareDelivery` catch and must say which failure is agent-visible | Plan correction |
| RF-2: Evidence 4 "unchanged" conflicts with D3 string removal | Accepted. Keep fail-closed meaning per edited assertion and list the edited tests | Plan correction |
| RF-3: `lastFailure` reset too narrow | Accepted. Clear it wherever `historyUncertain` is cleared, and add a test | Plan correction |
| RF-4: mismatch trigger is template versus loaded prompt, not an `AGENTS.md` edit | Accepted. Fix text checks template/`AGENTS.md` sync first, and the reload behaviour must be verified | Protected meaning (fix text; possible class) |
| RF-5: advised recoveries unproven; `>4096` and `native-interruption` misclassed | Accepted. Requires restoration proof per `re-establish` cause; `>4096` becomes `stop`; `native-interruption` becomes `stop` with its existing inspect fix | Protected meaning (classes) |
| RF-6: spec cause clause covers receipt codes too | Accepted. Limit the cause requirement to binding-changed and reference the existing privacy requirement | Plan correction |
| RF-7: Documentation Plan names a non-durable source and a wrong regeneration step | Accepted | Plan correction |
| RF-8: no per-site cause proof | Accepted. Extend the table-driven variants | Plan correction |

The minimum-sufficiency comparison is unchanged. The corrections add proof and
fix the propagation path; they add no component, store or counter.

Plan not stable. RF-4 and RF-5 change previewed class assignments and fix
meaning, so owner confirmation is required before Change Update.

### Owner decision and correction

The owner questioned the instructions-changed failure: why it isn't
recoverable, the risk of ignoring it, and the 4096 limit. The agent
recommended continuing under older complete loaded rules with a notice,
keeping the failure only when the rules are missing, and the round-1 class
changes. The owner replied "Agree". Change Update applied:

- design D0 (new) and D1–D4 corrections for RF-1, RF-3, RF-4, RF-5 and RF-8;
- RF-2 in Automated Evidence 4;
- RF-6: a delta restructured into MODIFIED "Generated stable rules preserve
  complete effective instructions" (the A≠B scenario now continues with a
  notice) plus three ADDED requirements;
- RF-7 in the Documentation Plan;
- tasks re-sequenced to match.

Minimum sufficiency: D0 reuses the existing `instructionSection` on the
loaded prompt. It adds no store or controller, and the retained complexity is
the owner-decided recovery behavior.

## Round 2 at `7085b45f`

### Preflight

- Coverage: `effectively new` (D0 adds new behavior). Rigor: Focused. Stage 1:
  isolated, `pi-reviewer`, `claude-bridge/claude-opus-5-5` / medium.
  Requested equals observed. Session `6e2b9f02-7ec7-4166-b3b4-8ca33f9dfa57`.
  Validation: no problems.
- Archive rehearsal: `passed`. Branch clean.

### Stage 2 dispositions

All ten findings are accepted.

| Finding | Correction |
| --- | --- |
| RF2-1: `governance-action-qualification` "Dynamic rule omission requires matching actual loaded context" conflicts with D0 | Add a MODIFIED delta for it and list it in the proposal and design |
| RF2-2: under D0, "complete" is only a heading check | **Owner decision needed.** Recommended: an older version qualifies only when it is byte-identical to the kernel already verified earlier in this session; otherwise fail |
| RF2-3: reclassification must edit the spec | D2's rule also edits the spec scenario and docs |
| RF2-4: D4 names a clearing site that doesn't exist | List the real sites (`:85`, `:94`, `:354`, `:554`) and decide explicitly for manual recovery |
| RF2-5: follow-on scope and ordering | Align the spec with the design and capture the previous failure before marking; drop D4 state where D1 already covers the case |
| RF2-6: input-rejection mismatch has no rendering path | Add it to D5 and Evidence 2 |
| RF2-7: worktree-changed fix can't be performed by the agent | Expect `new-session` unless a proof path exists |
| RF2-8: documentation that D0 makes wrong | Add `governance-confirmation.md:136-138` and `:576`, and the `install-or-upgrade.md` recovery section, each with a decision |
| RF2-9: wrong test file named; one check passes by default; one test changes meaning | Name `tests/agent-action-runtime.test.mjs`; require explicit rows; treat the stale-kernel test as a meaning change |
| RF2-10: manual recovery binds older rules with no notice | Include the notice on that path, or state why not |

The defect-batch limit has been reached, so review stops here. The plan is not
stable. It re-enters Change Update after the owner decides RF2-2.

### Round 2 owner decision and correction

The owner rejected the exact-match option as overbuilding: warn on
divergence, point to the template, and continue unless there's a real
problem. Change Update applied:

- D0 rewritten: match, diverge with a warning, or absent and fail. This
  resolves RF2-2, and the warning covers the manual-recovery path (RF2-10).
- RF2-1: a `governance-action-qualification` MODIFIED delta.
- RF2-3: the D2 rule now edits the spec and docs.
- RF2-4 and RF2-5: D4 lists the real clearing sites, captures the previous
  failure before marking, and narrows the spec scope.
- RF2-6: D5 covers three tool errors.
- RF2-7: `session-or-worktree-changed` becomes `new-session`.
- RF2-8: the Documentation Plan corrects or checks three surfaces.
- RF2-9: test files, explicit-row verification and the stale-kernel test's
  meaning change.

Minimum sufficiency: the owner's direction removed the exact-match memory.
The retained D0 is three branches plus a warning line.

## Round 3 at `281bf8d6`

- **Coverage and rigor:** coverage `bounded` (only the owner-directed D0
  simplification and the RF2 corrections). Rigor: Verification.
  Context-integrated Stage 1.
- **Checks:** strict validation passes; `isPlanningComplete: true`; archive
  rehearsal `passed`; `git diff --check` clean.
- **Stage 1:**
  - The marker `<!-- BEGIN OPENSPEC GOVERNANCE KIT -->` exists in both the
    template and `AGENTS.md`, so D0's "absent" test is concrete.
  - Both MODIFIED deltas differ from their accepted requirements only in the
    A≠B scenario (checked by diff).
  - Tasks 2.1–5.2 cover D0–D5, Evidence 1–4 and the Documentation Plan.
  - D4 explicitly routes the unverified `:554` assumption back to planning.
- **Findings:** none.
- **Result:** stable.

### Acceptance preview

- **Automated Evidence 1–4:** planned and executable as written. Not yet run.
- **Human Acceptance 1:** pending. The owner reviews the recovery table, one
  rendered failure and the divergence warning.

## Round 4: bounded class correction after stable round 3

The owner approved two class changes ("I do approve the other changes"):

- `osgk-confirmation-attempt-unresolved` and the preparation fallback become
  `re-establish`;
- `osgk-native-interruption` becomes `owner-action`.

The automatic runtime-reload proposal for `loaded-definition-mismatch` was not
clearly approved and is not included.

Context-integrated Verification:

- the D2 rows, Automated Evidence 2 and the proposal record agree;
- the spec scenarios don't name these codes, so they need no change;
- the D2 restoration rule covers the new `re-establish` rows.

Strict validation passes. Result: stable.

## Round 5: D6 runtime reload

The owner approved ("Ok approve") the runtime reload and Change Execute.
Added D6 with a proof-first, pre-approved fallback, Automated Evidence 5 and
task 3.5. Context-integrated Verification: no spec scenario names this code,
D2 is consistent, and the fallback preserves current behavior. Result:
stable.

## Round 6: Change Update after Change Review round 3

- **Owner approval:** "approve" (2026-10-17), covering the RF3-1 spec
  updates, including the third capability `governed-work`, plus the RF3-2
  and RF3-3 wording fixes.
- **Plan changes:**
  - New MODIFIED deltas, each changing only the divergence meaning:
    - `agent-action-runtime` "Essential later context…";
    - `governance-action-qualification` "Loaded and current policy
      mismatches…";
    - `governed-work` "Generated kernel presence…" and "Missing context
      stops effects…".
  - The design records why "no policy hot reload" stays unmodified.
  - The spec states that a marker with cut-off rules is divergence.
  - The follow-on requirement is limited to receipt uncertainty and
    describes the chained origin.
  - The planning conditional is removed from the in-session scenario.
  - The D0 owner decision from round 2 is recorded in the design.
  - Proposal and evidence wording is reconciled with delivery.
- **Validation:** `openspec validate --strict` passes. The archive
  rehearsal follows the commit.
- **Review:** isolated Plan Review, recorded below.

### Round 6 review result

- **Stage 1:** isolated session `47122f25-26e8-4c92-a4a2-ae1093ede87c`
  (`claude-bridge/claude-opus-5-5`, medium thinking), at `eb1a280a`.

| Finding | Disposition | Route |
| --- | --- | --- |
| PR6-1: narrowed WHEN clauses drop the refusal for other inconsistencies, such as retirement or compaction and in-turn policy replacement | Accepted. It goes beyond "change only the divergence meaning". | Change Update: keep a residual scenario with the accepted refuse THEN, modeled on the `governance-action-qualification` delta |
| PR6-2: unchanged "missing/stale … SHALL stop" bodies contradict the new scenarios | Accepted | Change Update: add a short bounded exception, keeping bodies under 500 characters |
| PR6-3: two "Partial kernel" scenarios in `agent-action-runtime` conflict with the cut-off case | Accepted | **Owner:** two more requirements in an already-approved capability, with the same divergence-only meaning. Recommended: include them. |
| PR6-4: a warning repeated on every delivery reads like a routine per-turn reread | Accepted | **Owner:** wording only. Recommended: "…read it once if you haven't this session". This touches warning text that Human Acceptance 1 covers. |
| PR6-5: design D4 and Specification impact lists, and task 5.2, are out of date | Accepted | Change Update: wording only |
| PR6-6: no open task for re-verification after the new deltas | Accepted | Change Update: add task 5.3 |

- **Result:** the plan is not stable. The defect-batch limit is reached;
  stopping for the owner on PR6-3 and PR6-4.

## Round 7: in-context review (owner direction: "you don't need an isolated reviewer now. So you can just do in context review")

- **Owner approval:** "You can make changes to the specs, fine" covers
  PR6-1 to PR6-3 and PR6-5 to PR6-6.
- **PR6-4:** the warning text is unchanged. The approval covered specs, not
  code text. The design's rationale stands: the warning names a file to
  read; it does not reload policy.
- **Check:** each of the 5 + 2 modified requirements was compared with its
  accepted text. Only the template-divergence meaning changes. The other
  mismatches, including compaction, keep their pause-and-recover meaning.
  Bodies now note that template divergence is not stale context. The two
  Partial-kernel scenarios are scoped to a session with no marker. The
  design's D4 and Specification impact sections and task 5.2 are
  reconciled.
- **Result:** stable. No new findings.
