# Design

## Context

`change-completion` already requires a recorded, checkpoint-bound review
outcome and forbids inferring it. `change-review` gates acceptance on the
outcome evidence but never requires recording it. The defect is the missing
write obligation on the review side.

## Decisions

1. **Fix the producer, not the consumer.** Review owns the outcome judgement,
   so Review records it. Relaxing Complete was rejected: it contradicts the
   existing completion requirement against inferring the outcome from
   acceptance alone, and it would make Complete re-derive a review judgement.
2. **Add a requirement rather than modify the existing one.** The existing
   "Acceptance readiness requires evidence of the confirmed outcome"
   requirement stays as the gate; the new requirement adds the record
   obligation. This keeps the delta small and leaves its scenarios intact.
3. **Proportional statement in `findings.md`.** The planning standard's
   outcome-preservation rule already says one clear sentence may suffice. No
   template, field set, or validator; those add maintenance without reducing
   the observed risk.
4. **Skill wording.** Add one bullet to "Evidence and acceptance" in
   `osgk-change-review/SKILL.md`, after the existing outcome-explanation
   bullet and before the Human Acceptance bullet. Settled content: before
   declaring acceptance readiness, record in `findings.md` whether the
   confirmed outcome was achieved, with an evidence pointer and the delivery
   checkpoint; Change Complete relies on this record and will not infer it;
   record a new statement when the delivery checkpoint changes. Editorial
   wording may vary; meaning may not.
5. **Shared standard.** `review-and-response.md` currently contains no text
   implying the outcome may stay implicit. Delivery re-checks it and edits
   only on a real contradiction; otherwise it records "unchanged-compatible".

## Risks

- Reviewers may still omit the statement. Mitigation: the requirement and
  skill bullet make the omission a visible review defect, and Complete's
  existing guard remains the backstop.

## Specification reconciliation

- `change-review`: ADDED requirement (this change).
- `change-completion`: unchanged-compatible; its guard is the consumer of the
  new record.
- `planning-and-exploration` outcome rule: unchanged-compatible.
