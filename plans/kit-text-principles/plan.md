# Plan: kit-text-principles

Items: kit-text-principles-bind
Risk: middle: A new check can stop every merge of the kit, and a wrong limit or refusal shows only when a later change is blocked; it is undone by one revert.
Openness: middle: Two choices are the owner's: what the stage limit counts and where a raise is approved; the rest follows from the item.
Reach: middle: A new list, measure, command and test, plus the refusal and record of a raise in the route that merges, and three documents; no card, rule or template changes.

## Executive summary
- The seven principles of where kit text lives become requirements of the kit, so a sentence that breaks one is a finding at any review; the design notes and the placement guide stop restating them and point to the requirements.
- Every card, rule, record template, standard and default-route text gets a size limit in bytes, starting at its size today, recorded in one list the kit keeps.
- The card each action prints at each stage (planning's three stages, each review level, the worker's packet, the always-loaded block) gets a limit too, held by its largest form.
- The project's check fails when any of them is over its limit, naming it with its size and limit, and also when one is smaller than its limit, until the limit is lowered to match; one command lowers them all.
- A raise, a new file's first limit, or a limit taken off a file is found by the merge itself, comparing the default branch with the merged result; the merge refuses until your words for it are passed, and the kit writes each raise, with both sizes and your words, into the change's completion record.
- For larger work the raise is printed with what you are shown at acceptance, so one answer covers both; simple work that raises a limit stops once to ask you, because only you can allow it.
- Left out: trimming any text (the three trim items), the proof per sentence (its own item), and the follow-ups and research listed at a start (the item on what a start shows).

## Parts affected
- `capabilities/kit-text.md`: written at acceptance from the item (the two requirements and their seven scenarios) · used by: every plan and delivery review, which check work against the requirements.
- `new: govkit/text-limits.txt`: the list of limits, one line for each file of kit text and each action and stage, in bytes · used by: the new test, the lowering command and the acceptance step.
- `new: govkit/bin/lib/text-size.mjs`: measures each file and each card as printed at each stage, and compares them with the list · used by: the new test and the lowering command.
- `new: govkit/bin/text-limits.mjs`: prints each size against its limit, and with `--lower` writes the smaller sizes into the list, never a larger one · used by: whoever changes kit text in this repository.
- `new: tests/govkit/text-limits.test.mjs`: fails the project's check on text over or under its limit, or with no limit · used by: the project's check on every delivery and merge.
- `govkit/bin/lib/complete.mjs`: the start of completion prints each limit raised, added or removed by the change, with both sizes, as text to put to the owner; the route `accepted` (larger and simple work alike) finds them on the merged result, refuses until the owner's words for them are passed, and writes them with those words into the completion entry, in the part the command fills · used by: `govkit start completion`, the route `accepted`.
- `govkit/bin/lib/action.mjs`: the route `accepted` passes the owner's words to the merge step · used by: the route `accepted`.
- `govkit/design.md`, `govkit/docs/placement.md`: "How guidance is delivered" and the principles point to the requirements instead of stating them · used by: agents that edit kit text, and the owner.
- `AGENTS.md` (this repository's own part, "What is where"): names the list of limits and the command that lowers them · used by: every session in this repository.
- `govkit/trace.md`: rows for the two new requirements, naming the parts that serve them · used by: whoever checks that every part serves a requirement.
- `tests/govkit/complete-merge.test.mjs`: the raise shown at the start of completion, refused without the owner's words and recorded with them · used by: the project's check.
- Evidence read: research 102 measured every file and card variant at base 8e9f17b27 (planning card 32,713 B, its largest stage 28,225 B; always block 9,558 B; no size check exists; two summaries already break the commented 350-byte limit); the follow-ups on the project's check running long (357.7 s against 300 s), which the new test must not add to.

## Actions that need a yes
- none: the work stays on this change's branch; its merge and push follow the project's publishing setting.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Limits list | `govkit/text-limits.txt` | one line per entry: `file <path>` or `card <action> <stage>`, then the bytes, sorted by the entry's name; not shipped to projects |
| Files measured | `govkit/cards/`, `govkit/rules/`, `govkit/records/`, `govkit/standards/`, `govkit/preamble/` | every `.md` file, bytes on disk |
| Cards measured | the card as `govkit start` prints it | planning intent, meaning and open; plan-review at each level; delivery-review; completion; execute; the worker packet for research and for review; the always-loaded block; each at its largest path |
| The check | the new test | over: fails, naming it, its size and limit; under: fails, saying to run the lowering command; no line for a file: fails, naming the file |
| Start of completion | what it prints | each limit raised, added or removed, with both sizes, as text to put to the owner; nothing when none |
| The merge | route `accepted`, every path | compares the default branch's list with the merged result's; with any raise and no owner's words: refused with `limit-raised`, naming each entry and both sizes; with them: merged, and the raises and the words written into the completion entry |
| Work done in place | unchanged | it already may not touch kit text or the list (only the read-me, the settings file and `docs/` here) |

## Simpler alternatives considered
- Keep today's local rule only, which asks each plan for sizes in words: it failed nine times by the audit, as nothing checks it.
- One total budget for all kit text: one trim would pay for growth elsewhere, and a failure would not name the file that grew.
- Limits as a setting in the project's settings file: a change cannot use a setting it adds, as main's reader refuses it (research 102, point 8), and kit text is the kit's, not the project's.

## Decisions

### What the limit on each stage counts
- **Ask:** Should the limit on what an action shows at each stage count only the card it prints, and leave the follow-ups and research listed with it to the later item on what a start shows?
- **Choice:** The card as printed for each action and stage, at its largest path; the listed inputs are left to the start item, which can add its own limit once they are selected.
- **Why:** The inputs change with every follow-up filed, so a limit on them would fail changes that touched no kit text; the card is fixed by the text alone and can be measured in memory in well under a second.
- **Rejected:** Counting the whole start output: it is 75% inputs today and would move with the records, not with the text.

### Where your yes to a raise is taken
- **Ask:** Where should your yes to raising a limit, giving a new file its first limit, or taking a file's limit away be taken?
- **Choice:** At the merge: the route that merges finds each raise on the merged result and refuses until your words for it are passed, then writes the raises with your words into the change's completion record. For larger work the start of completion prints the raises to put to you with the acceptance, so your one answer covers both; simple work that raises a limit stops to ask you that one question, which it otherwise would not.
- **Why:** A command holds it, so no agent can merge a raise without your words on the record; it adds no stop for larger work, and for simple work only when only you can settle it.
- **Rejected:** A flag for the reviewers only: it rests on reviewers, which is what failed. The yes in the ask on the plan: the sizes are not known until the text is written.

### The limit follows the text down exactly
- **Choice:** A limit equals the size; text smaller than its limit fails the check until the lowering command is run, which never raises.
- **Why:** The item asks that the limit fall to the new size in the same change, and a command does it, so nobody counts by hand.
- **Rejected:** A margin before a limit must be lowered: the margin is room to grow back without a yes.

### Where the limits are kept
- **Choice:** One plain list owned by the kit in this repository, one line per entry, not shipped to projects.
- **Why:** A test reads it from the change's own tree, so it holds in the change that adds it; projects do not edit kit text; one line per entry keeps two changes that touch different files from clashing.
- **Rejected:** The project's settings file (see the simpler alternatives) and a constant in the test (a raise would hide in test code).

### Where the principles are stated
- **Choice:** In the item's two requirements only; `govkit/design.md` and `govkit/docs/placement.md` keep their explanation and test, and point to the requirements for what binds.
- **Why:** A principle said in three places is the duplication the principles forbid, and only a requirement binds.
- **Rejected:** Adding them to the always-loaded rules: every session would load them, though only changes to kit text need them.

## Risks and assumptions
- Assumes: kit text is every `.md` file under `govkit/cards/`, `govkit/rules/`, `govkit/records/`, `govkit/standards/` and `govkit/preamble/` (checked: research 102, point 4, lists each with its size).
- Assumes: the card for each stage can be rendered in memory by the function `govkit start` uses, with each path's options (checked: research 102, point 4, measured every variant that way).
- Assumes: `bin/govkit` runs main's code, so the refusal of a raise starts with the merge of this change; the first limits are today's sizes, approved with this plan (checked: AGENTS.md, "Working through govkit").
- Risk: the new test slows a check that already runs over its 300 s → it reads files and renders cards in memory, with no git, and its time is shown at delivery.
- Risk: two changes in flight change neighbouring lines of the list and clash at the merge → the list is sorted by the entry's name, so a lowering does not reorder it, and the placement guide says how a clash is settled: take the default branch's list, then run the lowering command.
- Risk: a branch cut before another change lowered the list still holds the old, higher figures → the merge compares the default branch with the merged result, not with the branch, so it sees only what the change itself raised.
- Risk: a change open when this merges (today `test-budget`) has no list and meets the check only at its merge → its merge fails the check with the file named, and its planner adds the line.
- Risk: a limit set at today's size blocks a needed fix of one sentence → the raise is allowed, named in the acceptance ask; this is the yes the item asks for.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| kit-text-principles-bind | Kit text is placed by its principles | A sentence a command already does | The kit's requirements state that text saying what a command does is a finding, and the placement guide points to them | owner |
| kit-text-principles-bind | Kit text is placed by its principles | Text said in two places | The kit's requirements state that text said twice is a finding, kept once in a shared rule | owner |
| kit-text-principles-bind | Kit text is placed by its principles | A sentence with no evidence | The kit's requirements state that a sentence added with no evidence of the problem it solves is a finding | owner |
| kit-text-principles-bind | Kit text cannot grow without the owner's yes | Text over its limit | A card made one paragraph longer fails the project's check, which names the card, its size and its limit | proof |
| kit-text-principles-bind | Kit text cannot grow without the owner's yes | Text gets smaller | A card made shorter fails the check until its limit is lowered, and one command lowers it to the new size | proof |
| kit-text-principles-bind | Kit text cannot grow without the owner's yes | A limit is raised | A change that raises a limit is not merged until you have said yes to it, by name with the old and new size, and the completion record holds the raise with your words | proof |
| kit-text-principles-bind | Kit text cannot grow without the owner's yes | A new file of kit text | A new rule file with no limit fails the check; once given one, the merge waits for your yes to it as a new limit with its size | proof |

## Not included
- Trimming any text: the items on the cards, the rules and the templates do that, and lower the limits.
- The proof per sentence in a plan, and the reviews checking it: the item on proof for kit text changes; today's local rule stays until then.
- The follow-ups and research a start lists, and any limit on them: the item on what a start shows.
- The messages commands print, and counting tokens.
- The unused 300-byte limit and the 350-byte comment in the card checker: left as they are.
- This repository's own agent rules: not kit text, and not limited here.
- The other five items of the intent: each is its own change, as the intent recorded ("one trim of 175 KB would be too large to review").

## Research relied on
- #102: no principle binds and no size check exists; the sizes of every file and card variant; a new setting cannot be used in its own change, so the limits live in a kit-owned file a test reads; what the start of completion prints is composed by the command (`completionBlocks`).
- #103: established size guards are a limit per artifact or a ratchet on a recorded figure, and a raise is a visible edit approved by a person.
- #104: ratchets decay by re-baselining, so a raise needs someone other than the author; vendors count bytes.
- #105 to #110: the audit, which gives the trims their targets; this item sets limits at today's sizes and leaves the trims to lower them.

## Tasks

### Tests

The project has a testing guide (`tests/TESTING.md`); its everyday run is already over the check's 300 s, so every new test here is small and in memory, and no git-heavy case is added where a pure function can carry the claim.

- The kit's own text is within its list (over, under, a file with no line, a line with no file) · a card or rule grows, or a new file is added, with no yes · it loads the kit once and renders the cards in memory, the same function `govkit start` uses, with no git · task 1
- The comparison of sizes with the list names the entry, its size and its limit, and the lowering never raises a limit · a wrong message or a lowering that writes a larger figure · a pure function on in-memory text, no files · task 1
- The raises between two lists: a limit raised, a line added and a line removed are found, a lowered or unchanged one is not · a raise slipping through to the merge · a pure function on two texts · task 2
- The merge refuses a raise without the owner's words, merges it with them and writes it into the completion entry, and the start of completion prints it · the raise merged with no yes, or not on the record · two cases beside the existing completion cases in `tests/govkit/complete-merge.test.mjs`, which already build a change ready to merge; the raise is made by editing the list in the fixture · task 2

### Documentation

- `govkit/design.md` ("How guidance is delivered") · agents and the owner reading why the kit is built as it is · policy and context · the principles that bind are the kit-text requirements; this section explains them and no longer states them as its own · task 3
- `govkit/docs/placement.md` · an agent that edits kit text · documentation for users · the principles bind as requirements of kit-text; its own advice that no requirement holds (a rule states policy, not mechanics; ordered steps go on a card) stays here as advice; the placement test stays as the way to apply them; the list of limits, the command that lowers it, and how a clash in the list is settled (take the default branch's list, then lower) · task 3
- `govkit/trace.md` · whoever checks that every part serves a requirement · policy and context · a kit-text section with a row for each new requirement, naming the parts that serve it · task 3
- `AGENTS.md` (this repository's own part, "What is where") · every session in this repository · documentation for users · where the list of limits is, that the project's check enforces it, the command that lowers it, and that a raise is put to the owner at acceptance · task 3

### 1. Measure kit text and hold it to its list
Realizes: Kit text cannot grow without the owner's yes
Read: `govkit/bin/lib/render.mjs`, `govkit/bin/lib/framework.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/render.mjs`, `tests/govkit/render.test.mjs`, `tests/TESTING.md`, `new: govkit/bin/lib/text-size.mjs`, `new: govkit/bin/text-limits.mjs`, `new: govkit/text-limits.txt`, `new: tests/govkit/text-limits.test.mjs`
Actions: none
- 1.1 `govkit/bin/lib/text-size.mjs`: measures in bytes every `.md` file under the kit's cards, rules, records, standards and preamble folders, and each card as `govkit start` would print it: planning at its intent, meaning and open stages and as one procedure for simple work, plan-review at each level, delivery-review, completion and execute, the worker's packet card for research and for review (with both standards), and the always-loaded block; each card entry is the largest over the paths (unrated, simple, in place, ask first, review first, requirement text).
- 1.2 `govkit/bin/lib/text-size.mjs`: reads and writes the list (one line per entry: `file <path>` or `card <action> <stage>`, then the bytes, sorted by the entry's name), compares measured sizes with it, and returns each entry over its limit, under it, with no line, and each line with no entry, each with its size and limit.
- 1.3 `govkit/bin/text-limits.mjs`: prints each entry with its size and limit, and each entry with no line in the list's own form so that it is copied, not typed, and with `--lower` rewrites the list with the smaller sizes and removes lines with no entry; it never raises a limit or adds a line, and says which entries it left for the owner's yes.
- 1.4 `govkit/text-limits.txt`: holds today's size of every entry; it is not added to `govkit/install-manifest.txt`.
- 1.5 `tests/govkit/text-limits.test.mjs`: the kit's text matches its list, and a failure names each entry with its size and limit, and says to run the lowering command for an entry under its limit.
- 1.6 `tests/govkit/text-limits.test.mjs`: the comparison and the lowering are tested on in-memory lists: over, under, missing and stale entries are each reported, and the lowering never writes a larger figure or a new line; a kit loaded in memory with one sentence added to a card is reported over its limit, naming the card's file and its card entries.
Proof: `node --test tests/govkit/text-limits.test.mjs` passes.
Where: a worker
Profile: executor: new code with a clear shape, proved by its test.

### 2. A raise is put to the owner and recorded at the merge
Realizes: Kit text cannot grow without the owner's yes
Read: `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/integrate.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/text-size.mjs`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-shared.mjs`, `tests/govkit/text-limits.test.mjs`
Actions: none
- 2.1 `govkit/bin/lib/text-size.mjs`: given two lists, returns each entry raised (both sizes), added (its size) and removed; a project with no list on either side has none.
- 2.2 `govkit/bin/lib/complete.mjs`: the start of completion prints each limit the change raises, adds or removes (the branch against the commit it was cut from), with both sizes, as text to put to the owner with the acceptance, and nothing when there is none.
- 2.3 `govkit/bin/lib/action.mjs`: the route `accepted` passes the owner's words given with `--owner` to the merge step, as it already takes them for other routes.
- 2.4 `govkit/bin/lib/complete.mjs`: the route `accepted`, on every path, compares the default branch's list with the merged result's; with any raise and no owner's words for it passed on the route, it refuses `limit-raised`, naming each entry and both sizes and the option that passes the words, and nothing is merged.
- 2.5 `govkit/bin/lib/complete.mjs`: with the owner's words passed (on the simple path the words of the route's `--owner`; for larger work the acceptance words), the merge goes on and the completion entry holds each raise with both sizes and those words, in the part the command writes; the report of simple work names them too.
- 2.6 `tests/govkit/text-limits.test.mjs`: raises, additions and removals are found between two in-memory lists, and a lowered or unchanged line is not one.
- 2.7 `tests/govkit/complete-merge.test.mjs`: a change whose list raises a limit is refused without the owner's words, and merged with them, the completion entry holding the raise and the words; the start of completion prints it.
Proof: `node --test --test-name-pattern="limit" tests/govkit/text-limits.test.mjs tests/govkit/complete-merge.test.mjs` passes, with the new cases run and none skipped.
Where: a worker
Profile: executor: a refusal and a record in the route that merges, beside existing cases.

### 3. The principles point to their requirements
Realizes: Kit text is placed by its principles; Kit text cannot grow without the owner's yes
Read: `govkit/design.md`, `govkit/docs/placement.md`, `govkit/trace.md`, `AGENTS.md`, `govkit/text-limits.txt`, `govkit/bin/text-limits.mjs`
Actions: none
- 3.1 `govkit/design.md`: "How guidance is delivered" says the principles bind as the kit-text requirements and keeps only the explanation the requirements do not give; it states no principle of its own.
- 3.2 `govkit/docs/placement.md`: says the principles bind as requirements of kit-text, keeps its own two pieces of advice that no requirement holds as advice, keeps the placement test as the way to apply them, and names the list of limits, the command that lowers it and how a clash in the list is settled.
- 3.3 `govkit/trace.md`: has a kit-text section with a row for each of the two new requirements, naming the parts that serve them.
- 3.4 `AGENTS.md`: this repository's own part ("What is where") names the list of limits, that the project's check enforces it, the lowering command, and that a raise is put to the owner at acceptance; the generated block is not touched.
Proof: `node --test tests/govkit/text-limits.test.mjs` still passes (no kit text file changed size by this task), and the block between the GOVKIT markers in `AGENTS.md` equals the output of `node govkit/bin/render.mjs --static` (the worker reports both).
Where: a worker
Profile: strong-architect: final wording of documents agents act on.
