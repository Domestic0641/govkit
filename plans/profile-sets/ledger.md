# Plan ledger: profile-sets

---

entry: 1
kind: approval
record: plan-ledger
plan: profile-sets
action: planning
route: plan written
date: 2026-12-10
session: d8259f38-e420-4b7f-9075-28332328839f
authority: Yes
base: 5bf23eda1
summary: Named profile sets and one-command switching
approved: what is wanted
checked: 2026-12-10T02:08:29.727Z
recorded: 2026-12-10T02:08:33.362Z

## Approved
What is wanted: the item profile-sets, as shown below, on the simple path. The owner was not shown this plan; their yes is not an approval of its Meaning or its tasks, which the planner recorded under it with no second ask.
## Shown to the owner
First look (a first guess): risk low, openness low, reach low.

### Item 1 of 1: Named profile sets and one-command switching

- Capability: model-selection (existing)
- Depends on: nothing

**Contributes to**

- model-selection: Lets the owner keep named profile sets (such as `anthropic` and `antigravity`) side by side and switch the active set in one command without losing either configuration.
- Objective: Owner's time and Cost — makes switching providers when usage limits hit a one-command operation instead of manual YAML editing.

**Why**

Today the host and project settings hold only one flat `profiles:` table, so switching between providers (for example from Anthropic/Pi to Antigravity when usage runs out, and back) requires overwriting or commenting out `~/.config/govkit/model-roles.yaml` by hand.

**What changes**

- Host and project settings can define named profile sets (under `profile_sets:`), each mapping any of the six profiles to a provider, model and effort, plus an `active_set:` setting that chooses which set is active (leaving plain `profiles:` working unchanged when no active set is named, or letting `profiles:` layer on top).
- One command (`govkit models use <set>` or `govkit models use default` to clear the active set) updates `active_set` in the host's model-roles file and confirms the new active set, refusing an unknown set name.
- Listing models (`govkit models`) shows the active profile set when one is in use, and refuses a malformed `profile_sets` block or an `active_set` that names a set not defined at that level.

**Why this is the least that does it**

Named `profile_sets`, an `active_set` selector, and `govkit models use <set>` are the minimum needed to keep multiple provider tables side by side and flip between them in one command; omitting the switch command would still force hand-editing YAML.

**You will see**

- Defining `profile_sets` (e.g. `antigravity` and `anthropic`) in `~/.config/govkit/model-roles.yaml` and running `govkit models use antigravity` switches every project on the host to that set, shown in `govkit models`.
- Running `govkit models use default` (or `govkit models use anthropic`) switches back immediately, and passing an unknown set name is refused without changing the file.

**Not included**

- Automatic fallback when a provider hits a rate limit or quota error at runtime.
- Per-change `active_set` overrides on the records branch (`govkit models set` already covers per-change role overrides).

**Changed requirement, in model-selection**

#### Requirement: The ratings pick each role's profile (R2)
Each role in a piece of work runs on one of six named profiles, picked by the work's ratings, and the owner sets the provider, model and effort each profile names.

##### Scenario: The profiles
- WHEN the kit is used in a project
- THEN it offers six profiles, from weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect and strong architect, each naming a provider (defaulting to `pi`), a model and an effort that the owner can set for the host or for the project

##### Scenario: Named profile sets
- WHEN the host or project settings define `profile_sets` and name an `active_set`
- THEN the active set's profiles apply at that level (with any top-level `profiles` entries at that level layered on top), `govkit models` names the active set, and an `active_set` that names no defined set is refused

##### Scenario: Switching the active profile set
- WHEN the owner runs `govkit models use <set>` (or `govkit models use default` to clear it)
- THEN the host's `model-roles.yaml` is updated to that `active_set` (or cleared on `default`) and the new active set is reported; an unknown set name is refused and the file is left unchanged

##### Scenario: Intake
- WHEN a session takes in a new request
- THEN the kit tells it which profile the project names for intake, the strong planner unless the project names another, and the session gives the first-look ratings

##### Scenario: The planner
- WHEN the first-look ratings are given
- THEN the planner is picked from the ratings for openness and reach: the normal planner when both are low or when one is middle and the other low, the strong architect when both are high, and the strong planner otherwise; an executor profile never plans

##### Scenario: One planner
- WHEN a piece of work is planned
- THEN the session that took in the request writes what is wanted, and one planner, started on the profile the ratings call for, writes the plan and owns the change from then on; the session that took in the request is not compared with the planner's profile; simple work small enough to do in place has no planner and is done by the session that took it in

##### Scenario: The planner at the item ask
- WHEN the owner is asked to approve what is wanted for work that will go to a planner, on a host that can start one
- THEN the ask names the profile the planner will be started on, the provider, model and effort it names, and the ratings that picked it, beside the choice whether to begin planning

##### Scenario: A session on a weaker profile
- WHEN the session at work is on a weaker profile than the ratings call for
- THEN the kit says so and the agent stops and asks the owner: change the session's model, hand the work to a new session on the profile called for, or carry on; the owner's choice is recorded
- THEN that choice holds for the profile the ratings called for when it was made; when a rating is raised and a stronger profile is called for, the owner is asked again

##### Scenario: Where a session stands
- WHEN the kit compares the session at work with a profile
- THEN it reads the session's provider, model and effort (from Paseo when running under Paseo, else from Pi's environment with provider `pi`); a session counts as at least a profile only when both its provider and its model match that profile's provider and model at that profile's effort or a higher one; a session whose provider and model no profile names counts as weaker; a session whose model cannot be read is told which profile is called for and is not stopped

##### Scenario: Changing the session's model
- WHEN the owner chooses to change the session's model
- THEN the agent changes it itself where the host lets it, the session carries on with what it has learned, and the kit says which profile the session is on afterwards

##### Scenario: A session on a stronger profile
- WHEN the session at work is on a stronger profile than the ratings call for
- THEN the kit says which profile the work can go to, the work does not stop for it, and the next ask put to the owner also offers to change the session's model or to hand the work to a new session on that profile

##### Scenario: The plan's reviewer
- WHEN a plan is reviewed
- THEN the reviewer is a fresh session on the strong planner for a plan the ratings give to the normal planner, and on the strong architect for every other plan

##### Scenario: The check of the delivery
- WHEN a delivery is checked
- THEN the check runs on the planner's profile, whether in the planner's own context or in a fresh session; a fresh session for it is never on a weaker profile than the strong planner; work done in place is checked by the session that did it, on the profile it is on

##### Scenario: A task
- WHEN a task is handed to a worker
- THEN it runs on the executor, on the cheap executor when the plan marks the task as mechanical, and on the normal planner when the plan marks it as needing judgment; the plan may name any other profile for a task, with a line of reason

##### Scenario: The owner's own choice
- WHEN the owner has named a provider, model or effort for a role, for the change or for one hand-over
- THEN that choice is used, and no pick replaces it

##### Scenario: Which profile applies
- WHEN the owner asks which models a change uses
- THEN the kit names each role's profile, the provider, model and effort it names, and the rating or the choice that picked it

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Named profile sets and one-command switching (profile-sets).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## What changed
first approval
## Follow-ups read
- the-ask-about-what-is-wanted-still-adds-20261209 · The ask about what is wanted still adds the "Cheaper planner" block for a main session that does the work in place on the intake profile (open when the Meaning was checked)
- keep-the-offer-of-a-cheaper-model-out-of-20261209 · Keep the offer of a cheaper model out of the main session's ask for work done in place (open when the Meaning was checked)
- the-offer-of-a-cheaper-planner-is-put-as-20261208 · The offer of a cheaper planner is put as a second ask beside the kit's "Your choice": it should be part of that one ask, so a single yes approves the recommended choice and the recommended model unless the owner says to keep this model, and the agent then switches its own model itself (open when the Meaning was checked)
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
plan: profile-sets
action: execute
route: delivered
date: 2026-12-10
session: d8259f38-e420-4b7f-9075-28332328839f
authority: none needed
base: 6bd909278
summary: Added profile_sets and active_set to config.mjs and models.mjs, added modelsUse and govkit models use, and added tests in provider.test.mjs.
task: 1
outcome: done
worker: this session

## Done
- `govkit/bin/lib/config.mjs`: added `profile_sets` and `active_set` to `TOP`, validated sets and `active_set`, returned `profileSets` and `activeSet`.
- `govkit/bin/lib/models.mjs`: added `profile_sets` and `active_set` support to `hostSettings` and `projectSettings` (layering top-level `profiles` on top of the active set), displayed active profile set in `modelsList`, and exported `modelsUse(ctx, {set})` to set or clear (`default`) `active_set` in the host file.
- `govkit/bin/govkit.mjs`: wired `govkit models use <set>` in CLI parsing, dispatch, and `USAGE`.
- `tests/govkit/provider.test.mjs`: added test covering `profile_sets` and `active_set` (including mixed `pi` + `antigravity` sets), top-level `profiles` layering, `modelsList` active-set display, and `govkit models use <set>` / `default` / unknown-set refusal.

## Proof observed
Ran `node --test tests/govkit/provider.test.mjs tests/govkit/models.test.mjs`: 23/23 tests passed (0 failures, 2.9 s): passed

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
plan: profile-sets
action: execute
route: delivered
date: 2026-12-10
session: d8259f38-e420-4b7f-9075-28332328839f
authority: none needed
base: 6bd909278
summary: Documented profile_sets, active_set, and govkit models use in govkit/docs/hand-over.md.
task: 2
outcome: done
worker: this session

## Done
- `govkit/docs/hand-over.md` (reader: owners and agents configuring govkit models; kind: user documentation): documented `profile_sets`, `active_set`, and `govkit models use <set>` / `default` under "Models".

## Proof observed
Inspected the updated Models section of `govkit/docs/hand-over.md` against `govkit/bin/lib/models.mjs`, `govkit/bin/lib/config.mjs`, and `govkit/bin/govkit.mjs`: all keys, layering rules, and CLI forms match the implementation: passed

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
kind: delivery-review
record: plan-ledger
plan: profile-sets
action: delivery-review
route: passed
date: 2026-12-10
session: d8259f38-e420-4b7f-9075-28332328839f
authority: none needed
base: 9233e0930
summary: Delivery matches item profile-sets and both planned tasks; proofs and project check passed with no open findings.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/provider.test.mjs tests/govkit/models.test.mjs` · exit 0 · 2.9 s
    # Subtest: profile_sets and active_set work in config.mjs, host settings, modelsList, and govkit models use (including mixed providers)
    ok 23 - profile_sets and active_set work in config.mjs, host settings, modelsList, and govkit models use (including mixed providers)
      ---
      duration_ms: 397.900683
      type: 'test'
      ...
    1..23
    # tests 23
    # suites 0
    # pass 23
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2861.152407
- task 2 · observation: not run by the command · Proof: Inspect the updated Models section of govkit/docs/hand-over.md against models.mjs, config.mjs, and govkit.mjs to confirm accuracy.

## Mechanical check
- Size: 5 files changed, +180 -26 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: none
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 242.9 s (expected 180 s)
    Time: 242.9 s in the run, against 180 s at growing; 853 tests
    Test files over 60 s: tests/govkit/action-corrections.test.mjs 61.8 s in the run (old); tests/govkit/complete-clones-and-checks.test.mjs 62.9 s in the run (old); tests/govkit/complete-merge.test.mjs 106.7 s in the run (old); tests/govkit/hand-packets.test.mjs 67.7 s in the run (old)
- Ran long: the project's check took 242.9 s (expected 180 s); it passed, and a follow-up is offered
- Proof lines: task 1 980d8950a3e0; task 2 7e6489199c90
- Checked on: code 867c06c8c4a3eeef4dad89f1725b7976d25c75fb · default branch 5bf23eda15b69b0ee45975dcfc6881f8b3c9caa8 · project check passed
flags: proof is an observation only, task 2

## What was read and what the check flagged?
Read the mechanical check (range `6bd909278..9233e0930`), the `profile-sets` item and plan, the `model-selection` capability requirements, evidence entries 2 and 3, the full diff of all five changed files (`govkit/bin/govkit.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/models.mjs`, `govkit/docs/hand-over.md`, `tests/govkit/provider.test.mjs`) alongside their surrounding code, and the testing and documentation standards.

The mechanical check flagged:
- `proof is an observation only, task 2` (inspecting `govkit/docs/hand-over.md` against the implementation).
- `Ran long`: the project check took 242.9 s against 180 s expected (four pre-existing test files over 60 s, all marked `(old)`), passed all 853 tests, and offered a follow-up.
- No unplanned files, no unchanged planned files, no evidence differing from tasks, and no findings in evidence.

## Is each task delivered as planned?
- **Task 1 (`Add profile_sets, active_set, and govkit models use`):** Delivered as planned. `govkit/bin/lib/config.mjs` adds `profile_sets` and `active_set` to `TOP`, validates profile sets (rejecting inline maps, reserved `default`, unknown profiles, and invalid fields) and `active_set` (must be a non-empty string present in `profile_sets`), and returns `profileSets` and `activeSet`. `govkit/bin/lib/models.mjs` adds `mergeProfiles`, supports `profile_sets` and `active_set` in `hostSettings` and `projectSettings` (layering top-level `profiles` on top of the active set at each level), displays active sets in `modelsList`, and exports `modelsUse(ctx, {set})` to set or clear (`default`) `active_set` in the host file while refusing unknown sets without writing. `govkit/bin/govkit.mjs` wires `govkit models use <set>` in argument parsing, dispatch, and `USAGE`. `tests/govkit/provider.test.mjs` adds tests covering these behaviours. Proof in mechanical check: `node --test tests/govkit/provider.test.mjs tests/govkit/models.test.mjs` exited 0 (23/23 passed, 2.9 s).
- **Task 2 (`Document profile_sets, active_set, and govkit models use`):** Delivered as planned. `govkit/docs/hand-over.md` adds a bullet under "Models -> The commands" documenting `govkit models use <set>`, `govkit models use default`, `profile_sets:`, `active_set:`, unknown-set refusal, and top-level `profiles:` layering in both host and project configs. Observation proof verified directly against `config.mjs`, `models.mjs`, and `govkit.mjs`: all keys, layering rules, refusals, and CLI forms match the implementation.

## Did anything unplanned change?
No. All five changed files (`govkit/bin/govkit.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/models.mjs`, `govkit/docs/hand-over.md`, `tests/govkit/provider.test.mjs`) are named by tasks 1 and 2, and every diff hunk is inside its task (the only other file in the commit range is `plans/profile-sets/ledger.md`).

## Was every action taken covered by an approval?
None taken. Compared evidence entries 2 and 3 ("Actions that needed a yes": `none`), tasks 1 and 2 (`Actions: none`), and the plan's "Actions that need a yes" (`none`); no action on the always-needs-a-yes list was taken.

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
1. **Against the item (`profile-sets`):** The result delivers exactly what the item says changes — `profile_sets` and `active_set` in host and project settings with top-level `profiles` layering, `govkit models use <set>` / `default` with unknown-set refusal leaving the file unchanged, and `govkit models` displaying the active set and refusing malformed `profile_sets` or unknown `active_set`. Neither excluded item (automatic fallback on rate limit/quota error; per-change `active_set` overrides on the records branch) was added.
2. **Planner's tasks and Parts affected against the item:** Both tasks and all five entries in Parts affected (`config.mjs`, `models.mjs`, `govkit.mjs`, `govkit/docs/hand-over.md`, `tests/govkit/provider.test.mjs`) stay strictly inside the item.
3. **Changed files, ratings, and unnamed requirements:** Every changed file is listed in Parts affected. Risk, openness, and reach remain low (additive config keys, host-file switcher, docs, and tests). Unnamed requirements in `model-selection` (R1 role precedence, R2 intake/planner/session/review/task profiles and owner overrides) remain unchanged and true: without `active_set`, profile resolution and `modelsList` output are unchanged, and all 853 tests in the project check passed.

## Were the planned tests and documents made?
- **Tests:** The planned test in `tests/govkit/provider.test.mjs` was written and passed in the mechanical check (398 ms for the new subtest). It tests through public interfaces (`parseConfig`, `resolveProfiles`, `modelsList`, `resolveModels`, and CLI `govkit models use`), uses no sleeps or network calls, and cleans up its temporary `xdg` directory in a `finally` block, keeping the testing standard.
- **Documents:** `govkit/docs/hand-over.md` was updated under "Models -> The commands", the single maintained user-documentation source for model settings. It is concise, aimed at owners and agents configuring models, and factually matches `config.mjs`, `models.mjs`, and `govkit.mjs`.

## Is each scenario shown by evidence?
- **Named profile sets (R2):** Shown by `tests/govkit/provider.test.mjs` subtest 23 (passed in mechanical check): verifies `parseConfig` with `profile_sets` and `active_set` (mixed `pi` and `antigravity`), refusal of undefined `active_set` and reserved `default`, host `profile_sets` + `active_set` with top-level `profiles` layering via `resolveProfiles`, and `Active profile set: hybrid (host).` in `modelsList`.
- **Switching the active profile set (R2):** Shown by `tests/govkit/provider.test.mjs` subtest 23 (passed in mechanical check): exercises CLI `govkit models use antigravity` (updates host file, reports new active set, changes resolved profiles), `govkit models use nope` (refused with `no-such-set`, host file byte-identical), and `govkit models use default` (clears `active_set`, reports cleared, reverts to default `pi` provider).
- **Existing scenarios of R2:** Unchanged; verified by the passing `models.test.mjs` / `provider.test.mjs` proof (23/23) and the full project check (853 tests passed).

## What could be improved
none

## Findings
- [note] `active_set` membership checks use `in` on plain objects (`doc.active_set in out.profileSets` in `config.mjs`, `doc.active_set in profileSets` and `want in host.profileSets` in `models.mjs`) rather than `Object.hasOwn(...)`, so inherited `Object.prototype` names like `toString` would not be rejected as missing sets · evidence: `govkit/bin/lib/config.mjs` line 85, `govkit/bin/lib/models.mjs` lines 128 and 321
- [note] `tests/govkit/provider.test.mjs` imports `modelsUse` without calling it directly (the test exercises `govkit models use` via `spawnSync`), and tests project-level `profile_sets`/`active_set` through `parseConfig` rather than `resolveProfiles`/`modelsList` · evidence: `tests/govkit/provider.test.mjs` lines 8 and 97–106

---

entry: 5
kind: completion
record: plan-ledger
plan: profile-sets
action: completion
route: accepted
date: 2026-12-10
session: d8259f38-e420-4b7f-9075-28332328839f
authority: Yes
base: db9c7c85b
summary: accepted on the owner's yes to what is wanted: profile-sets
outcome: accepted

## Scenarios
- profile-sets · The ratings pick each role's profile · The profiles: accepted on the delivery review: its check judged the scenario shown by evidence
- profile-sets · The ratings pick each role's profile · Named profile sets: accepted on the delivery review: its check judged the scenario shown by evidence
- profile-sets · The ratings pick each role's profile · Switching the active profile set: accepted on the delivery review: its check judged the scenario shown by evidence
- profile-sets · The ratings pick each role's profile · Intake: accepted on the delivery review: its check judged the scenario shown by evidence
- profile-sets · The ratings pick each role's profile · The planner: accepted on the delivery review: its check judged the scenario shown by evidence
- profile-sets · The ratings pick each role's profile · One planner: accepted on the delivery review: its check judged the scenario shown by evidence
- profile-sets · The ratings pick each role's profile · The planner at the item ask: accepted on the delivery review: its check judged the scenario shown by evidence
- profile-sets · The ratings pick each role's profile · A session on a weaker profile: accepted on the delivery review: its check judged the scenario shown by evidence
- profile-sets · The ratings pick each role's profile · Where a session stands: accepted on the delivery review: its check judged the scenario shown by evidence
- profile-sets · The ratings pick each role's profile · Changing the session's model: accepted on the delivery review: its check judged the scenario shown by evidence
- profile-sets · The ratings pick each role's profile · A session on a stronger profile: accepted on the delivery review: its check judged the scenario shown by evidence
- profile-sets · The ratings pick each role's profile · The plan's reviewer: accepted on the delivery review: its check judged the scenario shown by evidence
- profile-sets · The ratings pick each role's profile · The check of the delivery: accepted on the delivery review: its check judged the scenario shown by evidence
- profile-sets · The ratings pick each role's profile · A task: accepted on the delivery review: its check judged the scenario shown by evidence
- profile-sets · The ratings pick each role's profile · The owner's own choice: accepted on the delivery review: its check judged the scenario shown by evidence
- profile-sets · The ratings pick each role's profile · Which profile applies: accepted on the delivery review: its check judged the scenario shown by evidence

## Waived
none

## Follow-ups raised
- the-project-s-check-ran-long-in-plan-pro-20261210 · offered · for review · the project's check ran long in plan profile-sets: 242.9 s, expected 180 s

## Not accepted
none

## Integrated
- Merged: db9c7c85b (change/profile-sets) into main
- model-selection: changed R2 · The ratings pick each role's profile
- Items delivered: profile-sets
