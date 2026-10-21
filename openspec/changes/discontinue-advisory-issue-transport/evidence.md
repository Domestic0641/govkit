# Execution evidence

## Baseline and admission

- Reviewed base: `aeb17c6a24646cfefb176bc9d70e71f9a77f8598`; canonical change branch and registered worktree match; clean at admission. Actual Paseo startup cwd and `PASEO_AGENT_CWD` match. OpenSpec 1.14.1 preflight and Doctor passed; Apply reports 10 tasks. No competing active change or overlapping dirt was found.
- Execution authority: approved Plan Review round 3 handoff. No acceptance, archive or publication is inferred.

## Task 2.1

Implemented the design realization in `external-advisory.md`: manual summary/packet return, link-only refusal, removal of Issue receipt and closure, preservation wording and authority boundary. Compared the diff against D1, D2 and D4: receiving steps 1–5 and outbound checkpoint publication and delimiters are unchanged. No executable mechanism was added.

Writing reconciliation: invoked same-context rewrite for the changed outbound paragraph, Return, Receive, preservation and authority passages. Readers are advisors and governed receivers; their path is prepare → return → qualify → preserve. Replaced the eleven transport steps with three manual-return steps, keeping packet content and the multiple-packet exception. Retained precise authority and applicability terms because simplifying them would weaken the boundaries. Reviewed candidate text against the source and realization table; no unresolved meaning.

## Task 2.2

Removed both Operations Issue sections and the obsolete GitHub-only intake sentence. Diff inspection confirms generic checkpoint, publication, transfer and recovery procedures remain unchanged. Same-context rewrite compared the retained introduction with “Operations supplies checkpoint, publication, exact-state transfer and recovery mechanics”; retained the original introduction because it already names those exact owners and reuse boundary. Deleted procedures need no replacement mechanics.

## Task 2.3

Reconciled Review & Response, Improvement Proposals, Harness Workspaces and Documentation against the design table. The review response now returns summary then packet manually without duplicating the owner briefing; preservation remains a receiver duty. Removed the three obsolete transport allowances and renamed the draft source.

Writing reconciliation: same-context rewrite covered those changed passages for advisors, receivers and document planners. Simplified the review sequence to the canonical return link and local preservation boundary; removed obsolete allowances without replacement. Retained the no-Issue capture sentence and draft-preservation procedure because they still state unchanged safeguards precisely. Diff comparison found no new mechanics or unrelated change.

## Task 3.1

Deleted the Issue-backed locator field from the packet template and the transport allowance from the capture guide. Compared the remaining receiving fields and capture approval instructions with the source: unchanged. Same-context rewrite considered both deleted passages for packet authors and capture users; removal is the faithful simplification because manual return needs no replacement field or allowance.

## Task 3.2

Updated the five receiving skills and Change Update exactly as listed in the design. Removed Issue retrieval instructions and transport exceptions; external review assignments now end with manual summary/packet return. Kept workflow admission, applicability, Stage 2 and local fidelity duties.

Writing reconciliation: same-context rewrite covered the outbound review paragraphs, removed receipt/exception lines, and three fidelity passages. Readers are lifecycle agents; their next action is now linked directly to the shared return procedure. Simplified the two outbound sequences and removed obsolete allowances. Retained the precise local-source and Stage 2 requirements, changing only the source naming. Compared all six skill diffs with the design table; no unresolved ambiguity or new behavior.

Plan-relative simplification: baseline was the reviewed realization table; challenge was whether any new mechanism was necessary. Reconciliation: documentation removal and canonical links fully satisfy the local procedure change; no code, tests, helper or replacement transport was added.

## Automated Evidence 1: No live advisory-return Issue wording remains

Search: `grep -rnE "Issue|publication|publish|return surface|receiver handoff|Receiver Handoff|closure|comment"` over the proposal's live roots. The equivalent Python regular-expression scan records every matched line and its disposition in [wording-audit.txt](evidence/wording-audit.txt) (1051 hits). Accepted-spec hits are interpreted together with the reviewed delta, not edited during execution. Remaining hits concern generic feedback/comments, Git or release publication, capture's Issue prohibition, the new link-only refusal, or generic lifecycle authority/closure.

The sweep exposed stale return-completion wording in the approved packet template. Replaced it with summary-then-packet manual return and no duplicated briefing; this preserves D1 and adds no effect or requirement. Same-context rewrite simplified that actual template paragraph for packet authors, compared it with the original and D1, and retained the packet-format exception unchanged. Also repaired the dangling semicolon left by deleting Operations' obsolete sentence. No live Issue transport procedure remains. This is source inspection, not proof of agent compliance.

## Automated Evidence 3: The plan and kit stay valid — partial

- `openspec validate discontinue-advisory-issue-transport --strict`: passed on OpenSpec 1.14.1.
- `node --test tests/documentation-target-review.test.mjs`: 2 passed; [output](evidence/anchors.log).
- The planned `node --test tests/` is not supported by this Node 22 invocation: it tries to load the directory as a module. Replaced with `node --test tests/*.test.mjs`, preserving the suite obligation: 310 tests, 307 passed, 2 skipped, 1 failed. [Output](evidence/full-tests.log).
- The failure is a load-time `ERR_MODULE_NOT_FOUND` for the package `@earendil-works/pi-coding-agent`, required by `agent-action-runtime.test.mjs`. `package.json` pins 0.84.4, but it is not installed in this worktree. No installation attempted: setup effects have no envelope grant. The globally installed running Pi is not a substitute for the pinned test prerequisite.
- Practice archive initially refused untracked `evidence.md`; this is an apparatus precondition, not a spec failure. Re-run from the recovery checkpoint below.
- `git diff --check`: passed before checkpoint.

## Task 5.4 / Human Acceptance 1 preview

At Change Review, show the owner Automated Evidence 4's eventual session ID and receipt/disposition record. Ask whether pasting the complete return into a qualified session, with no Issue step, matches their intended use. Automated Evidence 4 is pending; the preview is prepared, not presented as successful proof. No owner answer or acceptance is recorded.

## Execute escalation to Plan Review Stage 2

Execution remains incomplete. No Issue was read or deleted, no fresh proof session was started, no dependency installed, and no publication performed.

1. **Missing effect envelope (new blocker, zero correction cycles).** The design has no `## Effect envelope`. Execute's authority gate says a plan without it grants local delivery only, and prose outside it is not an effect grant. D3 and the owner record explicitly approve deletion of the 30 named Issues, including irreversible loss, but are outside an envelope. Task 4.1 therefore cannot run. Task 5.3's fresh proof session likewise lacks a delivery-session entry. Recommendation: Plan Review reconcile the existing exact owner deletion approval with the required envelope through Change Update, and obtain any genuinely missing protected-meaning approval for the session grant. Preserve the exact D3 list, no-review direction and irreversible-loss disclosure; do not ask for the same deletion confirmation again merely because its record placement was deficient.
2. **Missing pinned test prerequisite (new blocker, zero correction cycles).** The suite reaches the real test boundary, then cannot resolve the pinned Pi SDK. Fast check: test load failure plus `package.json` pin. No installation tried without a setup grant. Recommendation: include bounded project-local dependency readiness in the envelope, then run the failed suite with the pinned package. Retain the 307 passing and 2 skipped results with their scope; they do not make the full suite pass.

Independent safe work completed: tasks 2.1, 2.2, 2.3, 3.1, 3.2, 5.1 and 5.4. Remaining tasks: 4.1, 5.2 and 5.3. No safe implementation work remains before resolving these grants/prerequisites; local checkpoint and archive rehearsal only remain. The manual-only procedure is locally delivered, but the confirmed complete outcome is not yet achieved.

Handoff scope: immutable reviewed base `aeb17c6a24646cfefb176bc9d70e71f9a77f8598`; exact paths are the fourteen design-listed implementation files plus this change's tasks, evidence record and evidence directory. No accepted specs, planning meaning, roadmap or review dispositions changed. This is a partial recovery checkpoint, not Change Review delivery. Source session: `01a15fb4-27e1-7333-ba1c-bcbbf8d3624a`; run: Execute for `discontinue-advisory-issue-transport`. Evidence audit and test logs are observations, not proof of model judgment or Human Acceptance. Rewriting this record kept the owner direction, failure results and missing grants explicit; no unresolved finding is represented as passed.

## Recovery-checkpoint validation

Partial recovery checkpoint: `d52439875918d2219eefd927c215a10ba319dc27`, successor of the reviewed base. The staged whitespace check exposed trailing spaces emitted by Git in the captured test log. The ordinary check therefore did not pass for those raw bytes; its earlier result applied only to tracked implementation edits. Preserve the captured output unchanged rather than silently normalize evidence.

Rehearsal first reported those twelve log-whitespace findings. Re-ran `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change discontinue-advisory-issue-transport --target-ref main --preserved-evidence openspec/changes/discontinue-advisory-issue-transport/evidence/full-tests.log --json`: **passed**, no paths, exact captured-log bytes preserved. Synchronized specs and prospective integration passed under the bounded evidence policy. This resolves the rehearsal apparatus failure, not the missing test prerequisite or full-suite obligation. The checkpoint is retained because this observation relies on its exact bytes; the current record update is its linked evidence-only successor. No further implementation or external effect is performed before Plan Review.

## Task 5.5 — pinned dependency readiness

At resumed checkpoint `0cb54803ce49e8cefa755eafbf2ff3f2f64eafed`, `npm install --no-save --package-lock=false` completed successfully under envelope entry 3. The installed package reports 0.84.4. `git status --short` was empty after installation: no tracked files or lockfile changed. No global install was performed.

Writing reconciliation: simplified this readiness entry to command, observed version and scope checks; retained the exact version and checkpoint for reproducibility.

## Automated Evidence 2: The listed Issues are deleted

Task 4.1 passed: all 30 D3 numbers were deleted from `Domestic0641/openspec-governance-kit` using `gh issue delete <n> --yes --repo Domestic0641/openspec-governance-kit`. Every deletion exited 0; no retry was needed. No Issue content was reviewed. Each subsequent `gh issue view <n> --json number,state` reported that the Issue could not be resolved. `gh issue list --state open --limit 1000 --json number` returned `[]`. The per-number results are in [issue-deletion.json](evidence/issue-deletion.json). Deletion is irreversible; no other Issue was touched.

The initial verification checker expected different capitalization and wording from gh's actual not-found message. Corrected the checker to match the observed message case-insensitively and repeated read-only verification; no deletion was repeated.

Writing reconciliation: simplified the result to exact scope, commands, outcomes and limitation; retained the irreversible-loss boundary and checker correction.

## Resumed Automated Evidence 3 — validation results

At `0cb54803` plus the task 5.5 environment setup, strict OpenSpec 1.14.1 validation passed. `node --test tests/documentation-target-review.test.mjs` passed. `node --test tests/*.test.mjs` passed: 423 tests, 421 passed, 2 skipped, 0 failed (152.4 seconds). The expanded count reflects successful loading of the previously missing SDK-dependent tests. Existing tasks 2.1–3.2, Automated Evidence 1 and Human Acceptance 1 preview remain valid and are reused. `git diff --check` passed.

Practice archive requires the new deletion evidence file to be tracked at HEAD. Its first attempt stopped on that apparatus prerequisite, before proving applicability; checkpointing the evidence supplies it. This is a resumed Execute recovery checkpoint, not completed delivery. Source session `bec4969d-60a0-497c-8310-caa83da72e4e`; immutable reviewed base `0cb54803ce49e8cefa755eafbf2ff3f2f64eafed`. Exact checkpoint paths: this evidence record, tasks.md and evidence/issue-deletion.json. No overlap or unrelated dirt. Selected action: first `execute:` working successor, preserving the reviewed predecessor.

Writing reconciliation: simplified the validation account to commands, observed counts, retained evidence and the rehearsal prerequisite. No pass is claimed for pending rehearsal or AE4.

## Automated Evidence 3: The plan and kit stay valid — passed

Practice archive at recovery checkpoint `9a2f348da873ac88aff30934acfff7f1d530491a` passed against `main` (`25154c6b`). Synchronized specs and combined delta expectations passed. The same twelve raw-log whitespace findings remain classified as preserved evidence, not waived or raw-check passed. Alongside the passing strict validation, anchor tests, full suite and current diff check recorded above, this completes task 5.2. The rehearsal relies on `9a2f348d`; preserve that commit.

Writing reconciliation: shortened the result to the checkpoint, observed pass and unchanged raw-log limitation.

## Execute escalation — AE4 admission conflict

Remaining task: 5.3 only (10/11 complete). No proof session has started, no packet has been presented as completed external review, and no acceptance is inferred. Tasks 5.5, 4.1 and 5.2 are complete; earlier valid evidence is preserved. No independent safe delivery task remains.

Required result: a fresh governed session receives a Change Review Stage 1 packet for this change at the delivery checkpoint, qualifies its workflow and reaches Stage 2 disposition of every finding without Issue steps. Current `osgk-change-review` Eligibility and Authority gate require completed delivery; Execute steps 9 and 11 require every task and its evidence complete before Change Review. Task 5.3 therefore depends on admission that completing task 5.3 is required to obtain. The plan's effect grant permits the session cost but does not waive workflow admission. This is a plan-level prerequisite contradiction, not a failed model run; zero corrections or live attempts.

A second launch prerequisite also needs resolution: Harness Workspaces' same-stage work route requires owner-approved exact task text and a model/thinking choice for every work launch. The confirmed envelope describes the proof purpose and effects but supplies neither a verbatim work-session task approval nor that pair. A normal lifecycle handoff cannot silently replace the bounded proof: it would transfer lifecycle ownership and allow routing that envelope entry 2 prohibits. No launch was attempted.

Recommendation to Plan Review Stage 2: resolve the sequencing/admission conflict explicitly while preserving AE4's actual receipt and per-finding Stage 2 obligation, exact checkpoint, no-Issue boundary and bounded evidence-only writes. Options include a qualified bounded receipt-proof route under Execute, or an explicitly staged delivery/review proof that leaves AE4 pending until its observation exists; assess whether either changes protected meaning before Update. Resolve the appropriate work-launch approval/pair through the canonical launch route, without treating this session's launch approval as reusable. Do not waive or mark AE4 passed, invent a finding, or substitute a link-only test. Preserve completed deletion and test evidence; neither needs repeating for an evidence-strategy-only correction.

Checkpoint action: the rehearsal substantively relied on `9a2f348da873ac88aff30934acfff7f1d530491a`; preserve it. Create one linked `execute:` successor for task 5.2 completion and this escalation record, exact paths evidence.md and tasks.md. Source owner remains Execute; recipient is Plan Review Stage 2 under the existing plan-confirmation authority. No publication or remote host action.

Writing reconciliation: rewrote the escalation for the receiving planner around the required result, exact admission conflict, launch prerequisite, options and preserved evidence. Retained both canonical gates and all effect limits; no missing proof is described as successful.

## Task 5.3 — Change Review receipt handoff

Saved [the complete Stage 1 input packet](evidence/change-review-stage1-packet.md), inspected at `6d3e7a6eb9c0f9fff6339c4332a001651f01f4f6`. It includes CR-AE4-1, a supported inconsistency in the removed closure requirement's explanatory rationale. It is execution-produced input, not a claim of external or independent review. The delivery successor adds only this packet, this record and the task ledger.

Automated Evidence 4 remains **pending**. Under round 5 option 1 and envelope entry 2, the fresh Change Review session must qualify its workflow, verify packet applicability, disposition every finding and record its actual session ID and no-Issue receipt steps. Human Acceptance remains pending. Preserve completed evidence: no deletion, test suite or rehearsal was repeated.

Writing reconciliation: rewrote the packet for the receiving reviewer around provenance, applicability, the exact observed sentence, proposed bounded response and preserved proof. Replaced an ambiguous “review complete” framing with explicit execution-produced input and independent-review limitations. Simplified this entry to saved source, remaining observation and unchanged evidence. No authority or pass claim was added.

## Change Review round 1 — first delivery

- **Session:** Pi session `01a15fc7-7414-72af-a215-c8cbcb2692b4`, Paseo agent `69d8fc90-e35b-45eb-996d-3838a891ee4d`. This is a fresh session started by the owner-approved handoff ("approve option 1", envelope entry 2) with the saved Stage 1 packet as its feedback.
- **Provenance / coverage:** `human` (an owner-approved launch) / `new` (first complete delivery). Stage 1 runs context-integrated in this session, as required for human entry. Round 1 of the review limit.
- **Baseline:** `change/discontinue-advisory-issue-transport@5f172e8ddfdf9466911ab0a928dc4f5f600f2dfe`, clean. The branch and Paseo cwd match the canonical worktree.
- **Workflow qualification:** the GOVERNED frame was established for target `discontinue-advisory-issue-transport` with entry `osgk-change-review` and placement `matched`. `openspec status` and Apply instructions resolved; the CLI reports 11/11 tasks complete. `openspec validate --strict` passes.

### Automated Evidence 4 — observed receipt

- **Applicability check:** `git diff --stat 6d3e7a6e 5f172e8d` shows exactly the three declared task-5.3 paths: the packet, `evidence.md` and `tasks.md`. The repository, target and branch match the packet. The packet was accepted as execution-produced input. It was not treated as an independent review.
- **Stage 2 disposition of each finding:** the packet contains one finding, CR-AE4-1. Its disposition is recorded below.
- **Issue steps:** none. This session ran no Issue retrieval, comment, closure or `gh` command, and needed none.
- **Result:** **passed**. The pasted packet was received completely, the workflow was qualified, applicability was checked and the finding reached a Stage 2 disposition, all without any Issue step.

### Stage 1 — delivery inspection

- Every live kit path was searched for advisory Issue-transport wording (`issue-backed`, `return issue`, `issue locator`, `receiver handoff`, `issue transport`, `advisory issue`). The only hit is the intended "no … receiver handoff follows" sentence in `external-advisory.md:78`. Receive step 82 carries the link-only refusal (D2). This is consistent with the AE1 audit.
- The implementation diff is limited to the 14 files in the realization table, with 31 insertions and 169 deletions. The change removes procedure and adds no mechanism, test or helper. There is no overbuild.
- **Reused evidence:** AE1 and AE2 (30 deletions; `issue-deletion.json`); AE3 (full suite 421 passed / 2 skipped / 0 failed; strict validation; anchors; diff check; practice archive passed at `9a2f348d` and again at `8e5a32c2`). Since those runs, the delta specs and implementation are unchanged; later commits touched only records and plan records. No assumption is invalidated, so nothing was rerun. The 12 raw-log whitespace findings remain classified as preserved evidence, not as passed.
- **Archive applicability:** the delta specs have not changed since the passing rehearsal at `8e5a32c2`, so that result is reused.
- **Outcome:** manual return is now the only advisory return route, receivers refuse link-only returns, and the legacy Issues are deleted. The confirmed outcome is achieved within the tested conditions. No system-owned work moves to the user.

### Stage 2 — CR-AE4-1

- **Finding:** the `**Reason**` line on the REMOVED requirement "Return Issues stay open until separately authorized closure" (`specs/governed-work/spec.md:279`) says legacy Issues "are left unchanged". D3 and AE2 record that they were deleted.
- **Assessment:** the finding is confirmed. The statement is stale rationale text. It is not a requirement, scenario or migration instruction. OpenSpec archive removes the requirement, and the Reason text does not enter the canonical specs. The authoritative records of the deletion are D3, the proposal and AE2, and all three are correct. The stale clause changes no accepted behaviour, task or evidence obligation.
- **Disposition:** **accepted as a minor observation, no correction required.** It is nonblocking for acceptance and creates no plan-change route. The owner may still ask for the suggested one-line wording fix through Change Update before Change Complete. This review does not edit plan artifacts.

### Human Acceptance 1

**Passed.** At the acceptance gate the owner answered "Accept and complete" after the AE4 record was presented. They confirmed that pasting a complete return into a qualified session, with no Issue step, is their intended route. CR-AE4-1 is accepted without correction. The same answer approves Change Complete.
