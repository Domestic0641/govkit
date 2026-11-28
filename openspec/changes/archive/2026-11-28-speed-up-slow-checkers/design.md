# Design: offload check-all, then optimise the offloaded run

Short names follow [`proposal.md`](proposal.md). Owner direction at Execute
escalation 1 (2026-11-27, [`plan-review.md`](plan-review.md)) sets this
design: offload first, then optimise once offloaded. Already delivered and
kept: check-execute's `--no-time-limit` and its place in the parallel set
(round 1 decision B; tasks 1.1–1.3) and the alone profile (task 2.1).

## Context

- check-all (`openspec-kit2/bin/check-all.mjs`) runs one process per group,
  at most `--jobs` at once, and holds the host test lock
  (`/tmp/host-test.lock`) for the whole run. It has a 600 s unit limit, a
  15-minute run limit and the result-line rule (a unit with a group passes
  only if it printed that group's `ok  N.` line).
- remote-test (`~/Dev/test-offload/bin/remote-test`, owner's tool, read
  only) syncs the checkout to `runner@jonathon-wsl:~/work/<repo>`, runs
  `--cmd …` there with live output, copies back `.remote-test/*`, and exits
  with the command's code. It takes the laptop lock
  `/tmp/remote-test-jonathon.lock`. **When the laptop is busy, unreachable,
  or `REMOTE_TEST_LOCAL=1`, or when its history says the suite is small, it
  runs the command on this VPS instead** (`local_run`).
- Parity at `7e247615d`: 110 portable groups, 30 host-bound, 0 flaky. It was
  taken from the main checkout, whose `.git` is a folder. In a worktree
  `.git` is a file (`gitdir: …`), and remote-test copies `.git/` only when it
  is a folder (`remote-test:83`), so a worktree's laptop copy has no git
  repository. Groups that read the kit's own git (for example
  `test-env.mjs:25–26`, `check-complete.mjs:258`) can behave differently
  there.

## Goals and non-goals

Goals (phase 1): `check-all --offload` passes, prints a result line for every
unit, and takes 240 s or less from a start at load below 4; nothing proves
less; a laptop problem never fails or hangs the run. Goals (phase 2): a
shorter offloaded run, with no group proving less.

Non-goals: offloading release or integration checks; offloading by default;
editing remote-test; using Windows host tools; check-session 12's race.

## Decisions

### D1. The portable list

- The list is taken from this worktree, not copied from the main checkout's
  parity file: task 3.2 runs every grouped unit on the laptop twice through
  `remote-test` from this worktree (after the `main` merge) and twice here.
  A group is portable only when it passes in all four runs. A group that
  passes on the laptop only because a git check was skipped is a known gap;
  task 3.2 also greps each portable group for `git` calls on `K` and records
  any it finds as host-bound.

- `openspec-kit2/bin/check-all-portable.txt`: a header line
  `# measured at <commit> (<date>): <n> portable` and one `<checker>:<group>`
  per line, from task 3.2's result.
- A unit is offloaded only when it is listed. check-interface and
  check-execute run here whole (each has a host-bound group: interface 8;
  execute 5, 6, 8, 9, 12, 13, 15–17), so their lines are left out. Checkers
  without groups (framework, server, trace) run here.
- A group missing from the list (new, renamed, or unlisted) runs here. A
  listed group that no longer exists is reported as a `note:` line and
  ignored.

### D2. `--offload` in check-all

- Opt-in flag. Without it, nothing changes.
- Split the units into `remote` (listed) and `local` (the rest). Start the
  local units in the existing pool here, and at the same time start one
  remote child:
  `REMOTE_TEST_FORCE=1 remote-test --cmd node openspec-kit2/bin/check-all.mjs --offload-child=<vps hostname> --jobs 16 <checker:group,…>`
  (`REMOTE_TEST_FORCE=1` skips remote-test's small-suite shortcut).
- The parent creates a random run nonce and passes it, with the remaining
  run time, as `--offload-nonce=<n> --offload-run-limit=<s>`. (A commit
  check is not possible: a worktree's laptop copy has no git.)
- The remote child is check-all itself in a child mode. It first deletes its
  own `.remote-test/check-all.json`. With `--offload-child=<h>` it then
  compares `os.hostname()` with `<h>`. If
  they match, remote-test has fallen back to this VPS: it prints
  `offload-child: not on the laptop` and exits 75, running nothing (a local
  check-all inside the parent would wait for the parent's lock forever).
  Otherwise it runs the named units with its own lock and limits, and writes
  `.remote-test/check-all.json` (the nonce and one entry per
  unit: name, group, seconds, exit code, result-line found, FAIL lines,
  output tail), which remote-test copies back.
- Results are valid only when remote-test exits 0 or 1 and the file's nonce
  matches. Anything else is a fallback, including a stale file
  left on the laptop (ignored files are never deleted there by the copy).
- Exit 75, any other remote-test failure, or a missing or unreadable
  `check-all.json`: the parent runs every remote unit here in the local pool
  after the units already queued, and prints
  `note: offload fell back to this host (<reason>)`.
- Laptop-only failure: a remote unit that failed or lacks its result line is
  rerun here in the local pool; the local result counts, and the summary
  prints `note: <unit> failed on the laptop and passed here` (or failed
  here too). A unit that passes here after failing there is a candidate to
  drop from the list (reported, not edited by check-all).
- The parent deletes `.remote-test/check-all.json` before starting and
  after reading it. `.remote-test/` is added to `.gitignore`.

### D3. Guards

- **Host lock:** the parent holds `/tmp/host-test.lock` for the whole run,
  as now. The remote child takes the laptop's own `/tmp/host-test.lock`;
  remote-test holds the laptop lock.
- **Unit limit:** 600 s, enforced by the child on the laptop and by the
  parent here.
- **Run limit:** 15 minutes, enforced by the parent over the whole run. It
  kills the remote-test process group with the local units, then makes one
  `ssh <REMOTE_TEST_HOST> pkill -f <nonce>` call (10 s limit) to end the
  child on the laptop, since killing the local `ssh` may not. remote-test's
  trap releases the laptop lock file here. The child also stops itself at
  `--offload-run-limit`, so an orphan cannot outlive the parent's limit.
- **Result-line rule:** applied by the parent to every unit, remote or
  local, from `check-all.json` or local output.
- **Summary:** the existing shape, plus `[laptop]` after a remote unit's
  time, the count of units per host, the notes from D2, and when each part
  ended (`here ended at <s> s, laptop ended at <s> s`, counted from the
  run's start, the laptop's including remote-test's sync and start-up).
- **Result lines from the laptop:** the child returns each unit's actual
  result line text; the parent matches it with the same rule it uses here
  (round 1 Finding 5).
- `--detach` and `--status` work with `--offload` unchanged (status counts
  units from both hosts as the parent records them).

### D4. Phase 2: every group portable, then optimise

Owner direction (2026-11-27): every test should be portable or rebuilt to be
portable ("all of this should be done"), and the laptop copy gets a git
repository ("yes"). Change Review round 1 (`findings.md`) found that the
laptop part sets the run's length.

- **Git bundle (D6)** first, so groups that read the kit's own git (for
  example records:8) can pass on the laptop.
- **Every group portable.** For each group that is not on the list, take one
  diagnostic laptop run that keeps its output, record the cause, and make
  the group build what it reads: temporary `HOME` and `XDG_*` folders, a
  fixed git configuration, fakes found on a controlled `PATH`, and its own
  copy of anything it now takes from this host (for example complete:17's
  card from the OSGK Pi extension). Known leaks: `check-actions.mjs:1692`
  reads the real runtime store; `check-session.mjs:278`, `:288`, `:731` pass
  the host `PATH`. check-interface and check-execute become portable when
  all their groups are. A group joins the list only after passing on both
  hosts in two runs each.
- **Exceptions only with the owner's yes.** If a group's claim truly needs
  this host, the executor escalates with the reason; it stays host-bound
  only if the owner agrees.
- **Then optimise the part that sets the length.** Record when each part
  ends (D3). Rework the slowest units on the part that ends last, slowest
  first, using the method of the 2026-11-24 change
  speed-up-framework-test-scripts (its design D2–D4). check-session 12 is
  excluded.
- **Widened scope (owner, Execute escalation 2):** the slowest laptop-part
  units spend their time in the kit's own git reads, so the rework may
  change `openspec-kit2/bin/lib/git-store.mjs` and
  `openspec-kit2/bin/lib/records.mjs` to batch those reads (for example one
  `git cat-file --batch` or `ls-tree -r` per call site instead of one process
  per object). Behaviour must not change: every checker that uses them
  passes on both hosts, their outputs on the kit's own repository match
  before and after byte for byte, and the diff is reviewed for error paths
  kept.
- **Every rework:** profile and record the measured cause first; take the
  assertion inventory before and after, which must match item for item;
  review the diff (no condition loosened, no case dropped, no
  separate-command claim made in-process).
- **Done** when every group is portable (or an owner-approved exception),
  and the reworked units' alone times (best of two) cut the longer part by
  at least 20 %, or none of the next five slowest units on that part can be
  sped up without proving less. An authority limit is not a reason to skip a
  unit; it is escalated.

### D6. A git repository for the laptop copy

remote-test copies `.git` only when it is a folder, and a worktree's is a
file. With `--offload`, the parent writes `git bundle create
.offload/kit.bundle HEAD` (`.offload/` is not ignored, so remote-test copies
it) and passes `--offload-bundle=.offload/kit.bundle`. The child, when the
copy has no usable repository or its `HEAD` differs from the bundle's, runs
`git init -q`, fetches the bundle into the branch's name, points `HEAD` at
it and runs `git read-tree HEAD`, so `git status` shows the same changes as
here. The parent deletes `.offload/` after the run. The bundle holds this
branch's full history, which the round 3 envelope already allows.

### D5a. Trimmed finish (owner, 2026-11-28)

"I need a way out of this" and "update the plan to get this done": the
remaining work is tasks 5.10 (one offloaded full run), 5.11 (laptop clean-up)
and 5.6 (one live check in the registered workspace). D4's 20 % done rule
and further timing runs are waived, not passed; the measured gains are
recorded as they are. From here, a changed group needs one laptop pass and
one pass here, not two each, and a failure is fixed, not rerun until it
passes (`openspec-kit2/README.md`, "Which checkers to run").

### D5. Run discipline

Runs go one at a time. The offloaded proof runs start only when this VPS's
1-minute load is below 4 and the laptop is awake (one `remote-test --cmd
true` first; its time is recorded as start-up, not run time). The fallback
proof runs with `REMOTE_TEST_LOCAL=1`.

## Effect envelope

Owner-confirmed 2026-11-27 (round 3, choice 1).

| Effect | Kind and bound |
| --- | --- |
| Copy this worktree to the laptop | remote-test rsync over Tailscale to `runner@jonathon-wsl:~/work/<name>`: tracked and untracked files, without `.env*`, `*.pem/key/pfx` and `secret(s)/`. |
| Copy a git clone with full history to the laptop | Only if task 3.2 needs a repository on the laptop to take parity; same route. |
| Lasting state on the laptop | `npm ci` and folders under `~/work/`; not removed by this change. |
| Runs on the laptop | check-all and single checkers through remote-test's SSH: tasks 3.1–3.8, 3.10, 4.1, 4.4, 4.5. |
| A live agent session | One fresh session in this worktree (task 3.10). |
| Local runs | check-all and checkers on this VPS, under the host test lock. |
| Retries | Each proof may be rerun up to twice after an ordinary setup slip (wrong argument, laptop asleep, a stale lock). A third failure, or one with no clear cause, escalates. |
| Waiting for the laptop | Checked every few minutes for up to 2 hours; then escalate with the record. |

No Windows host tool is used. remote-test is read, not edited. Laptop
results are not release evidence.

## Risks

- **A group becomes host-bound unnoticed.** The laptop-only rerun keeps the
  run correct, and the note names the group.
- **Syncing sends the tree to another host.** remote-test leaves out
  `.env*`, keys and `secret(s)/`; the laptop is the owner's machine on the
  tailnet. Laptop results are not release evidence.
- **Nested check-all on fallback.** Prevented by the hostname check (D2).
- **The laptop part can lag behind** (sync and `npm ci` time). Measured in
  the proof runs.

## Reconsideration

If an offloaded run takes over 240 s, record both hosts' parts and the
slowest units, and continue with phase 2 on the larger part. If the laptop
is unavailable for the proof, escalate rather than reporting fallback runs
as the outcome.
