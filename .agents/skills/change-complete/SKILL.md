---
name: change-complete
description: Guard, synchronize, archive, and apply only the authorized roadmap effects for one reviewed and explicitly accepted OpenSpec change.
---

# Complete a change

## Eligibility

- Use this skill for exactly one executed change after fresh independent
  review, resolved blocking findings, and explicit post-review acceptance.
- Every proposal Automated Evidence and Human Acceptance label must have an
  honest terminal result in `evidence.md`.
- An exact Governance owner override may mark a named repository prerequisite
  `waived`; it never makes a failed operation or false claim successful.
- Completion performs no implementation, remediation, planning revision,
  inferred acceptance, successor initiation, push, or publication.

## Required inputs

- Read root `AGENTS.md`. When its managed kernel permits frame reuse, inherit
  the complete reliable frame without rereading
  [Governance](../../../.openspec-kit/GOVERNANCE.md); otherwise read that
  contract. If an input below contradicts the inherited frame, stop and read
  Governance before requalification or mutation.
- Read the roadmap, testing/evidence, documentation, documentation-map,
  architecture, operations, and applicable project standards.
- Run `openspec status --change <name> --json`,
  `openspec instructions apply --change <name> --json`, and strict validation;
  read every reported context file.
- Read the complete delivery, evidence, findings, review, acceptance,
  dependencies, accepted specifications, deltas, roadmap relationship, Git
  checkpoint, and exact completion paths.
- Compose installed `openspec-sync-specs` for specification synchronization
  and `openspec-archive-change` for archive mechanics.

## Authority gate

- **Entry:** One active change is requested for completion.
- **Pass:** Delivery and proof tasks are complete; every stable evidence and
  acceptance label has a valid terminal result; fresh review passes; blocking
  items are resolved and re-reviewed; owner acceptance is current; dependencies
  are closed; Git state is safe; sync, archive, roadmap, link, and checkpoint
  paths and authority are exact.
- **Return:** Route missing work to Change Execute, review or acceptance to
  Change Review, planning defects to Change Update, strategy to Roadmap
  Develop, and missing permission to the owner.
- **Mutations while unresolved:** None. An exact override may only record the
  named prerequisite as waived after its risk is stated.
- **Stop:** Make no specification, archive, roadmap, or link mutation until
  every guard passes. Stop on unsafe, unauthorized, overlapping, or
  untruthful operation.

When it passes, emit the Governance declaration with `Phase: completion`,
`Lifecycle position / gate: accepted delivery at completion guard`, exact
instruction and acceptance, mode, target, sync/archive/roadmap/link paths, and
checkpoint.

## Procedure

1. Compare every delta with its accepted specification. For capability
   migration, map every removed requirement and scenario to its verified new
   owner before deleting an empty superseded capability.
2. Apply the roadmap standard to pre-resolve the exact non-final successor
   effect or final-objective archive effect without starting successor work.
3. Inventory every supported Markdown link and image destination in the active
   change. Classify fragment-only and external links as unchanged; resolve
   repository-relative internal and outbound targets for their archived source
   positions; preserve encoding, angle brackets, titles, queries, fragments,
   and link text.
4. Stop before mutation on unresolved, ambiguous, colliding, unsupported
   affected syntax, unauthorized paths, or inseparable overlap.
5. Follow upstream Sync and verify every accepted-spec addition, modification,
   removal, rename, and migration.
6. Follow upstream Archive. After its move succeeds, apply only precomputed
   archived link rewrites and verify the inventory from archived locations.
7. Apply only the pre-resolved roadmap effect: mark a non-final item Done and
   promote or preserve its one eligible successor, or preserve a genuinely
   realized final roadmap and support documents under `roadmaps/archive/`.
8. Record every actual success, failure, validation, roadmap effect, link
   result, and limitation in `evidence.md` at its current active or archived
   path.

## Permitted writes

- Write only the exact accepted-spec sync, selected change archive, precomputed
  archive-link, authorized roadmap, evidence, validation-support, and
  checkpoint paths.
- Do not edit delivered implementation or documentation, revise the plan,
  perform a fallback documentation sweep, infer strategy, abandon or supersede
  an objective, start a successor, install, upgrade, push, publish, or deploy.

## Review and correction gate

- **Entry:** Completion guards or ordered operations reveal a missing fact,
  failed check, or partial failure.
- **Pass:** Every prerequisite and operation is honestly satisfied or exactly
  waived where allowed, and all resulting state is coherent.
- **Return:** Use the lifecycle owner named by the authority gate for a missing
  prerequisite. Route strategic roadmap ambiguity to Roadmap Develop.
- **Mutations while unresolved:** None before mutation. After a partial
  failure, record only the exact recovery evidence required by the completion
  contract.
- **Stop:** Preserve the exact partial state and stop. Do not destructively
  move an archived change back, fabricate success, or continue into
  unqualified effects.

Report every completed and incomplete mutation, current accepted-spec and
archive paths, roadmap and link state, validation result, and bounded recovery
authority needed.

## Validation and evidence

- Verify every proposal evidence and acceptance label, delta, accepted
  capability, archived artifact, link, roadmap effect, and limitation.
- Run strict OpenSpec validation, focused documentation and roadmap checks,
  inspect the complete completion-owned diff, and run `git diff --check`.
- Record `not applicable` with a reason and `waived` with the exact owner
  instruction and known limitation.

## Checkpoint

- Apply the operations standard's exact-path checkpoint.
- Use `complete:` followed by a target-bearing summary.
- Report synchronized capabilities, migration proof, archive path, roadmap
  effect, objective status, validation, commit SHA, and remaining dirt.

## Stop and next action

- Stop after the exact completion checkpoint or at the first unresolved
  completion guard or partial-failure boundary.
- Recommend one next governed action only when separately authorized work
  remains.
- Do not start a successor, documentation management, installation, upgrade,
  improvement capture, push, publication, deployment, or release. End with the
  [Governance footer](../../../.openspec-kit/GOVERNANCE.md#handoff-and-final-footer).
