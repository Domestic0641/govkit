Execution rules for every task:

- **Approvals:** the only effects beyond local edits and tests are listed in `design.md` › *Anticipated permissions and effects*. Request them once at Execute entry. A task whose effect is not granted is blocked; record that in `evidence.md` and continue independent tasks.
- **Evidence:** record each task's proof in `evidence.md` when the task is checked, citing its `Automated Evidence N` label from `proposal.md`.
- **Boundaries:** never change a model, reasoning level, provider, workspace, packet or approval in any recovery path (`design.md` › D4). No new launch paths, no Windows work, no persistent state.

## 1. Plan base and host facts are current

- [ ] 1.1 Confirm the plan base is current.
  - Deliverable: `git log --oneline db520a3c..origin/main -- .openspec-kit/lib/session-handoff .openspec-kit/bin/session-handoff.mjs .openspec-kit/standards/harness-workspaces.md .openspec-kit/standards/isolated-agent-profiles.md .openspec-kit/standards/review-and-response.md openspec/specs/governed-work openspec/specs/governed-review openspec/specs/plan-review tests/session-handoff.test.mjs` recorded; integrate `origin/main` if it moved.
  - Expected result: no overlapping change; if one exists that alters a requirement this change modifies, stop for Change Update.
- [ ] 1.2 Record the Paseo CLI facts the design relies on.
  - Deliverable: in `evidence.md`, the outputs (trimmed) of `paseo provider ls --json`, `paseo provider models pi --json`, `paseo provider models pi-reviewer --json`, `paseo ls --help` (the include-archived flag), and the error text of three deliberately invalid `paseo run` invocations that are rejected before creation: a 300-character `--title`, an unknown `--model`, and an unknown `--thinking`. Use a throwaway invalid workspace ID so nothing can start; confirm with `paseo ls --json` afterwards that no session was created. If the CLI rejects the workspace before the targeted check, record that and take the message patterns from the installed Paseo CLI source instead; do not launch a real session for this.
  - Expected result: every model ID in `design.md` › D2 is present in the inventory with its thinking level, or the gap is recorded for the owner; the three error texts are captured for D4 step 6. If any invalid invocation does create a session, stop and report it.

## 2. Shared launch module

- [ ] 2.1 `launch.mjs`: validation, alias resolution and title.
  - Deliverable: `.openspec-kit/lib/session-handoff/launch.mjs` exporting `validatePair`, `resolveAlias` and `buildTitle` exactly as `design.md` › D4 steps 1–3.
  - Verification: unit tests in `tests/session-handoff.test.mjs` with a stubbed `run`: exact ID passes; unknown model → `model-unavailable`; two alias matches → `model-ambiguous`; `opus 5.5` → `claude-bridge/claude-opus-5-5` with a recorded correction; unsupported thinking → `thinking-unsupported`; titles never exceed 200 characters for a 500-character change name, keep the marker, and never contain the `--handoff` text. Each failure runs no `paseo run`.
  - Expected result: tests pass (Automated Evidence 3, 4).
- [ ] 2.2 `launch.mjs`: start, reconcile, classify and retry.
  - Deliverable: one exported `launchSession` implementing D4 steps 4–9, with the classification table populated from the error texts recorded in Task 1.2.
  - Verification: stubbed-`run` tests for: title rejection → one shortened retry → success, attempt record lists both; same failure twice → stop `refused`; argument-format rejection → one format switch; unknown-model rejection with no alias → stop, no other model tried; timeout + one marker match in `ls` → adopted, no second `run`; timeout + no match → one unchanged retry with a new marker; timeout + two matches → `launch-duplicate-observed`; `ls` failure → `launch-outcome-unknown`; three-attempt limit enforced. Assert every `run` call keeps provider, model (post-alias), thinking and workspace unchanged.
  - Expected result: tests pass (Automated Evidence 5, 6).

## 3. Profiles and selection

- [ ] 3.1 Kit default profiles file.
  - Deliverable: `.openspec-kit/config/agent-profiles.yaml` with the exact roles and tiers from `design.md` › D2 (block format), plus comments explaining each tier, the approval rule, the overlay path `.osgk/agent-profiles.yaml` and its per-role, per-tier replacement, and that model names are checked at launch. Correct any ID Task 1.2 found absent only by recording the gap for the owner, not by choosing another model.
  - Verification: a test loads the shipped file through `parseReadableYaml` and `loadProfiles` and gets `usable: true` with the planner, worker and reviewer roles.
  - Expected result: test passes.
- [ ] 3.2 `profiles.mjs`: load, merge and select.
  - Deliverable: `.openspec-kit/lib/session-handoff/profiles.mjs` with `loadProfiles` and `selectPair` as `design.md` › D1–D3.
  - Verification: tests for overlay replacing one tier and adding a role; malformed overlay → unusable with `profile-invalid:<reason>`; workflow in two roles → malformed; role cycle → that tier unusable; reviewer → planner resolution for all tiers; uncovered workflow → `needs-choice` path producing `model-choice-required`; owner pair → `owner-named`; non-default tier without approval → `escalation-approval-required`; alternatives without `--choice-index` → `needs-choice` with options.
  - Expected result: tests pass (Automated Evidence 1, 2).

## 4. Helpers use the shared path

- [ ] 4.1 Lifecycle helper and CLI.
  - Deliverable: `startLifecycle` uses `selectPair` when no owner pair is given and `launchSession` for start; it adds the observed provider/model/thinking check (D4 step 8) and returns `selection` and `attempts`. `session-handoff.mjs` accepts optional `--model/--thinking`, new `--tier`, `--escalation-approval`, `--choice-index`, and the read-only `profile` operation (D3). Existing refusals for unknown entry, non-Linux, remote host, `pi-reviewer` provider and missing authority stay unchanged.
  - Verification: the existing `tests/session-handoff.test.mjs` cases still pass with expectations updated only where the title or the model-choice rule changed; new tests: default-tier launch without `--model`; observed-model mismatch → `observed-pair-mismatch` with no `send`; `profile` operation runs no `paseo run`.
  - Expected result: tests pass (Automated Evidence 2, 7).
- [ ] 4.2 Review helper.
  - Deliverable: `startReview` takes its pair from the reviewer profile when `--model/--thinking` are absent and no external choice is given, uses `launchSession` for start (title `OSGK review <kind> <change> [<marker>]`), keeps its existing contract, diff, ceiling, finish and post-check behaviour, and returns `selection` and `attempts`.
  - Verification: existing review tests pass; new tests: profile-selected local review dispatches with the planner default pair; uncertain start adopted within the ceiling; mismatch still finishes with cleanup and post-check.
  - Expected result: tests pass (Automated Evidence 7).
- [ ] 4.3 Full regression.
  - Deliverable: `./osgk-test` (the repository suite) and `openspec validate configurable-recoverable-session-handoffs --strict`.
  - Expected result: all pass (Automated Evidence 8).
- [ ] 4.4 One real launch on this host.
  - Deliverable: with the Execute-entry approval from `design.md` › *Anticipated permissions and effects*, run one `start --work` launch through the default tier (no `--model`) with a no-op task; save the helper result and `paseo inspect` output under `evidence/`; then `paseo stop` and `paseo archive` that session.
  - Expected result: `launched`, `selection.source` `profile-default`, observed pair equals requested, title at most 200 characters (Automated Evidence 9). If not approved, record AE9 as not run.

## 5. Rules and documentation

- [ ] 5.1 Launch rule.
  - Deliverable: `harness-workspaces.md` › *Owner-approved session launch* edited exactly as `design.md` › D5 first bullet.
  - Verification: read against the `governed-work` delta requirements; no remaining "ask for it before every lifecycle or work launch" or "no automatic retries" text.
  - Expected result: every added or modified `governed-work` requirement is reflected once.
- [ ] 5.2 Reviewer selection and dispatch text.
  - Deliverable: `isolated-agent-profiles.md` and `review-and-response.md` edited as `design.md` › D5 second and third bullets.
  - Verification: read against the `governed-review` and `plan-review` deltas.
  - Expected result: precedence reads plan → Direction → reviewer profile → question, and escalation needs approval.
- [ ] 5.3 Upgrade note.
  - Deliverable: the one sentence in `.openspec-kit/docs/install-or-upgrade.md` from the Documentation Plan.
  - Expected result: present; links and `git diff --check` clean.
