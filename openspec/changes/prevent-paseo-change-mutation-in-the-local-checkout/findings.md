# Change Review findings

## Change Review Preflight

- **Entry provenance:** Human. The owner supplied an External Governed Work
  Packet containing owner-operated external Stage 1 work under Operations'
  external-advisory procedure. Local Preflight, verification, and Stage 2
  remain in this presiding context; no isolated reviewer was dispatched.
- **Target:** Completed delivery of standalone change
  `prevent-paseo-change-mutation-in-the-local-checkout` at checkpoint
  `18c4601a77a65f468d628a80287fcfc172640b4e`.
- **Review baseline:** None for the delivery; this is the first delivery
  review. The prior independently reviewed checkpoint is the stable plan at
  `cf3f7b581b94a25375be5faa3cf2aa86216494be`.
- **Immutable run base / trusted base:**
  `3931912765bce07a2e81e6aac1f61decaffd491f` (`origin/main`).
- **Bound branch and workspace:**
  `change/prevent-paseo-change-mutation-in-the-local-checkout` in the
  Paseo-owned worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/prevent-paseo-change-mutation-in-the-local-1`;
  clean at entry. The applicability probe reported `paseo-active`; live
  admission with `--phase review --intent change-mutation` returned
  `admitted-here`; the kit compatibility preflight reported `ready` with a
  healthy Doctor.
- **Delivered checkpoint and publication:** `18c4601a…` is local `HEAD` and
  equals `origin/change/prevent-paseo-change-mutation-in-the-local-checkout`
  verified with `git ls-remote`, so the delivered checkpoint is relied upon
  and immutable.
- **Changed paths:** `.openspec-kit/bin/openspec-preflight.mjs`,
  `.openspec-kit/bin/paseo-workspace-admission.mjs`,
  `.openspec-kit/lib/paseo-workspace-admission.mjs`,
  `.openspec-kit/standards/harness-workspaces.md`,
  `.openspec-kit/docs/governed-git-lineage.md`,
  `.openspec-kit/docs/openspec-integration.md`,
  `.openspec-kit/templates/agents-block.md`, `AGENTS.md`, `docs/testing.md`,
  `tests/governed-publication-policy.test.mjs`,
  `tests/openspec-preflight.test.mjs`, and the change's `tasks.md` and
  `evidence.md`.
- **Direct effects:** refuse Local change mutation in the admission decision;
  add the fail-safe applicability probe; gate ordinary preflight and bootstrap
  admission on the admitted placement; make the kernel admission step
  unconditional; extend the existing test groups and guidance; record delivery
  evidence.
- **Preserved claims:** native Codex and Pi routes; tested Paseo baseline;
  provider/session qualification; the accepted one-branch lifecycle; no
  registry, marker file, or session store; no Paseo modification; fail-safe
  `not-paseo` continuation.
- **Evidence dependencies:** accepted requirements in
  `openspec/specs/governed-work/spec.md` and
  `openspec/specs/openspec-runtime-integration/spec.md`; the reviewed plan and
  `plan-review.md`; the delivered runtime, tests, and guidance; the
  owner-supplied external Stage 1 packet bound to `18c4601a…`.
- **Overlap:** this is the only active change; no other active work modifies
  these surfaces. The two earlier improvement packets named by the plan remain
  untouched.
- **Local verification performed:** OpenSpec `1.8.0` kit compatibility
  preflight (`ready`, Doctor healthy); `status` (`all_done`, 14/14 tasks);
  `show --deltas-only` (`ADDED governed-work` 5 scenarios, `MODIFIED
  governed-work` 16, `ADDED openspec-runtime-integration` 9); direct
  archive-applicability comparison (all 13 accepted `governed-work` scenarios
  of the modified requirement present verbatim, 3 new, no removal); strict
  validation pass; focused suites 30/30 and 34/34; combined focused 33/33;
  fast tier 39/39; integration tier 111/111; managed `AGENTS.md` block
  byte-identical to its canonical template; `git diff --check` clean.
- **Coverage and Stage 1 mode:** `new`. The delivery has no prior review
  baseline. The owner-operated external Stage 1 supplies the substantive
  assessment; this context checked the material local gaps, reproduced the
  delivered evidence, and did not repeat the external semantic review.
- **Limitations:** producer evidence for the real Paseo-hosted journey is
  absent (CR-1); the probe fields were observed on one host and session; the
  delivery checkpoint is published and immutable; Human Acceptance 1 has not
  been requested or performed.

## Review findings and Stage 2 dispositions

### CR-1 — Automated Evidence 5 does not perform the real lifecycle journey

- **Source:** External Stage 1 Review Finding 1, verified locally against
  `proposal.md` (Automated Evidence 5), `tasks.md` 6.1, and the delivered
  `evidence.md`.
- **Claim and verification:** the reviewed plan requires one real
  Paseo-hosted Change Initiate from a clean start, which must show that Local
  stays on its default branch, the change occupies one Paseo-owned workspace,
  and an unplaced run is stopped before its first protected write, including
  before the scaffold. The recorded observation instead creates the project
  and workspace directly, sets `PASEO_AGENT_ID`/`PASEO_AGENT_CWD` by hand, and
  invokes `openspec-preflight.mjs` directly from Local and from the workspace.
  No provider agent runs inside the workspace and no Change Initiate workflow
  executes, so the lifecycle path that reaches the tripwire is not
  demonstrated. The record honestly discloses this limitation.
- **Consequence:** the promised proof that a genuine initiation reaches the
  new gate is not obtained. This does not show the implementation fails, but
  acceptance readiness cannot open on an unsupported promised evidence item.
- **Disposition:** `accept`; blocking now. Response class: local
  implementation/evidence correction against the existing plan; no protected
  meaning changes.
- **Route:** the same Change Execute correction batch as CR-2 must perform the
  bounded real journey on the corrected delivery and record exact commands,
  observations, workspace identity, branch, checkpoint, and the Local result.
  Change Review reopens bounded at the returned checkpoint.
- **Boundary:** if the owner instead wants the future Human Acceptance journey
  to replace Automated Evidence 5, that changes the reviewed evidence plan and
  must route through Change Update -> Plan Review. Treating the recorded
  component-level observation as equivalent is not permitted.
- **Preserved meaning:** the confirmed outcome, the Local refusal, the
  fail-safe probe, the admitted-placement gate, and Human Acceptance 1 are
  unchanged.

### CR-2 — Preflight reimplements placement discovery and drops shared admission semantics

- **Source:** External Stage 1 Review Finding 2, reconfirmed locally against
  the delivered source and tests.
- **Claim and verification:** `design.md` D4 and its risk treatment require the
  gate to reuse the shared admission module's placement comparison and add no
  second implementation of workspace identity, branch, or checkpoint rules.
  `.openspec-kit/bin/openspec-preflight.mjs` instead adds its own
  `tryRun`/`workspaceCheckout`/`paseoAdmission` observation pipeline.
  Reproduced consequences:
  - `workspace.matches` is reduced to `candidates.length === 1`, so
    `matchCount` and `ambiguous` never reach the comparison. Two qualifying
    Paseo workspaces produce a `workspace-created`/`checkout-branch` correction
    instead of the canonical `workspace-ambiguous` stop that retains
    candidates and chooses none.
  - A failed or malformed `paseo workspace ls --json` records
    `workspaceFactsError` but continues with an empty workspace list, allowing
    the same synthetic creation correction from unavailable facts.
  - The checkpoint fallback hard-codes `refs/remotes/origin/<branch>` instead
    of resolving the qualified publication destination and verifying the
    published tip.
  - No delivered preflight case covers two matching workspaces, unavailable or
    malformed inventory, or a qualified published branch whose configured
    remote is not `origin`.
  The gate still stops mutation in these states; no path was found that turns
  the defect into permission to mutate.
- **Consequence:** placement recovery can be misreported as "create a
  workspace" when the facts are ambiguous or unavailable, conflicting with the
  accepted rule to preserve ambiguous state, and the second implementation
  contradicts the accepted "established through the shared admission placement
  comparison" requirement and the reviewed no-drift design.
- **Disposition:** `accept`; blocking now. Response class: local
  implementation correction; the reviewed design already requires the shared
  rules, so no plan change is needed.
- **Route:** the same Change Execute correction batch. Affected surfaces:
  factor the smallest read-only placement observation and identity logic into
  `.openspec-kit/lib/paseo-workspace-admission.mjs` and consume it from both
  the admission entry point and `openspec-preflight.mjs`; preserve ambiguity
  and unavailable or malformed inventory as facts that prevent a synthetic
  placement correction; resolve the qualified published tip through the shared
  publication-destination rule; add focused regression cases for the missing
  states.
- **Preserved meaning:** the gate still proves the recomputed admitted
  placement rather than that admission ran; the Local refusal, probe contract,
  fail-safe polarity, and all non-goals are unchanged. If execution finds the
  correction requires changing planned design meaning, it must stop and route
  through Change Update -> Plan Review.

## Other assessments with no correction

- **Automated Evidence 1-4 independently reproduced:** focused
  `governed-publication-policy` 30/30; focused `openspec-preflight` 34/34;
  `governed-publication-policy` + `distribution-boundary` +
  `documentation-target-review` 33/33; fast tier 39/39; integration tier
  111/111. The managed `AGENTS.md` block matches its canonical template
  byte-for-byte.
- **Archive applicability:** all 13 accepted scenarios of the modified
  `governed-work` requirement remain present verbatim; the three added
  scenarios are new; both `ADDED` requirements have no accepted counterpart.
  Strict validation agrees.
- **`skip_specs`:** absent and correct, because accepted governed behavior
  changes and schema-reported deltas exist.
- **Documentation:** the delivered guidance surfaces named by the
  Documentation Plan are present and mutually coherent about the probe, Local
  refusal, tripwire, no-persisted-record boundary, and native-route exemption.
  No separate documentation defect was found.
- **Task ledger:** the CLI reports 14/14 tasks complete; CR-1 shows that task
  6.1's completion is unsupported by its recorded evidence until the real
  journey is performed.
- **Roadmap:** standalone change; `no roadmap change`. The standalone
  disclosure and the untouched active roadmap item remain valid.

## Minimum-sufficiency reconciliation

- **Baseline:** one Local refusal decision, one fail-safe probe, one gate at
  the existing preflight boundary, guidance updates, and proof through the
  existing test groups plus one real journey.
- **Material difference:** the delivered gate duplicated placement
  observation (CR-2), and the real journey was replaced by direct component
  invocation (CR-1). The correction removes the duplicate implementation and
  restores the planned observation. No subsystem, registry, controller,
  session store, or new persistent state is added.
- **Authority:** this review found no already-qualified execution authority for
  a post-review correction run, so the owner must invoke Change Execute.

## Acceptance status

Acceptance readiness is withheld. Human Acceptance 1 remains undecided and
must not be requested until both corrections return through Change Execute and
this originating Change Review. No acceptance is inferred.

## External-advisory source preservation decision

The normal owning records retain the packet's material conclusions, exact
evidence, reproduced consequences, discovered boundaries, limitations, and
recheck conditions. A separate copy of the full packet would add no useful
reconstructability and is not retained. The packet locator is the
owner-supplied inbound External Governed Work Packet bound to checkpoint
`18c4601a77a65f468d628a80287fcfc172640b4e` for this change; it is not
independently locatable outside this record. The owner-facing Stage 2
assessment was rewritten through the same-context rewrite before presentation;
reconciliation is not reproduced in the durable records.

## Change Review bounded return: CR-1 and CR-2 resolved

- **Preflight:** automatic return from correction checkpoint
  `7aa8dfccb5ceb71683228c0d72201749829140cf` (predecessor review record
  `35732212`; original delivery `18c4601a`). The governed branch, Paseo
  workspace, OpenSpec root, and clean tree matched. The probe reported
  `paseo-active`, live admission returned `admitted-here`, and the kit
  preflight returned `ready`. Coverage is `bounded`; Stage 1 is
  context-integrated in the presiding context with no isolated reviewer.
- **CR-1 resolved:** "Automated Evidence 5 (correction)" records a real
  Paseo-hosted initiation. A host-supplied Paseo agent in the disposable Local
  checkout was stopped by the bootstrap gate before the scaffold (`exit 1`,
  `paseo_placement_missing`, placement `workspace-created`/`branch-off`, Local
  on `main`, `SCAFFOLD_ABSENT`); a second host-supplied agent in the
  Paseo-owned `change/journey-demo` workspace was admitted (`exit 0`,
  `admitted-here`, `checkpointSource: local-branch`, `currentOwned: true`) and
  created the scaffold there while Local stayed clean. Cleanup archived both
  workspaces and deleted the disposable project. Supported within the tested
  conditions: one host, Paseo CLI/daemon `0.8.0`, the pre-scaffold and admitted
  boundaries.
- **CR-2 resolved:** the gate and the canonical admission entry point now
  consume one shared read-only observation and rule set (`inspectGitCheckout`,
  `matchGovernedWorkspaces`, `paseoWorkspaceIssues`,
  `resolvePublishedChangeCheckpoint`). Ambiguous matching workspaces stop with
  `workspace-ambiguous`, unavailable or malformed inventory stops with
  `workspace-facts-unavailable`, and the qualified published tip resolves from
  the configured publishing remote rather than `origin`. Four focused
  regression cases cover those states. No mutation-permission defect remains.
- **Newly exposed defects:** none found in the corrected surfaces. The
  correction changes one shared module, the two bin consumers, one test file,
  and the evidence record; it adds no persistent state, registry, controller,
  or roadmap effect.
- **Validation and evidence reuse:** focused `governed-publication-policy`
  30/30, focused `openspec-preflight` 38/38, combined focused 33/33, fast tier
  39/39, integration tier 115/115. Strict OpenSpec validation passes; the
  managed `AGENTS.md` block still matches its template; the three delta
  operations still preserve all 13 accepted `governed-work` scenarios. Prior
  unaffected documentation, distribution, and accepted-spec evidence remains
  applicable.
- **Stage 2:** CR-1 and CR-2 are resolved; the delivery is stable and
  acceptance-ready. Human Acceptance 1 remains the only gate and is now
  presented. No acceptance is inferred.
- **Roadmap:** `no roadmap change`; the standalone relationship is unchanged.

## Owner-directed Windows admission and handoff findings

These items entered after execution through owner-supplied native-Windows observations. The owner directed that all accepted corrections remain in this change, selected manual handoff for Codex and Pi on every platform, authorized Change Update through Plan Review, and required a stop before execution.

### WIN-1 — Host-supplied Paseo launcher is ignored

- **Evidence:** the hosted session exported a valid host-specific `PASEO_CLI` pointing to the standard Paseo command shim, while the adapter searched only `PATH` and invoked literal `paseo`.
- **Disposition:** `accept`; blocking plan correction. Prefer validated `PASEO_CLI`, fall back to `PATH` only when absent, and use the selected launcher consistently. Do not hard-code installation directories.

### WIN-2 — Change inspection runs before workspace placement

- **Evidence:** with `--change`, admission invoked `openspec status` from Local before creating the destination, where the change correctly did not exist.
- **Disposition:** `accept`; blocking plan correction. Qualify and verify placement first; inspect change-relative OpenSpec state only in the destination.

### WIN-3 — Published established branches require out-of-band local-ref setup

- **Evidence:** the exact published checkpoint was available, but admission blocked until a same-named local branch ref was manually established.
- **Disposition:** `accept`; blocking plan correction. Permit exact local-ref establishment from the qualified same-named published checkpoint as part of reconstruction, never from the default branch.

### WIN-4 — Degraded daemon status is reported as provider absence

- **Evidence:** `paseo status --json` intermittently reported a running daemon whose detail request failed and omitted Pi, even while a Paseo-hosted Pi agent was running.
- **Disposition:** `accept`; blocking diagnostic correction. Preserve the degraded-status fact and fail closed as unavailable evidence, not definitive provider incompatibility. A single bounded retry is allowed.

### WIN-5 — Automatic continuation is not a safe session transfer

- **Evidence:** session `01a0bb31-de25-7942-9800-2c735e6cf60f` created and verified the worktree but could not rebind its live Pi context; automatic continuation began only after owner prompting.
- **Disposition:** `accept`; replace automatic transfer with a verified manual fresh-session handoff for both Codex and Pi on every platform.

### WIN-6 — Automatic launch selected an unsupported model

- **Evidence:** replacement session `01a0bb92-c3ef-7705-ad7e-bad96597ff37` selected `openai-codex/gpt-5.3-codex-spark` and failed; session `01a0bb93-5960-728c-8a19-3859864b48eb` succeeded only after explicit `gpt-5.6-sol` selection.
- **Disposition:** `accept` as evidence against automatic launch. The remedy is removal of OSGK-managed provider/model/reasoning selection, not new model-preservation machinery.

### WIN-7 — The predecessor remained active to monitor its replacement

- **Evidence:** after launching the successful replacement, the predecessor invoked `paseo wait` and remained open alongside it.
- **Disposition:** `accept`; OSGK returns control after the manual handoff and performs no replacement monitoring or supervision. Ambiguous active agents block continuation.

### Correction route

Response class: plan correction. Affected surfaces are the proposal, design, `governed-work` and `openspec-runtime-integration` deltas, tasks, evidence plan, and this record. The correction preserves the Local-mutation refusal, accepted one-branch lineage, native provider mutation semantics, fail-safe gate, and standalone roadmap relationship. No implementation, execution, acceptance, completion, archive, merge, or publication is authorized.

## Automatic bounded review of Windows/manual-handoff correction `a4170418`

- **Entry and baseline:** automatic Change Review return from Change Execute; bounded correction relative to reviewed checkpoint `71d362da556d70d35831555b414c3d4faf4e2163`. Delivery checkpoint `a4170418578b97b33467871c0bcd3ac37693fcc7` was clean and local. Paseo admission remained expressly waived for this run.
- **Stage 1 mode:** context-integrated, because this is a bounded correction return. OpenSpec reports `all_done`, 25/25 tasks. Strict validation, `git diff --check`, focused admission tests (31/31), focused Windows preflight cases (11/11), and documentation/distribution checks (3/3) passed.

### CR-3 — Failed status commands bypass the required bounded retry and structured diagnostic

- **Verification:** `liveInput()` calls `json('paseo', ['status', '--json'])` without `allowFailure`. A nonzero daemon/status response throws immediately, so the second query and `statusEvidence` blocker only apply to an exit-zero response whose `note` matches one English regular expression.
- **Consequence:** task 8.4 and the reviewed degraded-status requirement are not delivered for failed status commands; the original process diagnostic is not returned in the admission result.
- **Disposition:** blocking implementation correction; no plan or roadmap change. Return to Change Execute under the already approved scope, add a bounded status-query helper that preserves exit status/stdout/stderr, retries once for failed or incomplete detail evidence, and add focused cases for both nonzero and incomplete responses.

### CR-4 — Post-placement OpenSpec inspection was removed rather than sequenced after verification

- **Verification:** `liveInput()` assigns `const openspec = null`, and `applyDecision()` verifies Git identity then returns the handoff without running change-relative OpenSpec inspection. The handoff requires the future session to rerun preflight, but task 8.2 and the reviewed requirement say destination creation/verification precedes the inspection, not that the admission operation omits it.
- **Consequence:** the handoff can be produced without proving that the named change is inspectable from the verified destination, and task 8.2 is incorrectly marked complete.
- **Disposition:** blocking implementation correction; no plan or roadmap change. Return to Change Execute, perform the inspection against the verified destination after workspace creation/recovery and Git verification, preserve its structured result in the handoff/effect, and add a regression proving no Local inspection occurs first.

### CR-5 — Task 10.1 claims broader regression coverage than delivered

- **Verification:** the correction adds direct launcher tests and adapts existing manual-handoff expectations, but no focused test exercises degraded-status retry, admission-command published-only local-ref establishment, post-placement OpenSpec inspection, or the apply-path assertion that no agent command is issued. The evidence record only reports aggregate passing counts.
- **Consequence:** completion and evidence overstate the delivered proof for the most failure-prone new paths.
- **Disposition:** blocking test/evidence correction in the same Change Execute batch. Restore task 10.1 to incomplete until those cases pass and update evidence with case-level results.

- **Acceptance:** not opened. Human Acceptance remains unperformed. The correction batch is implementation/test-only and stays within the reviewed plan; `no roadmap change`.

## Bounded correction return `0aa3cd02`

- **Preflight:** automatic, context-integrated bounded return; worktree clean at `0aa3cd0220e91172b57032e5b4c01b930ce6aa9c`. OpenSpec remains `all_done` (25/25), strict validation passes, and `git diff --check` is clean.
- **CR-3:** resolved. `queryPaseoStatus` performs at most two attempts for nonzero, malformed, or incomplete-detail status and preserves status/stdout/stderr/detail in the structured blocker. Focused failed-then-recovered and persistently incomplete cases pass.
- **CR-4:** resolved. The apply path verifies destination workspace and exact clean Git identity before invoking change-relative `openspec status` with `cwd` set to that workspace; the structured result accompanies the manual handoff.
- **CR-5:** resolved. Focused admission coverage now passes 33/33 and directly checks retry diagnostics, inspection ordering/location, and absence of replacement-provider launch in the apply path. Existing published-branch and native Windows preflight coverage remains passing.
- **Stage 2:** no further material finding. Delivery conforms to the reviewed correction plan. `no roadmap change`.
- **Acceptance:** implementation is review-ready, but Human Acceptance remains a separate owner decision and was not inferred. Completion, archive, merge, and publication remain unauthorized.

## Owner challenge and external troubleshooting route

- **Owner feedback:** the owner does not accept the prior characterization of the live Windows result as a Paseo Windows daemon bug and directed preservation of all evidence plus owner-operated external Change Review troubleshooting.
- **Stage 2 correction:** accepted. The prior causal characterization exceeded the evidence. The cause is now `unresolved`; observations distinguish established facts from hypotheses.
- **External assignment:** inspect reviewed delivery and the native-Windows evidence; challenge both OSGK and Paseo assumptions; develop competing hypotheses covering status parsing, timeout behavior, Desktop/daemon topology, process/environment differences, provider discovery, registered-workspace load, Git/GitHub polling, shell invocation, and Linux/Windows configuration; propose safe discriminating tests in priority order; identify which tests require local execution or owner authorization; and state whether any delivered OSGK behavior should change.
- **Authority:** external work is read-only advice. The presiding Change Review retains local verification, Stage 2 disposition, acceptance, correction routing, and every mutation. Human Acceptance remains blocked.
- **Publication waiver:** Paseo admission was waived only for these review records, their checkpoint, and one safe publication for the external handoff. Admission is not treated as passed.
