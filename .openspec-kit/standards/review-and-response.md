# Review and response

This standard is a shared procedure library. It has no independent entry point.
Governance qualifies the target, authority, and lifecycle route; Roadmap Develop
Review, Plan Review, or Change Review presides over the applicable review.

Every completed Roadmap Develop, Change Initiate, Change Update, or Change
Execute mutation enters its owning review before the result is stable. An owner
may also request review of an eligible current roadmap, complete plan, or
completed delivery. A manual review request authorizes review findings,
recommendations, records, and checkpointing only; it does not authorize a
roadmap, plan, delivery, acceptance, or completion mutation.

Review can begin in only two ways:

- **Automatic:** completed governed work goes directly to its owning review.
- **Human:** a person supplies eligible feedback, direction, comments, a review
  request, or applicable external review work. Human feedback and direction go
  to Stage 2 under their original source; they are not relabeled as Stage 1
  findings.

Who performs the Stage 1 analysis does not create another way to begin review.
That analysis may come from:

- the presiding governed agent;
- one qualified internally isolated reviewer, when selected after automatic
  entry; or
- an owner-operated external agent, whose completed work the owner supplies
  through human entry.

The presiding governed agent still owns Preflight, Stage 2, review records,
correction routing, acceptance, checkpointing, and lifecycle authority. An
internal or external reviewer supplies analysis; it does not gain those
responsibilities.

Preflight records one of those provenance values from the qualified route.
Only a frozen mutation handoff is `automatic`; repository state, target
freshness, an earlier mutation, or remembered session history cannot establish
it. If provenance is missing or conflicts with the route, stop for Governance
requalification and dispatch no reviewer. A human entry takes its Stage 1 route
from [Classify the review scope and choose Stage 1](#classify-the-review-scope-and-choose-stage-1):
an owner's request for Plan or Change Review dispatches one isolated reviewer
from the session where it was asked, and no one is sent to open a fresh session
for isolation.

### Compose owner-operated external Stage 1 work

For Roadmap Develop Review, Plan Review, or Change Review, a human entry may
bring applicable Stage 1 work completed through the [External Advisory
standard](external-advisory.md).
Preflight verifies the packet's workflow, target, repository, checkpoint,
scope, evidence, limitations, and current applicability, reusing the existing
frozen and contained read-only inputs where they apply.

The current context still presides. It checks material local gaps, records the
external source and limitations truthfully, and passes the substantive result
to Stage 2 without internal redispatch or repeated semantic review. Do not call
the result an internally isolated OSGK reviewer run. Preflight, coverage and
rigor, Stage 2, records, corrections, acceptance, checkpointing, and authority
remain with the owning review. Reopen a packet conclusion only for a concrete
reason named by the shared procedure and only to the affected extent.

When inspectable evidence supports it, external Stage 1 findings may include
proportionate correction or remediation realization. A material finding names
the defect and affected surface. As applicable, it also identifies the intended
correction or remediation, affected and preserved requirements, scenarios,
tasks, implementation or documentation surfaces, evidence to repeat or
preserve, host-validation dependencies, and a useful replacement shape. Do not
manufacture irrelevant categories. This realization remains advisory: Stage 2
alone dispositions the finding, determines authority and route, and decides
whether the result affects implementation, the stable plan, evidence,
complexity, or roadmap meaning.

Stage 2 assesses supplied realization with its finding. Accepted realization
remains part of the accepted result unless Stage 2 explicitly rejects, narrows,
or supersedes it. Record every material divergence and its evidence consequence
so the correction or remediation workflow can consume accepted realization as
prior work rather than redesign it silently.

For an external Plan Review or Change Review response, present
`# Executive Summary` immediately before the complete
`# External Governed Work Packet`. Start the summary with `## Overall conclusion`
and a concise point-form result. For each material finding, give one short
point-form block stating the finding, what it means, why it matters, the
recommended correction or remediation, and its main risks or practical
implications. Include preserved results, material limits or local checks, and
the next governed step succinctly where applicable. When there are no material
findings, say so plainly and give the result, material limits, and next step
without empty finding blocks. Keep detailed evidence, rationale, exact edits,
host mechanics, and validation in the complete packet. Use as few words as
fidelity permits; no word-count quota applies.
Return the Executive Summary followed by the complete packet manually under
[External Advisory's return procedure](external-advisory.md#return-advisory-work).
Do not duplicate the owner briefing in the packet. The receiver records sufficient
local source preservation before treating incorporation as complete.
The summary is presentation only: it adds no finding,
packet field, Stage 2 decision, or authority. Preserve Roadmap Review's
existing response composition. A Plan Review finding should identify affected
and preserved plan surfaces and local checks needed for its correction. A
Change Review finding should distinguish a delivery defect from a plan defect
or evidence gap and identify affected and preserved delivery and proof. Stage 2
records any accepted, narrowed, rejected, or superseded prescription before
the next workflow uses it.

The common procedure is:

1. **Preflight — scope the review:** verify the target-specific baseline,
   exact change and evidence coverage, Stage 1 mode and rigor, packet, and
   limitations.
2. **Stage 1 — inspect and challenge:** inspect the scoped target and primary
   evidence and return material advisory findings and limitations.
3. **Stage 2 — assess, decide, and route:** assess supplied human input and
   Stage 1 findings, decide the response and authority, own records, and route
   any correction.

Roadmap Develop Authoring, Change Initiate, Change Update, and Change Execute
own authorized mutations. Review remains read-only for the roadmap, plan, or
delivery meaning it assesses.

## Key terms

- **Review target:** the exact roadmap, complete plan, or completed delivery
  being assessed.
- **Review baseline:** the prior independently reviewed checkpoint and the
  consequential claims that review covered.
- **Protected meaning:** the canonical intent that current approval preserves.
  It is enshrined in the authoritative roadmap, stable complete-plan
  artifacts, accepted specifications, and accepted findings, governance
  recommendations, or owner decisions. An unaccepted finding or recommendation
  remains advisory. Delivery evidence may expose a defect but does not silently
  redefine intent.

When a correction changes protected meaning or a finding disproves an
assumption shared by several requirements, follow that meaning through the
smallest materially affected authoritative set before calling the result
stable. State the changed meaning or failed assumption; identify affected
requirements, scenarios, decision-bearing claims, and evidence; and resolve
each as corrected, demonstrably compatible unchanged, historical, or still
conflicting. Recheck mechanisms retained only for the superseded assumption.
Preserve unaffected evidence. A broad claim disproved by one counterexample
stays invalid until suitable replacement proof covers the materially affected
obligations. Record this judgment in the existing review record; it needs no
new graph or checklist artifact.

## Enter the owning review

Human input is a first-class review entry. Eligible roadmap input enters
Roadmap Develop Review Stage 2, complete-plan input enters Plan Review Stage 2,
and completed-delivery input enters Change Review Stage 2. Preserve the source
and qualified authority; do not require a preceding mutation or manufacture a
Stage 1 finding to carry the comment.

Automatic entry follows the mutation:

- Roadmap Develop Authoring -> Roadmap Develop Review;
- first complete plan from Change Initiate -> Plan Review;
- complete-plan correction from Change Update -> Plan Review; and
- completed delivery or remediation from Change Execute -> Change Review.

This automatic entry is immediate lifecycle continuation, not a handoff that
returns control. The mutation owner ends its mutation phase after freezing the
working commit and scope packet; the presiding agent then enters the owning
review's Preflight before any user-facing response. For completed delivery the
presiding agent is the change's planner: Execute hands the packet to it through
the helper's return route (a fresh planner if none can take it), not to its own
session. That packet is sufficient
review-entry authority and requires no additional owner invocation. The source
mutation workflow does not choose isolated or context-integrated Stage 1, dispatch a
reviewer, perform review, or decide that the result is stable; Preflight and
the owning review retain those decisions.

Incomplete first-plan input stays with
Change Initiate. Input during unfinished execution stays with Change Execute
until a complete reviewable delivery exists; plan-changing input is preserved
and enters Plan Review Stage 2 for assessment. An authorized correction runs
Change Update and returns to Plan Review before execution resumes. Feedback
remains assessment-only. Qualified Direction carries only the authority
Governance established for its exact effect.

Repository state alone never activates a workflow.

## Preflight — scope the review

Preflight verifies:

- lifecycle eligibility, target, roadmap relationship, authority, and record
  path;
- immutable run base, current working commit/tree, and prior/current
  checkpoints;
- the target-specific **review baseline**: the exact prior independently
  reviewed roadmap, plan, or delivery checkpoint and the consequential claims
  it covered;
- implemented finding labels or completed task labels;
- every changed path and direct effect;
- directly affected requirements, behavior, architecture, documentation,
  dependencies, operations, security, permissions, failure/recovery, risk,
  proof, and acceptance;
- invalidated and preserved claims and the earlier evidence or assumptions on
  which they rely; and
- limitations, uncertainty, overlap, and evidence dependencies; and
- review-entry provenance (`automatic` or `human`).

Missing, stale, conflicting, or unreconstructable facts fail closed. An
unbounded return requires Governance requalification.

### Classify the review scope and choose Stage 1

The completed mutation supplies facts, not a review-mode label: its run base
and current tree, prior checkpoints, implemented labels, exact changed paths
and direct effects, invalidated and preserved claims, evidence dependencies,
limitations, and uncertainty. Preflight verifies those facts and alone
classifies the review scope. Record factor-by-factor evidence for scope, risk,
complexity, uncertainty, reversibility, invalidated claims, credible
alternatives, and direct provability; file count, capability count, document
length, and target identity are not substitutes. Record one coverage result:

- **New:** the target has no prior review baseline.
- **Bounded:** every changed surface and direct effect is known, protected
  meaning remains stable, and earlier review and proof can be rechecked only
  where their evidence or assumptions changed.
- **Effectively new:** replacement-level reframing, extensive interacting
  modifications, or cumulative effects make the target equivalent to a first
  review.
- **Unbounded:** scope, authority, effects, or evidence dependencies cannot be
  established reliably; stop for Governance requalification.

Classify a correction return by what it replaces, not by its size. A correction
is `bounded` unless it replaces the result or its framing. Edit size, the number
of requirements touched and owner-approved changes to protected meaning do not
make it `effectively new`. The agent may only propose `effectively new`, as
an explicit owner question naming that coverage and what the correction
replaces; only a yes to that question makes it so. If a later Preflight finds
that a correction expected to be bounded replaced the result or its framing, it
stops for the owner instead of raising coverage. A review-helper refusal,
limitation or usage text never changes coverage. The yes to that question also
approves the fresh planner for Change Update and the isolated review after it,
so no second question is asked.

The recorded provenance, coverage, and rigor control Stage 1 mode:

- An owner's request for Plan or Change Review dispatches one isolated
  read-only Stage 1 for the current target and checkpoint, from the session
  where the owner asked, at any coverage (`--owner-request`). The request need
  not say isolated, fresh or sub-agent, and no one is told to open a fresh
  session. Stage 1 stays context-integrated instead when the owner asks to keep
  the review in this session or supplies applicable external Stage 1 work.
  Feedback or comments alone dispatch nothing. Roadmap Review is unchanged: a
  human entry stays context-integrated, and its isolation returns only the
  manual or External Advisory packet.
- Automatic Roadmap and Plan Review uses isolated Stage 1 only for `new`
  coverage (the first complete result) with Focused, Deep, or Adversarial
  rigor; Verification stays context-integrated. Every later correction return is
  reviewed context-integrated. An `effectively new` return uses isolated Stage 1
  only with the owner's yes, and the Stage 2 yes that approved an effectively
  new correction counts (cite it as `--owner-decision`).
- Automatic Change Review uses isolated Stage 1 only for the first complete
  delivery. Every later bounded round is reviewed context-integrated; an
  `effectively new` one needs the owner's yes to an explicit question naming
  that coverage and what the correction replaces.
- `unbounded` coverage stops for Governance requalification without dispatch.

Context-integrated Stage 1 is still complete and proportionate. For a human
first or effectively-new target it expands to every necessary surface and may
use any applicable rigor; `bounded` describes context ownership, not reduced
scope. A reliable later result covers every changed surface, each direct
effect, and only earlier context and evidence whose claim or assumption may
have changed. Wording, formatting, terminology, record placement, or one
consequential local correction alone does not make a target effectively new.

Roadmap, plan, and delivery are distinct review targets. One governed workflow
run dispatches at most one isolated Stage 1 for the same target and baseline.
A correction return does not reset that limit by creating a new baseline.
A finding never launches another reviewer. Any internal mechanism used to
enforce that invariant stays in the operational record; do not expose it as a
user-facing budget.

### Calibrate Roadmap and Plan Review rigor

Record how scope, risk, complexity, uncertainty, reversibility, invalidated
claims, and credible alternatives affect rigor. Select:

1. **Verification** for narrow, reversible, directly supported results.
2. **Focused challenge** for bounded risks, assumptions, or alternatives.
3. **Deep challenge** for consequential interactions, uncertainty, or several
   credible approaches.
4. **Adversarial premise review** for high-risk, difficult-to-reverse,
   complex, or alternative-rich framing.

Deep and Adversarial Stage 1 require read-only OpenSpec Explore through the
[planning and exploration standard](planning-and-exploration.md). Rigor is
recorded independently of coverage and the host's actual model selector, then
consumed with provenance and target type by the mode rules above.

### Freeze a contained packet

Only after automatic Preflight selects isolated Stage 1, apply the canonical
[selection and runtime-record rules](isolated-agent-profiles.md#select-an-isolated-lifecycle-reviewer).
The profile standard owns the choice, validation, stop, and evidence semantics;
this review standard owns when packet freeze and dispatch occur.

Every isolated Stage 1 packet, local or external, is exactly three parts, which
the session-handoff helper composes from request fields:

1. the complete *Stage 1 — inspect and challenge* section of this standard;
2. the review identity: review kind, change, branch, checkpoint and, for Change
   Review, the review baseline, plus the path of the helper-written delivery
   diff (`git diff --stat` and `git diff <baseline>..<checkpoint>`, kept outside
   the worktree and deleted afterwards) whenever a baseline is given; and
3. owner feedback to assess, verbatim, when there is some.

The reviewer reads the normative artifacts, the diff file and the evidence from
the named checkpoint itself; it has no git access. Add nothing else: no focus list,
claim map, summary, risk list, evidence index, conversation or return format.
The helper refuses free caller text. Dispatch with one command from the
change's worktree; the helper derives repository, branch, change and
checkpoint:

```sh
node .openspec-kit/bin/session-handoff.mjs start --kind plan|change \
  --coverage new|effectively-new --round <n> \
  [--owner-decision <ref> | --owner-request "<owner words>"] \
  [--model <model> --thinking <level>] [--baseline <sha>] [--feedback-file <f>] \
  [--approval "<owner words>"] \
  [--tier first-line|extraordinary] [--escalation-approval <words>]
```

A refused or uncertain start is recovered as in [Owner-approved session launch](harness-workspaces.md#owner-approved-session-launch) step 4: correct and rerun only when `attempts` is empty, and check the session list for the marker before any other rerun.

`start` blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s. If it returns `pending`, run the returned `review-poll` command with the same time limit until it returns a final result. Polling is not a retry; never start another reviewer for that review. Do not change anything in the worktree (no edits, staging or commits) until the final result: the repository post-check compares it with its state before the review. If a `review-poll` call is killed by its time limit, run the same `review-poll` command again.

The helper refuses other coverage values (unless `--owner-request` carries the
owner's words, which dispatches at any coverage of `new`, `bounded` or
`effectively-new`), `effectively-new` without `--owner-decision`, and rounds
above 3 without an owner decision. A bounded round is reviewed in this session
and makes no helper call.

`--baseline` is required for Change Review. Resolve an omitted pair and its
confirmation through [Model roles](harness-workspaces.md#model-roles). Do not read the helper source or
write a request file. A completed result carries the helper's `intake` line:
record the result and enter Stage 2 before any correction. The reviewer returns material findings and
a Limitations section. Format problems return with a validation report. Before
Stage 2, record a flagged result's usability decision under
[the profile standard](isolated-agent-profiles.md#local-reviewer-profile).
The profile standard's configuration record goes in the review record, not the packet.

Validate the packet. For change Plan/Change Review, use the profile standard's explicit-choice or configured-role precedence.
Local starts a fresh
contained Paseo `pi-reviewer` session through the session-handoff helper; external
returns the External Advisory packet. The owner choice or configured role selects the route and pair, not a mechanism.
Only [bounded launch recovery](harness-workspaces.md#bounded-launch-recovery) may retry a start. Native Codex has no local reviewer route. Missing or
mismatched profile/bridge, unavailable pair, dispatch/wait/collection failure,
unlocated, empty or oversized output, timeout, stall, cleanup failure or repository
post-check failure admits no partial result and returns the external-reviewer
handoff. Ask before any required push.

The local reviewer writes nothing and returns one labeled advisory result within
up to 60 minutes through `start` and `review-poll`, then stops/archives; never resume it or send follow-up work.
A reviewer whose log has not grown for 5 minutes (after the first 600 s), or whose session failed or is missing in `start` or a poll, ends as `review-stalled`, and one still
running at 60 minutes ends as `review-timeout`; neither admits a partial result. An abandoned review (its presiding agent
stopped polling) keeps running until Paseo ends it; a later helper call deletes its private state and diff.
Record `paseo-session: contained (pi-reviewer)`, requested/observed identity and the
repository post-check, including its inability to detect pushes/external writes.
Roadmap isolation returns only the manual or External Advisory frozen packet.
Bounded Stage 1 stays in the presiding context and dispatches no reviewer unless
the owner asked for the review. An owner's request dispatches from the current
session; no fresh session is opened for isolation.

## Stage 1 — inspect and challenge

The shared material assessment below inspects the scoped roadmap, plan,
delivery, or advisory proposal and its primary evidence. Lifecycle Stage 1
applies it to its selected review target. It checks:

- whether the mutation or work actually produced the result it claims;
- completeness and correctness, including omissions, inaccuracies, unintended
  consequences, and unfinished work;
- unnecessary complexity, redundancy, obscurity, and maintainability;
- compliance with applicable project and kit instructions, standards, and
  documentation;
- whether the result follows the owner's underlying intent without an
  over-literal or over-broad interpretation;
- whether supporting work still serves the objective that caused it to exist,
  including when it uses a separate item or change;
- whether separately scheduled support is being treated as its own outcome
  without useful value now and explicit owner approval, or an optional report,
  diagnostic, or helper became mandatory based only on technical usefulness;
- whether a series of corrections together materially changed approved
  architecture, infrastructure, permissions, responsibilities, operating
  burden, or maintenance without returning through plan review;
- for Plan Review, whether the proposed change outcome serves the roadmap or
  standalone objective and whether the proposed plan serves that outcome under
  the [simplest-complete-result
  rule](change-boundaries.md#choose-the-minimum-sufficient-result),
  including comparison with any credible simpler complete alternative across
  behavior, dependencies, risk, reversibility, documentation, proof, and
  roadmap effects without treating fewer files or tasks as sufficient by
  itself;
- assumptions, credible alternatives, failure paths, risks, proof, and direct
  effects;
- whether expected value and risk reduction justify introduced risk,
  implementation effort, routine operational overhead, maintenance burden,
  and reduced reversibility when compared with the simplest credible complete
  alternative, including a safe stop or bounded result when sufficient; and
- governance integrity, including authority, scope, evidence, checkpoint,
  dependency, route, acceptance, and other decision gaps.

Stage 1 returns only material findings and limitations. It does not
disposition, authorize, route, mutate, write records, stage, or checkpoint.
This list is the shared material review assessment for Roadmap, Plan, Change,
and Improvement Capture review. The change-boundary standard remains the owner
of the rule for choosing the simplest complete result, keeping supporting work
tied to its objective, deciding whether support becomes its own outcome, and
checking the combined effect of corrections. Review exposes and routes a defect through the existing
response classes; it creates neither scope nor authority.

### Apply Documentation according to the review target

When documentation is material, Stage 1 answers the questions appropriate to
the target. Two sources may exist: the governing documentation decision or
approved baseline, and the actual durable artifacts or documentation surfaces
present at that lifecycle point. Review them separately; neither proves the
other.

#### For a planning target

Assess the proposed documentation responsibility and result:

- durable need;
- intended audience and reader task;
- canonical owner and location;
- directly affected consumers and justified local content;
- unnecessary duplication;
- proposed structure and relationships;
- navigation and entry points;
- procedure followability;
- documentation actions and delivery tasks; and
- proof.

This is prospective governance and design review. Separately inspect the
actual planning artifacts against applicable
[Documentation requirements](documentation.md#documentation-requirements).
Where they carry protected planning meaning, also apply Planning's
[owner-readable contract](planning-and-exploration.md#make-planning-artifacts-understandable-to-their-owner).

Keep the two results distinct:

- A correct Documentation Plan does not prove that actual planning artifacts
  are readable or organized.
- Readable planning artifacts do not prove that the proposed Documentation
  Plan is correct.

#### For a delivered target

Establish the approved result from:

- the Documentation Plan;
- planned tasks and proof obligations;
- accepted requirements; and
- reviewed corrections.

Verify every required action and planned owner-consumer relationship. A
completed checkbox is not proof.

Separately inspect the smallest complete actual surface set against all
applicable Documentation requirements, including:

- completeness, accuracy, and currency;
- intended-reader effectiveness, purpose, and next action;
- preserved conditions and boundaries;
- organization and progressive disclosure;
- navigation and links;
- canonical ownership and justified local content;
- unnecessary duplication;
- followable procedures and state-source machinery where required;
- intentional synchronized copies; and
- consistency across related documents.

Conformity with a flawed plan does not prove quality. Stage 2 classifies an
exposed plan defect, implementation defect, or strategic defect and uses its
existing route.

#### Keep lifecycle review in its role

Lifecycle review evaluates the actual result. It does not:

- replace the producer's same-context rewrite or claim that it happened without
  the producer's reconciliation;
- claim knowledge of a hidden producer process;
- infer Human Acceptance.

The sequence is producer same-context rewrite, lifecycle review, then planned
Human Acceptance. Review independently verifies the actual resulting text and
evidence; it does not rewrite the producer's result.

Review verifies the producer's passage coverage, the reader and purpose for
each passage, and any required reconciliation. It independently applies the
Documentation requirements and challenges whether a materially simpler
faithful explanation remains possible. It does not rerun the producer
operation as a substitute for review or silently apply replacement wording; a
remaining comprehension defect is recorded and routed through Stage 2.

### Preserve lifecycle review inputs and routes

Plan Review assesses captured origin, authentic decisions, protected change
meaning and actual prerequisites. Change Review assesses the reviewed delivered
result. Neither imposes recurring roadmap-fit/freshness checks, phase-caused
writes or pointer repair. Stage 2 distinguishes genuine change-layer corrections
from independent strategic work using Roadmaps' ownership routes; current
strategy does not supersede the initiated plan merely by being newer. Every
material finding still receives full scope/authority/proof disposition.

Preserve each material item under its original source. Use `Feedback Item
<number>` for supplied human input and `Review Finding <number>` for an
additional Stage 1 defect. Record source, target/checkpoint, claim, affected
surface, evidence, confidence or limitation, suggested remedy, and the exact
permission the input supplies or preserves. Interpret mixed input in context;
no mandatory message label is needed. Do not manufacture a
Stage 1 finding merely to carry human input into Stage 2.

## Stage 2 — assess, decide, and route

Complete the material review pass before returning one consolidated response.
In Plan and Change Review the reviewer never edits the reviewed plan or
implementation; corrections go through their owning correction workflow. For
each delivery finding, Change Review Stage 2 decides whether it is a correction
within existing protected meaning (Change Execute) or a possible plan change
(Plan Review Stage 2). Roadmap, separate-outcome, defer and no-change routes are
unchanged.

A finding never creates implementation, change, roadmap, or external scope by
itself. Reject a nonblocking opportunity when it is not useful. Defer it when
it may be useful but is not part of this result; deferral creates no active
scope. Preserve it as an active improvement packet only through exact
local-write authority, or adopt it later through separately authorized roadmap
or change work. Deferral alone creates neither a packet nor active scope.

Stage 2 receives supplied human input directly and the Stage 1 advisory
packet. For every item:

Keep the source of the review, packet transport details, finding labels, and
record identifiers in the review record. Present the owner with the practical
recommendation: what would change, what would remain unchanged, the material
consequences, and the decision or sequence being requested. Show an internal
identifier only when it helps traceability or disambiguation; never require the
owner to interpret or approve it separately.

When the owner unambiguously approves the recommendation and sequence, map that
decision to the applicable findings and correction packet internally. Do not
request separate approval of the source finding, external-advisory packet,
record identifier, or unchanged correction. Ask again only when a new material
choice, changed scope, stale state, ambiguity, or missing authority requires
another decision.

Before admitting a finding to current plan scope, classify its parent-relative
value and express that assessment through the existing disposition and
response-class fields:

- **blocking now:** `accept` with the applicable local, plan, or strategic
  correction; record the concrete current claim, safety, permission,
  correctness, recovery, or terminal-evidence consequence that makes deferral
  unacceptable;
- **separate valuable outcome:** `defer` with `separate outcome`;
- **optional assurance:** `defer` with `no change`; or
- **reject:** `reject` with `no change`.

These distinctions are an assessment, not a third recorded taxonomy.
Technical usefulness alone does not make a finding a prerequisite. Existing
correctness, permission, safety, recovery, and truthful terminal-evidence
blockers remain blockers when they have a concrete current consequence.

1. state the concern, request, or alternative and verify its material claim;
2. identify the settled decisions and protected meaning it may affect;
3. recover the relevant evidence, rationale, assumptions, constraints, and
   rejected paths;
4. inspect current implementation and primary evidence when applicable;
5. state exactly what the response would change and every directly affected
   requirement, behavior, architecture, implementation, documentation,
   dependency, operation, security, permission, migration, failure/recovery,
   rollback, validation, evidence, acceptance, roadmap, overlap, and risk;
6. classify the response;
7. record `accept`, `reject`, `defer`, or `pending owner decision` and one
   governing response; and
8. determine authority, exact affected surfaces, and lifecycle route.

Use one response class:

- `no change`: record why the target remains unchanged;
- `local correction`: route the exact same-owner correction;
- `plan correction`: route Change Update and Plan Review;
- `strategic correction`: route Roadmap Develop; or
- `separate outcome`: route a distinct change or roadmap item.

Protected meaning includes every settled consequential outcome, requirement,
behavior, architecture, ownership, interface, state, data flow, dependency,
sequence, security, permission, privacy, migration, operation, failure and
recovery, rollback, compatibility, deployment, documentation, validation,
evidence, acceptance, constraint, non-goal, assumption, rationale, and rejected
alternative.

If neither supplied input nor Stage 1 produces an item needing disposition or
correction, record any supplied nonblocking input, skip the item loop, run
scoped validation and the applicable evidence or acceptance-readiness check,
and return the stable result.

After that assessment, when the selected response would change protected
planning meaning and exact prior authority does not cover it, Stage 2 owns the
owner briefing. Apply the canonical [protected-planning confirmation
extension](planning-and-exploration.md#add-requirements-for-protected-planning-meaning)
before routing Roadmap Develop or Change Update. Use the assessment result to
state the proposed correction concretely and request the correction-and-review
route. An affected-surface inventory is supporting detail, not a substitute for
the owner explanation required by the linked rule.
Preserve the owner's exact confirmation and sequence in the correction packet;
general feedback does not approve the interpreted protected result.

## Decide authority and route corrections

A finding and recommendation are advisory. Stage 2 may automatically route a
local correction only when it is exact, preserves protected meaning, fits
already-qualified scope, paths, permissions, effects, risk, and acceptance,
leaves no consequential choice, and returns for review. Otherwise stop for the
exact authority, decision, strategic route, separate outcome, or
requalification.

An exact confirmed correction packet sent to Change Update must contain the
target, changed and preserved protected meaning, authority, affected paths and
consequences, validation and evidence dependencies, and the Update-to-Plan-
Review sequence. Change Update consumes that inherited explanation and
authority without briefing the owner again. An incomplete review-origin packet
returns to its presiding Review Stage 2 or Governance requalification without
an Update-owned briefing. Only an exact direct Governance route may designate
Change Update itself as the confirmation presenter.
For same-context continuation, also identify each incoming Review-owned record
path and its authorized content provenance, destination mutation paths, overlap
result, and combined checkpoint scope. Operations qualifies this content for
the checkpoint; the destination owner does not gain Review write authority.

- Roadmap correction -> Roadmap Develop Authoring -> Roadmap Develop Review.
- Complete-plan correction -> Change Update -> Plan Review.
- Implementation-only correction -> Change Execute -> Change Review.
- Independent roadmap-layer effect -> separately qualified Roadmap Develop
  or pending strategic input. Neither deferral nor a later strategy revision
  automatically makes an initiated change standalone or blocks its own truth.
- Possible plan change found by Change Review -> Plan Review Stage 2 in the
  change's planner session (see
  [Return to the planner](harness-workspaces.md#return-to-the-planner)), which decides whether the plan needs an update and
  whether that update changes protected meaning or corrects within it. A
  change to protected meaning needs the owner's approval first. Then Change
  Update -> Plan Review -> Change Execute -> the originating Change Review,
  subject to execution authority.
- Strategy plus actual protected-plan correction -> qualify both owning
  workflows separately, keep write sets/effects distinct, and return each
  mutation to its own review. Changed genuine dependencies/result still need
  plan/implementation correction. No strategy-only change automatically alters
  delivery or grants execution; missing execution authority still stops.

Change Review normally recommends owner-invoked Change Execute for incomplete
delivery. It auto-routes only when already-qualified execution authority covers
the exact correction. For roadmap-driven delivery, use the roadmap-impact taxonomy
and correction order in the [roadmap standard](roadmaps.md).

The correcting workflow checks its work and returns the factual packet listed
under Preflight. It does not decide that review passed. Preflight classifies
the review scope and selects Stage 1. Stage 2 decides whether the result is
stable and applies the convergence limit below. Repeat only proof whose
evidence or assumptions changed.

When correction moves to another lifecycle workflow, preserve the substantively
reviewed target. A same-context, already-authorized correction may carry the
Review-owned record into the destination mutation checkpoint after Operations
qualifies its exact paths, content provenance, overlap, and safety. A recipient
that must recover intermediate state gets a durable checkpoint first. Follow
the [operations checkpoint
procedure](operations-and-handoffs.md#checkpoint-one-governed-workflow-run)
for the exact Git mechanics; Review does not grant mutation ownership of its
record to Update or Execute.

## Scope proof and acceptance to the target

Review every changed surface. Repeat an earlier validation, evidence, or
acceptance observation only when a changed surface alters a claim, assumption,
behavior, risk, or owner-visible consequence on which it relied. Preserve
unaffected proof and record why it remains reliable.

Plan Review assesses each planned Automated Evidence and Human Acceptance
label for a clear claim, proportional feasible method, expected result,
timing, stable identity, and material-risk coverage. It previews later
obligations and invites questions without recording acceptance.

Change Review independently verifies the delivered Automated Evidence in
Stage 1 and dispositions proof gaps in Stage 2. After Stage 2 is stable, it
presents only remaining or invalidated Human Acceptance labels with the
relevant evidence, requested observation or decision, expected result, and
safe alternatives. It never infers acceptance.

The same-context rewrite is producer-owned editorial evidence. Its target,
timing, actual rewritten text, reconciliation, ambiguity return, and
limitations remain with Governance and the
[same-context rewrite operation](../../.agents/skills/osgk-same-context-rewrite/SKILL.md).
Standalone assessment and execution own exact target timing, correction
handling, and evidence location. This evidence is never Roadmap, Plan, or
Change Review Stage 1. Review independently checks the delivered text and
does not turn rewrite completion into review evidence or acceptance.

When Review rewrites its own owner-facing assessment, it presents only the
rewritten assessment. Operation metadata and reconciliation remain in the
owning evidence record unless the operation itself is under review.

## Preserve workflow history

Each mutation entering substantive review supplies an exact committed target.
When a correction moves to another workflow, the reviewed target stays
immutable; an authorized same-context correction can share its next checkpoint
with the Review record under Operations' exact-path checks. A durable transfer
preserves its intermediate checkpoint. A manual record-only
review may create one `review:` commit.

The [operations standard](operations-and-handoffs.md#checkpoint-one-governed-workflow-run)
owns the exact staging, amendment-safety, validation, publication, dependency,
and commit procedure.

## Record review items and decisions

Stage 1 findings and Stage 2 dispositions or recommendations must be recorded
before they can be routed, resolved, deferred, rejected, accepted, or audited.
Use the lifecycle's owning surface:

Roadmap Develop Review records material work in the dedicated linked roadmap
review record. Before execution, use `plan-review.md`. After execution begins,
use `findings.md` for material items and dispositions and `evidence.md` for
proof and limitations. Record Review execution, delivery checkpoint and finding
once in an existing change-local review or evidence record. Each acceptance
result likewise has one authoritative change-local entry; `evidence.md` may
reference it. Do not require duplicate success judgments or acceptance entries,
create empty findings records, or duplicate complete proof in them.

For every material item preserve source/checkpoint, evidence, assessment,
disposition or governing response, owner decision when needed, affected
surfaces, route, status, resolution evidence, validation, and limitation.
Isolated Stage 1, Verify, and Explore never write repository records or launch
reviewers. Stage 2 owns review records and checkpoint writes.

### Reconstruct an evidence trace without creating another record format

When a material result is hard to follow across its owning records, use the
existing item label to reconstruct an illustrative trace. Include only facts
that the records actually supply.

#### Connect the owning records

A useful full trace can connect:

- **Preflight:** the target, source checkpoint, review baseline, scope,
  coverage inputs, evidence dependencies, and known limitations;
- **Stage 1:** the advisory item label, inspected claim, affected surface,
  primary evidence, detection source, confidence or limitation, and suggested
  remedy;
- **Stage 2:** the canonical expectation, verified observable failure and
  consequence, assessment, disposition, authority, owner decision when needed,
  affected surfaces, and route; and
- **Correction and review return:** the paths and checkpoint actually changed,
  invalidated and preserved proof, repeated validation, resolution evidence,
  remaining limitations, and terminal review status.

The detection source is separate from the lifecycle stage that assessed and
dispositioned it. Name supplied human feedback, a test, real use, or another
observation directly and preserve its actual entry route;
human feedback, for example, enters Stage 2 without a manufactured Stage 1
contribution. Keep history in its owning records. Later surfaces reference the
original item. A later correction or evidence entry references the original
`Feedback Item <number>` or `Review Finding <number>` and adds only the new
facts that surface owns.

#### Choose the proportional form

For a compact omission, one sentence may suffice: “`Review Finding 1`, found
by Stage 1 at the reviewed checkpoint, showed that Human Acceptance samples
omitted required decision content; Stage 2 verified the mismatch and accepted
an implementation-only correction; the correction restored the samples,
repeated the affected checks, and bounded review marked the item resolved.”

Use the fuller form for a cross-layer defect. For example: Stage 1 found that a
release-test fixture recreated the real candidate tag, invalidating claimed
post-candidate proof. Stage 2 reproduced the collision, accepted `Review
Finding 1`, preserved release architecture and authority, invalidated the
dependent proof, and routed a bounded correction. Execution changed only the
fixture tag and repeated focused and complete suites with the real candidate;
bounded review accepted the result as resolved.

#### Bound causal interpretation

An origin statement, its evidentiary strength, and an earlier-detection-gap
explanation are distinct optional interpretations. Each may be `unknown`. In
the compact case, direct comparison supports the observed sample omission but
not why earlier checks missed it. In the cross-layer case, the observed
collision supports the fixture/tag interaction as a contributing origin, while
any deeper origin remains `unknown`. No private reasoning, attention, intent,
or understanding is inferred. A hypothesis is not evidence-supported merely
because it is plausible.

This trace relates available facts; it is not a schema, registry, new item
identifier, artifact, required causal field, review step, or completion
condition. A pass records its claim, method, result, provenance, and limitation
without inventing a defect genealogy; a preference, new requirement, or
rejected alternative retains that classification.

## Limit repeated correction and review

A review-record write reopens review only when it changes evidence or an
assumption supporting a reviewed claim. Recording an unchanged disposition or
checkpoint does not reopen the claim.

After initial inspection, permit one consolidated mutation -> review cycle and
one follow-up mutation -> review cycle only for a defect newly introduced or
exposed by the first correction. A third correction cycle is not permitted;
another blocking result stops for an owner decision or requalification. This
convergence limit is separate from record keeping: a durable record does not
by itself trigger another review.

For Plan and Change Review, each review round adds one section to its record
(`plan-review.md` or `findings.md`) before Stage 1, so the next round knows what
came before. The section names: `Round <n>`; the reviewed checkpoint and
baseline; provenance; coverage; rigor; Stage 1 mode (isolated, with its route,
or context-integrated); and, after Stage 2, the dispositions and route. Round 1
is the initial review; each later round follows one correction, so round 3 is
the last round within the limit. The count runs across new baselines and new
sessions until it resets. It resets when review has returned control to the
owner, through a recorded stop (including a round-limit stop) or a `Control
returned because` footer, and the owner then gives direction on the review:
asks for a review, gives feedback, approves or rejects a correction, answers an
owner decision packet or accepts a result. The reset applies to every review
record of the change: the next round in `plan-review.md` and the next round in
`findings.md` after that direction are each round 1 of a new count. Head the
section with the owner's direction, quoted or referenced, including where it
was recorded when that is the other record, e.g. `Round 1 (new count: owner
decision in plan-review.md, "<quote>")`. Within each count the limit caps only
the agent's own correction rounds, entered without owner direction since the
last control return. A routine status message or approval of an unrelated
action does not reset the count. A Plan Review entered for a Change Review
finding starts its own count under a heading naming the originating Change
Review round; one Change Update -> Plan Review -> Change Execute return is one
Change Review correction.

The limit is modelled on the [recovery standard's](recovery.md) retry allowance:
the same finding returning after its correction also stops. At the limit, Stage
2 routes no further correction and stops for requalification, an authority gap,
or an owner decision packet: what is still blocking, the corrections tried, the
options and a recommendation. Only the owner's recorded decision continues
past it. Only an owner decision whose sole effect is to let the agent continue
its own correction rounds past round 3 continues the same count (round 4 and
on, with `--owner-decision`). Any other owner direction on the review starts a
new count instead.
