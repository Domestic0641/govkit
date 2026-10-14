## 0. Plan base is current

- [ ] 0.1 Confirm the plan base is still current.
  - Deliverable: confirmation that no accepted requirement targeted by the eleven delta capabilities (`governed-work`, `change-initiation`, `governed-review`, `plan-review`, `change-review`, `change-execution`, `change-completion`, `change-update`, `openspec-runtime-integration`, `release-readiness`, `distribution-boundary`) changed on `main` since `64429a01`.
  - Verification: `git diff 64429a01 origin/main -- openspec/specs/<those capabilities>`; `openspec validate offer-paseo-session-handoffs --strict`.
  - Expected result: no diff to a targeted requirement and validation passes. If a targeted requirement changed, stop: the plan returns through Change Update and Plan Review.

## 1. Latest Paseo, reviewer profile and placement resolution

- [ ] 1.1 Confirm the latest Paseo, its CLI surface and the reviewer profile.
  - Precondition: installing the `pi-reviewer` profile in `~/.paseo/config.json` on this host is a user settings change; ask the owner for approval at this step and stop without it.
  - Deliverable: the local Paseo CLI and daemon confirmed at the latest release (0.11.2 at update time; upgrade only if newer, after confirming with the owner); the `pi-reviewer` profile installed from the snippet in `design.md` › *Contained reviewer profile*; and a note in `design.md` › *Host checks* recording the result of H1–H10.
  - Verification: `paseo --version`; `--help` for `run`, `send`, `wait`, `inspect`, `logs`, `stop`, `archive`, `project` and `workspace create`; `paseo provider` model listings for `pi` and `pi-reviewer`; the H9 probe as defined in `design.md` › *Host checks* (counted within the bounded launches; at most one rerun after a profile correction); then `node --test tests/governed-workspace.test.mjs`.
  - Expected result: the version equals the npm latest; `pi` and `pi-reviewer` list the same models, including the Claude bridge (H10); H9 passes on independently observed launch arguments and tool list, not the model's report, and its Paseo and Pi versions are recorded; the start sequence is confirmed or its differences are recorded; existing workspace tests pass. Stop if an upgrade fails or H9 fails.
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
  - Deliverable: `.openspec-kit/lib/session-handoff/`, which exposes start/wait/collect/end/detach and returns `implementation`, `status`, `reason`, and `manualHandoff` on every non-success result.
  - Verification: unit tests in `tests/session-handoff.test.mjs`.
  - Expected result: the manual result equals the input packet, and every failure path includes `manualHandoff`.
- [ ] 2.2 Helper entry.
  - Deliverable: `.openspec-kit/bin/session-handoff.mjs`.
  - Verification: `node .openspec-kit/bin/session-handoff.mjs start --implementation manual --packet-file <tmp>` and `node --test tests/distribution-boundary.test.mjs`.
  - Expected result: the first command prints the manual handoff, and the distribution test passes.

## 3. Paseo launch for lifecycle handoffs

- [ ] 3.1 Paseo start sequence.
  - Deliverable: the `paseo` implementation of the design's start sequence as confirmed in 1.1. It targets the workspace resolved in 1.2 by ID, passes `--provider pi` for lifecycle launches unless the caller names another provider (never `pi-reviewer`), passes the model and thinking only when supplied, and adds the launch-approval header with its approval source.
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
  - Expected result: the guidance states that only change-lifecycle handoffs into the change workspace are covered and that roadmap and improvement handoffs stay manual; the four approval sources (an explicit session request for change-lifecycle work acted on without asking again, Initiate meaning approval, the review rules, one offer); that a review request alone is not a launch request; the `pi` provider and owner model choice, with the agent recommending one pair and listing options when it asks; the no-answer default; the platform limit; the fallback; the one-handoff authority; and the receiver's own checks, without duplicating the standard in skills.

## 4. Local reviewer route for isolated Stage 1

- [ ] 4.1 Profile check, dispatch, wait, collect and end.
  - Deliverable: review dispatch that verifies the `pi-reviewer` profile command against the documented flags, then starts one new session with `--provider pi-reviewer` and the owner-selected pair, waits within the 10-minute ceiling, collects one result using the command chosen in 1.1, and ends the session.
  - Verification: stub-CLI tests for a completed run, a timeout, malformed output, a missing profile, a profile with different flags, and an external choice; `paseoTools` missing, `env` present, a different binary, versions differing from the H9 record, and an external fallback that needs publication (asks first); plus an assertion that review never sends to a pre-existing ID.
  - Expected result: a completed run yields one result labeled `paseo-session: contained (pi-reviewer)`. A timeout, malformed output, missing or differing profile yields no partial result and returns the external-reviewer handoff. An external choice starts no session.
- [ ] 4.2 Read-only post-check.
  - Deliverable: a before/after repository snapshot comparison with a versioned harness-residue allowlist (H8).
  - Verification: tests over a temporary Git repository for no change, a commit, a staged change, a modified tracked file, a new untracked file, a new branch, a new stash entry, a modified ignored file, and allowlisted residue.
  - Expected result: only the unchanged and allowlisted cases are admitted.
- [ ] 4.3 Review guidance.
  - Deliverable: in `review-and-response.md`, the local-or-external question asked only when Preflight selects isolation, with one recommended local model and reasoning pair, a short reason and other options; the contained label, post-check and external fallback. In `isolated-agent-profiles.md`: the Pi adapter section and *Supported Codex choices* are replaced by a "Local reviewer profile" section with the `pi-reviewer` snippet (including `paseoTools`) and its checks; the step 3 question becomes the local-or-external question; the *Optional complete-plan choice* format becomes `Isolated Stage 1 reviewer: local, <provider>/<model>, reasoning <level>` or `Isolated Stage 1 reviewer: external`; and *Validate and record runtime truth* routes failures to the external reviewer. In `review-and-response.md`, the Codex internal-subagent sentence is removed: native Codex uses the external reviewer. The fresh-context review guidance allows an owner-requested launch whose session presides. Pointer lines in the `osgk-plan-review` and `osgk-change-review` skills.
  - Verification: read the guidance against the `governed-review` (including the selection, records and Paseo-authority blocks), `plan-review`, `change-review` and `openspec-runtime-integration` deltas.
  - Expected result: Preflight alone decides isolation; the owner chooses only local or external; local always means `pi-reviewer`; an unavailable local reviewer routes to the external reviewer; no Pi adapter is mentioned as a route.

## 5. Remove the Pi adapter

- [ ] 5.1 Remove the adapter code and the protocol file.
  - Deliverable: per `design.md` › *No Pi protocol file*:
    - the `osgk_isolated_review` tool, `PROVIDER`, `PROFILES`, the protocol check and child-session code removed from `.openspec-kit/pi/package/extensions/index.ts`; the default export rebuilt as an extension factory that keeps native Bash, progress guidance and Governance delivery, and checks at load and before each agent start that it runs from the project's own bundled source on a supported Pi version;
    - `.openspec-kit/config/pi-isolated-review-protocol.json` deleted; `pi-bundled-source.mjs`, `pi-compatibility-preflight.mjs`, `osgk-updater.mjs` (old managed file removed on upgrade), `scripts/osgk-release-bundle.mjs`, `scripts/test-inventory.mjs` and `.openspec-kit/distribution.txt` stop reading or listing it;
    - `tests/pi-isolated-review.test.mjs` split: adapter-only tests deleted, the rest (progress guidance, bundled entry, source development, preflight, legacy inventory, launcher probing, bounded inventory) moved to `tests/pi-extension.test.mjs` and updated;
    - `tests/osgk-release-bundle.test.mjs` and `tests/osgk-updater.test.mjs` updated;
    - new tests: the extension registers no `osgk_isolated_review` tool; an extension copy from another source fails closed; consumer upgrade removes the old protocol file.
  - Verification: `git grep -n -e osgk_isolated_review -e pi-isolated-review -e openai-codex -- ':!openspec' ':!improvements' ':!roadmaps' ':!evaluation' ':!.pi/settings.json'`; then `node --test` for the extension, release-bundle, updater and distribution tests.
  - Expected result: no live reference remains; Governance context and progress guidance still arrive; all tests pass.
- [ ] 5.2 Remove adapter guidance.
  - Deliverable: adapter and protocol mentions removed or rewritten in `.openspec-kit/pi/package/README.md`, `.openspec-kit/docs/pi-integration-agent.md` (isolated reviewer paragraph), `.openspec-kit/docs/openspec-integration.md` (Pi compatibility without Stage 1 or `openai-codex`), `README.md` (source Pi extension development), `.openspec-kit/standards/review-and-response.md`, `.openspec-kit/standards/isolated-agent-profiles.md` and `docs/testing.md`.
  - Verification: read against the REMOVED and MODIFIED deltas in `governed-review`, `openspec-runtime-integration`, `release-readiness` and `distribution-boundary`.
  - Expected result: no guidance offers the Pi adapter or Codex local review; Governance context delivery through the extension is still described.
- [ ] 5.3 Windows extension checks.
  - Precondition: the owner approves each host's run at this step. If a host is offline, record the check as not done for Change Review.
  - Deliverable: on `rdp` and on `work-laptop`, one read-only run of Pi against a staged copy of the changed package, staged only through `~/.cache/paseo-windows/<server>/in` and `/out`, with `windows_cleanup` afterwards.
  - Verification: Pi loads the OSGK extension, adds Governance context to a turn, and lists no `osgk_isolated_review` tool.
  - Expected result: both hosts pass, with outputs recorded in the change evidence. No settings change on either host.

- [ ] 5.4 Linux Pi check.
  - Deliverable: one ordinary Pi session in this worktree with the changed extension (no Paseo launch).
  - Verification: it loads the OSGK extension, receives Governance context on a turn, lists no `osgk_isolated_review` tool, and the compatibility preflight reports `prepared`.
  - Expected result: all pass; output recorded in the change evidence.

## 6. Whole change passes

- [ ] 6.1 Regression and validation.
  - Deliverable: the combined suite passes.
  - Verification: `npm test` (or the repository's full test entry), then `openspec validate offer-paseo-session-handoffs --strict` and `git diff --check`.
  - Expected result: everything passes.
