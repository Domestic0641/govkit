# Plan Review

This record explains how the plan was reviewed, what problems were found, what
the owner later changed, and why the current plan is stable. It is evidence of
the review, not a second source of product requirements.

## First review setup

- **Entry:** Automatic handoff from Change Initiate.
- **Change:** `establish-experiment-readiness-and-resilient-recovery`.
- **Roadmap:** Evidence-driven experimentation, Item 2.
- **Base commit:** `64ecd9fcf88a9cc9ff804dc8575ae50f57b9500d`.
- **First plan commit:** `3b495914dd384ae2f2e5e42adfc0a59b3429ea4f`.
- **Earlier review of this plan:** None.
- **Coverage:** New plan, so the review covered the complete outcome, roadmap
  fit, requirements, design, tasks, documentation, privacy, recovery,
  distribution, evidence, and acceptance plan.
- **Depth:** Deep challenge. The plan combines evidence interpretation,
  technical failure handling, privacy, recovery, and several lifecycle skills.
- **Reviewer:** One automatic read-only reviewer in a fresh context.
- **Reviewer configuration:** Automatic discovery failed because `CODEX_HOME`
  was unavailable. The owner selected Producer `Sol low`; the profile mapped it
  to requested reviewer `Sol medium`. The harness did not independently report
  the actual runtime configuration.
- **Packet:** The reviewer received the roadmap item, complete plan, affected
  accepted specifications, relevant standards, the adopted readiness proposal,
  the two failed experiment records, Item 1 evidence, and the distribution
  boundary. It did not receive the authoring conversation or private reasoning.
- **Initial checks:** OpenSpec 1.8.0 reported a complete plan. Strict validation
  and `git diff --check` passed. All 12 initial deltas added behavior; none
  replaced or removed an accepted scenario.

## Review Finding 1: The exact-route rule could become a universal checklist

**What the reviewer found:** The design said to check only relevant parts, but
the requirement listed every possible part with unconditional wording. A reader
could require unnecessary machinery or omit something important without
explaining why.

**Why it mattered:** The change promises proportional readiness, not the same
apparatus for every experiment.

**Decision:** Accept as a plan correction.

**Correction:** Require checks for every applicable, decision-critical part of
the real route. Explain an omission when it could affect the claim, an important
failure, privacy, containment, or interpretation. A simplified route qualifies
only what it checks.

**Preserved meaning:** Exact-route qualification, proportionality, the
project-specific apparatus boundary, and all evidence claims remained
unchanged.

## Review Finding 2: The plan did not clearly handle an already-created bad summary

**What the reviewer found:** Some wording said an invalid run produces no
comparison, while other wording required the invalid run to remain unchanged.
The motivating experiment had already created a premature summary, so the plan
needed to say whether to delete, preserve, or quarantine it.

**Why it mattered:** Deletion hides history; reuse presents invalid evidence as
a result.

**Decision:** Accept as a plan correction.

**Correction:** Keep any already-created premature summary unchanged, mark it
quarantined and inadmissible, and expose only the bounded failure report.
Preservation does not grant permission to use it as a conclusion.

**Preserved meaning:** Invalid generations remain immutable and cannot support
a treatment conclusion.

## Review Finding 3: Two standards appeared to share one method

**What the reviewer found:** The design split state, diagnostics, evidence, and
recovery rules across `research-and-decisions.md` and
`testing-and-evidence.md`. Implementation would have had to decide where the
boundary belonged.

**Why it mattered:** Shared ownership encourages duplicated and drifting rules.

**Decision:** Accept the simpler complete alternative.

**Correction:** Keep experiment selection, claim meaning, expected value, and
stopping in `research-and-decisions.md`. Put the complete method after selection
in `testing-and-evidence.md`. Lifecycle skills link to it and state only their
local responsibility.

**Preserved meaning:** The existing value gate, thin lifecycle skills,
project-neutral method, and installed guidance remained unchanged.

## First correction and bounded recheck

Change Update applied Review Findings 1–3 to the proposal, design, tasks,
affected deltas, and this record. Plan Review then checked only those changed
claims and their dependent surfaces; it did not dispatch another reviewer.

The recheck confirmed:

- the exact-route rule is explicit and proportional;
- premature summaries are immutable but inadmissible;
- one standard owns the post-selection method;
- the roadmap needs no correction;
- all 12 deltas still only add behavior;
- strict validation, focused tests, and `git diff --check` pass; and
- Automated Evidence 1–3 and Human Acceptance 1 remain feasible and pending.

The plan was stable after this correction. Plan Review granted no implementation
or acceptance authority.

## Feedback Item 1: Require a plain-language installed walkthrough

**Source:** Owner Direction after the first stable review.

**Concern:** The proposal and design were difficult to understand and raised a
reasonable concern that the change was adding abstraction and ceremony.

**Assessment:** Installed documentation was optional in the first stable plan.
That did not guarantee owners would receive a durable explanation of the value
gate, proportional checks, recovery, or stopping rule.

**Decision:** Require a concise, example-driven installed walkthrough.

The walkthrough must explain the value gate, checks, scored generations,
terminal results, finite recovery, owner authority, maintenance-only example,
and the point where readiness costs too much. This adds documentation, not a
new apparatus, phase, or authority.

## Feedback Item 2: Allow a finite number of technical recovery attempts

**Source:** Owner Direction after the safeguards were explained.

**Concern:** Asking for fresh approval after every predictable technical failure
would create unnecessary ceremony.

**Assessment:** Several attempts can be approved safely in advance when the
plan names the failure, repair, repeated checks, maximum attempts, cumulative
limits, unchanged decisions, and stop conditions. Open-ended or result-driven
retries would threaten validity and authority.

**Decision:** Allow a finite recovery envelope.

Each successor receives a new identity and leaves its predecessor unchanged.
A successor inside the reviewed envelope does not need another owner approval.
A changed claim, subject, comparison, assignment, scoring rule, permission,
privacy boundary, containment boundary, material risk, cost limit, undeclared
repair, or result-driven change ends the envelope and requires a new owner
decision and reviewed plan.

## Second correction and bounded recheck

Change Update added the walkthrough and finite recovery envelope to the
proposal, design, tasks, relevant deltas, evidence plan, acceptance plan, and
this record. Plan Review checked those known changes in the current context and
did not dispatch another reviewer.

The recheck corrected one leftover phrase that could have required a separate
Plan Review for every pre-authorized successor. The final rule is:

- a successor inside the reviewed envelope is separately identified and
  requalified without another owner approval;
- work outside the envelope requires a new owner decision and reviewed plan.

The recheck also confirmed:

- the walkthrough is mandatory and installed;
- Fresh Reader evidence will test comprehension of recovery and the
  proportional stop;
- Item 2 remains Active and Item 3 remains Proposed;
- OpenSpec reports 13 added requirements across the same six capabilities;
- no accepted requirement or scenario is removed or replaced;
- strict validation, 42 focused tests, and `git diff --check` pass; and
- all delivery evidence and Human Acceptance 1 remain pending.

The plan was stable after this correction.

## Feedback Item 3: Rewrite every artifact plainly

**Source:** Owner Direction on 2026-08-23.

**Concern:** The design brief and related artifacts were mostly jargon. The
owner asked for every artifact to be rewritten plainly and asked why the plan
became opaque.

**Assessment:** The artifacts preserved the approved rules but repeatedly used
source-evidence and governance vocabulary instead of translating it for each
reader. Long noun lists, undefined terms, repeated safeguards, and audit-style
phrasing made a bounded method look like a large abstract system. This was a
writing and organization defect, not evidence that the approved outcome itself
needed to grow.

**Decision:** Accept as a wording and organization correction. Rewrite the
proposal, design, tasks, all six deltas, and this record in plain language while
preserving every approved rule, boundary, proof obligation, and decision.

**No roadmap effect:** The objective, Item 2 outcome, sequence, dependencies,
status, and Item 3 boundary do not change.

**No implementation effect:** The rewrite adds no production surface, apparatus,
permission, experiment, or delivery authority.

## Third correction return and review result

Change Update rewrote every human-authored artifact in this change. The rewrite:

- defines apparatus, generation, and scored observation once;
- starts each artifact with the reader's practical question;
- uses short sentences, examples, and concrete actions;
- keeps normative `SHALL` language only where a specification requires it;
- removes repeated abstract lists where a link or one owner is sufficient; and
- preserves the roadmap trace, package exclusion, finite recovery safeguards,
  13 behavior additions, tasks, documentation plan, evidence, and acceptance.

Plan Review completed a bounded meaning-fidelity and readability recheck in the
current context. It confirmed that:

- OpenSpec still reports 13 added requirements across the same six
  capabilities;
- the rewrite changes no roadmap status, requirement, scenario, task,
  permission, package boundary, recovery limit, or acceptance decision;
- the ten artifacts are 88 lines shorter overall;
- strict OpenSpec validation and `git diff --check` pass; and
- all 54 focused tests pass.

The corrected plan is stable. Execution remains separately owner-invoked.
