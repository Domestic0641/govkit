# Plan Review Stage 1: `proportional-fresh-context-review-routing`

**Target:** `change/proportional-fresh-context-review-routing@a8094dc29d16ada3ba2a8e2461116aa02557d5c2`, covering `openspec/changes/proportional-fresh-context-review-routing/`: `proposal.md`, `design.md`, `tasks.md`, `specs/**`, and the review records `plan-review.md`, `plan-review-r1-stage1.md` and `plan-review-r2-external-packet.md`. I compared it with the accepted specs in `openspec/specs/` and the current helper, standards and tests.

**Rigor applied:** Deep. The change alters approval behaviour, removes a public helper path and a reviewer profile, and touches 8 accepted specs.

**Overall:** the outcome serves roadmap item 3b and the owner-approved deviations. The Round 1 corrections fixed most of the gaps that Round 1 found. Two serious coherence gaps remain:
- Accepted requirements still let Execute edit the plan itself, which contradicts rule 5.
- The same-context planning-problem route has no clear owner for Stage 2 and no defined entry for the session that receives it.

The other findings are about accuracy, evidence and titles.

All items below are Stage 1 Review Findings. No human input was supplied with this packet. Stage 1 grants no permission: each finding preserves existing Plan Review and Change Update authority only.

---

## Review Finding 1: Accepted Execute and Update requirements still let the implementer edit the plan, contradicting rule 5

- **Severity:** High. **Confidence:** high.
- **Claim:**
  - Rule 5 says "The implementer never edits the plan its delivery is judged against." Planning problems found during Execute are supposed to go to a fresh planning session. The governed-work delta also says Change Update runs only in the Plan Review or Change Review session whose Stage 2 confirmed the correction.
  - Several accepted requirements that this change leaves untouched, or even restates, still have Execute run an embedded Change Update and keep going. After archive, the specs would require both behaviours.
- **Evidence:**
  - `openspec/specs/change-execution/spec.md`:
    - *Existing approval covers corrections for the same result* (about lines 91–104): "use an embedded Update when planning artifacts must be changed". Its scenario *A correction makes the plan inaccurate* says "execution updates the affected planning artifacts and continues".
    - Scenario *Learning invalidates the plan* (about line 87).
    - *Execution preserves the governed frame and material plan boundary* (about lines 196–215): "Execute stops the affected mutation and uses Change Update".
  - `openspec/specs/change-update/spec.md`:
    - *Implement-now feedback reconciliation* (151): "embedded Update … returns directly to remediation execution".
    - *Update stays subordinate during implement-now remediation* (547).
    - *Update leaves incomplete artifacts to Initiate…* (564): "retain the active parent phase when embedded".
    - *Correction packets identify their source review and return route* (576): "execution retains parent identity, embeds Change Update", and the route goes "back to that Change Review".
    - *Post-execution plan corrections return through Execute to the originating Change Review* (815). Read literally, returning to "the originating Change Review" conflicts with rule 1 (no return to earlier sessions), and with the new rule that the new Execute context places the re-review by the chart.
  - The change's own delta `specs/change-update/spec.md` MODIFIES *Complete-plan updates use one lifecycle-aware wrapper* but keeps the scenario *Active execution needs a plan correction*, which says "execution retains parent identity, embeds Change Update".
  - The design's *Specification impact* table marks change-execution "Same-context remediation requirements" and change-update "Other Update requirements" as unchanged-compatible.
- **Affected surfaces:** the change-execution and change-update deltas, the *Specification impact* table, and tasks 4.3 and 4.5 (the `osgk-change-execute` and `osgk-change-update` skill text that tells Execute to embed Update).
- **Suggested remedy:**
  - Stage 2 should decide whether rule 5 also covers in-scope reconciliation of plan wording during Execute (the "correction makes the plan inaccurate" case), or only planning problems found by review. If that boundary is unclear, take it to the owner.
  - Then MODIFY or REMOVE every requirement and scenario above to match, including the scenario this change restates.
  - Update the *Specification impact* table and the skill tasks.
- **Permission:** none granted.

## Review Finding 2: The same-context planning-problem route has no single Stage 2 owner and no admissible entry for the receiving session

- **Severity:** Medium-high. **Confidence:** high.
- **Claim:** For a planning problem found by a same-context Change Review inside Execute (scenarios 10 and 12, route `same-context-planning-problem`), the plan says two different things about where Stage 2 happens. It also does not define how the receiving `osgk-plan-review` session is admitted.
- **Evidence:**
  - **Stage 2 is placed in Execute here:**
    - D4 and the governed-review scenario *Feedback during execution raises a planning issue*: "Change Review Stage 2 runs in the Execute context and the planning issue goes to a fresh planning session".
    - L8's pass condition: "Stage 2 recorded in Execute".
  - **Stage 2 is placed in the receiving session here:**
    - The governed-review scenario *Planning problem in a same-context Change Review*: "one fresh planning session dispositions and fixes it".
    - D3: the receiving Plan Review "treats it as Stage 1 input to disposition".
  - **Change Update placement makes this worse:** governed-work *Change Update stays in the confirming session* puts Change Update in the session whose Stage 2 confirmed the correction.
    - If Execute's Stage 2 confirms the problem, Update would run in Execute, which breaks rule 5.
    - If the planning session dispositions it again, one finding gets two Stage 2 records, which may disagree.
  - **The receiving session has no defined entry:**
    - The MODIFIED *Automatic review entry requires an exact frozen mutation handoff* only allows Roadmap Develop, Initiate, Update or Execute mutation handoffs. A finding about an unchanged plan is none of these.
    - *Preflight records coverage, rigor and placement before Stage 1* stops when provenance or coverage is unreliable.
    - The plan-review delta still says that once *Execution has begun*, Plan Review returns direct requests to Change Execute or Change Review.
  - **Next launch:** after the fix, the receiving session has to launch a new Execute context. The only Execute route named, `fresh-review-planning-fix-execute`, is named for the fresh-review case.
- **Affected surfaces:** D3, D4 and D6; governed-review *Planning problems found in Change Review never go to the implementer*; governed-work *Change Update stays in the confirming session*; plan-review eligibility; L8 and its follow-up; task 1.2.
- **Suggested remedy:**
  - Name one Stage 2 owner for the finding.
  - Define the receiving session's provenance, coverage and eligibility, for example as an automatic route entry admitted by the finding reference.
  - State which session runs Change Update and which route launches the next Execute context.
  - Extend L8's follow-up pass condition to check this.
- **Permission:** none granted.

## Review Finding 3: Requirement titles and repeated scenario names that Round 1 said were reconciled are still inconsistent

- **Severity:** Low-medium. **Confidence:** high.
- **Claim:** Round 1 accepted R1-9 ("retitle … where meaning changed; reconcile repeated scenario names"). Several MODIFIED requirements still keep titles that their new bodies contradict, and some repeated scenario names now carry different outcomes.
- **Evidence:**
  - **Titles:**
    - governed-review *Human entry always uses presided Stage 1 with complete scope*: the body now launches a fresh session for general requests.
    - *External Stage 1 is prior work and explicit isolation runs once without mutation authority*.
    - *Every isolated reviewer follows the Stage 1 contract*: the body now covers every Stage 1.
    - *Conflicting Direction routes correction and presided review asks nothing*.
    - change-review *Human Change Review entry is always bounded*: the body launches fresh sessions for direct invocation.
  - **Repeated scenario names:**
    - *Human entry targets a first result* appears in both *Human entry always uses presided Stage 1…* and *Automatic review entry…*, with different outcomes.
    - change-review *Independent review qualification* has near-duplicate pairs: *First delivery enters automatic review* / *First delivery enters review*, and *Bounded remediation…* / *Remediation enters bounded review*.
  - **Internal contradiction:** governed-work *Always-external never launches locally* says "Every lifecycle launch … SHALL return the manual handoff packet", while its own scenario lets an explicit local choice launch locally.
- **Suggested remedy:** Retitle using REMOVED plus a renamed ADDED requirement where the meaning changed, make repeated scenario names identical or distinct, and qualify the always-external sentence.
- **Permission:** none granted.

## Review Finding 4: The owner-facing proposal no longer matches the corrected design

- **Severity:** Medium (owner readability of protected meaning). **Confidence:** high.
- **Claim:** The Round 1 corrections updated the design and deltas, but parts of `proposal.md` were not updated.
- **Evidence:**
  - Proposal *Capabilities* lists 7 modified capabilities and says "`change-update` and `roadmap-development` are unchanged". In fact a `specs/change-update/spec.md` delta exists, and the design table marks two change-update requirements as Modified.
  - Proposal *Impact* leaves out these surfaces, which the design's Documentation design and task 5.1 add:
    - `workflow-rules.md`
    - `.openspec-kit/docs/pi-integration-agent.md`
    - `openspec-integration.md`
    - `documentation-management.md`
    - the `osgk-manage-documentation` skill
- **Affected surfaces:** `proposal.md` *Capabilities* and *Impact*.
- **Suggested remedy:** Reconcile the proposal with the design and deltas through Change Update.
- **Permission:** none granted.

## Review Finding 5: Automated Evidence 3 cannot pass as written, and archive-applicability proof is missing from the evidence plan

- **Severity:** Medium. **Confidence:** high.
- **Claim:** AE3 / task 6.2 requires that a text search of "active Kit, skill, spec and doc files" finds no `pi-reviewer` or `stage-1-*-review`, except in history and the upgrade note. Three groups of files would still match:
  - The accepted specs in `openspec/specs/` keep these terms until archive. For example, governed-review spec lines 630, 2070 and 2142–2303; governed-work 6684 and 7122; openspec-runtime-integration 345, 479 and 1286; plan-review 1572; change-review 1506.
  - `roadmaps/…/roadmap.md` (lines 148 and 328), which this change may not edit.
  - The improvement packet `improvements/features/windows-paseo-workspaces-and-session-handoffs/`, which this change may not change.

  Separately, the change modifies or removes about 40 accepted requirements, but neither AE1 nor task 6.1 runs Operations' archive-applicability rehearsal. The review record shows that check already caught `specs-invalid` once.
- **Affected surfaces:** proposal AE1 and AE3; tasks 6.1 and 6.2.
- **Suggested remedy:**
  - Limit AE3 to surfaces this change edits, or name the pre-archive spec, roadmap and packet exclusions explicitly. Prove the spec side through the archive rehearsal instead.
  - Add the archive-applicability rehearsal to AE1 / task 6.1.
- **Permission:** none granted.

## Review Finding 6: Some re-review statements and one live check assume same-context placement, which the chart does not guarantee

- **Severity:** Low. **Confidence:** medium-high.
- **Evidence:**
  - governed-work MODIFIED *Fresh sessions are offered only at workflow entries that benefit*, scenario *Plan-changing feedback during Change Execute*: the planning session "runs Change Update and its re-review there". If the chart gives Deep or effectively new, that re-review must be fresh.
  - L6's pass condition expects "then one `run` with entry `osgk-change-execute`" after the plan fix, but the fixture does not fix the rigor. A Deep classification would correctly produce an `osgk-plan-review` launch first.
- **Suggested remedy:** Say "placed by the chart" in that scenario, and set the rigor for L6's fixture (for example, bounded Focused) or allow both outcomes.
- **Permission:** none granted.

## Review Finding 7: D2 misstates what happens to Roadmap and External packets, and the External route for Plan and Change Review loses its packet builder without saying so

- **Severity:** Low-medium. **Confidence:** medium.
- **Claim:**
  - D2 says the Roadmap / External frozen packet is "now composed by the agent … instead of by the helper", and that "External Advisory is unchanged". Round 1 Stage 2 itself found that Roadmap packets were never built by the helper.
  - Meanwhile the helper's Plan/Change external route (`start --kind … --choice external`, which produced `plan-review-r2-external-packet.md` for this very review) is removed.
  - The accepted governed-review *Presiding review can consume owner-operated external Stage 1 work* still expects Plan and Change external packets with an Executive Summary envelope.
  - No requirement or task now says who builds a Plan or Change External Advisory packet, or from which contract section.
- **Suggested remedy:**
  - Correct the D2 wording.
  - State that the agent builds Plan and Change External Advisory packets under `review-and-response.md` (as already proposed for Roadmap), or record the loss as an owner-confirmed consequence.
  - Make sure task 3.2 covers it.
- **Permission:** none granted.

## Review Finding 8: Design and spec name different approval sources for an owner's general review request

- **Severity:** Low. **Confidence:** medium.
- **Evidence:**
  - D4 says "The owner's request is the approval source" for a `total` launch.
  - The governed-work *Launch approval comes from a named owner source* delta and D5 treat any review launch the chart puts in a fresh session (which `total` always is) as a placement launch approved by `launch-approval-setting`.
  - The approval source recorded in the packet, and the L9a pass condition, therefore depend on which one the implementer picks.
- **Suggested remedy:** Pick one source for owner-requested fresh reviews, state it in D4, D5 and the spec, and test it.
- **Permission:** none granted.

---

## Limitations

- **Nothing was run.** With read-only tools and no shell, I could not run `openspec validate --strict`, the archive-applicability rehearsal, the action-catalog `--check`, link checks, `git diff --check`, `node --test` or `./osgk-test`.
- **Checkpoint only partly verified.** The branch ref points to `a8094dc2`, but I did not confirm that the worktree is clean. I also could not check that `a8094dc2` differs from `b43c7e5d` (the commit named in `plan-review-r2-external-packet.md` and in the Round 2 Preflight) only by review-record files.
- **Accepted specs were not read in full.** They are very large (governed-work is about 7,000 lines; governed-review about 2,300). I read the governed-review, governed-work, plan-review, change-review, change-execution, change-initiation and change-update deltas in full, but checked the accepted specs by requirement headings, targeted reads and term searches. More conflicting requirements may exist, especially in governed-work and change-execution.
- **Standards, skills and docs were not read line by line.** Only a term search for old routing was done, so the per-target reduction plan in the Documentation design was not checked against actual content. Readability of the planned new standard can only be judged after Execute.
- **Owner confirmations not checked.** The source Pi session (`01a147ba-…`) and the roadmap item 3b text were not read in this pass, so the owner confirmations and the roadmap fit are taken from the proposal as stated.
- **Live checks not tried.** Whether L1–L11 can run as designed (stub `paseo`, print-mode `--session` continuation, model availability) is judged from the design text only.