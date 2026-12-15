# Plan ledger: govkit-pure-cores

---

entry: 1
kind: approval
record: plan-ledger
plan: govkit-pure-cores
action: planning
route: plan written
date: 2026-12-15
session: d8c517c6-4eed-4ef9-935a-743345e75449
authority: Yes
base: 39cbb7066
summary: Extracts pure decision and text-composition logic out of 16 overgrown mixed modules in `govkit/bin/lib/` (plus `research.mjs` to fix `start-inputs.mjs`'s transi
approved: meaning
checked: 2026-12-15T00:27:03.510Z
recorded: 2026-12-15T00:30:47.249Z


## Approved
The Meaning part of plans/govkit-pure-cores/plan.md as checked (fingerprint 57879ecd9fdf).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should the JS file-size guard use a per-file ratchet at post-split line counts (with a 400-line cap for any new unlisted file), rather than forcing every existing file including plan.mjs and the largest shells under a single hard cap now?**

- Recommended: Per-file line-count ratchet in tests/govkit/code-limits.txt set to each file's post-split line count (cannot grow, lowers as files shrink), plus a 400-line cap on any newly added govkit/bin/**/*.mjs file.
- Other options, not recommended: A hard uniform 400-line cap on all existing files, which would expand scope and risk behaviour regressions during this refactor.
- Why: Prevents any future file growth immediately without forcing risky multi-way splits of already-pure plan.mjs or the largest shells in one pass.

### How it will be built

- Extracts pure decision and text-composition logic out of 16 overgrown mixed modules in `govkit/bin/lib/` (plus `research.mjs` to fix `start-inputs.mjs`'s transitive I/O leak) into dedicated zero-I/O `*-core.mjs` modules.
- Leaves thin git, filesystem, and subprocess shells in the existing module files while preserving exact kit behaviour, outputs, and requirements.
- Adds a fast in-process structural-contract test (`tests/govkit/code-boundaries.test.mjs`) and a separate JS line-count ratchet (`tests/govkit/code-limits.txt`) to the everyday check lane to mechanically enforce zero-I/O pure cores (direct and transitive), ban cross-test imports, and prevent JS file-size regressions.
- Leaves out test-suite speedups (`fast-test-suite-under-2m`), hosted-project refactoring workflows (`hosted-project-refactor-process`), and the pre-existing `git-store.mjs`/`install.mjs` circular import (`git-store-mjs-and-install-mjs-now-import-20261206`).

### What changes where

| Part | Where | What changes |
|---|---|---|
| Pure-core extraction (large mixed modules) | `govkit/bin/lib/{action,hand,deliver,loop,complete,launch,record-cmd}.mjs` → `*-core.mjs` | Move pure decision, routing, packet/report composition, and validation functions into zero-I/O `*-core.mjs`; keep git/fs/process/lock orchestration in the shell |
| Pure-core extraction (medium mixed modules) | `govkit/bin/lib/{framework,inputs,models,install,verification-run,follow-up,records,level,text-size}.mjs` → `*-core.mjs` | Move pure parsing, formatting, rating/level, ledger, and text-size math into zero-I/O `*-core.mjs`; keep file/git/store reads and writes in the shell |
| Transitive purity fix | `govkit/bin/lib/research.mjs` → `research-core.mjs`, `start-inputs.mjs` | Extract `matchCapabilities` into `research-core.mjs` so `start-inputs.mjs` has zero transitive I/O imports |
| Mechanical guards | `new: tests/govkit/code-boundaries.test.mjs`, `new: tests/govkit/code-limits.txt` | Enforce zero-I/O pure-core import closure, ban cross-test imports across `tests/`, and ratchet line counts for `govkit/bin/**/*.mjs` (with a 400-line cap on new unlisted files) |

### Simpler alternatives considered

- Keeping pure functions inside the existing mixed files: rejected because the files remain overgrown and no import-level structural test can mechanically stop I/O from creeping back into pure decision logic.
- Reusing `govkit/text-limits.txt` for JS file-size ratchets: rejected because `govkit/text-limits.txt` governs kit markdown/card byte budgets and has its own `text-size.mjs` contract; a separate `tests/govkit/code-limits.txt` keeps concerns clean.
- Enforcing a single hard 400-line cap across every existing JS file immediately: rejected because `plan.mjs` (1340 lines, already pure) and the largest shells (`action.mjs`, `hand.mjs`, `deliver.mjs`) would require risky multi-way splits in a single pass; per-file ratchets at post-split sizes plus a 400-line cap on new files delivers the guard safely now.

### Risks and assumptions

- Assumes: `govkit/install-manifest.txt` includes the `bin` folder so new `govkit/bin/lib/*-core.mjs` files are automatically shipped in releases (checked: research report `#296` confirmed `bin` is listed in `govkit/install-manifest.txt`).
- Assumes: No existing test file imports another `*.test.mjs` file (checked: research report `#296` grepped `tests/` and found zero cross-test imports).
- Risk: Moving functions out of a shell module could break callers or tests that import them directly from the shell → shells re-export moved pure functions (or update all callers in the same task) and existing tests verify unchanged behaviour.
- Risk: Subtle `Date.now` or `process.env` reads hidden inside moved functions could leak non-determinism into a pure core → each extraction task passes clock/env values in from the shell and keeps pure cores free of I/O imports.

### The ratings

- Risk: middle: Splits 17 library modules across govkit/bin/lib/ into zero-I/O pure cores and thin I/O shells while preserving exact kit behaviour, mitigated by shell re-exports and existing tests.
- Openness: middle: Pure-core module boundaries and the per-file JS line-count ratchet strategy are design choices settled in the Meaning, while kit behaviour stays fixed.
- Reach: high: Touches 17 core library modules in govkit/bin/lib/, adds 17 *-core.mjs modules, and adds a structural-contract test and line-count ratchet to the everyday project check lane.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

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
- omit-full-research-reports-and-duplicate-20261214 · Omit full research reports and duplicated Proofs run/Mechanical check from delivery-review packets (open when the Meaning was checked)
- language-agnostic-mechanical-enforcement-20261214 · Language-agnostic mechanical enforcement for code-design and test-separation standards (open when the Meaning was checked)
- allow-govkit-to-recover-or-clear-a-deliv-20261214 · Allow govkit to recover or clear a delivery check orphaned by a server restart (open when the Meaning was checked)
- the-correction-evidence-guard-red-for-du-20261213 · The `correction evidence guard` red for duplicate dispatch depends on task 11.2's dispatch selection; the fixture records `--tasks 2` in the admission line, so a future change to hand grouping will need the same assertion kept in step (open when the Meaning was checked)
- avoid-crediting-unrelated-test-count-cha-20261212 · Avoid crediting unrelated test count changes to a settings edit (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
