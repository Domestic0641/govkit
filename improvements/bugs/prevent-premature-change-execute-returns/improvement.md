# Prevent premature Change Execute returns

This is an advisory preserved packet. Completing it grants no roadmap, change, implementation, publication, or other lifecycle authority.

- **Title:** Prevent premature Change Execute returns
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

In one Pi-hosted project worktree, an agent repeatedly returned control during an authorized Change Execute continuation while safe approved work remained. The owner had to ask it to continue, sometimes after expressly directing it not to stop before completion or a genuine blocker. A checkpoint, a completed subtask, or a blocker affecting only one task should not end the whole authorized execution.

The desired outcome is that the presiding agent continues through available approved work and returns control only when the authorized action is complete, one exact owner decision is needed, or no safe in-scope work can proceed because of a concrete blocker.

## Current understanding and evidence

The sanitized observations in [evidence.md](evidence.md) distinguish recorded replies from interpretations. Two replies expressly acknowledged that work remained and no genuine blocker had been reached. Another attributed a prior stop to treating a task-specific store limit as blocking all execution. Later replies stopped after local commits with delivery unfinished. Not every stop in these sessions was unjustified: private-file proof, publication, and plan changes may require separate checks.

Governance already says to continue while safe approved work remains and explicitly says a task or routine checkpoint is not a stop. The current evidence establishes a mismatch in observed behavior, not whether the cause is model turn termination, Pi session handling, instruction interpretation, context size, or an interaction among them. The primary session records remain local and are not included in this packet because they contain private project and owner information.

## Exploration, ideas, and options

A wording-only reminder is the smallest possible change, but the rule already exists; repeating it without testing may not prevent the observed failures. A new persistent executor or session manager would add machinery before the cause is known. First compare the authorized scope, remaining safe tasks, terminal reply, and root-session events at representative stops. Include controls for a real owner-only decision and a blocker that genuinely prevents all safe work. If the agent chose to stop, improve the decision guidance and test it; if a harness ended the turn unexpectedly, pursue the narrower harness boundary instead.

## Recommendation and likely value

Add a focused continuation check at the point of owner control return: before stopping Change Execute, identify the whole remaining authorized scope, whether any safe in-scope work remains, and the exact completion, approval, or blocker condition. Test this on sanitized multi-step execution cases, including task-specific blockers and ordinary checkpoints. Investigate Pi root-session event traces before assigning runtime blame. This should reduce repeated owner prompts without weakening approval gates or authorizing external effects.

## Related proposals and roadmap fit

The archived `stage-1-premature-control-return` packet addressed review and Happy-specific interruptions in part; its disposition explicitly did not claim the whole defect was fixed. These Pi Change Execute observations merit a separate narrow packet rather than reopening its closed Happy-specific residual. The active `persistent-delegated-change-execute-sessions` feature concerns delegated execution continuity, and `standardize-agent-session-evidence-and-review` concerns evidence methods; neither is a duplicate. No active roadmap fit has been established. This packet does not adopt or change any roadmap or OpenSpec plan.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

The sample is one project worktree and four local session files, not a controlled cross-harness experiment. Line numbers identify local JSONL records, not published reproducible evidence. Do not copy raw transcripts, private file paths, URLs, credentials, model binaries, or project data into a public packet. Preserve valid owner decisions, publication checks, and safety stops. Capture authorizes no implementation, agent dispatch, session publication, PR publication, or release action.
