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
