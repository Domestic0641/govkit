# Plan Review: allow-install-with-existing-agents-md

## Review entry

- **Entry:** Automatic handoff from Change Initiate.
- **Reviewed checkpoint:** `b37a8b456919c4973b9d4fa0d9c17a5dc3f15498`.
- **Coverage and rigor:** Effectively new plan; deep isolated read-only Stage 1.
- **Profile:** Codex internal reviewer; requested read-only review. Actual model
  and reasoning configuration were not exposed and are not claimed.
- **Roadmap relationship:** Standalone source defect; the v1 roadmap is archived
  and no active roadmap owns a broader objective.
- **Archive applicability:** Disposable archive added one requirement to
  `toolkit-installation`; all 16 resulting accepted specs validated.

## Review Finding 1: Repository-root evidence is impossible as written

- **Source:** Isolated Stage 1.
- **Assessment:** Accepted. Clean-install input has no block and current apply
  appends at EOF, so project content cannot surround the new managed block.
- **Disposition:** Bounded plan correction. Test newline/no-newline, non-ASCII,
  and multi-section inputs as exact preserved prefixes followed only by the
  defined separator and canonical block.
- **Affected surfaces:** `design.md` Automated Evidence 2 and `tasks.md` 3.1.

## Review Finding 2: Identity-binding location is ambiguous

- **Source:** Isolated Stage 1.
- **Assessment:** Accepted. The earlier wording could imply an unauthorized
  installed-state schema expansion.
- **Disposition:** Bounded plan correction. Derive the original blob from the
  baseline into the private execution payload, bind the result through
  operation/checkpoint candidates, recompute before mutation, and add no new
  durable state field or public identity input.
- **Affected surfaces:** `design.md` collision decision and `tasks.md` 2.3.

## Bounded correction review

- **Result:** Both findings are corrected without changing the outcome,
  collision exception, accepted capability, release boundary, roadmap
  relationship, or downstream effects.
- **Preserved safety:** Every non-`AGENTS.md` collision remains fail-closed;
  ambiguous markers and Git transforms remain rejected; durable state stays
  minimal; publication and downstream installation remain separately gated.
- **Evidence preview:** Automated Evidence 1-3 are feasible and proportionate.
  Human Acceptance 1 remains pending after Change Review.
- **Validation:** Selected-change strict validation, all-spec strict validation,
  archive applicability, and `git diff --check` pass.
- **Review result:** Stable and Apply-ready after this correction is safely
  checkpointed. Plan stability grants no execution or release authority.
