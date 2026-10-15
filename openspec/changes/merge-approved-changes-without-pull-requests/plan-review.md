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
