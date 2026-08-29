# Deterministic Governance Kit action packets roadmap

## Objective

- **Audience or user:** Governance Kit owners and maintainers who must resume
  or carry governed work through Execute and Review without mistaking
  repository facts for lifecycle authority.
- **Functional outcome:** Prove whether deterministic, source-linked Governance
  Kit action packets can reduce whole-task agent reconstruction burden while
  preserving correctness, owner authority, truthful evidence, and proportional
  total cost.
- **Successful terminal outcomes:** This objective succeeds when either one
  project-local, read-only action-packet generator earns retention through a
  credible recurring-value and maintenance-payback case that survives the
  required local cold-resume check, or the line stops with no retained
  generator because the earlier no-build or static experiment shows that
  further work cannot justify its total cost. A later implementation-stage
  removal remains a truthful terminal result, but it is not silently
  reclassified as the authorized successful no-build outcome.

## Evidence and constraints

- The adopted
  [preserve-user-outcomes-through-delivery packet](../improvements/archive/2026-08-27-preserve-user-outcomes-through-delivery/improvement.md)
  supplies two detailed project incidents showing that locally coherent tasks,
  safeguards, evidence, and terminal states can fail to satisfy a parent
  outcome. Its evidence is project-local and does not establish prevalence.
  Item 1 adopts only the minimum reusable core selected below; the archived
  packet remains advisory evidence rather than canonical strategy.
- The archived
  [evidence-driven experimentation roadmap](archive/2026-08-24-evidence-driven-experimentation/evidence-driven-experimentation-roadmap.md)
  and its experiments are historical evidence only. They are not reopened or
  rewritten. In particular, the final valid Git-checkpoint CLI comparison was
  contradicted and removed its unearned CLI, demonstrating that deterministic
  technical correctness and apparent interaction savings do not establish
  whole-task value. The final valid comparison found equal agent-visible
  interactions in its matched pairs; only earlier inadmissible observations
  had suggested possible elapsed-time or interaction savings.
- The completed
  [strengthen-experiment-evidence-qualification change](../openspec/changes/archive/2026-08-24-strengthen-experiment-evidence-qualification/evidence.md)
  is existing infrastructure. It already owns decision-sensitive measures,
  authoritative source-to-result traces, pre-build and pre-score stops, honest
  limitations, and bounded recovery. This roadmap uses that result without
  reopening the change or duplicating its procedures.
- Current documentation and readability rules remain the baseline: one
  canonical shared rule owner and thin lifecycle consumers. Fragmented or
  duplicated guidance is counterevidence for a generator, not a reason to
  automate the fragmentation.
- Every item needs its own OpenSpec planning, review, execution, evidence,
  acceptance, and completion authority. This roadmap grants none of those
  later effects and does not initiate Item 1.

## Minimum conditional sequence

### 1. Preserve user outcomes through delivery

- **Status:** Done; delivery, review, Human Acceptance, and completion passed.
- **Change:**
  [`preserve-user-outcomes-through-delivery`](../openspec/changes/archive/2026-08-27-preserve-user-outcomes-through-delivery/proposal.md)
- **Outcome:** Establish one owner-confirmed observable outcome invariant and
  keep its meaning available to the existing lifecycle. Separate system-owned
  reproducible work from irreducible user actions. Before acceptance or
  completion, map subordinate task, diagnostic-arm, evidence, negative,
  inconclusive, not-applicable, and no-result outcomes back to the parent
  outcome. A safely repairable prerequisite cannot itself satisfy that parent
  outcome.
- **Primary real-use scenario:** For a representative change whose promised
  result includes setup, automation, migration, recovery, simplification, or
  reduced operator burden, confirm the observable outcome and burden boundary,
  then inspect an early real-entry-path or walking-skeleton observation. Treat
  an unexpected real-route prerequisite or transfer of derivable work to the
  user as possible design counterevidence and verify that a subordinate stop
  cannot be mistaken for satisfaction of the confirmed parent outcome.
- **Dependencies:** None. Planning must compare the adopted packet with current
  minimum-sufficiency, protected-meaning, evidence, experiment-readiness,
  review, acceptance, and completion owners before selecting exact consumers.
- **Why now:** Later packet experiments need a truthful definition of the
  whole task's intended outcome. Optimizing reconstruction before preserving
  that outcome could make the wrong route cheaper and more convincing.
- **Boundaries:** Use one canonical shared owner and thin lifecycle consumers.
  Do not create a lifecycle phase, universal outcome database, fixed result
  taxonomy, parallel task or status system, or mandatory live acceptance for
  every change. Require an early real-entry-path observation only when the
  promised outcome includes setup, automation, migration, recovery,
  simplification, or reduced operator burden.

### 2. Experiment with a static Governance action packet

- **Status:** Active; the approved resilience successor exhausted setup recovery and awaits Change Review.
- **Change:**
  [`experiment-static-governance-action-packet`](../openspec/changes/experiment-static-governance-action-packet/proposal.md)
- **Outcome:** Without building a CLI, manually assemble the exact bounded,
  deterministic, source-linked packet a future generator might produce for a
  small representative set of historical Governance Kit Execute and Review
  checkpoints. Compare the current written route with the same route plus the
  packet, judging correctness and false-authority behavior first and then total
  residual reconstruction burden and total experiment cost.
- **Primary real-use scenario:** On frozen matched historical checkpoint cases,
  use independently reconstructed conditions: the current written Governance
  Kit route and that route plus the static packet. Counterbalance their order
  or assign them separately so prior reconstruction and case familiarity
  cannot become treatment benefit. Freeze packet content before observation.
  Record files and instruction sections loaded, source lookups, correction
  loops, residual work, elapsed time, context volume, and agent-visible
  interactions. Count design, corpus construction, apparatus, model calls,
  scoring, review, diagnosis, and likely maintenance as experiment cost.
- **Dependencies:** Item 1 is Done and its outcome invariant can prevent a
  locally correct packet result from standing in for the whole task. The
  accepted evidence-qualification infrastructure governs measurement meaning,
  provenance, admission, stops, and limitations.
- **Why now:** A static packet is the cheapest faithful way to test whether
  mechanizable reconstruction is the real bottleneck before paying to create
  and maintain a generator.
- **Packet boundary:** The packet must distinguish caller-supplied inputs, raw
  source-declared values, deterministic cross-record consistency results, and
  semantic unknowns. Within those classes it may contain only mechanically
  derivable facts: explicit target and requested action; OpenSpec version,
  schema, artifact paths, action context, planning completion, task progress,
  and remaining nested tasks; stable Plan Review location and checkpoint;
  roadmap relationship, item, status, and next-action pointer; evidence and
  findings locations and stable labels; trusted Git checkpoint, branch,
  dirty-path classification, working-commit facts, and other deterministic
  checkpoint facts; evidence dependencies and freshness conditions; canonical
  instruction and source anchors; and unknowns, conflicts, limitations, and
  mandatory deterministic stops. Labels such as `trusted`, `stable`,
  `complete`, or `fresh` are permitted only when an exact authoritative record
  and deterministic consistency rule establish that bounded meaning;
  otherwise the packet emits provenance, conflict, unknown, or stop without
  upgrading the claim.
- **Authority boundary:** The packet must not decide or infer lifecycle phase
  from repository state, authority, protected meaning, owner approval, Human
  Acceptance, completion, lifecycle eligibility, owner satisfaction, whether a
  correction is within-plan, whether evidence supports a semantic claim, or
  roadmap strategy.
- **Decision rule:** Correctness and false-authority behavior come first.
  Tool-call count, subprocess count, prompt length, or context reduction alone
  cannot support the generator. Stop the CLI line if the packet does not
  materially reduce whole-task burden. If most benefit comes from fragmented
  or duplicated documentation rather than mechanizable state reconstruction,
  route the smallest documentation correction and stop the generator line.

### 3. Implement a bounded action-packet inspector

- **Status:** Proposed; conditional on accepted support from Item 2 and a
  credible recurring-payback case.
- **Outcome:** Implement a project-local, read-only generator containing only
  packet fields that Item 2 showed to be useful. It requires an explicit target
  and requested action, derives facts freshly, preserves provenance and
  limitations, fails closed on incompatible drift, emits bounded
  machine-readable output, and performs no mutation or semantic lifecycle
  decision.
- **Primary real-use scenario:** Repeat Item 2's matched comparison with the
  implemented inspector and include implementation, test, review,
  compatibility, likely maintenance, and residual reconstruction costs. Remove
  the generator if retained whole-task value is not demonstrated.
- **Dependencies:** Item 2 has an accepted supported result and a credible
  recurring-payback case after all experiment and maintenance costs.
- **Why now:** Implementation is warranted only after the no-build comparison
  isolates useful mechanizable facts and shows that their recurring value can
  repay a maintained project-local surface.
- **Boundaries:** Require explicit target and requested action. Derive facts
  freshly; preserve source anchors, freshness, unknowns, conflicts, and
  limitations; fail closed on incompatible OpenSpec, schema, or canonical-
  source drift; emit bounded machine-readable output; and perform no mutation.
  Make no phase, authority, protected-meaning, acceptance, completion,
  eligibility, or roadmap-strategy decision. Do not implement fields that the
  static experiment did not show to be useful.

### 4. Test cold resume and conditional portability

- **Status:** Proposed; conditional on Item 3 earning local retention.
- **Outcome:** Test a cold, fresh-context resume using the retained local
  generator. Test one other supported harness only when the local evidence
  shows that the additional cost can change a practical retention or
  portability decision.
- **Primary real-use scenario:** Compare separately assigned or counterbalanced
  fresh contexts using a frozen representative checkpoint: one receives the
  current Governance Kit route alone and one receives that route plus the
  retained packet. Measure correctness, false-authority behavior, whole-task
  residual reconstruction, and total cost without cross-condition learning.
  Observe an actual portability gap before planning any adapter.
- **Dependencies:** Item 3 has a reviewed and accepted retained local
  generator with demonstrated value and an identified cold-resume decision.
- **Why now:** Cold-resume evidence is meaningful only for a generator that
  already earned local retention. Cross-harness work is useful only after
  local evidence exposes a decision-relevant portability question.
- **Boundaries:** Do not build adapters before observing a portability gap. Do
  not expand to additional harness experiments without a later qualified
  roadmap decision.

## Deferred opportunities and stop conditions

The following remain outside this roadmap unless later evidence activates a
qualified reconsideration trigger:

- bounded adaptive experiment authority;
- broad proportional test and evidence architecture;
- broad operational documentation architecture;
- harness experiments beyond Item 4's conditional single-harness comparison;
- a general governance compiler;
- another checkpoint interpreter; and
- lifecycle orchestration or mutation automation.

Stop the generator line at the earliest evidence-supported terminal outcome:

- Item 2 finds no material whole-task reduction or unacceptable correctness or
  false-authority behavior;
- Item 2 finds documentation fragmentation or duplication explains most of
  the benefit, in which case route only the smallest documentation correction;
- no credible recurring-payback case remains after counting total experiment,
  implementation, compatibility, review, and likely maintenance cost;
- Item 3's repeated comparison does not demonstrate retained value, in which
  case remove the generator; or
- new evidence shows that deterministic packets cannot preserve provenance,
  freshness, unknowns, conflicts, limitations, or mandatory stops without
  implying forbidden semantic authority.

## Decisions and rejected paths

- Put outcome preservation first because whole-task efficiency is valuable
  only when the confirmed parent result and burden boundary remain intact.
- Use a manual static packet before any generator because it tests the key
  value premise at lower cost and can terminate the line without source or
  maintenance burden.
- Separate correctness and false-authority behavior from efficiency. A shorter
  route that encourages semantic inference from repository facts is a failure.
- Treat both local retention and evidence-supported no-build termination as
  successful objective outcomes. The roadmap is deciding whether a generator
  deserves to exist, not assuming that it should.
- Do not add a support brief or flowchart. The roadmap can preserve the
  decision logic, evidence limits, packet boundary, conditional sequence, and
  stop rules without another maintained surface.

## Revision triggers

- Item 1 cannot express the selected reusable core through one canonical owner
  and thin consumers without a broader lifecycle architecture.
- Current accepted capability already provides a materially equivalent
  deterministic packet or makes the static comparison redundant.
- The representative corpus cannot distinguish mechanizable reconstruction
  from documentation lookup or cannot measure false-authority behavior
  credibly at proportional cost.
- Item 2 supports a materially different useful boundary, recurring-payback
  horizon, or stop rule from the one recorded here.
- An observed local-retention result exposes a bounded cold-resume or
  portability decision that changes Item 4's justified scope.

## Review record

Roadmap review evidence is preserved in the
[dedicated review record](deterministic-governance-action-packets-review.md).

## Next governed action

Item 1 is Done and Item 2 remains Active. The owner-approved resilience
successor preserved another honest `Setup invalid` stop after its fresh
selector and sole repair both failed admission for
`experiment-static-governance-action-packet`; the next eligible action is
Change Review for that delivery. This roadmap does not itself authorize any
Item 3 work.
