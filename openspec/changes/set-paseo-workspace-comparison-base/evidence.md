# Delivery evidence

The sections below preserve execution observations at predecessor
`c67bdd7d846a6a348bf0c3ed5c87e93fd3a2842e`. They are historical results, not
proof of the subsequently corrected plan. See the correction applicability
section at the end for current limits.

## Automated Evidence 1: Creation records the qualified comparison base

**Status:** supported on native Linux; native Windows execution remains
unresolved.

`node --test tests/governed-workspace.test.mjs` exercises public branch-off
arguments, alternate defaults, absent and existing branch cases, exact reuse,
target occupancy, default advancement, comparison mismatch, unsupported or
redirected metadata, one-shot reconciliation, manual command rendering, and
native Git-only preparation. The latest Linux run passed 18 tests and skipped
the one native Windows CMD transport case. The fake public launcher created
the branch itself from `refs/heads/default`; the helper did not precreate it.

The Windows-only case uses a native `.cmd` launcher and a common Node argument
capture to exercise `--base`, `--new-branch`, and a repository path containing
spaces. Rendering on Linux is not counted as native Windows execution.

## Automated Evidence 2: Provisioning preserves state and fails safely

**Status:** supported within the focused Linux fixture conditions; native
Windows execution remains unresolved.

The focused suite verifies that an existing branch without a reusable
workspace is preserved, new creation refuses occupied title/path identities,
the default must still equal the checkpoint immediately before creation, and
created workspaces must retain the exact branch, checkpoint, title, isolation,
and comparison fields. Mismatch and failed comparison observation return a
conflict or unresolved result without retry, cleanup, ref movement, or metadata
write. Exact legacy reuse does not inspect or repair its comparison metadata.

The native Git fixture creates a canonical branch and registered non-primary
worktree through Git with no Paseo lookup or launcher. Read-only mode and
`--verify-session` remain covered by the helper fixture.

## Automated Evidence 3: Paseo reads the full branch diff and commit history

**Status:** supported on the native Linux host for installed Paseo 0.8.0;
native Windows creation and the four fresh destination-agent observations are
unresolved.

Before the observation, the frozen prediction was: one helper call against a
disposable repository whose local default was `trunk` would create the absent
canonical branch at the bound checkpoint, record `trunk` and
`refs/heads/trunk`, and expose two later branch commits and both added files
after `trunk` advanced independently. A different branch/base/checkpoint,
missing reader output, retry, or mutation outside the fixture would contradict
the claim; unavailable output would be inconclusive.

On 2026-09-22, the installed public CLI/daemon path created workspace
`wks_c608f8ad37b32ca2` once from a source path containing a space. The helper
reported the exact branch and checkpoint and read version-2 metadata with
`baseRefName: trunk` and `baseRef: refs/heads/trunk`. Installed Paseo readers
returned comparison base `refs/heads/trunk`, branch-only subjects `second
branch commit` and `first branch commit`, and a diff containing `first.txt` and
`second.txt`. Git supplied the same two branch-only commits and file additions.
The source default was then one commit ahead, so the observation covered
independent base advancement. The workspace was archived successfully and the
temporary repository removed.

This is confirmatory only for Linux, Paseo 0.8.0, the tested public helper/CLI
and reader paths, and the observed disposable Git topology. It is not UI or
native Windows proof. The earlier primitive probe remains exploratory.

The archived `make-governed-paseo-workspaces-predictable` evidence remains
applicable only to unchanged seams: Windows Pi native CMD behavior, Windows
Codex placement, Linux Pi placement, and Linux Codex placement. Its
checkout-branch creation and automatic-wrapper conclusions do not prove this
change's branch-off behavior. Fresh Windows/Linux Codex/Pi destination checks
required by the reviewed plan have not been performed in the newly created
fixtures.

## Automated Evidence 4: Documentation and test entry points match the delivered contract

**Status:** supported within the current working tree, with one unrelated broad
suite limitation.

The workspace group is registered once in the integration inventory.
Inventory validation reports 5 fast files, 9 integration files, and 14 unique
files. `./osgk-test --integration` ran the required tier: 129 tests passed, one
native Windows case skipped on Linux, and one release-bundle test failed with
`release-source-dirty` because its production builder requires a clean source
tree. That failure is unrelated to workspace behavior and is expected while
this authorized delivery is uncommitted; it must be rerun from the final clean
checkpoint before claiming a broad integration pass.

The harness standard is the canonical procedure. Change Initiate and the
OpenSpec integration guide retain their entry/admission duties, while the
owner Git-lineage guide explains the visible comparison result and legacy
exclusion. `docs/testing.md` records the group's purpose, risk, apparatus,
trigger, limitation, and reconsideration condition. The documentation-target
test passed, strict OpenSpec validation passed, and `git diff --check` passed.
The fast suite's other 12 tests passed; its improvement-organization group
reported a pre-existing unresolved `#hand-off-exact-state` anchor in
`osgk-roadmap-develop`, outside this change's paths and claims. Clean-checkpoint
and native Windows checks remain pending.

## Human Acceptance 1: A newly created workspace shows the full branch comparison

**Status:** pending after independent Change Review.

The Linux disposable fixture established a newly created workspace with known
branch commits and an independently advanced base, but execution does not
claim the owner-visible Changes-pane observation. Human Acceptance requires
the owner to confirm the base, full diff, and individual commits without
metadata editing or manual base selection after review.

## Execution limitations and stopping point

The current host is Linux and exposes no native Windows execution environment.
The reviewed plan forbids substituting mocks for fresh native Windows
branch-off execution. It also requires short owner-started Codex and Pi checks
in each newly created OS fixture; those destination sessions are not available
in this execution context. Tasks 2.1, 2.2, and 3.3 therefore remain open. No
cross-platform, four-cell provider, complete-delivery, review-readiness, or
human-acceptance claim is made.

## Writing reconciliation

The durable guidance was rewritten for its actual readers. Agent-facing
procedure now leads with Paseo creating the absent branch and workspace
together from the qualified local default, while owner guidance leads with the
visible comparison result. Exact commands, placement gates, absent-branch and
checkpoint conditions, one-shot/no-retry behavior, manual eligibility,
read-only comparison verification, native Git independence, and legacy reuse
exclusion were retained because simplifying them further would weaken the
contract. No unresolved wording ambiguity changed protected meaning.

## Applicability after the owner-approved Windows correction

The owner continued Change Update from `c67bdd7d846a6a348bf0c3ed5c87e93fd3a2842e`
and approved restored existing-branch creation, exact outgoing/incoming transfer,
actual Paseo session placement at every lifecycle stage, and no existing-workspace
metadata repair. This Windows session changes the plan only.

Automated Evidence 1-2 retain their bounded branch-off, read-only observation,
legacy reuse and native-independence observations. The test that treats an
existing branch without a workspace as ineligible no longer proves accepted
behavior. Existing-branch success and actual-session checks at later lifecycle
boundaries require new proof. Automated Evidence 3 remains Linux branch-off
reader evidence only; it proves neither existing-branch setup nor a fresh Windows
creation or the outstanding provider observations. Automated Evidence 4's
inventory registration remains valid, but changed transfer/placement guidance
needs new verification. Earlier broad-suite failures and Human Acceptance 1
remain unresolved; no result is promoted to a pass by this update.

Tasks 1.1, 1.3, 3.1 and 3.2 are reopened for changed obligations. Tasks 1.2
(read-only creation verification) and 2.3 (inventory registration/run) retain
completion only for their unchanged delivered units and stated evidence limits.
Tasks 1.4, 1.5 and 2.4 capture the additional implementation and focused proof.
The current helper/source is intentionally unchanged and does not yet implement
the restored support or all-stage session rule.

Installed Paseo 0.8.0 checkout-branch rejects `--base` and records the checked-out
branch as its comparison base, as supplied in the exact owner correction and
consistent with the earlier design/review evidence. No new runtime experiment
was performed and no supported solution is claimed. This unresolved mechanism
prevents stable-plan and completed-delivery claims; it does not authorize
removing existing-branch support or repairing any workspace metadata.

Current admission observations: agent `234361b5-7456-4aa1-9497-6933fa1f8165`
is running in workspace `wks_7445f24e63ad0460`; Paseo agent inspection, initial
session cwd, `PASEO_AGENT_CWD`, workspace inventory and registered Git worktree
agree with the owner-specified Windows path. Branch and clean HEAD equal the
required predecessor. Fetch of `origin`'s exact named branch returned that same
commit. OpenSpec 1.8.0 Doctor is healthy and ordinary preflight passed. Read-only
`--verify-session` also passed its current initiation-named result; it alone
is not treated as proof of all-stage implementation. No metadata was repaired.

## Correction validation and communication reconciliation

Rewrite targets were the proposal's outcome, authority and proof plan (owner and
implementer); design decisions, constraint and documentation map (implementer
and reviewer); changed tasks (implementer); delta requirements/scenarios
(reviewer); and the correction packet, evidence applicability and handoff
(resuming reviewer and owner). Historical records, commands, identifiers and
evidence labels were excluded from wording changes.

Actual rewrite attempts simplified the proposal around preserving both creation
routes, replaced the design's prior smallest-complete-path claim with its limited
absent-branch scope, and stated the session rule as actual startup placement.
Evidence now explicitly limits branch-off proof. Those rewritten passages were
applied. Task labels, normative SHALL clauses, checkpoints and failure conditions
were substantially retained after attempts because shortening them would hide
obligations or authority. The handoff separates verified entry from unresolved
feasibility. No wording ambiguity was resolved by inventing a mechanism. This
covers all seven changed files; it does not establish review or delivery success.

OpenSpec 1.8.0 strict validation and git diff --check pass. Structured Show reports
five operations. Direct full-body accepted-owner comparison, supplemented by an
anchored scenario-title omission check, preserves all four accepted placement
scenarios and all nine accepted provisioning scenarios. Corrected totals are six
and fourteen. Both ADDED titles are absent from accepted specs. Local Markdown
file targets resolve. The 12 task units contain two retained completions and ten
pending obligations. An initial auxiliary title check matched the rename mapping
instead of the requirement heading; correcting the checker resolved that false
omission without changing the delta. No source tests were run for this planning
correction; required delivery tests remain planned.

## Option B correction: evidence and writing reconciliation

Owner approval supersedes the previous existing-branch comparison blocker.
Paseo 0.8.0 still rejects --base for checkout-branch and may compare the branch
against itself; no fix or successful comparison is claimed. Correct comparison
is now required only when creating a new branch and its workspace together.
Existing-branch checkout/attachment succeeds by exact identity, checkpoint and
preservation, with inaccurate or unavailable comparison data explicitly accepted.
No metadata repair, checkout reconstruction or provider launch occurred.

Earlier Linux branch-off proof retains its original limits. Existing-branch
success must no longer be tested as a refusal or require comparison correctness.
Local-directory attachment needs early live proof of preserved checkout ownership
and exact cwd/isolation. Installed public CLI help establishes the syntax, not
live behavior. Task 1.2 reopens for route-specific verification; task 2.3 retains
only its unchanged inventory/run completion. Windows/provider/transfer/session
proof obligations remain unproved where earlier records say so.

Same-context rewrite targets: proposal outcome/authority/acceptance, design
routes/alternatives/risks, affected task units and delta scenarios, and current
review packet/handoff/evidence scope. Readers are the owner deciding readiness,
the implementer and resuming reviewer. The actual revisions replace the missing-
mechanism explanation with "existing branches are exempt from comparison accuracy"
and distinguish preserving a checkout from creating another. The acceptance
text now asks for full diffs only on new branches. These passages were simplified;
commands, normative conditions, IDs and exact checkpoints were retained where
precision is necessary. Historical records were not rewritten. All seven targets
were reconciled; no remaining wording ambiguity grants repair or execution.

## Option B automatic Plan Review preflight

Frozen plan `30a33e3607ea44ee3771e3cd1e759f9d792d3217`, tree
`0f7ab51b09c41ba43bc045851ce645ba510b06a4`, succeeds correction base
`884e11bfb50a183bb1e68ce3ea0410594bce6f58`. This automatic return continues the
same change's review after the owner approved Option B. The prior substantive
plan baseline is `dbd9c9949059434cabf78226383b8cb4f39f40dc`; the intervening
Plan Review return stopped at readiness and did not independently review the
new transfer/session requirements. Review records now remain here because
execution has already begun; earlier plan-review entries remain preserved.

Complete-plan readiness: ready for substantive review. Fresh OpenSpec 1.8.0
Doctor/preflight passed at the clean frozen checkpoint with exact canonical
non-primary worktree. Actual session and PASEO_AGENT_CWD remain in the qualified
Paseo workspace. Status resolves four complete artifacts; Apply reports ready,
12 delivery units, one complete and eleven pending. Evidence/acceptance labels
and the single Documentation Plan are complete and mapped to tasks. Direct full
accepted-body/scenario comparison preserves four placement and nine provisioning
scenarios; current totals are six/fifteen, with comparison six and transfer four.
Show recognizes two MODIFIED, two ADDED and one RENAMED operation; strict
validation, local file targets and whitespace pass. skip_specs remains absent.
The prior missing-mechanism gate no longer applies to the approved exception.

Coverage: effectively new relative to the last substantive plan review. Scope
is fully identified but cumulative transfer/session changes plus restored
checkout and local attachment require assessment beyond the former branch-off
plan. Risk centers on exact checkpoint transfer, checkout preservation, truthful
comparison limits and actual-session admission. Complexity is three public
routes with shared identity/reconciliation, no metadata writer or new service.
Uncertainty concerns live local attachment and platform transport, explicitly
planned as early evidence. Reversibility is limited to plan edits now; delivery
preserves all existing checkouts and unexpected resources. Invalidated claims
are existing-branch refusal and all-route comparison correctness; prior bounded
branch-off observations remain limited. Removing/rebuilding a checkout does not
solve the existing-ref limitation; accepting its comparison state is the smaller
approved complete outcome. Direct fixtures cover command/identity/failure risks;
live public operations and owner observation cover actual integration.

Rigor: Focused challenge. Automatic/effectively-new/Focused requires one isolated
read-only Stage 1. The continuing same-change owner selection recorded earlier
as "astra medum" remains Astra medium; no replacement selection was supplied.
Selected/requested configuration: `gpt-6-astra`, reasoning `medium`. Actual
runtime configuration is independently unavailable. Internal reviewer
`/root/option_b_plan_review` received the frozen current artifacts, exact prior
baseline, owner scope and directly affected source/evidence index without the
authoring conversation. It may not edit, delegate, disposition or grant authority.
The presiding context retains its own source/requirement and evidence checks.

## PR-B-01: conflicting lifecycle contracts

Source: isolated Stage 1 against `30a33e3607ea44ee3771e3cd1e759f9d792d3217`.
The reviewer reported one material finding: the shared governed-work delta left
accepted lifecycle requirements forbidding the approved later-stage session
checks/provisioning. Primary evidence: change-initiation's runtime/provisioning
requirement, change-execution's open-worktree requirement, plan-review's lineage
requirement and change-completion's retained-workspace requirement. Presiding
inspection also found the same unconditional native-only wording in the directly
related change-review lineage requirement. These are accepted-contract conflicts,
not missing implementation proof.

Stage 2 disposition: accept, blocking plan correction. Existing owner approval
already covers all-stage actual session placement, safe provision/reuse handoff,
native independence and Option B. The remedy changes no approved outcome: add
complete lifecycle deltas for those five existing capabilities and reconcile
proposal/design/tasks. Preserve all accepted scenarios, native operation,
checkout-free isolated Stage 1, no provider launch, exact checkpoint/transfer
and attached-checkout ownership. No roadmap, implementation or accepted-spec
mutation is authorized. The smaller shared-only delta leaves contradictions and
is therefore incomplete; no broader lifecycle redesign is justified.

The correction adds five files under the already-existing schema specs artifact:
specs/change-initiation/spec.md, specs/change-execution/spec.md,
specs/plan-review/spec.md, specs/change-review/spec.md and
specs/change-completion/spec.md. These directly related specification surfaces
are necessary to implement the owner's already-approved all-stage behavior.
The generated Update workflow's existing-file-only mechanic cannot express the
complete correction; the owner-authorized result and direct-related-rule scope
control this bounded addition. Schema specs instructions supply normal MODIFIED
mechanics; no schema, generated workflow or new lifecycle frontier is changed.
The complete accepted requirement bodies are copied, then only the conflicting
clauses and affected scenario conditions are changed. No scenario is discarded.

This is the one newly exposed-defect batch, applied through Change Update with
fresh OpenSpec preflight and followed by bounded presiding Plan Review. The
reviewer terminated after its one advisory result and is not relaunched. Exact
reviewed checkpoint 30a33e36 remains immutable; this authorized batch and review
record use a linked update successor. Stage 1 reported no other material findings.

PR-B-01 direct archive-applicability result with OpenSpec 1.8.0: change-initiation: 21 accepted scenarios preserved; change-execution: 2 accepted scenarios preserved; plan-review: 5 accepted scenarios preserved; change-review: 7 accepted scenarios preserved; change-completion: 4 accepted scenarios preserved. Full-body comparison limits edits to source branch creation, Paseo-bound session checks, presiding handoff and attached-checkout ownership. Strict validation and whitespace pass. No accepted requirement is removed or renamed in the five added lifecycle deltas. The existing governed-work rename remains explicit.

The same-context rewrite covered each lifecycle delta and the capability/task/handoff reconciliation for implementers and reviewers. Unconditional exclusions were rewritten as native-operation independence plus the precise Paseo-bound presiding-session condition. Exact accepted scenario text and advisory/retention safeguards were substantially retained to avoid changing unrelated meaning. The finding explanation now names the concrete conflicting rules rather than describing a generic review failure. No uncertainty was hidden or implementation claimed.

## Option B final Plan Review result

Automatic bounded return from PR-B-01 correction. Corrected plan checkpoint:
`77aad2874b71dc13900b49975e10940789e1d611`, tree
`ec07dc9b2389a7a9a5e9e75a2c0e747622b66c31`, preserving the isolated-reviewed
`30a33e3607ea44ee3771e3cd1e759f9d792d3217` and initial base `884e11bf`.
Fresh OpenSpec 1.8.0 ordinary preflight passed at this clean, correctly placed
checkpoint. Schema artifacts remain complete; task count is 12, with one retained
completion and eleven pending. Status, strict validation and diff checks pass.

Coverage is bounded to the accepted PR-B-01 correction: no additional protected
meaning changed, only the missing specification realization and its proposal/
documentation/task mapping. Verification is context-integrated and inspects the
five full accepted/delta requirement bodies, source-sequence changes, all 39
preserved scenario titles and their changed conditions, native exclusions,
presiding-session handoff and checkout-free isolated review. Shared governed-work
remains unchanged from the independently reviewed Option B target. Review also
checks attachment ownership against completion: workspace attachment does not
authorize deletion or transfer ownership of the pre-existing checkout. No new
reviewer is dispatched and no unresolved material discrepancy remains.

PR-B-01 disposition: resolved. Each conflicting lifecycle requirement now
explicitly distinguishes native operation from Paseo-bound presiding mutation.
Initiation delegates absent-branch creation to Paseo and retains session checks
after scaffolding. Review/execution/completion retain their independent gates,
no provider launch and exact handoff. Full accepted scenarios remain present;
ten structured delta operations are coherent with their accepted owners.
The former existing-branch comparison blocker is superseded by the owner's
approved exception, not technically solved or marked as successful comparison.

Evidence preview: Automated Evidence 1 covers route selection and comparison
only for branch-off; Evidence 2 protects identity/history/checkout preservation,
wrong occupancy and bounded failures, including existing-branch success despite
bad or missing comparison data. Evidence 3 requires native route/attachment and
provider-session observations, with full Paseo diff/history proof only for new
branches and reuse limited to unchanged prior claims. Evidence 4 covers exact
transfer ordering, lifecycle documentation/spec consistency and existing test
inventory. Small Git fixtures protect real topology/remote-state regressions;
no new framework, broad four-cell lifecycle, provider authentication or release
exercise is added. Human Acceptance 1 requires visible new-branch diff and
existing-branch workspace/preservation with the limitation disclosed; it remains
pending after independent delivery review. Existing host and broad-suite limits
are retained, never promoted to passing evidence.

Result: stable corrected plan, ready for separately authorized Change Execute.
No implementation, accepted-spec synchronization, runtime attachment experiment,
metadata repair, checkout deletion, provider launch, acceptance or completion
occurred in this run. Current approval covers this planning correction and
review, not execution of the revised behavior. The next action is to resume
Change Execute under qualified authority for the final plan.

The final result was rewritten for the owner as "existing-branch workspaces are
allowed with inaccurate comparisons; new branches still require correct diffs."
Checkpoint, retained safeguards, pending implementation and acceptance boundaries
remain explicit. This record is checkpointed as a linked update successor and
the exact outgoing commit is pushed and independently verified under the owner's
standing handoff instruction. Publication facts are reported in the final handoff
without a self-referential commit hash or an extra publication-only commit.

## PR-L-01: Linux attachment classification and bounded plan correction

Source: owner-supplied external Plan Review Stage 1 packet against reviewed-plan
checkpoint `ca3ddad02dd5856c989eb97d99a306deae6e3856`, followed by the
owner's exact correction and Update → Plan Review direction. Stage 2 accepts
the finding as blocking current delivery: the planned attachment postcondition
required `isolation=local`, but installed Paseo 0.8.0 renders isolation from
Git-derived workspace kind, not from the local-directory creation request or
Paseo ownership. The helper therefore can reject a valid linked-worktree
attachment solely for its `worktree` display. The public creation command and
Option B outcome remain; the corrected plan requires exact workspace/branch/
checkpoint identity, unchanged registered Git topology, no second checkout,
and non-Paseo ownership established by supported read-only evidence. The
display alone proves neither success nor ownership. This corrects a normative
verification requirement, not the approved ownership outcome. The owner
confirmed the exact correction and Change Update → Plan Review sequence, and
separately waived Update's clean-worktree prerequisite only for bounded plan
writes while retaining the 18 Execute edits. No implementation change is
admitted by that waiver.

Linux observation, limited: one public local-directory attempt returned
workspace `wks_3df5d7a66d145389` at `/tmp/osgk-linux-evidence-IKnIpV/attached checkout with spaces`, reported `worktree`, and the helper returned
`conflict: isolation-mismatch`. Git still registered that clean checkout at
`change/linux-attach`, checkpoint `2e78663327827beda6ed79c7a15e008b666647ae`.
Later Paseo inventory no longer listed this or the other two disposable fixture
workspaces; the source of that drift is unknown. The vanished record cannot
prove its persisted ownership or archive safety. No retry, repair, archive,
checkout removal or successful attachment is claimed. Fresh delivery proof on
native Linux and Windows must use new authorized fixtures, not recover this
ambiguous one. Tasks 1.2, 2.1 and 2.2 remain open.

External packet applicability: installed CLI/daemon both reported 0.8.0; local
source inspection confirmed CLI `shared.js` derives `isolation` from
`workspaceKind`, server `workspace-registry-model.js` derives linked-worktree
kind from `mainRepoRoot` and retains `isPaseoOwnedWorktree` separately, and
`workspace-archive-service.js` gates directory removal on ownership. The
packet's narrower interpretation is adopted for plan correction, not as proof
of this fixture's ownership. Its material rationale, alternative rejection,
conditions and local-proof limits are preserved here and in the corrected
design; separate packet retention is unnecessary. New-branch comparison,
transfer order, actual-session placement, native independence, no-repair and
one-shot safeguards remain unchanged. No Human Acceptance is claimed.

### PR-L-01 automatic Plan Review return

Review target: corrected-plan commit `4f34f8497832e2556d9a95fe9241432453520591`,
parent and last stable Plan Review result `ca3ddad02dd5856c989eb97d99a306deae6e3856`.
Automatic return follows the owner-confirmed single correction. OpenSpec 1.8.0
preflight and Status passed; all four plan artifacts remain complete. Strict
validation and whitespace passed. The changed governed-work delta modifies
only the named attachment scenario of the already-reviewed full requirement;
it preserves its title and other scenarios. No accepted scenario is silently
omitted, and `skip_specs` remains absent for changed accepted behavior.

Preflight coverage is bounded to the wrong attachment success predicate and
its directly affected plan/evidence surfaces. Risk is checkout ownership and
archive safety; complexity is one public route with a revised read-only
postcondition. Uncertainty is the availability of a supported ownership
observation in actual fixtures; the plan requires unresolved, not false success,
if it cannot be proved. Reversibility preserves the pre-existing checkout.
The only credible smaller option, accepting any `worktree` label, is incomplete
because genuinely Paseo-owned worktrees use the same display. A different
create route, private metadata edit or checkout reconstruction adds risk and
contradicts Option B. Focused context-integrated Stage 1 inspects the single
normative scenario, proposal evidence, design route, tasks and installed
Paseo 0.8.0 source; no second external reviewer is dispatched. Stage 2 finds
no new plan contradiction. The correction restores the approved ownership
outcome while explicitly changing its verification requirement; the owner
confirmed that exact effect. Stable corrected plan for this bounded correction;
not delivered or accepted implementation.

Automated Evidence 1's branch-off claim and Evidence 4's transfer-order claim
remain unchanged. Evidence 2's attachment label-based success claim is
invalidated, and Evidence 3's live attachment proof remains open on both OSes.
The archived Linux fixture is not ownership/archive proof. Human Acceptance 1
remains pending. Current source checkout has unstaged Execute files, including
Windows task progress and evidence not in the corrected-plan commit. Apply
reports 9/12 in that dirty worktree; the committed plan itself leaves the
original execution progress pending. Neither is a completed delivery claim.
Execution may resume only after qualifying the corrected checkpoint and
remediating the helper/tests/guidance under the existing Execute authority;
no push, new fixture attempt or provider launch occurred in this review.
