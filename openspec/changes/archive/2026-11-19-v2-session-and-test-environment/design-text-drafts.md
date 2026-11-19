# Design-text drafts

The exact words this change puts into K's design text. Short names as in
`design.md`. Each section says where the text goes and what the executor
may change. "From" text is found by its words, not by line number; each
must be found exactly once before it is replaced (task 4.1). The executor
may fix a typing error and re-wrap lines. Any other change of wording
returns to the planner.

## 1. F: `session-label` and `rule` are built

**`session-label`, Definition.** Remove this paragraph and the blank line
after it:

> **Not built yet.** Until it is built, an action that needs it cannot go on: stop and report it.

Several commands carry the same paragraph. Remove only the one under the
heading `## session-label · Session label`.

**`session-label`, Kit source.** Add at the end:

> Built by change `v2-session-and-test-environment` (roadmap `action-framework`, item C3a) as `openspec-kit2/bin/session-label.mjs`, which removed the "Not built yet" paragraph. How the label is stored in each harness's session: `docs/harness-adapters.md`.

**`rule`, Definition.** Remove this paragraph and the blank line after
it:

> **Not built yet.** Until it is built, read the rule's or topic's Statement in this file.

**`rule`, Kit source.** Add at the end:

> Built by change `lighter-design-tooling` (item W2) as `openspec-kit2/bin/rule.mjs`, and reached as `osgk rule` through the entry point of change `v2-session-and-test-environment` (item C3a), which removed the "Not built yet" paragraph.

## 2. F: `session` is built in part

**`session`, Definition.** Replace the first paragraph:

> **Not built yet.** Until it is built, run today's `.openspec-kit/bin/session-handoff.mjs`, which does this work for `start` (its `start`), `return` (its `return`) and `close` (its `close-source`); an operation it does not provide cannot be done any other way, so an action that needs one stops and reports it.

with:

> **Not built yet.** `read`, and `find` with a target, are built. Until the rest is built, run today's `.openspec-kit/bin/session-handoff.mjs`, which does this work for `start` (its `start`), `return` (its `return`) and `close` (its `close-source`); an operation that neither provides cannot be done any other way, so an action that needs one stops and reports it.

The paragraph keeps its opening mark, so a card still shows the whole
Definition.

**`session`, "`read`".** Add after the paragraph's first sentence
("`osgk session read` reads one session without changing it."):

> With no reference it reads the calling session.

and change the next sentence from "It takes a reference." to "It takes a
reference, or none."

**`session`, Kit source.** Add at the end:

> `read`, and `find` with a target, were built by change `v2-session-and-test-environment` (roadmap `action-framework`, item C3a) as `openspec-kit2/bin/session.mjs`; the other operations and the overview are roadmap item S's.

## 3. What every command prints

No draft. `session-label` and `session` print the rest of their
Definition at use through `bin/lib/contract.mjs`, as C2's commands do.
The text is read from F when the command runs.

## 4. S §8b: how the runtime knows what a session holds

**The opening paragraph.** Replace:

> W2 builds the rendering this
> section describes; until then C1's renderer prints every cited rule in
> full on every card.

with:

> W2 built the rendering this section describes.

**"How the command knows."** Replace the whole paragraph:

> **How the command knows.** The runtime records each invocation by session
> reference, with the ids that invocation printed in full. With no session
> reference or no record, the command prints everything in full: it errs on
> the heavy side, never the light side. A session started `fresh` has no
> record, so its first card is complete.

with:

> **How the command knows.** The command reads the harness's own record of the session, found by the session's reference. A rule was given in full when a message of that record holds the rule's card heading and its text. The kit keeps no second record of what it printed: a harness may cut a command's output, and a list of what was printed would then count a rule the session never received. With no session reference or no readable record, the command prints everything in full: it errs on the heavy side, never the light side. A session started `fresh` has no such message, so its first card is complete.

**"Once per session, where the runtime can tell".** Replace its last
sentence:

> C3 builds the detection with its record of what a session was given.

with:

> Change `v2-session-and-test-environment` (item C3a) built the detection as `bin/lib/given.mjs`.

## 5. CW: the labels for C1's renderer (W2's review, CR5)

CW's column "Today" holds the figures of C1's renderer, from before W2.
W2's renderer is the current one. Seven replacements, each "from" text
followed by its "to" text. No figure changes.

1. In "The projection", the end of the first sentence:

   > §8 on the cards as `bin/lib/render.mjs` renders them now. In bytes:

   > §8 on the cards as C1's renderer showed them, before change `lighter-design-tooling` (item W2) built the design. In bytes:

2. The first item of the list under it:

   > - **Today:** the card as the renderer shows it now.

   > - **C1:** the card as C1's renderer showed it.

3. The heading row of the table of cards:

   > | Card | Today | Full | Repeat | Interim |

   > | Card | C1 | Full | Repeat | Interim |

4. The first row of the table of totals:

   > | As rendered today | 1,325,837 |

   > | As C1's renderer showed it | 1,325,837 |

5. The lead of the paragraph under that table:

   > **Against today's render.**

   > **Against the render before W1.**

6. The heading row of the budget table:

   > | Limit | Today | Projected | Limit |

   > | Limit | C1 | Projected | Limit |

7. The sentence under the budget table:

   > total. "Today" is the renderer's figure now, for comparison only.

   > total. "C1" is the figure of C1's renderer, for comparison only. `node bin/render.mjs --sizes` prints the figures of the renderer as it is now.

After the seven, run `grep -n -i "today\|renders them now\|shows it now" K/docs/card-weight.md`.
A hit that means the v1 kit stays as it is. Any other hit that means
C1's renderer returns to the planner. The budget check reads the tables
by their first column, which does not change.

## 6. HA: what is proven

**The rule for a status cell.** For each line of HA's Pi and Paseo tables
that this change uses (`evidence.md`, the adapter table of task 6.3
lists them), the Status cell gains one sentence at its end, and nothing
else in the cell changes:

- proven live: `Proven by C3a (change `v2-session-and-test-environment`, `evidence.md`, <section>).`
- found different: `Corrected by C3a: <what Pi or Paseo does, in one sentence> (`evidence.md`, <section>).`
- not used after all: no change.

A line that fails and cannot be corrected inside the adapter module is
return condition 5, not an edit.

**Corrected at Change Review (findings CR3).** The rule above gave cells
that contradict themselves and markers wider than what was run. Three
points replace "nothing else in the cell changes", and task 8.3 applies
them to every cell that carries a C3a sentence:

- *An earlier status that C3a supersedes is removed.* Where the cell
  said "Documented, not proven here." or "documented" for the part C3a
  proved, that wording is deleted and the C3a sentence stands in its
  place. A status for another part of the cell, or by another change
  (B3, today's kit), stays.
- *A part that was not exercised is named.* The form is `Proven by C3a
  for <the part exercised>; <the part not exercised> was not exercised
  (change `v2-session-and-test-environment`, `evidence.md`, <section>).`
- *The cells known to need the second form:*
  - Pi `start`, "Store the label, the profile and the starting session":
    the label and the profile were stored and read back; every C3a
    session stored no starting session.
  - Pi `read` and Paseo `read`, where they name the starting session:
    the same.
  - Paseo `start`, "Deliver the packet as the first message": `paseo
    send <id> --prompt-file <file>` was run waiting for the reply;
    `--no-wait` was not used.

  The executor checks each of the other cells against the adapter table
  (`evidence.md`, 6.3) and the driver, and narrows any other marker that
  covers a part not run.

**The opening, fourth paragraph.** Replace its last sentence:

> Nothing below is built, and nothing was run when these tables were written.

with:

> Nothing was run when these tables were written. Change `v2-session-and-test-environment` (roadmap item C3a) built `session-label`, `read` and `find` for the Paseo adapter, with the storage in the Pi session, and proved the lines it uses; each of those lines says so in its Status.

**Pi table, the row `session-label` / "Write the label and the name from
inside the session".** Replace the cell "What Pi provides":

> A command or tool that a kit extension registers, which calls `pi.appendEntry` and `pi.setSessionName`

with:

> A kit extension that only stores: it applies the requests an `osgk` command leaves for the session, by calling `pi.appendEntry` and `pi.setSessionName` when the command's tool call returns. An `osgk` command is a process Pi's shell tool starts, and cannot call Pi itself

**Paseo table, the row `read` / "Read a session's state, name, place,
pair and starting session".** Add at the end of the cell "What Paseo
provides":

> The provider's session is found from the reference that its stored state carries, among the provider's sessions for the folder that `inspect` gives

**Paseo, the paragraph that starts "Nothing was run against a session
for these tables".** Replace its second sentence:

> The adapter is not built: the runtime builds it from today's helper, and proves every line that is not marked proven.

with:

> The adapter is built in part (roadmap items C3a and S): the runtime builds it from today's helper, and proves every line that is not marked proven.

## 7. `K/README.md`

**"What is here".** Add these rows after the row for `bin/rule.mjs`:

| Path | What it is |
| --- | --- |
| `bin/osgk.mjs` | The one entry point: `osgk <command>` runs a built command of `framework.md` (see "The session and the test environment"). |
| `bin/session-label.mjs` | Shows, writes and clears the calling session's label (command `session-label`). |
| `bin/session.mjs` | Reads one session, and finds a target's sessions (command `session`, operations `read` and `find`). |
| `bin/given.mjs` | Says which rules a session still holds in full, from the session's own record. |
| `bin/agents-block.mjs` | Writes the static rule block into a project's `AGENTS.md`, and checks it against the renderer. |
| `bin/install.mjs` | Installs the kit into a project: the runtime, the framework text, the templates, the `osgk` wrapper, the session extension and the static rule block. |
| `bin/test-env.mjs` | Builds a test checkout from a snapshot of a hosted project (imports it, removes v1, installs v2), checks that one is fit for a live run, and resets it between runs (see `docs/test-environment.md`). |
| `bin/check-session.mjs` | Checks all of the above without a model or a Paseo daemon. |
| `pi/session-store.js` | The kit's Pi extension. It stores a session's state in the Pi session and does nothing else. |
| `install-manifest.txt` | The paths an install copies. |

Change the row for `bin/lib/` only if its words no longer hold.

**A new section, "The session and the test environment",** after
"Records". It has these parts, in this order, in the README's plain
style:

1. *The entry point.* One paragraph and the usage block that `osgk help`
   prints.
2. *The label.* Three lines: `show`, `set`, `clear`; where the label is
   stored (the Pi session, through the extension); that nothing is
   written to the repository.
3. *Reading sessions.* `session read`, `session find <target>`, and that
   the overview is not built.
4. *Rules a session holds.* One paragraph on `given.mjs` and the rule it
   applies, with a pointer to schema §8b.
5. *The test environment.* Two sentences: every live run of v2 before
   cutover happens in a test checkout that simulates a hosted project,
   and `docs/test-environment.md` says how one is built, checked and
   reset. Nothing of that document is repeated here.
6. *The check.* `node bin/check-session.mjs`, and that it exits 1 on any
   problem.

Also change the README's opening sentence under "Edit this design only
through a governed change" only if it no longer holds, and add
`node bin/check-session.mjs` to the list of checks wherever the README
lists the other two.

## 8. `K/docs/test-environment.md` (new)

The owner asked for a formal, repeatable process that later changes
refine. This document is that process. It is written for the builder of
a later item, who has not read this change. It has seven parts, in this
order. The executor writes the sentences in K's plain style and fills
in each value from what this change actually ran; a part may not be
dropped, and a step that was not run as written is not put in.

1. **What a test environment is, and when one is needed.** Three or four
   sentences from the roadmap's principle: a checkout that simulates a
   hosted project, built from a snapshot of a real one, with v1 removed
   and v2 installed as a project receives it, holding none of the kit's
   own design or history. Every live run of v2 before cutover uses one.
2. **Choose the project.** The conditions a source project must meet:
   small; real ideas and changes of its own; no private or donor data,
   because its content goes to the model provider; no tracked
   `.pi/mcp.json`; v1 installed, so that the removal step is real. Then
   the project and commit in use now.
3. **Build.** The numbered steps, each with its exact command: build the
   checkout; make the Paseo project and workspace; run `check`. With
   what the build writes, and that the folder must be one Pi already
   trusts, so that nothing is written to the host's Pi configuration.
4. **Before every batch of live runs.** The ladder, in order: K's
   checkers; `test-env.mjs check`; a rehearsal of the driver with no
   model; one short SETUP-OK session; only then the counted runs. With
   what a SETUP-OK session asks and observes, in general terms, and a
   pointer to this change's protocol as a worked example.
5. **Between runs, and afterwards.** `reset`, then `check`; archiving the
   test agents; what is kept and what may be removed.
6. **Known faults.** A table: the fault, how it showed, the change that
   met it, and the check that now catches it or the reason none can. It
   starts with the faults of the earlier live runs that this design
   answers (the command not found as `osgk`; a base session that
   believed the kit was broken; a clone that carried the kit's own
   design; variables of the calling session reaching the test session)
   and every fault this change met. A later change adds a row for each
   environment fault it meets, and a check where one is possible.
7. **Changing the process.** One paragraph: the builder, `check` and this
   document change together, through a governed change, and the layout
   an install writes is provisional until the item that builds
   `kit-update`.
