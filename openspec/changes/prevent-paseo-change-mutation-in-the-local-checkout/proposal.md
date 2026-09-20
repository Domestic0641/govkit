## Why

Under a Paseo outer harness, the rule that requires workspace admission before change-relative mutation has no reliable trigger and no enforcement point anywhere on the path it governs, and the admission command itself admits the repository Local checkout for change mutation.

On 2026-09-18 a governed Change Initiate under Paseo did its whole first plan in the repository Local checkout: it scaffolded the change with `openspec new change`, created the change branch, archived an improvement packet, and created the `initiate:` commit `2d5ce13d` from Local. Every gate on that path passed — bootstrap admission, scaffold, ordinary preflight, strict validation, and the focused suite — and none of them mentioned Paseo. The rule was already in the tree that run used and was read four times as prose; skipping it changed nothing.

The accepted requirement “Governed change work passes one shared workspace admission” in `openspec/specs/governed-work/spec.md` already says the Local checkout must stay on its qualified default branch and that Paseo-hosted change mutation must use exactly one canonical Paseo-owned workspace. The command that should enforce that rule reports the opposite: it computes `localCheckout` at `.openspec-kit/bin/paseo-workspace-admission.mjs:76` and never reads it, so a Local workspace that matches the change branch and is current returns `{"outcome":"admitted-here"}`. The placement it admits is the Local checkout.

## What Changes

- **Refuse Local change mutation in the admission decision.** `decidePaseoWorkspaceAdmission` SHALL never return an admitting outcome when a change-relative mutation is requested from the current matching Local workspace. It SHALL return a placement correction onto the same branch and checkpoint instead: the exact existing Paseo-owned workspace when one exists, existing-branch creation when it does not, and a preserving stop when the required checkpoint is unavailable.
- **Add a fail-safe applicability probe on the same command.** The probe SHALL need no Paseo executable on `PATH`, SHALL have no side effects, SHALL always exit `0`, and SHALL return `not-paseo`, `paseo-active`, or `paseo-present-unusable` with the observed fields and reason for its outcome. Its evidence is the Paseo harness environment the host exports and executable resolution, with inherited or stale values handled conservatively; the design states the exact fields and the supported-host limitation. Today the command cannot run outside Paseo at all: with `paseo` absent from `PATH`, `--live` exits `1` with a JavaScript `TypeError`, and it requires caller-supplied client and provider inputs, so it cannot serve as a cheap universal step.
- **Gate the preflight boundary.** Ordinary existing-change preflight already runs before every governed OpenSpec mutation, and bootstrap admission runs before the first scaffold. Both SHALL report the probe result. When Paseo evidence is present, preflight SHALL stop before the governed mutation unless the run already holds the admitted placement for the exact change, branch, checkpoint, and workspace — the one Paseo-owned workspace holding the qualified change branch at the qualified checkpoint. The gate proves that admitted placement; it does not require a stored record that the admission command executed, and the repository Local checkout never satisfies the placement. The kernel sentence in the `AGENTS.md` managed block SHALL become an unconditional step so the rule stops depending on the agent deciding whether it is “under an outer harness”.
- **Resolve the launcher without assuming one host layout.** When Paseo exports `PASEO_CLI`, the adapter SHALL validate and use that explicit launcher for every Paseo invocation; otherwise it SHALL fall back to resolving `paseo` on `PATH`. It SHALL hard-code no installation directory and SHALL distinguish an invalid explicit launcher, absent fallback, and degraded daemon status. When the intended daemon endpoint remains reachable but status detail times out, the adapter MAY recover only provider availability through public `paseo provider ls --json` on the same launcher and target; every other missing fact still blocks.
- **Make workspace reconstruction precede change-relative inspection.** Admission SHALL qualify the published branch and checkpoint and create or recover the exact workspace before running change-relative OpenSpec inspection there. It SHALL NOT query a change that is absent from repository Local as a prerequisite to creating that workspace. A qualified published branch MAY establish its same-named local ref at the verified checkpoint as part of reconstruction; ambiguity or divergence still blocks.
- **Use a manual handoff for Codex and Pi on every platform.** After creating or finding the exact workspace, OSGK SHALL verify its path, repository, branch, checkpoint, and cleanliness and return a copyable fresh-session handoff. It SHALL NOT automatically start, resume, configure, or monitor a replacement provider agent. The newly opened session independently reruns admission and applicable preflight.
- **Prove the corrected behaviors and the real journeys.** The Local current-match decision case, portable launcher resolution, pre-placement sequencing, published-branch reconstruction, degraded-status diagnostics, manual handoff, the three probe outcomes, preflight stopping and continuing fixtures including the pre-scaffold boundary, one real Paseo-hosted initiation on the tested Linux host, and one equivalent journey on a native Windows host. Each disposable journey SHALL end with Local on the default branch, the change in a Paseo-owned worktree, and an unplaced run stopped before its first protected change write.
- **Retain completed Paseo workspaces by default.** OpenSpec archival remains part of Change Complete, but successful integration and passing workspace-archive safety guards SHALL leave the Paseo workspace intact unless the owner later directs archival of that exact retained workspace. Before requesting that Direction, OSGK SHALL disclose that Paseo archival releases/removes the backing worktree and may terminate its hosted agent session. The later route SHALL requalify every existing archive guard and verify inactive state, worktree release, retained history, and any remaining eligible merged-branch cleanup.
- **Adopt the captured improvement packet intact** as advisory support.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: refuse Local change mutation in the shared Paseo admission decision and add the fail-safe applicability probe contract owned by the same adapter.
- `openspec-runtime-integration`: ordinary existing-change preflight reports the Paseo applicability probe outcome and stops when Paseo evidence is present and the run holds no admission for the exact change, branch, checkpoint, and workspace.

`toolkit-installation` is not modified. Its requirement “Runtime admission uses the accepted exact global prerequisite” governs how the installer invokes `openspec-preflight.mjs`, not what the utility itself does. `openspec-runtime-integration` owns the utility’s admission modes, structured result, and fail-closed behavior, so the gate lands there.

## Impact

- **Runtime surface:** `.openspec-kit/lib/paseo-workspace-admission.mjs` (decision and probe), `.openspec-kit/bin/paseo-workspace-admission.mjs` (probe invocation on the existing entry point), and `.openspec-kit/bin/openspec-preflight.mjs` (probe report and gate).
- **Shared behavior:** the `AGENTS.md` managed kernel block and its canonical template `.openspec-kit/templates/agents-block.md`, plus `.openspec-kit/standards/harness-workspaces.md`, which owns the Paseo admission rule.
- **Installed-user guidance:** `.openspec-kit/docs/governed-git-lineage.md` states the admission step for owners; `.openspec-kit/docs/openspec-integration.md` documents the preflight command and its result.
- **Consumer behavior:** lifecycle skills invoke ordinary preflight as they already do. The gate adds no required command argument. Change Complete and the workspace/Git lifecycle guidance change so safe completion retains the Paseo workspace and returns an exact later archive decision instead of automatically selecting archive.
- **No new persistent surface:** no registry, marker file, or session store is added, and the gate invokes no Paseo mutating operation.
- **Compatibility:** native Codex and Pi mutation routes, the tested Paseo CLI/daemon/iOS baseline, provider qualification, OpenSpec change archival, every existing Paseo archive-safety predicate, and the accepted one-branch lifecycle are unchanged. Paseo workspace archive authority changes: eligibility no longer selects archival, and completed workspaces are retained until exact later owner Direction. Workspace transfer becomes manual for both Codex and Pi on every platform; automatic provider start/resume and predecessor monitoring are intentionally removed from OSGK-managed placement. The change adds native Windows evidence for this exact Paseo-hosted initiation workflow; it does not claim general cross-platform support outside that workflow.
- **Verification:** the existing `governed-publication-policy` fast group gains the Local current-match and probe cases; the `openspec-preflight` integration group gains ordinary stopping and continuing cases plus the bootstrap boundary cases; existing affected suites and the promised `documentation-target-review` check must pass unmodified. Before acceptance, the corrected delivery must also complete the bounded native Windows journey described by Automated Evidence 6.
- **Improvement disposition:** the captured packet `prevent-paseo-change-mutation-in-the-local-checkout` is adopted intact as advisory support and linked below. Only the narrow completed-workspace retention rule from the earlier `enforce-change-origins-and-preserve-workspaces-on-cleanup` problem family is adopted here; general historical cleanup and its broader scope remain excluded. The `make-windows-launcher-diagnostics-accurate` scope remains untouched.
- **Roadmap:** no lifecycle effect. See “Roadmap Relationship”.

## Roadmap Relationship

This is a **standalone change**, and the owner approved the disclosure below before planning.

- **Candidate roadmaps compared:** `deterministic-governance-action-packets` (“Prepare OSGK for the CLI experiment”) is the only active roadmap.
- **Relationship:** none. That roadmap is bound to the Plan Review CLI experiment. Its remaining item, Item 8, wraps the existing Plan Review workflow in a CLI experiment; this defect is trigger applicability and Local-mutation refusal in Paseo placement behavior delivered on 2026-09-18. The change that delivered that behavior recorded that this roadmap excludes broader workspace topology, and the roadmap’s own portfolio boundaries list Paseo placement topology as unadopted.
- **Sequence and dependency:** none. No roadmap item waits on this change, and this change waits on no roadmap item. Item 8 remains `Ready` and is untouched.
- **Overlap:** the current OpenSpec inventory contains no other active change. The earlier `enforce-change-origins-and-preserve-workspaces-on-cleanup` and `make-windows-launcher-diagnostics-accurate` scopes are not absorbed: this change adds only native Windows evidence for its existing Paseo-hosted initiation workflow, not a general native-harness, launcher-diagnostics, or cross-platform outcome.
- **Risks this relationship carries:** the fix changes a rule agents follow. The probe is fail-safe — `not-paseo` never stops a run and the probe always exits `0` — and the gate stops only when Paseo evidence is actually present, so native work and non-Paseo repositories are unaffected.
- **Roadmap effects:** none. This change transitions no roadmap item, changes no roadmap status, and selects no successor.

## Evidence and Acceptance Plan

### Automated Evidence 1: Local change mutation is refused

- **Check:** `tests/governed-publication-policy.test.mjs` calls `decidePaseoWorkspaceAdmission` with Paseo active, a change-relative mutation, `localCheckout: true`, and a workspace whose `matches` and `current` are both true; separately with no qualified Paseo-owned workspace and no available checkpoint; and with exactly one qualified Paseo-owned workspace for the same branch and checkpoint.
- **Expected result:** the current matching Local workspace never returns `admitted-here`; it returns the placement correction for the same branch and checkpoint, existing-branch creation when the Paseo-owned workspace is absent, and a blocking preserving result when the required checkpoint is unavailable.

### Automated Evidence 2: the applicability probe is fail-safe

- **Check:** focused cases over the probe with no Paseo evidence and no executable; with each observed Paseo environment field present and consistent with a resolvable executable; with present evidence whose reported working directory differs from the actual one; with present evidence and no resolvable executable; and a side-effect check on repository, environment, and Paseo state.
- **Expected result:** the three outcomes are returned exactly as specified, evidence field absence, mismatch, inheritance, and staleness are reported, every invocation exits `0` without requiring the `paseo` executable or caller-supplied client/provider inputs, and no state changes.

### Automated Evidence 3: ordinary preflight stops and continues correctly

- **Check:** `tests/openspec-preflight.test.mjs` runs ordinary existing-change admission with Paseo evidence present and no admitted placement for the named change; with the admitted placement for the exact change, branch, checkpoint, and workspace; with a different branch or checkpoint; with an unavailable qualified checkpoint; with bootstrap admission from the Local checkout; with bootstrap admission from the qualified Paseo workspace; and with a `not-paseo` probe result.
- **Expected result:** preflight reports the probe outcome in its structured result, stops with the observed facts and the placement correction whenever Paseo evidence is present and the admitted placement does not hold, stops before the scaffold at the pre-scaffold boundary, and continues without requiring a placement when the probe reports `not-paseo`.

### Automated Evidence 4: guidance and existing suites hold

- **Check:** the managed block in root `AGENTS.md` matches its canonical template and states the admission step unconditionally; the harness standard states the probe contract and the preflight tripwire; the affected guidance links resolve; and the focused `governed-publication-policy`, `openspec-preflight`, `distribution-boundary`, and `documentation-target-review` groups pass with their existing cases unmodified.
- **Expected result:** the guidance is present and reachable, and every existing case in the affected suites still passes without being edited.

### Automated Evidence 5: one real Paseo-hosted initiation on the tested Linux host

- **Check:** in a bounded disposable project whose Local checkout is on its default branch, run one Paseo-hosted Change Initiate from a clean start on the tested Linux host and record the exact probe outcome, admitted placement, workspace identity, branch, checkpoint, and whether the Local checkout moved.
- **Expected result:** Local ends on its default branch, the change lives in exactly one Paseo-owned workspace on `change/<change-name>`, the probe outcome and admitted placement are recorded, and any run that lacks the admitted placement is stopped before its first protected change write, including before the scaffold. A different Paseo version warns rather than blocks when the required capabilities pass.

### Automated Evidence 6: the same bounded journey on native Windows

- **Check:** on a native Windows host with the qualified OpenSpec `1.8.0` runtime and a compatible Paseo-hosted Pi session, transfer the exact reviewed correction checkpoint through a qualified same-named remote ref or a verified commit-bound archive, verify the source commit and relevant Kit payload hashes on Windows, copy that payload into a disposable Git project, and repeat Automated Evidence 5 from both the repository Local checkout and the qualified Paseo-owned worktree. Record the source checkpoint, transfer and hash verification, Windows version, Paseo CLI and daemon versions, client, provider, resolved `openspec.cmd`, exact commands and structured results, workspace identity, branch, checkpoint, scaffold location, Local state, and cleanup result.
- **Expected result:** native Windows executable resolution reaches the standard npm `openspec.cmd` launcher; Paseo launcher resolution uses a valid host-supplied `PASEO_CLI` without requiring its directory on `PATH` and falls back to `PATH` only when the variable is absent; change-relative OpenSpec inspection occurs only after workspace placement; a qualified published branch can be reconstructed without deriving from the default branch; degraded daemon status never becomes provider absence, while a successful same-target public provider inventory can recover only provider availability and every unreliable fallback blocks; the unplaced Local bootstrap stops before the scaffold with an accurate placement correction; the admitted-workspace bootstrap continues and creates the scaffold only there; Local remains clean on its default branch; the returned transfer result is a manual Codex/Pi handoff with no replacement agent launch or monitoring; and all disposable agents, workspaces, project registrations, and directories are removed. Missing access to a qualifying Windows host is a blocker, not a passing or skipped result.

### Automated Evidence 7: completed workspaces are retained until exact archive Direction

- **Check:** focused archive-decision cases cover an integrated clean workspace with all safety guards passing but no owner archive Direction; the same exact workspace with qualified Direction; each existing failed guard despite Direction; and later requalification and archive verification. Directly inspect the owner-facing archive decision and consequence wording.
- **Expected result:** safe completion without Direction retains the workspace and emits no archive operation; exact Direction makes only the named workspace eligible after fresh guard qualification; failed guards still retain it; the owner is told that archive releases/removes the backing worktree and may terminate the hosted session; later archive verifies inactive state, worktree release, retained history, and eligible remaining branch cleanup; OpenSpec archival remains independent.

### Automated Evidence 8: public provider fallback recovers only provider availability

- **Check:** full-path admission cases provide reachable daemon identity with persistently incomplete status detail, then exercise successful `provider ls --json` for enabled/available Pi and failed, malformed, endpoint-ambiguous, missing, disabled, and unavailable results. A degraded status payload omits Pi in every case.
- **Expected result:** the successful same-target public result supplies only Pi availability and allows continuation when all other facts pass; no provider or capability conclusion comes from degraded status; every unreliable fallback retains `paseo-status-unavailable`; no private Paseo module is imported.

### Proof Method Gate

- **Decision-bearing claim and selected method:** whether a Paseo-hosted run can mutate a change in Local, whether the same protected boundary works through native Windows command resolution, and whether completion retains the Paseo workspace until exact later archive Direction. Selected methods: pure decision and probe fixtures (evidence-method levels 2), integration fixtures over the real preflight utility (level 4), and bounded real-use observations in disposable Linux and native Windows projects (level 3).
- **Cheaper faithful alternatives considered:** reading the code alone was rejected because the delivered change already proved the command’s effects and never proved that any run invokes it; a second live admission run inside this planning repository was rejected because the plan’s own uncommitted files make the workspace dirty and admission then blocks on `repository-dirty`, so it cannot observe placement.
- **Proof-owned surfaces introduced:** three probe cases and one refusal case inside two existing test files, plus one disposable project per tested operating system. No new fixture system, scorer, validator, or persistent proof surface is added.
- **Prior evidence and assumptions actually invalidated:** the packet’s assumption that the delivering change’s `governed-publication-policy` coverage protects Local mutation is invalidated for the current-match case, because that case was never exercised.
- **Condition to stop or reframe the method:** stop either real-use observation and reframe if its disposable project cannot be created without disturbing the source repository, or if the observed run’s probe outcome cannot be explained by the recorded state. Stop before acceptance if no qualifying native Windows host is available.

### Human Acceptance 1: the stopped and corrected state is accurate

- **Observation or decision:** in the bounded disposable project, the owner starts a Paseo-hosted governed initiation and observes (a) that Local stays on its default branch while the change lives in a Paseo-owned worktree, and (b) that a Paseo-hosted change mutation attempted without the admitted placement is stopped before its first protected write, including at the pre-scaffold boundary, with an accurate reported state and an actionable correction.
- **Expected result:** the owner confirms both visible results and judges the reported state and correction accurate.
- **Timing:** After independent review, any remediation, and successful Automated Evidence 6 on native Windows.

### Human Acceptance 2: completed workspace retention and archive consequences are clear

- **Observation or decision:** after a successful integrated completion, the owner observes that the exact Paseo workspace remains visible and inspectable, and reviews the later archive choice before authorizing any cleanup effect.
- **Expected result:** the owner confirms that ordinary completion retained the workspace, that no archive operation was selected merely because safety guards passed, and that the archive prompt clearly identifies the workspace and explains backing-worktree release and possible hosted-session termination.
- **Timing:** After independent review of the corrected delivery and before any owner Direction to archive the retained workspace.

## Confirmed Outcome and Authority

**Confirmed outcome.** A Paseo-hosted governed run cannot start or continue change mutation in the repository Local checkout and is stopped before its first protected write. After successful integration, its completed Paseo workspace remains inspectable by default; OpenSpec archival proceeds independently, and Paseo archival occurs only after exact later owner Direction with its worktree and hosted-session consequences disclosed.

**Confirmation source.** The owner’s governed replacement-session handoff for `change/prevent-paseo-change-mutation-in-the-local-checkout`, which approved the standalone route and its disclosure, the planning meaning recorded here, the `spec-driven` schema, the required specification deltas, and the intact packet adoption with publication withheld. The published `Policy: balanced` in root `AGENTS.md` is reused rather than re-decided.

**Plan Review owner decision.** Review of the first plan found that the gate's evidence basis needed an explicit owner decision. The owner approved Option A: the gate's required evidence is the recomputed admitted placement — the run's current workspace is the one Paseo-owned workspace holding `change/<change-name>` at the qualified checkpoint — and no persisted admission record or new required preflight argument is added. The same reviewed correction batch extends the gate to the pre-scaffold boundary, grounds the probe's evidence contract, and schedules the promised documentation check. Findings, dispositions, and the bounded re-review are recorded in `plan-review.md`.

**Post-delivery scope decision.** After the corrected Linux delivery passed Change Review but before Human Acceptance 1, the owner added native Windows testing to this change's scope and directed the workflow to pause before execution. The plan therefore requires Automated Evidence 6 before acceptance. This decision adds a platform-specific proof obligation for the existing behavior; it does not authorize execution or create a general cross-platform compatibility claim.

**Confirmed planning meaning.** Seven parts, each with the reason it exists:

1. `decidePaseoWorkspaceAdmission` refuses Local for change mutation — because `localCheckout` is computed and read by nothing, so a matching, current Local workspace is admitted contrary to the accepted requirement.
2. A fail-safe applicability probe on the same command — because applicability cannot be left to an agent’s reading of “outer harness”, and the command cannot run without Paseo today.
3. The gate lands at the preflight boundaries where mutation is already gated — ordinary existing-change preflight and bootstrap admission before the scaffold — and the kernel sentence becomes an unconditional step — because every mutating route already runs preflight, the first protected write included, and nothing was a tripwire. The gate proves the admitted placement rather than requiring a stored record that the admission command executed.
4. Portable launcher selection prefers validated `PASEO_CLI` and falls back to `PATH` — because a Paseo-hosted Windows session can expose a valid launcher without adding its directory to `PATH`.
5. Workspace reconstruction occurs before change-relative OpenSpec inspection and can establish a verified same-named local ref from the qualified published checkpoint — because Local correctly lacks the change scaffold and that absence must not prevent `checkout-branch` placement.
6. OSGK returns a verified manual fresh-session handoff for Codex and Pi on every platform and never launches or monitors a replacement — because live rebinding was not proved, an automatic launch selected an unsupported model, and the predecessor remained active.
7. Proof over all items above — because the delivering change proved the command’s effects but never that every lifecycle and transfer path obeys them.
8. Completed Paseo workspaces are retained by default after integration — because archive safety is not archive authority, OpenSpec archival is independent, and removing the backing worktree may terminate the hosted session. Exact later owner Direction for the named workspace remains necessary.

**Boundaries that do not change.** No registry, marker file, or session store; no Paseo modification; no change to native Codex and Pi mutation semantics, the tested compatibility baseline, provider qualification, OpenSpec archive semantics, existing Paseo archive-safety predicates, or the accepted one-branch lifecycle; no forced worktree removal; no `PATH` or environment rewriting. OSGK may read and invoke the validated launcher named by `PASEO_CLI`; it does not modify that variable or the process environment. Native Windows evidence is required for this exact Paseo-hosted initiation workflow, but no broader cross-platform claim is added.

**Minimum-sufficiency result.** The outcome baseline “refuse Local only” is incomplete: the observed failure is that no run ever invokes admission, so a correct decision alone leaves the rule inert. The plan baseline is probe plus gate plus decision plus proof on the tested Linux host and native Windows. A host hook, removing Local isolation, a marker file, and “always run the full admission command” were routed or rejected in the adopted packet with reasons. Broader native-harness and cross-platform behavior remains outside this change.

**Authorized sequence.** These planning artifacts, the packet archive and its disposition record, and one `initiate:` checkpoint, followed automatically by Plan Review and any bounded Change Update correction owned by this workflow.

**Authority excluded.** This planning authority grants no implementation, execution, acceptance, completion, archive, roadmap transition, merge, deletion, or publication authority. The packet’s publication stays withheld: nothing is pushed, no draft pull request is opened, and the improvement branch, its worktree, and its agent stay untouched.

## Workspace Admission Record

This is the first live admission record for this change.

- **Change:** `prevent-paseo-change-mutation-in-the-local-checkout`
- **Branch:** `change/prevent-paseo-change-mutation-in-the-local-checkout`
- **Trusted base:** `3931912765bce07a2e81e6aac1f61decaffd491f` (`origin/main`)
- **Workspace:** `wks_c0592a213b5929f5` at `/home/ubuntu/.paseo/worktrees/2zzjpg1o/prevent-paseo-change-mutation-in-the-local-1` (`isolation: worktree`, non-nested)
- **Provider:** `pi`, model `deepseek/deepseek-v4.1-flash`
- **Creation admission, before scaffold:** `node .openspec-kit/bin/paseo-workspace-admission.mjs --live --client ios --client-version 0.8.0 --provider pi --provider-model deepseek/deepseek-v4.1-flash --change prevent-paseo-change-mutation-in-the-local-checkout --phase initiation --base origin/main --intent change-mutation` returned `{"outcome":"workspace-created","operation":"branch-off"}` with all required capabilities passing and no compatibility warnings. The workspace was then created, verified at the branch and trusted checkpoint, clean and non-nested, and the provider started in it.
- **Planning-boundary observation:** immediately after the scaffold, the same command returned `{"outcome":"blocked"}` with `repository-dirty`. The dirt is the plan’s own untracked artifacts, so live admission cannot be re-run successfully during an active plan. This is recorded evidence for the gate’s design: the gate consumes the admitted placement rather than re-invoking live admission.

## Adopted Improvement Packet

The captured packet `improvements/bugs/prevent-paseo-change-mutation-in-the-local-checkout/` is adopted intact as advisory support for this change and archived at [improvements/archive/2026-09-19-prevent-paseo-change-mutation-in-the-local-checkout/improvement.md](../../../improvements/archive/2026-09-19-prevent-paseo-change-mutation-in-the-local-checkout/improvement.md), with its evidence at [evidence.md](../../../improvements/archive/2026-09-19-prevent-paseo-change-mutation-in-the-local-checkout/evidence.md) and its disposition record at [disposition.md](../../../improvements/archive/2026-09-19-prevent-paseo-change-mutation-in-the-local-checkout/disposition.md).

The packet remains advisory. It grants no requirements, design, plan, or implementation authority, and this change’s artifacts are canonical for the detailed meaning. The packet’s direct observations were revalidated against the current tree: `localCheckout` is still computed at `.openspec-kit/bin/paseo-workspace-admission.mjs:76` and read by nothing; `decidePaseoWorkspaceAdmission` still never consults it; and the guarding test in `tests/governed-publication-policy.test.mjs` is still titled as claimed while covering only `current: false` and no-match states.

## Corroborating Observation

A second observed instance was verified from Git and from the recorded session transcript before being written here:

- On 2026-09-19 between 00:02 and 00:15, the session recorded under the repository Local checkout ran 41 shell commands with zero `paseo` commands and zero admission invocations, then created commit `ce229156` (“update: fix the Windows pi launch path and drop the redundant tar retry”), which added `plan-review.md` and revised the plan for `make-windows-launcher-diagnostics-accurate`.
- The repository Local checkout at `/home/ubuntu/Dev/openspec-governance-kit` is still checked out on `change/make-windows-launcher-diagnostics-accurate` at `ce229156`, and that change’s plan record names that Local path.
- **Limitation:** this observation shows that a governed run performed change-relative work in Local with no admission step. It does not show why no probe happened, and one host and one session window cannot establish how often this occurs.

## Complete-plan Readiness Result

**Result: ready for Plan Review.**

- **Artifacts and task ledger inspected:** the schema-reported artifacts at their `openspec status --change prevent-paseo-change-mutation-in-the-local-checkout --json` paths — `proposal.md`, `specs/governed-work/spec.md`, `specs/openspec-runtime-integration/spec.md`, `design.md`, and `tasks.md` — under the repo-local action context. Status reports all four artifacts `done` and `isPlanningComplete: true`.
- **Canonical placement:** exactly one Evidence and Acceptance Plan in the proposal with sequential `Automated Evidence 1`–`Automated Evidence 5` and `Human Acceptance 1` labels; exactly one Documentation Plan in the design covering every affected scope element with owner, consumer treatment, action or reasoned `NONE`, and proof. No required governance section is missing, duplicated, or unreadable.
- **Stable evidence labels:** the labels are full, sequential, and reused nowhere else in the plan.
- **Delta-applicability result:** `openspec show prevent-paseo-change-mutation-in-the-local-checkout --json --deltas-only` with OpenSpec `1.8.0` reports three operations. `MODIFIED governed-work` "Governed change work passes one shared workspace admission" retains all 13 accepted scenarios verbatim and adds 3; the accepted body sentence is preserved and only the Local paragraph is extended. `ADDED governed-work` "Paseo applicability is self-detected by a fail-safe probe" has no accepted counterpart and adds 4 scenarios. `ADDED openspec-runtime-integration` "Ordinary preflight gates Paseo change mutation on an admitted placement" has no accepted counterpart and adds 7 scenarios; the accepted requirement "Exact global OpenSpec runtime prerequisite" and its 19 scenarios are untouched because no `MODIFIED` operation targets that capability. No `REMOVED` or `RENAMED` operation is needed and no duplicate scenario removal is planned.
- **Delivery-task coherence result:** 7 groups and 14 CLI-tracked checkboxes, each one coherent delivery-only unit that can be finished and proved without leaving materially independent work open. The ledger contains no independent review, finding disposition, Human Acceptance, completion, archive, or roadmap transition.
- **Specification marker:** `skip_specs` is absent because governed behavior changes. Strict validation passes.
