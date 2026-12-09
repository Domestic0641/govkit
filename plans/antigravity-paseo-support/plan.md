# Plan: antigravity-paseo-support

Items: antigravity-paseo-support
Risk: middle: Touches core model resolution, profile standing, session launch, and session identity; reversible and test-covered, but a mistake misroutes or misclassifies sessions
Openness: middle: Allows a few workable designs for provider config/CLI representation, session matching, and session id fallback
Reach: middle: Touches seven interdependent modules (models, config, launch, inputs, hand, action, CLI) plus docs and tests
Path: simple: 1

## Executive summary
- Adds an optional `provider` setting (defaulting to `pi`) across all five levels of govkit's model and profile configuration (kit, host, project, change, and single hand-over) and a `--provider` flag on the CLI.
- Updates `govkit models`, hand-over model checks, and standing messages so the chosen provider is shown and validated against the host's offered models for that provider.
- Updates session inspection and profile comparison so the running session's provider is read from Paseo (or defaulted to `pi` for Pi's environment) and matched together with model and effort against configured profiles.
- Recognizes Antigravity session IDs (and falls back to the Paseo agent ID) when recording which session ran a command, eliminating `unknown` in Antigravity sessions.
- Leaves the kit's built-in default models on Pi, leaves the standalone `cli` fallback launcher Pi-only, and makes no pricing-table changes.

## Parts affected
- `govkit/bin/lib/models.mjs`: add `provider` to `FIELDS`, profile and role resolution (`kitProfiles`, `kitRoles`, `hostSettings`, `changeChoices`, `resolveProfiles`, `resolveModels`), `placeSession` provider+model matching, `standingLine`/`standingText`, `modelsList`, and `modelsSet` · used by: `govkit/bin/govkit.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`
- `govkit/bin/lib/config.mjs`: allow `provider` in `MODEL_KEYS` for `models` and `profiles` in `govkit.yaml` · used by: `govkit/bin/lib/models.mjs`, `govkit/bin/lib/action.mjs`
- `govkit/bin/lib/launch.mjs`: read and return `provider` in `sessionNow` (`o.Provider ?? 'pi'` from `paseo inspect`, `'pi'` from Pi's environment) and return `providerLevel` from `resolveRole` · used by: `govkit/bin/lib/models.mjs`, `govkit/bin/lib/hand.mjs`
- `govkit/bin/lib/inputs.mjs`: recognize `ANTIGRAVITY_CONVERSATION_ID` and fall back to `PASEO_AGENT_ID` in `sessionOf` · used by: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/session.mjs`, `govkit/bin/lib/items.mjs`, `govkit/bin/lib/follow-up.mjs`
- `govkit/bin/lib/hand.mjs`: pass `provider` through hand-over options to `resolveRole`, store `providerLevel` in hand-over records, and include `provider` in `no-such-model` refusals · used by: `govkit/bin/govkit.mjs`, `govkit/bin/lib/action.mjs`
- `govkit/bin/lib/action.mjs`: include provider in profile callouts and `--provider` in `models set` guidance where a profile or session names a non-default provider · used by: `govkit/bin/govkit.mjs`
- `govkit/bin/govkit.mjs`: accept `--provider` on `hand` and `models set`, forward it to `hand`/`modelsSet`, and update `USAGE` · used by: `bin/govkit`
- `govkit/docs/hand-over.md`: document `provider` in profile/role settings and `--provider` on `hand` and `models set` · used by: owners and agents configuring models
- `tests/govkit/`: update `models.test.mjs`, `launch.test.mjs`, `hand-packets.test.mjs` / `hand-end.test.mjs` (or relevant hand/config/inputs tests) to cover configurable `provider`, `--provider`, `sessionNow`/`placeSession` provider+model matching, and `sessionOf` Antigravity/Paseo IDs · used by: `govkit.yaml` project check
- Evidence read: live Paseo 0.20 outputs (`paseo provider ls --json`, `paseo provider models antigravity --json`, `paseo inspect $PASEO_AGENT_ID --json`), Antigravity environment variables, and research entry `#120`.

## Actions that need a yes
- none: all edits stay on the change's own branch and no action on the always-needs-a-yes list (deleting outside the branch, writing to another project, pushing/publishing, installing software, Windows host, or production tools) is needed.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Profile and role config | `model-roles.yaml`, `govkit.yaml` (`profiles`/`models`), `models/<plan>.yaml` | Optional `provider` string key beside `model` and `thinking`; defaults to `pi` when omitted; narrowest level wins independently |
| CLI | `govkit models set`, `govkit hand` | Optional `--provider <name>` flag; `govkit models` displays each role's provider and the level it came from |
| Session inspection & matching | `sessionNow`, `placeSession`, `standingLine` | `sessionNow` returns `{provider, model, thinking}`; `placeSession` requires both `provider` and `model` to match a profile (defaulting absent `provider` to `pi`) |
| Session identity | `sessionOf` | Checks `GOVKIT_SESSION`, then `PI_SESSION_ID`, then `ANTIGRAVITY_CONVERSATION_ID`, then `PASEO_AGENT_ID`, else `unknown` |
| Availability check | `hasModel` refusal in `hand.mjs` | Refusal names both provider and model when Paseo does not offer the model on that provider |

## Kit text proof
not applicable: no kit text changes.

## Simpler alternatives considered
- Encoding provider as a prefix inside `model` (e.g. `antigravity/gemini-4-neon`): rejected because Pi model IDs already contain `/` for their own sub-providers (`claude-bridge/claude-opus-5-5`, `openrouter/~deepseek/deepseek-flash-latest`), which would make parsing ambiguous and break existing Pi configurations.
- Supporting `provider` only in `model-roles.yaml` and skipping `govkit.yaml`, `models/<plan>.yaml`, and CLI flags: rejected because the owner cannot edit kit files in hosted projects and needs project, change, and per-hand-over overrides to use Antigravity alongside Pi.

## Decisions

### Separate `provider` setting layered across all five levels
- **Ask:** Should the Paseo provider be configured as its own optional `provider` field (and `--provider` CLI flag) layered independently of `model` and `thinking` with a default of `pi`, rather than prefixed onto the `model` string?
- **Choice:** Add an optional `provider` field (and `--provider <name>` CLI flag) layered independently across kit, host, project, change, and hand-over levels, defaulting to `pi` when omitted.
- **Why:** Matches how `model` and `thinking` are already layered, keeps all existing Pi configs working with zero changes, and avoids clashing with `/` inside Pi model IDs (`claude-bridge/...`, `openrouter/...`).
- **Rejected:** Prefixing provider onto `model` (ambiguous with Pi's `subprovider/model` IDs and breaks existing configs).

### Provider-and-model matching in `sessionNow` and `placeSession`
- **Choice:** `sessionNow` returns `{provider, model, thinking}` (reading `o.Provider ?? 'pi'` from `paseo inspect`, or `provider: 'pi'` from Pi's environment). `placeSession` compares both `(session.provider ?? 'pi') === (profiles[n].provider ?? 'pi')` and `session.model === profiles[n].model`, plus effort rank.
- **Why:** Prevents cross-provider collisions (Antigravity offers `claude-opus-5-5` directly, and other providers may share model IDs) while staying backward-compatible with older Paseo stubs or Pi environments that omit `Provider`.
- **Rejected:** Matching `model` alone (collides across providers) or refusing when `Provider` is absent from `paseo inspect` (would break older stubs).

### Session ID precedence in `sessionOf`
- **Choice:** `env.GOVKIT_SESSION ?? env.PI_SESSION_ID ?? env.ANTIGRAVITY_CONVERSATION_ID ?? env.PASEO_AGENT_ID ?? 'unknown'`.
- **Why:** Preserves `GOVKIT_SESSION` and `PI_SESSION_ID` precedence for existing Pi sessions and tests, uses Antigravity's native conversation ID when running under Antigravity, and falls back to `PASEO_AGENT_ID` for any other Paseo provider.
- **Rejected:** Checking `PASEO_AGENT_ID` ahead of `PI_SESSION_ID` or `ANTIGRAVITY_CONVERSATION_ID` (would alter existing Pi session records and tests).

## Risks and assumptions
- Assumes: Paseo 0.20 `inspect --json` returns top-level `Provider`, `Model`, and `Thinking` strings, and `paseo provider models <provider> --json` lists models for `antigravity` (checked: live `paseo inspect` and `paseo provider models antigravity --json` on this host).
- Assumes: Antigravity sets `ANTIGRAVITY_CONVERSATION_ID` in the session environment (checked: live `env` in this Antigravity session).
- Assumes: Paseo's `create_agent` MCP endpoint accepts `provider: "<provider>/<model>"` for Antigravity just as it does for Pi (not checked)
- Risk: Changing `modelsList` or `standingLine` output format could break existing wording assertions in tests → limited by running the full kit test suite and keeping Pi output clear and minimal.
- Risk: A user overrides only `provider` (e.g. `provider: antigravity`) without overriding `model`, leaving a Pi model ID like `claude-bridge/claude-opus-5-5` paired with `antigravity` → limited by `hasModel` refusing at hand-over with both provider and model named.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| antigravity-paseo-support | The owner chooses which model each role uses | Nothing chosen | Roles with no overrides run on the picked or default profile using `pi` as before | proof |
| antigravity-paseo-support | The owner chooses which model each role uses | Provider chosen or defaulted | Setting a provider at any level uses that provider for the role; omitting it defaults to `pi` | owner |
| antigravity-paseo-support | The owner chooses which model each role uses | Chosen for the host | A host-level provider, model or effort applies to every project unless overridden | proof |
| antigravity-paseo-support | The owner chooses which model each role uses | Chosen for a project | A project-level provider, model or effort applies to that project and survives kit updates | owner |
| antigravity-paseo-support | The owner chooses which model each role uses | Chosen for one change | Setting a role's provider, model or effort for a change applies to later hand-overs and records the owner's words | owner |
| antigravity-paseo-support | The owner chooses which model each role uses | Chosen for one hand-over | Passing a provider, model or effort on one hand-over applies only to that hand-over | proof |
| antigravity-paseo-support | The owner chooses which model each role uses | Which model applies | Asking which models apply shows each role's provider, model and effort and where each was chosen | owner |
| antigravity-paseo-support | The owner chooses which model each role uses | A model the host does not offer | Starting a worker with a model not offered by its chosen provider is refused, naming both provider and model | proof |
| antigravity-paseo-support | The owner chooses which model each role uses | A choice that cannot be read | A malformed provider, model or effort choice is refused, naming the place and fault | proof |
| antigravity-paseo-support | The ratings pick each role's profile | The profiles | All six profiles support provider (defaulting to `pi`), model and effort settable at host or project level | owner |
| antigravity-paseo-support | The ratings pick each role's profile | Intake | A new request still names the project's intake profile (default strong planner) | proof |
| antigravity-paseo-support | The ratings pick each role's profile | The planner | First-look ratings pick the same planner profile as before | proof |
| antigravity-paseo-support | The ratings pick each role's profile | One planner | Request intake and planner ownership behave as before | proof |
| antigravity-paseo-support | The ratings pick each role's profile | The planner at the item ask | When a planner will be started, the item ask names its profile with provider, model and effort | proof |
| antigravity-paseo-support | The ratings pick each role's profile | A session on a weaker profile | A session weaker than called for stops and asks the owner as before | proof |
| antigravity-paseo-support | The ratings pick each role's profile | Where a session stands | Running inside an Antigravity or Pi session compares provider, model and effort together against configured profiles | owner |
| antigravity-paseo-support | The ratings pick each role's profile | Changing the session's model | Switching the session's model re-evaluates its profile standing as before | proof |
| antigravity-paseo-support | The ratings pick each role's profile | A session on a stronger profile | A stronger session carries on and offers the cheaper planner at the next ask as before | proof |
| antigravity-paseo-support | The ratings pick each role's profile | The plan's reviewer | Plan review runs on the strong planner or strong architect profile as before | proof |
| antigravity-paseo-support | The ratings pick each role's profile | The check of the delivery | Delivery check runs on the planner's profile (at least strong planner if fresh) as before | proof |
| antigravity-paseo-support | The ratings pick each role's profile | A task | Tasks run on the executor, cheap executor, normal planner, or named profile as before | proof |
| antigravity-paseo-support | The ratings pick each role's profile | The owner's own choice | A role choice naming provider, model or effort for a change or hand-over wins over the picked profile | proof |
| antigravity-paseo-support | The ratings pick each role's profile | Which profile applies | Asking which models a change uses shows each role's profile along with its provider, model and effort | owner |
| antigravity-paseo-support | Every host is reached through the same operations | A host that lacks an operation | Missing host operations still degrade gracefully as before | proof |
| antigravity-paseo-support | Every host is reached through the same operations | A new host | Host adapter contract stays unchanged | proof |
| antigravity-paseo-support | Every host is reached through the same operations | Session identity on Antigravity and other Paseo providers | Running govkit inside an Antigravity session records its Antigravity session id (or Paseo agent id) instead of `unknown` | owner |

## Not included
- Changing the kit's built-in default models or profiles from Pi to Antigravity.
- Standalone Antigravity CLI launching outside Paseo (the `cli` fallback launcher remains Pi-only).
- Pricing table or cost-estimation updates for Antigravity models.
- Boundary with wanted item `general-hand-over`: kept apart; `general-hand-over` adds a plan-free hand-over command and will reuse this configurable provider support once delivered.

## Research relied on
- `#120`: confirmed in code and live Paseo 0.20 that `startWorker` and `hasModel` already pass `provider` to Paseo, while `models.mjs`, `config.mjs`, `hand.mjs`, and `govkit.mjs` lack configurable `provider`/`--provider`, `sessionOf` misses `ANTIGRAVITY_CONVERSATION_ID`/`PASEO_AGENT_ID`, and `sessionNow`/`placeSession` ignore `Provider`.

## Tasks

### Tests

Note: this repository has no separate testing guide file; `govkit.yaml` sets `check.level: growing`, `check.file_limit: 60`, `check.timeout: 180`, so tests follow `govkit standard testing` and keep each touched or added test file well under 60 s.

- Provider layering across kit/host/project/change/hand-over, defaulting to `pi`, malformed `provider` rejection, `modelsList`/`modelsSet` with `provider`, and `placeSession` provider+model matching · regression risk: provider overrides ignored, `pi` default broken, or same model ID colliding across providers · in-memory unit tests in `tests/govkit/models.test.mjs` need no external process · Task 1.
- `sessionNow` reading `Provider` from `paseo inspect` (defaulting to `pi` when absent) and returning `provider: 'pi'` for Pi's environment · regression risk: Antigravity sessions misread as Pi or older stubs failing · stubbed launcher unit tests in `tests/govkit/launch.test.mjs` are the cheapest faithful test · Task 1.
- `sessionOf` recognizing `ANTIGRAVITY_CONVERSATION_ID` and `PASEO_AGENT_ID` (preserving `GOVKIT_SESSION` and `PI_SESSION_ID` precedence), CLI `--provider` parsing on `models set` and `hand`, `hand` forwarding `provider` (including `handPlannerFor`) and naming provider+model in `no-such-model` refusals, and `action.mjs` `plannerLine` naming provider · regression risk: Antigravity sessions recorded as `unknown`, CLI rejecting `--provider`, `--provider` dropped on `--items` hand-over, or refusal/item-ask omitting provider · fast dedicated test file `tests/govkit/provider.test.mjs` avoids slowing already-heavy `hand-packets.test.mjs`, plus updating the two `plannerLine` assertions in `tests/govkit/check-route.test.mjs` · Task 2.

### Documentation

- `govkit/docs/hand-over.md` · owners and agents configuring govkit models and providers · user documentation · document the optional `provider` setting on profiles/roles/config (default `pi`), `--provider` on `govkit models set` and `govkit hand`, provider-aware model availability refusals, and provider+model session standing · Task 3.

### 1. Add configurable `provider` to config, models, and `sessionNow`/`placeSession`
Realizes: The owner chooses which model each role uses; The ratings pick each role's profile
Read: `govkit/bin/lib/config.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/launch.mjs`, `tests/govkit/models.test.mjs`, `tests/govkit/launch.test.mjs`
Actions: none
- 1.1 `govkit/bin/lib/config.mjs`: add `'provider'` to `MODEL_KEYS` so `models` and `profiles` in `govkit.yaml` accept an optional non-empty string `provider` beside `model` and `thinking` (requiring at least one of the three).
- 1.2 `govkit/bin/lib/models.mjs`: add `'provider'` to `FIELDS`; layer `provider` (defaulting to `'pi'`, with `providerLevel`) in `kitProfiles`, `kitRoles`, `resolveProfiles`, `resolveModels`, `modelsList`, and `modelsSet`; update `placeSession` to match both `(session.provider ?? 'pi') === (profiles[n].provider ?? 'pi')` and `session.model === profiles[n].model`; include `provider` in `standingLine`, `standingText`, and `modelsSet` guidance.
- 1.3 `govkit/bin/lib/launch.mjs`: return `provider` in `sessionNow` (`o.Provider ? String(o.Provider) : 'pi'` from `paseo inspect`, `'pi'` from Pi's environment) and include `providerLevel` in `resolveRole`.
- 1.4 `tests/govkit/models.test.mjs`: replace the old assertion rejecting `provider` with unit tests for `provider` layering, `pi` default, malformed `provider` rejection, `modelsList`/`modelsSet` with `provider`, and `placeSession` provider+model matching (including cross-provider model ID collisions).
- 1.5 `tests/govkit/launch.test.mjs`: add unit tests for `sessionNow` reading `Provider` from `paseo inspect` (and defaulting to `pi` when omitted) and returning `provider: 'pi'` from Pi's environment.
Proof: `node --test tests/govkit/models.test.mjs tests/govkit/launch.test.mjs` exits 0 with 0 failures.
Where: a worker

### 2. Wire `--provider` through CLI, `hand.mjs`, and `action.mjs`, and recognize Antigravity session IDs
Realizes: The owner chooses which model each role uses; The ratings pick each role's profile; Every host is reached through the same operations
Read: `govkit/bin/govkit.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/inputs.mjs`, `tests/govkit/check-route.test.mjs`, `new: tests/govkit/provider.test.mjs`
Actions: none
- 2.1 `govkit/bin/govkit.mjs`: add `'--provider'` to `VALUE`, allow `'provider'` on `hand` and `models set`, forward `provider: flags.provider` to `hand()` and `modelsSet()`, and update `USAGE`.
- 2.2 `govkit/bin/lib/hand.mjs`: accept `provider` in `hand`, `handPlanningOn`, `handPlannerFor`, and `startPlanner`, pass it in `choice` to `resolveRole`, record `providerLevel` in `hand.json`, and include `role.provider` (and `role.providerLevel` when it differs from `role.modelLevel`) alongside `role.model` in `no-such-model` refusals.
- 2.3 `govkit/bin/lib/action.mjs`: include `provider` in `plannerLine`, `putToOwner` cheaper-planner callout, and `weakerRefusal`, and include `--provider` in `models set` hints.
- 2.4 `govkit/bin/lib/inputs.mjs`: update `sessionOf` to check `env.GOVKIT_SESSION ?? env.PI_SESSION_ID ?? env.ANTIGRAVITY_CONVERSATION_ID ?? env.PASEO_AGENT_ID ?? 'unknown'`.
- 2.5 `tests/govkit/check-route.test.mjs`: update the `plannerLine` regex assertions to expect the provider alongside model and effort.
- 2.6 `new: tests/govkit/provider.test.mjs`: add fast tests for `sessionOf` precedence (`GOVKIT_SESSION`, `PI_SESSION_ID`, `ANTIGRAVITY_CONVERSATION_ID`, `PASEO_AGENT_ID`, `unknown`), `govkit.yaml` `provider` parsing in `config.mjs`, CLI `--provider` acceptance on `models set` and `hand`, `hand` forwarding `provider` (including `handPlannerFor`) and naming provider+model in `no-such-model` refusals, and `plannerLine` naming provider.
Proof: `node --test tests/govkit/provider.test.mjs tests/govkit/check-route.test.mjs` exits 0 with 0 failures.
Where: a worker

### 3. Document `provider` and `--provider` in `govkit/docs/hand-over.md`
Realizes: The owner chooses which model each role uses; The ratings pick each role's profile
Read: `govkit/docs/hand-over.md`
Actions: none
- 3.1 `govkit/docs/hand-over.md`: update the "Models" and "The session that plans" sections to document optional `provider` on profiles/roles/config (default `pi`), `--provider <name>` on `govkit models set` and `govkit hand`, provider-aware model availability refusals, and provider+model matching for session standing.
Proof: Inspect the updated Models and The session that plans sections of govkit/docs/hand-over.md against the implemented config keys and CLI options to confirm accuracy.
Where: a worker


