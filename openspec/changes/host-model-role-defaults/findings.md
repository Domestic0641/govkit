# Findings

## Change Review round 1 (delivery `c0c247cc`, baseline `8fe37f60`)

- **Entry:** automatic from Change Execute; coverage `new`, isolated Stage 1 (`pi-reviewer`, `claude-bridge/claude-opus-5-5` / `medium`, session `c8dc12c8-1f74-4481-850c-3e8ec6cf9a15`). An earlier dispatch (`541153ba`) used the wrong baseline (`b3e49dfd`, which excluded the code delivery); I discarded it and reran against the full delivery.
- **Sound:** layer order, merge, change-name guard, seeding, seed trigger statuses, preview, launch-path pass-through, standards, install guide and spec deltas all match the reviewed plan.

### Stage 2 dispositions

| # | Finding | Verified | Disposition | Route |
|---|---|---|---|---|
| CR1 | `evidence.md` ends with a stale "claim unproven" blocker section after the 4.5 pass | yes | Accept. Documentation defect. | Execute correction |
| CR2 | A malformed or unreadable layer isn't named: `source.push(display)` runs after the read and parse (`profiles.mjs:57`), so the failing file is missing from `source`. The design Risks promise "the diagnostic names the host path". No test checks it. | yes | Accept. Unmet design promise, highest blast radius for the host file. | Execute correction |
| CR3 | About 4,900 lines of copied kit files and tests under `evidence/apparatus/fixture/` are committed. Task 4.5 said to build the prompt in a scratch directory outside the repository. Neither the proposal Impact nor the Documentation Plan lists them. They drift and are archived. | yes | Accept. Implementation overbuild against the plan. | Execute correction |
| CR4 | The real host file was hand-edited after seeding, outside the planned seed-only effect | n/a | Not a defect. The owner directed the edit in the 5.2 exchange, and `evidence.md` discloses it and the `osgk-change-complete` side effect. Recorded as owner-directed, and not as proof of the file's content. | none |
| CR5 | Ordering of the two 4.5 rows could mislead | yes | Resolved by CR1. | none |

### Correction, for Change Execute (implementation-only, within the confirmed plan)

1. **CR2.** In `loadProfiles` (`.openspec-kit/lib/session-handoff/profiles.mjs`), name the failing layer's display path whenever a read, parse or validation error occurs, including a non-`ENOENT` read error. Put it in `source` or in the reason text, consistently for all failure kinds. Add tests in `tests/session-handoff.test.mjs` that a malformed host file, an unreadable project overlay and a malformed change overlay each name their file. Keep the `profile-invalid:` prefix, the error codes and every other behaviour. Rerun both suites with no `HOME` override.
2. **CR3.** Remove `openspec/changes/host-model-role-defaults/evidence/apparatus/` from the repository. In `evidence.md`, record the commit the fixture was built from and the exact `scripts/live-check-setup.mjs` command that rebuilds it. Keep `evidence/live-check-4.5/` (prompt, session and transcript).
3. **CR1.** In `evidence.md`, mark "Escalation 2" as superseded by `plan-review.md` Round 4 and the 4.5 pass row. Nothing is deleted.
4. Rerun `openspec validate host-model-role-defaults --strict` and the full suite. Record the results and the correction commit in `evidence.md`.

Preserve: all tests and results for tasks 1.1–4.4 and 5.1–5.4 apart from the new CR2 tests, the live-check pass, and the real host file (do not touch it).

### Acceptance

Human Acceptance isn't presented yet: delivery isn't stable until the correction returns for a bounded review round.
