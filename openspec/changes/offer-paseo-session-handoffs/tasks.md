## 0. Execution gate

- [ ] 0.1 Rebase onto the integrated `improve-governance-confirmation-performance-and-errors` and reconcile the overlapping specs.
  - Deliverable: this branch is based on a `main` that contains that change, and the `governed-work` and `change-initiation` deltas apply cleanly over its accepted specs.
  - Verification: `git log main` shows its merge, and `openspec validate offer-paseo-session-handoffs --strict` passes after the rebase.
  - Expected result: the change validates with no conflicting requirement text. If the change is not integrated, stop and report; do not continue.

## 1. Manual handoff action works end to end

- [ ] 1.1 Adapter contract and `manual` implementation.
  - Deliverable: `.openspec-kit/lib/session-handoff/` exposes start/send/wait/collect/detach and returns `implementation`, `status`, `reason`, and `manualHandoff` on every non-success result. `manual` returns the packet unchanged.
  - Verification: unit tests in `tests/session-handoff.test.mjs`.
  - Expected result: the manual result equals the input packet, and every failure path includes `manualHandoff`.
- [ ] 1.2 `./osgk session.handoff` action registration.
  - Deliverable: `.openspec-kit/bin/session-handoff.mjs`, registered in `.openspec-kit/bin/osgk.mjs`. `.openspec-kit/distribution.txt` is updated if its boundary needs explicit entries.
  - Verification: run `./osgk session.handoff start --implementation manual --packet-file <tmp>` once; run the existing distribution-boundary test.
  - Expected result: the run prints the manual handoff, and `tests/distribution-boundary.test.mjs` passes.

## 2. Paseo launch for lifecycle handoffs

- [ ] 2.1 Paseo start, send and detach through the public CLI.
  - Deliverable: a `paseo` implementation that resolves the CLI through `PASEO_CLI` and then `PATH`, and starts, sends from a prompt file, and detaches. Its flags are checked against the installed `paseo --help`, and any difference from the design is noted in `design.md`.
  - Verification: stub-CLI tests that record argument vectors, including a packet larger than 128 KB.
  - Expected result: the packet never appears as an argument, a large packet arrives intact, and the temporary file is removed.
- [ ] 2.2 Refusals and fallback.
  - Deliverable: the platform/host gate (Linux and a local host only), a cwd check before sending, no retry on an ambiguous start, and a manual fallback on every failure.
  - Verification: stub-CLI tests for non-Linux, a remote host, a missing CLI, a cwd mismatch, a timed-out start, and a failed send.
  - Expected result: each case returns `refused`, `ambiguous` or `fallback` with `manualHandoff`. A cwd mismatch sends nothing, and a timed-out start makes only one start call.
- [ ] 2.3 Real-host smoke check.
  - Deliverable: one start/send/detach against the local Paseo host, in a throwaway or this change's workspace, within the bounded launch authorization in the design.
  - Verification: `paseo inspect <id> --json`.
  - Expected result: the session cwd equals the workspace and the packet was received. Record the session id and cwd in the change evidence.
- [ ] 2.4 Lifecycle handoff guidance.
  - Deliverable: the "Owner-approved session launch" subsection in `harness-workspaces.md`, the handoff rule in `operations-and-handoffs.md`, the pointer line in the `osgk-change-initiate` skill, and the launch-approval packet header wording from the design.
  - Verification: read the changed sections against the `governed-work` and `change-initiation` deltas, and run the repository's link/structure checks if they exist.
  - Expected result: the guidance states the offer, the no-answer default, the platform limit, the fallback and the receiver's own checks, without duplicating the standard in skills.

## 3. Paseo reviewer route for isolated Stage 1

- [ ] 3.1 Wait and collect.
  - Deliverable: `wait` within the existing 10-minute ceiling, `collect` of one bounded result, and an end to the reviewer session.
  - Verification: stub-CLI tests for a completed run, a timeout, and malformed output.
  - Expected result: a completed run yields one result. A timeout or malformed output yields no partial result and returns `manualHandoff`.
- [ ] 3.2 Read-only post-check.
  - Deliverable: a before/after repository snapshot comparison used by the presiding agent.
  - Verification: tests over a temporary Git repository that cover no change, a commit, a staged change, a modified tracked file, and a new untracked file.
  - Expected result: only the unchanged case is admitted.
- [ ] 3.3 Review guidance.
  - Deliverable: the Paseo route, owner-choice requirement and post-check in `review-and-response.md` and `isolated-agent-profiles.md`, and pointer lines in the `osgk-plan-review` and `osgk-change-review` skills.
  - Verification: read the changed text against the `governed-review` delta.
  - Expected result: the route is never a default, the Pi route is unchanged, and fallback goes to the manual packet.

## 4. Change-level verification

- [ ] 4.1 Regression and validation.
  - Deliverable: the combined suite passes.
  - Verification: `node --test tests/session-handoff.test.mjs tests/governed-workspace.test.mjs tests/pi-isolated-review.test.mjs`, `openspec validate offer-paseo-session-handoffs --strict`, and `git diff --check`.
  - Expected result: everything passes, and the existing workspace and Pi review tests are unchanged.
