# Tasks

Short names as in `design.md`: K is `openspec-kit2/`, F is
`K/framework.md`. The tasks come from the design at this plan's checkpoint.
Run every command from this change's worktree; run K's scripts from K.
Record each task's result in `evidence.md` in this folder. Each section of
`K/bin/check-records.mjs` is added by the task that builds what it checks,
so the check grows with the work.

## 1. A known start state

- [x] 1.1 Record the start state in `evidence.md`: branch, `HEAD`, a clean
  K, from K `node bin/check-framework.mjs` (41 `ok`, no failure) and
  `node bin/check-server.mjs` (`0 problems`), and the status of P and W1
  (each: branch tip, and whether its change is archived on the default
  branch). Proof: the outputs recorded. Any other check result stops the
  work and goes to the planner.

## 2. The research report's property is `basis` (design D4)

- [x] 2.1 Make exactly the nine edits in D4's table, including the two
  phrases of F in `idea.intent` › `record-evidence` and `research.execute`'s
  return. Proof: from K,
  `grep -rn "kind (answered\|kind: answered\|kind: supplied\|kind answered\|kind supplied" .`
  finds nothing; `node bin/check-framework.mjs` gives 41 `ok` and no failure;
  `node bin/check-server.mjs` prints `0 problems`; `git diff --stat` shows
  only the six files D4 names. A property reference to `kind` found
  elsewhere in K stops the task and goes to the planner (D4).

## 3. Records are written and read mechanically (design D1 to D3)

- [x] 3.1 Build the reader and the lossless writer-back in
  `K/bin/lib/records.mjs`: the two file shapes, the entry grammar, header
  validation against the catalogue, sequence items and review lines, all as
  D2 says. Create `K/bin/check-records.mjs` with its output format and
  temporary-folder handling (D12) and sections 2 (examples round-trip) and
  3 (refusals). Proof: `node bin/check-records.mjs` prints `ok` for both
  sections and `0 problems`. An example that does not round-trip is
  recorded in `evidence.md` and `design-gaps.md` and stops the task for the
  planner (design, Risks).
- [x] 3.2 Build the writer in `records.mjs` (D3): numbering, versions, new
  file titles, appending, pre-filled `## ` headings, refusals. Add check
  sections 1 (templates round-trip, all 17 entries) and 4 (numbering and
  versions). Proof: the check prints `ok` for sections 1 to 4.
- [x] 3.3 Build `K/bin/record.mjs` with `write` and `read` (D1, D3). Proof:
  in a temporary folder, `record.mjs write` appends a change-ledger
  evidence entry twice (entries 1 and 2), `record.mjs read --json` returns
  both headers; a run with a missing `--summary` exits 1 and names it. The
  commands and outputs are recorded in `evidence.md`.

## 4. Records are stored in Git without a checkout (design D5)

- [x] 4.1 Build the readers in `K/bin/lib/git-store.mjs`: `readAt`,
  `listAt`, the default-ref rule and `changeBranches`, with the reading of
  a change's records local, published or both, and of archived changes.
  Add check section 5 (change branch read). Proof: the section prints `ok`,
  including the unchanged status, index and `HEAD`.
- [x] 4.2 Build `commitFiles` (D5, steps 0 to 8, including the choice of
  `old` from the published tip and the refusal of a checked-out branch) and
  the `record.mjs commit` command (`--branch`, `--message-file`, paths). Add
  check section 6 (guarded commit) and the scratch-clone function of D12.
  Proof: section 6 prints `ok` for the retry case, the conflict case, the
  clone with only `origin/ideas` (parent is that tip, no new root) and the
  checked-out branch refusal.
- [x] 4.3 Build `publishBranch` (D5, publish steps 1 to 4: `--porcelain`
  with `LC_ALL=C`, retry only on a `[rejected]` fetch-first or
  non-fast-forward line, and the rebuild with no merge base) and the
  `record.mjs publish --remote <name>` command. Add check section 7 and the
  push guard of D12. Proof: section 7 prints `ok` for the retry case, the
  conflict case, the fresh-clone fast-forward and both no-merge-base cases;
  a test push to a remote outside the temporary folder is refused by the
  guard before Git runs; every clone the executor made while debugging had
  its `origin` set by the scratch-clone rule (both recorded in
  `evidence.md`).

## 5. Statuses are derived from the records (design D6 and D7)

- [x] 5.1 Build `K/bin/lib/state.mjs`: item status, change state and idea
  state, each rule as D6's tables say, with `undetermined` and the gap id
  for each gap case. Create `design-gaps.md` with G1 to G10 of D11, each with
  the passage, the case, the interim behaviour and a suggested destination.
  Add check section 11 (derived states). Proof: section 11 prints `ok`;
  each D6 row has a fixture; each `undetermined` result names a gap listed
  in `design-gaps.md`.
- [x] 5.2 Build `K/bin/sequence-status.mjs` (D7). Add check section 8 (the
  replay of roadmap action-framework at `001383614`, with the clone set up
  as D12 section 8 says: `origin` repointed at once, `main` checked out, the
  two change branches never checked out; and the synthetic dropped item).
  Proof: section 8 prints `ok`: B1, B1b, B3 and C1
  delivered, P and C2 underway, the other eleven not started, the dropped
  item dropped. The printed output of the replay is copied into
  `evidence.md`.

## 6. Entries are shown with what refers to them (design D8)

- [x] 6.1 Build `K/bin/lib/view.mjs` (the `of:` grammar and the groups) and
  `record.mjs view`. Confirm each row of D8's table against the examples
  first, and record any correction. Add check section 9. Proof: section 9
  prints `ok` for every row; `record.mjs view` on `change-ledger-run.md`
  is recorded in `evidence.md`.

## 7. Follow-ups are written, committed and listed (design D9)

- [x] 7.1 Build `add` and `list` with its five filters in
  `K/bin/lib/follow-ups.mjs`, and `K/bin/follow-up.mjs`. Proof: in a
  temporary repository, `add` writes a draft whose header passes the reader
  and whose body has the nine headings; a second `add` with the same slug
  on the same day gets `-2`; a note without the nine headings is refused;
  `list` shows the draft as `uncommitted`.
- [x] 7.2 Build `point`, `done` and `drop` (D9), including the copy of a
  committed file into the drafts and the `note` clauses of gap G1. Add
  check section 10 (follow-ups across branches and clones, every filter,
  every verb). Proof: section 10 prints `ok`.

## 8. The delivery is documented and reconciled

- [x] 8.1 Update `K/README.md` as the Documentation Plan says. Proof: the
  four scripts are in the table, the "Records" section names the three
  commands and the check, and every command in it runs as shown.
- [x] 8.2 Complete `design-gaps.md` with any gap found during groups 3 to 7.
  Proof: every `undetermined` code path and every interim choice in the new
  modules names a gap in the file (a `grep -n "G[0-9]"` over `K/bin/lib`
  matches the file's ids).
- [x] 8.3 Check P's status (D11). If P is archived, compare its adopted
  text with D11's points and record each point as matching or different;
  any difference stops the work for a bounded Change Update. If P is not
  archived, record that; the comparison then belongs to the Change Update
  after W1 (D10, D11). In either case, list the gaps in `design-gaps.md`
  that bear on P (at least G4) in the record, for the planner to raise
  with the owner. Proof: the record in `evidence.md`.
- [x] 8.4 Run the full set: from K, `node bin/check-records.mjs`,
  `node bin/check-framework.mjs`, `node bin/check-server.mjs`; and
  `openspec validate build-ledger-layer --strict`. Proof: `0 problems`; 41
  `ok` and no failure; `0 problems`; valid. Outputs recorded in
  `evidence.md`.

## 9. The parts W1 defines (design D10)

- [x] 9.1 Check W1's status. If W1's change is not archived on the default
  branch, record a blocker in `evidence.md`: the unmet condition (W1 not
  adopted), what was delivered (groups 1 to 8, with the commit), and the
  next step: a Change Update after W1's adoption that plans H9, H17 and
  the ledger and follow-up facts from W1's text, compares the built parts
  with W1's and P's adopted text and plans any difference, and reruns the
  full check set on a base that contains P and W1 (D10). The record also
  lists the gaps in `design-gaps.md` that bear on W1 (at least G2 and G9),
  for the planner to raise with the owner. Checkpoint, and return to
  the planner. If W1 is archived, record that, checkpoint, and return to
  the planner for the same Change Update. Proof: the record in
  `evidence.md` and the checkpoint commit. This task does not build the
  W1 parts.

## 10. Alignment with P's adopted text, and drafts (Plan Review round 3)

Groups 1 to 9 are delivered at `93c4ef790`. This group makes the bounded
update that design D11 describes, plus the owner's additions A and B from
round 3. Ticked tasks above are not reopened.

- [x] 10.1 Bring P into the branch. Run `git fetch origin` and then
  `git merge --no-edit origin/main` in this worktree, with no rebase. Then,
  from K, run `node bin/check-records.mjs`, `node bin/check-framework.mjs`
  and `node bin/check-server.mjs`.
  - A merge conflict stops the work for the planner.
  - A check failure caused by P's text is recorded, then fixed in the
    task below whose scope covers it. A failure outside that scope stops
    the work for the planner.
  - Proof: the merge commit and its parents, and the three outputs, are
    recorded in `evidence.md`. `check-framework` gives 41 `ok`
    (`git merge-tree` of the merged tree gave 41 at round 3).
- [x] 10.2 Apply P's touched-paths rule in `commitFiles` (D5, step 8) and
  in `publishBranch` (D5, publish step 3, including the case with no merge
  base). Add the round-3 cases to check sections 6 and 7.
  - Proof: sections 6 and 7 print `ok`, with every earlier case still
    passing.
  - A file changed and then changed back stops with a conflict, both in
    the commit and in the publish.
- [x] 10.3 Change state per D6:
  - remove the rule that counts a change folder on the default ref as
    active;
  - add `archiveBranches` (D5), the `withdrawn` state, and the
    both-branches rule;
  - include withdrawn changes in `changeNames` and in `--orphaned` (D9);
  - remove the G4 interim code.
  Add the round-3 cases to sections 5, 10 and 11.
  - Proof: sections 5, 10 and 11 print `ok`.
  - A sequence item named only by a withdrawn change is not started.
- [x] 10.4 Build `listDrafts` (D5) and the `record.mjs drafts` command
  (text and `--json`). Make `follow-up list` read drafts from every
  checkout (D9), and make `sequence-status` print an idea's uncommitted
  drafts as findings (D7). Add the drafts part of section 10, which is
  Automated Evidence 10.
  - Proof: section 10 prints `ok`. The output of `record.mjs drafts` in
    the check's scratch repository, before and after the commit, is copied
    into `evidence.md`.
- [x] 10.5 Records and documents:
  - In `design-gaps.md`, mark G4 and G10 closed, each with the owner's
    round-3 decision and the code that replaces the interim behaviour. Add
    G13 as D11 states it, and keep the gap ids in code matching the list,
    so that section 11's id check passes.
  - In `K/README.md`, add `record.mjs drafts` to the "Records" section,
    with one sentence on which drafts are found and the host limit.
  - In `evidence.md`, remove the trailing spaces from the lines of the
    8.4 output block that have them; the text is otherwise unchanged.
  - Proof: section 11 prints `ok`, and the README section is reread
    against D5 and D9. The whitespace check of the staged change folder
    against the merge base, `git diff --cached --check $(git merge-base
    HEAD origin/main) -- openspec/changes/build-ledger-layer`, finds
    nothing.
- [x] 10.6 Run the full set on the merged base: from K, `node
  bin/check-records.mjs`, `node bin/check-framework.mjs` and `node
  bin/check-server.mjs`; then `openspec validate build-ledger-layer
  --strict`.
  - Proof: `0 problems`; 41 `ok` and no failure; `0 problems`; valid. The
    outputs are recorded in `evidence.md`.
  - This is the rerun of Automated Evidence 4 to 6 on a base that
    contains P. Section 8 still reads the fixed commit `001383614`, on
    purpose.
- [x] 10.7 Check W1's status again, as task 9.1 did. If W1 is not archived
  on the default branch, record the blocker in `evidence.md`: what group 10
  delivered (with the commit), the next step from task 9.1 without the P
  comparison (D10), and the gaps that bear on W1. Checkpoint, and return to
  the planner. If W1 is archived, record that, checkpoint, and return to
  the planner for the Change Update of D10.
  - Proof: the record in `evidence.md` and the checkpoint commit.
  - This task does not build the W1 parts.

## 11. The parts W1 defines, and the commands' contracts (Plan Review round 6)

Groups 1 to 10 were delivered at `f16f29a61`. This group builds design D10:
the parts W1 defines, the contract each command prints, and the F edits
the owner approved at Q6-1 (option 1). Ticked tasks above are not
reopened. Run every check from K.

- [x] 11.1 Bring W1 into the branch. Run `git fetch origin`, then `git
  merge --no-edit origin/main` in this worktree. Do not rebase. Then run
  `node bin/check-records.mjs`, `node bin/check-framework.mjs` and `node
  bin/check-server.mjs`.
  - A merge conflict stops the work for the planner. So does a check
    failure that no task of this group covers.
  - Proof: `evidence.md` records the merge commit and its parents, and
    the three outputs. The second parent contains
    `openspec/changes/archive/2026-11-18-weight-design-catalogue`.
    `check-framework` gives 41 `ok`.
- [x] 11.2 Add `K/bin/lib/contract.mjs` with `contractText(id)`, and make
  the six commands print their contract as D10 ("Printing the contract
  at use") says:
  - `record.mjs write` prints `record-header`'s contract;
  - every verb of `follow-up.mjs` prints `follow-up`'s;
  - `sequence-status.mjs` prints its own.

  Add section 12's contract part for these three.
  - Proof: section 12 prints `ok`. For `follow-up`, the printed text
    equals F's Definition after the first paragraph. `record-header` and
    `sequence-status` print no contract line. Every earlier section still
    prints `ok`.
- [x] 11.3 F edit (b): remove the "**Not built yet.**" paragraph from the
  Definitions of the six commands of D10, and append D10's Kit source
  sentence to each, with its script. `record-header` is the helper under
  Commands, not the preamble topic.
  - Proof: section 12's F part prints `ok`, and `check-framework` gives
    41 `ok`.
  - `git diff` of F against the merge commit of task 11.1 shows only
    these lines and those of task 11.4.
- [x] 11.4 F edit (c): in `follow-up`, replace the two sentences and
  append the Kit source sentence, word for word as D10 gives them. Do not
  edit `routing.focus` (gap G18).
  - Proof: `grep -c "left open for roadmap item A1d"` on F gives 1, the
    `routing.focus` sentence. Section 12 prints `ok`.
- [x] 11.5 Build the ledger query (`K/bin/lib/ledger.mjs`,
  `K/bin/ledger-query.mjs`) as D10 says: target resolution, both ledgers,
  `--at`, the order rule, the seven queries, and the refusals. Its usage
  and output print its contract. Add check section 13.
  - Proof: section 13 prints `ok`. This is Automated Evidence 9.
  - `evidence.md` records the output of `rounds` and of `--kind review
    --of <baseline>` from the section's scratch repository.
- [x] 11.6 Build the chain reader (`K/bin/lib/chain.mjs`,
  `K/bin/chain-reader.mjs`) as D10 says: the idea records, the change
  records, the approval commit, the proposal and design read at that
  commit with `changedSince`, the delivered work, and its contract. Add check section 14.
  - Proof: section 14 prints `ok` (Automated Evidence 11).
- [x] 11.7 Build `K/bin/idea-state.mjs` on `loadIdea`, as D10 says, with
  its contract. Add check section 15.
  - Proof: section 15 prints `ok` (Automated Evidence 11). D6's rules and
    section 11 are unchanged.
- [x] 11.8 Make `follow-up list --json` print the object `{followUps,
  unreadable, limit}`. Add to section 10 the JSON assertion and one
  assertion for each fact of D10's `follow-up` row. Write the facts table
  in `evidence.md`: for `follow-ups.open` and FN33 to FN37, the F
  Definition's words, the call that observes it, and the assertion.
  - Proof: section 10 prints `ok`, and each table row names its
    assertion.
- [x] 11.9 Records and documents:
  - In `K/README.md`, apply D10's round-6 row of the Documentation Plan.
  - `design-gaps.md` already carries G13 closed and G14 to G18 from this
    update. Name G14 in `ledger.mjs` and G17 in `chain.mjs`, and add
    those two, and only those, to section 11's fixed list of gaps that a
    code path must name. G15, G16 and G18 have no code path (round 7,
    Z3).
  - Proof: section 11 prints `ok`, and the README is reread against D10.
- [x] 11.10 Run the full set on the final tree: `node
  bin/check-records.mjs`, `node bin/check-framework.mjs`, `node
  bin/check-server.mjs`, the D4 search, then `openspec validate
  build-ledger-layer --strict`. Then run the whitespace check of the
  staged paths against `git merge-base HEAD origin/main`.
  - Proof: `0 problems`; 41 `ok` and no failure; `0 problems`; the D4
    search finds only `check-records.mjs`'s refusal case; valid; no
    whitespace error. `evidence.md` records the outputs.
  - This is the rerun of Automated Evidence 4 to 6 on a base that
    contains P and W1. Section 8 still reads `001383614`.
  - Checkpoint, and return to the planner for Change Review.

## 12. Change Review round 1 corrections

- [x] 12.1 Stale copies (design D5 and D9, CR1-1). In `listDrafts`,
  classify a `changed` file whose content equals an earlier committed
  version of that path on the tip's history as `stale`, and return the
  stale copies separately. `record.mjs drafts` prints them as
  `stale copy: <path> in <checkout>` and gives `stale` in its JSON;
  `follow-up list` and `sequence-status` ignore them. In
  `listFollowUps`, always list the committed row, list each draft beside
  it, and filter each row by its own header lines. In `point`, `done` and
  `drop`, replace a stale copy with the committed file before editing.
  - Proof: section 10's new "Stale copies" case (design D12 §10) passes.
    Remove the hand deletion of the leftover copies before the commit,
    and update the assertions that relied on a draft replacing the
    committed row.
- [x] 12.2 Run the planned Automated Evidence 10 case (CR1-2): the idea
  draft in the primary checkout, the follow-up draft in the `change/x`
  worktree, and `record.mjs drafts`, `follow-up list` and
  `sequence-status` run from a worktree on `change/y`, before and after
  the commit.
  - Proof: section 10 prints `ok`. `evidence.md` records the run and
    notes that 10.4 had run every command from the primary checkout.
- [x] 12.3 Use `pathToFileURL(resolve(process.argv[1])).href` for the
  "run as a script" test in `follow-up.mjs`, `sequence-status.mjs`,
  `ledger-query.mjs`, `chain-reader.mjs` and `idea-state.mjs` (CR1-3).
  - Proof: a check case runs one of them through a symlink and through a
    path that contains a space, and each prints its output.
- [x] 12.4 `state.mjs` `loadChange` reads no ledger for an `unknown`
  change, as D6 says (CR1-4).
  - Proof: a section 11 fixture with a merged `change/<name>` branch and
    no archive folder; the change's origin entry does not make the item
    `underway` or the idea `started`.
- [x] 12.5 `K/README.md` (CR1-5.1 to .3). Say that each command prints
  the rest of its Definition when there is one, and that for `record.mjs`
  only `write` is an F command. Split the "Records" paragraph by subject
  and wrap it like the rest of the README. Run the same-context rewrite
  over the new text and record it in `evidence.md`.
  - Proof: the README reread against D10; the reconciliation is recorded.
- [x] 12.6 Run the full set as in 11.10, and the whitespace check.
  - Proof: as 11.10. Checkpoint, and return to the planner for Change
    Review round 2.

## Workflow follow-up

- After group 12's delivery: Change Review round 2 (bounded, in the
  planner session), then acceptance, where the owner routes the gaps in
  `design-gaps.md` (Human Acceptance 1).
- Commit `001383614` is published: `origin/main` contained it at Plan
  Review round 3.
- P was archived before task 8.3, and group 10 corrected its differences.
  W1 was adopted before Plan Review round 6, which found no P text to
  correct after task 10.1 (design D10).
