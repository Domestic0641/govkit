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
