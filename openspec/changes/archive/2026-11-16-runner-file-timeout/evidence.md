# Evidence: runner-file-timeout

## 1.1 groupTimeout helper

`groupTimeout` added to `scripts/test-rules.mjs` below `fileLimit`, as design Decision 1. Proof: E1 (task 2.1).

## 1.2 runTests use

`runTests` computes `laneTimeout`, uses `groupTimeout` for `--test-timeout` (ms), prints the Decision 2 progress line, and the comment above it is updated. No other runner lines changed (`git diff scripts`). `node --check` passes; behaviour proof: E1, E2, E3.

## E1 unit (task 2.1)

Test "group timeout is the largest file timeout capped at the lane timeout" in `tests/test-rules.test.mjs`: default 120; `fileSeconds: 90` -> 180; lane cap 30 -> 30; 150 s entry with cap 240 -> 240. `node --test tests/test-rules.test.mjs`: 29 pass, 0 fail.

## 3.1 docs/testing.md

Edited per the design Documentation Plan: Budget and timeout (per-test timeout checked after the run; group file timeout), Known runner defect paragraph removed (lane-line sentence kept), "How the entry points run" wording, `test-rules` row, and the four split-reason entries (`branch-cleanup`, `agent-action-runtime`, `openspec-archive-rehearsal`, `pi-extension`). The "small-test timeout catches the cost" sentence is unchanged. Wording only. Same-context rewrite: the edited passages were reread and reconciled with design Decision 2 and the Documentation Plan; no meaning beyond the plan was added. Match with E2 output: see E4 below.

## E2 real runner (task 4.1)

Both cases met acceptance; commands, output and cleanup check in `evidence/real-runner.md`. Medium file passed at 24 s (was stopped at 20 s before); small slow test named by the after-run check; `laneBudget: 2` stopped the hung file at 4.0 s with `file timeout 4 s`, named, exit 1.

## E3 full runs (task 4.2)

Environment note: the worktree has no gitignored `node_modules`, so a first `./osgk-test --integration` run failed on `Cannot find package '@earendil-works/pi-coding-agent'` in the twelve `agent-action-runtime*` files (environment, not the change). For the reruns, a temporary symlink `node_modules` -> the main checkout's ignored `node_modules` was used (local, no install, no network) and removed afterwards.

- `./osgk-test` (fast tier): exit 0. Progress lines `running 11 small file(s), file timeout 30 s` and `running 5 medium file(s), file timeout 30 s` (lane cap); `lane: 2.6 s of 15 s budget, 30 s timeout`.
- `./osgk-test --integration` (with the link): exit 0. `running 47 medium file(s), file timeout 120 s; per-test timeout 20 s checked from recorded times`; `lane: 149.2 s of 120 s budget, 240 s timeout (over budget)`. Over budget but within the timeout, which prints and does not fail. The lane budget excess is host load/timing on this run and is not caused by the runner change; lane time on the base was not remeasured here (limitation).
- `node scripts/pre-integration-check.mjs` on the committed state: exit 0 in `mode=skip` ("only untested paths changed" relative to base, because the code is uncommitted at this point); the two-file small run printed `file timeout 120 s`, lane 0.3 s. This does not exercise the delivery; the staged-delivery `./osgk integration-check run` below is the real pre-integration record.

## E1 and E4 results

- E1: `node --test tests/test-rules.test.mjs`: 29 pass, 0 fail (above).
- E4: the edited `docs/testing.md` passages (per-size group file timeout, 120 s default, lane cap, hung test runs until the group timeout, after-run per-test check) match the E2 output in `evidence/real-runner.md` (`file timeout 120 s`, `file timeout 4 s`, Node stop at 4.0 s, after-run `over timeout` naming).

## Pre-integration check (staged delivery, before this record)

Run with the temporary `node_modules` link (removed afterwards).

```
pre-integration check: pass
tree: 1d2f34743c6abafb45089da14f9294a9845deb0b
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 138743ms
output tail:
test-rules: lane: 138.4 s of 120 s budget, 240 s timeout (over budget)
pre-integration check: mode=full base=818866f4b1ca78b893076e10b3e42833641873aa (docs/testing.md is outside the untested paths)
```

The lane was over budget (but within its timeout) in the full runs, so it printed and did not fail. Base lane time was not remeasured; this change only alters the Node timeout, not test work.

## Change Review round 1 correction (Review Finding 1)

- Edit: one sentence added to `docs/testing.md` "Budget and timeout": a file Node stops appears as a failed entry named after the file path, judged against the per-test timeout, with the file's own line possibly within its limit; the cancelled test's name is in Node's spec output and the full log. Documentation only; no code change.
- E4 proof: the sentence matches `evidence/real-runner.md` Case 2 (`✖ tests/tmp-hung.test.mjs (4002.97ms)` with `'test timed out after 4000ms'`, then `over timeout` naming the file at 4.0 s against a 2 s timeout).
- Check: `./osgk integration-check run --ref` on the correction commit (tree `26486eb`, with the temporary `node_modules` link, removed afterwards) ran `mode=full`; output tail showed `lane: 184.0 s of 120 s budget, 240 s timeout (over budget)` (within timeout, not a failure) and no failed lines. The `pass`/exit header was cut off by `tail`, so exit status was not captured directly; this is a limitation. The tree recorded here is of the commit before this evidence edit.

## Change Review round 2 correction (Review Finding 3)

No code or docs changed. `./osgk integration-check run` was rerun on the current delivery (HEAD `03ccc85`, clean worktree, tree `48709503bc9132fb7a8a8b6f9f9c14dfe3a09854`), with full headers captured (no `tail`). `node_modules` is created by the check and is untracked/ignored.

Run 1: **fail**, exit 1. One medium-lane failure, `tests/session-handoff.test.mjs` "format warnings preserve text and the frozen external handoff" (`ambiguous` instead of `completed`), in a file this change does not touch. Cause believed: load sensitivity (lane 163.3 s against a 120 s budget). Check: that test alone passed 3 of 3 times. Header:

```
pre-integration check: fail
tree: 48709503bc9132fb7a8a8b6f9f9c14dfe3a09854
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 1
duration: 172646ms
reason: exit-code:1
output tail:
```

Run 2 (same tree, unchanged worktree): **pass**, exit 0. Full header:

```
pre-integration check: pass
tree: 48709503bc9132fb7a8a8b6f9f9c14dfe3a09854
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 150298ms
output tail:
```

The lane was over budget but within its timeout, so it printed and did not fail. Run 1 is kept as a recorded intermittent failure; it is not described as passing. The unrelated session-handoff test appears load-sensitive and is outside this change.

## Completion: pre-archive rehearsal

- Origin item Status edit: no-op (standalone change, no roadmap file).
- Accepted checkpoint A = `02c179a610cd46182ec861839caba4d906133fa7`; target T = `818866f4b1ca78b893076e10b3e42833641873aa` (main, also the planning base). No mechanical merge.
- `openspec-archive-rehearsal.mjs --change runner-file-timeout --target-ref T --run-integration-check --json`: `passed`, whitespace findings none, `skip_specs: true` (no spec deltas).
- `integrationCheck`: status `pass`, tree `67861c5ea98162ab0c440c05081a78952ce63ed9`, T `818866f4b1ca`, declaration from T digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, exit 0, 176288 ms. Pre-integration check: passed (rehearsal).
- Saved rehearsal JSON (outside the repository): `/tmp/rft/rehearsal.json`.

## Completion: archive result

- `openspec-native.mjs archive runner-file-timeout --json --yes`: archived as `openspec/changes/archive/2026-11-16-runner-file-timeout`, `specsUpdated: false` (`skip_specs: true`), no warnings. The active path no longer exists.
- `--compare-synced /tmp/rft/rehearsal.json`: `passed`, no divergent paths.
- Link inventory: no repository-relative Markdown links or images in the change; none rewritten. No incoming links to the active path. Origin Status edit: no-op (standalone).
- Paseo workspace and worktree `runner-file-timeout` retained (ordinary completion).

## Completion: pre-integration check before integration

- T unchanged at `818866f4b1ca78b893076e10b3e42833641873aa` (ancestor of C, so no merge). Integrated tree I = C's tree `84dd6208de7ee22b58b484412c643718364b9f12`.
- `./osgk integration-check run --ref <throwaway two-parent commit> --practice /tmp/rft/rehearsal.json`: `pre-integration check: reused from 67861c5ea98162ab0c440c05081a78952ce63ed9` (X), reason `only-evidence-differs`; declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`. Reused, not a fresh pass; the rehearsal run on X recorded `pass`.
- Used improvement packets: none. Cleanup and integration results are reported in the completion handoff, not here.
