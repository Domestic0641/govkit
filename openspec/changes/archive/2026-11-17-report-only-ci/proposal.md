## Why

All of this repository's test numbers come from one 4-CPU VPS. There, runs from
different checkouts have competed for CPU and caused failures that depended on
the host. Roadmap `test-suite-standards` Item 5a asks for a report-only GitHub
Actions run of the change lane on every push to `main`. That gives the limits
numbers from a second machine and shows host-dependent results, with no
lifecycle change.

## Origin

- **Roadmap trace:** `roadmaps/test-suite-standards/roadmap.md`, Item 5a
  "Report-only CI on main" (Proposed; dependencies none; next CI item to
  start, 2026-11-17), at checkpoint `88a696a3c`. Item 5b (lifecycle uses CI
  results) depends on this item's numbers and stays out of scope.
- **Owner confirmation:** the owner replied "Approved." to the protected
  meaning summarized below. The approval covers writing and committing the
  plan, Plan Review, Change Execute, pushing `change/report-only-ci`, and
  manual `workflow_dispatch` runs on that branch. Integration happens only at
  Change Complete.
- **Packet scan:** `improvements/features/area-based-test-selection` is related
  (the roadmap decides it after 5a's numbers) but is not used by this change
  and stays unchanged. All other active packets were judged unrelated.
- **Publication policy:** `balanced`, recorded in root `AGENTS.md`.

## What Changes

- Add `.github/workflows/tests.yml`. It triggers on `push` to `main` and on
  `workflow_dispatch`, runs on `ubuntu-latest` with Node 22, a timeout of about
  15 minutes and read-only permissions. Its steps: `npm ci`; install
  `@fission-ai/openspec@1.14.1`; log `nproc` and memory; run `./osgk-test`, then
  `./osgk-test --integration`; always upload the runner's log directory as an
  artifact.
- The workflow reports only. It is not a required check, and no lifecycle step
  reads its result.
- Add a short CI section to `docs/testing.md`.
- Add one requirement to the `repository-test-limits` spec: CI runs the change
  lane on `main` as a report, not a gate.
- Proof: push `change/report-only-ci` and dispatch the workflow on it. Any fix
  needed for a failure on the hosted runner stays in this change.

## Non-goals

- Pull-request or branch-push triggers, a Node matrix, or required checks
  (Item 5b).
- Changes to the host lock, the runner or lifecycle workflows. (A fix that a
  hosted-runner failure makes necessary is in scope.)
- Secrets, Windows runners, `act` (not installed here, and the roadmap
  rejects it for gating), self-hosted runners.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `repository-test-limits`: adds a requirement for report-only CI of the
  change lane on `main`.

## Impact

- New file `.github/workflows/tests.yml`. Edits `docs/testing.md` and the spec
  delta.
- Remote effects: a push of `change/report-only-ci` and manual workflow runs,
  both owner-approved. After integration, every push to `main` starts a run,
  which uses GitHub Actions minutes.
- No change to the distributable kit payload (`.github/` is outside
  `.openspec-kit/distribution.txt`; Execute confirms this).
