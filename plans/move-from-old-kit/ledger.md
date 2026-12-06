# Plan ledger: move-from-old-kit

---

entry: 1
kind: approval
record: plan-ledger
plan: move-from-old-kit
action: planning
route: plan written
date: 2026-12-06
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: Approve
base: 78aab3283
summary: A project is moved in three steps: a survey that changes nothing, a proposal you approve, and the move itself.
approved: meaning
checked: 2026-12-06T06:07:52.986Z
recorded: 2026-12-06T06:08:08.685Z

## Approved
The Meaning part of plans/move-from-old-kit/plan.md as checked (fingerprint d53a23dafdbe).
## Shown to the owner
### How it will be built

- A project is moved in three steps: a survey that changes nothing, a proposal you approve, and the move itself.
- The survey lists what the project holds of the old kit: its files, its specs, its history, any change in flight, any unfinished wants, and every place that names the old kit.
- The agent then writes a proposal: which capability each requirement goes to, a purpose for each capability, what looks out of date, and what is offered as a follow-up. You approve it in one ask.
- The move is made on a branch of the project: the old kit is removed, govkit is installed, the specs become capability files, and the old `openspec` folder is kept whole under `history/`.
- Nothing reaches the project's main branch until you have seen the result and said yes.
- test-offload is moved as the proof of this change: you see its survey, its proposal and its result when you are asked to accept.
- The move is one skill, kept in this repository only: a guide for the agent and a helper script beside it in the same folder. No release holds it, so no project receives it, and the folder is removed once the last project has moved.
- Left out: the other four projects (each is its own move afterwards), and any change to a project's own code that names the old kit: those places are listed, not edited.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The skill | one folder in this repository's `.agents/skills/`, outside what a release holds | the guide: the steps for the agent, with the judgment each needs; and its helper script, run from here against a project folder, with four steps: survey, check, apply, finish |
| Survey | the helper's first step | lists the old kit's version and files, the specs with their requirements, the history, changes in flight on any branch, open proposals and unfinished roadmap items, and the places that name the old kit; writes nothing |
| The proposal | one file the agent writes in the project's ignored working folder | for each old requirement: the capability it goes to, or that it is dropped and why; for each capability, its purpose; the wants to offer |
| Check | the helper's second step | every old requirement is placed once or dropped with a reason; every capability has a purpose; prints the ask for you |
| Apply | the helper's third step | on a new branch of the project: removes the old kit's files and its block in `AGENTS.md`, installs govkit, writes the capability files, moves `openspec/` to `history/openspec/`; commits nothing |
| Finish | the helper's last step, given your words | commits the branch, records the purposes and the offered follow-ups with your words, prints the report; the merge into the project's main branch is a separate yes |
| Afterwards | a follow-up filed by this change | when the fifth project has moved, the skill's folder, its tests and the requirement that describes the move are removed |
| In test-offload | a branch `move-to-govkit` | the move, for you to look at before it is merged; made once its change in flight has finished under the old kit |

### Simpler alternatives considered

- Move each project by hand, with no command: five projects, the last with 72 specs, and each move would be done differently.
- Commands inside the kit: every project would receive one-time code with each release and keep it for good.
- Leave the old specs where they are and have govkit read them: the kit would carry the old layout for ever, and you asked for consolidation where it helps.

### Risks and assumptions

- Assumes: the old kit's own list of its files is right in every project (checked: test-offload's list matches what the search found; the other four not checked)
- Assumes: every spec follows the layout seen in test-offload (not checked)
- Assumes: nothing in test-offload's own code needs the old kit to run (not checked)
- Risk: a requirement is lost in the rewrite → the check counts every old requirement as placed or dropped, and the report lists them.
- Risk: the move removes a file that was the project's own → it removes only what the old kit's list names, and it works on a branch.
- Risk: a spec in an unexpected layout → the survey names it and the move refuses that project until it is dealt with.

How it is reviewed: by a fresh reviewer, who tests each risk and assumption it states. Why: The move deletes and rewrites files in other projects and turns their specs into binding requirements; a mistake loses something the owner decided. Its design should be judged by someone other than its author.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
first approval
## Follow-ups read
- release-does-not-refuse-a-second-tag-on-20261206 · `release` does not refuse a second tag on a commit that already holds one (open when the Meaning was checked)
- an-update-leaves-the-project-s-launcher-20261206 · An update leaves the project's launcher `bin/govkit` as it was, so a later release's launcher never reaches a project (open when the Meaning was checked)
- a-project-cannot-choose-its-own-models-w-20261206 · A project cannot choose its own models without editing a kit file (open when the Meaning was checked)
