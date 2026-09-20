# Delivery evidence

Records what was actually run and observed for
`prevent-paseo-change-mutation-in-the-local-checkout` at execution. Independent
review and Human Acceptance are not recorded here; they remain future evidence.

## Environment

- Workspace: `/home/ubuntu/.paseo/worktrees/2zzjpg1o/prevent-paseo-change-mutation-in-the-local-1`
  on `change/prevent-paseo-change-mutation-in-the-local-checkout`.
- Reviewed plan base: `cf3f7b581b94a25375be5faa3cf2aa86216494be`
  (`update: apply Plan Review corrections to the Paseo Local mutation plan`).
- Runtime: OpenSpec `1.8.0`; Paseo CLI and daemon `0.8.0`; Pi.
- Admission before mutation: `node .openspec-kit/bin/paseo-workspace-admission.mjs --live --client ios --client-version 0.8.0 --provider pi --provider-model deepseek/deepseek-v4.1-flash --change prevent-paseo-change-mutation-in-the-local-checkout --phase execution --intent change-mutation` returned `{"outcome":"admitted-here","route":"paseo","issues":[],"warnings":[]}`.

## Automated Evidence 1: Local change mutation is refused

- **Command:** `node --test tests/governed-publication-policy.test.mjs`
- **Added cases:** `Paseo admission refuses the current matching Local change
  mutation and corrects placement`; the probe cases described under Evidence 2.
- **Result:** 30 tests passed, 0 failed. The refusal case proves the current
  matching Local workspace never returns an admitting outcome: with an
  available established branch and checkpoint it returns
  `workspace-created`/`checkout-branch` with reason
  `local-checkout-mutation-refused`; with exactly one other qualified
  Paseo-owned workspace it returns `replacement-started` bound to that
  workspace id and reusable agent; with no qualified workspace and no
  available checkpoint it returns `blocked` with issue
  `local-checkout-mutation-refused`.

## Automated Evidence 2: the applicability probe is fail-safe

- **Commands:** `node --test tests/governed-publication-policy.test.mjs`;
  `node .openspec-kit/bin/paseo-workspace-admission.mjs --probe`.
- **Result:** the probe cases passed. Observed outcomes: no evidence and no
  executable → `not-paseo`; `PASEO_AGENT_ID` present with no resolvable
  executable → `paseo-present-unusable`; `PASEO_AGENT_CWD` differing from the
  working directory → `paseo-present-unusable`; consistent evidence with a
  resolvable executable → `paseo-active`. The command-level case proved both
  invocations exited `0` and left the temporary directory empty. The probe
  reports the observed fields (`agentIdPresent`, `agentCwdPresent`, `agentId`,
  `agentCwd`, `processCwd`, `agentCwdMatchesProcessCwd`), the executable, and
  the reason for the outcome.

## Automated Evidence 3: ordinary preflight stops and continues correctly

- **Command:** `node --test tests/openspec-preflight.test.mjs`
- **Added cases:** admitted placement continues and reports the probe; Local
  checkout stops with the exact correction; unavailable qualified checkpoint
  preserves state; mismatched checkpoint stops; Local bootstrap stops before
  the scaffold; qualified-workspace bootstrap continues; `not-paseo`
  continues; present-but-unusable evidence stops.
- **Result:** 34 tests passed, 0 failed, with all 26 pre-existing cases
  unchanged and passing. The suite is hermetic: it clears the ambient
  `PASEO_AGENT_ID` and `PASEO_AGENT_CWD` and supplies Paseo evidence only where
  a case needs it. Failure details are `code: paseo_placement_missing` with the
  probe, placement, and observed identity facts.

## Automated Evidence 4: guidance and existing suites hold

- **Commands:**
  - `node --test tests/governed-publication-policy.test.mjs tests/distribution-boundary.test.mjs tests/documentation-target-review.test.mjs`
  - `node --test tests/openspec-preflight.test.mjs`
  - `./osgk-test` (fast tier)
  - `./osgk-test --integration`
  - `npx openspec validate prevent-paseo-change-mutation-in-the-local-checkout --strict`
  - `git diff --check`
- **Result:** the focused suites passed (33 tests); the fast tier passed
  (39 tests); strict validation passed; `git diff --check` reported no
  whitespace errors. The managed block in root `AGENTS.md` matches the
  canonical `.openspec-kit/templates/agents-block.md` byte-for-byte between
  its markers, so `distribution-boundary` and `documentation-target-review`
  pass. Before the `execute:` checkpoint the integration tier passed 111 of
  112 cases; the only failure was `osgk-release-bundle`
  `release-source-dirty`, which is expected while the delivery is uncommitted.
  After the clean `execute:` checkpoint the fast tier passed 39 of 39 and the
  integration tier passed 111 of 111, including the release bundle.

### Materially revised durable targets

| Target | Rewrite result |
| --- | --- |
| `AGENTS.md` and `.openspec-kit/templates/agents-block.md` Paseo bullet | Materially simplified: replaced the “when Paseo is the active outer harness” condition with an unconditional probe-then-admit step and named ordinary preflight as the tripwire. Preserved the native-route exemption and the harness-standard link. |
| `.openspec-kit/standards/harness-workspaces.md` | Newly written plain-language subsections for the Local refusal, the probe contract, and the admitted-placement gate. Preserved the fail-safe polarity, the `not-paseo` continue, the `paseo-present-unusable` stop, the no-persisted-record boundary, and the one-host limitation. |
| `.openspec-kit/docs/governed-git-lineage.md` | Simplified the placement paragraph and added the probe and stopped-run report around the existing `--live` reference. Preserved the command, identifiers, and result semantics. |
| `.openspec-kit/docs/openspec-integration.md` | Added the preflight reference statement and the canonical-owner link. Preserved the existing admission-boundary text. |
| `docs/testing.md` | Extended the `openspec-preflight` row with the Paseo applicability and admitted-placement concern, the new apparatus, and the reconsideration condition. |

## Automated Evidence 5: one real Paseo-hosted initiation

- **Bounded disposable project:** `/tmp/osgk-paseo-observation` (temporary Git
  repository on `main` with the current Kit payload copied in), registered as
  Paseo project `prj_954e5e191f08fe3a`.
- **Commands and observations:**
  - `openspec init --tools none --no-animation` — created a healthy OpenSpec
    root in the disposable project.
  - `paseo project create /tmp/osgk-paseo-observation --json` — returned the
    project identity.
  - `paseo workspace create --isolation worktree --project prj_954e5e191f08fe3a --mode branch-off --new-branch change/observation-x --base main --worktree-slug observation-x --title "OSGK Paseo observation" --json`
    — returned workspace `wks_5992989fbc474fc8` at
    `/home/ubuntu/.paseo/worktrees/1z6bkq37/observation-x`.
  - Pre-scaffold Local stop:
    from `/tmp/osgk-paseo-observation` with
    `PASEO_AGENT_ID=obs-agent-0001` and
    `PASEO_AGENT_CWD=/tmp/osgk-paseo-observation`,
    `node .openspec-kit/bin/openspec-preflight.mjs --change observation-x --bootstrap --schema spec-driven`
    exited `1` with `paseo_placement_missing`. The probe reported
    `paseo-active`; the placement reported `replacement-started` with
    `workspaceId: wks_5992989fbc474fc8`,
    `cwd: /home/ubuntu/.paseo/worktrees/1z6bkq37/observation-x`, and reason
    `local-checkout-mutation-refused`; `observed.localCheckout` was `true`; the
    qualified checkpoint was
    `d1990157a370f6ecce5b1b06cfed81b9729aaa95`.
  - Qualified-workspace continue: from the workspace with
    `PASEO_AGENT_CWD` equal to the workspace path, the same command exited `0`
    with `status: ready`, probe `paseo-active`,
    placement `admitted-here`, `observed.localCheckout: false`, and
    `currentOwned: true`.
  - **Local result:** `/tmp/osgk-paseo-observation` stayed on `main`, clean, and
    contained no `openspec/changes/observation-x` scaffold. The change branch
    `change/observation-x` lived only in the Paseo-owned workspace at
    `d1990157a370f6ecce5b1b06cfed81b9729aaa95`.
- **Cleanup:** `paseo workspace archive wks_5992989fbc474fc8 --json` returned
  `status: archived`; `paseo project delete prj_954e5e191f08fe3a --json`
  removed the project; the temporary directories were deleted.
- **Correction:** the component-level observation above is retained as
  integration evidence, but its Automated Evidence 5 claim is superseded by
  the real Paseo-hosted initiation recorded under "Automated Evidence 5
  (correction)" below.

## Limitations

- The probe fields were observed on one Linux Paseo-hosted Pi session at CLI
  `0.8.0`. The disposable observation uses the real Paseo workspace inventory
  and Git facts, but it sets the Paseo environment for the preflight process
  rather than launching a provider agent inside the workspace. The supported
  journey still needs the future Human Acceptance run.
- The gate proves the admitted placement, not that the canonical admission
  command ran. No admission record is persisted, by the approved boundary.
- Human Acceptance 1 is not performed here; it remains future evidence.

## Change Review Stage 1 return: independent verification and two findings

- **Entry:** Human entry from the owner-supplied External Governed Work
  Packet containing owner-operated external Stage 1 work, bound to delivery
  checkpoint `18c4601a…`. Local Preflight, verification, and Stage 2 remain
  with the presiding review; no isolated reviewer was dispatched. Review
  findings and dispositions are in `findings.md`.
- **Preflight and placement:** the probe reported `paseo-active`; live
  admission (`--phase review --intent change-mutation`) returned
  `admitted-here`; the kit compatibility preflight returned `ready` with a
  healthy Doctor; `status` reports `all_done`, 14/14 tasks; `show
  --deltas-only` reports `ADDED governed-work` 5, `MODIFIED governed-work` 16,
  `ADDED openspec-runtime-integration` 9; strict validation passed; `git diff
  --check` is clean.
- **Archive applicability:** all 13 accepted `governed-work` scenarios of the
  modified requirement remain present verbatim; the 3 added scenarios are new;
  both `ADDED` requirements have no accepted counterpart. No removal or rename
  is needed.
- **Reproduced evidence:** `node --test
  tests/governed-publication-policy.test.mjs` 30/30; `node --test
  tests/openspec-preflight.test.mjs` 34/34; combined `governed-publication-policy`
  + `distribution-boundary` + `documentation-target-review` 33/33;
  `./osgk-test` 39/39; `./osgk-test --integration` 111/111. The managed block
  in `AGENTS.md` is byte-identical to
  `.openspec-kit/templates/agents-block.md` between its markers.
- **Automated Evidence 5:** inconclusive for the specified claim; the real
  Paseo-hosted Change Initiate was not performed (`CR-1` in `findings.md`).
  The recorded observation only invokes the preflight component directly with
  manually supplied Paseo environment fields.
- **CR-2 verification:** the preflight placement observation is a second
  implementation that drops ambiguity and unavailable-inventory semantics and
  assumes an `origin` remote; details and route are in `findings.md`.
- **Acceptance:** withheld; Human Acceptance 1 remains undecided and is not
  requested at this checkpoint.
- **Limitations:** the probe fields remain a one-host observation; the
  delivery checkpoint is published and immutable; the real journey remains to
  be performed on the corrected delivery.

## Change Execute correction return: CR-1 and CR-2

Both review findings were corrected in one batch against the reviewed plan.
No protected meaning changed and no plan correction was required.

- **CR-2 resolved — one shared placement observation.** The preflight gate no
  longer keeps a parallel implementation. `.openspec-kit/lib/paseo-workspace-admission.mjs`
  now exports `inspectGitCheckout`, `matchGovernedWorkspaces`,
  `paseoWorkspaceIssues`, `resolvePublishingRemote`, and
  `resolvePublishedChangeCheckpoint`; the admission entry point
  (`.openspec-kit/bin/paseo-workspace-admission.mjs`) and the gate
  (`.openspec-kit/bin/openspec-preflight.mjs`) both consume them.
  `matchGovernedWorkspaces` preserves `matchCount`, `ambiguous`, and
  divergence, and `paseoWorkspaceIssues` is the one
  ambiguity/divergence/nesting classifier used by both the canonical decision
  and the gate. The gate now:
  - stops on more than one matching Paseo workspace with a
    `workspace-ambiguous` preserving blocker instead of suggesting a new
    workspace;
  - stops when `paseo workspace ls` fails or returns malformed data with a
    `workspace-facts-unavailable` blocker instead of treating it as zero
    workspaces;
  - resolves the qualified checkpoint from the local branch tip or the
    configured publishing destination's remote-tracking ref instead of
    assuming `origin`.
- **CR-2 regression coverage.** `tests/openspec-preflight.test.mjs` gained four
  cases: duplicate matching workspaces stop ambiguous with no operation;
  unavailable inventory stops with `workspace-facts-unavailable`; malformed
  inventory does the same; and a branch published only to a non-`origin`
  remote (`upstream`) resolves the checkpoint with
  `checkpointSource: published` and reports the `checkout-branch` correction.
- **CR-1 resolved.** "Automated Evidence 5 (correction)" below records the
  real Paseo-hosted journey.
- **Validation:** focused `governed-publication-policy` 30/30; focused
  `openspec-preflight` 38/38; combined focused 33/33; strict OpenSpec
  validation passes; `git diff --check` clean. The integration tier passed
  114/115 before the checkpoint, with the only failure the expected
  `release-source-dirty` in `osgk-release-bundle`. After the clean `execute:`
  correction checkpoint, the fast tier passed 39/39 and the integration tier
  passed 115/115.
- **Evidence reuse and invalidation.** The correction changes the gate's
  placement observation and its tests. The prior preflight cases and the
  canonical decision tests were re-run unchanged and pass; archive
  applicability, documentation, and the accepted specifications are
  unaffected.
- **Placement during the correction run.** The probe reported `paseo-active`
  and the kit preflight reported `ready` / `admitted-here`. The canonical live
  admission returned `blocked` / `repository-dirty` from the run's own
  uncommitted implementation, which is the approved evidence-basis boundary:
  the gate consumes the recomputed placement rather than requiring a fresh
  admission run.

## Automated Evidence 5 (correction): one real Paseo-hosted initiation

This ran against the corrected kit payload — the same payload the `execute:`
correction checkpoint records. Two genuine Paseo-hosted Pi agents were
launched with `paseo run` inside a bounded disposable project registered as
Paseo project `prj_0e4f6b17a3f89f81`. Each agent's Paseo environment came from
the host; no `PASEO_AGENT_ID` or `PASEO_AGENT_CWD` value was set for a
subprocess.

- **Disposable Local:** `/tmp/osgk-paseo-journey-1789790319` on `main` at
  `8e38cf173061cc31675d10b06f2876305834e274`, with the kit payload copied in
  and `openspec init` completed. Paseo Local workspace
  `wks_0fa3915e7967331d`.
- **Journey A — unplaced Local attempt** (agent
  `85ec571d-8beb-460f-b18b-aab90c467855`): the Paseo-hosted agent ran the
  Change Initiate bootstrap gate from the Local checkout:
  `node .openspec-kit/bin/openspec-preflight.mjs --change journey-demo --bootstrap --schema spec-driven`.
  It exited `1` with `code: paseo_placement_missing`, probe `paseo-active`
  (`agentId` = the agent, `agentCwd` = process cwd), `observed.localCheckout:
  true`, `currentOwned: false`, `checkpoint: null`, branch `main` at
  `8e38cf17…`, and placement
  `{"outcome":"workspace-created","operation":"branch-off","reason":"local-checkout-mutation-refused"}`.
  The follow-up check reported `SCAFFOLD_ABSENT`; the tree stayed clean and
  `openspec/changes/journey-demo` was never created.
- **Journey B — admitted workspace continue** (agent
  `49b4ff57-c056-45be-9166-25c87a2a2e9b`): Paseo workspace
  `wks_d90fa4916c78605a` was created at
  `/home/ubuntu/.paseo/worktrees/2ti21rjq/journey-demo` with
  `--mode branch-off --new-branch change/journey-demo --base main`. The agent
  ran the same bootstrap gate from that workspace and exited `0` with
  `status: ready`, probe `paseo-active` (`agentId` = the agent, `agentCwd` =
  process cwd at the workspace), `checkpoint:
  8e38cf173061cc31675d10b06f2876305834e274`, `checkpointSource:
  local-branch`, `observed.localCheckout: false`, `currentOwned: true`, and
  placement `{"outcome":"admitted-here"}`. `openspec new change journey-demo
  --schema spec-driven` then created the scaffold in that workspace.
- **Git verification:** the disposable Local stayed on `main` at `8e38cf17…`,
  clean, with no `openspec/changes/journey-demo`; the workspace held branch
  `change/journey-demo` at `8e38cf17…` with the scaffold present;
  `git worktree list` showed exactly the Local checkout and the one
  `change/journey-demo` worktree.
- **Cleanup:** both agents were deleted; both workspaces returned
  `{"status":"archived"}`; `paseo project delete prj_0e4f6b17a3f89f81`
  returned `{"removedWorkspaceIds":[]}`; the Paseo worktree directory and the
  disposable Local directory were removed. `paseo project ls` and
  `paseo workspace ls` no longer list the journey project.
- **Limitations:** one host and one Paseo CLI/daemon `0.8.0`. The journey
  exercises the pre-scaffold bootstrap boundary and the admitted continue, not
  a full change plan. Human Acceptance 1 remains the owner-observed journey.

## Change Review bounded return: independent verification

- **Checkpoint:** `7aa8dfccb5ceb71683228c0d72201749829140cf`, bounded review
  against the reviewed plan `cf3f7b58…` and the original delivery `18c4601a…`.
  The probe reported `paseo-active`; live admission returned `admitted-here`;
  the kit preflight returned `ready`; the tree is clean.
- **Affected proof rerun:** focused `governed-publication-policy` 30/30;
  focused `openspec-preflight` 38/38; combined focused 33/33; fast tier 39/39;
  integration tier 115/115. Strict OpenSpec validation passes; `git diff
  --check` clean; the managed `AGENTS.md` block matches its template.
- **Findings:** CR-1 and CR-2 are resolved; no new defect was found. Archive
  applicability and the accepted `governed-work` scenario set are unchanged.
- **Acceptance:** open. Human Acceptance 1 remains undecided and is now
  presented; no acceptance is inferred.

## Native Windows plan-correction observations

- **Host and session:** native Windows; current producer session remained rooted in repository Local. The owner explicitly waived canonical Paseo admission for this plan-update-and-review sequence only. Admission is recorded as `waived`, not passed; execution and acceptance are not covered.
- **OpenSpec runtime:** `.openspec-kit/bin/openspec-preflight.mjs` resolved `C:\Users\pbimillard1\.local\node.js\openspec.cmd` at exact version `1.8.0`. Its combined result stopped only at the waived Paseo placement contract because `PASEO_AGENT_CWD` named Local while the correction worktree was different.
- **Launcher observation:** the host exported `PASEO_CLI=C:\Users\pbimillard1\AppData\Local\Programs\Paseo\resources\bin\paseo.cmd`; direct invocation reported CLI and daemon `0.8.0`. Literal `paseo` was initially unresolvable on inherited `PATH`.
- **Sequencing observation:** canonical admission with `--change` attempted `openspec status` from Local before workspace creation. Omitting `--change` reached placement assessment, demonstrating that the premature change-relative inspection was the blocking difference.
- **Lineage observation:** the same-named remote branch resolved exactly to `0d8297b94219904d348cacbd52737cdaf90dcb0c`; admission reported the published checkpoint but blocked until the same-named local ref was established at that exact object.
- **Daemon observation:** repeated `paseo status --json` calls alternated between complete provider inventory including Pi and degraded results stating that the daemon detail request to `127.0.0.1:6767` failed; degraded results omitted Pi despite active Paseo-hosted Pi sessions.
- **Transfer observation:** session `01a0bb31-de25-7942-9800-2c735e6cf60f` created the destination worktree but did not and could not rebind itself. Automatic replacement `01a0bb92-c3ef-7705-ad7e-bad96597ff37` selected unsupported `gpt-5.3-codex-spark` and errored. Explicit retry `01a0bb93-5960-728c-8a19-3859864b48eb` used `gpt-5.6-sol` successfully, while the predecessor remained active and attempted to monitor it.
- **Correction worktree:** `C:\Users\pbimillard1\Dev\openspec-governance-kit-worktrees\prevent-paseo-change-mutation-in-the-local-checkout`, branch `change/prevent-paseo-change-mutation-in-the-local-checkout`, starting checkpoint `0d8297b94219904d348cacbd52737cdaf90dcb0c`; repository Local remained clean on `main` at `3931912765bce07a2e81e6aac1f61decaffd491f`.
- **Limitation:** these observations establish planning defects and correction requirements. They are not post-fix Automated Evidence 6 and do not complete tasks 5.4, 6.3, or 10.2.

## Native Windows execution correction at reviewed checkpoint `71d362da`

- **Authority and placement:** execution used the owner's explicit Paseo-admission waiver. Admission is recorded as waived, not passed. All mutations occurred in `C:\Users\pbimillard1\Dev\openspec-governance-kit-worktrees\prevent-paseo-change-mutation-in-the-local-checkout`; repository Local remained clean on `main`.
- **Provenance:** source HEAD before mutation was `71d362da556d70d35831555b414c3d4faf4e2163`. OpenSpec resolved to `C:\Users\pbimillard1\.local\node.js\openspec.cmd` version `1.8.0`; validated `PASEO_CLI` reported `0.8.0`. Final pre-checkpoint payload hashes were `734a0866e303d34bc5b6b9056c3e712f0adf368e` (library), `0ed82369664a2de85e8d81bc33b2023eb8cb75d8` (admission command), and `b34a96f889ce44b54272e7dc5b833035f742281d` (preflight).
- **Implemented result:** the launcher prefers validated `PASEO_CLI`; all admission/preflight Paseo calls use the resolved launcher; daemon-detail degradation receives one retry and then a structured stop; published-only reconstruction uses the qualified same-named remote-tracking checkpoint; change-relative OpenSpec inspection is deferred to the verified continuation; workspace reuse/creation returns a manual Codex/Pi handoff and never launches, resumes, waits for, or monitors a replacement agent. Multiple destination agents block.
- **Native Windows tests:** `node --test tests/governed-publication-policy.test.mjs` passed 31/31. The Paseo-focused OpenSpec preflight selection passed 11/11 through native Windows `.cmd` launchers. `distribution-boundary` plus `documentation-target-review` passed 3/3. Strict OpenSpec validation passed and `git diff --check` was clean.
- **Manual-handoff observation:** fixture journeys verified workspace id/path, branch, checkpoint, and cleanliness before producing the handoff; the effect records `replacementAgentStarted: false` and continuation requirements to rerun admission and applicable preflight. No provider launch or monitoring command is issued.
- **Limitations:** this correction did not claim canonical Paseo admission because it was expressly waived. The Windows journey is hermetic integration evidence around the real native launchers and Git worktrees; Human Acceptance remains unperformed.

## Change Execute correction for CR-3 through CR-5

- Nonzero and incomplete Paseo status responses now pass through one shared bounded two-attempt query. The result preserves attempt count, status, stdout, stderr, and parsed detail and blocks when still unavailable.
- After workspace recovery/creation and exact clean Git verification, the admission command runs `openspec status --change <name> --json` with the verified workspace as `cwd` and includes that structured result in the effect before returning the manual handoff. No change-relative OpenSpec inspection runs from Local first.
- Focused native-Windows admission tests passed 33/33, including new failed/incomplete-status retry and apply-order/no-provider-launch cases. Strict validation passed and `git diff --check` was clean.

## Native Windows live acceptance investigation — unresolved status-detail failure

- **Authority and boundary:** the owner authorized daemon restart and later waived Paseo admission solely for recording this investigation, checkpointing it, and one safe publication for owner-operated external Change Review. Admission is `waived`, not passed. The waiver grants no implementation, acceptance, completion, merge, or other publication authority.
- **Versions and launcher:** validated `PASEO_CLI=C:\Users\pbimillard1\AppData\Local\Programs\Paseo\resources\bin\paseo.cmd`; CLI, Desktop-managed daemon, and reported daemon version were all `0.8.0`. This rules out an observed CLI/daemon version mismatch but does not identify the failure cause.
- **Initial live result:** canonical admission from clean repository Local on `main`, using the corrected admission script at reviewed checkpoint `e931d288981cb8d9501891cbee25a70107639f14`, detected `paseo-active`, retried status exactly once, and returned `blocked` with `paseo-status-unavailable`. Both exit-zero status responses contained `note: Local daemon PID is running but daemon detail request to 127.0.0.1:6767 failed`. No workspace or replacement agent was created.
- **Restart observations:** the first Desktop/daemon restart changed the reported Desktop PID from `44252` to `48428`; a later explicit daemon stop/start changed it to `55220`. Repeated status calls after both restarts retained the same detail-failure note. These PIDs and the Desktop/child topology are observations, not proof of a stale process or root cause.
- **Connectivity and daemon log:** Windows reported port `127.0.0.1:6767` listening with established connections, owned after the later restart by process `26700`. The daemon log showed successful loopback connection and hello traffic and recorded a `daemon.get_status.request` as `ws_slow_request` with `durationMs: 1557`. The CLI nevertheless returned the detail-failure note. This timing correlation is not proof that a timeout caused the failure.
- **Other log evidence:** the daemon also logged slow checkout-status operations and malformed GitHub GraphQL requests from its workspace Git service (`gh: Expected NAME, actual: (none)`), including polling for this repository and other registered projects. No evidence establishes whether those errors contribute to status-detail failure.
- **Linux contrast:** the earlier Linux journey on Paseo CLI/daemon `0.8.0` received complete status/provider evidence and proceeded. The host difference, Desktop management, workload, process topology, provider discovery, request timing, and other configuration remain competing hypotheses; no causal explanation has been proved.
- **Corrected conclusion:** the earlier statement that this is a Paseo Windows daemon bug is withdrawn as unsupported. The only established result is a reproducible native-Windows status-detail failure in this environment that correctly triggers OSGK's degraded-evidence stop and prevents completing the real manual-handoff journey.
- **Acceptance consequence:** Human Acceptance remains blocked and undecided. A read-only external Change Review is requested to troubleshoot credible causes, identify discriminating tests, and recommend safe remedies without presuming either an OSGK defect or a Paseo defect.

## External Change Review return and Stage 2 evidence at `3d80d4e6`

- **Source:** owner-supplied External Governed Work Packet for Change Review Stage 1, bound to repository `Domestic0641/openspec-governance-kit`, target `prevent-paseo-change-mutation-in-the-local-checkout`, and exact checkpoint `3d80d4e6a9c1b6fa8c9b2b248ccb38a4d9e1db87`. It names predecessor `e931d288981cb8d9501891cbee25a70107639f14` and correctly limits external work to read-only troubleshooting and assessment.
- **Local checkpoint qualification:** the existing target worktree is `C:\Users\pbimillard1\Dev\openspec-governance-kit-worktrees\prevent-paseo-change-mutation-in-the-local-checkout`, on branch `change/prevent-paseo-change-mutation-in-the-local-checkout`, clean at `3d80d4e6…`; the same checkpoint is the exact remote topic tip observed locally. The repository Local checkout remains separate.
- **OpenSpec read-only diagnostics:** globally resolved OpenSpec `1.8.0`; `status --change ... --json` reports `isPlanningComplete: true` with proposal, two delta specifications, design, and tasks at their expected paths. `instructions apply --change ... --json` reports `all_done`, 25/25 tasks.
- **Admission result and waiver:** the required preflight resolved OpenSpec `1.8.0` but stopped with `paseo_placement_missing` because the active Paseo session's `PASEO_AGENT_CWD` names repository Local while the process targeted the separate change worktree. The owner then explicitly waived Paseo workspace admission only for this Stage 2 findings/evidence update and local review checkpoint. Admission is `waived`, not passed. The waiver grants no planning mutation, execution, acceptance, completion, archive, merge, or publication authority.
- **Protected-meaning verification:** direct inspection confirms `proposal.md` compatibility and confirmed boundaries, plus `design.md` Non-Goals, state that archive semantics are unchanged. This conflicts with the owner's new default-retention Direction and establishes the plan-correction route recorded in `findings.md`.
- **W-1 evidence status:** the packet's full-path source inspection is accepted as applicable external Stage 1 evidence. Local Stage 2 confirms that the alleged result would contradict the already-reviewed requirement that degraded status is unavailable evidence rather than definitive provider absence. Focused delivery verification remains required after correction.
- **Windows causal status:** the observed approximately 1,557 ms daemon request and Paseo `0.8.0`'s 1,500 ms deadline support timeout as the leading hypothesis. No Windows command was run for this return, and no causal conclusion is promoted beyond the packet's stated confidence and limitations.
- **Evidence reuse:** admission, launcher, placement, manual-handoff, Linux, Windows, and degraded-status evidence whose code basis and assumptions remain unchanged is preserved. Retention-policy claims, prior acceptance readiness, immediate Human Acceptance timing, and completion readiness are superseded.
- **Acceptance:** not ready and not requested. Change Update and bounded Plan Review must stabilize the corrected retention plan before separately authorized execution and corrected Change Review. No acceptance, completion, OpenSpec archive, Paseo archive, cleanup, merge, push, or publication is inferred.
