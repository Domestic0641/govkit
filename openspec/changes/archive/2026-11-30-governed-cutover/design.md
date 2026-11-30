# Design: governed cutover, one clean break

See [proposal.md](proposal.md) for the outcome and scope. Facts are cited
from the [inventory](discovery/inventory.md) ("inv"), the
[approach review](discovery/approach-review.md) ("review") and the code.

## Context

- **v1 governs this change.** Its session helper always places review,
  executor and worker sessions in the change's worktree
  (`.openspec-kit/lib/session-handoff/paseo.mjs:421`). Change Complete then
  runs v1 commands from that checkout (inv E3). The branch therefore keeps
  v1 whole until Change Review accepts it.
- **v2 resolves its kit from the script's own location**
  (`openspec-kit2/bin/osgk.mjs:12`). In a change worktree it would run the
  edited copy. Only the installer, the wrapper, the extension line and
  `bin/lib/kit.mjs` carry the folder name (inv E1, C2).
- **Collisions after the rename.** v2's installer writes `.openspec-kit2/`
  and removes the destination before copying
  (`openspec-kit2/bin/install.mjs:32-33`). Once both folders are named
  `.openspec-kit/`, running it on this repository would delete the kit
  (review finding 4).
- **Retiring a spec.** OpenSpec 1.14.1 deletes a spec on archive when a
  delta removes every requirement and `.openspec.yaml` sets
  `retire_capabilities: true`. This was tested on a throwaway repository on
  2026-11-30: the archive reported "- 1" and deleted the spec. v1's archive
  rehearsal has never been run with that flag.
- **A v1 session checks its own extension file on every turn.**
  `.openspec-kit/pi/package/extensions/index.ts:20-31` runs at each
  `before_agent_start` and fails when `<cwd>/.openspec-kit/pi/package/extensions/index.ts`
  is missing. Its bash replacement also loads v1 runtime modules from the
  session's folder during the session (lines 172 to 247). So once the swap
  commit lands in the change worktree, every v1 session working there stops
  working at its next turn or command, including the planner (Plan Review
  round 1, finding 1).

### The five approach decisions ("Yes to all", owner, 2026-11-30)

The [approach review](discovery/approach-review.md) raised five decisions,
which the owner accepted together:

1. The swap is the branch's last commit, made during completion (D1).
2. The main checkout is moved forward on the owner's yes, as a separate
   step after integration (D3). Plan Review round 1 changed who runs it:
   see D3.
3. The 14 workflow specs are retired (D6).
4. v1's per-message Governance instructions and its bash replacement with
   the overlap refusal are dropped (D12).
5. A replacement for the owner's `~/.pi/agent/AGENTS.md` is drafted, and the
   owner applies it (task 6.2).

## Goals / Non-Goals

**Goals:**

- one merge to `main` carries the whole cutover;
- the way back is a revert that has been rehearsed;
- after cutover, governance can never run the edited copy.

**Non-Goals:**

- moving other projects (item H);
- a release (item V);
- Windows;
- rewriting archived changes or archived roadmap history;
- carrying v1's per-message instructions or its bash replacement (D12).

## Decisions

### D1. The swap is the branch's last commit, made by one command during completion

Change Review runs on a branch where v1 is still whole. After review accepts
the change:

1. v1's completion archives the change, which also syncs the specs and
   retires 20 capabilities by delta; the swap deletes the other 4 (D6).
2. The planner session closes before step 3, because no v1 session survives
   the swap in this worktree (Context). The completion worker reports its
   result to the owner in its own session and does not return to the
   planner.
3. On the owner's yes, the completion worker's **last act** is one command,
   `scripts/cutover-complete.mjs`. It never needs another agent turn:
   1. runs `scripts/cutover-swap.mjs --expect` (the archived change's
      `swap/expect.json`, found as `--staged` is) and commits the result as
      the completion tip, with the trailer `Cutover-swap: <output hash>`;
   2. from the main checkout (still v1), runs `./osgk integration-check run
      --ref <tip>`, then `./osgk integrate-paths`;
   3. tags the default branch's tip `v1-final` (D3, spec
      `governance-framework`);
   4. runs `./osgk integrate` with the reported paths, which publishes the
      merge, then `git push origin v1-final` for the tag;
   5. writes its JSON result (each step's status, the tip, the merge, the
      tag and any cleanup assessment) to
      `~/.local/state/osgk/cutover/<operation id>.json`, and prints it.

   It stops at the first failure and prints where it stopped and the
   manual recovery for that step. Before step 4 nothing is published, so a
   stop leaves `main` as it was. A verified publication counts as
   published even when v1's `integrate` reports `partial` (cleanup
   incomplete or the caller's state changed): the command still pushes
   `v1-final`, records the cleanup state, and `cutover-finish.mjs` proceeds
   (Change Review round 1, finding 5).
4. The worker's session ends. Its last turn is the command above.

This departs from v1's usual completion order. It is recorded as the owner's
exception (decision 1), and the single command is the owner's Plan Review
round 1 decision ("Approve", 2026-11-30).

- *Alternative:* a separate swap commit on `main` after the change. Rejected:
  it needs two reverts, and no review would read the swap (review finding 1).
- *Alternative:* the swap as an ordinary execution commit. Rejected: v1's
  review and completion would break mid-change.

### D2. The swap script is deterministic and refuses drift

`scripts/cutover-swap.mjs --staged <dir> [--expect <file>] [--write-expect <file>]`
does the following, in order:

1. removes every path that v1's `.openspec-kit/distribution.txt` lists, plus
   `osgk.cmd`, `.pi/extensions/osgk.ts`, the listed v1-only tests
   (D10), the v1-only scripts (`confirm-frame-*`,
   `replay-completion-stops.mjs`, `live-check-setup.mjs`) and the spec
   folders `openspec/specs/governed-work/`, `change-initiation/`,
   `experiment-readiness/` and
   `plan-review/` (D6);
2. runs `git mv openspec-kit2 .openspec-kit`;
3. applies the reviewed list of path substitutions (D11) to the files that
   list names;
4. copies the prepared root content from `<dir>` (D10);
5. writes the root `osgk`, `.pi/extensions/osgk-session.js` and the
   `AGENTS.md` rule block through v2's own installer functions, and adds
   v2's ignore lines.

The removal step reuses the code of the test-environment builder's tested
"Remove the Governance Kit (v1)" step (`bin/check-session.mjs:466-493`) and
does not write a second remover.

The script refuses when `.openspec-kit/` still exists after step 1 (for
example ignored v1 leftovers), naming what is left, rather than moving
`openspec-kit2/` inside it.

With `--write-expect`, the script records the hash of every input path.
Paths under `--staged` are keyed relative to that folder, so the record still
matches after the archive moves the change folder to
`openspec/changes/archive/<date>-governed-cutover/`. Any later change to an
input (a review correction, task 7.6, or the archive's spec sync) means
group 8 is rerun and `swap/expect.json` rewritten before completion. With
`--expect`, it refuses unless every input hash matches. Either way it prints
the output tree hash and the literal path list for `integrate --path`. A
whole-tree hash is not used, because archiving changes the tree after review
(review finding 7).

### D3. The cutover moment is one command in the main checkout, on the owner's yes

Integration publishes `main` but never touches the main checkout
(`.openspec-kit/lib/integrate.mjs:199-201`). After the completion command
succeeds, and on the owner's separate yes:

1. A new session started in the main checkout (helper `start --work
   --workspace <main checkout>`), or the owner in a plain shell, runs
   `scripts/cutover-finish.mjs` there as one command. The main checkout is
   still v1 when it starts. The command:
   1. refuses if any Paseo session other than its caller has its folder in
      the main checkout, or if that checkout has uncommitted changes;
   2. runs `git merge --ff-only` to the integrated `main`;
   3. removes v1's ignored leftovers (`.openspec-kit/runtime/node_modules/`,
      `.openspec-kit/.phase-session.json`);
   4. runs `./osgk agents-block check` and checks that `v1-final` exists
      locally and on the remote;
   5. appends its result to the completion command's result file.
2. The session that ran it ends. The owner opens a fresh Pi session in the
   main checkout. That session loads v2: the load itself is the Pi check.
   It records both result files in the action-framework idea's research
   report as v2's first act (D8), and the owner confirms them there.

From then on v2 governs. Sessions that stop working: every v1 session in
the change worktree from the swap commit on (the planner closes first; the
completion worker ends with its command), and every v1 session in the main
checkout from step 1.2 on. The command lists any it finds before refusing.

### D4. One wrapper and one extension file resolve the governing kit

The wrapper written by `install.mjs` becomes this sh script:

1. When `git rev-parse --git-common-dir` differs from `--git-dir` (a linked
   worktree), and the primary checkout holds a v2 kit (see below), run
   that kit's `bin/osgk.mjs`.
2. Otherwise run the kit beside the wrapper.

`osgk.mjs` prints a warning, without stopping, when the kit it runs from
belongs to a primary checkout that is not on the default branch or has
uncommitted changes under `.openspec-kit/`.

The extension file applies the same resolution at load time. It finds the
primary checkout and then imports `pi/session-store.js` from it. This is the
one piece not yet proven: today's file is a static one-line re-export.
Task 1.2 tests a real Pi load first. If Pi cannot load a resolving file, the
work stops for Change Update and is not worked around.

Step 1 applies only when the primary checkout holds a **v2 kit**
(`.openspec-kit/framework.md` and `.openspec-kit/install-manifest.txt`).
Otherwise the wrapper runs the kit beside it. Between the swap commit and
D3 the primary checkout is v1, so the swapped worktree's wrapper would run
its own kit. Nothing governed runs there in that window: the only work after
the swap is the single command in D1, which calls the main checkout's v1
`./osgk` by path.

A new check, `osgk agents-block check --entry-files`, fails on a change
branch whose rule block, `osgk` or `.pi/extensions/osgk-session.js` differs
from the default branch's. It has two cases:

- **The default branch holds no v2 kit** (no `.openspec-kit/framework.md` at
  its tip): the check reports "skipped" and why. This covers this change,
  including its swap tip, with no trailer-based rule in the product.
- **The change's completion:** v2's `change.complete` regenerates the
  three files from the branch's kit (`agents-block write` and the
  installer's entry-file writer) right after `archive-change`, before
  `links-and-integration-check`, so the checked tree and the integrated
  tree both hold them. The check accepts a tree that holds the change's
  archived folder, which the default branch lacks, and whose files equal
  that output. No integration guard exempts the three files (Change Review
  round 1, findings 3 and 4). This is how a later change that edits a rule updates the rule
  block. Task 3.2 builds both the regeneration and the check.

It runs inside this repository's integration check. The staged
`scripts/pre-integration-check.mjs` calls the kit under test by path
(`node .openspec-kit/bin/...`), never through `./osgk`.

- *Alternative:* a special wrapper only for this repository. Rejected: v2's
  install check would then see this repository as drifted (review 6c).
  Every project gets the same protection when a change upgrades its kit.

### D5. Installer and test environment after the rename

- `DIR` becomes `.openspec-kit`.
- v1 is recognised by `.openspec-kit/distribution.txt` or any
  `.agents/skills/osgk-*` folder.
- Installation refuses when the real path of `<project>/.openspec-kit` is
  the kit being copied.
- `test-env build`:
  - with a v1 source, keeps today's behaviour;
  - with a source that already holds v2, replaces the source project's
    `.openspec-kit/` with the kit under test, copied by the manifest, so the
    throwaway project tests the edited kit;
  - in both cases, never touches the source.
- `bin/lib/kit.mjs`'s search for a folder holding `.openspec-kit` (it looks
  for the v1 repository, used by `check-server.mjs` and
  `framework-server.mjs`) now finds v2 itself. Its v1-reading callers are
  either pointed at `--kit` or dropped where they only compared v1 with v2.
- `bin/lib/rehearsal.mjs:113` keys on `.openspec-kit/docs/generated/`. That
  folder doesn't exist in v2, so the rule stays and matches nothing.

### D6. Specs: retire 24 (20 by delta, 4 by the swap), rewrite 3, edit 2, add 2

- The workflows are normative in `framework.md` (capability
  `governance-framework`). A requirement-by-requirement copy would be a
  second source to keep equal; `governed-work` alone has 443 requirements.
- The REMOVED blocks are generated from the accepted specs by
  `discovery/gen-removed-deltas.mjs`, which records the counts per
  capability. The three rewritten capabilities append their hand-written
  ADDED section from `discovery/added/`.
- The change's `.openspec.yaml` sets `retire_capabilities: true`.
- `governed-work`, `change-initiation` and `plan-review` hold text outside
  any requirement block: paragraphs after a scenario, and one wrapped line
  that the parser does not attach to its requirement. OpenSpec 1.14.1
  refuses to retire such a spec, because deleting it would drop text the
  merge cannot account for. This was found by Plan Review round 1's practice
  archive, and each of the 18 capabilities was then archived alone in a
  throwaway copy: these three failed and the other 15 passed. So no delta
  is written for these three; the swap script deletes their folders. The
  lost text is v1's, and it stays readable at `v1-final`.
- Plan Review's practice archive already showed the result for the 15 then
  retired by delta. Task 1.3 repeated it in the throwaway clone used for
  task 1.4.
- Plan Review round 1 (finding 3, owner "Approve") found that several of the
  11 specs first planned as kept describe v1 behaviour that this change
  removes. `project-runtime-selection`, `private-release-acquisition` and
  `release-readiness` are retired by delta: they describe v1's runtime
  preparation, updater bundle and release. Release specs are written again
  with item V; until then no release spec exists, and this change cuts no
  release.
- Task 6.4's behaviour read then found 31 mismatches and 7 unclear readings
  in the other eight (`evidence/6-4-edited.md`, `evidence/6-4-unchanged.md`).
  The owner approved ("Approve", 2026-11-30):
  - **retire by delta** `default-branch-integration` and
    `project-integration-check` (they specify v1's `integrate`,
    `branch-cleanup` and `integration-check` interfaces; v2's commands are
    defined by its code and checks), `line-ending-tolerance` (v1's updater
    and Windows paths), and `evidence-driven-exploration` and
    `live-behaviour-checks` (they restate workflow rules that
    `framework.md` holds, which spec `governance-framework` forbids);
  - **delete at the swap** `experiment-readiness`, for the same reason. It
    holds text outside any requirement block, so the practice archive
    refused to retire it, as with the first three;
  - **edit** the two specs for this repository's test tooling, through
    `discovery/gen-edited-deltas.mjs`: `test-suite-contract` (the contract
    moves to `docs/testing.md`; large-test disposal is removed; the only kit
    check is the completion step's review of added tests against the
    declared sizes, `framework.md:972`) and `repository-test-limits` (CI
    also runs the kit's checks).
  - The other two `repository-test-limits` findings are fixed in the staged
    tooling, not the spec (task 6.5): CI runs the fast tier, the kit's
    checks, then the change lane; and the staged pre-integration check
    stops at the first failing part (a failed static check or test run
    starts nothing more), so the last 40 lines still name the failing test
    and the log path.
  - The Purpose line of `test-suite-contract` still names the Kit's testing
    standard, and a delta cannot change a Purpose. The swap rewrites that
    one line (listed in `swap/substitutions.txt`).
- The practice archive with these deltas returns 20 retirement warnings and
  no other warning (task 6.4 escalation, after correction). The owner's
  waiver covers these 20 (D6 was approved for up to 21).
- Task 6.4 is rerun on the 2 edited specs only.

### D7. The change archives the roadmaps itself (owner's waiver)

The owner waived v1's rule against roadmap bytes in a change ("I authorize
this change to edit roadmap files . As a waiver .", 2026-11-30). So:

- **In this planning checkpoint:** the nine packets are dispositioned and
  the roadmap links to them are updated (proposal, packet scan).
- **Task 7.6, after the owner approves the strategy (7.5):** the change
  moves the four roadmaps to `roadmaps/archive/2026-11-30-<name>/` (or the
  date of that task), each with its closing note from
  `strategy/closing-notes/`, and updates the links into them from files
  that stay active:
  - `action-framework`: item C7b is marked "delivered by change
    `governed-cutover` at its merge", with a pointer to the idea drafts;
  - `action-framework-conversion`: all done;
  - `owner-configured-models-toward-automated-lifecycle-handoffs`: cut;
  - `test-suite-standards`: cut.
- **At completion:** v1's roadmap step finds no active origin roadmap. Its
  origin-item status write and its after-merge Roadmap Develop step are
  skipped, recorded as covered by this waiver and by D1's exception.

**Way back.** The procedure, also written in the method page (task 3.5):

1. **Who and where:** the owner decides no-go. A session in the main
   checkout (under v2, which still governs) or the owner in a plain shell
   runs the steps.
2. **Later merges:** list every merge on `main` after the cutover merge.
   Each v2 change merged after it is reverted first, newest first, or kept
   only if it touches nothing the cutover changed. The list and the choice
   are the owner's.
3. **Revert:** `git revert -m 1 <cutover merge>` on `main`, published with a
   plain `git push` (v1's `integrate` is not available until the revert
   lands, and v2's must not publish its own removal).
4. **Main checkout:** fast-forward it, then run `./osgk runtime prepare
   --approve` (it runs `npm ci`; rehearsal 8.4) to restore v1's runtime
   that D3 deleted, and start a fresh Pi session.
5. **Host file:** if the owner applied the `~/.pi/agent/AGENTS.md` draft,
   the owner restores their earlier copy (the draft task keeps it as
   `swap/host-agents-before.md`).
6. **Left as they are:** the `v1-final` tag and the `ideas` branch. v1
   reads neither.

Task 8.4 rehearses steps 2 to 4 in the clone after running D3 there.

### D8. Strategy conversion

The drafts are written in `openspec/changes/governed-cutover/strategy/`:

- `action-framework/intent.md` and `sequence.md`, on v2's templates. The
  sequence has one item per known change; an item whose changes aren't
  known yet is one item with an open question (review finding 10), because
  `bin/lib/state.mjs:32-35` marks an item "delivered" after its first
  change.
- The O3 model choice keeps a deferred open question ("reopen when O1 and
  O2 report"), since v2 has no parked state (inv D1). At task 7.5 the owner
  moved it, with the context-compaction packet, into its own idea
  `model-and-context`.
- `guard-bulk-rewrite-commands/`, `domain-packs/` and `model-and-context/`
  each hold an intent only.
- `closing-notes/`: one note per retired roadmap and packet, naming any
  sweep candidate the owner did not accept.
- `sweep.md`: the retired-material sweep. For each candidate it gives a
  quote, the source path, the target idea and the target part.
- The roadmap history (`review.md`, owner direction and the evidence
  review) stays in the archived roadmap folder; the idea links to it.

**Review and approval.** Fable checks that every roadmap item, decision and
open question is accounted for, and confirms or drops each sweep candidate,
with results as n of m. The owner approves the drafts; this is a stop.

**Writing the records.** After cutover (D3), v2's own commands write the
approved records to the `ideas` branch, as a separate publication on the
owner's yes. The action-framework idea's research report also records the
results of the completion and cutover commands (D1, D3), which are the only
record of the steps after the change is archived.

### D9. Sessions and models

| Work | Model | Started by |
| --- | --- | --- |
| Execution | Sonnet 5.5 medium | executor role |
| Document drafts (specs-related docs; README, `docs/` and `AGENTS.md`; host-file draft; strategy drafts); each session ends with the producer's same-context rewrite of its own drafts | Opus 5.5 medium | work session per area |
| Final edit of each drafted area | Fable 5.2 low | work session; edits in place and lists meaning changes instead of making them |
| Retired-material sweep | Sonnet 5.5 medium | work session |
| Strategy review | Fable 5.2 low | work session |
| Change Review | Fable 5.2 low | change-reviewer role |
| Change Complete | Sonnet 5.5 medium | worker role |

Each paid batch is started only on the owner's yes, which states the
session count, the models and a cost cap. Plan documents skip the Fable
edit pass; the planner applies the same-context rewrite to them.

### D10. Where the post-swap content lives before the swap

The rewritten root `README.md`, `docs/`, the `AGENTS.md` introduction, CI
(`.github/workflows/tests.yml`), `osgk-test`, `package.json`,
`.osgk/integration-check.yaml`, `scripts/pre-integration-check.mjs` and the
release bundler are prepared under `openspec/changes/governed-cutover/swap/files/`
at their final paths. The swap script copies them into place. Until then
the branch's root files stay v1's, so v1's tests and completion check
remain valid on the branch (review finding 3).

The v1 tests are sorted, by reading each file, into two lists:

- **pinned to the payload:** the swap removes them;
- **kept repository tooling:** adjusted in the staged copy.

The sort is recorded in `swap/test-sort.md`. A v1 test that reads a spec
retired at archive is listed so the practice archive (task 1.3) shows
whether it fails.

### D11. The rename's text substitutions

- v2 code is made folder-name independent on the branch: only `DIR` and
  the checks carry the name.
- The swap applies `openspec-kit2/` → `.openspec-kit/` and
  `.openspec-kit2` → `.openspec-kit`, using the reviewed list
  `swap/substitutions.txt` (file and line).
- It covers only the active files: `openspec-kit2/` itself except
  `reference/`, and `.gitattributes`, `docs/`, `AGENTS.md` and `scripts/`.
- Archived changes, archived roadmaps, `reference/` and the "Built by
  change … as `openspec-kit2/bin/...`" prose that `check-records.mjs`
  verifies keep the old name. The trace page says that `openspec-kit2/`
  before the cutover is `.openspec-kit/` after it, and that v1 paths read
  at `v1-final`.

### D12. What v1 behaviour is dropped

| v1 behaviour | Result |
| --- | --- |
| Per-message Governance instructions, bash replacement and overlap refusal (`.openspec-kit/pi/package/extensions/index.ts`) | Dropped (owner, decision 4) |
| Progress-update guidance line | Moved into v2's rule block: the `framework.md` rule is listed with its old and new meaning |
| Rules-diverged warning | Replaced by `osgk agents-block check` |
| Pi version and source check | Dropped |
| `./osgk runtime prepare` | Dropped; CI installs `@fission-ai/openspec@1.14.1` itself |
| Updater | Dropped (no v2 updater; installation is a copy-in) |
| `osgk.cmd`, `osgk-release.cmd` | Removed (Windows out of scope; items H and V may restore them) |

### D13. Fixes kept

- **Planner count.** `hostByTarget`
  (`openspec-kit2/bin/lib/session-adapter.mjs:214-216`) keeps only sessions
  whose working folder belongs to this repository (same Git common
  directory). A check covers two projects with the same target name.
- **Stale line.** `framework.md:24`, "Edit in the browser", is removed.
- **Missing manifest checks.** The rewritten `distribution-boundary` spec
  requires that the checks fail when the manifest lists `bin/check-*.mjs`,
  and that the release bundler's file list equals the manifest.
  `check-framework.mjs:395` covers only `reference/`, `trace/` and
  `bin/trace.mjs`, so task 3.3 adds both.
- **Mid-change kit fixes.** "A defect in the governing kit found during a
  change is fixed in a separate small change integrated first, and a merged
  kit change that breaks governance is reverted" becomes a rule in
  `framework.md` (task 3.4, a rule change with its old and new meaning). It
  is not kept in a spec, since `governance-framework` forbids specs that
  restate workflow rules. The method page links to it.

### D14. The rehearsal uses the real layout

Group 8 builds the same layout as the real completion: a throwaway primary
checkout on v1 `main`, and a linked change worktree on the branch tip. The
swap runs in the linked worktree. `cutover-complete.mjs` runs there with
`--local-only` publication into the clone's `main`, and the integration
check goes through `--ref`, which runs in a temporary linked worktree.
`cutover-finish.mjs` then runs in the primary checkout. v1's `integrate`
protects only the checkout it is invoked from
(`.openspec-kit/lib/branch-cleanup.mjs:109, 173`), so the rehearsal records
what cleanup decides about the change worktree.

## Documentation Plan

| Element | Audience | Canonical owner | Action | Task | Proof |
| --- | --- | --- | --- | --- | --- |
| Root `README.md` | Visitors and maintainers | This repository | Rewrite for the post-swap repository | 6.2a, 6.3 | Link check on `swap/files/` |
| `AGENTS.md` introduction (above the rule block) | Agents | This repository | Rewrite for v2 orientation | 6.2a, 6.3 | `agents-block check` in 8.2 |
| `AGENTS.md` rule block | Agents | `framework.md` (rendered) | Replaced by v2's block | 4.2 (swap) | `agents-block check` |
| `docs/` (index, placement map) | Maintainers | This repository | Rewrite; v1-only pages removed and named in the draft report | 6.2a, 6.3 | Link check |
| `docs/testing.md` (721 lines) | Maintainers | This repository | Rewrite: it now holds the test-suite contract (spec `test-suite-contract`); v1-workflow parts removed | 6.2a, 6.3 | 6.4's behaviour read of the contract spec |
| `improvements/README.md` | Maintainers | This repository | Rewrite: packets are archive-only; new opportunities are v2 ideas | 6.2a, 6.3 | Link check |
| `roadmaps/` explanation | Maintainers | This repository | New `roadmaps/README.md`: archive-only; strategy is on the `ideas` branch | 6.2a, 7.6 | Link check |
| v1 installed-user guides (`.openspec-kit/docs/getting-started.md`, `install-or-upgrade.md`) | Installed users | v1 kit | NONE: removed with the payload; v2's `README.md` covers installation; read at `v1-final` | 4.2 | Listed in `swap/test-sort.md`'s removed paths |
| `openspec-kit2/README.md`, trace page, method page `docs/changing-the-kit.md` | Kit users and maintainers | v2 kit | Update; new method page | 3.5, 6.2b | Link check; `check-all.mjs` |
| `~/.pi/agent/AGENTS.md` | The owner's agents | The owner | Draft only, with the current copy kept | 6.2c | None in this change |
| Archived changes and roadmaps | Readers of history | Their archives | NONE: not rewritten | none | none |

Every new or materially revised document gets the producer's same-context
rewrite in its draft session, then the Fable edit pass (6.3). The link check
for `swap/files/` resolves each relative link from the file's final path,
which is its path under `swap/files/` with that prefix removed, against a
tree that combines the branch with the staged files.

## Evidence and acceptance plan

The labelled obligations are in the proposal's Evidence and Acceptance
Plan (Automated Evidence 1 to 6, Human Acceptance 1 to 3). This section
adds the test-retention account and the surfaces that shape agent
behaviour.

**Tests kept or added.** One new test, `tests/cutover-swap.test.mjs`, runs
on a small fixture and is cheap. The new checks for the installer, the
wrapper and the entry files join v2's existing check groups. About 52 v1
test files go at the swap with the payload they test (task 5.1). No
expensive group is added, so no retention account is needed.

**Surfaces that shape agent behaviour:**

| Surface | Change | Proof before merge | Live proof |
| --- | --- | --- | --- |
| `AGENTS.md` rule block (v1's managed block replaced by v2's static block) | Behaviour change: v2's rules govern | `osgk agents-block check` in the swapped clone (8.2) and after cutover (D3) | The real v2 change after cutover, its quality read and the owner's go or no-go (roadmap item C7b) |
| `framework.md` progress-update rule (D12) | Behaviour change: one rule added | `check-framework.mjs`; the line is in the rendered block (3.4) | As above |
| `framework.md` stale "Edit in the browser" line (D13) | Removal of an unrunnable instruction | `check-framework.mjs` (2.2) | None needed: the command it named is not installed |
| `AGENTS.md` introduction, README and `docs/` (post-swap) | Meaning-preserving rewrite for v2, final-edited with meaning changes listed (6.3) | Link check; the planner disposes of each listed meaning change | As in the first row |
| The `~/.pi/agent/AGENTS.md` draft | Delivered as a draft only; the owner applies it | None | None in this change |

Before the merge, the live proof for v2's rules is not repeated in this
change. v2's behaviour was already proven by the earlier fix-and-prove
change. The roadmap item puts this repository's live use after the merge,
with a revert on no-go.

## Risks / Trade-offs

- **[v1's archive rehearsal rejects `retire_capabilities`]** → Plan Review's
  practice archive already passes with 20 retirement warnings, which the
  owner waived. A new warning or another retired spec ends that waiver.
- **[A v1 session needs a turn after the swap]** → It cannot happen by
  design (D1, D3), and task 1.4 rehearses the two commands in the real
  layout. If a step needs judgement mid-way, the command stops and reports,
  and a fresh session in the main checkout picks it up.
- **[Pi cannot load a resolving extension file]** → Task 1.2 tests it first
  and stops for Change Update on failure.
- **[v1's `integration-check` or `integrate` cannot run from the main
  checkout for a swapped tip]** → Task 1.4 rehearses both in a throwaway
  clone. Task 8 rehearses the whole route.
- **[Kept tests are slow]** → Task 1.1 measures `check-all.mjs`. Runs stay
  under 10 minutes each and 45 minutes per session; a run estimated over 30
  minutes needs the owner's yes.
- **[The main checkout is on the v2-era tree with v1 still on disk]** → It
  doesn't happen: the main checkout moves only at D3, in one fast-forward.
- **[Host-level rules contradict v2]** → The owner's `~/.pi/agent/AGENTS.md`
  draft is delivered as `swap/host-agents-draft.md`. Applying it is the
  owner's step.
- **[Loss of history]** → Nothing archived is rewritten, and `v1-final`
  keeps v1 readable.

- **[v1's completion stops because the origin roadmap has moved]** →
  Change Complete's roadmap step reads `roadmaps/action-framework/roadmap.md`
  at the default tip, and the archive rehearsal takes `--roadmap-file`. Task
  1.4's clone rehearses completion after a stand-in roadmap move. If the
  tooling refuses rather than recording a no-op, the run stops for Change
  Update. Moving the roadmaps at the swap instead is the candidate fix.
- **[v2 code reads the active roadmap]** → `check-records.mjs` and
  `test-env.mjs` are repointed in task 7.6.

## Migration Plan

1. Execute task groups 1 to 8 on the branch under v1.
2. Run Change Review under v1.
3. Run Change Complete; the planner closes; the completion command (D1).
4. Cutover command (D3); the owner's fresh v2 session.
5. v2's first act: record the results and write the ideas (D8).
6. After that, under v2: the guard bulk-rewrite-commands change, the quality
   read, and the owner's go or no-go.

**Rollback:** follow D7's way back procedure.
