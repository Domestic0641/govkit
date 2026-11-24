# Proposal: faster openspec-kit2 checker runs

Short names: **K** is `openspec-kit2/`, **the base** is `main@cf1fb5eed`, **the
checkers** are `check-framework`, `check-actions`, `check-records`,
`check-session`, `check-interface`, `check-server` (each `node K/bin/<name>.mjs`),
`node K/bin/trace.mjs check`, and any `check-*` script C5 adds (`check-execute`).
**C5** is the active change `change-execute-and-delivery-review`.

## Why

Every action-framework change ends each task group with a full run of the
checkers, and runs them again after each correction and after the merge with
`main`. One full run takes about 9 minutes, which adds 1–2 hours of waiting per
change. Most of the time is spent starting `node` and `git` to build fixtures
from scratch and waiting on real timers; computation is a small share (system
time 342 s against user time 283 s). Detailed timings are in the adopted
packet's [evidence](../../../../improvements/archive/2026-11-23-speed-up-framework-test-scripts/evidence.md).

## What Changes

1. **Cheaper slow groups (the priority).** Profile every group first and
   record the measured cause of each slow one. Then rework `check-session` 21,
   `check-records` 8, `check-interface` 7, `check-actions` 7, 14 and 16, and
   any other group over 15 s in the profile, choosing for each group the
   technique that removes its recorded cause:
   - build fixture repositories, worktrees and stub Paseo setups once per
     group and give each case a correct fresh copy;
   - replace real waits and `sleep` polling with the existing `fakeClock` or
     short `OSGK_*_MS` limits, adding an injection point where a wait is
     hard-coded;
   - call functions in the same process where a case does not need to prove
     the separate command's behaviour.
   No group may prove less than before.
2. **A parallel runner.** New `K/bin/check-all.mjs` starts every checker at
   once, prints each group's time, exits non-zero on any failure, and accepts
   a list of checkers or groups.
3. **The affected-checkers rule.** After each task group, run only the
   checkers for the area that changed; run the full set before the delivery
   handoff and after the merge with `main`. Written once in `K/README.md`
   (checkers section); `K/docs/test-environment.md` uses the runner and links
   to it, so future plans (C6, R2b, C7) can point to it. C5's plan is not edited.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. K is outside the release payload and governs nothing yet, so no accepted
behaviour contract changes (`skip_specs: true`; see design, Specification impact).

## Impact

- `K/bin/check-*.mjs`, `K/bin/trace.mjs` (only if its check needs a group
  interface for the runner), new `K/bin/check-all.mjs`, `K/README.md`,
  `K/docs/test-environment.md`. Production code under `K/bin/` changes only
  where a case needs an injectable clock or a timer limit that is not yet
  configurable, and then only by adding the injection point.
- Not affected: the release payload, `scripts/pre-integration-check.mjs`,
  `tests/`, any roadmap.

## Origin and roadmap trace

- **Origin:** improvement packet `improvements/features/speed-up-framework-test-scripts`
  (published `0fc86ce0a`), adopted intact and archived in this plan's
  checkpoint at `improvements/archive/2026-11-23-speed-up-framework-test-scripts/`.
- **Roadmap:** standalone. The work speeds up every remaining
  `action-framework` item (C5, C6, R2b, C7), but no roadmap item covers it.
  The owner was shown the relationship, sequencing, dependency on C5, the risk
  that the roadmap will not show this work, and the Roadmap Develop
  alternative, and chose standalone. No roadmap record changes.
- **Dependency and sequencing:** plan and review now on the base; Change
  Execute rebases onto `main` and starts only after C5 merges, so the work
  covers `check-execute` and any cases C5 adds, and does not conflict with
  C5's edits to `check-actions` and `check-session`.
- **Improvement packets scanned:** the eight other active packets under
  `improvements/features/` and `improvements/bugs/`. `area-based-test-selection`
  is related but separate (it covers the kit's pre-integration check, and
  pass reuse on an unchanged tree stays there); the rest are unrelated. None
  is changed.
- **Overlap:** C5 is the only active change touching the same files; handled
  by the sequencing above.
- **Placement:** worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/speed-up-framework-test-scripts`,
  branch `change/speed-up-framework-test-scripts`, created at
  `cf1fb5eed30a6cd1f2cdb9a6f328797806b54fa3`; Paseo workspace
  `wks_6bb53ec8b0685c0c`.
- **OpenSpec:** bootstrap and ordinary preflight ready; schema `spec-driven`.
  **Publication policy:** balanced (root `AGENTS.md`).

## Acceptance revised after delivery

On 2026-11-24 the owner accepted the measured result in place of the
2-minute target (design D8): a passing full run of about 4–4.5 minutes,
down from 305 s, with every check kept, and `check-execute` run alone after
the parallel set.

## Confirmed meaning

On 2026-11-23 the owner confirmed the plan preview in Pi session
`01a20991-f65a-7102-9e08-8c4dfcca4535` (the message beginning "I've read the
packet and the current state of the checkers and of C5") with "standalone. c5
-ok": standalone roadmap relationship, plan now and implement after C5
merges, and the target of a full parallel run under 2 minutes left unchanged.
Confirmation also approves Change Execute once Plan Review returns the plan
stable.

**Acceptance (as confirmed):**

- A full parallel run takes under 2 minutes on this 4-core host, measured at
  the end, with no failures.
- Every reworked group still makes the same checks: its list of case names
  and assertions matches the list before the change, and the diff removes no
  assertion.
- Before and after timings go in `evidence.md`.

**Baselines and what was cut (as confirmed):** the smallest version is the
parallel runner alone; it roughly halves the time and cannot get below the
CPU floor of about 2.5 minutes, so the cheaper groups are kept. The rule is
kept because repeated full runs are the biggest cost per change. Pass reuse on
an unchanged tree is left to `area-based-test-selection`. No test registry, no
change to `pre-integration-check`.
