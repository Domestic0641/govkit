# Support persistent delegated Change Execute sessions

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, model-selection, execution, or other lifecycle authority.

- **Title:** Support persistent delegated Change Execute sessions
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

OSGK currently gives one presiding governed agent substantial responsibility
across planning, execution, review routing, and lifecycle continuity. This
preserves useful context, but it can spend a capable model's context and usage
allowance on routine implementation after difficult planning decisions are
settled.

Using a cheaper model for an entire Change Execute episode is not sufficient by
itself. Existing trials show that lower-cost execution can produce useful work
while losing semantic constraints, overstating proof, or increasing review and
remediation. Starting a fresh worker for every small task has the opposite
problem: it repeatedly discards implementation discoveries and reconstructs
repository knowledge.

The desired outcome is to determine whether OSGK can retain both strengths by
allowing the presiding governed agent to delegate bounded implementation to one
persistent execution session for the duration of a stable Change Execute
episode.

The delegate would receive bounded projections of an existing Plan-Reviewed
task ledger, work in the qualified governed worktree under implementation-only
authority, retain context across successive execution units, and return compact
results and blockers. The presiding agent would retain authority
interpretation, protected-meaning decisions, review entry, and escalation.
Independent Change Review would retain its existing context independence and
review authority.

## Current understanding and evidence

OSGK already provides much of the required semantic structure:

- OpenSpec's task ledger is the canonical source for coherent delivery units,
  including selective nested tasks where truthful execution or proof benefits
  from decomposition.
- Change Execute already consumes CLI-reported task progress rather than
  maintaining a competing progress parser.
- The current CLI Agent Actions direction distinguishes live session state
  from durable governed state, aims to preserve a certified frame across
  bounded actions, and rejects a generic workflow engine or agent runtime.
- [`evaluate-luna-change-execution`](../evaluate-luna-change-execution/improvement.md)
  shows that model price alone is not a sufficient routing rule. It supports
  retaining independent review and treating executor choice as an empirical
  runtime decision.
- The archived composite-task work supports reusing existing OpenSpec tasks as
  the orchestration backbone rather than creating another task database.

Actual session creation and resumption must be verified against the selected
installed harness during later planning. This packet assumes no Codex, Pi,
Paseo, provider, SDK, RPC, or persistence interface.

## Exploration, ideas, and options

Four credible options were considered:

1. **Keep execution in the presiding session.** This is the smallest current
   baseline and preserves maximum continuity, but it cannot move routine
   implementation load into a separate, potentially cheaper context.
2. **Start a fresh worker for every task.** This makes attribution simple but
   repeatedly loses implementation context and can increase bootstrap cost and
   inconsistency.
3. **Continuously supervise cheap workers with a strong orchestrator.** This
   risks duplicating context, replaying worker state into the expensive model,
   and creating another supervisory loop inside Change Execute.
4. **Use one persistent delegate per stable Change Execute episode.** Dispatch
   bounded task units serially to one retained executor context and return to
   the presiding context at governed boundaries.

Option 4 is recommended for a bounded experiment. It is the smallest option
that separates implementation load while preserving useful implementation
continuity and current lifecycle ownership.

## Recommendation and likely value

Develop a small future experiment in which Change Execute may create or adopt
one serial execution delegate after the stable reviewed-plan gate.

The minimum useful capability should:

1. bind one executor session to the exact change, reviewed-plan checkpoint,
   governed worktree, runtime profile, and implementation authority;
2. prepare bounded execution units from existing OpenSpec task IDs and their
   planned verification obligations without creating another canonical task
   representation;
3. resume the same executor across ordinary implementation, debugging,
   focused testing, and successive units while the reviewed plan remains
   controlling;
4. return `complete`, `blocked`, or `needs_plan_judgment` with task IDs,
   changed paths, verification results, material limitations, and resulting
   repository state; and
5. end the binding when Change Execute finishes, protected plan meaning or its
   checkpoint changes, the session becomes untrustworthy or unrecoverable, or
   another explicit stop applies.

Returned summaries should aid navigation and status, not replace inspection of
repository state. The executor must not recursively delegate, choose another
model, change the plan, infer new authority, accept findings, alter roadmap
strategy, perform Change Review, or continue through Completion.

The first implementation should support one verified harness and one serial
executor. Its value should be judged by total efficiency through accepted
delivery, including presiding and executor usage, elapsed time, context
reconstruction, review findings, authority violations, owner intervention,
correction loops, retained simplicity, and final quality. A cheaper worker is
not successful if it merely transfers semantic verification and repair to the
presiding model or owner.

## Related proposals and roadmap fit

This proposal is separate from
[`evaluate-luna-change-execution`](../evaluate-luna-change-execution/improvement.md),
which evaluates one candidate executor, and complementary to
[`durable-agent-session-provenance`](../durable-agent-session-provenance/improvement.md),
which may later improve checkpoint attribution but is not required for a
bounded delegation experiment.

The current CLI Agent Actions roadmap is the closest architectural dependency.
Persistent delegation could benefit from its governed-frame continuity,
bounded semantic actions, exact result transport, and session-state ownership.
This packet should neither broaden nor delay that roadmap. Reassess adoption
after the relevant foundations are proven or if later planning identifies
delegated execution as a necessary consumer.

No current roadmap relationship is asserted. A later authorized Roadmap
Develop or Change Initiate decision must determine adoption, dependency,
phasing, and implementation scope. Any separately owned OpenSpec upgrade may
be consulted for useful upstream capabilities but is not a hidden prerequisite.

## Optional supporting material

- Extended architecture and experiment design: [support-brief.md](support-brief.md)
- Detailed empirical evidence: none required beyond the linked project evidence
- Optional sanitized references: none

## Boundaries and limitations

Do not create a generic workflow engine, task database, dependency graph,
multi-agent daemon, universal message bus, transcript archive, generalized
receipt system, recursive delegation framework, parallel-worker scheduler,
automatic model marketplace, cost optimizer, or provider-selection service.

Do not make execution units another canonical plan artifact, reset executor
context merely because one task finishes, or let session continuity substitute
for governed-frame validation, plan authority, repository facts, task proof, or
independent Change Review.

Model and harness selection remain runtime configuration rather than protected
plan meaning. This packet does not authorize implementation, select a model,
modify the active CLI roadmap, change current Change Execute behavior, or
launch a delegated worker.
