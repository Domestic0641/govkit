# Documentation Plan

## Canonical procedural owners

### `.openspec-kit/standards/operations-and-handoffs.md`

Canonical owner of:

- meaningful reliance versus amendment-safety finalization;
- correction working tip;
- checkpoint-disposition actions;
- same-context continuation versus durable exact-state handoff;
- remote publication mechanics;
- manual `review:` exception.

### `.openspec-kit/standards/planning-and-exploration.md`

Canonical owner of:

- bidirectional affected-owner reconciliation for complete-plan readiness;
- first-plan planning-object/delta/task readiness.

### `.openspec-kit/standards/review-and-response.md`

Canonical owner of:

- changed-meaning authoritative closure;
- contradicted-assumption replacement-proof consequence;
- correction batching;
- Review → mutation same-context continuation versus durable handoff consequence.

### `.openspec-kit/standards/testing-and-evidence.md`

Retain existing evidence principles; add only the minimum shared replacement-proof wording if current ownership inspection shows it belongs there. Do not duplicate Change Review-specific routing.

## Thin lifecycle consumers

- `osgk-change-initiate`: invoke complete-plan affected-owner readiness and record result.
- `osgk-plan-review`: apply affected-owner closure before stability; invoke checkpoint disposition for correction routing.
- `osgk-change-update`: consume exact correction set; perform existing-artifact Update plus bounded completed-glob bridge; checkpoint corrected review target.
- `osgk-change-review`: apply shared-assumption replacement proof before acceptance-readiness and checkpoint disposition for remediation routing.
- `osgk-change-execute`: only thin correction/checkpoint consequence if required by current accepted ownership.

## Owner-facing guidance

### `.openspec-kit/docs/governed-git-lineage.md`

Explain in simple language:

- versions actually reviewed remain permanent;
- a correction being passed internally from Review to Update does not always require its own permanent intermediate commit;
- remote/public/exact-transfer boundaries remain durable;
- some stable review/acceptance record successors are legitimate.

### `.openspec-kit/docs/openspec-integration.md`

If the completed-glob bridge is adopted, explain the narrow qualified exception and that OSGK does not broadly replace generated Update behavior.

Do not add a new user-facing checkpoint taxonomy document.

---

## Draft scope and use

The substantial canonical draft language is preserved in [canonical-drafts.md](canonical-drafts.md). Its four sections are section-level drafts for Operations, Planning, Review & Response, and exact-state handoff respectively. Implementing tasks must preserve their decision-bearing meaning; mechanical wording and placement changes are allowed only when the accepted contracts and design stay intact. A conflict or material change returns to planning before implementation. Proof is a direct comparison of canonical owner text, thin consumers, and accepted specs plus focused behavior tests.
