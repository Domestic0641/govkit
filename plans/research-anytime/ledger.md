# Plan ledger: research-anytime

---

entry: 1
kind: approval
record: plan-ledger
plan: research-anytime
action: planning
route: plan written
date: 2026-12-18
session: 16fba539-2727-44f8-9e9b-9cc2258955d1
authority: yes
base: 7420b9fa7
summary: Allow any session to run `govkit research "question"` without an open planning session, dispatching a research worker in the primary checkout with no planning d
approved: meaning
checked: 2026-12-18T15:56:43.196Z
recorded: 2026-12-18T16:15:20.562Z


## Approved
artifact: plans/research-anytime/change.md
intent: sha256:e7aba0b39920a1881bf8ca452f73a2e993903150f0526246d2991c032f999489
ratings: sha256:8bb4e97e65014796238ee836f6fa7fee4ab98c9ff387ca0446d72aabff939f33
plan.meaning: sha256:8665af0b32e58348ba4664e516b8a11aeb892bec71d8acb4cbddee55ef851093
plan.exceptions: sha256:be605d99eb584aba2ba9efb87cc8bca12d5d4d4191e76f65c2066a73a1146f04
## Shown to the owner
### How it will be built

- Allow any session to run `govkit research "<question>"` without an open planning session, dispatching a research worker in the primary checkout with no planning draft, item, or worktree.
- Extend `govkit next` (with no plan name) and `govkit status` to discover, validate, and file returning standalone research workers, atomically committing both the question and the report to `records:research.md` with the report's `answers` remapped to the committed question entry number (including across concurrent-append retries), printing the committed entry numbers, and closing the worker.
- Update `govkit/rules/always.md` (and regenerate `AGENTS.md` static rules) within existing byte limits so any session hands broad sweeps, log audits, or multi-file investigations to a research worker even before a change is decided.
- Leave plan-scoped research dispatch, `general-hand-over`, and `research-completeness` untouched.

### Simpler alternatives considered

- Updating only `govkit/rules/always.md` without standalone CLI support: fails because `govkit research` currently refuses without a plan name and started planning action (`#402`).
- Committing the question at dispatch and the report on return: leaves partial/unanswered questions in `records:research.md` if the worker fails or times out, violating the timeout/failure scenario.

### Not included

- External project tools handing arbitrary non-research instructions outside the kit (`general-hand-over`).
- Research completeness validation or loop-managed research recovery (`research-completeness`).
- Changing how plan-scoped planning drafts commit their research at route boundaries.

### Risks and assumptions

- Assumes: `commitRecords` append-only conflict retry works cleanly for standalone `records:research.md` commits without touching any working tree (checked: `#403` traced `store.mjs` and `action.mjs`).
- Risk: Editing `govkit/rules/always.md` could exceed `govkit/text-limits.txt` (`file rules/always.md 4390`, `card always block 4831`) → keep the edit concise at or below existing limits and verify with `node govkit/bin/text-limits.mjs`.
- Risk: Unnamed `govkit next` could disturb an active plan's workers → restrict unnamed `govkit next` `handCheck` to `standaloneOnly: true` and verify with a test that an active plan's hand is untouched.

- Exception: task 4 on medium.planner (antigravity, gemini-4-neon, low) — edits always-on rules wording

### The ratings

- Risk: middle: Changes agent-facing always-on rules and commits standalone research directly to records:research.md
- Openness: middle: Standalone research lifecycle, return discovery, and atomic commit/remapping design
- Reach: middle: Touches CLI parsing, research-core, research, hand, always-on rules, capabilities/research.md, and tests

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 10610 words now, 10606 words planned (−4 words, 0.0%)
- govkit/rules/always.md: 721 words now, 717 words planned (−4 words, −0.6%)

Removed to pay for it:
- govkit/rules/always.md: "Research, tasks and reviews go to fresh workers only through the kit's commands as the active card directs (start planning first if none is open), never through a host's native subagent tool." (32 words)
- govkit/rules/always.md: "At a finish notice or timed wake, run govkit next <name> before anything else, using the notice's form if given, after finishing any running turn." (25 words)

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
