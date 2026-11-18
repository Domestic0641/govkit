# Design: the weight design, the catalogue and the card budget (item W1)

Short names: K is `openspec-kit2/`, F is `K/framework.md`, S is
`K/schema/action-schema.md`, RM is `K/docs/rule-mechanics.md`, CW is the
new `K/docs/card-weight.md`, and INV is
`roadmaps/action-framework-conversion/workspace/conversion/mechanics/`.
"The base" is `main@816f086976927a051d39bff9a2fae48609f3e969`. Line numbers
are F's at the base.

## Context

F holds 13 actions, 8 preamble topics, 58 rules, 9 facts and 28 commands.
C1's renderer (`K/bin/lib/render.mjs`) prints one action as a card. Each
card ends with a "Rules in full" section that holds six preamble topics,
every rule with `Applies: always`, and every rule a step of the action
cites.

### Planning measurements

Measured at the base with `evidence/planning-card-sizes.mjs`:

| Card | Bytes | Rules in full | Everything else |
|---|---|---|---|
| `review.worker` | 74,180 | 64,128 | 10,052 |
| `research.execute` | 85,792 | 77,670 | 8,122 |
| `execute.worker` | 105,774 | 82,350 | 23,424 |
| `idea.propose-sequence` | 131,508 | 108,828 | 22,680 |
| `idea.research` | 132,792 | 101,650 | 31,142 |
| `idea.intent` | 143,369 | 110,846 | 32,523 |
| `change.write` | 150,650 | 123,895 | 26,755 |
| `review.delivery` | 154,913 | 130,009 | 24,904 |
| `review.dispose` | 159,350 | 136,664 | 22,686 |
| `change.complete` | 160,739 | 111,274 | 49,465 |
| `change.propose` | 163,178 | 125,162 | 38,016 |
| `change.execute` | 175,562 | 126,544 | 49,018 |
| `review.planning` | 192,832 | 166,525 | 26,307 |

- **What every card repeats.** Six preamble topics (23,320 bytes) and the
  eleven always-on rules (24,136 bytes): 47 KB on each of 13 cards.
- **What the cited rules add.** 15 KB to 117 KB a card. 28 rules are
  `pasted` and 18 are `linked`; the renderer prints both in full. One
  rule, `docs.agent-instructions`, has another value and is on no card.
- **The reference small change** (D7) is eight cards in three sessions.
  As rendered today they total 1,247,017 bytes. A rough model of D2 and D3
  alone gives:

  | Delivery | Bytes |
  |---|---|
  | As rendered today | 1,247,017 |
  | The seventeen universal items in the static file, cited rules in full on every card | 987,215 |
  | The same, with each cited rule in full once per session | 667,712 |

  The second and third rows include the static text, 47 KB in each of the
  three sessions. The model leaves out D4 to D6. Execution makes the full
  projection.

So moving the universal items alone saves about 21%. The larger part of
the weight is the same cited rules reaching the planner session on card
after card.

### What earlier work settled

- **B1b** (`openspec/changes/archive/2026-10-29-runtime-card-efficiency/report.md`):
  - Rules moved to `AGENTS.md` load in the system prompt, so one card
    saves nothing (H3). Text there survived compaction.
  - Thin references that the agent fetches save nothing: the agent fetched
    all nine rules at once (H2).
  - Facts on demand save nothing: all were read at once (H4).
- **The roadmap's principle** ("Weight is measured and bounded"): each
  rule's full text reaches a session once; a second showing may be short;
  where a command does the work, the command says how at the moment of
  use; each card stays within a budget that a check enforces.
- **The adopted text** already says where the always-on rules live.
  `routing.focus` opens: "These rules are part of the instruction file and
  hold in every session". For the topics it says the opposite today: the
  `follow-ups` topic's Kit source says one of its paragraphs "is pasted
  with every action and is not in the instruction file". The owner's
  direction of 2026-11-16 was to "keep always-on only what is essential,
  and show the rest when needed" (`sessions.planner`, Kit source).
- **The confirmed meaning** of this change says the seventeen items on
  every card load once from the static instruction file.
- **The mechanics inventory** (INV, `homes.md` and `decisions.md` J26 to
  J28, J32, J33 and AU21 to AU25) gave every fact row a decided home and
  every helper candidate a decided state.

### A constraint on what can be adopted now

`check-framework` must stay clean with today's parser, renderer and
checker, which W1 does not change. So W1 adopts only text they accept:
prose in S and the K documents, and catalogue entries, `Applies` values,
`Ref` lines and field text in F in the forms the parser already reads.
Anything the tooling must learn first is recorded for W2 in `w2-input.md`.

## Goals and non-goals

**Goals.** A delivery design that brings each rule's full text to a session
once. A measured v1 baseline and one measure for both versions. A budget
that bounds growth. A catalogue with an entry or a recorded disposition for
every fact and helper. Final wording for the held words.

**Non-goals.** Building or changing any tool. Changing a rule's judgment or
the always-on set. Proving live that agents comply with the lighter cards.
Meeting v1's size: the budget is a growth limit, and D9 reports how the
projection compares with v1.

## Decisions

### D1. The measure and the v1 baseline

**The measure.** One run's weight has two parts, the same for v1 and v2.
Both are reported for each session and summed for the run.

- **Instruction load, in bytes.** Instruction text that entered the
  session, counted each time it entered, in four classes:

  | Class | v1 | v2 |
  |---|---|---|
  | Static | the `AGENTS.md` files the harness loads at session start | the same files, with the static rule text |
  | Workflow text | each read of a file under `.agents/skills/`, `.openspec-kit/standards/`, `.openspec-kit/docs/` or `.openspec-kit/templates/`, by the bytes of the read's result | each rendered card, each rule printed again, and each rule or how-to text a command delivers |
  | Routing | the per-message Governance instructions and each `governance.confirm-frame` output | the label command's outputs |
  | Launch | the packet a launched session starts with | the same |

- **Run tokens.** From the session record's usage fields: the number of
  requests; input, output, cache-read and cache-write tokens, each summed
  separately; the largest single request (input plus cache-read plus
  cache-write); and the number of compactions. The model and reasoning
  level of each session are recorded with them.

No single cost figure is derived. The records' cost fields are zero, and a
price table would add a figure that goes stale. D9 says how two sets of
token counts are compared.

**The runs.** One real small change and one real improvement capture, both
run under v1 in this repository, with Pi session records on this host under
`~/.pi/agent/sessions/`. A change's sessions are the records whose `cwd` is
the change's worktree, and the session in another checkout of this
repository that began its Change Initiate before the workspace existed.
That session is found by the launch it made for the change. Only its part
from the owner's request for the change to that launch is counted, by
message time. Roadmap work after completion is left out.

**The same span on both sides.** The comparison of D7 and D9 sets v1's run,
from the owner's request to the archive, against v2's reference small
change, from `idea.intent` to `change.complete`. If the first session
cannot be found or cut, the comparable v2 total leaves out `idea.intent`
and `change.propose`, and the evidence says so.

**The Static class when the record lacks it.** A session record may not
hold the system prompt. The Static class is then counted once per session
as the bytes of the repository's `AGENTS.md` at the commit the session
started from, plus the host's `AGENTS.md` as it is now, and marked
"derived". v2's static figure is derived the same way: those files with
the static rule text in place of v1's managed block.

- **Selecting the small change.** List the changes archived in the 30 days
  before 2026-11-18 whose worktree session folder is on this host. Keep
  those with at least one session for each of Change Initiate, Plan
  Review, Change Execute, Change Review and Change Complete, and with no
  paid experiment in the plan. Take the one with the fewest tasks. Record
  the three smallest candidates and the reason for the pick.
- **Selecting the improvement capture.** The most recent session in this
  repository that ran `osgk-improvement-capture` from the owner's request
  to a committed packet.
- **If no run is complete.** Take the most complete one and state exactly
  what is missing. The roadmap asks for the measure "as far as the session
  records allow".

**The apparatus.** `evidence/session-weight.mjs`, kept in this change
folder. It takes the session files to read as arguments, reads nothing
else, and prints counts, session ids, timestamps, model ids and the
repository paths of the instruction files read. It prints no message text.

**Where the result lives.** `evidence.md` holds the full tables. CW holds
the measure's definition and a summary of the baseline, because C7 judges
cost against it.

**Alternatives.** Byte sizes of the files a workflow names, as the weight
assessment used: it understates v1, as that file says. A paid v1 run on a
fixed task: more comparable, but it costs money and owner time, and real
recorded runs already exist. Not chosen.

### D2. Where each rule is delivered

Three places. The `Applies` values keep their names, so today's parser
reads them.

| What | Delivered | What the card shows |
|---|---|---|
| The eleven rules with `Applies: always`, and the six preamble topics every card carries today | In the static instruction file, in full. The harness loads it once for a session, and it survives compaction. | The always-on list at each action start: one line for each, with its title, id and Intent or Summary. This is the second showing. |
| A rule with `Applies: pasted` | With the card of each action that has a step citing it. | The Statement in full the first time the session is given it; one line on later cards (D3). |
| A rule with `Applies: linked` | By a command, in that command's output, at the moment the rule applies. | One line: title, id, Intent and the command that delivers it. |

**The static text.** The seventeen items every card carries today, as the
owner confirmed: the eleven rules with `Applies: always`, and the six
topics `blocked-route`, `context-rules`, `record-header`, `findings-route`,
`open-items` and `follow-ups`. The always-on rules keep their text. The
topics keep theirs apart from D4's moves. Their full text leaves the card.

- **What stays on the card.** The always-on list at the top, as it is
  rendered today. W1 does not shorten it: it is 4 KB, and it is what keeps
  the rules in view at each action start. `open-items` keeps its slot and
  Summary under "How to work this action". `how-to-work` stays its own
  short section, and `how-to-read-a-step` stays off the card, as today.
- **What this costs.** A session that runs an action receives the same
  bytes as it would with the topics on its first card. A session that runs
  no action now carries the topics too: 23 KB at the base, less after D4.
  In return the text survives compaction, and the three paragraphs of
  `follow-ups` that speak to a session outside GOVERNED reach such a
  session, which no card does.
- **Provenance to update.** The `follow-ups` topic's Kit source says its
  common-purpose paragraph "is pasted with every action and is not in the
  instruction file". That clause is updated to name this decision.

**The 18 rules marked `linked` at the base.** S says a `linked` rule is
"referenced by id and location", and C1 prints them in full. B1b showed
that a reference the agent must fetch saves nothing. So the renderer's
choice stands, and the schema changes: each of these rules that a step
cites becomes `pasted`. This answers the owner's Q1 (item 44 (h)): a cited
rule is shown in full, once per session, and can be printed again on
demand.

**The new meaning of `linked`.** A rule is `linked` only when all three
hold:

1. every paragraph of its Statement applies only while one named catalogued
   command runs, or directly after it;
2. no step needs the rule to decide whether to run that command, which
   route to take, or what to ask the owner before the command runs; and
3. the command's Definition can name the moment it delivers the rule.

Execution applies the test to seven candidates, after D4's moves:
`sessions.launches`, `sessions.cleanup`, `sessions.waiting`,
`routing.close-with-a-trace`, `review.correction-routing`,
`sessions.from-a-follow-up` and `sessions.another-repository`. None is
decided at planning. A candidate that fails any part is `pasted`. No other
rule becomes `linked` in this change: one that seems to qualify is listed
in `evidence.md` for the planner.

**The two rules no step cites.** `sessions.from-a-follow-up` and
`sessions.another-repository` are `linked` at the base and on no card,
because no step cites them; the `follow-ups` topic names them. Plan Review
found that both probably fail the test: each governs what is decided and
asked before any `session start`, and for the second this repository's
command never runs. When one fails, it becomes `pasted` and stays on no
card, as today. The `follow-ups` topic, which is static, still names it,
and helper `rule` prints it. W1 adds no step citation for it.

**What this lever is expected to save.** Little or nothing in this change.
The two uncited rules are on no card today, and the other five are cited
by judge steps, so most will fail part 2. The byte savings come from D2's
static text, D3, D4 and D5. The `linked` meaning is still adopted, because
the schema needs one meaning for the value, and a later rule that is
wholly a command's moment then has a place. `evidence.md` and Human
Acceptance 3 state how many rules ended `linked`.

**A wider word than the confirmed meaning.** The confirmed meaning says a
rule that applies to only one route is delivered "by that route's command
when the route is taken". The test above says "one named catalogued
command", which also admits a helper. A route's command is the first case
of it. The owner sees this wording at Human Acceptance 3.

**How a `linked` rule names its command.** The delivering command's
Definition gains one sentence under the lead "**Delivers.**", naming the
rule and the moment. The rule's Statement ends with its "**What carries
it.**" paragraph naming the command; rules that have the paragraph already
gain the clause there. F is the one place the pairing is stated. CW does
not list the pairs: it says where F states them. W2 decides how the parser
reads this.

**Alternatives.**

- *Only the eleven always-on rules in the static file, with the topics on
  a session's first card.* This follows the owner's direction of
  2026-11-16 to keep always-on only what is essential, and a session that
  runs no action stays 23 KB lighter. But every session that runs an
  action receives the same bytes either way, the topics would be lost at
  compaction, and the confirmed meaning names all seventeen. Not chosen.
  Human Acceptance 3 shows the owner the static text's size, so the owner
  can choose this instead.
- *A static file for each profile, holding every rule that profile's cards
  cite.* It needs no record of what a session was given. But a planner
  session would load about 150 KB at start even to run one action. Not
  chosen.
- *Keep `linked` as a reference the agent fetches.* B1b's H2 result. Not
  chosen.
- *Cited rules in full on every card, with only the universal items
  moved.* It saves about 21% on the reference small change and leaves the
  planner session's repetition in place. Not chosen.

### D3. Full text once per session

**The rule.** When an action command renders a card for a session, it
prints a `pasted` rule in full only if that session has not been given it
in full. Otherwise it prints one line: title, id and Intent. The lines sit
together under one heading that says the session was given these in full
earlier and how to print one again.

**How the command knows.** F's opening says the runtime "records each
invocation". That record, kept by session reference, holds the ids each
invocation printed in full. With no session reference or no record, the
command prints everything in full. It errs on the heavy side, never the
light side. A session started `fresh` has no record, so its first card is
complete.

**Printing a rule again.** A new helper, `rule`, prints the Statement of
each rule or topic named (`osgk rule <id>…`) and writes nothing. The action
command also takes an option that renders the whole card in full. The card
says, in one sentence under the heading above: if you no longer have a
rule's full text, for example after the conversation was compacted, print
it before the step that cites it.

**What this rests on, and what it does not prove.** v1 works the same way:
a skill is read once in a session and lost at compaction, and only
`AGENTS.md` stays. B1b's H2 shows the risk: an agent may print every listed
rule at once, and then every card weighs its full size. So D7's
projection reports two totals, the designed one and the one with every card
in full, and the per-card limit is set on the full card. Whether agents
comply as well from a card whose rules were given earlier in the session is
not proven here. W2's live proof, and C3's run of several actions in one
planner session, carry it. `w2-input.md` says so.

**Where it is adopted.** A new section in S, "8b. Rule delivery", states D2
and D3. S §2's rows for Rules, Facts and Commands, and §8's table and
invariant 9, are reworded to agree. Helper `rule` is added to F's Commands.

### D4. How-to text moves from four rules into the commands

**Scope.** Topics `follow-ups` (F:168) and `open-items` (F:141), and rules
`sessions.launches` (F:1753) and `sessions.cleanup` (F:1924). Their
commands are `follow-up` (F:3726), `session` (F:4052), `session-launch`
(F:4244), `branch-cleanup` (F:3674) and `integrate` (F:3797). `open-items`
describes what every action command does, and F catalogues no command for
that. So a how sentence of `open-items` moves only when one of the
catalogued commands the topic names, such as `follow-up`, carries it.
Otherwise it stays in the topic. S §6b is not a destination.

**The test, sentence by sentence.**

- A sentence is **how** when it states what a command reads, checks,
  writes, refuses, prints, retries or guards by fixed procedure, or the
  exact form of a call.
- A sentence is **judgment** when it says when to act, what to decide,
  weigh or ask, who approves, what an owner answer covers, or what must
  never happen whatever the command does.
- A sentence that is both stays in the rule. It is split only when its two
  clauses stand as two sentences without a change of meaning.

**The move.**

- A how sentence moves to the Definition of the catalogued command that
  does it (to Effects when it states an effect), word for word. The only
  edits allowed are grammatical: the subject, a pronoun, a cross-reference.
- When the command's Definition already says the same thing, the sentence
  is removed from the rule and the mapping cites the existing sentence.
- When no catalogued command does it, the sentence stays.
- The rule keeps a short pointer where a reader needs one, such as
  "(command `branch-cleanup` guards each removal)".
- Each of the four keeps its paragraph leads where any judgment remains
  under them, and its "What carries it" paragraph.

**The mapping.** `mechanics-mapping.md` in this change folder has one row
for each sentence that left a rule: the rule and paragraph lead; the
sentence at the base; the destination command, field and lead; and the
form (`verbatim`, `edited` with the new text, or `already there` with the
existing sentence). The sentence check of Automated Evidence 5 proves that
every base sentence is still in its rule or is a row.

**Why the commands, and why these four.** The roadmap's principle puts the
how with the command at the moment of use, and names these four as the
first candidates. `follow-ups` alone is 11.8 KB on every card. Under D5 a
card shows only a command's first paragraph, so the moved text leaves the
card and does not just change section.

**Alternative.** Rewrite the four rules shorter. That would change wording
the owner approved in several rounds, and could change judgment. Not
chosen: sentences move, they are not rewritten.

### D5. A card shows a helper by its first paragraph

Today a card prints the whole Definition of every helper a step cites;
`session` is 14.5 KB on three cards. After W1:

- **The first paragraph** of a command's Definition says what the command
  is for, when a step calls it and the form of the call, in about 80 words
  (600 bytes) at most. The card shows the id, the title and this paragraph.
- **The rest** of the Definition is the command's contract: what it reads,
  checks, refuses and writes. The command says it when it is used: in its
  usage text, with its output, and with each refusal's fix text.

**The command must say it.** F's opening requires only a refusal's code and
fix text. So W1 adds one sentence there: a command prints, at use, the part
of its Definition that a card does not show, and the text of each rule it
delivers. Every item that builds a command builds this with it. D8 and the
notes for the Roadmap Develop lane carry the obligation to W2, C2, C3 and
S.

**Until a command is built.** The card shows the whole Definition of a
command that carries the not-built paragraph of D6, so no moved text is out
of an agent's reach in the first live runs. The first-paragraph rule
applies from the change that builds the command and removes that
paragraph.

S §8's "Statement style" paragraph gains these rules. W1 gives a
conforming first paragraph to every command it adds, and to every command
that receives text under D4. The rule covers every command a card shows:
a helper a step cites, the observer of a fact a step cites, and a route's
command (Change Review round 1, RF4). For any other such command
whose first paragraph is over 600 bytes, W1 splits the paragraph at an
existing sentence boundary when the part before the split meets the rule.
The words do not change. S §8 asks for a bold lead on every paragraph of a
Definition that has more than one, so each paragraph the split makes gains
a lead of two to five words. Each lead is listed in `evidence.md` as a
form edit. A paragraph that cannot be split that way is listed and left as
it is, and `w2-input.md` lists every such exception. The not-built
paragraph of D6 is a mark, not a paragraph of the Definition: it needs no
lead of its own beyond "Not built yet", it does not count toward the 600
bytes, and a Definition with one paragraph besides it needs no lead. S §8
says so.

A fact's place on the card is unchanged: its Definition, its Use, its
observer's first paragraph and its slot.

**Alternative.** Keep whole Definitions on the card. Then D4 moves bytes
from one section of the card to another on the seven cards that cite
`follow-up`. Not chosen.

### D6. The catalogue: facts, helpers and step references

**Facts FN10 to FN48.** Each row of INV `facts-needed.md` gets exactly one
disposition, following its decided home in INV `homes.md`:

| Decided home | Disposition |
|---|---|
| `observer-exists` or `observer-h` | A Facts entry, or merged into a named entry when the same call returns the values together and every reader reads them together |
| `not-a-fact` (FN13, FN24, FN32) | No entry. The map records the reason and where the value is read |

- **Fields.** As S §8: Status `draft`; Definition, in the words of the
  text that relies on the fact; Observed by; Use; Kit source, naming the
  FN rows and the decision (J26 to J28, J33, AU21 to AU25).
- **Observed by** names a catalogued command, or `record › entry.property`.
  When `homes.md` names an observer of today's code (an `O` row), the entry
  names the catalogued command that makes that reading, such as
  `admission`, `session`, `integrate`, `integration-check` or
  `branch-cleanup`. No new helper is added for the checkout's state:
  decision J32 did not add H18.
- **Use** is `always` only where adopted text says the action command
  observes or pastes the fact. Otherwise it is `selective`.
- **Ids and order.** New entries follow the existing nine, grouped by
  source in this order, with the id prefix of the group: Git (`git.`), the
  ledgers (`ledger.`, or `review.` and `change.` where the fact belongs to
  one entry kind), sessions (`session.`), follow-ups (`follow-ups.`) and
  project settings (`project.`).

**The 18 helper candidates.** Each gets exactly one disposition. The
planned result follows decision J32 and RM's last paragraphs:

| Candidates | J32 state | Planned disposition |
|---|---|---|
| H9, H17 | still needed; added | **Define**, as `ledger-query` and `chain-reader`. C2 builds them |
| H3, H12, H14, H16, H19 | still needed; added | **Define**, each as a helper named for what it reads; or **drop** when the adopted v2 text has no object for it (H16 reads roadmap files), with that reason |
| H6 | still needed for an idea's derived state | **Define**, as the helper that observes fact FN39 |
| H2 | covered | **Merge** into `plan-readiness` |
| H4, H7 | renamed | **Merge**: the ideas part of H4 is fact `idea.summary`, its changes part is helper `active-changes`; H7 goes to the command that reads the sequence, or is dropped when nothing in the adopted text reads a strategy file |
| H1, H5, H8, H10, H11 | still listed; no row names it | **Drop**, with J32's reason, unless a step or rule sentence of the adopted text needs it read by hand; then define |
| H13, H15 | conditional | **Drop**, with the condition under which it would return |

A drop stands on the owner's answer (INV `README.md`, "Homes"), so Human
Acceptance 3 shows the owner every drop with its reason. A defined helper
is a Commands entry: Kind `helper`; Status `draft`; a Definition whose
first paragraph follows D5 and which gives the queries the steps need (for
`ledger-query`: by kind and by what an entry is `of`, the count of review
rounds, the next finding number, the coverage on a review disposition
entry, the earlier acceptance entry and the recorded execution approval);
Effects; and Kit source naming the H id and J32. RM's "Future helper
candidates" section is rewritten as the list after W1: each id, its
disposition and its catalogue id.

**Steps gain references.** When a fact or helper has its entry, each step
that reads it gains the `Ref`. The reading steps are the step units in
`facts-needed.md`'s "Read by" column and the steps RM's last paragraphs
name. A reader that is a rule or a command, not a step, gains no `Ref`:
the rule's or command's text names the fact. This is the first option the
roadmap offers, chosen because the check then enforces that every fact and
helper a step names is in the catalogue (invariant 9), and because the
items that build them do not have to edit steps.

**An entry that is not built yet.** The mark follows whether the command
is built, not which change defined it. No v2 command is built at W1's
base: the commands of today's kit are v1's. So every entry of F's Commands
opens its Definition with one paragraph:

> **Not built yet.** \<What to do or read by hand until it is built, in
> one sentence.\>

The sentence never tells the agent to do what the Definition or a rule
reserves for the command. It is one of three, chosen for each entry in
this order:

1. **Today's kit does the same work.** The sentence names that command or
   CLI call. This is checked for every entry against INV `helpers.md`,
   "Today's kit", and against what the entry wraps: `session-handoff.mjs`
   for `session`, `session-launch` and `reviewer-dispatch`; the `openspec`
   CLI for the `openspec-*` entries; `git status` for `git-changes`.
2. **The command only reads, and nothing forbids the reading.** The
   sentence says what to read by hand. Every helper W1 defines is this
   case.
3. **The work is the command's alone.** The Definition, or a rule, says
   the agent never does it by hand, as for `record-header`, `admission`
   and `session-label`. The sentence is "Until it is built, an action
   that needs it cannot go on: stop and report it."

(Change Review round 1, RF1: the earlier default, "do by hand what this
Definition says", contradicted such Definitions.)
- An ad hoc note of the same kind, such as the "To build:" note in
  `git-changes`, is replaced by this paragraph.

The card shows the paragraph, and with it the whole Definition (D5). The
item that builds a command removes the paragraph in its own change. RM's
sentence "No step's `Ref:` names a helper of this list until it is built"
is replaced by this rule. S §8 states the rule.

**The map.** `catalogue-map.md` in this change folder lists each FN row
and each H id with its disposition, its catalogue id, its reading steps,
and for each reading step whether it gained the `Ref` or why not.

**Alternative.** Keep "no `Ref` until built", and let each building item
add the references. Then the design text stays incomplete until the last
helper is built, the check cannot see a missing entry, and every building
change edits steps. Not chosen.

### D7. The projection and the budget

**The projection.** `evidence/project-cards.mjs` reads K at the tip and
models D2, D3 and D5 on today's renderer output. For each action it gives:

- **the full card:** today's render, without the Statements of the
  seventeen static items and of the `linked` rules, with one line for each
  `linked` rule, and with each helper's Definition cut to its first
  paragraph, as D5 shows a built command;
- **the repeat card:** the full card with one line in place of each
  `pasted` rule.

It also gives the **static rule text** (the headings and Statements of the
seventeen static items) and two totals for the reference small change.

The projection and the budget describe the cards once the commands are
built. Until then a card shows whole Definitions (D5) and is heavier. The
script also prints that interim size for each card. It is reported in
`evidence.md` and CW, and it has no limit.

**The reference small change.** No research, no sequence, no isolated
reviewer, one execution unit, no correction. Eight cards in three
sessions, from the actions' Context and Profile fields:

| Session | Cards, in order |
|---|---|
| Planner | `idea.intent`, `change.propose`, `change.write`, `review.planning`, `review.delivery`, `change.complete` |
| Executor | `change.execute` |
| Worker | `execute.worker` |

- **The designed total:** the static text once for each session, and each
  `pasted` rule in full once in each session.
- **The full total:** the static text once for each session, and every
  card in full.

**The budget.** Four kinds of limit, in bytes of UTF-8 text:

| Limit | Set from |
|---|---|
| One for each of the 13 cards | that card's full size |
| The static rule text | its size |
| The reference small change, designed | the designed total |
| The reference small change, in full | the full total |

Each limit is the projected figure plus 10%, rounded up to the next whole
kilobyte. It is a growth limit: it does not claim parity with v1. The
limit on each card is per card, not one number for all, so a small card
cannot grow to the size of the largest unseen. 10% is the planner's
proposal: P grew one card by 7% in one change, so a limit this close makes
the next such change a visible budget decision. The owner confirms the
numbers or names others (Human Acceptance 1).

**Where it lives.** CW, a new K document with these sections: the measure
(D1); the v1 baseline in summary; where each rule is delivered, in brief,
pointing to S §8b and to where F states each `linked` rule's command; the
reference small change; the projection; the budget table; and how the budget
changes (only by a governed change that the owner approves). CW states
that the limits come from W1's projection on C1's renderer, and that W2's
check compares its own render with them. `K/README.md`'s table of `docs/`
names the new subject.

**If a figure surprises.** The budget follows the projection, so a card
cannot fail its own limit at adoption. The honest test is the comparison:
`evidence.md` and CW state each total against today's render and against
the v1 baseline's instruction load. If the designed total is not below
today's 1,247,017 bytes by at least a quarter, execution stops and returns
to the planner: the design is then not doing what the owner confirmed.

**An early projection.** The script is written first and run on the base
with the planned `Applies` changes, before the text is edited. A design
that cannot reach the threshold is then found before the detailed work.

### D8. The held words, recorded for W2

`w2-input.md` in this change folder holds the final wording and, for each
piece, where it goes and what the tooling must accept first. It is input
for W2, which adopts the words once its parser and checker accept them.

- **Item 44 (c), the Context of the two planning actions (Q10).**

  For `change.propose`:

  ```
  by `change-ledger` › review disposition.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same
  ```

  For `idea.intent`:

  ```
  by `idea-ledger` or `change-ledger` › review disposition.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same
  ```

  The words keep the four values of the adopted lines and change only the
  entry read, from `review` to `review disposition`. Both ledgers declare
  `coverage` on that entry. The parser must read an entry name that
  contains a space. Execution checks the lines against the entries'
  declared values and against S §6a, and states the one behaviour that
  changes for the owner (Human Acceptance 2).
- **Item 44 (d), the workers' drafted follow-ups (Q11).** The four lines
  of held item H-R9, word for word from
  `roadmaps/action-framework-conversion/workspace/history/adopted-drafts/routing.mapping.md`:
  the `drafts` line on the return route of `execute.worker` and of
  `research.execute`, and the Expects line on `change.execute` ›
  `delegate-tasks` and on `idea.research` › `delegate-research`. The
  checker must treat such a line as it treats a blocker entry (H-R13).
- **What later items must build or prove for this design.**
  - W2: the parser's reading of the `linked` rules' commands (D2); the
    first-paragraph rendering, and the whole Definition while a command
    carries the not-built paragraph (D5); the budget check against CW's
    table, measured as if every command were built (D7).
  - W2 or C3: the record of what a session was given, and helper `rule`
    (D3).
  - C2, C3, S and every later item that builds a command: the command
    prints, at use, the part of its Definition a card does not show, the
    how-to text D4 moved into it, and each rule it delivers (D5); and the
    item removes the command's not-built paragraph (D6).
  - W2 and C3: the live proof that an agent complies from a card whose
    rules were given earlier in the session (D3).

### D9. The recommendation on the cutover cost rule

`cutover-cost-recommendation.md` in this change folder, one page:

- the v1 baseline and the v2 projection side by side, in instruction
  bytes, over the same span (D1), with what each leaves out, which figures
  are derived and not recorded, and any difference in span that remains; v2 has no token figures until a live
  run;
- how two runs' token counts are compared without a price: class by class
  and by the largest request, with the model and reasoning level stated;
- the two candidate rules: "no worse than v1 on cost", as the roadmap's C7
  has it; or "correctness and authority handling no worse, and cost no
  worse or a stated premium the owner accepts for a named benefit";
- a recommendation with its reasons, and what evidence would change it.

It changes no roadmap text. The owner routes it at acceptance (Human
Acceptance 3).

### D10. The files that change

| File | Change |
|---|---|
| S | New §8b "Rule delivery" (D2, D3). §2: the rows for Rules, Facts and Commands. §8: the Rules row's `Applies` meanings, the first-paragraph rule and the not-built rule (D5, D6). §9: invariant 9's wording if it names how a rule is shown |
| F, opening | One sentence on what a command prints at use (D5) |
| F, preamble | `follow-ups` and `open-items`: sentences moved out (D4). The `follow-ups` Kit source clause on the instruction file (D2) |
| F, Rules, `Intent` fields | Each replaced by its draft from `rule-summaries.md`; `work.delegation` gains one (D11) |
| S §8, "Intent" | Rewritten as the agent-facing summary every rule has (D11) |
| S §8b | Every card that cites a rule shows its summary (D11). The condition on once-per-session printing (D12) |
| F, Rules | `sessions.launches` and `sessions.cleanup`: sentences moved out (D4). `Applies` lines changed (D2). A "What carries it" clause on each `linked` rule |
| F, Actions | `Ref` lines gained (D6). Nothing else in an action changes |
| F, Facts | New entries (D6) |
| F, Commands | New helpers, with `rule` (D3, D6). Definitions that receive moved text (D4), gain a "Delivers" sentence (D2) or have a first paragraph split (D5). The not-built paragraph on every entry (D6) |
| RM | The helper list after W1, and the sentence on unbuilt helpers (D6) |
| CW | New (D7) |
| `K/README.md` | The `docs/` row names card weight |
| Other K documents | Only a sentence that contradicts D2 to D6, found by searching K for `Rules in full`, `in full`, `linked`, `pasted` and `until it is built`. Each hit is listed in `evidence.md` with its disposition. Dated history is not rewritten |

This change folder gains `evidence.md`, `evidence/session-weight.mjs`,
`evidence/project-cards.mjs`, `catalogue-map.md`, `mechanics-mapping.md`,
`w2-input.md` and `cutover-cost-recommendation.md`. The planner adds
`rule-summaries.md` (D11).

### D11. One summary for each rule, written for the agent

**The owner's direction** (`confirmed-meaning.md`, "Owner amendment after
delivery"). The one line a card shows for a rule must tell the agent what
the rule asks of it. Intent was written for the owner, as "Encourage: …
Prevent: …". The owner wants one field, in agent-facing words, which the
owner can read as easily.

**The decision.** Each rule's `Intent` text is replaced by a summary:

- one or two sentences, addressed to the agent in the imperative;
- what the rule requires in general, and the main thing it forbids;
- drawn only from the rule's Statement: it adds no duty, no condition and
  no exception, and where it is shorter than the Statement, the Statement
  governs;
- at most 350 bytes.

`rule-summaries.md` in this change folder holds the 58 drafts, written by
the planner. The executor copies them and does not write them.
`work.delegation`, which has no Intent today, gains one. No Statement
changes, so the always-on digest of Automated Evidence 6 still holds.

**Where it shows.** Wherever S §8b says "Intent": the always-on list at
the top of every card, the one line for a `pasted` rule given in full
earlier in the session, and the one line for a `linked` rule. So every
card that cites a rule shows that rule's summary, whatever else it shows.
S §8b says this in one sentence.

**The schema.** S §8's paragraph "Intent (owner, 2026-10-26)" is rewritten
to this definition, dated with the owner's direction of 2026-11-18, and
it says that every rule has one. The Statement style rule that follows it
is unchanged.

**The field's name.** The owner asked for one "summary" field. The name
`Intent` is in the parser's field list, the renderer and the catalogue
browser (`bin/lib/framework.mjs`, `bin/lib/render.mjs`,
`bin/framework-server.mjs`), and W1 writes no code. So the field keeps
the name `Intent` in W1 and `w2-input.md` asks W2 to rename it to
`Summary` and to make the checker require it on every rule. The preamble
topics already have a field named Summary.

**Alternatives.** A second field beside Intent was the planner's first
proposal; the owner rejected it as the same content twice. Renaming now
needs code. Leaving Intent as it was keeps a line that describes the
rule to the owner without instructing the agent.

**The budget.** The drafts average 236 bytes against a median of 273 for
the Intents, so the one-line forms get a little lighter. The projection
is rerun and the limits recomputed by D7's rule.

### D12. Once-per-session printing is conditional, and is tested in W2

**The owner's direction.** If the runtime cannot detect whether a rule is
still held in the session's context, the design reverts to printing the
rule in full or to a reference. That option is tested against the
recommended design.

**The gap.** D3's fallback covers a session with no record of what was
printed. It does not cover a record that says a rule was printed in full
when the text is no longer in the agent's context, as after a
compaction. D3 leaves that to the agent, who is told to print the rule
again.

**The condition.** S §8b states it: once-per-session printing is used
only where the runtime can tell that the session still holds the rule's
full text. A runtime that cannot tell treats the rule as not given.
Until W2's test supports it, once-per-session printing is the
recommended design, not a proven one, and "Rules in full" is the
fallback that needs no proof.

**The test, for W2.** `w2-input.md` asks W2 for one live comparison on
the same work, under `evidence.live-behaviour-check`:

1. once per session, then the summary line (D3);
2. in full on every card;
3. a reference: the summary line and the id on every card, with the full
   text printed by helper `rule` when the agent asks.

It measures whether the agent follows the cited rules, including after a
compaction, and the tokens each option costs. B1b's H2 found that a
fetched reference saved nothing; the test confirms or overturns that for
this design. W2 also says how the runtime detects that a session no
longer holds a rule, or that it cannot. The owner decides on the result.

**The budget.** D7's limit for the reference small change "designed"
assumes option 1. CW and the Human Acceptance 1 prompt mark that limit
provisional until the test, and name the "in full" limit as the one that
holds if the design reverts.

**Why not in W1.** W1 has no renderer and the confirmed meaning excludes
live agent checks. A hand-assembled card would test less than W2's real
one.

### When execution returns to the planner

- A draft in `rule-summaries.md` that says something its rule's Statement
  does not, or contradicts it (D11).

- A fact for which neither `homes.md` nor the catalogue gives an observer.
- A helper whose J32 state and the adopted text disagree in a way the
  table in D6 does not settle.
- A sentence of the four rules that a command needs but that cannot move
  without a change of meaning, when leaving it makes the rule contradict
  the command.
- A form the parser or checker refuses that D2 to D6 need in F. It goes to
  `w2-input.md` only if the design still holds without it; otherwise it
  returns.
- The threshold of D7 is missed.
- The session records cannot give either baseline run at all.

## Specification impact

None. K is outside the release payload (`.openspec-kit/distribution.txt`)
and its README calls it non-normative: it governs nothing. No accepted
requirement or scenario under `openspec/specs/` describes K's design text,
and no kit behaviour changes. Every accepted behaviour contract is
preserved, so `.openspec.yaml` sets `skip_specs: true` and no delta is
written. The items that later build this text carry their own
specification impact.

## Agent-behaviour surfaces

None changes. K's rules are rendered only by K's own renderer and server.
No installed agent reads them, so no live check is planned. The live proof
of the lighter cards is W2's.

## Effect envelope

Local delivery, and one private-data read:

- **Host:** the VPS, in this worktree.
- **Local delivery:** editing files under K and this change folder;
  running K's two checkers, `grep`, `git` reads, `node` on the two
  evidence scripts and `openspec` validation.
- **Private-data read:** read-only reads of Pi session record files under
  `~/.pi/agent/sessions/`, to select and measure the two baseline runs
  (D1).
  - *Targets:* folder names, to list candidates; and the record files of
    sessions whose `cwd` is this repository or one of its worktrees.
  - *Limits:* no record of another project is opened. Nothing is written
    under `~/.pi/`. No message text, tool output or owner wording from a
    record is copied into the repository: only counts, session ids,
    timestamps, model ids and the repository paths of instruction files.
  - *Recovery:* the reads repeat freely; nothing is held between runs.
  - *Stop:* a record that cannot be parsed is reported and left out.
- **Not included:** any Windows host, any remote effect, any paid model
  call made by delivery itself, any publication.

## Documentation Plan

The delivery is documentation inside K, written to the writing rules of
`.openspec-kit/standards/documentation.md`.

| Scope | Audience and need | Owner and location | Action | Proof |
|---|---|---|---|---|
| Rule delivery | W2, C3 and later builders: where each rule and topic is delivered and what a card shows | S, new §8b, with §2 and §8 agreeing | Add and reword (D2, D3, D5, D6) | Automated Evidence 1; Human Acceptance 3 |
| Card weight | The owner, W2 and C7: the measure, the baseline, the projection and the budget | CW, new; `K/README.md` names it | Add (D7) | Automated Evidence 2 and 7; Human Acceptance 1 |
| The catalogue | C2, C3 and later builders: each fact's and helper's definition | F's Facts and Commands; RM for the helper list | Add entries; rewrite RM's list (D6) | Automated Evidence 3 and 4 |
| The four rules | Agents working from cards, through W2 | F's preamble and Rules; the commands' Definitions | Move sentences (D4) | Automated Evidence 5 and 6 |
| Root and kit documentation | None affected | — | NONE: K is outside the payload, and no kit behaviour changes | Automated Evidence 9 |

S §8b is the complete explanation of delivery. CW keeps the numbers and
points to it. F's entries keep their own definitions, and RM keeps the
list of helpers, with no copy of a Definition.

## Risks and trade-offs

- **[The design is ahead of the renderer]** After W1, S says rules reach a
  session once and the renderer still prints every rule on every card. →
  S §8b and CW say that W2 builds it. P left the text ahead of the build
  in the same way.
- **[An agent reprints every rule]** B1b's H2. → The per-card limit is set
  on the full card, both totals are reported, and W2's and C3's live runs
  measure what happens.
- **[A cited rule is lost at compaction]** Static text survives and card
  text does not. → The reprint helper, and the card's sentence saying when
  to use it. v1 has the same exposure for its skills.
- **[The static file is heavier]** Every session carries the six topics,
  also one that runs no action. → D4 shortens the two largest. The static
  text has its own limit in the budget, and the owner sees its size at
  acceptance (D2, first alternative).
- **[The projection is a model]** W2's renderer will differ by some bytes.
  → The 10% headroom, and CW says where the figures come from.
- **[Moved text loses its force]** A how sentence in a command Definition
  is seen only when the command is used. → Only sentences that describe
  what the command itself does move; anything the agent must decide
  stays.
- **[The baseline is thin]** One change and one capture, and v1's records
  may not show every load. → The evidence states what is missing, and D9
  says what the comparison can and cannot bear.
- **[The catalogue work is large]** 39 facts, 18 helpers and their step
  references in one change. → The inventory already decided every home;
  the map and the check prove coverage.
- **[Session records are private]** → The envelope's limits: this
  repository's sessions only, counts only.

## Migration and rollback

Nothing is deployed. The text is adopted by this change's merge. Rollback
is a revert of the delivery commit.
