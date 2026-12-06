# Plan: model-selection

> Items: the ids of the items this plan delivers, written by the command. One
> item is the default; several only when the owner says so or they cannot be
> delivered apart.
> Review: `check`, `review` or `challenge` (rule `independent-review`): how the
> plan is reviewed. The level sets the review steps. The owner sees it and may
> change it with one word (`govkit level`). Weigh the factors the rule gives.
> Why: one or two plain lines naming the factors that decided the level.
Items: model-selection
Review: review
Why: every hand-over in every project takes its model through this, and a wrong order of choices would quietly run work on the wrong model; the code is small and bounded, so not a challenge.

## Executive summary
- You can choose the model and effort for each role (worker, plan reviewer, delivery reviewer, live check, planner) at four places: this host, one project, one change, or one single hand-over.
- The narrowest choice wins: one hand-over over the change, the change over the project, the project over the host, the host over the kit's defaults.
- The host choice is a small file in your settings folder on this machine, the kit's own, separate from the old kit's file; the project choice is a new "models" part of the project's settings file, which kit updates leave alone.
- A change's choice is made with one command that records your words; a single hand-over takes the model as an option.
- A new command shows, for a project or a change, each role's model and effort and where each was chosen.
- A model the host does not offer, or a choice that cannot be read, stops the hand-over with a plain reason; nothing is swapped in silently.
- Left out: choosing a model by difficulty, the planning session's own model, the old kit's extra tiers, and carrying old-kit model files across (a follow-up for the move from the old kit).

## What changes where

| Part | Where | What changes |
|---|---|---|
| Host choice | `~/.config/govkit/model-roles.yaml` (or under `$XDG_CONFIG_HOME/govkit/`) | new; read by the kit, never written by it; same shape as the kit's file without the workflow lists |
| Project choice | `models:` in the project's `govkit.yaml`, read at the default branch | new setting: `<role>: {model: <id>, thinking: <effort>}`, either part may be left out |
| Change choice | the records branch, one file per plan under `models/` | new; written by `govkit models set <plan> <role> [--model <id>] [--thinking <effort>] --owner "<words>"`, one commit with the owner's words |
| One hand-over | `govkit hand <plan> --unit … --model <id> [--thinking <effort>]` | new options |
| What applies | `govkit models [<plan>]` | new command: each role, its model and effort, and the level each came from |
| Which model a hand-over runs on | the hand-over's start | the narrowest choice for each of model and effort; refused when unavailable or unreadable |

## Simpler alternatives considered
- Only a model option on a single hand-over: the smallest change, but you asked for host, project and change defaults, and repeating the option on every hand-over costs your attention.
- Let a project edit the kit's own role file and have updates skip it: mixes the kit's files with the project's, which updates are built to keep apart.
- Reuse the old kit's host file: it already exists, but it sets the plan reviewer to Opus where govkit uses Fable, and the old kit still reads it for projects not yet moved, so one edit would change both kits.

## Decisions

### Model and effort are chosen separately
- **Choice:** each level may name a role's model, its effort, or both; each comes from the narrowest level that names it.
- **Why:** "the delivery review at medium effort" should not force naming the model again.
- **Rejected:** the old kit's rule that a level replaces the pair whole: simpler, but every effort change would repeat the model.

### A change's choice lives on the records branch
- **Choice:** one file per plan on the records branch, written by a command that commits it with the owner's words.
- **Why:** it works before the change's branch exists (research hand-overs in planning), and every session of the change reads the same choice.
- **Rejected:** a file on the change's own branch, as the old kit had: missing before the plan is approved, and only a route commits there.

### A project's choice is part of its settings
- **Choice:** a `models` part of `govkit.yaml`, read from the default branch like the other settings.
- **Why:** the project's settings file is already the project's own, kept by installs and updates.
- **Rejected:** a separate project file: one more file to find for one setting.

### The kit keeps which work each role does
- **Choice:** only the kit's file says which hand-over uses which role; the host, project and change name only models and effort, and a role the kit lacks is refused.
- **Why:** a project cannot move a review onto the worker's role by accident.
- **Rejected:** letting any level add roles or move work between them: no need shown.

## Risks and assumptions
- Assumes: the project's settings are read from the default branch, so a project's choice applies once it is committed there (checked: `govkit/bin/lib/config.mjs`).
- Assumes: the host check for a model works only under Paseo; on the plain command line an unknown model is not refused before it starts, as today (checked: `hasModel` in `govkit/bin/lib/launch.mjs`).
- Risk: the host file is outside the repository, so the same project may run on different models on two machines → `govkit models` names where each choice came from, and each hand-over's record names its model.
- Risk: a broken host file stops every hand-over in every project on the host → the refusal names the file and the fault, so one edit repairs it.
- Risk: the open move-from-old-kit plan writes old settings into `govkit.yaml`; a `models` part written before this lands is refused as an unknown setting → kept apart: that plan carries no model settings, and carrying them is offered as a follow-up.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| model-selection | The owner chooses which model each role uses | Nothing chosen | Each role runs on the kit's default model and effort, as today. | proof |
| model-selection | The owner chooses which model each role uses | Chosen for the host | A model named in the host's file is used in every project on the host, unless the project or change names another. | proof |
| model-selection | The owner chooses which model each role uses | Chosen for a project | A model named in the project's settings is used in that project, and a kit update leaves the setting and does not refuse. | proof |
| model-selection | The owner chooses which model each role uses | Chosen for one change | After the owner names a model for a role in one change, that change's later hand-overs of the role run on it, and the records keep the owner's words. | proof |
| model-selection | The owner chooses which model each role uses | Chosen for one hand-over | Naming a model for one hand-over runs that hand-over on it; the next one is back on the usual choice. | proof |
| model-selection | The owner chooses which model each role uses | Which model applies | Asking the kit lists each role with its model, effort and where each was set (kit, host, project or change). | owner |
| model-selection | The owner chooses which model each role uses | A model the host does not offer | The hand-over is refused with the model's name and where it was set; nothing else runs in its place. | proof |
| model-selection | The owner chooses which model each role uses | A choice that cannot be read | The hand-over is refused, naming the file or setting and what is wrong. | proof |
| model-selection | Tasks go to a fresh worker unless the work is small | The tasks of a change | Unchanged: tasks still go to a fresh worker. | proof |
| model-selection | Tasks go to a fresh worker unless the work is small | One small piece of work | Unchanged: a small edit may still be done in the planning session. | proof |

## Not included
- No automatic choice of model by difficulty or risk; the kit's defaults stay as they are.
- Not the planning session's own model: the kit does not start it.
- Not the old kit's first-line and extraordinary tiers: one model and effort per role.
- No command to write the host or project choice: you or the agent at your word edit the file; only a change's choice has a command, so your words are recorded.
- Not carrying the old kit's model files from hosted projects (a follow-up for the move from the old kit, plan move-from-old-kit, which stays apart).
- Not what stays in the planning session's context versus a fresh worker (stays a follow-up).

## Research relied on
- `#15`: hand-overs read only the kit's file today; the old kit's four layers; the project settings refuse unknown keys; the old host file differs from govkit's defaults.

## Tasks
> Written after the approval: the tests, the documentation, then the tasks.
> Read the code each task changes, at the current commit, before writing it.
> Hand a task whose feasibility is unclear to a research worker (`govkit hand
> --unit research`). Add no decision about the meaning and omit none.
> A task states outcomes. Each step names one file and says what becomes true
> there; a step with no file says `(no file)`. Do not prescribe wording: the
> task writes it. A task of more than about eight steps is two tasks. Each task
> traces to a requirement of the items.

### Tests
- The project has no testing guide or time target yet; this standard alone applies.
- Which choice wins for each role (kit, host, project, change, one hand-over; model and effort each from the narrowest level that names it) · a wrong order quietly runs work on the wrong model · in-process calls of the resolver with inline texts and a scratch repository, no launcher · task 1 writes it in `tests/govkit/models.test.mjs`.
- A choice that cannot be read (malformed host file, malformed `models` setting, a role the kit lacks) is refused naming the place and the fault · a broken file would otherwise be skipped or crash · same in-process file, one case per place · task 1.
- A single hand-over takes `--model`/`--thinking`, and a chosen model the host does not offer is refused naming where it was chosen, with nothing written · the option could be ignored or the refusal could lose its source · the existing fake launcher in `tests/govkit/hand.test.mjs`, one new test · task 2.
- `govkit models set` commits the change's choice with the owner's words on the records branch and refuses without words or for an unknown role; `govkit models` lists each role with model, effort and level · the owner's words could be lost or the listing could disagree with the hand-over · in-process calls on a scratch repository in `tests/govkit/models.test.mjs` · task 3.
- An update keeping the project's choice is already covered: the update never writes `govkit.yaml` (`tests/govkit/install.test.mjs`); no new test.
- `tests/govkit/launch.test.mjs`'s `resolveRole` test is changed only as far as task 1 changes that function's interface.

### Documentation
- `govkit/docs/hand-over.md` · agents handing over work · users · the worker runs on the model chosen for its role at the narrowest level, the order of the levels, which work each role covers (none the kit starts for `planner` and `live-check`), the block form of a setting, the `--model`/`--thinking` options and the refusals · task 4.
- `govkit/rules/independent-review.md` ("What this does not decide") · planners and reviewers · policy · models are chosen per role by the owner at host, project, change or hand-over level (pointing to the capability model-selection); choice by difficulty is still open · task 4.
- `govkit/docs/install-and-update.md` · owners installing and updating the kit · users · a project chooses models in `govkit.yaml` and the host in its own file, never by editing the kit's `config/model-roles.yaml`, which an update would refuse · task 4.
- `govkit/config/model-roles.yaml` (its header comment) · whoever reads the kit's defaults · policy · these are the defaults; the host, project and change choices override them, and only this file maps work to roles · task 4.
- `AGENTS.md` ("What is where") · agents working in this repository · users · `model-selection` joins the concerns that hold at every stage, the count of capabilities is ten, and `models` joins the list of commands · task 4.
- `govkit/docs/action-command.md` · agents calling the command · users · the `models` command and the `hand` options `--model`/`--thinking` are in its command table · task 5.
- `govkit/records/README.md` ("Where each thing lives") · readers of the records · users · a change's model choice lives on the records branch under `models/<plan>.yaml` · task 5.
- `govkit/trace.md` · whoever checks what serves which requirement · policy · the new requirement has its row naming `models.mjs`, `launch.mjs` and `hand.mjs`; the execution row no longer gives them to "Tasks go to a fresh worker" · task 5.
- `govkit/needs.md` (E6, A11) · whoever reads what the cards need of commands · policy · the model for a role comes from the four levels, not the kit's file alone · task 5.

### 1. Resolve each role's model from four levels
Realizes: The owner chooses which model each role uses
Read: `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/store.mjs`, `govkit/bin/lib/paths.mjs`, `govkit/bin/lib/yaml.mjs`, `govkit/config/model-roles.yaml`, `tests/govkit/launch.test.mjs`, `legacy/bin/lib/model-roles.mjs`, `govkit.yaml`
- 1.1 `govkit/bin/lib/config.mjs`: `models` is a setting; each key is a role name mapping to `model` and/or `thinking` (non-empty strings); anything else is refused as malformed, naming the key.
- 1.2 new: `govkit/bin/lib/models.mjs`: given the kit folder, the repository, the environment, an optional plan name and an optional one-hand-over choice, it gives each role's model and effort with the level each came from (kit, host, project, change, hand-over), the narrowest level winning for model and for effort separately. The host file is `$XDG_CONFIG_HOME/govkit/model-roles.yaml` when that variable is an absolute path in the environment the caller gives, else `$HOME/.config/govkit/model-roles.yaml` from that same environment; with neither variable there is no host choice (the host's home folder is never looked up another way), and an absent file means no choice. The host file names only `default` per role, as `model` and/or `thinking`; any other tier or a `role:` reference is refused as unreadable. A setting is read in YAML block form (an inline `{…}` value is not the kit's YAML); the project's choice is `models` in `govkit.yaml` at the default branch; the change's is `models/<plan>.yaml` on the records branch. Only the kit's file maps workflows to roles. A file or setting that cannot be read, or that names a role the kit lacks, throws an error naming the place and the fault.
- 1.3 `govkit/bin/lib/launch.mjs`: `resolveRole` takes the model and effort from `models.mjs`, so a caller gets the role, the provider, the model, the effort and where each was chosen; its new arguments are optional, so `hand` works unchanged until task 2.
- 1.4 new: `tests/govkit/models.test.mjs`: the order of the levels, the separate model and effort, and each refusal, as the Tests section says; the scratch repository and host folder are removed even on failure.
- 1.5 `tests/govkit/launch.test.mjs`: the `resolveRole` test matches the new interface; with no choices the kit defaults are unchanged.
- 1.6 `tests/govkit/fixtures.mjs`: the environment the tests give the kit points the host folder at a scratch folder (or carries neither variable), so no existing test reads the owner's own host file.
- 1.7 `govkit.yaml`: the check runs `tests/govkit/models.test.mjs`.
Proof: `node --test tests/govkit/models.test.mjs tests/govkit/launch.test.mjs` passes.
Where: a worker.

### 2. A single hand-over takes a model
Realizes: The owner chooses which model each role uses
Read: `govkit/bin/govkit.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/hand.test.mjs`
- 2.1 `govkit/bin/govkit.mjs`: `govkit hand` accepts `--model <id>` and `--thinking <effort>` (either or both), shown in its usage line.
- 2.2 `govkit/bin/lib/hand.mjs`: the hand-over runs on the model and effort resolved for its role with the plan's change choice and the one-hand-over choice; `no-such-model` names the model and the level that chose it; a choice that cannot be read refuses the hand-over before anything is written, naming the place and the fault; the hand record keeps the level beside the model.
- 2.3 `tests/govkit/hand.test.mjs`: one test: `--model` runs the hand-over on that model and the next hand-over without it is back on the role's choice; a change's choice on the records branch reaches a hand-over of that plan; a refused unavailable model names its level and writes nothing.
Proof: `node --test --test-name-pattern "model" tests/govkit/hand.test.mjs` passes.
Where: a worker.

### 3. Show the models and set a change's choice
Realizes: The owner chooses which model each role uses
Read: `govkit/bin/govkit.mjs`, `govkit/bin/lib/follow-up.mjs`, `govkit/bin/lib/store.mjs`, `govkit/bin/lib/target.mjs`
- 3.1 `govkit/bin/lib/models.mjs`: `govkit models [<plan>]` prints each role with its model, effort, the level each came from (with a plan, its change's choices included) and the work it covers (the hand-over units), saying for `planner` and `live-check` that no hand-over the kit starts runs on it; `govkit models set <plan> <role> [--model <id>] [--thinking <effort>] --owner "<their words>"` writes `models/<plan>.yaml` on the records branch in one commit whose message holds the owner's words, keeping the words in the file beside the choice; it refuses, committing nothing, without `--owner`, without `--model` or `--thinking`, or for a role the kit lacks.
- 3.2 `govkit/bin/govkit.mjs`: the `models` verb and its two forms are in the verbs, the usage, the help example and the dispatch.
- 3.3 `tests/govkit/models.test.mjs`: `set` commits the choice with the owner's words and the listing shows it as the change's; `set` without words or for an unknown role commits nothing.
Proof: `node --test tests/govkit/models.test.mjs` passes.
Where: a worker.

### 4. Say where models are chosen
Realizes: The owner chooses which model each role uses; Tasks go to a fresh worker unless the work is small
Read: `govkit/docs/hand-over.md`, `govkit/rules/independent-review.md`, `govkit/docs/install-and-update.md`, `govkit/config/model-roles.yaml`, `AGENTS.md`, `govkit/docs/placement.md`
- 4.1 `govkit/docs/hand-over.md`: the worker's model is the one chosen for its role at the narrowest level; the levels, which work each role covers (no hand-over the kit starts runs on `planner` or `live-check`), a setting's block form, the options and the refusals are stated once.
- 4.2 `govkit/rules/independent-review.md`: its paragraph on models says the owner chooses them per role at the four levels and that choice by difficulty is still open.
- 4.3 `govkit/docs/install-and-update.md`: a project chooses its models in `govkit.yaml` and the host in its own file, not by editing the kit's file.
- 4.4 `govkit/config/model-roles.yaml`: its header says these are the defaults, which the host, project and change override, and that only this file maps work to roles.
- 4.5 `AGENTS.md`: `model-selection` is among the concerns that hold at every stage, it lists ten capabilities, and `models` is among the commands listed.
Proof: `node govkit/bin/check-cards.mjs` exits 0.
Where: a worker.

### 5. Name the new command and choice where the kit is described
Realizes: The owner chooses which model each role uses; Tasks go to a fresh worker unless the work is small
Read: `govkit/docs/action-command.md`, `govkit/records/README.md`, `govkit/trace.md`, `govkit/needs.md`
- 5.1 `govkit/docs/action-command.md`: its command table has `models` (both forms) and the `hand` options `--model` and `--thinking`.
- 5.2 `govkit/records/README.md`: a change's model choice is listed as living on the records branch under `models/<plan>.yaml`.
- 5.3 `govkit/trace.md`: the requirement "The owner chooses which model each role uses" has its row naming the parts that serve it; the execution row for "Tasks go to a fresh worker unless the work is small" no longer names the model parts.
- 5.4 `govkit/needs.md`: E6 and A11 say the model for a role comes from the kit, host, project, change and hand-over choices.
Proof: `node govkit/bin/check-cards.mjs` exits 0.
Where: a worker.

### 6. The project's check completes on this change
Realizes: The owner chooses which model each role uses
Read: `govkit.yaml`, `tests/govkit/fixtures.mjs`, `tests/govkit/hand.test.mjs`, `tests/govkit/git-store.test.mjs`, `tests/govkit/models.test.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/launch.mjs`
- 6.1 (no file): the test file that stops the project's check (twice its output ended at test 165, "commitRecords refuses a new ledger that does not parse", and then nothing until the 300 s limit) is found by running the check's files one at a time, each under its own short limit, and the same file is run once at the default branch's code to show whether this change causes the stop; the evidence names the file, the test and the cause.
- 6.2 `tests/govkit/hand.test.mjs` (or the file 6.1 names, where the cause is): when this change causes the stop, it no longer does: no test waits on a process, a prompt or a lock that this change's code or fixtures left behind. When the default branch stops the same way, nothing is changed and the evidence says so, as a blocker.
Proof: `node --test --test-timeout=110000 tests/govkit/hand.test.mjs` exits 0 (the check reports files in its list's order, and `hand.test.mjs`, which this change edits, comes right after `git-store.test.mjs`, whose test 165 was the last output; if 6.1 names another file, the evidence says so and gives its run).
Where: a worker.
