# Change Review findings: test-rules

## Round 1

- **Entry:** automatic, from Change Execute. Baseline `a27309ccd`, delivery `536fae1f5`, branch `change/test-rules`, clean.
- **Coverage / rigor:** `new` / Focused. Isolated Stage 1: session `2c158cca-98c9-4274-8f00-a475fe27560f`, observed `pi-reviewer` / `claude-bridge/claude-opus-5-5` / high (the owner's reviewer choice from Plan Review); result usable.
- **Pre-integration record:** `pass` recorded in `evidence.md`; it predates the evidence commit and is superseded by the correction round.

| Finding | Disposition | Route |
| --- | --- | --- |
| RF1 stray `item.` line in `docs/testing.md` "Test rules" | Accepted, confirmed (lines 93–94) | Implementation correction: delete it |
| RF2 alone figure covers 22 files, not 23 | Accepted | Implementation correction: say 22 files, test-rules added later |
| RF3 base-read depends on `test-inventory.mjs` staying import-free, undocumented | Accepted | Implementation correction: read `TEST_LIMITS` from the base text without importing it (preferred), or add a guard comment in `test-inventory.mjs` and `docs/testing.md`; add a unit case for an inventory with an import |
| RF4 `--check` main guard compares unresolved paths | Accepted | Implementation correction: use the `realpathSync` guard from `pre-integration-check.mjs` |
| RF5 no next step on `ratchet` failure; title not updated | Accepted. Stays within the plan: the ratchet has no override by design | Implementation correction: in `docs/testing.md`, say a `ratchet` failure means fix the test, or change the limits through a governed plan that edits the rule; update the title per the Documentation Plan |
| RF6 `RE_NESTED` misses `import test, {run} from 'node:test'`; stale `TEST_LIMITS` entries not flagged | Accepted | Implementation correction: widen the regex; flag `TEST_LIMITS` entries for missing or paused files as `stale-limit`; add a unit case for each; list it in the docs |
| RF7 lane runs 2–3 at load 1.59/1.73 without D5's rule | Accepted, no effect on limits (no `fileSeconds` set; slowest 5.3 s) | Implementation correction: record it in `evidence.md` as a disclosed departure with no effect |

All corrections are implementation-only and within the confirmed plan; none changes protected meaning. Route: Change Execute under the plan's confirmed execution authority, then back to this planner for a bounded round 2. The correcting executor reruns `node scripts/test-rules.mjs --check`, `./osgk-test`, and the pre-integration check, and records a fresh pass for the corrected tree.

## Round 2

- **Entry:** automatic, from Change Execute (round 1 corrections). Baseline `0c29805b6`, delivery `cd132e83f`, clean.
- **Coverage / rigor:** `bounded` / Focused; context-integrated Stage 1 in the planner, scoped to the changed surfaces (`docs/testing.md`, `scripts/test-rules.mjs`, `tests/test-rules.test.mjs`, `evidence.md`).
- **Checks run here:** `node --test tests/test-rules.test.mjs` 23 pass; `node scripts/test-rules.mjs --check` passes; `openspec validate test-rules --strict` valid; stray line gone; title updated; `ratchet` next step and `stale-limit` documented; `.osgk/integration-check.yaml` unchanged.
- **Pre-integration record:** `pass` for tree `2199c4c73ccc…`; `matchesCheckpoint(…, cd132e83f, {change: 'test-rules'})` returns true.
- **RF1–RF7:** each resolved as dispositioned in round 1. No new findings.
- **Result:** stable. Automated Evidence labels verified against `evidence.md`. Known limitation kept: the ratchet's failure paths are proved by unit tests only, because the real merge base has no prior `TEST_LIMITS`.
- **Human Acceptance:** the owner's review of the delivered rules; pending the owner's answer.

### Human Acceptance

- Owner review of the delivered rules: `passed` — the owner replied "Complete" (2026-11-15) to "Do you accept the delivered test rules and approve completion?", which also approves Change Complete.
