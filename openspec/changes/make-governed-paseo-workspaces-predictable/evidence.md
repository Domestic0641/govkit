# Execution evidence

## Automated Evidence 1 — exact existing-branch provisioning

`tests/governed-workspace.test.mjs` exercises launcher selection, public
workspace inventory parsing, exact `checkout-branch` argument construction,
canonical title and slug binding, exact reuse, conflicting worktree refusal,
and delayed-success reconciliation. The provisioning function makes at most
one create call.

The installed Paseo 0.8.0 help on 2026-09-21 exposed public `workspace create`
options for `checkout-branch`, `--branch`, `--worktree-slug`, `--title`, and
JSON output. This establishes the Linux installation's command surface, not
all supported hosts or later versions.

## Automated Evidence 2 — manual fallback and ambiguity

The focused tests cover Linux and Windows command rendering, first-attempt
eligibility only after an absence precheck, ineligibility after an unresolved
automatic attempt, and read-only delayed-success reconciliation. The helper
returns the command, eligibility, and expected postconditions in one
`osgk-paseo-workspace/v1` result.

No installed Windows journey or real owner-run manual create was available in
this execution. Those requirements remain pending rather than inferred from
the deterministic command tests.

## Automated Evidence 3 — workspace naming

Focused classification tests preserve a uniquely active primary record,
select inactive duplicates only as archive candidates, request an owner choice
when multiple records remain active, and distinguish the `default` title from
Git branch identity. The live inventory showed one primary local workspace
titled `default` and one exact change workspace titled
`change/make-governed-paseo-workspaces-predictable`; no duplicate primary
record required mutation.

## Automated Evidence 4 — generic Git placement

`tests/openspec-preflight.test.mjs` proves that ordinary preflight admits the
one canonical non-primary worktree, refuses the primary checkout and moved
checkpoint, remains neutral to ordinary dirt, and ignores stale or unusable
Paseo environment and launcher state. OpenSpec version, Doctor, schema,
template, Status, Instructions, Context, and bootstrap-order checks remain in
the same suite.

## Automated Evidence 5 — producer-aware local reconciliation

`tests/local-residue.test.mjs` covers exact containment, an exact merged-PR
record for squash/rebase integration, closed-unmerged refusal, dirty,
occupied, divergent, and recovery-bearing retention, Paseo release ordering,
and the expected-tip race recheck. Remote deletion is absent from the helper.

The live inventory retained all observed historical state. The predecessor
change tip is not contained in `main`; the terminal improvement worktree is
still registered; and other observed improvement work remains active or has
potential recovery value. No local or remote deletion was qualified.

## Automated Evidence 6 — installed journeys and limitations

On Linux, the new helper resolved the installed Paseo executable from `PATH`
and reconciled the current Codex-hosted change workspace to the exact canonical
branch and checkpoint without a create call. `paseo workspace ls --json`
showed the primary `default` workspace and exact governed change workspace.

Windows Codex, Windows Pi, Linux Pi, mobile opening, and real manual-fallback
journeys were not available in this environment. The implementation and unit
tests do not replace those installed observations.

### Windows Pi handoff preparation

The owner requested a one-paragraph handoff for a Windows Pi agent. The
handoff keeps tasks 11.2 and the Windows portion of 11.7 pending and grants
read-only execution evidence only: fetch and inspect the exact published
checkpoint, run the focused Windows tests, exercise one real Pi workspace
journey and one eligible manual fallback without provider orchestration or Git
repair, and return commands, sanitized observations, terminal results, and
limitations. It grants no repository mutation, task completion, acceptance,
cleanup, archive, retry after ambiguity, provider orchestration, or remote
effect. The final prompt binds the published commit after push so the durable
record does not guess a future checkpoint.

## Documentation target reconciliation

The canonical harness guide was materially simplified from admission,
compatibility, and provider gating to the owner path: exact existing-branch
provisioning, one-shot reconciliation, manual fallback, naming, handoff, and
later archive. Operations now owns generic placement and producer cleanup.
The Git lineage and OpenSpec guides were rewritten around those owners, while
Governance, the managed agent block, lifecycle skills, Improvement Capture,
and installation guidance retain only their local action and consequence.
Commands, identifiers, safeguards, authority boundaries, and retained-history
rules were substantially retained where precision was required. No unresolved
meaning arose during the original delivery rewrite. The Windows Pi evidence
and task-status additions were materially simplified to the operator action,
required proof, and explicit exclusions.

## Human Acceptance

Human Acceptance 1 and Human Acceptance 2 are prepared but unclaimed. They
require the owner's visible cross-client journey and assessment of the
fallback and cleanup experience.
