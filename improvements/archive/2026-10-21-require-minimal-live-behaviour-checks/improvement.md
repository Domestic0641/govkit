# Require minimal live checks for agent-behaviour changes

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Require minimal live checks for agent-behaviour changes
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

Changes to agent instructions, skills, standards or agent-facing runtime
messages often change behaviour that no mechanical check can prove. Whether
such a change gets a live check today depends on whether its plan happens to
include one.

Desired outcome: when a change to agent behaviour or instructions cannot be
proved mechanically, the plan includes the smallest live check that shows the
desired behaviour is introduced or still holds. Live checks do not become a
default proof for anything a mechanical check can prove.

## Current understanding and evidence

- [Testing and Evidence](../../../.openspec-kit/standards/testing-and-evidence.md#select-the-least-elaborate-faithful-method)
  lists "a bounded real-use or operator smoke observation" as the third
  evidence method. It is a choice, never a requirement.
- [Keep fixtures and exact-text checks focused](../../../.openspec-kit/standards/testing-and-evidence.md#keep-fixtures-and-exact-text-checks-focused)
  says ordinary prose presence does not prove compliance or judgment. It does
  not say what does prove them.
- The same standard says agent involvement alone does not justify a
  controlled scored experiment. A minimal live check is a smoke observation,
  so it does not conflict with that rule.
- Example: the archived change
  [`isolate-direct-side-work`](../../../openspec/changes/archive/2026-10-17-isolate-direct-side-work/)
  planned Manual Check 2. One model ran two exact prompts once each in
  disposable clones with a local bare remote. Git state, not the agent's
  claims, set the verdict. The check took one short script and gave
  reviewable transcripts. It also showed some practical limits:
  - the project Pi extension refused the scratch clone, so the runs used
    `--no-extensions` and tested the instruction text, not the full
    Governance runtime;
  - no sandbox was available; and
  - one run per prompt supports only those cases, not reliability.

## Exploration, ideas, and options

The trigger, the shape of the minimal check, and where the rule lives are
still open. More analysis is needed before choosing.

### Candidate rule content

- **Trigger:** a change to agent instructions or agent behaviour whose
  intended result no mechanical check can prove faithfully.
- **Direction:** prove that new behaviour appears, or that existing
  behaviour still holds after the change.
- **Minimal shape:** one or two exact prompts, one model, one run each, in a
  scratch clone with a local-only remote. Fix the pass condition before
  running. Judge the verdict from Git state or the transcript, not from the
  agent's own report. Keep failed and invalid runs.
- **Claim limit:** the result supports only the observed cases.
- **Not a default:** anything a mechanical check can prove is never proved
  only by a live check.

### Placement options

1. **Maintenance repository only.** Add the rule to the project-owned
   [`docs/testing.md`](../../../docs/testing.md), with a pointer in the
   project-owned introduction of root `AGENTS.md`. Initiate and Plan Review
   already consult project testing guidance, so no skill edits are needed.
   Enforcement depends on the planner reading the guidance. Installed
   projects are unaffected.
2. **All installed projects.** Make the rule a requirement in Testing and
   Evidence's method selection. Plan Review would treat an agent-behaviour
   claim with no planned live check as an evidence gap, and Change Review
   could optionally check the run and its claim limit. This is stronger, but
   it changes protected kit meaning for every project.
3. **Fold into the roadmap.** Add the trigger and minimal shape to the
   planned behaviour-evidence procedure in
   [`cli-agent-actions` item 2](../../../roadmaps/archive/2026-10-28-cli-agent-actions/roadmap.md#evaluation-capability--native-session-reader-and-behaviour-evidence)
   through Roadmap Develop.
4. **Phased.** Start with option 1. Promote to option 2 or 3 after the rule
   has been used on a few changes.

### Supporting tooling (optional, separable)

A small reusable runner in `scripts/` could make each check cheap. It would
create a scratch clone and local bare remote, run fixed prompts, and record
the Git-state verdict and transcript. The script written for
`isolate-direct-side-work` worked but was specific to that change.

### Questions for further analysis

- How to define "cannot be proved mechanically" without a judgment loophole
  or a check on every wording edit.
- Whether checks must run with the Governance extension loaded, and how a
  scratch clone could qualify for it.
- How model and provider choice affects whether one run is meaningful.
- Cost and provider limits when many changes need live checks.
- How this relates to the roadmap's requirement-and-scenario binding and its
  rule against coaching the agent being observed.

## Recommendation and likely value

No placement is recommended yet; the owner asked for more analysis first. Any
option would make behaviour proof deliberate instead of accidental, at a cost
of a few model runs per affected change. The next step is to settle the
trigger definition and the extension-loading question, then choose a
placement.

## Related proposals and roadmap fit

- **Roadmap:** [`cli-agent-actions` item 2](../../../roadmaps/archive/2026-10-28-cli-agent-actions/roadmap.md#evaluation-capability--native-session-reader-and-behaviour-evidence)
  plans a behaviour-evidence procedure for when real agent behaviour decides
  a question and cheaper evidence cannot. It covers how to observe, not when
  observation is required or how small it can be. This packet complements
  it; option 3 would merge them.
- **Active packets:** none overlap. The six active packets were compared;
  none addresses behaviour proof.
- **Archived packets:** `2026-08-20-experiment-readiness-and-resilience` and
  `2026-10-15-simplify-cross-kit-instruction-ownership` mention live testing
  only incidentally.

## Optional supporting material

- Detailed evidence: inline above.
- Extended research: none.
- References: the archived change's
  [evidence record](../../../openspec/changes/archive/2026-10-17-isolate-direct-side-work/evidence.md)
  and transcripts.

## Boundaries and limitations

The evidence is one change's live check and a reading of the current
standard. The packet proposes no scored experiment, classifier, observability
platform or mandatory check for mechanically provable claims. It grants no
roadmap, change, implementation or publication authority.
