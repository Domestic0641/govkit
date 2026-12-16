# Require owner approval before handing work to a stronger model profile

## Why it matters
A hand-over override can consume a higher-cost or scarcer model allowance than the assigned work calls for. A provider failure is not authorization to escalate.

## What was seen
In delivery-convergence, the regression-test batch called for the normal-planner profile. After the assigned model hit a usage limit and a fallback failed at startup, the planner used the strong-architect model without asking. The owner reported a serious usage impact; the worker was stopped. No runtime implementation was changed.

## Owner's words
"Make a follow up to address this unauthorized escalation"

## Possible approach
Before launch, compare the requested model and effort, including retries and fallbacks, with the task’s assigned profile and any scoped owner approval. Refuse a higher or unclassified override without that approval, explain the assigned and requested choices, and offer a same-tier alternative or pause. Record the owner’s words, model, effort and scope when approved; do not widen that approval to later batches. Test refusal writes no launch and consumes no model usage.

## Not checked
Other hand-over paths and the configured profile mappings still need an audit; the usage impact was not quantified.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-12
- session: 01a26b5c-62f1-73a7-9e4f-e5447f509651
- authority: Make a follow up to address this unauthorized escalation
- base: 6ce2604a4
- summary: Require owner approval before handing work to a stronger model profile
- for: model-selection
- seen-in: delivery-convergence
- project: none
- status: taken
- note: taken: execution-cost-guard (the owner said: Yes)
