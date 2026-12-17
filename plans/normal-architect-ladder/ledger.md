# Plan ledger: normal-architect-ladder

---

entry: 1
kind: approval
record: plan-ledger
plan: normal-architect-ladder
action: planning
route: plan written
date: 2026-12-17
session: 21d4f22a-d14b-4d2b-a2ab-1510bce5d8b4
authority: 1 yes / 2yes
base: 667875bca
summary: Replaces the six-profile ladder (`normal-planner`, `strong-planner`, `normal-architect`, `strong-architect`) with three explicit difficulty tiers (`low`, `mediu
approved: meaning
checked: 2026-12-17T03:06:31.186Z
recorded: 2026-12-17T03:07:12.500Z


## Approved
The Meaning part of plans/normal-architect-ladder/plan.md as checked (fingerprint f9f51f7ddbdd).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should host model-roles.yaml and project govkit.yaml use structured tiers: (low/medium/high → planner/reviewer) plus workers: (cheap-executor, executor) inside each profile_sets.<name> and at top level, or flat dot-keys (low.planner, …) under profiles:?**

- Recommended: Structured tiers: (low, medium, high, each with planner and reviewer) plus workers: (cheap-executor, executor), both inside profile_sets.<name> and at top level for overrides; normalized internally to the eight canonical slot names (cheap-executor, executor, low.planner … high.reviewer).
- Other options, not recommended: Flat dot-keys under profiles: — slightly smaller config-parser diff, but harder to read and edit as pairs.
- Why: Directly expresses explicit planner/reviewer pairs per difficulty tier without repeating tier names or mixing workers with planning tiers, while keeping compact dot-names (low.planner, medium.reviewer) for govkit models output and task Profile: lines.

**2. Should the kit reject legacy six-profile profiles: and intake: keys outright (with a clear error naming the new tiers:/workers: schema) and migrate /home/ubuntu/.config/govkit/model-roles.yaml right after merging to main, or keep a temporary fallback reader for legacy six-profile configs?**

- Recommended: Clean cut: reject legacy profiles: and intake: keys with a clear error message naming the new tiers:/workers: schema, remove intake: from this repo's govkit.yaml in this change, and update /home/ubuntu/.config/govkit/model-roles.yaml immediately after merge to main (under the always-ask approval above).
- Other options, not recommended: Dual-schema fallback reader — adds permanent complexity and hides stale config across projects; migrating the host file before merge — would break bin/govkit on main mid-change.
- Why: Keeps one schema owner with no dual-format ambiguity, honours R1's refusal rule for unreadable choices, and avoids breaking bin/govkit (which governs from committed main) while this change is in progress.

### How it will be built

- Replaces the six-profile ladder (`normal-planner`, `strong-planner`, `normal-architect`, `strong-architect`) with three explicit difficulty tiers (`low`, `medium`, `high`), each naming a `planner` and a `reviewer`, alongside two worker profiles (`cheap-executor` and `executor`).
- Removes the `intake` profile setting so intake runs on whatever session the owner starts without warnings or comparisons, and defaults unrated work to the `low` tier.
- Routes rated work by openness and reach to the tier's `planner` for planning and fresh delivery review, and to the tier's `reviewer` for fresh plan review, while risk continues to govern whether reviews happen without changing model strength.
- Lets tasks default to `executor`, use `cheap-executor` for mechanical tasks with command-run proof, or name any explicit tier slot (`low.planner` through `high.reviewer`) with a reason.
- Leaves out changes to how risk triggers reviews or acceptance, one-off change or hand-over overrides (`--provider`, `--model`, `--thinking`), `roles.live-check`, and automatic cross-provider strength ranking.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Config schema | `govkit/config/model-roles.yaml`, host `model-roles.yaml`, `govkit.yaml` | Each profile set (and optional top-level override) holds `tiers: { low, medium, high }` (each with `planner` and `reviewer`) and `workers: { cheap-executor, executor }`; `intake` is removed |
| Rating picker | `govkit/bin/lib/profiles.mjs` | Openness + reach pick `low` / `medium` / `high` (unrated -> `low`); planner & fresh delivery reviewer -> `<tier>.planner`; plan reviewer -> `<tier>.reviewer`; worker -> `taskProfile` or `executor` |
| Session check | `govkit/bin/lib/models-core.mjs` | Compares session `{provider, model, thinking}` directly against the called-for slot: exact provider+model at same effort = matching, strictly higher effort = stronger, otherwise weaker; no cross-slot rank |
| Intake start | `govkit/bin/lib/action.mjs`, `models.mjs` | No `intake` profile lookup, warning, or comparison before ratings exist |
| Task `Profile:` | `govkit/bin/lib/plan.mjs`, `hand-core.mjs`, `govkit/records/plan.md` | Accepts `cheap-executor`, `executor`, `low.planner`, `low.reviewer`, `medium.planner`, `medium.reviewer`, `high.planner`, `high.reviewer` with a non-empty reason |

### Simpler alternatives considered

- Flat eight-key `profiles:` map (`low.planner`, `low.reviewer`, …) instead of structured `tiers:` + `workers:`: slightly smaller parser diff, but repeats tier names across six flat keys and mixes worker tiers with planner/reviewer pairs rather than expressing each difficulty pair directly.
- Keeping a compatibility shim that silently translates legacy six-profile keys and ignores `intake:`: adds lasting dual-schema complexity and masks stale config instead of surfacing a clear refusal as R1 requires.

### Risks and assumptions

- Assumes: No other active project on this host is pinned to an older govkit release that shares `/home/ubuntu/.config/govkit/model-roles.yaml` and cannot be updated alongside this host config migration (not checked)
- Risk: Updating `/home/ubuntu/.config/govkit/model-roles.yaml` before merging to `main` would break `bin/govkit` on `main` → keep the host file unchanged until immediately after merge to `main`, and verify `govkit models` right after.
- Risk: `slim-ceremony-and-triage` has uncommitted edits touching `govkit/records/plan.md`, `govkit/docs/what-every-record-asks.md`, `govkit/text-limits.txt`, and `govkit/start-limits.txt` → keep our `govkit/records/plan.md` edit to the single `Profile:` line (shorter than before, no limit raise) and coordinate merge order cleanly.

### The ratings

- Risk: middle: Changes the host and project model-roles config schema used by all projects on this host, though fully reversible by git revert and caught by tests
- Openness: middle: Core pair structure and defaults are settled, with schema, migration, and host-config update choices to resolve before building
- Reach: middle: Touches profile picking, settings parsing, session comparison, hand-over resolution, config defaults, docs, and tests that other kit commands depend on

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 13012 words now, 13011 words planned (−1 words, 0.0%)
- govkit/records/plan.md: 1059 words now, 1058 words planned (−1 words, −0.1%)

Removed to pay for it:
- govkit/records/plan.md: "> Profile: optional … for judgment, or another profile with why)." (14 words)

### Actions that need your yes

1. Update /home/ubuntu/.config/govkit/model-roles.yaml (outside this repository and change branch, affecting all projects on this host) from the old six-profile profiles: keys to the new tiers: + workers: schema, immediately after this change merges to main (not before, because bin/govkit runs from committed main during this change).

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
- narrow-dispatch-safeguards-before-the-pr-20261217 · Narrow dispatch safeguards before the progressive artifact (open when the Meaning was checked)
- on-retry-move-up-a-profile-tier-instead-20261214 · On retry, move up a profile tier instead of bumping reasoning within a tier (open when the Meaning was checked)
- the-offer-of-a-cheaper-planner-is-put-as-20261208 · The offer of a cheaper planner is put as a second ask beside the kit's "Your choice": it should be part of that one ask, so a single yes approves the recommended choice and the recommended model unless the owner says to keep this model, and the agent then switches its own model itself (open when the Meaning was checked)
- the-capability-table-in-govkit-design-md-20261207 · The capability table in `govkit/design.md` has no row for `model-selection` (it has `project-processes`, which has no file in `capabilities/`), and `AGENTS.md` says there are ten capabilities where the folder holds eleven (open when the Meaning was checked)
- test-the-profile-rules-by-replaying-fini-20261207 · Test the profile rules by replaying finished plans and deliveries on two profiles and comparing what each finds, inside one rating cell (open when the Meaning was checked)
- setting-a-model-for-one-task-takes-the-p-20261207 · Setting a model for one task takes the planner's own reason, so that --owner holds only the owner's words (open when the Meaning was checked)
- govkit-models-and-the-session-reading-de-20261207 · `govkit models` and the session reading depend on the real `paseo inspect` JSON keys (`Model`, `Thinking`); a contract test against Paseo's output would catch a rename (open when the Meaning was checked)
- the-live-check-has-no-fixed-default-mode-20261206 · The live check has no fixed default model; its model is chosen from what is being tested and the model that has been or will be used for that behaviour (open when the Meaning was checked)
- a-relative-xdg-config-home-is-silently-i-20261206 · A relative `XDG_CONFIG_HOME` is silently ignored for `$HOME` (as the task says); `govkit models` does not say which host file it read or that none was found (open when the Meaning was checked)
