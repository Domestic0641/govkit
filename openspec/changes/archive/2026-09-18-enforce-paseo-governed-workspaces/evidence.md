# Execution Evidence

## Automated Evidence 1: admission and overlap precondition

Status: `blocked before shared-surface mutation`.

At execution entry on 2026-09-16, the selected repository and workspace were
clean and unambiguous:

- repository: `/home/ubuntu/Dev/openspec-governance-kit`;
- branch: `change/enforce-paseo-governed-workspaces`;
- checkpoint: `b62fdd04bf1482c5311d91325b172c8613118c80`;
- Paseo project: `prj_dab0df66682f507d`;
- Paseo workspace: `wks_972868e2da6029f9`; and
- worktree: `/home/ubuntu/.paseo/worktrees/2zzjpg1o/enforce-paseo-governed-workspaces`.

The active `confirm-governed-frame` change still overlaps this change's
Governance, Operations, lifecycle-skill, documentation, test, and distribution
surfaces. Its published checkpoint is
`44fc2c819db8fef517b4a4f4925c198042450489`, and its canonical worktree also
contains uncommitted work. Because that work changes the shared action and
qualification architecture, its final semantic effect is not stable enough to
reconcile. No shared surface was edited.

Commands used for this observation included `git rev-parse`, `git status
--porcelain=v1 --untracked-files=all`, `git worktree list --porcelain`, `paseo
project ls --json`, `paseo workspace ls --json`, and a bounded comparison of
the exact `confirm-governed-frame` checkpoint with its base.

Limitation: this result proves only entry placement and the present overlap
stop. It does not satisfy the planned admission-helper behavior or Automated
Evidence 1.

## Paseo compatibility smoke observation

Status: `inconclusive; no candidate compatibility tuple`.

The reviewed no-retry observation stopped at its identity prerequisite before
workspace creation, provider launch, Desktop interaction, archive, or history
checks. `paseo --version` and `paseo status --json` reported:

- CLI version: `0.8.0`;
- daemon version: `0.6.1`;
- daemon/server identity: `srv_Qh7297QbTPy5`;
- Desktop management: `false`;
- Desktop version or build identity: absent;
- Codex provider: available, version absent; and
- Pi provider: available, version absent.

The stable plan requires a complete CLI/daemon/Desktop identity before any
candidate tuple can be established. Command availability and a reachable
daemon do not satisfy that requirement. Under task 2.1's no-retry rule, the
missing Desktop identity ends this observation unchanged. No disposable
project, workspace, provider session, archive operation, supported tuple,
minimum version, or compatibility range was created or claimed.

Recovery requires Plan Review Stage 2 to assess the failed planned observation
and route any authorized plan correction through Change Update before
execution resumes.

## Plan Review verification

OpenSpec compatibility preflight remained healthy at exact version `1.8.0`,
Status and Apply selected the same repository-local `spec-driven` change, and
strict validation passed after the evidence stop. Apply reported 1 of 29 tasks
complete. Review established no stable-plan return because the complete Paseo
identity remains unavailable and the overlapping lineage remains active and
dirty.

## Runtime repair and client identity

After explicit owner authorization, the supported Paseo restart replaced the
running daemon without changing repository state. Fresh status reported CLI
`0.8.0`, daemon `0.8.0`, a reachable relay, and the existing workspaces
preserved. The owner supplied iOS app version `0.8.0` and directed that the
first compatibility test use iOS. No stateful smoke interaction has yet run;
these facts qualify only the corrected observation's requested tuple.

## iOS-first correction validation

The corrected plan retains eight delta operations and every previously
accepted scenario in its four modified requirements. Strict validation passes.
The first requested compatibility tuple is now CLI `0.8.0`, daemon `0.8.0`,
and iOS `0.8.0`; the record makes no Desktop compatibility claim. This is plan
validation only, not evidence that the stateful iOS observation passed.

## iOS 0.8.0 compatibility smoke result

Status: `supported within tested conditions; exact candidate tuple`.

The one authorized no-retry observation used:

- CLI `0.8.0`;
- daemon `0.8.0`, server `srv_Qh7297QbTPy5`;
- owner-reported iOS app `0.8.0`;
- disposable project `prj_8fecaf2b0a7b52e7`;
- workspace `wks_d77167598cb92634`;
- agent `6182331c-cd25-4b27-bddc-845eccf00170`;
- branch `change/ios-compat-smoke`; and
- base and observed HEAD `3699098d27390aa1a2fde5b78b0fd5b50c7e4860`.

Paseo created one managed worktree at
`/home/ubuntu/.paseo/worktrees/0lqf13fk/ios-compat-smoke` and started Codex
there. The owner-supplied iOS screenshot showed the named workspace and agent,
the exact worktree, branch, full HEAD, and clean state. It also showed the
owner message `Confirm iOS interaction` and the agent's acknowledgement that
the message arrived through the Paseo client without changing files or Git
state. A fresh daemon inspection independently reported the same agent working
directory, idle state, and no pending permission; direct Git inspection
reported the same branch, HEAD, and clean worktree.

After the interaction, `paseo workspace archive --json
wks_d77167598cb92634` returned `status: archived` at
`2026-09-16T02:44:42.633Z`. The workspace disappeared from the active
workspace list, its managed worktree path was released, and the agent remained
listed by `paseo ls --all --global --json` as closed history. The disposable
source repository remained on `main` at the original base.

This observation establishes only the exact CLI `0.8.0` / daemon `0.8.0` /
iOS `0.8.0` candidate under the tested Codex, relay, repository, and owner
interaction conditions. It does not certify Desktop, Pi, general version
ranges, implementation correctness, or final support; the remaining planned
journeys must pass before the tuple becomes supported.

## Automated Evidence 1: admission inventory

Status: `passed`.

`node --test tests/governed-publication-policy.test.mjs` passes the existing
family with added admission cases for native bypass, exact reuse, replacement,
existing-branch creation, read-only remote use, Local mutation refusal,
missing lineage, duplicate, dirty, divergent, occupied, unsupported tuple,
missing capability, and command-only rebinding states. Each blocked result
contains a stable reason code, observed value, and exact recovery action. The
command-runner fixture verifies the machine-readable
`osgk-paseo-workspace-admission/v1` boundary.

A live invocation against this change reported OpenSpec change identity,
exact Git branch and checkpoint, shared repository identity, one matching
Paseo project and workspace, both available providers, CLI and daemon `0.8.0`,
iOS `0.8.0`, publication state, and current occupancy. It returned `blocked`
only for the expected development-tree dirt. No registry or persistent
admission state was created. `docs/testing.md` remains accurate because the
existing family's purpose and trigger do not change.

## Automated Evidence 2: new-change ordering

Status: `passed`.

The lifecycle planner fixture proves that Paseo initiation selects
`branch-off` from the supplied published default or trusted prerequisite,
retains the deterministic `change/<name>` branch, and orders provider startup,
scaffold creation, and ordinary preflight after workspace creation. Native
admission bypass remains unchanged, blocked admission stops, and the lifecycle
skills prohibit creating the scaffold in Local or duplicating established
lineage.

## Automated Evidence 3: established-change reuse

Status: `passed`.

Focused admission cases distinguish exact current reuse, wrong-place
replacement, and reconstruction of one absent workspace with
`checkout-branch`. Dirty, divergent, occupied, ambiguous, or missing-lineage
states stop with structured recovery instead of branching from the default
branch.

## Automated Evidence 4: provider placement

Status: `passed`.

The operation planner exercises both `codex` and `pi` replacement placement and
requires verification of actual working directory, branch, checkpoint, and the
old process stopping target work. The shared adapter explicitly rejects shell
`cd`, `git -C`, and process-directory rebinding as proof of placement.

## Automated Evidence 5: review isolation

Status: `passed`.

The internal Stage 1 fixture snapshots worktree, Paseo-workspace, and branch
inventories, selects the checkout-free `none` operation, and verifies the
resource snapshot remains byte-for-byte unchanged. Plan Review and Change
Review retain external publication checks only for a genuinely remote route.

## Automated Evidence 6: guarded retirement

Status: `passed`.

The archive fixture varies every integration, publication, cleanliness,
recovery, occupancy, shared-reference, terminal, service, lock, and
Git-operation guard. Any failed guard retains the exact workspace; a passing
result requests host-owned archive and verifies inactive state, worktree
release, and retained history without treating history as authority. Local
mutation refusal is covered by admission. The earlier bounded iOS observation
independently showed Paseo archive releasing its managed worktree while
retaining closed agent history.

## Improvement packet integrity

Both adopted source packets remain at their dated archive paths with their
original evidence and dispositions linking intact adoption to this change.
`enforce-change-origins-and-preserve-workspaces-on-cleanup` remains an active
bug packet; its predecessor-scope account continues to carry the residual
cross-platform, linked-worktree, cleanup, and recovery concerns not absorbed by
this change.

## Installed Paseo conformance journeys

Status: `passed for CLI 0.8.0 / daemon 0.8.0 / iOS 0.8.0`.

The bounded repository `/tmp/osgk-paseo-conformance-0e5d7c37` was configured
from checkpoint `0e5d7c37ef75cde7c18c6209fd48351b3d5388b3` using the exact
distributable roots. Its clean `main` checkpoint was
`a9478b925d8358ce975acf19182058519637f37f`, Paseo project was
`prj_66a63e2d7fafa530`, and the source repository remained unchanged.

For Codex, Paseo created workspace `wks_53bce799ca237968` and worktree
`/home/ubuntu/.paseo/worktrees/3v9yg66y/codex-conformance` on
`change/codex-conformance` at the fixture checkpoint. Agent
`0c2c4d9c-943b-4291-bfc5-552287bee22f` reported the exact clean identity, was
opened and used normally from iOS, and received `Confirm Codex iOS
interaction`. The presiding process performed no delivery work in the
destination. Paseo archive then removed the workspace from the active list,
released its owned worktree, and retained the agent as closed history.

For Pi, Paseo created workspace `wks_688ef40f83490ad9` and worktree
`/home/ubuntu/.paseo/worktrees/3v9yg66y/pi-conformance` on
`change/pi-conformance` at the same clean checkpoint. The first agent,
`be42e6f2-8971-4b17-a39d-2341266dc64c`, preserved a provider-default failure:
Paseo selected `openai-codex/gpt-5.3-codex-spark`, which the ChatGPT account
did not support. `paseo provider models --json pi` advertised
`openai-codex/gpt-5.6-sol`; the bounded corrected run used that exact model.
Agent `1ca4bf7c-9a30-42eb-8b2b-54bc1a0cf847` then reported the exact clean
identity and received `Confirm Pi iOS interaction` through the visible iOS
destination. Archive removed the workspace from the active list, released its
worktree, and retained both the failed and successful Pi agents as closed
history. This finite correction qualifies provider placement with an explicit
available model; it does not claim that Pi's installed default model works.

The exact CLI/daemon/iOS `0.8.0`/`0.8.0`/`0.8.0` tuple is therefore supported
for the tested Codex and explicit-model Pi paths, workspace creation and reuse,
owner interaction, archive, worktree release, and retained history. Desktop,
other clients, version ranges, and Pi default-model selection remain outside
that claim.

Prepared Human Acceptance prompts, not yet requested or accepted:

- **Human Acceptance 1:** From iOS, does the Codex destination clearly show the
  intended governed workspace, branch, checkpoint, and normal interaction,
  without requiring you to reconstruct or manually redirect the session?
- **Human Acceptance 2:** From iOS, does the explicit-model Pi destination
  clearly show the intended governed workspace, branch, checkpoint, and normal
  interaction, with the failed default-model attempt truthfully visible?
- **Human Acceptance 3:** After archive, are both worktrees absent from active
  resources while their closed agent histories remain understandable without
  implying lifecycle authority?

## Automated Evidence 7: distribution integrity

Status: `passed`.

The documentation-link and distribution-boundary tests resolve the canonical
harness admission owner, verify every distributable lifecycle skill is present
once, and preserve the directory-based payload declaration. The managed-block
and updater tests verify exact generated-copy replacement, installed-copy
recognition, managed-byte hashes, and executable-mode preservation. Direct mode
inspection reports `775` for both
`.openspec-kit/bin/paseo-workspace-admission.mjs` and `osgk`.
`generate-governance-qualification.mjs --check` reports no generated drift,
and the OpenSpec preflight admits only exact `@fission-ai/openspec@1.8.0`.

## Final automated validation

Status: `passed` at plan-review checkpoint
`34d9a7e384db8ebd021e9c3786027151712b12db`.

- `node --test tests/documentation-target-review.test.mjs
  tests/distribution-boundary.test.mjs
  tests/governed-publication-policy.test.mjs`: 20 passed, 0 failed.
- `node --test tests/*.test.mjs`: 124 passed, 0 failed.
- `openspec validate enforce-paseo-governed-workspaces --strict --json`: one
  valid change, zero issues.
- `node .openspec-kit/bin/openspec-preflight.mjs --change
  enforce-paseo-governed-workspaces`: ready with exact OpenSpec `1.8.0`, healthy
  Doctor, matching repository identity, and all change-dependent checks passed.
- `node .openspec-kit/bin/generate-governance-qualification.mjs --check`,
  `node scripts/test-inventory.mjs`, `git diff --check origin/main...HEAD`, and
  final worktree inspection pass.
- A high-confidence added-line scan found no AWS access-key identifiers,
  GitHub credential tokens, private-key headers, or assigned secret/password/
  token values in the delivery diff. No dedicated secret scanner is installed;
  the bounded pattern scan is the recorded limitation.

Automated Evidence 1-7 are all satisfied. Human Acceptance 1-3 remain prepared
and unrequested; automated and journey success does not infer acceptance.

## Change Review evidence disposition

Status: `Automated Evidence 1-6 inconclusive for live enforcement; Automated
Evidence 7 remains supported within tested conditions`.

Isolated Stage 1 directly inspected checkpoint
`798722cf093209345432b21eacb63496b6de22e1` and found that the live command
asserts several safety facts and produces operation labels without executing
or verifying Paseo effects. The existing synthetic fixtures remain valid for
the pure decision boundary, and the iOS journeys remain valid observations of
manually orchestrated installed behavior. Neither source proves that the
delivered command enforces those effects. The earlier `passed` labels for
Automated Evidence 1-6 are therefore superseded for acceptance readiness until
remediation adds live-effect fixtures and postcondition checks.

The isolated reviewer ran the focused test family (17 passed), strict OpenSpec
validation, `git diff --check`, and test-inventory validation. HEAD and
cleanliness were unchanged, and no reviewer resource was created. The reviewer
did not rerun the full suite or external journeys; that limitation does not
alter their recorded results, but acceptance remains blocked by the directly
observed implementation gap.

## Change Review remediation evidence

Status: `Automated Evidence 1-6 requalified within tested conditions`.

The live command now inventories every active Paseo workspace relative to the
repository and expected branch/checkpoint, inspects each checkout with Git,
excludes only the exact current agent from occupancy, derives capability and
provider/session qualification from the exact compatibility contract, and
qualifies an available Pi provider without a universal model allowlist (the
later model-identity correction below supersedes the model gate). The contract
now includes agent opening and identity
reporting. Initiation, existing-branch reconstruction, provider startup, and
archive use one supported effect runner; the command re-inventories and verifies
the resulting workspace, agent, branch, checkpoint, cleanliness, inactive
state, worktree release, and history as applicable.

Focused fixtures verify exact branch-off and checkout-branch arguments,
explicit-model Pi startup ordering, archive invocation, provider rejection,
and the existing decision/guard matrix. Two real command-driven observations
used project `prj_66a63e2d7fafa530` at fixture checkpoint
`a9478b925d8358ce975acf19182058519637f37f`:

- initiation created workspace `wks_6d62075b86fcbf1e`, branch
  `change/command-conformance`, and Codex agent
  `5da70d81-d59d-4148-9e2e-db6e0dfcfce5`; the command verified the exact clean
  destination, and its archive path later verified inactive state, worktree
  release, and retained history;
- existing-branch reconstruction selected `checkout-branch`, created workspace
  `wks_4a114dfd8f38243e`, started agent
  `f6f5f8c3-50f7-4ebc-be71-0ce96ed291e8`, verified the same exact clean branch
  and checkpoint, and then verified archive postconditions.

Both temporary agents were closed through Paseo before workspace archive. The
fixture source remained clean on `main`. These observations add direct evidence
for the delivered command effects; the earlier iOS interactions remain the
separate evidence for visible client transitions and normal owner use.

## Model-identity correction evidence

Status: `Automated Evidence 4 requalified within tested conditions; affected Pi
claims corrected`.

- The owner directed removing model identity from Paseo workspace admission.
  Admission now qualifies the selected Codex or Pi provider/session and the
  required capabilities; it keeps no universal model allowlist and blocks a
  specific model only on model-specific incompatible evidence.
- `.openspec-kit/lib/paseo-workspace-admission.mjs` drops `pi.model` from the
  compatibility baseline and no longer folds model equality into capability
  qualification; `--provider-model` remains an optional launch and
  exact-agent-selection input. `.openspec-kit/standards/harness-workspaces.md`
  and `.openspec-kit/docs/governed-git-lineage.md` state the provider/session
  and model-specific-evidence rule.
- The focused `governed-publication-policy` family passes 27/27 with replaced
  fixtures: an available Pi provider whose model differs from the tested
  journey qualifies and admits; an unavailable provider still blocks with
  `unsupported-provider-contract`; recorded `compatibilityEvidence` still
  blocks with `known-incompatible-paseo-contract`.
- Preserved tested-journey evidence: the installed default
  `openai-codex/gpt-5.3-codex-spark` failed on the ChatGPT account and the
  explicit `openai-codex/gpt-5.6-sol` fallback worked for the bounded Pi
  journey. These remain bounded journey facts, not a general claim about other
  models.
- Automated Evidence 1-3 and 5-7 are unaffected. Human Acceptance 2 keeps its
  journey and drops only the "explicit model required" reading. No acceptance
  is inferred.

## Change Execute completion: comparison rollback and identity observation

Status: `implemented and observed within tested conditions`.

- **Comparison rollback:** `inspectGovernedComparison` and the
  `unverified-comparison-base` admission block were removed from
  `.openspec-kit/lib/paseo-workspace-admission.mjs`; `--comparison-base`, the
  comparison inventory fields, and the post-operation comparison
  re-verification were removed from
  `.openspec-kit/bin/paseo-workspace-admission.mjs`. The harness and Operations
  standards now carry the accepted remote-aware publication rule, the lineage
  guide's "How OSGK defines the change" section and `--comparison-base` example
  were removed, `docs/testing.md` dropped the comparison clauses, and the
  three pane-specific fixtures were replaced. Automated Evidence 8 and the CR-4
  comparison records above are superseded and their claims withdrawn.
- **Creation/provider separation:** `executePaseoOperation` supports a
  `launch: false` phase so creation runs alone. The command now creates the
  workspace, verifies its branch, checkpoint, and cleanliness, and only then
  starts the provider; missing-workspace reconstruction follows the same order.
  The create request carries no first-agent naming context, prompt, or
  `nameContext`.
- **Canonical identity rule:** `.openspec-kit/standards/harness-workspaces.md`
  and `.openspec-kit/docs/governed-git-lineage.md` now state that OSGK supplies
  the governed branch/workspace identity, creation omits first-agent naming
  context, identity is verified before provider launch, and Paseo hosts rather
  than renames OSGK-managed work.
- **Focused fixtures:** the `governed-publication-policy` family passes 25/25
  and proves command ordering, absent naming input, provider/session capability
  qualification, and the retained admission/archive matrix. The full
  repository suite passes 132/132.
- **Bounded installed-Paseo observation (task 8.6):** On disposable project
  `prj_96e47721e4cf93e3` at base checkpoint
  `a200fadace8d9cbfa233cb74542e6e6b5eb760bc`, the helper created workspace
  `wks_b5193161e962dceb` with `branch-off`. The returned workspace kept the
  exact OSGK-supplied name `change/paseo-naming-observation`, its worktree
  branch and checkpoint matched the qualified base, and it was clean; the
  provider then started there as agent
  `559e8601-1a70-4016-9194-5a8e751880d3` (`codex/gpt-5.6-sol`). The daemon log
  shows the normal `Creating agent ... (codex)` and `Starting Codex app-server
  turn` events and no branch/workspace automatic naming or structured-generation
  event for that identity. The agent, workspace, and project were removed
  through Paseo, the worktree was released, and the temporary repository was
  removed. Observed CLI and daemon `0.8.0` with a `cli` client identity, which
  produces only the recorded client-compatibility warning.

## Change Review verification

Status: `acceptance readiness restored after bounded re-review of the external
Stage 1 corrections`.

Automatic, context-integrated bounded review of the execution result
`5907bb70...`, now published as `a19d42a1...` (identical code; the successor
carries these records), against trusted base `cd251616...` confirmed OpenSpec
`1.8.0` complete-plan and complete-ledger status with zero incomplete units,
strict validation, 132/132 repository tests, a clean `git diff --check`, and
live admission `admitted-here`. The model-identity correction,
comparison-machinery rollback, and naming/identity protection conform to the
stable reviewed plan. Automated Evidence 1-7 remain supported within their
recorded conditions; Automated Evidence 8 and the CR-4 comparison records are
`superseded` and withdrawn; Automated Evidence 4 is requalified for
capability-based provider qualification.

An owner-returned External Governed Work Packet for Change Review Stage 1 was
consumed at published checkpoint `a19d42a1`. Its ER-1 through ER-5 findings were
accepted as bounded corrections (ER-6 declined as mandatory); the dispositions,
route, and source-preservation result are in `findings.md`. Acceptance
readiness is withdrawn for the affected reconstruction, capability-claim, and
portability surfaces until they are corrected and re-reviewed. Human Acceptance
1-3 remain undecided and are requested below.

## External Stage 1 correction delivery evidence

Status: `ER-1, ER-2, ER-3, and ER-5 delivered; ER-6 deterministic subset
delivered`.

- `--base` is required only for `branch-off`; `checkout-branch` relies on the
  exact established branch/checkpoint already qualified by admission (ER-1).
- Capability qualification records `declared-baseline+provider-availability`,
  and the harness standard states the declared-baseline basis rather than an
  independent runtime probe (ER-2).
- Repository-root detection uses a platform-aware basename check, nested-
  workspace detection uses path-relative containment, and the command runner
  uses shell launch on Windows for the `.cmd` shim; `resolveRepositoryRoot` and
  `isNestedPath` carry POSIX and Windows fixtures (ER-3). The Linux/Windows
  real journey matrix remains the active
  `enforce-change-origins-and-preserve-workspaces-on-cleanup` packet's work.
- A create operation never launches a provider: `paseoOperationCommands` emits
  a provider command only for `start-provider`/`resume-provider`, and the
  retained fixture proves a create emits exactly one command (ER-5).
- `verifyCreatedWorkspace` blocks a wrong branch, wrong checkpoint, or dirty
  worktree before provider launch, with a focused fixture (ER-6 deterministic
  subset).
- The focused `governed-publication-policy` family passes 27/27; the full
  repository suite passes 134/134; strict validation and the exact-version
- The focused `governed-publication-policy` family passes 27/27; the full
  repository suite passes 134/134; strict validation and the exact-version
  preflight pass.

## External-correction live observation (current corrected code)

Status: `observed; current corrected code`.

On disposable project `prj_b7a6decf05132818` at base checkpoint
`d6d1527651c5ccb7f13ee59b192035d86e56e96e`, the corrected
`.openspec-kit/bin/paseo-workspace-admission.mjs` created workspace
`wks_9c5fca3fc28ba034` with `branch-off`. It then verified creation before
launch: the branch was exactly `change/paseo-er-observation`, the checkpoint
equaled the qualified base, and the worktree was clean. Only then did it start
the provider as agent `db72f79a-251b-40e3-b6d8-9e77d8f9afa2`
(`codex/gpt-5.6-sol`) in that workspace. The workspace and agent kept the exact
OSGK-supplied name, and the daemon log shows only the normal create/agent events
and no `BranchName` or other automatic naming or structured-generation event.
The agent was deleted, the workspace archived, the worktree released, the
project deleted, and the temporary repository removed. Observed CLI and daemon
`0.8.0` with a `cli` client identity, which produces only the recorded
client-compatibility warning. This refreshes the task 8.6 observation on the
corrected code.

## Pi-through-Paseo live observation (current corrected code)

Status: `observed; current corrected code`.

On disposable project `prj_cc79ffadc86debb9`, the corrected helper was run for
an established branch `change/paseo-pi-observation` at checkpoint
`f2931e37d23396eba2187e2d9d1e009fb5e33dc5` with no `--base`. Admission returned
`workspace-created` / `checkout-branch`, proving the ER-1 fix live, and provider
qualification reported `pi` / `openrouter/deepseek/deepseek-v4.1-flash` as
supported, proving the removed model allowlist live. The helper created
workspace `wks_08471f73a117e29b` via `checkout-branch`, verified the branch was
exactly `change/paseo-pi-observation`, the checkpoint equaled the established
tip, and the worktree was clean, and only then started the provider as agent
`35554cbd-e8a2-44bd-97ee-6d11a5413e3b`
(`pi/openrouter/deepseek/deepseek-v4.1-flash`) in that workspace. The workspace
and agent kept the exact OSGK-supplied name, and no automatic naming or
structured-generation event was recorded. The agent was deleted, the workspace
archived, the worktree released, the project deleted, and the temporary
repository removed.

## Human Acceptance packet

No item below is accepted by preparation or earlier conformance interaction.

### Human Acceptance 1: Codex through Paseo

- **Evidence:** iOS displayed the Codex destination workspace, exact worktree,
  `change/codex-conformance`, checkpoint
  `a9478b925d8358ce975acf19182058519637f37f`, clean state, and a normal owner
  message/response. The remediated command separately created and verified a
  Codex branch-off destination and its archive postconditions.
- **Owner-observed on the corrected code (2026-09-18):** A live demonstration
  created by the delivered helper - project
  `osgk-governed-visible-demo-1789772842`, workspace
  `wks_aba7a0add008e294` on `change/governed-visible-demo`, and session
  `3fcd69c1-4b3c-4aa1-92d7-210453b5fc46` (`codex/gpt-5.6-sol`) - was confirmed
  by the owner as a new workspace and running session in their Paseo client.
  Earlier live runs used disposable projects and were removed within seconds,
  so they proved only the daemon-side mechanism; this persistent run is the
  owner-facing observation. The demonstration resources were then archived and
  removed.
- **Decision requested:** Confirm whether this is an understandable automatic
  transition to the intended governed Codex workspace without manual Git or
  directory reconstruction.
- **Expected result:** Accept only if the destination identity and interaction
  were clear and the old process did no target delivery work.
- **Safe alternatives:** Reject with the observed mismatch, request a bounded
  correction, or defer acceptance while leaving the change uncompleted.

### Human Acceptance 2: Pi through Paseo

- **Evidence:** The failed installed default-model attempt remains visible. The
  corrected iOS destination used explicit `openai-codex/gpt-5.6-sol`, displayed
  the exact Pi worktree, `change/pi-conformance`, fixture checkpoint, and clean
  state, and received a normal owner message. Admission qualifies the available
  Pi provider/session and required capabilities without a model allowlist and
  passes a supplied model to startup; it blocks a specific model only on
  model-specific incompatible evidence.
- **Decision requested:** Confirm whether the explicit-model Pi transition is
  understandable and behaves as the intended governed workspace experience.
- **Expected result:** Accept only if the successful destination is clear and
  the preserved default-model failure does not misrepresent support.
- **Safe alternatives:** Reject Pi support, request a bounded correction, or
  defer acceptance while leaving the change uncompleted.

### Human Acceptance 3: completion and history

- **Evidence:** The Codex, Pi, initiation-command, and reconstruction-command
  workspaces all left the active list after supported archive; their Paseo-owned
  worktrees were absent, and their agents remained as closed history. The
  remediated archive boundary additionally verifies all three postconditions.
- **Decision requested:** Confirm whether cleanup and retained history are
  understandable and whether history is clearly evidence rather than current
  lifecycle authority.
- **Expected result:** Accept only if active resources are gone, useful history
  remains, and no archived record appears to authorize further work.
- **Safe alternatives:** Reject with the retained or missing resource, request
  a bounded correction, or defer acceptance while retaining the governed
  change and its recovery records.

## Owner acceptance

On 2026-09-18 the owner recorded explicit Human Acceptance for this change:
"I approve ha for this current change." Human Acceptance 1 (Codex through
Paseo), Human Acceptance 2 (Pi through Paseo), and Human Acceptance 3
(completion and history) are therefore accepted. The owner directly observed
the Codex destination workspace and running session in the live demonstration
(workspace `wks_aba7a0add008e294`, session `3fcd69c1-4b3c-4aa1-92d7-210453b5fc46`);
the Pi and completion/history labels are accepted on the recorded evidence the
owner reviewed. This record supplies the completion input; it invents no
result the owner did not give.

## Completion

- **Accepted checkpoint A:** `a695ea9f...` (the reviewed, accepted delivery).
- **Target T:** `main` at `origin/main` = `55380a863b84deaf49575ead698fb85b9ace8a4c`,
  which advanced 13 commits past the reviewed base `cd251616...` with two
  completed, unrelated changes. A dry-run merge reported no conflicts.
- **Archive transaction:** `openspec archive enforce-paseo-governed-workspaces
  --json --yes` succeeded and archived the change as
  `openspec/changes/archive/2026-09-18-enforce-paseo-governed-workspaces`, with
  `specsUpdated: true` (4 added, 4 modified, 0 removed, 0 renamed). The active
  change path no longer exists.
- **Link rewrites:** the archived change's three `../../../improvements/...`
  links were rewritten to `../../../../improvements/...`, and the two adopted
  improvement dispositions now point at the archived `proposal.md`.
  Documentation-target and distribution-boundary checks pass.
- **Roadmap:** standalone change; no roadmap effect.
- **Checkpoint C:** this `complete:` commit, the authorized descendant of A.
- **Integration M and cleanup:** recorded in the delivery record after the
  merge and remote reconciliation.

## Final Change Review verification

The remediation full suite passed 126 tests with zero failures. After the
resume-path correction, the affected `governed-publication-policy` family
passed 19 tests with zero failures; prior unrelated suite results remain
applicable because that correction changed only provider reuse planning and its
focused fixtures. At clean checkpoint
`80657305b607cf66e2c9ed194f1ea59462cb3768`, live admission from the canonical
workspace reported `dirty: false`, `occupiedByOtherChange: false`, and
`admitted-here` with no issue. Strict OpenSpec validation remains valid.

Automated Evidence 1-7 are supported within their recorded tested conditions.
Human Acceptance 1-3 remain undecided.

## External Stage 1 admission-defect evidence

The owner supplied a read-only external Change Review Stage 1 packet inspected
at published checkpoint `07720a45822562fc78301cf3694d2e6431d5903c`. Local
Preflight confirmed that exact clean `HEAD`, its immediate parent
`80657305b607cf66e2c9ed194f1ea59462cb3768`, branch
`change/enforce-paseo-governed-workspaces`, and the canonical Paseo workspace.
Live admission at the same checkpoint reported `admitted-here`, one matching
workspace, the expected branch and checkpoint, no dirt, and no conflicting
occupant. The iOS identity remains caller-supplied qualification input.

Direct source inspection confirmed the three accepted claims:

- live inventory defines `checkpointAvailable` from successful resolution of
  the established branch, without comparing that resolved tip with the
  required checkpoint, and the decision permits `checkout-branch` from that
  fact;
- the decision unconditionally records `local-change-mutation-refused` for
  `localCheckout && changeMutation`, and the focused suite asserts that result;
  and
- the post-effect lookup selects an agent by destination cwd and provider,
  rather than the exact identity selected or returned by the operation.

These observations contradict acceptance readiness for the Local automatic
placement, exact established-checkpoint qualification, and wrong-place
replacement/resume claims. They do not invalidate the prior 126/126 full-suite
result, 19/19 focused result, strict validation, archive journey, explicit Pi
model qualification, or Codex/Pi interaction observations outside the affected
compositions. Those results remain supported within their recorded tested
conditions. The affected live-path claims are superseded pending correction.

The correction evidence boundary is: focused admission/effect tests; the live
Local-to-workspace transition; established-branch correct, wrong, and missing
checkpoint behavior with zero blocked-case Paseo effects; and one real
wrong-place replacement/resume journey through the helper. Broader validation
is repeated only where the correction changes a shared assumption. Human
Acceptance 1-3 remain undecided and closed pending the correction return.

## Admission correction delivery evidence

Status: `Automated Evidence 1-7 requalified within tested conditions`; the
temporary occupancy prerequisite is `waived`, not passed.

- The focused `governed-publication-policy` family passed 23/23. It covers
  agent-count non-enforcement; Local initiation and existing-workspace
  transition; exact established-checkpoint eligibility including published
  wrong-tip rejection; exact returned/resumed agent selection; provider
  effects; archive guards; and retained Git/worktree safeguards.
- The complete executable inventory passed 130/130. Distribution-boundary,
  managed-copy, documentation-link, release-bundle, updater, exact-version,
  archive, Pi adapter, and all other inventoried groups passed with zero
  failures.
- Strict OpenSpec validation, exact-version OpenSpec 1.8.0 preflight,
  `git diff --check`, executable inventory, and bounded source inspection
  passed. The corrected task ledger reports all 29 units complete.
- A real wrong-place observation used disposable Paseo project
  `prj_b794ab62cd695c74`, workspace `wks_ccdff4ae455f4fc3`, branch
  `change/admission-correction-journey`, and checkpoint
  `a3c7447abaafa26de9eb4ad24dcab9b4c6b088d0`. The helper selected
  `replacement-started` with `resume-provider`, resumed exact agent
  `27393c23-2bb6-491c-ab6f-f6b2430830ad`, and verified that same agent,
  workspace, branch, checkpoint, provider, and clean destination while
  preserving old caller identity `wrong-place-caller`.
- The disposable agent and workspace were archived through Paseo, the project
  registration was deleted, both active inventories were empty for their exact
  IDs, and the temporary clone was moved to trash. No fixture resource remains
  active.
- Live entry to this delivery initially reported two idle agents as
  `workspace-occupied`. The owner explicitly waived that repository-required
  prerequisite for this target and result. The delivered helper removes that
  admission condition; the waiver is not evidence that concurrent target work
  was absent.

CR-1, CR-2, CR-3, N-1, and the owner-directed occupancy-policy correction are
supported within these recorded conditions. Automated Evidence 2 and 5 remain
supported by unaffected prior evidence; Automated Evidence 6 retains its
separate completion cleanup meaning. Human Acceptance 1-3 remain undecided.

## Final admission-correction Change Review verification

- **Automated Evidence 1:** Supported within tested conditions. Live and pure
  admission use exact branch/checkpoint identity and do not use agent counts or
  statuses as an admission condition.
- **Automated Evidence 2:** Preserved. The correction does not change
  new-change scaffold ordering or its qualified base contract.
- **Automated Evidence 3 and 4:** Supported within tested conditions. Focused
  fixtures cover Local placement, exact replacement/resume identity, both
  provider operation shapes, and command-only rebinding refusal; the disposable
  real journey verified the exact resumed agent and destination.
- **Automated Evidence 5:** Preserved. Internal isolated review remains
  checkout-free and no review resource contract changed.
- **Automated Evidence 6:** Preserved and rechecked. Completion still requires
  active-resource, shared-reference, terminal, service, lock, cleanliness,
  recovery, publication, and Git-operation guards before archive.
- **Automated Evidence 7:** Supported within tested conditions. Documentation,
  distribution, managed-copy, link, executable, exact-version, and release
  boundaries passed their inventoried checks.
- **Validation:** Focused policy tests passed 23/23; the complete executable
  inventory passed 130/130; strict OpenSpec validation, exact-version
  preflight, archive-applicability inspection, `git diff --check`, bounded
  secret scan, and clean-worktree verification passed. Live admission at
  `823744100b1fd654e7901534e9711e14474c0a91` returned `admitted-here`.
- **Limitations:** Client kind and version remain caller-supplied
  qualification inputs. The owner, not admission, prevents concurrent target
  work. The earlier occupancy prerequisite is recorded as waived and is not a
  pass or a proof of exclusive use.

The delivery is acceptance-ready. Human Acceptance 1-3 remain undecided and
must be explicitly accepted, rejected, corrected, or deferred by the owner.

## Agent occupancy wording cleanup

The owner approved removing public explanations that agent counts and statuses
are not admission gates because the contract never otherwise introduced those
gates. The plan, delta, installed-user guidance, standards, and affected
lifecycle skills now state only the positive admission contract. Historical
review and evidence retain the decision and prior waiver. The implementation
and its regression test are unchanged.

Focused admission tests passed 23/23. Documentation, distribution, and
governance-qualification tests passed 20/20. Exact OpenSpec 1.8.0 preflight,
strict validation, archive-applicability inspection, and `git diff --check`
passed.

## Comparison-base defect evidence

Status: `superseded` by the comparison-machinery rollback; its remaining
claims are withdrawn.

At reviewed checkpoint `1468d892debe24da30a2d57eec979d2d3efa6671`,
the authoritative comparison was reconstructed independently of Paseo:

- comparison ref: `origin/main`;
- merge base: `cd25161674b7541bf38c50a7c3c952388273947f`;
- governed tip: `1468d892debe24da30a2d57eec979d2d3efa6671`;
- cumulative commit count: 22;
- cumulative changed files: 35; and
- cumulative additions/deletions: `+2552 / -7`.

Both the file comparison and commit list used the same merge-base SHA. The
complete oldest-to-newest commit list was:

1. `ae1a23761990f1cd6dbbdf16b5eb745f36b0d1b3` — initiate: enforce Paseo governed workspaces
2. `e9497b7465115f894371ceedec0359938f7d5f9c` — review: assess Paseo workspace plan
3. `dac47da6c55b1df8ea8ecfbe47f21527964e171c` — update: correct Paseo workspace plan
4. `b62fdd04bf1482c5311d91325b172c8613118c80` — update: qualify Paseo component compatibility
5. `ebe9a035db4afecf5ee0bb6dcded7cfc46c587de` — execute: record Paseo admission blockers
6. `626af68be170d0ab5b826d8788e098808f87d04c` — update: test Paseo compatibility on iOS first
7. `fc0c24534d1be6dccb64da64fa7fda00b8e7110c` — execute: establish iOS Paseo candidate
8. `ccbc07eed5d16e494e66f0bcdbda6084fa181495` — execute: add Paseo admission core
9. `f457eb3c03f155b9758c3977f6aabd9d6d091700` — execute: complete Paseo admission inventory
10. `0e5d7c37ef75cde7c18c6209fd48351b3d5388b3` — execute: integrate Paseo workspace lifecycle
11. `6b21fa9ae5f89f96f91cbc7d3f2f514d09e8e467` — execute: qualify Paseo iOS conformance
12. `cdc6ab390dfde362a50cc928ae3dc251d6faf215` — update: reserve accepted spec synchronization
13. `34d9a7e384db8ebd021e9c3786027151712b12db` — update: validate accepted spec sequencing
14. `798722cf093209345432b21eacb63496b6de22e1` — execute: complete Paseo delivery evidence
15. `2a87e32153c590972dc666c355039699a07678ac` — execute: record Paseo enforcement review gaps
16. `9a9388f256c31c17a375dc528fcad5fb5b6abe9f` — execute: enforce live Paseo workspace effects
17. `80657305b607cf66e2c9ed194f1ea59462cb3768` — execute: resume exact Paseo providers
18. `07720a45822562fc78301cf3694d2e6431d5903c` — execute: establish Paseo acceptance readiness
19. `a3c7447abaafa26de9eb4ad24dcab9b4c6b088d0` — review: require Paseo admission corrections
20. `ee5c71d64a6f052e4fe4b0f9be70758d16a362b5` — execute: correct Paseo workspace admission
21. `a1b2abc594e4aecca0c1a10e658f1d929ea566c6` — update: simplify Paseo admission contract
22. `1468d892debe24da30a2d57eec979d2d3efa6671` — execute: remove unnecessary Paseo gate wording

The range
`07720a45822562fc78301cf3694d2e6431d5903c...1468d892debe24da30a2d57eec979d2d3efa6671`
is a valid four-commit correction range but not the complete governed-change
baseline. Paseo's `+545 / -44` and `Commits 0` display is therefore recorded as
unverified presentation evidence. The branch, checkpoint, and workspace remain
correctly admitted; OSGK's Git result is authoritative.

The owner reports an acknowledged upstream Paseo `checkout-branch`
comparison-base defect and a proposed upstream correction. That report is
external product evidence only. No Paseo source mutation or future release is
required by this change.

## Automated Evidence 8: authoritative cumulative comparison

Status: `superseded` by the comparison-machinery rollback; its claims are
withdrawn.

The existing `governed-publication-policy` family now passes 26/26. Its
bounded repository fixture proves that:

- an independent change retains `origin/main` as its comparison ref;
- a dependency-bearing change retains its qualified prerequisite ref;
- existing and missing-workspace admission use the same verified comparison;
- an older `origin/change/<name>` tip remains only a publication destination,
  even when tracking and `pushRemote` name that remote;
- cumulative file entries, additions/deletions, and the complete ordered
  commit list share one merge-base SHA; and
- an unverifiable Paseo panel does not fail otherwise correct admission.

The fixture verified that the old remote topic ref and clean worktree were
unchanged. The implementation adds no command for branch rename, remote
deletion, force update, history rewrite, Paseo-private metadata, registry, or
controller mutation.

The broader repository suite passed 133/133. Focused documentation,
distribution, and governance checks passed 19/19. Node syntax checks passed for
the helper CLI and library. The execution-owned writing pass covered the
harness standard, Operations, installed-user guide and README, three lifecycle
skills, testing guide, and evidence records: direct wording was retained where
the exact ref roles, CLI flag, proof derivation, and nonblocking limitation are
normative; duplicated capability wording had already been consolidated during
Change Update. No unresolved writing ambiguity remains.

Limitations: Paseo 0.8.0 still does not accept an explicit comparison base for
`checkout-branch` or reliably expose its panel's effective base. OSGK therefore
verifies Git independently and labels that panel unverified unless agreement
can be shown. This limitation does not block ordinary governed execution.

## Originating review cumulative comparison

Status: `superseded` by the comparison-machinery rollback; CR-4 is withdrawn
with the comparison surface.

The delivered helper independently reported:

- comparison ref: `origin/main`;
- comparison checkpoint and merge base:
  `cd25161674b7541bf38c50a7c3c952388273947f`;
- governed tip: `584ae9895c3bba576fee1a150b46867f1e84c0b5`;
- cumulative commits: 25;
- cumulative changed files: 36; and
- cumulative additions/deletions: `+3009 / -21`.

The same merge-base SHA supplied the structured file array and this complete
oldest-to-newest commit list:

1. `ae1a23761990f1cd6dbbdf16b5eb745f36b0d1b3` — initiate: enforce Paseo governed workspaces
2. `e9497b7465115f894371ceedec0359938f7d5f9c` — review: assess Paseo workspace plan
3. `dac47da6c55b1df8ea8ecfbe47f21527964e171c` — update: correct Paseo workspace plan
4. `b62fdd04bf1482c5311d91325b172c8613118c80` — update: qualify Paseo component compatibility
5. `ebe9a035db4afecf5ee0bb6dcded7cfc46c587de` — execute: record Paseo admission blockers
6. `626af68be170d0ab5b826d8788e098808f87d04c` — update: test Paseo compatibility on iOS first
7. `fc0c24534d1be6dccb64da64fa7fda00b8e7110c` — execute: establish iOS Paseo candidate
8. `ccbc07eed5d16e494e66f0bcdbda6084fa181495` — execute: add Paseo admission core
9. `f457eb3c03f155b9758c3977f6aabd9d6d091700` — execute: complete Paseo admission inventory
10. `0e5d7c37ef75cde7c18c6209fd48351b3d5388b3` — execute: integrate Paseo workspace lifecycle
11. `6b21fa9ae5f89f96f91cbc7d3f2f514d09e8e467` — execute: qualify Paseo iOS conformance
12. `cdc6ab390dfde362a50cc928ae3dc251d6faf215` — update: reserve accepted spec synchronization
13. `34d9a7e384db8ebd021e9c3786027151712b12db` — update: validate accepted spec sequencing
14. `798722cf093209345432b21eacb63496b6de22e1` — execute: complete Paseo delivery evidence
15. `2a87e32153c590972dc666c355039699a07678ac` — execute: record Paseo enforcement review gaps
16. `9a9388f256c31c17a375dc528fcad5fb5b6abe9f` — execute: enforce live Paseo workspace effects
17. `80657305b607cf66e2c9ed194f1ea59462cb3768` — execute: resume exact Paseo providers
18. `07720a45822562fc78301cf3694d2e6431d5903c` — execute: establish Paseo acceptance readiness
19. `a3c7447abaafa26de9eb4ad24dcab9b4c6b088d0` — review: require Paseo admission corrections
20. `ee5c71d64a6f052e4fe4b0f9be70758d16a362b5` — execute: correct Paseo workspace admission
21. `a1b2abc594e4aecca0c1a10e658f1d929ea566c6` — update: simplify Paseo admission contract
22. `1468d892debe24da30a2d57eec979d2d3efa6671` — execute: remove unnecessary Paseo gate wording
23. `234aa47efa2e9a0f9bc843ef99ddc4cd40de4143` — review: require qualified comparison base
24. `2392199e5ed1ea2d370367a14c7ac9c25eb7e3d5` — update: qualify governed comparison base
25. `584ae9895c3bba576fee1a150b46867f1e84c0b5` — execute: verify governed comparison base

The helper separately reported the current Paseo Changes/Commits presentation
as `unverified` because Paseo does not expose a reliable effective comparison
base. Workspace admission nevertheless returned `admitted-here` for
`wks_972868e2da6029f9`. This is the intended separation between authoritative
Git evidence and nonblocking presentation evidence.

## Automated Evidence 9: compatibility warnings and shared writing

Status: `supported within tested conditions`.

The existing `governed-publication-policy` family passes 27/27. It proves that
newer, older, different-client, and missing version identities warn without
blocking when required capabilities pass, while concrete incompatible evidence
still blocks. It also verifies that each lifecycle skill links to the shared
admission owner, retains its unique phase trigger, and does not repeat the
comparison-base, panel, or version-baseline algorithm.

The full repository suite passes 134/134. Strict OpenSpec validation, Node
syntax checks, and `git diff --check` pass. The attempted standalone
`scripts/check-doc-links.mjs` and `scripts/check-distribution.mjs` commands were
not applicable because those files do not exist; their repository coverage is
included in the passing test inventory.

The documentation rewrite covers the exact reader surfaces requested by the
owner: one README orientation sentence, one canonical shared admission rule,
thin lifecycle consumers, and an owner-facing lineage guide organized under
short headings and lists. No comparison-base, workspace safety, provider,
archive, or presentation-evidence safeguard was removed.

## Change Review Stage 2: automatic naming and evidence freshness

Status: `contradicted` for the creation, identity-protection, and
metadata-side-effect claims; the recorded cumulative snapshot is `superseded`.
Acceptance readiness is withdrawn only for those affected claims.

### Preflight

Human-entry Preflight at clean delivery tip
`281b45310abf0697115b83cc9af341e1bdb6d8fc` verified:

- governed branch `change/enforce-paseo-governed-workspaces` in the canonical
  Paseo workspace `wks_972868e2da6029f9`, worktree clean;
- trusted base `cd25161674b7541bf38c50a7c3c952388273947f`, equal to `main` and
  `origin/main`;
- published remote topic `1468d892debe24da30a2d57eec979d2d3efa6671`, an older
  ancestor of the governed tip (
  `git ls-remote` agrees);
- live admission with `--comparison-base origin/main` returning
  `admitted-here` with no issue and no warning;
- OpenSpec `1.8.0`, complete plan, 37/37 tasks, eight delta operations,
  `openspec validate --strict` passing, and `git diff --check` clean.

Entry provenance is `human`; Stage 1 is context-integrated. Coverage is
`bounded`.

### Cumulative recomputation (evidence-freshness result)

The helper independently reported at the reviewed tip:

- comparison ref `origin/main`, comparison checkpoint and merge base
  `cd25161674b7541bf38c50a7c3c952388273947f`;
- governed tip `281b45310abf0697115b83cc9af341e1bdb6d8fc`;
- cumulative commits 26;
- cumulative changed files 36;
- cumulative additions/deletions `+3152 / -21`.

The same merge-base SHA supplied the structured file array and this complete
oldest-to-newest commit list:

1. `ae1a23761990f1cd6dbbdf16b5eb745f36b0d1b3` — initiate: enforce Paseo governed workspaces
2. `e9497b7465115f894371ceedec0359938f7d5f9c` — review: assess Paseo workspace plan
3. `dac47da6c55b1df8ea8ecfbe47f21527964e171c` — update: correct Paseo workspace plan
4. `b62fdd04bf1482c5311d91325b172c8613118c80` — update: qualify Paseo component compatibility
5. `ebe9a035db4afecf5ee0bb6dcded7cfc46c587de` — execute: record Paseo admission blockers
6. `626af68be170d0ab5b826d8788e098808f87d04c` — update: test Paseo compatibility on iOS first
7. `fc0c24534d1be6dccb64da64fa7fda00b8e7110c` — execute: establish iOS Paseo candidate
8. `ccbc07eed5d16e494e66f0bcdbda6084fa181495` — execute: add Paseo admission core
9. `f457eb3c03f155b9758c3977f6aabd9d6d091700` — execute: complete Paseo admission inventory
10. `0e5d7c37ef75cde7c18c6209fd48351b3d5388b3` — execute: integrate Paseo workspace lifecycle
11. `6b21fa9ae5f89f96f91cbc7d3f2f514d09e8e467` — execute: qualify Paseo iOS conformance
12. `cdc6ab390dfde362a50cc928ae3dc251d6faf215` — update: reserve accepted spec synchronization
13. `34d9a7e384db8ebd021e9c3786027151712b12db` — update: validate accepted spec sequencing
14. `798722cf093209345432b21eacb63496b6de22e1` — execute: complete Paseo delivery evidence
15. `2a87e32153c590972dc666c355039699a07678ac` — execute: record Paseo enforcement review gaps
16. `9a9388f256c31c17a375dc528fcad5fb5b6abe9f` — execute: enforce live Paseo workspace effects
17. `80657305b607cf66e2c9ed194f1ea59462cb3768` — execute: resume exact Paseo providers
18. `07720a45822562fc78301cf3694d2e6431d5903c` — execute: establish Paseo acceptance readiness
19. `a3c7447abaafa26de9eb4ad24dcab9b4c6b088d0` — review: require Paseo admission corrections
20. `ee5c71d64a6f052e4fe4b0f9be70758d16a362b5` — execute: correct Paseo workspace admission
21. `a1b2abc594e4aecca0c1a10e658f1d929ea566c6` — update: simplify Paseo admission contract
22. `1468d892debe24da30a2d57eec979d2d3efa6671` — execute: remove unnecessary Paseo gate wording
23. `234aa47efa2e9a0f9bc843ef99ddc4cd40de4143` — review: require qualified comparison base
24. `2392199e5ed1ea2d370367a14c7ac9c25eb7e3d5` — update: qualify governed comparison base
25. `e0567cb1e33182eb7b4f48129d8b5f1122c59777` — execute: verify governed comparison base
26. `281b45310abf0697115b83cc9af341e1bdb6d8fc` — execute: simplify Paseo compatibility guidance

The earlier `Originating review cumulative comparison` recorded `.25 commits /
36 files / `+3009 / -21`` at governed tip
`584ae9895c3bba576fee1a150b46867f1e84c0b5`. That checkpoint is not an ancestor
of the governed branch: it was amended to `e0567cb1…` to carry its own review
records, and the delivery then advanced to `281b4531…`. The recorded snapshot
is therefore bound to a superseded tip and is `superseded` as a
current-boundary comparison. Its code and documentation meaning is unchanged,
so this is an evidence-record defect rather than a second architecture or plan
defect. The authoritative result at the final correction tip must be
recomputed before Human Acceptance reopens.

### Stage 1 inspection: the OSGK creation path

Direct inspection of `.openspec-kit/lib/paseo-workspace-admission.mjs` and
`.openspec-kit/bin/paseo-workspace-admission.mjs` found:

- `paseoOperationCommands` emits `paseo workspace create` and then
  `paseo agent run --workspace <id>` as separate commands; the create request
  contains no prompt, `firstAgentContext`, `nameContext`, or equivalent naming
  payload, and the real prompt is supplied only to the later agent run. The
  already-correct command separation should be retained rather than rewritten.
- `applyDecision` runs the whole `executePaseoOperation` sequence (workspace
  create and provider launch) and verifies the destination workspace, agent,
  branch, checkpoint, cleanliness, and comparison only afterward. The required
  create -> verify -> launch boundary does not exist today.
- The focused family (`governed-publication-policy`, 27/27 passing at this
tip) asserts that create precedes agent-run, but does not assert a verification
  boundary between them or the absence of a naming payload on the create
  request.
- The proposal, design, and delta specifications contain no rule that OSGK
  supplies the governed identity, that creation must omit first-agent naming
  context, that identity is verified before provider launch, or that an
  unexpected automatic naming event stops the delivery.

Limit: static inspection cannot establish which installed Paseo `0.8.0` path
emitted the owner-observed naming event, nor whether stock Paseo names a
`branch-off` workspace when a provider later starts in it. That requires the
bounded installed-version observation the correction must plan. This record
does not treat the handoff's source inference as local runtime proof.

### Disposition

- `AN-1` and `AN-2` are accepted as one bounded protected-plan correction
  inside `enforce-paseo-governed-workspaces`. The correction adds an explicit
  creation rule, identity postconditions before provider launch, matching
  scenarios, and proof, without disabling Paseo metadata generation globally,
  changing the owner's providers or credentials, modifying Paseo, or adding
  persistent OSGK state.
- The evidence-freshness item is accepted as a blocking record defect. The
  correct cumulative result is recomputed at the final correction tip before
  Human Acceptance reopens.
- Unaffected evidence remains supported within its recorded conditions:
  compatibility warnings, provider qualification, internal isolated review,
  guarded retirement, distribution integrity, and the qualified
  comparison-base mechanics. Only the creation/identity/postcondition claims
  in Automated Evidence 2 and the affected portions of Automated Evidence 3
  and 4 are superseded pending the correction.
- Human Acceptance 1-3 remain undecided and closed.
- Source preservation: these canonical records retain the handoff's material
  Direction, evidence, exclusions, limitations, and route; a separate packet
  copy adds no useful reconstructability and is not retained.

Route: Change Update -> Plan Review -> Change Execute -> this originating
Change Review. No implementation authority is supplied yet, so Change Execute
requires separately qualified execution authority after stable Plan Review.

### Same-context rewrite reconciliation

The Stage 2 owner-facing assessment was rewritten in the producing context
before presentation. Targets and results: the Preflight and cumulative evidence
were kept with their exact identifiers, hashes, and counts, which could not be
simplified; the findings and dispositions were rewritten to lead with the
practical effect while retaining every condition, exclusion, limitation, and
stop; the route and authority boundary were retained exactly. No protected
meaning, permission, condition, acceptance state, or stop changed. One
ambiguity was resolved by the parent route rather than guessed: the handoff's
ownership of the protected-planning confirmation was treated as owner
Direction because it states the required outcome, the exact protected-plan
revisions, the preserved meaning, and the named sequence.

## Plan Review Stage 2: over-scoped Paseo Files-pane comparison remediation

Status: `contradicted` for the pane-driven comparison machinery; its cumulative
claims are `superseded` by the correction. Preflight and the Stage 1 evidence
transcribed here support the Stage 2 record in `findings.md`.

### Preflight

Human-entry Preflight at clean local tip
`0e315d85e13fe7a0d8eb6626e72711a4aa3512dd` verified:

- governed branch `change/enforce-paseo-governed-workspaces` in the canonical
  Paseo workspace `wks_972868e2da6029f9`, worktree clean;
- qualified base `cd25161674b7541bf38c50a7c3c952388273947f`, equal to `main`
  and `origin/main`;
- published remote topic `1468d892debe24da30a2d57eec979d2d3efa6671`, an older
  ancestor of the governed tip, so the local correction commit is unpublished;
- live admission returning `admitted-here` with no warning;
- OpenSpec `1.8.0`, complete plan, eight delta operations, strict validation
  passing, `governed-publication-policy` passing 27/27, and `git diff --check`
  clean.

Entry provenance is `human`; Stage 1 is context-integrated. Coverage is
`bounded`.

### Git lineage verification

- `git merge-base origin/main HEAD` = `cd251616…`.
- `cd251616… -> 07720a45822562fc78301cf3694d2e6431d5903c` = 18 ahead, 0 behind.
- `cd251616… -> 1468d892…` = 22 ahead, 0 behind.
- `07720a45822562fc78301cf3694d2e6431d5903c -> 1468d892…` = 4 ahead, 0 behind.

This confirms the change is one branch of `main` and that the inaccurate Paseo
pane displayed a later correction subrange rather than the whole change.

### Current cumulative recomputation

The helper reported at the reviewed tip: comparison ref `origin/main`,
comparison checkpoint and merge base
`cd25161674b7541bf38c50a7c3c952388273947f`, governed tip
`0e315d85e13fe7a0d8eb6626e72711a4aa3512dd`, cumulative commits 28, cumulative
changed files 36, additions/deletions `+3528 / -21`. This value is recorded as
an observed Git fact for Preflight only. It is not governance evidence for the
correction and is superseded with the machinery that produced it.

### Independent-requirement result

The accepted `governed-work` remote-aware comparison rule was added by the
earlier governed-publication correction, not by this change. It requires
publication and verification for a remote consumer and does not require a
merge-base calculator inside workspace admission. Change Review's diff is
git-native and already covered by the accepted branch/trusted-base/delivered-
tip rule. No removed comparison piece serves a requirement that predates the
Paseo display incident.

### Disposition and route

PC-1 is accepted as one bounded protected-plan correction inside
`enforce-paseo-governed-workspaces`. Automated Evidence 8 and the CR-4
comparison evidence are superseded; Automation of Automated Evidence 1-7 and
the automatic-naming correction remain required. Route: Change Update ->
Plan Review -> Change Execute -> this originating Change Review. No
implementation authority is supplied yet, so Change Execute requires
separately qualified execution authority after stable Plan Review.
