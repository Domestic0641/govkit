<!-- draft (agent), 2026-10-26 (docs/review-design.md D2). One entry per action run, drafted as the procedure runs and committed in its final state by the terminal route. Replaces plan-review, change-review and finding. Header written by the helper as front matter (owner, 2026-10-27): the lines from entry or version to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Properties: subject (exactly the records reviewed, one or more of intent, research, proposal and design, specs and tasks, implementation; the independent review before implementation names the whole chain; a self-check names what its action wrote; owner, 2026-10-27), coverage (new | bounded | effectively new | unbounded), rigor (Verification: concise verification of a narrow, directly supported result; Focused: a focused challenge of the result's material surface; Deep: a deep challenge of a consequential, uncertain or option-rich result; Adversarial: an adversarial review of the premise itself; the short labels are the names, owner 2026-10-27), result (pass | corrected | open), execution-approved (yes | held; the independent review before implementation only, set by review.planning's execute-now-or-hold step and absent until then). 2026-10-26 (templates sitting): properties above the body; the frame's template proposal applied (the "Coverage and rigor" section's instruction line replaced, the "Isolation" section added; the Lines section carries the resolution or remaining condition the write rules name). Drafted by the review workflow (S2, change draft-review-workflow): the `of` property names what the entry reviewed, each line opens with its own `of:` line, and the Lines section no longer reads as if review.dispose filled class and reach on a committed line (HANDOFF §c items 7 and 11); the disposition is review.dispose's own `review disposition` entry. Replace each instruction line with the content. -->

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
acceptance-invalidated: none | <accepted done item numbers>
of: <what this entry reviewed: entry numbers of this ledger or the idea ledger, or an artifact entry and its version, for example `change › tasks v2`, `idea › intent v3`, `entries 4–6`>

## Coverage and rigor
The reviewed commit and the baseline lines are written by record-header for a gate review (review.planning, review.delivery); for a self-check, write the commit reviewed. Why this coverage and rigor (rule review.rigor), with the evidence for scope, risk, complexity, uncertainty, reversibility, invalidated claims, credible alternatives and direct provability.
reviewed commit: <commit>

## Isolation
reviewer-dispatch writes the dispatch facts below (the reasons, the selection source, the selected, requested and reported pairs, the validation report); you write whether the steps ran isolated in review.worker (the action's Isolation field, rule review.isolation; only review.planning and review.delivery carry it, and a self-check entry says none). When they did: the selection source (an owner-named pair, or the role and tier through model-roles); the selected pair after validation; the requested pair sent to the harness; the actual pair the harness independently reported or observed, or "unknown" when no independent source exposes it (neither the selection nor matching selected and requested values establish it); any override, frozen-condition conflict, unsupported choice or request mismatch; the validation report reviewer-dispatch returned; for a flagged result, the decision (usable, with the format problems as limitations; or unusable, with the reason); the containment limits disclosed with the result. Whether the presiding session executed the delivery under review, which is allowed only for a simple change: if it did, say that this review was not independent. When the owner asked for the review, their words.

## Lines
One per reviewed step and per incoming item, in step order; each a readable section, never a table. Incoming items keep their source (owner feedback, or the review that raised the finding) apart from this review's own findings. Each line:
- `of:` the entry numbers, or the artifact entry and version, this line checked (one `key: value` line, first under the line's heading).
- **Step and product**: the step label and what was checked, at which commit.
- **Reference**: what it was checked against (the approved proposal and design, the intent's done items, the tasks, the evidence, the rule).
- **Result**: `pass`; or `corrected` with what was found, what changed, and the attempt count; or `open` with the finding's claim, evidence, confidence or limitation, smallest remedy and affected surface.
- **Short pass line**: a step that passes may be written as the heading, `of:` and one `- **Result**: pass at <commit>, against <reference>` line, with no Step and product or Reference bullets; a corrected or open line is written in full. Readers accept both forms.
- An open line ends here. Its class, reach, disposition and the action it is addressed to are written by review.dispose in its own `review disposition` entry, which names this entry and line in its `of`; the action the line is addressed to records the resolution (applied, or overtaken with the reason) in its own review entry's line for the incoming item. Nothing is added to this line after the entry is committed.
- **Incoming item** (a line routed to this action): `of:` the review entry and line it resolves and the disposition entry that routed it; the resolution, applied or overtaken with the reason.

### <step label> · <what was checked>
One section per review step the card names, in card order, each headed by the step's label.
of: <entry numbers, or the artifact entry and version>
- **Step and product**: <the step label and what was checked, at which commit>
- **Reference**: <what it was checked against>
- **Result**: pass | corrected <what was found, what changed, attempts> | open <claim, evidence, confidence, smallest remedy, affected surface>

## Limitations
Optional: left out means none.
What was not checked and why.
