# Design-text drafts

The exact words this change puts into K's design text. Short names as in
`design.md`. Each section says where the text goes and what the executor
may change. "From" text is found by its words, not by line number. Each
must be found exactly once under the heading its section names before it
is replaced (task 5.1); the same words under another heading are left as
they are. S wraps its lines, so search S with the line ends turned into
spaces. The
executor may fix a typing error and re-wrap lines. Any other change of
wording returns to the planner.

No rule's Statement, Summary or `Applies` value is edited, and no
action's records or routes. One sentence of one step is replaced, only
on the owner's yes (section 11).

## 1. F: seven helpers are built

For each helper below, under its own heading in "# Commands": remove the
paragraph that begins `**Not built yet.**` and the blank line after it,
and add one sentence at the end of its Kit source. Several commands carry
the same first words, so remove only the paragraph under the heading
named. The `admission` paragraph is word for word the paragraph of
`change.write` and of `execution-stop`; those two stay.

**`active-change-paths`** (heading `## active-change-paths · Active change paths`). Remove:

> **Not built yet.** Until it is built, list the active changes (`active-changes`) and read, for each one, its design and `git diff --name-only` between the qualified default and its branch.

Add at the end of its Kit source:

> Built by change `planning-action-commands` (roadmap `action-framework`, item C3b) as `openspec-kit2/bin/active-change-paths.mjs`, which removed the "Not built yet" paragraph.

**`active-changes`** (heading `## active-changes · Active changes`). Remove:

> **Not built yet.** Until it is built, list by hand with Git the `change/<name>` branches, local and remote-tracking, that the qualified default does not contain, and read each change's files at its tip with `git show`.

Add at the end of its Kit source:

> Built by change `planning-action-commands` (roadmap `action-framework`, item C3b) as `openspec-kit2/bin/active-changes.mjs`, which removed the "Not built yet" paragraph. It does not fetch (the change's design D5).

**`admission`** (heading `## admission · Admission`). Remove:

> **Not built yet.** Until it is built, an action that needs it cannot go on: stop and report it.

Add at the end of its Kit source:

> Built by change `planning-action-commands` (roadmap `action-framework`, item C3b) as `openspec-kit2/bin/lib/action-admission.mjs`, which removed the "Not built yet" paragraph. It is a library that the action commands run; it has no `osgk` entry. Until roadmap item R2 it cannot observe the owner's direction to enter, which is the owner naming the command (the change's `design-gaps.md`).

(The file was `bin/lib/admission.mjs` until `main` was taken in: design
D15. Task 10.2 changes the name in F's sentence.)

**`openspec-show`** (heading `## openspec-show · OpenSpec show`). Remove:

> **Not built yet.** Until it is built, run `openspec show <name> --json` (with `--type spec|change`, and `--deltas-only` for a change's delta inventory), the call it wraps.

Add at the end of its Kit source:

> Built by change `planning-action-commands` (roadmap `action-framework`, item C3b) as `openspec-kit2/bin/openspec-show.mjs`, which removed the "Not built yet" paragraph.

**`project-context`** (heading `## project-context · Project context`). Remove:

> **Not built yet.** Until it is built, read by hand OpenSpec's lists (`openspec list --json` and `openspec list --specs --json`), the active changes (`active-changes`) and the project's configuration with its publication policy.

Add at the end of its Kit source:

> Built by change `planning-action-commands` (roadmap `action-framework`, item C3b) as `openspec-kit2/bin/project-context.mjs`, which removed the "Not built yet" paragraph. With no remote, the default branch is the branch the primary checkout has checked out (the change's `design-gaps.md`).

**`target-creation-check`** (heading `## target-creation-check · Target creation check`). Remove:

> **Not built yet.** Until it is built, run today's `./osgk target-creation-check`, which does this work.

Add at the end of its Kit source:

> Built by change `planning-action-commands` (roadmap `action-framework`, item C3b) as `openspec-kit2/bin/target-creation-check.mjs`, which removed the "Not built yet" paragraph. It reads what Git can see: the default branch, the local and remote-tracking branches, the registered worktrees and the marker paths. It does not read open pull requests, and its coverage line says so (the change's `design-gaps.md`).

**`worktree`** (heading `## worktree · Worktree`). Remove:

> **Not built yet.** Until it is built, run today's `.openspec-kit/bin/paseo-workspace.mjs --change <name> --checkpoint <commit>`, which creates or reuses the change's worktree with `--apply` and checks placement with `--verify-session`.

Add at the end of its Kit source:

> Built by change `planning-action-commands` (roadmap `action-framework`, item C3b) as `openspec-kit2/bin/worktree.mjs`, which removed the "Not built yet" paragraph. It makes the worktree with plain Git under `.osgk-worktrees/` in the project and makes no harness workspace; roadmap item S decides the final place (the change's `design-gaps.md`).

After the removal, the first paragraph of each Definition is the one a
card shows (S §8, "A command's first paragraph"). The executor changes no
other word of the seven Definitions.

## 2. F: `follow-up` (C2's gaps G3 and G8)

**"What `add` fills in".** Add at the end of the paragraph:

> It writes `route: pending`. The route's command that commits the file writes the route's name there.

**After the paragraph that begins `**Committing.**`,** add this paragraph:

> **A draft made from a committed file.** When `point`, `done` or `drop` changes a follow-up that is already committed, the draft it writes begins with one comment line that names the `ideas` commit it was made from and the session that made it. The route's command commits only the follow-up drafts of its own session. Before it commits such a draft, it checks that no later commit on `ideas` changed the file. If one did, it commits nothing and names the file, and the action reads the file again and applies its change again. Otherwise it removes the comment line and commits.

**Kit source.** Add at the end:

> Change `planning-action-commands` (roadmap item C3b) settled two cases that `build-ledger-layer` left open (its `design-gaps.md`, G3 and G8): who writes `route`, and a committed follow-up that changes after a draft was made from it.

## 3. F: `record-header`

**Definition.** Add this paragraph after the one paragraph it has:

> **In a session.** In a session with a GOVERNED label the command takes the idea or change, the action, the session and the base commit from the label, the session's reference and Git, and refuses an option that the label supplies. It writes `route: pending` unless the route is given, and the route's command writes the route's name on each entry it commits. Outside a session, every field is given as an option.

**Kit source.** Add at the end:

> Change `planning-action-commands` (roadmap item C3b): the header from the label, as `follow-up add` has it since C3a, and `route` written at the commit, because an entry is often written before the route is chosen.

## 4. F: `ledger-query` (C2's gap G14)

**"The queries".** Add this item at the end of the list:

> - `open-items --action <action>`: the open lines of the target's ledgers addressed to the action, and any blocker that stopped it, kept apart. This is the query every action command runs at the action's start.

**After the list,** add this paragraph:

> **How entries are matched and ordered.** A commit named in `--of`, or in an entry's `of` or `base`, matches by prefix. The latest entry is the one with the latest date, then the highest entry number in its ledger. When entries of the two ledgers have the same date, the ledger that the later commit changed comes later. `next-finding` counts the lines of one review entry.

**Kit source.** Add at the end:

> Change `planning-action-commands` (roadmap item C3b) made the interim rules of `build-ledger-layer` (its `design-gaps.md`, G14) the stated form.

## 5. F: `chain-reader` (C2's gap G17)

**After the paragraph that begins `**What it reads and returns.**`,** add
this paragraph:

> **The approval commit.** A change's approval commit is the commit that the route `meaning written` of `change.propose` made on the change's branch. It is found by its trailers, `Osgk-From: change.propose`, `Osgk-Route: meaning written` and `Osgk-Target: change/<name>` for this change; the latest such commit counts. With no such commit the approval commit is unknown, and whether the proposal or the design has changed since is undetermined.

The third trailer was added at Change Review round 1 (finding RF5): the
built code required it and the first draft left it out, so that another
change's approval commit in the branch's history would have counted.

**Kit source.** Add at the end:

> Change `planning-action-commands` (roadmap item C3b) defined the approval commit (`build-ledger-layer`, `design-gaps.md`, G17).

## 6. S §1 and §7: one call for a transition, and the commit of a `became` disposition

**§1, "Lifecycle".** After the diagram and the two sentences that follow
it ("Everything mechanical lives in commands. …"), add this paragraph:

> **One call for a transition.** The agent takes a route by running the command of the action it is in, with the route's name. That one call does steps 1 to 3: it commits the route, and when the target action is built and continues in the same session, it runs that action's helpers and renders it. So a route is committed also when its target is not built yet or runs in another session. Change `planning-action-commands` (roadmap item C3b) built it this way.

**§7, "Where a commit lands", third item.** Replace its first sentence:

> `change.propose`'s route makes one commit on `change/<name>` and one on `ideas`.

with:

> `change.propose`'s route makes one commit on `change/<name>` and then one on `ideas`. Its command writes the id of the first into the `target` of the idea's `became` disposition before it makes the second, and a route run again after the first commit makes only the second.

## 7. S §8b: how a card reaches the session

**After the paragraph that begins `**How the command knows.**`,** add this
paragraph:

> **How a card reaches the session whole.** A harness may cut or refuse a command's output, and a card is larger than one tool result may be. So an action command prints the card in numbered parts, each under the harness's limit. Each part says in its first line that the card is not complete, and ends with the exact command for the next part; the last says that the card is complete. The card's run block gives the number of parts. Change `planning-action-commands` (roadmap item C3b) first built delivery of the whole card through the adapter, which put the card in place of the command's result. The harness's record then held the card, but the model's bridge refused a result of that size, so the model did not receive it and the record of rules held was wrong. The owner dropped that way on 2026-11-19.

## 8. HA: the Pi table

**Add one row directly below the row `session-label` / "Write the label
and the name from inside the session":**

> | An action command | Give the session a card that is larger than one tool result may be | Nothing beyond the shell tool. The command prints the card in parts of at most 40,000 bytes; the shell tool keeps 50 KB of output, and the bridge to the model took each part whole | `extensions.md` › "tool_result" for the shell tool's limit | *(the status, by the rule below)* |

The row for the extension is not changed.

**The rule for a status cell** is C3a's, as its Change Review corrected
it (`C3a/design-text-drafts.md`, section 6). For the new row and for each
other line of HA's Pi and Paseo tables that this change uses and proves
for the first time (`evidence.md`, the adapter table of task 7.4):

- proven live: `Proven by C3b (change `planning-action-commands`, `evidence.md`, <section>).`
- found different: `Corrected by C3b: <what Pi or Paseo does, in one sentence> (`evidence.md`, <section>).`
- a part that was not exercised is named in the same sentence;
- an earlier "documented" status that C3b supersedes is removed.

If the new row cannot be proven, it is return condition 1 or 2, not an
edit.

## 9. `K/docs/test-environment.md`

- **Part 3, step 1,** the third commit: add `.gitignore` gaining the lines
  `/ideas/` and `/follow-ups/` to the list of what the install writes.
- **Part 3, step 3:** the number of checks becomes 16, and the list
  gains: that the checkout has no branch besides its built one and no
  extra worktree; and that `.gitignore` holds the two lines.
- **Part 4:** after the paragraph on C3a's approval, add:

  > The approval for `planning-action-commands` (its confirmed meaning, "The owner's answers at Plan Review") allowed the same nine agent commands, only on agents the executor started for that change in the test checkout's workspace, for at most 12 test sessions on Opus 5.5 low and one scoring session. Each test agent is archived as soon as its records are copied, because a session that is not archived still counts as its target's planner session. That change's `live-check.md` and its driver are a second worked example: runs with owner replies written from a frozen owner brief.

  The executor writes this paragraph only as the owner approved the
  control at Plan Review, and corrects it to what the owner approved.

  After Plan Review round 9 (task 7.9) the numbers in its first sentence
  become what the owner has approved by then: "for at most 16 test
  sessions on Opus 5.5 low (12 at first, and 4 more after the first
  batch of runs missed its bars)"; and "one scoring session" becomes
  "two scoring sessions" only if the owner approved the second. Nothing
  else in the paragraph changes.
- **Part 5:** replace the sentence that begins "`reset` returns `<T>` to
  its built commit" with:

  > `reset` removes every worktree a run made and every branch besides the built one (among them `ideas` and each `change/<name>`), removes `.osgk-worktrees/`, returns `<T>` to its built commit (`git reset --hard`, then `git clean -fdx`), and removes the request folders of its sessions.

- **Part 6, "Known faults":** one row for each environment fault this
  change's runs meet, in the table's form, with the check that now
  catches it or the reason none can.

## 10. `K/README.md`

- **"What is here":** one row for each new script (`bin/action.mjs`, the
  six helper scripts, `bin/check-actions.mjs`), each saying in one
  sentence what it does. The row for `pi/session-store.js` is not
  changed.

- **"The session and the test environment":** the `osgk help` listing is
  replaced by the command's real output, and the checker line gains
  `node bin/check-actions.mjs`.
- **A new section "Actions"** after it, of at most 25 lines: the three
  forms of `osgk <action>` (design D1); what a start does and what a
  route does, in one short list each; that the four planning actions are
  built and which routes stop at an action that is not built; and that a
  card is delivered in parts.

The README repeats no rule of F or S and links to them.

## 11. F: one sentence of `change.propose`'s step `write-meaning`

**Applied only on the owner's yes** (`confirmed-meaning.md`, "The owner's
answers before the second batch"; task 7.9). This is the bounded update
of the design's return condition 10. Run A-2 had this text and took the
change ledger's origin entry to be the command's own work
(`live-check/scores.md`, "The step legend").

Under the heading `## change.propose · Propose the protected meaning`,
in step 6 (`write-meaning`), replace this sentence, which is found once:

> Nothing is written to the sequence entry: for a sequence item, the origin entry the route writes is what makes the item underway.

with:

> Nothing is written to the sequence entry: for a sequence item, the change ledger's origin entry is what makes the item underway. Write that entry here, in the worktree, and the idea's `became` disposition in the primary checkout: the route commits what this step wrote, fills in the commit of the disposition's `target`, and writes no entry itself.

No other word of the step changes. The route's own lines ("writes
`change-ledger`: origin entry …") stay: in F a route's `writes` names
what the route commits (S §5), and the new sentence says so at the step
where the agent acts.

## 12. S §8b and `K/README.md`: the two refusals

**S §8b.** At the end of the paragraph that section 7 added ("How a card
reaches the session whole."), add:

> An action command whose output is going to another program or to a file prints nothing of the card: it refuses, and says how to run it plainly. A route is taken only when every part of the action's card is whole in the session's record: the command reads the record as it does for the rules held, refuses the route when a part is missing or cut, and names the part and the command that prints it. A compaction does not undo a read. The owner decided this on 2026-11-19, after a first batch of runs in which agents fetched every part and cut most of them with a pipe of their own.

**`K/README.md`, "Actions".** Add one line to the list of what a route
does:

> - A route is refused until every part of the card is whole in the session's record, and `change.propose`'s `meaning written` is refused until the change ledger's origin entry and the idea's `became` disposition are written. Both refusals name what is missing and commit nothing.

With this line the section may have 26 lines (section 10 gave it 25).
