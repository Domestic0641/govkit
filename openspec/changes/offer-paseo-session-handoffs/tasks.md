## 0. Execution gate

- [ ] 0.1 Confirm the plan base is still current.
  - Deliverable: confirmation that no accepted requirement targeted by the eight delta capabilities (`governed-work`, `change-initiation`, `governed-review`, `plan-review`, `change-review`, `change-execution`, `change-completion`, `change-update`) changed on `main` since merge `24cc0f59`. The overlapping `improve-governance-confirmation-performance-and-errors` is already integrated and merged.
  - Verification: `git diff 24cc0f59 origin/main -- openspec/specs/<those capabilities>`; `openspec validate offer-paseo-session-handoffs --strict`.
  - Expected result: no diff to a targeted requirement and validation passes. If a targeted requirement changed, stop: the plan returns through Change Update and Plan Review.

## 1. Latest Paseo and placement resolution

- [ ] 1.1 Confirm the latest Paseo and its CLI surface.
  - Deliverable: the local Paseo CLI and daemon confirmed at the latest release (0.11.2 at update time; upgrade only if newer, after confirming with the owner), the `pi` provider's model and thinking IDs as Paseo reports them, and a short note in `design.md` listing any differences from the planned start sequence (H1–H7).
  - Verification: `paseo --version`; `--help` for `run`, `send`, `wait`, `inspect`, `logs`, `project` and `workspace create`; the Paseo provider/model listing for `pi`; then `node --test tests/governed-workspace.test.mjs`.
  - Expected result: the version equals the npm latest, `pi` models including the Claude bridge are listed, the sequence is confirmed or its differences are recorded, and existing workspace tests pass. Stop if an upgrade fails.
- [ ] 1.2 Shared project/workspace resolver.
  - Deliverable: a resolver in `.openspec-kit/lib/governed-workspace.mjs` that returns the one project and change workspace. It creates a missing project once, and provisioning passes `--project`.
  - Verification: stub-inventory tests for one match, a missing project (one create, plus an ambiguous create without retry), duplicate projects, duplicate workspaces and reuse. Run the existing workspace tests.
  - Expected result: only unique cases proceed, and the existing tests pass with only the added `--project` argument.
- [ ] 1.3 Placement documentation.
  - Deliverable: the one-project/one-workspace rule and the new reviewed Paseo version in `harness-workspaces.md`.
  - Verification: read against the placement requirement in the `governed-work` delta.
  - Expected result: the rule, the D3 create-once behavior and the local-host-only scope are stated.

## 2. Manual handoff helper

- [ ] 2.1 Helper contract and `manual` implementation.
  - Deliverable: `.openspec-kit/lib/session-handoff/`, which exposes start/send/wait/collect/detach and returns `implementation`, `status`, `reason`, and `manualHandoff` on every non-success result.
  - Verification: unit tests in `tests/session-handoff.test.mjs`.
  - Expected result: the manual result equals the input packet, and every failure path includes `manualHandoff`.
- [ ] 2.2 Helper entry.
  - Deliverable: `.openspec-kit/bin/session-handoff.mjs`.
  - Verification: `node .openspec-kit/bin/session-handoff.mjs start --implementation manual --packet-file <tmp>` and `node --test tests/distribution-boundary.test.mjs`.
  - Expected result: the first command prints the manual handoff, and the distribution test passes.

## 3. Paseo launch for lifecycle handoffs

- [ ] 3.1 Paseo start sequence.
  - Deliverable: the `paseo` implementation of the design's start sequence as confirmed in 1.1. It targets the workspace resolved in 1.2 by ID, passes `--provider pi` unless the caller names another provider, passes the model and thinking only when supplied, and adds the launch-approval header with its approval source.
  - Verification: stub-CLI tests that record argument vectors, including a packet larger than 128 KB and a launch without a named pair.
  - Expected result: the calls run in the order run → wait → inspect → send. There is never a `--cwd` or `--new-workspace` argument, and the packet never appears as an argument. A large packet arrives intact, the temporary file is removed, and a launch without a pair passes no model or thinking and records the pair as unspecified.
- [ ] 3.2 Refusals and fallback.
  - Deliverable: the Linux/local-host gate, the cwd check before send, no retry on start timeout, a manual fallback on failure, and reporting of identity mismatches.
  - Verification: stub-CLI tests for non-Linux, a remote host, a missing CLI, a cwd mismatch, a start timeout, a failed send, and a packet checkpoint that doesn't match.
  - Expected result: each case returns `refused`, `ambiguous` or `fallback` with `manualHandoff`. Nothing is sent after a mismatch or timeout, and there is exactly one start call.
- [ ] 3.3 Real-host smoke check.
  - Precondition: the owner has approved the bounded launch authorization in `design.md` › *Anticipated permissions and effects*. Otherwise, stop and request it.
  - Deliverable: one start and detach against the local Paseo host in this change's workspace.
  - Verification: `paseo inspect <id> --json` and `paseo workspace ls`.
  - Expected result: the session cwd equals the workspace, the packet was received, and the number of workspaces is unchanged. Record the session id and cwd in the change evidence.
- [ ] 3.4 Lifecycle handoff guidance.
  - Deliverable: the "Owner-approved session launch" subsection in `harness-workspaces.md`, the handoff rule in `operations-and-handoffs.md`, and pointer lines replacing "never launch" wording in the `osgk-change-initiate`, `osgk-change-execute`, `osgk-change-update` and `osgk-change-complete` skills.
  - Verification: read the guidance against the `governed-work`, `change-initiation`, `change-execution`, `change-update` and `change-completion` deltas, then run `openspec validate offer-paseo-session-handoffs --strict`.
  - Expected result: the guidance states the four approval sources (an explicit session request acted on without asking again, Initiate meaning approval, the review rules, one offer), that a review request alone is not a launch request, the `pi` provider and owner model choice, the no-answer default, the platform limit, the fallback, the one-handoff authority, and the receiver's own checks, without duplicating the standard in skills.

## 4. Paseo reviewer route for isolated Stage 1

- [ ] 4.1 Wait, collect and end.
  - Deliverable: review dispatch on the `pi` provider with the owner-selected pair that always starts a new session, requests plan mode where supported, waits within the 10-minute ceiling, collects one result using the command chosen in 1.1, then stops and archives the session.
  - Verification: stub-CLI tests for a completed run, a timeout and malformed output, plus an assertion that review never sends to a pre-existing ID.
  - Expected result: a completed run yields one result. A timeout or malformed output yields no partial result and returns `manualHandoff`.
- [ ] 4.2 Read-only post-check.
  - Deliverable: a before/after repository snapshot comparison with a versioned harness-residue allowlist.
  - Verification: tests over a temporary Git repository for no change, a commit, a staged change, a modified tracked file, a new untracked file, a new branch, a new stash entry, a modified ignored file, and allowlisted residue.
  - Expected result: only the unchanged and allowlisted cases are admitted.
- [ ] 4.3 Review guidance.
  - Deliverable: the Paseo reviewer as the default isolated route on a supported host, the owner's model and reasoning question, fresh-context label and post-check in `review-and-response.md`; the "Paseo reviewer route" subsection in `isolated-agent-profiles.md`; pointer lines in the `osgk-plan-review` and `osgk-change-review` skills.
  - Verification: read the guidance against the `governed-review`, `plan-review` and `change-review` deltas.
  - Expected result: the Paseo route is the default isolated route on a supported Linux local host, review asks for model and reasoning from the `pi` list (including the Claude bridge) unless the plan or Direction supplies them, the Pi adapter is unchanged and used only on the owner's choice, and the fallback is the manual packet.

## 5. Change-level verification

- [ ] 5.1 Regression and validation.
  - Deliverable: the combined suite passes.
  - Verification: `node --test tests/session-handoff.test.mjs tests/governed-workspace.test.mjs tests/pi-isolated-review.test.mjs tests/distribution-boundary.test.mjs`, then `openspec validate offer-paseo-session-handoffs --strict` and `git diff --check`.
  - Expected result: everything passes.
