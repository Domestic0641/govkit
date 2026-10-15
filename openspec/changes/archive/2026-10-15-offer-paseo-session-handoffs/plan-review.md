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

## Round 4 — baseline `ecdf59cf`

- **Entry:** Plan Review Preflight after the Round 3 Change Update. Coverage: focused re-review of the Round 3 corrections. Rigor: Focused, isolated Stage 1.
- **Route:** external reviewer, manual return; no Issue was published. Stage 2 ran in the session that wrote the Round 4 packet, so these findings have no second independent check; the evidence was re-checked locally.
- **Local checks:** H-4: the branch and `origin` are at `ecdf59cf`, `origin/main` at `f823d683`. H-2: the installed `.openspec-kit/bin/osgk.mjs:4` imports the installed updater directly, so R4-7 stands. H-1 not run (only needed for R4-1 option B). H-3 deferred to task 0.1.
- **Round 3 resolution:** F1–F8 resolved, except where R4-1 to R4-7 narrow them. The archive rehearsal onto `ecdf59cf` and onto `origin/main` passes, and the resulting specs pass strict validation.

### Stage 2 dispositions (approved by the owner: "Approve")

The replacement texts are the exact texts in the Round 4 External Governed Work Packet. Change Update applies them word for word.

| Item | Disposition | Where applied |
| --- | --- | --- |
| R4-1 (Major): the H9 version check has no record, location or refresh procedure | Accepted, option A: a probe record per host at `${XDG_STATE_HOME:-~/.local/state}/osgk/pi-reviewer-probe.json` (`schema`, `paseoVersion`, `piVersion`, `profileDigest`, `observedAt`, `result`). Only the owner-approved OPERATE procedure *Probe the local reviewer* writes it; dispatch only reads it. A missing, failed or mismatched record goes to the external reviewer with the reason | design *Contained reviewer profile*; `governed-review` scenario *No probe record matches this host*; task 4.1 (read-only record check; stubs for a missing record, a failed record and a profile digest mismatch); task 4.3 (*Probe the local reviewer* section); task 1.1 (first record on this host) |
| R4-2 (Moderate): roadmap isolated review still uses an internal subagent | Accepted: Roadmap Develop has no local reviewer. Isolated roadmap Stage 1 uses only the manual or External Advisory packet | new `roadmap-development` delta (twelfth capability): MODIFIED *Honest roadmap continuation without an isolated reviewer* (all nine scenario names kept) and *Roadmap review remains advisory and nonrecursive* (all seven scenarios verbatim); `osgk-roadmap-develop` skill step 3; proposal, task 0.1, Documentation Plan |
| R4-3 (Moderate): accepted text still says "qualified provider" and "source protocol" | Accepted | MODIFIED `openspec-runtime-integration` › *Project-local Pi discovery remains independent from OpenSpec selection* (three passages) |
| R4-4 (Minor): task 5.1's `git grep` cannot pass | Accepted | task 5.1 verification uses `git grep -l`; expected result is exactly `tests/guidance-evaluation-harness.mjs`, `tests/pi-extension.test.mjs`, `tests/osgk-updater.test.mjs` |
| R4-5 (Minor): four requirement texts over 500 characters | Accepted; shortened texts as supplied | `change-completion`, `change-review`, `change-execution`, `plan-review` destination-placement requirements |
| R4-6 (Minor): every breaking change forces a minimum-Pi bump | Accepted | `release-readiness` requirement text and both *Breaking Pi compatibility* scenarios |
| R4-7 (Minor): an older updater misreports the first upgrade | Accepted (H-2 confirmed) | task 5.2; Documentation Plan row for `pi-integration-agent.md` |
| R4-8 (Minor): `main` has moved | Accepted | task 0.1 drift note (integrate `main` before editing `osgk-change-complete/SKILL.md`, `docs/testing.md`, `scripts/test-inventory.mjs`); task 6.1 archive rehearsal against `origin/main` |

**Minimum-sufficiency after correction:** the scope grows by one per-host probe record and its procedure (R4-1), and by one roadmap delta that makes the existing Codex decision consistent (R4-2). No new mechanism or launch is added; the budget stays at seven. R4-2 removes a local route instead of adding one. The remaining items are wording, length and task repairs.

**Correction route:** Change Update, then Plan Review Preflight. Coverage is effectively new for the probe record and the roadmap route, so isolated Stage 1 applies; R4-3 to R4-8 are bounded.

### Stage 2 addendum: readiness for incremental Execute (approved by the owner: "approve.")

The owner asked whether the plan can be executed under `make-governed-execution-incremental` (rules E1–E6 at `origin/change/make-governed-execution-incremental` `8b417de9`). These items were added to the Round 4 Change Update.

| Item | Disposition | Where applied |
| --- | --- | --- |
| X1: tasks ask for approval at each step, conflicting with E1's single approval at entry | Accepted | tasks header rule; 1.1, 3.3 and 5.3 preconditions refer to the entry envelope; design *Anticipated permissions and effects* intro; an offline Windows host blocks no other task |
| X2: the probe record write is missing from the permission list | Accepted | design *Anticipated permissions and effects* (*Probe record write*) |
| X3: tasks 3.4, 4.3 and 5.1 bundle independent work | Accepted | subtasks 3.4.1–3.4.5, 4.3.1–4.3.4 and 5.1.1–5.1.5, each with its own check and pass condition; each parent is checked after its subtasks |
| X4: "the change evidence" is vague | Accepted | tasks header rule; proof in `evidence.md`; bulky output under `evidence/` |
| X5: unpinned full-suite command; incremental change overlaps `osgk-change-execute/SKILL.md` | Accepted | 6.1 names `node --test tests/*.test.mjs`, `node scripts/test-inventory.mjs --check` and the archive rehearsal; 0.1 integration rule for the incremental change |

**Change Update result:** R4-1 to R4-8 and X1–X5 applied to the proposal, design, tasks and specs, including a new `roadmap-development` delta. R4-2's two roadmap requirements keep every accepted scenario name, including *Harness lacks internal subagents*. Strict validation passes; every requirement text is 500 characters or less; the archive rehearsed onto `origin/main` `f823d683` (+21, ~47, −7) leaves 23 specs passing strict validation. Return: Plan Review Preflight, Round 5.

## Round 5 — baseline `7f755e54`

- **Entry:** human, from the owner's request on 2026-10-14 to align the branch with `main` and review the plan against the current repository. This round also serves as the Round 5 Preflight that the Round 4 Change Update returned to.
- **Baseline:** `7f755e54` merges `origin/main` `a7e9eb33` into `78155987`. The merge had no conflicts and is not pushed.
- **Coverage:** bounded. It covers what changed on `main` since the last merged base `f9dbd7af` (90 commits), plus a check that the Round 4 corrections were applied. **Rigor:** Focused. Stage 1 ran in this session because the entry was human. It is not independent of the plan's earlier rounds.
- **Preflight:** OpenSpec 1.14.1 reports `isPlanningComplete: true`. `openspec validate --strict` passes, and the archive rehearsal against `origin/main` passes.

### Stage 1 checks

- **Delta applicability.** None of the 75 requirements targeted by MODIFIED or REMOVED blocks changed between `f9dbd7af` and `origin/main`. No ADDED name collides with an accepted requirement. Every requirement text is at most 500 characters.
- **New accepted rules.** Two new `change-execution` rules were checked: *Execute supervises Apply pauses*, and the rule that a reassessment "SHALL NOT launch another agent". Both are compatible with this change, because a reassessment is not a covered handoff. The new `governed-work` recovery requirement and the `plan-review` requirement *Finite recovery plans are challenged in full* apply to this plan (R5-1).
- **Guidance targets.** Every section the tasks edit still exists. That includes the "never launches" lines in all six skills, the step 3 text in `osgk-roadmap-develop`, and the sections in `harness-workspaces.md`, `review-and-response.md` and `isolated-agent-profiles.md`. `main` changed `index.ts` so that `qualifiedKernel` now reads `.openspec-kit/templates/agents-block.md`; task 5.1.1 must keep that. `main` also added an `openspec-archive-rehearsal` row and inventory entry, which tasks 5.1.2 and 5.2 must keep.
- **Round 4 corrections.** All are present: the probe-record scenario, the External-fallback and Native-Codex scenarios, the `roadmap-development` delta with 16 scenarios, the subtasks, and the evidence rules.
- **Host.** Paseo 0.11.2 is installed.

### Findings (Stage 2 dispositions approved by the owner: "pls implement")

| Item | Finding | Recommended disposition |
| --- | --- | --- |
| R5-1 (Major): recovery terms | The new [recovery standard](../../../../.openspec-kit/standards/recovery.md#plan-recovery-permissively) and the `plan-review` requirement require each run that touches real systems, costs money or takes a long time to name what it holds fixed, its retry allowance and its time limit. The plan's terms are over-restrictive and inconsistent. Task 1.1 says "Stop if an upgrade fails or H9 fails" and also allows "at most one rerun after a profile correction". The smoke check (3.3), the Windows checks (5.3) and the Linux Pi check (5.4) allow one run each, with no allowance, no named risk and no time limit. | Add a *Recovery terms* list to design › *Anticipated permissions and effects* and reference it from tasks 1.1, 3.3, 5.3 and 5.4. **H9 probe:** holds fixed the profile flags, `paseoTools` disabled, no `env`, and the H9 pass conditions. The default of 2 additional attempts applies to known-cause setup slips such as the binary path, the profile JSON or the model pair. A containment failure (a write tool or Paseo tool is available, or `AGENTS.md` content is present) gets no retry because containment is the named risk, so execution stops and escalates. Time limit: 30 minutes from the first H9 launch. **Paseo upgrade:** 2 additional attempts for known-cause install errors. Stop before a restart that would interrupt a running session. **Smoke check and Human Acceptance launches:** hold fixed the workspace ID, the provider and the absence of `--cwd` and `--new-workspace`. 2 additional attempts each, 15 minutes per sequence. **Windows checks:** hold fixed read-only use, the staging paths and no settings changes. 2 additional attempts per host, 30 minutes per host. Never re-run a `pending` or `uncertain` command. **Linux Pi check:** 2 additional attempts, 15 minutes. All launches and retries count within the existing cap of seven launches; when the cap is exhausted, stop and ask. Before each launch retry, run the fast checks first: `paseo provider` listing and profile JSON validation. |
| R5-2 (Moderate): stale baseline and drift notes | Task 0.1 compares against `64429a01` and still treats `f823d683` and `make-governed-execution-incremental` as pending. Both are now merged (`127259aa`, `f823d683`). The "integrate `main` first" preconditions in 3.4.4, 3.4.5, 5.1.2 and 5.2 are already met. The proposal (*Sequencing and overlap*) and the design (*Context*) still cite the `24cc0f59` merge. | Rebase task 0.1 on `7f755e54` / `origin/main` `a7e9eb33`. Record this round's drift result and the fact that execution runs under the merged incremental Execute skill. Make 0.1 recheck only drift after `a7e9eb33`. Replace the four preconditions with "keep `main`'s text" notes: the archive-rehearsal row and inventory entry, the incremental Execute text, and the `qualifiedKernel` agents-block source in 5.1.1. Update the proposal and design merge references. |
| R5-3 (Moderate): test inventory and testing guide | Task 6.1 runs `node scripts/test-inventory.mjs --check`, but that script has no command-line entry and exits 0 without checking anything. The plan also never places `tests/session-handoff.test.mjs` in a tier. It does not rename the `tests/pi-isolated-review.test.mjs` inventory entry when 5.1.3 moves those tests. The design says "no testing guide is needed", although `docs/testing.md` is the existing guide and the testing standard requires updating it when a group's purpose changes. | Task 2.1: add `tests/session-handoff.test.mjs` to `FAST_TEST_FILES` (stub CLI only). Task 4.2 may add its temporary-Git post-check tests to the same file or to an integration file; the executor chooses. Task 5.1.3: rename the inventory entry to `tests/pi-extension.test.mjs`. Task 5.2: replace the `pi-isolated-review` row in `docs/testing.md` with a `pi-extension` row, update the `governed-workspace` row for the resolver and duplicate-record cases, and add a `session-handoff` row. Task 6.1: replace `--check` with `node -e "import('./scripts/test-inventory.mjs').then(m=>m.validateTestInventory())"` and assert that the two new files are listed and the old one is not. Design › *Evidence and Acceptance Plan*: replace "no testing guide is needed" with "use and update `docs/testing.md`". |
| R5-4 (Minor): parent task 5.1 is only a summary | Planning's new [Structure delivery tasks](../../../../.openspec-kit/standards/planning-and-exploration.md#structure-delivery-tasks) allows parent checkboxes only for real integration or closure. Parent 5.1 is checked when its children are, with no check of its own. | Give 5.1 a closure check: `node --test tests/pi-extension.test.mjs tests/osgk-release-bundle.test.mjs tests/osgk-updater.test.mjs tests/distribution-boundary.test.mjs` together with the 5.1.5 reference check. |
| R5-5 (Minor): target identity in the launch header | `clarify-governed-target-identity` requires the receiver to submit `--target` as the bare name. The header's `<target>` placeholder could carry `change / <name>`. | In the design's authority header, state the target as `change <name>` and add "(submit `--target <name>`)". |

**Minimum sufficiency:** no item adds a mechanism, launch or capability. R5-1 adds recovery terms inside the existing seven-launch cap. R5-2 to R5-5 repair wording, tasks and proof. No accepted requirement, delta or protected outcome changes, so the outcome/plan comparison does not need to be repeated.

**Roadmap:** no impact.

**Correction route:** after owner approval, Change Update applies R5-1 to R5-5 to `design.md`, `tasks.md` and `proposal.md`, then returns to Plan Review Preflight with coverage bounded to these surfaces (Verification rigor). No delta spec changes.

**Acceptance preview:** Human Acceptance 1–4 are unchanged. The Automated Evidence list gains the inventory and guide updates from R5-3.

**Change Update result (`5fa3ae19`):** R5-1 to R5-5 were applied to `design.md`, `tasks.md` and `proposal.md`, with no delta spec change. Strict validation and the archive rehearsal against `origin/main` pass.

## Round 6 — baseline `5fa3ae19`

- **Entry:** automatic, from Change Update. Coverage: bounded to the Round 5 surfaces. Rigor: Verification, context-integrated.
- **Checks:**
  - R5-1: design › *Anticipated permissions and effects* has *Recovery terms* for every real-host run, and tasks 1.1, 3.3, 5.3 and 5.4 reference them.
  - R5-2: task 0.1 uses base `a7e9eb33` with keep-`main` notes, the integrate-first preconditions are gone, and the proposal and design merge references are updated.
  - R5-3: the inventory tier and rename, the three `docs/testing.md` rows, and a real inventory check in 6.1 are present. "No testing guide" is gone.
  - R5-4: parent 5.1 has a closure check.
  - R5-5: the header names the bare `--target`.
- `isPlanningComplete` is true, strict validation passes, and `git diff --check` is clean.
- **Result:** stable. No new defect was found. Acceptance preview: Human Acceptance 1–4 are unchanged. Automated Evidence adds the inventory and guide checks. Stability grants no Execute authority.

## H9 wrapper correction return

Base 32a5bbf8; target a3a1586c. Bounded, context-integrated review of the
changed design, task 1.1 and proposal note against the Stage 2 packet in
`findings.md`. No remaining text denies new instrumentation or a probe window;
the only "process listing" mention is the historical finding. Pass conditions,
containment stop, bridge exception and fallback are unchanged; no delta spec
changed. Strict validation and `git diff --check` pass. Stable; Change Execute
may resume task 1.1 once the owner approves the H9 launch.

## Option B correction return

Base 57094639; target 0c10d19d. Bounded, context-integrated review against the
Stage 2 record in `findings.md`. No remaining plan text requires H9, a probe
record, version matching or bridge digests; the only probe mentions are the
retirement note and delivered task 4.3.2, which new task 4.3.5 supersedes.
Spec scenarios now allow the Paseo integration extension, keep the named
bridge-only profile rule, `paseoTools`/`env` checks, post-check and fallback.
Strict validation and `git diff --check` pass. Stable; Change Execute resumes
with 1.1, 4.3.5 and 4.1.

## Stage 1 contract and F4 correction return

Base 7d17c8af; target 31bd961b plus the design mapping row. Bounded,
context-integrated review against the Change Review Stage 2 record in
`findings.md` (owner: "Approve both"). New `governed-review` requirements make
every isolated packet begin with the shared Stage 1 contract, keep presiding
additions supplemental, and treat a result without limitations as malformed.
New `governed-work` requirement: Paseo exposes only `start`, which composes
the other operations. Remaining wait/collect wording describes steps inside a
review start and agrees. Tasks 4.4 and 4.5 carry the delivery and proof.
Strict validation and `git diff --check` pass. Stable; Change Execute resumes
with 4.4 and 4.5, then isolated Change Review Stage 1 reruns.

## Minimal-packet correction return (base a009a044)

Bounded, context-integrated return check of the HA-P1..P3 Change Update (`7445f373`).
- **PRR-1, fixed:** "nothing else" for Initiate conflicted with `change-initiation`'s required attached External Governed Work Packet; the requirement, design and task 4.6 now allow it.
- `harness-workspaces.md` step 4 ("Bind the complete packet") and `review-and-response.md` (*Freeze a contained packet*) still describe the old packet; task 4.6 owns them.
- The old "supplemental instructions" requirement is replaced, not kept beside it; the "Reviewer omits limitations" scenario remains under the contract requirement's limitations rule.
- No other requirement is affected. Verdict: **Stable**; hand off to Change Execute (task 4.6).
- **PRR-2, found during Execute and fixed by Change Update:** the accepted *Isolated review packets contain only current claim-relevant material* had the packet carry artifacts, a diff, a claim map, risks and an evidence index, which conflicts with HA-P3. It is now MODIFIED: the packet is the contract, the identity and owner feedback; the reviewer reads the delivery from the named checkpoint. This follows the owner's "correct change review similarly"; no other accepted requirement names packet contents (`roadmap-development` keeps its own roadmap packet). Verdict: **Stable**.

## HA-P4 return — Initiate source-session reference

Bounded, context-integrated. The `governed-work` requirement now references the source session instead of carrying meaning. `change-initiation`'s External Governed Work Packet rule covers the manual whole-response continuation, which is unchanged; in a launch, the packet is read from the referenced session, which holds it. Same host and Linux only, so the file is readable by the receiver. No other requirement is affected. Verdict: **Stable**.

## HA-P5/HA-P6 return

Bounded, context-integrated. Two ADDED `governed-work` requirements. `change-initiation`'s whole-response scenarios still apply when no session launched; the new requirement limits them to that case, without contradiction. Task 4.7 covers both. Verdict: **Stable**.

## HA-P7..P9 return

Bounded, context-integrated. MODIFIED *A repository post-check guards the local reviewer* narrows the comparison to the reviewed worktree, with the limitation stated; the read-only tool profile remains the primary containment. ADDED *Review and launch start from one derived command*. Task 4.8. No other requirement is affected. Verdict: **Stable**.

## HA-P10 return

Bounded, context-integrated. ADDED *A returned review result names its intake*. Task 4.9. The intake line is fixed helper text that points to the existing Stage 2 and restates no rules. Verdict: **Stable**.

## HA-P11 return

Bounded, context-integrated. Two ADDED `governed-work` requirements. The exception to "no free text" is narrow: owner-written or owner-approved task text, verbatim, marked as such, for the same change and workspace. It never changes the lifecycle stage. The lifecycle packet is unchanged. Task 4.10. Verdict: **Stable**.

## HA-P14/HA-P15 return

Bounded, context-integrated, from Change Update `201d7c17` (base `7507bb9b`). HA-P14: MODIFIED *The producing initiation session terminates before scaffold* now first runs the existing `--verify-session` on the current session and continues on `ready-for-scaffold`; three scenarios cover same-session continuation, wrong/ambiguous placement and command-only cwd. The helper already compares canonical `PASEO_AGENT_CWD`, which Paseo sets at session start, so a command cwd cannot pass; no new helper mode is needed. The destination, scaffold-once, launch and manual-fallback scenarios are unchanged and now apply only when the self-check fails. Task 4.14 and Human Acceptance 5 added. HA-P15: *Review and launch start from one derived command* moved unchanged to ADDED; four over-long requirements shortened by moving detail into scenarios with no meaning change. Strict validation and the archive rehearsal against `origin/main` pass. Verdict: **Stable**; hand off to Change Execute (task 4.14), then back to Change Review.
