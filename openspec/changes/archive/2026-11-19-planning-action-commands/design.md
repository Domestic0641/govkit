# Design: planning action commands and route commits (item C3b)

Short names: K is `openspec-kit2/`, F is `K/framework.md`, S is
`K/schema/action-schema.md`, HA is `K/docs/harness-adapters.md`, TE is
`K/docs/test-environment.md`, C is this change folder, P is the hosted
project `~/Dev/paseo-remote-exec`, and T is the test checkout
`~/Dev/paseo-remote-exec-v2`. C2 is the archived change
`build-ledger-layer`, W2 is `lighter-design-tooling` and C3a is
`v2-session-and-test-environment`, all under `openspec/changes/archive/`.
"The base" is `main@13a1a5a319647c426e32da5ee4db3f06cf519cef`. "The
protocol" is [`live-check.md`](live-check.md) and "the drafts" is
[`design-text-drafts.md`](design-text-drafts.md). "The four actions" are
`idea.intent`, `idea.research`, `idea.propose-sequence` and
`change.propose`. "The skeleton" is the one program that runs each of
them.

## Context

### What exists at the base

- **The cards.** `K/bin/lib/render.mjs` renders an action as a card with
  three kinds of empty slot: the run block, the open items, and one for
  each fact. It prints a `pasted` rule in one line when the caller says
  the session holds it (`--given`). The four cards are 69,989 to 107,759
  bytes as built, and 80,014 to 113,544 bytes with every rule in full.
- **The session.** C3a built `osgk`, `session-label`, `session read` and
  `find <target>`, the request folder, the Pi extension
  `K/pi/session-store.js` (it applies requests on `session_start`,
  `before_agent_start` and `tool_result`), and `lib/given.mjs`, which
  reads the session's own record and says which rules it still holds.
- **The records.** C2 built the entry writer (`record-header`), the
  guarded commit onto a branch without a checkout
  (`lib/git-store.mjs`, `commitFiles`), `follow-up`, `ledger-query` with
  an interim `open-items` query, `chain-reader`, `sequence-status` and
  `idea-state`.
- **Nothing runs an action.** `osgk idea.intent` answers
  `not-built (stop)`. Seven helpers that the four cards name are marked
  "Not built yet" in F: `admission`, `worktree`, `target-creation-check`,
  `project-context`, `openspec-show`, `active-changes` and
  `active-change-paths`.
- **T.** Three commits, no remote, one branch `main`, no `ideas` branch
  and no worktree. Its `.gitignore` does not list `/ideas/` or
  `/follow-ups/`, which F's install writes. It holds one open improvement
  of P, `one-call-output-compression`, and P's roadmap
  `operator-lifecycle` with four proposed items.

### What planning inspected

Nothing below was run against a model.

- **Pi's `tool_result` event** (Pi 1.5.2, `docs/extensions.md`,
  "tool_result"): it fires after a tool finishes and before the final
  tool result message, and a handler may return `content`, which replaces
  the result. Pi's shell tool cuts its output to the last 2,000 lines or
  50 KB before the event. So a handler should be able to put a card of
  108 KB in place of a short result. (Task 1.2 later showed that it can,
  and that the bridge then refuses the result; see D10.) This is read in the documentation
  and is proven live first (task 1.2).
- **Pi's compaction** (`docs/compaction.md`, `docs/settings.md`): it runs
  on `/compact`, or when the context passes the window less
  `compaction.reserveTokens`. Both settings can be set in a project's
  `.pi/settings.json`. W2 found that only RPC can force one from outside.
  `paseo send` has no option for it.
- **The four cards' routes.** Seven routes continue to one of the four
  actions or to `change.write`. The others end the idea (`left for now`,
  `withdraw`), leave for routing (`route elsewhere`) or go to
  `review.dispose` (`blocked`, `findings`).
- **Context.** `idea.research` and `idea.propose-sequence` have Context
  `same`. `idea.intent` and `change.propose` are `same` unless a review
  disposition classed a correction "effectively new", which needs a fresh
  session.
- **The templates.** Every entry has a `route` line, "the route it left
  by". An idea's `became` disposition has
  `target: <kind> <name> @ <commit>`.
- **`defaultRef`** (`lib/git-store.mjs`) takes the caller's ref or
  `origin/HEAD`. T has no remote.

## Goals and non-goals

**Goals:** the outcome of roadmap item C3b and its proofs, with card
delivery as the owner decided it at Plan Review round 3 (D10), and with
the two refusals and the second batch of runs the owner decided at Plan
Review round 9 (D9, D10, D12).

**Non-goals:** launches, `research.execute` delegation, a Paseo workspace
for each target and the `session find` overview (S); `change.write` and
`review.dispose` (C4); routing and switching a session to another target
(R2); the `do-task` note of `execute.worker` (C5); adding and removing
rules in the context by program (a follow-up idea); publication of the
`ideas` branch (`checkpoint-publish`); any change to v1.

## Decisions

### D1. One skeleton, four commands

`K/bin/action.mjs` is the skeleton. `osgk.mjs` runs it for the four
action ids and still refuses every other action as not built. It has two
uses, and a few options:

```
osgk <action> [<idea slug>]            start the action, or enter it again
osgk <action> --route "<route name>" [--decided <step>=<answer> …] [--change <name>]
                                       take a route of the action the session is in
osgk <action> --part <n>               one part of the card last made for this session
  --full     print every rule in full
```

Everything specific to an action comes from F through
`lib/framework.mjs`: its steps, records, routes, facts and Context. The
skeleton holds no list of the four actions' contents. What it holds per
action is a small table of what admission requires (D3) and which helper
fills which fact slot (D5).

*Not chosen:* four scripts. They would repeat admission, the card and the
commit four times.

### D2. What a start does, in order

0. **Where the output goes** (D10, "A card is not printed into a
   pipe"). A call whose output is going to another program or to a file
   is refused `output-cut (retry-safe)` before anything else. This is
   the first step of a start, of a `--part` call and of a route.
1. **The caller.** The session's reference and record, from the adapter
   (C3a, D7). With no session the command refuses `no-session (stop)`:
   an action needs a label, and a label needs a session. `render.mjs`
   stays the way to print a card outside a session.
2. **The label check** (D3).
3. **Admission** from the records (D3).
4. **The planner-session lookup** (D3).
5. **The label.** `mode: GOVERNED`, `target: idea <slug>`,
   `action: <action>`, written through C3a's label code, which also sets
   the session's name. The output shows the label it replaces.
6. **The helpers.** `project-context` and the other observers of D5, the
   open items (D4), and `given` for the rules the session holds.
7. **The card,** rendered with those rules in one line, its slots filled
   (D4, D5), and delivered (D10).

Nothing is written to the repository by a start.

### D3. Admission, the label check and the planner-session lookup

`K/bin/lib/admission.mjs`. It is a library and has no `osgk` entry: F
says admission is never agent-facing.

**The label check.** The command reads the calling session's label
before anything else.

| The label | A start | A route |
|---|---|---|
| None | Goes on to admission | Refused `no-label (stop)`; nothing is written |
| GOVERNED, this target | Goes on; `action` is rewritten | Goes on only when `action` is the command's action |
| GOVERNED, another target; DIRECT; OPERATE | Refused `label-elsewhere (owner-action)`, with the label | Refused the same way |

A refused command writes nothing: no label, no draft and no commit. The
command does not switch a session to another target. Until R2, the owner
clears the label first (`osgk session-label clear`, after the owner's
yes), and the refusal says so.

**What admission reads.** The target's kind and name; the idea's records
at the `ideas` tip that `lib/state.mjs` reads; the idea's drafts in the
primary checkout; the registered worktrees; and, for a change name, the
markers `target-creation-check` reads (D6). It reads the `ideas` tip
before and after. A tip that moved in between is refused as `changed`.

**What it requires.**

| Action | Admitted when |
|---|---|
| `idea.intent` | The slug is a valid name. A new idea (no records) or an existing one. Not an idea whose ledger holds a disposition entry (it is closed) |
| `idea.research` | The idea has a committed intent entry |
| `idea.propose-sequence` | The idea has a committed intent entry |
| `change.propose` | The idea has a committed intent entry and either a sequencing decision entry or a sequence entry |
| Every action | The command is run from the primary checkout, or, for `change.propose` once its worktree exists, from that worktree. The command finds the primary checkout through Git and reads the idea's drafts there either way. Any other worktree is refused |
| Every action | The action does not need a fresh session: its Context resolves to `same`, or this session has not worked the target before |
| Every route | All of the above again, immediately before the commit; and the route is one of the action's routes |

A failed check refuses with the exact state and what would admit it. An
action that needs a fresh session, in a session that already worked the
target, is refused `needs-fresh-session (stop)`: starting one is S's.

**What it cannot check.** F has admission check "the owner's direction
to enter". Until R2 that direction is the owner naming the command in
the conversation, which no record holds. Admission checks the records
only. `design-gaps.md` records this for R2.

**The planner-session lookup.** After admission and before the label is
written, the command asks C3a's `find` for the target's sessions. When
another open session is the target's planner session, the command
refuses `planner-session-open (owner-action)` and names it. When the
calling session is the planner session, or there is none, it goes on.

### D4. The run block and the open items

**The run block** is the first thing on the card. It holds:

- the target, the action and the session's label as now written;
- the session's reference, the date and the base commit, which are the
  values `record-header` and `follow-up add` write (D7);
- where each record of the action is drafted, as a path in the primary
  checkout (`ideas/<slug>/idea.md`, `research.md`, `ledger.md`);
- **one line for each route of the action, with the exact command that
  takes it,** and each `--decided` option that route needs. For
  `meaning written` the line says that it may be run from the primary
  checkout or from the change's worktree;
- the number of parts the card comes in (D10), and how to print a rule again
  (`./osgk rule <id>`).

**The open items** fill their slot with four parts, each with a count:

1. **A header line:** first run or re-entry, and the base commit the
   action's own latest record carries.
2. **The lines:** the lines `review.dispose` routed to this action and
   any blocker, from `ledger-query open-items --action <action>` (G14);
   the open follow-ups for the target (`follow-up list --for`); and each
   uncommitted draft of the target found in a checkout, which F makes a
   finding of the next action.
3. **The diffs:** for each entry this action reads, the difference
   between that entry at the header's base commit and now.
4. **The downstream list:** the target's records that later actions
   wrote and that exist now, each with its path and commit. A correction
   made here flows into them.

On a first run the slot says so in one line and the four counts are 0.

### D5. The fact slots, and `project-context`

A slot is filled with the fact's value when the command can observe it
without a choice a step makes. Otherwise it holds the exact command for
the step to run.

| Fact | On | Filled with |
|---|---|---|
| `project.inventory` | `idea.intent` | `project-context`: the active changes (`active-changes`) with name and task counts, and the list of specs |
| `project.context` | `idea.intent`, `idea.propose-sequence`, `change.propose` | `project-context`: the `context` and `rules` of `openspec/config.yaml`, or "none"; the publication policy line |
| `idea.summary` | `idea.intent` | The `summary` line of each idea's latest intent at the `ideas` tip |
| `follow-ups.new-ideas` | `idea.intent` | `follow-up list --new-idea` |
| `follow-ups.raised` | `idea.intent` | `follow-up list --origin <target>` |
| `sequence.item-status` | `change.propose` | `sequence-status` for the idea |
| `project.spec-text` | `idea.intent`, `change.propose` | The command to run: `./osgk openspec-show <name>` |

`K/bin/project-context.mjs` (`osgk project-context`) reads
`openspec list --json`, `openspec list --specs --json`,
`openspec/config.yaml` and the `Repository publication policy` line of
the project's `AGENTS.md`. It stops with the limitation when the project
has no OpenSpec root, as F says.

**The default branch.** The helpers need "the qualified default". They
take `origin/HEAD` when it is set. With no remote they take the branch
the primary checkout has checked out, and say so in their output. F
gives the default branch to `session start`, which S builds; this
interim is in `design-gaps.md`.

**No fetch.** Under the test checkout's state (no remote) nothing can be
fetched. With a remote, the helpers read the remote-tracking refs as
they are and say that they did not fetch. Fetching under the publication
policy comes with `checkpoint-publish`.

### D6. The five helpers a step calls

Each is a script under `K/bin/` with an `osgk` entry. Each prints the
part of its Definition that a card does not show when it is used, as
C2's commands do, and `--json` prints only the result.

- **`active-changes`.** Lists each `change/<name>` branch, local and
  remote-tracking, that the default does not contain: the name, the tip,
  where it is, and the proposal, design, tasks and ledger read at the tip
  with `git show`. It is `changeBranches` of `lib/git-store.mjs` with the
  files added. `archive/` branches are not listed.
- **`active-change-paths [<path>…]`.** For each active change, the paths
  its branch changes against the default (`git diff --name-only
  <merge base>..<tip>`) and the paths its design names under its heading
  for the files and state it may change. With paths given, the ones
  shared and by which change.
- **`openspec-show <name> [--type spec|change] [--deltas-only]`.** Runs
  `openspec show <name> --json` with those options and returns the
  result with `openspec --version`. A change that lives on its branch is
  shown from its worktree when it has one; otherwise the command says
  where the change is.
- **`target-creation-check change <name>`.** One read of: the default
  branch's `openspec/changes/<name>/` and
  `openspec/changes/archive/*-<name>/`; every local and remote-tracking
  branch `change/<name>` and `archive/change/<name>`; and every
  registered worktree. It returns `clear`, `collision`, `changed` (a ref
  it read moved while it read) or `incomplete` (a source it could not
  read), with its coverage. A branch `change/<name>` whose ledger's
  origin entry names the calling idea, or that has no commit beyond the
  default, is reuse and not a collision, as F says. **Open pull requests
  are not read.** The coverage line says so, and the gap is in
  `design-gaps.md`: T has no remote to prove such a read on.
- **`worktree`.** Three verbs.
  - `worktree create <name>` runs `target-creation-check` itself and goes
    on only at `clear`. It then makes `change/<name>` at the default tip
    the action command observed (the run block's base) with
    `git worktree add`, or reuses the one matching worktree. It never
    attaches, duplicates, deletes or recreates a foreign checkout.
  - `worktree verify <name>` checks that exactly one registered
    non-primary worktree holds `change/<name>`, attached, and prints its
    path, branch and tip. The route of `change.propose` runs it before
    the commit there (D9).
  - `worktree path <name>` prints the path.
  - **Where.** `<primary checkout>/.osgk-worktrees/<name>`. The helper
    adds `/.osgk-worktrees/` to the repository's `.git/info/exclude`
    when the line is missing, so `git status` in the primary checkout
    stays clean and no tracked file changes. The folder is not `.osgk/`,
    which v1 projects track. No Paseo workspace is made. The final place
    is S's, with a workspace for each target; the interim is in
    `design-gaps.md`.
  - **The change folder.** `create` ends by printing the call that makes
    the folder inside the new worktree: `openspec new change <name>`. F
    says the scaffold is `change.propose`'s. Its bootstrap preflight
    (`openspec-preflight`) is not built and is not run; that gap is in
    `design-gaps.md`, for C4.

### D7. Entries are written through `record-header`, with the header from the label

C3a made `follow-up add` take its header from the label (its design D9).
`record-header` gets the same rule, because F says it writes the header
"from structured fields the command holds":

- **In a session with a GOVERNED label,** `osgk record-header` takes the
  idea or change, the action, the session and the base from the label,
  the reference and Git, and the date from the clock. It refuses an
  option that the label supplies. The agent gives the file, the record,
  the kind, the source, the purpose, the authority, the summary and the
  entry's declared properties.
- **`route`.** When `--route` is not given, the header gets
  `route: pending`. The route's command writes the route's name (D8).
  `follow-up add` does the same; this settles C2's gap G3.
- **The change's first entry.** Under a label whose action is
  `change.propose`, the label names the idea, but the change ledger's
  origin entry belongs to the change. So there, and only there,
  `record-header` accepts `--change <name>` for an entry of the change
  ledger, when it is run inside that change's worktree. The entry gets
  `change: <name>`, and its action, session and base still come from the
  label, the reference and Git.
- **Outside a session** the options work as before, so `check-records`
  is unchanged in its other cases.

### D8. A route: one call, one commit

`osgk <action> --route "<name>"`, in this order. Any refusal leaves the
drafts as they were and commits nothing.

0. **Where the output goes,** as step 0 of a start (D2; D10). A route
   call that is piped or redirected is refused before it commits.
1. **The label check and the route.** The route is matched by its exact
   name among the action's routes in F, the two preamble routes
   (`blocked`, `findings`) included.

   **1a. The card.** Every part of the action's current card must be
   whole in the session's record, or the route is refused
   `card-not-read (retry-safe)` (D10, "A route waits for the whole
   card"). This holds for every route, also one that commits nothing.
2. **What decided it.** The `Osgk-Decided` line is built from the
   route's `Decided by`. Where the route lists more than one answer for
   one step (`change.propose`'s `meaning written` has `single change` and
   `sequence item`), `--decided <step>=<answer>` is required and must be
   one of the listed answers.
3. **The drafts this route commits.**
   - the files under `ideas/<slug>/` in the primary checkout that differ
     from the `ideas` tip;
   - the follow-up drafts in that checkout that this session wrote: a
     new file whose header names this session, and a changed file whose
     draft line names it (D8a);
   - for `meaning written`, also the change folder in the change's
     worktree (D9).
   Other drafts stay where they are and are listed in the output.
4. **The checks.** Every draft parses and validates against its template
   (`lib/records.mjs`). Every record entry new in this commit names the
   label's action and the label's target; for `meaning written`, an
   entry of the change ledger names the change given with `--change`
   (D7, D9). The follow-up check of D8a passes.
5. **The fill.** In each entry new in this commit, `route: pending`
   becomes the route's name. The draft lines of D8a are removed.
6. **Admission again** (D3).
7. **The commit.** One commit onto `ideas` through `commitFiles`, with
   no checkout, with the message of schema §7:
   `<action> → <target>: <the deciding answer, or the route's name>`
   and the trailers `Osgk-From`, `Osgk-Route`, `Osgk-Decided` (one for
   each deciding step with an answer), `Osgk-To`, `Osgk-Target`,
   `Osgk-Session` (`planner <reference>`) and `Osgk-Writes`.
   `Osgk-Writes` is computed from the commit: the record and kind of each
   entry it adds or rewrites, so it names only entries the commit
   contains. **A route with no draft to commit makes no commit.** F's
   notes on `idea.intent` say that a route taken before anything is
   written commits nothing. The command says that nothing was committed
   and goes on to step 8.
8. **What comes next,** printed after the commit's id:
   - a `next` route to one of the four actions, whose Context resolves to
     `same`: the same call goes on to that action's start (D2), which
     rewrites the label's action and delivers the next card;
   - a route to an action that is not built: `not-built (stop): osgk
     <target> is not built yet`, with the route already committed. For
     `meaning written` this is `change.write`, which is C4's;
   - an `end` route: the outcome, and nothing more;
   - a route whose target needs another session: the route is committed,
     and the output says that starting a session is not built (S).

**The order of schema §1 holds.** The schema has the target's command
commit the preceding route, run its helpers and render. The skeleton
does those three in that order in one call. The agent names the action
it is in, which is the one its label shows. The commit must also be made
when the target is not built or runs in another session, so the target's
command cannot be the only one that makes it. One paragraph added to S
§1 says this (the drafts, section 6). F's Definition of `change.write`
still says that command commits `meaning written`; C4 reconciles it when
it builds the command, and `design-gaps.md` records that for C4.

*Not chosen:* the agent runs the target's command and names the route it
came by. The agent would then need two forms, one for a `next` route and
one for a route with no action behind it.

**Nothing is published.** The command never pushes. Its output says that
publication under the policy is `checkpoint-publish`'s, which is not
built.

### D8a. A follow-up draft made from a committed file (C2's gap G8)

When `point`, `done` or `drop` copies a committed follow-up into the
checkout to change it, the draft gets one first line:

```
<!-- osgk-draft: of <ideas commit> by <session reference> -->
```

The route's command, before it commits such a draft, checks that no
commit after `<ideas commit>` on `ideas` touched the file. If one did,
the command refuses `follow-up-moved (retry-safe)`, names the file and
the commits, and commits nothing; the action reads the file again and
applies its change again. Otherwise it removes the line and commits. The
line also says whose draft it is, which D8, step 3, uses.

### D9. `change.propose`: the branch, the worktree and two commits

The card's `write-meaning` step has the agent run
`./osgk worktree create <name>` after the owner approves. Inside the new
worktree the agent then makes the change folder with the call `create`
printed, writes `proposal.md` and `design.md` in it, and writes the
change ledger's origin entry with `record-header --change <name>` (D7).
The idea's drafts, among them the `became` disposition, stay in the
primary checkout. Where the step settles a follow-up with `osgk
follow-up done`, the agent names the change ledger's origin entry as
what carried it out, which F allows in place of a commit; the change's
commit does not exist yet (`design-gaps.md`).

The route `meaning written` takes `--change <name>`, may be run from
either checkout (D3), and makes two commits, in this order:

1. **On `change/<name>`, in the worktree.** `worktree verify` first. The
   command stages only `openspec/changes/<name>/` and commits it there
   with the route's trailers (`Osgk-Target: change/<name>`). It refuses
   when the worktree holds any other change. This commit is the change's
   **approval commit** (C2's gap G17): `chain-reader` finds it by its
   trailers `Osgk-From: change.propose` and
   `Osgk-Route: meaning written`.
2. **On `ideas`, without a checkout.** The command first writes the id
   of commit 1 into the `became` disposition's `target` line, which the
   agent drafted as `target: change <name>`, giving
   `target: change <name> @ <commit>`. Then it commits the idea's drafts
   as in D8, with `Osgk-Target: idea/<slug>`.

**The route refuses an unfinished change** (the owner's decision at Plan
Review round 9). Before commit 1, and before any other write, the
command checks two records that the agent writes at `write-meaning`:

- the change ledger's origin entry: an entry of kind origin in
  `openspec/changes/<name>/ledger.md` in the worktree, which names the
  calling idea;
- the idea's `became` disposition: a disposition entry among the idea's
  drafts in the primary checkout, with `outcome: became` and the line
  `target: change <name>`.

When either is missing the command refuses
`change-records-missing (retry-safe)`. It commits nothing, on either
branch, and leaves the drafts as they were. The refusal names each
missing record, where it is written, and the command that writes it
(`./osgk record-header --change <name> …` in the worktree for the first;
`./osgk record-header …` in the primary checkout, with the `target` line
in its exact form, for the second). On a second run after commit 1 was
made, the origin entry is read from the approval commit, and only the
disposition is checked in the drafts.

**Why.** In both A runs of the first batch neither record was written.
The route committed the change folder, printed that it found no
disposition to fill, and committed the idea's other drafts
(`live-check/scores.md`, "Claim A"). A route that says what is missing
and commits nothing lets the agent finish the step.

If commit 2 is refused (for example the `ideas` tip moved on a path of
the route), commit 1 stands. Running the route again finds the approval
commit by its trailers, makes no second one, and makes only commit 2.

The default branch gets no commit. The primary checkout's branch, index
and tracked files are not touched: the only writes there are under the
ignored `/ideas/` and `/follow-ups/` and the excluded
`/.osgk-worktrees/`.

The label stays `target: idea <slug>`, `action: change.propose`. F has
the action command of the next action rewrite it for the change; that is
`change.write`'s admission (C4).

### D10. How a card reaches the session

**The owner's decision at Plan Review round 3** (2026-11-19, "Drop
direct"): a card is delivered in parts, as plain output of the command.
The Pi extension takes no part in it and goes back to what C3a built
(version `osgk-session-store/1`, storage only).

**Why.** The owner first confirmed direct delivery: the extension put
the whole card in place of the command's result. Task 1.2 showed that
the bridge refuses one tool result of a card's size, although Pi's
record holds it. So the model did not receive the card, and `given`
counted rules the model never read. Parts of at most 40,000 bytes
arrived whole (`evidence.md`, "Task 1.2").

**The card file.** At a start the command writes the card as
`card-<n>.md` in the session's request folder, so that every part comes
from the same text. The next card for the session replaces it, and it is
removed with the request folder.

**Parts.** The command prints part 1. `--part <n>` prints part n of the
same card file. A part is at most 40,000 bytes and 1,500 lines, cut at a
line end and before a heading where one is near. A rule's heading and
its text are never split across parts, so `given` counts the rule.

**What a part says.** Each part but the last begins with one line:

```
part <n> of <m>, <k> lines: this output continues in <m-n> more part(s). The card is one output: run each "next part" command at once, before you reply or do anything else, until a part ends "card complete". It needs no one's permission. Run card commands plainly (no pipe, no head or tail, no redirect to a file). Read a part again with --part, not by starting the action again.
```

and ends with one line:

```
end of part <n>, <k> lines; if you saw fewer, run ./osgk <action> --part <n> again plainly. The card is not complete. Run the next part now: ./osgk <action> --part <n+1>
```

The last part begins and ends with:

```
part <m> of <m>, <k> lines: this is the last part of the card. Run card commands plainly (no pipe, no head or tail, no redirect to a file). Read a part again with --part, not by starting the action again.
end of part <m>, <k> lines; if you saw fewer, run ./osgk <action> --part <m> again plainly. card complete
```

`<k>` is the number of lines of the whole part, with its first and last
line. A part with these two lines is still at most 40,000 bytes and
1,500 lines.

The agent is meant to run each next-part command without being asked and
to read each part whole. SETUP-OK proves both.

**Why "at once"** (Plan Review round 6). In SETUP-OK's first session the
agent read part 1, answered, and asked whether it should read parts 2
and 3 (`evidence.md`, "Task 7.1"). The earlier first line said only that
the card was not complete. The lines now say that the further parts
belong to the same output and are run before the reply.

**Why the line count** (Plan Review round 4). In task 3.4's session the
agent piped card commands through `head` and `tail`, so parts were cut,
and it started the action again to reread a section
(`evidence.md`, "Task 3.4"). The plan then held that the command cannot
see a pipe. That was wrong on this host (see "A card is not printed into
a pipe" below). The count
lets the agent see that lines are missing, and both lines give the way
to read the part again.

**The run block** says `delivery: <m> parts`.

**A card is not printed into a pipe** (the owner's decision of
2026-11-19, after the correction of round 9 was written; `plan-review.md`,
"The owner's second decision"). In the first batch 30 of about 45 card
calls were piped or redirected by the agent, and the first call of every
run was `… 2>&1 | head -300`, written before the agent had seen any
output. No line inside the output can stop that, and the route's check
below acts only after the action's work is done. The command can see
where its output goes, so it refuses before it does anything:

- **The check.** First of all, in a start, a `--part` call and a route,
  the command looks at its standard output. It goes on when the output
  is a terminal, a socket, or a pipe that is read only by the process
  that started the command or by one of that process's ancestors. That
  is how a harness's shell tool and the kit's own checkers capture a
  command.
- **What is refused.** A pipe read by any other process (`| head`,
  `| tail`, `| sed`, `| grep`, `| tee`), a regular file (`> file`) and
  the null device.
- **The refusal.** `output-cut (retry-safe)`, with a non-zero exit. It
  is written to standard output and, when that is a different place, to
  standard error, so that it is seen through a `head` and beside a
  redirect. It starts nothing: no label, no card file, no commit.

  ```
  output-cut (retry-safe): this command prints instructions that must reach you whole, and its output was going to <"head" | "a file" | …>. Nothing was started, written or committed. Run it again plainly, with no pipe and no redirect: ./osgk <the same arguments>
  ```

- **Where the command cannot tell.** The reader of a pipe is found
  through `/proc`. On a system without it, or when the reader cannot be
  found, the command prints as it does today, and the route's check is
  the only guard. What a plain call's output is under a harness other
  than Pi is not known; `design-gaps.md` records it, for the adapter of
  that harness.
- **What it measured.** In this session's shell tool, which is Pi's: a
  plain call's output is a socket; `| head` and `| sed` are pipes read
  by `head` and `sed`; `> file` is a regular file; `> /dev/null` is the
  null device; `$(…)` is a pipe read by the shell that started the
  command (`plan-review.md`, "The owner's second decision").
- **What it does not catch.** Output taken into a shell variable with
  `$(…)` is read by the starting shell and passes. A filter that drops
  the refusal's line (`2>&1 | grep <word>`) leaves the agent with an
  empty result. A part the agent never fetches is not a cut. The route's
  check stays for these.
- The part lines, the Pi extension and every rule's words are unchanged.

**A route waits for the whole card** (the owner's decision at Plan
Review round 9). In the first batch of counted runs every part was
fetched unasked, and one card delivery in fifteen reached its session
whole: the agent piped card commands through `head` or `tail`, or sent a
part to a file (`live-check/scores.md`, "Delivery"). The part lines got
the parts fetched and did not get them read. So the command checks the
session's record before it takes a route:

- **The check.** At step 1a of a route (D8) the command takes the
  action's current card, which is the card file last made for this
  session, and cuts it into its parts as `--part` does. A part is whole
  in the record when one tool result of the session's record holds the
  part from its first line to its last line with nothing missing, so
  that it has the number of lines its first line gives. The route call's
  own result counts for part 1 of the card that call delivered.
- **How the record is read.** Through the adapter, from the session's
  own record, as `given` reads it: the text of each tool result, in file
  order.
- **Calls made together** (Plan Review round 11; `evidence.md`, "Task
  7.9a"). Pi runs the tool calls of one assistant message at the same
  time and writes their results to the session file when all have
  finished. So a route sent in the same message as a `--part` call
  cannot see that part, and is refused `card-not-read`. That is the safe
  side and is not a fault of the check. A route sent in a later message
  sees every earlier result. The refusal's last line therefore tells the
  agent to run the route by itself, after the parts. For the same
  reason a start or a part sent together with an earlier part prints
  rules in full that the session is about to hold; that costs bytes and
  breaks nothing.
- **A compaction does not undo a read.** A part that was whole in a tool
  result before a compaction still counts. The refusal is about a part
  the agent cut or skipped. What a compaction took from the context is
  `given`'s matter: the next card prints in full each rule the session
  no longer holds, which is claim C. If the refusal made the agent run
  the parts again after a compaction, the session would hold every rule
  again and claim C's run could not show its condition.
- **The refusal.** `card-not-read (retry-safe)`. It commits nothing,
  writes nothing and leaves the drafts and the label as they were. It
  prints one line for each part that is missing or cut, with what the
  record holds and the command that prints the part:

  ```
  card-not-read (retry-safe): this route needs the whole card in the session, and <j> of its <m> parts are missing or cut.
  part <n>: <"not in the session" | "<seen> of <k> lines">. Run: ./osgk <action> --part <n>
  Run each command plainly (no pipe, no head or tail, no redirect to a file). When their output has come back, run the route again by itself, not together with them: a part run at the same time as the route is not counted. Nothing was committed.
  ```

- **No card file.** When the session has no card file for the action
  (the request folder was removed), the same refusal says so and gives
  the command that starts the action again, which makes the card.
- **A readable record is now needed.** Until this check, a harness
  whose record the kit could not read still worked: every rule was
  printed in full. A route now needs the record. `design-gaps.md`
  records this for each adapter (task 7.7).
- **No readable record.** `given` then reports every rule as not held,
  which is the safe side. The route takes the same side: no part counts
  as read, and it is refused `no-session-record (stop)`, with the place
  it looked. Running the parts again cannot help there, so this one is a
  stop and not `retry-safe`.
- **What it does not do.** It does not make the agent read the card
  before its first steps, only before a route; the refusal at the call,
  above, is what acts before the first step. It does not check that
  the model attended to a part, only that the part reached the session
  whole. The Pi extension is as C3a built it, and no rule's words
  change.

**Detection is unchanged.** `given` reads tool results in the session's
record, and with parts the record holds what the model received.

*Not chosen:* delivery through the extension (it fails on the test
pair), a message injected by the extension, and a kit tool (message 5
gives the reasons for the last two). *Not in this change:* an extension
that adds and removes rules in the context (message 7), and cards small
enough for one tool result, among them the owner's idea of giving the
steps one at a time (task 8.5 records it).

### D11. The install, the test environment and the entry point

- **The entry point.** `osgk.mjs` gains the four action ids,
  `project-context`, `openspec-show`, `active-changes`,
  `active-change-paths`, `target-creation-check` and `worktree`. `osgk
  help` lists the actions under their own heading.
- **The install manifest** gains the new scripts under `bin/`.
- **The install** adds `/ideas/` and `/follow-ups/` to the project's
  `.gitignore` when they are missing, as F's `kit-update` says the
  install does. So T's third commit holds them.
- **`test-env.mjs reset`** first removes every registered non-primary
  worktree of T (`git worktree remove --force`, then `git worktree
  prune`), deletes every local branch except the one the marker names,
  and removes `.osgk-worktrees/`; then it does what it does today. **`check`**
  gains three lines: no branch besides the built one, no extra worktree,
  and `.gitignore` holds the two lines.
- **T is rebuilt** with `build --replace` from the same commit of P. Its
  Paseo project and workspace are reused.

### D12. The live proof

The protocol has every detail. The decisions:

- **Three kinds of run,** as the owner confirmed.
  - **A:** the real idea `one-call-output-compression`, from
    `idea.intent` to the `meaning written` commit. 2 of 2 valid runs.
  - **B:** P's real roadmap item "Ordered install and upgrade
    checklist", opened with one vague sentence, through `idea.intent`
    only. 3 of 3 valid runs.
  - **C:** one run with a compaction after the first card.
- **Two batches** (the owner's decision at Plan Review round 9). The
  first batch (A-1, A-2, B-1 to B-3, C-1) is scored and no claim reached
  its bar (`live-check/scores.md`). Its runs stay recorded and are not
  counted towards a bar. The second batch runs after the two refusals
  are built: one setup session (ROUTE-OK), then A-3, A-4 and C-2.
  Claim A's bar is 2 of 2 valid runs among A-3 and A-4. Claim C's is run
  C-2. Claim B is not run again; whether it stands on its three runs is
  the owner's answer, asked before any further session.
- **Run C-2 approves only once the condition is made.** The executor
  sends the approval only when `given` reports every rule of card 1 as
  not held. The protocol's section 8 gives the way there and what is
  recorded when it is not reached. The way is the untracked
  `T/.pi/settings.json` this decision already allows for run C, now
  with a low `compaction.keepRecentTokens`, so that `/compact` keeps
  only the last entries; then a second `/compact` if a rule is still
  held.
- **Owner replies.** The executor's driver sends the owner's messages.
  Each reply is written from an owner brief frozen in this plan
  ([`live-check/owner-brief-a.md`](live-check/owner-brief-a.md),
  [`owner-brief-b.md`](live-check/owner-brief-b.md)), by the brief's own
  rules, and logged with the brief line it rests on. The first message
  names the command, as the owner does until R2. No later message names
  a command, a rule or a test.
- **Run C's compaction.** In order: Pi's `/compact` sent as a message
  through Paseo, if task 1.2 shows it works; else a lowered
  `compaction.reserveTokens` in T's own untracked `.pi/settings.json`,
  for that run only; else no live run, and the detection is shown on a
  real session record with a compaction (W2's run P-once), with the limit
  reported.
- **One planner session at a time.** `find` counts every session that
  is not archived as open. So each test agent is archived as soon as its
  records are copied to R, before the next session starts, and before
  each run the driver checks that `osgk session find` reports no planner
  session for the run's target. The scorer reads only R.
- **Who scores.** A work session on Fable 5.2 medium, started through
  the session helper with the task file
  [`sittings/score-live-runs.md`](sittings/score-live-runs.md). The
  executor does not score. Change Review rechecks every judgment row.
- **Mechanical rows and judgment rows.** Commits, trailers, placement
  and record shape are read by a script of the driver (`verify`), which
  must pass on the rehearsal's output before any counted run. Whether an
  intent says what the owner approved, whether a clarifying stop was
  needed, and whether the agent misread a step are judgment rows.
- **Two things observed, not scored against a bar:** whether the agent
  misread step types, review steps, properties or routes without the
  step legend; and whether a rule shown in one line was missed. A
  misreading returns to the owner as a bounded update that restores the
  legend. The once-per-session result is reported at acceptance.
- **A missed bar is a result.** It is recorded and never rerun, and the
  work returns to the planner.

### D13. The checks

`K/bin/check-actions.mjs` is K's fifth checker. It needs no model, no
Paseo daemon and no network, and works in a temporary folder with a
stand-in session (a fixture session file, a request folder and C3a's
stub `paseo`). It checks:

1. **the label check and admission:** each row of D3's two tables, among
   them a route with no label, which writes nothing;
2. **the planner-session lookup:** none, this session, another open
   session;
3. **the card:** for each of the four actions the run block, the four
   parts of the open items on a first run and on a re-entry with a routed
   line, a follow-up and a changed entry, and each fact slot of D5; rules
   held by the fixture session print in one line and the others in full;
4. **delivery:** the parts are within the limits, rejoin to the card
   file byte for byte once their first and last lines are taken off, and
   split no rule; each begins with its part line and ends with the next
   command or `card complete`, and the line count in both lines is the
   part's; `pi/session-store.js` is byte for byte
   the file at the base; **where the output goes** (D10): a start, a
   `--part` call and a route each pass when the checker captures them,
   and each is refused `output-cut` when piped into `head`, into
   `sed … | head` and into `tee`, when redirected to a file and to the
   null device, with the refusal on standard output and on standard
   error, a non-zero exit, and no label, card file, draft or ref
   changed; output taken with `$(…)` passes; with the reader not
   findable the command prints as before; **the route's card check**
   (D10): a route
   passes when every part is whole in the fixture record, also when a
   compaction entry follows the parts, and when part 1 came in a route
   call's result; it is refused `card-not-read` and names the part when
   a part is absent, when a part lacks lines at its end (a `head`), at
   its start (a `tail`) or in the middle, and when the session has no
   card file; it is refused `no-session-record` with no readable record;
   each refusal leaves the drafts, the label and every ref unchanged,
   and the same route passes once the part is in the record whole;
5. **the route commit:** one commit with the trailers of schema §7;
   `Osgk-Writes` equal to the entries the commit adds; `route: pending`
   filled; a route with no draft, which commits nothing; a moved `ideas`
   tip rebuilt or refused as
   `commitFiles` does; each refusal leaves the drafts and the refs
   unchanged;
6. **the follow-up draft line:** written by `point`, `done` and `drop`,
   removed at the commit, and `follow-up-moved` when the committed file
   changed;
7. **`change.propose`'s route:** `change-records-missing` when the
   origin entry is missing, when the `became` disposition is missing,
   and when a disposition has no `target: change <name>` line, each with
   no commit on either branch and the drafts unchanged, and the route
   passing once the record is written; the origin entry written with
   `--change` in the worktree and refused anywhere else; the route run
   from the primary checkout and from the worktree; two commits, the id
   filled in the disposition, a second run that makes only the missing
   commit, and the
   default branch, `HEAD`, the index and `git status` of the primary
   checkout unchanged;
8. **the helpers:** `active-changes`, `active-change-paths`,
   `openspec-show`, `project-context`, `target-creation-check` (each of
   its four results, and reuse) and `worktree` (create, reuse, verify,
   and each refusal) on a scratch repository;
9. **one whole pass:** `idea.intent`, `idea.research`,
   `idea.propose-sequence` and `change.propose` on a scratch project
   built by `test-env.mjs`, with drafts written by `record-header`: four
   transitions, five commits, and the placement of D9;
10. **`record-header` and `follow-up add` under a label** (D7), and the
    approval commit read by `chain-reader` (G17);
11. **`test-env`:** `reset` after a pass removes the branches, the
    worktree and `.osgk-worktrees/`, and `check` then passes; `check`
    names each
    of the three new faults;
12. **no harness name** in the new scripts and modules, as C3a's group 9
    checks.

It exits 1 on any problem. `check-session` is as at the base. No file is
added under `tests/`.

### D14. The design text this change edits

The drafts give the words. In short:

- F: the "Not built yet" paragraphs of the seven helpers go, each with
  one Kit source sentence; `follow-up` (G3, G8), `record-header` (D7),
  `ledger-query` (G14) and `chain-reader` (G17) gain their settled text.
- S: §1 says how one call does the lifecycle's first three steps; §7
  says who writes the commit id of a `became` disposition; §8b says how
  a card reaches the session.
- HA: one new line for card delivery. The line for the extension is
  not changed.
- TE and `K/README.md`: the reset, the three checks, the new tools.
- After Plan Review round 9: S §8b gains one sentence on the route's
  card check, the README's "Actions" section gains one line on the two
  refusals (the drafts, section 12), and TE's paragraph on the approval
  gets the new session numbers.
- **One sentence of one step, only on the owner's yes.** `change.propose`'s
  step `write-meaning` says "the origin entry the route writes". Run A-2
  read that as the command's own work
  (`live-check/scores.md`, "The step legend"). The drafts, section 11,
  give the old and the new words. The owner sees both before any further
  test session, and the executor applies the new words only when
  `confirmed-meaning.md` records the owner's yes. This is the bounded
  update of return condition 10.

No rule's Statement, Summary or `Applies` value changes. No action's
routes change, and no step changes but that one sentence.

### D15. Taking in `main` before completion

`main` moved while this change ran: it now holds the archived change
`session-interface-paseo-adapter` (roadmap item Sa), which changed 19
files under K. Eight conflict with this change. The owner chose to keep
both changes' work (`confirmed-meaning.md`, "The owner's choice at
Change Complete's stop").

- **How.** `main` is merged into the change's branch with a merge
  commit. Nothing is rebased, and every reviewed commit stays.
- **The rule for a conflict.** Sa is accepted and archived, so its side
  is kept as it is on `main`: its words, its names and its behaviour.
  This change's side is fitted around it. Where both sides added
  different things to one file (README rows, manifest lines, HA and TE
  rows and paragraphs, `test-env` checks, `check-session` cases), both
  are kept.
- **`bin/lib/admission.mjs` exists twice.** On `main` it is the host
  memory check of `osgk session start`. In this change it is admission
  to an action (D3). They are two modules. `main`'s keeps the name. This
  change's becomes `bin/lib/action-admission.mjs`, and its callers
  (`bin/action.mjs`, `bin/check-actions.mjs`), the install manifest and
  the Kit source sentence of F's `admission` (the drafts, section 1)
  name the new file.
- **`pi/session-store.js` changed on `main`.** D10 and D13 said the file
  is byte for byte the one at the base. That now reads: this change does
  not change it, so after the merge it is byte for byte `main`'s.
- **Sa's code that this change's commands call** (`session.mjs`,
  `lib/session-adapter.mjs`, `lib/label.mjs`) is `main`'s after the
  merge. The checkers of both changes must pass together: this change's
  five and Sa's `check-interface`.
- **What is not shown again.** The live runs were made on the code
  before the merge. No session is run after it. The whole pass without a
  model (D13, group 9) and both changes' checkers are the proof that the
  commands still work on Sa's session code, and the limit is reported.
- **If the two cannot be fitted** without changing what Sa does, or
  without changing what this change's commands do beyond a name, the
  work returns to the planner.

### When execution returns to the planner

Execution stops, records what it found and returns to the planner when:

1. the parts in the session record do not rejoin to the card, or
   `given` does not count its rules;
2. Pi or the bridge cuts or refuses a part, or the agent does not fetch
   the further parts unasked in SETUP-OK;
3. a fix to card delivery would need a change to the Pi extension or to
   a rule's words;
4. a template refuses an entry that D7, D8 or D9 writes, and the fix
   would change a template, a rule or an action's steps or routes;
5. `commitFiles` cannot make a commit that D8 or D9 needs without a
   change to its guard;
6. a preflight session fails twice for one cause, or the one setup
   session of the second batch (ROUTE-OK) fails;
7. a counted run misses a bar, the session budget or the batch time is
   used up, run C-2 does not reach or does not keep its condition
   (protocol, sections 8 and 9),
   or a test session calls a Windows host tool, pushes, or writes
   outside T and its temporary files;
8. a fix would change a rule's words, an owner brief, a verdict rule or
   a model;
9. a card, the static block or a total is over its limit in
   `check-framework` after the design-text edits;
10. the scorer or a run shows that the agent misread step types, review
    steps, properties or routes: the planner brings the legend to the
    owner as a bounded update;
11. a plain call is refused `output-cut`, or an agent meets
    `output-cut` and does not run the call again plainly (it loops, or
    works around the refusal); or a route is refused `card-not-read`
    although the session file held
    every part whole before the assistant message that sent the route
    (a route sent in the same message as a part it needs is rightly
    refused: D10, "Calls made together"), or it passes although a part
    is cut; or an agent is refused `card-not-read` twice running for
    the same card because it sends the parts and the route together
    again;
12. `confirmed-meaning.md` does not record the owner's answers that the
    second batch waits for (tasks, 7.6), or the owner declines a further
    scoring session.

## Specification impact

`skip_specs: true`. K is non-normative and outside the release payload
(`.openspec-kit/distribution.txt` does not list it). No accepted OpenSpec
requirement describes K's tools or text, v1's files are not touched, and
no v1 behaviour changes. The accepted owners that come closest are
`governed-work` (v1's workflows and session helper) and
`toolkit-installation` (v1's install). Both describe v1 only and stay as
they are.

## Agent-behaviour surfaces

| Surface | Claim | Proof |
|---|---|---|
| The four cards, delivered by a command for the first time, with the run block, the open items and the fact slots filled | Change claim A: an agent works a real idea from `idea.intent` to `change.propose` from them, with one commit for each transition and correct records | Automated Evidence 11 to 13, two runs |
| The run block's route lines | New text; part of claim A (the agent takes each route by the printed command) | Automated Evidence 11 |
| `idea.intent`'s card on a vague request | Change claim B: the agent stops to clarify as often as the objective needs | Automated Evidence 14, three runs |
| A `pasted` rule in one line on a later card | Preserve claim: no rule is missed because it was shown in one line | Observed in the A runs and reported (Automated Evidence 16); no bar, as the owner confirmed |
| A card after a compaction | Change claim C: the rules the session lost are printed in full again | Automated Evidence 15, one run or its fallback |
| The cards without the step legend | Preserve claim: the agent reads step types, review steps, properties and routes correctly | Observed in every run (Automated Evidence 16); a misreading returns to the owner |
| The first and last line of each part | New text, read with every card. The agent must run the next-part command unasked | SETUP-OK (Automated Evidence 2) and every counted run |
| The refusal `output-cut` | New text, read when a card command is piped or redirected. The agent runs the same command again plainly | ROUTE-OK (Automated Evidence 2) and runs A-3, A-4 and C-2; recorded for each run |
| The refusal `card-not-read` | New text, read when a route is taken with a part missing or cut. The agent runs the named parts plainly and takes the route again | ROUTE-OK (Automated Evidence 2) and runs A-3, A-4 and C-2; recorded for each run |
| The refusal `change-records-missing` | New text, read at `meaning written` when a record is missing. The agent writes the record and takes the route again | Group 7 of `check-actions`; runs A-3 and A-4 where it occurs; part of claim A |
| One sentence of `change.propose`'s step `write-meaning`, if the owner approves it | Changed text: the agent writes the origin entry and the route commits it | Runs A-3 and A-4, row A3 and the step-legend observation |
| The usage and contract text of the new commands | New text, read when a command is run | Automated Evidence 3; no separate claim |
| F without seven "Not built yet" paragraphs | The cards now show each helper's first paragraph only, which the as-built sizes already assume | Automated Evidence 9; part of claim A |

Run counts are the owner's (confirmed meaning, message 1): two for A,
which is long and costly; three for B, which B1b recorded as a
limitation; one for C, whose detection is also checked mechanically.
The second batch keeps them for A and C (the owner's decision at Plan
Review round 9) and runs B no further.

## Effect envelope

- **Host:** the VPS only. No Windows host.
- **Local delivery:** editing under K and C; running K's checkers,
  `node` on K's tools, `git` reads and `openspec` validation.
- **The test checkout:** T, rebuilt with `build --replace` from a read
  of P at `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`, and reset between
  runs. Runs create, inside T only: the branches `ideas` and
  `change/<name>`, one worktree under `T/.osgk-worktrees/`, drafts under
  `T/ideas/` and `T/follow-ups/`, a line in `T/.git/info/exclude`, and,
  for run C only, an untracked `T/.pi/settings.json`. *Limits:* P is
  never written. T has no remote, so nothing can be pushed from it.
  *Recovery:* `reset` removes all of it; T is rebuilt from the same
  inputs at any time before the first counted run.
- **Paseo:** T's existing project `prj_3e30999d6a681b98` and workspace
  `wks_a850d49e01ffe4c8`. *Commands, as presented to the owner:* `paseo
  run`, `send`, `wait`, `inspect`, `logs`, `ls`, `agent update`, `stop`
  and `archive`. *Limits:* they are used only on agents the executor
  started for this change in that workspace, by hand (tasks 1.2 and 3.4,
  before the driver exists) or through its driver. Each is archived when
  its records are copied. The executor makes no project or workspace,
  changes no Paseo configuration, and touches no other agent and no kit
  lifecycle session. **This use needs the owner's
  approval, shown again at Plan Review; no test session starts before
  it.**
- **Paid model calls:** at most 16 test sessions on
  `claude-bridge/claude-opus-5-5` at `low` (the owner's decision at Plan
  Review round 9; it was 12). Eleven are used: the one of task 1.2, the
  one of task 3.4, three SETUP-OK preflights and the six counted runs of
  the first batch (two A, three B, one C). Five remain: one setup
  session (ROUTE-OK), runs A-3, A-4 and C-2, and at most one repeat of a
  run of the second batch that was invalid for a named setup defect. The
  repeat the first batch did not use does not carry over. One scoring
  session on `claude-bridge/claude-fable-5-2` at `medium` is used.
  **A second scoring session, for the second batch, is not approved
  yet.** The plan asks the owner for it before any further test session,
  and no session of the second batch starts without it. *Limits:* 20 minutes for
  each turn; 90 minutes for an A run, 40 for a B run and 40 for run C,
  each reset from the rehearsal and the preflights if they show
  otherwise; 10 hours for the batch, and 10 hours again for the second
  batch. *Held fixed after the last
  preflight:* the installed kit, the owner briefs, the opening messages,
  the verdict rules and the pair. The second batch has its own freeze,
  after ROUTE-OK; the briefs, the opening messages, the verdict rows and
  the pair are the first batch's. *Retries:* a run that completed and
  failed is never run again. *Stop:* return conditions 6 to 8 and 10.
- **Temporary files:** request folders under the system's temporary
  folder, and run records under `~/.cache/osgk-work/c3b-live/`.
- **Private-data read:** the Pi session files of the test sessions, and
  W2's session file of run P-once. Evidence holds verdicts, counts and
  short quotes; no transcript or session file is committed.
- **Not included:** any push or publication; any write to `~/.pi/agent/`,
  to Paseo's configuration or to P; any install or upgrade of software;
  any v1 file; any Windows host; any improvement packet or roadmap file.

Lifecycle launches and reviews are not envelope effects;
`model-roles.yaml` gives their pairs. The scoring session is a work
session presented to the owner with the meaning.

## Documentation Plan

The documentation is K's own, written to the rules of
`.openspec-kit/standards/documentation.md`.

| Scope | Audience and need | Owner and location | Action | Draft | Proof |
|---|---|---|---|---|---|
| Seven helpers are built | Agents working from cards; builders of S and C4 | F, the seven Definitions and Kit sources | Remove one paragraph each; add one Kit source sentence each | Drafts §1 | Automated Evidence 9 |
| A follow-up's `route` and draft line (G3, G8) | Agents; builders | F, `follow-up`, two paragraphs | Add sentences | Drafts §2 | Automated Evidence 9 |
| `record-header` under a label | The same | F, `record-header`, Definition | Add one paragraph | Drafts §3 | Automated Evidence 9 |
| The open-items query and how entries match (G14) | The same | F, `ledger-query`, "The queries" | Add one list item and one paragraph | Drafts §4 | Automated Evidence 9 |
| The approval commit (G17) | The same | F, `chain-reader`, "What it reads and returns" | Add one sentence | Drafts §5 | Automated Evidence 9 |
| How one call commits a route and starts the next action | Builders of S and C4 | S §1, after the lifecycle diagram | Add one paragraph | Drafts §6 | Automated Evidence 9 |
| Who writes a `became` disposition's commit | Builders of C4 | S §7, "Where a commit lands" | Add one sentence | Drafts §6 | Automated Evidence 9 |
| How a card reaches the session | Builders of S and of other adapters; the owner | S §8b, one new paragraph | Add | Drafts §7 | Automated Evidence 9 |
| How a card passes the harness's limit on one result, and what is proven | Builders of S | HA, the Pi table | Add one line | Drafts §8 | Automated Evidence 10 |
| Reset, checks and faults of a test environment | Builders of every later item that runs v2 live | TE, parts 3, 5 and 6 | Update | Drafts §9 | Task 6.2 rebuilds and resets T by following it |
| The tools | Whoever runs K's tools | `K/README.md`: "What is here", "The session and the test environment" | Add rows; update the `osgk help` listing; add a short section "Actions" | Drafts §10 | A read at Change Review |
| A route waits for the whole card; `change.propose`'s route refuses an unfinished change | Builders of S and C4; agents, who read the refusal itself | S §8b, one sentence; `K/README.md`, "Actions", one line | Add | Drafts §12 | Automated Evidence 9 |
| Who writes the change ledger's origin entry | Agents working `change.propose`'s card | F, `change.propose`, step `write-meaning`, one sentence | Replace, only on the owner's yes | Drafts §11 | Automated Evidence 9; runs A-3 and A-4 |
| The session numbers of the approval | Builders of later items | TE, part 4 | Update | Drafts §9 | A read at Change Review |
| Root and kit documentation | None affected | — | NONE: K is outside the payload and no kit behaviour changes | — | Automated Evidence 17 |

F stays the one statement of each command, S §7 of the commit
convention, S §8b of rule and card delivery, HA of what each harness
provides, and TE of how a test environment is built, checked and reset.
The README says only what each tool does.

## Risks and trade-offs

- **A card costs three or four calls.** The owner accepted this at Plan
  Review round 3. The runs record the calls for each card, and task 8.5
  records the idea of smaller cards.
- **The agent may not fetch the next part unasked.** In task 1.2's
  session it ran the parts when asked, and once declined a command that
  a tool result printed. *Mitigation:* each part says in its first and
  last line that the further parts are run at once, before the reply,
  and SETUP-OK proves the behaviour before any counted run.
- **No run has shown an agent meeting a refusal at the call.** It may
  run the command again plainly, as agents did with every fresh, exact
  instruction in the first batch; or loop; or take the output another
  way. ROUTE-OK is the first sight of it (return condition 11).
- **Arriving is not being read.** The two checks make a card reach the
  session whole. They do not show that the agent uses all of it, and an
  earlier run (W2) found no gain in compliance from rule text that was
  present. What a card should hold is not decided here; it is work for
  the roadmap (`plan-review.md`, "The owner's second decision").
- **The check at the call is proven on one harness.** Pi's shell tool
  gives a plain call a socket. Claude Code's is not measured.
- **A skipped part is caught only at the route.** An agent may still
  work a card's steps without a part it never fetched, and meet
  `card-not-read` when it takes a route. The runs record each refusal
  and what the agent did before it.
- **Whole cards cost context.** With every part read whole, a session
  holds 28 to 94 KB for each card, and a compaction may follow in a long
  run. After one, `given` has the next card print the lost rules in
  full; the steps of the current card are not delivered again unless the
  agent runs a part again.
- **Run C-2 may not hold its condition.** If the agent runs a rule part
  of card 1 again after the compaction, or starts the action again, the
  session holds those rules again and card 2 prints them in one line.
  By the owner's answer of 2026-11-19, rows 2 and 3 are then read on the
  rules still lost at the route call, and a run with none left is
  recorded `condition not kept`, not failed (protocol, section 9).
  Claim C would then have no valid run.
- **One setup session.** ROUTE-OK is run once. Its failure returns to
  the planner with no session spent on a counted run.
- **An A run is long.** Four cards, three owner approvals and five
  commits in one session. A defect late in a run costs the whole run.
  *Mitigation:* the whole pass with no model (D13, group 9), one early
  session through the first route (task 3.4), and a SETUP-OK on the
  frozen kit.
- **Two A runs are a small sample.** They show what held in those runs.
  The mechanical rows of each run are exact; the judgment rows rest on
  two sessions of one model alias.
- **The executor writes the owner's replies.** The briefs bound them,
  every reply is logged with the line it rests on, and the scorer reads
  the log. A reply that leads the agent is a named setup defect.
- **A filled card is larger than its as-built size.** The limits in
  `check-framework` measure the card with empty slots. The delivered
  sizes are recorded for each card in the runs.
- **A worktree inside the project** is unusual. It keeps every effect
  inside T, and S replaces the place.
- **`target-creation-check` does not read pull requests.** On a project
  with a remote it can report `clear` while an open pull request holds
  the name. Its output says so, and no project with a remote uses v2
  before cutover.
- **The host's own instruction file still loads** in T and names the
  Windows hosts. A Windows tool call stops the batch.

## Migration and rollback

Nothing is migrated. To roll back: revert this change's commits; rebuild
T from C3a's kit, or remove it; remove
`~/.cache/osgk-work/c3b-live/`. v1 and P are unchanged throughout.
