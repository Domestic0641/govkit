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

## Completion guard and practice archive

Owner authority: “Accept and complete”, followed by “Complete and integrate and publish”. Human Acceptance 1 passed; Change Review round 1 covers delivery `5f172e8d`, with record-only successors through accepted A `658e86bb578fbe007386f3bae0753c6a9f8e8da8`. CR-AE4-1 remains an accepted minor observation without correction, not a waiver or blocker. All four Automated Evidence labels and Human Acceptance 1 have terminal passed results above. OpenSpec 1.14.1 preflight, Status, Apply instructions (11/11), archive instructions and strict validation pass. Exact Paseo session placement passes; workspace `wks_315453053484f8e5` is retained.

B and T are `25154c6bb07e9898d3e128a3fb0a20e59fa5d1d6`, verified against published origin/main. Policy is balanced; GitHub reports direct-eligible and merge-commit compatible. No recovery tip is excluded. All completion history descends from unchanged A. The other active worktree is separate; primary untracked `.osgk/` and `dist/` are outside this write set and remain untouched. No implementation changes or test reruns are needed: reviewed implementation and test premises are unchanged.

Direct delta comparison verifies every MODIFIED/REMOVED target exists; the five MODIFIED requirements preserve all accepted scenario names (governed-work: 2, 1, 2, 2; governed-review: 2). Replacements and removals follow design D5's explicit manual-only migration; no capability directory is retired. The no-sole-memory rule moves into incorporation; unaffected non-Issue scenarios remain in the reusable-work replacement. No note-bearing content is silently discarded. The reviewed stale REMOVED rationale remains historical only.

Link inventory: five inline Markdown links in evidence.md, all relative to evidence/ and preserved unchanged by the directory move. No reference links, images, external links or fragment-only links occur. Repository-wide incoming-path scan finds only the roadmap identity and historical review identity, neither an active-path dependency. No executable dependency needs rewriting. No improvement packet was used (proposal scan); complete inherited history has no improvement or roadmap effects before completion.

Prepared origin status from T: `roadmaps/direct-integration-and-clean-branches/roadmap.md`, heading “4. Discontinue advisory Issue transport”; replace only its one-line Proposed Status with Done and the relative archive link. Preparation-entry bytes equal T and are saved outside the repository; no unrelated dirt overwritten. The prospective roadmap tree has exactly this one permitted difference.

Practice archive command: `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change discontinue-advisory-issue-transport --target-ref 25154c6bb07e9898d3e128a3fb0a20e59fa5d1d6 --roadmap-file roadmaps/direct-integration-and-clean-branches/roadmap.md --preserved-evidence openspec/changes/discontinue-advisory-issue-transport/evidence/full-tests.log --json`. Result passed; synchronized specs raw whitespace status 0; prospective integration raw status 2 for twelve byte-identical captured-log findings. These are preserved-evidence, not a clean raw check or waiver. No spec-output correction is needed. Full diagnostics and byte/digest proofs follow.

```json
{
  "status": "passed",
  "paths": [],
  "detail": null,
  "whitespace": {
    "source": "658e86bb578fbe007386f3bae0753c6a9f8e8da8",
    "target": "25154c6bb07e9898d3e128a3fb0a20e59fa5d1d6",
    "tree": "6bbf46eaa767a79bdffd15ed747acb22320ff981",
    "checks": [
      {
        "name": "synchronized-specs",
        "status": 0,
        "stdout": "",
        "stderr": ""
      },
      {
        "name": "prospective-integration",
        "status": 2,
        "stdout": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log:340: trailing whitespace.\n+# hint: \nopenspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log:342: trailing whitespace.\n+# hint: \nopenspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log:345: trailing whitespace.\n+# hint: \nopenspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log:1326: trailing whitespace.\n+# hint: \nopenspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log:1328: trailing whitespace.\n+# hint: \nopenspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log:1331: trailing whitespace.\n+# hint: \nopenspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log:1366: trailing whitespace.\n+# hint: \nopenspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log:1368: trailing whitespace.\n+# hint: \nopenspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log:1371: trailing whitespace.\n+# hint: \nopenspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log:1382: trailing whitespace.\n+# hint: \nopenspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log:1384: trailing whitespace.\n+# hint: \nopenspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log:1387: trailing whitespace.\n+# hint: \n",
        "stderr": ""
      }
    ],
    "findings": [
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
        "line": 340,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "658e86bb578fbe007386f3bae0753c6a9f8e8da8",
          "source": "openspec/changes/discontinue-advisory-issue-transport/evidence/full-tests.log",
          "destination": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
          "sourceBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15",
          "destinationBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
        "line": 342,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "658e86bb578fbe007386f3bae0753c6a9f8e8da8",
          "source": "openspec/changes/discontinue-advisory-issue-transport/evidence/full-tests.log",
          "destination": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
          "sourceBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15",
          "destinationBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
        "line": 345,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "658e86bb578fbe007386f3bae0753c6a9f8e8da8",
          "source": "openspec/changes/discontinue-advisory-issue-transport/evidence/full-tests.log",
          "destination": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
          "sourceBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15",
          "destinationBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
        "line": 1326,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "658e86bb578fbe007386f3bae0753c6a9f8e8da8",
          "source": "openspec/changes/discontinue-advisory-issue-transport/evidence/full-tests.log",
          "destination": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
          "sourceBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15",
          "destinationBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
        "line": 1328,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "658e86bb578fbe007386f3bae0753c6a9f8e8da8",
          "source": "openspec/changes/discontinue-advisory-issue-transport/evidence/full-tests.log",
          "destination": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
          "sourceBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15",
          "destinationBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
        "line": 1331,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "658e86bb578fbe007386f3bae0753c6a9f8e8da8",
          "source": "openspec/changes/discontinue-advisory-issue-transport/evidence/full-tests.log",
          "destination": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
          "sourceBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15",
          "destinationBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
        "line": 1366,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "658e86bb578fbe007386f3bae0753c6a9f8e8da8",
          "source": "openspec/changes/discontinue-advisory-issue-transport/evidence/full-tests.log",
          "destination": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
          "sourceBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15",
          "destinationBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
        "line": 1368,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "658e86bb578fbe007386f3bae0753c6a9f8e8da8",
          "source": "openspec/changes/discontinue-advisory-issue-transport/evidence/full-tests.log",
          "destination": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
          "sourceBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15",
          "destinationBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
        "line": 1371,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "658e86bb578fbe007386f3bae0753c6a9f8e8da8",
          "source": "openspec/changes/discontinue-advisory-issue-transport/evidence/full-tests.log",
          "destination": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
          "sourceBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15",
          "destinationBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
        "line": 1382,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "658e86bb578fbe007386f3bae0753c6a9f8e8da8",
          "source": "openspec/changes/discontinue-advisory-issue-transport/evidence/full-tests.log",
          "destination": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
          "sourceBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15",
          "destinationBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
        "line": 1384,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "658e86bb578fbe007386f3bae0753c6a9f8e8da8",
          "source": "openspec/changes/discontinue-advisory-issue-transport/evidence/full-tests.log",
          "destination": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
          "sourceBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15",
          "destinationBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
        "line": 1387,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "658e86bb578fbe007386f3bae0753c6a9f8e8da8",
          "source": "openspec/changes/discontinue-advisory-issue-transport/evidence/full-tests.log",
          "destination": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
          "sourceBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15",
          "destinationBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15"
        }
      }
    ],
    "proofs": [
      {
        "sourceCheckpoint": "658e86bb578fbe007386f3bae0753c6a9f8e8da8",
        "source": "openspec/changes/discontinue-advisory-issue-transport/evidence/full-tests.log",
        "destination": "openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/evidence/full-tests.log",
        "sourceBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15",
        "destinationBlob": "8ba365a31c86ab0e574b80dd7a15395463e50a15"
      }
    ]
  },
  "syncedSpecs": {
    "openspec/specs/agent-action-runtime/spec.md": "6ea9d8be38c9d781ca5d1efbda25eeb50bea2f11c41b62e0cfe2b6328ee6b46b",
    "openspec/specs/change-completion/spec.md": "f6180f93ca040915af571a826549863a7739064d15e5207d6ee70ebdba39e4df",
    "openspec/specs/change-execution/spec.md": "0a85643ba43e3917220c32081b08936b0634fb520acf56cb587608985b7c75dd",
    "openspec/specs/change-initiation/spec.md": "1e8c882d3e27238004945b4ec135ebd50e695cf2125faa26e6edb3143c308061",
    "openspec/specs/change-review/spec.md": "2c1f3df2fa13d2e298d99db2f59ae9aca0c9b5183098bee53875cebcf162920e",
    "openspec/specs/change-update/spec.md": "8291a93b748eb63d7f7d5ab806de65cfddfd9d6df4f49d79286230fe254ffb6b",
    "openspec/specs/default-branch-integration/spec.md": "e8965923894425e7ca43a1746a375db9792a9b0e25d18da27232ad92080d71d8",
    "openspec/specs/distribution-boundary/spec.md": "35a07304d7bac1e08c05843745bab01521b267455f74da6a5f49535e95f61841",
    "openspec/specs/documentation-management/spec.md": "9a84bcc3ee938ae715c7aef52e4bd0f4aad929c41b430e8c1d86c3ac2ee73e28",
    "openspec/specs/evidence-driven-exploration/spec.md": "3f5ce90be22dbacfb6d00ed0754a381191763d3072092f31347bf8432b4d0495",
    "openspec/specs/experiment-readiness/spec.md": "454ecfa85efe7875af6006edcb8b68b034279f0499ed2c87f9a9e37403189c82",
    "openspec/specs/governance-action-qualification/spec.md": "cf364cb87f527e83794c7501836b7c5cc766d26a23c737e75b50bea6c6b701b0",
    "openspec/specs/governed-review/spec.md": "b0737a97c9d4be43519a9fb8b1872df74c07e45b49b6d36da5e03a0594c95cf1",
    "openspec/specs/governed-work/spec.md": "4a74d0e5547b26db92de51209591d1686136bd00ee7bb78d2acd40f49ab32bdd",
    "openspec/specs/improvement-reporting/spec.md": "07f7e28b16ce86c48f470af2288657ecf0d53228002f063b9b9419777a655d22",
    "openspec/specs/openspec-runtime-integration/spec.md": "c50cb0686858fc9427299caa5ed135c0e5d919a0a4b314d37052110c0bfa816b",
    "openspec/specs/plan-review/spec.md": "ef014d041ef97e0154cb012fdd1f12f49bcd0a1572add8e75a3d02ef69dd790c",
    "openspec/specs/private-release-acquisition/spec.md": "61cde3de1894a7bcc23d24dade97649d73ec2e0812f1129ee3497cfee4c90f8a",
    "openspec/specs/project-runtime-selection/spec.md": "c2c5398b25105399ca95df26fc395bcb3f6b18b627b95a008ba006787edec5b2",
    "openspec/specs/release-readiness/spec.md": "6a3cea0bcda033d16eb18212314771bd16a31f826f8102803d66219d290ebc6d",
    "openspec/specs/roadmap-development/spec.md": "5e543708b9309d2bae4a63e161ab0a944feac8207c4d7c3482695086d487319d",
    "openspec/specs/same-context-rewrite/spec.md": "a2a25a277b56eff24ff4ec6c13c87b904e1b6865af800069c7ea4aec4846393c",
    "openspec/specs/toolkit-installation/spec.md": "7d017eb6719b07705c7b82a1bfdee341baa5be00392b3b5ee96e3ae7e2c64ef7",
    "openspec/specs/toolkit-upgrade/spec.md": "2e01cd4bdacda5495246b666e5a50ac8a3aa2e656aa8131fa2f3c6dab262c3c0"
  },
  "specCombination": {
    "status": "passed",
    "comparisons": [
      {
        "path": "openspec/specs/governed-review/spec.md",
        "merged": "6273f4abdf7fcd76a2b0e913f9452602aa2d52413b3a0ea2566d78cb508e6651",
        "expected": "6273f4abdf7fcd76a2b0e913f9452602aa2d52413b3a0ea2566d78cb508e6651"
      },
      {
        "path": "openspec/specs/governed-work/spec.md",
        "merged": "5f1f578cfccdc2c24b228ed64dd10c810cb287c2ab4d55963afc9779411af7d0",
        "expected": "5f1f578cfccdc2c24b228ed64dd10c810cb287c2ab4d55963afc9779411af7d0"
      }
    ]
  }
}
```

## Actual archive and pre-integration result

The pinned archive transaction ran once and succeeded without warnings: archive `openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport`; 4 requirements added, 5 modified, 21 removed, none renamed. Both governed-work and governed-review were synchronized. Immediate compare-synced against the saved passing rehearsal returned passed, with no differing paths; no correction was applied. Every other spec retains rehearsal bytes. Active change absent; exactly one archive exists. All five original relative links resolve from the archived evidence record; no rewrite was necessary. Strict canonical validation: 24 passed, 0 failed. Ordinary completion-owned diff whitespace check passed.

Latest published roadmap was consulted at T `25154c6b`: item 4 matches the accepted result, but all five items are now Done. This is material reconciliation input under Roadmaps' one-time rule. After integration and cleanup, continue separately into Roadmap Develop for `direct-integration-and-clean-branches`, with this accepted archive, T, the qualified single Status edit, and the question whether to archive the completed objective. No objective archive, strategic text or additional roadmap edit enters C. Protected-strategy confirmation and separate publication approval remain required.

Checkpoint choice: this is the first completion-owned checkpoint, a `complete:` descendant of accepted A; preserve A and all earlier review/recovery identities. Exact staged scope is the selected active-to-archive directory, the two synchronized spec files, and the single origin Status entry. No implementation, packet, other roadmap or unrelated dirt is included. Integration will bind B=T `25154c6b`, C to this completion tip, and use integrate-paths unchanged with the balanced publication policy and the owner's explicit publication approval. No release grant is supplied for historical residue; current/Paseo-held branches and workspaces remain retained. The shared integrate command owns M, non-force publication, read-back and embedded cleanup; no second publication or post-merge evidence commit is planned.

Writing reconciliation: simplified the completion account to authority, exact effects, observed proof and remaining strategy decision. Preserved raw diagnostics, identifiers, review limitation and publication/cleanup boundaries.

Actual archive result:

```json
{
  "archive": {
    "change": "discontinue-advisory-issue-transport",
    "archivedAs": "2026-10-21-discontinue-advisory-issue-transport",
    "path": "/home/ubuntu/.paseo/worktrees/2zzjpg1o/discontinue-advisory-issue-transport/openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport",
    "specsUpdated": true,
    "totals": {
      "added": 4,
      "modified": 5,
      "removed": 21,
      "renamed": 0
    }
  },
  "root": {
    "path": "/home/ubuntu/.paseo/worktrees/2zzjpg1o/discontinue-advisory-issue-transport",
    "source": "nearest"
  }
}
```

## Post-archive stop — invalid final-tree invocation

The first final-tree check mistakenly supplied the staged tree object instead of the required completion commit. Raw result: `{"status":"merge-conflict","paths":[],"detail":"","resolution":[],"mechanical":false}`. This is an apparatus-input failure, not evidence of a repository conflict; no affected path or protected-meaning difference was identified. Archive and spec comparison remain successful. No integration or publication was attempted.

Recovery checkpoint `09d622736d45ef671e40080a7b451b4e62c457ea` preserves the actual archive and descends directly from unchanged accepted A `658e86bb578fbe007386f3bae0753c6a9f8e8da8`. Repeating the read-only check with that commit, the same T, A, archive path and preserved-evidence argument returned passed. The synchronized-spec raw check is 0; prospective integration raw check remains 2 solely for the same twelve proven captured-log whitespace findings. No files were corrected or merge performed. This does not erase the original failed invocation.

Judgment: no protected meaning is affected. Recommended resolution is to resume Completion from this committed archived recovery state, using the passing commit-bound final-tree proof and fresh integration guards, then integrate and publish under the owner's existing publication approval. Alternative: leave the accepted archive checkpoint local and defer integration. The workflow requires an exact owner grant for the non-serious post-archive stop resolution before proceeding. No implementation, spec meaning, acceptance or review correction is proposed. All later integration and roadmap follow-up remain pending.

Recovery location: repository `/home/ubuntu/Dev/openspec-governance-kit`; worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/discontinue-advisory-issue-transport`; branch `change/discontinue-advisory-issue-transport`; exactly one archive and no active change. Route: osgk-change-complete “Resume after the real archive”. Retain this checkpoint and its evidence successor; do not archive again. No push, integration, cleanup or strategy write occurred.

Writing reconciliation: simplified the stop report to the wrong input, observed recovery proof, unchanged accepted meaning and exact resumption decision. Retained the failed raw result and no-publication boundary.

## Approved recovery resumption

Owner answered “Yes, please integrate and completion.” to the exact request to resume integration and publication from `1688a6f5`. This grants the recommended non-serious recovery resolution; publication authority also remains “Complete and integrate and publish”. No content correction or acceptance change is needed. All archived-state admission conditions hold: accepted A unchanged, committed recovery descendant, exactly one archive, no active change, and recovery not integrated into T. Resume after the real archive, without another archive transaction.

Fresh checks: clean canonical branch and actual Paseo session; origin/main and local main still T `25154c6bb07e9898d3e128a3fb0a20e59fa5d1d6`; GitHub direct-eligible; commit-bound final-tree policy passed, with the same twelve byte-identical preserved-log findings and synchronized-spec raw check 0. No touched spec at T moved. Historical roadmap scope remains exactly the qualified item-4 Status replacement; no improvement packet effects or executable active-path dependencies exist. All completion recovery checkpoints remain in C. No overlap changed; unrelated primary `.osgk/` and `dist/` remain outside the write set.

Checkpoint action: preserve relied-upon recovery identities and add one completion-owned approval/evidence successor, then bind integrate-paths and integrate to its exact C and unchanged B/T. No post-publication evidence successor is planned. Separate all-Done roadmap reconciliation remains pending after safe integration and cleanup. Writing reconciliation: simplified the resumption account to the exact approval, satisfied prerequisites and remaining effects; preserved the earlier failure and recovery lineage.
