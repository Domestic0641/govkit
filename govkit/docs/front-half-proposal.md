# Proposal: capabilities as specs, one set of wanted items, a defining conversation

Status: proposed on 2026-12-04 from the owner's direction in conversation.
The constitution (draft 11) now carries section 5's wording, with the first
action named `intent` and a clause on order (9a). Nothing here is built.
Still open: whether `intent` and `planning` are two actions, as written
here, or two parts of one. It replaces the front half of the
workflow (`purpose`, the items part of `planning`) and the shape of three
records. The constitution wording below is for the owner to approve or
change.

## 1. The model

- **A capability is a spec.** It has a purpose and its requirements. A
  requirement has a name, one plain sentence and scenarios. Nothing about
  future work lives in a capability.
- **Wanted items are the project's work, in one set.** An item is one
  outcome the owner wants. It names the items it depends on and, for each
  capability it touches, the requirements it will add, change or remove,
  each written out with its scenarios.
- **A change delivers one item, or several when the owner chooses.** Its
  plan says how. At completion the items' requirement changes are applied
  to the capabilities, and the items are delivered.
- **Order is a view.** What is ready, what is next for a capability and the
  likely sequence are worked out from the items, their dependencies and the
  capabilities they name. Nothing is stored for them.
- **What is wanted is worked out with the owner in conversation**, in one
  action, `intent`, and approved once at its end as exact text.

## 2. Records

On the default branch, beside the code:

    capabilities/<name>.md      the requirements (changed only by completion)
    plans/<plan>/plan.md        on the change's branch until merged
    plans/<plan>/ledger.md

On the records branch:

    capabilities/<name>/purpose.md
    items/<id>.md               one file per wanted item
    follow-ups/<id>.md          one file per follow-up
    research.md                 one ledger for the project; entries name capabilities
    ledger.md                   one ledger for the project: each approval by `intent`

### A capability's requirements (`capabilities/<name>.md`)

    # <name>

    ### R1 · Notes survive a restart
    Notes are kept in a file, so they are still listed in a new terminal.

    - When a note is added and the terminal is closed, then `list` in a new
      terminal shows it.
    - When no note was ever added, then `list` prints nothing and succeeds.

    (plan `keep-notes`)

A requirement's number never changes and is never reused. A removed
requirement keeps its heading with the word "removed" and the plan that
removed it. Requirements may be grouped under `##` headings.

### A capability's purpose (`capabilities/<name>/purpose.md`)

As today: what it is, why it exists, who uses it and for what, scope
(covers / leaves out), success.

### A wanted item (`items/<id>.md`)

    <header; `authority` holds the owner's words, written by the command>
    status: <wanted | dropped>
    note: <dropped: the owner's words>

    ## Outcome
    What will be true when it is delivered, in the owner's terms.

    ## Leaves out
    The boundary.

    ## Depends on
    "none", or one line for each item that must be delivered first:
    - `<id>`: <the reason>

    ## Capability: <name>
    One block for each requirement this item adds, changes or removes:

    ### add · <requirement name>
    <the sentence>
    - When …, then ….

    ### change R<n> · <requirement name>
    <the requirement as it will read, whole: sentence and scenarios>

    ### remove R<n> · <requirement name>
    Because <reason>.

    (a second `## Capability:` section when the item touches another)

    ## Follow-ups taken up
    The follow-ups this item answers, or "none".

An item is `wanted` from its approval, in progress while a plan names it,
and delivered when a completion entry names it. Only `dropped` is written,
with the owner's words. The command notes, at approval, how each
requirement an item changes or removes then read; if it has changed since,
the item goes back to the owner before it is planned or completed.

The item's scenarios replace its done criteria: the owner accepts a change
against the scenarios of the requirements it adds or changes.

### The plan

The head names the items: `Items: <id>, <id>`. The Meaning loses its
"Delivered changes" and "Other lines affected" fields: the items already
hold the exact requirement text the owner approved. "Measured by" has one
line for each scenario of each requirement the items add or change. The
rest is as today.

## 3. Actions

| Action | Owner stop | What changes |
|---|---|---|
| `intent` (was `purpose`, plus the items part of `planning`) | approves the purposes and items it wrote, once, at the end | new: see below |
| `planning` | approves the plan's meaning | no longer defines what is wanted; takes one or more ready items |
| `plan-review`, `execute`, `delivery-review` | none | read items and requirements where they read the wanted item and Delivered lines |
| `completion` | accepts the change | applies each item's requirement changes; accepts against scenarios |

So there are three owner stops for a change: what is wanted, how it will be
built, and acceptance. Today there are four, of which two may be joined.

### `intent` · Work out with the owner what is wanted

Started for a request, or for the project when it has no capabilities yet:
`govkit start intent <topic>`.

1. observe `read-context` · What the command printed: the request in the
   owner's words; every capability's purpose and the names of its
   requirements; the wanted items and what each depends on; the open
   follow-ups; the research summaries; the project's own rules for this
   action.
2. judge `understand` · Say back what the owner is asking for and why, in
   two or three sentences, and ask what is unclear. Go on when the owner
   agrees with the restatement.
3. judge `plan-research`, 4. delegate `conduct-research` · As today: the
   repository first.
5. judge `scope` · Propose which capabilities the request touches: existing
   ones, a new one, or a different division. One line each on what it
   covers and leaves out. For a project with no capabilities, propose the
   whole division first. Talk it through until the owner agrees. A new
   capability's purpose is drafted here.
6. judge `shape-items` · Propose the pieces of work: the fewest, each one
   outcome the owner would accept on its own, with what each depends on.
   Talk it through.
7. judge `shape-requirements` · Take one item at a time. For each
   capability it touches, propose the requirements it adds, changes or
   removes: a name, one plain sentence, and scenarios. Offer concrete
   scenarios, the edge cases the research found among them, and ask which
   are right, wrong or missing. A requirement says what is true, never how
   it is built.
8. judge `order` · Say what each item depends on, or that nothing depends
   on anything, and so what can be done first. Ask what matters most to the
   owner, where that is not already known, and recommend what to work on
   next. The owner's choice is recorded with the approval.
9. judge `approve` · Stop: always. Show the exact text of each purpose
   written or changed and of each item, as they will be recorded. Options:
   approve / revise / withdraw.
10. act `write` · Write them exactly as approved, and the approval entry.

How the conversation is held (in the card's notes, not a rule):

- Propose, then ask. Never open with a blank question the repository or
  the request could answer.
- One thing at a time: the division, then the items, then one item's
  requirements. Do not show everything at once before the end.
- Say what was assumed, so the owner can correct it.
- Scenarios are the questions: "when X, then Y: is that right?"
- Stop when another round would not change what is recorded.

Routes: `intent approved` → planning (for an item that is ready); `withdrawn`;
`blocked`; `findings`.

### `planning` · Plan one or more ready items

`govkit open <plan> --items <id>[,<id>]` creates the change, then the card
runs as today from `develop-meaning`: research, the meaning, the owner's
approval, the tasks. One item is the default; more only when the owner
says so or the items cannot be delivered apart.

## 4. Configuration: `govkit.yaml`

The project's own definition (what it is, its conventions) stays in
`AGENTS.md`. The kit's settings and what the project adds to the kit are
in one file:

    publication: balanced          # manual | balanced | always
    check:
      command: ["npm", "test"]
      timeout: 600
    actions:
      planning:
        rules:
          - Every plan that touches the database names its migration.
        read:
          - docs/release-policy.md
      delivery-review:
        read:
          - docs/security-checklist.md

`rules` are printed with that action's inputs. `read` files are named with
their path for the agent to read. A project's rules add to the kit's and
cannot switch one off. The publication policy moves here from `AGENTS.md`.

## 5. Constitution wording

Title: "govkit constitution"; "the OpenSpec Governance Kit" becomes
"govkit" throughout.

**Definitions, replaced:**

- **Capability:** one area of what the project does, with a purpose and
  requirements of its own. A project has as many as keep each one short
  enough to read whole.
- **Capability record:** the one record of a capability, kept up to date.
  Its **purpose** says why the capability exists, its scope, its intended
  use and what success means for it. Its **requirements** state what the
  owner has accepted as true of it. The requirements are kept on the
  default branch, beside what they govern; the purpose is kept apart from
  the code. Earlier versions are in the history.
- **Requirement:** one thing that is true of a capability: a name, a plain
  statement, and the scenarios that show it holds. It says what, not how.
- **Wanted item:** one outcome the owner wants: its boundary, the items it
  depends on, and the requirements it will add, change or remove in each
  capability it touches, written out with their scenarios. The wanted
  items of a project are one set. They have no order but their
  dependencies.
- **Change:** the work that delivers one wanted item, or several when the
  owner chooses, and that is proved and accepted as a whole.
- **Plan:** (as now, with:) The **meaning** says how the items' requirements
  will be made true: the decisions that shape how it is built, how each
  scenario will be measured and whether it needs independent review.
- **Proposed meaning:** the meaning part of a plan, as the agent puts it to
  the owner for approval.
- **Protected meaning:** (as now, with the last sentence:) A capability's
  purpose and requirements, and the wanted items, are protected meaning too.
- **Research record:** the project's one growing record of research: the
  questions asked, each with the decision it serves and the capabilities it
  concerns, and the reports that answer them.

**Clauses, replaced:**

2. **Three owner stops (outcome, owner's time).** The owner approves what
   is wanted (the purposes and wanted items a defining conversation
   wrote), the proposed meaning of a plan, and the completion of each
   change. Nothing else stops for the owner, except a finding that changes
   protected meaning (clause 3) or a question only the owner can answer.
5. **The owner is asked as little as possible (owner's time).** Questions
   that can be asked together are asked together. Only questions whose
   answer changes the outcome are asked. The one exception is defining
   what is wanted, which is worked out with the owner in conversation and
   approved once at its end.
6. (the first two sentences become:) A purpose, a wanted item and a meaning
   are each recommended only after research that includes a scan of the
   repository. The research is kept in the project's research record, …
7. (last sentence unchanged; "a set of requirements" added to the list.)
8. **A wanted item is one outcome (outcome, cost).** It can be delivered,
   proved and accepted on its own. It is not a bundle of outcomes joined by
   timing, and the items together leave no part of what the owner wants
   undelivered. A change delivers one item unless the owner chooses to
   deliver several together.
9. **The owner approves what is recorded (outcome, owner's time).** The
   owner approves the wanted items and the meaning as the exact text that
   will be recorded. The rest of the plan adds detail under the meaning,
   makes no new decision about it and omits none. The plan delivers its
   items.
16. (last sentence becomes:) Each delivered task traces through its record
    to the meaning it realizes and the scenario it serves.
18. **Completion is observable (outcome).** The owner accepts a change
    against the scenarios of the requirements its items add or change, on
    evidence they can observe. Ticked tasks alone prove nothing. On
    acceptance the capabilities' requirements are changed exactly as the
    items say, and the items are delivered. If a requirement an item
    changes has changed underneath, the change is not completed until the
    item is approved again.
20. (as now, with "in the capability record they belong to" kept.)
21. **A requirement lives in one capability (outcome, cost).** A new
    request becomes wanted items; each requirement it adds goes to the
    capability that covers its area, and a new capability is created only
    when none does. An item may touch several capabilities.
23. (last sentence becomes:) The defining conversation reads the open
    follow-ups and takes up those that fit.

**The action model table:** the first two rows become `Define` (approves
what is wanted: the purposes and the items with their requirements and
scenarios; the research behind them) and `Planning` (approves the proposed
meaning; the research; the meaning; tasks that deliver it). Completion's
row reads "each scenario met on observable evidence".

## 6. What would be rebuilt

- Records and parsers: the requirements file, the item file, the plan head
  and meaning; the checks on each (ids, dependencies and cycles across the
  project, scenarios present, a changed requirement still as it read).
- Commands: `intent` in place of `purpose`; targets without a capability
  argument (`govkit start intent <topic>`, `govkit open <plan> --items`);
  item states and views (`govkit items [--capability <name>] [--ready]`);
  completion applying several items to several capabilities; the project
  ledger and research ledger; `govkit.yaml` actions and publication.
- Cards and templates: `intent`, `planning`, the three records above; small
  wording changes in the other four cards and the worker's packet.
- Tests: most of the action, open, plan and completion tests are rewritten.

The command core (start, route, drafts, trailers, hand-over, launcher,
merge, publication, cost, follow-ups) stays.

## 7. Open points for the owner

1. (settled: the first action is named `intent`.)
2. One project research ledger and one project approval ledger, in place
   of one each per capability.
3. Delivered item files stay on the records branch as history; views show
   the wanted ones.
4. No stored priority: order from dependencies only.
5. Whether a very small request may have its definition and its plan's
   meaning approved in one stop, as today's single-item case allows. The
   proposal keeps them apart.
