# Plan ledger: kit-text-principles

---

entry: 1
kind: approval
record: plan-ledger
plan: kit-text-principles
action: planning
route: plan written
date: 2026-12-09
session: 01a2592c-4775-70d0-9499-2b26c047f1b5
authority: Yes
base: 029ea74bf
summary: The seven principles of where kit text lives become requirements of the kit, so a sentence that breaks one is a finding at any review; the design notes and the 
approved: meaning
checked: 2026-12-09T05:07:19.990Z
recorded: 2026-12-09T05:07:24.965Z

## Approved
The Meaning part of plans/kit-text-principles/plan.md as checked (fingerprint b509023f713d).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should the limit on what an action shows at each stage count only the card it prints, and leave the follow-ups and research listed with it to the later item on what a start shows?**

- Recommended: The card as printed for each action and stage, at its largest path; the listed inputs are left to the start item, which can add its own limit once they are selected.
- Other options, not recommended: Counting the whole start output: it is 75% inputs today and would move with the records, not with the text.
- Why: The inputs change with every follow-up filed, so a limit on them would fail changes that touched no kit text; the card is fixed by the text alone and can be measured in memory in well under a second.

**2. Where should your yes to raising a limit, or giving a new file its first limit, be taken?**

- Recommended: In the ask to accept the change, which names each raise with the old and new size; simple work and work done in place, which merge without that ask, are refused at the merge when they raise one.
- Other options, not recommended: A separate ask whenever a raise appears: one more stop for you. A flag for the reviewers only: it rests on reviewers, which is what failed.
- Why: It uses the stop you already have for larger work and adds no new ask; the acceptance text is recorded as shown, so the raise you approved is on the record.

### How it will be built

- The seven principles of where kit text lives become requirements of the kit, so a sentence that breaks one is a finding at any review; the design notes and the placement guide stop restating them and point to the requirements.
- Every card, rule, record template, standard and default-route text gets a size limit in bytes, starting at its size today, recorded in one list the kit keeps.
- The card each action prints at each stage (planning's three stages, each review level, the worker's packet, the always-loaded block) gets a limit too, held by its largest form.
- The project's check fails when any of them is over its limit, naming it with its size and limit, and also when one is smaller than its limit, until the limit is lowered to match; one command lowers them all.
- A raise, or a new file with its first limit, is shown to you by name with the old and new size in the ask to accept the change; simple work and work done in place that raise a limit are refused at the merge, because nobody would ask you.
- Left out: trimming any text (the three trim items), the proof per sentence (its own item), and the follow-ups and research listed at a start (the item on what a start shows).

### What changes where

| Part | Where | What changes |
|---|---|---|
| Limits list | `govkit/text-limits.txt` | one line per entry: the bytes, then `file <path>` or `card <action> <stage>`; not shipped to projects |
| Files measured | `govkit/cards/`, `govkit/rules/`, `govkit/records/`, `govkit/standards/`, `govkit/preamble/` | every `.md` file, bytes on disk |
| Cards measured | the card as `govkit start` prints it | planning intent, meaning and open; plan-review at each level; delivery-review; completion; execute; the worker packet for research and for review; the always-loaded block; each at its largest path |
| The check | the new test | over: fails, naming it, its size and limit; under: fails, saying to run the lowering command; no line for a file: fails, naming the file |
| Acceptance | text shown at completion | "Text limits raised" with each entry, old and new size, or nothing when none |
| Paths with no acceptance | simple merge, done in place | refused with `limit-raised`, naming the entries |

### Simpler alternatives considered

- Keep today's local rule only, which asks each plan for sizes in words: it failed nine times by the audit, as nothing checks it.
- One total budget for all kit text: one trim would pay for growth elsewhere, and a failure would not name the file that grew.
- Limits as a setting in the project's settings file: a change cannot use a setting it adds, as main's reader refuses it (research 102, point 8), and kit text is the kit's, not the project's.

### Risks and assumptions

- Assumes: kit text is every `.md` file under `govkit/cards/`, `govkit/rules/`, `govkit/records/`, `govkit/standards/` and `govkit/preamble/` (checked: research 102, point 4, lists each with its size).
- Assumes: the card for each stage can be rendered in memory by the function `govkit start` uses, with each path's options (checked: research 102, point 4, measured every variant that way).
- Assumes: `bin/govkit` runs main's code, so the refusal of a raise starts with the merge of this change; the first limits are today's sizes, approved with this plan (checked: AGENTS.md, "Working through govkit").
- Risk: the new test slows a check that already runs over its 300 s → it reads files and renders cards in memory, with no git, and its time is shown at delivery.
- Risk: two trim changes in flight both lower lines of the list and clash at the merge → one line per entry, and the lowering command rewrites the list from the text, so a clash is settled by running it again.
- Risk: a limit set at today's size blocks a needed fix of one sentence → the raise is allowed, named in the acceptance ask; this is the yes the item asks for.

### The ratings

- Risk: middle: A new check can stop every merge of the kit, and a wrong limit or refusal shows only when a later change is blocked; it is undone by one revert.
- Openness: middle: Two choices are the owner's: what the stage limit counts and where a raise is approved; the rest follows from the item.
- Reach: middle: A new list, measure, command and test, plus the acceptance text and two merge refusals in complete and deliver, and two documents; no card, rule or template changes.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
none open
