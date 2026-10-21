# Plan Review: require-live-agent-behaviour-checks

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
