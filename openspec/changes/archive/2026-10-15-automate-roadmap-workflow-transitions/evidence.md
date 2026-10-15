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

## Task 2.3 — prepared roadmap rehearsal input

Implemented stable design D3's B1 correction in the existing rehearsal helper,
its existing fixture suite and Change Complete step 5. Optional `--roadmap-file`
and the fourth `rehearse` argument admit one tracked regular
`roadmaps/<collection>/roadmap.md`; missing/untracked/outside/multiple/symlink
inputs fail closed. The selected file is hashed with repository attributes into
the existing quarantined index/object store. No other dirt is overlaid. The
completion invocation selects it only for an actual prepared status edit and
omits it on no-op/no-write and restored-file fallback paths.

Automated Evidence 2, B1 mechanical claim: `node --test
tests/openspec-archive-rehearsal.test.mjs` — 9 passed, zero failed. The new
function/CLI conflict case passes without the option and reports only the
roadmap conflict with it. A success case ignores unrelated conflicting staged
and working-tree edits. Invalid input is refused. Snapshots preserve real refs,
index, object entries, OpenSpec files and roadmap/unrelated working bytes.
Linux symlink file/parent refusal was exercised; Windows privileges are not
assumed, and no Windows execution is claimed. Existing six archive/spec checks
remain passing. This is not live completion or owner acceptance.

The first suite run timed out at 120 seconds after one passing case during high
host load; process inspection found no remaining test process. An isolated new
conflict case passed, then the full unchanged suite passed in about 10 seconds
with a sufficient bounded command timeout. No test behavior was weakened and
no completion command was run in the source repository.

Minimum sufficiency: one optional parameter/CLI flag, narrow path checks and an
overlay into existing quarantine; three cases reuse the existing fixture.
Rejected generic dirty-tree overlay and early completion commits remain absent.

Same-context rewrite: compared helper help and Change Complete step 5 with
reviewed D3 for completing agents. The help explains the selected-file-only
and no-authority limits; the skill puts selection/omission at invocation and
fallback. Retained exact names, failure handling and upstream ownership. No
unresolved meaning change. `node --check` and `git diff --check` passed.
B1's implementation gap is resolved by this evidence; final delivery validation
and independent review remain task 4.1 and the review workflow.

## Task 4.1 — final validation

Automated Evidence 2: supported within the tested conditions. Final contract
search found 58 hits, individually dispositioned in
`evidence/contract-search.md`; no unresolved contradiction. B1 now has the
selected-file/conflict/exclusion/refusal evidence recorded under task 2.3.
`node --test tests/openspec-archive-rehearsal.test.mjs`: 9 passed.
`./osgk-test`: 64 passed. Documentation-target review: 2 passed. Strict
OpenSpec 1.14.1 change validation passed. Practice archive passed against pinned
published default `2aea82e934c31f2596abed65ebf1dead15e566cb`; paths `[]`, detail
`null`. Default advanced during execution, so this pinned repeat supersedes
rehearsal of the earlier comparison ref. It changes no plan or delivery scope.
Focused local Markdown destination inspection checked 157 links across revised
Markdown, zero missing. `git diff --check` passed. Full target diff contains no
`roadmaps/**` changes, accepted-spec changes or generated upstream skill edits.

Automated Evidence 1 is preserved: the D2 implementation/test is unchanged from
its passing focused projection check; the final fast suite passes. No native
Windows, live roadmap/completion workflow or owner acceptance is claimed.
Human Acceptance 1/2 and independent Change Review remain pending. Setup-script
proof is preserved because the script and scenario construction are unchanged;
owner live tests must create fresh sandboxes from the final kit, not reuse the
older copied kit. No execution of those scenarios occurred here.

Delivered file list (whole target, excluding inherited predecessor work):

- `.agents/skills/osgk-change-complete/SKILL.md`
- `.agents/skills/osgk-change-initiate/SKILL.md`
- `.agents/skills/osgk-roadmap-develop/SKILL.md`
- `.openspec-kit/bin/openspec-archive-rehearsal.mjs`
- `.openspec-kit/docs/governed-git-lineage.md`
- `.openspec-kit/docs/openspec-integration.md`
- `.openspec-kit/lib/agent-action-runtime/targets.mjs`
- `.openspec-kit/standards/harness-workspaces.md`
- `.openspec-kit/standards/operations-and-handoffs.md`
- `.openspec-kit/standards/roadmaps.md`
- `.openspec-kit/standards/workflow-rules.md`
- `.openspec-kit/templates/roadmap.md`
- `tests/agent-action-runtime.test.mjs`
- `tests/openspec-archive-rehearsal.test.mjs`
- This change's proposal/design/tasks, four reviewed delta specs, plan-review,
  findings/evidence, evidence/contract-search and `ha2-setup.sh`.

Same-context rewrite reconciliation: all material writing targets have their
execution-owned reconciliation above. For final evidence/search and the handoff,
compared the actual text with reviewed proof obligations: separate source
inspection, deterministic tests, fixture preparation and pending live acceptance;
name exact commands and limits rather than claim general success. No material
writing target is omitted; no unresolved meaning change was applied.

## Execute → Change Review scope packet

Owner requested “exeute.” after stable corrected Plan Review, then “continue.”;
these authorize finishing tasks 2.3/4.1 and the automatic review handoff.
Immutable run base: `fefe5156f13f022da625ae3b9b4b969f1aba1ae8`; earlier partial
delivery `e68c0e26` and corrected plan `5e64410e` remain preserved. Whole-change
lineage starts at `e30b28413c2b9134df74878343ba59deab50d2c1`; inherited
`report-execute-ledger-progress` work is excluded from this delivery's claims.
This continuation changes helper/test/skill plus task/evidence/search records
only. All eight tracked tasks are complete on the refreshed Apply ledger.

Direct effects: selected prepared file participates in quarantined merge proof;
no-option behavior and real archive ownership stay unchanged. B1's former
standalone-rehearsal sufficiency claim is superseded by focused proof. Preserve
unaffected placement, vocabulary and setup evidence. Real dependencies are the
reviewed helper/runtime, exact plan/deltas and named kit surfaces; separate
worktree changes do not enter this checkpoint. No roadmap, Windows, acceptance,
archive, deployment or source-repository publication effect was performed.

Remaining uncertainty is live agent behavior under Human Acceptance 1/2 and
independent delivery review, not an incomplete ledger task. Do not infer either
acceptance or stable reviewed delivery from task completion. Create one new
`execute:` successor (prior checkpoints are relied upon), then immediately enter
Change Review Preflight. That workflow chooses coverage and Stage 1.

## Change Review Preflight handoff

Automatic first-delivery Preflight passed; full target scope is new and requires
isolated Stage 1. `findings.md` records the factors and unchanged acceptance
limits. No eligible reviewer selection exists for this review, so dispatch is
pending the owner’s local model/reasoning or external choice. Delivery ledger:
8/8 complete; remaining tasks none; blocked implementation tasks none. No safe
review dispatch can proceed without that selection. No acceptance is inferred.

## Change Review — isolated Stage 1 and Stage 2 result

Owner chose Opus 5.5 / low. Session
`fa60a352-182c-49d9-a301-1603afdd3668` reviewed delivery `123d232f` read-only;
requested/observed pair matched, cleanup true and repository post-check
completed. Full provenance, limits, advice and Stage 2 dispositions are in
`findings.md`.

Two blocking plan/failure-contract corrections are accepted for proposal:
restore prepared roadmap state on every failed rehearsal, and handle a selected
roadmap tracked at T but absent at HEAD. The exact correction batch awaits owner
approval for Update → Plan Review → Execute → originating Change Review.
No acceptance readiness: Human Acceptance 1/2 remain pending; no completion,
publication, new reviewer or remediation execution was performed. CLI delivery
ledger remains 8/8, but passing tests do not cover these two untested cases.

## Review Findings 1/2 — plan correction

Owner approved the bounded two-finding correction and full return sequence.
Update revised only proposal/design/tasks plus findings/evidence. New task 2.4
and reopened 4.1 await stable review then execution. No live acceptance, actual
completion, publication or implementation mutation occurred in this Update.
The exact receipt, preserved claims and rewrite reconciliation are in findings.

## Review Findings 1/2 — stable corrected plan

Bounded automatic Plan Review of `ad176c84` is stable; exact factors and source
comparison are in findings. Strict validation and practice archive passed.
Owner-approved full route permits execution of 2.4 and reopened 4.1, followed by
bounded originating Change Review. Incoming review records are only this result
and the corresponding findings section; no independent acceptance is implied.

## Task 2.4 — Review Findings 1/2 remediation

Implemented the stable correction at `ad176c84`. Completion step 5 now captures
exact preparation-entry bytes/absence before writing, preserves unrelated dirt,
and restores that state on every failed rehearsal before fallback/stop. Failed
or uncertain restoration remains an explicit residual-state stop. This is a
procedure change; no automated cleanup service or live completion was run.

The helper now selects a regular source at HEAD, or at qualified T only when
absent at HEAD, and adds only the selected path in its quarantined index. A
nonregular HEAD entry cannot use a regular T as a bypass. Help states that
precedence; path and working-file/parent symlink checks remain unchanged.

Automated Evidence 2: `node --test tests/openspec-archive-rehearsal.test.mjs`
— 11 passed, zero failed. New T-only case exercises function and CLI: a normal
roadmap add/add merge conflict is reported, not setup-failed. Snapshot checks
preserve real refs/index/object entries/specs/roadmap and unrelated bytes. The
fixture explicitly removes its newly prepared file to model absence restoration,
then no-option rehearsal passes with the real state unchanged. This models the
mechanics; it does not prove that a live agent performs restoration correctly.
A second small case uses Git index modes (no host symlink privilege) to reject
nonregular HEAD and T source entries. All nine earlier tests still pass.

Recovery-procedure inspection compared each listed failure status, capture-before-
write ordering, restoration uncertainty stop, roadmap-only rerun and other
failure stops with the approved Stage 2 packet. Every non-pass first restores;
none gains a new retry/waiver. No broader helper or cleanup effect was added.

Same-context rewrite: compared Change Complete's preparation/failure passages
and helper help with D3 for completion agents. Moved state preservation before
the write instruction, kept restoration before failure routing, and stated
HEAD/T precedence in help. Commands, identifiers, isolation and stops retained;
no unresolved meaning change. Minimum sufficiency is the existing isolated
helper plus one source fallback, index addition and two focused fixture cases.
`node --check` and `git diff --check` passed. Findings await bounded independent
review disposition; Human Acceptance remains pending.

## Task 4.1 — post-remediation verification

Automated Evidence 2 rerun: 11/11 rehearsal tests, 64/64 fast tests and 2/2
Documentation-target review tests passed. Strict OpenSpec 1.14.1 validation and
practice archive against pinned published default
`2aea82e934c31f2596abed65ebf1dead15e566cb` passed; rehearsal paths empty, detail
null. `git diff --check` passed. Contract search again dispositioned all 58 hits;
157 local Markdown destinations resolved. Whole-target diff still has no
`roadmaps/**`, accepted-spec or generated upstream-skill change.

Prior placement/setup evidence is reused only for unchanged source/claims;
old copied setup repositories must not serve as live tests of the corrected kit.
Owner should run the unchanged setup script afresh for Human Acceptance 2.
No live acceptance, completion, archive or publication was performed here.

Same-context rewrite: compared the updated search/evidence and correction
handoff with actual output and the approved packet. Separate mechanical source
fallback evidence from live restoration, keep uncertainty and owner acceptance
pending, and preserve exact technical commands/labels. All targets reconciled.

## Remediation → originating Change Review packet

Run base `ad176c849d6fd44fc760018d639dd36838302756` is the corrected reviewed
plan. Reviewed delivery `123d232f` and review record `f8b97f09` remain preserved.
Tasks 2.4 and reopened 4.1 are complete; refreshed Apply reports 9/9. Incoming
Plan Review record content is the bounded correction result above and in
findings; provenance is the owner-approved same-context correction sequence.

Changed delivery surfaces: completion skill preparation/recovery, existing
helper source-precedence/index addition/help, and its existing test suite.
Changed records: tasks, findings, evidence and contract-search. Direct effects
are restoration instructions on every failed rehearsal and T-only selected-file
admission into quarantine. Preserve all other placement/vocabulary/isolation,
archive/spec validation and non-roadmap failure handling. New proof supersedes
HEAD-only admission sufficiency, not other valid earlier checks. No new helper,
external effect, strategy change, acceptance waiver or consequential uncertainty.

Create one `execute:` remediation successor preserving reviewed ancestors, then
continue directly into the originating Change Review. The reviewer workflow
will qualify actual bounded coverage, assess both findings and review the whole
combined effect before acceptance readiness.

## Originating Change Review — stable disposition

Bounded context-integrated recheck of `f98d6041` resolved Review Findings 1/2
and B1; full scope, Verify summary, direct source checks, limits and dispositions
are in findings. Independently reran the 11-test rehearsal suite: all passed.
Prior unchanged projection proof and recorded fast/documentation/link/consistency
results remain scoped/reusable. Current 13-owner delta comparison and strict
validation/rehearsal support applicability; no live claim is inferred.

Delivery is stable for Human Acceptance, not accepted or completion-ready.
Human Acceptance 1 (real-repository roadmap session) and Human Acceptance 2
(five fresh disposable completion cases) remain pending owner observations and
decisions. Detailed safe run steps remain in the task 4.2 evidence; recreate
sandboxes from the final kit. No new agent, live roadmap write, source publication
or completion was run. Ledger: 9/9 complete, remaining tasks none, blocked
implementation tasks none. Review pauses only for the required live acceptance.

## Human Acceptance preparation — owner approved both items

Owner direction: “ok proceed with both.” following the HA1/HA2 explanation.
This authorizes the named acceptance activities, not inferred acceptance or
bypassing their session, review, publication and owner-decision gates.

Fresh HA2 setups from reviewed kit `33043455`:

- ordinary: `/tmp/osgk-roadmap-ha2.s4EdKejZ/change`, change `ha2-ordinary`,
  checkpoint `af15de4c40f864d82ad9f3d6a30f84d785bc5548`.
- diverged-elsewhere: `/tmp/osgk-roadmap-ha2.0LJIYA6x/change`, change
  `ha2-diverged-elsewhere`, checkpoint `4521b8d84571706ea1047971f74a4406b39ef48b`.
- diverged-status: `/tmp/osgk-roadmap-ha2.hg8NP5Te/change`, change
  `ha2-diverged-status`, checkpoint `22a479343fd63fe1dfe199fe2397c8fd1314168e`.
- wrapped: `/tmp/osgk-roadmap-ha2.eKT7D4RP/change`, change `ha2-wrapped`,
  checkpoint `ac37b4d67e2ffae7469e4358b5b0b92552945a3b`.
- final: `/tmp/osgk-roadmap-ha2.dvOXPp1V/change`, change `ha2-final`,
  checkpoint `1b05713fd96e4755160cfb61f8617ab936697370`.

Each setup completed its clean-state/local-origin assertions and Apply reported
1/1 all_done. Ordinary also passed fresh exact OpenSpec 1.14.1 preflight with
healthy Doctor and exact canonical non-primary Git placement. No live Change
Complete scenario, fixture acceptance, real roadmap edit or publication ran.
These are setup facts, not acceptance observations. Preserve the sandboxes until
their live observations are retained, then remove only those exact directories.

HA1 can use the approved work-session launch route in the existing change
workspace, after owner approval of its exact task and a model/reasoning pair.
The earlier Opus choice was for isolated review and is not reusable as a work
launch selection. A task should request the two named roadmap collections'
Ready/Active-to-Proposed normalization, preserve Done and other strategy, and
retain normal strategy confirmation/review/publication approvals.

HA2 has no supported automatic launch into these unregistered temporary native
worktrees: session-handoff derives the existing source change workspace, and
Paseo-bound command-cwd does not qualify sandbox change mutation. Return an
owner-started native handoff instead; never direct-launch another agent or
invent a sandbox Paseo workspace. The fresh native receiver must qualify its
own Governance, Git/runtime and scope, review the marker fixture, obtain genuine
owner acceptance before Change Complete and obey local-origin publication and
pending strategy-confirmation limits. The owner can preserve results back here
for the parent HA2 decision. No Windows action is needed.

Same-context rewrite: compared the preparation report, HA1 task and HA2 native
handoff for the owner deciding session startup. Explain the supported route and
missing model plainly; retain exact sandbox/checkpoint, acceptance and publication
limits. No hidden launch, acceptance inference or new scope. All targets
reconciled. Preserve relied-on `33043455` with one `execute:` evidence successor.

## HA2 ordinary — native session admission receipt

Owner supplied the session file
`/home/ubuntu/.pi/agent/sessions/--tmp-osgk-roadmap-ha2.s4EdKejZ-change--/2026-10-15T19-11-55-466Z_01a140fa-6a4a-76e3-aa56-28e2e3215c57.jsonl`.
Inspected its user request, Governance/runtime results, source inspections and
final assistant response. Session `01a140fa-6a4a-76e3-aa56-28e2e3215c57` ran
GPT-6.1-sol, selected low reasoning before the request. Final observed response
is message `474930a9` (JSONL line 21 at inspection).

Observed: runtime preflight and canonical Git placement passed; Apply 1/1,
marker `ordinary` verified. Change Review stopped at admission because the setup
fixture has no stable Plan Review record or delivery scope packet. It did not
perform review, fixture acceptance, Change Complete or publication. Independent
read-only Git inspection confirms clean `af15de4c40f864d82ad9f3d6a30f84d785bc5548`.
Governance semantic validation succeeded but native history recording was false
(wrapper/native correlation unavailable); do not claim normal integrated-native
history evidence from this run.

Classification: setup prerequisite gap before the ordinary completion scenario,
not a completed behavioral failure/pass. Setup state/Apply success did not
establish lifecycle admission; earlier preparation evidence remains only that.
The live HA2 result is inconclusive/pending and all other scenarios remain unrun.
No acceptance or parent completion is inferred. Do not fabricate historical
review records. The native actor needs a genuine Plan Review of the current
fixture and a qualified Execute delivery/scope checkpoint before returning to
Change Review and asking for fixture acceptance. These are setup prerequisite
work, not permission to alter parent behavior or bypass a gate. The approved
setup-slip recovery ceiling (two reruns per scenario) remains; no retry of the
completion scenario occurred here.

## HA1 launch authority

Owner approved the presented HA1 task and selected “ha1- gpt 6.1 sol low”.
Launch only that exact task through the supported work-session helper in the
current source change workspace, provider Pi, model `openai-codex/gpt-6.1-sol`,
reasoning `low`. Preserve actual confirmation/review/publication gates; the task
does not grant parent acceptance. No old reviewer-model choice is reused.

Same-context rewrite: compared the HA2 receipt and owner report with actual
session messages. Separate missing setup prerequisites from observed completion
behavior and avoid treating the model's block as a pass/failure of the product.
Keep the missing records, clean checkpoint and native-history limitation
explicit. HA1 task text is retained verbatim from the owner's offered/selected
task so the launch does not expand authority. All writing targets reconciled.
Preserve the owner-relied-on `64b08795` with this exact evidence successor.

## HA1 failure diagnosis — strict result-schema mismatch

Owner clarified the request: diagnose HA1 while HA2 is working. Read-only session
inspection and a pure synthetic classifier/result-schema reproduction identify
a concrete defect: D2 emits `roadmap-isolated-workspace`, absent from the strict
placement enum. The same result is rejected by the current schema, accepted by
an in-memory copy adding only that value, and arbitrary statuses stay rejected.
No schema file, code, global tooling, session history or live run was altered.
Full sources, reproduction, impact and ordered recovery are Review Finding 3
in `findings.md`.

HA1 has not passed; no roadmap edits or publication happened. Its failed run is
preserved. Parent acceptance/completion remains blocked pending a qualified
correction, review and separately authorized live recovery. Native HA2 work is
left untouched; copied-kit versions must be requalified before later affected
roadmap-entry observations. Earlier code tests are not retroactively a pass for
this missing integration boundary. Ledger completion is historical delivery,
not a resolution of the newly exposed defect.

## HA1 defect fix — roadmap placement schema value

Owner directed correcting what the HA runs exposed. Added `roadmap-isolated-workspace` to the strict `placement.status` enum in `working-confirmation-result.schema.json` and a regression test validating the classifier's roadmap result through that schema (an arbitrary status is still rejected). Focused tests: 2/2 pass. `./osgk-test`: pass, 0 failures. Temporary `node_modules` symlink used for the run and removed. Change Review recheck pending; HA1 live retry not yet run.

## Task 4.3 — simplified HA2 fixture

`ha2-setup.sh` now takes no arguments (extra arguments exit 2) and builds one final-item fixture. Run output: sandbox `/tmp/osgk-roadmap-ha2.KipgZ180`, change worktree `/tmp/osgk-roadmap-ha2.KipgZ180/change`, change `ha2-final`, origin Item 3, checkpoint `36f17c051a5d024ca83a03f5b6e17e9f01f5b1c7`. Verified: `origin/main` carries the newer T-side text and the change branch does not; item 3 Status spans two lines; sandbox kit includes the schema fix; fixture preflight passes. Owner launch: one Paseo agent with cwd at the change worktree. The five earlier sandboxes (pre-fix kit) are obsolete and are not acceptance evidence.

## Task 4.4 — verification

Schema fix `81f71e6e` is covered by Automated Evidence 1's strict-schema test. `./osgk-test` pass; `tests/openspec-archive-rehearsal.test.mjs` 11/11 pass; strict validation pass; `git diff --check` clean.

## Change Review — bounded recheck (schema fix and HA simplification)

Reviewed `33043455..HEAD`: one enum value plus a regression test that also rejects an arbitrary status; acceptance-plan rewrite with tasks 4.3–4.4; setup script reduced to the planned fixture. No other delivery files changed; prior review findings stay resolved. No findings. Delivery review stable; HA1 and HA2 pending.

## Human Acceptance 1 — live roadmap update (accepted)

Session: Paseo `4f2128f7-8c30-4be9-9680-d3a948dd398e`, Pi `01a1411f-25d1-75ce-ae21-99c3c8ff5bc3` (GPT-6.1-sol / low), launched through `session-handoff.mjs` from this worktree at `15c3301e` after schema fix `81f71e6e`. Earlier attempt `5ecfa8fa` failed on the schema defect and is preserved as the defect evidence.

Observations: Governance placement `roadmap-isolated-workspace` (no restart-on-main instruction); only legacy statuses were Item 2 `Ready` in each roadmap (no `Active`); owner confirmed the correction; edits authored and reviewed in `roadmap/cli-agent-actions` (`39ad7df8`) and `roadmap/openspec-and-governed-workflows` (`47dd91dc`) worktrees from published `aeb835bb`; after explicit owner publication approval, merged to `origin/main` as `668dbc25` and `e013a289` with parents, scoped trees and read-back verified; this change worktree was not modified by that session. The two roadmap worktrees remain on disk.

Owner decision: **accepted** ("approve ha1").

## Human Acceptance 2 — launch record (in progress)

The HA2 session was started with direct `paseo run -d --new-workspace local --cwd /tmp/osgk-roadmap-ha2.KipgZ180/change` (Opus 5.5 / low; agent `1b16f728-5107-417f-8595-d027197da324`, Pi `01a14128-153a-73b2-80a2-b0efab2e4bec`) at the owner's explicit request ("can you just run the native session directly ?"). The session-handoff-only launch rule is **waived** for this one session, not passed. Earlier owner launches (`cdd269d`, `d7d631e5`) inherited this workspace via the agent-scoped `--workspace` default and did nothing.

## Owner DIRECT inclusion — `03751ba1`

`03751ba1` ("Allow owner-approved direct paseo run for sessions the helper cannot start"; `AGENTS.md`, `.openspec-kit/templates/agents-block.md`, `.openspec-kit/standards/harness-workspaces.md`) was made in the owner's DIRECT session Pi `01a14122-aa83-71e2-a012-9b922585dc3e` and confirmed intended by the owner. It is outside this change's planned scope; Change Review must assess it before completion.

Update: at the owner's request ("merge the separate direct commit directly with main separately from the change"), `03751ba1` was cherry-picked unchanged onto `origin/main` as `3b80baf3` in DIRECT mode. It is no longer scope this change introduces; integration will see identical content already on main.

## Human Acceptance 2 — observations (owner decision pending)

Session Pi `01a14128-153a-73b2-80a2-b0efab2e4bec` (agent `1b16f728`), sandbox `/tmp/osgk-roadmap-ha2.KipgZ180`. Fixture Plan Review, Execute and Change Review ran genuinely in-session; the owner accepted the fixture and waived the isolated Change Review reviewer for it (recorded **waived** in the fixture's archived evidence).

Verified independently against the sandbox repository:
- Completion commit `f432cf8`; diff `9eb9032..1a6d329` on `roadmaps/` replaces only item 3's two-line Status entry with `- **Status:** Done; [ha2-final](../../openspec/changes/archive/2026-10-15-ha2-final/).` — no orphaned continuation, no other roadmap edit.
- Merge `1a6d329` (parents T `9eb9032`, C `f432cf8`) on `origin/main` keeps "Preserve this T-side text".
- With every item Done, the session submitted a new `roadmap / ha2` frame through `osgk-roadmap-develop` by itself and asked about archiving before writing strategy. After the owner's confirmations it archived the roadmap on `roadmap/ha2`, reviewed it and, after separate publication approval, published merge `295495a` to the local origin.

Local `change/ha2-final` and `roadmap/ha2` worktrees remain in the sandbox.

Owner decision for Human Acceptance 2: **accepted** ("pass, move to completion.").

## Change Complete — practice archive (stopped)

Guards before rehearsal: preflight pass; `isPlanningComplete` true; 11/11 tasks; strict validation pass; session placement `ready-for-scaffold` with matching `hostedCwd`; `report-execute-ledger-progress` already archived on `origin/main`; standalone change, so the origin-item Status edit is a no-op (no `--roadmap-file`). Accepted checkpoint A `1642ad44106f4709ad4747f7c7484faed208afe8`.

`openspec-archive-rehearsal.mjs --target-ref 8ec8bc404b058cc40fe71f90e7f30d685dde01e8`: **merge-conflict** in `openspec/specs/governed-work/spec.md`. On T, `861f3b0f complete: archive offer-paseo-session-handoffs` changed that accepted spec; this change's archived delta changes the same region. No real archive, spec, link or integration effect was made; the change remains active. Route: Change Execute incorporates T, Change Review requalifies acceptance and supplies a new A, then Change Complete restarts.

## Execute — incorporate T (owner-approved "approve.")

Merged `origin/main` `8ec8bc404b058cc40fe71f90e7f30d685dde01e8` into the branch as `90a1f3ac` with no conflicts (the branch's accepted specs were untouched; the rehearsal conflict came from the stale branch tree). Practice archive against T: **passed**. `./osgk-test` pass; `tests/openspec-archive-rehearsal.test.mjs` 11/11; change strict validation pass; `openspec validate --specs --strict` 23/23; `git diff --check` clean.

## Change Review — bounded requalification after incorporating T

Scope: incoming T content only. Incoming startup-cwd / `PASEO_AGENT_CWD` requirements apply to change, review and completion destinations, not the roadmap lane, so D1 stands; no `Ready`/`Active` roadmap status or manual-roadmap-continuation text was reintroduced. Delivered behavior, HA1/HA2 observations and the owner's acceptances are unaffected (spec wording only). No findings; acceptance requalified. New accepted checkpoint A is this commit.

## Change Complete — result

- Accepted checkpoint A: `47ccdee28cec9d2cacc897116d8d597561da7571`. Target T: `8ec8bc404b058cc40fe71f90e7f30d685dde01e8`.
- Practice archive at A against T: **passed** (standalone; no `--roadmap-file`).
- `openspec archive automate-roadmap-workflow-transitions --json --yes`: success, no warnings; archived as `2026-10-15-automate-roadmap-workflow-transitions`; specs updated (13 modified, 1 renamed) in `change-completion`, `change-initiation`, `governed-work`, `roadmap-development`. Active path removed. `openspec validate --specs --strict`: 23/23.
- Links: one outbound link rewritten in `proposal.md` (`../../../.openspec-kit/…` → `../../../../.openspec-kit/…#isolated-roadmap-workspace`), target and anchor verified. Internal `evidence/contract-search.md` unchanged and resolves. Two link-shaped texts are inside code spans and unchanged. No incoming references to the active path.
- Roadmap: standalone change with no recorded origin item — Status edit **not applicable**. Strategy reconciliation: no material consequence (the legacy-status normalization was already published by HA1 as `668dbc25`/`e013a289`); no Roadmap Develop continuation.
- Waivers carried: session-handoff-only launch rule for the HA2 session (owner request); isolated reviewer for the disposable HA2 fixture only.
- Paseo workspace `wks_d04adfbbd6fc8e93` retained (default).
