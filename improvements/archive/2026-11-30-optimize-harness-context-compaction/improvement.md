# Optimize harness context compaction to reduce agentic usage

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, experiment, configuration, or other lifecycle authority.

- **Title:** Optimize harness context compaction to reduce agentic usage
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Long-lived governed coding sessions can repeatedly carry substantially more
conversation context than the next model invocation needs. Cached history is
cheaper than fresh input, but it still consumes usage. OpenAI also explains
that Codex consumption varies with model, context, reasoning, tools, retrieval,
and caching rather than following a fixed message count.

The desired outcome is:

> Keep ordinary OSGK agent sessions materially below unnecessarily large
> active contexts by using each harness's native compaction mechanism, so the
> same allowance supports more useful governed work without materially
> degrading continuity or creating another governance subsystem.

Conversation summaries remain convenience state. Durable governing state
continues to reside in repository artifacts, OpenSpec records, checkpoints,
evidence, and explicit owner direction.

## Current understanding and evidence

### Context has a real usage cost

Current OpenAI documentation describes ChatGPT Work and Codex usage as
token-sensitive. For GPT-5.6 Sol, the published flexible rates are 100 credits
per million input tokens, 10 per million cached-input tokens, and 500 per
million output tokens. The documentation also gives broad message estimates
because actual consumption varies by task and settings.

Reducing repeated context is therefore directionally useful, but a raw context
reduction cannot be translated directly into a fixed increase in messages or
weekly allowance.

GPT-5.6 Sol currently exposes a 1.05-million-token context window. OpenAI's API
pricing applies a long-context multiplier above 272,000 input tokens. The
published included-plan allowance formula is not detailed enough to claim that
crossing that boundary literally doubles a Pro allowance deduction. The
boundary is nevertheless a useful secondary reason to compact materially
earlier.

### Both harnesses expose native controls

Codex documents these project configuration settings:

```toml
model_auto_compact_token_limit = 150000
model_auto_compact_token_limit_scope = "total"
```

`total` matches the initial objective because it counts the complete active
context. `body_after_prefix` intentionally excludes a retained prefix and does
not directly enforce the proposed total-context budget.

Pi's ordinary automatic threshold is:

```text
contextTokens > contextWindow - reserveTokens
```

Its default `reserveTokens` value is 16,384 and its default recent-message
retention is 20,000 tokens. On a million-token-class model, this waits until
near exhaustion.

Pi now supports per-model overrides, `compaction.modelOverrides`, in
`~/.pi/agent/settings.json` or the project's `.pi/settings.json`. Its
documentation uses exactly this case as its example: a 400,000-token reserve
on a 1-million-token model triggers compaction above 600,000 tokens, and
other models keep the ordinary reserve. `reserveTokens` also influences the
compaction summary's output limit, but that limit is capped by the model's
maximum output tokens.

Pi also exposes `ctx.getContextUsage()` and `ctx.compact()` to extensions,
plus compaction lifecycle events and usage accounting. That route remains
available if the settings route proves unsuitable.

### Why 150,000 is the first candidate

An illustrative sensitivity model compared 100,000 through 250,000-token
triggers. It assumed 35,000 active tokens after compaction, 10,000 tokens of
net growth per continuation, a 4,000-token summary, mostly cache-readable
carried context, and both cache-efficient and effectively fresh compaction
input.

Relative to 250,000, the model estimated that 150,000 reduces the combined
repeated-context and compaction component by approximately 25% when compaction
input is cache-efficient and 10% when it is effectively fresh. Moving lower
produced sharply diminishing or negative returns under the more expensive
compaction assumptions.

These figures select an experiment candidate; they do not prove production
savings. The expected total-session effect remains a hypothesis:

- essentially no benefit for sessions that never reach the threshold;
- approximately 5–15% lower total consumption for many long mixed workloads;
- approximately 10–25% where repeated context is a dominant component; and
- roughly 5–20% more useful long-session work across affected workloads as an
  initial planning range.

Actual paired runs must measure total usage, correctness, repeated discovery,
and lost state before 150,000 becomes a stable policy.

## Exploration, ideas, and options

### Keep harness defaults

This is the smallest current baseline. It avoids new behavior but leaves Codex
to its model-derived threshold and Pi close to context exhaustion, so it does
not address avoidable repeated-context usage in long sessions.

### Add an OSGK compaction CLI or service

Do not pursue this option. Both harnesses already expose the required native
mechanisms. A controller would add process coordination and another runtime
surface merely to enforce one threshold.

### Set the Pi threshold through native per-model settings

This is the recommended Pi route (owner direction, 2026-10-28: "move things
upstream"). A per-model `reserveTokens` override of the model's context window
minus 150,000 sets the trigger without kit code. This packet first rejected
the idea because the reserve also budgets the summary's output. Pi's
documentation now presents the per-model override for this purpose and caps
the output effect at the model's maximum output tokens. The coupling remains,
so the proof checks summary quality.

### Trigger compaction from the OSGK Pi extension

The earlier recommendation: the extension reads `ctx.getContextUsage()` and
calls `ctx.compact()` at 150,000 tokens. Keep it as the fallback if the
settings route degrades summaries. The action framework's runtime item R is
reworking the same extension, so any extension code waits until after
cutover.

### Require a third-party Pi extension

Do not require one initially. Keep native compaction, set through Pi's
settings, as the smallest complete baseline. Consider `pi-blackhole` as an
optional Pi comparison to determine whether its additional compression
justifies another dependency.

Black Hole combines deterministic conversation compression, searchable session
history, and optional background memory workers. Its upstream demonstration
reduces about 143,000 conversation tokens to a 6,300-token summary: a 95.6%
reduction in the demonstrated material, not a measured reduction in total
session usage or an incremental saving over native compaction.

Compare native compaction and Black Hole at the same 150,000-token trigger,
initially with Black Hole's memory workers disabled. This separates the value
of its compression from the cost and complexity of background memory. Consider
memory workers separately only if the simpler comparison exposes continuity
loss that they could address.

The incremental saving is unknown. As an illustration using this packet's
existing model, reducing post-compaction context from 35,000 to an assumed
15,000 tokens lowers mean context from 92,500 to 82,500: 10.8% less repeated
context before other costs. Neither the 15,000-token outcome nor that saving
has been measured locally. The existing total-usage ranges remain hypotheses;
do not add this illustration to them.

Retain Black Hole only if total measured consumption falls without losing
owner directions, unfinished work, rejected alternatives, authority boundaries,
or review isolation. Include memory-worker usage when enabled, recall,
compaction, cache effects, and repeated work. The
[support brief](support-brief.md#optional-pi-blackhole-comparison) records the
source basis, comparison conditions, and limitations. This candidate changes
no Codex behavior and grants no installation or experiment authority.

### Use native Codex configuration and native Pi settings

This is the recommended minimum solution. It directly addresses the observed
cost, keeps the harnesses responsible for compaction, and adds no new session
format, service, or governance state.

## Recommendation and likely value

Adopt one experimental early-compaction policy with an initial target of
150,000 active tokens for qualified OSGK sessions using supported OpenAI Codex
models.

### Codex

- Use native `model_auto_compact_token_limit = 150000` with
  `model_auto_compact_token_limit_scope = "total"`.
- Treat `.codex/config.toml` as disclosed project-owned harness configuration,
  not as a managed OSGK release file.
- If the project file is absent, setup may prepare the minimal two-key file.
- Accept an existing effective threshold at or below 150,000 when its semantics
  are compatible.
- Stop with an exact diagnostic when existing settings are higher, duplicated,
  conflicting, or ambiguous. Do not silently rewrite them.
- Do not modify user-global Codex configuration, model selection, reasoning,
  provider, context-window declarations, or unrelated settings.
- Do not initially customize Codex's native compaction prompt.

### Pi

Use Pi's native settings rather than kit code:

- add a `compaction.modelOverrides` entry for each qualified `openai-codex`
  model, setting `reserveTokens` to its context window minus 150,000;
- treat the project's `.pi/settings.json` as disclosed project-owned harness
  configuration, prepared or checked with the same rules as Codex's file:
  accept a compatible existing value and stop with an exact diagnostic on a
  conflict;
- keep Pi's native 20,000-token recent-message setting initially; and
- leave other models and contained Stage 1 children unchanged.

Fall back to triggering compaction from the OSGK Pi extension only if the
proof shows the larger reserve degrades summaries.

**Planning sessions keep long context.** The persona principle of the
[owner-configured models roadmap](../../../roadmaps/archive/2026-11-30-owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md#principles)
gives each change one long-lived planning session. Compaction must not erode
what that session holds. The proof includes a long planning session, and the
threshold may differ by role if it shows loss.

The Pi compaction instruction should preserve the current objective, lifecycle
position, branch and checkpoint when material, operative owner direction,
decisions and reasons, relevant files, completed validation, unfinished tasks,
unresolved findings and blockers, explicitly unproven matters, and the next
permitted action.

It must not compress pending into completed, advisory into accepted, proposed
into authorized, untested into validated, suspected into established,
unpublished into published, or a local checkpoint into a remote checkpoint.

### Validation

The minimum validation should cover:

- no proactive Pi compaction at 149,999 estimated tokens and one compaction at
  150,000 or above, from the settings alone;
- summary quality with the larger reserve, compared with the default reserve;
- successful context reduction, failure recovery, supported-model gating, and
  Stage 1 isolation;
- continuity of a long planning session across compactions;
- Codex project-setting recognition, precedence, compatible lower thresholds,
  exact conflict diagnostics, untrusted-project behavior, and preservation of
  unrelated settings;
- a deterministic continuity canary containing completed and unfinished work,
  a rejected alternative, a tentative finding, a blocker, owner direction,
  and a prohibited next action; and
- three to five representative paired 250,000-versus-150,000 runs recording
  input, cached input, output, compactions, elapsed time, correctness, lost or
  restored state, owner correction, and whether any request exceeded 272,000
  input tokens.

Keep 150,000 only if total consumption falls materially without a material
increase in lost state, repeated work, or failed delivery. Consider lower
thresholds only when total measured savings improve. Raise the threshold when
150,000 causes material rediscovery, continuity loss, unnecessary compaction,
or higher total use. Return to harness defaults if paired work shows no net
benefit.

## Related proposals and roadmap fit

The archived
[`review-context-optimization`](../../archive/2026-08-10-review-context-optimization/improvement.md)
packet should remain archived. It correctly rejected new caching, numerical
budgeting, and reviewer infrastructure when production evidence and supported
harness controls were absent. Current long-session use and native harness
controls support this narrower proposal without invalidating that history.

[`persistent-delegated-change-execute-sessions`](../../archive/2026-10-15-persistent-delegated-change-execute-sessions/improvement.md)
concerns execution delegation and session reuse. It may independently reduce
capable-model usage, but it does not control context inside a long-lived
session.

`durable-agent-session-provenance`, since superseded by
[`establish-cross-agent-observability-and-provenance`](../../archive/2026-10-15-establish-cross-agent-observability-and-provenance/improvement.md),
concerns optional provenance and recovery. Compaction may interact with that
evidence, but this proposal must not become an archive or provenance system.

This proposal is adjacent harness optimization, not a prerequisite or current
roadmap item, and it starts after the action framework's cutover. The
[action framework runtime roadmap](../../../roadmaps/archive/2026-11-30-action-framework/roadmap.md)
reworks the OSGK Pi extension in item R and gives sessions a metadata entry
naming their action, which could later let the threshold differ by role. No
roadmap relationship is asserted. Adoption requires a later authorized Roadmap Develop
or Change Initiate decision.

## Optional supporting material

- Detailed source assessment, sensitivity model, validation matrix, and
  reconsideration criteria: [support brief](support-brief.md)
- Separate `evidence.md`: not needed; the evidence is readable here and in the
  support brief.

## Boundaries and limitations

This proposal does not authorize implementation. It does not:

- create another OSGK CLI, daemon, cache, memory service, session controller,
  compaction format, or usage database;
- make conversation history or summaries authoritative governance state;
- replace native Codex or Pi compaction;
- affect unrelated repositories, providers, or user-global Codex state;
- require GPT-5.3-Codex-Spark or another compaction model;
- claim that included Codex limits use the API or flexible-credit formula
  exactly;
- claim a fixed increase in weekly or five-hour limits;
- treat 150,000 as a permanent architectural constant;
- change lifecycle, review, authority, or acceptance rules; or
- use compaction as evidence that work was completed.

The owner-supplied proposal and support brief were incorporated into these two
canonical packet files. No separate verbatim source artifact is needed because
the preserved packet retains the material evidence, alternatives,
recommendation, limitations, and validation conditions without sensitive
source content.
