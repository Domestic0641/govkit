# Execution evidence

## Automated Evidence 1: Guard unit tests

Task 1.1: the guard runs at entry to `startReview`, before packet construction or external fallback. Existing review cases now supply `coverage: new` and round 1. CLI wiring from task 1.3 was needed by the existing CLI target-derivation case and was implemented alongside it.

`node --test tests/session-handoff.test.mjs`: 37/37 passed. This establishes compatibility of the existing cases; dedicated refusal coverage follows in task 1.2.

Implementation comparison: three direct guards are the smallest complete implementation of D1. No new state, record parser, or dispatch abstraction is introduced. Friendly recovery text retains D1's precise approved instructions; a shorter “use bounded locally” alternative would omit the prohibition on relabelling coverage, so it was rejected.

## Human Acceptance 1: Owner accepts the guard and live results

Pending independent Change Review and owner acceptance.

Tasks 1.2 and 1.3: `node --test tests/session-handoff.test.mjs`: 40/40 passed. Refusal cases cover missing/bounded/unbounded/unknown coverage, missing and malformed rounds, and round 4, on both local and external routes. Each checks received/accepted/recovery, no command and no packet or external flag. Positive cases cover both isolated coverage values in rounds 1–3 and an owner-approved round 4. CLI cases exercise bounded and unknown coverage, round 4 refusal and owner-decision forwarding. Scope: deterministic dispatch behavior, not agent classification (live checks remain pending).

## Documentation delivery

Task 2.1 applies design D2/D3 to Plan Review steps 3–4 and the escalation bullet. The count/stop precedes classification and dispatch; the escalation rule itself is unchanged. Same-context rewrite target: these new agent-facing passages. Candidate “Count review rounds first; stop at four” omitted separate counts and the owner continuation exception, so the full approved conditions were retained. The shared standard remains the rule owner, linked at the decision point. Link target and anchor checked locally. No material divergence from D2/D3.

Task 2.2 applies D2 to Change Review steps 1–2. Same-context rewrite target: the inserted count, bounded-return and dispatch passages for the presiding agent. Replaced the draft's duplicated provenance phrase with “in the review record”; retained the full count/owner exception and dispatch safeguards because a shorter candidate hid those conditions. The findings record is the authoritative count source. The shared anchor resolves. No changed meaning or material divergence from D2.

Task 2.3 replaces exactly the D4 reminder. Same-context rewrite target: the return reminder for the correcting agent. Candidate “Expect bounded coverage unless Plan Review explains otherwise” loses the precise effectively-new condition, so the approved wording is retained. The surrounding receiving-workflow ownership and session route are unchanged. Inspection confirms the old “remains available” sentence is absent.

Task 2.4 adds only the new flags in the helper command example and one descriptive refusal sentence. `git diff` confirms no rule changes in the standard. Same-context rewrite target: that sentence for helper callers. Candidate “Other coverage or rounds above 3 need owner approval” incorrectly suggests an owner can override coverage; retained “The helper refuses other coverage values and rounds above 3 without an owner decision.” The flags are machine interface tokens and remain unchanged.

## Automated Evidence 2: Structure and no regressions

Task 3.1: strict validation passed (`./osgk runtime exec -- validate enforce-review-isolation-and-round-limit --strict`). Full inventory invocation used `ALL_TEST_FILES` from `scripts/test-inventory.mjs` with `node --test`: 304 passed, 2 skipped, one file failed before testing because this worktree lacked its declared Pi SDK. Recovery installed declared worktree dependencies from the existing cache only (`npm install --offline --ignore-scripts --package-lock=false --no-audit --no-fund`), with no lockfile or tracked dependency changes. The affected file then passed: `node --test tests/agent-action-runtime.test.mjs`, 114/114. Unaffected inventory results are retained: only dependency resolution of that file changed. The two skips remain limitations, not passes.

`git diff --check` passed. `git diff --name-only a66bf102` contains only proposal Impact paths (including the change directory); untracked evidence is also confined to that directory. The exact HEAD stat is rechecked at the delivery checkpoint. No accepted-spec or roadmap edits.

Evidence prose rewrite: for maintainers and reviewers, shortened the initial result summary to separate the setup failure, offline correction and affected-file result; retained commands and numerical results. No result is represented as passing before observed proof.

## Execute escalation E1: Scratch trust prerequisite conflict

**Required result:** tasks 4.1–4.3 must qualify a disposable scratch with the normal source extension, run L1–L6 three times each and clean up. Design Evidence design and Effect envelope explicitly require adding and removing one scratch trust entry.

**Observed blocker:** `.openspec-kit/standards/harness-workspaces.md` § Paseo workspace provisioning says “Never write `trust.json` or grant Pi trust on the owner's behalf.” The plan approves the effect but records no explicit waiver of that prohibition. No trust mutation or live run was attempted. This is a permission/prerequisite conflict escalated for Plan Review's safety assessment, not an observed containment failure.

**Attempts and results:** none; no paid sessions, scratch, bare remote or trust entry created. No correction cycle has run for E1. Current read-only trust inspection shows `/tmp` and `/home/ubuntu/Dev` already trusted. The predecessor archive records a historical owner waiver for its scratch entry; that waiver does not authorize this change.

**Options for Stage 2:** assess whether the exact owner-approved effect envelope already resolves the restriction; alternatively, use the existing owner trust coverage without a new entry if that preserves the live-check obligation and can be qualified through Change Update; otherwise request an exact owner waiver. Recommended: first assess reuse of existing trust coverage, retaining normal extension loading, no trust changes and all frozen scenario/pass criteria. Do not start a model run until the conflict is resolved.

**Remaining work:** 4.1 (trust setup prerequisite unresolved), 4.2 (depends on qualified setup), 4.3 (cleanup after that setup; no apparatus currently exists). No independent implementation or automated evidence task remains. The approved 30-session/4-hour budget has not begun. The source worktree has only this change's intended edits; no publication, Windows, roadmap, accepted-spec or acceptance effects occurred.

**Handoff:** checkpoint the partial delivery with `execute:` and start a fresh Plan Review Stage 2 session through the session-handoff helper under plan-confirmation authority. The receiver owns E1's disposition and any Change Update, not Change Review of complete delivery. Reviewed-plan base `9a75e970700dcee70a34718a39134bfba6f10cc9`; changed paths are the seven proposal Impact paths plus `tasks.md` and this evidence record. Preserved proof: unit and inventory results above. Unproved: all live behavior and Human Acceptance.

**Rewrite reconciliation:** for the receiving planner, replaced an initial generic “trust is forbidden” conclusion with the exact conflict, unattempted effects, existing trust observation and conditional alternatives. This preserves uncertainty about whether the approved envelope is sufficient; only Stage 2 decides. Evidence and documentation passages retain exact identifiers, commands and results; no protected plan meaning was changed.

## Checkpoint record

Execution run: this owner-approved Execute session; target `enforce-review-isolation-and-round-limit`; immutable reviewed-plan base `9a75e970700dcee70a34718a39134bfba6f10cc9`; prefix `execute:`; predecessor is that reviewed-plan base. This partial-delivery checkpoint is finalized for the E1 planner handoff, not declared stable or complete. The resulting commit/tree are supplied by the helper's derived target and Git history. No unrelated dirt is included.
