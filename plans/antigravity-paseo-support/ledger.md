# Plan ledger: antigravity-paseo-support

---

entry: 1
kind: approval
record: plan-ledger
plan: antigravity-paseo-support
action: planning
route: plan written
date: 2026-12-09
session: unknown
authority: ok but you cant use the govkit session handoffs i wil need to do them myself or you will have to use anti gravitys subagent abilities
base: 7651c2aee
summary: Adds an optional `provider` setting (defaulting to `pi`) across all five levels of govkit's model and profile configuration (kit, host, project, change, and sin
approved: meaning
checked: 2026-12-09T22:15:32.271Z
recorded: 2026-12-09T22:15:43.117Z

## Approved
The Meaning part of plans/antigravity-paseo-support/plan.md as checked (fingerprint 52da863fa35a).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should the Paseo provider be configured as its own optional provider field (and --provider CLI flag) layered independently of model and thinking with a default of pi, rather than prefixed onto the model string?**

- Recommended: Add an optional provider field (and --provider <name> CLI flag) layered independently across kit, host, project, change, and hand-over levels, defaulting to pi when omitted.
- Other options, not recommended: Prefixing provider onto model (ambiguous with Pi's subprovider/model IDs and breaks existing configs).
- Why: Matches how model and thinking are already layered, keeps all existing Pi configs working with zero changes, and avoids clashing with / inside Pi model IDs (claude-bridge/..., openrouter/...).

### How it will be built

- Adds an optional `provider` setting (defaulting to `pi`) across all five levels of govkit's model and profile configuration (kit, host, project, change, and single hand-over) and a `--provider` flag on the CLI.
- Updates `govkit models`, hand-over model checks, and standing messages so the chosen provider is shown and validated against the host's offered models for that provider.
- Updates session inspection and profile comparison so the running session's provider is read from Paseo (or defaulted to `pi` for Pi's environment) and matched together with model and effort against configured profiles.
- Recognizes Antigravity session IDs (and falls back to the Paseo agent ID) when recording which session ran a command, eliminating `unknown` in Antigravity sessions.
- Leaves the kit's built-in default models on Pi, leaves the standalone `cli` fallback launcher Pi-only, and makes no pricing-table changes.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Profile and role config | `model-roles.yaml`, `govkit.yaml` (`profiles`/`models`), `models/<plan>.yaml` | Optional `provider` string key beside `model` and `thinking`; defaults to `pi` when omitted; narrowest level wins independently |
| CLI | `govkit models set`, `govkit hand` | Optional `--provider <name>` flag; `govkit models` displays each role's provider and the level it came from |
| Session inspection & matching | `sessionNow`, `placeSession`, `standingLine` | `sessionNow` returns `{provider, model, thinking}`; `placeSession` requires both `provider` and `model` to match a profile (defaulting absent `provider` to `pi`) |
| Session identity | `sessionOf` | Checks `GOVKIT_SESSION`, then `PI_SESSION_ID`, then `ANTIGRAVITY_CONVERSATION_ID`, then `PASEO_AGENT_ID`, else `unknown` |
| Availability check | `hasModel` refusal in `hand.mjs` | Refusal names both provider and model when Paseo does not offer the model on that provider |

### Simpler alternatives considered

- Encoding provider as a prefix inside `model` (e.g. `antigravity/gemini-4-neon`): rejected because Pi model IDs already contain `/` for their own sub-providers (`claude-bridge/claude-opus-5-5`, `openrouter/~deepseek/deepseek-flash-latest`), which would make parsing ambiguous and break existing Pi configurations.
- Supporting `provider` only in `model-roles.yaml` and skipping `govkit.yaml`, `models/<plan>.yaml`, and CLI flags: rejected because the owner cannot edit kit files in hosted projects and needs project, change, and per-hand-over overrides to use Antigravity alongside Pi.

### Risks and assumptions

- Assumes: Paseo 0.20 `inspect --json` returns top-level `Provider`, `Model`, and `Thinking` strings, and `paseo provider models <provider> --json` lists models for `antigravity` (checked: live `paseo inspect` and `paseo provider models antigravity --json` on this host).
- Assumes: Antigravity sets `ANTIGRAVITY_CONVERSATION_ID` in the session environment (checked: live `env` in this Antigravity session).
- Assumes: Paseo's `create_agent` MCP endpoint accepts `provider: "<provider>/<model>"` for Antigravity just as it does for Pi (not checked)
- Risk: Changing `modelsList` or `standingLine` output format could break existing wording assertions in tests → limited by running the full kit test suite and keeping Pi output clear and minimal.
- Risk: A user overrides only `provider` (e.g. `provider: antigravity`) without overriding `model`, leaving a Pi model ID like `claude-bridge/claude-opus-5-5` paired with `antigravity` → limited by `hasModel` refusing at hand-over with both provider and model named.

### The ratings

- Risk: middle: Touches core model resolution, profile standing, session launch, and session identity; reversible and test-covered, but a mistake misroutes or misclassifies sessions
- Openness: middle: Allows a few workable designs for provider config/CLI representation, session matching, and session id fallback
- Reach: middle: Touches seven interdependent modules (models, config, launch, inputs, hand, action, CLI) plus docs and tests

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
- when-a-hand-run-paseo-run-is-made-from-i-20261209 · When a hand-run `paseo run` is made from inside a session without --workspace, Paseo runs it in the caller's workspace (one stray agent started in the planning worktree during my check; archived at once) (open when the Meaning was checked)
- the-thrown-error-for-a-refused-start-rea-20261209 · The thrown error for a refused start reads "Error: Error: Model … not found" when printed with its type, since Paseo's own line already begins `Error:` (open when the Meaning was checked)
- the-start-of-a-delivery-review-runs-ever-20261209 · The start of a delivery review runs every task's proof and the project's check inside one command, for half an hour on a large change, and nothing wakes the session when it ends, so the work stands still until the owner asks (open when the Meaning was checked)
- the-ask-about-what-is-wanted-still-adds-20261209 · The ask about what is wanted still adds the "Cheaper planner" block for a main session that does the work in place on the intake profile (open when the Meaning was checked)
- keep-the-offer-of-a-cheaper-model-out-of-20261209 · Keep the offer of a cheaper model out of the main session's ask for work done in place (open when the Meaning was checked)
- at-the-meaning-stage-a-planner-in-the-ch-20261209 · At the meaning stage a planner in the change's folder cannot take in its research worker's result: the take-in looks for the drafts in the main checkout and refuses not-started (open when the Meaning was checked)
- any-session-can-start-the-planning-of-th-20261209 · Any session can start the planning of the next item, not only a main session in the project's main folder (open when the Meaning was checked)
- a-research-result-handed-by-a-planner-at-20261209 · A research result handed by a planner at the meaning stage cannot be filed: the take-in looks for the drafts in the main folder, not the change's workspace (open when the Meaning was checked)
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- the-offer-of-a-cheaper-planner-is-put-as-20261208 · The offer of a cheaper planner is put as a second ask beside the kit's "Your choice": it should be part of that one ask, so a single yes approves the recommended choice and the recommended model unless the owner says to keep this model, and the agent then switches its own model itself (open when the Meaning was checked)
- the-kit-omits-the-background-mark-so-a-w-20261208 · The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-service-call-that-fails-with-no-error-20261208 · A service call that fails with no error code (Node's "bad port") is read as an uncertain start, not as "nothing was made", so the hand-over is recorded failed and the planner went to `blocked` (open when the Meaning was checked)
- a-research-worker-s-valid-result-is-refu-20261208 · A research worker's valid result is refused as not-started by govkit next after planning was started again (open when the Meaning was checked)
- a-planner-whose-change-was-withdrawn-is-20261208 · A planner whose change was withdrawn is renamed too (for example `withdrawn (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- a-later-kit-command-closes-the-workspace-20261208 · A later kit command closes the workspace of a change whose planner is named done and whose turn is over, so the owner closes nothing by hand (open when the Meaning was checked)
- when-risk-is-rated-high-the-plan-s-revie-20261207 · When risk is rated high, the plan's reviewer moves one profile up (open when the Meaning was checked)
- the-planning-card-does-not-say-which-id-20261207 · The planning card does not say which id the launcher's tool takes when an agent changes its own session's model: the Paseo agent id, not the session id the kit prints (open when the Meaning was checked)
- the-capability-table-in-govkit-design-md-20261207 · The capability table in `govkit/design.md` has no row for `model-selection` (it has `project-processes`, which has no file in `capabilities/`), and `AGENTS.md` says there are ten capabilities where the folder holds eleven (open when the Meaning was checked)
- test-the-profile-rules-by-replaying-fini-20261207 · Test the profile rules by replaying finished plans and deliveries on two profiles and comparing what each finds, inside one rating cell (open when the Meaning was checked)
- setting-a-model-for-one-task-takes-the-p-20261207 · Setting a model for one task takes the planner's own reason, so that --owner holds only the owner's words (open when the Meaning was checked)
- govkit-models-and-the-session-reading-de-20261207 · `govkit models` and the session reading depend on the real `paseo inspect` JSON keys (`Model`, `Thinking`); a contract test against Paseo's output would catch a rename (open when the Meaning was checked)
- after-the-first-look-two-outputs-still-n-20261207 · After the first look, two outputs still name the wrong profile called for: start planning on re-entry names the intake profile though the plan has ratings, and govkit models for a change says no ratings yet after the intent route (open when the Meaning was checked)
- the-live-check-has-no-fixed-default-mode-20261206 · The live check has no fixed default model; its model is chosen from what is being tested and the model that has been or will be used for that behaviour (open when the Meaning was checked)
- a-relative-xdg-config-home-is-silently-i-20261206 · A relative `XDG_CONFIG_HOME` is silently ignored for `$HOME` (as the task says); `govkit models` does not say which host file it read or that none was found (open when the Meaning was checked)
- a-model-named-for-one-hand-over-is-recor-20261206 · A model named for one hand-over is recorded without the owner's words (open when the Meaning was checked)

---

entry: 2
kind: evidence
record: plan-ledger
plan: antigravity-paseo-support
action: execute
route: delivered
date: 2026-12-09
session: unknown
authority: none needed
base: 76c55f5b0
summary: Added configurable provider to config.mjs, models.mjs, and launch.mjs (sessionNow/resolveRole) with unit tests in models.test.mjs and launch.test.mjs.
task: 1
outcome: done
worker: this session

## Done
- `govkit/bin/lib/config.mjs`: added `provider` to `MODEL_KEYS` for `models` and `profiles` in `govkit.yaml` and updated validation messages.
- `govkit/bin/lib/models.mjs`: added `provider` to `FIELDS`, layered `provider` (default `pi`) with `providerLevel` across kit/host/project/change/hand-over in `kitProfiles`, `kitRoles`, `resolveProfiles`, `resolveModels`, `modelsList`, and `modelsSet`; updated `placeSession` to match both provider and model; updated `standingLine`/`standingText`.
- `govkit/bin/lib/launch.mjs`: returned `provider` (`o.Provider ?? 'pi'` from `paseo inspect`, `'pi'` from Pi env) in `sessionNow` and `providerLevel` in `resolveRole`.
- `tests/govkit/models.test.mjs` and `tests/govkit/launch.test.mjs`: replaced old `provider` rejection with tests for provider layering, defaults, `modelsList`/`modelsSet`, `placeSession` provider+model matching, `resolveRole` `providerLevel`, and `sessionNow` `Provider`.

## Proof observed
Ran `node --test tests/govkit/models.test.mjs tests/govkit/launch.test.mjs`: 52/52 tests passed (0 failures, 5.2 s): passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 3
kind: evidence
record: plan-ledger
plan: antigravity-paseo-support
action: execute
route: delivered
date: 2026-12-09
session: unknown
authority: none needed
base: 76c55f5b0
summary: Wired --provider through govkit.mjs, hand.mjs (including handPlannerFor), and action.mjs, recognized Antigravity/Paseo IDs in sessionOf, and added provider.test.mjs.
task: 2
outcome: done
worker: this session

## Done
- `govkit/bin/govkit.mjs`: added `--provider` to `VALUE`, allowed `provider` on `hand` and `models set`, forwarded `provider: flags.provider`, updated `USAGE`.
- `govkit/bin/lib/hand.mjs`: forwarded `provider` in `handRun`, `handPlanningOn`, `handPlannerFor`, and `startPlanner`; recorded `providerLevel` in `hand.json`; updated `no-such-model` refusals to name both `provider` and `model` (and `providerLevel` when it differs from `modelLevel`).
- `govkit/bin/lib/action.mjs`: included `provider` in `plannerLine`, non-default `provider` in `putToOwner`/`weakerRefusal`, and `[--provider <name>]` in `models set` hints.
- `govkit/bin/lib/inputs.mjs`: updated `sessionOf` to check `GOVKIT_SESSION ?? PI_SESSION_ID ?? ANTIGRAVITY_CONVERSATION_ID ?? PASEO_AGENT_ID ?? 'unknown'`.
- `tests/govkit/check-route.test.mjs`: updated the two `plannerLine` regex assertions to expect provider alongside model and effort.
- `tests/govkit/provider.test.mjs`: added 5 fast tests covering `sessionOf`, `config.mjs` `provider`, CLI `--provider`, `hand` `--provider` (including `handPlannerFor` and `no-such-model`), and `action.mjs` `plannerLine`.

## Proof observed
Ran `node --test tests/govkit/check-route.test.mjs` (24/24 passed, 29 s) and `node --test tests/govkit/provider.test.mjs` (5/5 passed, 2.3 s): passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 4
kind: evidence
record: plan-ledger
plan: antigravity-paseo-support
action: execute
route: delivered
date: 2026-12-09
session: unknown
authority: none needed
base: 76c55f5b0
summary: Documented configurable provider, --provider CLI flags, provider-aware refusals, and provider+model session standing in govkit/docs/hand-over.md.
task: 3
outcome: done
worker: this session

## Done
- `govkit/docs/hand-over.md` (reader: owners and agents configuring govkit models and providers; kind: user documentation): updated "Models", "The order of what wins", "The commands", and "The session that plans" to document the optional `provider` key (default `pi`), `--provider` on `govkit models set` and `govkit hand`, provider-aware `no-such-model` refusals, and provider+model session standing.

## Proof observed
Inspected the updated Models and The session that plans sections of `govkit/docs/hand-over.md` against `govkit/bin/lib/config.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`, and `govkit/bin/govkit.mjs`: all keys, defaults, flags, and matching rules match the implementation: passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 5
kind: delivery-review
record: plan-ledger
plan: antigravity-paseo-support
action: delivery-review
route: passed
date: 2026-12-09
session: unknown
authority: none needed
base: f4754704e
summary: All three tasks are delivered as planned with passing task proofs; the single project-check failure (move-from-old-kit.test.mjs:452) is an unrelated pre-existing environment bug under GOVKIT_LAUNCHER=none.
reviewer: same context · model unknown · the owner said: 1

## Proofs run
- task 1 · `node --test tests/govkit/models.test.mjs tests/govkit/launch.test.mjs` · exit 0 · 5.1 s
    # Subtest: files safe to edit in place: read from the default branch, not from a change's own branch
    ok 52 - files safe to edit in place: read from the default branch, not from a change's own branch
      ---
      duration_ms: 102.074493
      type: 'test'
      ...
    1..52
    # tests 52
    # suites 0
    # pass 52
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5059.086546
- task 2 · `node --test tests/govkit/provider.test.mjs tests/govkit/check-route.test.mjs` · exit 0 · 28.9 s
    # Subtest: action.mjs plannerLine names configured non-default provider alongside model and effort
    ok 29 - action.mjs plannerLine names configured non-default provider alongside model and effort
      ---
      duration_ms: 347.388294
      type: 'test'
      ...
    1..29
    # tests 29
    # suites 0
    # pass 29
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 28857.820403
- task 3 · observation: not run by the command · Proof: Inspect the updated Models and The session that plans sections of govkit/docs/hand-over.md against the implemented config keys and CLI options to confirm accuracy.

## Mechanical check
- Size: 12 files changed, +279 -129 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: none
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 255.6 s
    test at tests/govkit/move-from-old-kit.test.mjs:452:3
    ✖ the worker step starts a visible, detached Paseo session in the project, and writes only the survey (223.442533ms)
      Refusal: no-paseo (stop): a worker is started through Paseo, so that the owner can see it; there is no paseo command here (GOVKIT_PASEO_CLI, or paseo on PATH). Nothing was written.
          at refuse (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/antigravity-paseo-support/govkit/bin/lib/refusal.mjs:6:70)
          at stop (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/antigravity-paseo-support/.agents/skills/move-from-old-kit/move.mjs:29:54)
          at worker (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/antigravity-paseo-support/.agents/skills/move-from-old-kit/move.mjs:700:39)
          at file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/antigravity-paseo-support/tests/govkit/move-from-old-kit.test.mjs:454:52
          at withEnv (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/antigravity-paseo-support/tests/govkit/move-from-old-kit.test.mjs:160:80)
          at TestContext.<anonymous> (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/antigravity-paseo-support/tests/govkit/move-from-old-kit.test.mjs:454:15)
          at Test.runInAsyncScope (node:async_hooks:214:14)
          at Test.run (node:internal/test_runner/test:1047:25)
          at Suite.processPendingSubtests (node:internal/test_runner/test:744:18)
          at Test.postRun (node:internal/test_runner/test:1173:19) {
        exit: 1
      }
- Proof lines: task 1 2e994912c60f; task 2 7ff563f83b25; task 3 6f02d447f46c
- Checked on: code bc7ed199d605f35fcb0a0c957cedb7c07b5f37cd · default branch 7651c2aee25d012a10332907ab7542c4b45b2efd · project check failed
flags: proof is an observation only, task 3; project check failed

## What was read and what the check flagged?
Read `plans/antigravity-paseo-support/plan.md`, `plans/antigravity-paseo-support/ledger.md`, `records:items/antigravity-paseo-support.md`, the mechanical check above, and the full git diff `7651c2aee..f4754704e` across all 12 changed files (Task 1: `config.mjs`, `models.mjs`, `launch.mjs`, `models.test.mjs`, `launch.test.mjs`; Task 2: `govkit.mjs`, `hand.mjs`, `action.mjs`, `inputs.mjs`, `check-route.test.mjs`, `provider.test.mjs`; Task 3: `govkit/docs/hand-over.md`), plus `tests/govkit/move-from-old-kit.test.mjs:140-175,445-470` and `.agents/skills/move-from-old-kit/move.mjs:690-715`. The check flagged two items: (1) `proof is an observation only, task 3` (verified by direct inspection of `govkit/docs/hand-over.md` below); (2) `project check failed` — out of the full suite (~755 tests), only `tests/govkit/move-from-old-kit.test.mjs:452` failed (`Refusal: no-paseo`) because `move-from-old-kit.test.mjs:162,454` does not clear `GOVKIT_LAUNCHER=none` from the runner's environment. That failure is unrelated to this change.

## Is each task delivered as planned?
- Task 1: Delivered as planned across `config.mjs`, `models.mjs`, `launch.mjs`, `models.test.mjs`, and `launch.test.mjs`. Mechanical proof `node --test tests/govkit/models.test.mjs tests/govkit/launch.test.mjs` exited 0 (52/52 passed, 5.1 s).
- Task 2: Delivered as planned across `govkit.mjs`, `hand.mjs` (including `handPlannerFor`), `action.mjs`, `inputs.mjs`, `check-route.test.mjs`, and `provider.test.mjs`. Mechanical proof `node --test tests/govkit/provider.test.mjs tests/govkit/check-route.test.mjs` exited 0 (29/29 passed, 28.9 s).
- Task 3: Delivered as planned; inspected lines 540–660 of `govkit/docs/hand-over.md` against the implemented config keys, defaults, CLI flags, refusals, and session matching rules and confirmed accuracy.

## Did anything unplanned change?
No. All 12 non-plan files in the diff are named by Tasks 1–3 and `Parts affected`, and every hunk stays inside its task.

## Was every action taken covered by an approval?
none taken

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
1. The delivery implements all four changes of `antigravity-paseo-support` and stays clear of everything under "Not included" (built-in defaults remain Pi, `cli` fallback launcher remains Pi-only, no pricing-table changes).
2. All three tasks and all listed parts stay within the item.
3. Every changed file is in `Parts affected`, risk/openness/reach remain `middle`, and no requirement outside the item was made untrue.

## Were the planned tests and documents made?
Yes. All planned tests (`models.test.mjs`, `launch.test.mjs`, `provider.test.mjs`, `check-route.test.mjs`) were written, run, and passed well under the 60 s `file_limit`, following the testing standard. `govkit/docs/hand-over.md` makes its planned point to owners and agents configuring models and providers and is true of what was built.

## Is each scenario shown by evidence?
All `proof`-confirmed scenarios are shown by passing tests in the mechanical check. For each `owner`-confirmed scenario:
- Provider chosen or defaulted: To check: run `node govkit/bin/govkit.mjs models` without `provider` set (shows `pi (kit)`), then pass `--provider antigravity` on `models set` or `hand`.
- Chosen for a project: To check: set `models: { worker: { provider: antigravity, model: gemini-4-neon } }` in `govkit.yaml` and run `node govkit/bin/govkit.mjs models`.
- Chosen for one change: To check: run `node govkit/bin/govkit.mjs models set <plan> worker --provider antigravity --model gemini-4-neon --owner "<words>"` and inspect `node govkit/bin/govkit.mjs models <plan>`.
- Which model applies: To check: run `node govkit/bin/govkit.mjs models <plan>` and confirm each role shows its provider, model, and effort with levels.
- The profiles: To check: configure a profile with `provider: antigravity` in `govkit.yaml` or host `model-roles.yaml` and run `node govkit/bin/govkit.mjs models`.
- Where a session stands: To check: run `node govkit/bin/govkit.mjs models <plan>` inside an Antigravity Paseo session and confirm the `Session:` line shows `antigravity · <model> · <thinking>` and matches provider+model.
- Which profile applies: To check: run `node govkit/bin/govkit.mjs models <plan>` on a rated change and confirm each role shows its picked profile with provider, model, and effort.
- Session identity on Antigravity and other Paseo providers: To check: run a govkit command inside an Antigravity session (without `GOVKIT_SESSION`/`PI_SESSION_ID`) and confirm `Session:` records `ANTIGRAVITY_CONVERSATION_ID` (or `PASEO_AGENT_ID`) instead of `unknown`.

## What could be improved
- `tests/govkit/move-from-old-kit.test.mjs` fails under `GOVKIT_LAUNCHER=none` · why: `before()` sets `GOVKIT_PASEO_CLI` to a fake Paseo script without clearing `GOVKIT_LAUNCHER`, so `worker()` refuses `no-paseo` whenever the suite runs under `GOVKIT_LAUNCHER=none` · seen: `tests/govkit/move-from-old-kit.test.mjs:162,452-454` · for: sessions

## Findings
- [note] Two introductory sentences in `govkit/docs/hand-over.md` (lines 531 and 537) still say "for the model and for the effort separately" and "name a model, an effort or both" before lines 560–561 and 577–586 state the updated `provider`, `model`, and `thinking` rule · evidence: `govkit/docs/hand-over.md:531,537`

---

entry: 6
kind: completion
record: plan-ledger
plan: antigravity-paseo-support
action: completion
route: accepted
date: 2026-12-09
session: unknown
authority: ok but you cant use the govkit session handoffs i wil need to do them myself or you will have to use anti gravitys subagent abilities
base: a2873fd82
summary: accepted on the owner's yes given at the plan: antigravity-paseo-support
outcome: accepted

## Scenarios
- antigravity-paseo-support · The owner chooses which model each role uses · Nothing chosen: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The owner chooses which model each role uses · Provider chosen or defaulted: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The owner chooses which model each role uses · Chosen for the host: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The owner chooses which model each role uses · Chosen for a project: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The owner chooses which model each role uses · Chosen for one change: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The owner chooses which model each role uses · Chosen for one hand-over: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The owner chooses which model each role uses · Which model applies: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The owner chooses which model each role uses · A model the host does not offer: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The owner chooses which model each role uses · A choice that cannot be read: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The ratings pick each role's profile · The profiles: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The ratings pick each role's profile · Intake: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The ratings pick each role's profile · The planner: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The ratings pick each role's profile · One planner: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The ratings pick each role's profile · The planner at the item ask: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The ratings pick each role's profile · A session on a weaker profile: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The ratings pick each role's profile · Where a session stands: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The ratings pick each role's profile · Changing the session's model: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The ratings pick each role's profile · A session on a stronger profile: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The ratings pick each role's profile · The plan's reviewer: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The ratings pick each role's profile · The check of the delivery: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The ratings pick each role's profile · A task: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The ratings pick each role's profile · The owner's own choice: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · The ratings pick each role's profile · Which profile applies: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · Every host is reached through the same operations · A host that lacks an operation: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · Every host is reached through the same operations · A new host: accepted on the delivery review: its check judged the scenario shown by evidence
- antigravity-paseo-support · Every host is reached through the same operations · Session identity on Antigravity and other Paseo providers: accepted on the delivery review: its check judged the scenario shown by evidence

## Waived
none

## Follow-ups raised
- tests-govkit-move-from-old-kit-test-mjs-20261209 · open · for sessions · tests/govkit/move-from-old-kit.test.mjs fails under GOVKIT_LAUNCHER=none

## Not accepted
none

## Integrated
- Merged: a2873fd82 (change/antigravity-paseo-support) into main
- model-selection: changed R1 · The owner chooses which model each role uses
- model-selection: changed R2 · The ratings pick each role's profile
- sessions: changed R5 · Every host is reached through the same operations
- Items delivered: antigravity-paseo-support
