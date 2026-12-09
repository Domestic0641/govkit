# Plan ledger: kit-text-changes-show-proof

---

entry: 1
kind: approval
record: plan-ledger
plan: kit-text-changes-show-proof
action: planning
route: plan written
date: 2026-12-09
session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
authority: Yes
base: 542fe7692
summary: When a plan names a card, rule, record template or standard in its parts or tasks, the kit treats it as a kit-text change, whatever capability its items belong 
approved: meaning
checked: 2026-12-09T06:07:01.838Z
recorded: 2026-12-09T06:08:39.837Z

## Approved
The Meaning part of plans/kit-text-changes-show-proof/plan.md as checked (fingerprint bdb9c34d96e5).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should the kit itself decide that a plan changes kit text and serve the requirements, or should this go through a general project setting of rules served by the files a plan touches, as you suggested?**

- Recommended: The kit decides, from the files it already measures for the size limits, and adds the kit-text requirements to the inputs and to the worker packets.
- Other options, not recommended: A general project setting (paths to the rules or requirements served): more to build and document for one user today. It is offered as a follow-up for when a project needs its own rules served by file.
- Why: Kit text exists only in this repository, so a general setting would have one user. The proof has to be refused by the plan check, which is the kit's code either way. Rules in the project's settings do not reach fresh reviewers or task workers today, so a setting would need that fixed too. Rules keyed to files are advice in every tool looked at (research 113); here the kit both serves the text and refuses the plan.

### How it will be built

- When a plan names a card, rule, record template or standard in its parts or tasks, the kit treats it as a kit-text change, whatever capability its items belong to.
- For such a plan the kit gives the kit-text requirements to the planner, the task workers, the plan reviewer and the delivery reviewer, with the rest of their inputs.
- Every plan drafted in this repository has a new section, "Kit text proof": one row per sentence added or removed, saying where the principles put it and why no command or record can hold it.
- The plan check refuses a kit-text plan whose proof is missing, or that changes a kit text file with no row, and names the file.
- The kit works out each file's size before and after from the rows, and your ask on the plan shows the total growth, the files with their sizes, and what was removed to pay for it.
- The three local rules in this repository's settings that ask for the proof in words are removed, as the kit now does their job.
- Not included: checking the proof's judgments by command (the reviewers judge them), and a general setting for other projects to serve their own rules by file.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Trigger | the plan's parts and task steps | a path under the kit's cards, rules, records, standards or preamble makes it a kit-text plan; only a project that keeps a size list for kit text has one |
| Served requirements | inputs of planning, plan review, execute, delivery review; review and task packets | a block "Kit text (this plan changes it)" with the kit-text requirements, left out when an item already belongs to kit-text |
| Proof section | plan template, Meaning | table: File, Change (add or remove), Sentence, Place, Why; drafted in every plan of a project with a size list, answered "not applicable" when no kit text changes |
| Plan check | plan check | refuses: the section missing or "not applicable" on a kit-text plan; a kit text file in parts or steps with no row; a row on a file that is not kit text |
| Sizes and ask | plan check output and the three asks | per file: size on the default branch, size after the rows, change; the total; bytes removed |
| Local rules | `govkit.yaml` | the three kit-text rules removed |

### Simpler alternatives considered

- Keep the three local rules and only add the plan check: the rules never reach the fresh reviewers or the task workers (they are not in the packets), and they reach no plan of another capability in a way the kit checks; this is what failed nine times.
- Serve the requirements only through the items' capabilities, as now: the nine plans that changed kit text belonged to other capabilities, so they would still get nothing.
- Let the kit check the sizes but not ask for rows per sentence: the size limit already stops growth; only the rows let a reviewer tell a needed sentence from a misplaced one.

### Risks and assumptions

- Assumes: every task step names its file, so the kit text a plan changes is known from its parts and steps (checked: research 113, the plan check already refuses a step outside the parts).
- Assumes: only this repository keeps a size list for kit text, so installed projects see no new section and no new inputs (checked: research 113, `text-size.mjs` reads `govkit/text-limits.txt`, which installs do not hold).
- Risk: the estimate from the rows differs from the real size after the build (line breaks, wording changed during the build) → the size limits at completion still hold the real size, and the delivery reviewer compares the rows with the diff.
- Risk: a plan check that wrongly refuses a plan → it shows at once, names the file, and the trigger is one function with its own tests.
- Risk: the served requirements make every kit-text start longer → only the kit-text requirements are added, about 2 KB, and only to plans that change kit text.

### The ratings

- Risk: middle: a wrong trigger would refuse good plans or miss kit text, but it shows at the next plan check and is undone by a revert.
- Openness: middle: how the principles reach the sessions has two workable answers, a check the kit owns or a general project setting.
- Reach: middle: the plan check, the plan template, the inputs of four actions, the worker packets, the size tool and this repository's settings, each in use by every plan.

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
- widen-the-item-kit-text-changes-show-pro-20261209 · Widen the item kit-text-changes-show-proof: whenever a plan's tasks touch kit text, the kit prints the kit-text principles to the planner, the plan reviewer and the delivery reviewer, whatever capability the change is filed under (open when the Meaning was checked)
- this-repository-s-own-rules-in-govkit-ya-20261209 · This repository's own rules in `govkit.yaml` for plan-review and delivery-review still tell the reviewers to check kit text "against the placement guide", which no longer states the principles (open when the Meaning was checked)
