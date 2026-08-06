## Context

The accepted review architecture has two explicit entry paths: automatic entry
after governed mutation and human entry through Feedback, Direction, comments,
or direct review invocation. Current Preflight rules classify Stage 1 mainly
from target identity and baseline coverage, so both entry paths can reach an
isolated reviewer. The V1 roadmap correction finalized at `b99111c` establishes
that entry provenance must be evaluated first: automatic entry may permit
isolation; human entry does so only when the same invocation explicitly
requests isolated, fresh, or sub-agent review.

The owner subsequently classified this OpenSpec change itself as standalone
and change-driven. Earlier roadmap checkpoints remain historical context only;
this plan neither mutates nor synchronizes with the roadmap.

The implementation spans the shared review standard, three review owners,
Change Initiate, Change Update, roadmap ownership rules, their accepted
specifications, managed distribution copies, orientation, and contract checks.
It must remain visible and reconstructable from the current conversation and
handoff; no session database or hidden isolation budget is allowed.

## Goals / Non-Goals

**Goals:**

- Make `automatic` and `human` the explicit review-entry provenance values.
- Strengthen the existing Preflight classification and make its recorded
  result an explicit input to context-integrated versus isolated Stage 1.
- Make every human entry bounded in the presiding context while retaining full
  proportional rigor, both stages, findings, records, and correction routing,
  except for an explicit isolated/fresh/sub-agent review instruction.
- Fail closed without dispatch when entry provenance is missing or conflicting.
- Keep source, distributable payload, accepted specs, and tests coherent.
- End routine roadmap/change detail synchronization after initiation while
  preserving explicit roadmap-layer ownership and strategic routing.
- Keep successive Plan Review and Change Update corrections for one
  unpublished plan in one governed run and one working commit.
- Keep simple, low-risk, low-complexity automatic Verification-tier Roadmap and
  Plan Review in the presiding context even when the target is first or
  effectively new, while isolating automatic Change Review only for `new` or
  `effectively new` delivery.

**Non-Goals:**

- Changing which targets are lifecycle-eligible for review.
- Weakening automatic review, proportional rigor, Stage 2 ownership, or
  correction convergence.
- Treating human input as a Stage 1 finding or granting mutation authority.
- Adding persistent session state, a controller, or a reviewer budget.
- Changing documentation fresh-reader behavior, acceptance, or completion.
- Making OpenSpec canonical for objective sequencing, roadmap lifecycle status,
  inter-item dependencies, or later-item relationships.

## Decisions

### 1. Entry provenance precedes target classification

Preflight first records whether entry is `automatic` or `human`. Human entry
selects bounded Stage 1 unless that invocation explicitly requests isolated,
fresh, or sub-agent review. Target classification still scopes the review and
calibrates rigor but cannot independently enable isolation for human entry.
Automatic entry uses explicit `new`, `bounded`, `effectively new`, and
`unbounded` coverage together with proportional rigor. For Roadmap and Plan
Review, new/effectively-new identity permits isolation only when rigor is
Focused, Deep, or Adversarial; Verification stays bounded. Change Review uses
its delivery-specific coverage rule in decision 7.

This precedence directly expresses the owner’s intent and avoids inferring
human independence from a missing baseline. The rejected alternative—checking
whether mutation happened earlier in the session—would allow a later human
invocation to inherit isolation eligibility even though its entry is human.
The explicit-mode exception comes from current Direction, not earlier session
history.

### 2. Entry provenance comes from the qualified route

Automatic provenance requires the exact frozen handoff from Roadmap Develop
Authoring, Change Initiate, Change Update, or Change Execute. Human provenance
comes from eligible Feedback, Direction, comment, or direct invocation routed
by Governance. Repository state, target freshness, prior commits, review-record
writes, and remembered mutation do not convert one provenance into the other.

If provenance is absent or conflicts with the route, Preflight stops for frame
requalification and dispatches no isolated reviewer. This uses visible route
evidence rather than hidden state.

For human entry, the invocation itself is authoritative evidence for an
explicit isolated, fresh, or sub-agent review request. That instruction grants
isolated read-only Stage 1 only and never authorizes mutation.

### 3. Bounded describes context ownership, not reduced rigor

Human entry normally runs Stage 1 in the presiding context. It still inspects the
entire scope necessary for a first or effectively-new target and may select any
applicable Roadmap or Plan Review rigor. “Bounded” therefore prohibits reviewer
dispatch but does not imply a shallow or partial review.
When the invocation explicitly directs isolated/fresh/sub-agent review,
Preflight dispatches isolated read-only Stage 1 and records that authority.

### 4. The shared rule is canonical and each owner states its consequence

`review-and-response.md` owns entry provenance and selection precedence.
Roadmap Develop, Plan Review, and Change Review link that rule and state their
exact human-entry behavior. Accepted deltas cover the shared capability and
each owner so archive preserves both the common contract and owner-visible
scenarios.

### 5. Regression evidence uses structural and scenario checks

Checks will prove that ordinary human-entry branches never select
`stage-1-reviewer`, explicit isolated/fresh/sub-agent human requests do select
it, automatic Change Review selects it for new/effectively-new delivery,
qualifying automatic Roadmap and Plan branches retain it, ambiguous provenance
stops, and bounded human review retains both stages and proportional rigor. Payload
parity checks will cover `.openspec-kit/`, `.agents/skills/`, root managed
orientation, accepted specs, and distribution inventory as applicable.

### 6. Initiation transfers change-layer canonical ownership

Before initiation, a roadmap item is the authoritative candidate description.
Once Change Initiate establishes the OpenSpec change identity and artifacts,
those artifacts own detailed change-layer outcome, requirements, design, tasks,
evidence, and acceptance. The roadmap retains only objective, item identity and
link, sequence, dependencies, lifecycle status, inter-item boundaries, and
later-item relationships.

Change Initiate and Change Update therefore do not edit the roadmap merely to
mirror refined plan detail and do not independently discover or disposition
roadmap consequences. Initiate supplies the complete plan and roadmap trace;
Update applies only the exact correction packet already dispositioned by Plan
Review Stage 2. After either mutation, Plan Review Stage 1 compares the complete
plan with roadmap-layer constraints and identifies current misalignment,
uncertainty, or defects. Stage 2 assesses the complete impact of each proposed
response, including any roadmap impact, and owns the Roadmap Develop
recommendation and owner choice:
update now, or defer/skip roadmap alignment. “Now” routes through Roadmap
Develop. “Later/skip” records the exact divergence, removes any current roadmap-
fit claim, and continues as standalone change-layer work without roadmap
status, pointer, completion, or dependency effects. Authorized mechanical
status or pointer transitions remain governed roadmap-layer effects only when
roadmap fit is current and exact authority covers them.

The shared `review-and-response.md` standard owns the complete alignment and
impact procedure: the canonical facts Stage 1 compares, the issues it reports,
Stage 2's complete response-impact assessment, roadmap classification,
recommendation, owner choice, and route. Lifecycle skills state only their
role-specific consequence and link that procedure. They do not reproduce its
factor list or decision algorithm.

The rejected alternative—allowing Initiate and Update to bundle exact bounded
roadmap-item text edits—still maintains two detailed sources and invites
repeated alignment work.

The rejected mandatory-route alternative would still force roadmap ceremony
when the owner intentionally wants a standalone divergence. Honest deferral is
safer than silently claiming alignment or blocking unrelated change planning.

### 7. Preflight classification controls Stage 1 mode

Preflight calibrates scope, risk, complexity, uncertainty, reversibility,
invalidated claims, credible alternatives, and direct provability before
dispatch. It records evidence for every factor, coverage classification, and
Verification, Focused, Deep, or Adversarial rigor. File count, capability
count, document length, and first-result identity are not substitutes for that
assessment. Stage 1 mode selection consumes this recorded result rather than
performing a second informal classification.

Coverage uses four explicit values. `new` means the target has no prior review
baseline; `bounded` means a prior baseline can be reused for a known changed
and affected surface; `effectively new` means replacement-level or cumulative
change prevents reliable reuse; and `unbounded` means scope or evidence cannot
be established and requires requalification.

For automatic Roadmap and Plan Review, a `new` or `effectively new` target remains
context-integrated when the classification selects Verification. Focused,
Deep, or Adversarial automatic `new`/`effectively new` Roadmap or Plan Review may
use isolated Stage 1. Automatic Change Review uses isolated read-only Stage 1
for `new` or `effectively new` delivery and context-integrated Stage 1 for a
reliably `bounded` execution correction or revision. `Unbounded` stops for
requalification.

The explicit human isolated/fresh/sub-agent instruction remains an independent
override and directs isolated read-only review even when Verification would
otherwise suffice.

### 8. Plan Review and Change Update converge one working commit

Plan Review findings and the Change Update corrections they authorize belong
to one correction loop for the same complete plan. While the working commit is
unpublished, has the expected parent and tree, and has no dependent commit,
Plan Review records, successive Update mutations, and bounded rechecks amend
that one commit until the plan becomes stable or stops. Neither workflow
creates an intermediate durable commit merely because lifecycle ownership
crosses between review and mutation.

If the working commit is published, depended on, or otherwise unsafe to amend,
the workflow preserves it and creates one linked successor that consolidates
the remaining authorized correction batch. This is a history-safety boundary,
not permission to create a commit for every subsequent review iteration.

## Documentation Plan

- **Scope element:** Review-entry provenance, Stage 1 selection, canonical
  roadmap/change ownership, and plan-correction commit convergence.
- **Audience and lasting need:** Installed-kit users and lifecycle agents need
  concise orientation and executable owner-specific rules without copying the
  shared procedure.
- **Document and location:** Update `.openspec-kit/README.md`, the canonical
  standards under `.openspec-kit/standards/`, and the affected lifecycle skills
  under `.agents/skills/`; retain the detailed procedure only in its owning
  standard.
- **Action:** `UPDATE`.
- **References to update:** Recheck Governance and the managed agent block for
  routing consistency; preserve source/distribution and managed-block parity.
- **Proof:** Run local-link, terminology, parity, UTF-8, and focused contract
  checks. Give a `fresh-reader` only the changed reader-facing surfaces and the
  intended rules, then record its requested and actual profile settings,
  rubric, findings, dispositions, fallback, and limitations in `evidence.md`.

## Risks / Trade-offs

- **Human first-result review loses context independence** → Preserve complete
  scope and proportional rigor in the presiding context and describe the result
  as bounded, never independent.
- **“Bounded” could be misread as narrow** → Specify that human entry may need
  full-target inspection and that only isolation eligibility changes.
- **Duplicated owner wording can drift** → Keep selection mechanics canonical
  in the shared standard and use concise linked consequences in skills.
- **Route provenance may be ambiguous after manual handoff** → Fail closed to
  Governance requalification without dispatching an isolated reviewer.
- **Archived delta could erase existing scenarios** → Compare every modified
  requirement with its full accepted counterpart before checkpoint and repeat
  the archive-applicability check in Plan Review.
- **The roadmap could become too vague after initiation** → Retain objective,
  identity/link, sequence, dependencies, status, item boundaries, and later-
  item relationships as mandatory roadmap truth and let Plan Review enforce
  fit.
- **Deferred roadmap work could be mistaken for alignment** → Record the exact
  affected roadmap facts, owner choice, standalone/deferred classification, and
  prohibited roadmap lifecycle effects in the plan and review record.
- **A low-risk label could become a shortcut around review** → Require the
  complete proportional-rigor factors, record Verification reasons, and retain
  full bounded Stage 1 plus Stage 2.
