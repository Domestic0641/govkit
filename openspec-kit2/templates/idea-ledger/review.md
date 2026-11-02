<!-- draft (agent), 2026-10-26 (docs/review-design.md D2). One entry per action run, drafted as the procedure runs and committed in its final state by the terminal route. Replaces finding and idea-review. Header written by the helper as front matter (owner, 2026-10-27): the lines from entry or version to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Properties: subject (intent | research | sequence | proposal and design), coverage (new | bounded | effectively new | unbounded), rigor (Verification | Focused | Deep | Adversarial, defined on the change-ledger review template and in rule review.rigor), result (pass | corrected | open). For idea.research the entry is the research assessment (owner, 2026-10-27): one line per question of the plan; a question that came back incomplete is a corrected line (another round, within the round limit); a result that puts the objective in question is an open line whose reach is the objective, which review.dispose routes to idea.intent. 2026-10-26 (templates sitting): properties above the body; the frame's template proposal applied (the "Coverage and rigor" section's instruction line replaced, the "Isolation" section added; the Lines section carries the resolution or remaining condition the change-ledger write rules name). Replace each instruction line with the content. -->

entry: <number, chronological in this ledger>
kind: review
record: idea-ledger
idea: <slug>
action: <the action that wrote it>
route: <the route it left by>
date: <yyyy-mm-dd>
session: <session id>
source: <what the action read or worked on>
purpose: <what it set out to do, and why>
authority: <the owner's words it rests on, or none needed>
base: <commit observed at entry>
summary: <the result, in one line>
subject: intent | research | sequence | proposal and design
coverage: new | bounded | effectively new | unbounded
rigor: Verification | Focused | Deep | Adversarial
result: pass | corrected | open

## Coverage and rigor
The reviewed commit and the baseline. Why this coverage and rigor (rule review.rigor), with the evidence for scope, risk, complexity, uncertainty, reversibility, invalidated claims, credible alternatives and direct provability. The round number within the current count: round 1 opens a count, each later round in the count follows one correction, and owner direction starts a new count at 1.

## Isolation
Whether this action's review steps ran isolated in review.worker (the action's Isolation field, rule review.isolation; only review.planning and review.delivery carry it, and a self-check entry says none). When they did: the selection source (an owner-named pair, or the role and tier through model-roles); the selected pair after validation; the requested pair sent to the harness; the actual pair the harness independently reported or observed, or "unknown" when no independent source exposes it (neither the selection nor matching selected and requested values establish it); any override, frozen-condition conflict, unsupported choice or request mismatch; the validation report reviewer-dispatch returned; for a flagged result, the decision (usable, with the format problems as limitations; or unusable, with the reason); the containment limits disclosed with the result.

## Lines
One per reviewed step and per incoming item, in step order (for idea.research, one per question of the plan); each a readable section, never a table. Incoming items keep their source (owner feedback, or the review that raised the finding) apart from this review's own findings. Each line:
- **Step and product**: the step label and what was checked, at which commit.
- **Reference**: what it was checked against (the approval, the objective's done items, the research, the rule).
- **Result**: `pass`; or `corrected` with what was found, what changed, and the attempt count; or `open` with the finding's claim, evidence, confidence or limitation, smallest remedy and affected surface.
- **Class and reach** (open lines, filled by review.dispose): fidelity | substance; objective | research | sequence | meaning | plan | delivery; accepted, narrowed or rejected, with the reason; the resolution, or the condition that remains.

## Limitations
What was not checked and why.
