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
- Parity at `7e247615d`: 110 portable groups, 30 host-bound, 0 flaky.

## Goals and non-goals

Goals (phase 1): `check-all --offload` passes, prints a result line for every
unit, and takes 240 s or less from a start at load below 4; nothing proves
less; a laptop problem never fails or hangs the run. Goals (phase 2): a
shorter offloaded run, with no group proving less.

Non-goals: offloading release or integration checks; offloading by default;
editing remote-test; using Windows host tools; check-session 12's race.

## Decisions

### D1. The portable list

- `openspec-kit2/bin/check-all-portable.txt`: a header line
  `# measured at <commit> (<date>): <n> portable` and one `<checker>:<group>`
  per line, copied from the parity file's `portable` section.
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
- The remote child is check-all itself in a child mode. With
  `--offload-child=<h>` it first compares `os.hostname()` with `<h>`. If
  they match, remote-test has fallen back to this VPS: it prints
  `offload-child: not on the laptop` and exits 75, running nothing (a local
  check-all inside the parent would wait for the parent's lock forever).
  Otherwise it runs the named units with its own lock and limits, and writes
  `.remote-test/check-all.json` (one entry per unit: name, group, seconds,
  exit code, result-line found, FAIL lines, output tail), which remote-test
  copies back.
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
  kills the remote-test process group with the local units; remote-test's
  trap releases the laptop lock. The child also has its own 15-minute limit
  on the laptop.
- **Result-line rule:** applied by the parent to every unit, remote or
  local, from `check-all.json` or local output.
- **Summary:** the existing shape, plus `[laptop]` after a remote unit's
  time, the count of units per host, and the notes from D2.
- `--detach` and `--status` work with `--offload` unchanged (status counts
  units from both hosts as the parent records them).

### D4. Phase 2: optimise the offloaded run

- Start from the slowest units and the per-host totals of the phase 1
  offloaded runs, which are measured on merged `main`.
- The run's length is the larger of the two hosts' parts. Rework what sets
  it:
  - **Making host-bound groups portable** (when the VPS part is longer):
    diagnose each group with one laptop run that keeps its output, then make
    it build what it reads (temporary `HOME` and `XDG_*` folders, a fixed git
    configuration, fakes found on a controlled `PATH`). Known leaks:
    `check-actions.mjs:1692` reads the real runtime store;
    `check-session.mjs:278`, `:288`, `:731` pass the host `PATH`. A group
    joins the list only after passing on both hosts in two runs each.
  - **Making the slowest units cheaper** (either host), using the method of
    the 2026-11-24 change speed-up-framework-test-scripts (its design D2–D4):
    fixture templates copied per case, a fake clock or short `OSGK_*_MS`
    limits, in-process calls only where the claim concerns the logic.
- Each reworked group: profile and record the measured cause first; take the
  assertion inventory before and after, which must match item for item;
  review the diff (no condition loosened, no case dropped, no
  separate-command claim made in-process).
- check-session 12 is excluded. Phase 2 stops when the offloaded run is
  shorter than phase 1's and no further unit's rework is worth its risk, or
  when the next rework would change a claim; then it records the rest.

### D5. Run discipline

Runs go one at a time. The offloaded runs start only when this VPS's
1-minute load is below 4. A laptop that is offline or busy is waited for (up
to 2 hours, checked every few minutes) before a proof run is taken; past
that, the executor escalates with its record. The fallback proof runs with
`REMOTE_TEST_LOCAL=1`.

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
