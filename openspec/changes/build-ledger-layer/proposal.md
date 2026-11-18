# Proposal: build the ledger layer (roadmap action-framework item C2)

Short names used below: K is `openspec-kit2/`, F is `K/framework.md`, and
"the base" is `main@001383614`, the commit this change started from.

## Why

The v2 design says that commands write and read every record: the idea and
change ledgers, the idea artifact, research and follow-ups. Nothing can do
that yet. Today an agent would write record headers by hand, number entries
itself and work out statuses by reading files. Item C3's action commands
cannot be built until this layer exists.

## Origin and roadmap trace

- **Roadmap:** `action-framework`, item **C2** ("Ledger layer"), read at
  `origin/main@0d994201`, which the base contains. Its status is Proposed.
  Its fixed prerequisites are done: B3
  (`openspec/changes/archive/2026-10-28-runtime-git-pi-spike/`) and
  conversion A4a and A4b. Two dependencies are open:
  - **P** (change `adopt-placement-decision`) decides where records are
    stored. It is not adopted: at Plan Review round 1 it had executed
    (`b8360088f` on `change/adopt-placement-decision`) and was not
    archived. The roadmap's principle "Build only from adopted text" says an
    item "never builds from drafts still in progress"
    (`roadmaps/action-framework/roadmap.md:127-133`). C2's own text says
    that if C2 is built before P is adopted, "what P changes reaches C2 as a
    bounded update" (`:551-552`), and that the proofs of the change-branch
    read and the guarded commit then belong to that bounded update
    (`:576-577`). The owner's decision 2 (`confirmed-meaning.md`) chose to
    build the storage parts to P's planned option 3 now. The principle still
    holds where it matters: C2 completes only after W1 is adopted
    (decision 1), and W1 depends on P, so no C2 code reaches the default
    branch before P is adopted. At planning, the comparison with P's
    adopted text and the rerun of Automated Evidence 4 to 6 on a base that
    contains P were placed in the Change Update after W1 (design D10,
    D11), as the bounded update the roadmap names.

    P was archived during execution
    (`openspec/changes/archive/2026-11-18-adopt-placement-decision/`, on
    `origin/main` at `8e92a4ed2`). Task 8.3 compared its adopted text with
    the build and found two differences: the rebuild rule and the
    default-branch folder rule. Plan Review round 3 routed both to a bounded
    Change Update. The bounded update is therefore group 10 of the tasks,
    which merges the default branch into this one and reruns the checks,
    not the update after W1 (design D11).
  - **W1** defines the ledger query (H9), the chain reader (H17) and the
    catalogue entries for the ledger and follow-up facts. It had not
    started at planning. The roadmap says those parts wait for W1, and the
    rest of C2 may start earlier.

    W1 was adopted on 2026-11-18
    (`openspec/changes/archive/2026-11-18-weight-design-catalogue/`,
    integrated at `baea776cf`). Plan Review round 6 compared its text with
    this change. W1 also requires every item that builds a command to have
    the command print its contract at use, and to remove the command's
    "Not built yet" paragraph from F (S §8; the roadmap sentence after
    item 44's table, at `origin/main@2c949aa19`). Group 11 of the tasks
    builds the W1 parts and these obligations (design D10).
  No other roadmap applies. Planning writes no roadmap file.
- **Roadmap reconciliation of P's completion** (`origin/main@42d0bb2cb`,
  reviewed at `1b0d3ccc9`). It gives C2 the job of deciding how the next
  action finds idea and follow-up drafts that are not committed yet, with
  the proof line "An uncommitted idea draft and an uncommitted follow-up
  draft are each found by the next action that reads them". Its review
  says C2's plan takes the point up through its own update route.
- **Owner decision, Plan Review round 3 (2026-11-18): "Approve".** The
  owner approved two additions as recommended (`plan-review.md`, round 3,
  E3 and E4; `confirmed-meaning.md`):
  - **A:** derive a `withdrawn` change state from the branch
    `archive/change/<name>`, as P's adopted text keeps it. This closes gap
    G4.
  - **B:** find uncommitted idea and follow-up drafts in every registered
    worktree of the repository. This closes gap G10 and meets the
    roadmap's proof line.
  The approval also covers running the corrected plan.
- **Owner decision, Plan Review round 6 (2026-11-18): "1".** The owner
  chose option 1 of question Q6-1 (`plan-review.md`, round 6;
  `confirmed-meaning.md`). This change makes its six commands print their
  contract at use. It removes their "Not built yet" paragraphs from F.
  It also replaces the two sentences of F's `follow-up` that leave draft
  reading to A1d, which closes gap G13.
- **Owner confirmation, 2026-11-18.** The owner confirmed the protected
  meaning and decisions 1 to 4 as recommended ("Approve and what model
  selections are recommended ."), then the models and the launch of this
  planning session ("Appprve"). The preview, the owner's words and the models
  are kept in [`confirmed-meaning.md`](confirmed-meaning.md). The
  confirmation covers the planning writes, the effect envelope in the design
  and Change Execute once Plan Review returns the plan stable.
- **Checks before the scaffold.** The name check and the bootstrap preflight
  passed (OpenSpec 1.14.1, `spec-driven`). The workspace helper created the
  branch and the worktree (Paseo workspace `wks_22ddb57b39a1b6ec`). In the
  worktree, `--verify-session` returned `ready-for-scaffold`, and the
  ordinary preflight passed after the scaffold.
- **Base and publication.** The base is `origin/main@0d9942017` plus one
  docs commit, `001383614`, which was unpublished at planning. By Plan
  Review round 3 it had been published: `origin/main` contains it. Task
  10.1 merges `origin/main`, which contains P, into this branch. Policy:
  balanced.
- **Session trace.** The planner session that agreed the meaning with the
  owner is Paseo agent `26fdb52c` (Pi session
  `01a1eca4-9a47-710f-8e60-2e6c1bc0f38d`). This plan was written in the
  session it launched in the change's worktree, Paseo agent
  `174d37e2-bf34-4656-bbac-91233cc4e551`.
- **Improvement packet scan.** All ten active packets were read by title
  and purpose. None is used, edited or given a disposition:
  `bugs/kit-work-return-across-worktrees`,
  `bugs/persist-isolated-review-results`,
  `features/add-bounded-cheap-classifier`,
  `features/area-based-test-selection`,
  `features/cross-platform-line-endings`, `features/domain-packs` (it
  mentions ledgers, but as content for domain packs, not as tooling),
  `features/guard-bulk-rewrite-commands`,
  `features/live-check-design-lessons`,
  `features/optimize-harness-context-compaction` and
  `features/title-close-and-resume-job-workers`.
- **Overlap.** One other change is active: `adopt-placement-decision` (P).
  It edits design text in K, including F and worked examples under
  `K/templates/examples/`, but none of the passages this change edits (the
  research item of F and the research templates and examples). It creates
  no files under `K/bin/`. Every other `change/*` branch is merged into the
  base.

## What Changes

Everything is new v2 tooling under `K/bin/`, using Node's built-in modules
only, as C1 did. Nothing is wired into `./osgk`.

1. **Record writer and reader.** The writer writes an entry's record
   header (number or version, kind, record, target, action, route, date,
   session, source, purpose, authority, base and summary, then the entry's
   declared properties). It numbers ledger entries in order, gives an
   artifact's update entries the next version, and pre-fills the template's
   headings, so the agent writes only the bodies. The reader parses each
   entry back into its header and body. It refuses a duplicate header key
   or a property the catalogue does not declare.
2. **Derived state.** Idea state, change state and sequence item status
   (not started, underway, delivered, dropped) are derived only from what
   the adopted text states. Change state follows P's adopted text:
   - active while an unmerged `change/<name>` branch exists;
   - archived once its archive folder is on the default branch;
   - withdrawn when only `archive/change/<name>` holds it (owner, round 3,
     A).
   A change folder on the default branch no longer counts as active. Where the text does not settle a case, the tool
   reports the case as undetermined and the gap is written up for the owner
   to route. No state is invented here. The confirmed meaning said such a
   gap is "written up as a follow-up". The v2 follow-up list does not exist
   in this repository yet, so each gap is an entry in `design-gaps.md` that
   the owner routes to a follow-up, an improvement packet, W1, W2 or C3.
   The gaps that bear on P or W1 are raised with the planner at the P check
   (task 8.3) and the W1 stop (task 9.1), not only at acceptance.
3. **`sequence-status`.** The helper that open item 34 makes a condition of
   derived status. It prints each item with its status, the change behind
   it and the commit it read.
4. **The grouped view.** It shows an entry with the reviews, dispositions
   and supersessions that refer to it, using `of:`, and groups evidence by
   `task` (open items 7 and 8).
5. **Git storage, by the owner's option 3 and P's conditions.**
   - Commits to `ideas` use B3's plumbing method, with no checkout. The
     old-tip guard refuses the commit if `ideas` moved since it was read.
     The commit is then rebuilt on the new tip and retried, but only when
     the new commits touch none of its paths; otherwise it stops and names
     them (P's adopted rule).
   - Publishing `ideas` (the part of helper H14 that follow-ups need)
     retries when a push is rejected, and never forces.
   - The reader reads records on `change/*` branches, local and published,
     without a checkout.
6. **The `follow-up` helper.** Its five verbs: `add`, `list` with its five
   filters (`--for`, `--origin`, `--new-idea`, `--unconfirmed`,
   `--orphaned`), `point`, `done` and `drop`. Drafts are files in the
   working tree's `follow-ups/` folder, which P makes ignored on the default
   branch. `list` shows the committed `ideas` tip and any drafts not yet
   committed, from every registered worktree of the repository, each with
   the checkout it is in. A new command, `record.mjs drafts`, lists the
   uncommitted idea and follow-up drafts. `sequence-status` reports an
   idea's uncommitted drafts as a finding (owner, round 3, B).
7. **The research report's `kind` property becomes `basis`.** The report
   entry has the header line `kind: report` and also a property
   `kind: answered | supplied`, so a reader cannot tell them apart and the
   template cannot round-trip. The property is renamed in F's research item,
   in two phrases of F that name its value as a `kind` (`idea.intent` ›
   `record-evidence` and `research.execute`'s return; owner, Plan Review
   round 1, RF3), in `K/templates/research/report.md` and its two
   examples, and in the two lines of `K/bin` that name it.
8. **The parts W1 defines.** These stayed in this change, and execution
   stopped at a recorded blocker until W1 was adopted (decision 1). Plan
   Review round 6 planned them from W1's adopted text (design D10):
   - helper `ledger-query`, for review coverage, the round count, the open
     items, earlier acceptance results and the recorded execution
     approval;
   - helper `chain-reader`, which reads a target's records at a named
     commit in one call;
   - helper `idea-state`, the command form of the derived idea state.

   The follow-up facts are those `follow-up` already observes, each shown
   against its F entry. `follow-up list --json` gains the host limit.
9. **Each command prints its contract (owner, round 6, Q6-1).** The six
   commands this change builds are `record-header` (`record.mjs write`),
   `sequence-status`, `follow-up`, `ledger-query`, `chain-reader` and
   `idea-state`. Each prints, at use, the part of its F Definition that a
   card does not show, read from F at run time. Their "Not built yet"
   paragraphs are removed from F. The two A1d sentences in F's `follow-up`
   are replaced with the draft method this change built.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. K is non-normative and outside the release payload
(`.openspec-kit/distribution.txt` does not list it). No accepted OpenSpec
requirement changes, so `.openspec.yaml` sets `skip_specs: true` (design,
"Specification impact").

## Boundaries and non-goals

- No change to the v1 kit: `./osgk`, `.openspec-kit/`, `.agents/`, `tests/`
  and the release payload stay as they are. Wiring these helpers into
  `osgk <name>` is C3's command skeleton.
- No action or route commands, and no commit trailers chosen here. The
  route commands that call the commit and publish functions are C3's.
- Creating the branch `archive/change/<name>` for a withdrawn change, and
  the `.gitignore` lines on the default branch, belong to the routes and
  commands that P assigns them to. This change only reads that branch.
- Drafts are found on this host only: in the primary checkout and the
  registered worktrees of the repository. A draft on another host, or in a
  clone that is not a worktree of the repository, is not seen, and the
  output says so.
- How `change.complete` settles follow-ups is C6's. A planner session
  started from a follow-up is R2's.
- The helper `active-changes` that P proposes is not built here as a
  command. This change builds the function that reads change branches; P's
  helper can wrap it later.
- Design text changes only for the `basis` rename (design D4) and for the
  edits of design D10 to the six commands this change builds (owner, round
  6, Q6-1). Gaps found in the adopted text are reported, not fixed here,
  except G4 and G10 (owner, round 3) and G13 (owner, round 6). The A1d
  sentence in `routing.focus` is not edited; that is gap G18.
- Not built here, though W1 defines them: the facts `admission` observes
  (C3), `review-baseline`, `checkpoint-publish` (C6) and `active-changes`
  (design D10).
- No roadmap writes. No push to a real remote: every push in the checks
  goes to a bare repository in a temporary folder. No Windows host.

## Impact

- **New files:** `K/bin/lib/records.mjs`, `K/bin/lib/git-store.mjs`,
  `K/bin/lib/state.mjs`, `K/bin/lib/view.mjs`, `K/bin/lib/follow-ups.mjs`,
  `K/bin/record.mjs`, `K/bin/sequence-status.mjs`, `K/bin/follow-up.mjs`
  and `K/bin/check-records.mjs`; at round 6, `K/bin/lib/ledger.mjs`,
  `K/bin/lib/chain.mjs`, `K/bin/lib/contract.mjs`,
  `K/bin/ledger-query.mjs`, `K/bin/chain-reader.mjs` and
  `K/bin/idea-state.mjs`.
- **Changed files:** F (the research item, and one phrase each in
  `idea.intent` and `research.execute`; the Definition and Kit source of
  the six commands of design D10), `K/templates/research/report.md`,
  `K/templates/examples/research/report.md`,
  `K/templates/examples/research-run.md`, `K/bin/check-framework.mjs` (the
  property-value check), `K/bin/lib/framework.mjs` (one comment) and
  `K/README.md` (the new scripts).
- **Readers:** C3 and later items, which build commands on these modules.
  The owner reads results through the scripts' output.
- **Checks:** `node bin/check-framework.mjs` and `node bin/check-server.mjs`
  in K must stay clean; `node bin/check-records.mjs` is new.
- **Branch:** two merges of `origin/main` into `change/build-ledger-layer`
  (tasks 10.1 and 11.1). Nothing is rebased.

## Evidence and Acceptance Plan

Results go in `evidence.md` in this folder. The gaps found go in
`design-gaps.md`. `check-records.mjs` is the durable check (design D12).
No live behaviour check is run: K governs no agent, and no v2 card is used
in live work yet (design, "Agent-behaviour surfaces").

### Automated Evidence

Items 1 to 6 and 9 to 12 are sections of `node bin/check-records.mjs`, run from K. It
prints one `ok` or `FAIL` line per section and exits 1 on any failure. Its
other sections (numbering, derived states) are listed in design D12.

#### Automated Evidence 1: Every template round-trips

- **Check:** for each of the 17 catalogue entries with a kit template, the
  writer writes an entry and the reader reads it back. Every entry in the
  worked examples under `K/templates/examples/` is read and written again.
- **Expected result:** the fields read back equal the fields written; the
  written headings equal the template's headings; every example entry is
  written again byte for byte. A duplicate key and an undeclared property
  are each refused with an error naming the key.

#### Automated Evidence 2: `sequence-status` on a real sequence

- **Check:** in a scratch clone, roadmap action-framework at the base is
  replayed as a v2 sequence on `ideas`, with origin and completion entries
  for its done items and origin entries for the two active changes, P and
  C2 (design D12). Then `sequence-status` runs. A small synthetic sequence
  covers `dropped`.
- **Expected result:** B1, B1b, B3 and C1 are delivered; P and C2 are
  underway; the other eleven items are not started; the dropped item is
  dropped. The output names the change behind each started item and the
  commit read.

#### Automated Evidence 3: The grouped view on the examples

- **Check:** the grouped view over `change-ledger-run.md`,
  `idea-ledger-run.md`, `idea-run.md` and `research-run.md`.
- **Expected result:** the groups listed in design D8 are present, for
  example evidence entries 4, 5 and 6 under tasks 1, 2 and 3, and those
  entries cited by review entry 8 and acceptance entry 9.

#### Automated Evidence 4: A change branch is read without a checkout

- **Check:** a ledger on an unmerged `change/*` branch is read once from a
  local branch and once from a published branch with no local copy.
- **Expected result:** both are read; the working tree, index and `HEAD`
  of the reading checkout are unchanged. A change kept only on
  `archive/change/<name>` is reported `withdrawn`, not active. A change
  with both branches is active. A change folder on the default branch
  with no branch is not active.

#### Automated Evidence 5: Guarded commit and publish retry

- **Check:** a commit to `ideas` while another commit moves the tip
  between read and update; a publish to a local bare repository whose
  `ideas` moved since the last fetch. A fresh clone that has only the
  published `ideas` commits and publishes. A commit to a branch checked
  out in a worktree.
- **Expected result:** the guard refuses the first attempt; the retry
  succeeds on the new tip; both writes are present. The rejected push is
  retried after a fetch and a rebuild, without force; both writes are on
  the bare repository's `ideas`. A rebuild that would overwrite another
  write to the same file stops and reports, with the drafts kept. So does
  a rebuild where another commit changed the file and then changed it
  back. The fresh clone's commit has the published tip as its parent, not a new
  root, and its publish is a fast-forward. The commit to a checked-out
  branch is refused.

#### Automated Evidence 6: A follow-up from another branch is listed

- **Check:** a follow-up is added in a worktree on a `change/*` branch and
  committed to `ideas`; `list` runs in a checkout on the default branch;
  then the follow-up is published and listed from a second clone. Each
  filter and each verb is run.
- **Expected result:** the follow-up is listed in both places; each filter
  returns exactly the expected ids, and `--orphaned` includes a follow-up
  for a withdrawn change; each verb changes only the header fields the
  design names. `list --json` is `{followUps, unreadable, limit}`, and each
  follow-up fact of design D10 is asserted through its call (round 6).

#### Automated Evidence 10: Uncommitted drafts are found

- **Check:** an idea draft is written in the primary checkout and a
  follow-up draft in a worktree on `change/x`. Then, from a worktree on
  `change/y`, run `record.mjs drafts`, `follow-up list` and
  `sequence-status`. Commit both drafts and run the three again.
- **Expected result:** before the commit, each draft is reported as
  uncommitted, with the checkout it is in. `record.mjs drafts` lists both;
  `follow-up list` lists the follow-up; `sequence-status` names the idea
  draft as a finding and does not change any status because of it. After
  the commit, none is reported as uncommitted. A leftover copy of an
  earlier committed version is reported by `record.mjs drafts` as a stale
  copy, not as uncommitted, and never hides the committed follow-up
  (Change Review round 1, CR1-1). This is the roadmap's proof line for C2.

#### Automated Evidence 7: The design text still checks clean

- **Check:** from K, `node bin/check-framework.mjs` and
  `node bin/check-server.mjs`.
- **Expected result:** 41 `ok` lines and no failure; `0 problems`.

#### Automated Evidence 8: The plan validates

- **Check:** `openspec validate build-ledger-layer --strict`.
- **Expected result:** valid.

#### Automated Evidence 9: The ledger query answers review rounds

- **Check:** check section 13 (design D12). In a scratch repository, a
  change's ledger and its idea's ledger hold review, review disposition,
  acceptance and blocker entries, and an archived change has a ledger.
  Every query of design D10 runs, at the tip and at an earlier commit.
- **Expected result:** `rounds` gives the round recorded so far across
  both ledgers. `--kind review --of <baseline>` finds the review entry for
  a reviewed baseline and none for another. The other queries give the
  expected entries and values, and the archived ledger is read. Each
  refusal names its cause. The reading checkout is unchanged. This is the
  roadmap's proof line for the ledger query.

#### Automated Evidence 11: The chain reader and the idea state

- **Check:** check sections 14 and 15 (design D12).
- **Expected result:** the chain reader returns every record of a change
  and its idea, with its path and commit. It finds the approval commit
  and says the design changed after it and the proposal did not. It lists
  the ticks and the delivered work, and reads at an earlier commit and
  from an archive. `idea-state` gives each idea state of design D6.

#### Automated Evidence 12: Each command prints its contract, and F is edited as approved

- **Check:** check section 12 and `check-framework.mjs` (design D10, D12).
- **Expected result:** each of the six commands prints the rest of its F
  Definition in its usage text, after its readable output and after a
  refusal, and not with `--json`. `record-header` and `sequence-status`
  have nothing more to print. In F, the six have no "Not built yet"
  paragraph, `checkpoint-publish` still has it, and `follow-up` no longer
  names A1d. `check-framework` gives 41 `ok`.

### Human Acceptance

#### Human Acceptance 1: The gaps are routed

- **Check:** at acceptance, the owner reads `design-gaps.md`: each case the
  adopted text did not settle, what the tool does now and a suggested
  destination. Gaps that bear on P or W1 may already have been raised at
  tasks 8.3 and 9.1; the owner's earlier answers are recorded there. The
  open gaps are G1 to G3, G5 to G9, G11, G12 and G14 to G19; G4, G10 and
  G13 are closed.
- **Expected result:** the owner names a destination for each gap (for
  example a follow-up, W1, W2, C3 or an improvement packet), or accepts the
  interim behaviour.
