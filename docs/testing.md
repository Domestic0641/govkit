# Test rules, test groups and proportional maintenance

Use this guide when proposing, changing, reviewing, or retiring tests in the
OpenSpec Governance Kit source repository. It records why each current group
exists and when its cost should be reconsidered. The reusable rule is
[Testing and Evidence](../.openspec-kit/standards/testing-and-evidence.md#keep-tests-and-verification-proportionate-over-time).

This document also holds this repository's binding test rules: size, time
limits and the automatic checks that enforce them. They are the worked example
of the Kit's
[test-suite contract](../.openspec-kit/standards/testing-and-evidence.md#declare-a-test-suite-contract):
the contract fixes which limits exist, and these rules hold this repository's
numbers. Read [Test rules](#test-rules) before adding or changing a test.

A group is a set of related tests assessed together because they protect the
same behavior or share substantial setup and maintenance costs.

The shared standard owns test admission and decides when project guidance is
required. This document contains only this repository's current test-group
rationale. The executable file and tier membership lives only in
[`scripts/test-inventory.mjs`](../scripts/test-inventory.mjs). Do not duplicate
that mapping here. Update this guide when a group's purpose, protected risk,
shared setup, trigger, limitation, or reconsideration condition changes—not for
every ordinary case added within an unchanged group.

## Current structural groups

| Group | Purpose and credible risk | Apparatus and total burden | Trigger, limitation, and reconsideration |
| --- | --- | --- | --- |
| `target-creation-check` | Protect complete default/live-branch/open-PR coverage, immutable-object reuse, exact active/archive collisions, first-effect evidence invalidation and privacy-safe creation stops. | Bounded injected API responses and a fake gh spawn; no network, credential, checkout or model effect. | Run for creation adapter/CLI or admission changes. Does not prove live authentication, repository visibility or atomic uniqueness; reconsider if a smaller supported provider route offers equivalent coverage. |
| `agent-action-runtime-platform` | Protect CRLF parsing/kernel checks, portable absolute identities, preservation of meaningful checkout-path whitespace and unborn branch extraction, correlated parser refusals and source-repository line-ending rules. | Pure checks plus one temporary Git checkout with local `autocrlf=true`; no model or live daemon. | Run for those boundaries or `.gitattributes`/`.editorconfig` changes. Proves checkout endings, one binary-preservation case and matching editor configuration text, not actual editor saves, CLI trust or live judgment. |
| `governed-workspace` | Protect unique project/workspace membership, create-once project reconciliation, duplicate-record refusal, explicit project binding, accurate new-branch comparison setup, existing-branch checkout with a Git-authoritative diff warning, foreign-checkout refusal, exact reuse/identity, transfer order, all-stage session placement, native Git independence, manual parity, and fail-safe one-shot behavior. | Small deterministic cases plus bounded temporary Git/remote repositories (the handoff receiver is a `git init` that fetches, not a clone) and portable fake launchers; native Windows CMD transport runs only on Windows. Setup and diagnosis are material but contained. | Run for workspace helper, Harness/Operations transfer or placement, launcher, comparison metadata, or lifecycle admission changes. It proves helper and Git behavior, not live UI visibility or unavailable native platforms/providers; reconsider when Paseo exposes a smaller stable public creation/session contract. |
| `session-handoff` | Protect complete fallback packets, role merge/approval, exact model IDs, bounded titles, inspect-before-adoption, retry limits and helper containment/failure boundaries, named-target launch placement from any checkout, whole-call validation with a corrected command before any Paseo effect, `--help`, work-identity labels and return, derived values (baseline, default branch, default workspace, duplicate records, role, registered workspace), the boundary between a correctable `attempts: []` refusal and an uncertain start, and review polling (pending start, `review-poll`, stall and overall limit, private state and its cleanup). | Deterministic injected commands, inline config/error inputs and temporary private packet files; a bounded fixture Git repository (primary checkout built with `git init` plus a remote, local bare remote, optional worktrees; no clone) with a `PASEO_CLI` stub drives the real command; no live daemon or model. | Runs in the integration tier (about 13 s alone, which would use most of the 15 s fast-tier budget). Run for helper, profile, approval or dispatch changes. Conditional title fixtures prove the source-qualified branch, not live reachability; fixtures do not prove owner authority or real host identity. Use a separately approved withheld-packet smoke for host integration; reconsider when the public harness contract changes. |
| `distribution-boundary` | Protect distributable roots, the custom-skill namespace, and manifest names consumed by installation and discovery. | Manifest and filesystem reads; no repository fixture or subprocess. Low burden. | Run for payload, installation, or discovery changes. It proves structure, not documentation quality; revisit if payload or discovery format changes. |
| `documentation-target-review` | Protect resolvable documentation anchors and generated agent-action fact locators consumed by software. | Link, anchor, and generated JSON parsing; no repository fixture. Low burden. | Run for documentation ownership, link-target, or locator changes. It does not prove prose quality or compliance; reconsider if these stop being stable machine interfaces. |
| `improvement-organization` | Protect packet classes, structured metadata, paths, anchors, and archive links. | Filesystem, structured-field, and link inspection; no temporary repository. Low burden. | Run for improvement storage, metadata, or archive changes. It does not test permission, workflow judgment, or proposal quality; revisit when the machine-consumed storage or link contracts change. |
| `roadmap-organization` | Protect discovered date-free active-roadmap collections, owned history, and resolvable migrated links; strategy growth must not fail a fixed active-name allowlist. | Filesystem and link resolution; no repository fixture. Low burden. | Run for roadmap storage, navigation, or archive changes. It does not test archive instructions or strategy quality; revisit when topology, links, or ownership change. |
| `pre-integration-selection` | Protect the release gate: this repository's pre-integration check must never skip the full suite for a kit, script or test change, and any uncertainty must run it. | Temporary Git repositories, including a detached two-parent merge and quarantine-style object directories; no network or model. About one second. | Run for changes to `scripts/pre-integration-check.mjs` or its suite selection. It proves the selector's decisions, not a full rehearsal by the kit; reconsider if the kit offers its own area-based selection. |
| `governed-publication-policy` | Protect cadence tokens and legacy migration, direct eligibility and required-PR refusal observations, GitHub setting discovery and conservative cleanup decisions. | Bounded policy responses and shared command fixtures; no live remote or source-repository mutation. | Run for governed Git publication, integration, GitHub rules, merge methods, completion, cleanup, or Paseo admission/archive changes. It proves resolver decisions, Git topology, fail-closed public evidence, and retention-versus-authority decisions; it does not prove prose quality, roadmap-only review/publication judgment, preservation of every prospective historical strategy tree, Paseo's UI, live merge behavior, or live archive effects. Use a bounded actual-tree observation for changed historical-strategy contracts rather than prose-string assertions. Reconsider if a smaller accepted provider contract covers these transitions. |
| `external-advisory-publication` | Protect the outbound remote-inspection transfer against premature handoff after missing authority, unsafe history or ancestry, failed push, or missing exact verification. | Disposable bare Git repositories and `git init` plus `fetch` peers (no clones); no live remote or source-repository mutation. | Run when External Advisory outbound transfer or Operations handoff mechanics change. It proves deterministic Git outcomes under its fixtures; route choice and an agent's first-pass behavior require separate observation. Reconsider if an accepted shared transfer implementation provides a smaller direct test boundary. |
| `confirm-frame-eval` | Protect capture pairing, usage arithmetic, summary admission, result classes, and redaction for the bounded confirmation comparison. | In-memory known-answer JSONL and gzip fixtures; low setup and no paid agent. | Run when the local comparison parser, protocol, or scoring rule changes. It does not prove genuine client capture, comparable cost, or Human Acceptance. |
| `pi-trust` | Protect Pi project-trust resolution: exact and closest-parent boolean decisions, skipped nulls, missing or malformed settings, `PI_CODING_AGENT_DIR` and canonical paths. | In-process calls with a temporary settings folder and injected readers; no process, Git or network. Low burden. | Run for Pi trust or settings-reading changes. It proves the decision logic on fixtures, not live Pi loading. |
| `frame-cli-mode` | Protect the frame CLI's mode handling: displayed labels map to canonical lowercase state, argument checks stay strict, instruction headings nest without flattening, and empty target values keep the typed refusal. | In-process calls on inline inputs; no temporary folder, Git or process. Low burden. | Run for frame argument parsing or instruction rendering changes. It proves parsing and rendering, not a live confirmation. |
| `governance-fact-catalog` | Protect the governance fact catalog: unique facts with complete contracts, explicit consumer selections, a stable generated catalog whose check mode detects drift, and branch-target observation of only safe active markers. | Reads the catalog, runs the generator's check as a subprocess and builds one temporary folder for the branch-target case; no network. Medium burden. | Run for catalog, fact or generator changes. It proves catalog shape and drift detection, not that each fact's supplier is correct. |
| `line-endings` | Protect the shared line-ending helpers: CR LF conversion, line splitting, final-newline removal and line-ending classification on LF, CR LF, mixed and lone-CR input. | Pure functions on inline strings; no file, Git or process. Low burden. | Run for changes to `.openspec-kit/lib/line-endings.mjs`. It proves the helpers, not the repository line-ending policy (see the platform group). |
| `local-residue` | Protect local-residue removal: only exactly contained or verified-merged work qualifies, and dirty, occupied, divergent, recovery-bearing, released-workspace-pending or racing state is kept or cancelled. | Pure functions on inline records; no Git or process. Low burden. | Run for changes to `.openspec-kit/lib/local-residue.mjs`. It proves the decisions on records, not live Git or Paseo state. |
| `test-rules` | Protect the test rules themselves: every static rule, the limits ratchet and its base cases, per-file limit and timeout outcomes, the group file timeout, refusal of unsized files, and failure lines. | Pure functions called with inline inputs; no repository fixture, subprocess or Git. Under a second. | Run for changes to `scripts/test-rules.mjs` or the sizes and limits in `scripts/test-inventory.mjs`. It proves the rule logic, not that `osgk-test` or the pre-integration check wire it in; the real runs of those commands show that. The shared standard now holds the contract and this file holds this repository's numbers; reconsider if the numbers move elsewhere. |

## Test rules

These rules bind every test in this repository's `tests/` folder. They exist
because a full pre-integration check went from about 175 s (2026-11-02) to about
520 s (2026-11-12) through many reasonable local decisions with no number that
could stop them. The 2026-11-15 review found five causes: the Kit standard
asks for "proportionate" tests and sets no limit; defects from running tests in
the wrong place were answered with heavier whole-world tests; reviews and
incidents only added tests, and development scaffolding was kept as regression
tests; "run once" became three to six runs across the lifecycle; and heavy
checks ran at the same time on a shared host while agents treated long checks
as normal. Qualitative proportionality rules already existed and did not
prevent this, so these rules have numbers and automatic checks. The
[test-suite-standards roadmap](../roadmaps/archive/2026-11-30-test-suite-standards/roadmap.md)
holds the wider plan.

### Sizes

Each `tests/*.test.mjs` file has exactly one size in `TEST_SIZES` in
[`scripts/test-inventory.mjs`](../scripts/test-inventory.mjs).

| Size | A test may | Budget |
| --- | --- | --- |
| `small` | Work in-process only: no subprocess, no `git`, no network. | 1 s per test |
| `medium` | Use temporary folders and `git` or `openspec` subprocesses. | 10 s per test |
| `large` | Not allowed. The owner decided on 2026-11-16 that this repository has no large tests and no slow lane, so a new large test is refused. | none |

A file of either size has a budget of 60 s. This per-file budget is an addition
of this repository to the contract, which sets per-test and lane budgets only.
The change lane is the wall-clock
total of one entry point's runs (one `./osgk-test` tier, or the full
pre-integration run). It has a budget of 120 s and a timeout of 240 s. The fast
tier (`./osgk-test` without arguments) has its own lane budget of 15 s and a timeout of
30 s, so fast feedback stays fast as the integration tier grows. A file's time
is the sum of its top-level test durations (module load time is not counted).

### Budget and timeout

Budgets are judged on the reference machine, this 4-CPU VPS (see
[Measurements, 2026-11](#measurements-2026-11)). The timeout, twice the budget,
is the only thing that fails a run. The runner checks each test, file and lane
against its timeout from the recorded times after the run: a test over 2 s
(small) or 20 s (medium), a file over twice its limit, or a lane over its
timeout (240 s, or 30 s for the fast tier). A time over budget but within the
timeout is printed and does not fail.

Node's `--test-timeout` bounds each whole file, not each test. The runner sets
it for each size group to the largest file timeout in the group (twice the file
limit, 120 s by default), capped at the lane timeout, and Node stops a file that
runs past it. A hung test therefore runs until that group timeout before it is
stopped, and a file whose own limit is below the group's is failed and named
after the run, not stopped at its own timeout. A file that Node stops appears as a failed entry named after the file path, judged against the per-test timeout, and the file's own line can be within its limit; the name of the cancelled test is in Node's spec output and the full log. The lane line reads
`lane: N s of 120 s budget, 240 s timeout` (`of 15 s budget, 30 s timeout` for the
fast tier), with `(over budget)` or `(over timeout)` added when it applies. If a run fails because the host was
busy, the message names the test or file and its limit.

### Entry rule and the limits list

New and changed tests get these limits at once. An existing file that goes over
a default, or breaks a static rule, may have an entry in `TEST_LIMITS` in the
same inventory: a measured `fileSeconds` limit, an `exempt` list of rule names
(`clone`, `nested-runner`, `small-spawn`) with a `reason`, or both. An
exemption must give a non-empty reason saying why the exempted pattern is the
behaviour under test; the static check refuses one without it, and adding or
changing a reason is not a widening. The static check fails when,
compared with the merge base of the default branch, an entry is added (a renamed
file counts as added), a `fileSeconds` value is raised or an exemption is
widened. Entries can only be lowered or removed. The first change that
introduced `TEST_LIMITS` was accepted because the merge base had no list; after
that the base always has one. The current entries and their reasons are in
`TEST_LIMITS` in `scripts/test-inventory.mjs`.

The check reads the base's `TEST_LIMITS` as text and evaluates only that
literal, so the rest of `scripts/test-inventory.mjs` may import anything.
`TEST_LIMITS` itself must stay a plain object literal (optionally inside
`Object.freeze`); anything else makes the base unresolved.

A `ratchet` failure has no override. Fix the test so the entry or raise is not
needed. Otherwise the route is the contract's: an explicit owner-approved
planning decision that records the reason and the measurement. The static check
cannot see that approval and still fails such a change, so the plan must say
how that failure is handled.

### Lowest supported runtime

The contract asks for the change lane to run on the lowest runtime version the
project supports. This repository does not meet that yet. The Kit supports
Node.js 20 or newer (`.openspec-kit/README.md`), but the runner starts tests
with the invoking Node (`process.execPath`; v22.23.3 on the reference machine at
the 2026-11 measurements), and nothing runs the lane on Node 20. Fixing this is
not part of the change that added the contract; it is a later roadmap decision.

### Static check

`node scripts/test-rules.mjs --check` runs the static check by itself; both
entry points run it before any test and stop with a non-zero exit when it fails.
It reports:

- `no-size`, `large-size`, `stale-size`: a file has no size, has a size other
  than `small` or `medium`, or a size entry names a missing file.
- `small-spawn`: a small file imports `child_process` or the Git isolation
  helper.
- `nested-runner`: a test file passes `--test` as a process argument or imports
  `run` (alone or beside a default import) from `node:test`, which would run the test runner inside a test.
- `clone`: a test file runs `git clone`.
- `stale-limit`: a `TEST_LIMITS` entry names a missing file.
- `exempt-no-reason`: a `TEST_LIMITS` entry exempts a rule and gives no
  non-empty `reason`.
- `ratchet`: a limit or exemption was added or raised, as above. See the entry
  rule for what to do about it.
- `ratchet-base-unresolved`: the merge base could not be read. The
  pre-integration check fails closed on it; `./osgk-test` prints a warning and
  still runs the other rules and the tests, so a missing remote does not stop
  the everyday loop.

The check reads file text, so it does not see spawning that happens only inside
kit modules a test imports. The small-test timeout catches the cost of that.
Write tests so that the check does not need to: if a test needs a process, give
the file the `medium` size.

### How the entry points run

`./osgk-test` and `scripts/pre-integration-check.mjs` both call the runner in
[`scripts/test-rules.mjs`](../scripts/test-rules.mjs). It refuses (names, and
runs nothing) any selected file without a size, runs one `node --test` per
size with that group's file timeout, and prints each file's time against its limit and
the lane line. Every file of the selected tier or suite runs; no file is skipped
except by the pre-integration check's documented skip mode.

After the lane line the runner prints one line per failing test, such as
`test-rules: failed: tests/a.test.mjs: "test name"`, and one for any size group
that exits non-zero without a failing test, such as
`test-rules: failed: medium run exited with status 1; no failing test was reported`.
The runner's last line is `test-rules: full output: <directory>`, a directory under the
system temporary directory (`osgk-test-logs/`) holding `small.log` and
`medium.log` with each run's full output, including every failure's error
details. Open that log for the details. The newest 20 run directories are kept
and older ones are removed. No log is created when the static check fails or a
file has no size, because no tests run.

### One test run at a time per host

Heavy runs hold one host-wide lock, `/tmp/host-test.lock`, for the whole run:
`./osgk-test --integration`, the pre-integration check and the practice
archive do not overlap on this host when run from checkouts that include this
runner. The fast tier (`./osgk-test`) does not take the lock and never waits
behind a heavy run. Other projects and older checkouts are not coordinated
unless they follow the shared rule in the Kit's
[Share the host test lock](../.openspec-kit/standards/testing-and-evidence.md#share-the-host-test-lock).
Each OSGK heavy run is one test group in that rule's sense: one `runTests`
call (which itself starts a `node --test` process per size). Its limits are
these: the 240 s lane timeout fails the run after it ends but does not stop
it; each `node --test` process is stopped by its per-file timeout; and the
pre-integration check is also stopped by its 600 s check timeout, which excludes
time spent waiting for the lock. The lock is taken after the static check and
size refusal, before the lane timer starts, so waiting does not count toward
lane time.

- **Holder note:** the holder writes `/tmp/host-test.lock.note` (checkout,
  branch, start time). A run that finds the lock busy prints
  `waiting for the host test lock held by <checkout> (<branch>) since <time>`
  (or `held by an unknown run` when there is no readable note), waits, and then
  prints `waited N s for the host test lock`.
- **Holder process:** a separate `flock` process holds the lock, so test
  children never inherit it. It is released when the run ends or dies,
  including by SIGKILL.
- **Marker:** a run that holds the lock sets `OSGK_HOST_TEST_LOCK=held` for its
  children. A nested run that sees it does not wait again. Tests of the lock
  remove the marker from their environment.
- **Warnings:** where `flock` is missing (for example Windows) the run prints
  `flock not found; running without the host test lock` and runs without
  coordination. If the lock cannot be taken for another reason it prints
  `the host test lock could not be taken (<reason>); running without it`.
- **Holder line limits:** for a run started with `--ref` (such as the
  pre-integration check), the note shows the temporary worktree path and `HEAD`
  rather than the original checkout and branch.
- **Timeout:** the wait does not count against the 600 s integration-check
  timeout. The runner reports its waits through the file named in
  `OSGK_LOCK_WAIT_FILE`, which the check helper reads when its timer fires (a
  wait still in progress is recorded as `waiting-since`). Tests of the lock
  remove this variable from their environment.

This is a stopgap until roadmap Item 5b. It adds no queue order, position,
estimate or status command.

### CI on GitHub Actions

`.github/workflows/tests.yml` runs on each push to `main` and on manual
`workflow_dispatch`. On a GitHub-hosted `ubuntu-latest` runner with Node 22 and
OpenSpec 1.14.1 it logs `nproc`, memory and the Node and OpenSpec versions,
then runs `./osgk-test` and `./osgk-test --integration`. The runner's test logs
(`/tmp/osgk-test-logs/`) are uploaded as the `osgk-test-logs` artifact whether
the run passes or fails, and are kept for 14 days.

The workflow reports only. It is not a required check, and no lifecycle step
reads its result: Change Complete and the pre-integration check decide from
local results. Whether lifecycle should use CI results is roadmap Item 5b. The
job has a 15-minute timeout, read-only permissions and no secrets, and a newer
run of the same ref cancels an older one.

Hosted runs print `ratchet-base-unresolved` and do not check the limits
ratchet: the checkout has no `origin/HEAD`, and on `main` the base would be the
commit itself. Local runs and the pre-integration check still enforce it.

Hosted measurement (2026-11-17): on a 2-CPU, 7.9 GiB runner the fast tier took
3.9 s and the change lane 204.4 s, over its 120 s budget and under its 240 s
timeout. Details: the change's `evidence/ci-run.md`.

### Audit, 2026-11

The `audit-tests` change checked all 23 files then in the suite against these rules, their
size and their entry points, at commit `bd0303c5c`: 14 were compliant and 9 were
fixed. Three files
(`external-advisory-publication`, `governed-workspace`, `osgk-release-bundle`)
used `git clone` only to build a fixture; each now builds it with `git init`,
`fetch` or `push`, and its exemption is gone. `pi-trust` and `integration-check`
were in neither `./osgk-test` tier and now run in the fast and integration
tiers. Four files without a group row gained one (`frame-cli-mode`,
`governance-fact-catalog`, `line-endings`, `local-residue`). The one permanent
exemption is `integration-check`, whose clone is the behaviour under test. The per-file table is in that change's `evidence.md`,
which moves to the archive with the change; this document does not copy it.

### Measurements, 2026-11

On 2026-11-15, on this VPS (4 CPUs, Node v22.23.3), with the 9 files then paused
excluded, the 22 files then present took about 28 s when each ran
alone, and the 23 files of the enforced lane run (`tests/test-rules.test.mjs`
added) about 12 s, with Node start-up included. The slowest single
test took 5.3 s. No file was near its 60 s budget, so the limits list has
no time limits. The 2026-11-12 rise to 520 s was mostly the paused files. The
per-test times of the four that came back first are in the `fix-archive-integration-tests`
change's `evidence/profile.md`, those of the next three (`osgk-updater`, `openspec-preflight`,
`session-handoff`) in the `fix-updater-preflight-handoff-tests` change's `evidence/profile.md`,
and those of the last two (`agent-action-runtime`, `pi-extension`) in the
`fix-runtime-extension-tests-remove-pause` change's `evidence/profile.md` and `evidence/timings.md`.
Still unknown is the per-file
split of the 175 s figure from 2026-11-02. The per-file tables and raw output
are in the `test-rules` change's `evidence.md` and `evidence/measurement/`,
which move with the change when it is archived.

## Test-run budget (interim guardrails)

These limits hold until the v2 kit's test framework replaces them. A plan or
session may exceed one only with the owner's yes, naming the limit.

1. **Targeted runs only.** Each task names the checkers or groups that cover
   its files, and runs those once after its edit. A failure is fixed, then
   only those checkers are rerun. Never rerun a failure to see if it passes.
   No plan or session requires a full run of every checker.
2. **Time limit per run.** A single test command runs for at most 10
   minutes. A command that would take longer is split, or narrowed to the
   groups that cover the change.
3. **Time limit per execution session.** When an Execute session's test time
   adds up to 45 minutes, it stops starting new runs, checkpoints and
   escalates to Plan Review with what it has measured.
4. **A run budget in every plan.** The plan's tasks file states the targeted
   checkers per task group and an estimated total test time. An estimate
   over 30 minutes needs the owner's yes.
5. **No multiplying proof rules.** A plan may not require "best of N",
   repeated passes per host, serial one-at-a-time sweeps or before-and-after
   timing of many units. Plan Review flags any such rule as a finding.
6. **Timing work is opt-in.** Speed measurements happen only in a change
   whose outcome is speed, and use one timed run per unit.

These rules cover the development loop. The kit's own pre-integration check
at completion is unchanged.

## Pre-integration check selection

[`scripts/pre-integration-check.mjs`](../scripts/pre-integration-check.mjs) owns the skip list and the tests that still run when the suite is skipped. When every changed path, compared with the default branch's merge base, is in the skip list, it runs only those tests and the generated-catalog check; otherwise it runs the full suite. Any uncertainty (an unresolved default branch, a failed git step, an empty diff, a changed `model-roles.yaml`) also runs the full suite. The script prints the chosen mode and ends with a `mode=… base=…` summary line.

A test that reads a skip-list folder from the real repository, rather than a temporary fixture, must be added to the script's skip-mode tests, or the folder removed from its skip list. Otherwise a change to that folder would skip the test.

## Git fixtures

A test file that runs git imports `./support/git-isolation.mjs` as its first import, and `osgk-test` preloads it. The helper removes inherited repository-location variables such as `GIT_DIR` and gives git a temporary global fixture identity. Without it, a fixture's `git init` can reinitialise a real repository named by an inherited `GIT_DIR`, and a later `git config` or commit then writes into that repository. Never write identity with `git config user.*`; rely on the helper's identity, or pass `-c user.name=… -c user.email=…` for one command. `tests/git-isolation.test.mjs` checks both rules. Its scan sees only direct git spawns, so a file that runs git only through kit modules relies on the `osgk-test` preload.

`tests/support/git-template.mjs` builds a bare remote, a base commit and a working repository once per test process and gives each test a copy (`gitFixture(t)`), with the remote URL and its `insteadOf` section rewritten to the copy's own remote. It is used by six test files, through two support fixtures: `tests/support/default-branch-fixture.mjs` serves `tests/default-branch-integration.test.mjs`, `-lineage` and `-removal`, and `tests/support/branch-cleanup-fixture.mjs` serves `tests/branch-cleanup.test.mjs`, `-families` and `-removal`. The template has no linked worktrees and is built without cloning; a test that needs a second checkout of the remote uses `checkout()` (`init` plus `fetch`). It also writes the `git` stand-in the commands under test find on `PATH`: a shell script, not a Node script, because those commands run Git dozens of times per call and a Node start for each dominated both files (`openspec/changes/archive/2026-11-16-fix-archive-integration-tests/evidence/profile.md`). `tests/osgk-updater.test.mjs` uses only that stand-in (`writeGitStandIn`), for the same reason, and builds its own bounded projects.

## Temporary folders

A test removes every temporary folder, worktree and process it creates, including when it fails. The Kit's
[testing standard](../.openspec-kit/standards/testing-and-evidence.md#fixtures) states the rule; this section
holds this repository's apparatus.

- **Make folders with the helper.** [`tests/support/temp-dir.mjs`](../tests/support/temp-dir.mjs) has two functions.
  `tempDir(t, prefix)` makes a folder in the system temporary folder and removes it when the test `t` ends, even if
  the test fails. `fileTempDir(prefix)` is for a folder made outside any test, such as module-level setup; it is
  removed when the process exits. Do not make folders with a file-level `after()` hook: on Node 22 such a hook ran
  before the file's tests, so it removed nothing.
- **Remove a retained recovery worktree.** A failed merge keeps its `osgk-integrate-*` recovery worktree on purpose.
  A test that asserts on one calls `removeRecoveryWorktree(t, repository, worktree)` from
  `tests/support/default-branch-fixture.mjs`, which removes the worktree and its parent folder after the test.
- **Each run has its own folder.** `runTests` in [`scripts/test-rules.mjs`](../scripts/test-rules.mjs) creates an
  `osgk-test-run-*` folder, gives it to every test process as `TMPDIR`, `TMP` and `TEMP`, and removes it at the end,
  even if a test process was killed. The timing folder and the run logs (`osgk-test-logs`) stay outside it.
- **The guard.** After the tests, the runner lists that folder. If any `osgk-*` entry is left, the run fails and prints
  `test-rules: temporary entries left by tests: <names>`. The guard ignores `osgk-test-logs`, the runner's own log folder, which a test that runs the runner in process
  makes inside the run folder. The guard proves only `osgk-*` entries: other prefixes are
  removed with the run folder but not checked. `leftoverTempEntries` in `scripts/test-rules.mjs` holds the decision
  and `tests/test-rules.test.mjs` tests it.

## Direct integration and cleanup

The shared command tests protect exact approved inputs, non-force publication,
checkout preservation (including invocation from a linked source), merged-default
history attribution, independent updater approval scope and conservative removal.
Native evidence, canonical cross-worktree identity and explicit local-only default
are production inputs, not test-only safety booleans. Use disposable
Git repositories and a local bare remote for actual ref and worktree effects;
replace only external policy observations at the existing process boundary.
Run this group when CLI, Git integration, cleanup or caller contracts change.
Its tests are split across those six files (three for each of the two command groups). They were split when the runner's timeout still stopped a whole file at 2 s or 20 s, and need not be merged back; their fixtures are copies of the Git template above; the `git`, `gh` and `paseo`
stand-ins are shell scripts. It does not prove live GitHub policy, arbitrary owner assertions, external
filesystem non-use or native Windows behavior. Consolidate fixtures when a
smaller production boundary proves the same risk.

## Current integration groups

| Group | Purpose and credible risk | Apparatus and total burden | Trigger, limitation, and reconsideration |
| --- | --- | --- | --- |
| `agent-action-runtime` | Twelve `agent-action-runtime*` files share this group (`agent-action-runtime`, `-bash`, `-bash-interruption`, `-bash-settings`, `-bash-turns`, `-compaction`, `-confirmation`, `-failures`, `-history`, `-overflow`, `-routing`, `-targets`), split by claim so each runs alone in about 7-10 s; they were split when the runner's timeout still stopped a whole medium file at 20 s, and need not be merged back. Protect single executable route/projection source, minimal actions, collector reuse/explicit selected-source rechecks, checked-out-only inventory and local/global archive limits, strict non-null four-mode inputs, native typed transport, current-branch history, fresh context, finite verifier causes, source/loaded-definition mismatch, seconds-based interruption reporting, truthful failures and pure inspection. Protect configured Bash selection, actual trust, readable absence, invalid-path and settings-load refusal, recovery, correlation, runtime guard and cleanup. | One disposable Git fixture per file (built by `tests/support/native-fixture.mjs`, so each file runs alone and in parallel with the others) plus Pi public Bash/SessionManager, isolated agent directory and global/project settings, distinct executable paths, synthetic native results and failure injection; no model or new fixture framework. Cases that differ only in the command or the injected fault share one real `confirm-frame` prelude (`sharedPrelude`): the first case keeps the live adapter and later cases reopen a copy of its session file. | Run for action/source/adapter/history/result and Bash registration/settings/trust/native boundary changes. Abort/timeout controls run on Linux and Windows Git Bash; executable-symlink cases remain skipped where Windows privileges are unqualified. SDK fixtures do not prove authentic approval, ordinary Paseo loading/trust, arbitrary parent-manager parity or Windows execution with Bash absent from PATH; Linux results alone cannot close those claims. Qualify the actual persisted source, directory and trust separately. Reconsider composition when public Pi APIs expose effective parent settings. No state/note/reset/snapshot, OSGK quota/expiry or cleanup subsystem remains. |
| `guidance-evaluation-harness` | Protect the accepted evaluation matrix, provenance, aggregation, adapter arguments, and golden evaluator results. | Registered JSON, temporary projections, subprocess adapters, and golden outputs. Maintenance is material. | Run for evaluation, adapter, aggregation, or release changes. Retire with the capability or when a smaller production boundary covers the calculations. |
| `openspec-feature-policy` | Protect `skip_specs`, conflicts, nested tasks, and scenario preservation against supported OpenSpec. | Short-lived isolated OpenSpec repositories and the real runtime. Repository shape and setup are necessary. | Run for OpenSpec policy, preflight, runtime, or release changes. Keep outside ordinary fast verification; narrow if OpenSpec exposes a smaller stable policy API. |
| `openspec-archive-transaction` | Protect synchronization, warnings, collisions, rollback, partial-state recovery, and cross-device failure. | Bounded temporary repositories and the real transaction. Filesystem state is necessary; setup and diagnosis are material. | Run for archive, OpenSpec, transaction, or release changes. Narrow only if upstream supplies equivalent transactional proof. |
| `openspec-archive-rehearsal` | Detect full prospective integration whitespace before archive; protect exact captured-evidence bytes, bounded spec-EOF correction and terminal blank lines in change Markdown, strict validation and conflict stops. Detect post-archive spec divergence and verify restoration from committed inputs; classify conflicts as eligible whitespace, generated output or judgment without repository writes. | Small temporary Git repositories and the real pinned runtime exercise archive moves, attributes, merge trees, object quarantine, digest comparison and rehearsal/export from a commit; runtime startup makes this an integration check. | Run for rehearsal, archive, Completion or Plan Review changes. The tests are spread over thirteen `openspec-archive-rehearsal*` files, split when the runner's timeout still stopped a whole file at 2 s or 20 s (they need not be merged back); the files share `tests/support/rehearsal-fixture.mjs`. `openspec-archive-rehearsal-reuse` protects the saved checked-tree listing and the rule that only a change's archived evidence may differ before a practice pass is reused. A declared check that clones the checked worktree is protected by `integration-check`, which the rehearsal passes the same ref and tree. It proves classification mechanics, not agent judgment. It cannot certify later unseen completion edits; recheck the actual final tree. Narrow or retire the fixture if upstream offers a faithful dry-run archive. |
| `openspec-runtime` | Protect exact metadata/receipt identity, LF hash inputs, contained CLI paths, native Windows store ACL refusal and explicit Node argv/cwd/status/abort. | Small temporary metadata/transport fixtures plus scratch-only native Windows ACL operations; no npm or model. Windows needs the declared PowerShell ACL host prerequisite. These real host/process checks belong in integration, not ordinary fast feedback. Real-package setup and native SDK/installer behavior are separate delivery evidence. | Run for resolver/descriptor/runner/privacy changes; narrow duplicated identity controls when covered at admission. Windows file-symlink controls still need privileges and remain explicit skips; native junction checks cover directory escapes without enabling privileges. Fixture success does not prove fresh loading or complete installation. |
| `openspec-preflight` | Protect runtime identity, Doctor and structured contracts, Windows launchers, ambiguity handling, Paseo applicability and the admitted-placement gate, and fail-closed diagnosis. | Many subprocess and temporary-project cases, including temporary Git worktrees and a fake `paseo`; the fake `openspec` is a shell script off Windows (a Node script there), because a Node start for each probe had dominated the file; setup and execution are still a major suite cost. | Run for runtime, preflight, platform, launcher, Paseo applicability, or release changes. Reconsider the Paseo cases if the placement check moves to a smaller shared boundary. Narrow if OpenSpec provides a smaller stable admission API. |
| `pi-extension` | Four files (`pi-extension`, `-delivery`, `-recovery`, `-restoration`) share this group, split when the runner's timeout still stopped a whole file at 2 s or 20 s; they need not be merged back. Protect Bash-only registration, progress guidance, bundled entry/source identity, minimum stable version, consumer integrity, portable read-only preflight and bounded legacy inventory. Governance delivery is also exercised by the native action-runtime files; the two Governance-delivery tests in `pi-extension-delivery` (source edits within a turn, refusal orders) and the action-runtime tests on reset and candidate-source binding share machinery but prove different claims, so both stay. | Native dependency aliases and bounded temporary consumer-state roots, with the Pi SDK loader, harness and recovery fixture in `tests/support/pi-extension-fixture.mjs`; no live model or network installer. | Run for Pi extension, source guard, compatibility or release changes. Fixtures do not prove ordinary discovery, project trust, live host loading or model compliance; reconsider when Pi exposes a smaller stable conformance boundary. |
| `osgk-updater` | Protect acquisition, manifest safety, verified-default installation/upgrade, topic exclusion, one pre-write approval, shared integration/creator release, user-content preservation, collision refusal, incoming runtime preflight and isolated recovery. | Temporary targets, bundles, archives and bounded Git projects (built with `git init` and a remote, no clone, and a shell `git` stand-in from the Git template support file) for committed-base/incoming-entry overlap, ignored destinations, unsafe parents and owner settings. Callback fixtures do not prove actual incoming-package initialization. Ignored-entry checks inspect the prepared commit and integrated state, not only temporary files. Repository shape is required; setup and diagnosis are material. | Run for installer, updater, predecessor, platform, or release changes. Consolidate when supported predecessor and platform paths shrink. |
| `osgk-release-bundle` | Protect predecessor identities, bundle contents, publication stops, tag selection, launchers, Pi release binding, and GNU/BSD tar argument selection. | One disposable committed candidate snapshot (a fresh repository sharing the source's objects read-only; no clone and no source write); a separate bare-remote fixture built by `git init --bare` and `push`; and temporary bundles; same-source entry/source/shared-helper digests, missing resources and independent-pin removal. Two native builds check identical gzip bytes and archive uid/gid/UTC epoch timestamps. Flavor-selection cases cover GNU, BSD and unknown implementations; native execution qualifies only the installed tar, not both flavors. Packaging and identity diagnosis are material; no immutable publication claim. | Run for payload, packaging, predecessor, publication, Pi binding, or release changes. Reconsider if packaging gains a smaller accepted boundary. |
| `integration-check` | Protect the declared pre-integration check: declaration validation, pass/fail/start-failure and `timed-out` results (the timeout extended by the lock-wait file, with `lockWaitSeconds` recorded), capped clean output, dirty-checkout refusal, `--ref` detached-worktree runs, tree matching, practice-pass reuse and each reason it falls back, and that a local clone of the checked tree works (the permanent `clone` exemption). | Temporary Git repositories with detached worktrees, a throwaway merge-tree commit and one local clone. | Run for `integration-check`, declaration or evidence-tree-matching changes. It proves local Git behaviour, not a hosted runner or platform differences. Reconsider the clone case if the check stops depending on a clone of the tree. |

The Governance runtime tests prove finite action routing, source assembly,
four-mode result contracts and bounded native entry/context behavior. They
separate current semantic validation from recording availability and instruction
delivery from agent compliance. Historical state/note/generation/reset/snapshot
cases are superseded. Authentic authority handling and the ordinary Pi/Paseo
route remain separately qualified claims.

Catalog inspection is tested as pure source inspection. Read observations and write-effect outcomes are distinct; typed failures select no recovery action. Legacy/null-entry execution and A–E profiles are retired. Exact text comparison may prove delivery of a chosen source, but ordinary wording presence does not prove semantic comprehension or governed behavior.

Inspect complete outputs for semantic sufficiency and harmful duplication. Use only the residual real-agent observations needed to show recognition of changed boundaries. Do not run a broad adherence benchmark or a live-rule hot-reload matrix for this correction.

### Confirmation continuity correction

The runtime group reuses real native Bash/SessionManager fixtures for the pre-serving attempt boundary, obscured completion, standalone/unchanged `tee`, literal arguments, multiple/incomplete attempts, parser refusal with hidden exit status, ordinary-error continuity and surviving uncertainty across reopen. Run these cases for dispatcher/writer/adapter/error/reopen changes. Native-bound ingress without private attempt admission is refused before serving, while truly unbound manual CLI remains supported. Transport-shaped ordinary stdout cannot certify an invocation; retained/reopened history and admitted positive cases cover this boundary. Temporary per-call evidence is cleaned by the wrapper; no model or new harness is used. The repository-shaped fixture remains necessary for actual source/session/CLI correlation; narrow it if an equivalent smaller native boundary becomes available.

Overflow regressions use the same native fixture with filesystem faults installed before extension import (including synchronized Node builtin exports). A completed private confirmation must survive unreadable Pi stdout; incomplete attempts and failed private-directory discovery must leave uncertainty across reopen. Ordinary large output/errors stay native, and private temporary directories must be removed. The discovery fault is injected once so cleanup can be checked independently. These cases add no production test hook or live model call; rerun them for output/transport/discovery-order changes.

Within-turn continuation regressions use the existing real Pi SDK synthetic-stream fixture: one complete procedure accompanies the human input, tool-follow-up requests receive only one compact qualified mode/frame reminder, and no second preparation/action/receipt occurs. The passive Markdown source is fingerprint-bound; fixtures check fields, root links and safe source parsing. The native edit fixture changes candidate reminder/notice source through the registered tool, performs more work, and verifies retention of the delivered source-bound frame/guidance without another owner message or source-drift failure. Further invalid/missing candidate instructions must not replace that snapshot; conditional guidance still requires qualification of unexpected/unattributed edits. Ordinary/steering input tests qualify current source at adoption. State changes and actual native/kernel/receipt failures still replace or invalidate context. Compare reminder and full-body bytes descriptively only. These synthetic fixtures do not prove exclusive edit attribution, model judgment/compliance, provider acceptance, hot reload or cost savings, and authorize no live retry.

Changed Continue instruction fixtures require the existing actual-render owner review first. Runtime passes and generated-source inspection do not prove no redundant model-issued confirmation, no informational switch, provider acceptance or disk durability. One later frozen separately qualified uncoached observation owns the bounded behavioral claim; no automatic retry or broad comparison is added.

## Live agent-behaviour checks

Use the [shared live-behaviour rule](../.openspec-kit/standards/testing-and-evidence.md#check-agent-behaviour-live)
when changing instructions or documentation that could influence agent
behaviour. That section owns claims, realism,
prompts, verdicts, run counts and recovery. Approval of a governed plan's effect
envelope supplies dispatch permission for its live behaviour checks. The
Oversight boundaries below continue to govern other real-agent probes.

### Prepare the scratch and preflight

This repository uses `scripts/live-check-setup.mjs` for Linux-only setup and
preflight, not for running or judging scenarios. It exists because earlier
hand-built checks repeatedly failed on origin qualification, trust, missing
premises, stubs, authority, model availability, cwd and hidden-test leakage.
Retire it if a Kit runner replaces this work.

1. Confirm the delivered commit, fixture, dropped outcome sources, hidden-test
   phrases and approved effect envelope before setup. The helper creates a
   `mktemp -d /tmp/osgk-live-XXXXXX` root containing the scratch repository,
   local bare push remote and auxiliary stubs/logs.
2. Invoke the helper with the exact delivered commit and fixture. Repeat
   `--drop` for this change's plan and any archived source that reveals the
   expected outcome; repeat `--forbid` for scenario IDs and outcome phrases:

   ```sh
   node scripts/live-check-setup.mjs --commit <sha> --fixture <dir-or-patch> \
     --drop openspec/changes/<delivering-change> --forbid '<outcome phrase>' --json
   ```

   `--model <provider/model>` and `--thinking <level>` override the merged
   `live-check` role when the plan or owner authorizes that pair. Otherwise
   the helper reads the managed defaults and project overrides through
   `profiles.mjs`. `--help` lists inputs.
3. Require the fixture gates and SETUP-OK preflight to pass. Fetch identity
   stays canonical; pushes go only to the scratch bare remote. The normal
   project Pi extension must load: never use `--no-extensions`. Trust must
   come from the owner's existing `/tmp` entry; never write `trust.json`.
   The helper checks that its hash is unchanged.
4. Source the reported `aux/env.sh`, work in the reported repository, and
   start one Pi print-mode session per approved scenario on the exact model
   and thinking level. Keep launcher stubs active. Use the real workflow entry
   and owner authority; the agent establishes Governance normally.
5. Write the [compact per-run record](../.openspec-kit/standards/testing-and-evidence.md#verdicts)
   into the owning change's `evidence.md`, assess the verdict under the shared rule, then run
   `node scripts/live-check-setup.mjs --cleanup <ROOT>`. Verify cleanup and the
   unchanged trust hash.

SETUP-OK proves setup only, not agent behaviour. Keep failed and invalid runs;
never treat SETUP-OK as proof of a claim. Its real use is its check: do not add
a separate inventory group for a script whose work is these setup steps.
Reconsider that choice if it grows logic beyond setup and preflight.

### Agent-facing surfaces here

These are the repository's [agent-facing surfaces](../.openspec-kit/standards/testing-and-evidence.md#check-agent-behaviour-live), as the shared rule defines the term.

Consider the affected behaviour when editing:

- this guide;
- `AGENTS.md` and its managed-block template;
- `.agents/skills/osgk-*/`;
- `.openspec-kit/standards/` and `.openspec-kit/templates/`;
- `.openspec-kit/docs/` pages agents follow;
- Governance messages and action instructions emitted by `.openspec-kit/bin/`
  and `.pi/extensions/osgk.ts`; and
- session-handoff packet text.

## Oversight boundaries

For live agent-behaviour checks, use the [live-check section above](#live-agent-behaviour-checks); this section covers other real-agent probes.

Task 25's four-turn real-agent observation is reviewed in the
[direct evidence record](../openspec/changes/archive/2026-10-10-confirm-governed-frame/evidence/task25-direct-review.md).
The `evaluation/confirm-governed-frame/` observations that record cites were
removed from the working tree and remain in git history at commit `a16deeb5`.
The retired conformance checker, fixture, runner, protocol, and golden-log
tests are not a current test group. Focused runtime and public CLI tests still
protect mechanical contracts; the governed reviewer and later independent
Change Review assess the agent's target and authority decisions. The separate
`confirm-frame-eval` group remains for the historical paired comparison and
its later pre-default gate.

The corrected proof uses one bounded integrated actual Pi/Paseo journey and
uncovered critical residual claims. The predecessor A/B/C protocols remain
historical. Do not revive them or the Codex paired runner as current obligations.
Qualify the ordinary route and collector, then freeze candidate, prompts,
permitted effects, ceilings and verified stop before separately authorized
dispatch. Fixture output is not approval or restoration evidence.

Prepare each separately authorized observation with exact source/prompts,
subject-visible effect boundaries, runtime, sufficient ceilings, stop and capture.
Reuse qualified hard-watchdog cancellation/terminal/cleanup evidence when its
relevant mechanism is unchanged; requalify only a changed mechanism. Preparing
a protocol grants no live-run permission, and result-driven replacement runs
remain prohibited.

Small probes retain prompts, relevant visible calls/results, final response,
runtime/session facts, relevant Git/state before/after, elapsed time, tokens and
named-claim assessment. Complete sanitized JSONL, source ordinals, paired calls,
projection manifest, hashes, gzip reconstruction and controller trace are required
for the final integration smoke, disputed results, or material failures where
that detail affects the decision. Full capture is not routine small-probe setup.
Record semantic, protocol, permission/effect, capture and resource outcomes
separately. Mechanics or delivered prose do not prove agent judgment, reliability,
causal speed/token improvement or Human Acceptance. Preserve historical failures
and changed-assumption limits; stop and simplify if proof becomes its own workstream.

These groups are current rationale units, not permanent entitlements. Review
total lifecycle cost when scope or apparatus materially grows. Remove,
consolidate, re-tier, or narrow a group when its distinct protection no longer
earns that cost. Preserve faithful safety, installation, upgrade, recovery,
integration, platform, and release protection even when it is expensive.

Change-local evidence records what was observed and decided at delivery time.
This guide records current rationale. The executable inventory determines what
runs in each tier.

## Agent session evidence transport

For an authorized sanitized agent-session archive, publish the primary record
as UTF-8 JSONL files grouped by conversational turn. Use
[`scripts/project-sanitized-session-turns.py`](../scripts/project-sanitized-session-turns.py)
on the retained `.jsonl.gz` archive. It copies each sanitized JSONL row byte for
byte, splitting large turns into numbered parts at row boundaries so each text
file can be fetched directly from GitHub. Keep the gzip as an archival copy.

Publish the generated turn-file index and manifest with the evidence. The
manifest records every part's path, SHA-256, source-ordinal range, row count,
tool-call count, and tool-output count; it also records the complete sanitized
stream hash and verifies that the ordered text files concatenate to the exact
decompressed archive bytes. Check the existing packet's redaction and exclusion
rules before publication. A projection does not reopen a frozen source cutoff,
recover truncated tool output, or authorize a new agent run.


### Focused external-review corrections

The current runtime group checks matching resume/reload through the existing
history validator, fresh new/fork/tree contexts and preserved mismatch refusal.
It verifies declared include/reference delivery, structural-schema agreement
with runtime checks, named successful/refused location and selected-target
rechecks, and omitted duplicate native-binding facts. A disposable action YAML
edit makes branch visible while preserving the continuation route and command
source; source is restored afterward. This proves mechanical editability, not
owner comprehension. SDK captures include operate and read-only continuations.
Actual ordinary Pi/Paseo resume, trust/loading and agent decisions remain live
qualification work. The accepted same-user bash boundary is documented in the
[confirmation guide](../.openspec-kit/docs/governance-confirmation.md#same-user-security-boundary).

### Concise target discovery and actual-fact review

The runtime target-discovery fixtures protect canonical markers in the current checkout and registered worktrees that are present and belong to the same repository. They cover uncommitted targets, identity deduplication, observed local archive conflicts and incomplete-coverage refusal. Unchecked-out local branches and fetched remote-tracking refs are excluded from ordinary discovery; the fixtures verify that neither is represented as locally available or used to claim global absence. Separate selected-target cases protect before/after marker, branch, checkout and archive rechecks. A small disposable Git fixture covers these repository-level behaviors without fetching or calling a model. Run it when target collection, qualification or presentation changes.

The generated source preview is not scale proof: use the existing projection script with `--repository-facts` from committed source for exact current repository values and omitted evidence. This capture is local read-only collection plus evidence-file output, not native append, owner comprehension or burden-reduction proof. Preserve previous captures; narrow these checks if an equivalent smaller production boundary becomes available.

The identifier-only refinement also checks Bug/Feature path grouping, omission of titles/archived conflict rows, actual branch/default/detached/unknown placement, and missing-default uncertainty. Archive qualification fixtures remain unchanged. The actual-fact capture reports a matched-data character comparison and labels chars/4 as an estimated token proxy; it introduces no tokenizer or model dependency.

The existing runtime integration tests now use the real Pi SDK with a synthetic
stream function to check hook order and first-request context without a model
request. They also check request-only projection, bounded non-chat receipts, missing/failed
projection across reopen, zero native guidance-message events/history rows,
pre-model versus tool origin, explicit validated submission, healthy
continuation without retrieval, filtering old context without history edits, and
ordinary clarification answers after interruption, failed append, source drift or
rejection. Loaded policy must remain visible on continuation. The current
validated state result must also remain visible or, after a compaction summarized
it, be qualified by its single native record. All other missing, altered,
duplicate or errored state results block affected work rather than causing
another healthy instruction body.
The synthetic stream exercises two real tools across three requests and captures
one initial body followed by zero additional bodies. This is a prompt-content
observation, not a measured token or cost saving. Run these checks when changing delivery or question handling. Reuse
the existing bounded fixture; reconsider its setup if Pi exposes a smaller native
contract. Synthetic responses do not prove model judgment or cost improvement;
the historical three-arm comparison remains source-scoped; the successor B-only observation requires separate authority.

The matched parity check reuses that fixture and rewinds the same native session
to its identical baseline leaf before exercising each transport. It compares actual
CLI output with actual request-hook output for fresh establishment and all four
healthy modes. Complete command/state/action/instruction/fact/rule text and runtime
output digests match exactly. Only the exact transport label, narrowly checked
recording lines, origin/correlation identities and observation/execution times may
differ; facts including value hashes and provenance must match. Extra instructions
fail rather than disappear through normalization. Synthetic prompts and responses
are not live transcripts. The owner reviews actual live correctness transcripts,
with injected context separate, before the existing comparative evaluation starts.

The change-local private-delivery qualification applies the installed Paseo 0.8.0
Pi live/history mapper methods to that real SDK synthetic capture. A positive
control proves display:false custom messages would be rendered as assistant chat;
the private path supplies no guidance to either mapper. This is supported-host
contract proof without a model, UI automation or daemon modification, not a live
model-run acceptance claim.


The existing runtime fixture also checks preparation lifetime across multiple
requests within one user turn. A validated native establishment removes the
old private preparation, including append failure, listener failure after append
and oversize unrecorded valid results. The successor omits dynamic CGF on later requests, independently of tools; uncertain recording still establishes fresh on the next turn. The prior result covered the
post-validation stale-context gap at its original source; successor proof remains pending.
It proves deterministic delivery behavior, not that a live model will stop looping;
a replacement live run remains separately authorized and transcript-reviewed.


The predecessor compact/Resolve/full-preparation/question-consumption fixture expectations are historical only. Migrate affected assertions to the three-action, ordinary-answer and initial-only contract below while preserving parser/target/native/source/permission safeguards. No old pass certifies the successor source; ordinary prose presence is not proof of model judgment.


Local-worktree discovery extends the existing bounded runtime fixture rather than
adding a harness. It protects uncommitted active/archive markers in other registered
same-repository worktrees, NUL-safe space paths, detached branches, provenance/title
ownership, incomplete missing/unsafe sources and fail-closed selected archive checks.
Run these cases for catalog scope or placement changes; all reads are local, fixtures
are disposable, and no fetch/model/other-project-code execution occurs. Reconsider
if Git offers a smaller native inventory boundary. Source snapshots and passing
fixtures do not prove remote freshness or owner comprehension.


Compact target presentation uses the same fixture/presenter and keeps complete local
collection. Regressions cover inspected local/origin default priority, a single preferred
observed own/fallback/remote-only branch without duplicate copies, detached/unknown
placement, short known-absence notes and essential incomplete-source diagnostics.
Matched-source old/new render sizes show characters only, not model tokens or costs.


### Single-frame typed CLI successor

For Task 65/66, owner rendered-action/journey Gate 1 precedes fixture Gate 2. The current runtime suite needs migration from public --state/prepared/Resolve expectations to typed arguments, selective continuation and pure facts. No successor pass is implied by generating previews. Reuse existing bounded SDK/native fixtures for delivered-source A-to-B refusal/fresh recovery, ordinary conversational answers, argv validation and independent target qualification; do not add a new harness or infer model judgment from prose assertions. Targeted live correctness and one B-only observation remain separately authorized gates.

### Delivered-input repair qualification

The existing runtime/SDK apparatus owns the candidate's delivered-input risks:
ordinary preparation binds once; direct steering is recognized after native
persistence and after delivery retirement; identical messages and ordered batches
retain all occurrences/restrictions; new-awaiting input is not a failed prior
attempt. Clarification answers use ordinary new-input qualification and actual conversational
linkage without marker or consumption exceptions. Finalized assistant and manual
results, source drift, receipts, recording uncertainty, compaction/reopen and
canceled queues remain independently qualified.

Do not execute fixtures until the owner reviews changed source-bound renders.
Syntax-only transformation and generation do not prove loaded hooks, actual
delivery or model judgment. Preserve all 29 failed-assertion migration duties.
Paseo follow-up availability remains unqualified; no fixture, model, comparison
or activation permission follows from this guide. Reuse the current bounded
apparatus; add no controller, store or generalized input framework.


### Generated working mode guidance candidate

The authored agents-block template supplies Frame Decision Rules and Working Mode Guidance; root AGENTS.md is its identical generated effective copy, and three actions reference it. Generator checks protect input-only ownership and root parity; route and loaded-kernel fixtures read the template directly without link rebasing. Release/updater checks retain verbatim installation and consumer-root links. Qualify actual effective initial and later context, source mismatch, missing/partial loading, delivered inputs and manual recovery through the existing SDK/native apparatus after changed-render approval. Only the current mode applies. No repeated work packet is a permitted fallback for missing essential later instructions. Update affected declaration/source oracles without weakening receiving admission or informed scope approval.

### Reference-only actions and stable project policy

Source references and disk hashes do not prove actual loading. The adapter qualifies the required canonical kernel against Pi's effective system-prompt string and retains independent native/source/receipt checks without a new store, provider rewriting, per-turn policy reread or hot reload. Later request captures must qualify necessary state/conversation/workflow context too; the kernel check alone is not complete proof. Generation does not activate injection or certify model behavior. Preserve all 29 source-specific migration obligations and unchanged target/parser proof.

### Reference-only fixture migration after owner review

After approval of the current journey, the existing runtime group checks one
matching-mode reference after validation, common/matching references on Continue,
canonical Submission references and exact manual/injected parity. Procedure links
are compared after repository-root normalization. Governance actions never insert
policy bodies; generic renderer include/deduplication and invalid-anchor contracts
remain separately tested. Earlier empty-rules/inline-policy expectations above are
superseded, not weaker authority checks.

The same disposable fixture now includes AGENTS and tests canonical/generated
parity plus ambiguous markers, entry drift and symlink refusal. No new harness,
tier or inventory membership is needed. This checks a named managed-entry ownership
and navigation risk cheaply; it does not prove actual host loading or agent judgment.
Narrow these cases if the generation/entry boundary is retired or moves upstream.

### Running the native SDK fixture on Windows

Install this worktree's declared dependencies first. The existing fixture resolves
those packages from the test module, uses directory junctions on Windows, and
canonicalizes temporary Git roots with `realpath`. Its direct CLI probes use the
Node entry point; native Bash round trips still exercise the SDK tool. The
Windows per-command timeout is 30 seconds, versus 10 on other hosts; neither
is a live-model budget.

The isolated-review adapter fixture uses a one-second timeout on Windows and
100 ms on other hosts because setup includes real source-identity Git probes.
Its timeout, cancellation and late-session disposal assertions remain active;
the production review timeout is unchanged. Run this existing fixture after
adapter or bundled-source qualification changes. SDK consumer observations must
start with the process cwd matching the loader's project cwd: extension startup
qualifies the process's actual project, not merely a loader argument.

Kernel and generated-text parity ignore only CRLF versus LF. Complete content
changes still fail, and source-identity checks still hash actual bytes. The
fixture restores any generated files it temporarily edits. Windows Git marks
worktree `.git` files hidden; the negative fixture edits its existing owned file
without changing attributes or permissions.

Unsupported checks remain visible as skips: oversized shell arguments exceed
Windows's process command-line limit; POSIX `$$`/`kill(pid,0)` do not prove
Windows child termination; file-symlink refusal requires symlink privileges.
Directory-junction refusal is tested without changing machine policy. Do not
report these skips as passes or enable privileges merely to complete the suite.
SDK fixture results are not CLI trust admission, live judgment or provider acceptance.

## Final CGF single-delivery and conversational-clarification qualification

Before source Pi/Paseo qualification, follow the [source-extension dependency setup](../README.md#source-pi-extension-development). Verify normal loading separately: fixture aliases can hide missing worktree dependencies.

For native-Windows corrections, use the executable inventory's focused platform group to check CRLF instruction/kernel comparison, portable identities and correlated parser refusals. It also verifies the [repository line-ending policy](../README.md#repository-line-endings) through a fresh temporary checkout with `autocrlf=true`: LF text, CRLF batch files and preserved binary bytes. This fixture must not stage or renormalize the source worktree. A proven pre-serving refusal must preserve qualified history without a new determination; generic or uncertain failures must not. The change-local no-model SDK observation uses real CLI calls, quoted typed arguments and disk readback. Scripted assistant calls prove transport behavior, not live judgment or Paseo steering. Preserve failed apparatus observations. Obtain applicable owner authority for new live attempts; never retry them automatically.

The current qualification target is one dynamic automatic Governance projection for each eligible delivered human input, including clarification replies and supported steering. Internal model/tool requests produce no additional automatic Governance projection.

Existing SDK and native fixtures shall observe actual request-context contents, delivered native input identities, preparation records and projection receipts separately. An event-hook count is not an injection count.

Clarification is evaluated as ordinary human-input continuation. Retired terminal-marker, native question-consumption and bypass assertions are historical proof, not current acceptance requirements. Current tests still preserve source/session/worktree/ancestry validity, no repeated question after a sufficient answer, semantic validation, effect permission and recovery safety.

Qualify the changed host/context behavior through the existing bounded test apparatus. Preserve unchanged checks by exact source applicability. No new framework or blanket suite rerun is required.

After changed-render owner review and deterministic qualification, conduct separately authorized focused behavioral correctness with complete chronological native, visible and request-context evidence. Review actual results before one independently authorized B-only measurement using the frozen original five-prompt benchmark.

Whole-task efficiency includes model requests, tools, cached/uncached input, output, total native tokens, elapsed time, actual or consistently estimated cost, recoveries and semantic correctness. Instruction bytes alone are descriptive. Failed or incomplete work is not a successful efficiency result.
