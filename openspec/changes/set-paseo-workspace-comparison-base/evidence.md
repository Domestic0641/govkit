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
