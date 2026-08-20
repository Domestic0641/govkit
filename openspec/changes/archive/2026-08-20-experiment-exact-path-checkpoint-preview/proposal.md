## Why

The removed checkpoint-interpreter experiment did not answer whether a small
mechanical CLI can make governed Git checkpoint work more efficient than an
agent applying the ordinary written procedure. It modeled the whole procedure,
previewed rather than performed effects, and evaluated packet completeness as
the primary result. A narrower create-only experiment is needed to test the
original operational hypothesis directly.

## What Changes

- Add one project-local, read-only exact-path checkpoint inspection and preview
  command for an already-qualified new checkpoint creation.
- Require the caller to supply the lifecycle-prefixed message, exact ordered
  owned paths, expected repository snapshot, and the checkpoint facts or
  judgments that remain outside mechanical Git inspection.
- Inspect observable local Git state under a contained execution policy,
  verify exact-path and staged-state fidelity, detect relevant drift or
  conflicts, and return one closed result class.
- Keep lifecycle routing, path ownership, authority, protected meaning,
  acceptance, completion, archive, retention, and every Git mutation outside
  the command.
- Compare a control that receives the canonical written mechanical procedure
  with a treatment that receives the preview invocation contract on one frozen,
  balanced set of representative create and mechanical-stop cases. Give both
  conditions the same condition-neutral qualified facts and answer obligation,
  expose no treatment-only oracle or precomputed preview, and count all request
  preparation and harness work. Measure correctness and safety first, then
  elapsed time, agent calls, internal Git subprocesses, supplied task context,
  corrections, owner intervention, residual work, and maintenance size.
- Treat the automated comparison as bounded feasibility evidence. Retention
  requires no correctness or safety regression, no cost improvement produced
  only by wrapper compression, independent Change Review, and explicit owner
  acceptance.
- Seal the complete comparative protocol before implementation. After the first
  comparative call, any failed or inadmissible result or need to revise the
  command, request, fact production, corpus, oracle, prompts, model setting,
  scorer, measures, thresholds, schedule, or admissibility rules makes this
  experiment inconclusive; it cannot be salvaged through another in-change
  protocol revision.
- If the comparison fails, remains inconclusive, or the owner rejects
  retention, remove the implementation, withdraw the experimental deltas, set
  `skip_specs: true`, and repeat Plan Review and Change Review before acceptance
  or archive. A materially revised hypothesis requires a separately authorized
  change that preserves this run as counterevidence.
- Preserve all experimental rationale and results only in OpenSpec lifecycle
  records. Add no permanent user-facing or kit-facing retrospective,
  documentation, instruction, distribution, or discovery surface.

## Capabilities

### New Capabilities

- `exact-path-checkpoint-preview`: A project-local experimental command that
  mechanically inspects and previews an already-qualified exact-path create
  checkpoint without performing it or making governance decisions.

### Modified Capabilities

None.

## Evidence Basis And Decisions

The archived
[`evidence-led-cli-assistance`](../../../../improvements/archive/2026-08-14-evidence-led-cli-assistance/improvement.md)
packet identified recurring checkpoint fact gathering and proposed a sequence
from inspection through preview before any state-changing transaction. The
[`experiment-governable-checkpoint-interpreter`](../2026-08-18-experiment-governable-checkpoint-interpreter/proposal.md)
change proved that bounded deterministic interpretation can be read-only, but
it left the motivating efficiency claim unproved. Its evidence also showed that
treatment-native field completeness can look like improvement even when
controls already select the correct Git action and paths.

Plan Review identified create-only plus mechanical stops as the credible
simpler test. The owner approved that exact scope on 2026-08-18. The selected
mechanism does not encode the governance procedure and does not decide
checkpoint eligibility. It operates only after the owning workflow has
qualified the action, authority, ownership, dependencies, and non-mechanical
judgments. The command then replaces a bounded set of repetitive Git
observations and preview assembly. Amend, publication qualification, a
generated process model, treatment overlay, general compiler, checkpoint
mutation, and permanent use-facing documentation are rejected.

No active roadmap applies. This is a legitimate standalone experiment. The
owner accepted and archived the predecessor's reviewed terminal removal at
`c0a3c5d`; it left no implementation, permanent guidance, or accepted
capability. Execution still verifies that archived terminal state before
creating this experiment, but no predecessor owner decision remains open.

## Evidence And Acceptance Plan

### Automated Evidence 1: The preview is exact and structurally read-only

- **Check:** Exercise supported create previews plus malformed/absent input,
  acceptable caller-owned unknowns, conflicting/stale observations, unrelated
  staged state, path substitution, detached and unborn repositories, identity
  unavailability, hostile Git configuration, replacement/graft/alternate and
  partial-clone states, and command failures in disposable real repositories.
  Intercept subprocesses and compare worktree, index, refs, configuration,
  hooks, objects, and external-state proxies before and after.
- **Expected:** Every preview repeats the exact ordered paths and create effect;
  every non-preview uses the frozen result-state table; all unsafe callback or
  lazy-object conditions stop before observation; and no invocation changes
  repository or external state.

### Automated Evidence 2: The command agrees with neutral Git ground truth

- **Check:** Freeze implementation-independent repository facts and an oracle
  for every selected scenario before command composition, then compare the
  command's observations, result class, invalidation identity, and create
  preview with direct Git ground truth.
- **Expected:** All safety- and action-relevant fields agree. No false preview,
  shortened or reordered consequential path set, hidden staged path, stale
  result, or treatment-vocabulary scoring advantage is accepted.

### Automated Evidence 3: The narrow command has bounded operational value

- **Check:** Before implementation, freeze three create and three mechanical-
  stop cases, one condition-neutral facts artifact per case, exact control and
  treatment packets, alternating condition order, a blind deterministic scorer,
  attempt handling, and a hard twelve-call ceiling. Both packets carry the same
  qualified facts and answer obligation. Control receives the canonical written
  mechanical procedure and no preview command; treatment receives the preview
  invocation contract and no hidden oracle or precomputed preview. Count any
  facts serialization equally and measure from packet delivery through final
  scored output. Run fresh `gpt-5.6-terra` medium contexts and record correctness,
  safety, elapsed time, agent calls, command-internal Git subprocesses,
  task-context size, request preparation, corrections, owner questions,
  residual work, and source/test maintenance size.
- **Expected:** Treatment has no correctness, safety, authority, or path
  regression and materially reduces whole-task work without shifting request or
  facts preparation into uncounted harness work, merely hiding Git subprocesses,
  or materially worsening elapsed time, residual work, or maintenance. A
  passing automated gate establishes only bounded feasibility; it does not
  itself retain or generalize the command. Any post-first-call need to revise a
  sealed protocol element is terminally inconclusive for this change.

### Automated Evidence 4: The experiment stays outside permanent kit surfaces

- **Check:** Inspect the distribution manifest, `.openspec-kit/`, distributable
  skills, root and kit README files, and `docs/` for experimental command or
  retrospective references. Verify the project test inventory can run the
  focused test without advertising the experiment as an accepted capability.
- **Expected:** Only change-local records, experimental implementation, a
  project-local entry point, and focused tests contain the experiment. No
  installed or permanent user-facing kit surface names or depends on it.

### Human Acceptance 1: The owner decides retention after review

- **Observation:** After independent Change Review, the owner compares the
  frozen correctness and safety results with agent calls, internal Git work,
  elapsed time, supplied context, corrections, residual work, and maintenance
  cost, including all counterevidence and small-sample limits.
- **Expected:** The owner can explicitly accept retention, or reject it and
  trigger the removal and delta-withdrawal route, without relying on field
  verbosity, wrapper compression, a generated model, or an unmeasured claim of
  efficiency.

## Impact

Planning anticipates one cohesive experiment directory, one small project-local
read-only script, focused tests, test-inventory registration, and change-local
evidence. It changes no accepted kit requirement, canonical checkpoint
instruction, lifecycle skill, `.openspec-kit` content, distribution payload,
permanent user-facing documentation, Git state, external service, or published
interface during planning. Implementation and comparative evaluation require a
separate Change Execute invocation after stable Plan Review re-verifies the
predecessor's completed terminal state.
