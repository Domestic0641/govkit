Execution rules for every task:

- **Approvals:** every host, launch, settings and user-state effect is requested once, at Execute entry, as the envelope in `design.md` › *Anticipated permissions and effects*. A task whose effect was not granted is blocked; record the unmet condition in `evidence.md` and continue independent tasks.
- **Evidence:** record each task's proof in `evidence.md` when the task is checked. Save bulky output (H9 observations, Pi session output, Windows outputs, smoke-check JSON) under `evidence/` and link it from `evidence.md` with one line on what it proves.

## 0. Plan base is current

- [x] 0.1 Confirm the plan base is still current.
  - Deliverable: integrate qualified `origin/main` at `fdd14fabe9b5fd1a7057345ce517f2cfb1bb92f5` during Execute, preserving the existing handoff edits and upstream strict projected-spec validation and per-round Plan Review archive rehearsal. Resolve the known `osgk-plan-review/SKILL.md` overlap by retaining both the upstream rehearsal step and this change's single launch pointer; do not replace either side wholesale. Preserve earlier incremental-Execute, recovery, archive-rehearsal inventory and `qualifiedKernel` changes from main.
  - Verification: before integration, `git diff fdd14fab origin/main -- openspec/specs/<the twelve capabilities listed in proposal.md>` and `git log --oneline fdd14fab..origin/main`; after integration, inspect the merge diff, run the archive-rehearsal tests and strict validation, and confirm main is an ancestor of HEAD.
  - Expected result: no further targeted requirement changes after fdd14fab; integration preserves upstream and this change's distinct meaning, and validation passes. Any further targeted change stops through Change Update and Plan Review. The earlier a7e9eb33 base check is historical, not current readiness.

## 1. Latest Paseo, reviewer profile and placement resolution

- [x] 1.1 Confirm the latest Paseo, its CLI surface and the reviewer profile.
  - Deliverable: the local Paseo CLI and daemon confirmed at the latest release; the `pi-reviewer` profile installed from the snippet in `design.md` › *Contained reviewer profile*; a note in `design.md` › *Host checks* recording H1–H10, with H9 retired by owner option B and its one wrapper observation kept under `evidence/`.
  - Verification: `paseo --version`; `--help` for the commands in *Host checks*; `paseo provider` model listings for `pi` and `pi-reviewer`; the recorded wrapper observation; then `node --test tests/governed-workspace.test.mjs`.
  - Expected result: the version equals the npm latest; `pi-reviewer` exposes the Claude bridge models and the owner-selected pair (H10); the wrapper observation shows the profile flags intact; existing workspace tests pass. No probe record is written.
- [x] 1.2 Shared project/workspace resolver.
  - Deliverable: a resolver in `.openspec-kit/lib/governed-workspace.mjs` that returns the one project and change workspace. It creates a missing project once, and provisioning passes `--project`.
  - Verification: stub-inventory tests for one match, a missing project (one create, plus an ambiguous create without retry), duplicate projects, duplicate workspaces and reuse. Run the existing workspace tests.
  - Expected result: only unique cases proceed, and the existing tests pass with only the added `--project` argument.
- [x] 1.3 Placement documentation.
  - Deliverable: the one-project/one-workspace rule and the new reviewed Paseo version in `harness-workspaces.md`.
  - Verification: read against the placement requirement in the `governed-work` delta.
  - Expected result: the rule, the D3 create-once behavior and the local-host-only scope are stated.

## 2. Manual handoff helper

- [x] 2.1 Helper contract and `manual` implementation.
  - Deliverable: `.openspec-kit/lib/session-handoff/`, which exposes start/wait/collect/end/detach and returns `implementation`, `status`, `reason`, and `manualHandoff` on every non-success result.
  - Verification: unit tests in `tests/session-handoff.test.mjs`, added to `FAST_TEST_FILES` in `scripts/test-inventory.mjs`.
  - Expected result: the manual result equals the input packet, and every failure path includes `manualHandoff`.
- [x] 2.2 Helper entry.
  - Deliverable: `.openspec-kit/bin/session-handoff.mjs`.
  - Verification: `node .openspec-kit/bin/session-handoff.mjs start --implementation manual --packet-file <tmp>` and `node --test tests/distribution-boundary.test.mjs`.
  - Expected result: the first command prints the manual handoff, and the distribution test passes.

## 3. Paseo launch for lifecycle handoffs

- [x] 3.1 Paseo start sequence.
  - Deliverable: the `paseo` implementation of the design's start sequence as confirmed in 1.1. It targets the workspace resolved in 1.2 by ID, passes `--provider pi` for lifecycle launches unless the caller names another provider (never `pi-reviewer`), passes the model and thinking only when supplied, and adds the launch-approval header with its approval source.
  - Verification: stub-CLI tests that record argument vectors, including a packet larger than 128 KB and a launch without a named pair.
  - Expected result: the calls run in the order run → wait → inspect → send. There is never a `--cwd` or `--new-workspace` argument, and the packet never appears as an argument. A large packet arrives intact, the temporary file is removed, and a launch without a pair passes no model or thinking and records the pair as unspecified.
- [x] 3.2 Refusals and fallback.
  - Deliverable: the Linux/local-host gate, the cwd check before send, no retry on start timeout, a manual fallback on failure, and reporting of identity mismatches.
  - Verification: stub-CLI tests for non-Linux, a remote host, a missing CLI, a cwd mismatch, a start timeout, a failed send, and a packet checkpoint that doesn't match.
  - Expected result: each case returns `refused`, `ambiguous` or `fallback` with `manualHandoff`. Nothing is sent after a mismatch or timeout, and there is exactly one start call.
- [x] 3.3 Real-host smoke check.
  - Precondition: the entry envelope covers the bounded launches in `design.md` › *Anticipated permissions and effects*; otherwise this task is blocked. Retries follow the smoke-check recovery terms there.
  - Deliverable: one start and detach against the local Paseo host in this change's workspace.
  - Verification: `paseo inspect <id> --json` and `paseo workspace ls`.
  - Expected result: the session cwd equals the workspace, the packet was received, and the number of workspaces is unchanged. Record the session id and cwd in `evidence.md`, with the `inspect` JSON under `evidence/`.
- [x] 3.4 Lifecycle handoff guidance. The parent is checked when 3.4.1–3.4.5 are checked and the parent check below passes.
  - Verification: read the guidance against the `governed-work`, `change-initiation`, `change-execution`, `change-update` and `change-completion` deltas, then run `openspec validate offer-paseo-session-handoffs --strict`.
  - Expected result: the guidance states that only change-lifecycle handoffs into the change workspace are covered and that roadmap and improvement handoffs stay manual; the four approval sources (an explicit session request for change-lifecycle work acted on without asking again, Initiate meaning approval, the review rules, one offer); that a review request alone is not a launch request; the `pi` provider and owner model choice, with the agent recommending one pair and listing options when it asks; the no-answer default; the platform limit; the fallback; the one-handoff authority; and the receiver's own checks, without duplicating the standard in skills.
  - [x] 3.4.1 `harness-workspaces.md`: the "Owner-approved session launch" subsection per the Documentation Plan row. Check: read against the `governed-work` delta. Pass: approval sources, `pi` provider and model choice, helper, platform gate, fallback and authority header are stated.
  - [x] 3.4.2 `operations-and-handoffs.md`: the one handoff rule per the Documentation Plan row. Check: read against the `governed-work` delta. Pass: change-lifecycle only, roadmap and improvement handoffs stay manual, links to `harness-workspaces.md`.
  - [x] 3.4.3 `osgk-change-initiate` and `osgk-change-update` skills: one pointer line each replacing "never launch" wording. Check: `git diff` of both skills. Pass: one pointer line each, nothing else changed.
  - [x] 3.4.4 `osgk-change-execute` skill: one pointer line replacing "never launches" wording. Check: `git diff`. Pass: one pointer line; any incremental-Execute text from `main` unchanged.
  - [x] 3.4.5 `osgk-change-complete` skill: one pointer line. Check: `git diff`. Pass: one pointer line; the archive-rehearsal text from `main` unchanged.

## 4. Local reviewer route for isolated Stage 1

- [x] 4.1 Profile check, dispatch, wait, collect and end.
  - Deliverable: review dispatch that verifies the `pi-reviewer` profile command against the documented flags, checks `paseoTools`, `env` and the single documented bridge entry path, then starts one new session with `--provider pi-reviewer` and the owner-selected pair, waits within the 10-minute ceiling, collects one result using the command chosen in 1.1, and ends the session.
  - Verification: stub-CLI tests for a completed run, a timeout, malformed output, a missing profile, a profile with different flags, and an external choice; `paseoTools` missing, `env` present, a different binary, bridge entry absent, extra extension entry in the profile, and an external fallback that needs publication (asks first); plus an assertion that review never sends to a pre-existing ID.
  - Expected result: a completed run yields one result labeled `paseo-session: contained (pi-reviewer)`. A timeout, malformed output, or missing or differing profile yields no partial result and returns the external-reviewer handoff. An external choice starts no session.
- [x] 4.2 Read-only post-check.
  - Deliverable: a before/after repository snapshot comparison with a versioned harness-residue allowlist (H8).
  - Verification: tests over a temporary Git repository (in `tests/session-handoff.test.mjs` or an integration-tier file listed in the inventory; executor's choice) for no change, a commit, a staged change, a modified tracked file, a new untracked file, a new branch, a new stash entry, a modified ignored file, and allowlisted residue.
  - Expected result: only the unchanged and allowlisted cases are admitted.
- [x] 4.3 Review guidance. The parent is checked when 4.3.1–4.3.4 are checked and the parent check below passes.
  - Verification: read the guidance against the `governed-review` (including the selection, records and Paseo-authority blocks), `plan-review`, `change-review`, `openspec-runtime-integration` and `roadmap-development` deltas.
  - Expected result: Preflight alone decides isolation; the owner chooses only local or external; local always means `pi-reviewer`; an unavailable local reviewer routes to the external reviewer; no Pi adapter is mentioned as a route. Roadmap isolated review uses only the manual or External Advisory packet.
  - [x] 4.3.1 `review-and-response.md`: the local-or-external question asked only when Preflight selects isolation, with one recommended local model and reasoning pair, a short reason and other options; the contained label, post-check and external fallback; the Codex internal-subagent sentence removed (native Codex uses the external reviewer); the fresh-context review guidance allows an owner-requested launch whose session presides. Check: read against `governed-review` and `plan-review`. Pass: each listed item is present and no Codex local route remains.
  - [x] 4.3.2 `isolated-agent-profiles.md`: the Pi adapter section and *Supported Codex choices* replaced by a "Local reviewer profile" section with the `pi-reviewer` snippet (including `paseoTools`, `--no-extensions` and the one explicit verified Claude bridge entry) and its profile/bridge-identity, hooks, optional-tool and configuration checks; a *Probe the local reviewer* section as an OPERATE procedure (the owner approves each probe, which is one launch and one user-state write; it lists the H9 steps and writes the probe record in the design format); the step 3 question becomes the local-or-external question; the *Optional complete-plan choice* format becomes `Isolated Stage 1 reviewer: local, <provider>/<model>, reasoning <level>` or `Isolated Stage 1 reviewer: external`; *Validate and record runtime truth* routes failures to the external reviewer. Check: read against `governed-review`. Pass: each listed item is present, the bridge exception and non-sandbox limitation are explicit; dispatch is described as reading, never writing, the record.
  - [x] 4.3.3 Pointer lines in the `osgk-plan-review` and `osgk-change-review` skills. Check: `git diff` of both. Pass: one pointer line each, nothing else changed.
  - [x] 4.3.4 `osgk-roadmap-develop` skill step 3: replace "uses the canonical active-harness mechanism in the shared contained-packet procedure. If the mapped mechanism is unavailable, stop with the frozen manual packet" with "returns the frozen packet for manual or External Advisory review". Check: read against the `roadmap-development` delta. Pass: no local or internal-subagent route remains in the skill; identity and output-contract validation of the returned review is kept.
  - [x] 4.3.5 `isolated-agent-profiles.md` (option B correction): remove *Probe the local reviewer* and every probe-record check; state that Paseo's session-integration extension is accepted and that the guarantee is configured read-only access plus the post-check, not a sandbox. Check: read against `governed-review`. Pass: no probe procedure or record remains; both exceptions and the non-sandbox limit are explicit.
- [x] 4.4 Stage 1 contract in every isolated packet (Change Review correction).
  - Deliverable: `review.mjs` reads the shared Stage 1 section from `review-and-response.md`, places it first in the delivered packet, and appends caller text under *Supplemental instructions*; collection requires a *Limitations* section. `review-and-response.md` (*Freeze a contained packet*) states that every isolated packet, local or external, begins with the contract and that additions cannot narrow or replace it.
  - Verification: stub-CLI tests that the sent packet starts with the contract text and carries caller text after it under the supplemental heading; a result without *Limitations* is malformed; a missing or unreadable contract section refuses before any session starts. Read the standard against the `governed-review` delta.
  - Expected result: tests pass; no isolated packet can omit the contract.
- [x] 4.5 Paseo helper exposes only `start` (F4 option A).
  - Deliverable: `harness-workspaces.md` and `proposal.md` say Paseo `start` composes the other operations and separate Paseo calls are refused; `index.mjs` refuses them with a dedicated reason.
  - Verification: stub test that Paseo `wait`, `collect`, `end` and `detach` refuse with the packet and run no command; read the docs against the `governed-work` delta.
  - Expected result: plan, docs and code agree.

- [x] 4.6 Minimal launch and review packets.
  - Deliverable: `paseo.mjs` and `review.mjs` compose packets from request fields (the source-session reference for Initiate, read from the environment; `feedback`, `baseline`, `reviewKind`) and refuse free caller text; the CLI accepts these fields without `--packet-file`; the manual handoff carries the same packet; `harness-workspaces.md` (*Owner-approved session launch*), `review-and-response.md` (*Freeze a contained packet*, including the packet-contents paragraph) and the lifecycle skills' launch pointers describe the minimal packet.
  - Verification: `node --test tests/session-handoff.test.mjs`, then `node --test tests/*.test.mjs`; read the guidance against the `governed-work` and `governed-review` deltas.
  - Expected result: tests show the exact packet parts per launch kind (lifecycle, Initiate, review), refusal of free text before any command, and an identical manual packet; the full suite passes.

- [x] 4.7 Launch report and workspace title.
  - Deliverable: `osgk-change-initiate/SKILL.md` ends a successful launch with a short launch report and keeps the whole-response continuation for no-launch cases; `harness-workspaces.md` step 5 says the same for every launch and forbids renaming a workspace to pass the check; `paseo-workspace.mjs` refuses a `--title` other than the branch.
  - Verification: test that a foreign `--title` is refused before any Paseo command; `node --test tests/*.test.mjs`; read the skill and standard against the `governed-work` delta.
  - Expected result: the receiver path is unchanged; the source path ends with a report and no rename is possible or needed.

- [x] 4.8 Scoped post-check and one derived command.
  - Deliverable: `snapshot.mjs` compares only the reviewed worktree, its branch ref and its worktree entry (plus shared config); `reviewIdentity` adds the change-files line; `session-handoff.mjs start` takes `--kind plan|change` or `--entry <skill>` with `--model`, `--thinking`, `--baseline`, `--feedback-file`, `--approval-source`, `--owner-words`, `--handoff` flags and derives repository, branch, change and checkpoint from the cwd; `harness-workspaces.md`, `review-and-response.md` and the Plan/Change Review skills give that exact command.
  - Verification: tests that another branch's commit and another worktree during a review keep the post-check completed while an own-branch move is refused; the CLI derives fields from a fixture worktree; `node --test tests/*.test.mjs`.
  - Expected result: parallel work no longer voids reviews, and presiding agents dispatch with one command.

- [x] 4.9 Review result intake line.
  - Deliverable: `review.mjs` adds a fixed `intake` field to completed results only; `review-and-response.md` (*Freeze a contained packet*) says to record the result and enter Stage 2 before any correction.
  - Verification: `tests/session-handoff.test.mjs` shows the exact intake on a completed result and none on refused or fallback results; `node --test tests/*.test.mjs`.
  - Expected result: the return leg names its Stage 2 intake.

- [x] 4.10 Work transitions and no bypass.
  - Deliverable: `paseo.mjs` `composeWorkPacket` and a `work` start path that reuses the lifecycle safeguards; `session-handoff.mjs start --work --task-file <f>` with the approval flags; `harness-workspaces.md` describes both launch kinds, the exact-text approval, and the no-bypass rule; the lifecycle skills' launch pointers already lead there.
  - Verification: tests for the exact work packet, refusal without task text or approval before any command, and the CLI path; `node --test tests/*.test.mjs`.
  - Expected result: owner-approved work sessions launch safely, and no direct Paseo route is needed.

- [x] 4.11 Always-on launch reference.
  - Deliverable: one shared-workflow-rules line in `.openspec-kit/templates/agents-block.md` and `AGENTS.md` pointing to the helper and forbidding direct `paseo run`/`send`.
  - Verification: both copies identical; `node --test tests/*.test.mjs`.
  - Expected result: every session knows the helper exists.

- [x] 4.12 Always ask for the model (HA-P12).
  - Deliverable: lifecycle and work launches without both `--model` and `--thinking` are refused with `model-choice-required` before any Paseo command; the launch standard requires asking every time and drops the provider-default fallback.
  - Verification: `node --test tests/session-handoff.test.mjs`, full suite, strict validation.
  - Expected result: no launch silently uses the provider default.

- [x] 4.13 Helper-written review diff (HA-P13).
  - Deliverable: with a baseline, `startReview` writes `git diff --stat` plus `git diff <baseline>..<checkpoint>` to a private temp file outside the worktree, names it in the identity block, removes it at finish; diff failure refuses before Paseo.
  - Verification: `node --test tests/session-handoff.test.mjs`, full suite, strict validation.
  - Expected result: read-only reviewers see the delivery diff without git access.

- [ ] 4.14 Continue Initiate in an already-qualified session (HA-P14).
  - Deliverable: `osgk-change-initiate` (**Create the OpenSpec plan**) and `harness-workspaces.md` (**Paseo workspace provisioning**) run the existing `paseo-workspace.mjs --verify-session` on the current session before provisioning or a launch offer; `ready-for-scaffold` continues to scaffold in that session; anything else keeps the existing provision, handoff/launch and stop route. No new helper mode.
  - Verification: focused cases in `tests/governed-workspace.test.mjs`: a qualified session yields `ready-for-scaffold`; wrong worktree, `PASEO_AGENT_CWD` mismatch and command-only cwd do not; plus a guidance check that the transfer route still stops. Full suite, strict validation, archive rehearsal.
  - Expected result: no redundant Initiate restart; wrong or ambiguous placement still cannot scaffold.

## 5. Remove the Pi adapter

- [x] 5.1 Remove the adapter code and the protocol file, per `design.md` › *No Pi protocol file*. The parent is checked when 5.1.1–5.1.5 are checked and its closure check passes.
  - Closure check: `node --test tests/pi-extension.test.mjs tests/osgk-release-bundle.test.mjs tests/osgk-updater.test.mjs tests/distribution-boundary.test.mjs` and the 5.1.5 reference check. Pass: all pass together.
  - [x] 5.1.1 Extension: remove the `osgk_isolated_review` tool, `PROVIDER`, `PROFILES`, the protocol check and child-session code from `.openspec-kit/pi/package/extensions/index.ts`; rebuild the default export as an extension factory that keeps native Bash, progress guidance and Governance delivery, and checks at load and before each agent start that it runs from the project's own bundled source on a supported Pi version. Check: the extension tests moved in 5.1.3. Pass: Governance context and progress guidance still arrive.
  - [x] 5.1.2 Protocol readers: delete `.openspec-kit/config/pi-isolated-review-protocol.json`; `pi-bundled-source.mjs`, `pi-compatibility-preflight.mjs`, `osgk-updater.mjs` (old managed file removed on upgrade), `scripts/osgk-release-bundle.mjs`, `scripts/test-inventory.mjs` (keeping the archive-rehearsal entry, see 0.1) and `.openspec-kit/distribution.txt` stop reading or listing it. Check: `node --test tests/osgk-release-bundle.test.mjs tests/osgk-updater.test.mjs tests/distribution-boundary.test.mjs` after updating both test files. Pass: all pass.
  - [x] 5.1.3 Test split: delete the adapter-only tests in `tests/pi-isolated-review.test.mjs`; move the rest (progress guidance, bundled entry, source development, preflight, legacy inventory, launcher probing, bounded inventory) to `tests/pi-extension.test.mjs` and update them; rename the `tests/pi-isolated-review.test.mjs` entry in `scripts/test-inventory.mjs` to `tests/pi-extension.test.mjs`. Check: `node --test tests/pi-extension.test.mjs`. Pass: all pass and every non-adapter test is still present.
  - [x] 5.1.4 New tests: the extension registers no `osgk_isolated_review` tool; an extension copy from another source fails closed; consumer upgrade removes the old protocol file. Check: `node --test tests/pi-extension.test.mjs tests/osgk-updater.test.mjs`. Pass: the three cases exist and pass.
  - [x] 5.1.5 Reference check. Check: `git grep -l -e osgk_isolated_review -e pi-isolated-review -e openai-codex -- ':!openspec' ':!improvements' ':!roadmaps' ':!evaluation' ':!.pi/settings.json'`. Pass: exactly four paths: `tests/guidance-evaluation-harness.mjs` (unrelated evaluation provider), `tests/pi-extension.test.mjs` and `tests/osgk-updater.test.mjs` (absence and removal assertions), plus `.openspec-kit/docs/pi-integration-agent.md` solely for the historical older-updater migration note required by 5.2. Inspect every matching line: any additional occurrence in that documentation path, or any other path, fails; the note must not offer a live adapter route.
- [x] 5.2 Remove adapter guidance.
  - Deliverable: adapter and protocol mentions removed or rewritten in `.openspec-kit/pi/package/README.md`, `.openspec-kit/docs/pi-integration-agent.md` (isolated reviewer paragraph), `.openspec-kit/docs/openspec-integration.md` (Pi compatibility without Stage 1 or `openai-codex`), `README.md` (source Pi extension development), `.openspec-kit/standards/review-and-response.md`, `.openspec-kit/standards/isolated-agent-profiles.md` and `docs/testing.md` (keeping the archive-rehearsal row, see 0.1). In `docs/testing.md`, replace the `pi-isolated-review` row with a `pi-extension` row, update the `governed-workspace` row for the resolver and duplicate-record cases, and add a `session-handoff` row. Add to `.openspec-kit/docs/pi-integration-agent.md`: "Upgrading from a release that shipped `pi-isolated-review-protocol.json` with the older updater reports `compatible-osgk-protocol-unavailable` once; rerun `pi-compatibility-preflight` after the upgrade to get the current result."
  - Verification: read against the REMOVED and MODIFIED deltas in `governed-review`, `openspec-runtime-integration`, `release-readiness` and `distribution-boundary`.
  - Expected result: no guidance offers the Pi adapter or Codex local review; Governance context delivery through the extension is still described; the upgrade note is present; the three `docs/testing.md` rows match the inventory.
- [x] 5.3 Windows extension checks.
  - Precondition: the entry envelope covers one read-only run on each host, with retries under the Windows recovery terms in `design.md`. A host that is offline or not granted is recorded as not done for Change Review in `evidence.md`; it blocks no other task.
  - Deliverable: on `rdp` and on `work-laptop`, one read-only run of Pi against a staged copy of the changed package, staged only through `~/.cache/paseo-windows/<server>/in` and `/out`, with `windows_cleanup` afterwards.
  - Verification: Pi loads the OSGK extension, adds Governance context to a turn, and lists no `osgk_isolated_review` tool.
  - Expected result: both hosts pass, with outputs saved under `evidence/` and linked from `evidence.md`. No settings change on either host.
- [x] 5.4 Linux Pi check.
  - Deliverable: one ordinary Pi session in this worktree with the changed extension (no Paseo launch); retries follow the Linux Pi recovery terms in `design.md`.
  - Verification: it loads the OSGK extension, receives Governance context on a turn, lists no `osgk_isolated_review` tool, and the compatibility preflight reports `prepared`.
  - Expected result: all pass; output saved under `evidence/` and linked from `evidence.md`.

## 6. Whole change passes

- [x] 6.1 Regression and validation.
  - Deliverable: the combined suite passes on the branch with `main` integrated.
  - Verification: `node --test tests/*.test.mjs`, `node -e "import('./scripts/test-inventory.mjs').then(m=>m.validateTestInventory())"` plus a check that `tests/session-handoff.test.mjs` and `tests/pi-extension.test.mjs` are listed and `tests/pi-isolated-review.test.mjs` is not, `openspec validate offer-paseo-session-handoffs --strict`, `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change offer-paseo-session-handoffs --target-ref origin/main`, and `git diff --check`.
  - Expected result: everything passes; results recorded in `evidence.md`.
