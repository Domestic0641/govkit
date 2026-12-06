# Plan ledger: model-selection

---

entry: 1
kind: approval
record: plan-ledger
plan: model-selection
action: planning
route: plan written
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: Approve
base: f024ec231
summary: You can choose the model and effort for each role (worker, plan reviewer, delivery reviewer, live check, planner) at four places: this host, one project, one ch
approved: meaning
checked: 2026-12-06T13:53:58.913Z
recorded: 2026-12-06T13:57:02.767Z

## Approved
The Meaning part of plans/model-selection/plan.md as checked (fingerprint 4929eb35effd).
## Shown to the owner
### How it will be built

- You can choose the model and effort for each role (worker, plan reviewer, delivery reviewer, live check, planner) at four places: this host, one project, one change, or one single hand-over.
- The narrowest choice wins: one hand-over over the change, the change over the project, the project over the host, the host over the kit's defaults.
- The host choice is a small file in your settings folder on this machine, the kit's own, separate from the old kit's file; the project choice is a new "models" part of the project's settings file, which kit updates leave alone.
- A change's choice is made with one command that records your words; a single hand-over takes the model as an option.
- A new command shows, for a project or a change, each role's model and effort and where each was chosen.
- A model the host does not offer, or a choice that cannot be read, stops the hand-over with a plain reason; nothing is swapped in silently.
- Left out: choosing a model by difficulty, the planning session's own model, the old kit's extra tiers, and carrying old-kit model files across (a follow-up for the move from the old kit).

### What changes where

| Part | Where | What changes |
|---|---|---|
| Host choice | `~/.config/govkit/model-roles.yaml` (or under `$XDG_CONFIG_HOME/govkit/`) | new; read by the kit, never written by it; same shape as the kit's file without the workflow lists |
| Project choice | `models:` in the project's `govkit.yaml`, read at the default branch | new setting: `<role>: {model: <id>, thinking: <effort>}`, either part may be left out |
| Change choice | the records branch, one file per plan under `models/` | new; written by `govkit models set <plan> <role> [--model <id>] [--thinking <effort>] --owner "<words>"`, one commit with the owner's words |
| One hand-over | `govkit hand <plan> --unit … --model <id> [--thinking <effort>]` | new options |
| What applies | `govkit models [<plan>]` | new command: each role, its model and effort, and the level each came from |
| Which model a hand-over runs on | the hand-over's start | the narrowest choice for each of model and effort; refused when unavailable or unreadable |

### Simpler alternatives considered

- Only a model option on a single hand-over: the smallest change, but you asked for host, project and change defaults, and repeating the option on every hand-over costs your attention.
- Let a project edit the kit's own role file and have updates skip it: mixes the kit's files with the project's, which updates are built to keep apart.
- Reuse the old kit's host file: it already exists, but it sets the plan reviewer to Opus where govkit uses Fable, and the old kit still reads it for projects not yet moved, so one edit would change both kits.

### Risks and assumptions

- Assumes: the project's settings are read from the default branch, so a project's choice applies once it is committed there (checked: `govkit/bin/lib/config.mjs`).
- Assumes: the host check for a model works only under Paseo; on the plain command line an unknown model is not refused before it starts, as today (checked: `hasModel` in `govkit/bin/lib/launch.mjs`).
- Risk: the host file is outside the repository, so the same project may run on different models on two machines → `govkit models` names where each choice came from, and each hand-over's record names its model.
- Risk: a broken host file stops every hand-over in every project on the host → the refusal names the file and the fault, so one edit repairs it.
- Risk: the open move-from-old-kit plan writes old settings into `govkit.yaml`; a `models` part written before this lands is refused as an unknown setting → kept apart: that plan carries no model settings, and carrying them is offered as a follow-up.

How it is reviewed: by a fresh reviewer, who tests each risk and assumption it states. Why: every hand-over in every project takes its model through this, and a wrong order of choices would quietly run work on the wrong model; the code is small and bounded, so not a challenge.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
first approval
## Follow-ups read
none open
