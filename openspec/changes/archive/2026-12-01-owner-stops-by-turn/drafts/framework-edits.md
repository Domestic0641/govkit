# Framework edits

Drafted by change.write for change `owner-stops-by-turn`. Each edit is a **sentence or paragraph replacement** in `.openspec-kit/framework.md` (or the file named), applied exactly as written: find the old text, which occurs once, and put the new text in its place. Line numbers are those of `framework.md` at 3e26b63ff and are only a guide. The `AGENTS.md` rule block is not regenerated on the change branch; completion regenerates it.

Readers: agents running the kit (cards and rules) and maintainers (command contracts). Canonical owners: `owner.authority` for the turn rule and for where the owner's words go (decision 1 and decision 4); `planning.protected-meaning` for what a plain approval accepts (decision 2); `owner.clear-communication` for names first (decision 5); preamble `follow-ups` for which drafts a route commits (decision 6). Every other place cites them.

## Edit 1 · `owner.authority`: an owner stop is a turn (decision 1)

Old (about line 3172):

> The kit checks only that the owner took a turn, never what they wrote; what their words mean is your judgment, recorded in the entry.

New:

> **An owner stop is a turn.** The kit checks only that the owner took a turn, never what they wrote; what their words mean is your judgment, recorded in the entry. A command that needs the owner's yes (closing a planner session, closing a session on the owner's answer, releasing a branch, replacing a planner session, starting a session on `--approval`) passes on the owner's latest turn in the calling session, unless the kit has asked for that stop and the owner has not taken a turn since: then it refuses, says what it asks, and passes once the owner has answered. The kit asks by a command's own refusal or by a list or report that puts the question (`cleanup`). So a direction the owner gives first answers the stop it names, and you act on it at once; act only on a turn whose words direct that stop. The words you pass are the record of the owner's words, checked for form only. A message the kit delivers is never an owner turn. When the session's record cannot be read, the command says so, names the file it looked for and asks once more; the next call passes, so the owner is asked once more and no more.

## Edit 2 · `owner.authority`: in the record (decision 4)

(a) Old, in the paragraph "Advisory, direction and existing grants":

> Only an earlier owner message that already confirms every point and the named sequence satisfies an approval; general feedback, interest, deferral or agreement to revisit does not. Reuse still-applicable authority without asking again; an unclear answer is asked again, never taken as approval.

New:

> Reuse still-applicable authority without asking again ("In the record"); an unclear answer is asked again, never taken as approval.

(b) Insert this paragraph after the paragraph "Advisory, direction and existing grants":

> **In the record.** The owner's words go in the `authority` line of the entry that rests on them, quoted as said; an entry that rests on no owner decision says `none needed`. An earlier owner message stands as the approval only when it already confirms every point and the named sequence; general feedback, interest, deferral or agreement to revisit does not. `measure` counts an approval stop as an owner turn followed by an entry whose `authority` line is not `none…`. Other places that ask for the owner's words cite this paragraph.

## Edit 3 · preamble `record-header` (decision 4)

Old (line 77):

> Reuse an earlier owner message as the approval only when it covers the exact explanation and sequence.

New:

> Reuse an earlier owner message as `owner.authority` says ("In the record").

## Edit 4 · `routing.entry-action` (decision 4)

Old (line 1590):

> An owner direction that names an action is also the answer to the stop that guards it when it covers exactly what that stop presents.

New:

> An owner direction that names an action is also the answer to the stop that guards it when it covers exactly what that stop presents (`owner.authority`, "In the record").

## Edit 5 · `sessions.owner-questions` (decision 4)

Old (line 2012):

> The action that asked writes the owner's exact answer in the `authority` line of the entry it commits.

New:

> The action that asked writes the owner's exact answer in the `authority` line of the entry it commits (`owner.authority`, "In the record").

## Edit 6 · `planning.protected-meaning`: a plain approval (decision 2)

Old (line 2365):

> A bare approval ("yes") answers only the main question; ask any other again, alone, or drop it.

New:

> An approval at a stop accepts every recommendation presented there, unless the owner excludes one; a point presented without a recommendation is asked again, alone, or dropped.

## Edit 7 · `change.propose`, Owner answers (decision 2)

Old (line 606):

> then a line per other question or addition, ending `answered: "<owner's words>"` or `dropped`, never the approval's words; else `none`.

New:

> then a line per other question or addition, ending `answered: "<owner's words>"` (the approval's own words when the approval accepted that line's recommendation) or `dropped`; else `none`.

## Edit 8 · `sessions.planner-session` and `sessions.context`: closing a planner (decision 1; follow-up close-on-plain-yes)

(a) Old (line 1891):

> A planner session closes itself only with `--owner-words` quoted from an owner message of its own session that names it (its reference, its first eight characters or its name); words found in no owner message, or in a message that names no session, are refused and nothing is marked.

New:

> A planner session closes itself only on the owner's word that names it, given first or as a yes to a question that names it; `osgk session close` checks the owner's turn (`owner.authority`, "An owner stop is a turn"), and the owner's words go with `--owner-words` as the record.

(b) Old (line 1902):

> A planner session is closed in favour of another only on the owner's explicit yes that names it,

New:

> A planner session is closed in favour of another only on the owner's explicit word that names it, given first or as a yes to a question that names it,

(c) Old (line 1968):

> a planner session is closed in this way only on the owner's explicit yes that names it.

New:

> a planner session is closed in this way only on the owner's explicit word that names it, given first or as a yes to a question that names it.

## Edit 9 · `sessions.cleanup` (decision 1)

(a) Old (line 2172):

> It is closed only on the owner's answer that names it. Without that answer it stays open.

New:

> It is closed only on the owner's word that names it: a yes to the list that names it, or a direction to close it. Without that word it stays open.

(b) Old (line 2178):

> `branch-cleanup` for a branch or a worktree, with the owner's words as the release;

New:

> `branch-cleanup --release <branch>` for a branch or a worktree, with the owner's words as the record;

## Edit 10 · command `branch-cleanup` (decision 1, site 7)

Old (Definition, about line 4578):

> The owner's release names a branch exactly, in the owner's words.

New:

> The owner's release names each branch with `--release <branch>`, given once per branch, with the owner's words in `--owner-words` as the record; it checks the owner's turn (`owner.authority`, "An owner stop is a turn"), so a release asked by the list passes once the owner has answered it.

## Edit 11 · command `cleanup` (decision 1)

Old (line 4661):

> **What each item carries.** What it is, why it looks finished, one recommendation, and the exact command that applies a yes: `osgk branch-cleanup --local-only --release "<words>"`, `osgk session close <ref> --owner-words "<words>"`, or `osgk follow-up drop|point`.

New:

> **What each item carries.** What it is, why it looks finished, one recommendation, and the exact command that applies a yes: `osgk branch-cleanup --local-only --release <branch> --owner-words "<words>"`, `osgk session close <ref> --owner-words "<words>"`, or `osgk follow-up drop|point`. The list is the kit's question for each branch and session it names: it notes that it asked, for the calling session and, in the archived route's report, for the planner session it names, so that one owner answer to the list lets each command pass (`owner.authority`, "An owner stop is a turn").

## Edit 12 · command `session`, `close` (decision 1, sites 4 and 5)

Old (about line 5346):

> - it is a planner session, and the owner's explicit yes names it (`sessions.planner-session`, "Taking over or replacing"; `sessions.cleanup`, "The target's own planner session");
> - the owner's answer at a cleanup names it (`sessions.cleanup`).
>
> The call passes the owner's words for the last two.

New:

> - it is a planner session, and the owner's word names it, given first or as a yes to a question that names it (`sessions.planner-session`, "Taking over or replacing"; `sessions.cleanup`, "The target's own planner session");
> - the owner answered a cleanup list that names it (`sessions.cleanup`).
>
> For the last two the call passes the owner's words with `--owner-words`, as the record, and the call checks the owner's turn (`owner.authority`, "An owner stop is a turn").

## Edit 13 · command `session`, `start` (decision 1 site 13; decision 5)

(a) Old (line 5236):

> - the approval: the owner's words, once, or the owner act that covers the launch (`sessions.launches`, "Who approves which launch");

New:

> - the approval: the owner's words, once, with the owner's turn checked (`owner.authority`, "An owner stop is a turn"), or the owner act that covers the launch (`sessions.launches`, "Who approves which launch");

(b) Old (line 5246):

> A refusal starts nothing, and lists every problem with its fix and a corrected call.

New:

> A refusal starts nothing, and lists every problem with its fix and a corrected call that passes the same checks; when no such call can be built, it gives none.

(c) Old (after "What `start` returns"):

> Whenever nothing started, it also returns the packet as text that the owner can use to start the session by hand.

New:

> Whenever nothing started, it also returns the packet as text that the owner can use to start the session by hand. Its last line repeats the result: `result: started`, `result: refused, session not started`, or `result: uncertain, settle it with osgk session read <reference>`.

## Edit 14 · `change.complete`, `owner-acceptance` (decision 1 site 11; decision 5)

(a) Old (Presenting the items):

> Present the remaining items together, each with its claim, the evidence, the observation or decision asked, the expected result and the safe alternatives; take one combined answer, or go item by item when the owner asks.

New:

> Present the remaining items together. Lead with the proof: for each item, what was checked and its result; then its claim, the observation or decision asked, the expected result and the safe alternatives; then the optional items and the follow-ups. Take one combined answer, or go item by item when the owner asks.

(b) Old (Routed owner questions):

> which names the change, the failing result, the checked tree id and the risk and is recorded `pre-integration check: waived`, never passed;

New:

> which names the change, the failing result, the checked tree id and the risk and is recorded in the acceptance entry as `pre-integration-check: waived`, with the owner's words in its Approval section, never passed;

(c) Old (After the yes: the completion worker):

> the route takes the grant from that entry's owner words, put first in quotes in its Approval section; nothing is relayed and the worker passes no `--approval`, and a `--approval` that differs is refused `grant-mismatch`.

New:

> the route takes the grant from that entry's owner words, put first in quotes in its Approval section; nothing is relayed, and the route takes no `--approval`.

## Edit 15 · command `integrate` (decision 1, site 11)

Old (How it integrates, line 4816):

> the archived route takes the owner's words from that entry (a different `--approval` is refused `grant-mismatch`; words given without the record are refused `grant-not-asked`), and the command integrates locally

New:

> the archived route takes the owner's words from that entry, and the command integrates locally

## Edit 16 · records: the acceptance entry (decision 1, site 11)

(a) In the acceptance entry's description (line 3650), old:

> On a remote that is not GitHub, `local-only-grant` records `asked` when the ask carried the start's local-only grant sentence, so that the yes is also that grant, and `not asked` otherwise.

New:

> On a remote that is not GitHub, `local-only-grant` records `asked` when the ask carried the start's local-only grant sentence, so that the yes is also that grant, and `not asked` otherwise. `pre-integration-check` records `waived` when the owner waived a failed pre-integration check at the stop, and `not waived` otherwise; the owner's words for it are in the Approval section.

(b) Properties line of **acceptance** (line 3679), old: `  - Properties: of, approved, realized, local-only-grant`; new: `  - Properties: of, approved, realized, local-only-grant, pre-integration-check`.

(c) `.openspec-kit/templates/change-ledger/acceptance.md`: after the line `local-only-grant: asked | not asked`, add the line `pre-integration-check: waived | not waived`; in its `## Approval` section, replace the last sentence ("Any exact waiver or resolution the owner granted at this stop, with what it names: the change, the failing result, the checked tree id and the risk, or the paths and the version kept.") with: "Any exact waiver or resolution the owner granted at this stop, in their words, with what it names: the change, the failing result, the checked tree id and the risk, or the paths and the version kept. A waiver of the pre-integration check also sets `pre-integration-check: waived`."

## Edit 17 · the trace table of a closing idea (decision 3, site 17)

(a) `framework.md`, old (line 1687): `or "dropped, owner approved".` New: `` or `dropped: "<the owner's words>"`. ``

(b) `.openspec-kit/templates/idea-ledger/disposition.md`, old: `| Objective | <target> @ <commit>, or "dropped, owner approved" |`; new: `| Objective | <target> @ <commit>, or dropped: "<the owner's words>" |`.

## Edit 18 · command `measure` (decision 3, site 15)

Old (line 4955):

> An approval stop is a distinct owner decision for the target: owner words quoted in an entry's `authority` line that starts with `owner`, or in the design's `## Owner answers`, counted once however many entries repeat or cite them;

New:

> An approval stop is an owner turn for the target that is the latest one before the commit of an entry whose `authority` line is not `none…`, counted once however many entries rest on it (`owner.authority`, "In the record");

## Edit 19 · `owner.clear-communication`: names first (decision 5)

Insert after the paragraph "Plainly, for the reader" (line 3303):

> **Names first.** Refer to an item by a short descriptive name, and put its number or code in brackets after it when the reader needs to find it: "the round count (task 1.2)", never "1.2" alone.

## Edit 20 · preamble `follow-ups`, "In every action" (decision 6)

Old (line 238):

> The helper commits nothing: the action's route commits the file. A follow-up file left uncommitted is a finding of the next action, and the owner decides what to do with it.

New:

> The helper commits nothing: the action's route commits the file. The route also commits each follow-up draft whose origin or destination is the route's target and whose writing session is closed or no longer known, from any checkout of the repository, and names each draft it leaves with its session. A follow-up file still left uncommitted is a finding of the next action, and the owner decides what to do with it.

## Edit 21 · trace tables

In `.openspec-kit/trace/table/*.md`, every row that quotes a passage Edits 1 to 20 change gets the new passage as its quote, and its middle cell a short note of this change (`change owner-stops-by-turn`, the decision number). Known rows: `actions.md` row for `owner-acceptance` (the `grant-mismatch` sentence, Edit 14 (c)); `always-on.md` row "Asking again an unanswered question is never redundant." keeps its quote, and its middle cell gains "; a plain approval now accepts every recommendation (change `owner-stops-by-turn`, decision 2)". Any other row the framework check reports as quoting changed text is updated the same way.
