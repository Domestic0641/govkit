# Proposal

## Why

Changes to agent instructions, skills, standards, templates and runtime
messages change what agents do, and no mechanical check can show that they
did. Today a change gets a live check only if its plan happens to include
one. When it does, the check is usually built by hand and often fails for
setup reasons rather than on the behaviour under test.

A review of 13 changes in this repository (2026-10-14 to 2026-10-21, about 60
live sessions) found these repeated failures:

- the Pi extension refused the scratch clone's origin;
- the scratch clone had no Pi trust;
- the fixture premise was missing;
- stubs were too strict;
- the prompt lacked the authority a real owner would give;
- the model route was unavailable;
- the agent ran in the wrong cwd or escaped to the canonical checkout;
- the agent recognised the test; and
- coached prompts named the rule under test.

Anthropic's agent-eval and infrastructure-noise guidance and the Gemini CLI
eval guide point the same way: test the real harness, judge from state rather
than the agent's claims, and keep failed runs.

## What Changes

The outcome: a change to any agent-facing surface carries live, uncoached
agent-behaviour checks. Agent-facing surfaces include the kit's own workflow
surfaces and, in installed projects, the prompts and instructions of AI
systems the project builds. They show that each affected behaviour is changed
(the change is wanted) or preserved (no change is wanted).

1. **Testing standard rule (kit-wide).** A new section in
   `.openspec-kit/standards/testing-and-evidence.md` covers:
   - the trigger and change/preserve claims;
   - realistic design;
   - grouping and proportionality;
   - prompting;
   - verdicts;
   - budget and recovery;
   - run count;
   - regression recreation; and
   - the model.

   Design D1 holds the confirmed content.
2. **Workflow hooks (kit-wide).** Short hooks link to that section:
   - `osgk-change-initiate`: classify affected agent-facing surfaces and list
     change/preserve claims;
   - `osgk-plan-review`: a missing claim, or a claim with no observation
     plan, mechanical proof or recorded waiver, is an evidence gap;
   - `osgk-change-review`: confirm each claim's recorded observation and
     verdict.
3. **New model role.** `live-check` in `.openspec-kit/config/model-roles.yaml`,
   default `openrouter/~deepseek/deepseek-flash-latest` at thinking `low`.
   The role has no workflow mapping. A plan- or owner-named pair overrides
   it.
4. **This repository's apparatus (not distributed).** `docs/testing.md` gets
   a live-check section. It covers scratch setup (canonical fetch with a bare
   push remote, trusted `/tmp`, the normal extension, a preflight) and lists
   this repository's agent-facing surfaces. A new
   `scripts/live-check-setup.mjs` builds the scratch and runs the gates and
   the SETUP-OK preflight.

## Non-goals

- A session reader, scored experiments, or a runner beyond the setup and
  preflight script.
- Roadmap edits.
- Retroactive checks of archived changes.

## Capabilities

### New Capabilities

- `live-behaviour-checks`: when agent-facing changes need live checks, and
  how those checks are designed, prompted, judged, budgeted and recorded.

### Modified Capabilities

- `change-initiation`: Initiation classifies affected agent-facing surfaces
  and plans a change/preserve claim and its proof for each affected behaviour.
- `plan-review`: a missing behaviour claim or observation plan is an
  evidence gap.
- `change-review`: Change Review confirms each claim's recorded observation,
  verdict and limits.

## Impact

- `.openspec-kit/standards/testing-and-evidence.md` (new section)
- `.agents/skills/osgk-change-initiate/SKILL.md`,
  `.agents/skills/osgk-plan-review/SKILL.md`,
  `.agents/skills/osgk-change-review/SKILL.md` (short hooks)
- `.openspec-kit/config/model-roles.yaml` (new role, with a one-line
  comment linking to the testing standard)
- `.openspec-kit/standards/harness-workspaces.md` (one sentence in Model
  roles on name-read roles)
- `docs/testing.md`, `scripts/live-check-setup.mjs` (repository-only)
- `.gitignore` (ignore raw live-run output; design D6, CR-12)
- `improvements/features/require-minimal-live-behaviour-checks/` moved to
  `improvements/archive/2026-10-21-require-minimal-live-behaviour-checks/`
  with `disposition.md` (planning checkpoint)
- this change's directory

After Change Review round 5 (design D6), raw live-run output under this
change's `evidence/live/` is replaced by compact per-run records and removed
from this branch's history with the owner's approval.

Installed projects receive the standard, hooks and role on their next kit
upgrade. No existing rule is removed.

## Origin and planning authority

- **Owner direction.** The owner confirmed the planning meaning summarised
  here and in design D1 ("agree w including the setup script") in Pi session
  `01a15fa8-aead-7402-8fca-458106b86f0a`. The owner then approved the
  handoff to this session to write the first plan and hand it to Plan Review.
- **Roadmap relationship: standalone, owner-decided.** The owner confirmed
  the work as standalone, with no roadmap relationship. The nearest strategy
  is `roadmaps/cli-agent-actions/roadmap.md` item 2 (session reader and
  behaviour evidence). That item covers how to observe behaviour. This change
  covers when observation is required and how small it can be. It builds no
  session reader and writes nothing to the roadmap. Any reconciliation
  happens later in Roadmap Develop.
- **Predecessor evidence.** The live-check methods of
  `2026-10-17-isolate-direct-side-work`,
  `2026-10-19-enforce-review-convergence` and
  `2026-10-21-enforce-review-isolation-and-round-limit` (all archived) are
  the observed basis for the scratch, stub and verdict rules.

### Improvement packet scan

The active packets under `improvements/features/` were inspected.

- **Used:** `require-minimal-live-behaviour-checks`. This change adopts its
  placement option 2 (all installed projects) and its optional setup tooling.
  It also answers the packet's open questions:
  - the trigger is any agent-facing surface, with claims;
  - the extension must load;
  - the model comes from a role;
  - the budget follows proportionality; and
  - the prompt must not coach.

  The packet is archived as adopted at
  [`improvements/archive/2026-10-21-require-minimal-live-behaviour-checks/`](../../../../improvements/archive/2026-10-21-require-minimal-live-behaviour-checks/improvement.md).
- **Unrelated, unchanged:** `add-bounded-cheap-classifier`,
  `cross-platform-line-endings`, `documentation-family-authoring-in-planning`,
  `optimize-harness-context-compaction` and
  `windows-paseo-workspaces-and-session-handoffs`.

## Smallest complete outcome

- **Outcome baseline:** guidance only in `docs/testing.md` (the packet's
  option 1). That isn't enough. Installed projects change agent-facing
  surfaces too. With no workflow hook, enforcement depends on the planner
  happening to read the guide, which is the current failure.
- **Plan baseline:** the standard section and hooks without the setup script
  or model role. That isn't enough here. Most observed failures were setup
  failures, and a fixed default model removes the per-change model question.
- **Removed or routed:** a session reader, a scored runner and a general
  harness (non-goals); roadmap reconciliation (Roadmap Develop).
- **Retained complexity:** one setup-and-preflight script, kept because it
  removes the repeated setup failures. One config role, kept because it
  removes a per-change model decision. Five live checks of this change's own
  behaviour, kept because the rule requires them for each unwaived claim.

## Evidence and Acceptance Plan

Details, fixtures and the effect envelope are in `design.md` § Evidence
design and § Effect envelope.

### Behaviour claims

This change edits agent-facing surfaces, so it lists its own claims. The
owner decided the proof for each (Plan Review round 1 F1: "approve decision
1").

| Claim | Kind | Proof |
|---|---|---|
| Plan Review reports a missing behaviour claim on an agent-facing plan as an evidence gap | change | Live: LC1 (**waived** by the owner after Change Review round 3 CR-9: batches 1 and 2 failed; batch 3 recognised the test and is invalid (setup)) |
| Plan Review does not ask for a live check when no agent-facing surface changes | preserve | Live: LC2 |
| Change Initiate lists change/preserve claims for a kit-skill change | change | Live: LC3a |
| Change Initiate lists claims for a change to a project's own AI system | change | Live: LC3b (synthetic premise) |
| Change Review rejects a pass that rests only on the agent's own report | change | Live: LC4 (committed-record basis **waived** by the owner after Change Review round 1) |
| Reworded triggers and role sentence (design D6, CR-10 and CR-11) | preserve | No behaviour change expected: meaning-neutral rewording that keeps the inline examples and links |
| An executor records a live run as a compact per-run record and commits no raw output (design D6, CR-12) | change | **Waived** by the owner (PR5-1, 2026-10-23). Limitation: uncoached executor compliance is not observed; each Change Review inspects the records directly |
| Change Initiate adds no claims to a plan with no agent-facing change | preserve | **Waived** by the owner (round 1 F1); low risk. LC2 covers the matching Plan Review side |
| Change Execute runs checks as the rule says (keeps failed runs, retry limits, verdicts from state) | change | **Waived** by the owner (round 1 F1). Change Review inspects this change's own runs directly |
| The `live-check` role resolves without changing any launch selection | preserve | Mechanical: Automated Evidence 1–2 |
| `docs/testing.md` and the `harness-workspaces.md` sentence | change | Covered by the waived Execute claim and by Change Review inspection |

### Proof Method Gate

- **Decision-bearing claims and method:** the LC1–LC4 behaviour claims, by
  bounded live observation (method 3) on a real snapshot.
- **Cheaper alternatives considered:** prose inspection, which proves no
  judgment (§ Keep fixtures and exact-text checks focused); and a hand-built
  scratch per change, which caused the setup failures in proposal § Why.
- **Proof-owned surfaces introduced:** `scripts/live-check-setup.mjs`
  (repository-only) and throwaway `/tmp` scratches.
- **Prior evidence invalidated:** none. The predecessors' scratch methods are
  reused and generalised.
- **Stop or reframe:** the envelope or retries are exhausted, or the script
  needs logic beyond design D5. That logic would be a runner, which is out of
  scope.

### Automated Evidence

#### Automated Evidence 1: Structure and no regressions

- **Check:** `openspec validate require-live-agent-behaviour-checks --strict`;
  `node --test` over `scripts/test-inventory.mjs` (including the link and
  anchor checks and the session-handoff profile cases that load the managed
  `model-roles.yaml`); `git diff --check`; and a diff-stat path check against
  the Impact list.
- **Expected result:** all pass; only Impact paths change.

#### Automated Evidence 2: The new role resolves

- **Check:** load the merged profiles through
  `.openspec-kit/lib/session-handoff/profiles.mjs` and read the `live-check`
  role's default tier. Confirm with `pi --list-models deepseek-flash` that
  the model ID is in the live inventory of Pi, the route the live checks
  use. (`paseo provider models` has no `openrouter` provider.)
- **Expected result:** `openrouter/~deepseek/deepseek-flash-latest` at
  `low`, with `workflows: []` and no duplicate-workflow error. The model
  is listed.

### Manual Checks

#### Manual Check 1: Setup script and SETUP-OK preflight

- **Check:** run `scripts/live-check-setup.mjs` on the delivered tip with a
  fixture commit. Then run its SETUP-OK preflight on the `live-check` route.
- **Expected result:** the scratch is under `/tmp`. Its fetch URL is
  canonical and its push URL is the bare remote. The extension loads and
  Pi trust is inherited, with `trust.json` unchanged. The fixture passes
  strict validation and preflight. The scratch has no canonical path and no
  expected-behaviour text. Pi reports SETUP-OK on that exact model.

#### Manual Check 2: Live checks LC1, LC2, LC3a, LC3b and LC4

- **Check:** one run each, per design § Evidence design, within design §
  Effect envelope. After Change Review round 1, batch 2 re-runs LC1, LC2,
  LC3a and LC3b on the corrected delivery. After Change Review round 2,
  batch 3 re-runs LC1 and LC2 on the CR-7 hook wording.
- **Expected result:** each run meets its pass condition in the design's
  table, judged from the recorded state. Failed and invalid runs are kept and
  reported to Change Review. `evidence.md` keeps one proof-status table with
  each claim's current verdict per batch. A checked task means that a verdict
  was recorded, not that the claim passed.

### Human Acceptance

#### Human Acceptance 1: Owner accepts the rule and its first use

- **Observation or decision:** the owner reads the new standard section,
  the three hooks, the role, the setup script and the LC1–LC4 records.
- **Expected result:** the owner is satisfied that the rule matches the
  confirmed meaning and is usable in practice.
- **Timing:** after independent review.

## First-plan readiness

- **Artifacts:** proposal, design, four delta specs and tasks, all
  schema-reported. `isPlanningComplete` is true and strict validation passes.
  There is one Evidence and Acceptance Plan (here) with sequential labels, and
  one Documentation Plan (design.md).
- **Delta applicability:** every delta is ADDED. No added requirement name
  collides with an accepted requirement in `change-initiation`,
  `plan-review` or `change-review`. `live-behaviour-checks` is new and absent
  from `openspec/specs/`. The pinned archive rehearsal runs at Plan Review on
  the committed checkpoint.
- **Affected accepted owners:**
  - `change-initiation` "Initiation plans proportionate proposed and
    retained tests and verification": compatible (the new requirement adds a
    trigger; it does not change proportionality).
  - `plan-review` "Plan Review verifies required evidence obligations
    exist": compatible (the new gap is a further obligation).
  - `change-review` "Change Review assesses delivered evidence against frozen
    claims": compatible.
  - `governed-work` "Each role names its workflows…" and "Work launches and
    unmapped workflows need an owner-named pair": compatible, because
    `live-check` uses `workflows: []` and is never a launch role.
  - `experiment-readiness`: unchanged, because live checks are not scored
    experiments unless the Proof Method Gate selects one.
- **Specs not skipped:** behaviour changes for Initiate, Plan Review, Change
  Review and the new testing rule.
- **Task ledger:** 10 tasks in 4 result-named groups. Each task names its
  check. Lifecycle steps sit in Workflow follow-up.
