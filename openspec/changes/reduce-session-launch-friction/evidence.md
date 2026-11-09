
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
