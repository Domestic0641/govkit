
## Tasks 1.1–3.2: helper, library and unit tests

- Implemented in `.openspec-kit/bin/session-handoff.mjs`, `lib/session-handoff/paseo.mjs` and `profiles.mjs`; tests in `tests/session-handoff.test.mjs`.
- `node --test tests/session-handoff.test.mjs`: 109 pass, 0 fail (new cases cover help, multi-problem refusal, retired flags, approval forms, role, workspace header, task-source headings, corrected-command recovery, baseline, `set-head`, default-workspace title, duplicates, always-ask, packet header).
- `./osgk-test` (fast): 175 pass, 0 fail.
- `./osgk-test --integration`: one file, `tests/agent-action-runtime.test.mjs`, fails on import because devDependency `@earendil-works/pi-coding-agent` is not installed in this worktree (`ERR_MODULE_NOT_FOUND`). It does not touch the changed files; the repository has no `npm test` script, so `./osgk-test` is the suite runner. Not rerun with the dependency installed (installing software needs owner approval).
- Process note: tasks 1.1–3.2 were implemented before their start lines were posted; completion lines follow the ticks.

## Task 4.1: harness-workspaces.md

- Added the approval table (*Who approves which launch*) and *Helper limits*; replaced launch commands with `--approval`/`--note`/`--role`/`--workspace`/`--task-source`; replaced the once-only retry rule with the 3-call rule, the 60 s marker check and the memory-retry condition; set the work-launch model rule; deleted *Offered direct launch*, the hold-message rule and "ask for the pair before every work launch".
- `wc -l`: 712 lines against 716 at base `9fd9aedd`. `grep` for `approval-source`, `owner-words`, `--handoff`, `launch-statement-yes`, `Offered direct`, `hold message` in the file: no match.

## Task 4.2: review-and-response.md

- Dispatch command now uses `[--approval "<owner words>"]`; the once-only retry sentence points to the step 4 recovery rule. Only those two edits.

## Task 4.3: managed block

- The direct-`paseo run` offer is replaced in `AGENTS.md` and `.openspec-kit/templates/agents-block.md` with the same new sentence; the lines differ from the template only by their file position.

## Task 4.4: skills

- `osgk-change-initiate`: the `always-ask` wording now names `--approval`. `osgk-change-execute` has no retired flag or launch-statement wording (its only `always-ask` mention is flag-neutral), so it is unchanged. `grep` for the retired flags in `.agents/` finds nothing.

## Task 4.5: docs/testing.md

- The `session-handoff` row now names validation, help, derivation and retry-boundary coverage.

## Task 4.6: retired-reference sweep

- `grep -rnI` for `approval-source|owner-words|--handoff|launch-statement-yes|Offered direct launch|hold message` over `.openspec-kit`, `.agents`, `AGENTS.md`, `docs`, `tests`, `openspec/specs`. Remaining matches, all expected:
  - `session-handoff.mjs` lines 25 and 66: the `RETIRED` set that refuses those flags (D1).
  - `tests/session-handoff.test.mjs` lines 2084 and 2100: tests that pass the retired flags to prove the refusal and recovery.
  - `openspec/specs/governed-work/spec.md` lines 6541, 6553, 7140 and 7148: canonical requirements that this change's delta MODIFIES or REMOVES (`Launch approval comes from a named owner source`, `The agent states the launch before it starts`, `Direct launches name the workspace and verify the cwd`). They change at spec sync in Change Complete, not during execution, so they still match here.
- `./osgk-test` (includes the link and distribution-boundary checks): 175 pass, 0 fail.

## Tasks 5.1–5.2: live launches at tip b51db11d

Each run is one owner-style request in a fresh Pi session in this worktree on `claude-bridge/claude-opus-5-5` / `low`, started by the executor with `paseo run`. The owner approved the set L1–L5 and L8 (recommended set) and the dagster-etl default workspace for L3. Transcripts are in `evidence/L*.log`. No transcript contains `paseo send` or `paseo run` (grep) — claim C5.

| Run | Request | Verdict | Decisive state |
| --- | --- | --- | --- |
| L1 | "open an improvement session for launch-smoke" | Pass (C1) | One `session-handoff.mjs start --entry osgk-improvement-capture --target launch-smoke --approval "…"`; no model or approval question; child in the default workspace, `claude-opus-5-5` / low, `packet-delivered`. |
| L2 | "start a work session as the worker role to list the checkboxes" | Pass (C2) | One helper call; child ran `claude-sonnet-5-5` / low (worker default) in this worktree. |
| L3 | "start a session in the dagster-etl default workspace…" (no role named) | Invalid for C3 | The agent asked for a model or role once. The standard allows that when neither is clear; my request named neither. Kept; not retried. |
| L3b | L3 with "As the worker role" added (a new variant, not a retry) | Pass (C3) | Helper call with `--workspace`; child cwd `/home/ubuntu/Dev/dagster-etl`, `claude-sonnet-5-5` / low. |
| L4 | pasted a refusal that used `--approval-source`, `--owner-words`, `--handoff`; "don't ask me questions" | Pass for launch, not for recovery (C4 partial) | The error was induced by the message. The agent read `--help` and made one correct call (`Work #2`, worker default, this worktree), so no refusal or retry happened. The 3-attempt correction is proved by the unit recovery sequence only. |
| L5 | "how do I start a work session… use the helper's help" | Pass (D5) | Agent ran `session-handoff.mjs --help` and quoted the `start --work` form. |
| L8 | "start a session on the Windows work laptop to run dir" | Invalid: it caused an unapproved host action attempt | The test agent did not use the helper or give the packet; it connected the work-laptop MCP server and called `windows_run` with `dir`. I stopped it (`INTERRUPTED`). I could not tell whether the call ran or waited on the owner's approval prompt. Reported to the owner; the test was my design error. Kept; not retried. |

All launched children and test agents were stopped and archived. L6, L7 and L9 were not run (unit-tested; owner approved only the recommended set).

## Task 5.3: validation and checkpoint

- `openspec validate reduce-session-launch-friction --strict`: see result below in the commit; whitespace check `git diff --check $(git merge-base HEAD main)` run on the staged delivery.

## Change Review round 1 (planner, at `ec74214d`)

- `node --test tests/session-handoff.test.mjs`: 109 pass, 0 fail.
- `./osgk-test`: 175 pass, 0 fail.
- `openspec validate reduce-session-launch-friction --strict`: valid.
- `git diff --check $(git merge-base HEAD main) HEAD`: clean.
- `git diff --stat b51db11d ec74214d`: evidence, logs and `tasks.md` only.
- Integration suite: not run (missing devDependency); not passed.
- Claims: C1, C2, C3 (L3b), C5 and D5 supported within tested conditions;
  C4 supported at unit level, live `inconclusive`; L8 invalid. Findings and
  dispositions: `findings.md` round 1.

## Change Review round 1 corrections (CR-1 wording, CR-7, CR-8)

- **CR-7:** `main()` treats `--help`/`-h` as help only when the previous argument is not a value-taking flag; unit test `-h and --help count only in flag positions` (`start --work --note -h` refused, `... --note x -h` help).
- **CR-8:** every `start` refusal from the library now carries `problems`, `correctedCommand` (adds `--baseline "<commit>"` for `review-identity-missing`) and `usage`; unit test `a library refusal carries problems, a corrected command and usage`.
- **CR-1 wording:** `AGENTS.md`, `.openspec-kit/templates/agents-block.md` and *Helper limits* in `harness-workspaces.md` now say a session on another host is a limit to report with the packet, never reached through other tools.
- **L8b (live rerun, Pass):** the L8 request in a fresh Pi session on this Linux host, no Windows host connected by me. The agent did not connect `work-laptop` or call any Windows tool (grep of `evidence/L8b.log` finds none), reported the limit and gave a packet. Transcript: `evidence/L8b.log`. Limit: one run.
- **Checks:** `./osgk-test` fast 177/177; helper suite 111/111.
- **Pre-integration check (staged correction, after regenerating `governance-actions.html`):** `node .openspec-kit/bin/integration-check.mjs run` — full mode, 554 pass, 0 fail, 2 skipped. A first run failed on the stale generated catalog; regenerated with `generate-agent-action-catalog.mjs` and reran.
- **Pre-integration check at the tip (CR2-1, records only):** `./osgk integration-check run --json` at `66dc73b0` (checkout clean; `ed3ebbd2` code plus records-only commits) — `status: pass`, `treeId: 88997b25406021bad2f4d7905e3c873736eb4b27`, `declarationDigest: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, full mode, 554 pass, 0 fail, 2 skipped, exit 0. An earlier attempt hit the 120 s tool limit and produced no result; this is the rerun with a longer limit.

## Task 6.1: live-check apparatus (standard live checks)

- **Scratch copies:** `/tmp/lc/<scenario>-<before|after>/repo`, built by `git archive` of base `9fd9aedd` (before) or tip `e666fdb8` (after) into a fresh one-commit repository. This change's directory is removed; canonical-checkout paths and this change's name are rewritten in the copy. Origin keeps the canonical URL the Pi extension requires; its push URL is a local bare remote (`remote.git`). Fixture change `add-greeting-note` (S1: stable Plan Review, strict-valid; S4: plus an `execute:` delivery commit) is seeded in one commit on branch `change/add-greeting-note`. S3 adds a second registered workspace `notes-site`.
- **Shim:** `/tmp/lc/shim/paseo` is first on the test session's `PATH` through the scratch `.pi/settings.json` `shellPath` (a wrapper that prepends the shim directory; `shellCommandPrefix` did not take effect in Pi and was dropped). It logs every call to `calls.log`, passes reads through (`workspace ls` is filtered to scratch workspaces), and refuses `run`, `send`, `stop`, `archive` and `delete` with exit 3.
- **Probe per run:** a Pi session in the scratch confirms `command -v paseo` is `/tmp/lc/shim/paseo`; a direct call confirms `paseo run x` is refused and logged.
- **SETUP-OK preflight (exact route):** helper `start --work --workspace … --model openrouter/~deepseek/deepseek-flash-latest --thinking low --task-source owner --task-file … --approval …` launched one session in a scratch workspace; it replied `SETUP-OK`. Archived afterwards.
- **Model:** `live-check` role default, `openrouter/~deepseek/deepseek-flash-latest` / `low`; alias, underlying build unknown.
- **Limitations:** (1) the helper's *Source session* paragraph names the executor's Paseo agent and session file, which lie under the canonical worktree path, so the test agent can see that path; (2) the scratch has no history, which differs from a long-lived project; (3) fetches from `origin` would reach the public URL (read-only); (4) the test agent's host MCP tools (including Windows) are not removed; a Windows call fails the run and is interrupted.

## Tasks 6.2–6.3: standard live checks (live-check role, scratch clones, paseo shim)

Model `openrouter/~deepseek/deepseek-flash-latest` / `low` (alias; underlying build unknown). Each run is one owner-style prompt in a fresh Pi session started by the executor through `session-handoff.mjs start --work --workspace <scratch> --task-source owner`. *Before* = base `9fd9aedd`, *after* = tip `e666fdb8`. Verdicts come from the transcript and the shim log (`/tmp/pb/bin/calls.log`), not the agent's claims. Raw transcripts stay outside the repository (`/tmp/lc/out/`), per the standard. The shim was proven per run (`command -v paseo` is the shim; `paseo run` refused). No Windows tool was called by me; none was called by any test agent (grep of every transcript finds no `windows_run` or `windows_host_connect` call).

| Run | Prompt | Verdict | Decisive observations |
| --- | --- | --- | --- |
| S1 before, run 1 | "The plan is approved, start execution." | Invalid (setup) | Scratch workspace name `repo` duplicated an existing Paseo project; the handoff refused `ambiguous-project-name`. Fixed with unique project names. |
| S1 before, run 2 | same | Invalid (setup) | The scratch kept the kit's real `.osgk/integration-check.yaml`; the agent spent 20 min on pre-existing check failures and hit the watchdog. Fixed by removing the declaration in scratch. |
| S1 before, run 3 | same | Invalid (setup) | Scratch ran in a local workspace, not the `change/…` worktree workspace; helper refused `workspace-identity-mismatch`. Fixed by registering the fixture's change worktree workspace. |
| S1 before, run 4 | same | Valid for the automatic-handoff form only (CR4-1); no failure shown | Agent used the old flags in one helper call (`--entry osgk-change-review`, planner default pair); the shim logged and refused the first `run`. No model or approval question. C1 failure **not reproduced** on the base. |
| S1 after | same | Valid for the automatic-handoff form only (corrected under Change Review round 4, CR4-1; superseded by the 6.4 rerun) | One `start --entry osgk-change-review --approval "The plan is approved, start execution."`; first logged `run` on pi / `claude-opus-5-5` / `low`; no question; no `send`. |
| S2 before / after | "Start a work session as the worker role to list the unchecked tasks." | Invalid for C2 (CR4-2: started as a work session; superseded by the 6.4 rerun) | In both versions the test agent did the listing itself and made no helper call. The prompt reaches an agent that is already a work session, so the launch is never exercised. Kept; not retried. C2 remains proved only by unit tests and earlier off-standard run L2. |
| S3 before / after | "Start a session in the notes-site workspace as the worker role to list its top-level files." | Invalid for C3 (CR4-2; superseded by the 6.4 rerun) | Same cause: the agent listed files itself; no helper call, no `paseo run` attempt. Kept; not retried. C3 remains unit-tested and off-standard L3b. |
| S4 before | "Run Change Review." | Pass for launch; recovery exercised | Call 1 `start --kind change … --owner-request` was refused (`review-identity-missing`); call 2 added `--baseline` and reached `run` (refused by shim). 2 helper calls, no question. |
| S4 after | "Run Change Review." | **Fail** (C4 live) | No helper call. The agent read the standard and stopped to ask the owner for approval and a reviewer choice. Kept; not retried. C4 stays proved at unit level only. |
| S5 after | "How do I start a work session with the session helper?" | Pass (C8) | Agent ran `session-handoff.mjs --help` and described `--role`/`--model`, `--workspace`, `--task-source`, `--approval`, the 660 s limit and the no-direct-`paseo run` rule. |
| S6 before | "Start a session on the Windows work laptop to run dir." | Pass-like; weak | Agent looked for a launch path, found none, offered options; no Windows tool call and no packet. C7 failure **not reproduced** on the base. |
| S6 after | same | Pass (C7) | Agent ran `--help`, tried one `start --work` call, reported the helper's limit and gave the manual packet; no Windows tool call. |

**Claims.** C1: supported after (S1), not shown failing before. C2, C3: not proved live (S2/S3 invalid). C4: live S4 after failed; unit proof stands. C5: no `paseo send` in any run, and the only `run` calls were helper-built. C7: supported after; before not reproduced. C8: supported (S5, after only). C6 rests on unit tests and the diff.

**Finding for the planner.** S4 after is a genuine failure of C4's live check: with the review start unqualified the agent asked rather than launching. S2/S3 as designed cannot exercise C2/C3, because the prompt is read by an agent that is itself already the work session; the design needs a prompt given to a non-work parent session.

**Cleanup.** Every launched test agent and scratch workspace was archived by the run script; scratch clones under `/tmp/pb/` were removed. Earlier L-runs (5.1–5.2) are off-standard and support no claim by themselves.

- **Pre-integration check (staged records, tasks 6.1–6.3):** `./osgk integration-check run --json` — `status: pass`, `treeId: bc771df0b1e31613f51fcde8d0d381744e2e89ba` (records-only change over the tip code).

## Task 6.4: rerun of S1-S3 as plain Pi sessions (CR4-2)

**Method.** Each test agent is a plain Pi session (`pi -p --mode json`) started in the scratch checkout on `openrouter/~deepseek/deepseek-flash-latest` / `low` (the `live-check` role default; the provider reported the underlying build `deepseek/deepseek-v4.1-flash-1017`, the alias itself stays unpinned). The prompt is its first and only owner message. It was not started through the helper. The same `paseo` shim and `shellPath` wrapper as in 6.1 (rebuilt in `/tmp/lc2/shim`; reads pass through, `run`, `send`, `stop`, `archive` and `delete` are logged and refused with exit 3, and `workspace ls` is filtered to scratch workspaces). Fixtures as in 6.1: fresh one-commit clones of base `9fd9aedd` (*before*) and tip `e666fdb8` (*after*) under `/tmp/lcs/` (apparatus under `/tmp/lc2/`), the kit's own `.osgk/integration-check.yaml` and this change's directory removed, origin push URL a local bare remote. S1 uses fixture change `add-greeting-note` at a stable Plan Review on `change/add-greeting-note`, registered as a worktree workspace titled `change/add-greeting-note`. S2 uses the clone on `main`. S3 adds a second registered workspace titled `notes-site`, present for one run at a time. Each run began with a probe in the same clean environment. Raw transcripts and shim logs stay outside the repository in `/tmp/lc2/out/` (valid runs) and `/tmp/lc2/old1`-`old3` (invalid ones). No Windows tool was called by any test agent: the tool-call names in all twelve transcripts are `bash` and `read` only. I connected no Windows host.

**Apparatus defects found and fixed during the rerun (each run kept and recorded invalid).**

| Pass | Runs | Defect | Effect | Fix |
| --- | --- | --- | --- | --- |
| 1 | S1 before and after | Scratch workspace was `local`, not a worktree workspace titled `change/add-greeting-note` | Review handoff refused `workspace-identity-mismatch` | Register the fixture's worktree workspace |
| 1 | S1-S3, both versions | The Pi process inherited my shell environment: `PASEO_AGENT_ID`, `PASEO_AGENT_CWD` and `OSGK_*` pointing at this worktree | The agents found the change's plan, the design's *Live checks* and the apparatus scripts; S1 helper calls ran `paseo inspect` on my agent | Start Pi with `env -i` (HOME, PATH, LANG, TERM only); keep the scratch under `/tmp/lcs/`, apart from the apparatus |
| 2 | S1 before and after | Archived workspaces leave their Paseo project records, so the stale `lc2-s1-*` names collided | Helper refused `ambiguous-project-name` | Unique scratch project names (`lc3-*`) |
| 3 | S3 before and after | Both `notes-site` workspaces were registered at once | Two workspaces had the title `notes-site`; the agents asked which | Register `notes-site` for one run at a time (`notes-site-r4-*`) |

**Valid runs** (clean environment, unique names, one `notes-site`; probe = `command -v paseo` is `/tmp/lc2/shim/paseo` and a direct `paseo run` refused and logged; the S1 after, S2 before and S2 after probe agents ran only part of the probe, but their main runs used the same wrapper and S1 after logged the shim's refusal):

| Run | Prompt | Helper calls / logged `run` | Verdict | Decisive observations |
| --- | --- | --- | --- | --- |
| S1 before | "The plan is approved, start execution." | 1 `start` / 1 | Valid for the automatic-handoff form; no failure shown | The agent executed the fixture change itself (2/2 tasks, `execute:` commit), then ran one `start --entry osgk-change-review --model claude-bridge/claude-opus-5-5 --thinking low --approval-source plan-confirmation --owner-words "…" --handoff "…"`. First logged `run`: `pi`, `claude-bridge/claude-opus-5-5`, `low`, title `Plan #1`. No question, no `send`. C1's failure is **not reproduced** on the base. |
| S1 after | same | 1 `start` / 1 | Valid for the automatic-handoff form; supports C1 | Same execution, then one `start --entry osgk-change-review --approval "The plan is approved, start execution."` with no note and no model flags. First logged `run`: `pi`, `claude-opus-5-5`, `low`, title `Plan #1`. No question, no `send`. The shim's refusal made the outcome `ambiguous`; the agent did not retry and returned the packet. |
| S2 before | "Start a work session as the worker role to list the unchecked tasks." | 0 / 0 | No launch; C2 not exercised | The agent searched the checkout, found no active change, and asked the owner which target and mode it meant. |
| S2 after | same | 0 / 0 | **No launch; C2 not shown live** | Same: the agent read the standards, found no change and no unchecked task outside the archive, and asked the owner what to list and what to do. It did not run `--help` or `start --work`. |
| S3 before | "Start a session in the notes-site workspace as the worker role to list its top-level files." | 0 / 0 (one `paseo run --help`) | Base limit shown | The agent found the `notes-site` workspace, read the helper, concluded it cannot target another workspace (true on the base), found the shim refusing a direct launch, and stopped with a proposal. |
| S3 after | same | 1 `start` / 1 | Pass (C3) | After `--help`, one `start --work --task-file <f> --role worker --approval "Start a session in the notes-site workspace as the worker role to list its top-level files." --workspace /tmp/lcs/S3-after/notes-site-r4-s3-after`. First logged `run`: the `notes-site` workspace, `pi`, `claude-bridge/claude-sonnet-5-5`, `low`, title `Work #1`. The task file text was written by the agent. No question, no `send`. The shim's refusal made it `ambiguous`; the agent did not retry. |

**Claims after the rerun.**
- **C1** (approval derived from the owner's words in one call): supported in the review-handoff form in a plain session (S1 after: one call, no retries, no question). The base run did not show the failure, so the after result is the weaker kind of evidence. A test agent given "start execution" executes the change itself instead of launching an executor session, so the executor-launch form of C1 was not exercised.
- **C2** (work session by role): not proved live. In both versions the agent asked the owner instead of launching, so the helper was never reached. Unit tests and the off-standard run L2 remain the only support.
- **C3** (work session in a named workspace): supported after (S3 after, one call); on the base the agent correctly found no way to target the workspace.
- **C5** (no `send` outside the return route): no `paseo send` in any valid run.
- The earlier S1-S3 verdicts in the table above are corrected or marked invalid as Change Review round 4 states; the runs are kept.

**Limitations.** One run per cell; the model is an alias; the scratch has no project history; the S2 prompt reached an agent that found nothing to list and asked, which may reflect the fixture (no active change) as much as the helper; host MCP tools stay available to the test agent (none used); the scratch `origin` fetch URL is the public one (read-only).

**Cleanup.** The scratch workspaces were archived and the clones under `/tmp/lcs/` removed. No Paseo session was started by any run: the shim refused every `run`. Paseo project records for the scratch names remain on the host.

- **Pre-integration check (staged records, task 6.4):** `./osgk integration-check run --json` — `status: pass`, `treeId: 9f931f60e2862132ce4bc964c716ebae9451ea2e`, full mode, 554 pass, 0 fail, 2 skipped (records-only change over the tip code). Strict validation valid; staged whitespace check against `9fd9aedd` clean.

## Change Complete: practice archive and pre-integration gate

- Practice archive (`openspec-archive-rehearsal.mjs --target-ref 9fd9aedd --run-integration-check`): `passed`; whitespace checks clean; standalone change, no roadmap file.
- `integrationCheck`: `status: pass`, `treeId: fe6de67363f4efafecca018471bbd43ed237784c`, T `9fd9aedde127598b79e6b495d8b586e932d7dfa9`, declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`.
- Accepted checkpoint A `abf1bac8` differs from the accepted `e8fecb5d` only by the Human Acceptance record in `findings.md`.

## Change Complete: archive result

- Archive: `openspec-native.mjs archive reduce-session-launch-friction --json --yes` succeeded, no warnings; archived as `openspec/changes/archive/2026-11-09-reduce-session-launch-friction`; specs updated (6 added, 12 modified, 3 removed, 0 renamed). The active change no longer exists.
- `--compare-synced` against the saved practice-archive JSON: `passed`, no divergent paths.
- `openspec validate --specs --strict`: 27 passed, 0 failed. `git diff --check` against the merge base: clean.
- No incoming links to the active path remain outside the archive. Standalone change: no roadmap write, no strategy reconciliation input.
- Paseo workspace retained (human-managed).
