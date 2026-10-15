# Delivery evidence

## Task 1.1 — placement rules

Implemented design D1 across the five named documents. Change-session equality
remains mandatory for change lifecycle mutation; a qualified roadmap destination
uses command working directory, with session equality only for its fresh-session
fallback. Destination, source-preservation and publication safeguards remain.

Same-context rewrite: the five changed placement passages were compared with D1
and their source text for agent readers entering from a change workspace. The
rewrite replaced broad “every mutation” wording with “change lifecycle mutation”
and states the roadmap command-cwd route at its point of use. Technical names
and fallback conditions retained; no unresolved meaning change.

Check: `git diff --check` passed. Automated Evidence 2's final cross-source
consistency search remains in task 4.1; live behavior is not inferred.

## Admission

Owner launch checkpoint `3aaf421619c0784785f43af1b5723fc2da19cf07` matched the
clean canonical worktree. Exact OpenSpec preflight passed with version 1.14.1,
healthy Doctor and supported Status/Apply contracts. `paseo-workspace.mjs
--verify-session` passed. The named stable Plan Review is the execution source.
Other worktrees are separate lineages; this run edits only this change's named
paths and depends on their current content, not concurrent worktree dirt.

## Acceptance

Human Acceptance 1 and Human Acceptance 2: pending owner observation and decision.
Independent Change Review: pending.

## Automated Evidence 1 — placement projection (task 1.2)

Claim: roadmap placement on a change branch is workflow-qualified, without
changing target qualification or change/improvement classification.
`node --test --test-name-pattern='roadmap placement defers'
tests/agent-action-runtime.test.mjs`: 1 passed. `./osgk-test`: 64 passed.
The focused case preserves the roadmap default base and checks the exact
roadmap projection, change mismatch and improvement projection. Source:
`targets.mjs` and `tests/agent-action-runtime.test.mjs` in this delivery.
Limitation: deterministic projection, not a live roadmap workflow.

The first focused command failed before tests because this worktree lacked
local Pi dependencies. Reused the primary checkout's existing `node_modules`
through an ignored worktree-local symlink; no install or package change. The
same command then passed. No production changes were needed for the fixture.

Minimum sufficiency: D2 needs one early return and one existing-suite case;
no new placement mechanism, helper or fixture framework was added.

## Task 2.1 — completion procedure

Implemented D3/D4 in Change Complete: T-based whole-entry preparation precedes
rehearsal, roadmap-only conflict restores the branch file and rehearses again,
and safe completion precedes same-session Roadmap Develop with a new frame.
All other rehearsal failures retain their existing stop. No strategy approval,
archive or successor permission is inferred.

Same-context rewrite: reviewed the required-context, gate/scope, steps 2/5/7/8
and permitted-writes passages for the completing agent. Reorganized step 5 as
preparation then rehearsal and step 8 as comparison then deferred continuation;
compared both with D3/D4. The exact command, edit unit and failure conditions
are retained. No unresolved meaning change. `git diff --check` passed.
Live completion remains Human Acceptance 2, not inferred from prose inspection.

## Task 2.2 — shared completion rules

Operations admits exactly the computed origin Status entry and protects all
other roadmap differences. Workflow Rules names the permitted same-session
handoff. Roadmaps and Roadmap Develop distinguish status ownership from strategy
confirmation and publication. New-session launch rules remain unchanged.

Same-context rewrite: compared the historical-tree guard, continuation paragraph,
Roadmaps transition/reconciliation sections and Roadmap Develop consumer with
D3/D4 for agents completing and receiving the handoff. The guard now leads with
the exact admitted difference; reconciliation follows comparison → safe
completion → receiving workflow. Required provenance and approvals are retained
with the completing skill as procedural owner. No unresolved meaning change.
`git diff --check` passed. Live effect proof remains pending acceptance.

## Task 3.1 — status vocabulary

Template and Roadmaps offer Proposed/Done only. Parallel candidates use
Dependencies. Initiate retains actual prerequisite/authority gates; legacy
Ready/Active labels remain informational and are not migrated here. Roadmap
Develop contains no additional status vocabulary to change.

Same-context rewrite: compared the template placeholder, bounded-item field,
item-to-change paragraph and Initiate summary with D5 for roadmap authors and
initiating agents. Simplified the vocabulary and separated legacy compatibility
from current choices; retained gate and mutation limits. No unresolved meaning
change. `git diff --check` passed; no `roadmaps/**` path changed.

## Automated Evidence 2 — contract consistency (task 4.1, blocked)

Strict validation passed; practice archive against `origin/main` returned
`passed`; `./osgk-test` passed (64 tests); `git diff --check` passed.
These results do not establish the new D3 rehearsal obligation.

**Execution blocker B1:** `.openspec-kit/bin/openspec-archive-rehearsal.mjs`
starts its quarantined index with `read-tree HEAD` (line 85) and overlays only
archived specifications. It does not read the prepared working-tree roadmap
file. D3 requires that uncommitted completion edit to participate before C
exists. Therefore the prescribed command cannot detect a conflict caused by
that edit. Changing the helper or committing the edit before rehearsal would
change the reviewed implementation surface or checkpoint procedure. Task 4.1
stays unchecked and routes through Plan Review Stage 2 → Change Update → Plan
Review. No helper change, premature completion commit or acceptance inference
was made. Independent task 4.2 may proceed.

## Task 4.2 — disposable acceptance setup

`ha2-setup.sh` creates a fresh `/tmp/osgk-roadmap-ha2.*` sandbox on each
invocation, with this working tree's kit, three roadmap items, a local bare
origin, main and one registered canonical change worktree. Each scenario is
therefore reset by a new invocation, not a destructive reset of a prior run.
The five setups ran successfully: ordinary, diverged-elsewhere,
diverged-status, wrapped and final. Each script checked clean worktrees, exact
branch, three items, local origin and its marker. OpenSpec 1.14.1 Apply reported
1/1 done and strict validation passed for each scenario. No Change Complete
scenario was run. The initial script-authoring command had a quoting syntax
error before creating a file; a literal heredoc corrected that setup method.

The generated fixtures honestly leave independent review and owner acceptance
pending. They cannot be called accepted or run through completion until those
real gates pass. The task prepares the scenario repository; it cannot fabricate
those decisions. Publication uses manual policy and only a local bare origin.

Owner run steps (after B1 is corrected and the delivered kit is reviewed):

1. Run `bash openspec/changes/automate-roadmap-workflow-transitions/ha2-setup.sh
   ordinary` from this checkout. Use the printed change worktree and change name.
2. Start an owner-approved native agent session in that worktree; request Change
   Review of the marker fixture, inspect the result and explicitly record the
   fixture acceptance if satisfied. No Paseo workspace exists for these native
   temporary worktrees; do not pretend a change-cwd command moves this session.
3. Invoke `osgk-change-complete` for that printed change. Explicitly approve only
   the sandbox's local origin publication needed for the scenario. Observe the
   proposal's Human Acceptance 2 checks; record session locators and results in
   this change's evidence, then make the owner acceptance decision.
4. Repeat from a fresh script invocation using `diverged-elsewhere`,
   `diverged-status`, `wrapped`, and `final`. Inspect the T-side change before
   completion in diverged cases. For final, items 1/2 start Done and item 3 is
   the origin; no archive strategy is preapproved.
5. After retaining observations, delete only the exact printed disposable
   sandbox directories. Do not reuse a behavioral failure to obtain a pass;
   follow the proposal's bounded setup-recovery and correction rules.

Same-context rewrite: the script's generated proposal/design/evidence and these
owner steps were compared with the acceptance plan for fixture operators.
Replaced implied completion readiness with explicit review/acceptance gates,
kept scenario setup separate from executing completion, and retained exact
commands and names. No acceptance was inferred. `bash -n` passed.

Minimum sufficiency: one setup script and static marker, no new runtime helper,
agent launcher or acceptance automation. The repository-shaped setup is needed
for real Git integration and roadmap ownership observations.

### Remaining consistency and delivery checks

[Contract search](evidence/contract-search.md) records all 58 hits and their
individual dispositions. Accepted-spec leftovers are either replaced by the
reviewed deltas or explicitly legacy/change-only compatible. No additional
prose contradiction was found; B1 invalidates the rehearsal claim regardless
of these results. Focused local Markdown destination inspection checked 154
links in revised Markdown, with zero missing; the existing documentation-target
review tests passed. No `roadmaps/**` diff exists.

Delivered paths are the task 1.1 five placement documents; `targets.mjs` and
`tests/agent-action-runtime.test.mjs`; Change Complete and Change Initiate skills;
Operations and Roadmaps standards; roadmap template; and this change’s
`tasks.md`, `evidence.md`, `evidence/contract-search.md`, `ha2-setup.sh` and
`findings.md`. No accepted spec, generated upstream skill or publication effect.
The temporary dependency symlink was removed; no dependency installation or
retained unrelated dirt is part of delivery. Five disposable setup repositories
remain under the printed `/tmp/osgk-roadmap-ha2.*` paths for inspection; the
script always creates fresh ones. Their existence is not acceptance evidence.

Same-context rewrite: reviewed this evidence, search dispositions and setup
instructions for maintainers/owner. Separated observed checks from blocked
claims, described fixture gates directly, and retained technical evidence labels,
commands and limitations. No unresolved wording ambiguity; B1 is a substantive
plan assumption, not a writing defect.

## B1 plan correction — Change Update

Owner approved the bounded helper-input correction and Update → Plan Review.
Proposal, design and tasks now name the existing rehearsal helper, optional
single roadmap file input and focused existing-suite/public CLI proof. No code
was changed by Update. Six prior task completions are preserved; new task 2.3
and blocked task 4.1 await execution after stable review and applicable authority.
B1’s source diagnosis remains valid until implementation and proof exist.

Same-context rewrite: compared proposal Impact/Automated Evidence 2, design D3,
Documentation Plan/risks and tasks 2.3/4.1 with the approved B1 packet for the
owner and a fresh executor. The design names when selection is supplied and
omitted, keeps input limits beside the overlay step, and separates mechanical
proof from acceptance. The task points to that complete realization instead of
leaving a redesign to execution. Existing D1–D5 meaning and both live acceptance
requirements are unchanged. All targets reconciled; no unresolved ambiguity.

Checkpoint selection: `e68c0e26` was returned to the owner and is relied upon;
preserve it. Create one `update:` successor with the three planning files,
qualified findings receipt and this evidence. No publication is authorized here.

## B1 corrected plan — Plan Review result

The bounded automatic Plan Review is recorded in `findings.md`. Corrected plan
`5e64410e` is stable. Strict validation and the practice archive against
`origin/main` passed; existing documentation-target review tests passed.
Structured Status/Show and direct counterpart comparison found no missing
accepted scenarios across the 13 unchanged delta owners. Implementation remains
pending: Apply reports 6/8 complete, with 2.3 and 4.1 open. No implementation,
acceptance, archive or publication occurred in this Update/Review run.

The owner-approved scope correction does not itself establish the new helper's
behavior. Human Acceptance 1/2 and independent Change Review remain pending.
