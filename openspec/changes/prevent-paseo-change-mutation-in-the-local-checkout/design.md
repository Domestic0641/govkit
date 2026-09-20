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
- Put the tripwire where mutation is already gated, including the pre-scaffold boundary, without adding a registry, marker, session store, or new required command argument.
- Prove the refusal, the probe, portable launcher selection, placement-before-inspection sequencing, published-branch reconstruction, degraded-status diagnostics, and manual handoff with real Paseo-hosted initiations on the tested Linux host and a native Windows host before acceptance.

**Non-Goals:**

- No Paseo modification, no host hook, no `paseo.json` change.
- No change to native Codex and Pi routes, the tested CLI/daemon/iOS baseline, provider qualification, OpenSpec archive semantics, existing Paseo archive-safety predicates, or the accepted one-branch lifecycle. Paseo workspace archive authority changes: completed workspaces are retained by default and exact later owner Direction is required.
- No forced worktree removal and no `PATH` or environment rewriting. Reading and invoking a validated `PASEO_CLI` value is not environment rewriting. Native Windows proof is limited to this exact Paseo-hosted initiation workflow and does not establish broader cross-platform support.
- No automatic replacement-agent launch, provider/model/reasoning selection, predecessor monitoring, or agent supervision. Codex and Pi use the same manual fresh-session handoff on every platform.
- No new persistent state of any kind.

## Decisions

### D1. `governed-work` owns the decision and the probe; `openspec-runtime-integration` owns the preflight gate

`governed-work` already owns “Governed change work passes one shared workspace admission”, so the Local refusal and the probe contract land there. The preflight utility’s admission modes, structured result, and fail-closed behavior are owned by “Exact global OpenSpec runtime prerequisite” in `openspec-runtime-integration`, so the gate lands there as an added requirement.

`toolkit-installation` was considered and rejected as the gate’s owner. Its requirement “Runtime admission uses the accepted exact global prerequisite” governs how the installer invokes the utility, not what the utility does at a governed mutation boundary. A new capability was rejected because the behavior is a new clause of two existing contracts, not a new subject.

### D2. Local change mutation returns a placement correction, not a bare refusal

When a change-relative mutation is requested from the current matching Local workspace, admission returns a placement correction onto the same branch and checkpoint — the exact existing Paseo-owned workspace, existing-branch creation when it is absent, or a preserving block when the required checkpoint is unavailable. Deterministic placement is system work, so the correction is mechanical and does not become an owner task.

The alternative of returning `blocked` was rejected because it leaves the run stopped with no in-scope next action and shifts routine placement to the owner. Keeping `admitted-here` and relying only on the new gate was rejected because it leaves the accepted requirement recorded but unenforced and makes the decision lie about the state it reports.

### D3. The probe reads Paseo evidence and never invokes Paseo

The probe is a pure, exported function plus a mode on the existing entry point. Its evidence is the Paseo harness environment the host exports and whether a `paseo` executable resolves on `PATH`; it never spawns Paseo and never calls `openspec`. The contract is defined only from observed harness facts:

- No `PASEO_AGENT_ID` or `PASEO_AGENT_CWD` evidence → `not-paseo`. This is the fail-safe default: a native run, or any host without Paseo, is never stopped by the probe.
- `PASEO_AGENT_ID` or `PASEO_AGENT_CWD` present, a `paseo` executable resolves on `PATH`, and no reported `PASEO_AGENT_CWD` disagrees with the process working directory → `paseo-active`.
- Paseo evidence present but the executable does not resolve, or a reported `PASEO_AGENT_CWD` disagrees with the process working directory → `paseo-present-unusable`.

Every invocation exits `0` and reports the fields it observed and the reason for its outcome. Inherited or stale values are handled conservatively: present evidence makes the gate apply, so a stale value stops the run with a reported reason rather than bypassing the gate. The fields were observed in one Linux Paseo-hosted Pi session at CLI `0.8.0` (`PASEO_AGENT_ID` and `PASEO_AGENT_CWD`, the latter equal to the working directory); the bounded real-use observation must confirm them for the supported journey, and that one-host limitation is recorded rather than presented as a guarantee. If a reliable Paseo determination ever requires a read-only Paseo observation instead, that observation belongs to the gate and is named there rather than inferred by pure environment inspection.

The alternative of probing through `paseo status` was rejected because it requires the binary, re-creates the failing spawn path, and is slower. The alternative of requiring `--client`, `--client-version`, and `--provider` was rejected because that is exactly why the command cannot be a cheap universal step. A marker file was rejected by the approved non-goals, and it would be stale evidence rather than observed evidence.

### D4. The gate consumes the admitted placement instead of re-running admission

The owner confirmed that the gate's required evidence is the **admitted placement**, recomputed at the preflight boundary: the run's current workspace is the one Paseo-owned workspace holding `change/<change-name>` at the qualified checkpoint. That is the evidence the gate proves. It deliberately does not, and cannot, prove that the canonical admission command itself executed; the approved boundaries forbid a persisted admission record, and re-running live admission would block on the normal dirty working tree.

The authoritative identity is the qualified change lineage rather than the state being validated: the change name comes from the preflight invocation, the branch is `change/<change-name>`, and the required checkpoint is that branch's qualified tip — the local branch ref, or the verified published change branch when no local ref exists. If the branch or that checkpoint cannot be resolved, the checkpoint is unavailable and preflight stops. The check reuses the shared admission module's placement comparison — its workspace identity, branch, and checkpoint comparison — without compatibility, provider, or cleanliness qualification. Preflight stops when the check does not hold, and also reports the exact correction when one qualified workspace exists elsewhere.

When the probe reports `paseo-active`, the gate consumes read-only Paseo workspace facts through the shared admission module to evaluate the placement and name the exact correction; it never invokes a Paseo mutating operation. On `paseo-present-unusable` no placement can be confirmed and the gate stops.

Three alternatives were rejected on observed facts. Re-running `--live` admission cannot work, because it blocks on `repository-dirty` for the plan's own uncommitted files, which is the normal state during planning. Persisting an admission record was rejected twice over: the approved non-goals forbid a marker or store, and a stored record can be stale, while the placement either holds now or it does not. Adding a required `--paseo-admission` input was rejected because it would change every lifecycle skill's preflight call and the documented command surface beyond the approved documentation plan, without adding evidence that the placement check lacks.

`paseo-present-unusable` counts as Paseo evidence present, so the gate applies and stops when no admitted placement holds. A run whose evidence is present but unusable must not silently mutate. The probe itself remains fail-safe; only the gate stops, and only on present evidence.

### D5. Bootstrap gates the pre-scaffold boundary when Paseo evidence is present

Bootstrap admission runs before the OpenSpec change exists, but the initiation flow already has the proposed change name, the expected `change/<change-name>` branch (created at the qualified base by workspace admission before the scaffold), the qualified checkpoint, and the current Paseo workspace. When the probe reports Paseo evidence present, bootstrap admission therefore applies the same admitted-placement requirement as ordinary admission: the run must already be in the one qualified Paseo-owned workspace holding the proposed change branch at its qualified checkpoint, and the repository Local checkout never satisfies it. Otherwise bootstrap stops before the scaffold with the observed facts and the placement correction. A `not-paseo` result reports the probe outcome and continues unchanged. The unconditional kernel step remains guidance; the executable tripwire now covers the first protected mutation as well as later ones.

### D6. The kernel sentence becomes unconditional

The `AGENTS.md` managed block currently says the admission rule applies “When Paseo is the active outer harness”, which leaves applicability to the agent’s reading. The sentence becomes an unconditional step: run the fail-safe probe, then apply admission only when the probe reports Paseo evidence. The canonical template `.openspec-kit/templates/agents-block.md` is the owner; root `AGENTS.md` and installed blocks are consumers.

### D7. Launcher resolution uses the host contract, not a host layout

The adapter first reads `PASEO_CLI`. A nonempty value must identify a launchable file and becomes the executable used for every Paseo command. Only when the variable is absent does resolution fall back to `paseo` on `PATH`. Invalid explicit paths and absent fallback resolution produce different diagnostics. The adapter never searches installation directories or rewrites `PATH`.

This preserves portability: the environment-variable name is the contract and its value is host-specific. It also prevents a genuine Paseo-hosted Windows session from being rejected merely because the launcher directory is not inherited on `PATH`.

### D8. Placement precedes change-relative OpenSpec inspection

Workspace discovery and creation use qualified Git branch, checkpoint, publication, and Paseo workspace facts. The adapter does not call `openspec status --change` from Local before the destination exists. After creation and identity verification, the fresh session performs change-relative OpenSpec inspection from the destination workspace.

For an established change available only as a qualified same-named published ref, reconstruction may establish the same-named local branch ref at that exact checkpoint before `checkout-branch`. It never branches from the default branch, and ambiguity, divergence, or unavailable publication still stops.

### D9. Degraded daemon status uses a bounded public provider fallback

A running daemon whose detail request fails or returns an incomplete provider list is not evidence that an omitted provider is unsupported. Admission preserves the original diagnostic, makes at most one bounded status retry, and suppresses provider and provider-derived capability conclusions from that degraded payload.

When the degraded result still establishes the intended daemon endpoint as reachable, OSGK may invoke the public `paseo provider ls --json` command through the same validated launcher and explicit daemon target. A successful structured response may replace only the missing provider-availability evidence. It does not replace daemon identity, reachability, version, workspace, or capability evidence. Admission continues only when every other required fact is available and the selected provider is explicitly enabled and available. A failed, malformed, endpoint-ambiguous, missing-provider, disabled, or non-available fallback remains `status unavailable/degraded` and blocks. Environment variables, an active agent, and Paseo's degraded local fallback list remain insufficient.

Importing Paseo's private `app.asar` client was rejected even though a read-only 5-second RPC proved the Windows timeout: that path is version-sensitive. The public provider command is the smallest supported compatibility boundary.

### D10. Workspace transfer ends in a manual handoff

For both Codex and Pi on every platform, OSGK creates or recovers the exact workspace, verifies repository identity, path, branch, checkpoint, and cleanliness, and returns a copyable fresh-session handoff. It does not launch, resume, configure, wait for, or monitor another agent. The owner opens the continuation, and that session independently reruns admission and applicable preflight.

This is intentionally simpler than preserving provider/model/reasoning configuration. The invalid default-model launch is evidence that automatic launch is unsafe; removing automatic launch is the remedy. Any future automated transfer requires a separate reviewed change with complete replacement and predecessor-retirement postconditions.

### D11. Archive safety and archive authority are separate

Successful OpenSpec archival and Git integration do not authorize Paseo workspace archival. After integration, a clean workspace whose existing archive guards all pass enters a completed-and-retained state. `assessPaseoArchive()` distinguishes unsafe retention, safe retention awaiting an owner decision, and archive eligibility after exact Direction for the named workspace; passing guards alone never produces an archive operation.

Before asking for archive Direction, OSGK identifies the exact retained workspace and states that Paseo archival releases/removes its backing worktree and may terminate the hosted agent session. A later archive route requalifies every existing safety predicate, archives only that workspace, verifies inactive state, worktree release, and retained history, then performs any remaining eligible merged local-branch cleanup. Ordinary Git cleanup must not remove a backing worktree intentionally retained by Paseo. OpenSpec change archival remains inside Change Complete and does not wait for or imply Paseo workspace archival.

The simpler alternatives were rejected: automatic archive conflates safety with authority, while a new retention registry duplicates live Git and Paseo state. The retained workspace and existing lifecycle records already provide the required state. General historical cleanup remains a separately invoked operation.

## Risks / Trade-offs

- **A Paseo-hosted run could hide its Paseo evidence, so the probe says `not-paseo` and the gate continues.** → The trigger becomes an observed fact with a recorded reason rather than an agent judgment; the unconditional kernel step still requires the admission step; and the limitation is recorded rather than presented as complete enforcement.
- **A native run that inherits Paseo environment variables could be stopped.** → The probe requires consistent evidence, and the gate reports the exact placement correction instead of an owner task, so the run is corrected rather than blocked on judgment.
- **Placement logic could drift between the decision and the gate.** → The gate reuses the same module’s placement comparison; it adds no second implementation of workspace identity, branch, or checkpoint rules.
- **The gate proves the admitted placement, not that the admission command ran.** → The owner confirmed that evidence basis; the limitation is stated in the requirement and design, the repository Local checkout cannot satisfy the placement, and the kernel step still requires the admission procedure before mutation.
- **The change alters a rule that agents follow, so a defect here affects every Paseo-hosted run.** → The probe never fails a run, the gate stops only on present evidence, and native routes and non-Paseo hosts keep their current behavior.
- **Direct `--live` callers still get the `TypeError` when no Paseo binary exists.** → Out of the approved outcome; the probe is the supported cheap path and the limitation is preserved for review rather than repaired incidentally.
- **The real-use observations depend on disposable projects and live Paseo installations.** → Each is bounded, records exact commands and observations, and has the stop condition stated in the Proof Method Gate.
- **A qualifying native Windows host may be unavailable or may expose platform-specific behavior.** → Windows evidence is a required pre-acceptance result, never a skipped check. Unavailable access blocks acceptance; an observed behavioral difference returns to Change Review for disposition and, when needed, a bounded plan or implementation correction.
- **`PASEO_CLI` may be stale or maliciously malformed.** → Validate that the explicit path names a launchable file, report its source, and never interpolate it into an unquoted shell command.
- **Manual handoff adds one owner action.** → The handoff is copyable and contains all routine workspace identity; this bounded burden is accepted to avoid wrong-model launches, ambiguous concurrent owners, and unsupported live rebinding.
- **A degraded daemon status can delay placement.** → Fail closed with the preserved diagnostic and one bounded retry; never convert missing evidence into definitive provider absence or permission.
- **Retaining a completed workspace also retains its backing worktree and may delay ordinary branch cleanup.** → Report the retained identity, protect it from generic worktree removal, and provide the later exact archive route; do not add a registry.
- **Archiving may terminate the hosted session.** → Disclose that consequence before requesting exact owner Direction and return control before the effect.

## Migration Plan

There is no runtime data migration. Delivery changes three Kit-owned surfaces plus guidance, and consumers pick the behavior up through the ordinary OSGK upgrade route. The managed `AGENTS.md` block digest changes, so installation and upgrade recognize it as OSGK-managed current state rather than project drift. `Policy: balanced` in root `AGENTS.md` is reused and not re-decided. Rollback is reverting the delivered checkpoint; nothing persistent is created to clean up, and no Paseo or repository state is migrated by the gate.

## Documentation Plan

Audience and need: agents that must follow the admission rule, and owners who need to understand what the tripwire reports and what to do about it.

| Affected scope element | Audience and need | Canonical owner and location | Consumer treatment | Required action or reasoned `NONE` | Proof |
| --- | --- | --- | --- | --- | --- |
| Managed kernel rule | Every governed agent; must know the admission step is unconditional and that preflight is the tripwire | `.openspec-kit/templates/agents-block.md`, installed into the root `AGENTS.md` managed block | Root `AGENTS.md` managed block in this repository and every installed project | Reword the Paseo bullet from a conditional to an unconditional probe-then-admit step and name ordinary preflight as the tripwire | Managed block matches the template byte-for-byte after the block markers; `distribution-boundary` and `documentation-target-review` pass |
| Paseo admission rule | Agents and reviewers; need the decision refusal, the probe contract, and the gate’s stop and continue conditions with one owner | `.openspec-kit/standards/harness-workspaces.md` | Governance, Operations, lifecycle skills, and the installed guide reference it | Extend the “Paseo workspace admission” section with the Local refusal, the probe contract and observed fields, the admitted-placement requirement at both preflight boundaries, and the fail-safe polarity | Link and anchor resolution plus focused review of the stated conditions against the delta requirements |
| Installed-user placement guidance | Owners using OSGK in a Paseo project; need to know applicability is self-detected and what a stopped run reports | `.openspec-kit/docs/governed-git-lineage.md`, “When Paseo manages the workspace” and “Machine-readable admission” | `README.md` pointer sentence keeps linking here | State the probe, that it needs no Paseo binary, and what preflight reports and stops on | Link resolution, `documentation-target-review`, and a same-context rewrite before it is presented as ready |
| Preflight command reference | Maintainers and agents invoking preflight; need to know the result now carries the probe outcome and the gate | `.openspec-kit/docs/openspec-integration.md`, “Check the runtime before governed work” | Lifecycle skills keep their existing invocation because the gate adds no required argument | Add a brief statement that ordinary and bootstrap admission report the Paseo probe outcome and stop on a missing admitted placement, pointing to the harness standard as the canonical owner | Link resolution and `documentation-target-review` |
| Kit README pointer | Installed users | `.openspec-kit/README.md` | — | `NONE`: its pointer sentence to the governed-lineage guide stays accurate and the guide owns the detail | Existing link check |
| Source-repository documentation index | Kit maintainers | `docs/README.md` | — | `NONE`: no durable document is added, moved, renamed, or removed, so no index entry changes | Existing index and link checks |
| Repository test-group guide | Maintainers adding tests; need the extended `openspec-preflight` group concern and its reconsideration condition | `docs/testing.md`, integration groups table | `scripts/test-inventory.mjs` remains the executable mapping | Record the new Paseo applicability concern in the `openspec-preflight` group entry | Guide entry present; `./osgk-test --integration` still runs the group |
| Native Windows evidence | Owners and reviewers; need proof that the same protected boundary works through native Windows executable and path handling | Change-owned `evidence.md`; the runtime contract remains in `.openspec-kit/docs/openspec-integration.md` | No durable installed-user guidance changes unless the observation exposes a platform-specific requirement | Record one bounded native Windows journey with environment, commands, structured results, Local/workspace state, and cleanup; route any product behavior difference before acceptance | Automated Evidence 6 is complete and independently verified before Human Acceptance 1 |
| Lifecycle skill invocations | Agents running `osgk-*` workflows | `.agents/skills/osgk-change-complete/SKILL.md` | Other lifecycle skills continue to reference the canonical admission rule | Change Completion so OpenSpec archive remains ordinary completion work while Paseo workspace archive requires later exact owner Direction | Direct procedural review against the corrected requirement |
| Completed workspace and Git cleanup | Owners and agents managing integrated work | `.openspec-kit/standards/harness-workspaces.md`, `.openspec-kit/docs/governed-git-lineage.md`, `.openspec-kit/standards/operations-and-handoffs.md`, and `docs/testing.md` | Completion, later historical cleanup, and the executable test inventory consume the canonical distinction | Describe completed-and-retained, safe but awaiting Direction, and explicitly archived states; prevent ordinary cleanup from removing a retained backing worktree; state later archive ordering; update the affected test-group purpose, trigger, and reconsideration condition | Direct documentation review plus focused archive-decision tests |
| Accepted requirements | Reviewers | `openspec/specs/governed-work/spec.md` and `openspec/specs/openspec-runtime-integration/spec.md` | — | Not documentation: these are the accepted requirement owners, changed through this change’s delta specifications only | Strict OpenSpec validation and the archive-applicability comparison |

Every non-`NONE` action above becomes delivery work in `tasks.md`.
