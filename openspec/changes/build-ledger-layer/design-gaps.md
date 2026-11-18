# Design gaps found while building the ledger layer

Change `build-ledger-layer` (roadmap item C2). Each entry is a case the adopted
design text (`openspec-kit2/framework.md`, F) does not settle. The tool does
not invent an answer: it takes the interim behaviour below, and the code that
does so carries the gap id in a comment. The owner routes the gaps at
acceptance (Human Acceptance 1). A suggested destination is a suggestion only.
A closed gap (G4, G10, G13) keeps its entry, with the owner's decision and the
code that replaced the interim behaviour.

Short names: K is `openspec-kit2/`, F is `K/framework.md`.

## G1. `note` gains "one line", but the header allows one `note` line

- **Passage:** F, Information `follow-ups`: "`note` ... gains one line each
  time the follow-up is pointed at another target."
- **Case:** a follow-up pointed at another target twice, or pointed and then
  done. A second `note:` line would be a duplicate key, which the reader refuses.
- **Interim behaviour:** each addition is a clause appended to the single
  `note` line, separated by ` · ` (`point`, `done`, `drop` in
  `follow-ups.mjs`).
- **Suggested destination:** F, `follow-ups` (say the note is one line of
  clauses), or the follow-up template.

## G2. The form of the origin entry's `item` value

- **Passage:** `templates/change-ledger/origin.md`: "item: <the sequence
  item, or none for a single change>"; F, `sequence.item-status`: "a change's
  origin entry names it".
- **Case:** what the `item` value looks like: the item's number, its heading
  text, or its name.
- **Interim behaviour:** `state.mjs` accepts the item number (`3`) or the
  heading text (`3. Short name`) and nothing else.
- **Suggested destination:** the origin template and F, `sequence.item-status`
  (a W1 definition); bears on W1.

## G3. A follow-up's `route` is "the route that committed it", but `add` runs first

- **Passage:** `templates/follow-ups/follow-up.md`: "route: <the route that
  committed it>"; F, `follow-up` (`add` writes the file before any route runs).
- **Case:** what `add` writes in `route`.
- **Interim behaviour:** `add` requires `--route` from the caller and writes it
  as given.
- **Suggested destination:** C3 (route commands), which can set the route when
  it commits.

## G4. A withdrawn change cannot be derived

- **Passage:** F, command `session`: "a change counts from the commit that
  creates it until it is archived or withdrawn". How a withdrawn change is kept
  is decided by P (`adopt-placement-decision`, D5).
- **Case:** a change that was withdrawn: no branch, no folder and no archive
  folder at the default ref.
- **Status: closed** (owner, Plan Review round 3, decision A: "Approve").
  P is adopted. A withdrawn change is one that is not archived and has no
  unmerged `change/<name>` branch, but has an `archive/change/<name>` branch,
  local or published (F `active-changes` and `branch-cleanup`). With both
  branches the change is still active. A withdrawn change is listed, its
  ledger is not read, and an item named only by it is not started.
- **Code that replaces the interim behaviour:** `archiveBranches` in
  `bin/lib/git-store.mjs`; `changeState`, `changeNames` and `loadChange` in
  `bin/lib/state.mjs`; `--orphaned` in `bin/lib/follow-ups.mjs`. The default-ref
  folder rule and the `G4` tag in the code are gone.

## G5. The state of an idea with no intent entry

- **Passage:** F, "What closing is" and `schema/action-schema.md` §7: "an idea
  with an intent and no change naming it is not started on".
- **Case:** an idea whose artifact has no intent entry, and no closing
  disposition.
- **Interim behaviour:** `undetermined`, gap `G5`.
- **Suggested destination:** F, Information `idea-ledger` (state rules).

## G6. An item named by several changes whose states disagree

- **Passage:** F, `sequence.item-status`: "underway (a change's origin entry
  names it and the change has no completion entry), delivered (that change
  has a completion entry)".
- **Case:** two changes name the same item, one with a completion entry and
  one without.
- **Interim behaviour:** the item is `undetermined`, gap `G6`, and both
  changes are listed. When they agree the shared status is used.
- **Suggested destination:** F, `sequence.item-status`.

## G7. Whether a `realized` idea counts as closed

- **Passage:** F, "What closing is" lists absorbed, withdrawn and superseded
  as closing; the disposition `outcome` also has `realized`.
- **Case:** `follow-up list --orphaned` for a follow-up whose destination is a
  realized idea.
- **Interim behaviour:** a realized idea is not closed, so the follow-up is not
  orphaned.
- **Suggested destination:** F, `follow-up` (the `--orphaned` filter).

## G8. A concurrent update to a follow-up between draft and commit is not detected

- **Passage:** F, `follow-up`, Effects: the verbs change the draft file and
  commit nothing; a route commits it later.
- **Case:** another session changes the committed follow-up after a draft was
  made from it. The draft records no base commit.
- **Interim behaviour:** the old-tip guard covers moves during the commit call
  only. A same-path change by another session is a conflict at commit time;
  nothing earlier detects it.
- **Suggested destination:** C3 (route commits), or a base line in the draft.

## G9. `add` takes its header from "the session's label", which does not exist yet

- **Passage:** F, `follow-up`, "What `add` fills in": "It writes the record
  header from the session's label".
- **Case:** `session-label` is C3's work; nothing supplies the label today.
- **Interim behaviour:** `add` takes the header fields from the caller
  (`--action`, `--route`, `--session`, `--source`, `--purpose`, `--base`,
  `--idea` or `--change`).
- **Suggested destination:** C3; bears on W1 (task 9.1).

## G10. Uncommitted follow-ups are visible in the current checkout only

- **Passage:** F, `follow-up`, Kit source: how uncommitted follow-up files
  become visible to the next action is left to A1d, which is done and built
  none of it; `K/docs/rule-mechanics.md` lists it as still to build.
- **Case:** a draft written in another worktree or checkout.
- **Status: closed** (owner, Plan Review round 3, decision B: "Approve").
  Drafts are visible across every worktree registered with this repository,
  on this host. A draft in another host's checkout, or in a clone that is not
  a worktree of this repository, is not seen, and each caller says so.
- **Code that replaces the interim behaviour:** `listDrafts` in
  `bin/lib/git-store.mjs`, used by `record.mjs drafts`, `follow-up list` and
  `sequence-status`. The `G10` tag in the code is gone.

## G11. An idea ledger with dispositions of different outcomes

- **Passage:** F, Information `idea-ledger`: "dispositions (withdrawn, became,
  absorbed, superseded, realized)". Nothing says which one counts when a ledger
  holds more than one.
- **Case:** for example a `withdrawn` and a later `realized` disposition. A
  `became` entry alone is not a conflict: it records the change an idea became.
- **Interim behaviour:** `undetermined`, gap `G11`, when the non-`became`
  dispositions have different outcomes; a repeated outcome is read as that outcome.
- **Suggested destination:** F, Information `idea-ledger`.

## G12. What `point`, `done` and `drop` do to a follow-up that is already finished

- **Passage:** F, `follow-up`, and D9 of this change: the verbs set `status`
  to `open`, `done` or `dropped`; nothing says which starting states are allowed.
- **Case:** `point` on a done or dropped follow-up; `done` or `drop` on a
  follow-up that is already done or dropped; `done` on an unconfirmed one.
- **Interim behaviour:** all three refuse a done or dropped follow-up with a
  line naming its status; `done` and `drop` accept an unconfirmed or open one.
- **Suggested destination:** F, `follow-up` (the verbs' allowed states).

## G13. F's `follow-up` command leaves open how the next action reads drafts

- **Passage:** F, command `follow-up` (W1 moved the text there from the
  `follow-ups` rule, "In every action"): "How it finds them is left open
  for roadmap item A1d" and "How it does so is left open for roadmap item
  A1d".
- **Case:** the roadmap now gives that question to C2 (`42d0bb2cb`), and this
  change builds the reader (`listDrafts`, D5), but the sentences still name
  A1d.
- **Closed at Plan Review round 6.** The owner answered Q6-1 with option 1
  (2026-11-18). Design D10 (c) replaces both sentences with the method
  `listDrafts` uses and adds a Kit source sentence (task 11.4). The same
  pointer in `routing.focus` was outside that answer and is G18.

## G14. The ledger query's open-items form and matching rules

- **Passage:** F, command `ledger-query`: "Every action command also runs
  it at the action's start for the open lines of the target's ledgers
  addressed to the action"; the queries `--kind <kind> [--of <entry or
  commit>]`, `rounds` ("across both ledgers") and `next-finding` ("the next
  finding number").
- **Case:** the query list has no form for the open items. F does not say
  how an entry names a commit (a review entry has no baseline property),
  which entry is the latest when the two ledgers have entries of the same
  date, or what a finding number counts.
- **Interim behaviour** (`lib/ledger.mjs`, design D10):
  - `open-items --action <action>` returns the routed lines and the
    blockers, kept apart.
  - A commit matches an entry's `of` or `base` by prefix.
  - Order is by `date`, then by entry number; on a same-date tie between
    ledgers, the ledger changed by the later commit wins.
  - `next-finding` counts the lines of one review entry.
- **Suggested destination:** C3, whose action commands first run the
  query, or the next edit of F's `ledger-query`.

## G15. F's commands are `osgk <name>`, and this change builds scripts

- **Passage:** F, Commands: every command is called as `osgk <name> …`.
- **Case:** this change builds `node openspec-kit2/bin/<name>.mjs`.
  Wiring them into `osgk` is a non-goal (C3's command skeleton).
- **Interim behaviour:** the scripts are the built commands; their usage
  text names the script.
- **Suggested destination:** C3's command skeleton.

## G16. `record-header`'s first paragraph is over the 600-byte limit

- **Passage:** S §8, "A command's first paragraph": "in about 80 words
  (600 bytes) at most".
- **Case:** the first paragraph of F's `record-header` helper is 623 bytes.
  Once its "Not built yet" paragraph is removed (D10), a card shows only
  that paragraph.
- **Interim behaviour:** unchanged; the approved edit removes only the
  mark and adds a Kit source sentence.
- **Suggested destination:** W2's card budget check, or the next edit of
  F's `record-header`.

## G17. The chain reader's "approval commit" is not recorded anywhere

- **Passage:** F, command `chain-reader`: "the proposal and design at
  their approval commit, and whether either has changed since".
- **Case:** no record names the approval commit.
- **Interim behaviour** (`lib/chain.mjs`, design D10): the latest commit
  that adds a change-ledger entry written by `change.propose`. When there
  is none, the approval is `unknown` and `changedSince` is `undetermined`.
- **Suggested destination:** C3, which builds `change.propose`'s route, or
  a property of the origin entry.

## G18. `routing.focus` still leaves draft reading to A1d

- **Passage:** F, rule `routing.focus`, "Governed commits": "the next
  action reads those paths themselves, by a method left open for roadmap
  item A1d (command `follow-up`)".
- **Case:** after D10 (c), command `follow-up` states the method, but this
  sentence still names A1d. It was outside the edit the owner approved at
  Q6-1.
- **Interim behaviour:** none needed in the code.
- **Suggested destination:** the next edit of F, to point the sentence at
  command `follow-up` alone.

## G19. F `follow-up` still says "written in this checkout"

- **Passage:** F, command `follow-up`, Definition: `list` "also gives the
  follow-up files written in this checkout and not yet committed onto the
  `ideas` branch".
- **Case:** the next sentence, approved by the owner at Q6-1, says the
  drafts are found in the primary checkout and every registered worktree.
  The two disagree. Changing the first sentence is outside the approved
  wording (Change Review round 1, CR1-5.5).
- **Interim behaviour:** none needed. The code follows the approved
  sentence.
- **Suggested destination:** the next edit of F, to drop "in this
  checkout".
