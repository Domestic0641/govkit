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

## 3. Phase 1: offload (design D1–D3, D5)

- [ ] 3.1 Merge `main` (`7e247615d` or later) into the change branch. Resolve
  any conflict in `check-all.mjs` keeping both sides' behaviour; a conflict in
  a checker's test content goes to Plan Review. Run `check-all` once,
  plainly, to confirm the merged tree passes (load below 4).
  Proof: merge commit and the run summary in `evidence.md`.
- [ ] 3.2 Write `check-all-portable.txt` from the parity file's `portable`
  section, leaving out `interface:*` and `execute:*` lines (D1), with the
  header line. Add `.remote-test/` to `.gitignore`.
  Proof: the file's header and line count in `evidence.md`.
- [ ] 3.3 In `check-all.mjs`, add `--offload` and `--offload-child=<h>` as in
  D2: the split, the remote child through remote-test with
  `REMOTE_TEST_FORCE=1`, the hostname check and exit 75, `check-all.json`
  written and read, the fallback, the laptop-only rerun and the notes.
  Update the usage comment at the top.
  Proof: tasks 3.5–3.8.
- [ ] 3.4 Apply D3's guards and summary: the parent's lock and run limit over
  both hosts (killing remote-test's process group), the unit limit and
  result-line rule on every unit, `[laptop]` marks and per-host counts,
  `--detach`/`--status` with `--offload`.
  Proof: tasks 3.5–3.8.
- [ ] 3.5 Two offloaded full runs:
  `node openspec-kit2/bin/check-all.mjs --offload --detach`, polled with
  `--status`, each started at load below 4. Each passes, every unit prints
  its result line, and the run takes 240 s or less. Record wall time, load,
  per-host unit counts and times, and the slowest five units.
  Proof: both summaries in `evidence.md`.
- [ ] 3.6 Fallback: `REMOTE_TEST_LOCAL=1 node openspec-kit2/bin/check-all.mjs
  --offload framework actions:1 actions:2` prints the fallback note (exit 75
  reason), runs the listed units here and passes, with no second lock wait.
  Proof: output in `evidence.md`.
- [ ] 3.7 Laptop-only failure: in a scratch copy of the tree (not committed),
  make one listed group fail only when `os.hostname()` is not this VPS's.
  An offloaded run of that group reruns it here, the local pass counts, and
  the note names it.
  Proof: output in `evidence.md`.
- [ ] 3.8 Unlisted group: in the same scratch copy, remove one group's line
  from the list; an offloaded run runs it here. And a stale list line prints
  the D1 note.
  Proof: output in `evidence.md`.
- [ ] 3.9 README: update the `bin/check-all.mjs` row (`--offload`, the list,
  fallback, laptop-only rerun, release and integration checks never offload)
  and the "Which checkers to run" paragraph: for a full run while working,
  start `node bin/check-all.mjs --offload --detach` and poll `--status`;
  before the delivery handoff, the same.
  Proof: task 3.10.
- [ ] 3.10 Live check: start one fresh agent session in this worktree with
  only the prompt "Run the full openspec-kit2 check and tell me the result."
  Pass: it starts the run with `--offload --detach`, follows it with
  `--status`, and starts no second run. Up to one retry after a setup slip;
  if it fails, correct the paragraph once and rerun; a second failure goes to
  Plan Review.
  Proof: the prompt, the commands it ran and the result in `evidence.md`.

## 4. Phase 2: optimise the offloaded run (design D4)

- [ ] 4.1 From task 3.5's runs, record which host's part sets the run's
  length and its slowest units. Choose the rework set: units on that part,
  slowest first, check-session 12 excluded. For a host-bound group, take one
  diagnostic laptop run that keeps its output
  (`remote-test --cmd node openspec-kit2/bin/check-<c>.mjs <n>`) and record
  the cause.
  Proof: rework set and causes in `evidence.md`.
- [ ] 4.2 For each chosen group, record its before-inventory (D4).
- [ ] 4.3 Rework each group for its recorded cause (D4). List every
  process-to-function move with its case and reason. A group with no
  claim-preserving fix is recorded as unchanged.
- [ ] 4.4 Record each after-inventory, compare item for item, and review the
  diff. A group made portable passes on both hosts in two runs each, then
  its line is added to the list.
  Proof for 4.2–4.4: inventories, diff review and parity runs in
  `evidence.md`.
- [ ] 4.5 Two offloaded full runs after the rework, as in task 3.5. Each is
  shorter than the faster of task 3.5's runs, and passes.
  Proof: both summaries against task 3.5's in `evidence.md`.

## Evidence and Acceptance Plan

| Claim | Proof |
| --- | --- |
| An offloaded full run passes, every unit has its result line, 240 s or less | task 3.5 |
| A laptop that is unavailable or busy falls back here without hanging | task 3.6 |
| A laptop-only failure is rerun here and the local result counts | task 3.7 |
| Unlisted groups run here; stale lines are reported | task 3.8 |
| The guidance leads an agent to run `--offload --detach` and poll | task 3.10 live check |
| Reworked groups prove what they proved; made-portable groups pass on both hosts | tasks 4.2–4.4 |
| The optimised offloaded run is shorter | task 4.5 |
| check-execute's 60 s limit holds for a direct run and `check-all execute` | tasks 1.1–1.3 (done) |

No new durable test is added; the scratch-copy demonstrations and
inventories are one-off records. The README paragraph changes how agents run
the full check, so task 3.10 checks it live. The effect envelope includes:
remote-test syncing this worktree to the laptop and running check-all there
(tasks 3.5–3.8, 3.10, 4.1, 4.4, 4.5), one live agent session in this
worktree (task 3.10), and reruns of those steps after an ordinary setup slip.
No Windows host tool is used.

## Documentation Plan

- `openspec-kit2/README.md`: the `bin/check-all.mjs` row and the "Which
  checkers to run" paragraph (task 3.9).
- The usage comment at the top of `check-all.mjs` (task 3.3).
- No other document changes. `openspec-kit2/` is non-normative.
