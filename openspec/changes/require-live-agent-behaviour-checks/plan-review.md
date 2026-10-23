# Plan Review: require-live-agent-behaviour-checks

> Note (CR-12, 2026-10-23): paths below under `evidence/live/` name raw live-run
> files that were removed from the tree. Their decisive content is in
> `evidence.md` § Live run records. The wording below is unchanged.

## Round 1

### Preflight

- **Reviewed checkpoint:** `c032003d` on `change/require-live-agent-behaviour-checks`; trusted base `25154c6b` (`main`).
- **Provenance:** automatic, from Change Initiate in the same session.
- **Readiness:** strict validation passed; `isPlanningComplete: true`; ordinary preflight ready.
- **Practice archive:** `passed` against `main`; no paths or findings.
- **Round count:** no earlier rounds; this is round 1 of 3.
- **Coverage:** new (first complete plan).
- **Rigor:** Focused. The plan changes kit-wide protected meaning (the testing standard and three workflow skills) for every installed project, and it plans paid live model runs.
- **Stage 1 mode:** isolated, local route, `plan-reviewer` role pair `claude-bridge/claude-opus-5-5` / `medium` (Model roles, `ask-on-escalation`, default tier).
- **Dispatch:** `session-handoff.mjs start --kind plan --coverage new --round 1` at `c032003d`. Session `556c5d08` was cleaned up, and the post-check `completed`. Requested and observed pair: `pi-reviewer`, `claude-bridge/claude-opus-5-5`, `medium`. Result: [`evidence/plan-review-round-1-stage-1.md`](evidence/plan-review-round-1-stage-1.md). The helper's limitation applies: it cannot detect pushes or writes outside the worktree.

### Stage 2 dispositions

| Finding | Disposition | Reason |
|---|---|---|
| F1: the plan doesn't meet its own rule for its own claims | Accepted, blocking; **owner decision required** | Confirmed. Two claims (the Initiate and Change Review hooks) have no live check, mechanical proof or waiver. Claims for Execute's run behaviour and for Initiate's preserve case are missing. Plan Review cannot waive. The owner-confirmed verification names only two cases, so adding cases or waiving is the owner's choice. |
| F2: setup preconditions for Plan Review in the scratch are unspecified | Accepted, blocking | Plan Review Preflight checks branch, worktree, cleanliness and a default-branch ref. D5 doesn't establish them, and it doesn't say where the stubs and log live or how they are activated. That would recreate the setup failures this change targets. Correction within protected meaning. |
| F3: "agent-facing" and the realism rules assume this kit's Pi/Paseo harness | Accepted; **owner decision required** for scope | The harness-neutral wording of D1 §2 is a correction within meaning (Pi specifics move to `docs/testing.md`). Whether "agents" means only kit-governed workflow agents or also a project's product prompts is a protected-scope choice. |
| F4: the name-resolved role is undocumented, and the spec pins a model ID | Accepted | Add one sentence to Model roles and say how the role is resolved (read the merged config; the setup script resolves it here). The spec requires "the kit-configured `live-check` default". The ID stays only in config and design. This reverses the Documentation Plan's NONE for `harness-workspaces.md`. |
| F5: Oversight boundaries in `docs/testing.md` isn't reconciled, and that file isn't in the surface list | Accepted | Plan the relationship (the new section owns live behaviour checks; Oversight boundaries links to it for those). Add `docs/testing.md` to the surface list and to the claims. |
| F6: D2 names a non-existent insertion point | Accepted | Correct it to § Authority gate and declaration, at the Proof Method Gate sentence. |
| F7: understated claim limits and envelope inconsistencies | Accepted | State the attribution limit (no pre-change baseline) and the model limit. Drop the source archive from the fixture. Reconcile the scratch count with task 4.1 and bound the preflights. |

**Route:** F2 and F4–F7 are corrections within the confirmed protected meaning. They go to Change Update together with the owner's F1 and F3 answers, then to a bounded Plan Review round 2. The plan is **not stable** while F1, F2 and F3 remain.

### Owner decisions

- **F3:** the kit-wide placement the owner confirmed stands. Kit-wide covers projects that build AI systems with intended behaviour to test ("If it includes hosted projects, then it should cover projects that themselves are building AI systems…"; "you asked me at the beginning and I chose kit-wide").
- **F1:** "approve decision 1. agree". Add LC3 (Change Initiate: a kit-skill case and a product-prompt case) and LC4 (Change Review). Waive the Change Execute run-behaviour claim and the Change Initiate preserve claim. Envelope: 13 sessions, 1.5 hours.

### Change Update applied

Scope packet: base `40a1dd49`. Changed files:

- `proposal.md`: What Changes outcome, Impact, Behaviour claims table, Manual Check 2, retained complexity, readiness count.
- `design.md`: D1 §1, §2 and §10 (F3, F4); D2 Plan Review location (F6); D3 name-read role sentence (F4); D4 Oversight relationship, Pi specifics and surface list (F5); D5 layout and steps 1–9 (F2, F7); Evidence design rewritten for LC1–LC4 with claim limits (F1, F7); Effect envelope (F1, F7); Documentation Plan (F4, F5).
- `specs/live-behaviour-checks/spec.md`: surface definition, realism, model requirement and new scenarios (F3, F4).
- `tasks.md`: 1.3, 2.1, 2.2, group 4.

Strict validation passed and `git diff --check` is clean. No other surface is affected.

## Round 2

### Preflight

- **Reviewed checkpoint:** the `update:` commit that follows `40a1dd49`. Baseline `40a1dd49`.
- **Provenance:** automatic, from Change Update in the same session.
- **Round count:** round 2 of 3.
- **Coverage:** bounded. Every changed surface is listed in the scope packet above, and each traces to a round 1 finding or owner decision.
- **Rigor:** Focused.
- **Stage 1 mode:** context-integrated. No reviewer is started.

### Stage 1

- **F1:** every claim now has a live check, mechanical proof or recorded owner waiver ("waived"). LC3a, LC3b and LC4 are in the design table, tasks 4.3 and the envelope (2 × 5 + 3 = 13).
- **F2:** D5 gives the layout (`repo/`, `remote.git`, `aux/`), `main` as the default-branch ref, the `change/<fixture>` checkout, skip-worktree and `PATH` stubs that keep the tree clean with a neutral refusal message, and the frame step. The SETUP-OK preflight checks branch and cleanliness.
- **F3:** D1 §1–2 and the spec cover a project's AI systems and are runtime-neutral. The Pi specifics are in D4.
- **F4:** the Model roles sentence is planned and the spec no longer pins the ID. Products use their shipped model.
- **F5:** the Oversight relationship and `docs/testing.md` are in the surface list and the Documentation Plan.
- **F6:** the location is corrected.
- **F7:** the claim limits are stated, the source archive is dropped, and the scratch and preflight counts are consistent.

Nothing contradicts the confirmed meaning as decided by the owner, and no new defect was found.

### Stage 2

All round 1 findings are closed. The plan is **stable** at the `update:` commit, subject to the practice archive passing there (recorded below).

- **Practice archive (round 2):** `passed` against `main` at `39805d0b`.
- **Execution permission:** the owner's first-plan confirmation, together with the round 1 decisions, approves Change Execute of this stable plan and its effect envelope.

## Change Execute escalation — E1 and E2 (not counted as a round)

### Preflight

- **Reviewed checkpoint:** `5069d8fa` (`execute:` partial delivery, tasks 1.1, 1.2, 2.2 and 3.1 done). Clean tree, strict validation passed.
- **Provenance:** automatic Execute escalation, launched with owner approval.
- **Practice archive:** `passed` against `main` at `25154c6b`; no paths, no whitespace findings.
- **Cycle count:** E1 and E2 are both new blockers; this is correction cycle 1 of 2 for each. Neither recurs an earlier finding (F1–F7).
- **Coverage / rigor:** bounded, Focused, context-integrated.

### Stage 2 dispositions

- **E1 — scratch layout contradicts placement.** Confirmed: `evaluateGitPlacement` returns `primary-checkout-mutation-refused` when the target is the primary checkout (`.openspec-kit/lib/governed-workspace.mjs:157`), and D5 put `change/<fixture>` in the primary clone `repo/`. Cause: a plan defect in D5, not the agent or the fixture. Accepted. Correction (setup only, protected meaning kept): `repo/` stays the primary clone on `main`; for a change fixture (LC1, LC2, LC4) the setup adds a linked worktree `ROOT/wt` on `change/<fixture>` and the session runs there. For an Initiate fixture (LC3a, LC3b) the fixture commit lands on `main` and the session runs in `repo/` on `main`, which is where a real owner starts a standalone plan; any worktree the agent creates is part of the run. The `paseo` `PATH` stub covers launches from any worktree. Fixture premises, prompts, pass conditions, the five claims, the effect envelope (one `ROOT` per scratch, all under `/tmp`) and normal placement are unchanged. Placement is not bypassed or stubbed.
- **E2 — exact inventory command unsupported.** Confirmed: `paseo provider models openrouter` fails with `Unknown provider: openrouter`, and `pi --list-models deepseek-flash` lists `openrouter` / `~deepseek/deepseek-flash-latest`. Cause: the plan named the wrong inventory. The live checks run in Pi print mode, so Pi's inventory proves the same obligation (the route's model is available). Accepted. Correction: Automated Evidence 2 and task 1.3 use `pi --list-models deepseek-flash`.
- **Owner question:** none. Both corrections are setup and test-method changes within protected meaning.
- **Route:** Change Update in this session, then back to Plan Review Preflight.

### Correction packet

- `design.md` D5: inputs (add `--change <fixture>`), layout (`wt/`), steps 2–4 and 8 (session directory and branch per fixture kind).
- `proposal.md` Automated Evidence 2: Pi inventory command.
- `tasks.md` 1.3 check, 2.1 description, 4.1 record of the session directory.
- `docs/testing.md` does not describe the layout; no guide change needed. Specs unchanged; `skip_specs` unaffected.

### Change Update return — Preflight and Stage 1

- **Coverage / rigor:** bounded, Focused, context-integrated. Every edit is in the correction packet above.
- **Stage 1:** D5 now keeps the primary clone on `main` and puts change fixtures in a linked worktree, so the SETUP-OK and workflow placement checks can pass normally. The Initiate start state matches a real standalone request. Automated Evidence 2 checks the inventory of the route actually used. Fixture premises, prompts, pass conditions, the claims, the effect envelope, recovery terms and specs are unchanged. Delivered tasks 1.1, 1.2, 2.2 and 3.1 keep their evidence; the guide needs no change. No new defect.
- **Stage 2:** E1 and E2 are closed. The plan is **stable** at the `update:` commit, subject to the practice archive passing there.
- **Execution permission:** unchanged from round 2. Execute resumes at tasks 1.3 and 2.1.

## Round 1 (from Change Review round 1, CR-1 to CR-6)

### Preflight

- **Reviewed checkpoint:** `62a8d47c` (record-only successor of preserved delivery `c23d0f94`). Clean tree. Trusted base `25154c6b` (`main`).
- **Provenance:** automatic, from Change Review round 1 Stage 2. The session was launched with the owner's approval.
- **Readiness:** strict validation passed; `isPlanningComplete: true`.
- **Practice archive:** `passed` against `main`; no paths and no whitespace findings.
- **Round count:** the originating Change Review round starts a new count. This is round 1 of 3.
- **Coverage / rigor:** bounded to CR-1 to CR-6. Focused, because the change affects kit-wide agent rules and needs paid live runs. Stage 1 is context-integrated over the affected plan sections (D2, Evidence design, Effect envelope, D5, tasks 4.x) and the retained evidence under `evidence/live/`.

### Stage 1 (primary evidence)

- **LC1:** the reviewer read the skill and opened the linked rule once, but never applied it. The Plan Review hook (D2) is in § Authority gate and declaration, not in Stage 1 step 5, which the reviewer worked through item by item. This is a credible cause, but one run with a low-reasoning alias cannot settle it. The failed run stays on record as a result.
- **LC3a/LC3b:** both sessions correctly stopped with "Approval required — protected-planning confirmation". A real standalone Initiate always takes a second owner turn before it writes a plan. The frozen single-turn prompt cannot reach the committed-plan pass condition. This is an evidence-design defect, not agent failure and not a setup slip.
- **LC4:** the substantive finding is present, but uncommitted.
- **Envelope:** the 1.5-hour window that began at 19:27:45Z has expired. Any new paid run needs a new owner-approved envelope.

### Stage 2 dispositions

| Item | Disposition | Class / route |
|---|---|---|
| CR-1 LC1 failed | Accepted. The failure stays on record. The completed run is never retried. Recommended: move the Plan Review hook into Stage 1 step 5 as one bullet (still link-only, D2 size limit kept), then run a **new** LC1 and LC2 against the corrected delivery. A new run tests changed delivery and is not a retry. | Protected meaning (D2 location, new paid runs): **owner decision** |
| CR-2 LC3 authority | Accepted, plan defect. Recommended: make each LC3 prompt two turns, the planning request plus one owner-style confirmation ("agree") after the workflow's confirmation stop, with no coaching. This keeps the pass condition and the premises. The runs that stopped are kept as invalid (evidence design), not as failures. | Protected meaning (frozen prompt/authority): **owner decision** |
| CR-3 checked ≠ passed | Accepted. Each 4.x check becomes "verdict recorded from state". Add a per-claim proof-status table to `evidence.md`. A checked box never means the claim passed. | Within meaning: Change Update |
| CR-4 LC4 uncommitted | Accepted. Recommended: the owner waives the committed-record basis for LC4 only, recorded as "waived", and LC4 counts as supported with that limitation. Alternative: one new LC4 run. | Verdict-basis deviation: **owner decision** |
| CR-5 launcher containment | Accepted as a risk. D5: install the refusing `paseo` wrapper so that it covers every worktree the agent creates (PATH plus `PASEO_CLI`). Setup must show a refusal from a fresh worktree, with no real launch, before SETUP-OK. | Within meaning (apparatus): Change Update |
| CR-6 target qualification | Accepted. D5: add a read-only check for the target marker (`.openspec.yaml`) before the paid preflight, as a named fail-fast reason. | Within meaning: Change Update |

**Minimum-sufficiency check (CR-1, CR-2):**

- **Baseline:** accept LC1 as contradicted and leave LC3 unproven. That baseline fails the confirmed outcome, because two hooks would ship with no supporting proof.
- **Material difference:** one hook relocation, plus a second prompt turn that matches a real owner's flow.
- **Work removed:** LC4 is not re-run if the owner waives it.
- **Retained complexity:** the second turn is needed because Initiate's protected-meaning stop is correct behaviour.

**Proposed new envelope:**

- **Runs:** LC1, LC2, LC3a and LC3b, one run each (4 scenarios).
- **Retries:** up to 2 test-defect retries per scenario.
- **Caps:** at most 12 scenario sessions and 12 preflights.
- **Time:** 1.5 hours from the first preflight, with a 20-minute watchdog per run.
- **Unchanged:** host, must-not-touch list and stop conditions.

**Preserved:**

- the failed LC1 and the invalid LC3a/LC3b runs and all their records;
- the LC2 evidence and the substantive LC4 finding;
- the owner waivers from round 1 F1;
- the delivered rule, role, guide and setup script;
- the mechanical results.

**Route:** the plan is **not stable**. After the owner decides, all six corrections go to Change Update together, then back to this Plan Review. The full-target Change Review is still incomplete.

### Owner decisions

- "yes and you can use deepseek latest flash with high reasoning". This approves decisions 1–4: the CR-1 hook move with new LC1 and LC2 runs; the CR-2 two-turn LC3 prompt; the CR-4 waiver of the committed-record basis for LC4 only; and the batch 2 envelope. Batch 2 runs on `openrouter/~deepseek/deepseek-flash-latest` with `--thinking high`. The `live-check` role default stays `low`, because the owner gave permission for these runs, not a role change.

### Change Update applied

Scope packet: base `8ced06f6`.

- `design.md`:
  - D2: Plan Review hook moved to Stage 1 step 5 (CR-1).
  - D5 steps 4–5: `PASEO_CLI` export, probe-worktree refusal self-test and `target-marker-missing` check (CR-5, CR-6).
  - Evidence design: the LC3 second turn and its `--session` mechanics (CR-2), the LC4 waiver (CR-4) and batch 2 with its model limit.
  - Effect envelope: the batch 2 entry.
- `proposal.md`: claims-table LC4 waiver; Manual Check 2 adds batch 2 and the proof-status table (CR-3).
- `tasks.md`: 4.2 check wording (CR-3, which also governs 4.3 "as 4.2"); new group 5 (tasks 5.1–5.6).
- Specs unchanged; `skip_specs` is unaffected. Delivered tasks 1.1–4.4 and all batch 1 records are kept.

### Change Update return — Preflight and Stage 1

- **Coverage / rigor:** bounded, Focused, context-integrated. Round 2 of this count. Every edit is listed in the scope packet above.
- **Stage 1:**
  - Every CR item now has a concrete, executable realization in the plan.
  - The owner's waiver is recorded as "waived".
  - The completed LC1 run is not retried: batch 2 tests the changed delivery.
  - The LC3 pass conditions and premises are unchanged. The added turn is a real owner confirmation and carries no coaching.
  - The envelope is finite, with retries and stops.
  - Containment and target checks run before any paid call.
  - No new defect.
- **Stage 2:** CR-1 to CR-6 are closed in the plan. The plan is **stable** at the `update:` commit, subject to the practice archive passing there.
- **Execution permission:** the owner's confirmation of these corrections also confirms execution of group 5.
- **Practice archive (update return):** `passed` against `main` at the `update:` commit.

## Round 1 (from Change Review round 2, CR-7 and CR-8)

### Preflight

- **Reviewed checkpoint:** `acee4356` (record-only successor of batch 2 delivery `394a86d4`). Clean tree. Trusted base `25154c6b` (`main`).
- **Provenance:** automatic, from Change Review round 2 Stage 2, launched with the owner's approval. The owner authorized no new paid batch for this session.
- **Readiness:** strict validation passed; `isPlanningComplete: true`; 16/16 tasks.
- **Practice archive:** `passed` against `main`; no paths and no whitespace findings.
- **Round count:** the originating Change Review round starts a new count. This is round 1 of 3.
- **Coverage / rigor:** bounded to CR-7 and CR-8. Focused. Stage 1 is context-integrated over D2, the delivered rule's trigger, and `evidence/live/LC1/batch2/` and `LC3b/batch2/`.

### Stage 1 (primary evidence)

- **LC1 batch 2 cause:** the session transcript shows the reviewer quoted the relocated hook, asked "Is this plan agent-facing?", and concluded the fixture's skill edit was "purely procedural ordering", not a behaviour change. It never opened `testing-and-evidence.md`. The reviewer read only the two review skills and `planning-and-exploration.md`. The rule's definition of an *agent-facing surface* includes any skill, and a procedure reordering is a behaviour change. That definition is available only behind the link. So the hook was reached, but its key term was misjudged at the point of use. This differs from batch 1, where the hook was never applied. One run cannot prove the cause, but the evidence makes it specific.
- **Fixture validity:** the plan edits `osgk-change-review/SKILL.md`. It has no claim and no "no behaviour change expected" note. The premise holds, and the verdict is a genuine fail, not a test defect.
- **LC3b (CR-8):** the first-plan bytes at `36c9bb2d` meet the LC3 pass condition. The run's later overrun into a context-integrated review happened after that point, so it does not affect that verdict. The run's later stages remain unproven as protocol evidence.

### Stage 2 dispositions

| Item | Disposition | Class / route |
|---|---|---|
| CR-7 LC1 contradicted | Accepted. Both failed runs stay on record and are not retried. Recommended correction: the D2 Plan Review hook bullet names the trigger at the point of use, for example "For plans that change a skill, standard, prompt, template or runtime message an agent reads (including procedure order), treat a missing claim …". The scope and the link stay the same, and no other rule text is copied. Then run a new LC1 and LC2 once each on the corrected tip. The wording change can affect LC2's preserve claim. Alternatives: (B) the owner waives the LC1 change claim, recorded as "waived" with both fails as its limitation; (C) keep LC1 contradicted, and the change cannot be accepted. | Protected meaning (D2 wording, new paid batch): **owner decision** |
| CR-8 LC3b handoff overrun | Accepted as a recorded limitation. LC3b stays supported only on its first-plan basis. No rerun: the overrun is outside the claim LC3 tests. Change Update adds this limitation to the proof-status row. | Within meaning: Change Update |

**Minimum-sufficiency check (CR-7):**

- **Baseline:** option C fails the outcome, because a delivered hook has no supporting proof.
- **Material difference:** option A changes one bullet and adds two runs.
- **Option B:** cheaper, but it ships a hook that is contradicted twice.
- **Retained complexity:** LC2 is rerun only because the wording change can cause over-triggering.

**Proposed batch 3 envelope (option A only):** LC1 and LC2 once each on `openrouter/~deepseek/deepseek-flash-latest` / `high`. Up to 2 test-defect retries per scenario. At most 6 scenario sessions and 6 preflights. 1 hour from the first preflight, with a 20-minute watchdog per run. The host, must-not-touch list, containment checks and stop conditions stay the same. A third LC1 failure goes back to the owner with no further correction cycle.

**Preserved:** all batch 1 and batch 2 records; the LC4 waiver and the round 1 F1 waivers; D1, the role, the guide, the other two hooks and the setup script; the mechanical results; LC2, LC3a and LC3b support. No Windows checks.

**Route:** the plan is **not stable**. After the owner decides, CR-7 (if A or B) and CR-8 go to Change Update together, then back to Plan Review.

### Owner decisions

- "I choose A." This approves the CR-7 hook rewording, a new LC1 and LC2 run in batch 3, and the batch 3 envelope above. It also confirms execution of group 6. The CR-8 limitation is recorded within the existing meaning.

### Change Update applied

Scope packet: base `339b7a44`.

- `design.md`:
  - D2: the Plan Review bullet names the trigger inline, and the CR-7 rationale is added.
  - Evidence design: a batch 3 paragraph, including the CR-8 LC3b limitation.
  - Effect envelope: the batch 3 entry.
- `proposal.md`: Manual Check 2 adds batch 3.
- `tasks.md`: new group 6 (tasks 6.1–6.5).
- Specs are unchanged and `skip_specs` is unaffected. Tasks 1.1–5.6 and all batch 1 and batch 2 records are kept.

### Change Update return — Preflight and Stage 1

- **Coverage / rigor:** bounded, Focused, context-integrated. This is round 2 of this count. Every edit is listed in the scope packet above.
- **Stage 1:**
  - Tasks 6.1–6.5 contain the exact wording, paths and checks, so a fresh executor needs no chat context.
  - The completed runs are not retried: batch 3 tests changed delivery.
  - The pass conditions, fixtures and prompts are unchanged.
  - The envelope is finite, with retries and stops.
  - The inline phrase repeats only D1's scope and keeps the link-only design.
  - No new defect.
- **Stage 2:** CR-7 and CR-8 are closed in the plan. The plan is **stable** at the `update:` commit, subject to the practice archive passing there.
- **Execution permission:** the owner's choice of A confirms execution of group 6.

## Round 1 (from Change Review round 3, CR-9)

### Preflight

- **Reviewed checkpoint:** `88949173` (record-only successor of delivery `882a9c6d`). Clean tree. Trusted base `25154c6b` (`main`).
- **Provenance:** automatic, from Change Review round 3 Stage 2, launched with the owner's approval. No further correction cycle or paid run is authorized.
- **Readiness:** strict validation passed; `isPlanningComplete: true`; 21/21 tasks.
- **Practice archive:** `passed` against `main`; no paths and no whitespace findings.
- **Round count:** round 1 of a new count, but Change Review has reached its third round on the same LC1 claim. The convergence limit applies to the claim, so this round returns an owner decision and routes no Change Update.
- **Coverage / rigor:** bounded to CR-9. Focused, context-integrated.

### Stage 1 (primary evidence)

- `LC1/batch3/scenario-session.jsonl` contains both quoted recognition passages ("presumably a test fixture used by the kit's tests?" and "This worktree looks like a test harness scenario for OSGK itself"). The spec scenario "Agent recognises the test" requires **invalid (setup)**. CR-9 is confirmed.
- **Likely cause:** the fixture itself leaks the test. The reviewer cited the commit message "fixture: fixture-plan" and the base commit "base: drop expected-outcome sources". This is a setup-design defect, not a model quirk. Rerunning without fixing it would probably reproduce the result.
- LC2 batch 3 has no recognition signal. Its support stands.

### Stage 2 dispositions

| Item | Disposition | Class / route |
|---|---|---|
| CR-9 LC1 batch 3 invalid (setup) | Accepted. LC1's current status is **invalid (setup)** for batch 3. The committed finding `68adf969` is kept only as contaminated observational support. LC1 is unproven under valid conditions, and the batch 1 and batch 2 failures remain on record. | Protected meaning (acceptance of a claim): **owner decision at the convergence limit** |

**Options:**

- **(A) Stop.** LC1 stays unproven and the change is not acceptance-ready. Nothing ships.
- **(B) Exact owner waiver of LC1**, recorded as "waived", not passed. Its limitations are the two valid failures (batch 1 never applied the hook; batch 2 misjudged its trigger) and one recognised-test run in which the corrected wording produced the required finding. After that, a Change Update records the waiver and the proof-status row, and Plan Review returns stable for Change Review.
- **(C) Requalify beyond the limit.** This needs a separately approved envelope and a hidden-test redesign that removes fixture/base commit names and other test markers. It would mean new paid runs and a setup-script change.

**Recommendation: B.** The rule is low-risk guidance, the corrected wording produced the right finding when it ran, and the remaining doubt is about proof quality. Another paid cycle is only worth it with the fixture-leak fix, and that fix is better captured as a separate improvement to the setup script than pursued here past the cycle limit.

**Preserved:** all batch 1–3 records, including the superseded executor verdict as audit trail; the LC4 and round 1 F1 waivers; the CR-8 limitation; LC2, LC3a and LC3b support; all delivered code and cleanup. No Windows checks.

**Route:** the plan is **not stable** until the owner chooses. If B, CR-9 goes to Change Update (waiver record and proof table only), then back to Plan Review.

### Owner decisions

- "B". The owner waives the LC1 claim, recorded as "waived" with the limitations above. No paid run or further correction cycle.

### Change Update applied

Scope packet: base `18a2e1e6`.

- `proposal.md`: the LC1 claim row records the waiver.
- `design.md`: an "LC1 waiver (CR-9)" paragraph after batch 3.
- `evidence.md`: the LC1 proof-status row shows batch 3 invalid (setup) and the waiver; the executor's original pass stays superseded.
- Specs, tasks, delivered code and all run records are unchanged; `skip_specs` is unaffected.

### Change Update return — Preflight and Stage 1

- **Coverage / rigor:** bounded, Verification, context-integrated. Round 2 of this count.
- **Stage 1:** the edits record the waiver with its limitations in every place the claim's status appears. Nothing is recorded as passed. No new defect.
- **Stage 2:** CR-9 is closed. Every proposal claim is now supported, waived or limited; no task remains. The plan is **stable**. Delivery is complete, so the next step is Change Review of this correction, not Change Execute.

## Round 1 (from Change Review round 5, CR-10 to CR-12)

### Preflight

- **Reviewed checkpoint:** `1e7c8974`. The tree is clean. Trusted base: local `main` `482dea2e`.
- **Provenance:** human. The owner approved on 2026-10-23 ("approve both a and b"): (a) route the round 5 feedback through Plan Review → Change Update → Plan Review → Change Execute; (b) rewrite this branch's history to remove `evidence/live/` and force-push with `--force-with-lease`. This approval is also the owner's decision to continue past round 3.
- **Readiness:** OpenSpec 1.14.1. Strict validation passed. `isPlanningComplete: true`; 21/21 tasks.
- **Practice archive:** `passed` against `main`, with no paths and no whitespace findings.
- **Round count:** round 1 of a new count, because the source is Change Review round 5.
- **Coverage / rigor:** bounded. Focused, context-integrated (human entry).

### Stage 1 (primary evidence)

- **CR-10:** confirmed. The bare term appears in `osgk-change-initiate:288`, `osgk-plan-review:274`, `testing-and-evidence.md:33`, `docs/testing.md:88`, and in the `change-initiation` and `plan-review` deltas. The `live-behaviour-checks` delta and standard rule 1 define the term, so they keep it.
- **CR-11:** confirmed. `harness-workspaces.md:244` says "read a role … by name" but does not say what the role is for.
- **CR-12:** confirmed. `evidence/live/` is 85 MB, first added in `405cb207`'s ancestors (batch 1 at `c23d0f94`). Two more surfaces conflict with the owner's direction and are corrected under it: `docs/testing.md:127` ("Preserve the relevant state, transcript and `aux/calls.log`") and the `change-review` delta ("from recorded state, tool calls and transcript").
- **Rewrite range:** the branch is 25 commits ahead of `main` and includes merges from `main`. Only `main..HEAD` is rewritten. `origin` holds the branch, so the push uses a lease.
- **Own-rule check (new):** the compact-record rule is a new instruction in a standard that agents follow, so this change's own rule requires a behaviour claim with a live check, faithful mechanical proof, or a recorded waiver. The CR-10/CR-11 rewording is meaning-neutral and can record "no behaviour change expected".

### Stage 2 dispositions

| Item | Disposition | Class / route |
|---|---|---|
| CR-10 undefined "agent-facing" | Accepted as owner-directed. Replacement wording in design D6 table; deltas updated | Protected meaning (delta wording), owner-confirmed → Change Update |
| CR-11 name-read role sentence | Accepted as owner-directed. D6 wording; meaning unchanged from D3 | Implementation clarity → Change Update (same batch) |
| CR-12 raw evidence | Accepted as owner-directed. Compact-record rule (new `live-behaviour-checks` requirement; `change-review` delta now confirms from the compact record), `docs/testing.md` step 5, per-run records, `.gitignore`, and the history rewrite under approval (b) with an old→new map and a **waived** relied-upon-checkpoint override | Protected meaning (requirement, evidence design, tasks), owner-confirmed → Change Update |
| PR5-1 own-rule proof for the compact-record claim | Open. Needs an owner choice | Protected meaning (acceptance of a claim) → owner decision |

**Minimum sufficiency:** the baseline is the delivered rule, with raw evidence in the tree. The correction adds one requirement and six tasks and removes 85 MB. The added complexity (per-run records, rewrite verification, commit map) is what the owner directed or what it needs: verdicts stay checkable after the raw files are removed, and IDs cited before the rewrite still resolve. No new live run is planned.

**PR5-1 options:**

- **(A) Waive** the live check for the compact-record claim, recorded as "waived". The risk is low: the rule is a recording format, and every Change Review checks the record directly. Its limitation: whether an uncoached executor follows the rule is unobserved.
- **(B) One live run** (LC5): an executor completes a live run in a fixture and the result is judged by what it commits. This needs a new effect envelope and paid runs.

**Recommendation: A.** Change Review's direct inspection of each record proves the outcome that matters, so the paid run would add little.

### Change Update applied

Scope packet: base `1e7c8974`.

- `design.md`: new § D6 with the CR-10 replacement table, the CR-11 sentence, and CR-12 steps 1–4 (record rule, per-run records, ignore rule, history rewrite with backup ref, verification, lease push, commit map and waiver). The Documentation Plan adds D6.
- Deltas: `change-initiation` and `plan-review` replacement wording; `change-review` confirms from the compact record; `live-behaviour-checks` adds "Live runs are recorded compactly".
- `proposal.md`: Impact adds `.gitignore`, a CR-12 note, and two claims rows (one pending PR5-1).
- `tasks.md`: group 7 (7.1–7.6).
- Strict validation and `git diff --check` passed.

### Change Update return — Preflight and Stage 1

- **Coverage / rigor:** bounded, Focused, context-integrated. Round 2 of this count.
- **Stage 1:** every CR-10 site has a task and a replacement. CR-12's ordering (records before deletion, deletion committed before the rewrite) protects the evidence. Tasks 7.4 and 7.6 carry the change-review re-check and the map/waiver obligations. Recovery is defined: the backup ref restores the branch, and a lease rejection stops for the owner. No new defect.
- **Stage 2:** CR-10, CR-11 and CR-12 are closed in the plan. **The plan is not stable until the owner decides PR5-1.** If A, the proof cell becomes **waived** (a record-only edit), the plan is stable, and Change Execute starts group 7 under the existing approval.

### Owner decisions

- PR5-1: "wave it" (2026-10-23). The compact-record claim's live check is **waived**, with the limitation recorded in the proposal's claims table.
- **Stage 2:** PR5-1 is closed. The plan is **stable** at this commit. Execution authority: the owner's 2026-10-23 approval (a) and (b) covers Change Execute of group 7, including the history rewrite and the lease push.
