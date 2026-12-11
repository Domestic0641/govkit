# Plan ledger: accurate-reviewed-approval

---

entry: 1
kind: approval
record: plan-ledger
plan: accurate-reviewed-approval
action: planning
route: plan written
date: 2026-12-11
session: 01a2655f-3ff5-7612-b2e6-815b1a109fd7
authority: Approve
base: f9b09c87d
summary: Reviewed-plan approval reflects work already built
approved: what is wanted
checked: 2026-12-11T13:52:25.028Z
recorded: 2026-12-11T13:52:31.243Z

## Approved
What is wanted: the item accurate-reviewed-approval, as shown below, on the simple path. The owner was not shown this plan; their yes is not an approval of its Meaning or its tasks, which the planner recorded under it with no second ask.
## Shown to the owner
### Ratings for what starts now

- Risk: low: Reversible wording fix; focused regression checks expose a wrong message without changing approval gates.
- Openness: low: The requested distinction follows existing valid task evidence.
- Reach: middle: The approval command and its wording renderer are affected.

### Item 1 of 1: Reviewed-plan approval reflects work already built

- Capability: owner-approvals (existing)
- Depends on: nothing

**Contributes to**

- owner-approvals: The reviewed-plan form accurately describes what a yes does.
- Objective: Outcome, by making clear what the owner is approving.

**Why**

The reviewed-plan form promises a build even when every current task already has valid delivery evidence.

**What changes**

- With valid evidence for every current task, the form says the work is already built and no further build is planned.
- Approval lets the work proceed toward final acceptance; it does not itself merge the change or grant a timing exception.
- The existing future-build wording stays when implementation remains.

**Why this is the least that does it**

Only the reviewed-plan form needs to distinguish the two states; changing just one line would leave contradictory wording.

**You will see**

- Focused regression checks for the already-delivered and not-yet-delivered forms.

**Not included**

- Changes to approval guards or comparisons, timing limits, or handoffs.
- Changes to the original handoff branch.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Reviewed-plan approval reflects work already built (accurate-reviewed-approval).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Start accurate-reviewed-approval on the simple path; it has no dependencies.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## What changed
first approval
## Follow-ups read
- sessions-put-an-offer-of-a-cheaper-or-st-20261209 · Sessions put an offer of a cheaper or stronger model in the same ask as the work in nearly every run (open when the Meaning was checked)
- have-plan-written-check-refuse-to-call-t-20261209 · Have `plan written --check` refuse to call the item's yes enough for a plan whose parts name a file the item does not (open when the Meaning was checked)
- when-an-item-changes-a-requirement-the-t-20261208 · When an item changes a requirement, the text shown to the owner gives only the scenarios that are new or changed, not the whole requirement (open when the Meaning was checked)
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- restarting-an-action-on-an-open-change-d-20261207 · Restarting an action on an open change drops the owner's recorded yes, so the owner is asked to approve the same plan again (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- after-the-owner-s-feedback-on-an-ask-the-20261207 · After the owner's feedback on an ask, the next ask shows only what changed, and asks to approve the text shown before with the changes described; the full text is shown once (open when the Meaning was checked)
- a-one-word-yes-is-recorded-with-a-long-a-20261207 · A one-word yes is recorded with a long agent-written '[to: ...]' and, at completion, as the owner's confirmation of scenarios the owner was never shown (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)

---

entry: 2
kind: evidence
record: plan-ledger
plan: accurate-reviewed-approval
action: execute
route: delivered
date: 2026-12-11
session: 01a2655f-3ff5-7612-b2e6-815b1a109fd7
authority: none needed
base: 375414301
summary: Describe the remaining work accurately in the reviewed-plan ask
task: 1
outcome: done
worker: tasks-20261211135911 · openai-codex/gpt-6.2-sol

## Done
- `govkit/bin/lib/action.mjs` uses the existing delivery-evidence check to select the already-built form only when at least one numbered task exists and every current numbered task is covered. The check and approval output both use the matching hold instructions. Approval checks, fingerprints, routing and timing policy are unchanged.
- `govkit/bin/lib/plan.mjs` uses consistent already-built wording across the heading, ratings, review notes, effect of approval and choices. It makes clear that no further build is planned and approval moves toward final acceptance without merging or granting a timing exception. The future-build form is unchanged.
- `tests/govkit/action-corrections.test.mjs` exercises the actual checked and recorded ask after a delivered simple change is raised off the simple path, and checks the existing unbuilt ask. The delivered case verifies no merge and that execute hands out no work before delivery review.

## Proof observed
`node --test --test-name-pattern='reviewed first: the ask on the reviewed plan' tests/govkit/action-corrections.test.mjs` — two tests, zero failures; passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
- Check the outcome of evidence before reusing it · why: the shared check can count evidence marked partly done or blocked if the code and task text still match; this task kept the shared rules unchanged · seen: `deliveredTasks` in `govkit/bin/lib/deliver.mjs` · for: execution

## Findings
none
