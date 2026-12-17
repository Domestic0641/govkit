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

---

entry: 2
kind: plan-review
record: plan-ledger
plan: normal-architect-ladder
action: plan-review
route: findings
date: 2026-12-17
session: 21d4f22a-d14b-4d2b-a2ab-1510bce5d8b4
authority: none needed
base: 86215d5f1
summary: Challenge plan review found 7 open findings (3 touching meaning, 4 touching tasks): false host-project assumption and low Risk rating, unspecified default/host tier model mappings, mis-cited research reports, missing modelsList/readLimit coverage, unguarded JS line limits, an oversized 13-file Task 4 proof with 9 untouched files, and a non-failing Task 5 proof.
reviewer: independent · gemini-4-carbon
level: challenge
meaning-unchanged: yes

## Read
Read commit `86215d5f1be90c7f2bb4fcc6cdd3e9b981a160e7` (`plans/normal-architect-ladder/plan.md` and `plans/normal-architect-ladder/ledger.md` approval entry 1, fingerprint `f9f51f7ddbdd`) and all packet inputs (`packet.1.md`, `packet.2.md`, `packet.3.md`): purpose `model-selection`, item `difficulty-model-pairs`, current `capabilities/model-selection.md`, `capabilities/kit-text.md`, research questions `#356` and `#357`, worker card/rules, and standards (`code-design`, `testing`, `test-operations`, `documentation`).

Beyond the printed inputs, read in the repository and host (read-only): `records:research.md` (entries `#358` and `#359`, omitted from the packet because the plan cited `#356` and `#357`), `govkit/rules/ratings.md`, `govkit/config/model-roles.yaml`, `govkit.yaml`, `/home/ubuntu/.config/govkit/model-roles.yaml`, `govkit/bin/govkit.mjs`, `govkit/bin/text-limits.mjs`, `govkit/bin/lib/{profiles,models-core,models,config,action,action-core,level,hand,hand-core,launch,plan,session,install,text-size}.mjs`, `govkit/records/{plan,plan-ledger}.md`, `govkit/cards/execute.md`, `govkit/docs/placement.md`, `govkit/design.md`, `govkit/trace.md`, `govkit/start-limits.txt`, `AGENTS.md`, `capabilities/{execution,research}.md`, `tests/TESTING.md`, `tests/govkit/{code-limits.txt,code-boundaries.test.mjs,fixtures.mjs,models.test.mjs,action-intent.test.mjs,action-corrections.test.mjs,text-limits.test.mjs}`, `667875bca:plans/unified-execution-loop/test-times.json`, and the six sibling govkit installations under `/home/ubuntu/Dev/{adr-delivery,adr-production,arbor-docs-library,dagster-etl,paseo-remote-exec,test-offload}`.

## Do the tasks carry the whole meaning and nothing more?
No — checked every scenario in `How each scenario is shown` and every row of `Parts affected` against Tasks 1–6 and the repository; four task/proof defects and two meaning-to-task gaps surfaced:

1. **Unspecified tier slot model/effort values (Meaning + Task 1.1):** Task 1.1 tells a worker to replace `profiles:` in `govkit/config/model-roles.yaml` with `tiers:` (`low`, `medium`, `high`, each with `planner` and `reviewer`) and `workers:`, but neither the Meaning nor Task 1.1 specifies which `{provider, model, thinking}` each of the six tier slots receives (today `govkit/config/model-roles.yaml` defines only four non-worker profiles across Opus 5.5 `low`/`medium` and Fable 5.2 `low`/`medium`, and the item specifically requires `high.reviewer` not to duplicate `high.planner` at the same model and effort). Nor does any decision or task define the new `{provider, model, thinking}` mapping for the four `profile_sets` (`anthropic`, `antigravity`, `plus-hybrid`, `openai`) in `/home/ubuntu/.config/govkit/model-roles.yaml` or sequence that post-merge host update.
2. **Missing `govkit models` tier/worker listing and `readingLimitLine` preservation (Task 2.2 & Task 2.3):** Scenario 1 (`The tiers and worker profiles`) and the item's `You will see` promise that `govkit models` lists the active set's `low`, `medium`, and `high` planner/reviewer pairs and both worker tiers (`cheap-executor` and `executor`). Today `modelsList` (`govkit/bin/lib/models.mjs:205-218`) only iterates the five roles in `roles`, which when unrated only resolves `low.planner`, `low.reviewer`, and `executor` (never printing `cheap-executor`, `medium.*`, or `high.*`), and Task 2.2 does not specify adding the tier/worker listing. Also, in `govkit/bin/lib/action.mjs:306,524-540`, `intakeText(ctx)` currently prints `readingLimitLine(ctx.repo)` (`capabilities/research.md` R4); Task 2.3 ("drop `intakeText` at unrated/intent start") and the `action.mjs:306` catch message (`"The profile this project takes requests in on..."`) must explicitly preserve `readingLimitLine(ctx.repo)` at unrated/intent start.
3. **Task 4 touches 9 unaffected test files and runs an oversized 13-file proof:** `rg` across all 13 files on Task 4's `Write:` list shows that 9 of them (`hand-end.test.mjs`, `hand-return.test.mjs`, `command-reminders.test.mjs`, `loop-integration.test.mjs`, `render.test.mjs`, `open.test.mjs`, `hold.test.mjs`, `delivery-gates.test.mjs`, `deliver.test.mjs`) contain zero references to removed six-profile names, `profiles:`, `intake:` config, or old standing/profile text (they only reference `cheap-executor`, `executor`, or caller-origin `intake`). Only 4 files (`hand-rereview.test.mjs`, `hand-packets.test.mjs`, `action-corrections.test.mjs`, `check-route.test.mjs`) need edits. Per `667875bca:plans/unified-execution-loop/test-times.json`, all 13 files sum to 369.6 file-seconds (more than half the 269.4 s 54-file everyday suite on this 4-core host, risking or exceeding the 120 s per-task proof timeout), whereas the 4 affected files sum to 150.8 file-seconds (~55 s wall-clock). (`Parts affected` and `Tests` also miscount "14 test files".)
4. **Task 5's Proof cannot fail on a limit mismatch or raise, and Task 5.3 misses `AGENTS.md:127`:** Task 5's Proof runs `node govkit/bin/text-limits.mjs`, which (`govkit/bin/text-limits.mjs:21-25`) only prints sizes and limits and unconditionally exits 0 even when files are over or under their limits; `node --test tests/govkit/text-limits.test.mjs` (0.2 s) is the check that actually fails. Task 5.3 also updates `AGENTS.md:38-41` for `strong architect` but leaves `AGENTS.md:127` (`"See govkit.yaml for publishing, checks, local rules and intake"`) referencing `intake` after `config.mjs` rejects it. (Also note `govkit/trace.md:60-61` still traces `model-selection` R1/R2 to `profiles`, `intake`, `intakeProfile`, `pickProfile`, and `plannerProfile`, and is omitted from `Parts affected`.)

Note: Tasks 5 and 6 rightly retain `Profile: strong-architect` in `plans/normal-architect-ladder/plan.md` because `bin/govkit` governs from committed `main` during this change. Every task uses `Where: a worker`, so there are no `Where: here` tasks to narrow.

## Are the Tests and Documentation sections sound?
Partly — Documentation follows `govkit/standards/documentation.md` (every entry names its file, reader, kind, point, and task), subject to fixing `AGENTS.md:127` in Task 5.3, and `Kit text proof` complies with `capabilities/kit-text.md` R1–R3 (one template line replaced in `govkit/records/plan.md` with a shorter line, −1 word / −14 bytes; consider keeping the `<slot>: <reason>` colon syntax explicit as `> Profile: optional <slot>: <reason> (default executor; cheap-executor or low.planner..high.reviewer with why).`, which is still 15 bytes shorter than the current 124-byte line).

In **Tests** and **Code design**, however, two issues fail the standards:
- **Unguarded ratcheted file-size limits (`govkit/standards/code-design.md` rules 4 & 5; `tests/govkit/code-boundaries.test.mjs`):** `tests/govkit/code-boundaries.test.mjs:129-152` enforces exact line caps in `tests/govkit/code-limits.txt`. Six modules modified by Tasks 1–3 currently have **zero** lines of headroom (`profiles.mjs` 57/57, `models-core.mjs` 124/124, `models.mjs` 277/277, `config.mjs` 163/163, `level.mjs` 238/238, `hand-core.mjs` 429/429), and `hand.mjs` (1328/1330) and `plan.mjs` (1337/1340) have 2–3 lines. Delegating `govkit.yaml` tier/worker parsing from `config.mjs` to `models-core.mjs` is good boundary consolidation (Code Design rule 1), and pure-core boundaries (`profiles.mjs` and `models-core.mjs` zero-I/O closure) are sound, but nested `tiers:`/`workers:` validation plus legacy `profiles:` refusal can easily push `profiles.mjs` or `models-core.mjs` 1+ line over its ratchet. No task includes `tests/govkit/code-boundaries.test.mjs` (0.1 s) in its proof or accounts for `tests/govkit/code-limits.txt`.
- **Missing test for `govkit models` tier/worker output and oversized Task 4 proof (`govkit/standards/testing.md` & `tests/TESTING.md`):** Planned tests do not assert that `govkit models` prints all three difficulty pairs (`low`, `medium`, `high`) and both worker tiers (`cheap-executor`, `executor`), Task 4 bundles 9 untouched medium/slow test files into a 369.6 file-second run, and Task 5's proof (`node govkit/bin/text-limits.mjs`) would not fail if `text-limits.txt` were out of sync.

## Are the stated risks true, and what was left out?
The plan's two stated risks (`bin/govkit` running from `main` before merge, and file overlap with uncommitted edits in `../slim-ceremony-and-triage` on `govkit/records/plan.md`, `govkit/docs/what-every-record-asks.md`, and `govkit/text-limits.txt`) are true, **but the plan's single stated assumption is factually false on this host and leaves out a breaking cross-project failure**:

- **Stated assumption (`plan.md:114`):** `"Assumes: No other active project on this host is pinned to an older govkit release that shares /home/ubuntu/.config/govkit/model-roles.yaml and cannot be updated alongside this host config migration (not checked)"`.
- **What the host actually holds:** Direct inspection of `/home/ubuntu/Dev/` found **six active sibling govkit projects** on this host (`adr-delivery`, `adr-production`, `arbor-docs-library`, `dagster-etl`, `paseo-remote-exec`, `test-offload`), all updated to `govkit-v0.4.0` on 2026-12-17 at 03:00–03:01Z, with **8 open change worktrees** across them (`constituent-pbi-table` in `adr-delivery`, `ocr-quality-assessment` in `arbor-docs-library`, and 6 open worktrees in `dagster-etl`), plus 4 other open change worktrees in `osgk-minimal` itself. Every one of those six sibling projects runs its vendored `govkit/bin/lib/models-core.mjs:42` (`profilesOf`) against `/home/ubuntu/.config/govkit/model-roles.yaml`. If `/home/ubuntu/.config/govkit/model-roles.yaml` is rewritten to `tiers:`/`workers:` "immediately after this change merges to `main`" (before cutting a new kit release tag and updating all six projects and their open worktrees), every `govkit` command that resolves models or checks session standing in all six sibling projects breaks immediately.
- **Left out of repository surface check:** `tests/govkit/code-limits.txt` / `tests/govkit/code-boundaries.test.mjs` (0-line headroom on 6 touched modules), `AGENTS.md:127` (`and intake`), and `govkit/trace.md:60-61`.

## Can the tasks deliver the meaning and serve the purposes?
Not until the open findings are settled. Once corrected:
- Replacing the six-rung linear ladder with `tiers: { low, medium, high }` (`planner`, `reviewer`) and `workers: { cheap-executor, executor }`, direct single-slot `placeSession` comparison, `tierRank` `coversChoice`, and removal of `intake` directly delivers item `difficulty-model-pairs` and serves `model-selection`'s purpose (letting the owner choose models once per tier/worker slot without artificial cross-provider ranking, matching Cost and Outcome, and letting the owner see what applies via `govkit models`).
- Checked untouched requirements:
  - `capabilities/model-selection.md` R1 (`The owner chooses which model each role uses`): preserved — `host`, `project`, `change`, and `hand-over` role overrides, `pi` default provider, `hasModel` refusal, and unreadable-choice refusal remain intact once the host config’s slot values are explicitly chosen by the owner and sequenced with sibling project updates.
  - `capabilities/kit-text.md` R1–R5: preserved — `govkit/records/plan.md` shrinks by 14 bytes (1 word) with valid placement proof, once Task 5 proves it via `tests/govkit/text-limits.test.mjs`.
  - `capabilities/research.md` R4 (`A session that plans reads little of the repository itself`): stays true **only if** Task 2.3 preserves `readingLimitLine(ctx.repo)` in `start planning`'s unrated/intent output when removing `intakeText(ctx)`.

## Is the research enough to judge the approach?
No, for three reasons:
1. **Mis-cited research entries:** `Research relied on` (`plan.md:144-146`) cites `#356` and `#357`, which on `records:research.md` are unanswered `kind: question` (`status: open`) entries; the actual reports are `#358` and `#359` (whose headers wrote `answers: 1` and `answers: 2` rather than `356` and `357`). Because `hand.mjs:214` embeds only cited entry numbers, the review packet omitted `#358` and `#359` altogether.
2. **Unchecked host sibling projects:** Report `#358` inspected `/home/ubuntu/.config/govkit/model-roles.yaml` and flagged host migration as an owner decision, yet never checked `/home/ubuntu/Dev/*/.govkit` (or `paseo project ls`) to see whether other projects on this host share that file — leaving the plan to rely on an unchecked, false assumption when six `govkit-v0.4.0` projects with 8 open change worktrees share `/home/ubuntu/.config/govkit/model-roles.yaml`.
3. **Missed structural test constraints and secondary test bodies:** Report `#358` did not check `tests/govkit/code-boundaries.test.mjs` / `tests/govkit/code-limits.txt` (leaving six 0-headroom modules unflagged) and explicitly noted under `Not checked` that it did not inspect the 14 secondary test files beyond `rg` match counts (causing 9 unaffected slow test files to be added to Task 4).

## Is there a better way the plan did not list?
Read `govkit/bin/lib/{models-core,models,config,install,sweep,release}.mjs`, `/home/ubuntu/.config/govkit/model-roles.yaml`, and `/home/ubuntu/Dev/*/govkit/`.

1. **Structured `tiers:` + `workers:` vs flat 8-key `profiles:`:** The plan's rejection of flat dot-keys (`low.planner`, …) and of a permanent silent legacy-translation shim is sound for clarity and R1 compliance.
2. **What makes the planned migration fail, and a better unlisted migration way:** Rewriting `/home/ubuntu/.config/govkit/model-roles.yaml` in place immediately after merging to `main` fails because all six sibling projects on `/home/ubuntu/Dev/` are on `govkit-v0.4.0` (which hard-rejects `tiers:`/`workers:` inside `profile_sets`), and even `bin/govkit update --all` skips any open change worktree that is dirty or has a running Paseo session (`govkit/bin/lib/install.mjs`). Two cleaner options exist that the plan did not weigh:
   - **Option A (zero dual-schema code, coordinated release-then-sweep cut):** Do **not** rewrite `/home/ubuntu/.config/govkit/model-roles.yaml` immediately on merge alone; instead, sequence the post-merge operational step as: (1) merge to `main`, (2) cut the new kit release (`bin/govkit release minor` — its test suite uses `NO_HOST_CONFIG`, so it passes before touching `~/.config/govkit/model-roles.yaml`), (3) run `bin/govkit update --all --in /home/ubuntu/Dev` and confirm all six sibling projects (and their 8 open worktrees) updated cleanly with none skipped, and (4) only then rewrite `/home/ubuntu/.config/govkit/model-roles.yaml` to the owner-approved `tiers:`/`workers:` mapping and verify `govkit models`.
   - **Option B (versioned host file path, e.g. `~/.config/govkit/model-tiers.yaml` or `model-roles-v2.yaml`):** If any sibling project or in-flight worktree cannot update immediately, reading the new schema from a distinct host filename leaves `~/.config/govkit/model-roles.yaml` untouched for `govkit-v0.4.0` projects/worktrees while keeping zero legacy-schema parser code in the new kit (noting only that `capabilities/model-selection.md` R2 names `model-roles.yaml`, so Option B would need an item wording tweak if chosen, making Option A preferable when all sibling worktrees can update cleanly).

## Is the plan's level right?
Weighed `risk`, `openness`, and `reach` independently under `govkit/rules/ratings.md`:
- **Risk — TOO LOW (`middle` in plan; must be `high`):** Under `govkit/rules/ratings.md:22`, *"Work that cannot be undone, or whose mistake would affect other people, other projects, live data, money or anything published, is high."* This change includes rewriting `/home/ubuntu/.config/govkit/model-roles.yaml` outside git (not undone by `git revert` in this repository) and introduces a breaking host-config schema cut shared by six other active govkit projects (`adr-delivery`, `adr-production`, `arbor-docs-library`, `dagster-etl`, `paseo-remote-exec`, `test-offload`) and their 8 open change worktrees on this host. A mistake in the host migration or its sequencing immediately breaks model resolution and hand-overs across those other projects. Rating Risk `middle` violates the `high` floor and is a finding touching the meaning. (Note: raising Risk to `high` keeps the review level at `challenge` and also requires a fresh delivery reviewer at delivery review.)
- **Openness — AGREE (`middle`):** Core three-tier planner/reviewer pairs and two worker profiles are defined by the item, with bounded schema, default/host slot mapping, and host-migration sequencing choices among a few concrete options.
- **Reach — AGREE (`middle`):** Touches one cohesive subsystem (`profiles.mjs`, `models-core.mjs`, `models.mjs`, `config.mjs`, `action.mjs`, `level.mjs`, `hand*.mjs`, `plan.mjs`), `govkit/records/plan.md`, docs, and tests that kit commands depend on, without altering unrelated subsystems (merge, git-store, verification runner, follow-ups, records parser).

## What could be improved
- **Update stale profile names in `capabilities/execution.md` (`execution`):** Requirement R7, Scenario `Profile-bounded cold retries and escalation` (`capabilities/execution.md:88`) still names `(`normal-planner`, `strong-architect`)` as examples of expensive judgment/architect profiles taking zero retries; update that requirement text in a small `execution` follow-up once `difficulty-model-pairs` lands.
- **Add a failing `--check` flag to `govkit/bin/text-limits.mjs` (`kit-text` / `execution`):** `govkit/bin/lib/loop.mjs:120` invokes `node govkit/bin/text-limits.mjs --check` for structural verification of kit-text tasks, but `govkit/bin/text-limits.mjs` ignores `--check` and exits 0 even when `compare()` finds over/under/missing entries. Implementing `--check` (exiting 1 with `describe(r)` when `!isClean(r)`) would fix a silent pass gap in the execution loop.
- **Validate research `answers:` against open question entry IDs and block citing `question` entries in `Research relied on` (`research`):** In `#358` and `#359`, workers wrote `answers: 1` and `answers: 2` instead of `356` and `357`, leaving questions `#356`/`#357` open and letting `plan.md` cite open questions instead of reports (which caused `hand.mjs` to omit the reports from the review packet). Validating `answers:` against open question entry numbers on `record submit` and checking that `Research relied on` cites `report`/`note` entries in `checkPlanRefs` would prevent this class of packet omission.

## Findings
- [corrected] Risk is rated `middle` ("fully reversible by git revert") and `Risks and assumptions` assumes no other active project on this host shares `/home/ubuntu/.config/govkit/model-roles.yaml`, but six active `govkit-v0.4.0` projects on this host (with 8 open change worktrees) share that file and break immediately if it is rewritten on merge before cutting a release and updating them; under `rules/ratings.md` ("affect … other projects … is high"), Risk must be `high` and the host migration must be sequenced after release + `govkit update --all` verification · evidence: `/home/ubuntu/Dev/{adr-delivery,adr-production,arbor-docs-library,dagster-etl,paseo-remote-exec,test-offload}/govkit/bin/lib/models-core.mjs:42`, `govkit/rules/ratings.md:22`, `plans/normal-architect-ladder/plan.md:4,67,114` · touches: meaning · why: Raised Risk to high via govkit level, replaced the host-sharing assumption with the verified six-project list, and deferred /home/ubuntu/.config/govkit/model-roles.yaml migration until after release + govkit update --all
- [corrected] Neither the Meaning nor Task 1.1 specifies which `{provider, model, thinking}` each of the six tier slots (`low.planner`..`high.reviewer`) receives in `govkit/config/model-roles.yaml` or across the four `profile_sets` (`anthropic`, `antigravity`, `plus-hybrid`, `openai`) in `/home/ubuntu/.config/govkit/model-roles.yaml`, forcing workers/operators to guess model and effort choices that belong to the owner under `model-selection` R1 and must give `high.reviewer` a distinct reviewer · evidence: `plans/normal-architect-ladder/plan.md:67-99,126`, `govkit/config/model-roles.yaml:8-26`, `/home/ubuntu/.config/govkit/model-roles.yaml:4-104`, `capabilities/model-selection.md:5-6` · touches: meaning · why: Added explicit owner decision with exact {provider, model, thinking} mappings for kit defaults (and Task 1.1) plus all four host profile sets with distinct high.reviewer slots
- [corrected] `Research relied on` cites unanswered `kind: question` entries `#356` and `#357` (`status: open`) instead of `kind: report` entries `#358` and `#359`, causing `hand.mjs` to omit the actual research reports from review packets, and research did not check sibling projects on this host or `tests/govkit/code-limits.txt` · evidence: `plans/normal-architect-ladder/plan.md:144-146`, `records:research.md` entries 356–359, `govkit/bin/lib/hand.mjs:214` · touches: meaning · why: Updated Research relied on and Evidence read to cite report entries #358 and #359 plus the sibling-project and code-limits.txt checks
- [corrected] Scenario 1 (`The tiers and worker profiles`) and the item's `You will see` promise that `govkit models` lists the `low`, `medium`, and `high` planner/reviewer pairs plus `cheap-executor` and `executor`, and `research` R4 requires printing `readingLimitLine` at planning start, but Task 2.2/Tests do not specify adding the tier/worker listing to `modelsList` (which currently only loops over the 5 `roles`) and Task 2.3/`action.mjs:306` do not specify keeping `readingLimitLine(ctx.repo)` when dropping `intakeText` · evidence: `govkit/bin/lib/models.mjs:189-192,205-218`, `govkit/bin/lib/action.mjs:306,524-540`, `plans/normal-architect-ladder/plan.md:75,107,140-141`, `capabilities/research.md:56-66` · touches: tasks · why: Specified adding tier/worker listing to modelsList in Task 2.2/Tests and preserving readingLimitLine(ctx.repo) in action.mjs in Task 2.3/Tests
- [corrected] Six JS modules on Tasks 1–3's `Write:` lists are at 0 lines of headroom in `tests/govkit/code-limits.txt` (`profiles.mjs` 57/57, `models-core.mjs` 124/124, `models.mjs` 277/277, `config.mjs` 163/163, `level.mjs` 238/238, `hand-core.mjs` 429/429), yet no task runs `tests/govkit/code-boundaries.test.mjs` in its Proof or lists `tests/govkit/code-limits.txt` if any file grows · evidence: `tests/govkit/code-limits.txt:8,19,32,36,37,40`, `tests/govkit/code-boundaries.test.mjs:129-152`, `plans/normal-architect-ladder/plan.md:120-166` · touches: tasks · why: Added tests/govkit/code-boundaries.test.mjs to Tasks 1-3 Proofs and Read lists for tests/govkit/code-limits.txt
- [corrected] Task 4 lists 13 test files on `Write:` and in `Proof` totaling 369.6 file-seconds (over half the everyday suite and risking/exceeding the 120 s per-task proof limit), even though 9 of those 13 files contain zero removed six-profile, `profiles:`, or `intake:` config references; narrow Task 4 (and the "14 test files" count in `Parts affected`/`Tests`) to the 4 actually affected files (`hand-rereview.test.mjs`, `hand-packets.test.mjs`, `action-corrections.test.mjs`, `check-route.test.mjs`, 150.8 file-seconds) · evidence: `plans/normal-architect-ladder/plan.md:15,109,182-191`, `667875bca:plans/unified-execution-loop/test-times.json` · touches: tasks · why: Narrowed Task 4, Parts affected, and Tests to the 4 actually affected secondary test files (hand-rereview, hand-packets, action-corrections, check-route)
- [corrected] Task 5's Proof (`node govkit/bin/text-limits.mjs` exits 0) never fails on a limit mismatch or raise because `govkit/bin/text-limits.mjs` unconditionally exits 0 (use `node --test tests/govkit/text-limits.test.mjs`), and Task 5.3 misses `AGENTS.md:127` (`"See govkit.yaml for publishing, checks, local rules and intake"`), which still advertises the removed `intake` setting · evidence: `govkit/bin/text-limits.mjs:21-25`, `tests/govkit/text-limits.test.mjs:13-16`, `AGENTS.md:127`, `plans/normal-architect-ladder/plan.md:201-203` · touches: tasks · why: Changed Task 5 Proof to node --test tests/govkit/text-limits.test.mjs and added AGENTS.md:127 and govkit/trace.md to Task 5
- [note] `govkit/trace.md:60-61` still traces `model-selection` R1/R2 to `profiles`, `intake`, `intakeProfile`, `pickProfile`, and `plannerProfile`, and `Kit text proof` / Task 5.1 drops the `<slot>: <reason>` colon syntax in `govkit/records/plan.md:124` (`> Profile: optional <slot>: <reason> (default executor; cheap-executor or low.planner..high.reviewer with why).` is 109 bytes, still 15 bytes shorter than today's 124-byte line).

---

entry: 3
kind: approval
record: plan-ledger
plan: normal-architect-ladder
action: planning
route: plan written
date: 2026-12-17
session: 21d4f22a-d14b-4d2b-a2ab-1510bce5d8b4
authority: Yes. For now remove the other profiles. I'll be using antigravity for the foreseeable future
base: 4495d73fb
summary: Replaces the six-profile ladder (`normal-planner`, `strong-planner`, `normal-architect`, `strong-architect`) with three explicit difficulty tiers (`low`, `mediu
approved: revised meaning
re-check: in context: revision directly addresses plan-review entry 2 findings 2.1-2.7 without expanding scope
checked: 2026-12-17T03:20:41.689Z
recorded: 2026-12-17T03:22:25.032Z


## Approved
The Meaning part of plans/normal-architect-ladder/plan.md as checked (fingerprint a793642bb271).
## Shown to the owner
#### Actions that need a yes

- none: `/home/ubuntu/.config/govkit/model-roles.yaml` is not edited by this change; its migration is sequenced after cutting a govkit release and updating the six sibling projects on this host (`govkit update --all`).

#### Risks and assumptions

- Assumes: Cutting a govkit release immediately after merging this change and running `govkit update --all` across the six active `govkit-v0.4.0` projects on this host (`adr-delivery`, `adr-production`, `arbor-docs-library`, `dagster-etl`, `paseo-remote-exec`, `test-offload`) will precede rewriting `/home/ubuntu/.config/govkit/model-roles.yaml` (checked: six sibling projects verified at `govkit-v0.4.0` with eight open change worktrees in plan-review entry 2)
- Risk: Rewriting `/home/ubuntu/.config/govkit/model-roles.yaml` before cutting a release and updating the six sibling projects would break all six projects immediately → this change does not modify `/home/ubuntu/.config/govkit/model-roles.yaml`; host migration is sequenced after release + `govkit update --all` verification.
- Risk: Six edited JS modules (`profiles.mjs`, `models-core.mjs`, `models.mjs`, `config.mjs`, `level.mjs`, `hand-core.mjs`) sit at 0 lines of headroom in `tests/govkit/code-limits.txt` → Tasks 1–3 run `tests/govkit/code-boundaries.test.mjs` in their Proofs and stay within current line limits (removing `intake` and ladder-rank code frees headroom).
- Risk: `slim-ceremony-and-triage` has uncommitted edits touching `govkit/records/plan.md`, `govkit/docs/what-every-record-asks.md`, `govkit/text-limits.txt`, and `govkit/start-limits.txt` → keep our `govkit/records/plan.md` edit to the single `Profile:` line (shorter than before, no limit raise) and coordinate merge order cleanly.

### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Six active govkit-v0.4.0 projects on this host share /home/ubuntu/.config/govkit/model-roles.yaml and would break if it were rewritten on merge before they update. Should this change make a clean schema cut (rejecting legacy profiles: and intake: keys) and defer rewriting /home/ubuntu/.config/govkit/model-roles.yaml until after cutting a release and running govkit update --all across those six projects, or add a temporary legacy fallback reader?**

- Recommended: Clean cut: reject legacy profiles: and intake: keys with a clear error naming tiers:/workers:, remove intake: from this repo's govkit.yaml in this change, and leave /home/ubuntu/.config/govkit/model-roles.yaml untouched by this change until after cutting a release and verifying govkit update --all on the six sibling projects (adr-delivery, adr-production, arbor-docs-library, dagster-etl, paseo-remote-exec, test-offload).
- Other options, not recommended: Rewriting /home/ubuntu/.config/govkit/model-roles.yaml immediately on merge — breaks all six govkit-v0.4.0 projects on this host; adding a dual-schema fallback reader — adds lasting complexity and masks stale config.
- Why: Keeps one schema owner with no dual-format ambiguity, honours R1's refusal rule for unreadable choices, and protects the six active govkit-v0.4.0 projects on this host from breaking before they are updated to the new release.

**2. Confirm the {provider, model, thinking} mapping for govkit/config/model-roles.yaml (and the target mapping for the four host profile_sets when migrated after release): - **Kit defaults (govkit/config/model-roles.yaml, provider pi):** workers: cheap-executor = claude-haiku-5-5/medium, executor = claude-sonnet-5-5/medium; tiers: low = claude-opus-5-5/low → claude-opus-5-5/medium, medium = claude-opus-5-5/medium → claude-fable-5-2/low, high = claude-fable-5-2/low → claude-fable-5-2/medium. - **Host antigravity:** workers: gemini-4-hydrogen (low/medium); low: gemini-4-neon (low → medium); medium: gemini-4-neon/medium → gemini-4-carbon/low; high: gemini-4-carbon (low → medium). - **Host anthropic:** same as kit defaults above. - **Host plus-hybrid:** workers: pi/deepseek/deepseek-flash (low/low); low: antigravity/gemini-4-neon (low → medium); medium: pi/openai-codex/gpt-6.2-sol/medium → pi/openai-codex/gpt-6.3-astra/medium; high: pi/openai-codex/gpt-6.3-astra (medium → high). - **Host openai:** workers: pi/deepseek/deepseek-flash (minimal/low); low: pi/openai-codex/gpt-6.2-sol (low → medium); medium: pi/openai-codex/gpt-6.2-sol/medium → pi/openai-codex/gpt-6.3-astra/medium; high: pi/openai-codex/gpt-6.3-astra (medium → high).**

- Recommended: Use the mappings above so every tier (low, medium, high) in both the kit defaults and all four host sets has a distinct reviewer stronger than its planner.
- Other options, not recommended: Leaving slot mappings unspecified for workers to invent, or keeping high.planner and high.reviewer identical in plus-hybrid/openai.
- Why: Model and effort choices belong to the owner under R1, and giving high.reviewer a distinct higher effort (medium on fable-5-2/gemini-4-carbon, high on gpt-6.3-astra) satisfies the item's goal that the highest tier never reviews itself on the same model and effort.

### Decisions for you

- Removed: Clean schema cut and host config migration timing

### What this does to the size of kit text

- All kit text: 13012 words now, 13010 words planned (−2 words, 0.0%)
- govkit/records/plan.md: 1059 words now, 1057 words planned (−2 words, −0.2%)

Removed to pay for it:
- govkit/records/plan.md: "> Profile: optional … for judgment, or another profile with why)." (14 words)

Unchanged protected sections: Items, Executive summary, What changes where, Simpler alternatives considered, How each scenario is shown, Not included.
## What changed
- Raised Risk from middle to high because six active govkit-v0.4.0 projects on this host share /home/ubuntu/.config/govkit/model-roles.yaml; removed host-file rewrite from this change's actions and sequenced host migration after cutting a release and running govkit update --all across all six projects (finding 2.1).
- Added explicit owner decision with exact {provider, model, thinking} mappings for kit defaults in govkit/config/model-roles.yaml and target mappings for all four host profile_sets with distinct high.reviewer slots (finding 2.2).
- Updated Research relied on and Evidence read to cite report entries #358 and #359 plus the sibling-project and code-limits.txt checks (finding 2.3).
- Updated Tasks 1–5 to specify modelsList tier/worker listing and readingLimitLine preservation (finding 2.4), add tests/govkit/code-boundaries.test.mjs to Tasks 1–3 Proofs (finding 2.5), narrow Task 4 to the 4 actually affected secondary test files (finding 2.6), and fix Task 5 Proof plus AGENTS.md:127 and govkit/trace.md (finding 2.7 / note 2.8).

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

---

entry: 4
kind: plan-review
record: plan-ledger
plan: normal-architect-ladder
action: plan-review
route: passed
date: 2026-12-17
session: 21d4f22a-d14b-4d2b-a2ab-1510bce5d8b4
authority: none needed
base: 366bbb20e
summary: In-context re-check confirmed all 7 plan-review findings (2.1–2.7) and note 2.8 are resolved in commit 366bbb20e
reviewer: same context · model unknown
level: challenge
meaning-unchanged: yes

## What was corrected
- Finding 2.1: Raised Risk from middle to high via `govkit level`, replaced the host-sharing assumption with the verified six-project list (`adr-delivery`, `adr-production`, `arbor-docs-library`, `dagster-etl`, `paseo-remote-exec`, `test-offload`), removed `/home/ubuntu/.config/govkit/model-roles.yaml` from this change's actions, and sequenced host migration after release + `govkit update --all`.
- Finding 2.2: Added explicit owner decision with exact `{provider, model, thinking}` mappings for `govkit/config/model-roles.yaml` (copied into Task 1.1) and the host `profile_sets` with distinct `high.reviewer` slots; owner approved and directed removing the non-`antigravity` host sets when migrating post-release.
- Finding 2.3: Updated `Research relied on` and `Evidence read` to cite report entries `#358` and `#359` plus the sibling-project and `code-limits.txt` evidence.
- Finding 2.4: Specified adding the tier/worker slot listing to `modelsList` (Task 2.2 & Tests) and preserving `readingLimitLine(ctx.repo)` in `action.mjs` when dropping `intakeText` (Task 2.3 & Tests).
- Finding 2.5: Added `tests/govkit/code-boundaries.test.mjs` to Tasks 1–3 Proofs and `tests/govkit/code-limits.txt` to their Read lists.
- Finding 2.6: Narrowed Task 4, `Parts affected`, and `Tests` from 13/14 files to the 4 actually affected secondary test files (`hand-rereview.test.mjs`, `hand-packets.test.mjs`, `action-corrections.test.mjs`, `check-route.test.mjs`).
- Finding 2.7 & Note 2.8: Changed Task 5 Proof to `node --test tests/govkit/text-limits.test.mjs`, added `AGENTS.md:127` and `govkit/trace.md` to Task 5, and preserved colon syntax in `govkit/records/plan.md:124`.

## Checked against
- Plan-review entry 2 findings 2.1–2.7 and note 2.8 against commit `366bbb20e` (`plans/normal-architect-ladder/plan.md` and `plans/normal-architect-ladder/ledger.md`). Every finding is settled and reflected in the plan's Meaning, Tasks, Tests, Documentation, and Proofs with owner approval recorded.

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: normal-architect-ladder
action: execute
route: delivered
date: 2026-12-17
session: 21d4f22a-d14b-4d2b-a2ab-1510bce5d8b4
authority: none needed
base: ed36b4279
summary: Replaced the six-profile ladder with difficulty tiers and worker slots in model-roles.yaml, profiles.mjs, and models-core.mjs with passing unit and boundary tests.
task: 1
outcome: done
worker: tasks-20261217032410 · gemini-4-hydrogen

## Done
- `govkit/config/model-roles.yaml`: replaced `profiles:` with `workers:` (`cheap-executor`, `executor`) and `tiers:` (`low`, `medium`, `high` each with `planner` and `reviewer`), and updated unrated role defaults to `low.planner`, `low.reviewer`, `low.planner`, and `executor` (leaving `live-check` unchanged).
- `govkit/bin/lib/profiles.mjs`: defined `TIERS`, `TIER_ROLES`, `WORKERS`, `SLOTS`, `pickTier`, `pickSlot`, and `tierRank` (mapping openness and reach to `low`/`medium`/`high`, unrated to `low`, `planner`/`delivery-reviewer` to `<tier>.planner`, `plan-reviewer` to `<tier>.reviewer`, `worker` to `taskProfile` or `executor`), and removed `PROFILES` and `canTakeIn` within the 57-line limit.
- `govkit/bin/lib/models-core.mjs`: added `slotsOf`, `mergeSlots`, and `resolveSlotsFrom` to validate and normalize `tiers:`/`workers:` (rejecting legacy `profiles:`), rewrote `placeSession` for direct single-slot comparison, updated `coversChoice` to use `tierRank`, and removed `intakeLine` within the 124-line limit.
- `tests/govkit/models.test.mjs`: wrote red-first unit tests (observed failing before implementation, then passing after) covering all 9 rating cells, unrated `low` default, `tiers:`/`workers:` validation and legacy `profiles:` rejection, layer merging, direct single-slot `placeSession`, and `tierRank`-based `coversChoice`.

## Proof observed
- Command: node --test tests/govkit/models.test.mjs tests/govkit/code-boundaries.test.mjs
- Expected: exits 0 with all tests passing.

Observed: exited 0 with 10/10 tests passing (4 in `code-boundaries.test.mjs` and 6 in `models.test.mjs`).

## Differs from the task
- In `govkit/bin/lib/models-core.mjs`, `phaseOneRatingWords` inlined `FACTORS`, `RATINGS`, and `started?.phaseOneRatings ?? started?.firstLook` instead of importing `./plan.mjs` because `plan.mjs` still imports removed `PROFILES` until Task 3.
- In `tests/govkit/models.test.mjs`, legacy tests importing `models.mjs`, `config.mjs`, and `launch.mjs` were replaced with pure unit tests on `profiles.mjs` and `models-core.mjs` because those callers are updated in Tasks 2–3.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 6
kind: delivery-review
record: plan-ledger
plan: normal-architect-ladder
action: delivery-review
route: blocked
date: 2026-12-17
session: 21d4f22a-d14b-4d2b-a2ab-1510bce5d8b4
authority: none needed
base: 2c4e8a0b9
summary: Blocked: Tasks 2–6 have not been executed yet (execute: delivered was taken after Task 1 alone)
reviewer: same context · model unknown

## Proofs run
the check is running (run 0001-a78096b4): no result may be recorded until it ends; the next check is at 2026-12-17T03:28:00.000Z

## Mechanical check
the check is running (run 0001-a78096b4): no result may be recorded until it ends; the next check is at 2026-12-17T03:28:00.000Z

## What was read and what the check flagged?
Read commit `2c4e8a0b9` (`plans/normal-architect-ladder/ledger.md` and changed files list from `start delivery-review`). Only Task 1 has been delivered; Tasks 2–6 have no evidence entries yet.

## Is each task delivered as planned?
not applicable: blocked before review because Tasks 2–6 have not been executed yet.

## Did anything unplanned change?
not applicable: blocked before review because Tasks 2–6 have not been executed yet.

## Was every action taken covered by an approval?
not applicable: blocked before review because Tasks 2–6 have not been executed yet.

## Were the planned tests and documents made?
not applicable: blocked before review because Tasks 2–6 have not been executed yet.

## Is each scenario shown by evidence?
not applicable: blocked before review because Tasks 2–6 have not been executed yet.

## What could be improved
none

## Findings
- [corrected] Tasks 2–6 have no evidence entries yet because `execute: delivered` was taken after Task 1 alone; return to `execute` to run Tasks 2–6 · evidence: `plans/normal-architect-ladder/ledger.md` (only task 1 evidence recorded on `2c4e8a0b9`) · touches: delivery · why: Returning to execute to run remaining tasks 2-6 before routing delivered

---

entry: 7
kind: evidence
record: plan-ledger
plan: normal-architect-ladder
action: execute
route: delivered
date: 2026-12-17
session: 21d4f22a-d14b-4d2b-a2ab-1510bce5d8b4
authority: none needed
base: ef74d04a9
summary: Wired tiers/workers schema, eight-slot resolution, and intake removal across config, models, action, level, govkit.yaml, and tests; verified passing after Task 3 updated plan.mjs.
task: 2
outcome: done
worker: tasks-20261217032818 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/config.mjs`: replaced `profiles` and `intake` top-level keys with `tiers` and `workers` delegated to `slotsOf` in `models-core.mjs`, updated `profile_sets` to `{only: true}`, and rejected legacy `profiles` and `intake` keys with clear errors.
- `govkit/bin/lib/models.mjs`: updated `kitProfiles`, `kitRoles`, `hostSettings`, `projectSettings`, `resolveProfiles`, `resolveModels`, `standing`, `standingAt`, `modelsList` (listing all eight slots alongside role defaults), `modelsUse`, and `modelsSet` for `tiers:`/`workers:` and `SLOTS`; removed `intakeProfile` and `intakeText`.
- `govkit/bin/lib/action.mjs`: removed `intakeText` at intent/unrated planning start while keeping `readingLimitLine(ctx.repo)`, and updated `profileText` and `plannerLine` to report the difficulty tier and `<tier>.planner` slot.
- `govkit/bin/lib/action-core.mjs`: updated `cheaperPlannerPrompt` and `weakerRefusal` messaging to name tier slots.
- `govkit/bin/lib/level.mjs`: updated `standingTextSafe` and `plannerStartsLine` for tier slots.
- `govkit.yaml`: removed `intake: normal-architect`.
- `tests/govkit/provider.test.mjs`: updated `parseConfig`, `plannerLine`, `profile_sets`/`active_set`/`govkit models use` tests to `tiers:`/`workers:`, asserted `modelsList` lists all eight slots, and isolated `XDG_CONFIG_HOME` in the CLI `--provider` test so it does not read the host's `~/.config/govkit/model-roles.yaml`.
- `tests/govkit/action-intent.test.mjs`: updated Phase 1 start/level test to verify no profile warning at intake start while keeping `readingLimitLine`, and `The planner starts on the high tier's high.planner`.

## Proof observed
- Command: node --test tests/govkit/provider.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/code-boundaries.test.mjs
- Expected: exits 0 with all tests passing.

Observed: exited 0 after Task 3 updated `plan.mjs` and `provider.test.mjs` isolated `XDG_CONFIG_HOME`: `action-intent.test.mjs` 53/53, `code-boundaries.test.mjs` 4/4, and `provider.test.mjs` 6/6 (63/63 passing).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: normal-architect-ladder
action: execute
route: delivered
date: 2026-12-17
session: 21d4f22a-d14b-4d2b-a2ab-1510bce5d8b4
authority: none needed
base: ef74d04a9
summary: Updated task Profile validation, loopIdentity slot checks, and hand-over/loop test fixtures to SLOTS
task: 3
outcome: done
worker: tasks-20261217033127 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/plan.mjs`: switched `PROFILES` import and task `Profile:` validation to `SLOTS` (`low.planner`..`high.reviewer`, `cheap-executor`, `executor`) with a non-empty reason, rejecting legacy six-profile names.
- `govkit/bin/lib/hand-core.mjs`: switched `PROFILES` import and `loopIdentity` validation to `SLOTS` while keeping the file at 429 lines within `tests/govkit/code-limits.txt`.
- `govkit/bin/lib/hand.mjs` and `govkit/bin/lib/launch.mjs`: verified both already pass `ratings` and `taskProfile` through `resolveRole` -> `resolveModels` using the `models.mjs` contract; no edits needed.
- `tests/govkit/plan.test.mjs`: updated task `Profile:` validation tests to `SLOTS` and verified legacy six-profile names (`normal-planner`, `strong-planner`, `normal-architect`, `strong-architect`) are rejected.
- `tests/govkit/launch.test.mjs`: updated `resolveRole` assertions to `low.reviewer`, `low.planner`, and `high.reviewer` kit defaults.
- `tests/govkit/loop.test.mjs`: updated cold retry bound tests from legacy profile names to `low.planner` and `high.reviewer`.
- `tests/govkit/loop-hand.test.mjs`: updated `loopIdentity` and `escalateProfile` tests to cover all `SLOTS` and reject legacy `normal-planner`.
- `tests/govkit/loop-cli.test.mjs`: updated `NONCHEAP` fixture and assertions from `strong-architect` to `high.reviewer`.

## Proof observed
- Command: node --test tests/govkit/plan.test.mjs tests/govkit/launch.test.mjs tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/loop-cli.test.mjs tests/govkit/code-boundaries.test.mjs
- Expected: exits 0 with all tests passing.
- Observed: exited 0 with 333/333 tests passing across all 6 test files (including `code-boundaries.test.mjs`).

## Differs from the task
no (`govkit/bin/lib/hand.mjs` and `govkit/bin/lib/launch.mjs` already resolved slots via `resolveModels`/`resolveRole`, so neither required edits).

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 9
kind: evidence
record: plan-ledger
plan: normal-architect-ladder
action: execute
route: delivered
date: 2026-12-17
session: 21d4f22a-d14b-4d2b-a2ab-1510bce5d8b4
authority: none needed
base: ef74d04a9
summary: Updated secondary test fixtures in hand-rereview.test.mjs, hand-packets.test.mjs, action-corrections.test.mjs, and check-route.test.mjs to the difficulty-pair tier/worker slot names and wording.
task: 4
outcome: done
worker: tasks-20261217033415 · gemini-4-hydrogen

## Done
- `tests/govkit/hand-rereview.test.mjs`: updated `strong-architect` fixture to `high.reviewer`.
- `tests/govkit/hand-packets.test.mjs`: updated `normal-planner`, `strong-planner`, `strong-architect`, and `claude-fable-5-2` fixtures/expectations to `low.planner`, `medium.planner`, `high.reviewer`, and `claude-opus-5-5`.
- `tests/govkit/action-corrections.test.mjs`: updated `strong-planner` and `: enough.` expectations to `medium.planner`/`high.planner` and `: matching.`.
- `tests/govkit/check-route.test.mjs`: updated `strong-architect` and `claude-fable-5-2 · medium` expectations to `high.planner` and `claude-fable-5-2 · low`.

## Proof observed
- Command: node --test tests/govkit/hand-rereview.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/action-corrections.test.mjs tests/govkit/check-route.test.mjs
- Expected: exits 0 with all tests passing.

Exited 0 with 122 of 122 tests passing.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 10
kind: evidence
record: plan-ledger
plan: normal-architect-ladder
action: execute
route: delivered
date: 2026-12-17
session: 21d4f22a-d14b-4d2b-a2ab-1510bce5d8b4
authority: none needed
base: ef74d04a9
summary: task 5: Update plan template, AGENTS.md, govkit/design.md, govkit/trace.md, and text limits
task: 5
outcome: done
worker: tasks-20261217033959 · gemini-4-carbon

## Done
- `govkit/records/plan.md`: replaced line 124 with `> Profile: optional slot: reason (default executor; cheap-executor or low.planner..high.reviewer with why).` (16 bytes and 2 words shorter than the previous six-profile prompt line, matching `Kit text proof`).
- `govkit/text-limits.txt`: ran `node govkit/bin/text-limits.mjs --lower`, lowering `file records/plan.md` from `5934` to `5918` bytes with no limit raises, additions, or removals.
- `AGENTS.md` (reader: sessions working in this repository; user documentation; point: delegate mechanical work to `cheap-executor` or `executor`, name an explicit difficulty tier slot `low.planner`..`high.reviewer` with a reason on `Profile:` for judgment, recommendations, cards, rules, documents, or final wording, and drop `and intake` from the `govkit.yaml` summary line): updated lines 37–42 outside the managed static rules block and line 128 (`See govkit.yaml for publishing, checks and local rules`).
- `govkit/design.md` (reader: kit maintainers; policy and context; point: explain the eight fixed slots across the `low`, `medium`, and `high` planner/reviewer difficulty pairs and the `cheap-executor`/`executor` worker profiles, how openness and reach pick the tier with `low` for unrated work, and how roles map to slots): updated the `**Profile:**` overview in `Definitions` (lines 81–92).
- `govkit/trace.md` (reader: kit maintainers; policy and context; point: trace `model-selection` R1 and R2 to `tiers`/`workers`, `pickTier`/`pickSlot`, `slotsOf`/`mergeSlots`/`resolveSlotsFrom`, `modelsUse`, `tierRank`/`coversChoice`, and `profileText`/`readingLimitLine` without `intake`/`intakeProfile`): updated lines 60–61 under `## model-selection`.

## Proof observed
- Command: node --test tests/govkit/text-limits.test.mjs
- Expected: exits 0 with all limit checks passing and no raises.

Ran `node --test tests/govkit/text-limits.test.mjs`: exited 0 with 14/14 tests passing (`file records/plan.md` lowered from 5934 to 5918 bytes, no raises); passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 11
kind: evidence
record: plan-ledger
plan: normal-architect-ladder
action: execute
route: delivered
date: 2026-12-17
session: 21d4f22a-d14b-4d2b-a2ab-1510bce5d8b4
authority: none needed
base: ef74d04a9
summary: Updated user and policy documentation under govkit/docs/ for difficulty tiers, worker profiles, and removal of intake
task: 6
outcome: done
worker: tasks-20261217034548 · gemini-4-carbon

## Done
- `govkit/docs/hand-over.md` (reader: project owners and operators): updated user documentation for the `tiers:`/`workers:` schema in `model-roles.yaml` and `govkit.yaml`, `profile_sets`/`active_set`, `govkit models` and `govkit models use`, removal of `intake`, direct single-slot session standing against `<tier>.planner`, task `Profile: <slot>: <reason>` slots (`cheap-executor`, `executor`, `low.planner`..`high.reviewer`), and loop cold-retry bounds (zero automatic retries on tier slots).
- `govkit/docs/ratings-policy.md` (reader: project owners and kit maintainers): updated policy and context documentation for the three difficulty tiers (`low`, `medium`, `high` planner/reviewer pairs) and two worker profiles (`cheap-executor`, `executor`), why explicit planner/reviewer pairs replace a linear rung ladder, why openness and reach pick the tier while risk governs review presence and acceptance rather than model strength, why fresh plan review uses `<tier>.reviewer` and delivery review uses `<tier>.planner`, direct single-slot session comparison, and removal of the `intake` setting.
- `govkit/docs/action-command.md` (reader: operators and maintainers): updated user documentation for `govkit hand`, `govkit models` (`set` and `use`), `govkit start planning` (`## Profile` printing only `planning.read_limit` at unrated/intent start with no `intake` comparison, and measuring planners directly against `<tier>.planner`), `planner-weaker`, and plan `Profile: <slot>: <reason>` checks against the eight canonical slots.
- `govkit/docs/install-and-update.md` (reader: project owners installing or updating govkit): updated user documentation in "Choosing models" to the `tiers:`/`workers:` and `profile_sets`/`active_set` schema, removed the `intake` setting, and noted that legacy `profiles` and `intake` keys are refused.
- `govkit/docs/what-every-record-asks.md` (reader: planners and reviewers): updated user documentation for the plan task `Profile:` field reference to optional `<slot>: <reason>` (default `executor`; `cheap-executor` or `low.planner`..`high.reviewer` with why).

## Proof observed
- Command: tiers:
- Expected: review confirms all five documents match the built /`workers:` schema, slot names, and removal of `intake` with no remaining six-profile ladder references.
- Observed: checked all five edited documents (`govkit/docs/hand-over.md`, `govkit/docs/ratings-policy.md`, `govkit/docs/action-command.md`, `govkit/docs/install-and-update.md`, `govkit/docs/what-every-record-asks.md`) against `govkit/config/model-roles.yaml`, `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/action.mjs`, and `govkit/bin/lib/loop.mjs`, and verified with grep across `govkit/docs/` that zero six-profile ladder or legacy `profiles:` references remain; passed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none
