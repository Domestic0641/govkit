# Change Review findings: adopt-planning-frame-change-drafts

## Round 1

### Preflight

- **Entry:** automatic. Change Execute's delivery handoff returned it to the planner session under plan-confirmation.
- **Placement:** branch `change/adopt-planning-frame-change-drafts`, base `f5900359`, delivery tip `eb8a50c9`, worktree clean.
- **Review baseline:** `6e97f8c2`, the stable plan from Plan Review round 2.
- **Diagnostics:**
  - `openspec status`: `isComplete: true`.
  - `openspec instructions apply`: `all_done`, 18 of 18 tasks complete.
  - `openspec validate --strict`: passes.
- **Pre-integration record:** `pass`, tree `f1095403`. `matchesCheckpoint(…, eb8a50c9, {change})` returns `true`. `.osgk/integration-check.yaml` is unchanged since the base.
- **Count:** round 1 (no earlier Change Review round).
- **Coverage:** `new` (first complete delivery). Stage 1 is isolated and read-only.
- **Reviewer model:** `claude-bridge/claude-opus-5-5`, thinking `high`. Design D1 and the owner-approved model strategy name this model; the overlay has no change-reviewer role.
- **Rigor:** Focused.
- **Helper:** the first `start` was refused (`review-diff-unavailable`) because I mistyped the baseline as `6e97f8c2a`. No reviewer was started (`attempts: []`). The command was corrected and run once more, with the same recorded values.

### Stage 1 (isolated)

- **Session:** `d99538cb-bed9-4fb3-ad1a-353b60c06957`.
- **Reviewer:** `pi-reviewer`, `claude-bridge/claude-opus-5-5`, thinking `high`. The requested and observed values match.
- **Status:** `completed`, `review-collected`. Validation found no problems and cleanup ran.
- **Usable:** yes. The output contains markers and limitations; the limitations section says it had no shell and relied on the recorded evidence files.
- **Delivery:** faithful to the stable plan. It covers SR §1 to §11, the 82 adopted items, DP-1 to DP-7 and the strict change-ledger counts (23 problems, 19 warnings), which match D6.
- **Findings:**
  - **CR1:** `owner.continue-or-stop` "Why control returns" (`K/framework.md:1895`) still says to stop whenever a decision or permission is missing, which contradicts schema §4. The reviewer also raised, with lower confidence, the "the owner withdrew" cause in schema §6 `Kind: blocked`.
  - **CR2:** schema §4 "Where a step may stop" can be read as ruling out the owner conversation that the develop steps call for: `develop-objective`, `what-sequence` and `what-solution`, which have no `Stop`.
  - **CR3:** `change.propose`'s `meaning written` route (`K/framework.md:453`) writes the origin entry but leaves out the planning-only exception that the `change-ledger` Write rules (`:2214`) require.
- **Cosmetic:** a dangling "A" line break in schema §4 (`:209-210`).

### Stage 2

| Item | Verified | Class | Disposition |
|---|---|---|---|
| CR1 | Yes. Line 1895 says "stop only when a required decision or permission is missing (a stop)", which contradicts schema §4 at :190-193. | Plan defect: SR §4 left `owner.continue-or-stop` unreconciled. Item 2 fidelity, within protected meaning. | Accepted: possible plan change, to Plan Review Stage 2. The "the owner withdrew" part is not a defect: a withdrawal is owner direction already given, not an answer the action needs, and `blocked` takes it to `review.dispose`, which fits item 2. It is left as it stands. |
| CR2 | Yes. The develop steps say "with the owner in conversation" and have no `Stop`. Schema §4 does not exempt that conversation, although the batching rule (:175) separates it from stops. | Plan defect: an ambiguity in the SR §4.1 wording. The owner's words "when the action itself requires or allows user input" cover the step's own conversation, so the clarification stays within protected meaning. | Accepted: possible plan change, to Plan Review Stage 2. It is also named for the owner at Human Acceptance 1. |
| CR3 | Yes. Line 453 has no planning-only exception, and line 2214 requires it. | Plan defect: SR §5.1 limited the edit to Write rules. | Accepted: possible plan change, to Plan Review Stage 2. |
| Cosmetic | Yes. | Plan defect (SR fenced block). | Fold into the same correction. |

- **Route:** Plan Review Stage 2 in this planner (`plan-review.md`, a new count for Change Review round 1), then Change Update, then Plan Review, then a new Change Execute, then Change Review round 2 here.
- **Not affected:** the delivery's other results. Automated Evidence 1, 3 and 5 and the boundary check stay valid. Automated Evidence 2 and 4 are rerun only for the corrected items.

## Round 2

### Preflight

- **Entry:** automatic. Change Execute delivered tasks 8.1 to 8.4 under plan-confirmation and returned to the planner session.
- **Placement:** branch `change/adopt-planning-frame-change-drafts`, base `f5900359`; plan baseline `102e090b` (Plan Review round 2 after Change Review round 1, stable); delivery checkpoint `6b8296f8`; worktree clean.
- **Diagnostics:** `all_done`, 22 of 22; `openspec validate --strict` passes.
- **Pre-integration record:** `pass`, tree `c0998196`. `matchesCheckpoint(…, 6b8296f8, {change})` returns `true`. `.osgk/integration-check.yaml` is unchanged since the base.
- **Count:** round 2 of the count that began at round 1 (no owner direction since). Within the limit.
- **Coverage:** `bounded`, a delivery returned after a review correction. Rigor Focused. Stage 1 is context-integrated, in this session.

### Stage 1 (context-integrated)

Scope: the changed surfaces since `102e090b`, plus the proof that depends on them.

- **SR §12.1 to §12.3:** `K/framework.md` and `K/schema/action-schema.md` at `6b8296f8` are byte-identical to my own independent application of SR §12 to `eb8a50c9` (a `git archive` scratch copy). That covers CR1, CR2, CR3 and the line break.
- **SR §12.4:** the history README gains exactly the §12.4 paragraph. No frozen draft or mapping file changed since `eb8a50c9`.
- **Checks:**
  - `check()`: 0 problems.
  - `check-server`: 0 problems.
  - The six mapping outputs and the check-server and framework-check outputs are byte-identical to `E/after-*`.
  - `E/cr1-adoption-map.txt` shows 82 of 82 items, with exactly two whose text changed: `change.propose` and `owner.continue-or-stop`.
- **CR4:**
  - `E/after-landing.txt`: 126 checks, 0 failed, and no line ends in whitespace.
  - A raw practice archive on `6b8296f8` (no `--preserved-evidence`) returned `passed`, with no paths and spec combination passed.
- **Evidence:** the `evidence.md` "Change Review round 1 corrections" section reports these results. The earlier evidence stays valid under D5a: the corrected text is the only thing it depended on that changed, and the reruns cover it.
- **Findings:** none.

### Stage 2

- **Result:** no item to dispose of. The delivery is stable and ready for acceptance at `6b8296f8`.
- **Outcome:**
  - The planning, frame and change drafts are adopted into `framework.md`, with the settled wording of items 1 to 6 and the Change Review corrections.
  - The drafts are retired to history.
  - The framework checks report 0 problems, and the mapping checkers are no worse than at base.
  - No work is shifted to the owner beyond the planned Human Acceptance.
- **Human Acceptance:** 1 and 2 are pending for the owner. Nothing is inferred as accepted.

## Owner feedback after round 2 (new count)

- **Source:** the owner, 2026-11-03, after round 2 returned control. They asked, among other questions: "I'm not understanding the distinction you're making between a genuine blocker versus the scenario where the agent needs to go via review not dispose because it doesn't have enough information to do its work … that feels to me like a genuine blocker."
- **The planner's answer:** the line between the two is thin. The planner recommended that an owner need at a step that cannot stop be taken as a blocker on the `blocked` route, whose entry names the owner question as what would unblock it, and asked whether to make that correction in this change.
- **Owner direction:** "Yes, to all three." This answered three questions: the tailnet preview, the blocker correction in this change, and the walkthrough. It starts a new count in both review records.
- **Stage 2:** OF1 (owner feedback, accepted). It changes protected meaning, the realization of item 2, and the owner approved the change. It is a possible plan change, so it goes to Plan Review Stage 2 and then Change Update, Plan Review, Change Execute and the next round here.
- **Not part of this correction:**
  - per-step review isolation;
  - an explicit "a local finding may return to an earlier step of the same action" sentence;
  - a catalogue that measures behaviour norms against the surfaces that implement them;
  - mechanical enforcement of the round limit.

  The planner offered these as later items. The owner has not yet directed them into this change.
- **Human Acceptance:** still pending. The walkthrough runs on the corrected text.

## Round 1 (new count, bounded): owner blocker correction

- **Entry:** Change Execute return at `a7743cb2` (tasks 9.1 to 9.4, SR §13), from plan checkpoint `b772ba02`.
- **Coverage:** `bounded`. The correction is fully specified by SR §13. Stage 1 is context-integrated.
- **Stage 1:**
  - **Matches the scratch application:** `framework.md`, `W/STATUS.md` and `W/HANDOFF.md` are byte-identical to SR §13 applied to a scratch copy of `1d51fbb3` (`/tmp/a4a-of1`).
  - **Differs only in indentation:** the schema and the history README.
    - My scratch run dropped the list-continuation indent in §6 `Kind: blocked` and kept a stray indent on the README paragraph. The delivered forms are correct.
  - **Mapping:** the six `of1-*` mapping outputs are identical to `after-*`, and `check()` and `check-server` report 0 problems.
  - **Adoption map:** 82 of 82 items found once. Text changed in four items only: `change.propose`, `blocked-route`, `findings-route` and `owner.continue-or-stop`.
  - **Landing checks:** `after-landing.txt` shows 155 checks, 0 failed, and no trailing whitespace.
  - **Practice archive and pre-integration:** the raw practice archive passed with no paths, and the pre-integration check exited 0.
  - **Cosmetic, not changed:** a short line break after "`blocker` entry" in schema §6. It comes from the SR wording, and Markdown renders it as one paragraph.
- **Stage 2:** no findings. Ready for Human Acceptance 1 and 2, which the owner is taking as a walkthrough.
