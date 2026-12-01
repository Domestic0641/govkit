## Context

Sequence item 2 ("OSGK's own checks within limits") of idea coding-and-testing-standards. Measured on this host (`~/.cache/osgk-check-all/timings.json`): complete 825 s, session 210 s, actions 174 s, interface 135 s, records 58 s, execute 49 s, others under 5 s; 124 groups; check-all runs groups four at a time, longest first. Round 1 research (unit osgk-slow-tests) found about 1,355 stand-in process starts, about 6,600 git reads and a slow read of the real `~/.pi` session folder. A fresh profile on 2026-12-01 (change ledger entry 9, `evidence/profile.json`) showed where the slow groups' time actually goes: git 5–10%; the real `paseo` CLI (`paseo ls`, `paseo inspect` against the owner's live daemon) 25–45%, because `check-complete.mjs` never sets `OSGK_PASEO_CLI` although its header says it uses a fake; and real `openspec` CLI starts about 35% (7–10 starts of about 1 s per group). `docs/testing.md` puts `tests/` under limits (60 s per file, change lane 120 s budget, 240 s timeout) and has interim rules: targeted runs only, 10 minutes per run, 45 minutes per execution session. The checkers have no limits. The four big checkers are large in shape: a typical group builds a scratch repository and runs real commands to assert several allow-or-refuse decisions (for example check-complete group 22, about 150 s, about 20 decisions).

## Goals / Non-Goals

Goals: working runs of the checks that cover a change in under 30 s typically; the full run under 2 minutes on this host as the aim, its limit set from one fresh measurement; declared limits on every check group and the full run that only go down; no assertion dropped.

Non-goals: redesigning the kit's code so decisions are testable as small tests (the owner made that item 4's first target, follow-up 2026-12-01-item4-first-target-kit-checks); changes to the `tests/` suite's limits; a slow lane (the owner ruled out large tests and a slow lane on 2026-11-16); the kit's cost per change (idea action-framework).

## Decisions

1. **Changed-files selection with a safe fallback.** `check-all.mjs --changed [<base>]` reads the changed files against the merge base, maps each to the check groups that cover it through a committed map beside the checkers, and runs those groups through the existing parallel runner. A changed file with no map entry runs its whole checker; a change to shared check helpers or `check-all.mjs` itself runs every checker. Rejected: selecting by import tracing alone (hidden coverage through spawned commands is missed); no selection (the current cost).
2. **Speed by removing overhead, not assertions.** Per checker, in the order of measured cost. (a) No check reaches the live Paseo: every group that runs a command calling Paseo points it at the fake Paseo (`OSGK_PASEO_CLI`), or at agent files in a test folder in the manner of `openAgentsIn` in `bin/lib/session-adapter.mjs`. This is a test-only change; the kit's runtime keeps calling Paseo as it does now. (b) Repeated `openspec` starts are answered from stored results captured once per run from the real CLI (for example `--version`, `list`, `status`), through a test-only stand-in on `PATH`. Groups whose assertions depend on `openspec`'s real output (archive, validate) keep the real CLI, and the plan names them. (c) Share one scratch repository template per checker and copy it instead of rebuilding it with git; replace stand-in process starts with in-process calls where the group does not test the process boundary; point pi session reads at a fixture folder. (d) Batch the kit's own git reads in `.openspec-kit/bin/lib/git-store.mjs`, `lib/records.mjs` and their callers only where a git hotspot still costs a material share after (a)–(c), with reads cached only by immutable object id; otherwise drop it (rejected as about 5% gain for a runtime change every project installs). Command behaviour stays the same, proved by the existing checks unchanged. Every group keeps its assertions; a control run shows each changed group still fails when its rule is broken (one deliberately broken rule per changed checker).
3. **Limits like `tests/`.** Each group gets a budget from the fresh measurement and a timeout of twice that; the full run gets a budget (aim 120 s) and a timeout of twice it. The runner reports over-budget and fails only over timeout. Limits live in a committed list, may only go down, and raising one needs the owner's yes, as `tests/` limits do. Rejected: limits without speed fixes (would only fail runs).
4. **Where the full run happens is unchanged.** Once in the pre-integration check at completion. The interim rule "targeted runs only" is reworded to name `--changed` as the targeted run before `tasks done`.
5. **Overlap.** Change execution-guards-own-workers edits `check-execute.mjs`; this change rebases onto it once it lands, or takes its edits in the merge. Changes change-measurement-report and kit-upgrade-and-release-bundle declare `.openspec-kit/bin/` broadly; any real edit to the same files is merged at integration. Idea action-framework keeps the kit's cost per change; this change takes only check speed and limits.

Specification impact: repository-test-limits

Files and state it may change: `.openspec-kit/bin/check-*.mjs`, `.openspec-kit/bin/check-all.mjs`, `.openspec-kit/bin/check-lib/`, `.openspec-kit/bin/lib/git-store.mjs`, `.openspec-kit/bin/lib/records.mjs` and the `bin/lib` modules that call them (only under Decision 2 (d); reads only; behaviour unchanged), test-only stand-ins and stored answers under `.openspec-kit/bin/check-lib/`, a new committed check map and limits list beside them, `scripts/test-inventory.mjs` or a sibling if the limits list belongs there, `docs/testing.md`, `.openspec-kit/docs/changing-the-kit.md`, `.openspec-kit/framework.md` (tests-entry guidance), `.openspec-kit/install-manifest.txt` if a new kit file ships, `openspec/specs/repository-test-limits/` through the delta, and this change's folder. Cache under `~/.cache/osgk-check-all/` (outside the repository).

Documentation result: `docs/testing.md` gains the checkers' limits and the `--changed` run; `changing-the-kit.md` tells kit editors to use it.

## Execution direction

Owner's words (change ledger entry 11): "With the Passio session tool, we fixed that by not avoiding using the CLI.  I approve that both all the corrections." and, choosing option (a), "A".

Owner's words (change ledger entry 30): "Ok and I noticed", approving the correction of task 2.1's trigger.

Realization: the checks avoid the live Paseo CLI through the fake Paseo or test-folder agent files; the kit's runtime is not changed (tasks 2.1 and 3.4).

## Effect envelope

Editing, building and running checks on this VPS inside the paths above. Optional: the pre-approved `remote-test` offload to the home laptop's WSL for portable groups. No Windows host action, no publication, no production or private data, no permission changes, no deletion outside this change's paths, no other repository.

## Risks / Trade-offs

- A wrong map could skip a check that covers a change: the fallback to the whole checker and the unchanged full run at completion bound this.
- Stored `openspec` answers could go stale when OpenSpec is upgraded: they are captured from the real CLI at the start of each run, not committed, and groups that test its real output keep the real CLI.
- The fake Paseo could miss a behaviour of the real one: the groups already assert against the fake by design; the session checker's real-Paseo groups are unchanged.
- Replacing process starts could hide a process-boundary defect: only where the group does not test that boundary, and each changed group passes a control run.
- Edits overlap other active changes in `.openspec-kit/bin/`: merge conflicts at integration, resolved there.
- The 2-minute aim may not be reached without item 4's redesign: the limit is then set from what is measured, and the gap is reported.

## Owner answers

approval: answered: "I approve that both all the corrections"
Paseo in tests only, not the kit's runtime: answered: "A"
note for idea action-framework that check speed is handled here: dropped

## Self-check

Checked against what-solution's list: (a) justified by item 2 and research unit osgk-slow-tests plus fresh timings; (b) simpler options considered: move all to completion, limits only, slow lane, widen to redesign (all rejected, reasons above); no later-item work absorbed (redesign left to item 4); (c) overlaps named with three active changes and idea action-framework; (d) intent's measure on OSGK's slow tests addressed by measured causes and limits; (e) supporting work tied to the outcome; (f) one change; (g) envelope complete, no sensitive effects; (h) readable without kit knowledge. Uncertain: how far overhead removal gets toward 2 minutes; whether a map stays accurate. The 2-minute aim was part of the approved meaning; the item 4 target is recorded as follow-up 2026-12-01-item4-first-target-kit-checks, not in this change. Re-entry after disposition entry 3: Decision 2 and the file list now include batching the kit's own git reads, as approved ("Appprve"); the bare approval answered only the amendment, so the action-framework note stays unasked here. Earlier: the first approval also asked to note for idea action-framework that check speed is handled here; asked again separately, not written as approved. Re-entry after disposition entry 11: Decision 2 reordered to the measured costs (live Paseo calls, openspec starts), git batching made conditional, risks added for stored answers and the fake Paseo; approved "I approve that both all the corrections" and option "A" (tests only). The Context now cites the 2026-12-01 profile. No change to the spec impact, the envelope or the other decisions. Uncertain: how much of the 2-minute aim this reaches.
