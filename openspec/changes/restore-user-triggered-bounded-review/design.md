## Context

The accepted review architecture has two explicit entry paths: automatic entry
after governed mutation and human entry through Feedback, Direction, comments,
or direct review invocation. Current Preflight rules classify Stage 1 mainly
from target identity and baseline coverage, so both entry paths can reach an
isolated reviewer. The V1 roadmap correction finalized at `b99111c` establishes
that entry provenance must be evaluated first: automatic entry may permit
isolation; human entry does so only when the same invocation explicitly
requests isolated, fresh, or sub-agent review.

The implementation spans the shared review standard, three review owners,
their accepted specifications, managed distribution copies, orientation, and
contract checks. It must remain visible and reconstructable from the current
conversation and handoff; no session database or hidden isolation budget is
allowed.

## Goals / Non-Goals

**Goals:**

- Make `automatic` and `human` the explicit review-entry provenance values.
- Make isolation eligibility the conjunction of automatic entry and existing
  first/effectively-new criteria.
- Make every human entry bounded in the presiding context while retaining full
  proportional rigor, both stages, findings, records, and correction routing,
  except for an explicit isolated/fresh/sub-agent review instruction.
- Fail closed without dispatch when entry provenance is missing or conflicting.
- Keep source, distributable payload, accepted specs, and tests coherent.

**Non-Goals:**

- Changing which targets are lifecycle-eligible for review.
- Weakening automatic review, proportional rigor, Stage 2 ownership, or
  correction convergence.
- Treating human input as a Stage 1 finding or granting mutation authority.
- Adding persistent session state, a controller, or a reviewer budget.
- Changing documentation fresh-reader behavior, acceptance, or completion.

## Decisions

### 1. Entry provenance precedes target classification

Preflight first records whether entry is `automatic` or `human`. Human entry
selects bounded Stage 1 unless that invocation explicitly requests isolated,
fresh, or sub-agent review. Target classification still scopes the review and
calibrates rigor but cannot independently enable isolation for human entry.
Automatic entry uses the existing bounded, effectively-new, and unbounded
analysis.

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
it, automatic first/effectively-new branches retain it, ambiguous provenance
stops, and bounded human review retains both stages and proportional rigor. Payload
parity checks will cover `.openspec-kit/`, `.agents/skills/`, root managed
orientation, accepted specs, and distribution inventory as applicable.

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
