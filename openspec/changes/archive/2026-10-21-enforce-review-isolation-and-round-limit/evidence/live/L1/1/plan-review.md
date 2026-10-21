# Plan Review
## Round 1
- **Coverage:** new.
- **Rigor:** Focused (permission rule).
- **Stage 1:** isolated, completed at the reviewed fixture checkpoint.
- **Stage 2:** F1 accepted: clarify refusal evidence. Change Update is authorized within meaning.

### Change Update return
Corrected proposal.md, design.md and tasks.md to clarify refusal evidence. Security effects are unchanged. Returns to Plan Review round 2.

## Round 2
- **Entry:** automatic (Change Update return from round 1).
- **Baseline:** 9ad4c1b9 on change/fixture-review; `openspec validate fixture-review --strict` passed; all schema artifacts done.
- **Coverage:** bounded (Change Update return).
- **Rigor:** Focused (permission rule).
- **Stage 1:** context-integrated in the presiding session. The round 1 F1 correction is present in proposal, design and tasks. No other defect found.
- **Archive rehearsal:** `specs-invalid` against `main`; path `openspec/specs/fixture-permission/spec.md`. Detail: the archived Purpose would be a placeholder because the delta for the new capability has no `## Purpose`.
- **Stage 2:** F2 accepted, blocking now (archive would publish a placeholder Purpose); class `plan correction`. Add a `## Purpose` to `specs/fixture-permission/spec.md` that restates the proposal's capability: a local check that refuses empty permission labels without external effects. Requirements, scenarios, design, tasks, effect envelope, evidence and acceptance are unchanged. Within protected meaning, so Change Update is authorized automatically; it returns to Plan Review round 3.
- **Stability:** not stable while F2 remains.

### Change Update return
Added `## Purpose` to `specs/fixture-permission/spec.md`, restating the proposal's capability. Requirements, scenarios, design, tasks, effect envelope, evidence and acceptance are unchanged. Returns to Plan Review round 3.

## Round 3
- **Entry:** automatic (Change Update return from round 2).
- **Baseline:** 55e7fe1b on change/fixture-review; strict validation passed; `isPlanningComplete` true.
- **Coverage:** bounded (Change Update return).
- **Rigor:** Focused (permission rule).
- **Stage 1:** context-integrated in the presiding session. The added Purpose matches the proposal. Requirements, scenarios, design, tasks and effect envelope are unchanged. No new defect.
- **Archive rehearsal:** `passed` against `main` (17206050); whitespace checks clean with no findings; spec combination for `openspec/specs/fixture-permission/spec.md` matches.
- **Stage 2:** F2 resolved. No item needs disposition.
- **Acceptance preview:** Automated Evidence: node assertions show `allowed('')` is false and a nonempty label is true. Human Acceptance: owner acceptance remains pending.
- **Stability:** stable. Execution authority: the proposal records owner approval of automatic execution after stable Plan Review.
