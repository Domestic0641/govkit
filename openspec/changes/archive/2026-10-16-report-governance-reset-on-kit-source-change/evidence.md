# Delivery evidence

## Task 1.1 — unchanged-code reproduction

Command: `node --test --test-name-pattern="in-turn source change reproduction" tests/pi-extension.test.mjs` — passed (1 test).
The disposable native-session fixture delivered source A, changed to B, ran a validated READ-ONLY establishment, and requested context again. Unchanged production code recorded two `osgk-context-binding-changed` failures. Both complete outgoing failure messages used the generic projection-unavailable text and advised `./osgk governance.confirm-frame`, reproducing the retry loop. The following context request produced no additional entry after manual recovery; the repeated failure before recovery still establishes the defect. No model or remote effect was exercised.

## Task 2.1 — optional reset contracts

Command: `node --test --test-name-pattern='exposed structural schemas match current native records and reject malformed nested shapes|roadmap-isolated-workspace placement passes the strict confirmation result schema' tests/agent-action-runtime.test.mjs` — passed (2 tests).
Both public schemas accept the optional nullable `sourceChangeReset` object with required string `from` and `to` members while leaving the field itself optional. The source-worktree dependency was installed from the existing npm cache with scripts, auditing, funding prompts, network fallback, and lockfile generation disabled.

## Automated Evidence 1 — Tasks 2.2–2.4: reset projection and reporting

Command: `node --test --test-name-pattern='source-change reset is projected, reported once and cleared by a later determination' tests/agent-action-runtime.test.mjs` — passed (1 test).
The native fixture established source A, changed a governed procedure to source B, and observed the unchanged `establish-frame` route. The recorded result retained full `{from, to}` identities while the summary displayed eight-character identities immediately after `not established` and stated that the change grants no permission. A no-change result omitted the field and reason, and a later determination under B cleared both.

## Automated Evidence 2 — Tasks 3.1–3.3

`node --test --test-name-pattern='in-turn source change' tests/pi-extension.test.mjs` passed. Both ordinary and steering fixtures delivered source A, changed to B, validated a same-turn manual establishment, and inspected complete first and repeated outgoing stop messages. Each stopped turn recorded exactly one `osgk-context-source-changed`, no generic binding failure and no confirmation retry advice. Both next-occurrence paths delivered fresh instructions after source C arrived; the ordinary fixture changed source after preparation, proving stale-preparation replacement. Disposable fixtures use native SessionManager without model or remote effects.

The existing manual-recovery regression now expects the distinct source-change diagnostic for source drift after retirement. Its exact-result and retained-source checks still pass. Focused runtime checks for that regression, reset reporting and structural schemas passed (3 tests). The first broad run exposed only the obsolete diagnostic expectation at that point; required final suites are recorded below.

Implementation reconciliation: the smallest complete design adds one turn-local stop binding, clears it only after ordered native occurrence correlation, and retains session/worktree checks. It reuses existing preparation and delivery machinery. No persistent coordination or in-turn source rebind was added.

## Task 4.1 — operator walkthrough and writing reconciliation

Starting at the canonical guide's source-failure section, walked through: a between-message A→B reset and re-establishment from existing authority; an in-turn stop; repeated requests after manual establishment; ordinary and steering next-occurrence recovery; source C after ordinary preparation; and editing extension code without a reload. The guide agrees with D1–D3, the native fixtures and the no-permission boundary. The family README and runtime overview retain accurate delegation, so no authored changes were needed there.

Local link targets in the operator guide resolve. `node --test tests/documentation-target-review.test.mjs` passed (2 tests). These checks support link/structure integrity, not procedural or writing quality.

Same-context rewrite covered the new source-failure paragraphs for operators/contract consumers and this delivery evidence for reviewers. The guide was rewritten to put stop/recovery timing before contract details and to distinguish a recorded code from delivered prose; the reload paragraph was shortened to the required action. Evidence retains exact commands, results, limits and provenance after comparison with a shorter candidate. No unresolved meaning remains. The failure-message wording required by D3 was retained for precise recovery instructions.

## Task 4.2 — generated views

`node .openspec-kit/bin/generate-agent-action-catalog.mjs` and its `--check` passed. The requested `command.review.md` regenerated byte-identically because routes and command metadata did not change. The same generator refreshed only source-identity values in `docs/generated/governance-actions.html`; that necessary generated companion is included in delivery. No generator source or unrelated projection changed.

## Automated Evidence 3 — Task 5.1: final validation

- `node --test tests/agent-action-runtime.test.mjs tests/pi-extension.test.mjs`: 116 passed, 0 failed, 0 skipped. The initial broad run exposed two obsolete source-drift expectations (manual recovery and native compaction); both now expect the distinct diagnostic while all unrelated variants retain their original assertions.
- After adding explicit current-source identity and null-state assertions to the recovery fixture, `node --test tests/pi-extension.test.mjs`: 12 passed, 0 failed, 0 skipped. The runtime suite's source basis was unchanged.
- `openspec validate report-governance-reset-on-kit-source-change --strict`: passed on exact CLI 1.14.1.
- Catalog generation `--check`, operator-guide local link inspection, documentation checks (2 tests), and `git diff --check`: passed.

Automated Evidence 1–3 are supported within the tested synthetic native-session conditions. This establishes delivered text, classification, state projection and recovery ordering; it does not establish live model behavior, hot reload, provider acceptance or new host compatibility. Human Acceptance 1 and independent Change Review remain pending.

## Execute checkpoint and delivery packet

Run: owner-authorized execution resumed in the canonical change worktree; session label: current Codex continuation. Immutable strategy/plan origin: `8cff3d592628df43964ce99004a846efcca676b9`; stable reviewed-plan and execution base: `4182045ac14bea42698c7400a29caf3b2441223d`. All tasks are delivered with no plan-meaning, roadmap or dependency changes. Required source binding remains; obsolete generic source-change expectations are superseded, other safeguard claims are retained through the full suite.

Checkpoint selection: no working commit exists for this execution run. Create one local `execute: report governance resets on kit source changes` commit containing only the three runtime/extension files, two schemas, two suites, canonical operator guide, generated HTML companion, tasks and evidence. The expected tree is that exact inspected path set; predecessor is the reviewed-plan base above. No remote, acceptance, archive or integration effect is included. This provisional delivery checkpoint passes its exact tree and complete task/evidence scope automatically to Change Review Preflight; Execute does not select a reviewer.

Writing reconciliation also covered the final result and handoff: shortened the account to delivered behavior, proof and the remaining review/acceptance gate, preserving exact checks, limitations, paths and commit metadata.

## Review Finding 1 — correction evidence

The owner selected local Astra/low for the required isolated review. Helper session `14815907-2e8d-458e-a608-650dbef80b33` requested and independently observed `openai-codex/gpt-6-astra`, reasoning `low`; cleanup and repository post-check succeeded. Stage 2 accepted its one material finding as an in-scope implementation defect; full disposition and containment limits are in `findings.md`.

Correction: retire `sourceChangeReset` on later observed absence or uncertainty before excluding a mismatched-source record. Existing determination/source/instruction and native checks remain unchanged. The new A→B reset→C regression directly asserts null projected state/reset, no reset field in the command result, and no rendered source-change reason.

Proof: focused projection/schema/regression checks passed (3 tests). `node --test tests/agent-action-runtime.test.mjs` passed (105 tests, 0 failures/skips). Strict OpenSpec validation, generator `--check` and `git diff --check` passed. The source identity companion was regenerated. The 12-test Pi result and operator-guide walkthrough remain applicable because the correction does not change extension sequencing or documentation; the full runtime suite covers the changed projection and native consumers.

Automated Evidence 1's original multiple-source clearing claim was incomplete; it is now supported within the added A→B→C conditions. Automated Evidence 2 and unaffected Evidence 3 claims are preserved. No live-model or reload claim is added. Parent-relative reconciliation retains the four-line correction and one existing-harness regression as the smallest complete D1 implementation.

Checkpoint selection: preserve substantively reviewed `4f7e980a8235874986b7553b331a55fab50ebe35`. Create one linked `execute: resolve source-reset review finding` successor with runtime projection, its regression, generated source identities, correction evidence and the exact incoming Review record. No unrelated dirt or external effect. All original tasks remain complete; return automatically to bounded Change Review.

Same-context rewrite inventory: correction assessment/findings for the presiding reviewer; correction evidence for future reviewers; final acceptance explanation for the owner. A shorter candidate led with the incorrect repeated-reset behavior and its correction, then proof and the remaining acceptance decision. Exact diagnostics, model/session/checkpoint values, test results, safeguards and limits were retained for traceability. No protected meaning or unresolved wording changed.

## Stable Change Review return

Bounded presiding review of correction `dea206306e091787cda8ff571b809e133dc38be3` resolves Finding 1; see `findings.md` for the full disposition, Verify composition, additive-delta applicability and acceptance readiness. Exact-version diagnostics, CLI progress (11/11), strict validation, generator freshness and whitespace checks pass. Runtime proof is 105 passing tests; unchanged Pi evidence is 12 passing tests. No additional model/session/reviewer effect occurred. Human Acceptance 1 is pending.

Both reviewed implementation checkpoints are preserved. Final local review-record successor contains only findings/evidence and retains the correction's `execute:` prefix/message. Nothing has been pushed, archived, integrated or accepted on the owner's behalf.

## Owner outcome correction — acceptance withheld

After clarification that the delivered behavior still intentionally stops on an in-turn source change, the owner required uninterrupted continuation for the agent's own authorized Governance edits. `findings.md` Feedback Item 1 records the exact Direction and Stage 2 plan-mismatch assessment. Earlier tests remain evidence for the earlier contract; they do not establish the newly requested continuity behavior. No tests were rerun for this record-only assessment. The affected reviewed planning surfaces and Update → Plan Review route require confirmation before protected-plan mutation; no implementation was changed.

## Approved self-edit plan correction — Update packet

Owner approval: “Approve”, following the exact qualified-continuation
interpretation, planning path set and Update → Plan Review sequence. Preserve
`2b5cdc458daef35322f0e0ccb5c1c6c4aebcbe63` and the reviewed delivery lineage.
No working commit exists for this Update run; create one local
`update: plan uninterrupted authorized Governance self-edits` successor with
the four planning artifacts, this evidence and exact incoming Review approval.
No implementation, roadmap, accepted-spec or external mutation is included.

Before/after: old D3 forced a source-change stop for the rest of the turn;
current D3 retains the qualified instruction/frame snapshot and gives conditional
guidance to continue native-evidenced authorized self-edits. Unexpected or
unattributed edits still require qualification. Native semantic judgment remains
with the agent; no classifier or approval token is introduced. Initial serving,
source adoption, new semantic submission and native failures keep their guards.
Temporarily unparsable candidate instruction files cannot invalidate intact
retained instruction bytes merely by being in progress.

Complete-plan readiness: Status reports spec-driven proposal, design, specs and
tasks complete at the concrete existing paths. Proposal has the single canonical
Evidence and Acceptance Plan with Automated Evidence 1–3 and Human Acceptance 1;
design has the single Documentation Plan. Existing completed tasks remain
historical; six unchecked group-6 tasks carry exact D3 realization and proof.
`skip_specs` remains absent/false: this correction changes behavior. Strict
validation on exact OpenSpec 1.14.1 and `git diff --check` pass.

Archive applicability: Show reports two ADDED requirements, plain reset
reporting and authorized candidate-edit continuation. The unaccepted old
stop-once addition is replaced before archive, so it is not a REMOVED accepted
requirement. Compared accepted semantic-submission and both scenarios, later
reminder source qualification, source-owned reminder and ephemeral/current-state
owners. The corrected design states why each remains compatible: bind retained
context to delivered source, never adopt candidate rules silently, retain native
evidence, and freshly qualify new submissions/source adoption. No accepted
scenario is omitted. Plan Review repeats this comparison and practice archive.

Proof reuse: schema/reset-rendering and historical-null regressions remain;
old mandatory-stop assertions cannot prove corrected continuity and must be
replaced. New proof uses the existing native tool to edit source then perform
more work/context without another owner message, plus candidate-reminder and
unparsable-source controls and both adoption paths. No live-model outcome is
claimed. Human Acceptance 1 is revised and remains pending.

Same-context rewrite covered each revised proposal, design, delta and task
passage for owner/executor comprehension, plus the Update handoff and approval
record. The revised proposal leads with interrupted self-development; design
organizes initial qualification, retained snapshot, conditional continuation and
adoption in execution order; delta scenarios separate authorized edits from
unattributed changes; tasks retain history while identifying new proof. Necessary
technical identifiers and the original authority provenance were retained.
No unresolved wording or new permission is introduced. Readiness: ready for
Plan Review, not implementation evidence or plan stability.

Handoff: immutable origin `8cff3d592628df43964ce99004a846efcca676b9`, last stable
plan baseline `4182045ac14bea42698c7400a29caf3b2441223d`, preserved delivered and
feedback checkpoints through `2b5cdc45`. Exact changed paths are the four
planning artifacts plus findings/evidence. Direct effects are the approved
continuation contract, revised native proof/documentation/acceptance duties and
six pending delivery tasks. No dependency, security permission, roadmap or
external effect; existing native/source-adoption safeguards are preserved.
Plan Review owns scope classification, rigor and reviewer choice; Update does
not select them.

## Corrected plan Preflight result

Update checkpoint `4d7c3b57` passed complete-plan readiness, exact-version
preflight, strict validation and whitespace checks. Apply reports 11/17 tasks
complete, six pending correction tasks. Practice archive against `origin/main`
reported only a merge conflict in `.openspec-kit/docs/generated/governance-actions.html`;
no implementation or accepted specification was modified. The generated conflict
is deferred to integration under the rehearsal rule.

Automatic Plan Review classifies the corrected central contract effectively new,
Focused rigor. The isolated reviewer choice is missing for this plan target;
the earlier Astra/low delivery review is preserved, not silently reused. Stage 1,
stable planning, corrected implementation and Human Acceptance remain pending.
The existing execution authority can resume only after stable review and its
applicable authority check. No repeated approval of the already-confirmed
correction is requested.

## Corrected Plan Review findings — authorized reconciliation

Astra/low session `9c336c04-3bc0-4e5a-a37a-9b76b421045c` returned two planning
findings at `081ef09f`: an unreconciled accepted post-retirement source-change
scenario and an unspecified canonical owner for the continuation notice.
Requested and independently observed model/reasoning matched; cleanup and
repository post-check passed. Stage 2 accepted both under the approved
contract/surfaces; exact remedies and limitations are in `findings.md`.

Update includes a complete MODIFIED automatic-projection requirement:
11 unchanged accepted scenarios are retained verbatim, the source-change
scenario explicitly distinguishes adopted/unexpected/unattributed changes, and
an authorized-candidate-edit scenario specifies the approved continuation.
OpenSpec 1.14.1 Show reports 2 ADDED + 1 MODIFIED operations. Direct comparison
and strict validation pass. Other accepted requirements remain unchanged.

The existing declared within-turn reminder Markdown is now the mandatory owner
of the Candidate source edits notice; the existing Governance renderer supplies
it to the qualified retained snapshot. Proposal, D3, tasks and Evidence 2 agree
on ownership and source-binding proof. This implements the approved meaning
without a new command or subsystem. Same-context rewrite replaced optional
source-owner wording and the ambiguous accepted-scenario explanation with
concrete duties; all revised targets were reconciled to the two findings.

Checkpoint: preserve relied-upon `081ef09f`; create one linked
`update: reconcile self-edit plan source safeguards` with existing planning
artifacts, Update evidence and exact Stage 2 record transfer. No code or accepted
spec mutation. Return automatically to Plan Review with this exact scope;
origin, dependencies, owner approval and ultimate Change Review return remain.

## Corrected Plan Review — stable and returned to Execute

Bounded presiding review of `e60cf005` resolves both Plan Review findings.
Readiness, accepted-scenario comparison, strict validation and whitespace checks
pass; practice archive reports only the generated-HTML integration conflict.
Group 6 remains pending (11/17 historical tasks complete). Native edit
continuation is not yet delivered. Existing execution authority and the exact
approved correction sequence admit group 6; originating Change Review and Human
Acceptance remain later gates. The stable-review records are qualified for
same-context transfer into the next Execute checkpoint without an interim SHA.

## Corrected Execute — tasks 6.1–6.3

The extension now retains bounded normal/candidate-notice reminder variants
rendered from the declared Markdown under the original qualified source, with
source checks before/after rendering. Qualified state replacement refreshes the
snapshot; native result/kernel/session/worktree checks still qualify its use.
Source drift alone no longer records a failure, marks history uncertain or holds
the turn. Candidate observation hashes the original safe path inventory without
parsing candidate instructions; missing identity produces the retained notice.

`node --test --test-name-pattern='authorized source edits' tests/pi-extension.test.mjs`
passed. For ordinary and steering adoption paths, the registered native tool
established a synthetic governed frame, edited reminder/notice source, performed
further work, edited instruction YAML to incomplete syntax and temporarily
removed candidate reminder source. Repeated context requests retained original
frame/guidance with unchanged action/receipt/failure counts and no confirmation
or owner continuation. Restored source and later C were freshly qualified at
adoption without rebinding old state. This fixture proves mechanical context
and tool sequencing, not authentic approval or model authorship judgment.

Focused runtime checks passed for exact/modified native results, validated mode
replacement, stale submission and compaction (5 cases). The source-owned
reminder case passed after moving its expected original-source snapshot before
the disposable edit. The initial assertion had mistakenly compared the retained
text against the edited candidate; correcting that test method preserved its
ownership proof. No production safeguard was weakened for it.

Minimum reconciliation: retain two bounded rendered variants inside the existing
binding rather than a copied runtime or template/permission registry. Conditional
procedure wording is source-owned; the adapter handles observations/timing.
Initial/fresh qualification still reports its distinct failure code through the
existing bounded recovery guidance, without the obsolete next-owner-only stop.

## Corrected Execute — task 6.4 safeguards

The full affected runtime/Pi suites passed: 117 tests, 0 failures/skips. Native
session/worktree, ordered occurrences/batches, receipt/kernel/state-result,
compaction, new mode, stale semantic submission and unrelated failure controls
remain. Source drift after an already-qualified delivery now retains conditional
guidance, while actual missing/modified native state evidence still fails.
The Pi fixture proves both ordinary/steering adoption and stale-preparation
replacement after C arrives, with old state excluded at adoption. No new
semantic submission was admitted solely by a candidate-source notice.

## Corrected Execute — task 6.5 documentation

Replaced the canonical operator guide's blanket stop with the D3 procedure and
updated its within-turn summary. The notice is owned by the existing declared
reminder Markdown; the renderer has one optional candidate-notice variant and
the adapter retains bounded rendered text. Family README/runtime overview still
delegate accurately, so remain unchanged. Updated the existing testing-guide
paragraph for native edit→continued work, candidate files, adoption and limits;
no file/tier inventory duplication or new guide.

Walked the guide from initial qualification through real native edit evidence,
continued work, candidate reminder changes, incomplete/missing candidate files,
unexpected edits and both fresh-adoption paths against code and fixture results.
No source-adoption or reload guarantee was invented. Generator/regenerator check,
documentation checks (2 tests) and source-owned reminder proof pass.

Same-context rewrite inventory: canonical candidate notice for the agent;
operator continuation/recovery passages; testing note for maintainers; correction
evidence and handoff for reviewers/owner. The notice lead now states the observed
change/unknown identity directly; the guide leads with continued authorized work
and puts qualification steps before adoption details. Testing/evidence text
retains exact fixture scope and limits after comparison with shorter candidates.
All four durable targets and the final handoff were reconciled; required source
identifiers, restrictions, negative controls and authority boundaries remain.

## Corrected Execute — task 6.6 final proof

- Full `node --test tests/agent-action-runtime.test.mjs tests/pi-extension.test.mjs`: 117 passed, 0 failed/skipped.
- After the faithful notice wording rewrite, final full Pi suite: 12 passed; focused source-owned reminder test: 1 passed. Runtime code and unrelated test assumptions were unchanged, so the prior full runtime result remains applicable.
- Exact OpenSpec 1.14.1 strict validation, catalog generator `--check` and `git diff --check`: passed. Documentation checks passed (2 tests).

Automated Evidence 1 remains supported: unchanged reset schemas, full/short
identities, reason clearing and historical-null regression. Corrected Automated
Evidence 2 is supported within native fixture conditions: actual source edit
followed by work/context without another owner message, retained original
frame/notice, incomplete/missing candidates and both adoption paths. Automated
Evidence 3 covers current documentation/source ownership, generation and suites.
Historical stop assertions are superseded, not reused as continuity proof.
This does not prove model compliance, exclusive authorship, hot reload or provider
acceptance. Human Acceptance 1 remains pending after corrected Change Review.

### Final source-adoption regression and complete rerun

Final diff inspection exposed the required explicit-adoption edge: a successful
fresh confirmation under B must retire an A-source reminder, rather than show
that old frame after a new result says no state. Added the small result-handling
guard and a native regression. Focused manual recovery/state replacement/source
ownership/adoption checks passed (5 tests). This completes D3's existing explicit
fresh-confirmation boundary without changing plan meaning.

Final `node --test tests/agent-action-runtime.test.mjs tests/pi-extension.test.mjs`
passed **118 tests, 0 failures/skips**. This replaces earlier suite totals for
the final code basis. Catalog freshness, strict OpenSpec validation, operator
links and whitespace checks pass. All corrected proof labels remain limited to
the specified native fixtures; no live-model or reload outcome is inferred.

## Corrected Execute checkpoint and Review packet

Immutable origin `8cff3d592628df43964ce99004a846efcca676b9`; preserved original
stable-plan/delivery/feedback lineage through `2b5cdc45`; corrected stable plan
`e60cf005fbe28e853b3e615c1437d2a7782f86c3`. Last independently reviewed old
delivery/result lineage is `4f7e980a` → `dea20630` → `3225fde7` and covered the
superseded mandatory stop. Current delivery completes group 6; the corrected
continuation, snapshot and adoption implementation requires current Review.

Exact paths: extension, existing Governance renderer, declared reminder
Markdown, runtime/Pi suites, canonical operator guide, testing guide, generated
HTML identity values, tasks/evidence and qualified incoming findings. Direct
effects: source drift no longer interrupts qualified authorized self-edits;
original instructions remain governing, source-owned notice requires agent
qualification, candidate parse/missing failures do not replace the snapshot,
and fresh adoption retires old context. Native/new-submission guards remain.
No schema, dependency, roadmap, public CLI, installation or external effect.

Old stop behavior/proof is superseded. Reset reporting and native negative
controls are retained with their recorded assumptions; current full-suite and
native-edit fixture proof covers the changed surfaces. Earlier archive rehearsal
reported only generated-HTML integration conflict, still a Completion concern.
Human Acceptance remains pending; no acceptance or publication is inferred.

Checkpoint selection: no working commit exists for this corrected Execute run.
Create one local `execute: continue authorized Governance source edits`
successor of `e60cf005`, preserving all relied-upon commits. Include only the
exact approved paths above and unchanged Review-owned stable-plan transfer.
No unrelated dirt. Pass the resulting exact commit/tree and this packet
automatically to originating Change Review Preflight; Execute does not choose
the next review mode or reviewer.

## Corrected delivery review admission

Fresh Change Review Preflight confirms complete delivered scope and 17/17 tasks.
It classifies the changed continuation/snapshot/adoption contract effectively
new against old reviewed delivery `3225fde7`; automatic isolated Stage 1 needs
an owner-selected reviewer for this delivered target. The corrected Plan Review
selection is not silently inherited. No corrected delivery Stage 1 or Human
Acceptance is claimed yet. Preflight record content is eligible for a safe
amendment before meaningful reliance on the provisional Execute identity.

## Corrected delivery final Review evidence

The final delivery is `a4b3a43611c8a180bd8ee4a4ec1277e67e99a69e`, parent
`e60cf005fbe28e853b3e615c1437d2a7782f86c3`. Owner-selected Astra/low advisory
session `f1cddb84-93c5-4b03-8f14-e1797972de40` found no additional material
findings; requested/observed profile, helper outcome, limitations and Stage 2
disposition are recorded in `findings.md`. Worktree remained clean through
review collection, with the same branch and delivery HEAD.

Presiding checks after return:

- Exact-version preflight: OpenSpec 1.14.1, healthy diagnostics and correct placement.
- `openspec status --change report-governance-reset-on-kit-source-change --json` and supported Apply context: complete artifacts and 17/17 tasks, zero remaining.
- `openspec show report-governance-reset-on-kit-source-change --json --deltas-only`: 3 operations. Direct accepted/delta comparison preserves 11 unaffected scenarios, explicitly changes post-retirement qualification and adds authorized-candidate continuity.
- `openspec validate report-governance-reset-on-kit-source-change --strict`: passed.
- `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check`: passed.
- `node --test tests/documentation-target-review.test.mjs`: 2 passed, no failures/skips.
- `git diff --check`: passed.

Inspected the final full-suite log `/tmp/osgk-continuation-final-suites.log`:
118 passed, zero failures/skips. Reuse is valid because no implementation,
fixture or source-owned guidance changed after that final run; Review writes
only these records. Astra did not independently execute those tests. Automated
Evidence 1 (reset reporting/clearing), 2 (native edit → continued work and guarded
adoption) and 3 (affected suites, documentation and generation) are each
supported within tested conditions. Old stop-only evidence is superseded.
Fixture success is not live model compliance, exclusive authorship, provider
acceptance or extension reload proof. Human Acceptance 1 remains pending.

Same-context rewrite inventory and reconciliation: final findings disposition
for future reviewers; final evidence explanation for maintainers; owner-facing
result and acceptance request. Reworked the assessment to lead with continued
authorized work and separate candidate editing from adoption. Shortened the
owner request to the bounded acceptance decision. Retained exact identifiers,
test counts, profile truth, exception/containment limits, genuine qualification
stops and pending acceptance. All three targets reconciled; no new authority
or changed technical meaning. No delivery document was edited in Review.

Terminal record checkpoint: preserve substantively reviewed `a4b3a436`, create
one linked successor with only findings/evidence and the existing Execute
prefix/message. No push, installation, reload, archive or integration effect.

## Human Acceptance 1 — passed

After the stable final Change Review and its explicit acceptance question, the
owner replied “Ha pass and approve”. This passes Human Acceptance 1 and accepts
the corrected delivery at `a4b3a436`, with final review records at `36616b39`.
The decision accepts the native edit/work fixtures and controls as sufficient
for uninterrupted authorized Governance editing under delivered instructions,
with the disclosed adoption, reload and live-model judgment limitations. It
does not turn those limitations into tested guarantees.

Automated Evidence 1–3 remain supported within tested conditions; all acceptance
labels now have terminal results. Preserve both reviewed checkpoints and create
one local acceptance-record successor with the existing Execute prefix/message,
only findings/evidence. No implementation changed, so runtime evidence remains
applicable. Archive, integration, publication, installation and reload are not
performed; the current plan explicitly excludes those effects from this scope.

Same-context rewrite covered this acceptance explanation, the findings status
and the owner handoff. The rewritten passages lead with the passed decision,
retain its exact source and limitations, and distinguish accepted delivery from
separately directed completion. Required identifiers and authority boundaries
are retained; no unresolved meaning or expanded permission was introduced.

## Completion guard — archive rehearsal blocked

After Human Acceptance 1 passed, the owner approved the recommendation to
authorize Change Complete to archive and integrate. This grants that completion
sequence, subject to its guards; it does not waive conflicts or permit bypass.
Accepted checkpoint A is `abccc3e4ad88ab57d54801617df235762c36ce6e`.
Fresh `git fetch origin` qualified target T as
`db520a3c89e2bb533895103492ef8ef64fd61723` (`origin/main`). Repository policy
is balanced; the unique origin fetch/push endpoint is
`https://github.com/Domestic0641/openspec-governance-kit.git`, with complete
head mapping. The GitHub policy helper reports direct-eligible, compatible
merge commits, unprotected default branch and automatic PR head deletion.
No PR, merge, publication or deletion was attempted.

Exact OpenSpec 1.14.1 preflight is healthy and placement correct; status reports
complete planning; supported Archive context loads; strict change validation
passes. Previously verified Apply progress is 17/17 and all evidence labels
have terminal results. This is a standalone change, so origin roadmap Status
preparation is not applicable. No roadmap file was prepared or needs restoration.

Command: `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change report-governance-reset-on-kit-source-change --target-ref origin/main --json`.
Result: `merge-conflict`, only path
`.openspec-kit/docs/generated/governance-actions.html`. This confirms the earlier
reported integration risk against freshly qualified T. The temporary rehearsal
did not change active specifications, the active change or the worktree.

Change Complete stops before real archive, link rewriting, integration and
publication. No C or M exists. Incoming active-change link in the adopted
packet's disposition remains unchanged. A and its reviewed delivery ancestry
are preserved; acceptance is not revoked. Recovery owner is Change Execute:
incorporate the qualified target and reconcile the generated HTML conflict,
then Change Review requalifies affected evidence/acceptance and supplies a new
A before completion restarts. Do not add a merge in A..C or auto-resolve the
conflict inside Completion. No prerequisite is waived.

Checkpoint action: one evidence-only `complete:` successor of A, exact path
`evidence.md`, preserving all relied-upon identities. This is retained recovery
state, not successful completion. Paseo workspace `wks_85be82fdb14ea874` and its
branch/worktree remain retained; no workspace archive or cleanup attempted.

Same-context rewrite reconciled the blocker record and owner handoff: lead with
the exact conflict and recovery route, retain target/A, approval, failed guard
and unchanged-state limits; no new authority or success claim introduced.

## Execute — qualified target reconciliation

Owner instruction “Reconcile” authorizes the reported Completion recovery.
Preserve accepted A `abccc3e4` and recovery record `54adbb5f`; incorporate freshly
fetched target `920d3ce6754577778267ec06e71b033ae7d07f07`. Target advanced from
the earlier rehearsal and includes accepted completion-whitespace safeguards.
Merge parents are recovery HEAD then that exact target, before a new accepted
checkpoint is selected; this is Execute, not a merge inside Completion A..C.

The ordinary merge found only the known generated HTML conflict. Regenerated
with `node .openspec-kit/bin/generate-agent-action-catalog.mjs`; inspected the
result against both parents: exactly four source-identity substitutions, no
hand-authored projection or chosen stale side. Runtime, reset schemas, passive
notice and both runtime/Pi test suites are byte-unchanged from accepted delivery.
The existing testing-guide auto-merge retains both independent explanations.
Roadmaps equal target T; incoming target-owned packet adoption/disposition is
unchanged from T, while this change's already-authorized packet adoption remains.
No strategy correction, plan change or new implementation is introduced.

Exact-version preflight and strict change validation pass; CLI Apply remains
17/17 complete. Catalog freshness and staged whitespace checks pass. The
mid-merge session-placement diagnostic correctly reported active-git-operation;
this is the intentional authorized merge, not a claim of completed placement.
Repeat placement after committing. No unmerged index paths remain after staging
the regenerated artifact.

Proof packet: rerun runtime/Pi suites plus archive-rehearsal and documentation
checks on the combined tree; preserve Automated Evidence 1–3 and the owner's
passed acceptance unless Review identifies an affected assumption. No live model,
reload, publication, archive or integration-to-default claim. Create one
`execute: reconcile Governance source change with main` merge checkpoint,
preserving both parents, then enter Change Review Preflight automatically.

Same-context rewrite covers this recovery explanation and the owner handoff:
shortened the technical account to the conflict, generated resolution and
unchanged outcome; retained exact target, lineage, proof and permission limits.

Combined-tree proof completed: `node --test tests/agent-action-runtime.test.mjs
tests/pi-extension.test.mjs tests/openspec-archive-rehearsal.test.mjs
tests/documentation-target-review.test.mjs` passed 142 tests, zero failures or
skips (log `/tmp/osgk-reconcile-tests.log`). This supports unchanged runtime
contracts and the newly inherited rehearsal checks under fixture conditions.

## Reconciliation Review and renewed Completion admission

Bounded context-integrated Review of `5643fd30` is stable; see findings. The
exact-SHA session check passes. An attempted literal `--checkpoint HEAD` was
refused as checkpoint-mismatch; supplying the actual SHA resolved that input
error without changing placement. No check was waived.

Rehearsal against T `920d3ce6754577778267ec06e71b033ae7d07f07` passed:
source `5643fd30ab0a78c6341485c52b623d409374f8cd`, prospective tree
`ba0033a1fe1844537013a0a25532407cf8b424f6`; synchronized-specs and
prospective-integration raw status 0, empty stdout/stderr, no findings/proofs.
No preserved-evidence exceptions or EOF correction are needed.

Completion link inventory: one outbound proposal link to the adopted archived
improvement needs one extra `../` after the move; one incoming disposition link
needs the actual dated archive destination. No other Markdown links/images or
executable dependencies target the active change. Precomputed archive location
is `openspec/changes/archive/2026-10-16-report-governance-reset-on-kit-source-change`.
No roadmap origin Status edit applies to this standalone change. Published
strategy at T is unchanged by this delivery; no material strategic consequence
or separate roadmap follow-up identified. Recovery ancestry is retained in A.

Create one local Execute review-record successor preserving `5643fd30`; its
identity is the renewed accepted A. Existing owner completion approval remains
applicable. Proposed C will contain only this archive/spec merge, two exact link
rewrites and completion evidence. Intended M has parents T then C. Balanced
policy and direct-eligible GitHub route permit the approved integration/default
publication after fresh guards; retain workspace and its local branch. No topic
remote ref currently exists, so no remote topic deletion is necessary.

## Completion transaction — archived, final whitespace guard blocked

Renewed accepted A is `5990f6bd4ba1cf5e8d2709ab1691c306057ae508`.
Rehearsal repeated at that exact A and T `920d3ce6`: passed, prospective tree
`21c8f361ddd6ac5692f77ee55a39a2ec9d1f32e1`; both raw whitespace checks
returned 0 with empty output, no findings or proofs. No spec-EOF correction was
prequalified. Main worktree was clean at T and GitHub policy was direct-eligible.

`openspec archive report-governance-reset-on-kit-source-change --json --yes`
succeeded once, without warnings: archived as
`2026-10-16-report-governance-reset-on-kit-source-change`, specsUpdated true,
2 added, 1 modified, 0 removed/renamed. Active path is absent and actual archive
is present. Inspected synchronized requirement/scenario changes. The archive
serializer also removed blank separators before Requirements; no requirement
meaning was lost. Strict specs validation passed all 23 specs.

Applied the two precomputed link rewrites: archived proposal to the adopted
improvement, and adopted disposition to the actual archive. Both resolve.
No roadmap Status or strategy edit was made. Reconciliation tests remain 142
passed with zero failures/skips; no implementation changed during Completion.

Post-transaction `git diff --check` reports exactly:
`openspec/specs/agent-action-runtime/spec.md:2342: new blank line at EOF.`
This differs from the clean rehearsal and was not prequalified for normalization.
Completion stops under its actual-output-drift/final-validation guard. Preserve
the generated bytes and successful archive; do not silently trim, repeat archive
or move the change back. No prerequisite is waived. Diagnosis or exact supported
formatting recovery is pending; archive success is not integration success.

Create one evidence-only-of-recovery completion checkpoint containing the actual
archive/spec/link effects and this record, with `complete:` prefix. This retains
the coherent partial transaction for recovery despite the recorded whitespace
failure; it is not an eligible final integration C. Preserve A and all prior
recovery ancestry. No M, main mutation, push, topic deletion or workspace cleanup
occurred. Workspace `wks_85be82fdb14ea874` and its branch remain retained.

Same-context rewrite reconciled the transaction result and owner handoff to
distinguish successful reconciliation/archive from blocked final integration;
retained the exact diagnostic, clean rehearsal counterevidence, actual paths,
acceptance and recovery limits. No success or authority was inferred.

## Completion recovery — DIRECT spec correction (owner-approved)

Root cause of the final whitespace-guard stop: the real archive ran in a Codex
session without the Pi runtime guard, so bare `openspec` resolved to global
1.8.0 while rehearsal used pinned 1.14.1. Disposable reproductions from A
`5990f6bd` matched 1.8.0 byte-for-byte to the committed spec and 1.14.1 to the
clean rehearsal. Governance refused to reframe the archived change
(`archived-target-requires-owning-route`), so the owner approved DIRECT:
replace `openspec/specs/agent-action-runtime/spec.md` with the pinned 1.14.1
archive output (three blank-line differences only), then integrate and push.
`git diff --check` from A and strict spec validation (23/23) pass. These are
DIRECT effects, not lifecycle passes; accepted behavior is unchanged.
