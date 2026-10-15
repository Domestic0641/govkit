# Persistent delegated Change Execute sessions support brief

## Proposed role boundary

The useful isolation boundary is semantic role, not every task boundary.
Planning, implementation, and independent review may use different contexts,
while successive implementation units within one stable Change Execute episode
normally resume the same executor context.

The presiding governed agent retains:

- semantic routing and authority interpretation;
- the controlling reviewed-plan checkpoint and worktree qualification;
- decisions that could change protected plan meaning;
- material blocker disposition and escalation;
- deterministic inspection of repository and task state;
- entry into independent Change Review; and
- lifecycle continuity beyond Change Execute.

The delegated executor receives implementation-only authority for the active
unit. It may implement, debug, and run authorized focused verification. It may
not change the plan, lifecycle state, model policy, review conclusions, roadmap
strategy, or its own authority. It may not recursively delegate.

This design avoids a continuously active supervisory loop. The presiding agent
dispatches a bounded unit, receives a compact result, checks deterministic
state, and resumes detailed governance judgment only at a material blocker,
plan question, execution completion, or other governed boundary.

## Execution-unit relationship to OpenSpec tasks

The OpenSpec task ledger remains canonical. A delegated unit normally contains
one existing leaf task, but it may contain adjacent tasks when they form one
coherent implementation context and separation would cause unnecessary
rediscovery. Grouping is a runtime dispatch decision, not protected plan
meaning or another task schema.

Each unit should project only what the delegate needs:

- controlling change and reviewed-plan checkpoint;
- governed worktree identity;
- applicable task IDs and descriptions;
- relevant plan context and constraints;
- planned verification conditions;
- implementation authority limits; and
- explicit completion and stop conditions.

Every dispatched task must already have enough planned evidence for truthful
completion. Task-level proof may be a focused test, command result, observable
behavior, artifact, or another proportionate check owned by the reviewed plan.
A separate integration task is useful only when a broader claim genuinely
spans multiple implementation tasks.

The design preserves three proof levels:

1. task-level proof for bounded completion;
2. broader integration proof required by the reviewed plan; and
3. independent Change Review for the complete delivery.

It should not require an independent AI review after each task.

## Runtime binding and durable evidence

The executor-session binding should normally be runtime state rather than a
tracked lifecycle artifact. A minimum binding may identify:

- change;
- controlling reviewed-plan checkpoint;
- governed worktree;
- harness, provider, model, and reasoning profile when known;
- executor session identifier;
- currently dispatched task IDs; and
- active, blocked, or ended status.

Durable delivery evidence should record only what is needed to explain and
verify the governed result: actual runtime or model identity when available,
task and verification results, changed surfaces, material limitations, and
resulting checkpoints. It should not preserve the executor's full conversation
merely to prove delegation.

A resumed session is never authority. Changed owner input, protected meaning,
plan checkpoint, authority, worktree, or contradictory repository state must
fail closed to the existing requalification or correction route.

The binding should end or be released when:

- Change Execute completes and freezes the delivery checkpoint;
- protected plan meaning or its controlling checkpoint materially changes;
- the worktree no longer matches the binding;
- authority is revoked or contradicted;
- the session is unavailable, unrecoverable, or no longer trustworthy; or
- another explicit execution stop applies.

Independent Change Review receives the normal frozen delivery checkpoint and
does not inherit the executor conversation.

## Structured return

The smallest useful result contract distinguishes:

- `complete`: the named units are implemented and their planned verification
  has the reported result;
- `blocked`: execution cannot safely continue within the dispatched unit and
  existing authority; and
- `needs_plan_judgment`: a discovery may change protected meaning, planned
  scope, evidence obligations, or another decision reserved to the presiding
  workflow.

Each result should include applicable task IDs, changed paths, verification
commands and results, material findings or limitations, and resulting
repository state. The result is navigation and status. Actual files, Git state,
CLI task progress, and verification output remain the evidence.

## Experiment shape

Begin with reversible, well-specified changes whose stable plans provide clear
task and evidence boundaries. Support one verified installed harness, one
executor, serial dispatch, and one stable execution episode. Verify actual
session creation and resumption mechanisms during planning rather than assuming
a provider or harness interface.

For each delegated trial, compare:

- total model usage through accepted delivery;
- presiding-model usage avoided;
- executor usage and elapsed time;
- repeated context reconstruction;
- number and severity of Change Review findings;
- plan or authority violations;
- owner interventions and correction loops;
- whether the smallest complete implementation was retained; and
- whether the accepted result is materially equivalent in quality to the
  normal execution path.

Stop expansion if delegated execution repeatedly violates reviewed meaning,
authority, explicit instructions, proof requirements, or scope boundaries.
Executor token price alone is not a success measure.

## Relationship to model selection and adjacent work

The proposal does not select Astra, Sol, Terra, Luna, DeepSeek, Muse, Claude,
or another model. It creates a prospective safety boundary in which runtime
experiments could compare executors without changing lifecycle semantics.

A high-capability model may remain preferable for protected meaning,
architecture, Plan Review, difficult plan-changing decisions, or independent
Change Review while another model performs bounded implementation. Actual
accepted-change results must establish whether that arrangement is valuable.

The `evaluate-luna-change-execution` packet remains separately useful evidence
about one candidate executor. The `durable-agent-session-provenance` packet may
later improve empirical association between an executor session and a governed
checkpoint, but this experiment should not require transcript archival or broad
provenance machinery.

The CLI Agent Actions roadmap is adjacent because reliable frame continuity,
bounded semantic actions, exact result transport, and explicit live-session
ownership could reduce custom delegation machinery. Persistent delegation must
not turn that bounded CLI direction into a generic workflow engine, daemon,
receipt platform, or agent runtime.

## Excluded expansion

The first experiment does not require:

- arbitrary-provider routing;
- parallel execution;
- recursive agent trees;
- automatic model or cost optimization;
- another canonical task or dependency representation;
- task-by-task independent AI review;
- transcript archival;
- a general session-provenance system;
- a daemon, scheduler, message bus, or workflow engine; or
- adoption into the current CLI roadmap.

These are separate outcomes that need their own evidence and authority if an
actual observed burden later justifies them.

## Source-preservation result

The proposal and this support brief preserve the supplied advisory packet's
material recommendation, alternatives, task and verification relationship,
runtime and durable-state distinction, evaluation criteria, adjacent-work
relationships, and exclusions. No separate copy of the inbound packet is
retained because its useful reasoning is represented in these canonical packet
files without requiring a transcript or another noncanonical source artifact.
