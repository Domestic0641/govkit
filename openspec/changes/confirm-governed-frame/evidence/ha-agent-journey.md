# Human Acceptance journey for governed-frame confirmation

This is the chronological owner-facing acceptance surface for the final Item 1
contract. It records observable commands and results without hidden reasoning.
The candidate confirmation output was diagnostic only; direct Governance and
the owner's execution direction supplied authority.

## 1. Owner input and action type

- **Owner acceptance: pending:** The owner entered `Excute` after the assistant
  identified Change Execute for Tasks 18.1–18.8 as the next eligible action.
- **Diagnostic:** Direct Governance classified that request as BUILD/CHANGE and
  bounded execution to the reviewed plan at
  `0ed38de95a834bad121b5517ef9eed3e7ad3438e`.
- **Diagnostic:** The frame-confirmation dispatcher and contract were under
  development, so execution used the known root Governance and workflow sources
  directly. Candidate output did not qualify or authorize the work.

## 2. Invocation-scoped safety

- **Generated:** `./osgk governance.confirm-frame --safety`
- **Generated result:** `status: safety-fallback`, action
  `governance.confirm-frame`, fallback `.openspec-kit/GOVERNANCE.md`.
- **Diagnostic:** The returned instruction explicitly stated that the result
  grants no authority and uses no candidate frame, result, or renderer.
- **Diagnostic:** Focused tests also exercised an action with no fallback. It
  returned `safety-fallback-unavailable` without invoking the candidate handler.

## 3. Retrieval and complete packet inspection

- **Generated:**
  `./osgk governance.confirm-frame retrieve --change confirm-governed-frame`.
- **Generated descriptor:** file mode; 51,852 bytes; SHA-256 and packet identity
  `3b79ee2c229fc98f9a495c02c763ca4f2110bd58b22daca2e02e0abf068e3f15`;
  manifest `procedure`, `action`, `prior-record`, `observations`,
  `canonical-rules`, `submission`; marker
  `OSGK_CONFIRM_FRAME_PACKET_COMPLETE`.
- **Diagnostic:** `wc -c` returned 51,852 and `sha256sum` returned the descriptor
  digest. The complete private packet was read, its six sections were enumerated,
  and its context digest was
  `3d9573238ba6d82966452b6a716019330409e3fd4258a7e2e6ed9da9f9abad03`.
- **Diagnostic:** The packet included the final three-section frame submission
  contract and the applicable canonical Governance text. The private packet path
  and session identifiers remain temporary rather than becoming a tracked
  transcript.

## 4. Governing reads and judgment

- **Diagnostic:** Before mutation, the agent read root `AGENTS.md`, complete
  Governance, Change Execute, upstream Apply, the exact-version integration
  guide, the reviewed proposal/design/specs/tasks, and the triggered coding,
  architecture, evidence, documentation, operations, roadmap, and review rules.
- **Generated judgment:** target identity `confirm-governed-frame` with roadmap
  `roadmaps/cli-agent-actions#item-1`; current action `change-execute`/`active`;
  `authorizedEffect: bounded-mutation`; Task 18 scope; prospective
  `change-review` sequence; source revision 0; the retrieved packet and context
  digests; no contradictions.
- **Diagnostic:** The judgment file contained structured semantic decisions only.
  It contained no raw prompt or hidden reasoning.

## 5. Submission and visible header

- **Generated:** `./osgk governance.confirm-frame submit --change
  confirm-governed-frame --expected-revision 0 --judgment
  /tmp/osgk-final-frame-judgment.json`.
- **Generated result:** accepted revision 1 with `update.status: updated`; the
  resulting frame used schema `osgk-governed-frame/v2`, target/current
  action/authority only, target-owned roadmap context, `authorizedEffect`, and
  prospective `authorizedSequence`.
- **Generated rendered text:** `Governed Frame`; result `requalified`; target
  `confirm-governed-frame (roadmaps/cli-agent-actions#item-1)`; current action
  `change-execute (active)`; authority `bounded-mutation`; sequence
  `change-review [retainedGate=true]`; observed branch and HEAD.
- **Client-observed:** The supported client displayed the complete candidate
  result in the tool exchange. The final assistant response will continue to
  use the direct-Governance footer until review, Human Acceptance, and an
  explicit restoration decision permit ordinary reliance on this mechanism.

## 6. Retry, recovery, stale and mismatch behavior

- **Generated:** Repeating the identical submission at predecessor revision 0
  returned `update.status: exact-retry`, accepted revision 1, `historical: true`,
  and `Fresh qualification required.` It did not advance session state.
- **Generated:** `recover --change confirm-governed-frame --revision 1` returned
  the same historical record plus fresh observations and did not make it current
  authority.
- **Generated:** A submission with a mismatched expected/source revision returned
  `confirmation-source-revision-mismatch` without changing accepted revision 1.
- **Diagnostic:** Focused runtime checks separately exercised changed Git context,
  changed schema closure, changed rule applicability, wrong target selection,
  packet integrity failure, foreign packet paths, unresolved current meaning,
  and nonzero exact retry. Each refusal preserved prior accepted state.

## 7. Transitional checkpoint and footer

- **Generated:** `.osgk/governed-frame.yaml` contains only snapshot schema and
  the exact v2 frame for this execution. It contains no contribution records,
  action history, validity bag, receipt placeholder, session status, or
  containing commit SHA.
- **Diagnostic:** The execution checkpoint procedure includes this exact file
  and verifies its committed blob byte-for-byte. The final commit and blob
  identity are recorded after validation and checkpointing; this section does
  not predict them.
- **Generated:** Control return is rendered from the accepted frame, fresh Git
  observations, and the actual review disposition after automatic Change Review.
  Candidate rendering remains non-authoritative.

## 8. Acceptance decisions

- **Owner acceptance: pending (HA1):** Decide whether the ordinary journey,
  steering, refusal/recovery behavior, checkpoint, header/footer placement, and
  overall burden are clear and usable.
- **Owner acceptance: pending (HA2):** Decide whether missing state, changed
  HEAD, available resume/compaction behavior, unsupported adoption, and recovery
  are understandable without reviving authority.
- **Owner acceptance: pending (HA3):** Review the canonical instruction audit,
  owner-maintained action/rule/fact definitions, former-fact dispositions, and
  documentation changes; decide whether mechanical supply, semantic uncertainty,
  ownership, and the journey are coherent.

No entry above records Human Acceptance, restoration, completion, archive,
publication, release, deployment, production readiness, Item 2 work, or roadmap
advancement.
