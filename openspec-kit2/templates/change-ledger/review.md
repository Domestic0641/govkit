<!-- draft (agent), 2026-10-26 (docs/review-design.md D2). One entry per action run, drafted as the procedure runs and committed in its final state by the terminal route. Replaces plan-review, change-review and finding. Header written by the helper as front matter (owner, 2026-10-27): the lines from entry or version to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Properties: subject (exactly the records reviewed, one or more of intent, research, proposal and design, specs and tasks, implementation; the independent review before implementation names the whole chain; a self-check names what its action wrote; owner, 2026-10-27), coverage (new | bounded | effectively new | unbounded), rigor (Verification: concise verification of a narrow, directly supported result; Focused: a focused challenge of the result's material surface; Deep: a deep challenge of a consequential, uncertain or option-rich result; Adversarial: an adversarial review of the premise itself; the short labels are the names, owner 2026-10-27), result (pass | corrected | open), execution-approved (yes | held; the independent review before implementation only, set by review.planning's execute-now-or-hold step and absent until then). 2026-10-26 (templates sitting): properties above the body; the frame's template proposal applied (the "Coverage and rigor" section's instruction line replaced, the "Isolation" section added; the Lines section carries the resolution or remaining condition the write rules name). Replace each instruction line with the content. -->

entry: <number, chronological in this ledger>
kind: review
record: change-ledger
change: <name>
action: <the action that wrote it>
route: <the route it left by>
date: <yyyy-mm-dd>
session: <session id>
source: <what the action read or worked on>
purpose: <what it set out to do, and why>
authority: <the owner's words it rests on, or none needed>
base: <commit observed at entry>
summary: <the result, in one line>
subject: <the records reviewed, one or more of: intent | research | proposal and design | specs and tasks | implementation>
coverage: new | bounded | effectively new | unbounded
rigor: Verification | Focused | Deep | Adversarial
result: pass | corrected | open
execution-approved: yes | held

## Coverage and rigor
The reviewed commit and the baseline. Why this coverage and rigor (rule review.rigor), with the evidence for scope, risk, complexity, uncertainty, reversibility, invalidated claims, credible alternatives and direct provability. The round number within the current count: round 1 opens a count, each later round in the count follows one correction, and owner direction starts a new count at 1.

## Isolation
Whether this action's review steps ran isolated in review.worker (the action's Isolation field, rule review.isolation; only review.planning and review.delivery carry it, and a self-check entry says none). When they did: the selection source (an owner-named pair, or the role and tier through model-roles); the selected pair after validation; the requested pair sent to the harness; the actual pair the harness independently reported or observed, or "unknown" when no independent source exposes it (neither the selection nor matching selected and requested values establish it); any override, frozen-condition conflict, unsupported choice or request mismatch; the validation report reviewer-dispatch returned; for a flagged result, the decision (usable, with the format problems as limitations; or unusable, with the reason); the containment limits disclosed with the result.

## Lines
One per reviewed step and per incoming item, in step order; each a readable section, never a table. Incoming items keep their source (owner feedback, or the review that raised the finding) apart from this review's own findings. Each line:
- **Step and product**: the step label and what was checked, at which commit.
- **Reference**: what it was checked against (the approved proposal and design, the intent's done items, the tasks, the evidence, the rule).
- **Result**: `pass`; or `corrected` with what was found, what changed, and the attempt count; or `open` with the finding's claim, evidence, confidence or limitation, smallest remedy and affected surface.
- **Class and reach** (open lines, filled by review.dispose): fidelity | substance; objective | research | sequence | meaning | plan | delivery; accepted, narrowed or rejected, with the reason; the resolution, or the condition that remains.

## Limitations
What was not checked and why.
