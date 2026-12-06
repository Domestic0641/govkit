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

---

entry: 2
kind: plan-review
record: plan-ledger
plan: model-selection
action: plan-review
route: findings
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: none needed
base: e9ccf18ce
summary: The meaning is sound and the level is right; three task-level gaps are open: tests would read the real host file, five documents that state what changes are not named, and two listed roles are used by no hand-over.
reviewer: independent · claude-bridge/claude-fable-5-2
level: review
meaning-unchanged: yes

## Read
At e9ccf18ce: the packet whole (purposes model-selection and execution, the item, execution's requirements, research #15, the plan's Meaning and Tasks, the rules and both standards). In the repository: `govkit/bin/lib/launch.mjs`, `config.mjs`, `store.mjs`, `paths.mjs`, `govkit/bin/govkit.mjs`, `hand.mjs` (lines 15-60, 225-335), `yaml.mjs` (scalars), `govkit/config/model-roles.yaml`, `govkit.yaml`, `govkit/install-manifest.txt`, `govkit/rules/independent-review.md`, `govkit/docs/hand-over.md` 90-110, `govkit/records/README.md`, `govkit/trace.md` (execution), `govkit/needs.md` (A11, E6), `tests/govkit/fixtures.mjs` (`ctx`), and searches of `tests/govkit/`, `govkit/` and `capabilities/` for "model", `resolveRole`, `model-roles`, `HOME` and `parseConfig`. No test was run.

## Do the tasks carry the whole meaning and nothing more?
Each of the eight model-selection scenarios has a task: the order of the levels and the unreadable choice in task 1, one hand-over and the model not offered in task 2, the change's choice and the listing in task 3; the project choice surviving an update rests on the existing install test, which does assert that `govkit.yaml` is as it was (`tests/govkit/install.test.mjs:84`). The two requirement files are written by the command at completion (capability completion, "each requirement its items add, change or remove is written"), so no task needs to. Every file the tasks name exists; `models.mjs` and `models.test.mjs` are marked new. Each proof is one file or one filtered file and reads as short; the pattern "model" in task 2's proof also matches the existing refusals test, which is right since 2.2 changes that refusal. Every Where line sends the task to a worker. A cheap executor can do tasks 2 to 4 as written; task 1 leaves where the host folder comes from open enough to break other tests (see finding 1), and two listed roles reach no hand-over (see finding 3). Nothing in the tasks goes beyond the meaning.

## Are the Tests and Documentation sections sound?
Tests: each line names the behaviour, the risk, the method and the task; all are small and in-process, the fake launcher is reused, cleanup is asked for in 1.4, and the absence of a testing guide is stated. Sound, except that nothing keeps the existing tests away from the real host file (finding 1). That `hand` passes the plan's change choice to the resolver has no planned test (a note). Documentation: the five documents named each give file, reader, kind and point, and the points are right for those files (`hand-over.md:100-102` and `independent-review.md:98-101` do say today what the plan says they say). But five other places state what this change alters and are not named (finding 2).

## Are the stated risks true, and what was left out?
- Settings read from the default branch: true (`readConfig(repo, ref)` reads with git at a ref, `config.mjs:59`).
- The host check works only under Paseo: true (`hasModel` returns null for the command-line form, `launch.mjs:85`). The scenario "A model the host does not offer" is therefore shown only under Paseo; the plan says so in what the owner approved (a note).
- Two machines, two models: true, and limited as claimed: `hand.json`, the reviewer line and the worker line already name the model.
- A broken host file stops every hand-over: true, and limited to hand-overs and the new listing as long as nothing else reads the file.
- The open move-from-old-kit plan: the branch `change/move-from-old-kit` and its item exist; `parseConfig` does refuse an unknown top-level key today, so keeping model settings out of that plan is the right guard.

Left out:
- The host file reaches the tests. The fixtures' context has no `HOME` (`tests/govkit/fixtures.mjs:29`), and the kit's existing pattern is `env.HOME ?? homedir()` (`measure.mjs:53`). A resolver written that way makes every existing hand test, and so the check before each merge, read the owner's real `~/.config/govkit/model-roles.yaml` once the owner writes one: a worker model outside the fake launcher's list refuses those hand-overs (finding 1).
- Model and effort chosen apart can pair a model with an effort it does not accept (the host sets the effort, a change swaps the model); it shows only as a failed start. Harmless enough to leave.
- One hand-over's choice carries no owner's words, unlike the change's; only the level "hand-over" beside the model shows it. Offered below as an improvement.
- The plan's notation `<role>: {model: <id>, thinking: <effort>}` is not readable by the kit's YAML reader, which takes `{…}` as JSON only (`yaml.mjs`, `scalar`); written so in `govkit.yaml` it would be refused as malformed (a note).

Research #15 against the repository: its facts hold (`launch.mjs:14`, `hand.mjs:276`, `config.mjs` TOP). It did not list `govkit/trace.md`, `govkit/needs.md`, `govkit/records/README.md` and `govkit/docs/action-command.md`, which also state where a model comes from or where records live (finding 2). No hand-over uses the roles `planner` and `live-check`: a search of `govkit/bin` finds neither name outside the role file (finding 3).

## Can the tasks deliver the meaning and serve the purposes?
Yes, once the findings are settled. The four levels, the separate model and effort, the refusals and the listing are each built and tested by a task, and the choices sit where the meaning says: the project's in `govkit.yaml`, which install and update leave alone; the change's on the records branch, where `commitRecords` accepts a path that is not a ledger (`recordOf` returns null for `models/…`), and a plan name cannot be reused (`plan-exists`, `action.mjs:271`), so an old change's choice cannot reach a later one. The meaning delivers the item and serves both purposes: the owner chooses and can see what applies; execution keeps who does the work and loses only its sentence on models. Execution's other requirements (R1's two scenarios, R5, R6) stay true: nothing in the tasks touches who works, the branch or what a worker returns. The item removes R1's scenario "Which model does the work" by restating R1 without it, and model-selection's new requirement covers it. One weakness for the purpose's success ("the owner can tell which that is"): the listing will show `planner` and `live-check` with a model though the kit starts nothing on them (finding 3).

## Is the plan's level right?
Yes: review. It reaches every hand-over in every project and a wrong order would be hard to notice later, which rules out a check; the code is small, bounded, easy to undo and its order is tested directly, the design follows the old kit's proven layers, and nothing reaches data or outside people, so a challenge would add little. The Why line says this.

## What could be improved
- A model named for one hand-over is recorded without the owner's words · why: only the owner chooses a model, and `--model` on a hand-over can be passed by an agent on its own with nothing but the level "hand-over" to show for it; the change's choice already requires the words · seen: plan model-selection, "One hand-over" and task 2.1; `govkit/needs.md` A11 · for: model-selection
- The project settings reader has no test of its own · why: `parseConfig` refuses and defaults in a dozen ways and no test in `tests/govkit/` names it, so a slip in it shows only through other commands · seen: a search of `tests/govkit/` for `parseConfig` and `readConfig` finds nothing · for: distribution

## Findings
- [corrected] Task 1 does not say that the host folder is taken only from the environment the caller gives, and no step keeps existing tests off the real host file: the test context has no `HOME`, and the kit's usual `env.HOME ?? homedir()` would make `hand.test.mjs` and `launch.test.mjs` (and the project's check) read the owner's own `~/.config/govkit/model-roles.yaml`, failing or passing by what the owner chose. Task 1.2 should state where the folder comes from when the given environment has neither variable, and 1.5 (with a step for `tests/govkit/fixtures.mjs` or `hand.test.mjs`) that the tests point it at a scratch folder · evidence: `tests/govkit/fixtures.mjs:29`, `govkit/bin/lib/measure.mjs:53`, `tests/govkit/hand.test.mjs:39-54`, plan tasks 1.2 and 1.5 · touches: tasks · why: 1.2 takes the host folder only from the given environment, with no host choice when neither variable is set, and 1.6 keeps tests off the owner's file
- [corrected] Five places that state what this change alters are named by no Documentation line and no step: `govkit/records/README.md` (its table of what lives on the records branch lacks `models/<plan>.yaml`), `govkit/docs/action-command.md` (its command table lacks `models` and the new `hand` options), `govkit/trace.md` (no row for the new requirement, and the execution row still gives `config/model-roles.yaml` and `launch.mjs` to "Tasks go to a fresh worker"), `govkit/needs.md` (E6 and A11 name the roles file as the only source), and `AGENTS.md` "it lists nine capabilities" (ten after this). Step 4.6 has no file and names none of them · evidence: `govkit/records/README.md` "Where each thing lives", `govkit/docs/action-command.md:16`, `govkit/trace.md:40`, `govkit/needs.md:26,86`, `AGENTS.md:222` · touches: tasks · why: task 5 and the Documentation lines now name records/README.md, action-command.md, trace.md, needs.md, and 4.5 the capability count
- [corrected] The roles `planner` and `live-check` are offered for choosing and will be listed with a model, but no hand-over runs on either (the units use only worker, plan-reviewer and delivery-reviewer), and the plan itself leaves the planning session's model out. An owner who sets the planner's model expecting the fresh delivery review to follow (the rule says it "runs on the planner's model") gets no change. The listing in 3.1 and the document in 4.1 should say which work each role covers and that the kit starts nothing on these two; the planner may judge that the summary's list of roles needs the same word · evidence: `govkit/bin/lib/hand.mjs:27` (WORKFLOW), `govkit/config/model-roles.yaml`, `govkit/rules/independent-review.md:61-62`, plan "Executive summary" line 1 and "Not included" · touches: tasks · why: 3.1 and 4.1 now say which work each role covers and that no hand-over the kit starts runs on planner or live-check
- [note] The inline form `<role>: {model: <id>, thinking: <effort>}` shown in the plan is not readable by the kit's YAML reader (a value starting `{` is parsed as JSON); the documents of 4.1 and 4.3 should show the block form, and 1.4 can include the case · evidence: `govkit/bin/lib/yaml.mjs` (`scalar`)
- [note] Task 1.3 changes `resolveRole`, which `hand.mjs:276` calls and task 2 changes later; the new arguments should be optional so that `hand` keeps working between the two tasks · evidence: `govkit/bin/lib/hand.mjs:276`
- [note] That `hand` passes the plan's name to the resolver, so a change's choice reaches a real hand-over, has no planned test (2.3 tests only `--model`); the executor's own test under the testing standard should cover it · evidence: plan Tests, task 2.3
- [note] The host file is "the kit's shape without the workflow lists", but 1.2 does not say what a `first-line` or `extraordinary` tier, or a `default: {role: …}`, in it means; refusing them as unreadable fits "one model and effort per role" · evidence: plan "What changes where", `govkit/config/model-roles.yaml`
- [note] On the plain command line a model the host does not offer is not refused before the start, so that scenario holds only under Paseo; the plan states it as an assumption the owner approved · evidence: `govkit/bin/lib/launch.mjs:85`
