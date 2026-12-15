# Plan ledger: codebase-and-test-refactor

---

entry: 1
kind: plan-review
record: plan-ledger
plan: codebase-and-test-refactor
action: plan-review
route: findings
date: 2026-12-15
session: 4b785280-5dce-456c-ad66-87b6102e6f87
authority: none needed
base: 8c2c566ea
summary: Plan review of codebase-and-test-refactor: sound architecture and acyclicity strategy, with one finding on omitted tests/govkit/code-limits.txt write permissions for ratcheted files that grow.
reviewer: independent · gemini-4-neon
level: review
meaning-unchanged: yes

## Read
Commit `8c2c566ea` (`change/codebase-and-test-refactor`). Read the full packet (`packet.1.md`, `packet.2.md`), including capability `review` purpose and requirements (`R1`–`R11`), item `untangle-bin-lib-cycles`, research question `#305`, the unapproved plan (Meaning and Tasks), and the code-design and testing standards. Beyond the printed inputs, read `govkit/rules/ratings.md`, `tests/govkit/code-boundaries.test.mjs`, `tests/govkit/code-limits.txt`, and independently inspected all 64 `govkit/bin/lib/*.mjs` files for static/dynamic imports, SCCs, `DRAFT_FILE` occurrences, and exact line counts of `session.mjs`, `usage.mjs`, and `govkit.mjs`. Nothing unapproved was read as approved.

## Do the tasks carry the whole meaning and nothing more?
- Tasks 1–4 cover all parts of the Meaning: consolidating `DRAFT_FILE` into `record-core.mjs`, breaking all four SCC1 back-edges, extracting the five lower-layer state modules (`ledger-state.mjs`, `follow-up-state.mjs`, `plan-state.mjs`, `place-state.mjs`, `loop-host.mjs`) and moving `planCostLine` to `usage.mjs`, decoupling `hand.mjs -> action.mjs` hooks, updating direct test imports, fixing multiline `specifiersOf`, and adding the acyclicity guard. Nothing outside `untangle-bin-lib-cycles` is included.
- Each task's Proof runs 1–5 focused `node --test` files (no full suite or long job). No task uses `Where: here`; Task 4's `Profile: cheap-executor` matches `ratings.md` for a small mechanical edit with a command-run proof.
- Gap found (see Findings): `tests/govkit/code-limits.txt` is omitted from `Parts affected` and from `Write:` in Tasks 1, 2, and 3, even though `govkit/bin/lib/session.mjs` (42/42 lines), `govkit/bin/lib/usage.mjs` (65/65 lines), and `govkit/bin/govkit.mjs` (217/217 lines) are already at their exact ratcheted caps and will grow when functions or wiring are added, causing `tests/govkit/code-boundaries.test.mjs` to fail.

## Are the Tests and Documentation sections sound?
- **Tests:** Sound. The planned structural acyclicity test and multiline `specifiersOf` fix in `tests/govkit/code-boundaries.test.mjs` protect the one-way import invariant (`code-design.md` Rule 5) via the cheapest faithful method (in-process static graph check in milliseconds, no repo or subprocess). Placing it in Task 4 after Tasks 1–3 break the cycles is necessary so earlier task proofs pass `code-boundaries.test.mjs`. Planned module boundaries keep pure `*-core.mjs` modules I/O-free and place I/O-bearing state helpers in non-core lower modules under the 400-line cap, satisfying `code-design.md` Rules 1–2 and `testing.md`.
- **Documentation:** Sound (`none`: internal library refactoring and structural test guard with no CLI, requirement, or workflow documentation changes).

## Are the stated risks true, and what was left out?
- **No dynamic `import()` cycles:** Verified against all 64 `govkit/bin/lib/*.mjs` files. The only `import(` occurrence is a string literal in `govkit/bin/lib/deliver.mjs:742` for a background worker subprocess, not an internal library cycle.
- **Exact SCCs and `DRAFT_FILE`:** Independently verified 64 modules, the exact 14-module SCC1 and 7-module SCC2, and the two `DRAFT_FILE` definitions in `record-core.mjs:17` and `items.mjs:18` (with consumers in `action.mjs` and `record-cmd.mjs`).
- **Consumer import breakage and 400-line cap on new modules:** Both risks and mitigations are accurate.
- **Left out:** The plan missed that moving functions/wiring into existing ratcheted files (`session.mjs`, `usage.mjs`, `govkit.mjs`) will exceed their current exact limits in `tests/govkit/code-limits.txt` (raised as a finding).

## Can the tasks deliver the meaning and serve the purposes?
Yes, once `tests/govkit/code-limits.txt` is included in `Parts affected` and the affected tasks' `Write:` lists. The callee-first layering cleanly eliminates both SCCs, removes duplicated `DRAFT_FILE` ownership and top-level re-exports, enforces `code-design.md` Rule 5 mechanically, and keeps all `review` requirements (`R1`–`R11`) true without changing CLI behaviour.

## Is the plan's level right?
- **Risk: middle** — Agree. Reversible via git, and covered by tests, but refactoring imports and hook wiring across 21 library modules carries moderate risk of ESM initialization or export regressions.
- **Openness: low** — Agree. The target (zero cycles, single lower owners, acyclicity guard) is mechanical with one clear layering direction.
- **Reach: middle** — Agree. Touches 21 existing library modules, 5 new lower modules, `govkit.mjs`, and `tests/govkit/` (all internal to govkit with no requirement or external contract changes).
- **Level: review** — Right for middle risk, low openness, middle reach.

## What could be improved
none

## Findings
- [corrected] `tests/govkit/code-limits.txt` is omitted from `Parts affected` and from `Write:` in Tasks 1, 2, and 3, but moving `sessionNow` into `govkit/bin/lib/session.mjs` (currently 42/42 lines), `planCostLine` into `govkit/bin/lib/usage.mjs` (currently 65/65 lines), and hook wiring into `govkit/bin/govkit.mjs` (currently 217/217 lines) will exceed their ratcheted caps and fail `tests/govkit/code-boundaries.test.mjs` in each task's Proof · evidence: `wc -l` on `session.mjs` (42), `usage.mjs` (65), `govkit.mjs` (217) matches their exact limits in `tests/govkit/code-limits.txt:51,62,2` · touches: tasks · why: Added tests/govkit/code-limits.txt to Parts affected and to Write and steps in Tasks 1, 2, and 3

---

entry: 2
kind: plan-review
record: plan-ledger
plan: codebase-and-test-refactor
action: plan-review
route: passed
date: 2026-12-15
session: 4b785280-5dce-456c-ad66-87b6102e6f87
authority: none needed
base: 754d38b94
summary: Re-review passed: Parts affected and Tasks 1–3 now include tests/govkit/code-limits.txt for session.mjs, usage.mjs, and govkit.mjs, and Research relied on points to #306.
reviewer: independent · gemini-4-neon
level: review
meaning-unchanged: yes

## Read
Read at `754d38b94`: re-review diff `8c2c566ea..754d38b94`, `plans/codebase-and-test-refactor/plan.md` at HEAD, research report `#306`, and `tests/govkit/code-limits.txt`. Read nothing unapproved as approved.

## Do the tasks carry the whole meaning and nothing more?
Checked the diff in `Parts affected` and Tasks 1–3. Entry 1's finding is resolved: `tests/govkit/code-limits.txt` is now listed in `Parts affected`, moved from `Read:` to `Write:` in Tasks 1 and 2, added to `Write:` in Task 3, and covered by explicit steps `1.15`, `2.11`, and `3.10` to update the ratcheted caps for `govkit/bin/lib/session.mjs`, `govkit/bin/lib/usage.mjs`, and `govkit/bin/govkit.mjs` (and any trimmed files) so each task's `code-boundaries.test.mjs` proof can pass. Everything else is unchanged since entry 1.

## Are the Tests and Documentation sections sound?
unchanged since entry 1

## Are the stated risks true, and what was left out?
unchanged since entry 1

## Can the tasks deliver the meaning and serve the purposes?
Checked the Meaning changes (`Parts affected` adding `tests/govkit/code-limits.txt` and `Evidence read`/`Research relied on` updating `#305` to `#306`): `#306` matches the inventory and consumer map relied on by the plan, and Tasks 1–3 now carry the `code-limits.txt` updates needed to keep `code-boundaries.test.mjs` green. Everything else is unchanged since entry 1.

## Is the plan's level right?
Adding `tests/govkit/code-limits.txt` updates for three ratcheted files does not change risk (middle), openness (low), or reach (middle); ratings and review level remain right.

## What could be improved
none

## Findings
- [note] `Risks and assumptions` lines 56–57 still reference `#305` while `Evidence read` and `Research relied on` were updated to `#306` · evidence: `plans/codebase-and-test-refactor/plan.md:56-57` · touches: meaning
