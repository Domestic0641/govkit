# Plan Review: proportional-fresh-context-review-routing

This change's own reviews use the routing in force at `main@03251620`.

## Round 1

### Preflight — scope the review

- **Target:** `change/proportional-fresh-context-review-routing@2829abab43c038b122928fff9eb0229e6573cc8f`. The branch is clean, its base is `03251620` (`main` and `origin/main`), and it is in its canonical worktree.
- **Readiness:** `openspec status` reports all four artifacts and `isPlanningComplete`. `openspec validate --strict` passes. Specification impact is classified, with deltas for 7 capabilities and change-update and roadmap-development marked unchanged-compatible.
- **Practice archive:** the first run at `57d081b3` returned `specs-invalid`. Three MODIFIED requirement bodies (governed-work *Review and Response owns…*, *Other shared standards…*, change-execution *Execute hands its checkpoint…*) were over 500 characters. Stage 2 dispositioned this as a wording-only plan defect. Change Update shortened the bodies without changing meaning and amended the unrelied-upon working commit. The rerun at `2829abab` returned `passed`, with no paths.
- **Entry provenance:** automatic, Change Initiate handoff.
- **Coverage:** `new`.
- **Rigor:** Deep. The change alters launch-approval behaviour, removes a public helper path and a reviewer profile, and touches 7 accepted specs.
- **Stage 1 mode:** isolated (automatic, `new`, above Verification).
- **Reviewer:** contained `pi-reviewer` through `session-handoff.mjs start --kind plan`.
  - Selection: role `plan-reviewer`, default tier, source `model-role`, setting `ask-on-escalation` (no question).
  - Requested and observed: `pi-reviewer` / `claude-bridge/claude-opus-5-5` / `medium`.
  - Session `a15f091d-4b06-40de-974c-e7027e2a3a3c`, cleaned up.
  - Post-check `completed`. Limitation: it cannot detect pushes or writes outside the worktree.
  - Validation: markers and limitations found, 17,426 bytes, no problems. The result is usable.

### Stage 1 — findings

The reviewer returned 10 findings (R1-1 to R1-10) and a Limitations section. The full text is preserved in [plan-review-r1-stage1.md](plan-review-r1-stage1.md). The reviewer ran no tools and scanned the large specs by heading and search.

### Stage 2 — dispositions

Stage 2 checked each finding against the repository. It confirmed every cited requirement heading in the accepted specs, the wrong `docs/` paths and the `composeLifecyclePacket` owner-feedback heading.

| Finding | Disposition | Correction (through Change Update) |
| --- | --- | --- |
| R1-1 Removed-reviewer requirements survive archive | Accepted, plan defect | Inventory every accepted requirement naming the contained reviewer, `--kind`, collection, post-check, intake, packet shape or profile preview; MODIFY or REMOVE each; update the design table |
| R1-2 Untouched requirements contradict chart, owner-request rule and D1 | Accepted, plan defect | MODIFY or REMOVE each cited requirement. Decision: Preflight run by the producing session **is** Plan/Change Review Preflight performed there; reword the Initiation and Execute non-review requirements to match. Retitle the change-execution requirement |
| R1-3 Chart check blocks route launches and owner requests | Accepted, plan defect | `--route` launches skip the chart check; the receiving session places its later review. An explicit owner request for a fresh review (general or isolated) records `total` coverage. Add helper tests |
| R1-4 Setting approval reads as owner authority | Accepted, plan defect | Record `launch-approval-setting` as a distinct non-owner source that approves only the launch, never the correction. Owner-words carry no setting text. A fix-route launch needs mutation authority that is already qualified; a human-entry review still stops before routing a fix without it. Restore the authority qualifier. MODIFY *The recorded approval is owner direction…* and *Covered lifecycle handoffs…* |
| R1-5 Review finding labelled owner feedback | Accepted, plan defect | A same-context planning problem is carried by reference to the checkpointed review record (`--finding-ref <path>#<label>`) under a `## Review finding` packet heading, never `--feedback-file`. Add a test |
| R1-6 Source-session rule conflicts with work packets | Accepted, plan defect | Limit the rule to lifecycle handoff packets; work packets keep their source-session reference |
| R1-7 Documentation inventory and paths | Accepted, plan defect | Add the five missed surfaces and the standards index; correct the `.openspec-kit/docs/` paths; extend the link check to every file that links into changed anchors |
| R1-8 Live checks in print mode | Accepted, plan defect | L11 `always-ask` runs as two print-mode turns of one session (`--session` continuation of the *same* test session, not a return to a lifecycle session). Follow-ups start a new print-mode session at the lifecycle point the stub log shows, using the logged packet as its prompt |
| R1-9 Names and titles | Accepted, plan defect | Fix the migration reference; retitle through REMOVED plus renamed ADDED where meaning changed; reconcile repeated scenario names |
| R1-10 Contract guarantee dropped | Accepted, plan defect, no owner decision | The helper inserted the contract only into plan/change Stage 1 packets (local and the external fallback), which this change removes with the owner-confirmed retirement of the contained reviewer. Roadmap packets were never helper-composed. Record this in D2 as a consequence; the Roadmap rule *Contract section is unavailable* remains |

No finding changes owner-confirmed protected meaning. Every one corrects the completeness or coherence of the plan within the confirmed outcome, so no new owner confirmation is needed. Route: Change Update → Plan Review Preflight, in this session.

### Change Update — Round 1 corrections

All ten findings were corrected in one batch, in a successor commit linked to `2829abab`. That commit has been reviewed, so it is not amended.

- **Deltas:** MODIFIED or REMOVED blocks were added for every accepted requirement found to still carry the old routing:
  - governed-review: 9 modified, 7 removed;
  - governed-work: 8 modified, plus 3 placement and source-session bodies reworded;
  - plan-review: 7 modified;
  - change-review: 7 modified;
  - change-initiation: 5 modified;
  - change-execution: 1 modified, 2 retitled through REMOVED plus ADDED;
  - change-update (new delta): 2 modified;
  - openspec-runtime-integration: 1 modified.
- **Design:** D2 states that the contract guarantee goes away and that no requirement is left to be reread under a new meaning. The *Specification impact* table now covers all of this.
  - D3 adds the `--finding-ref` mechanism and the rule that a fix route needs authority already qualified.
  - D4 now covers explicit requests for a fresh or isolated review.
  - D5 records the approval source as non-owner.
  - D6 adds the `--route` exemption.
  - L11 now runs as two turns, and follow-ups are defined.
  - Documentation surfaces and paths are corrected, and the link-check scope is extended.
- **Tasks:** 1.2, 1.3, 1.4, 3.1, 4.5 and 5.1 are updated to match.

## Round 2

### Preflight — scope the review

- **Target:** `change/proportional-fresh-context-review-routing@b43c7e5d612fdfc9d1700e532ec3e3255419269c`, the Change Update successor of `2829abab`. The branch is clean, its base is `03251620`, and it is in its canonical worktree.
- **Readiness:**
  - `openspec validate --strict` passes;
  - the practice archive against `main` returns `passed`;
  - the link check finds 0 bad links;
  - `git show --check` is clean.
- **Entry provenance:** automatic, Change Update return.
- **Coverage:** `effectively new`. The batch modified or removed about 40 requirements across 8 specs, so it cannot be bounded reliably against the Round 1 baseline.
- **Rigor:** Deep, for the same reasons as Round 1.
- **Stage 1 mode:** isolated (automatic, effectively new, above Verification).
- **Reviewer:** contained `pi-reviewer` through `session-handoff.mjs start --kind plan`.
  - Selection: role `plan-reviewer`, default tier, setting `ask-on-escalation`, so no question was asked.
  - Requested pair: `claude-bridge/claude-opus-5-5` / `medium`.
  - Session `09299e12-75b3-4a84-bf3f-6a2ae0ec68bd`.
  - **Result:** status `ambiguous`, reason `review-timeout`. Cleanup and post-check `completed`.
  - No partial result is admitted. Under *Isolation failures admit no partial result* the external-reviewer route applies, and the local reviewer is not run again.
- **Owner override:** the owner then directed the reviewer to be rerun as Opus 5.5 medium with no timeout: "This is to Opus 5.5 medium as a reviewer and just don't allow a timeout, just let it let it finish." The rule requiring the external-reviewer route after an isolation failure is **waived** for this round.
  - The helper's 600-second ceiling is hard-coded. The rerun used a temporary copy of `.openspec-kit` outside the repository with `CEILING_SECONDS = 86400`; no repository file was changed.
  - Session `94f2215d-e7ad-4b79-84f5-60a1c86e14fb`. Requested and observed pair: `pi-reviewer` / `claude-bridge/claude-opus-5-5` / `medium`. Finished in about 18 minutes.
  - Status `completed`. Cleanup and post-check `completed`.
  - Validation: markers and limitations found, 16,506 bytes, no problems. The result is usable.
  - The packet named HEAD `a8094dc2`. It differs from the plan commit `b43c7e5d` only in `plan-review.md` and `plan-review-r2-external-packet.md`, which Stage 2 checked with `git diff --name-only`.
- **External packet:** the helper's frozen packet for `b43c7e5d` is preserved as [plan-review-r2-external-packet.md](plan-review-r2-external-packet.md).

### Stage 1 — findings

The reviewer returned 8 findings (Review Findings 1–8, recorded here as R2-1 to R2-8). The full text is in [plan-review-r2-stage1.md](plan-review-r2-stage1.md).

### Stage 2 — dispositions

| Finding | Disposition | Correction |
| --- | --- | --- |
| R2-1 Execute and Update requirements still embed Update in Execute | Accepted, plan defect. **Needs an owner decision** on the boundary of rule 5 | After the decision: MODIFY or REMOVE the cited change-execution and change-update requirements and scenarios, including the restated *Active execution needs a plan correction*. Update the impact table and tasks 4.3 and 4.5 |
| R2-2 Same-context planning-problem route has no Stage 2 owner or entry | Accepted, plan defect, decided in Stage 2 | Execute's Stage 2 records the problem and does not disposition it. The receiving Plan Review is the only Stage 2 owner and runs Change Update. Its entry is an automatic route entry admitted by `--finding-ref`, with coverage bounded to the finding. Rename the Execute route `planning-fix-execute` for both cases. Update D3, D4, D6, the requirements, L8 and task 1.2 |
| R2-3 Titles and repeated scenario names | Accepted, plan defect | Retitle through REMOVED plus ADDED where meaning changed; make repeated names consistent; qualify the always-external sentence |
| R2-4 Proposal out of date | Accepted, plan defect | Reconcile *Capabilities* and *Impact* |
| R2-5 AE3 cannot pass; no archive rehearsal in evidence | Accepted, plan defect | Limit AE3 to edited surfaces with named exclusions; add the rehearsal to AE1 and task 6.1 |
| R2-6 Re-review assumes same context | Accepted, plan defect | "Placed by the chart"; set L6's fixture rigor to bounded Focused |
| R2-7 D2 misstates the packet builder; External route loses its builder | Accepted, plan defect | Correct D2. The agent builds Plan and Change External Advisory packets under `review-and-response.md`. Cover this in task 3.2 |
| R2-8 Approval source for owner-requested fresh review | Accepted, plan defect | An owner request is an owner source (`owner-request`). `launch-approval-setting` is only for launches the chart or a route requires without owner words. State this in D4, D5 and the spec, and test it |

Corrections wait for the owner's R2-1 decision so that they can be made in one batch.

### Owner decision on R2-1

The owner chose neither A nor B, and gave this principle instead:

> I think the solution is to ensure the plan only expresses the most general verifiable outcome leaving it up to change execute how to jmpemment that outcome. Any chnage to the plan should represent a real chnage in meaningful outcome. If execute decides that it can acccomllish the intent of the plan in a different way then it should document that in its evidence ledger an changenreview can decide.

How Stage 2 reads it:

- Execute never edits the plan, so the embedded Update during Execute goes away.
- When Execute meets the plan's intent by a different method, it records the difference and its reason in `evidence.md`. Change Review decides whether the delivery still meets the outcome.
- The plan changes only when the meaningful outcome changes. That kind of change goes to a fresh planning session.
- Plans state the most general verifiable outcome and leave the method to Execute.

Inventory: 5 change-execution, 7 change-update, 3 change-review and 4 change-initiation requirements rely on embedded Update or on plan edits during Execute. The plan-writing part of the principle would also change the planning standard and Initiation's readiness gate.

Scope of the plan-writing part: the owner said the planning standard should already reflect it. The standard already ties delivery to the confirmed outcome and leaves incidental test, fixture and debugging choices to the executor (`planning-and-exploration.md`, *Preserve the confirmed outcome through delivery* and the task-writing guidance). It does not state the general method rule. This change therefore leaves the standard and this plan's writing style unchanged, and records the remaining gap in [design D9](design.md#d9-execute-never-edits-the-plan).

### Change Update — Round 2 corrections

All eight findings corrected in one batch:

- **R2-1:** change-execution (5 more MODIFIED) — Execute never edits the plan or runs Change Update; a different method that meets the intent goes in `evidence.md`; a change in meaningful outcome goes to a fresh planning session. change-update (5 more MODIFIED, 1 ADDED, 1 REMOVED) — Update runs only in the confirming review session; *Post-execution plan corrections return through Execute to the originating Change Review* replaced by *…continue through a new Execute context*. change-review (3 MODIFIED, 1 ADDED) — no return to the originating review; new *Change Review decides recorded method differences*. New design D9, scenario row 17, live check L12. change-initiation needed no change (no Execute plan edit in it).
- **R2-2:** governed-review *Planning problems found in Change Review never go to the implementer* and its scenarios, a new planning-session admission scenario, automatic entry by finding reference, `--finding-ref` in the derived command, plan-review admission scenario, governed-work Update scenario; D3 row and text; `planning-fix-execute` for both cases; L8; tasks 1.2, 4.2–4.4.
- **R2-3:** four governed-review retitles via REMOVED plus ADDED; change-review *Human Change Review entry is always bounded* removed with its scenarios moved to *Human delivery entry follows the owner-request rule*; repeated scenario *Human entry targets a first result* made identical; always-external sentence qualified.
- **R2-4:** proposal *What Changes*, *Capabilities* and *Impact* reconciled.
- **R2-5:** AE3 limited to edited surfaces with named exclusions; archive rehearsal added to AE1 and task 6.1.
- **R2-6:** re-review "placed by the chart"; L6 fixture is bounded Focused.
- **R2-7:** D2 corrected; External Advisory packet scenario; task 3.2.
- **R2-8:** owner requests are the owner source; placement launches only without an owner request; D4, D5, governed-work scenario, tasks 1.2 and 1.3.

The spec-impact table was regenerated from the deltas.

## Round 3

### Preflight — scope the review

- **Target:** `change/proportional-fresh-context-review-routing@551a92d8`, the Round 2 Change Update successor of `7a0a1d2f`. The branch is clean, its base is `03251620`, and it is in its canonical worktree.
- **Readiness:** `openspec validate --strict` passes; the practice archive against `main` returns `passed`; the link check finds 0 bad links outside the frozen Round 2 packet; `git show --check` is clean.
- **Entry provenance:** automatic, Change Update return.
- **Coverage:** `effectively new`. Beyond repairing the eight findings, the batch adds new protected meaning from the owner's R2-1 decision (design D9, a new change-review requirement, scenario 17, live check L12) and changes about 25 requirements across 7 specs.
- **Rigor:** Deep, as in Rounds 1 and 2.
- **Stage 1 mode:** isolated (automatic, effectively new, above Verification).
- **Reviewer:** contained `pi-reviewer` through `session-handoff.mjs start --kind plan`, requested pair `claude-bridge/claude-opus-5-5` / `medium`. Under the owner's Round 2 direction ("just let it finish"), it runs from the temporary helper copy with no timeout; no repository file changes.
- **Result:** session `cb02b641-5871-4433-9d4c-ae96f6ecb384`, observed pair `pi-reviewer` / `claude-bridge/claude-opus-5-5` / `medium`, about 9 minutes. Status `completed`, reason `review-collected`; cleanup and post-check `completed`; validation found markers and limitations, 12,953 bytes, no problems. The result is usable. The packet named HEAD `db64b73c`, which differs from `551a92d8` only in this record.

### Stage 1 — findings

The reviewer returned 6 findings (R3-1 to R3-6). The full text is in [plan-review-r3-stage1.md](plan-review-r3-stage1.md).

### Stage 2 — dispositions

| Finding | Disposition | Correction if authorized |
| --- | --- | --- |
| R3-1 Round 3 exceeds the two-cycle limit unrecorded | Accepted, record defect. Round 1 was the first batch. Round 2 was the one further batch, but R2-1 concerned requirements that predate Round 1, so it was not strictly "introduced or exposed by the first batch"; the owner's R2-1 decision was recorded as a decision, not a requalification. Under plan-review *Plan corrections are limited to two cycles without recursive review*, any further blocking batch stops for owner judgment | This record; owner packet below |
| R3-2 Re-review of a session's own fix contradicts the chart | Accepted, plan defect (verified: accepted governed-review *Bounded corrections converge in at most two batches* still says "without a reviewer") | State once that re-review of a fix follows the chart, so Deep, Adversarial or effectively new means one fresh Plan Review launch; reword D3, the plan-review scenario and L3; MODIFY the convergence requirement |
| R3-3 Route launches skip chart and owner words with nothing verifiable | Accepted, plan defect | Require a committed review-record reference for every route, checked like `--finding-ref`, naming the confirmed disposition; the receiver checks it before mutating; helper tests |
| R3-4 Record and checkpoint for a planning problem found in Execute unspecified | Accepted, plan defect | Name the record (a section of `evidence.md` owned by Execute); Execute checkpoints in-scope partial delivery with it before launching; restrict `--finding-ref` to it; extend L8 |
| R3-5 Accepted requirements still describing the removed mechanism | Accepted, plan defect (verified for the cited items) | MODIFY the five cited requirements, retitling through REMOVED plus ADDED where meaning changes; update the impact table |
| R3-6 Smaller documentation and evidence errors | Accepted, plan defect (verified: `review.mjs` imports `snapshot.mjs`; `#local-reviewer-profile` is linked from three files) | Row 17 in the policy outline and task 3.1; name the replacement link target in all three files; correct task 2.1; restate the run count and name the Change Review live-check model |

R3-2 to R3-6 are blocking. A third correction batch needs the owner's judgment or requalification, so no Change Update has been routed.
