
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
