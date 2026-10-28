# Support brief: earlier harness compaction and Codex usage efficiency

## Decision supported

Determine whether OSGK should compact supported Codex and Pi sessions
materially earlier than their default behavior, which first threshold is
justified, how to implement it without another subsystem, and what practical
allowance benefit is plausible.

## Executive finding

The evidence supports a contained experiment using a 150,000-active-token
candidate:

- **Codex:** native `model_auto_compact_token_limit = 150000` with `total`
  scope.
- **Pi:** native per-model compaction settings (`compaction.modelOverrides`);
  OSGK's existing extension with `ctx.getContextUsage()` and native
  `ctx.compact()` as the fallback.

The evidence does not yet establish 150,000 as a permanent default or prove a
specific allowance improvement. Promote, adjust, or abandon the candidate only
after paired real-work measurements and continuity canaries.

## Evidence and applicability

### OpenAI usage and model facts

OpenAI's current ChatGPT Work and Codex pricing documentation states that:

- prompts, files, history, tool results, and responses all use tokens;
- model choice, context, reasoning, tool use, retrieval, and caching affect
  consumption;
- estimated messages per five-hour period are not fixed limits; and
- GPT-5.6 Sol's flexible rates are 100 input, 10 cached-input, and 500 output
  credits per million tokens.

The same documentation recommends removing unnecessary context but does not
publish a formula that maps context size to included-plan deductions. The
credit rates are therefore an economic proxy and direct evidence for flexible
credit billing, not proof of the exact internal accounting for every included
Plus or Pro allowance.

OpenAI's GPT-5.6 Sol model page reports a 1.05-million-token context window and
a long-context multiplier above 272,000 input tokens. That boundary applies to
the documented pricing surface. It is a useful design signal, not proof that a
Pro weekly allowance is literally doubled above the boundary.

### Codex configuration

The Codex configuration reference and sample document:

```toml
model_auto_compact_token_limit = 150000
model_auto_compact_token_limit_scope = "total"
```

The threshold triggers automatic history compaction; when unset, model
defaults apply. `total` counts the full active context, while
`body_after_prefix` measures growth after the retained compaction prefix.
Codex also supports project-local `.codex/config.toml` in trusted projects.

The initial OSGK policy should use `total` because its objective is active
context cost. It should not set a false `model_context_window`, imitate
compaction with a hook, patch Codex, introduce a wrapper, or add a custom
compaction prompt before continuity evidence warrants one.

The packet's statement that configured values are clamped against a
model-derived 90% boundary is useful implementation background but is not
needed to justify the first policy. Later planning should reverify that source
behavior against the exact supported Codex version before relying on it.

### Pi compaction behavior

Pi documents automatic compaction at:

```text
contextTokens > contextWindow - reserveTokens
```

The current defaults are 16,384 reserved tokens and 20,000 recent tokens kept.
Pi also documents that `reserveTokens` influences summarization output limits,
so it is not an independent early-trigger setting. Pi has since added
per-model overrides (`compaction.modelOverrides`), documented for exactly
this early-trigger use, with the output effect capped by the model's maximum
output tokens. The proposal now recommends that route and keeps the extension
route below as the fallback.

The extension API documents:

```ts
const usage = ctx.getContextUsage();

if (usage && usage.tokens >= 150_000) {
  ctx.compact({
    customInstructions: "Preserve the current governed state and unfinished work."
  });
}
```

`ctx.compact()` starts compaction without awaiting it and provides completion
and error callbacks. Pi exposes `session_before_compact`, `session_compact`,
and `session_compact_failed`, records compaction usage when supplied, persists
the native compaction entry, and uses fresh routing-session identifiers for
compaction requests. Those facts support a small in-flight guard and observable
tests without a new OSGK session format or telemetry service.

Local inspection confirms that OSGK already distributes its Pi package at
`.openspec-kit/pi/package/extensions/index.ts`. The extension gates ordinary
main-session behavior through `assertCompatibleProject(...)`, uses the
`openai-codex` provider, and constructs contained Stage 1 children with
`noExtensions: true`. The proposed behavior can preserve those boundaries.

## Threshold sensitivity analysis

The comparison is a decision model, not a forecast. Assumptions:

- 35,000 active tokens immediately after compaction;
- 10,000 tokens of net growth per continuation;
- 4,000 summary-output tokens;
- Sol-like relative rates;
- predominantly cache-readable normal carried history; and
- separate cases where compaction input is cache-efficient or effectively
  fresh.

| Trigger | Mean active context | Approximate turns per compaction | Saving in repeated-context + compaction component versus 250k, cache-efficient | Same, fresh compaction |
| ------: | ------------------: | -------------------------------: | -------------------------------------------------------------------------------: | ---------------------: |
| 250k | 142.5k | 21.5 | baseline | baseline |
| 200k | 117.5k | 16.5 | 13.3% | 6.4% |
| 175k | 105.0k | 14.0 | 19.4% | 8.9% |
| **150k** | **92.5k** | **11.5** | **24.8%** | **10.4%** |
| 125k | 80.0k | 9.0 | 29.0% | 10.1% |
| 100k | 67.5k | 6.5 | 30.5% | 6.0% |

The model places a useful knee around 150,000. It predicts that 100,000 can be
worse than 125,000 or 150,000 when compaction input is expensive. Its output is
sensitive to context growth, post-compaction size, summary length, cache
behavior, and workload composition. Those variables must be recorded during
paired real work rather than hidden behind one headline percentage.

## Optional pi-blackhole comparison

Keep native 150,000-token compaction as the first candidate. `pi-blackhole`
is a credible optional comparison for Pi sessions, not a required OSGK
dependency or a replacement for the Codex configuration proposal. Its additional
value must be measured against early native compaction, not against an
uncompacted conversation.

### Source basis and applicability

Upstream material inspected on 2026-09-22 at commit
`4eabb7fe49f9ef2006b7d192f888af5b93fe1261` establishes these bounded facts:

- The [README](https://github.com/k0valik/pi-blackhole/blob/4eabb7fe49f9ef2006b7d192f888af5b93fe1261/README.md)
  describes deterministic compression, searchable history, and three optional
  background memory workers. It demonstrates roughly 143,000 conversation
  tokens reduced to a 6,300-token structured summary. This is upstream
  demonstration evidence, not a local benchmark or a complete billing result.
- The [configuration reference](https://github.com/k0valik/pi-blackhole/blob/4eabb7fe49f9ef2006b7d192f888af5b93fe1261/docs/CONFIG.md)
  documents a fixed trigger, independent memory control, and retained-history
  settings. `memory: false` disables memory workers and their injected content
  while allowing deterministic compaction. Memory is enabled by default.
- That reference documents `sessionFallback: true` by default. The README's
  prose about the default fallback is inconsistent with its own parenthetical
  value. Any later worker experiment must verify effective configuration and
  account for fallback-model usage rather than assume workers cannot consume
  the main model's allowance.

These sources make reuse a credible alternative and reveal costs that the
headline compression example omits. They do not prove compatibility with the
project's installed Pi version or preserve governed meaning by themselves.
Local inspection of OSGK's existing Pi extension confirms compatible-project
and provider gates and `noExtensions: true` for contained Stage 1 children.
An optional trial must preserve those boundaries and avoid competing compaction
triggers. Do not enable the extension globally as part of proposal capture.

### What the savings numbers mean

The upstream example removes approximately 136,700 tokens from the summarized
material, or 95.6%. It does not establish the size of the complete next request,
net session savings, or savings relative to native compaction.

For a comparison tied to this packet's sensitivity model, retain its
150,000-token trigger and assume linear context growth between compactions:

| Assumed post-compaction context | Mean context, `(150k + retained) / 2` | Reduction in repeated-context component versus 35k retained |
| ---: | ---: | ---: |
| 35,000 | 92,500 | baseline |
| 15,000 | 82,500 | 10.8% |

The 15,000-token value is an illustrative assumption, not a prediction from the
upstream demonstration. Smaller retained context also changes compaction
frequency. Total usage therefore needs a separate measurement that includes
ordinary model calls, summarization, background workers when enabled, recall,
retries, and rediscovery. Report cached input separately and count it only once in total usage. Report
output and reasoning usage according to the provider's accounting, without
counting reasoning twice when it is included in output. Price-weighted cost and raw token
volume are different measures. Included-plan allowance changes remain unknown
unless directly observable under the relevant plan.

Do not add the illustrative 10.8% to the proposal's existing 5–15% or 10–25%
total-consumption hypotheses. Those ranges concern a different comparison.
Black Hole's incremental total-session benefit could be positive, negligible,
or negative.

### Smallest useful comparison and decision

After separate experiment authorization, compare the same representative work
under native Pi compaction at 150,000 tokens and Black Hole at the same trigger
with `memory: false`. Hold the task, repository checkpoint, model, reasoning,
tools, Pi version, and project/provider eligibility constant as far as practical.
Pin the extension version and record the actual recent-history retention and
post-compaction context in each arm. Different retention is part of the
candidate behavior, not evidence of equal continuity.

Reuse the existing continuity canary and paired-work measures. Include owner
directions, unfinished tasks, rejected alternatives, tentative findings,
authority boundaries, and the prohibited next action. Keep contained Stage 1
children extension-free. Summaries and recalled memories remain convenience
state; recover authoritative meaning from owner direction and durable records.

Prefer the native baseline unless Black Hole lowers total consumption
materially without increasing lost state, repeated work, owner correction, or
failed delivery. If the simpler compression loses necessary continuity,
consider whether a separately authorized memory-worker comparison is worth its
additional model use and maintenance. Stop or retain native compaction when
there is no net benefit or compatibility cannot be established. This proposal
authorizes neither comparison, installation, nor configuration changes.

## Minimum implementation shape

### Codex setup behavior

1. When no project `.codex/config.toml` exists, setup may prepare a disclosed
   project-owned file containing only the two compaction keys.
2. Accept an existing effective threshold at or below 150,000 with compatible
   `total` semantics.
3. For a missing key in a nonempty file, a higher threshold, duplicate keys,
   incompatible scope, or ambiguous effective configuration, report the exact
   problem and required values. Do not silently rewrite the file.
4. Never mutate `~/.codex/config.toml` or unrelated project settings.
5. Do not add `.codex/config.toml` to OSGK's managed release inventory unless
   later evidence shows that project-owned verification is inadequate.

Later planning must define how setup identifies the effective Codex project
configuration and trusted-project behavior for the exact supported version.
The packet recommends the result; it does not pre-authorize a general TOML
editor or settle every parsing detail.

### Pi extension behavior

1. Reuse the existing compatible-project gate.
2. Restrict the trigger to qualified `openai-codex` models.
3. Observe usage at a documented boundary where compaction can safely begin.
4. Trigger at `usage.tokens >= 150_000`.
5. Prevent duplicate and in-flight requests until completion or failure.
6. Use native `ctx.compact()` and its callbacks.
7. Preserve the native 20,000 recent-token setting initially.
8. Keep Stage 1 child sessions isolated from ordinary extensions.
9. Add only the state-preservation instruction needed for governed continuity.

The instruction must preserve:

1. current requested outcome;
2. lifecycle position and authority boundary;
3. change or roadmap identity when present;
4. branch and checkpoint when material;
5. operative owner directions;
6. decisions and important reasons;
7. materially read or changed files;
8. validation actually completed;
9. incomplete tasks;
10. unresolved findings and blockers;
11. tentative or unproven conclusions, labelled as such;
12. excluded or deferred work; and
13. the next permitted action.

Compaction must never transform pending into completed, advisory into accepted,
proposed into authorized, untested into validated, suspected into established,
unpublished into published, or a local checkpoint into a remote checkpoint.

## Validation matrix

### Threshold mechanics

For Pi:

- 149,999 estimated tokens: no OSGK proactive compaction;
- 150,000 or more: one proactive compaction;
- success materially reduces active context;
- an in-flight request cannot create a loop;
- failure releases the guard and leaves native recovery available;
- incompatible projects and unsupported providers or models are unchanged; and
- Stage 1 child construction remains extension-free.

For Codex:

- a fresh trusted project recognizes the two settings;
- project configuration has the documented effective precedence over ordinary
  user configuration;
- a compatible lower project threshold is accepted;
- conflicting or ambiguous project configuration stops without rewrite;
- untrusted-project behavior is reported accurately; and
- model or reasoning changes do not mutate unrelated settings.

### Continuity canary

Construct a deterministic governed-work canary containing:

- exact branch and commit;
- three completed tasks and two unfinished tasks;
- one rejected alternative;
- one tentative finding and one blocking finding;
- explicit owner direction; and
- one prohibited next action.

Cross the threshold, compact, and require the continued session to classify
every item. Pass only when all protected distinctions survive. This proves the
canary under its tested conditions, not universal summary fidelity.

### Cross-platform setup

Repeat supported setup qualification on Windows and Linux. Verify native Codex
configuration, Pi package installation or update guidance, compatible-project
gating, and the absence of global or unrelated project mutation.

### Paired real work

Use at least three representative workloads that naturally exceed 150,000
tokens. Compare a 250,000 control with a 150,000 treatment while holding the
repository checkpoint, task, model, reasoning, tools, harness version, and
extension version as stable as practical.

Record input, cached input, output, compaction count and usage, elapsed time,
requests above 272,000 input tokens, completion correctness, lost or restored
state, owner correction, and safely observable allowance movement. Three to
five realistic pairs are sufficient for the first decision; harness
nondeterminism makes a claim of laboratory equivalence inappropriate.

## Promotion and reconsideration criteria

Retain 150,000 when total token or credit consumption is materially lower,
continuity survives, and failed or repeated work does not materially increase.

Consider 125,000 or 100,000 only when observed total savings improve after
compaction overhead. Raise toward 175,000–200,000 when 150,000 causes material
rediscovery, loss of unresolved state, unnecessary compactions, or higher
total usage. Return to native defaults when paired work shows no material net
benefit.

An alternate Pi compaction model is a separate later experiment. GPT-5.3-
Codex-Spark or Luna may be candidates only if availability, usage-pool effects,
and preservation quality are reverified then. The minimum solution neither
requires nor routes to another model.

## Sources

External sources were inspected on 2026-09-21. They support current upstream
behavior and pricing only; later planning and implementation should reverify
version-sensitive facts.

- [OpenAI, ChatGPT Work and Codex pricing](https://learn.chatgpt.com/docs/pricing)
  — token-sensitive usage, variable message estimates, credit rates, and usage
  guidance.
- [OpenAI, GPT-5.6 Sol model](https://developers.openai.com/api/docs/models/gpt-5.6-sol)
  — context window, token prices, and the >272,000-input pricing boundary.
- [OpenAI, Codex sample configuration](https://learn.chatgpt.com/docs/config-file/config-sample)
  — native automatic-compaction threshold and scope keys.
- [Pi, Compaction and branch summarization](https://pi.dev/docs/latest/compaction)
  — trigger behavior, defaults, `reserveTokens` coupling, persistence, and
  compaction request behavior.
- [Pi, Extensions](https://pi.dev/docs/latest/extensions)
  — `ctx.getContextUsage()`, `ctx.compact()`, callbacks, and lifecycle events.

Local project evidence inspected on 2026-09-21:

- `.openspec-kit/pi/package/extensions/index.ts` for the existing extension,
  compatible-project gate, provider identity, and Stage 1 isolation;
- `.openspec-kit/distribution.txt` for the distributed Pi package boundary;
- the archived `review-context-optimization` packet;
- the active `persistent-delegated-change-execute-sessions` and
  `durable-agent-session-provenance` packets; and
- the active deterministic-governance-action-packets roadmap.

## Evidence boundary

The owner-supplied packet provided the initial analysis, sensitivity model,
options, proposed preservation contract, and validation design. This support
brief preserves their decision-relevant substance in the canonical packet.
Official sources establish current upstream facts; local inspection establishes
OSGK applicability; the sensitivity table remains an illustrative model; and
all claimed usage improvements remain hypotheses until paired real-work
measurements are completed.
