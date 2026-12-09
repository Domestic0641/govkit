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
