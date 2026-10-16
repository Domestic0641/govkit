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

## Remediation 7.1 — qualified default history and protected caller

`node --test tests/default-branch-integration.test.mjs`: 4/4 pass. New actual
root-command cases merge current default into the source topic, preserve unrelated
default content and publish only approved topic paths; reject unapproved exclusive
history hidden by a later revert; and invoke from a released linked source
checkout while preserving that checkout and retaining it during neutral cleanup.
The scope checker qualifies one merge base, inspects exclusive topic commits
against qualified default/first parents, rejects octopus ambiguity and retains
actual T..M checks. Caller protected paths are carried into every cleanup assess.
An old fixture checked out-of-scope input only after the tip was already in T;
its expected refusal was corrected to already-integrated (no new effect), with
the new exclusive-history case supplying real refusal proof. Earlier represented
push/drift/conflict observations remain applicable. No live effect or new state
mechanism was added. This addresses Findings 2–3 within the corrected plan.

## Remediation 7.2 — release identity, native evidence and local default

`node --test tests/branch-cleanup.test.mjs`: 3/3 pass. Production command tests
now build release against the primary canonical repository while invoking from
neutral, explicitly reject a checkout-relative mismatch, exercise missing native
assertion and contradictory provider-session signal retention, then remove an
exact released historical native candidate with no Paseo launcher/service. The
local-only test uses explicit main/M after renaming origin to upstream and proves
remote main unchanged. Existing installed-unavailable inventory retention passes.

Canonical common-directory checks remain mandatory. Native absence is admitted
only with bound creator/owner provenance, launcher-not-found, no PASEO_* signal
and no relevant provider metadata. Local-only no longer infers primary/origin.
The tautological all-true local-residue layer and its unnecessary roadmap producer
extension were removed; observable safety predicates remain in the production
path. Updater creator release now includes native provenance and canonical identity.
No registry, authenticated-assertion claim or live provider operation was added.
Help now lists release/operation and local-default inputs; full guide reconciliation
is task 7.4. No other finding is marked resolved by this narrow proof.

## Remediation 7.3 — independent updater approved scope

`node --test tests/osgk-updater.test.mjs`: 31/31 pass. Before target writes,
preview resolves qualified default/predecessor inventory, incoming destinations,
managed AGENTS/state, exact selected generation-profile workflow files and install
root config. It discloses removals/generated files and freezes that independent
set. Preparation refuses default drift and proposed/staged paths outside scope;
publishPrepared rechecks actual base..commit effects and passes approvedPaths,
never actual changedPaths as approval. Unsupported workflows/discovery roots stop.

The real updater entry fixture now generates an explicitly disclosed skill,
refuses an unexpected generated file before any default publication, successfully
installs with one approval and then upgrades while previewing/removing a predecessor
managed file. Caller HEAD remains unchanged and prepared residue cleanup succeeds.
Runtime observations in this orchestration fixture remain synthetic; real-runtime
regression groups retain their separate claim. Existing acquisition, collision,
managed-block, exact runtime and topic-base tests pass unchanged. No new flag,
package, registry or publication mechanism was introduced. Finding 5's circular
scope premise is replaced by an independently derived set, not a broader wildcard.

## Remediation 7.4 — help and consumer reconciliation

Operations now owns canonical primary/common-directory identity, explicit mismatch,
native creator/owner assertion plus provider precedence, protected original caller
and primary paths, and --default-branch qualification without remote access.
Completion supplies the exact local default/M; Capture and Roadmap link the shared
release conditions. Install/upgrade and source setup guides disclose independent
pre-write path/removal/generated scope; lineage and test guidance retain the same
boundaries. Integration help includes release/operation inputs; cleanup help lists
local default. Existing headless --prepare/--publish semantics remain documented;
no new flag or authority mechanism was introduced. Updater uses canonical release
identity while still targeting its original caller for snapshot/protection.

Link/distribution tests: 4/4 pass; diff check passes. Same-context rewrite covered
Operations, affected skills, owner/setup/lineage guides and test guidance. It puts
required identity/native/default conditions before invocation and replaces copied
rules in consumer skills with the canonical link; literal options and assertion
limits remain explicit. This is documentation/procedure proof, not a claim of
human comprehension or provider absence. Human Acceptance stays pending.

## Remediation 7.5 — replacement safety and journey evidence

`node --test tests/branch-cleanup.test.mjs tests/default-branch-integration.test.mjs`:
7/7 pass. The sweep now follows a real content-bearing topic commit and a verified
no-ff manual merge with exact parents, then removes released contained tips across
five prefixes; the old candidates-at-T construction is no longer its proof.
Actual root-command retention cases cover uncontained and divergent tips,
current/primary, nested/foreign, missing/prunable/duplicate registration, lock,
untracked/ignored recovery, active merge, withheld/stale release, held/failed /
malformed provider evidence, protected branches and open intake. Missing admin
registration cannot substitute a branch-only candidate into a path-bound release.

The remote-deletion race moves the advertised ref immediately before Git push:
command-local expected-old verification refuses deletion, preserves the moved
remote tip and reports the already-completed local removal plus observed remote
identity. Existing local-ref movement proof remains. Native owner and creator
release both run with no launcher/service; missing native/end-of-use and provider
signals retain. Local-only explicit default works after origin is renamed and
leaves remote default unchanged. A released linked source caller now has dirty
tracked and staged content: original HEAD, file contents, index bytes and status
survive publication and neutral cleanup retention.

These are actual temporary Git/admin observations with bounded external policy /
public-inventory process responses, not all-true safety predicates. Administrative
fault construction is limited to the fixture; no source/provider state changes.
Successful fixtures inspect recovery and dispose only their own state; failed
runs retain diagnostics. Earlier exhaustive claims withdrawn by Stage 2 remain
historical; this entry supplies the named replacement cases, not universal
race freedom, authenticated owner assertions, live policy or Windows proof.
Updater entry scope/removal/generated/refusal results are recorded under 7.3.

## Remediation 7.6 — corrected delivery qualification and return packet

`./osgk-test`: 75/75 pass. `./osgk-test --integration`: 262 pass, 0 fail, 2
explicit platform skips (264 total). Both required tiers ran after the shared
Git/native/approval changes and passed on the first broad attempt. Existing local
Pi dependencies were borrowed through a temporary worktree symlink; no package
install, network acquisition or global setting change occurred. The symlink is
removed before checkpoint. Strict OpenSpec validation, delta Show/direct prior
comparison, link/distribution checks (4/4), generated catalog --check and diff
check pass. No accepted-spec, roadmap or generated OpenSpec workflow bytes changed.

Final exact-diff inspection found an editorial insertion had also expanded a
quoted section-heading reference in Capture/Roadmap's external-advisor passage.
Only that accidental duplicate was removed; both actual procedure additions and
read-only advisor boundaries remain. Focused link/distribution checks passed again.
No broad code proof was invalidated by that documentation-only repair.

Replacement claim reconciliation:
- Automated Evidence 1: supported within tested real-Git conditions for qualified
  default imports, hidden-unapproved-topic refusal, exact publication and original
  source caller HEAD/index/staged/working preservation; no universal ancestry or
  external-writer guarantee is claimed.
- Automated Evidence 2: supported within named production-path fixtures for
  native creator/owner release, unknown/provider precedence, canonical identity,
  listed unsafe/admin/ref/remote cases, partial effects and genuine merged sweep.
  Assertions are not authenticated; unknown state still retains.
- Automated Evidence 3: supported within tested entry/command conditions for
  independently disclosed updater file/deletion/generated scope, unexpected-output
  refusal, one approved unchanged sequence, verified-default/topic exclusion and
  explicit local-only default without remote effects. Capture/Roadmap agent
  judgment remains a walkthrough paired with command results, not a model trial.
- Automated Evidence 4: the actual broad/narrow check results above, with Linux /
  fixture limits and native Windows skips. Passing checks are not acceptance.
- Human Acceptance 1: still pending stable Change Review and explicit owner
  judgment. The prior four-step walkthrough now additionally inspects protected
  source invocation, native retained/success diagnostics and independent scope.
  No production capture, merge, historical cleanup or Windows action is authorized.

Minimum sufficiency: retain the two commands and bound transient evidence; remove
the all-true wrapper, avoid service/registry/extra approval flag and reuse existing
bounded fixtures. Same-context rewrite reconciled all actual revised help,
Operations/consumer skills, owner/source guides, testing rationale and evidence.
The coherent procedural additions were retained with exact options/provenance;
repetitive quoted insertions were removed. No protected meaning changed outside
the owner-approved corrected plan. Historical superseded claims and failures stay
visible; no reviewed disposition is silently overwritten.

Execute factual correction packet: immutable correction base 5c0b10ba, corrected
plan 91444b76 with stable Plan Review recorded at 5c0b10ba; prior reviewed delivery
5a2250d5 and first delivery c9f10569 remain preserved. Tasks 7.1–7.6 complete the
approved remediation. Exact changed paths/effects are the forthcoming scoped
execute: diff. Findings 1–6/8 have delivered corrections/proof for Review to assess;
Finding 7's optional flag remains deferred. Evidence dependencies are the corrected
plan, findings.md Stage 2, production-path observations and these check results.
Invalidated old universal claims are replaced only within stated tested conditions;
runtime/privacy/Issue/acceptance/archive/strategy and no-force/no-retry boundaries
remain preserved. The known spec/generated-HTML archive-rehearsal conflicts remain
a later actual-integration concern, not passed or waived. No new reviewer launch,
publication or stability decision is made by Execute.

Checkpoint decision: no working correction commit yet; create one execute:
successor for exact implementation/docs/tests/task/evidence paths, preserving
all substantively reviewed predecessors. Message: execute: repair reviewed
integration and cleanup boundaries. Then automatically enter originating Change
Review Preflight; do not stop at the checkpoint or infer Human Acceptance.

## Exact follow-up 8.1 — Review Finding 9

`node --test tests/default-branch-integration.test.mjs tests/osgk-updater.test.mjs`:
35/35 pass. The final strengthened history-only rerun passes 4/4: an earlier
source parent is already published, a newer default adds an unrelated file, the
source merges that default with exact earlier-source/new-default parents and
then adds only its approved enhancement. The fixture asserts that comparison
against the older parent would include the default-only file; integration now
chooses the unique most-descendant qualified parent and preserves that file.
Incomparable qualified parents still stop. Existing hidden-history, caller/index,
policy/drift/ambiguous-push tests remain in the same production command fixture.

The updater fixture supplies a mismatched frozen approved base and records actual
Git worktree-add calls through the existing process boundary. It asserts the
approved-default-moved refusal and absence of any add call before the ordinary
successful topic upgrade. Both prepare helpers now compare approved default
immediately after qualification, before recognition or branch/worktree effects;
staging/publication retain their independent scope checks.

Strict validation and diff check pass. Unaffected 75-fast/262-integration-pass
results (2 platform skips) remain applicable to the same cleanup/runtime /
distribution boundaries; the changed history/updater surfaces received their full
focused groups. No unrelated broad rerun, new apparatus, live effect, permission
or plan meaning was added. This is the one bounded follow-up to the correction,
not a new correction cycle. Source assertions, native Windows and live-provider
limitations remain. Human Acceptance is still pending Review stability.

Writing reconciliation: this evidence targets the reviewer and owner interpreting
the exact edge proof. The counterexample conditions are stated before the result;
commands, counts, old-parent distinction and no-add observation are retained.
A shorter “edge tests pass” formulation was rejected because it hides whether the
fixture distinguishes the defective method. Incoming findings.md is preserved as
exact Review-owned provenance and its dispositions are not edited by Execute.

Checkpoint/handoff: preserve substantively reviewed efb24acd; create one execute:
successor with only integrate/updater, their focused tests, task/evidence and the
qualified incoming findings record. No other dirt or publication. Immutable base
for this follow-up is efb24acd, corrected plan remains 91444b76/5c0b10ba. Completed
ledger item 8.1 implements Finding 9's two exact realization steps; all prior
finding/evidence limits remain for originating Change Review to assess. Enter
Review Preflight immediately after checkpoint without returning control.

## Final bounded review observation — actual startup cwd

At reviewed follow-up 502251b2, Review ran one temporary production cleanup
observation from worktree A with --target neutral B, exact release and explicit
local-only default/M. The observed result was exit 0 / assessed / local removed /
worktreeRemoved true / verified, while A (the actual process cwd) no longer existed.
The reproduction used real local Git and bounded public-inventory output only;
no live host/provider/remote or user work changed. Its exact private fixture was
inspected and disposed by the observation. findings.md Review Finding 10 preserves
conditions, result, diagnosis, exact proposed correction and required proof.

This disproves the universal current-checkout claim beyond the earlier --target-
source cases. Automated Evidence 1/2 is contradicted for target override; Evidence
3 remains incomplete for that invocation boundary. Other represented test results
and Evidence 4 remain genuine, with their limits. Finding 9's two narrow edge
proofs remain valid. No Human Acceptance or stable delivery is recorded.

One consolidated and one follow-up correction cycle have run. The convergence
gate now requires an owner decision before a third, even though the exact proposed
fix stays within approved safety meaning. Review writes only this continuation
and its findings record, preserving 502251b2; no code/tests/ledger are changed.
Current result is blocked on permission for one additional bounded startup-
checkout correction-and-review cycle, not on routine Git work for the owner.

## Additional-cycle approval and model continuation

Owner approved the exact Finding 10 startup-checkout correction and one additional
correction/review cycle, requesting Opus 5.5/high then superseding it with Opus
5.5/low. findings.md preserves the verbatim direction and bounded receiving route.
Fresh pi inventory lists claude-bridge/claude-opus-5-5 with low supported.
Only review records are changed here. No further implementation, proof, acceptance
or model runtime identity is claimed. Checkpoint before the one helper-managed
lifecycle handoff; the receiver independently qualifies admission and scope.

## Task 8.2 — startup-checkout protection (Review Finding 10, owner-approved cycle)

Authority: the owner approved one additional bounded Finding 10 correction and review cycle
(findings.md, "Owner-approved additional cycle"). Executor: fresh Pi session,
claude-opus-5-5 low, base 13c11237.

Correction (`.openspec-kit/lib/branch-cleanup.mjs`): `cleanupBranches` now
observes the actual process startup checkout with `git rev-parse
--show-toplevel` from `process.cwd()` (locale pinned to C), canonicalizes it and
binds its Git common directory. When that common directory matches the
repository being cleaned, the checkout joins the selected target, primary and
caller-supplied `protectedPaths`, and every `qualify` recheck uses that
combined list. `--target` therefore no longer redefines or erases the startup
checkout, and integrate's neutral cleanup inherits the same protection in-process.
When startup is outside any repository, nothing is protected and nothing is
granted (`startupCheckout: null`). Any other qualification failure stops the
whole command before removal. The result reports `startupCheckout`. There is no
new option, ref, registry or provider operation.

Automated Evidence 1/2 (Finding 10 regressions):
- `tests/branch-cleanup.test.mjs`: the real `./osgk branch-cleanup` runs with cwd
  inside released worktree A and `--target` B (local-only, exact release).
  Exit 0, A retained ("current primary"), no worktree removal; A's HEAD,
  `ls-files -s` index, clean status, branch ref and the full worktree list are
  unchanged. The same release run from a non-repository cwd removes A, which
  shows that outside-repository startup grants no extra protection.
- `tests/default-branch-integration.test.mjs`: the real `./osgk integrate` runs
  with cwd in released source worktree A and `--target` caller B. Integration
  succeeds and cleanup retains A ("current primary"). A's HEAD, ref, staged
  file, dirty working file, raw index bytes, porcelain status and the worktree
  list are unchanged.
- Red check: when the startup term is temporarily removed from `protectedPaths`,
  each new case fails (cleanup 2/3, integration 3/4). The source was restored
  and verified.

Affected checks: branch-cleanup 3/3; default-branch-integration 4/4;
osgk-updater 31/31; `./osgk-test` 75/75; strict `openspec validate` valid;
`git diff --check` clean. `./osgk-test --integration`: the first run had 159
pass, 1 fail and 2 skips. The failure was `agent-action-runtime` (missing
worktree-local `@earendil-works/pi-coding-agent`), the environmental gap
recorded earlier. The rerun used the same recorded remedy, a temporary symlink
to the primary checkout's existing `node_modules` that was removed afterwards,
and gave 262 pass, 0 fail and 2 explicit platform skips. Runtime/distribution
evidence is unchanged and reused.

Limitations: Linux only; no Windows, live, provider or publication action.
The two deliberate red runs may have left test-owned
`/tmp/osgk-*-test-*` fixtures. They can't be separated reliably from residue
that other sessions left in shared `/tmp`, so none were deleted. Startup
identity is the process cwd at the time `cleanupBranches` runs; the commands do
not `chdir`. Human Acceptance 1 and independent review remain pending.

## Change Review — Finding 10 cycle result

Context-integrated bounded review of 6d2f53bf. Findings.md records the Stage 1
edge-case observations (outside-repository, inside-`.git` and deleted cwd) and
the Stage 2 disposition. Automated Evidence 1/2: supported within tested Linux
disposable-Git conditions, now including target override from a released
startup checkout. Automated Evidence 3: complete for this surface. Automated
Evidence 4: refreshed per Task 8.2. Limitations are unchanged: no
native Windows, live provider, credential or authenticated-release claims;
known archive-rehearsal conflicts remain a later integration concern. Human
Acceptance 1 is pending explicit owner judgment using the Task 6.4 walkthrough
plus the protected startup-invocation diagnostics.

## Human Acceptance 1 — owner decision

After a plain-language explanation of the four-step walkthrough (Task 6.4) and
the startup-checkout fix, the owner answered "I accept" (2026-10-16). Human
Acceptance 1 is accepted for stable reviewed delivery 6d2f53bf, recorded at
9acd606d. Acceptance does not authorize completion, archive, integration,
publication or cleanup; those require Change Complete under its own approval.

## Change Complete — practice archive stopped (merge conflict with main)

Owner direction "Complete" after Human Acceptance 1. Accepted checkpoint A =
3b7d703f. Fetched target T = origin/main 64f840cf, which is not contained in A.
Its newer commits include completed changes
report-governance-reset-on-kit-source-change and
prevent-late-completion-whitespace-stops, plus roadmap
owner-configured-models-toward-automated-lifecycle-handoffs.

Rehearsal: `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change
merge-approved-changes-without-pull-requests --target-ref 64f840cf… --json`
(it used the same temporary link to the primary checkout's `node_modules`, which
was removed afterwards). Result `merge-conflict` on
`.openspec-kit/docs/generated/governance-actions.html`,
`openspec/specs/change-completion/spec.md` and
`openspec/specs/governed-work/spec.md`. This confirms the archive conflicts that
earlier reviews recorded. No roadmap Status edit was prepared, so the rehearsal
ran without `--roadmap-file`. This is a conflict with T itself, not a
roadmap-only conflict.

Effect: stopped before the real archive. The change remains active. There was
no spec sync, archive, link rewrite, roadmap write, integration, publication or
cleanup. Required route (changed-base scenario): Change Execute incorporates T by
merging main (not rebasing) and resolves the three conflicts, regenerating the
HTML with its generator. Change Review then requalifies acceptance on the new
checkpoint A, and Change Complete restarts. Human Acceptance 1 covers 6d2f53bf
delivery. Review decides whether the merge changes accepted behaviour enough to
need it again.

## Changed-base reconciliation — Execute delivery

Owner authorized the transferred changed-base reconciliation, then review and
completion. Preserved handoff checkpoint 0659b6c7. Verified canonical Git and
actual Paseo session placement; OpenSpec 1.14.1 preflight passed. Remote read
confirmed main T = 2016f042b49f87d9ee7638f848ecf7333f5c2413. The two commits
after the prior rehearsal target 64f840cf add only improvement packets.

Merged T without rebasing at 1ceaa936fd725722c1565c09c2dda9878861339b. The only
Git conflict was generated governance-actions.html; running its canonical
generator resolved it. Generated output equals T and generator --check passes.
The Completion/Operations/Harness merges preserve both direct-only integration
and newly accepted rehearsal/whitespace/session-launch safeguards. No delivery
command implementation, delta, task, or roadmap strategy was revised. Default
history imports remain attributable to T, not new topic scope.

Automated Evidence 4 affected proof: strict change validation and both cached
and working diff checks passed. Focused archive-rehearsal/Pi-extension tests
passed 34/34. The combined invocation could not load agent-action-runtime tests
because this worktree lacks node_modules; with a temporary symlink to the
existing primary dependency directory, its 106 tests passed. Removed the link
afterward; no dependency install or host action occurred.

Practice archive against T passed at 1ceaa936: synchronized-spec and full
prospective-integration whitespace checks both returned 0, no findings, no
normalization or preserved-evidence exception. The previous spec conflicts are
resolved by importing their accepted main counterparts before applying deltas.
The helper left real specs/change/index/refs unchanged. This is rehearsal only,
not real archive or publication.

Scope packet for automatic Change Review: predecessor 0659b6c7, delivery
1ceaa936 plus this evidence successor; imported T history and regenerated HTML,
with this execution record. Automated Evidence 1–3 command behavior and Linux
limitations are unchanged; Evidence 4 affected main-runtime/rehearsal proof is
refreshed. All 30 CLI tasks remain complete. Review must assess compatibility
and prior Human Acceptance 1, not infer a new owner acceptance.

Writing reconciliation: this execution record was shortened to distinguish the
merge, dependency-load failure, corrected test invocation and rehearsal from
real completion. Exact identities, counts, limits and review responsibility
are retained. Generated HTML is source-derived and was not prose-edited.

## Change Review — changed-base return

Automatic Preflight: bounded return from 0659b6c7 to 8fb12e3f; trustworthy
Execute packet, unchanged plan and complete 30/30 CLI ledger. Context-integrated
Stage 1 selected because the change imports qualified default history and
resolves generated output, not a new delivery. Fresh runtime, root and exact
Git/Paseo placement checks passed (the helper requires the full commit ID).

Stage 1: compared imported Completion/Operations/Harness guidance with the
existing direct-only/retained-Paseo contract. Both sets of conditions survive.
Generated output matches its sources; imported runtime/rehearsal modules match
T exactly. No new integration/cleanup/updater implementation or lasting
coordination mechanism was added. The smallest faithful reconciliation is the
merge plus source-derived generation already delivered.

Compared current accepted change-completion/governed-work changes with this
change's delta operation boundaries: newly accepted rehearsal/whitespace and
helper-first launch requirements are outside replaced requirement blocks and
remain present. The pinned archive rehearsal applies all eight deltas and
strictly validates the projected specs successfully. Existing reconciliation
accounts for unchanged removed/modified requirements; no scenario is silently
removed by this return. No skip_specs contradiction exists.

Stage 2: no new blocking finding. Completeness is 30/30; correctness and coherence
for the changed surfaces are supported by direct comparison and refreshed
proof. Automated Evidence 1–3 remain supported within their previously tested
Linux conditions; Automated Evidence 4 affected runtime, extension, rehearsal,
generation and strict-validation checks passed as recorded above. No native
Windows, live-provider or credential/release claim is added. Confirmed outcome
remains achieved without shifting Git bookkeeping to the owner.

Human Acceptance 1: preserve the explicit prior owner acceptance. The merge
changes no accepted integration/cleanup/updater interaction or its usability
observation, and adds only existing main safeguards to completion. No repeat
observation or inferred new acceptance is recorded. Delivery is stable; this
record's successor is the new accepted A for the owner-authorized Completion
restart. Earlier relied-upon commits remain reachable.

Writing reconciliation: the review assessment was rewritten to separate reused
proof, direct compatibility judgment, and the preserved owner decision. Exact
acceptance scope and platform limitations were retained rather than shortened
into an unconditional all-tests or all-platforms claim.

## Change Complete — archive and integration preparation

Accepted A = 763863f88222788b5bd62d1c8bc8e3e2d594721c; qualified T =
2016f042b49f87d9ee7638f848ecf7333f5c2413. Owner's completion restart covers
this continuation; balanced publication policy and current direct-eligible
GitHub policy apply. Canonical Git/Paseo placement and fresh 1.14.1 preflight
passed. No remote topic ref exists. Recovery checkpoints are all ancestors.

Historical-roadmap/packet guard: A differs from T on no roadmap or improvement
path. Prepared only item 1's whole Status entry in
roadmaps/direct-integration-and-clean-branches/roadmap.md from T, replacing
Proposed with Done and the dated archive link; original entry was Proposed.
Other strategy and packet bytes remain T-identical. Other items remain Proposed;
no new strategic consequence is identified beyond this authorized Done edit.

Link inventory: proposal has local design/tasks links, two outbound roadmap
links and one adopted-packet link; design has local proposal/reconciliation
links. Local links remain valid after move; adjusted only the three outbound
proposal links by one parent level. No executable dependency or incoming link
to the retiring active directory was found. Historical identity mentions are
not active-path dependencies.

Practice archive including the prepared roadmap file passed: both raw
whitespace checks returned 0 with no findings, exceptions or normalization.
Real pinned archive ran once and succeeded without warnings: 43 added,
36 modified, 48 removed requirements, zero renames, all eight capability deltas.
Active directory is absent; the sole archive is this dated directory.
Pre-existing current-main rehearsal/whitespace and session-launch requirements
remain accepted alongside the applied deltas.

Completion creates C as a descendant of A. The final-tree checker and strict
spec validation must pass before the one authorized default publication.
Current/Paseo-held branch and workspace are intentionally retained; no live
historical residue release or deletion is authorized. Verified Git refs, not
a post-publication evidence successor, will establish M/publication.

Writing reconciliation: outbound link destinations preserve their original
targets. This completion record was rewritten to separate completed archive
effects from the still-conditional integration/publication. Exact counts,
identities, retention and no-second-publication conditions are retained.
