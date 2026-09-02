# Evidence: Pi progress visibility during sustained work

Recording this evidence grants no roadmap, change, implementation, release,
installation, or other lifecycle authority.

## Claim under investigation

The ordinary main Pi agent in a compatible OSGK project can remain silent
through sustained multi-tool work. A small Pi-package-owned prompt adaptation
may produce the restrained progress visibility already demonstrated by direct
Codex without changing shared governance or isolated child behavior.

## Owner observation

The owner reports that OSGK works well through Pi, but Pi often performs long
sequences of tool calls without a user-facing progress update before its final
response. Direct Codex is noticeably more informative during similar extended
work: it occasionally summarizes what it established and what it will do
next, while avoiding narration of routine individual calls.

This is direct user evidence of comparative experience. It does not by itself
identify the responsible model, prompt, extension, Pi runtime, host, or
transport layer, and it does not establish a universal frequency threshold.

On 2026-09-02 the owner additionally reported that this temporary runtime
instruction was effective in eliciting appropriate progress updates from Pi:

> During longer tool work, briefly update the user on meaningful progress and
> what comes next. Do not narrate routine tool calls. These updates are
> informational and do not return control.

This is direct empirical user evidence for the exact wording under an
otherwise unspecified runtime, model, host, task, and observation procedure.
Because the expected observation and support criteria were not durably frozen
before the result, it is exploratory rather than confirmatory evidence. It
supports the prompt-level minimum and all three behavioral properties, but it
does not prove causality, universal compliance, or a reliable update frequency.

## Current OSGK and Pi evidence

Inspected in canonical repository state
`1a66d6b475357ec354af88b003379adc8b0e1702` on 2026-09-02:

- `.openspec-kit/pi/package/extensions/index.ts` is the installed OSGK Pi
  extension entry point. It registers bounded web tools for the ordinary main
  Pi agent and the separate `osgk_isolated_review` tool.
- The same extension creates isolated Stage 1 and Fresh Reader sessions with
  `noExtensions`, `noSkills`, `noPromptTemplates`, and `noContextFiles` set to
  true and supplies a fixed role-specific `systemPrompt`.
- `.openspec-kit/pi/package/README.md` describes the ordinary main-agent tools
  separately from isolated Stage 1 and Fresh Reader.
- `openspec/specs/openspec-runtime-integration/spec.md` requires ordinary Pi
  compatibility to use the shared repository root while keeping main-agent
  capabilities distinct from Stage 1 and Fresh Reader capabilities.
- `.openspec-kit/GOVERNANCE.md` permits owner control to return only when the
  authorized action is complete, one owner approval is required, or a
  concrete blocker prevents progress. It does not treat an informational
  interim update as a terminal response.

Pi's current public extension documentation describes
`before_agent_start` as a supported way to modify the system prompt per turn.
It also documents prompt-specific extension facilities. This supports the
feasibility of a package-local behavioral instruction, while a future change
must still verify the exact API against its selected Pi and package versions.

- Source: [Pi extension documentation](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/extensions.md)
- Inspected revision: blob `03ca0d53b295351192e703ca51251974c2e3197e`
- Accessed: 2026-09-02
- Role: supports the likely package-owned prompt-injection option; it does not
  prove the behavioral outcome.

## Current Codex behavioral evidence

OpenAI's public Codex repository currently preserves a directly relevant
instruction in `codex-rs/core/gpt_5_1_prompt.md` under `User Updates Spec` and
`Sharing progress updates`.

The inspected source requires, in substance:

- a quick orientation before the first tool call;
- one- or two-sentence updates when a meaningful insight should be shared;
- a short notice before a longer heads-down stretch and a summary afterward;
- progress and next-step context during longer or multi-tool tasks; and
- grouped communication rather than a preamble for each trivial read.

The source uses both qualitative triggers such as meaningful insight and
reasonable intervals and illustrative length guidance. The relevant OSGK
principle is the qualitative behavior. Copying its complete tone, planning,
formatting, word-count, or tool-specific instruction set would be unnecessary
and would couple Pi compatibility to unrelated Codex prompt details.

- Source: [OpenAI Codex `gpt_5_1_prompt.md`](https://github.com/openai/codex/blob/main/codex-rs/core/gpt_5_1_prompt.md)
- Inspected revision: blob `da2ec674f79c6fccdb0c62cc5023b8eda83d09f0`
- Accessed: 2026-09-02
- Role: authoritative public evidence that Codex uses prompt-level guidance
  for concise, meaningful progress updates; it does not prove that this is the
  only contributing instruction or that Pi will follow identical wording.

OpenAI's current base instructions also describe brief preambles that group
related actions and explicitly exempt every trivial read. This independently
supports the no-routine-call-narration boundary within the same authoritative
repository.

- Source: [OpenAI Codex base instructions](https://github.com/openai/codex/blob/main/codex-rs/protocol/src/prompts/base_instructions/default.md)
- Accessed: 2026-09-02
- Role: corroborates concise grouping and the trivial-read exception.

## Relevant historical OSGK evidence

The archived packet at
`improvements/archive/2026-09-01-stage-1-premature-control-return/` recorded a
mixed Happy-specific failure family. Its detailed evidence distinguished
execution continuity from observation continuity and included:

- roughly 26 tool events during an approximately three-minute delay before
  the next assistant response; and
- roughly eight tool events during an approximately one-minute delay before
  the next assistant response.

That packet also covered premature control return after children or
intermediate milestones, transport presentation, and queued owner input. Its
disposition says the unresolved Happy-specific residual was rejected as a
current Governance Kit priority, without claiming complete resolution, and
permits reconsideration if a supported or prioritized harness reproduces the
problem.

The present observation is narrower:

- current supported Pi is the affected harness;
- the desired correction is ordinary-main-agent communication;
- the package extension is a concrete OSGK-owned boundary; and
- transport, child continuation, and queued-input behavior are excluded.

The historical packet therefore supplies corroborating evidence and a
reconsideration condition, but reopening it would misstate the new proposal's
scope.

The archived `qualify-pi-harness-compatibility` change further establishes
that the installed package is the governed contract, ordinary main-agent
capabilities are distinct from isolated profiles, Paseo is an optional
host/observer, and no generic harness broker or orchestration framework is
part of the supported result.

## Active-turn steering evidence and boundary

Paseo pull request 3752 states that before its correction, sending a message
to a running Pi agent used interrupt and restart. The merged correction adds
`steerActiveTurn` through Pi's native `steer` RPC. It retains an
interrupt-and-replace fallback for slash commands and older Pi binaries that
reject the RPC.

- Source: [Paseo PR #3752](https://github.com/getpaseo/paseo/pull/3752)
- Merged commit: [`ecec33265e68a71c68f49ef7c330cf43aa1d37c8`](https://github.com/getpaseo/paseo/commit/ecec33265e68a71c68f49ef7c330cf43aa1d37c8)
- Merged: 2026-08-31
- Accessed: 2026-09-02
- Role: establishes the old and new Paseo-to-Pi steering behavior and its
  compatibility fallbacks.

Paseo v0.7.2 explicitly includes active-turn steering for Pi so new messages
reach the running turn without interruption.

- Source: [Paseo v0.7.2 release](https://github.com/getpaseo/paseo/releases/tag/v0.7.2)
- Released: 2026-09-02
- Accessed: 2026-09-02
- Role: establishes the first current public release containing the merged Pi
  steering behavior.

The owner's `active tool call failed` observation is consistent with an older
Paseo release, an older Pi compatibility fallback, or another Paseo/Pi
integration condition. No inspected OSGK source intercepts ordinary owner
messages or implements active-turn steering. Current evidence therefore does
not support an OSGK workaround or a separate OSGK steering packet.

## Active improvement and roadmap comparison

The canonical active inventory was inspected across both improvement classes
on 2026-09-02. No active packet owns Pi progress visibility, main-agent prompt
adaptation, or Paseo steering. The closest active packet,
`proportional-test-evidence-architecture`, concerns durable verification
portfolio design and only corroborates the warning against over-testing.

The active deterministic governance roadmap concerns qualification facts,
action packets, and task-contract architecture. This Pi-specific usability
correction does not advance its objective, candidate, or sequence. No roadmap
fit is claimed.

## Limitations and stop point

No controlled Pi-versus-Codex task was run for this capture, because proposal
classification and the smallest credible adaptation are already resolved by
the owner observation, current source boundaries, public Codex instructions,
and historical OSGK evidence. Running a new model experiment would require
separate authority and would not improve capture classification.

The evidence does not prove an exact prompt string, deterministic update
frequency, universal model compliance, or the absence of every possible host
contribution. Those questions belong only to a future adopted change and
should begin with one bounded real-use observation, not a generic progress or
conformance system.
