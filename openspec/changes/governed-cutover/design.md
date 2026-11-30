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

### D1. The swap is the branch's last commit, made during completion

Change Review runs on a branch where v1 is still whole. After review accepts
the change:

1. v1's completion archives the change, which also syncs the specs and
   retires 12 capabilities by delta; the swap deletes the other 3 (D6).
2. On the owner's yes, the completion worker runs
   `scripts/cutover-swap.mjs` in the change worktree and commits its result
   as the completion tip.
3. Integration runs with the **main checkout's** v1 `./osgk`
   (`integrate-paths`, then `integrate`). The main checkout is still v1 at
   that moment.

This departs from v1's usual completion order. It is recorded as the owner's
exception (owner, 2026-11-30, decision 1, "Yes to all").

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
   folders `openspec/specs/governed-work/`, `change-initiation/` and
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

With `--write-expect`, the script records the hash of every input path. With
`--expect`, it refuses unless every input hash matches. Either way it prints
the output tree hash and the literal path list for `integrate --path`. A
whole-tree hash is not used, because archiving changes the tree after review
(review finding 7).

### D3. The cutover moment is a plain Git step on the owner's yes

Integration publishes `main` but never touches the main checkout
(`.openspec-kit/lib/integrate.mjs:199-201`). After integration, and on the
owner's yes, with no session open in the main checkout, the planner:

1. runs `git merge --ff-only` there;
2. removes v1's ignored leftovers (`.openspec-kit/runtime/node_modules/`,
   `.openspec-kit/.phase-session.json`);
3. runs `./osgk agents-block check` and loads the Pi extension in a fresh Pi
   process;
4. pushes the tag `v1-final` on the last v1 commit of `main`.

From then on v2 governs. Any session left open under v1 stops working, and
the plan lists those sessions before the step.

### D4. One wrapper and one extension file resolve the governing kit

The wrapper written by `install.mjs` becomes this sh script:

1. When `git rev-parse --git-common-dir` differs from `--git-dir` (a linked
   worktree), and the primary checkout has `.openspec-kit/bin/osgk.mjs`, run
   that file.
2. Otherwise run the kit beside the wrapper.

`osgk.mjs` prints a warning, without stopping, when the kit it runs from
belongs to a primary checkout that is not on the default branch or has
uncommitted changes under `.openspec-kit/`.

The extension file applies the same resolution at load time. It finds the
primary checkout and then imports `pi/session-store.js` from it. This is the
one piece not yet proven: today's file is a static one-line re-export.
Task 1.2 tests a real Pi load first. If Pi cannot load a resolving file, the
work stops for Change Update and is not worked around.

A new check, `osgk agents-block check --entry-files`, fails on a change
branch whose rule block, `osgk` or `.pi/extensions/osgk-session.js` differs
from the default branch's. It is skipped when the branch is the change's
completion tip, recognised by a trailer `Cutover-swap: <hash>` or v2's
completion marker. It runs inside this repository's integration check.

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

### D6. Specs: retire 15 (12 by delta, 3 by the swap), rewrite 3, add 2, keep 11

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
- Plan Review's practice archive already shows the result for the 15 by
  delta. Task 1.3 repeats it in the throwaway clone used for task 1.4.
- The kept 11 name only commands that v2 keeps under the same names
  (`integrate`, `integrate-paths`, `branch-cleanup`, `integration-check`) and
  `osgk-test`. Task 6.4 confirms each against v2.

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
  - `action-framework`: item C7b is marked done there, with a pointer to
    the idea drafts;
  - `action-framework-conversion`: all done;
  - `owner-configured-models-toward-automated-lifecycle-handoffs`: cut;
  - `test-suite-standards`: cut.
- **At completion:** v1's roadmap step finds no active origin roadmap. Its
  origin-item status write and its after-merge Roadmap Develop step are
  skipped, recorded as covered by this waiver and by D1's exception.

**Way back:** revert the change's merge and run v1's fast tier. The `ideas`
branch is left as it is, since v1 does not read it. This is rehearsed in
task 8.4.

### D8. Strategy conversion

The drafts are written in `openspec/changes/governed-cutover/strategy/`:

- `action-framework/intent.md` and `sequence.md`, on v2's templates. The
  sequence has one item per known change; an item whose changes aren't
  known yet is one item with an open question (review finding 10), because
  `bin/lib/state.mjs:32-35` marks an item "delivered" after its first
  change.
- The O3 model choice stays an item with a deferred open question ("reopen
  when O1 and O2 report"), since v2 has no parked state (inv D1).
- `guard-bulk-rewrite-commands/`, `domain-packs/` and
  `optimize-harness-context-compaction/` each hold an intent only.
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
owner's yes.

### D9. Sessions and models

| Work | Model | Started by |
| --- | --- | --- |
| Execution | Sonnet 5.5 medium | executor role |
| Document drafts (specs-related docs; README, `docs/` and `AGENTS.md`; host-file draft; strategy drafts) | Opus 5.5 medium | work session per area |
| Final edit of each drafted area | Fable 5.2 low | work session; edits in place and lists meaning changes instead of making them |
| Retired-material sweep | Sonnet 5.5 medium | work session |
| Strategy review | Fable 5.2 low | work session |
| Change Review | Fable 5.2 low | change-reviewer role |
| Change Complete | Sonnet 5.5 medium | worker role |

Each paid batch is started only on the owner's yes, which states the
session count, the models and a cost cap. Plan documents skip the edit pass.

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

- **[v1's archive rehearsal rejects `retire_capabilities`]** → Task 1.3 tries
  it first. On failure, the work stops for Change Update, with deleting the
  spec folders on the branch as the candidate fix.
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
3. Run Change Complete with the swap (D1).
4. Cutover (D3).
5. v2's first act: write the ideas (D8).
6. After that, under v2: the guard bulk-rewrite-commands change, the quality
   read, and the owner's go or no-go.

**Rollback:** follow D7's way back.
