# Delivery evidence

## Task 1.1 — bounded integration interface

Claim: root dispatch handles integration separately from updater fallback and
rejects unsafe or incomplete exact inputs before Git effects.
`node --test tests/default-branch-integration.test.mjs`: 2/2 pass.
`git diff --check`: pass. The command currently refuses valid execution until
tasks 1.2–1.3 implement Git behavior; these checks do not establish integration.

Minimum sufficiency: one parser/result module and a thin front door reuse root
Node dispatch. No orchestration framework or persistent state is introduced.

Writing reconciliation: help and docs/testing.md are for operators and source
maintainers respectively. Help puts required facts before effects; the candidate
“merge an approved branch” was rejected because it omits exact tips and workflow
authority. Test guidance was shortened to risk, apparatus, trigger and limits;
file/tier membership remains only in the executable inventory. This entry keeps
commands, results and the unimplemented-path limitation rather than claiming
end-to-end proof. No protected meaning was changed by rewriting.

## Task 1.2 — real Git integration path (Automated Evidence 1, partial)

Claim: the root command builds a no-ff merge with exact T/H parents, publishes
without force, independently reads it back and preserves caller HEAD/status and
untracked contents. `node --test tests/default-branch-integration.test.mjs`:
4/4 pass, including the actual root command and an advertised-old-tip refusal
followed by a separately invoked correctly bound push. `git diff --check`: pass.
The fixture supplies external repository identity and GitHub policy responses;
all actual ref/worktree effects use real Git and a disposable bare remote.
The initial fixture exposed Git URL rewriting in get-url; it was corrected at
the external identity boundary, not by skipping production safety predicates.
No live GitHub/Paseo or Windows proof is claimed. Cleanup of eligible source
residue remains task 2.4; this result proves only command-owned worktree removal.

Minimum sufficiency: direct Git calls, one command-local hook and independent
read-back satisfy the reviewed publication boundary without a service or lock.
The temporary hook is required because a pre-read alone cannot bind the old tip
advertised to Git push. Only known hook files and empty owned directories are
removed; failed merge worktrees remain available for recovery.

## Task 1.3 — refusal and recovery (Automated Evidence 1, partial)

`node --test tests/default-branch-integration.test.mjs`: 4/4 pass. The actual
command now exercises already-contained H, pre-fetch expected-default mismatch,
moved source, out-of-scope paths, required-PR policy, retained conflicted merge,
default movement during the second policy inspection, and client failure after
a completed push. The last case records exactly one push and resolves through
independent read-back. The default race preserves the competing default tip
and prepared recovery worktree. The hook-specific test separately rejects a
changed advertised old tip. No force, PR fallback or retry path exists.
Fixture external observations remain synthetic; Git effects are real and local.
Full evidence remains pending cleanup composition and final regression checks.

## Task 1.4 — canonical integration procedure

Operations now owns the ordered approval → exact facts → command → read-back →
cleanup route. Walkthrough against task 1.3 results: changed T returns expected
and observed identities before creation; conflict returns its worktree; required
PR stops; ambiguous client push resolves once by read-back. No consumer Git
recipe was added. `node --test tests/documentation-target-review.test.mjs`:
2/2 pass; `git diff --check`: pass. Cleanup detail is delivered in task 2.4.

Writing reconciliation: the Operations subsection is for workflow agents.
The first draft mixed command mechanics with caller duties; the final ordered
steps put approval and semantic requalification first, then command/result and
retention. A shorter “integrate safely” replacement was rejected because it
loses the caller T, exact parents and uncertain-push stop. Commands and schema
identifiers remain literal. Consumer changes remain their own tracked tasks.

## Task 2.1 — cleanup interface (Automated Evidence 2, partial)

`node --test tests/branch-cleanup.test.mjs`: 3/3 pass. Root dispatch rejects
conflicting selectors and incomplete local-only input, reports versioned
per-candidate results, selects all five families, excludes default/archive/other
branches and reports verified absence idempotently. Production-path fixture
observations use real Git and a public-interface fake Paseo inventory, not
all-true safety inputs. Removal guards and race hardening continue in 2.2–2.3.
The transient release identity is supplied as --operation-id by its owning
workflow and must match the assessment; it authenticates no owner assertion.

Writing reconciliation: cleanup help targets operators, leading with selectors,
then local-only limits, eligible families and release/retention. A shorter
“clean merged branches” alternative loses release and Paseo limits and was
rejected. No new durable registry or daemon was added.

## Task 2.2 — production ownership and release qualification

`node --test tests/branch-cleanup.test.mjs`: 3/3 pass. Actual command observations
cover all five released historical families, withheld/missing/stale release,
untracked and ignored recovery files, worktree locks, retained Paseo membership
and unavailable public inventory. Git containment, common-directory identity,
current/primary/nested/foreign placement and active-operation checks run in the
production path; release never overrides them. Public inventory is a bounded
process fixture; no daemon is contacted. Unknown inventory retains state.

The existing public launcher/parser are reused; no independent provider SDK or
persistent ownership registry is introduced. Release transport additionally
requires the current operation ID supplied by the caller. Its truth remains a
workflow assertion, not command-authenticated authority. Remote protection and
open-intake observations are fail-closed before deletion.

## Task 2.3 — exact removals and partial effects

`node --test tests/branch-cleanup.test.mjs`: 3/3 pass. Released candidates use
ordinary worktree removal, expected-old local update-ref deletion, normal remote
deletion with the advertised-old verifier, and independent absence checks.
The production race fixture moves the branch immediately after worktree removal:
the changed branch remains, worktreeRemoved is true, local remains retained and
the result is partial. This is not reported as all-state retention or success.
Ownership/occupancy are reobserved before subsequent ref effects. Unknown
observations stop removal. No force, prune or recursive removal is used.

The method remains the smallest reviewed boundary: Git ref transactions and
immediate observations, not a cross-process lock or claim of atomic filesystem
ownership. Arbitrary concurrent filesystem writers remain a disclosed limit.

## Task 2.4 — integration cleanup composition

`node --test tests/default-branch-integration.test.mjs`: 4/4 pass, now including
a released same-operation source in a separate plain worktree. Integration
publishes, invokes shared cleanup from its neutral owned checkout, removes the
bound source/worktree and then its own clean worktree. Current caller and
unknown/Paseo candidates remain retained. Separate cleanup tests establish
held-workspace retention. `node --test tests/documentation-target-review.test.mjs`:
2/2 pass; `git diff --check`: pass.

Writing reconciliation: Operations owns cleanup's ordered inventory, release,
effect and report path plus the exact transient shape. The draft's scattered
release conditions were consolidated before invocation. Harness now states
human-managed retention and only the creation-time temporary-test exception;
the obsolete ordinary archive-Direction path is removed. Shorter generic
“cleanup safely” wording was rejected because it hides assertion limits and
partial effects. No Issue transport or workspace teardown was performed.

## Task 3.1 — Capture direct intake

The shared improvement standard and Capture skill now route one disclosed
conditional approval through canonical identity, isolated packet checkpoint,
caller-qualified T and shared integration/cleanup. Walkthrough uses the actual
fixture's new source integration, already-contained result and moved-source/T
refusals: new capture follows B/H/T; enhancement creates a successor checkpoint;
ambiguous identity stops before write; declined publication retains local H.
These are instruction walkthroughs against command results, not claims of live
agent judgment. `node --test tests/documentation-target-review.test.mjs`: 2/2
pass. Full combined workflow evidence remains task 6.2.

Writing reconciliation: both targets are agent procedures. The old two-approval
PR sequence was replaced coherently at the canonical repository rule, while the
skill keeps its investigation/privacy/fidelity/local gates and links the shared
Git route. A shorter global “replace PR with merge” edit was rejected because it
would lose enhancement history and ambiguity/misroute duties. Advisory status,
unique identity, exact canonical repository and source-bounded repair remain.

## Task 3.2 — manual external Capture

Inspected the actual External Advisory diff: only Capture's repository-write
exception, its outbound instruction and candidate return boundary changed.
Issue preview, single-writer checks, publication/read-back and closure steps
remain unchanged. A manual candidate walkthrough carries complete sanitized
substance to local identity/privacy/fidelity/approval gates, without a repository
object or PR effect. No external action was run. Link tests pass (2/2).

Writing reconciliation: External Advisory and Capture target advisors/receivers.
The final wording states the concrete forbidden objects and local duties rather
than an abstract “read-only exception removed”; Issue transport remains distinct.
No recommendation, evidence or candidate substance is narrowed by the route.

## Task 3.3 — roadmap consumer

Roadmap Develop and Roadmaps disclose the conditional authoring/review/
publication/cleanup sequence and inventory/release batching. Operations keeps
B/R/T/P and exact packet-adoption verification, delegating only the Git mechanics
to integrate with caller-qualified T. Walkthrough against the successful merge,
pre-fetch drift and conflict fixtures preserves stable R pending on refusal;
no change A/C/archive procedure is introduced. Link tests 2/2 and diff check pass.
The combined named-path journey remains task 6.2, not a live strategy effect.

Writing reconciliation: the three agent targets now place conditional approval
before effects and the shared invocation after stable review. The duplicated
roadmap merge/PR algorithm was replaced with the canonical owner while local
strategy, packet bytes/source closure and semantic drift checks remain. A terse
link-only replacement was rejected because it hides these roadmap-only duties.

## Task 3.4 — installed owner entry points

Improvement guide, Getting Started, Kit README and lineage guide explain one
conditional approval, local-only scope, direct-policy stops, manual external
Capture and safe retention. Entry walkthrough follows owner request → exact
preview → approved local checkpoint → verified publication or concrete stop;
no manual GitHub merge or second routine approval is prescribed. Link tests
2/2 and diff check pass. Human usability remains Human Acceptance 1.

Writing reconciliation: these four owner-facing targets summarize action and
consequence and link Operations rather than copy its algorithm. The improvement
guide's former two-decision narrative was replaced as a coherent journey;
lineage's host-PR and ordinary Paseo archive route were removed while exact
checkpoint/history and strategy boundaries remain. Generic “automatic merge”
wording was rejected because it obscures policy, local-only and retention stops.

## Task 4.1 — verified-default updater base

Updater topology now resolves symbolic remote default, fetches T and recognizes
managed state in a detached T snapshot before already-current, collisions or
transformation. Caller state remains an overlap input. No-remote preparation is
explicitly local-only; it does not claim integration. The new focused test
`node --test --test-name-pattern='verified default rather' tests/osgk-updater.test.mjs`
passes: topic managed bytes and unrelated commits do not enter preparation,
prepared base is T and caller HEAD remains H. Existing updater tests passed
29/29 before this new case. A first edit accidentally touched applyInstallation's
non-Git helper; the focused suite exposed it and the exact change was reverted.
No guard was weakened to pass. Snapshot recognition is a temporary read boundary,
not a competing installation state registry.

## Task 4.2 — updater shared publication

publishPrepared now delegates exact B/H/T/paths and same-operation creator release
to integrate; no PR creation remains. CLI approval is before target bootstrap or
preparation and discloses the conditional sequence and limits. Decline returns
without target writes. Prepare-only/no-remote outcomes remain local; successful
cleanup cannot invalidate the incoming Pi diagnostic because it runs beforehand.
`node --test tests/osgk-updater.test.mjs`: 30/30 pass, including the exact shared
call/release contract. The obsolete PR test was replaced, not retained as a false
contract. Shared command suites: 7/7 pass, covering policy refusal and ambiguous
push read-back. End-to-end updater entry proof remains in task 6.2.

## Task 4.3 — updater regression safeguards

`node --test tests/osgk-updater.test.mjs`: 30/30 pass on the new base path.
Preserved cases cover release/candidate tuples, exact manifests, unsafe files,
managed blocks and surrounding bytes, ignored collisions, selected-tool entry,
incoming runtime/spec refusal and unchanged caller files. The added remote/topic
case inspects prepared tree/base and excludes unrelated topic content. The shared
publication test checks exact changedPaths and bound release. Diff inspection
confirms acquisition, transformation, incoming runtime and generation guards are
not replaced by the new integration helper. `git diff --check` passes. Native
Windows and genuine live authentication remain outside this Linux proof.

## Task 4.4 — setup documentation

Installed install-or-upgrade and source toolkit-setup now follow normal,
prepare-only, declined and blocked routes using verified default. Walkthrough
matches pre-write CLI approval, T recognition, shared publication/read-back and
creator cleanup. No PR instruction or caller-branch transformation base remains
in these two guides. Link tests 2/2 and diff check pass.

Writing reconciliation: the installed guide targets owners; the source guide
targets maintainers. Both replace the obsolete proposal/PR narrative with the
actual ordered journey, preserving separate runtime/store approval and recovery
limits. The owner guide summarizes results and links Operations; the source
explains recognition versus overlap and shared ownership without copying Git
steps. “Automatically applied” was rejected because it hides conditional policy
and explicit local-only boundaries.

## Task 5.1 — Completion and Initiate direct-only route

Operations, Change Complete and Change Initiate now stop on non-direct policy,
preserving cadence and legacy-token migration. Completion retains A/C/T/M,
archive/runtime/link/recovery and historical-roadmap checks; only its final cleanup
calls the shared command, after publication or explicit local-only M. No merge
migration to integrate occurred. Instruction walkthrough follows exact C merge
parents then cleanup; current/Paseo state remains retained. Combined actual
local-only rehearsal is retained for task 6.2 rather than inferred from prose.

Writing reconciliation: Completion's sequence was corrected so publication
precedes published cleanup. Duplicated PR/automatic-head-deletion recipes were
removed from Operations, retaining direct single-publication and recoverable
stops. Initiate keeps cadence/migration and explains the policy stop. Exact
A/C/T/M tokens and archive safeguards are retained for precision.

## Task 5.2 — related-document reconciliation

Inspected the design's related owner/consumer set. Operations and lineage now
explicitly require merge-not-rebase for qualified default updates; human-managed
Paseo retention is consistent across Harness, Completion and owner guides.
Root AGENTS and managed agents-block contain no contradictory integration route,
so both remain unchanged, preserving project-owned policy. Generated OpenSpec
skills are untouched. Issue transport is unchanged. Link/distribution tests:
4/4 pass; diff check passes. Remaining PR mentions describe legacy tokens,
read-only collision/ownership observations or explicit refusals, not alternatives.

Writing reconciliation: Operations/lineage additions put the action before its
scope and permission limit. The related guide/skill targets were compared with
the shared owner and unnecessary copied Git recipes removed. Required literal
policy tokens, lifecycle identifiers and local pre-action duties were retained.
No generic document sweep, roadmap write or managed-entry churn was needed.

## Task 6.1 — executable inventory and testing guidance

New real-Git command groups are in the integration tier; docs/testing.md records
risk, apparatus, trigger and limitations, and updates updater/policy purposes.
Inventory inspection found two pre-existing unlisted focused files; registering
them closes the reviewed exactly-one-tier obligation without editing their
unrelated test content. `node --test tests/local-residue.test.mjs tests/frame-cli-mode.test.mjs`:
11/11 pass. Executable inventory comparison reports every tests/*.test.mjs in
exactly one tier. No new proof framework or prose-presence assertion was added.
Writing reconciliation: testing guidance keeps group rationale, not file lists;
the simplified risk/method/limitation account replaces stale PR/archive claims.

## Task 6.2 — combined journey (Automated Evidence 1–3)

`node --test tests/default-branch-integration.test.mjs tests/branch-cleanup.test.mjs tests/osgk-updater.test.mjs`:
38/38 pass. A subsequent focused integration run adds named Capture and stable
Roadmap paths and passes 4/4: exact packet content, T/H (roadmap T/R) parents,
verified default and released plain-source removal are asserted through root
CLI. The combined updater cases perform real entry approval/decline, isolated
install, shared publication/cleanup and topic-started upgrade excluding topic
content. Completion creates its own no-ff T/C merge, invokes local-only cleanup
and verifies remote default is unchanged. Sweep removes released manually merged
candidates across five prefixes. All refs and worktree effects are disposable.

Approval walkthrough: Capture previews exact packet/checkpoint/default/cleanup;
enhancement preserves a predecessor commit; ambiguity/decline stops before the
unapproved effect. Roadmap previews authoring/review/conditional publication,
passes stable R with exact strategy/packet scope, and retains R on policy/drift.
Updater entry calls confirmation once before target writes; decline preserves T.
Completion retains acceptance/archive/A/C/T/M and only delegates final cleanup.
External Capture transfers complete sanitized substance manually. These are
instruction walkthroughs paired with executable results, not live agent or
Human Acceptance observations. No production packet, roadmap, remote or Paseo
workspace was mutated.

Limitations: bounded process fixtures supply GitHub identity/policy and public
Paseo inventory. The real updater entry fixture supplies structured upstream
runtime observations to isolate orchestration; existing real-runtime/preflight
regression groups own package admission. Linux proof is not native Windows,
live credentials, arbitrary assertion truth or universal filesystem race proof.
Conflict/race fixture recovery worktrees are inspected before any test disposal;
failed-run diagnostic locations remain temporary test-owned state, not project
cleanup candidates. Broad evidence and independent review remain pending.

## Task 6.3 — regression qualification (Automated Evidence 4)

- `./osgk-test`: 75/75 pass.
- First `./osgk-test --integration`: 158 pass, 2 fail, 2 skip. Failures were missing
  worktree-local Pi SDK dependency and stale generated source-identity metadata.
  No implementation failure was hidden or relabelled.
- Reused the primary checkout's existing node_modules through a temporary local
  symlink; no download, package install, lifecycle script or global change.
  Regenerated the derived action HTML with its canonical generator. Its diff
  contains only four sourceIdentity values, not manually authored guidance.
- Focused catalog tests: 4/4 pass; runtime tests: 103/103 pass.
- Second `./osgk-test --integration`: 262 pass, 0 fail, 2 explicit platform skips.
  Native Windows ACL and unavailable platform behavior remain unqualified.
  Recovery used one broad rerun inside the plan's 30-minute/two-retry limit.
- Strict `openspec validate merge-approved-changes-without-pull-requests --strict`:
  pass. Link/distribution checks: 4/4 pass. `git diff --check`: pass.

Final narrow corrections sanitize Git failure text (no raw credential-bearing
stderr), snapshot caller HEAD/branch/index/staged/working/status, run cleanup for
already-contained tips, and add success-only fixture disposal after inspecting
recovery state. Focused integration rerun: 4/4 pass; updater/cleanup composition:
34/34 pass. These checks cover the changed shared Git boundary; broad results
remain applicable to unchanged runtime/distribution code. No further broad rerun
is needed for error presentation and fixture teardown. Failed fixture diagnostics
are retained; successful new runs dispose only their own exact temporary state.
No Linux result is represented as native Windows, live GitHub or assertion truth.

## Task 6.4 — Human Acceptance 1 preparation

Automated Evidence 1: supported within tested disposable-Git conditions for exact
parents/scope, non-force publication/read-back, caller preservation, drift/policy/
conflict/uncertainty stops. Automated Evidence 2: supported within fixture Git and
public-inventory conditions for five-prefix release, retention, exact removals,
partial race reporting and absence. Automated Evidence 3: supported within tested
entry/command conditions for conditional updater approval, Capture/Roadmap scoped
publication, topic upgrade, retained Completion merge and manual-merge sweep;
workflow judgment remains an instruction walkthrough. Automated Evidence 4:
fast/integration/strict/link/distribution checks passed with the stated platform
skips and local dependency setup. No claim is extended to live policy, credentials,
arbitrary release truth or native Windows.

Human Acceptance 1 remains pending independent Change Review and owner judgment.
Prepared walkthrough for that later gate:

1. Read the Capture/roadmap/updater preview: exact writes/checkpoint, required
   review, conditional default publication and safe cleanup appear in one grant.
2. Inspect the successful journey's exact merge/default and packet contents;
   no GitHub merge or routine owner-calculated ref is needed.
3. Inspect local-only/declined approval, policy/default drift refusal and partial
   cleanup diagnostics. Verified publication is distinct from intentional retention
   and uncertain failure. Paseo-held or still-needed state remains untouched.
4. Decide whether that approval flow and diagnostics satisfy the intended burden
   reduction. If not, identify the exact unclear step; a disposable walkthrough
   may supply residual evidence without authorizing production capture/deletion.

This prepares, but does not request, infer or record acceptance. No acceptance,
completion, archive, publication or production cleanup was performed.

Writing reconciliation: the evidence summary and walkthrough target the later
owner decision. Claims are separated by stable labels and conditions rather than
collapsed into “all tests passed”. The practical four-step walkthrough replaces
a metadata-first version while retaining limits, safe alternatives and the
independent-review prerequisite. Every materially revised authored durable target
is accounted for in task entries; generated HTML is retained byte-for-byte from
its generator, with only derived source identities changed.

## Execute checkpoint and factual handoff

Run: owner-invoked Execute, Pi session 01a141be-7529-7593-a63c-04f67a0bbf0a.
Immutable reviewed-plan base b4334c58c5af005b39abe180f28900c3675d525b.
Tasks 1.1–6.4 are delivered; exact paths are the staged diff against that base.
Direct effects: two bounded CLI commands, shared Git/release predicates, default-
based updater and thin consumer/documentation adoption, focused tests/inventory.
Evidence dependencies are this plan/review, disposable Git observations and named
suites above. Prior PR intake/publication and caller-HEAD preparation claims are
replaced; acceptance/archive/runtime/privacy/Issue duties remain preserved.
No roadmap or accepted-spec bytes, generated OpenSpec skills, settings, live
remote or Windows state are in the delivery. The known archive-rehearsal
spec merge conflict remains a later qualification concern, not waived.

No working commit exists for this Execute run. Select one first `execute:`
commit, message `execute: add direct integration and released branch cleanup`.
Stage only exact delivery/task/evidence paths; exclude the temporary local
node_modules symlink and remove it after qualification. Preserve all relied-upon
planning checkpoints. The frozen commit/tree and full diff supply automatic
Change Review Preflight; this Execute record selects no review mode or reviewer
and makes no stability claim. No publication is requested by checkpointing.

## Automatic Change Review Preflight continuation

Execute froze delivery c9f105699d1eae7d2fa550a5a21fcd1bb6a8ea23, tree
37d8b3678cc366fd56269886d3ca0fbee0f0ab00, and immediately entered Change Review
without returning control. Fresh runtime, Status/Apply and session placement
checks pass; CLI reports 22/22 complete. findings.md preserves the full factual
packet, new/Deep scope assessment, isolated Stage 1 requirement and missing
owner reviewer selection. No Stage 1, independent stability or acceptance is
claimed. Preserve c9f10569 and checkpoint only this continuation plus findings.md
as one terminal Execute-prefixed review-record successor. No push is authorized.

## Opus 5.5 / medium isolated review and Stage 2

Owner selected “Opus 5.5 medium”; selected/requested/observed pair matched under
pi-reviewer. Session bc3b80a6-55bf-4511-9396-3e4e709ce101 completed, stop/archive
cleanup true, repository post-check completed. Full advisory return and presiding
dispositions are preserved in findings.md. The containment limit includes pushes,
outside-worktree writes and other branch/worktree/stash effects; no OS sandbox
claim is made. No implementation mutation occurred during this review.

The reviewer supplied eight findings. Stage 2 accepted blocking qualification,
history, caller protection, approval-scope, interface and evidence corrections,
qualified the inaccurate always-partial subclaim, deferred optional headless
flag redesign and accepted the redundant predicate simplification for the same
batch. Native ownership evidence, default-history attribution and canonical /
local-default inputs require a reviewed plan correction; owner approval is
pending. The exact proposed meaning, preserved safeguards, write set and
Update -> Plan Review -> Execute -> Change Review sequence are in findings.md.

Supersession: 22 checked tasks and prior passing test counts do not establish
stable delivery. Automated Evidence 1 is contradicted for approved topics merging
default and potentially released current callers. Complete Evidence 2/3 claims
remain inconclusive for missing negative cases, native hosts, approval scope and
real manual-merge sweep; code-inspection-only guards are not executed proof.
Evidence 4 remains the actual recorded check results, with platform and fixture
limits. Existing represented successes/refusals are preserved, not retracted as
if their runs never occurred. No Human Acceptance is requested or inferred.

Stage 2 performed source/fixture inspection only; it ran fresh OpenSpec preflight,
Status/Apply and exact-session qualification for record safety. No new functional
reproduction is claimed. Preserve the reviewed checkpoint; checkpoint only the
two review records in an Execute-prefixed successor. Await the one protected
correction decision before shared-boundary implementation resumes.
