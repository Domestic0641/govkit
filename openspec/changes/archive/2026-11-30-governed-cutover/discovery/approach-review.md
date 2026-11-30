# Independent review of the approach note (change `governed-cutover`)

Reviewer: Fable 5.2 low, 2026-11-30, at `change/governed-cutover@206cf7970`
(planning files uncommitted). I read the roadmap item "C7b. Governed
cutover: one clean break" (`roadmaps/action-framework/roadmap.md:2771-2872`),
`approach.md` and the inventory sections the note cites, and checked the
claims below in the code. Nothing was run except `grep`, `sed` and `git`
reads. This review grants no authority.

Each finding is marked **blocking** (the plan cannot be written safely
until it is settled) or **advisory**.

## Summary

The note's central choice is right about the mechanics: v1 cannot complete
a branch that has removed v1, so the swap cannot be the branch's last
commit. But that choice changes what the owner agreed in the roadmap, and
the note does not say so. Findings 1 to 4 and 6(a) are blocking; the
rest are advisory.

## Where the note is sound

- **The constraint in section 2 is real.** Lifecycle sessions are placed
  in the change's worktree: `.openspec-kit/lib/session-handoff/paseo.mjs:421`
  `placed ??= work && options.workspace ? await placeNamed() : nonChange ? await placeDefault() : await place();`
  `--workspace` is read only for work sessions. Change Complete runs v1
  commands from that checkout (inventory E3). Rejecting "swap as the last
  branch commit" is justified.
- **v1's integration route can carry a non-change branch.** `integrate`
  takes any branch and a literal path list:
  `.openspec-kit/lib/integrate.mjs:10` `Usage: ./osgk integrate --branch <name> --tip <H> --base <B> --expected-default <T> --path <file> [--path <file> ...]`,
  and line 13: "other callers retain their independent approved scope".
- **The planner-count cause is as stated.**
  `openspec-kit2/bin/lib/session-adapter.mjs:216`:
  `paseo(['ls', '--all', '-g', '--json', '--label', ...` lists every
  project on the host.
- **The stale line is where the note says.** `openspec-kit2/framework.md:24`:
  "Edit in the browser: `node bin/framework-server.mjs --host <host>`."
  `bin/framework-server.mjs` is not in `install-manifest.txt`.
- **The wrapper covers the cards.** `framework.md` names no kit script for
  an agent to run directly (the only `node bin/` line is line 24), and
  `osgk.mjs:12` resolves the kit from its own location. So a wrapper that
  points at the main checkout does carry the cards, model-role kit layer
  and session admission with it.
- **Both kits read the same integration-check declaration**
  (`.osgk/integration-check.yaml`; v2: `bin/lib/integration-check.mjs:14`
  `DECLARATION_PATH = '.osgk/integration-check.yaml'`), so no second
  declaration is needed.
- **More than one change can name a sequence item** (see finding 10 for
  the limit).

## Answers to the six questions

- **Q1 (order, state of `main`).** Mechanically sound. But the swap is
  DIRECT work under v1 and departs from the roadmap (finding 1); the main
  checkout stays v1 after the swap is published (finding 2); reverting
  only the swap does not give a working v1 (finding 3).
- **Q2 (v1's integration route).** It lacks one thing: updating the main
  checkout itself (finding 2). The path list will be several hundred
  `--path` values (finding 7).
- **Q3 (self-hosting complete?).** No: the worktree's own wrapper and
  extension file, the main checkout's state, and `test-env build` on this
  repository (findings 4 and 6).
- **Q4 (retire the 14 specs).** Sound, and I recommend it, on three
  conditions (finding 8).
- **Q5 (anything lost).** Nothing the roadmap does not already accept;
  four items to state outright (finding 9).
- **Q6 (idea and sequence records).** Several changes can name one item,
  but the derived status is wrong for an item planned as several changes
  (finding 10). "Parked" has no state, as the note says; an open question
  on O3 is a fair substitute.

## Findings

### 1. The swap is outside the change; the roadmap says it is inside — blocking

**What.** The note moves the removal of v1 and the rename out of the
change into an ungoverned commit on `main`, made after the change is
archived. The roadmap, re-cut by the owner today, says the opposite in
four places, and the note does not flag the difference.

**Evidence.** `roadmap.md:2780-2782`: "this repository is governed by v2
alone, and v1 is gone from it in the same change. The way back is
reverting the change's merge on `main`." Lines 2843-2845: "v1 stays on
`main` until the merge, so this change's review and completion run v1
from the main checkout while its branch removes v1." Lines 2855-2857:
"Reverting one merge gives the same safety with one kit at a time." Line
2872: "reverting the merge restores v1." The note, section 2 step 3: "The
swap, on `main`, right after integration, on the owner's yes", and its
"Rejected alternative" is the roadmap's own design.

**Why it matters.** The owner approved one change and one revert. The
note gives two commits, two reverts, and a swap whose real result no
Change Review reads: review sees the script and a rehearsal on a tree that
differs from the one the swap will run on (the archive step moves the
change folder and syncs specs after review). Under v1's rules the swap is
DIRECT work, which needs the owner's explicit choice and cannot be
inferred.

**Smallest fix.** Put it to the owner as one decision, with the reason
(`paseo.mjs:421`), and revise the roadmap item's four sentences through
the roadmap's own route before the plan is written. In the plan, make the
swap checkable without a review session: the script is deterministic; the
change's evidence records the hash of every path the script writes or
removes, from a rehearsal on the accepted tip; on the real run the script
refuses unless its inputs have those hashes and reports the output tree
hash; the planner compares the two and shows the owner.

### 2. After the swap is published, the main checkout is still v1 — blocking

**What.** The note says the planner integrates the swap "with v1's
`./osgk integrate` from the main checkout ... From that commit on, v2
governs." `integrate` pushes a merge built in a temporary worktree and
never touches the caller's checkout; the follow-up fast-forward skips the
checkout it was started from.

**Evidence.** `.openspec-kit/lib/integrate.mjs:199-201` builds the merge
in `mkdtempSync(join(tmpdir(),'osgk-integrate-'))`; line 219:
`if(callerSnapshot(root)!==snapshot)throw Error('caller state changed; ...')`.
`.openspec-kit/standards/operations-and-handoffs.md:435-436`: "A primary
checkout must not be the invoking/startup checkout, must have no tracked
changes ... and must have no untracked or ignored files in the way."

**Why it matters.** v2 governs only once the main checkout's files are
v2's. That needs a plain `git merge --ff-only` in the main checkout, run
by something that is not v1 (v1 deletes itself mid-command otherwise) and
not yet v2. It is the real moment of cutover, and the note has no step,
owner or check for it. Ignored v1 files (`.gitignore`:
`.openspec-kit/runtime/node_modules/`, `.openspec-kit/.phase-session.json`)
would survive inside what becomes v2's folder.

**Smallest fix.** Add an explicit last step: with no session open in the
main checkout, fast-forward it by plain Git, remove the ignored v1 files,
then run `./osgk agents-block check` and load the Pi extension there. Name
who runs it (the owner, or the planner on the owner's yes) and list the
sessions left open under v1 before it, since their per-message
`./osgk governance.confirm-frame` stops working at that moment.

### 3. Reverting only the swap does not give back a working v1 — blocking

**What.** The note's way back: "Revert the swap commit to restore v1;
revert the change's merge as well to restore the v1-era content." After
the first revert alone, v1's code and tests return but the specs,
documents, CI file and check script they are tested against stay in their
v2 form.

**Evidence.** v1's tests read repository content: `grep` finds `README.md`,
`AGENTS.md`, `docs/` or `openspec/specs/` in 18 files under `tests/`
(for example `documentation-target-review.test.mjs`,
`governed-workspace.test.mjs`, `osgk-updater.test.mjs`).
`scripts/pre-integration-check.mjs:99` runs
`.openspec-kit/bin/generate-agent-action-catalog.mjs --check`. The same
problem exists forwards: Change Complete runs `./osgk integration-check run`
on the branch (`osgk-change-complete/SKILL.md:469`) while the branch
holds v2-era documents and v1's tests together.

**Why it matters.** The owner's safety rests on "we can just revert". A
half-reverted repository that fails its own check is not that. And the
branch may not pass v1's own completion check as the note is written.

**Smallest fix.** (a) Define one way back: both reverts, in order, as one
documented step; say that the `ideas` branch is not reverted and what is
done with it. (b) Rehearse it in the throwaway clone: swap, revert both,
run v1's fast tier. (c) Sort v1's tests into "pinned to content the branch
rewrites" (adjusted or removed on the branch, with that content) and
"pinned to the payload" (removed at the swap), and keep
`scripts/pre-integration-check.mjs` valid on the branch; the swap script
replaces it. Fewer documents rewritten before the swap makes all three
easier: consider letting the swap script put the prepared README, docs and
`AGENTS.md` introduction in place (the note's step 1 half says this
already) so that `main` in the window is still coherent v1.

### 4. With the source named `.openspec-kit/`, the installer deletes the kit when run on this repository — blocking

**What.** Today the source is `openspec-kit2/` and the installed copy is
`.openspec-kit2/`, so they never collide. After the rename both are
`.openspec-kit/`. `install()` removes the destination before copying.

**Evidence.** `openspec-kit2/bin/install.mjs:32-33`:
`const dest = join(root, DIR), written = [];` /
`rmSync(dest, {recursive: true, force: true});` then copies only the
manifest's entries. `test-env build` imports a source project, removes v1
and installs (`check-session.mjs:481`: commits "Import ...", "Remove the
Governance Kit (v1)", "Install the Governance Kit (action framework)").

**Why it matters.** Section 4 relies on "throwaway projects built by
`test-env build`" to test the edited copy. With this repository as the
source, the build either refuses (today's `.openspec-kit` test,
`install.mjs:29`) or, with the new v1 test, replaces the full kit folder
with the installed subset (no checkers, trace or reference). Run in place
with `kit == dest`, it deletes the kit and then fails.

**Smallest fix.** `install()` refuses when the destination is the kit it
is copying from, and the plan says what `test-env build` does with a
source that already holds v2 (replace the folder with the kit under test,
by the manifest). One check group for each.

### 5. About 55 "Kit source" pointers change meaning at the rename — advisory

**What.** `framework.md` cites v1 files as `.openspec-kit/...` (counts by
`grep -o`: 32 `standards`, 13 `templates`, 3 `config`, 2 each `bin`, `lib`,
`pi`) and seven `openspec/specs/...` requirements (for example line 1633:
`openspec/specs/governed-work/spec.md#Requirement: Reviewed-target input enters Stage 2 ...`).
After the swap `.openspec-kit/templates/` and `.openspec-kit/bin/` exist
but are v2's, so those pointers silently resolve to different files; the
rest point at nothing. Code comments do the same
(`bin/lib/rehearsal.mjs:113` `path.startsWith('.openspec-kit/docs/generated/')`
is live logic keyed to a v1 path). The note's rename list (inventory C1)
counts only `openspec-kit2` references.

**Why it matters.** The roadmap requires "The original kit's text ...
stay reachable, and the trace page says where" (2812-2815).

**Smallest fix.** Tag the last v1 commit on `main`; the trace page states
that every `.openspec-kit/...` and `openspec/specs/...` Kit source reads
at that tag; do not rewrite the 55 lines. Check `rehearsal.mjs:113` and
`bin/lib/kit.mjs:13-15` (which searches for a folder holding
`.openspec-kit` to find the *v1* repository and will now find v2 itself;
used by `check-server.mjs:17` and `framework-server.mjs:21`).

### 6. Self-hosting: three open paths — blocking for the first, advisory for the others

**(a) The worktree's own entry files (blocking).** The session runs the
worktree's `./osgk` and Pi loads the worktree's
`.pi/extensions/osgk-session.js`. Both are tracked files a change can
edit; an edited wrapper simply points back at the edited kit. The note's
check covers only the rule block. *Fix:* the same check compares the
wrapper and the extension file with `main`'s, and the method page says
they change only in the change's last step.

**(b) The main checkout's state (advisory).** "The published kit" is
whatever is on disk in the main checkout. Finding 2 shows it can lag the
published `main`; it can also hold uncommitted edits or sit on another
branch. *Fix:* the wrapper, or `agents-block check`, reports when the
main checkout is not on the default branch or has changes under
`.openspec-kit/`.

**(c) Two kinds of wrapper (advisory).** `install.mjs:16-19` writes a
wrapper that runs the kit beside it. The note gives this repository a
different one. Then the install check sees this repository as drifted, or
needs a special case. *Fix:* one wrapper for every project: use the main
checkout's kit when the checkout is a linked worktree, else the kit beside
it. Projects get the same protection for a kit upgrade made in a change.
Note this is a change to v2 after the cutover decision, so the roadmap's
reading rule applies (2861-2865).

**Not checked.** Whether Pi can load an extension file that finds the main
checkout at load time (today's file is a one-line static re-export,
`install.mjs:21`). Test a real load before relying on it.

**The rule block.** The note regenerates the block on `main` after
integration; the roadmap says the block "stays equal to `main`'s until
the change's last step" (2798-2799). The roadmap's version is simpler:
the regenerated block is the branch's last commit after acceptance, so
`main` never holds a block that disagrees with its `framework.md` and no
extra commit lands on `main`. v2's completion does neither today
(`grep agents-block` finds it only in the installer and checkers), so
either way it is new v2 behaviour to build and check.

### 7. Details of the swap step — advisory

- "Refuses unless the tree is exactly the expected one" cannot mean a
  whole-tree hash fixed at review, because archiving changes the tree
  afterwards. Define it per path (finding 1's fix).
- The swap script should add v2's ignore lines (`install.mjs:26`
  `IGNORED = ['/ideas/', '/follow-ups/']`).
- `integrate` checks every changed path against `--path`
  (`integrate.mjs:155` "changes exceed approved paths"); have the script
  print the list rather than hand-writing several hundred paths.
- Writing the strategy to the `ideas` branch "in the same step" is a
  second publication with its own way back; give it its own line, check
  and owner yes.
- `scripts/pre-integration-check.mjs:25` skips `openspec-kit2/` today;
  after the swap the kit must not be skipped. State the measured run time
  of `check-all.mjs` against the declaration's `timeout: 600`.
- The roadmap's no-go path (2853-2854) reverts after a real v2 change has
  merged on top. Say that the two reverts leave that change's archive and
  records in place.

### 8. Retiring the 14 workflow specs — advisory, owner decision

The reading is sound: `framework.md` (5,494 lines, each rule with Status,
Summary, Statement and Kit source) is already the single text the cards
are rendered from, and a parallel requirement-by-requirement copy would be
a second source to keep equal. v2 already supports a change with no spec
delta (`framework.md:612`: "`--spec-impact none` when the approved
specification impact is `none`").

What the specs give that `check-framework.mjs` does not: a stated
behaviour with a scenario that Change Review compares the delivery
against. The checker tests structure, round trip and card budgets, not
whether a rule's meaning is right. So the new capability should say
plainly that a change to a rule is reviewed as a change of meaning against
the rule's own Statement, and name the checkers that hold the rest.

Two things to prove before the plan depends on it: how 14 capabilities
are retired under v1's archive (a delta that removes every requirement,
or deleting the folders), tried once against
`openspec-archive-rehearsal.mjs`; and finding 5's home for the seven
`openspec/specs/...` pointers.

### 9. What disappears — advisory

State each of these in the plan as accepted, replaced or dropped:

- **The per-message Governance instructions and the bash replacement** in
  v1's extension (`.openspec-kit/pi/package/extensions/index.ts`:
  `before_agent_start`, `context`, `registerTool`). The note says "not
  carried"; the roadmap names only the progress line. Confirm with the
  owner that this is the accepted v2 design and not a loss.
- **`./osgk runtime prepare`**, used by CI (`.github/workflows/tests.yml:32`).
  Say how CI and a fresh clone get the OpenSpec CLI under v2.
- **`osgk.cmd` and `osgk-release.cmd`.** Windows is outside cutover
  (roadmap 2867); say they go and that H or V restores them if needed.
- **The host-level rules outside this repository**
  (`~/.pi/agent/AGENTS.md` describes OSGK session rules, `session-handoff.mjs`
  and "never use `paseo send`"). They are v1's and will contradict v2 in
  every session on this host. Not this repository's file, so list it for
  the owner.

### 10. A sequence item reads "delivered" after its first change — advisory, possible defect to fix here

**Evidence.** `openspec-kit2/bin/lib/state.mjs:32-35`: an item with no
naming change is "not started"; otherwise
`new Set(naming.map(c => c.completed ? 'delivered' : 'underway'))`, and
when they differ: `status: 'undetermined', gap: 'G6', ... 'more than one change names this item and they disagree'`.
The framework expects one change per item: line 2544, "Each item ... fits
one governed execution".

**Why it matters.** L, O1, O2, H and V are roadmap items of several
changes each (the roadmap's O1 section runs from line 509 to 606). As six
items, O1 would read "delivered" when its first change completes and
"undetermined" while a second is open. The roadmap says: "If v2 cannot
hold a broad strategic objective with one sequence, that is a defect
fixed in this change" (2825-2826).

**Smallest fix.** Prefer content over code: write the sequence with one
item per candidate change where the changes are known, and keep an item
whose changes are not yet known as one item with an open question; record
that as the sequencing decision. Only if the owner wants the six letters
as items does `itemStatus` need a way to say an item is still open.

## Simplifications worth taking

- Reuse `test-env build`'s tested "remove v1" step for the swap script
  instead of writing a second remover (`check-session.mjs:466-493` proves
  it removes exactly what `distribution.txt` lists).
- Rewrite less before the swap (finding 3): it shortens the window's
  mismatch and makes both reverts cleaner.
- One wrapper for every project (finding 6c) rather than a special one
  here.
