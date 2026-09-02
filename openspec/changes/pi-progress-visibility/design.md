## Context

See [proposal.md](proposal.md) for the owner-visible problem and
[`specs/openspec-runtime-integration/spec.md`](specs/openspec-runtime-integration/spec.md)
for the behavioral contract.

The current installed package registers ordinary main-agent tools in
`.openspec-kit/pi/package/extensions/index.ts`. That same extension creates
isolated roles with extensions, skills, prompt templates, and context files
disabled and supplies their fixed system prompts directly. The locally
installed, contract-selected Pi 0.84.4 documentation and types establish that
`before_agent_start` receives the current chained `event.systemPrompt` and may
return its full replacement for that turn.

The owner reported that the following temporary runtime instruction was
effective in eliciting appropriate Pi updates:

> During longer tool work, briefly update the user on meaningful progress and
> what comes next. Do not narrate routine tool calls. These updates are
> informational and do not return control.

This is direct exploratory evidence under an otherwise unspecified runtime
condition. It supports the minimum prompt intervention but does not establish
universal compliance, an update frequency, or causality independent of the
model and host.

This standalone objective has no credible active-roadmap fit. The owner
confirmed the disclosed protected meaning and sequence with “approve” on
2026-09-02: create the complete plan, adopt the exact active advisory packet,
checkpoint it, and enter Plan Review automatically. That confirmation grants
no implementation or external-effect authority.

## Goals / Non-Goals

**Goals:**

- Compose with Pi's supported per-turn prompt hook at the existing package
  boundary.
- Preserve the tested instruction's three behavioral properties: meaningful
  proportional updates, no routine-call narration, and no control-return
  implication.
- Keep the adaptation fail-closed on the existing compatible-project check and
  absent from isolated role prompts.
- Use the cheapest evidence that can establish prompt reachability, boundary
  containment, and an achievable real-user outcome.

**Non-Goals:**

- Guarantee an update at a fixed elapsed time or tool count.
- Introduce counters, polling, telemetry, a progress service, or synthetic
  status categories.
- Change direct Codex, shared Governance, `AGENTS.md`, isolated roles,
  project-local `.pi/APPEND_SYSTEM.md`, Paseo steering, or Pi itself.
- Establish universal model, provider, host, or task compliance from one run.

## Decisions

### Append one short instruction through `before_agent_start`

Register one handler in the existing OSGK extension. For each ordinary turn,
first call `assertCompatibleProject(ctx.cwd ?? process.cwd())`, then return
`event.systemPrompt` plus a separated instruction block that preserves the
owner-tested behavioral essence.

This uses Pi 0.84.4's documented chained full-replacement contract. It avoids
a message injection because the instruction is behavioral system guidance,
and it avoids modifying the initial prompt builder or global/project prompt
configuration. Implementation must keep the instruction in one named constant
or similarly inspectable local source so tests can assert its content and
single use without introducing a configuration surface.

Alternatives rejected:

- Shared `AGENTS.md` or Governance guidance would affect satisfactory Codex
  behavior and confuse presentation guidance with governance authority.
- `.pi/APPEND_SYSTEM.md` would add installation and project configuration
  ownership broader than the existing compatible package.
- Timers, counters, or status machinery would turn qualitative behavioral
  guidance into mechanical narration and require unjustified state.

### Use the existing compatibility boundary rather than role detection

The handler will validate the same project protocol used by the package's
ordinary main-agent capabilities. Isolated Stage 1 and Fresh Reader already
create sessions with `noExtensions: true` and fixed role-specific
`systemPrompt` values, so they cannot inherit this hook. Tests should prove
that containment instead of adding special child flags or profile branches.

### Treat the owner trial as exploratory and run one bounded real-use check

The owner trial selects the smallest credible implementation direction. After
source tests prove injection and containment, one compatible ordinary Pi task
will start where the real user starts and exercise heterogeneous tool work.
Support requires at least one meaningful progress-and-next-step update, no
routine per-tool narration, and a normal final response. An ambiguous or
negative observation records its actual condition and returns for diagnosis;
it does not trigger automated retries, prompt proliferation, or a permanent
harness.

Repeated controlled comparisons are rejected because no current decision
requires causal scoring and the qualitative single-journey observation is the
least elaborate faithful method. Reconsider broader evidence only if the hook
is demonstrably active but repeated ordinary use under recorded supported
conditions fails to produce useful updates.

## Risks / Trade-offs

- **Model compliance remains probabilistic** → State the desired behavior
  concisely, verify reachability, record real-use conditions and limitations,
  and avoid claiming frequency guarantees.
- **A full system-prompt replacement can discard another extension's change if
  composed incorrectly** → Append to the current chained `event.systemPrompt`
  exactly as Pi 0.84.4 documents and test preservation of an existing prompt.
- **Compatibility validation on every turn may fail where tools previously
  failed only on invocation** → This fail-closed behavior is intentional for
  OSGK-specific prompt injection; test both compatible and incompatible cwd
  paths and keep diagnostics bounded.
- **Instruction duplication could make the agent chatty** → Register one hook,
  append one instruction block per turn, assert one occurrence in the returned
  prompt, and retain the no-routine-call boundary.
- **Package documentation can overpromise qualitative behavior** → Document
  only the injected contract and its limitation if enduring user guidance is
  needed; keep observed results in change evidence.

## Migration Plan

1. Add the one compatible-project `before_agent_start` handler and focused
   tests without changing package identity or introducing dependencies.
2. Update the package README only with durable behavior and troubleshooting
   facts that users need; update the accepted capability through normal change
   completion.
3. Run focused tests and package/distribution checks, then perform the single
   separately authorized real Pi observation.
4. Roll back before acceptance by reverting the handler, its tests, and any
   documentation. No stored data, migration, global Pi configuration, or
   external state requires recovery.

## Documentation Plan

| Scope element | Audience and lasting need | Document and location | Action | References to update | Proof |
| --- | --- | --- | --- | --- | --- |
| Ordinary main-agent progress guidance and containment | Pi users need to know why compatible sustained work may emit interim updates and that isolated roles remain fixed | `.openspec-kit/pi/package/README.md` | UPDATE | Package overview only; do not duplicate into Governance, root `AGENTS.md`, or general installation guidance | Focused documentation inspection plus package tests |
| Accepted Pi integration contract | Maintainers need the normative main-agent-only behavior and exclusions | `openspec/specs/openspec-runtime-integration/spec.md` through this change delta | UPDATE | No mirrored specification | Strict OpenSpec validation and archive applicability check |
| Empirical result and limitations | Reviewers and the owner need reconstructable evidence for the tested condition | `openspec/changes/pi-progress-visibility/evidence.md` during execution | ADD | Stable evidence labels in `proposal.md` and execution tasks | Evidence record contains actual command/journey, observations, conditions, result, and limitations |
