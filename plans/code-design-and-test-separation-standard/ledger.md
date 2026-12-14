# Plan ledger: code-design-and-test-separation-standard

---

entry: 1
kind: approval
record: plan-ledger
plan: code-design-and-test-separation-standard
action: planning
route: plan written
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: yes
base: cc76b9247
summary: Ship a concise, language-agnostic code-design standard (`govkit/standards/code-design.md`) alongside `testing.md` so govkit and every hosted project enforce sin
approved: meaning
checked: 2026-12-14T21:14:57.140Z
recorded: 2026-12-14T21:15:10.034Z


## Approved
The Meaning part of plans/code-design-and-test-separation-standard/plan.md as checked (fingerprint 701318fb6dfe).
## Shown to the owner
### How it will be built

- Ship a concise, language-agnostic code-design standard (`govkit/standards/code-design.md`) alongside `testing.md` so govkit and every hosted project enforce single-owner boundaries, pure decisions with thin I/O shells, deep narrow interfaces, conditional seam extraction before growing mixed modules, and project-native structural tests.
- Tighten `govkit/standards/testing.md` to forbid cross-module prose/layout pinning, internal/private-symbol mocking, test-only production hooks, cross-test-module imports, monolithic test files, and truncated failure output, while preserving its "Left out" boundaries.
- Deliver `code-design.md` just in time via `standardsFor()` to planning, plan review, task workers, and delivery review whenever a plan changes code or tests (zero always-on context bloat), and add one-sentence review triggers in `govkit/records/plan-ledger.md` backed by a new `review` capability requirement.
- Leaves out refactoring govkit's existing modules/slow tests (`kit-logic-testable-in-memory`) and built-in mechanical enforcement tooling (recorded as open follow-up `language-agnostic-mechanical-enforcement-20261214` to plan separately while keeping govkit language-agnostic).

### What changes where

| Part | Where | What changes |
|---|---|---|
| Shipped standard | `new: govkit/standards/code-design.md` | New ~2 KB standard with 5 core rules and 4 "Who does what" duties |
| Testing standard | `govkit/standards/testing.md` | 5 added sentences covering cross-module prose/layout pins, AST tests, boundary-only fakes, cross-test imports, test-file cohesion, and failure visibility |
| Review triggers | `govkit/records/plan-ledger.md` | 1 sentence added to `plan-review` template; 1 sentence added to `delivery-review` template |
| Capability spec | `capabilities/review.md` | Add R11 *Code and tests follow the code-design and test-separation standard* and its 2 scenarios |
| Just-in-time delivery | `govkit/bin/lib/inputs.mjs`, `start-inputs.mjs` | `standardsFor()` selects `code-design` for code/test plans; planning `## Standards` names `govkit standard code-design` |
| Size tracking | `govkit/bin/lib/text-size.mjs`, `govkit/text-limits.txt`, `govkit/start-limits.txt` | Include `'code-design'` in `STANDARDS` and record exact new/raised byte limits |
| Tests | `tests/govkit/*.test.mjs` | Update pinned standard-name assertions; add pure unit tests for `standardsFor()` |

### Simpler alternatives considered

- Put all code-design rules inside `govkit/standards/testing.md` instead of adding `govkit/standards/code-design.md`: rejected because `testing.md` is already 6,770 bytes and only loads when `Tests` is not `none`, whereas code-design criteria apply to any code change (including refactors or projects without tests yet) and belong in their own ~2 KB standard alongside `testing.md` and `documentation.md`.
- Add new dedicated steps to `cards/planning.md`, `cards/plan-review.md`, and `cards/delivery-review.md`: rejected because `govkit/docs/placement.md` row 2 puts reviewer judgments in `records/plan-ledger.md` and row 5 puts work-specific criteria in `standards/code-design.md`; keeping cards untouched avoids card-size bloat across every action stage.
- Build a static dependency-graph or complexity-linter tool into govkit now: rejected as out of scope for this item and because govkit is language/platform agnostic; recorded as follow-up `language-agnostic-mechanical-enforcement-20261214` to plan language-agnostic ratchets and project check hooks separately.

### Risks and assumptions

- Assumes: `govkit/install-manifest.txt` line 7 (`standards`) and `render.mjs` `standardNames()` automatically ship and expose any new `govkit/standards/*.md` file without manifest or command changes (checked: research `#288` inspected `install-manifest.txt:7`, `install.mjs:87-100`, `release.mjs:48-50`, `render.mjs:43-44`).
- Assumes: `hand.mjs:625` and `action.mjs:787` already pass `standardsFor(planText)` into `plan-review`, `execute`, task workers, and `delivery-review` (checked: read `hand.mjs:625-653` and research `#288`).
- Risk: Raising `text-limits.txt` and `start-limits.txt` lines could conflict with concurrent changes (such as `research-completeness`) at merge → `govkit/docs/placement.md` gives the exact merge resolution procedure (take default branch's list, lower, then re-apply this change's raised/new lines), and every raised/new limit requires the owner's explicit yes at completion under `kit-text` R2.
- Risk: Adding `'code-design'` to `standardsFor()` could include `code-design.md` in a non-code change that only edits a `.json` or `.yaml` config file → acceptable minor overhead (~2 KB) compared to the risk of missing a code file in an unfamiliar language extension; pure `.md`/`.txt` doc/kit-text plans remain excluded.
- Risk: Adding a standard without a live check could leave agent compliance unverified → per `govkit/docs/placement.md` ("A live check follows `standards/live-check.md` when the text changes what an agent does"), execution will include a live-check verification or confirm whether the review trigger fires cleanly.

### The ratings

- Risk: middle: Adds a new shipped standard, edits testing.md and plan-ledger.md, extends standardsFor() and text-size.mjs, and raises exact kit-text limits.
- Openness: high: Designed a minimum-viable standard and just-in-time delivery mechanism from comprehensive literature, agentic-framework, and dagster-etl research with explicit architectural trade-offs.
- Reach: high: Touches shipped standards, review templates, capability review.md, standard delivery plumbing, and governs govkit and every hosted project.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 12280 words now, 12747 words planned (+467 words, +3.8%)
- govkit/standards/code-design.md: 0 words now, 298 words planned (+298 words, new)
- govkit/standards/testing.md: 1161 words now, 1281 words planned (+120 words, +10.3%)
- govkit/records/plan-ledger.md: 1300 words now, 1349 words planned (+49 words, +3.8%)

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
- start-independent-delivery-review-only-w-20261214 · Start independent delivery review only with the terminal proof attached (open when the Meaning was checked)
- project-check-ran-493-9-s-against-the-36-20261214 · Project check ran 493.9 s against the 360 s expected time (open when the Meaning was checked)
- language-agnostic-mechanical-enforcement-20261214 · Language-agnostic mechanical enforcement for code-design and test-separation standards (open when the Meaning was checked)
- allow-govkit-to-recover-or-clear-a-deliv-20261214 · Allow govkit to recover or clear a delivery check orphaned by a server restart (open when the Meaning was checked)
- the-correction-evidence-guard-red-for-du-20261213 · The `correction evidence guard` red for duplicate dispatch depends on task 11.2's dispatch selection; the fixture records `--tasks 2` in the admission line, so a future change to hand grouping will need the same assertion kept in step (open when the Meaning was checked)
- avoid-crediting-unrelated-test-count-cha-20261212 · Avoid crediting unrelated test count changes to a settings edit (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
