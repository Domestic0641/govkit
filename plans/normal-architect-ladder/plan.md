# Plan: normal-architect-ladder

Items: difficulty-model-pairs
Risk: high: Changes the host and project model-roles config schema used by all projects on this host, though fully reversible by git revert and caught by tests · raised: Replaces the host and project model-roles config schema shared by six active govkit-v0.4.0 projects on this host (with 8 open change worktrees); host migration must follow release and govkit update --all
Openness: middle: Core pair structure and defaults are settled, with schema, migration, and host-config update choices to resolve before building
Reach: middle: Touches profile picking, settings parsing, session comparison, hand-over resolution, config defaults, docs, and tests that other kit commands depend on

## Executive summary
- Replaces the six-profile ladder (`normal-planner`, `strong-planner`, `normal-architect`, `strong-architect`) with three explicit difficulty tiers (`low`, `medium`, `high`), each naming a `planner` and a `reviewer`, alongside two worker profiles (`cheap-executor` and `executor`).
- Removes the `intake` profile setting so intake runs on whatever session the owner starts without warnings or comparisons, and defaults unrated work to the `low` tier.
- Routes rated work by openness and reach to the tier's `planner` for planning and fresh delivery review, and to the tier's `reviewer` for fresh plan review, while risk continues to govern whether reviews happen without changing model strength.
- Lets tasks default to `executor`, use `cheap-executor` for mechanical tasks with command-run proof, or name any explicit tier slot (`low.planner` through `high.reviewer`) with a reason.
- Leaves out changes to how risk triggers reviews or acceptance, one-off change or hand-over overrides (`--provider`, `--model`, `--thinking`), `roles.live-check`, and automatic cross-provider strength ranking.

## Parts affected
- `govkit/config/model-roles.yaml`: replaces the six-profile `profiles:` block with `tiers:` (`low`/`medium`/`high`, each with `planner` and `reviewer`) and `workers:` (`cheap-executor`, `executor`), and updates unrated role defaults to `low.planner` / `low.reviewer` / `low.planner` / `executor` · used by: `govkit/bin/lib/models.mjs` and every hand-over or `govkit models` call.
- `govkit/bin/lib/profiles.mjs`: sole pure owner of the three difficulty tiers, two worker profiles, eight canonical slot names (`cheap-executor`, `executor`, `low.planner` … `high.reviewer`), `pickTier`, `pickSlot`, and `tierRank`; removes `PROFILES` six-rung rank and `canTakeIn` · used by: `models-core.mjs`, `models.mjs`, `config.mjs`, `plan.mjs`, `hand-core.mjs`.
- `govkit/bin/lib/models-core.mjs`: sole pure owner of `tiers:` + `workers:` schema validation, normalization to the eight slot keys, layer merging (`kit` -> `host` -> `project`), direct single-slot `placeSession` comparison (matching / stronger effort / weaker), and tier-based `coversChoice`; removes `intakeLine` · used by: `models.mjs`, `config.mjs`, `loop-core.mjs`.
- `govkit/bin/lib/models.mjs`: reads and writes the new `tiers:` + `workers:` schema across kit, host (`model-roles.yaml`), project (`govkit.yaml`), and `govkit models` / `govkit models use` / `govkit models set`; removes `intakeProfile` and `intakeText` · used by: `action.mjs`, `level.mjs`, `launch.mjs`, CLI `models`.
- `govkit/bin/lib/config.mjs`: replaces `profiles` and `intake` project keys with `tiers` and `workers` (delegating validation to `models-core.mjs`), and rejects removed `profiles` / `intake` keys with a clear error · used by: `models.mjs`, `action.mjs`, and all commands reading `govkit.yaml`.
- `govkit/bin/lib/action.mjs` and `govkit/bin/lib/action-core.mjs`: removes `intakeText` at unrated/intent stage, updates `plannerLine` and `profileText` to name the difficulty tier and slot · used by: `govkit start`, `govkit route`.
- `govkit/bin/lib/level.mjs`: updates `plannerStartsLine` and `standingTextSafe` output for tier slots · used by: `govkit level`.
- `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/launch.mjs`: validates `loop.profile` and task `Profile:` against the eight canonical slots and resolves role slots · used by: `govkit hand`, `govkit loop`.
- `govkit/bin/lib/plan.mjs`: validates task `Profile: <slot>: <reason>` against the eight canonical slots · used by: `govkit record submit`, `govkit route`, `govkit hand`.
- `govkit.yaml`: removes `intake: normal-architect` on line 11 · used by: `govkit/bin/lib/config.mjs`.
- `govkit/records/plan.md` and `govkit/text-limits.txt`: updates the task `Profile:` prompt line to name `<slot>` (`cheap-executor`, `executor`, `low.planner`..`high.reviewer`) instead of `normal-planner` and lowers the matching byte limit · used by: `govkit record new <plan> plan` and `text-limits.mjs`.
- `AGENTS.md`: updates the project's local delegation note (lines 38–40) to name difficulty tier slots instead of `strong architect`, and removes `and intake` from line 127 · used by: sessions working in this repository.
- `govkit/design.md`, `govkit/trace.md`, `govkit/docs/hand-over.md`, `govkit/docs/ratings-policy.md`, `govkit/docs/action-command.md`, `govkit/docs/install-and-update.md`, `govkit/docs/what-every-record-asks.md`: updates user, policy, and trace documentation for `tiers:`/`workers:`, removal of `intake`, unrated `low` default, task `Profile:` slots, and plan/delivery review pairing · used by: owners and maintainers.
- `tests/govkit/` (core: `models.test.mjs`, `provider.test.mjs`, `plan.test.mjs`, `loop.test.mjs`, `loop-hand.test.mjs`, `loop-cli.test.mjs`, `action-intent.test.mjs`, `launch.test.mjs`; secondary fixture updates in 4 affected test files: `hand-rereview.test.mjs`, `hand-packets.test.mjs`, `action-corrections.test.mjs`, `check-route.test.mjs`): updates assertions and fixtures to the new schema, slot names, direct session comparison, and `intake` removal · used by: project test suite.
- Evidence read: host `/home/ubuntu/.config/govkit/model-roles.yaml` (four `profile_sets`: `anthropic`, `antigravity`, `plus-hybrid`, `openai`, plus `roles.live-check`), repo `govkit.yaml`, `govkit/config/model-roles.yaml`, `govkit/records/plan.md`, `capabilities/model-selection.md`, research reports `#358` and `#359`, and plan-review entry 2 evidence (six active `govkit-v0.4.0` projects on this host sharing `/home/ubuntu/.config/govkit/model-roles.yaml` and zero-headroom entries in `tests/govkit/code-limits.txt`).

## Actions that need a yes
- none: `/home/ubuntu/.config/govkit/model-roles.yaml` is not edited by this change; its migration is sequenced after cutting a govkit release and updating the six sibling projects on this host (`govkit update --all`).

## What changes where

| Part | Where | What changes |
|---|---|---|
| Config schema | `govkit/config/model-roles.yaml`, host `model-roles.yaml`, `govkit.yaml` | Each profile set (and optional top-level override) holds `tiers: { low, medium, high }` (each with `planner` and `reviewer`) and `workers: { cheap-executor, executor }`; `intake` is removed |
| Rating picker | `govkit/bin/lib/profiles.mjs` | Openness + reach pick `low` / `medium` / `high` (unrated -> `low`); planner & fresh delivery reviewer -> `<tier>.planner`; plan reviewer -> `<tier>.reviewer`; worker -> `taskProfile` or `executor` |
| Session check | `govkit/bin/lib/models-core.mjs` | Compares session `{provider, model, thinking}` directly against the called-for slot: exact provider+model at same effort = matching, strictly higher effort = stronger, otherwise weaker; no cross-slot rank |
| Intake start | `govkit/bin/lib/action.mjs`, `models.mjs` | No `intake` profile lookup, warning, or comparison before ratings exist |
| Task `Profile:` | `govkit/bin/lib/plan.mjs`, `hand-core.mjs`, `govkit/records/plan.md` | Accepts `cheap-executor`, `executor`, `low.planner`, `low.reviewer`, `medium.planner`, `medium.reviewer`, `high.planner`, `high.reviewer` with a non-empty reason |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/records/plan.md` | remove | > Profile: optional … for judgment, or another profile with why). | plan record template (`govkit/records/plan.md`) | Names the removed `normal-planner` profile from the old six-rung ladder |
| `govkit/records/plan.md` | add | > Profile: optional slot: reason (default executor; cheap-executor or low.planner..high.reviewer with why). | plan record template (`govkit/records/plan.md`) | Names the new valid task slot syntax where plans are drafted (shorter than removed line, no limit raise) |

## Simpler alternatives considered
- Flat eight-key `profiles:` map (`low.planner`, `low.reviewer`, …) instead of structured `tiers:` + `workers:`: slightly smaller parser diff, but repeats tier names across six flat keys and mixes worker tiers with planner/reviewer pairs rather than expressing each difficulty pair directly.
- Keeping a compatibility shim that silently translates legacy six-profile keys and ignores `intake:`: adds lasting dual-schema complexity and masks stale config instead of surfacing a clear refusal as R1 requires.

## Decisions

### Config schema for difficulty tiers and worker profiles
- **Ask:** Should host `model-roles.yaml` and project `govkit.yaml` use structured `tiers:` (`low`/`medium`/`high` → `planner`/`reviewer`) plus `workers:` (`cheap-executor`, `executor`) inside each `profile_sets.<name>` and at top level, or flat dot-keys (`low.planner`, …) under `profiles:`?
- **Choice:** Structured `tiers:` (`low`, `medium`, `high`, each with `planner` and `reviewer`) plus `workers:` (`cheap-executor`, `executor`), both inside `profile_sets.<name>` and at top level for overrides; normalized internally to the eight canonical slot names (`cheap-executor`, `executor`, `low.planner` … `high.reviewer`).
- **Why:** Directly expresses explicit planner/reviewer pairs per difficulty tier without repeating tier names or mixing workers with planning tiers, while keeping compact dot-names (`low.planner`, `medium.reviewer`) for `govkit models` output and task `Profile:` lines.
- **Rejected:** Flat dot-keys under `profiles:` — slightly smaller config-parser diff, but harder to read and edit as pairs.

### Clean schema cut and post-release host migration sequencing
- **Ask:** Six active `govkit-v0.4.0` projects on this host share `/home/ubuntu/.config/govkit/model-roles.yaml` and would break if it were rewritten on merge before they update. Should this change make a clean schema cut (rejecting legacy `profiles:` and `intake:` keys) and defer rewriting `/home/ubuntu/.config/govkit/model-roles.yaml` until after cutting a release and running `govkit update --all` across those six projects, or add a temporary legacy fallback reader?
- **Choice:** Clean cut: reject legacy `profiles:` and `intake:` keys with a clear error naming `tiers:`/`workers:`, remove `intake:` from this repo's `govkit.yaml` in this change, and leave `/home/ubuntu/.config/govkit/model-roles.yaml` untouched by this change until after cutting a release and verifying `govkit update --all` on the six sibling projects (`adr-delivery`, `adr-production`, `arbor-docs-library`, `dagster-etl`, `paseo-remote-exec`, `test-offload`).
- **Why:** Keeps one schema owner with no dual-format ambiguity, honours R1's refusal rule for unreadable choices, and protects the six active `govkit-v0.4.0` projects on this host from breaking before they are updated to the new release.
- **Rejected:** Rewriting `/home/ubuntu/.config/govkit/model-roles.yaml` immediately on merge — breaks all six `govkit-v0.4.0` projects on this host; adding a dual-schema fallback reader — adds lasting complexity and masks stale config.

### Default model/effort pairs for kit defaults and post-release host profile sets
- **Ask:** Confirm the `{provider, model, thinking}` mapping for `govkit/config/model-roles.yaml` (and the target mapping for the four host `profile_sets` when migrated after release):
  - **Kit defaults (`govkit/config/model-roles.yaml`, provider `pi`):** `workers`: `cheap-executor` = `claude-haiku-5-5/medium`, `executor` = `claude-sonnet-5-5/medium`; `tiers`: `low` = `claude-opus-5-5/low` → `claude-opus-5-5/medium`, `medium` = `claude-opus-5-5/medium` → `claude-fable-5-2/low`, `high` = `claude-fable-5-2/low` → `claude-fable-5-2/medium`.
  - **Host `antigravity`:** `workers`: `gemini-4-hydrogen` (`low`/`medium`); `low`: `gemini-4-neon` (`low` → `medium`); `medium`: `gemini-4-neon/medium` → `gemini-4-carbon/low`; `high`: `gemini-4-carbon` (`low` → `medium`).
  - **Host `anthropic`:** same as kit defaults above.
  - **Host `plus-hybrid`:** `workers`: `pi/deepseek/deepseek-flash` (`low`/`low`); `low`: `antigravity/gemini-4-neon` (`low` → `medium`); `medium`: `pi/openai-codex/gpt-6.2-sol/medium` → `pi/openai-codex/gpt-6.3-astra/medium`; `high`: `pi/openai-codex/gpt-6.3-astra` (`medium` → `high`).
  - **Host `openai`:** `workers`: `pi/deepseek/deepseek-flash` (`minimal`/`low`); `low`: `pi/openai-codex/gpt-6.2-sol` (`low` → `medium`); `medium`: `pi/openai-codex/gpt-6.2-sol/medium` → `pi/openai-codex/gpt-6.3-astra/medium`; `high`: `pi/openai-codex/gpt-6.3-astra` (`medium` → `high`).
- **Choice:** Use the mappings above so every tier (`low`, `medium`, `high`) in both the kit defaults and all four host sets has a distinct reviewer stronger than its planner.
- **Why:** Model and effort choices belong to the owner under R1, and giving `high.reviewer` a distinct higher effort (`medium` on `fable-5-2`/`gemini-4-carbon`, `high` on `gpt-6.3-astra`) satisfies the item's goal that the highest tier never reviews itself on the same model and effort.
- **Rejected:** Leaving slot mappings unspecified for workers to invent, or keeping `high.planner` and `high.reviewer` identical in `plus-hybrid`/`openai`.

### Session standing and owner-choice coverage without a six-rung rank
- **Choice:** Compare the current session's `{provider, model, thinking}` directly against the called-for slot (`matching` on same provider+model+effort, `stronger` on same provider+model+strictly higher effort, `weaker` otherwise); `coversChoice` checks `tierRank(recordedSlot) >= tierRank(calledSlot)` across `low < medium < high` so raising a rating to a higher tier asks the owner again.
- **Why:** Directly satisfies R2 (`Where a session stands` and `A session on a weaker or different model`) without reintroducing a cross-provider linear profile rank.
- **Rejected:** Comparing against all eight slots to infer a "nearest" slot — reintroduces cross-model ranking that the item explicitly removes.

### Compatibility with in-flight change records (`models/<plan>.yaml`, `hand.json`, `loop.json`)
- **Choice:** Validate `profile` fields in `models/<plan>.yaml` and `loop.json` against the eight canonical slot names and refuse unrecognized legacy names with a clear error naming the file and key.
- **Why:** Matches R1 ("A choice that cannot be read: refused, naming the place and what is wrong") and avoids carrying legacy six-profile translation tables in `models-core.mjs` and `hand-core.mjs`.
- **Rejected:** Silently mapping old six-profile names to new slots — hides stale records and splits policy across two naming schemes.

## Risks and assumptions
- Assumes: Cutting a govkit release immediately after merging this change and running `govkit update --all` across the six active `govkit-v0.4.0` projects on this host (`adr-delivery`, `adr-production`, `arbor-docs-library`, `dagster-etl`, `paseo-remote-exec`, `test-offload`) will precede rewriting `/home/ubuntu/.config/govkit/model-roles.yaml` (checked: six sibling projects verified at `govkit-v0.4.0` with eight open change worktrees in plan-review entry 2)
- Risk: Rewriting `/home/ubuntu/.config/govkit/model-roles.yaml` before cutting a release and updating the six sibling projects would break all six projects immediately → this change does not modify `/home/ubuntu/.config/govkit/model-roles.yaml`; host migration is sequenced after release + `govkit update --all` verification.
- Risk: Six edited JS modules (`profiles.mjs`, `models-core.mjs`, `models.mjs`, `config.mjs`, `level.mjs`, `hand-core.mjs`) sit at 0 lines of headroom in `tests/govkit/code-limits.txt` → Tasks 1–3 run `tests/govkit/code-boundaries.test.mjs` in their Proofs and stay within current line limits (removing `intake` and ladder-rank code frees headroom).
- Risk: `slim-ceremony-and-triage` has uncommitted edits touching `govkit/records/plan.md`, `govkit/docs/what-every-record-asks.md`, `govkit/text-limits.txt`, and `govkit/start-limits.txt` → keep our `govkit/records/plan.md` edit to the single `Profile:` line (shorter than before, no limit raise) and coordinate merge order cleanly.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| difficulty-model-pairs | The ratings pick each role's profile | The tiers and worker profiles | `govkit models` lists `low`, `medium`, and `high` planner/reviewer pairs plus `cheap-executor` and `executor`, each showing provider, model, effort, and where it came from | owner |
| difficulty-model-pairs | The ratings pick each role's profile | Named profile sets | Setting `active_set` selects that set's `tiers` and `workers` with any top-level overrides layered on top; an unknown `active_set` is refused | proof |
| difficulty-model-pairs | The ratings pick each role's profile | Switching the active profile set | `govkit models use <set>` switches `active_set` in the host file and reports it; `default` clears it; an unknown set is refused without editing the file | owner |
| difficulty-model-pairs | The ratings pick each role's profile | Intake | Starting a new request runs on the owner's current session with no `intake` profile warning or comparison | owner |
| difficulty-model-pairs | The ratings pick each role's profile | The planner | Openness and reach pick `low`, `medium`, or `high` and start the planner on `<tier>.planner`; unrated work defaults to `low.planner` | proof |
| difficulty-model-pairs | The ratings pick each role's profile | One planner | Intake writes what is wanted without being compared to the planner slot; the started planner owns the change on `<tier>.planner` | proof |
| difficulty-model-pairs | The ratings pick each role's profile | The planner at the item ask | The Phase 1 approval ask names the difficulty tier, its `planner` slot, its provider, model, and effort, and the ratings that picked it | owner |
| difficulty-model-pairs | The ratings pick each role's profile | A session on a weaker or different model | A session not matching `<tier>.planner` at that slot's effort or higher stops and asks the owner; raising ratings to a higher tier asks again | proof |
| difficulty-model-pairs | The ratings pick each role's profile | Where a session stands | Same provider+model at same effort counts as matching, at strictly higher effort as stronger, and anything else as weaker; unreadable session is not stopped | proof |
| difficulty-model-pairs | The ratings pick each role's profile | Changing the session's model | After switching the session's model, the kit reports which slot the session matches | proof |
| difficulty-model-pairs | The ratings pick each role's profile | A session on a stronger effort | Same provider+model at a strictly higher effort notes the lower effort available without stopping and offers to switch at the next ask | proof |
| difficulty-model-pairs | The ratings pick each role's profile | The plan's reviewer | Fresh plan review runs on `low.reviewer` (low or unrated), `medium.reviewer`, or `high.reviewer` | owner |
| difficulty-model-pairs | The ratings pick each role's profile | The check of the delivery | Fresh delivery review runs on `<tier>.planner` (`low.planner` when unrated); in-place checks stay on the current session | proof |
| difficulty-model-pairs | The ratings pick each role's profile | A task | Tasks default to `executor`, use `cheap-executor` for mechanical tasks with command proof, or run on any explicit tier slot (`low.planner`..`high.reviewer`) named with a reason | proof |
| difficulty-model-pairs | The ratings pick each role's profile | The owner's own choice | A role override for the change or one hand-over wins over the tier/worker slot | proof |
| difficulty-model-pairs | The ratings pick each role's profile | Which profile applies | `govkit models <plan>` names each role's tier or worker slot, provider, model, effort, and the rating or choice that picked it | owner |

## Not included
- Changing how `risk` triggers plan review, owner acceptance, or fresh delivery review.
- Changing one-off change or hand-over overrides (`--provider`, `--model`, `--thinking`) or `roles.live-check`.
- Automatic cross-provider strength ranking (session checks compare directly against the called-for slot's provider, model, and effort).

## Research relied on
- `#358`: Inventoried every code module, kit/host/project config file, and test file implementing the six-profile ladder, `profile_sets`/`active_set`, `intake`, session comparison, and task `Profile:` validation, and documented the host's current `/home/ubuntu/.config/govkit/model-roles.yaml` and repo `govkit.yaml`.
- `#359`: Inventoried every non-code surface (cards, rules, templates, docs, `AGENTS.md`, `text-limits.txt`, `start-limits.txt`) referencing the six-profile ladder or `intake`, and confirmed file overlap with `slim-ceremony-and-triage`.

## Tasks

### Tests
- Openness/reach rating matrix -> `low`/`medium`/`high` planner, plan-reviewer, and delivery-reviewer slots, plus unrated `low` default · regression in tier mapping or unrated fallback · pure in-process unit test in `tests/govkit/models.test.mjs` · Task 1
- `tiers:`/`workers:` schema parsing, layer merging (`kit -> host -> project`), and refusal of legacy `profiles:` or `intake:` keys · malformed or stale configs silently accepted or mis-merged · pure in-process unit test in `tests/govkit/models.test.mjs` and `tests/govkit/provider.test.mjs` · Task 1 and Task 2
- Direct single-slot `placeSession` comparison (matching, strictly higher effort, different provider/model, unreadable) and `tierRank`-based `coversChoice` · reintroducing linear cross-provider ranking or failing to re-ask when tier rises · pure in-process unit test in `tests/govkit/models.test.mjs` · Task 1
- `govkit models` listing `low`/`medium`/`high` planner/reviewer pairs and `cheap-executor`/`executor` (with provider, model, effort, and source level), `govkit models use <set>`/`default`, intake start without profile warning while keeping `readingLimitLine(ctx.repo)`, and Phase 1 ask naming `<tier>.planner` · broken CLI output, broken host-file rewrite, missing reading limit line, or leftover `intake` warning · targeted CLI/action tests in `tests/govkit/provider.test.mjs` and `tests/govkit/action-intent.test.mjs` · Task 2
- Task `Profile: <slot>: <reason>` validation, hand-over slot resolution, and loop retry/escalation bounds (`cheap-executor` -> `executor`, zero retries on tier slots) · invalid slot accepted or valid tier slot rejected during planning/hand-over · targeted unit/integration tests in `tests/govkit/plan.test.mjs`, `tests/govkit/launch.test.mjs`, `tests/govkit/loop*.test.mjs` · Task 3
- Secondary test fixtures across the 4 affected test files (`hand-rereview.test.mjs`, `hand-packets.test.mjs`, `action-corrections.test.mjs`, `check-route.test.mjs`) · stale six-profile fixtures breaking the suite after schema switch · direct fixture updates in `tests/govkit/` · Task 4

### Documentation
- `govkit/docs/hand-over.md` · project owners and operators · user documentation · documents the `tiers:`/`workers:` schema in `model-roles.yaml` and `govkit.yaml`, `profile_sets`/`active_set`, `govkit models use`, removal of `intake`, task `Profile:` slots, and retry bounds · Task 6
- `govkit/docs/ratings-policy.md` · project owners and kit maintainers · policy and context · documents why difficulty tiers use explicit planner/reviewer pairs, why risk governs review presence rather than model strength, and how fresh delivery review uses `<tier>.planner` · Task 6
- `govkit/docs/action-command.md` · operators and maintainers · user documentation · updates `govkit hand` and `govkit start` model-selection descriptions for tier slots and removal of `intake` · Task 6
- `govkit/docs/install-and-update.md` · project owners installing or updating govkit · user documentation · updates the model-roles configuration overview to `tiers:`/`workers:` and removes the `intake` setting · Task 6
- `govkit/docs/what-every-record-asks.md` · planners and reviewers · user documentation · updates the plan task `Profile:` field reference to name `cheap-executor`, `executor`, and `low.planner`..`high.reviewer` · Task 6
- `govkit/design.md` · kit maintainers · policy and context · updates the profile overview from the six-profile ladder to explicit difficulty pairs and worker profiles · Task 5
- `govkit/trace.md` · kit maintainers · policy and context · updates `model-selection` R1/R2 symbol references (`tiers`/`workers`, `pickTier`/`pickSlot`, removal of `intake`/`intakeProfile`) · Task 5
- `AGENTS.md` · sessions working in this repository · user documentation · updates the local delegation note (lines 38–40) to name difficulty tier slots instead of `strong architect` and removes `and intake` from line 127 · Task 5

### 1. Replace profile ladder with difficulty tiers and worker slots in core pure modules
Realizes: The ratings pick each role's profile
Write: `govkit/config/model-roles.yaml`, `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models-core.mjs`, `tests/govkit/models.test.mjs`
Read: `capabilities/model-selection.md`, `govkit/bin/lib/models.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 1.1 `govkit/config/model-roles.yaml`: replace `profiles:` with `workers:` (`cheap-executor`: `claude-bridge/claude-haiku-5-5` `medium`, `executor`: `claude-bridge/claude-sonnet-5-5` `medium`) and `tiers:` (`low`: `claude-opus-5-5` `low` -> `medium`; `medium`: `claude-opus-5-5` `medium` -> `claude-fable-5-2` `low`; `high`: `claude-fable-5-2` `low` -> `medium`), and set unrated role defaults to `low.planner`, `low.reviewer`, `low.planner`, and `executor` (leaving `live-check` unchanged).
- 1.2 `govkit/bin/lib/profiles.mjs`: own `TIERS`, `TIER_ROLES`, `WORKERS`, `SLOTS`, `pickTier`, `pickSlot`, and `tierRank`; map openness and reach to `low`/`medium`/`high` (unrated -> `low`), planner and delivery-reviewer to `<tier>.planner`, plan-reviewer to `<tier>.reviewer`, and worker to `taskProfile` or `executor`; remove `PROFILES` six-rung rank and `canTakeIn` while staying within `tests/govkit/code-limits.txt`.
- 1.3 `govkit/bin/lib/models-core.mjs`: validate and normalize `tiers:` + `workers:` (inside `profile_sets.<name>` and at top level) into the eight canonical slots, reject legacy `profiles:` keys with a clear error, merge `kit -> host -> project` per field, rewrite `placeSession` for direct single-slot comparison (matching / strictly higher effort / weaker), update `coversChoice` to use `tierRank`, and remove `intakeLine` while staying within `tests/govkit/code-limits.txt`.
- 1.4 `tests/govkit/models.test.mjs`: write red-first unit tests for all 9 rating cells, unrated `low` default, `tiers:`/`workers:` validation and legacy rejection, direct single-slot `placeSession`, and `tierRank` `coversChoice`.
Proof: `node --test tests/govkit/models.test.mjs tests/govkit/code-boundaries.test.mjs` exits 0 with all tests passing.
Where: a worker

### 2. Wire new schema, `govkit models` / `use`, and `intake` removal through config, models, action, and level
Realizes: The ratings pick each role's profile
Write: `govkit/bin/lib/config.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/level.mjs`, `govkit.yaml`, `tests/govkit/provider.test.mjs`, `tests/govkit/action-intent.test.mjs`
Read: `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models-core.mjs`, `govkit/config/model-roles.yaml`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/config.mjs`: replace `profiles` and `intake` top-level keys with `tiers` and `workers`, delegating validation to `models-core.mjs`, and reject removed `profiles` and `intake` keys with clear errors while staying within `tests/govkit/code-limits.txt`.
- 2.2 `govkit/bin/lib/models.mjs`: update `kitProfiles`, `hostSettings`, `projectSettings`, `changeChoices`, `modelsList` (listing the active set's `low`/`medium`/`high` planner/reviewer pairs and `cheap-executor`/`executor` with provider, model, effort, and source level alongside the role defaults), `modelsUse`, and `modelsSet` for `tiers:`/`workers:` and the eight canonical slots; remove `intakeProfile` and `intakeText` while staying within `tests/govkit/code-limits.txt`.
- 2.3 `govkit/bin/lib/action.mjs`: drop `intakeText` at unrated/intent start so intake runs without profile warnings or comparison while preserving `readingLimitLine(ctx.repo)` at planning start (`research` R4), and update `plannerLine` and `profileText` to report the difficulty tier and slot.
- 2.4 `govkit/bin/lib/action-core.mjs`: update weaker-session refusal messaging for tier slots.
- 2.5 `govkit/bin/lib/level.mjs`: update `plannerStartsLine` and `standingTextSafe` output for tier slots while staying within `tests/govkit/code-limits.txt`.
- 2.6 `govkit.yaml`: remove `intake: normal-architect`.
- 2.7 `tests/govkit/provider.test.mjs`: update `profile_sets`/`active_set`/`govkit models use` tests to `tiers:`/`workers:` and assert `govkit models` lists all three difficulty pairs and both worker profiles.
- 2.8 `tests/govkit/action-intent.test.mjs`: verify intake starts with no profile warning while still printing `readingLimitLine`, and Phase 1 asks name the tier and `<tier>.planner` slot.
Proof: `node --test tests/govkit/provider.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/code-boundaries.test.mjs` exits 0 with all tests passing.
Where: a worker

### 3. Update task `Profile:` validation and hand-over/loop slot resolution
Realizes: The ratings pick each role's profile
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/launch.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/launch.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop-cli.test.mjs`
Read: `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/loop-core.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 3.1 `govkit/bin/lib/plan.mjs`: validate task `Profile:` lines against `SLOTS` (`cheap-executor`, `executor`, `low.planner`..`high.reviewer`) with a non-empty reason and reject legacy six-profile names.
- 3.2 `govkit/bin/lib/hand.mjs`: pass resolved tier/worker slots through hand-over launch.
- 3.3 `govkit/bin/lib/hand-core.mjs`: validate `loop.profile` and task `Profile:` grouping against `SLOTS` while staying within `tests/govkit/code-limits.txt`.
- 3.4 `govkit/bin/lib/launch.mjs`: resolve role slots via the new `models.mjs` contract.
- 3.5 `tests/govkit/plan.test.mjs`: update task `Profile:` validation tests to `SLOTS` and verify legacy six-profile names are rejected.
- 3.6 `tests/govkit/launch.test.mjs`: update hand-over slot resolution assertions.
- 3.7 `tests/govkit/loop.test.mjs`: update `escalateProfile` and retry bound tests for worker vs tier slots.
- 3.8 `tests/govkit/loop-hand.test.mjs`: update `loopIdentity` and hand-over fixture slots.
- 3.9 `tests/govkit/loop-cli.test.mjs`: update loop CLI fixture slots.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit/launch.test.mjs tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/loop-cli.test.mjs tests/govkit/code-boundaries.test.mjs` exits 0 with all tests passing.
Where: a worker

### 4. Update remaining affected secondary test fixtures to the new difficulty-pair schema and slot names
Realizes: The ratings pick each role's profile
Write: `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/check-route.test.mjs`
Read: `govkit/bin/lib/profiles.mjs`, `govkit/config/model-roles.yaml`
Verify: command
Actions: none
- 4.1 `tests/govkit/hand-rereview.test.mjs`: update six-profile fixtures and expectations to the new tier/worker slot names.
- 4.2 `tests/govkit/hand-packets.test.mjs`: update six-profile fixtures and expectations to the new tier/worker slot names.
- 4.3 `tests/govkit/action-corrections.test.mjs`: update six-profile and `intake` fixtures to the new schema and slot names.
- 4.4 `tests/govkit/check-route.test.mjs`: update six-profile fixtures to the new tier/worker slot names.
Proof: `node --test tests/govkit/hand-rereview.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/action-corrections.test.mjs tests/govkit/check-route.test.mjs` exits 0 with all tests passing.
Where: a worker
Profile: cheap-executor: mechanical fixture updates across four affected test files with a command-run proof

### 5. Update plan template, `AGENTS.md`, `govkit/design.md`, `govkit/trace.md`, and text limits
Realizes: The ratings pick each role's profile
Write: `govkit/records/plan.md`, `govkit/text-limits.txt`, `AGENTS.md`, `govkit/design.md`, `govkit/trace.md`
Read: `govkit/config/model-roles.yaml`, `govkit/bin/lib/profiles.mjs`, `govkit/docs/placement.md`, `govkit/standards/documentation.md`
Verify: structural
Actions: none
- 5.1 `govkit/records/plan.md`: replace line 124 with the shorter colon-syntax line naming `optional` slot: reason (`default executor; cheap-executor or low.planner..high.reviewer with why`).
- 5.2 `govkit/text-limits.txt`: lower the byte limit for `govkit/records/plan.md` via `node govkit/bin/text-limits.mjs --lower` with no limit raise.
- 5.3 `AGENTS.md`: update lines 38–40 (delegation note outside the managed static rules block) to name difficulty tier slots instead of `strong architect`, and remove `and intake` from line 127.
- 5.4 `govkit/design.md`: update the profile overview from the six-profile ladder to explicit difficulty pairs and worker profiles.
- 5.5 `govkit/trace.md`: update lines 60–61 for `model-selection` R1/R2 to trace `tiers`/`workers`, `pickTier`/`pickSlot`, and removal of `intake`/`intakeProfile`.
Proof: `node --test tests/govkit/text-limits.test.mjs` exits 0 with all limit checks passing and no raises.
Where: a worker
Profile: strong-architect: updates kit template wording, AGENTS.md, design overview, and trace map

### 6. Update user and policy documentation under `govkit/docs/`
Realizes: The ratings pick each role's profile
Write: `govkit/docs/hand-over.md`, `govkit/docs/ratings-policy.md`, `govkit/docs/action-command.md`, `govkit/docs/install-and-update.md`, `govkit/docs/what-every-record-asks.md`
Read: `govkit/config/model-roles.yaml`, `govkit/bin/lib/profiles.mjs`, `govkit/standards/documentation.md`
Verify: observation
Actions: none
- 6.1 `govkit/docs/hand-over.md`: update the model-roles schema, `profile_sets`/`active_set`, `govkit models use`, removal of `intake`, task `Profile:` slots, and retry bounds.
- 6.2 `govkit/docs/ratings-policy.md`: update the difficulty-pair rating policy, plan/delivery review pairing, and risk-vs-strength rationale.
- 6.3 `govkit/docs/action-command.md`: update `govkit hand` and `govkit start` model-selection descriptions for tier slots and removal of `intake`.
- 6.4 `govkit/docs/install-and-update.md`: update the model-roles configuration overview to `tiers:`/`workers:` and remove the `intake` setting.
- 6.5 `govkit/docs/what-every-record-asks.md`: update the plan task `Profile:` field reference to name `cheap-executor`, `executor`, and `low.planner`..`high.reviewer`.
Proof: review confirms all five documents match the built `tiers:`/`workers:` schema, slot names, and removal of `intake` with no remaining six-profile ladder references.
Where: a worker
Profile: strong-architect: updates user and policy documentation wording
