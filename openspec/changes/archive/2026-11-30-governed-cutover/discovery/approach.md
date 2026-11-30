# Approach note: the clean-break cutover (change `governed-cutover`)

> **Superseded in part.** Kept as reviewed. After the [review](approach-review.md) and the owner's decisions of 2026-11-30, the swap became the branch's last commit during completion (design D1), and roadmaps and packets close in a separate lane (design D7). [design.md](../design.md) is canonical.

Draft for an independent review before the plan is written. Base: `main` at
`206cf7970`. Facts come from [inventory.md](inventory.md) (cited as "inv"
with its section); the roadmap item is "C7b. Governed cutover: one clean
break" in `roadmaps/action-framework/roadmap.md`. This note grants no
authority.

## 1. The goal

After this change, this repository is governed by v2 alone, so that the
owner can use v2 to improve v2. v1 is gone from the tree. The way back is
reverting commits on `main`. No other project moves and no release is cut.

## 2. The order of work: the swap happens on `main`, after v1 completes the change

**Constraint.** v1 governs this change, and v1 always starts review,
executor and worker sessions in the change's own worktree (inv E2:
`paseo.mjs` `place()` requires the worktree on `change/<name>`; `--workspace`
applies only to work sessions). Change Complete runs `./osgk integrate`,
the archive rehearsal and other v1 commands from that checkout (inv E3). So
if the branch removed v1, its own review and completion would break or load
v2's rules mid-change.

**Proposed order.**

1. **On the change branch, v1 governs as usual.** Everything that does not
   remove v1 is built and reviewed here:
   - the fixes (planner count across projects; the stale "Edit in the
     browser" line; closing the lost-review-results packet);
   - the self-hosting rule for v2 (section 4);
   - the rename prepared: every `openspec-kit2` / `.openspec-kit2` reference
     (about 100 lines, inv C1) changed to the final names where that is safe
     before the move, and v2's installer recognising v1 by
     `.openspec-kit/distribution.txt` or `.agents/skills/osgk-*` instead of
     the folder's name (inv C3);
   - the repository's content written for the post-swap state: specs,
     documentation, README, the `AGENTS.md` introduction, the release and
     test tooling, CI (section 5);
   - the strategy conversion drafted (section 6);
   - **a swap script** (`scripts/cutover-swap.mjs`, kept after the swap for
     the record) that, in a checkout of `main`, removes v1's payload and the
     tests and scripts that only test v1, moves `openspec-kit2/` to
     `.openspec-kit/`, writes the root `osgk`, Pi extension and rule block,
     and puts the prepared root files in place. It refuses unless the tree
     is exactly the expected one. Its result is proven on a throwaway clone
     of the change tip: v2's checks pass, `./osgk agents-block check`
     passes, and `./osgk` and the Pi extension load.
2. **Change Review and Change Complete run under v1, unchanged**, because v1
   is still whole on the branch. The change is archived and integrated.
3. **The swap, on `main`, right after integration, on the owner's yes.**
   The planner runs the swap script in a fresh worktree of `main`, checks it
   as above, commits it and integrates it with v1's `./osgk integrate`
   from the main checkout, which is still v1 at that moment (the same route
   that published today's roadmap revisions). The converted strategy is
   written to the `ideas` branch in the same step. From that commit on, v2
   governs.

**Way back.** Revert the swap commit to restore v1; revert the change's
merge as well to restore the v1-era content. For the few minutes between
integration and the swap, `main` holds v2-era specs and documents while v1
still governs; no session runs in that window.

**Rejected alternative.** Making the swap the branch's last commit and
running review and completion with v1's tools from the main checkout. It
relies on v1 behaviour no test covers (inv E2, E3), and the review and
completion sessions would load v2's rules from the worktree.

## 3. Fixes kept and dropped (owner, 2026-11-30)

- Kept: planner count across projects (v2's `hostByTarget` lists every
  Paseo session with the label on the host, `paseo ls --all -g`; filter to
  sessions in this repository); stale "Edit in the browser" line
  (`openspec-kit2/framework.md:24`); close
  `improvements/bugs/persist-isolated-review-results` with its trace.
- Dropped: raising the Git output limits; a spec-impact allowance for older
  designs.

## 4. The self-hosting rule (how v2 changes v2 safely)

The published kit in the main checkout governs every change, including a
change to the kit; the edited copy in the change's worktree is only
tested. Today v2 resolves the kit from the script's own location (inv E1),
so in a worktree it would run the edited copy. For this repository:

- the root `osgk` resolves the primary checkout (`git rev-parse
  --git-common-dir`) and runs its `.openspec-kit/bin/osgk.mjs`;
- the Pi extension file does the same for `pi/session-store.js`;
- the `AGENTS.md` rule block is never changed on a change branch; after
  integration, v2's completion regenerates it on `main`
  (`osgk agents-block write`), and a check refuses a change branch whose
  block differs from `main`'s;
- the edited copy runs only in no-model checks with `--kit <worktree>` and in
  throwaway projects built by `test-env build`;
- a short method page: testing the edited copy; taking up a fix to the
  governing kit mid-change (a small change merged first); recovering from a
  merged kit change that breaks governance (revert it on `main`).

## 5. What happens to everything (details in inv A and B)

- **v1 payload** (inv A): `.openspec-kit/` (140 files), the ten
  `osgk-*` skills, `osgk.cmd`, `.pi/extensions/osgk.ts` and the rule block
  are removed at the swap. v2's 87-line Pi extension replaces v1's
  721-line one; v1's per-message confirmation and bash replacement are not
  carried; its progress-update line moves into v2's rule block.
- **Specs** (inv B1, 29 capabilities): 11 keep as they are or with small
  edits (integration, integration check, runtime selection, release
  readiness, private release, test limits, test-suite contract, line
  endings, live checks, exploration, experiment readiness); 4 retire (v1's
  action runtime, its qualification facts, roadmap development,
  improvement reporting); 14 describe v1's workflows (governed work, the
  five change workflows, plan and governed review, documentation, rewrite,
  distribution boundary, OpenSpec integration, installation, upgrade).
  **Recommendation:** do not rewrite those 14 into requirement-by-
  requirement copies of v2 (governed work alone has 443 requirements).
  Retire them and add one capability stating that `.openspec-kit/framework.md`
  is the normative description of the workflows, with the checks that hold
  it; rewrite only distribution boundary, installation and OpenSpec
  integration, whose subjects stay. This is an owner decision.
- **Tests** (inv B4): about 52 test v1's payload and are removed at the
  swap; 11 test this repository's tooling and stay, adjusted; v2's checks
  (`bin/check-all.mjs`) join this repository's integration check.
- **Scripts and root files** (inv B3): the release bundler is rebuilt for
  v2's manifest (no release cut); v1-only experiment scripts (frame
  confirmation evaluation, completion-stop replay, live-check setup) are
  removed; CI loses `./osgk runtime prepare`, which v2 lacks, and runs v2's
  checks; `osgk-test`, `package.json` and the integration-check
  declaration are adjusted.
- **OpenSpec's generated skills** (inv B5): kept; v2 calls the OpenSpec CLI,
  not these files. Their generation config moves with the kit.
- **Links** (inv D4): active files that link to closed roadmaps or packets
  are corrected; archived changes are history and are not rewritten.

## 6. The strategy conversion

- v2 keeps ideas on the orphan `ideas` branch
  (`roadmaps/action-framework/placement-decision.md`), so the conversion
  writes there, not to `main`.
- The action framework roadmap becomes one idea: an intent (objective,
  boundaries, definition of done, open questions) and one sequence. v2's
  sequence template already has a "Roadmap objective" heading and calls
  for "one tangible multi-change objective" (inv D1), so the shape fits.
  Items: L (taking in the live-check lessons), O1, O2, H, V, O3.
- v2 has no "parked" state (inv D1, `framework.md:334`). O3 stays an item
  with a deferred open question ("reopen when O1 and O2 report").
- The roadmap's history (`review.md`, owner direction, evidence review,
  about 220 KB) stays in the archived roadmap folder; the idea's research
  report links to it, and only current decisions move into the idea.
- The three kept packets (guard bulk-rewrite commands, domain packs, context
  compaction) become ideas left at their intent. The conversion roadmap is
  archived; the two cut roadmaps and six packets are archived with a
  closing note each.
- An in-depth review (Fable) checks the converted idea against the roadmap,
  every item accounted for. The owner approves it before the swap.

## 7. Sessions and models

| Phase | Model | Note |
| --- | --- | --- |
| Discovery | Sonnet 5.5 low | Done: inv |
| Plan | Opus 5.5 medium | Planner |
| Plan Review | Fable 5.2 low | As usual |
| Code and the swap script | Sonnet 5.5 medium | Executor |
| Document drafts (specs, docs, the idea) | Opus 5.5 medium | One worker session per area |
| Final edit of drafts | Fable 5.2 low | One pass per area; meaning changes listed, not made |
| Strategy review | Fable 5.2 low | Against the roadmap |
| Change Review | Fable 5.2 low | As usual |
| Change Complete | Sonnet 5.5 medium | Worker |

Each paid batch is approved by the owner with count, models and cap.

## 8. Questions for the reviewer

1. Is the order in section 2 sound under v1's rules, and does it leave any
   state on `main` that is unsafe or misleading for longer than the swap
   window?
2. Does the swap step need anything v1's integration route cannot do from
   the main checkout?
3. Is the self-hosting rule in section 4 complete: is there any other path
   by which an edited copy could govern its own change (cards, model roles,
   session admission, the Pi extension, the rule block)?
4. Is retiring the 14 workflow specs in favour of `framework.md` as the
   normative text a sound reading, or does it lose a protection the specs
   give?
5. Does anything in v1's payload, tests or scripts disappear without a
   replacement that the owner would need?
6. Can v2's idea and sequence records hold the action framework roadmap
   without loss, and can more than one change name the same sequence item?
