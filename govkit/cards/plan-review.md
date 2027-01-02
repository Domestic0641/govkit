## plan-review · Check design and risks

**Goal:** Give an independent second look at the plan's design, alignment with Intent, and key risks.

**What to check:**
- Does the plan achieve the approved Intent without unapproved scope or breaking existing requirements? Because a passing plan inside the Intent starts without stopping for the owner, raise `[open] agreed` if the plan lacks an `- **Ask:**` for any change to result, scope or requirement, or any added waiting, stops, upkeep or live-data/run risk not named in the Intent.
- Are the architecture, module boundaries, and test strategy sound (`govkit standard code-design`, `govkit standard testing`)?
- Does each Tests item have the right proof kind (a permanent `suite` test only when the three conditions in `testing` hold, in the cheapest set; a `one-off` live check for external-tool runtime behaviour), and does each task's `Write:` cover the code paths its steps and Decisions name, within any line budget?
- Is each new module, command, setting or dependency justified against the code, and is the expected growth in proportion to what it adds? Where one step saves a result for another: could the work run once instead, and what keeps a stale or foreign result from being used?
- Compare the plan with the Intent's `Upkeep:` answer; raise `[open] design` if it does not hold.
- Does the change restructure code under a Kind other than `simplify`? Does the target shape leave out a module the tasks restructure, or call one I/O that also decides? Does each purity rule really stop I/O imports? Is the refactor well divided (`govkit standard refactoring`, "Plan the sequence")? Would each test named under `## Tests that go` really fail when the old one would, and is a case inside a larger test missing there? For any group marked not worth keeping, check it against the requirements and the exclusion for publishing, loss of data or access.
- Judge whether each pre-review trial (`planning` card; `govkit standard refactoring` for a refactor) actually tests what could sink the plan and is honest, not just complete. A missing, irrelevant, or baseline-only trial on a make-or-break claim — or deferring one that could have been tried cheaply in a temporary copy — is an `[open] design` finding; an honest deferral is not, and you need not do the trial yourself.
- Would a smaller way meet the owner's own words in `## Purpose`? Judge against those, not the approved Intent, which may itself be too big. Say in your Judgment which smaller way you weighed and why it is not enough; if it is enough, that is an `[open] design` finding.
- Do not block on exact line numbers or exhaustive per-task file lists—focus on real design defects and missing risks.

**Rules & Standards:** `govkit rule findings`, `ratings` · `govkit standard code-design`, `testing`.
