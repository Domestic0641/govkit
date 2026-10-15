# Plan Review

## Entry and baseline

Automatic entry from Change Initiate under the unchanged owner-authorized entry.
Plan checkpoint: `c449085d064f9b8181518e0ae5df2b58389ad02b`;
tree: `ebde620729bf1b64771382038f5297e356f9d226`.
Run base: `af1f49c2f947c05d7b0ee2a3dba1d4828ea92e4e`.
No prior independently reviewed plan exists. Exact scope is the thirteen files
in the checkpoint under this change; no implementation or roadmap mutation.
Proposal preserves source approval and owner-approved install cleanup addition.

Preflight independently confirms repo-local schema paths, complete proposal,
design, eight deltas and task ledger (22 pending), one Evidence and Acceptance
Plan with Automated Evidence 1–4/Human Acceptance 1, one Documentation Plan,
and direct delta/accepted-owner reconciliation. Planning is complete; strict
change validation passes. This is not plan stability or execution permission.
Placement matches the canonical branch/worktree and PASEO_AGENT_CWD. Other
worktrees are outside the mutation and review write sets.

## Review Finding 1 — synchronized requirement exceeds strict length limit

Source: mandatory archive rehearsal on the clean plan checkpoint, using
`origin/main` qualified at the run base. Command:
`node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change merge-approved-changes-without-pull-requests --target-ref origin/main --json`.
Result: `specs-invalid`; 23 accepted specs pass and `governed-work` fails.
Diagnostic: requirements[252], requirement text longer than 500 characters.
The changed `Required pull-request rules and unresolved protection evidence
constrain the route` paragraph is 523 characters. Strict change validation
alone did not expose this synchronized-spec warning.

Stage 2 disposition: **accept**, blocking now, **local correction** routed
through Change Update because the complete plan is already checkpointed.
Exact correction: replace only that requirement's description with:

> A ruleset `pull_request` rule or classic required-PR protection SHALL stop integration without a PR fallback. Empty rulesets or HTTP 404 SHALL NOT prove classic protection absent for a protected branch. Unavailable, contradictory, incomplete or identity-ambiguous evidence SHALL remain unresolved. Missing classic constraints affecting merge-commit compatibility SHALL stop integration, not imply permission.

Preserve its header and both complete scenarios. No behavior, architecture,
authority, risk, scope, dependency, documentation ownership, evidence label,
acceptance or roadmap consequence changes. The shorter wording preserves
protected-branch ambiguity and fail-closed merge compatibility exactly.
Authority: the existing approved plan scope plus the shared exact
meaning-preserving correction route; no new owner decision is required.

## Exact correction handoff

Receiving workflow: Change Update → Plan Review. Mutation path:
`specs/governed-work/spec.md` in this change. Incoming Review-owned path:
`plan-review.md`, containing exactly this preflight, finding, disposition and
handoff; Update may checkpoint but not alter the Review disposition.
Combined checkpoint scope is those two paths only. Validation dependencies:
accepted governed-work spec at the run base, corrected full scenarios,
OpenSpec 1.14.1 strict validation and a new clean-checkpoint archive rehearsal.
The rest of the plan and all evidence/acceptance duties remain unchanged.

Checkpoint action: preserve c449085d because the rehearsal now relies on its
exact tree and result; use one `update:` successor for the authorized correction
and this incoming record. No interim record commit is needed in the same
session/worktree. No reviewer has been dispatched; rigor and configuration
selection wait for the rehearsal correction. The failed rehearsal remains
recorded, not overwritten or described as passed.

Writing reconciliation: the finding explanation was shortened to the practical
failure and exact paragraph replacement. Diagnostic, authority, failed result,
scenario preservation and return route are retained. No scope ambiguity remains.

## Correction return and current Preflight

Change Update returned `4e75d27a7f61043ae9eec6400395a5f69747d1da`, tree
`3d55911c5385c68294a7b2163fc3cddcd8fcd8a1`, preserving c449085d.
Finding 1's description is now 408 characters; its header and both scenarios
are unchanged. Only that paragraph and the exact incoming Review record changed.
All other plan, security, permission, acceptance, evidence, dependency and
roadmap meaning remains intact. Strict change validation passes with 1.14.1.
No implementation or planned delivery tests have run.

Independent readiness recheck: Status reports planning complete, the same eight
capability paths and repo-local context; the full CLI ledger still has 22
pending delivery tasks. Evidence and Documentation Plan placement, stable IDs,
scenario applicability and behavior-to-owner coverage remain as recorded above.
No current plan-readiness defect remains from the paragraph correction.

Repeated clean-checkpoint archive rehearsal: **merge-conflict**, path
`openspec/specs/governed-work/spec.md`. The earlier synchronized-spec length
failure is no longer returned. This is not an overall passed rehearsal.
Current verified remote main is `db520a3c89e2bb533895103492ef8ef64fd61723`,
advanced from the planning base by another completed change. Report the conflict
path without resolving it here; Change Complete retains its current-tree merge
stop. No default/topic merge, rebase or roadmap refresh was performed.

Coverage: **new**. The target has no substantive independent Plan Review yet;
a mechanical preflight correction does not supply a reviewed baseline.
Rigor: **Deep challenge**. Factor evidence:

- Scope is exact: two commands and four adopting routes, Completion cleanup,
  direct-only retirement and the named documentation/contract changes.
- Risk is consequential: default publication and branch/worktree removal can
  affect recoverable work; authority and retention conditions must compose.
- Complexity lies in the interactions among policy, expected tips, checkout
  isolation, cleanup ownership and existing lifecycle gates, not file count.
- Uncertainty remains in production realization of race checks and workflow
  burden; the plan provides early bounded tests rather than claiming proof.
- Plan files are reversible; future deletion/publication effects are not safely
  reversible by automatic rollback. Strong review is justified before execution.
- Invalidated claims are existing PR route and caller-HEAD preparation behavior;
  acceptance, archive, release/runtime, privacy and unrelated Issue transport
  remain preserved claims needing selective compatibility review.
- Credible alternatives include per-caller Git procedures versus shared commands
  and pre-read-only tip checks versus the command-local advertised-tip guard.
- Direct provability is high for disposable Git behavior but lower for actual
  agent approval burden; walkthrough and later Human Acceptance remain necessary.

Automatic new/Deep review selects isolated read-only Stage 1. The read-only
Explore composition applies to that challenge; it creates no plan or code
writes. No reviewer has been launched and no Stage 1 advice or plan stability
is claimed. The plan has no Isolated Stage 1 reviewer selection. The prior
“Astra low” approval applied only to the producer continuation, not review.

Read-only `paseo provider models pi-reviewer --json` shows supported choices
including openai-codex/gpt-6-astra high, openai-codex/gpt-5.5 high and
claude-bridge/claude-opus-4-8 high. Recommend local GPT-6 Astra/high for the
interacting Git safety and contract changes; offer the other pairs or external
review. Selected/requested/observed reviewer identities remain unavailable
until the owner chooses and the helper qualifies and dispatches. Local review
uses configured read-only tools plus repository post-check, not an OS sandbox;
that check cannot detect outside-repository writes or pushes. No publication
is authorized by reviewer selection, and external transfer needs its own gate.

Checkpoint choice: terminal Preflight-record successor using the source
`update:` prefix. Preserve 4e75d27a because its exact tree was used by the
rehearsal. Stage only plan-review.md; no amendment or publication. On owner
selection, requalify current placement and clean target before dispatch through
the session-handoff helper. Scope remains the complete first plan, not only
the length correction. Next action: owner selects local model/reasoning or
external review; no implementation is authorized.

Writing reconciliation: the owner-facing handoff leads with the written plan
and reviewer decision, then reports validation and the exact conflict path.
The longer metadata-first alternative was rejected because it obscures the
choice. Preserve the missing review approval, merge-conflict limitation,
planning-only boundary and configured-not-OS-sandbox distinction.

## Isolated Stage 1 return

Owner selection: “Astra medium”, in response to the local/external reviewer
choice for this plan. Selected and requested: `openai-codex/gpt-6-astra`,
reasoning `medium`; observed independently by the helper: the same pair.
Provider: `pi-reviewer`. Reviewed checkpoint:
`2619c11468bbf6556a7fdad24cff9bdbf1c20cfa`.
Session: `21620a71-9bad-46ec-9d1d-4e5e1092961f`.
Result: `completed`, `review-collected`; label:
`paseo-session: contained (pi-reviewer)`. Cleanup true; repository post-check
completed. Helper limitation: cannot detect pushes, writes outside the reviewed
worktree, or changes to other branches, worktrees or stash. No second reviewer
is planned for this correction cycle.

### Review Finding 2 — Caller-qualified default is not bound

Stage 1 evidence: design §§1–2 takes source B/H and paths but no expected T.
Roadmap publication requires a caller assessment of fresh T. The command can
fetch a newer default after that assessment and publish without returning for
semantic requalification. The proposed pre-push verifier binds only its own T.
Affected: design §§1–2, default-branch-integration and roadmap-development
deltas, tasks 1.2–1.3/3.3. Reviewer confidence high; interface gap, not observed
implementation failure. Suggested remedy: explicit caller-qualified default
input, mismatch stop and a before-initial-fetch drift test.

Stage 2 independently confirms the missing input and mismatch between caller
and command duties. **Accept; blocking now; plan correction.** Proposed exact
realization: require `--expected-default <T>` in integrate; independently resolve
and fetch default, compare before creating a merge/worktree or pushing, and stop
with both tips if unequal. Caller requalifies only affected semantic assumptions
and approval before a new invocation. Keep the advertised-tip pre-push verifier
for later movement. Propagate T through updater and roadmap/capture calls and
add the initial-fetch race to Automated Evidence 1 and associated tasks. Existing
scope, no-force, history, policy and caller-checkout guarantees remain unchanged.

### Review Finding 3 — Non-Git cleanup evidence is undefined

Stage 1 evidence: design §§1,3 and tasks 2.2–2.3 require exclusive ownership,
unoccupied state, no dependency and no recovery value without an authoritative
source. `lib/local-residue.mjs` accepts supplied booleans; its tests inject them.
The workspace adapter observes Git/Paseo facts, not complete ownership or need.
Git cleanliness/containment alone cannot establish disposability. The result
could be unsafe heuristics or retention of every historical candidate, missing
the cleanup outcome. Affected: design, default-branch-integration, tasks 2.2–2.3,
Automated Evidence 2–3. Reviewer confidence high about the missing contract;
no claim that a specific implementation deletes unsafe state. Remedy requested:
small explicit source/scope/freshness/precedence/unknown contract, distinguish
same-run temporary state from history, and exercise real removable/needed
historical candidates without injected safety booleans or an unjustified registry.

Stage 2 confirms the missing observation contract. **Accept; blocking now;
plan correction; pending owner decision.** Recommended realization:

1. Git remains authoritative for repository, canonical path, exact tip,
   containment, dirt, locks, active operation and worktree membership. The
   qualified public harness observation is authoritative for Paseo membership;
   missing/conflicting membership evidence retains affected state.
2. For temporary state created by the current operation, the creating workflow
   supplies its in-memory creation identity and explicit end-of-use release after
   every task/child operation has ended. Bind release to exact repository,
   canonical worktree path and expected branch/tip. No same-run fact survives
   implicitly into a later run, and no claim of detecting arbitrary processes
   is made. Git/harness contradictions override release.
3. For historical candidates, first collect a read-only candidate list. The
   owning user explicitly confirms which exact listed candidates are no longer
   used and carry no outstanding dependency/recovery need. Include that list and
   release decision in the workflow's existing approval, not a second routine
   approval. Missing release evidence means retention, not inferred vacancy.
   Historical branches without a worktree still need a qualified release of
   dependency/recovery claims; merged ancestry alone is insufficient.
4. The workflow passes a transient exact-candidate assessment to cleanup,
   identifying source kind (same-operation release or current owner release),
   observed path/ref/tip and applicable approval provenance. It is input, not
   authentication or a new authority ledger. Validate exact identity and recheck
   Git/harness observations immediately before removal; changed facts invalidate
   the candidate. No age threshold, process-name heuristic, registry, daemon,
   persistent token or global lock is introduced. False ownership assertions
   cannot be eliminated mechanically; disclose this limitation rather than
   claiming universal proof of non-use.
5. Start-of-run sweep discovers candidates; approved known-released candidates
   may be removed, while unknown historical state remains pending the same
   workflow approval. Use a safe neutral caller context for eligible removals;
   never delete the active/primary checkout. Final cleanup of same-run state
   uses the creator's release. A standalone explicit cleanup request names its
   release/effect scope; it does not override contradictory observations.
6. Test through the production observation/assessment path: a real temporary Git
   repository with manually merged historical candidate and explicit release,
   plus a clean contained candidate whose owner says it is still needed. Exercise
   absent/stale release and changed path/tip/provider evidence. Do not call
   pure predicates with all-true booleans and represent that as workflow proof.

This introduces an explicit user knowledge boundary for historical cleanup,
not live deletion permission. It may retain more historical state than hoped,
but achieves eligible cleanup without guessing another actor's needs. The
one-approval promise is retained by batching release with the existing approval;
ordinary same-run state needs no extra owner action. This substantive choice
needs owner confirmation before changing the plan.

Minimum-sufficiency reassessment: the baseline remains two small commands and
thin consumers. Git-only cleanup is incomplete because cleanliness cannot prove
release. A persistent ownership registry is unnecessary for exact current-run
or owner-confirmed release and adds maintenance/state. Retain only transient
bound evidence and fail-closed rechecks for the concrete deletion risk. No
separate outcome, infrastructure or roadmap write is proposed.

### Review Finding 4 — Retired instructions remain in accepted owners

Stage 1 identified two exact contradictions: the modified governed-work
requirement “The brief handoff identifies workflow checkpoint target and
authority” still names later packet/draft-PR effects in its body, despite its
manual-return scenario. Accepted “Workspace archive needs exact Direction after
its consequences are disclosed” still directs a safe-workspace archive decision;
no delta removes that instruction although the new human-managed rule does.
Affected: governed-work delta, contract reconciliation and associated docs tasks.
Reviewer confidence high; visible contract contradictions. Suggested remedy:
reconcile those owners while preserving Issue transport and the temporary-test
exception.

Stage 2 read both exact bodies/scenarios and confirms the contradictions.
**Accept; blocking now; plan correction.** Replace the handoff body's capture
exception with complete manual candidate return and qualified local receipt.
Explicitly replace the old ordinary-workspace archive-decision requirement with
human-managed retention/later owner-operated Paseo lifecycle, preserving current
unknown-state retention and the separately qualified temporary-test exception.
Do not change Issue transport, unrelated session-launch rules or roadmap bytes.
Recompute the actual resulting owner/scenario inventory rather than repeat the
producer's earlier complete-coverage assertion.

## Limitations received and disposition

The reviewer inspected the requested branch ref but did not independently prove
cleanliness, execute commands/tests/rehearsal or perform mutation. Recorded
validation is presiding evidence only. The known governed-work archive-rehearsal
merge conflict remains unresolved. Documentation responsibilities were reviewed,
not future delivered docs or Human Acceptance. The return supplies no Stage 2,
correction, execution or stability authority. These limits are accepted as
accurate; the helper post-check and current clean status separately qualify the
local record action, not production behavior. No implementation is present.

## Proposed consolidated correction and control return

Recommend one Change Update batch for Findings 2–4, then bounded Plan Review in
this presiding context. Proposed paths, all under this change: proposal.md,
design.md, tasks.md, specs/default-branch-integration/spec.md,
specs/governed-work/spec.md, specs/roadmap-development/spec.md,
specs/improvement-reporting/spec.md, specs/toolkit-installation/spec.md,
specs/toolkit-upgrade/spec.md and contract-reconciliation.md; preserve and carry
this Review-owned disposition without changing it. Completion's own merge and
local-only scope remain unchanged; revise a consumer only where needed to carry
the approved expected-default/release input, not to expand its lifecycle duties.
Stable evidence IDs remain; their tests gain initial-fetch drift and production
release-evidence cases. Rerun strict validation, direct accepted-owner/scenario
comparison, task coherence and archive rehearsal. No implementation, real
cleanup, publication, new service, Issue retirement or roadmap mutation.

Authority requested: approve these precise planning corrections and the
Update → Plan Review sequence, especially historical-candidate release in the
existing approval. Until then only this review record changes. Plan is **not
stable**. No repeated isolated review or next-phase execution is authorized.

Writing reconciliation: targets are this Stage 2 assessment and the owner-facing
correction request. The owner request replaces “non-Git predicate evidence”
with “confirmation that historical worktrees are no longer needed,” while this
record retains the exact source/binding/precedence and uncertainty conditions.
The default-tip recommendation names the caller-reviewed commit rather than an
abstract concurrency gap. The stale-text correction names the two retired routes.
The concise version preserves additional user burden, one-approval batching,
no-registry choice, retained-state limits and planning-only authority.

Checkpoint action: preserve 2619c114 (substantively reviewed). Create one
`update:` terminal record successor containing plan-review.md only, with no
amendment or publication. This captures the exact advice and pending decision
before control returns; later authorized Update can reference this record.
