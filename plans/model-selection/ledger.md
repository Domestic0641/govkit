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

---

entry: 3
kind: evidence
record: plan-ledger
plan: model-selection
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: none needed
base: e0483cc36
summary: Roles resolve from kit, host, project, change and hand-over levels
task: 1
outcome: done
worker: tasks-20261206140118 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/config.mjs`: `models` is a setting (`<role>: {model, thinking}`, block form); any other key, a non-string or empty value, an empty role entry or an inline `{…}` is refused as malformed naming the key. `govkit/bin/lib/yaml.mjs` gained `inlineMapAt` (finds an inline `{…}` value); `govkit/bin/lib/paths.mjs` gained `modelsFile(plan)`.
- new `govkit/bin/lib/models.mjs`: `resolveModels({kitRoot, repo, env, plan, handOver})` gives each role's model and effort with `modelLevel`/`thinkingLevel` (kit, host, project, change, hand-over), narrowest winning for each separately; `hostFile(env)` (absolute `XDG_CONFIG_HOME`, else `$HOME/.config/govkit/model-roles.yaml` from the given env, else none); host file limited to `default` with `model`/`thinking`; project from `govkit.yaml` at `defaultOrHead`; change from `models/<plan>.yaml` on the records branch; every unreadable file or setting or unknown role throws an error naming the place and the fault.
- `govkit/bin/lib/launch.mjs`: `resolveRole(kitRoot, workflow, {repo, env, plan, choice})` now takes model and effort from `models.mjs` and returns the two levels as well; the options are optional.
- new `tests/govkit/models.test.mjs` (order of levels, separate model/effort, host-file location rules, each refusal; scratch repository and host folder removed in `finally`); `tests/govkit/launch.test.mjs` `resolveRole` test now expects the `kit` levels; `tests/govkit/fixtures.mjs`: `NOLAUNCH` carries `XDG_CONFIG_HOME` set to a scratch path that is never made (`NO_HOST_CONFIG`), so no test reads the owner's host file; `govkit.yaml`: the check runs `tests/govkit/models.test.mjs`.

## Proof observed
`node --test tests/govkit/models.test.mjs tests/govkit/launch.test.mjs`: 20 tests, 0 failed. passed

## Differs from the task
no. Detail: `resolveRole`'s result gains `modelLevel` and `thinkingLevel`, which 1.3 asks for ("where each was chosen"); `hand.test.mjs`'s one CLI call that used `process.env` now also sets `XDG_CONFIG_HOME` to `NO_HOST_CONFIG` (part of 1.6's aim).

## What could be improved
- A relative `XDG_CONFIG_HOME` is silently ignored for `$HOME` (as the task says); `govkit models` does not say which host file it read or that none was found · why: an owner whose host choice is not taking effect has no way to see the path in use · seen: `govkit/bin/lib/models.mjs` `hostFile` and `modelsList` · for: model-selection

## Findings
none

---

entry: 4
kind: evidence
record: plan-ledger
plan: model-selection
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: none needed
base: e0483cc36
summary: A single hand-over takes --model and --thinking
task: 2
outcome: done
worker: tasks-20261206140118 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/govkit.mjs`: `govkit hand` accepts `--model <id>` and `--thinking <effort>` (usage line, header comment, allowed options, passed to `hand`).
- `govkit/bin/lib/hand.mjs`: `hand` resolves the unit's role with `resolveRole(..., {repo, env, plan: <the plan>, choice: {model, thinking}})`; an unreadable choice refuses `bad-model-choice` before anything is written, naming the place and fault; `no-such-model` now names the model and the level that chose it; `hand.json` keeps `modelLevel` and `thinkingLevel` beside model and thinking. The unit-to-workflow map now comes from `UNIT_WORKFLOW` in `models.mjs` (so `govkit models` can name the work each role covers).
- `tests/govkit/hand.test.mjs`: one test `model: …`: `--model`/`--thinking` run one hand-over on that model and the next is back on the kit choice; a change's choice written with `modelsSet` on the records branch reaches the next hand-over (level `change` in `hand.json`); a model the host does not offer is refused naming the model and its level (change, hand-over) with no hand folder written; an unreadable project `models` setting refuses `bad-model-choice`, nothing written.

## Proof observed
`node --test --test-name-pattern "model" tests/govkit/hand.test.mjs`: 2 tests (the new one and the existing refusals test whose name has "model"), 0 failed. passed

## Differs from the task
no. The new test also covers the unreadable-choice refusal of 2.2 and the plan-review note about the change's choice reaching a real hand-over.

## What could be improved
none

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: model-selection
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: none needed
base: e0483cc36
summary: govkit models lists each role; models set records a change's choice
task: 3
outcome: done
worker: tasks-20261206140118 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/models.mjs`: `modelsList(ctx, {plan})` prints each role with model, effort, the level of each and the hand-over units it covers (`planner` and `live-check`: "no hand-over the kit starts runs on it"), with the change's choices when a plan is given; `modelsSet(ctx, {plan, role, model, thinking, owner})` writes `models/<plan>.yaml` on the records branch in one commit (message holds `Owner: <words>`; the file keeps the words beside the role's choice; the role's entry is replaced whole, other roles kept) and refuses, committing nothing, without `--owner`, without `--model`/`--thinking`, for an unknown role (with a did-you-mean), for a bad plan name or an unreadable existing file.
- `govkit/bin/govkit.mjs`: the `models` verb, both forms, in `VERBS`, usage, the help example, the allowed options and the dispatch.
- `tests/govkit/models.test.mjs`: `set` commits one commit with the owner's words and the listing shows it as the change's; `set` without words, without a choice or for an unknown role commits nothing (no records branch exists afterwards).

## Proof observed
`node --test tests/govkit/models.test.mjs`: 5 tests, 0 failed. passed

## Differs from the task
no. Detail: setting a role again replaces that role's entry whole (the task did not say; this keeps the owner's words true to the choice), and the output of `models` was checked by hand against the real kit (`node govkit/bin/govkit.mjs models`).

## What could be improved
none

## Findings
- [note] `govkit models` and `models set` run from any checkout, not in the plan's worktree, because the records branch and the default branch's `govkit.yaml` are shared; `models set` does not check that the plan exists · evidence: `govkit/bin/govkit.mjs` (`named` has no `models` entry), `govkit/bin/lib/models.mjs` `modelsSet`

---

entry: 6
kind: evidence
record: plan-ledger
plan: model-selection
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: none needed
base: e0483cc36
summary: Documented where models are chosen
task: 4
outcome: done
worker: tasks-20261206140118 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/docs/hand-over.md` (readers: agents handing work and the owner): the worker line and the roles list now point to the choice at the narrowest level, and a new section "Models" states once the five levels with where each is written, the host file's location and shape, block form, `govkit models`, `models set`, the `--model`/`--thinking` options, the refusals, that no hand-over the kit starts runs on `planner` or `live-check`, and that choice by difficulty is still open.
- `govkit/rules/independent-review.md` ("What this does not decide"): models are chosen per role by the owner at the host, project, change and hand-over levels; choice by difficulty is still open.
- `govkit/docs/install-and-update.md` (owners): new "Choosing models": a project uses `models` in `govkit.yaml`, the host uses its own file, never the kit's `config/model-roles.yaml`; an update leaves both alone.
- `govkit/config/model-roles.yaml`: header says these are the defaults, overridden by the host, project, change and hand-over, and that only this file maps work to roles.
- `AGENTS.md`: `model-selection` among the concerns held at every stage, ten capabilities, `models` among the commands.

## Proof observed
`node govkit/bin/check-cards.mjs`: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems", exit 0. passed

## Differs from the task
no. Detail: the capability file `capabilities/model-selection.md` does not exist in this worktree yet, so the references to "the capability model-selection" and the count of ten capabilities rely on its arriving with the merge, as the plan has it.

## What could be improved
none

## Findings
- [note] AGENTS.md says "ten capabilities" and names `model-selection`, but `capabilities/` holds nine files until the change's merge adds `model-selection.md` · evidence: `ls capabilities` (authority, completion, distribution, execution, owner-approvals, planning, records, research, review)

---

entry: 7
kind: evidence
record: plan-ledger
plan: model-selection
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: none needed
base: e0483cc36
summary: Named the new command and choice where the kit is described
task: 5
outcome: done
worker: tasks-20261206140118 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/docs/action-command.md` (readers: agents calling the command): the command table has `govkit models` (both forms) and the `hand` options `--model` and `--thinking`.
- `govkit/records/README.md`: "Where each thing lives" lists a change's model choice as `models/<plan>.yaml` on the records branch (rewritten whole, not a ledger).
- `govkit/trace.md`: a new `model-selection` table with the row for "The owner chooses which model each role uses" (`models.mjs`, `launch.mjs`, `hand.mjs`, `config.mjs`, the kit's roles file, `docs/hand-over.md`); the execution row for "Tasks go to a fresh worker unless the work is small" no longer names the roles file and `launch.mjs`.
- `govkit/needs.md`: E6 and A11 say the model for a role comes from the kit, host, project, change and hand-over choices (A11 also points to `docs/hand-over.md`).

## Proof observed
`node govkit/bin/check-cards.mjs`: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems", exit 0. Also `node --test tests/govkit/convenience.test.mjs tests/govkit/install.test.mjs`: 15 passed, 0 failed (run once to see that the usage change broke nothing). passed

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 8
kind: delivery-review
record: plan-ledger
plan: model-selection
action: delivery-review
route: findings
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: none needed
base: 322bfdd27
summary: All five tasks delivered as planned and every proof passed; the project check timed out at 300 s, so the change has no complete pass of the whole suite yet.
reviewer: independent · claude-bridge/claude-opus-5-5

## Proofs run
- task 1 · `node --test tests/govkit/models.test.mjs tests/govkit/launch.test.mjs` · exit 0 · 2.4 s
    # Subtest: models set without words, without a choice, or for an unknown role commits nothing
    ok 20 - models set without words, without a choice, or for an unknown role commits nothing
      ---
      duration_ms: 53.796308
      type: 'test'
      ...
    1..20
    # tests 20
    # suites 0
    # pass 20
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2314.687558
- task 2 · `node --test --test-name-pattern "model" tests/govkit/hand.test.mjs` · exit 0 · 7.6 s
    # Subtest: model: --model runs one hand-over on that model, a change's choice reaches its hand-overs, a refused model names its level and writes nothing
    ok 2 - model: --model runs one hand-over on that model, a change's choice reaches its hand-overs, a refused model names its level and writes nothing
      ---
      duration_ms: 3830.789624
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7535.418209
- task 3 · `node --test tests/govkit/models.test.mjs` · exit 0 · 1 s
    # Subtest: models set without words, without a choice, or for an unknown role commits nothing
    ok 5 - models set without words, without a choice, or for an unknown role commits nothing
      ---
      duration_ms: 34.210676
      type: 'test'
      ...
    1..5
    # tests 5
    # suites 0
    # pass 5
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 973.922608
- task 4 · `node govkit/bin/check-cards.mjs` · exit 0 · 0.1 s
    6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems
- task 5 · `node govkit/bin/check-cards.mjs` · exit 0 · 0.1 s
    6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems

## Mechanical check
- Size: 21 files changed, +495 -49 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 3): no. Detail: `resolveRole`'s result gains `modelLevel` and `thinkingLevel`, which 1.3 asks for ("where each was chosen"); `hand.test.mjs`'s one CLI call that used `process.env` now also sets `XDG_CONFIG_HOME` to `NO_HOST_CONFIG` (part of 1.6's aim)., task 2 (entry 4): no. The new test also covers the unreadable-choice refusal of 2.2 and the plan-review note about the change's choice reaching a real hand-over., task 3 (entry 5): no. Detail: setting a role again replaces that role's entry whole (the task did not say; this keeps the owner's words true to the choice), and the output of `models` was checked by hand against the real kit (`node govkit/bin/govkit.mjs models`)., task 4 (entry 6): no. Detail: the capability file `capabilities/model-selection.md` does not exist in this worktree yet, so the references to "the capability model-selection" and the count of ten capabilities rely on its arriving with the merge, as the plan has it.
- Open or note findings in the evidence: 5.1 [note] `govkit models` and `models set` run from any checkout, not in the plan's worktree, because the records branch and the default branch's `govkit.yaml` are shared; `models set` does not check that the plan exists · evidence: `govkit/bin/govkit.mjs` (`named` has no `models` entry), `govkit/bin/lib/models.mjs` `modelsSet`, 6.1 [note] AGENTS.md says "ten capabilities" and names `model-selection`, but `capabilities/` holds nine files until the change's merge adds `model-selection.md` · evidence: `ls capabilities` (authority, completion, distribution, execution, owner-approvals, planning, records, research, review)
- Project check: `node --test tests/govkit/action.test.mjs tests/govkit/check-route.test.mjs tests/govkit/foot.test.mjs tests/govkit/migrate.test.mjs tests/govkit/convenience.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/complete.test.mjs tests/govkit/deliver.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/framework.test.mjs tests/govkit/git-store.test.mjs tests/govkit/hand.test.mjs tests/govkit/install.test.mjs tests/govkit/integrate.test.mjs tests/govkit/launch.test.mjs tests/govkit/models.test.mjs tests/govkit/open.test.mjs tests/govkit/plan.test.mjs tests/govkit/record.test.mjs tests/govkit/records.test.mjs tests/govkit/release.test.mjs tests/govkit/render.test.mjs tests/govkit/usage.test.mjs` failed (timed out after 300 s) · 300.1 s
      duration_ms: 52.81182
      type: 'test'
      ...
    # Subtest: commitRecords refuses a stale text that would overwrite another writer, also when the tip moves after the first check
    ok 164 - commitRecords refuses a stale text that would overwrite another writer, also when the tip moves after the first check
      ---
      duration_ms: 163.385969
      type: 'test'
      ...
    # Subtest: commitRecords refuses a new ledger that does not parse
    ok 165 - commitRecords refuses a new ledger that does not parse
      ---
      duration_ms: 59.784981
      type: 'test'
      ...
- Proof lines: task 1 03ae5b7f20ea; task 2 83691e466642; task 3 d9af808d98c5; task 4 55bee28a6553; task 5 55bee28a6553
- Checked on: code 1acfc7942e7d92b7eda9682719d791deeba1818e · default branch d052768de7b424f787790726e6b1240ea0e23488 · project check timed out
flags: differs from the task, task 1; differs from the task, task 2; differs from the task, task 3; differs from the task, task 4; project check timed out

## What was read and what the check flagged?
Read the mechanical check, the plan (tasks 1 to 5, Tests and Documentation sections, the scenario table), evidence entries 3 to 7, the changed-file list and the diff e0483cc36..322bfdd27 file by file. Also read `govkit/bin/lib/models.mjs` whole, and earlier project-check timings in the plans' ledgers on this branch (passed at 194.9 s, 209.7 s and 251.2 s, against a 300 s limit).

The check flagged: "differs from the task" for tasks 1 to 4, each answered "no" with a detail that stays within its task (judged below); two notes from the evidence (`models` runs from any checkout and does not check that the plan exists; AGENTS.md says ten capabilities before `capabilities/model-selection.md` exists); and the project check timed out at 300 s. Every task's proof exited 0.

## Is each task delivered as planned?
- Task 1 (resolve each role's model from four levels): delivered. `config.mjs` accepts `models` with only `model`/`thinking`, non-empty strings, block form, and names the key when it refuses. The new `models.mjs` `resolveModels` layers host, project (from `govkit.yaml` at `defaultOrHead`), change (`models/<plan>.yaml` on the records branch) and one hand-over over the kit, for the model and the effort separately. `hostFile` follows 1.2 exactly (absolute `XDG_CONFIG_HOME`, else `HOME` from the given env, else none). The host file allows only `default` with `model`/`thinking`. Unknown roles and unreadable text throw, naming the place. `launch.mjs` `resolveRole` takes optional options and returns `modelLevel`/`thinkingLevel`. `fixtures.mjs` `NOLAUNCH` sets `XDG_CONFIG_HOME` to a scratch path that is never created, and `govkit.yaml` adds `models.test.mjs` to the check. The proof passed: 20 tests.
- Task 2 (a single hand-over takes a model): delivered. `govkit.mjs` accepts `--model`/`--thinking` for `hand` and shows them in the usage. `hand.mjs` resolves the role with the plan's change choice and the hand-over choice, refuses `bad-model-choice` before anything is written, names the level in `no-such-model`, and writes `modelLevel`/`thinkingLevel` into `hand.json` on both paths. Moving the unit-to-workflow map into `models.mjs` as `UNIT_WORKFLOW` keeps the same values. The proof passed: 2 tests, including the new one.
- Task 3 (show the models and set a change's choice): delivered. `modelsList` prints each role's model, effort, levels and units covered, and says "no hand-over the kit starts runs on it" for `planner` and `live-check`. `modelsSet` makes one commit on the records branch with `Owner: <words>` in the message and the words in the file. It refuses with nothing committed when the words, the choice or a known role is missing, and checks for a stale file through `expect`. Replacing the role's entry whole is undocumented by the task, but it is inside the task and is documented in `hand-over.md`. The verb, usage, example, options, arity and dispatch are all in `govkit.mjs`. The proof passed: 5 tests.
- Task 4 (say where models are chosen): delivered. All five files changed as their steps say. The proof is `check-cards` exit 0, which shows only that the cards still load; the wording was judged by reading (see the documents section).
- Task 5 (name the new command where the kit is described): delivered. `action-command.md`, `records/README.md`, `trace.md` and `needs.md` (E6, A11) changed as their steps say. The proof is `check-cards` exit 0.

## Did anything unplanned change?
No. Every changed file is named by a step or a Read line (the mechanical check says none unnamed). `yaml.mjs` (`inlineMapAt`) and `paths.mjs` (`modelsFile`) are on task 1's Read line and serve 1.1/1.2. The diff stat's `plans/model-selection/ledger.md` is the plan's own record. The `hand.test.mjs` change to the CLI test's env (`XDG_CONFIG_HOME: NO_HOST_CONFIG`) serves 1.6's aim. The `WORKFLOW` to `UNIT_WORKFLOW` move in `hand.mjs` is inside tasks 2 and 3 and does not change behaviour.

## Were the planned tests and documents made?
Tests: all planned tests were written and their proofs ran.
- The order of levels and separate model/effort: `models.test.mjs`, "the narrowest level wins…".
- The host file's location: "the host file: XDG_CONFIG_HOME…".
- Each unreadable place (host file, `models` setting, change file, unknown role): "…cannot be read is refused…".
- `models set` and the listing: two tests.
- One hand-over's `--model`, the change choice reaching a hand-over, and refusals that name the level and write nothing: `hand.test.mjs`, the "model: …" test.
- The `launch.test.mjs` `resolveRole` change goes only as far as the new interface.
- The update keeping `govkit.yaml` relies on `install.test.mjs`, as the plan says.

Cleanup: the scratch host folder is removed in `finally`, and `inRepo` removes the repository. `NO_HOST_CONFIG` is never created.

Documents: each makes its planned point to its reader and is true of the code read.
- `hand-over.md` "Models": the levels table, block form, the host file's shape, both commands, the options, both refusals, and the plain-command-line limit on `no-such-model`. All of these match `models.mjs`/`hand.mjs`.
- `independent-review.md`: owner choice at four levels above the kit; choice by difficulty is still open.
- `install-and-update.md`: `models` in `govkit.yaml`, the host's own file, and not the kit's file.
- `config/model-roles.yaml` header: these are defaults, overridden by the other levels; only this file maps work to roles.
- `AGENTS.md`: ten capabilities, `model-selection` as a concern at every stage, and `models` among the commands. This is true once the merge adds the capability file, as the evidence's note says.
- `action-command.md`, `records/README.md`, `trace.md` and `needs.md` E6/A11: as planned.

## Is each scenario shown by evidence?
- Nothing chosen: shown. In `models.test.mjs` the first assertion gives the kit defaults, and `launch.test.mjs` gives the kit levels. In `hand.test.mjs` the next hand-over is back on sonnet/medium at level kit.
- Chosen for the host: shown in-process, where the host file gives the model and effort at level host. A hand-over reads `ctx.env`, which the CLI sets to `process.env` (`govkit.mjs:110`), so every project on the host reads the same file.
- Chosen for a project: shown. The project level overrides the host's model and leaves the host's effort. The update keeping it relies on the existing install tests, where the update never writes `govkit.yaml`.
- Chosen for one change: shown. `modelsSet` then a hand-over of that plan gives model fable at level change (`hand.test.mjs`). Another plan does not see it, and the commit message and the file hold the owner's words (`models.test.mjs`).
- Chosen for one hand-over: shown. `--model`/`--thinking` give opus/high at level hand-over, and the next hand-over is back on the kit's choice. A hand-over choice touches only its own role.
- Which model applies: the listing is shown by test (each role, model, effort, level, units covered); the owner confirms.
To check: run `bin/govkit models` and then `bin/govkit models model-selection` after the merge. You should see one line per role (planner, worker, plan-reviewer, delivery-reviewer, live-check) with its model and effort, each followed by where it was set: kit, host, project or change.
- A model the host does not offer: shown with the fake Paseo. The refusal names the model and "chosen at the change level" or "…hand-over level", and no hand folder is written. On the plain command line it is not refused before the start, as the plan's assumption says and `hand-over.md` states.
- A choice that cannot be read: shown for the host file (inline value, other tier, `role:`, extra key, unknown role, empty or non-string value), the project setting (inline value, unknown key, empty value, unknown role, not a mapping) and the change file (unknown key, unknown role, inline value). A hand-over refuses `bad-model-choice` and writes nothing.
- Execution: "The tasks of a change" and "One small piece of work" are unchanged in behaviour. The removed scenario "Which model does the work" is superseded by the new requirement, and its trace row moved accordingly.

## What could be improved
- The project check ran 195 to 251 s on earlier changes and now hits its 300 s limit, so each change risks a timed-out check that proves nothing · why: a check that times out gives no pass for completion to reuse, and raising the limit or splitting the lanes is the owner's decision · seen: the mechanical check of this review; earlier "Project check: passed · 194.9 s / 209.7 s / 251.2 s" in the plans' ledgers · for: review

## Findings
- [corrected] The project check timed out at 300 s, so no complete run of the whole suite exists on this code. This change touches what every test shares: `fixtures.mjs` `NOLAUNCH` now sets `XDG_CONFIG_HOME`, `config.mjs` parses every `govkit.yaml`, and `hand.mjs` resolves every hand-over. A pass of the project check (or an owner decision on the limit) is needed before acceptance · evidence: mechanical check, "Project check … failed (timed out after 300 s)", last output at test 165 with no failure shown · touches: delivery · why: task 6 finds the test file that stops the project's check (it stopped at test 165 twice, on a quiet host too) and fixes it if this change causes it
- [note] `govkit models` and `models set` run from any checkout, and `models set` does not check that the plan exists; a mistyped plan name records a choice that nothing reads · evidence: `govkit/bin/lib/models.mjs` `modelsSet` (evidence entry 5)
- [note] AGENTS.md says "ten capabilities" and names `model-selection`, while `capabilities/` holds nine files until the merge adds `model-selection.md` · evidence: evidence entry 6

---

entry: 9
kind: evidence
record: plan-ledger
plan: model-selection
action: execute
route: findings
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: none needed
base: 239799b78
summary: No test hangs; the check stops at 300 s because the suite is longer than the limit, on the default branch too; nothing changed.
task: 6
outcome: blocked
worker: tasks-20261206144028 · claude-bridge/claude-sonnet-5-5

## Done
Nothing changed in the repository (6.2: the default branch stops the same way, so no edit). 6.1 evidence: no file, no test and no left-behind process, prompt or lock causes a stop.
- Run one at a time with `--test-timeout=110000` on this change: foot, migrate, convenience, batch3b, framework, git-store pass in 1-7 s; check-route 52 s, deliver 52 s, follow-up 27 s pass. `git-store.test.mjs` (whose test 165 "commitRecords refuses a new ledger that does not parse" was the last output) passes: 10 of 10 in 1 s.
- `action`, `complete` and `hand` were cancelled by the 110 s per-file limit, not failed. Rerun without that limit on this change: action passes 52/52 in 129 s, complete 32/32 in 192 s, hand 46/46 in 181 s. Single hand tests each pass alone (slowest 10-15 s: two "re-review: a changed Meaning..." tests); no test waited on anything.
- Same files at the default branch's code (`main`, d052768de, exported with `git archive` to a scratch folder): action 52/52 in 93 s, complete 32/32 in 225 s, hand 45/45 in 127 s.
- The whole suite at the default branch (`node --test tests/govkit/*.test.mjs`): 475 of 475 pass in 447 s. That exceeds the check's 300 s `timeout` in `govkit.yaml` by itself. The "stop after test 165" is the file-by-file report of a node run cut at 300 s: files are reported in order and the three slow files (action, complete, hand) were still running.
- Cause: the suite's length against the 300 s limit, not a hang. This change adds time (hand 181 s vs 127 s, action 129 s vs 93 s on this host, which is noisy; complete was faster here), but the default branch is already over the limit.

## Proof observed
`node --test --test-timeout=110000 tests/govkit/hand.test.mjs` does NOT exit 0 here: it is cancelled at 110 s, because the file takes 181 s on this host (127 s at the default branch). Without the per-test limit the file exits 0 (46 pass, 0 fail, 181 s). Because the default branch also exceeds the limit, 6.2 calls for no edit, and the proof as written cannot pass. not verified

## Differs from the task
Yes. The task's proof (hand.test.mjs under a 110 s limit) cannot pass at either branch; nothing was edited as 6.2 directs when the default branch stops the same way. The owner's decision on the limit is needed (delivery review entry 8 says so): raise the check's `timeout` above about 450 s plus margin, or split the check into lanes (the testing standard says moving tests between lanes or raising a limit is the owner's decision, on a measurement; the figures above are that measurement).

## What could be improved
- The project check's 300 s limit is below the default branch's suite time (447 s) · why: every change's check times out regardless of its code · seen: full run of `tests/govkit/*.test.mjs` at main, 447 s · for: records
- `hand.test.mjs` (127-181 s), `complete.test.mjs` (192-225 s) and `action.test.mjs` (93-129 s) dominate the suite; two "re-review: a changed Meaning..." tests take 10-15 s each · why: shorter files would let the check fit its limit · seen: per-test timing loop · for: records

## Findings
- [corrected] The project check cannot complete in 300 s at the default branch either (475 tests, 447 s), so this change did not cause the stop and no code or fixture edit fixes it; only the owner can raise the limit or move tests between lanes · evidence: full run at main, `govkit.yaml` check timeout 300 · touches: delivery · why: the owner settled it on main: a slow check no longer blocks and one full check runs at a time; main is merged into this change with main's govkit.yaml, and task 6 is dropped as moot

---

entry: 10
kind: owner-answer
record: plan-ledger
plan: model-selection
action: planning
route: corrected
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: The check's time limit no longer blocks: a slow run passes and is noted, and only one full check runs at a time. That is on main now. Do not raise the limit. Merge main into this change; govkit.yaml will conflict on the check line: take main's version (the pattern, with exclusive: host). Then run the delivery check once and carry on to my acceptance.
base: c14ebac0a
summary: the owner answered 3 rounds of findings

## Rounds answered
- entry 2
- entry 8
- entry 9

---

entry: 11
kind: evidence
record: plan-ledger
plan: model-selection
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: none needed
base: 1f8702c05
summary: Task 1 re-checked on the corrected delivery; no edit needed.
task: 1
outcome: done
worker: tasks-20261206155222 · claude-bridge/claude-sonnet-5-5

## Done
Checked, not changed: `govkit/bin/lib/models.mjs`, `config.mjs`, `launch.mjs`, `tests/govkit/models.test.mjs`, `launch.test.mjs`, `fixtures.mjs` and `govkit.yaml` are in the repository as planned.

## Proof observed
Run again on this code: `node --test tests/govkit/models.test.mjs tests/govkit/launch.test.mjs` (20 of 20 pass, 0 fail). passed

## Differs from the task
no. Corrected delivery: the only line to fix (the project check timing out) is settled on main by the owner's decision (ledger entry 10) and touches none of this task's files; nothing was edited.

## What could be improved
none

## Findings
none

---

entry: 12
kind: evidence
record: plan-ledger
plan: model-selection
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: none needed
base: 1f8702c05
summary: Task 2 re-checked on the corrected delivery; no edit needed.
task: 2
outcome: done
worker: tasks-20261206155222 · claude-bridge/claude-sonnet-5-5

## Done
Checked, not changed: `govkit hand --model/--thinking` in `govkit/bin/govkit.mjs` and `hand.mjs`, with the model test in `tests/govkit/hand.test.mjs`.

## Proof observed
`node --test --test-name-pattern "model" tests/govkit/hand.test.mjs`: 2 tests, 2 pass, 0 fail, 11 s. passed

## Differs from the task
no. Corrected delivery: the only line to fix (the project check timing out) is settled on main by the owner's decision (ledger entry 10) and touches none of this task's files; nothing was edited.

## What could be improved
none

## Findings
none

---

entry: 13
kind: evidence
record: plan-ledger
plan: model-selection
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: none needed
base: 1f8702c05
summary: Task 3 re-checked on the corrected delivery; no edit needed.
task: 3
outcome: done
worker: tasks-20261206155222 · claude-bridge/claude-sonnet-5-5

## Done
Checked, not changed: `govkit models [<plan>]` and `models set` in `models.mjs` and the verb in `govkit.mjs`, with their tests in `models.test.mjs`.

## Proof observed
`node --test tests/govkit/models.test.mjs` was run together with launch.test.mjs (20 of 20 pass, 0 fail); it is the same run as task 1's proof. passed

## Differs from the task
no. Corrected delivery: the only line to fix (the project check timing out) is settled on main by the owner's decision (ledger entry 10) and touches none of this task's files; nothing was edited.

## What could be improved
none

## Findings
- [note] `models set` does not check that the plan exists; a mistyped plan name records a choice nothing reads (already noted in delivery review entry 8) · evidence: `govkit/bin/lib/models.mjs` `modelsSet`

---

entry: 14
kind: evidence
record: plan-ledger
plan: model-selection
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: none needed
base: 1f8702c05
summary: Task 4 re-checked on the corrected delivery; no edit needed.
task: 4
outcome: done
worker: tasks-20261206155222 · claude-bridge/claude-sonnet-5-5

## Done
Checked, not changed: the model sections of `govkit/docs/hand-over.md`, `rules/independent-review.md`, `docs/install-and-update.md`, the header of `config/model-roles.yaml` and `AGENTS.md` are present.

## Proof observed
`node govkit/bin/check-cards.mjs` exits 0 (6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems). passed

## Differs from the task
no. Corrected delivery: the only line to fix (the project check timing out) is settled on main by the owner's decision (ledger entry 10) and touches none of this task's files; nothing was edited.

## What could be improved
none

## Findings
- [note] AGENTS.md says ten capabilities while `capabilities/` holds nine files until the merge adds `model-selection.md` (already noted in delivery review entry 8) · evidence: AGENTS.md

---

entry: 15
kind: evidence
record: plan-ledger
plan: model-selection
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: none needed
base: 1f8702c05
summary: Task 5 re-checked on the corrected delivery; no edit needed.
task: 5
outcome: done
worker: tasks-20261206155222 · claude-bridge/claude-sonnet-5-5

## Done
Checked, not changed: `action-command.md`, `records/README.md`, `trace.md` and `needs.md` carry the models command, options and choice levels as planned.

## Proof observed
`node govkit/bin/check-cards.mjs` exits 0 (same run as task 4). passed

## Differs from the task
no. Corrected delivery: the only line to fix (the project check timing out) is settled on main by the owner's decision (ledger entry 10) and touches none of this task's files; nothing was edited.

## What could be improved
none

## Findings
none

---

entry: 16
kind: delivery-review
record: plan-ledger
plan: model-selection
action: delivery-review
route: passed
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: none needed
base: 7448162d5
summary: Re-check after the merge of main: the delivery is unchanged against main, the conflicts were resolved as the owner said, and the project check passed (250 s).
reviewer: same context · claude-opus-5-5


## What was corrected
Finding 8.1 (the project check timed out at 300 s) and its follow-on 9.1 (the default branch's suite takes 447 s, so no edit here could fix it). The owner settled it on main (39f097ed4: a long run passes and is noted, one check at a time, the check names `tests/govkit/*.test.mjs` with `exclusive: host`) and said to merge main into this change, taking main's `govkit.yaml`. Merge commit c14ebac0a: `govkit.yaml` is main's; in `govkit/bin/lib/hand.mjs` this change's model resolution is kept and main's `reviewInputs(…, ctx)` call is taken. Task 6, added for the timeout, was removed as moot (1f8702c05). A worker re-ran tasks 1–5's proofs on the merged code with no edits (entries 11–15).

## Checked against
The findings 8.1 and 9.1; the owner's words in entry 10; `git diff 322bfdd27 HEAD` for this change's files (`hand.mjs`, `config.mjs`, `govkit.yaml`, `trace.md`, `action-command.md`): every hunk is main's, and the `hand.mjs` resolution keeps lines 276–281 of the reviewed delivery; `git diff main HEAD --stat`: only the files the tasks name, plus the plan and its ledger, so the 13 unplanned files the check flags all came from main. Step 1.7 still holds: main's pattern `tests/govkit/*.test.mjs` includes `models.test.mjs`. The mechanical check at 7448162d5: all five proofs exit 0, and the project check `node --test tests/govkit/*.test.mjs` passed in 250.3 s.

## Findings
none

---

entry: 17
kind: completion
record: plan-ledger
plan: model-selection
action: completion
route: accepted
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: A: accept, merge, close the three overlaps as overtaken or duplicates, keep five, file the new duplicate-check follow-up
base: 4a4ccafb1
summary: accepted: You can choose the model and effort for each role (worker, plan reviewer, delivery reviewer, live check, planner) at four places: this host, one proje
outcome: accepted

## Scenarios
- model-selection · The owner chooses which model each role uses · Nothing chosen: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs tests/govkit/launch.test.mjs` passes.
- model-selection · The owner chooses which model each role uses · Chosen for the host: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs tests/govkit/launch.test.mjs` passes.
- model-selection · The owner chooses which model each role uses · Chosen for a project: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs tests/govkit/launch.test.mjs` passes.
- model-selection · The owner chooses which model each role uses · Chosen for one change: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs tests/govkit/launch.test.mjs` passes.
- model-selection · The owner chooses which model each role uses · Chosen for one hand-over: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs tests/govkit/launch.test.mjs` passes.
- model-selection · The owner chooses which model each role uses · Which model applies: confirmed by owner · observed: not observed: A (accepting on the listing shown in the ask, printed by `node govkit/bin/govkit.mjs models` on the change's branch)
- model-selection · The owner chooses which model each role uses · A model the host does not offer: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs tests/govkit/launch.test.mjs` passes.
- model-selection · The owner chooses which model each role uses · A choice that cannot be read: confirmed by proof · accepted on the proof: `node --test tests/govkit/models.test.mjs tests/govkit/launch.test.mjs` passes.
- model-selection · Tasks go to a fresh worker unless the work is small · The tasks of a change: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs` exits 0.
- model-selection · Tasks go to a fresh worker unless the work is small · One small piece of work: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs` exits 0.

## Waived
none

## Follow-ups raised
- the-project-settings-reader-has-no-test-20261206 · for distribution · open
- the-project-check-s-300-s-limit-is-below-20261206 · for records · done (overtaken by main 39f097ed4)
- the-project-check-ran-195-to-251-s-on-ea-20261206 · for review · done (overtaken by main 39f097ed4)
- the-move-from-the-old-kit-carries-a-proj-20261206 · for distribution · open
- hand-test-mjs-127-181-s-complete-test-mj-20261206 · for records · done (duplicate of execution-is-slow-because-the-tests-a-ta-20261204)
- after-a-delivery-finding-adding-a-task-r-20261206 · for review · open
- a-relative-xdg-config-home-is-silently-i-20261206 · for model-selection · open
- a-model-named-for-one-hand-over-is-recor-20261206 · for model-selection · open
- follow-up-add-warns-about-similar-follow-20261206 · for records · open (raised by the owner at acceptance)

## Not accepted
none

## Integrated
- Merged: 4a4ccafb1 (change/model-selection) into main
- model-selection: added R1 · The owner chooses which model each role uses
- execution: changed R1 · Tasks go to a fresh worker unless the work is small
- Items delivered: model-selection
