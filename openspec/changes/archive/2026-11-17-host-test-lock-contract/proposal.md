# Proposal: one shared host test lock contract

## Why

OSGK and dagster-etl share one host lock, `/tmp/host-test.lock` (roadmap Item
3e), but each project wrote its own rules for it. On 2026-11-16 a dagster-etl
`release --completion-check` held the lock for 12–34 min per run. Other runs
waited 670 s and 748 s, and a single-file pytest from another change,
hand-wrapped in `flock` by an agent, queued behind it. OSGK's own fast tier
also takes the lock, so a 15 s check can wait behind a 4-minute integration
run.

## Origin

- **Roadmap:** `test-suite-standards`, Item 3f "shared host lock contract",
  as published at `736067143` (`roadmaps/test-suite-standards/roadmap.md`;
  review record `review.md`, "Item 3f review"). Item 3f is Proposed. Its
  dependencies, Items 3e and 4a, are done.
- **Improvement scan:** no active packet concerns the host lock; none used.
  `features/area-based-test-selection` stays deferred by the roadmap. All
  other active packets are unrelated. No packet effects.
- **Confirmation:** the owner confirmed the protected planning meaning below
  in the source planner session (Pi session
  `01a1e6b8-bb7e-71e2-893b-9ec24720736f`, 2026-11-16) and approved this
  session's launch: "ok please proceed with opus low as the planner, fable low
  as the revewer, and sonnet medium as the xecutor." The confirmation covers
  the first plan, Plan Review, and Change Execute of the stable reviewed plan.
  Nothing starts before Plan Review returns the plan stable.

### Confirmed planning meaning

1. The Kit testing standard gains a short "Share the host test lock" rule
   beside the test-suite contract:
   - heavy runs only take the lock: the change lane, the integration check,
     and completion or slow-lane checks. Fast tiers, single files and ad-hoc
     runs do not. Agents never wrap commands in `flock` by hand;
   - one hold covers at most one test-group run; a check made of several
     groups releases between groups; no automatic expiry;
   - waits block; no polling;
   - waits, including those between groups, never count toward lane or group
     time;
   - unchanged: the lock file, holder note, `OSGK_HOST_TEST_LOCK` marker and
     the missing-`flock` warning;
   - guidance that each project enforces.
   **Conditional:** it applies only where a project's heavy runs share a host
   with other projects and the host has `flock`. Elsewhere (Windows, macOS)
   the run warns once and continues uncoordinated. A project that never
   shares a host need not add the lock. No Windows mechanism and no Windows
   host actions.
2. OSGK: `runTests` gets a skip-lock option used only by the `./osgk-test`
   fast tier. `./osgk-test --integration` and the pre-integration check keep
   the lock; each is one bounded group run.
3. Spec deltas: the `repository-test-limits` lock requirement is narrowed to
   heavy runs, with a fast-tier-does-not-wait scenario; `test-suite-contract`
   gains a requirement for the shared lock rules, including a no-`flock`-host
   scenario.
4. `docs/testing.md`, "One test run at a time per host", is updated.
- **Proof:** a test that the fast tier never waits on a held lock; existing
  lock tests kept; `openspec validate --strict`; the pre-integration check.
- **Waiver:** the owner WAIVED the live agent-behaviour check for the new
  standard text. Record it as "waived", not "passed".
- **Rejected:** an OSGK-only fix; per-group lock code in the OSGK runner;
  shipping the lock helper as Kit payload.
- **Out of scope:** the dagster-etl runner (its own `kit-upgrade-and-host-lock`
  change), any queue or status command, and the 900 s integration-check
  timeout (Item 4b).
- **Plan Review round 1 (owner, 2026-11-17):** "Yes" to defining a test
  group as one runner invocation bounded by its own declared timeout, in the
  standard, with `docs/testing.md` naming each OSGK heavy run as one group.
- **Models (owner):** planner `claude-bridge/claude-opus-5-5` low; isolated
  Stage 1 reviewers for Plan Review and Change Review
  `claude-bridge/claude-fable-5-2` low; executor
  `claude-bridge/claude-sonnet-5-5` medium. Recorded in `model-roles.yaml`.

### Baselines and retained complexity

- **Outcome baseline:** one rule every project on the host follows. An
  OSGK-only fix (stop the fast tier taking the lock) was rejected: it leaves
  dagster-etl's 12–34 min holds and hand-wrapped `flock` runs in place.
- **Plan baseline:** one new standard subsection, a one-option runner change,
  two spec deltas and one doc section. Per-group lock code in OSGK was
  removed: OSGK's heavy runs are each one bounded run (lane timeout 240 s), so
  the "per group" rule needs no OSGK code. Shipping the helper as Kit payload
  was removed: projects enforce the guidance with their own runner.
- **Retained:** the `runTests` option, because the fast tier is the only OSGK
  run that must stop waiting; one new test, because the confirmed proof needs
  it.

## What changes

- `.openspec-kit/standards/testing-and-evidence.md`: a new subsection "Share
  the host test lock" directly after "Declare a test-suite contract". Text in
  `design.md`, "Draft section text".
- `scripts/test-rules.mjs`: `runTests` gains `hostLock` (default `true`);
  `false` skips the lock.
- `osgk-test`: takes its tier settings from a new `tierOptions` export;
  the fast tier gets `hostLock: false`, `--integration` does not.
- `tests/host-test-lock.test.mjs`: one new test.
- `docs/testing.md`: "One test run at a time per host" updated.

## Outcome

Any project that shares a host with others has one short rule for the host
test lock. In OSGK, `./osgk-test` (fast tier) never waits on the lock, and
`./osgk-test --integration`, the pre-integration check and the practice
archive still do not overlap. dagster-etl can adopt the same rule in its own
change.

## Non-goals

- The dagster-etl runner or any write to dagster-etl.
- Queues, status commands, cross-host coordination or automatic expiry.
- The 900 s integration-check timeout (Item 4b).
- Any Windows or macOS lock mechanism, and any Windows host action.
- Any roadmap write.

## Evidence and Acceptance Plan

The changed agent-facing surfaces are the new standard subsection and the
`docs/testing.md` section. Their live agent-behaviour check is **waived** by
the owner; it is recorded as waived, not passed.

### Automated Evidence

#### Automated Evidence 1: the fast tier never waits on a held lock

- **Kind:** change claim.
- **Check:** new test in `tests/host-test-lock.test.mjs` (design D3).
- **Expected result:** with the lock held at a temporary path, `runTests`
  with `hostLock: false` finishes without the waiting line, and the fast tier
  in `osgk-test` passes `hostLock: false`.

#### Automated Evidence 2: heavy runs still take the lock

- **Kind:** preserve claim.
- **Check:** the existing tests in `tests/host-test-lock.test.mjs`, unchanged;
  read `osgk-test` and `scripts/pre-integration-check.mjs` to confirm they
  call `runTests` without `hostLock: false` for heavy runs.
- **Expected result:** all pass; recorded in `evidence.md`.

#### Automated Evidence 3: the change is valid and checks pass

- **Kind:** preserve claim.
- **Check:** `openspec validate host-test-lock-contract --strict`;
  `./osgk-test`; the declared pre-integration check on the staged delivery.
- **Expected result:** all pass; recorded in `evidence.md`.

#### Automated Evidence 4: only the planned files change

- **Kind:** preserve claim.
- **Check:** `git diff --name-only $(git merge-base HEAD main)`.
- **Expected result:** only the five files in "What changes" and this
  change's directory.

### Live agent-behaviour check

- **Status:** waived by the owner (2026-11-16). Record "waived" in
  `evidence.md`.

### Human Acceptance

#### Human Acceptance 1: the rule is short and adoptable

- **Check:** the owner reads the delivered subsection.
- **Expected result:** the owner accepts it as the rule dagster-etl adopts.

## Capabilities

### Modified

- `repository-test-limits`: the lock requirement covers heavy runs only.
- `test-suite-contract`: a new requirement for the shared host lock rules.

## Impact

- One Kit standard subsection (distributed payload under `.openspec-kit/`).
- One runner option, one entry-point line, one test, one doc section.
- Installed projects see the rule at their next Kit upgrade.
