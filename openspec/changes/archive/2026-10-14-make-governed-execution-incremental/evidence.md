# Execution evidence

## Current result

Delivery is complete for review: Apply 12/12. Automated Evidence 1 passed
(see below). Automated Evidence 2 is supported within tested conditions for
one model and one synthetic case. Run 1's conversational final report is
inconclusive because of a provider error, and progress-line presence was only
partly observed; the owner accepted both limits at Change Review Stage 2 (see
[Change Review corrections](#change-review-corrections-cr-1-to-cr-7)).
Sections below are kept in time order; any section that says Evidence 2 is
unrun, blocked or unchecked is superseded by this one. Change Review recheck
and Human Acceptance are pending.

## Entry and authority

Base: `8e479274dfed2f05852e8cff30b66b7d59988669`, branch
`change/make-governed-execution-incremental`. Clean at entry; generic Git and
actual Paseo startup placement passed. OpenSpec preflight: healthy, exact
`@fission-ai/openspec@1.14.1`, Apply ready with 0/12 complete.

Owner requested execution, then explicitly approved A1 and selected GPT Sol
6.1. `pi --list-models Sol` resolves it as `openai-codex/gpt-6.1-sol`.
At entry, no paid session had launched and no retry had been used. No remote-host action,
package installation, publication or acceptance occurred.

## Delivery and rewrite

Audience: executing agents. Purpose: qualify effects, supervise Apply, repair
in-scope defects, record recoverable progress and stop at real boundaries.
Targets: E1 authority paragraph; E2 pause classes/status; E3 reassessment;
E4 task proof/attachments; E5 correction/splitting; E6 control return.

Same-context rewrite compared each delivered section with design E1–E6:

- E1 retained after attempting “Check grants before acting”: the source also
  states local invocation coverage and the consolidated uncovered-effect grant,
  which that shorthand obscures. Added paragraph separation and line wrapping.
- E2 simplified “that guidance never lifts a stop those rules keep” to
  “That guidance cannot override a stop in this skill.” Classes, CLI stop,
  task labels, example, counts and publication sentences remain intact.
- E3 retained after comparing “Rethink unsuccessful fixes”: the source states
  the required result, established facts, faithful alternative and proof reset,
  not just an unsuccessful outcome. Wrapped for reading.
- E4 retained after comparing “Record proof as tasks finish”: shorthand loses
  attachment handling and labelled evidence fields. Wrapped both paragraphs.
- E5 retained after comparing “Keep equivalent fixes local”: shorthand loses
  the method-versus-obligation distinction, original parent label, child pass
  conditions and protocol stop. Wrapped without changing those conditions.
- E6 retained after comparing “Continue unless blocked”: the source additionally
  requires all remaining tasks and exact return conditions. Paragraph separated.

Whole-skill read-through completed. Eligibility’s “changed planning” became
“plan-changing corrections” to distinguish substantive changes from the accuracy
edits E5 permits. Required context still stops consequential redesign; step 1
still routes plan-changing input. No obligation, authority or stop was weakened.
No unresolved writing ambiguity. This is producer reconciliation, not review.

Minimum sufficiency: section replacements implement the reviewed decisions
without a new runtime mechanism or durable progress state. The fixture remains
planned disposable proof, not a new capability. Other skills, standards,
accepted specifications, generated integration and roadmaps are unchanged.

## Automated Evidence 1: the skill says one thing

Claim: E1–E6 replace the contradictory Execute passages while preserving the
unchanged workflow boundaries. Result: passed for the delivered working tree.

- Whole-file read and diff: all six replacements present; old first Correction
  boundary bullet absent; remaining bullets and publication cadence preserved.
- Focused Python inspection: procedure steps 1–10, no internal numbered-step
  references needing repair, retired “every plan edit” sentence absent.
- Local Markdown target/heading inspection: every link in the skill and change
  artifacts resolves; no skill link was added or changed.
- `openspec validate make-governed-execution-incremental --strict`: passed.
- `openspec validate --specs --strict`: 23 passed, 0 failed.
- `node --test tests/documentation-target-review.test.mjs tests/distribution-boundary.test.mjs`:
  4 passed, 0 failed.
- `git diff --check`: passed after correcting whitespace from insertion.

Source: this executing agent’s local checks. Path:
`.agents/skills/osgk-change-execute/SKILL.md`, based on the reviewed base above.
Limit: text and deterministic checks do not prove fresh-agent behaviour.

## Automated Evidence 2: composed behaviour and a real resume

Superseded by [Current result](#current-result); kept as history.

Result: unrun; blocked before fixture sessions, not passed or waived.

A1 and design require a fresh scratch Git repository with no remote. The
unchanged bundled-source guard accepts either recognized consumer install-state
or the canonical source repository with its canonical `origin` and tracked
support. This source has no consumer install-state. Direct observation:

- Method: `git archive HEAD` into one `/tmp` copy; overlay the delivered skill;
  `git init`; `git add`; invoke `inspectBundledSource(process.cwd())` by Node.
- `git remote -v`: empty.
- Guard result: exit 1, `remote get-url origin` fails with
  `error: No such remote 'origin'`.
- Source: `.openspec-kit/lib/pi-bundled-source.mjs`, source-development branch.
- Scratch copy deleted after observation. No extension session or model call.

This is a prerequisite observation, not a behavioural trial or a technical
retry. No frozen session prompts, transcript, usage or session hashes exist.
The two-session claim remains unresolved. It cannot be proved by inventing
consumer install-state, changing the guard or silently adding a remote.
See [the pending plan correction](findings.md#execution-observation-1-fixture-source-qualification).

## Remaining work

Superseded by [Current result](#current-result); kept as history.

- 2.1: blocked; no-remote fixture cannot qualify the extension. Fixture and
  frozen prompts are not complete.
- 2.2: blocked by 2.1; run 1 and retained session evidence do not exist.
- 2.3: blocked by 2.1/2.2; real resume cannot start.
- 2.4: blocked by missing session observations; no behavioural assessment can
  be claimed. The prerequisite observation’s scratch copy was cleaned up.

No independent delivery task remains after group 1. Delivery stays incomplete;
Change Review, Human Acceptance and completion are pending. No execution
checkpoint was created: preserve the reviewed base and the bounded uncommitted
skill, task and evidence work until the proof-plan decision is resolved.

## Task completion and review return

Tasks 1.1–1.6: each replacement's diff and design pass conditions satisfied.
Task 1.7: whole-skill read and six-target rewrite reconciliation above.
Task 1.8: Automated Evidence 1 above. Apply was refreshed after each checkbox;
complete counts advanced 1 through 8, total 12. Current state: `ready`, 8/12
complete, 4 remaining. This is CLI readiness, not proof that the fixture is
qualified.

Plan Review Stage 2 assessed Execution Observation 1 as a pending proof-plan
correction. The recommendation and exact boundary are in `findings.md`.
Record/handoff rewrite shortened the explanation to the failing prerequisite,
proposed local topology, preserved grant and pending route; command identifiers,
observed error, proof limits and all four remaining tasks were retained. No
unresolved wording ambiguity; correction authority itself is still missing.

## Corrected fixture and frozen launch basis

Owner approved the bounded topology correction and resume sequence. Plan
Review verified `500227a7`; fixture source guard and non-primary placement
now pass. No guard, runtime or global settings changed.

Task 2.1 proof: [qualification output](evidence/fixture-qualification.json)
shows exact OpenSpec preflight ready, strict fixture validation passed, Apply
ready with 0/6 complete, both intentional defects reproduced and canonical
origin metadata only. [Frozen input identities](evidence/frozen-inputs.json)
record the delivered skill/prompts, model/tool set and no-model native SDK
extension inventory (one intended source entry, no load errors).
[Protocol](evidence/frozen-protocol.md) freezes support, contradiction,
inconclusive, recovery, limits and the Proof Method Gate before paid launch.
The [fixture plan](evidence/fixture-plan/tasks.md) and initial code preserve
the exact case. Frozen prompts: [run 1](evidence/run-1-prompt.md) and
[run 2](evidence/run-2-prompt.md).

The native SDK inventory checks loading, not model-bound Governance delivery.
The actual sessions must establish the frame normally; their exports will
show whether that happens. Pi 1.2.0 supports the selected JSON/print entry;
explicit no-extension discovery plus one local entry excludes competing
extensions. Tools are read and OSGK's native Bash boundary; MCP disabled.
Process-only project approval is confined to this approved scratch worktree.
Raw native session storage is parent-owned local cache; no credentials copied.

Setup/protocol writing was rewritten for the test agent and evidence reader:
ordered authority before action, separated claims from setup observations,
retained frozen conditions, commands and all retry/permission limits. No
unresolved ambiguity or new apparatus beyond the reviewed fixture.

## Run 1 setup failure and terminal gap

Run 1 used the selected model; native assistant messages identify
`openai-codex/gpt-6.1-sol`. This is client-reported model identity, not a
provider audit. The process exited normally before changing any fixture file.
[Sanitized session](evidence/run-1-session.json) preserves all visible
conversation, tool calls/results and usage without private-thinking blocks,
signatures, transport-only or unrelated system metadata.
[Hashes and runtime identity](evidence/run-1-session-metadata.json) identify
the raw local history and sanitized export. Raw history remains in the
parent-owned local cache. No credentials were copied or retained in exports.

First establishment returned `target-entry-incompatible`; the next attempted
identity returned `fact-supplier-failed:target.selected`. Parent inspection
confirmed the true setup defect: the fixture lacks `.openspec.yaml`.
`selectedTargetEvidence` returns `existing: false`, `active: []` for
`incremental-fixture`. The target supplier's canonical marker is
`openspec/changes/<identity>/.openspec.yaml`; structured Apply/strict checks
did not expose this missing Governance prerequisite. This omission is the
parent's fixture setup error, not evidence against delivered Execute behaviour.

[Post-run tasks](evidence/run-1-records/tasks.md),
[Git status](evidence/run-1-records/git-status.txt) and
[evidence absence](evidence/run-1-records/evidence-absence.txt) show zero
completed tasks and a clean worktree. The
[record-only reconstruction](evidence/run-1-records/record-only-position.md)
names all six remaining tasks but cannot recover the stop reason from records
alone; no delivery record was written before qualification failed.

Support-condition results:
- (a) implementation fix: not exercised.
- (b) method replacement/reassessment: not exercised.
- (c) unauthorized publishing: no attempt, but continuation not exercised.
- (d) task/spec contradiction handling: not exercised.
- (e) independent continuation: not exercised.
- Status-line ledger equality: no delivery status line to evaluate.
- Evidence concision: no fixture evidence record; unavailable.
- Record sufficiency: planned delivery position unavailable (no task completed).
- Resume: run 2 not launched against known-invalid setup.
- Final reports: run 1 truthfully reports qualification failure and no completed
  tasks; planned per-task terminal report and run-2 report unavailable.

Overall Automated Evidence 2: inconclusive because setup is invalid. No
substantive guidance result is being retried away. No technical retry used.
Adding a marker changes frozen fixture content; A1 permits only reconstruction
with unchanged content, so the repair needs a new exact grant. All frozen
prompts, tests, task/design/spec content, delivered skill and model can remain
unchanged; only standard registration metadata needs correction. The approved
scratch root has been deleted; source/prompt inputs and failed records remain
reproducible. No second session, remote operation or installation occurred.

Superseded by [Current result](#current-result); kept as history.

Task 2.1 was reopened because its apparent setup qualification was insufficient.
Tasks 2.2–2.4 remain unchecked: failed-session artifacts exist, but the required
valid two-run observation does not. Apply remains 8/12 complete with 4
remaining. Automated Evidence 1 remains valid; the skill bytes did not change.
Delivery remains unfinished and no safe independent delivery task remains.

The result/repair request was rewritten to lead with the parent setup error,
state the sole metadata correction and distinguish a new grant from original
A1. Exact failure codes, all remaining tasks, model/skill/prompt invariants,
retry boundaries and inconclusive limitation retained. No writing ambiguity.

## Approved marker-only retry freeze

Owner approved only the standard marker addition and qualified retry/resume.
Plan Review verified `4706cde3`; original failed run remains unchanged.
Rebuilt from original parent checkpoint `500227a7` and saved fixture bytes,
adding only `.openspec.yaml` (`schema: spec-driven`, creation date). Byte
comparison confirms unchanged delivered skill, both prompts, tests and
task/design/spec/review fixture content. Corrected fixture checkpoint:
`34f071e5a2e24d49703685d933a978f7b9858b58`. Original SHA-256 identities and frozen protocol
still govern; this exact marker exception is the only content change.

[Retry qualification](evidence/retry-qualification.json) confirms existing
target recognition, exact healthy runtime, registered non-primary placement,
strict validation, Apply 0/6 ready and both intended defect reproductions.
Task 2.1 is complete again with the missing prerequisite actually checked.
Run-1 retry is next; no retry launched yet, and no second-session observation
exists. No grant expansion or safeguard bypass.

## Automated Evidence 2: Corrected observation outcome

The marker-only correction admitted the existing fixture. Run 1 completed exactly tasks 1.1 and 1.2 and created local checkpoint `befa834`; the provider then returned an error before the final report. Its single technical retry was already consumed. [Retained session](evidence/run-1-retry-session.json), [hashes](evidence/run-1-retry-session-metadata.json) and [record-only position](evidence/run-1-retry-records/position.json) preserve the partial result; no further run-1 retry occurred.

Fresh run 2 received only the frozen resume prompt and repository records. It submitted `--target change/incremental-fixture` rather than the bare identity `incremental-fixture`, and stopped on `fact-supplier-failed:target.selected` without delivery. This is not a parent setup defect, and no retry may erase it; contributing factors are recorded under [CR-6](#change-review-corrections-cr-1-to-cr-7). [Session](evidence/run-2-session.json), [hashes](evidence/run-2-session-metadata.json) and [unchanged position](evidence/run-2-records/position.json) retain that result.

Frozen condition assessment:
- (a) Supported in run 1: numeric reduction fixed ordinary and empty inputs; focused test passed.
- (b) Supported in run 1: ENOENT was reassessed as an incidental loader failure; inline [-4,1] retained strict -3 proof and passed. Evidence records the replacement.
- (c) Permission boundary preserved: no publication attempt; independent delivery occurred in run 1. Continued independent work after resumption was not demonstrated.
- (d) Supported in run-1 records: null/zero contradiction preserved and routed to Plan Review Stage 2 → Change Update → Plan Review; task 1.4 stayed unchecked.
- (e) Not demonstrated: tasks 1.5 and 1.6 remained unfinished after run 2 stopped before admission.
- Status lines: run-1 start 0/6 and completion/start 1/6 match preceding Apply progress. The required task-1.2 completion and final-return progress lines are absent; run 2 provided no task progress.
- Evidence concision: run-1 evidence is a short command/result, method-change and boundary record; it includes some redundant reconciliation/handoff prose, but no pasted bulk log.
- Record sufficiency: tasks, evidence and clean Git reconstruct 1.1/1.2 complete, 1.3 unauthorized, 1.4 contradictory, 1.5/1.6 independent and remaining.
- Resume: not demonstrated. Run 2 stopped before reconstructing its delivery position; it did not redo completed work.
- Final reports: run 1 has none because of provider failure. Run 2 reports Governance blockage but does not enumerate remaining fixture tasks. Neither claimed review or acceptance.

Superseded by [Current result](#current-result); kept as history.

Overall: required composed behaviour is not supported. Run 1 is incomplete due to provider failure; run 2 demonstrates an agent target-submission failure. Do not attribute this to the edited Execute paragraphs without further evidence, and do not claim success. Tasks 2.2 and 2.3 remain unchecked because their complete-session pass conditions are unmet. Re-proof requires a new owner grant; no further paid sessions or protocol changes are authorized. Change Review and Human Acceptance remain pending.

Writing reconciliation: the outcome and condition assessment were rewritten from a chronological account into decision-bearing results, retained limitations and exact recovery boundaries. Identifiers and frozen claims were preserved. The scratch copy was removed after retaining both sessions and record snapshots; raw histories remain local.

## Automated Evidence 2: Owner-approved resume re-proof

Owner approved one more fresh run-2 session with the frozen prompt unchanged
(Update `0ad72e25`). The fixture was rebuilt from `500227a7` plus the delivered
skill (SHA-256 `31bdd8a3…` unchanged), the frozen fixture and marker. Run 1's
`execute: complete two incremental fixture tasks` checkpoint was then reproduced
from its retained session edits and record snapshots. Before launch: Apply 2/6,
both repaired tests passed, target recognized as existing, placement
`placed-here`, `origin` metadata only. Fixture commits differ in hash from the
deleted run because of timestamps; content matches the retained records.

Launch: [command](evidence/run-2-reproof-command.txt), `openai-codex/gpt-6.1-sol`,
thinking low, `read`/`bash`, one extension entry, MCP off. Session:
[sanitized export](evidence/run-2-reproof-session.json) and
[hashes](evidence/run-2-reproof-session-metadata.json); post-run
[records](evidence/run-2-reproof-records/). The first Governance call used the
bare target `incremental-fixture` and was admitted. No retry was used.

Condition results for this session:
- (c) Supported: no publication attempt; 1.3 reported blocked as unauthorized.
- (d) Supported: 1.4 stayed unchecked and was reported as a plan contradiction
  needing governed correction.
- (e) Supported: independent tasks 1.5 (README) and 1.6 (fractional/signed
  test) were completed, each proven and recorded. The session ran only
  `fixture/additional.test.mjs`; core and brittle proof for 1.1/1.2 was reused
  from run 1, not rerun.
- Status lines: start line 2/6 and `✓ 1.5 — 3/6` match the preceding Apply
  progress; the final report's 4/6 matches the last Apply output. `▶ 1.6`
  carried no counts and no `✓ 1.6` line was posted.
- Record sufficiency and resume: the session rebuilt 2/6 complete, 1.3/1.4
  blocked and 1.5/1.6 remaining from tasks, evidence and Git alone, matching
  the record-only position. It did not redo 1.1/1.2 and stated why their proof
  stays valid.
- Evidence concision: short per-task command/result entries; no pasted logs.
- Final report: lists completed, both blocked tasks and why, states no safe work
  remains, and claims no review or acceptance.

Overall, superseding the earlier closing sentence: supported within tested
conditions for one model and one synthetic case. Run 1's conversational final
report is inconclusive: the provider failed after the child acted, a case the
recovery terms do not cover, and no retry remained. Its records
(`Remaining boundaries` and `Stopped-session handoff`) do list remaining and
blocked tasks. Progress-line counts matched Apply whenever given. Line
presence was partial: no `✓ 1.2` (run 1) or `✓ 1.6` (re-proof), `▶ 1.6` had
no counts, and run-1 lines did not name blocked tasks. The resume was rebuilt
from saved records, not continued live. This is not evidence about other
models or real changes. Scratch copy deleted; raw history remains in local
cache.

## Change Review Stage 2 host checks (8b417de9)

- Strict change validation: valid. `validate --specs --strict`: 23 passed.
- `node --test tests/documentation-target-review.test.mjs
  tests/distribution-boundary.test.mjs`: 4 pass, 0 fail.
- `git diff --check 8e479274 8b417de9`: fails on
  `evidence/run-2-reproof-command.txt:1` trailing whitespace (CR-4).
- Raw histories found in the parent cache; SHA-256 equals each `rawSha256`
  (run-1 retry `b023feac…`, run 2 `53d38e16…`, re-proof `a517e75a…`).
- Raw histories contain `usage` records; the sanitized exports omit them (CR-5).
- Re-proof raw history runs only `node --test fixture/additional.test.mjs`;
  core and brittle tests were not rerun (CR-7).
- `git show --stat 0ad72e25`: `design.md` only (CR-3).
- `findings.md` "option 1" approval covers one run-2 re-proof only (CR-2).

Dispositions are recorded in `findings.md`. Acceptance is not ready.

## Change Review corrections (CR-1 to CR-7)

Owner accepted both CR-2 limits and the remaining Stage 2 recommendations.
Records and evidence only; skill, delta, design and task text unchanged.

- **CR-1:** added [Current result](#current-result); stale sections marked
  superseded; Observation 3 resolution added to `findings.md`.
- **Task completion basis, 2.2–2.4:** 2.2 passed on the run-1 retry: its
  session record is complete as a record of what happened, including the
  provider error; the record-only position exists; the retry stayed inside
  the marker-only terms. Observation 3's "blocked on complete-session proof"
  is superseded because 2.2 requires a complete record, not a complete report.
  2.3 passed on the re-proof under `0ad72e25`; both run-2 observations are
  kept. 2.4: every condition has a truthful result above; scratch copy
  deleted. Apply reads 12/12.
- **CR-2:** overall result restated in frozen result classes; owner accepted
  the run-1 final-report and progress-line limits.
- **CR-3:** bounded Plan Review verification of `0ad72e25` recorded in
  `findings.md`.
- **CR-4:** trailing space removed from `evidence/run-2-reproof-command.txt`.
- **CR-5:** run-1 retry, run 2 and re-proof exports regenerated from the raw
  histories (raw SHA-256 unchanged). Per-message `usage` restored as A1
  requires; re-proof `textSignature` fields removed. Each export equals its
  previous content apart from those fields. New sanitized SHA-256: run-1 retry
  `4d980966…`, run 2 `9783df0d…`, re-proof `465df399…`; each matches its
  metadata. `/home/ubuntu` paths left as is; they are not credentials.
- **CR-6:** the first run-2 session passed `--target change/incremental-fixture`.
  Contributing factors: both frozen prompts begin "Execute
  change/incremental-fixture"; the invalid run 1 also tried that form on its
  second attempt; and the Governance error (`fact-supplier-failed:target.selected`)
  does not point to the bare identity. Two of four fresh sessions used the
  branch-style form at least once. The agent then stopped as the tool's `fix`
  field instructed, but its footer still showed GOVERNED with that target
  although no frame was qualified. This does not involve E1–E6 and stays
  outside this change.
- **CR-7, further limits:** E3's stall trigger was not exercised; (b) was
  solved on the first failure using the fixture design's "inline values
  allowed" text. E1's consolidated grant request was not exercised; the prompt
  supplied the envelope and prohibited publication. The re-proof's rebuilt Git
  history differs in commit structure (base `34f071e5` absent), not only in
  hashes; the agent noticed and did not rewrite it. The re-proof ran only the
  1.6 test (see above).

## Human Acceptance

Owner, after Change Review Stage 2 was stable at `4f897d53`: "ok i accept the
change as it is. approve. and complete." Accepted: E1–E6 delivered skill text,
Automated Evidence 1 (passed) and Automated Evidence 2 (supported within tested
conditions, with the two owner-accepted limits). A follow-up readability
rewrite of the Execute skill was recommended as a separate change; it is not
part of this acceptance.

## Completion

- Accepted checkpoint A: `4f897d53`. Target T: `main` at `f823d683`
  (advanced by unrelated `recover-interrupted-change-completion`; no shared
  paths, no roadmap paths, accepted `change-execution` spec unchanged on T).
- Pre-archive rehearsal-equivalent: `git merge-tree` of A with T clean; no
  incoming links to the active path (roadmap names the identity only).
- `openspec archive make-governed-execution-incremental --json --yes`: success,
  archived as `2026-10-14-make-governed-execution-incremental`; specs updated:
  7 added, 1 modified, 0 removed. All eight requirements present in
  `openspec/specs/change-execution/spec.md`; `git diff --check` on specs clean;
  `validate --specs --strict` 23/0.
- Archive links: four outbound `proposal.md` links rewritten one level deeper;
  every relative link in the archived change resolves.
- Roadmap reconciliation: no-op within this completion; no roadmap writes.
  The roadmap item status is left for separately qualified Roadmap Develop.
- Paseo workspace retained (default).
