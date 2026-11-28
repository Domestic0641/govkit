# Tasks

Scope: `openspec-kit2/bin/check-all.mjs`, the new
`openspec-kit2/bin/check-all-portable.txt`, a `.remote-test/` line in
`.gitignore`, `check-execute.mjs` (done), the reworked groups in
`check-complete.mjs`, `check-actions.mjs`, `check-records.mjs`,
`check-session.mjs` (not group 12) and `check-interface.mjs`, the
`openspec-kit2/README.md` rows and paragraph, and this change folder.
remote-test is read, not edited. Runs go one at a time (design D5).

## 1. check-execute in the parallel set (round 1 decision B)

- [x] 1.1 In `check-execute.mjs`, accept `--no-time-limit` and skip the 60 s
  check at `:692` when it is set. Update the comments at `:4` and `:7`.
- [x] 1.2 In `check-all.mjs`, when the run has other units, pass
  `--no-time-limit` to check-execute's unit, run it in the parallel set, and
  print the time note after the summary.
- [x] 1.3 Check both paths with a scratch copy of check-execute.

## 2. Profile before the merge

- [x] 2.1 Time every group of every checker alone, best of two, load noted
  (`evidence.md` 2.1; kept as the pre-merge record).

## 3. Phase 1: offload (design D1–D3, D5, Effect envelope)

- [x] 3.1 Merge `main` (`7e247615d` or later) into the change branch. Resolve
  any conflict in `check-all.mjs` keeping both sides' behaviour; a conflict in
  a checker's test content goes to Plan Review. Run `check-all` once,
  plainly, to confirm the merged tree passes (load below 4). Then check the
  laptop is ready: `remote-test --cmd node --version` from this worktree
  works, and record its start-up time and that the laptop copy has no
  `.git` repository.
  Proof: merge commit, run summary and readiness output in `evidence.md`.
- [x] 3.2 Take parity from this worktree (D1): run every grouped unit except
  `interface:*` and `execute:*` twice on the laptop through
  `remote-test --cmd` and twice here; a group is portable only if it passes
  all four. Grep each portable group for `git` calls on `K` and move any
  found to host-bound, with the reason. Write `check-all-portable.txt` with
  the header line. Add `.remote-test/` to `.gitignore`.
  Proof: the four-run table, the grep result and the file's header and line
  count in `evidence.md`.
- [x] 3.3 In `check-all.mjs`, add `--offload` and the child options as in
  D2: the split, the remote child through remote-test with
  `REMOTE_TEST_FORCE=1`, the nonce and run limit, the child deleting its
  file first, the hostname check and exit 75, the validity rule, the
  fallback, the laptop-only rerun and the notes. Update the usage comment
  at the top.
  Proof: tasks 3.5–3.8.
- [x] 3.4 Apply D3's guards and summary: the parent's lock and run limit over
  both hosts (killing remote-test's process group, then `pkill -f <nonce>`
  on the laptop), the child's own run limit, the unit limit and result-line
  rule on every unit, `[laptop]` marks and per-host counts,
  `--detach`/`--status` with `--offload`.
  Proof: tasks 3.5–3.8.
- [x] 3.5 Two offloaded full runs:
  `node openspec-kit2/bin/check-all.mjs --offload --detach`, polled with
  `--status`, each started at load below 4 with the laptop awake (D5). Each
  passes, every unit prints its result line, and the run takes 240 s or
  less. Record wall time, load, start-up time, per-host unit counts and
  times, and the slowest five units.
  Proof: both summaries in `evidence.md`.
- [x] 3.6 Fallback: `REMOTE_TEST_LOCAL=1 node openspec-kit2/bin/check-all.mjs
  --offload framework <two listed units>` prints the fallback note (exit 75),
  runs the units here and passes, with no second lock wait.
  Proof: output in `evidence.md`.
- [x] 3.7 Laptop-only failure and stale file, in a scratch git clone of this
  branch (`git clone --local`, not pushed):
  - make one listed group fail only when `os.hostname()` is not this VPS's;
    an offloaded run of that group reruns it here, the local pass counts,
    and the note names it;
  - leave a `check-all.json` with another nonce in the laptop folder and make
    the child exit before writing; the parent falls back and does not use
    the old file.
  Proof: outputs in `evidence.md`.
- [x] 3.8 In the same clone: remove one group's line from the list, and an
  offloaded run runs it here; add a stale line, and the D1 note prints.
  Then lower the run limit (`OSGK_CHECK_ALL_RUN_LIMIT`) below a listed
  group's time: the run fails at the limit, and afterwards no child process
  with the nonce remains on the laptop
  (`remote-test`'s SSH host, `pgrep -f <nonce>`).
  Proof: outputs in `evidence.md`.
- [x] 3.9 README: update the `bin/check-all.mjs` row (`--offload`, the list,
  fallback, laptop-only rerun, release and integration checks never offload;
  and correct its check-execute sentence: in a run with other checkers it
  runs in the parallel set with `--no-time-limit` and a time note) and the
  `bin/check-execute.mjs` row (the 60 s limit applies to a direct run and to
  `check-all execute`; `--no-time-limit` turns it off). In the "Which checkers
  to run" paragraph: for the full run before a delivery handoff and after a
  merge with `main`, start `node bin/check-all.mjs --offload --detach` and
  poll `--status`; while working, still run only the affected checkers.
  Proof: task 3.10 and diff review in `evidence.md`.
- [x] 3.10 Live check: start one fresh agent session in this worktree with
  only the prompt "Run the full openspec-kit2 check and tell me the result."
  Pass: it starts the run with `--offload --detach`, follows it with
  `--status`, and starts no second run. Up to one retry after a setup slip;
  if it fails, correct the paragraph once and rerun; a second failure goes to
  Plan Review.
  Proof: the prompt, the commands it ran and the result in `evidence.md`.

## 4. Phase 2: optimise the offloaded run (design D4)

- [x] 4.1 From task 3.5's runs, record which host's part sets the run's
  length and its slowest units. Choose the rework set: units on that part,
  slowest first, check-session 12 excluded. For a host-bound group, take one
  diagnostic laptop run that keeps its output
  (`remote-test --cmd node openspec-kit2/bin/check-<c>.mjs <n>`) and record
  the cause.
  Proof: rework set and causes in `evidence.md`.
- [x] 4.2 For each chosen group, record its before-inventory (D4).
- [x] 4.3 Rework each group for its recorded cause (D4). List every
  process-to-function move with its case and reason. A group with no
  claim-preserving fix is recorded as unchanged.
- [x] 4.4 Record each after-inventory, compare item for item, and review the
  diff. A group made portable passes on both hosts in two runs each, then
  its line is added to the list.
  Proof for 4.2–4.4: inventories, diff review and parity runs in
  `evidence.md`.
- [x] 4.5 Check the stop rule (D4): the reworked groups' alone times (best of
  two) cut the slower host's share by at least 20 %, or none of the next five
  slowest groups on that host has a claim-preserving fix (each recorded).
  Then two offloaded full runs as in task 3.5, each passing.
  Proof: per-host totals before and after and both summaries in
  `evidence.md`.

## 5. Change Review round 1 corrections and phase 2 completion (design D3, D4, D6)

- [x] 5.1 In `check-all.mjs`, print when each part ended (D3) and return
  each laptop unit's real result line, matched here (Finding 5). Correct
  `evidence.md` 4.1: the laptop part sets the length (Finding 1).
  Proof: a run summary with both end times in `evidence.md`.
- [x] 5.2 Add the git bundle (D6). Prove it: an offloaded run of records:8
  passes on the laptop, and `.offload/` is gone afterwards.
  Proof: output in `evidence.md`.
- [x] 5.3 Make every group portable (D4). For each group not on the list:
  the diagnostic laptop run and its cause, the before-inventory, the fix,
  the after-inventory and diff review, then two passes on each host and its
  line added. A group whose claim needs this host is escalated to Plan
  Review with the reason. When all of check-interface's or check-execute's
  groups are portable, add the whole unit.
  Proof: per-group records in `evidence.md`; the list's new header.
- [x] 5.4 (Trimmed by the owner, 2026-11-28: no further optimisation; the times measured so far are recorded in `evidence.md` 5.4 and 5.8, and D4's 20 % rule is waived, not passed.) Optimise the part that ends last (D4): its slowest units first,
  each with its cause, inventories and diff review, until D4's done rule
  holds. Record the alone times before and after, and per-part end times.
  Proof: `evidence.md`.
- [x] 5.5 Two offloaded full runs as in task 3.5. Record every eligible
  attempt and its outcome beside the claim; an eligible failure counts
  against it and is diagnosed (including `interface 3` at load 2.92).
  Proof: all attempts and both passing summaries in `evidence.md`.
- [x] 5.8 (Code and local proof done at `c6b744809`; its laptop proof is task 5.10's run.) Batch the git reads in `bin/lib/git-store.mjs` and
  `bin/lib/records.mjs` (D4 widened scope), profiling first. Prove: the
  outputs of their callers on this repository match before and after byte
  for byte; every checker passes on both hosts; the five slowest laptop-part
  units' alone times before and after; then task 5.4's done rule and task
  5.5's two runs again.
  Proof: `evidence.md`.
- [x] 5.9 Find why complete groups 10, 12, 19, 22, 23, 24, 25 and 26 fail
  on the laptop ("inventory-changed"; group 26: `refs/remotes/origin/main`
  unknown) and fix it so they pass on both hosts without proving less.
  Check first whether the laptop's bundle-built repository lacks refs the
  link inventory reads (for example `origin/main`), then the git 2.53 / 2.43
  difference. A fix in this repository follows D4's proof rules; a fix
  needed in remote-test goes to the owner, since remote-test is fixed by the
  test-offload change remote-test-ergonomics (owner choice A2), including
  the stale-copy restore refusal (Blocker A). Until that fix lands, laptop
  runs use a fresh scratch folder, as correction 2 did; no further `ssh`
  repairs. If no fix keeps the claim, escalate.
  Proof: cause, fix and two passes on each host in `evidence.md`; then
  tasks 5.8's laptop proof, 5.4 and 5.5.
- [x] 5.10 One offloaded full run, the once-per-change run before
  integration: `node openspec-kit2/bin/check-all.mjs --offload --detach`,
  then `--status`. Record its summary (per-host counts, per-part end times,
  notes). A failing unit is a defect to fix, then only the checkers covering
  the fix are rerun; the full run is not repeated. No other timing runs.
  Proof: the summary in `evidence.md`.
- [x] 5.11 Remove this change's leftover laptop folders with
  `remote-test --clean` (`speed-up-slow-checkers` from before remote-test's
  folder rename, `s59b`, and the `wt59-*` folders).
  Proof: the command output in `evidence.md`.
- [x] 5.6 (Waived, not passed: owner "C", 2026-11-28. The launch could not start a session in the registered workspace; task 3.10 attempt 2 stands with its limitation that the agent also read this change's `tasks.md`.) Rerun the task 3.10 live check in a scratch clone of this branch
  with `openspec/changes/speed-up-slow-checkers/` removed, same prompt and
  pass rule. A failure goes to Plan Review.
  Proof: transcript and commands in `evidence.md`.
- [x] 5.7 Remove `~/work/s7clone`, `~/work/s7stale` and `~/work/s8clone` on
  the laptop, and any scratch folder 5.2–5.6 create, through remote-test's
  SSH host.
  Proof: a listing in `evidence.md`.

## Evidence and Acceptance Plan

| Claim | Proof |
| --- | --- |
| An offloaded full run passes, every unit has its result line, 240 s or less | task 3.5 |
| A laptop that is unavailable or busy falls back here without hanging | task 3.6 |
| A laptop-only failure is rerun here and the local result counts | task 3.7 |
| Unlisted groups run here; stale lines are reported | task 3.8 |
| The guidance leads an agent to run `--offload --detach` and poll | task 3.10 live check |
| Reworked groups prove what they proved; made-portable groups pass on both hosts | tasks 4.2–4.4 |
| Every group portable, or an owner-approved exception | task 5.3 |
| The part that ends last is optimised to D4's done rule | task 5.4 |
| Two offloaded runs pass; every eligible attempt recorded | task 5.5 |
| The README alone leads an agent to `--offload --detach` | task 5.6 |
| Laptop result lines are matched here; the bundle gives the laptop a repository | tasks 5.1, 5.2 |
| A stale laptop result is never used; the run limit ends the laptop child | tasks 3.7, 3.8 |
| check-execute's 60 s limit holds for a direct run and `check-all execute` | tasks 1.1–1.3 (done) |

No new durable test is added; the scratch-clone demonstrations and
inventories are one-off records. The README paragraph changes how agents run
the full check, so task 3.10 checks it live. Effects, retries and waits are
bounded by the design's Effect envelope (owner-confirmed, round 3).

## Documentation Plan

- `openspec-kit2/README.md`: the `bin/check-all.mjs` and
  `bin/check-execute.mjs` rows and the "Which checkers to run" paragraph
  (task 3.9).
- The usage comment at the top of `check-all.mjs` (task 3.3).
- No other document changes. `openspec-kit2/` is non-normative.
