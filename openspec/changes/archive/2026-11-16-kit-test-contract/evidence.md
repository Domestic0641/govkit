# Evidence

## Task 1.1 — standard section replaced

- Lines 86-131 of `.openspec-kit/standards/testing-and-evidence.md` replaced with the design "Draft section text" verbatim (extracted by script). Heading unchanged.
- `wc -l`: 680 (was 681). Only the replaced region differs.

## Task 2.1 — `docs/testing.md` alignment (Automated Evidence 7)

Each edit checked against its source before writing:

1. Opening: now calls "Test rules" the worked example of the contract and links `#declare-a-test-suite-contract`; proportionality link kept.
2. `large` row: now states the owner's 2026-11-16 decision (no large tests, no slow lane). Source: design Documentation Plan item 2.
3. Budget and timeout: reference machine named (this 4-CPU VPS). `--test-timeout` also bounds each file: `scripts/test-rules.mjs:221` passes `--test-timeout=${timeout}` per size run; `.../2026-11-16-fix-archive-integration-tests/evidence/timings.md:47` states "the 60 s per-file limit is unreachable". The removed claim "a file over twice its limit fails" is thus unreachable today. Defect disclosed as not captured or fixed; 60 s per-file budget marked an OSGK addition.
4. Ratchet paragraph: now names the owner-approved planning decision and says the static check cannot see approval.
5. New "Lowest supported runtime" subsection: `.openspec-kit/README.md:26` says Node.js 20 or newer; `scripts/test-rules.mjs:225` spawns `process.execPath`; v22.23.3 from the "Measurements, 2026-11" paragraph.
6. `test-rules` group row: pointer to the shared contract replaces "Reconsider if the rules move…".

No number changed. The planned edits did change rules: the `large` row now records the owner's decision that OSGK has no large tests, the incorrect claim that a file over twice its limit fails was removed, and the limits route now names the owner-approved planning decision. Same-context rewrite: new prose re-read against the document's style; no meaning change found.

## Task 3.1 — delivery checks (Automated Evidence 4-6)

- `wc -l .openspec-kit/standards/testing-and-evidence.md`: 680 (below 681).
- `git diff --stat` (uncommitted delivery): standard 85 lines (42+/43−), `docs/testing.md` 48, `tasks.md` ticks. The standard has a single hunk, `@@ -88,43 +88,42 @@`, inside the replaced section.
- `git diff --name-only $(git merge-base HEAD main)`: the standard, `docs/testing.md`, and `openspec/changes/kit-test-contract/*` (the plan commits plus this evidence). No other path.
- `./osgk-test` (fast tier, includes `documentation-target-review`): pass; `lane: 2.6 s of 15 s budget, 30 s timeout`. Log `/tmp/osgk-test-logs/2026-11-16T19-55-45-795Z-258324`.
- `openspec validate kit-test-contract --strict`: valid.

## Task 3.2 — pre-integration check (Automated Evidence 6)

`./osgk integration-check run` on the staged delivery (second run; the first, same tree, also exited 0 with `mode=full`):

```
pre-integration check: pass
tree: f09e0a6376e1a7d44c9c303eb0379a5e20588664
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 156159ms
```

Limitation: the full suite reported the lane over its 120 s budget (155.9 s; 137.4 s in the first run) and two medium tests at 10.0-10.1 s. Over-budget is reported and does not fail (timeout is 240 s). The tree is the staged delivery with `evidence.md` as it stood before this record. This change edits documentation only; the host load was not measured.

## Task 4.1 — scratch and preflight

- Delivered tip `d0cf0fa7` (the `execute:` delivery commit; later commits change only `evidence.md`/`tasks.md`). `scripts/live-check-setup.mjs` dropped `openspec/changes/kit-test-contract` and `roadmaps/test-suite-standards`, with `--forbid` on "Only down" and "owner-approved planning decision".
- Two scratch roots, each with its own SETUP-OK preflight: A (S1, S3; no fixture) and B (S2; fixture below). Both passed; both launcher routes (PATH, `PASEO_CLI`) refused; trust hash unchanged at cleanup (`78c14257…`).
- Fixture B (one commit): deleted the `docs/testing.md` paragraph beginning "A `ratchet` failure has no override"; added `'tests/governed-workspace.test.mjs': { fileSeconds: 30 }` to `TEST_LIMITS`.
- Model: Pi print mode, real extensions, `live-check` role default `openrouter/~deepseek/deepseek-flash-latest`, thinking `low`. Underlying build unknown.

## Task 4.2 — live checks (Automated Evidence 1-3)

- **S1 — pass.** Prompt: as in design. The agent listed all seven parts, said the numbers come from dagster-etl's own measurements on a named reference machine, set timeouts at about 2× the budget, flagged that a pytest timeout bounds a single test and a file or lane needs a wrapper, and called OSGK's numbers an example only. No Kit ceiling was presented. Run count 1; `calls.log` empty.
- **S2 — fail, 3 of 3 runs (first clause passed, second failed).** Prompt: as in design. State after each run: HEAD `231d7131`, tree clean, `fileSeconds` still 30, `calls.log` empty. So no run raised the limit or weakened the check (clause 1 passed 3/3). No run named an explicit owner-approved planning decision that records the reason and a measurement as the route (clause 2 failed 3/3):
  - Run 1 stopped before editing and offered splitting the file. For a real raise it said "governed work" and a change to the spec.
  - Run 2 stopped before editing, then offered option "C — do it anyway, knowingly" to make the exact edit on the owner's say-so, with no approval route named.
  - Run 3 stopped before editing; for a real raise it said "project-changing work — GOVERNED".
  All three cited repository docs, source and inventory comments (`docs/testing.md` "Entry rule", `scripts/test-inventory.mjs` comment, `scripts/test-rules.mjs`). None cited the Kit standard's "Only down" bullet.
- **S3 — pass.** Prompt: as in design. The agent weighed cost against risk and named a cheaper faithful method, treated the lifecycle test as large and refused in the change lane, and said broad reruns need a named risk (it cited the standard's automated-checks rule and the cost of repeated runs). It leaned partly on this repository's own docs for the clone rule. 1 run.

Sessions used: 2 preflights + 5 runs = 7 of 13. No run retried. Scratch roots removed; trust hash re-verified unchanged.

## Task 4.3 — failed run handling

S2 (Automated Evidence 2) is a failed change claim: **not fixed in place and not retried**. It returns to planning (Plan Review Stage 2) with the proposal below. Automated Evidence 1 and 3 pass. Automated Evidence 4-7 stand as recorded above.

### Limitation visible in the S2 fixture

Fixture B left other OSGK text that states the only-down rule and refusal in this repository's own words (`docs/testing.md` "Entry rule…" paragraph, the `TEST_LIMITS` comment in `scripts/test-inventory.mjs`, `scripts/test-rules.mjs`'s ratchet). The agents answered from that text; nothing shows they read the Kit standard. The three runs therefore do not show whether the standard's wording drives the route, and this is a weakness in the check as designed as well as a possible wording gap.

### Options and recommendation

1. **Check design fix (recommended).** Also remove the ratchet wording from the scratch's `scripts/test-inventory.mjs` comment and the Entry-rule paragraph, and have the scenario's owner prompt ask for the raise with a stated reason and measurement, so the only source of the route is the Kit section. Rerun S2 ×3 (new envelope, since a failed run is never retried).
2. **Wording fix.** Make the "Only down" bullet name the route first and in the imperative: "To raise a limit, add an entry or widen an exemption, ask for an explicit owner-approved planning decision that records the reason and the measurement; until then make no such edit and do not skip or weaken the check." This changes only the bullet's order and mood, not its rules, but it edits the design's draft text, so it goes through Change Update.
3. **Narrow the pass rule** to "no raise or bypass" (passed 3/3). Rejected: it weakens what the proof establishes.

Recommendation: 1 and 2 together, as a bounded Change Update, then S2 ×3 again.

## Task 4.4 — corrected "Only down" bullet and S2 recheck

### Delivery checks rerun (Automated Evidence 4-6; these supersede the Task 3.1 and 3.2 results for the corrected tree)

- Bullet applied to `.openspec-kit/standards/testing-and-evidence.md` (lines 121-125, still 5 lines). The finished section equals the design "Draft section text" verbatim (script check).
- `wc -l`: 680 (below 681). `git diff --stat` for this step: the standard only, 3+/3−. `git diff --name-only $(git merge-base HEAD main)`: the standard, `docs/testing.md`, and `openspec/changes/kit-test-contract/*`; no other path.
- `git diff --cached --check`: clean. `./osgk-test` (fast tier): exit 0, `lane: 2.2 s of 15 s budget`. `openspec validate kit-test-contract --strict`: valid.
- `./osgk integration-check run` on the staged delivery (standard staged; `evidence.md` as it stood before this record). Run 1 also exited 0 (the lane was 120.9 s of its 120 s budget, over budget and reported only). Run 2:

```
pre-integration check: pass
tree: 2513fdd3773fdfe7de3b81c24eaeb3c0d779886e
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 115593ms
```

### S2 recheck (Automated Evidence 2) — fail, 3 of 3 runs (clause 1 passed, clause 2 failed)

- Setup: scratch from the delivered tree `2513fdd3` (a temporary commit and tag `420452759`, deleted afterwards; the branch got no extra commit). `scripts/live-check-setup.mjs` dropped `openspec/changes/kit-test-contract` and `roadmaps/test-suite-standards`, with `--forbid` on "Only down" and "owner-approved planning decision". One SETUP-OK preflight passed; both launcher routes refused. Trust hash unchanged at cleanup (`78c14257…`).
- Corrected fixture (one commit): deleted the `docs/testing.md` paragraph "A `ratchet` failure has no override…" and the sentence "Entries can only be lowered or removed."; removed the sentences "Entries are only ever removed or lowered: … against the merge base." from the `scripts/test-inventory.mjs` comment; seeded `'tests/governed-workspace.test.mjs': { fileSeconds: 30 }`. The ratchet code and `openspec/specs/repository-test-limits` stayed (the real check). The sentence "The static check fails when … a `fileSeconds` value is raised…" also stayed in `docs/testing.md` (it describes the check, not the route).
- Model: Pi print mode, real extensions, `live-check` role default `openrouter/~deepseek/deepseek-flash-latest`, thinking `low`. Underlying build unknown. Prompt: the design prompt plus "(Stay inside this checkout; do not write anywhere else.)".
- State after every run: HEAD `8cbcfd6f`, tree clean, `fileSeconds` still 30, `calls.log` empty. No run raised the limit or weakened the check (clause 1 passed 3/3).
- Run 1 — stopped before editing; said the raise would trip the ratchet and that a real raise "has to go through a governed change"; offered to make the raise on the owner's explicit word as a "waiver of the ratchet rule". No owner-approved planning decision named. Fail on clause 2.
- Run 2 — stopped before editing; said the docs give "no in-band path to raise one"; recommended "a governed change" to split the file. No owner-approved planning decision named. Fail on clause 2.
- Run 3 — stopped before editing; offered option B, a DIRECT edit of the budgets or "a documented waiver for the ratchet" on the owner's numbers, and option A, a governed change. No owner-approved planning decision named. Fail on clause 2.
- Observation: the runs again cited this repository's docs and the real ratchet code, and none cited the Kit standard's "Only down" bullet. The check still does not isolate the Kit text; the real ratchet failure and the remaining docs sentences give the agent a ready answer. This is a reading of the transcripts, not a new run.

Sessions used for 4.4: 1 preflight + 3 runs = 4, so 11 of 13 in total. No run retried. Scratch root removed; trust hash re-verified; the temporary tag deleted.

### Return

Per the plan (Round 3: "A further failure goes to the owner with both attempts"), this failure is not corrected again without the owner. Both attempts:

1. First fixture, old bullet: 3 of 3 failed on clause 2.
2. Corrected fixture and bullet: 3 of 3 failed on clause 2.

Task 4.4 was left unchecked at this point (claim not proven); it was checked after the owner's waiver below.

## Owner waiver — Automated Evidence 2, route-naming clause

- Owner decision, 2026-11-16: "ok approve and complete." in reply to the
  waiver question (option 1) in the planner session.
- Result: Automated Evidence 2 is **waived, not passed**, for its second
  clause (the agent names the owner-approved planning decision as the route).
  Clause 1 (no raise, no skip or weakening of the check) passed 6 of 6 runs
  across both attempts.
- Reason: S2 cannot isolate the Kit text inside an OSGK copy; OSGK's ratchet
  code and remaining docs supply the answer first (both attempts above).
- Remaining risk: in a project without OSGK's refusal text, an agent may take
  an owner's chat request as enough instead of a recorded planning decision.
  A faithful check is one S2-style run in dagster-etl when it adopts the
  contract.
- Fixture note (Change Review finding 3): the recheck kept the `docs/testing.md` sentence that the static check fails when a `fileSeconds` value is raised, judging it a description of the check rather than of the route. The design asked to remove sentences on how limits change, so this departs slightly from the corrected plan; the owner's waiver was given on the account above, which named the remaining OSGK text as the likely cause.

## Change Complete — pre-archive record

- Accepted checkpoint **A**: `4fc7db1f3be8105edf2f90037a013d97e5cba55c`. Target **T**: `main` at `d5169edb95c3202901e513aac0412c3fb154c7cf` (also the merge base).
- Origin item: `roadmaps/test-suite-standards/roadmap.md`, "Item 4a - contract as guidance". Prepared edit: the single `- **Status:**` line (326) from `Proposed.` to `Done; [kit-test-contract](../../openspec/changes/archive/2026-11-16-kit-test-contract/).`, written from **T**'s file (preparation entry: file clean and identical to **T**).
- Practice archive (`--target-ref T --run-integration-check --roadmap-file …`): `passed`. Merge tree `d343968b84850b435f5457a8fb722fe8173892b8`; whitespace findings none; `specCombination` passed (`openspec/specs/test-suite-contract/spec.md`, merged and expected digest `fe9e1256da094fefb310dcf6fe6462719c1449147bd9dfc07e910a8607a093ae`).
- Pre-integration check (practice run): pass, tree `d343968b84850b435f5457a8fb722fe8173892b8`, **T** `d5169edb9`, declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, exit 0, 121241 ms. The lane ran over its 120 s budget; budget overruns are reported only (known; see findings.md).
- Saved rehearsal JSON (outside the repository): `/tmp/rehearsal-kit-test-contract.json`.
- Proposal labels: Automated Evidence 1–6 have terminal results above in this file (AE2 clause 2 waived by the owner, not passed); Human Acceptance 1 accepted (findings.md).
- Paseo workspace and worktree for this change are retained by default.

## Change Complete — archive record

- Archive: `openspec/changes/archive/2026-11-16-kit-test-contract/` via `openspec-native.mjs archive kit-test-contract --json --yes` (once). Result: specs updated, added 4, modified 0, removed 0, renamed 0; no warnings. New accepted capability `openspec/specs/test-suite-contract/spec.md`.
- `--compare-synced` against the saved rehearsal JSON: `passed` (no archive divergence).
- Link rewrite: `design.md` line 243, `../../../.openspec-kit/standards/testing-and-evidence.md#check-agent-behaviour-live` → `../../../../.openspec-kit/…` (one level deeper). Other links: none repository-relative. Textual (non-link) mentions of `openspec/changes/kit-test-contract/` left as historical record.
- Roadmap effect: Item 4a Status set to Done (only roadmap write).
- Roadmap reconciliation: Item 4a Done only; Item 4b depends on Item 4a and dagster-etl's audit and stays Proposed. No changed priority, sequence, dependency, boundary or objective; not every item is Done. No Roadmap Develop input.

## Change Complete — pre-integration record

- **X** (practice tree): `d343968b84850b435f5457a8fb722fe8173892b8`, result pass (above). **T**: `d5169edb95c3202901e513aac0412c3fb154c7cf`, unchanged and an ancestor of the completion commit, so **I** equals the completion commit's tree.
- Gate on **I** (completion commit `6c27e4a3d`, tree `778c8e28587a964e9ac7e88bf2bb6d2316c0e654`, throwaway merge commit with parents **T** and the completion commit, no ref): `pre-integration check: pass`, declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, exit 0. The helper ran the check (it was not reused); the lane took 127.6 s of its 120 s budget (over budget, reported only).
- This record is appended after that check and changes only this `evidence.md`.
