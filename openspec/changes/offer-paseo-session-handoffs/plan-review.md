# Plan Review record — offer-paseo-session-handoffs

## Round 1 — baseline `a70c0724`

- **Entry:** automatic, from Change Initiate. Coverage: new. Rigor: Focused, isolated Stage 1.
- **Reviewer selection:** the owner chose Opus 5.5 at medium reasoning (current Direction). Pi's `osgk_isolated_review` refused it with `required-model-unavailable`, so nothing was dispatched and no other model was substituted.
- **Route:** the owner directed an external reviewer. The branch was pushed once, with no force, and `origin` was verified to equal `a70c0724`. The External Governed Work Packet came back by manual return (pasted by the owner); no Issue was created.
- **Local checks of the packet:**
  - the plan was still at `a70c0724`;
  - the four F1 sentences exist in the accepted `plan-review`, `change-review`, `change-execution` and `governed-work` specs;
  - the local Paseo was 0.8.0, and its `run` command requires a prompt and has `--background`, `--mode` and `--new-workspace`.

### Stage 2 dispositions (approved by the owner: "approve")

| Item | Disposition | Where applied |
| --- | --- | --- |
| F1: four accepted rules still forbid the launch | Accepted | MODIFIED deltas in `plan-review`, `change-review`, `change-execution`, and `governed-work` › *Governed mutation uses generic Git placement*; the direct-entry fresh-session instruction is kept |
| F2: fresh context instead of isolation (owner D1) | Accepted | `governed-review` delta; design; task 4.1 and 4.3 |
| F3: wider post-check | Accepted | `governed-review` delta; design; task 4.2 |
| F4: approved handoff is owner-authorized | Accepted | `governed-work` ADDED requirement; proposal; design header |
| F5: Paseo CLI sequence | Accepted, re-verified against the upgraded Paseo | design *Paseo start sequence*; tasks 1.1, 3.1, 3.2 |
| F6: helper, not an action | Accepted | proposal, design, specs, task 2.2 |
| F7: one project per repository, one workspace per change | Accepted (D2 include; D3 Paseo creates a missing project once) | new `governed-work` requirement; design; tasks 1.2, 1.3 |
| Minor items | Accepted | tasks 3.3, 3.4; `governed-work` ADDED requirement |
| D4: roadmap drift | The owner accepted it again | proposal *Roadmap relationship* |
| Added owner scope: upgrade Paseo to latest | Accepted ("upgrade paseo as part of this change") | proposal; design; task 1.1; anticipated permissions |

**Minimum-sufficiency after correction:**
- The outcome grows only by the owner's explicit placement rule and the Paseo upgrade.
- The plan loses the `./osgk` action.
- The added complexity (the resolver, the wider post-check, the holding-prompt start) each answers a named finding.

**Correction route:** Change Update, then a return to Plan Review Preflight. The next round's coverage is bounded to the corrected surfaces.

## Round 2 — baseline `7110d7d2`

- **Entry:** Plan Review Preflight after Change Update. Coverage: bounded to corrected surfaces. Rigor: Focused, isolated Stage 1.
- **Route:** the owner directed an external-style review. Stage 1 was performed in the presiding session and returned as an External Governed Work Packet by manual return. **It is not independent**: the same session and model wrote the plan.
- **Stage 1 checks:** all 25 MODIFIED blocks matched the accepted text apart from the launch exception; no ADDED name collided; strict validation passed; `origin/main` at `64429a01` changed only unrelated `change-initiation` requirements.

### Stage 2 dispositions (approved by the owner)

| Item | Disposition | Where applied |
| --- | --- | --- |
| F1: *Fresh-context review requires a manually opened session* forbids the launch | Accepted | MODIFIED `governed-review` delta: an owner-requested session may be launched and presides; task 4.3 |
| F2: Paseo reviewer contradicts containment scenarios | Accepted; resolved by the contained profile | `governed-review` delta: one contained mechanism, no uncontained exceptions |
| F3: covered handoffs too wide | Accepted | `governed-work` delta: change-lifecycle handoffs only; roadmap and improvement handoffs stay manual; proposal, design, task 3.4 |
| F4: plan field Codex-only; "aligned" claim | Accepted | plan field records `local` + pair or `external` (task 4.3, design); proposal states the partial divergence |
| F5: H1–H8 undefined | Accepted | design *Host checks* H1–H10 (H2 corrected: Pi has no modes); task 1.1 |
| F6: recommendation rule and operation list | Accepted | tasks 3.4, 4.3, Documentation Plan; helper operations start, wait, collect, end, detach |
| Packet line telling a Paseo reviewer to skip Governance setup | Rejected as superseded | the profile disables context files |
| Task-group names act as gates | Accepted | groups renamed "Plan base is current" and "Whole change passes" |
| Owner addition: contained `pi-reviewer` profile | Accepted ("Ok I agree"), isolated review only; other worker profiles are a later possibility | `governed-review` ADDED requirements; design *Contained reviewer profile*; tasks 1.1, 4.1, 4.3 |
| D1: route question | Owner: Preflight decides isolation; the owner chooses only local or external; local gets a recommended model and options; the workflow chooses the local mechanism | `governed-review` ADDED requirement; design; task 4.3 |
| Owner addition: remove the Pi adapter ("I just want you to remove it") | Accepted, in this change; an unavailable local reviewer goes to the external reviewer | REMOVED deltas in `governed-review` (4) and `openspec-runtime-integration` (3); task group 5; Windows checks (task 5.3) approved in the plan |

**Minimum-sufficiency after correction:** the outcome grows by the owner's adapter removal and the contained profile; it shrinks by dropping roadmap and improvement launches, the `send` operation, plan mode and the uncontained reviewer label. One local reviewer mechanism remains.

**Correction route:** Change Update, then Plan Review Preflight. Coverage is effectively new for the reviewer route and the adapter removal, so isolated review applies.

## Round 3 — baseline `ad82c896`

- **Entry:** Plan Review Preflight after the Round 2 Change Update. Coverage: effectively new for the reviewer route and adapter removal. Rigor: Focused, isolated Stage 1.
- **Route:** the owner chose an external reviewer. The branch was pushed once without force and `origin` was verified at `ad82c896`. The External Governed Work Packet came back by manual paste; no Issue was published. This round is independent of the plan's author.
- **Local checks:** branch and `origin/main` unchanged (H-4); F1 confirmed in `index.ts:57-76,113,123,778` and `scripts/osgk-release-bundle.mjs:35,51`; F5 confirmed at `plan-review` spec lines 192, 932 and 946.

### Stage 2 dispositions (approved by the owner: "agree with your recommendation")

| Item | Disposition | Where applied |
| --- | --- | --- |
| F1: the protocol file is shared, not adapter-only | Accepted, modified: **delete** the file instead of renaming it (owner decision) | design *No Pi protocol file*; `openspec-runtime-integration` ADDED and MODIFIED; new `release-readiness` and `distribution-boundary` deltas; task 5.1 |
| F2: Codex isolation silently removed | Accepted, option B (owner: Codex is no longer supported) | `governed-review` scenario *Native Codex has no local reviewer*; proposal BREAKING; task 4.3 |
| F3: `pi-reviewer` not sealed; H9 self-reported | Accepted | `paseoTools` disabled, no `env`, binary and version checks; H9 redefined; task 4.1; budget raised to seven launches (owner approved) |
| F4: external fallback may publish without asking | Accepted | `governed-review` scenario *External fallback needs publication*; design |
| F5: residual selection text | Accepted | MODIFIED `governed-review` (selection, plan choices, Direction, records, ordinary Pi, Paseo authority) and `plan-review` (rigor mapping, bounded fallback, proportional rigor); task 4.3 |
| F6: missing documents and grep | Accepted | task 5.2; Documentation Plan; `git grep` in task 5.1 |
| F7: no Linux real-Pi check | Accepted | task 5.4 |
| F8: same-workflow fresh review sessions | Accepted | `governed-work` scenario *Owner asks for a fresh session of the same review* |
| Not a finding: split the adapter removal into its own change | Not taken | the owner keeps it in this change |

**Correction route:** Change Update, then Plan Review Preflight with coverage of the Round 3 surfaces.
