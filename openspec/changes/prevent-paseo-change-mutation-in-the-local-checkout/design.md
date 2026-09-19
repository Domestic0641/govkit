## Context

See `proposal.md` for the motivation and the confirmed outcome. The facts that shape this design are all in the current tree, and three of them were re-observed while planning:

- `.openspec-kit/lib/paseo-workspace-admission.mjs` exports `decidePaseoWorkspaceAdmission`, which returns `admitted-here` whenever `workspace.matches && workspace.current` are true. It never reads `repository.localCheckout`.
- `.openspec-kit/bin/paseo-workspace-admission.mjs:76` computes `localCheckout` and no code reads it, so the accepted Local rule is recorded and unenforced.
- `.openspec-kit/bin/openspec-preflight.mjs` contains no Paseo reference at all. It supports two admission modes, existing-change and bootstrap, and is already the gate every mutating route runs.
- The admission command cannot run without a Paseo installation: `--live` spawns `paseo` and then calls `result.stderr.trim()` on a failed spawn, so an absent binary produces exit `1` and `Cannot read properties of undefined (reading 'trim')`. It also requires caller-supplied `--client`, `--client-version`, and `--provider`.
- The admission decision blocks on `repository-dirty`. Running `--live` at this plan’s post-scaffold boundary returned `{"outcome":"blocked","issues":[{"code":"repository-dirty"}]}` because the plan’s own artifacts are uncommitted. Live admission therefore cannot be re-run successfully during an active plan.
- `tests/governed-publication-policy.test.mjs` is titled “Paseo admission permits Local placement transitions without permitting Local mutation” but exercises only `current: false` and no-match states, so the current-match refusal it claims to protect was never tested.

## Goals / Non-Goals

**Goals:**

- Make the existing Local rule enforced by the decision that already claims to implement it.
- Give applicability a self-detected, fail-safe answer that needs no Paseo installation and cannot break a native run.
- Put the tripwire where mutation is already gated, without adding a registry, marker, session store, or new required command argument.
- Prove the refusal, the probe, the gate, and one real Paseo-hosted initiation.

**Non-Goals:**

- No Paseo modification, no host hook, no `paseo.json` change.
- No change to native Codex and Pi routes, the tested CLI/daemon/iOS baseline, provider qualification, archive semantics, or the accepted one-branch lifecycle.
- No forced worktree removal, no `PATH` or environment rewriting, no Windows or cross-platform claim.
- No new persistent state of any kind, and no repair of `--live`’s diagnostics for callers who keep using `--live` directly.

## Decisions

### D1. `governed-work` owns the decision and the probe; `openspec-runtime-integration` owns the preflight gate

`governed-work` already owns “Governed change work passes one shared workspace admission”, so the Local refusal and the probe contract land there. The preflight utility’s admission modes, structured result, and fail-closed behavior are owned by “Exact global OpenSpec runtime prerequisite” in `openspec-runtime-integration`, so the gate lands there as an added requirement.

`toolkit-installation` was considered and rejected as the gate’s owner. Its requirement “Runtime admission uses the accepted exact global prerequisite” governs how the installer invokes the utility, not what the utility does at a governed mutation boundary. A new capability was rejected because the behavior is a new clause of two existing contracts, not a new subject.

### D2. Local change mutation returns a placement correction, not a bare refusal

When a change-relative mutation is requested from the current matching Local workspace, admission returns a placement correction onto the same branch and checkpoint — the exact existing Paseo-owned workspace, existing-branch creation when it is absent, or a preserving block when the required checkpoint is unavailable. Deterministic placement is system work, so the correction is mechanical and does not become an owner task.

The alternative of returning `blocked` was rejected because it leaves the run stopped with no in-scope next action and shifts routine placement to the owner. Keeping `admitted-here` and relying only on the new gate was rejected because it leaves the accepted requirement recorded but unenforced and makes the decision lie about the state it reports.

### D3. The probe reads Paseo evidence and never invokes Paseo

The probe is a pure, exported function plus a mode on the existing entry point. Its evidence is the Paseo harness environment the host already exports and whether a `paseo` executable resolves on `PATH`; it never spawns Paseo and never calls `openspec`.

- No Paseo evidence → `not-paseo`. This is the fail-safe default: a native run, or any host without Paseo, is never stopped by the probe.
- Paseo evidence present and consistent with a resolvable executable → `paseo-active`.
- Paseo evidence present but unusable, such as a reported agent working directory that differs from the actual one or no resolvable executable → `paseo-present-unusable`.

Every invocation exits `0` and reports the evidence and reason. The alternative of probing through `paseo status` was rejected because it requires the binary, re-creates the failing spawn path, and is slower. The alternative of requiring `--client`, `--client-version`, and `--provider` was rejected because that is exactly why the command cannot be a cheap universal step. A marker file was rejected by the approved non-goals, and it would be stale evidence rather than observed evidence.

### D4. The gate consumes the admitted placement instead of re-running admission

When the probe reports Paseo evidence present, ordinary preflight requires an admission for the exact change, branch, checkpoint, and workspace: the current workspace is the one Paseo-owned workspace whose branch is `change/<change-name>` at the required checkpoint. That check reuses the shared admission module’s placement decision — its workspace identity, branch, and checkpoint comparison — without compatibility, provider, or cleanliness qualification. Preflight stops when the check does not hold, and also reports the exact correction when one qualified workspace exists elsewhere.

Three alternatives were rejected on observed facts. Re-running `--live` admission cannot work, because it blocks on `repository-dirty` for the plan’s own uncommitted files, which is the normal state during planning. Persisting an admission record was rejected twice over: the approved non-goals forbid a marker or store, and a stored record can be stale, while the placement either holds now or it does not. Adding a required `--paseo-admission` input was rejected because it would change every lifecycle skill’s preflight call and the documented command surface beyond the approved documentation plan, without adding evidence that the placement check lacks.

`paseo-present-unusable` counts as Paseo evidence present, so the gate applies and stops when no admission holds. A run whose evidence is present but unusable must not silently mutate. The probe itself remains fail-safe; only the gate stops, and only on present evidence.

### D5. Bootstrap reports the probe and does not gate

Bootstrap admission runs before the change exists, so there is no exact change, branch, checkpoint, or workspace to bind an admission to. It reports the probe outcome and requires no admission. The pre-scaffold window is protected by the decision refusal in D2 and by the unconditional kernel step, not by the bootstrap gate.

### D6. The kernel sentence becomes unconditional

The `AGENTS.md` managed block currently says the admission rule applies “When Paseo is the active outer harness”, which leaves applicability to the agent’s reading. The sentence becomes an unconditional step: run the fail-safe probe, then apply admission only when the probe reports Paseo evidence. The canonical template `.openspec-kit/templates/agents-block.md` is the owner; root `AGENTS.md` and installed blocks are consumers.

## Risks / Trade-offs

- **A Paseo-hosted run could hide its Paseo evidence, so the probe says `not-paseo` and the gate continues.** → The trigger becomes an observed fact with a recorded reason rather than an agent judgment; the unconditional kernel step still requires the admission step; and the limitation is recorded rather than presented as complete enforcement.
- **A native run that inherits Paseo environment variables could be stopped.** → The probe requires consistent evidence, and the gate reports the exact placement correction instead of an owner task, so the run is corrected rather than blocked on judgment.
- **Placement logic could drift between the decision and the gate.** → The gate reuses the same module’s placement comparison; it adds no second implementation of workspace identity, branch, or checkpoint rules.
- **The change alters a rule that agents follow, so a defect here affects every Paseo-hosted run.** → The probe never fails a run, the gate stops only on present evidence, and native routes and non-Paseo hosts keep their current behavior.
- **Direct `--live` callers still get the `TypeError` when no Paseo binary exists.** → Out of the approved outcome; the probe is the supported cheap path and the limitation is preserved for review rather than repaired incidentally.
- **The real-use observation depends on a disposable project and a live Paseo installation.** → It is bounded, it records exact commands and observations, and the plan states the stop condition for it in the Proof Method Gate.

## Migration Plan

There is no runtime data migration. Delivery changes three Kit-owned surfaces plus guidance, and consumers pick the behavior up through the ordinary OSGK upgrade route. The managed `AGENTS.md` block digest changes, so installation and upgrade recognize it as OSGK-managed current state rather than project drift. `Policy: balanced` in root `AGENTS.md` is reused and not re-decided. Rollback is reverting the delivered checkpoint; nothing persistent is created to clean up, and no Paseo or repository state is migrated by the gate.

## Documentation Plan

Audience and need: agents that must follow the admission rule, and owners who need to understand what the tripwire reports and what to do about it.

| Affected scope element | Audience and need | Canonical owner and location | Consumer treatment | Required action or reasoned `NONE` | Proof |
| --- | --- | --- | --- | --- | --- |
| Managed kernel rule | Every governed agent; must know the admission step is unconditional and that preflight is the tripwire | `.openspec-kit/templates/agents-block.md`, installed into the root `AGENTS.md` managed block | Root `AGENTS.md` managed block in this repository and every installed project | Reword the Paseo bullet from a conditional to an unconditional probe-then-admit step and name ordinary preflight as the tripwire | Managed block matches the template byte-for-byte after the block markers; `distribution-boundary` and `documentation-target-review` pass |
| Paseo admission rule | Agents and reviewers; need the decision refusal, the probe contract, and the gate’s stop and continue conditions with one owner | `.openspec-kit/standards/harness-workspaces.md` | Governance, Operations, lifecycle skills, and the installed guide reference it | Extend the “Paseo workspace admission” section with the Local refusal, the probe outcomes, the admitted-placement requirement, and the fail-safe polarity | Link and anchor resolution plus focused review of the stated conditions against the delta requirements |
| Installed-user placement guidance | Owners using OSGK in a Paseo project; need to know applicability is self-detected and what a stopped run reports | `.openspec-kit/docs/governed-git-lineage.md`, “When Paseo manages the workspace” and “Machine-readable admission” | `README.md` pointer sentence keeps linking here | State the probe, that it needs no Paseo binary, and what preflight reports and stops on | Link resolution, `documentation-target-review`, and a same-context rewrite before it is presented as ready |
| Preflight command reference | Maintainers and agents invoking preflight; need to know the result now carries the probe outcome and the gate | `.openspec-kit/docs/openspec-integration.md`, “Check the runtime before governed work” | Lifecycle skills keep their existing invocation because the gate adds no required argument | Add a brief statement that ordinary admission reports the Paseo probe outcome and stops on missing admission, pointing to the harness standard as the canonical owner | Link resolution and `documentation-target-review` |
| Kit README pointer | Installed users | `.openspec-kit/README.md` | — | `NONE`: its pointer sentence to the governed-lineage guide stays accurate and the guide owns the detail | Existing link check |
| Source-repository documentation index | Kit maintainers | `docs/README.md` | — | `NONE`: no durable document is added, moved, renamed, or removed, so no index entry changes | Existing index and link checks |
| Repository test-group guide | Maintainers adding tests; need the extended `openspec-preflight` group concern and its reconsideration condition | `docs/testing.md`, integration groups table | `scripts/test-inventory.mjs` remains the executable mapping | Record the new Paseo applicability concern in the `openspec-preflight` group entry | Guide entry present; `./osgk-test --integration` still runs the group |
| Lifecycle skill invocations | Agents running `osgk-*` workflows | `.agents/skills/osgk-*/SKILL.md` | — | `NONE`: the gate adds no required preflight argument, so no invocation changes; the skills already reference the canonical admission rule | Focused review of the invocation list |
| Accepted requirements | Reviewers | `openspec/specs/governed-work/spec.md` and `openspec/specs/openspec-runtime-integration/spec.md` | — | Not documentation: these are the accepted requirement owners, changed through this change’s delta specifications only | Strict OpenSpec validation and the archive-applicability comparison |

Every non-`NONE` action above becomes delivery work in `tasks.md`.
