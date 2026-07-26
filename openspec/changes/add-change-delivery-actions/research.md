# Planning research

## Scope and sources

This record preserves the decision-relevant qualification and planning context
for `add-change-delivery-actions`. It is linked from the design and is not a
parallel task ledger.

Repository evidence inspected on 2026-07-26:

- the canonical
  [roadmap](../../../roadmaps/openspec-governance-kit-v1-roadmap.md) and
  [support brief](../../../roadmaps/openspec-governance-kit-v1-brief.md);
- the active `add-change-planning-actions` proposal, design, delta
  specifications, task ledger, findings, research, and evidence;
- accepted `governed-work`, `distribution-boundary`, and
  `roadmap-development` specifications;
- archived `establish-governance-core` planning and acceptance records;
- current governance, standards, installed-kit orientation, custom skills,
  distribution boundary, root instructions, and repository history;
- other active and later roadmap items for conflicts and future integration;
  and
- OpenSpec CLI 1.6.0 status, schema, artifact dependencies, generated
  instructions, strict validation behavior, apply instructions, and archive
  command surface.

No external research was required for initiation. The change defines
repository-local Markdown workflows over the already installed OpenSpec
contract. Current CLI-generated instructions and real repository behavior
resolve the plan; implementation must re-check primary OpenSpec behavior if a
version-sensitive archive or synchronization mechanic differs at Apply time.

## Observed facts

- The repository has no delivery skill implementation. Its distributable custom
  skills are `roadmap-develop`, `change-initiate`, and `change-update`.
- Governance already owns state, authority, continuation, stops, safety, plan
  and execute composition, review remediation, and the final footer.
- `operations-and-handoffs.md` already owns visible support records, explicit
  path checkpoints, and detailed handoffs.
- The planning change has 4/4 artifacts and 50/50 tasks complete, and strict
  validation passes. It remains active and unarchived.
- The roadmap item for delivery is `Proposed` and depends on planning actions.
  Its real-use scenario requires these delivery actions to operate on this same
  actual change.
- The roadmap and predecessor plan originally deferred successor initiation
  until after archive. On 2026-07-26 the owner explicitly approved a narrow
  exception so this invocation can become the deferred operational evidence
  used to complete the predecessor.
- The working tree begins on `main` at
  `52de054729d690fe2dca7e84c2e3c9af4659bb86`, with an empty index and
  pre-existing unstaged, deleted, and untracked predecessor work. The new
  change root is separable. The roadmap's pre-existing edits do not touch the
  item status lines reserved for a later approved mechanical transition.

## Planning implications

1. **The exception is planning-only.** It permits creation and approval of the
   successor plan before predecessor archive. Apply must refuse to begin until
   planning actions are accepted and archived.
2. **Three actions remain separate.** Execution, independent review, and
   completion have distinct mutation authority and stop conditions. One
   controller or automatic phase router would obscure those boundaries.
3. **Durable files carry state.** Proposal, design, specs, tasks, findings,
   evidence, roadmap links, Git history, and explicit approval records are
   sufficient. No lifecycle database, lock, generated inventory, or phase
   session file is warranted.
4. **Review must remain independent.** A review invocation reconstructs the
   target from durable artifacts, assesses it without editing implementation,
   and records findings. Remediation requires exact owner-approved
   plan-and-remediate authority and a later fresh independent re-review.
5. **Human acceptance is a real gate.** Automation can support but cannot
   replace the owner's judgment about discovery, readability, authority,
   usability, and stop behavior. Completion must refuse archive until the
   required acceptance facts are explicitly recorded.
6. **Completion is guarded and ordered.** It rechecks implementation, review,
   findings, acceptance, and Git scope; synchronizes accepted specs; archives
   through installed OpenSpec; performs only the authorized mechanical roadmap
   transition; validates the result; and stops before the next item.
7. **The real-use proof is this change.** Synthetic repositories and prose-only
   assertions cannot prove delivery usability. Structural checks remain
   limited to contracts, links, paths, and validation.

## Conflicts and future boundary

- The active planning change overlaps the same kit guidance and governance
  surfaces that delivery will later modify. The overlap is dependency-coupled,
  so delivery Apply must wait until the predecessor is synchronized and
  archived; only this planning action is excepted.
- `add-documentation-management` depends on delivery. This plan may establish
  hooks and inherited authority for later documentation work but must not
  implement `manage-documentation`, create the project documentation overlay,
  or consolidate the documentation tree.
- Installation, upgrade, and improvement capture remain later independent
  outcomes. Delivery may make their future completion possible without adding
  runtime, synchronization engine, release, external repository, or issue
  routing behavior.

## Remaining owner decisions

The design has no unresolved architecture decision. The owner may continue
reviewing and refining this checkpointed pending plan. After the predecessor
has archived, invoking `change-execute add-change-delivery-actions` approves
the current complete unchanged plan, records the authorized planning-Done and
delivery-Active transition, and begins Apply without a separate approval turn.
