# Evidence: Pi progress visibility delivery

## Execution context

- **Execution authority:** The owner invoked `execute` for the stable plan on
  2026-09-02 and then directed `continue` during the same execution phase.
- **Stable plan checkpoint:** `119d5a89b45fadba46ef25f10ec1804b2891996c`.
- **Initial execution qualification base:**
  `9cff51b021e17422cd18268b57e466679c8bff15`. Non-overlapping concurrent work
  advanced the eventual checkpoint parent to
  `b4ecce7c07bb92fc8027ff0a403f536425c05b7c`.
- **OpenSpec runtime:** `@fission-ai/openspec@1.8.0`; existing-change preflight
  reported a healthy repository-local root and matching schema/templates.
- **Pi runtime:** `@earendil-works/pi-coding-agent@0.84.4`; the project
  compatibility preflight reported `ready`, exact Pi 0.84.4, compatible cwd,
  and the expected pinned OSGK package/protocol identity.
- **Overlap:** The unrelated modified
  `openspec/changes/install-or-upgrade-without-checkout/evidence.md` was present
  before execution and was later committed by its owning workflow. It remained
  outside this delivery's owned write and staging set.

## Planned API confirmation

The locally installed Pi 0.84.4 primary documentation at
`@earendil-works/pi-coding-agent/docs/extensions.md`, its exported
`BeforeAgentStartEvent` type, and its `prompt-customizer.ts` example were
inspected before implementation. They agree that `before_agent_start` receives
the current chained `event.systemPrompt` and may return a full replacement of
the form `event.systemPrompt + extra` for that turn. This matches the stable
design, so no Change Update was required.

## Prior exploratory owner observation

Before planning, the owner reported that this temporary runtime instruction
was effective in eliciting appropriate Pi progress updates:

> During longer tool work, briefly update the user on meaningful progress and
> what comes next. Do not narrate routine tool calls. These updates are
> informational and do not return control.

Its runtime, host, model, task, and observation procedure were not specified,
and expected observations were not frozen before the result. It remains direct
exploratory user evidence supporting the minimum prompt intervention, not
confirmatory proof, causality, universal compliance, or a frequency guarantee.

## Automated Evidence 1: Main-agent-only prompt adaptation

**Claim.** The compatible ordinary main-agent hook appends the approved
behavioral essence once while preserving the chained prompt; incompatible
project state fails closed; isolated Stage 1 and Fresh Reader retain their
fixed prompts.

**Implementation.** `.openspec-kit/pi/package/extensions/index.ts` defines one
`MAIN_PROGRESS_GUIDANCE` constant and one `before_agent_start` handler. The
handler validates `ctx.cwd` through the existing project protocol and appends
to `event.systemPrompt`. It adds no message, timer, counter, polling, status
state, dependency, or configuration surface. Isolated resource loaders remain
`noExtensions: true` with their unchanged fixed role prompts.

**Command and result.** `node --test tests/pi-isolated-review.test.mjs` passed
18 of 18 tests after restoring the repository's declared dependencies with
`npm install --no-save --package-lock=false`. The first attempt stopped before
adapter loading because local `node_modules/pi-web-access` was absent; it was
an environment-prerequisite failure, not a product assertion failure. The
focused tests executed the hook and verified chained-prompt preservation, one
guidance occurrence, all three behavioral properties, compatible admission,
incompatible failure, and exact fixed isolated prompt values.

**Result.** Supported within the deterministic tested conditions.

**Limitations.** The harness mocks Pi session construction. It proves the
extension configuration and boundaries, not model compliance or every host's
extension-loading behavior.

## Automated Evidence 2: Package and accepted-contract coherence

**Claim.** Package identity, dependency inventory, selected OpenSpec source
tool, isolated profiles, distribution, documentation, and the changed
capability remain coherent without broadening the implementation.

**Commands and results.** The following checks passed:

- `node --test tests/toolkit-sync.test.mjs`: 11 of 11 tests;
- `node --test tests/pi-isolated-review.test.mjs tests/distribution-boundary.test.mjs tests/openspec-documentation.test.mjs tests/improvement-organization.test.mjs`: 28 of 28 tests;
- `openspec validate pi-progress-visibility --strict --json`: one valid change,
  no issues;
- `openspec show pi-progress-visibility --json --deltas-only`: one `ADDED`
  requirement with four scenarios under the existing full capability path
  `openspec-runtime-integration`; and
- `git diff --check`: no whitespace errors.

The checks preserve package name `openspec-governance-kit`, the sole package
extension path, pinned `pi-web-access@0.27.0` dependency, Pi 0.84.4 protocol,
the `openai-codex` provider and reviewer matrix, `selectedTools: ["codex"]`,
fixed isolated prompts, and the distribution boundary. No generated OpenSpec
workflow changed.

**Result.** Supported within the focused tested conditions.

**Limitations.** The broader suite was limited to directly affected package,
projection, distribution, documentation/link, and improvement topology claims.
Unrelated source-free installation evidence and tests were not used to claim
Pi behavior.

## Early real-use observation

Before the run, the decision-bearing observation was frozen from the stable
plan: a compatible ordinary Pi main-agent task with heterogeneous tool work
would show at least one meaningful progress-and-next-step update, no routine
per-tool narration, and one normal final return. One run was authorized; an
ambiguous or negative result would be recorded without automated retry or
prompt proliferation.

The execution used Pi 0.84.4, provider `openai-codex`, model `gpt-5.6-sol`,
medium thinking, an ephemeral no-session JSON-mode invocation, the working-tree
extension loaded explicitly with extension discovery disabled, and only the
read, grep, find, and ls tools. The prompt requested a read-only consistency
audit across the package README, extension implementation, tests, related
references, and the ordinary-main versus isolated-role boundary.

The run:

- emitted one concise pre-tool orientation describing the audit path and next
  step;
- used multiple read, grep, and find operations over roughly two minutes
  without narrating routine calls;
- emitted no additional user-facing progress update between that orientation
  and the final assessment; and
- returned one normal final assessment that found the implementation and
  documentation boundary internally consistent while correctly noting that
  delivery evidence and task reconciliation were then incomplete.

**Result.** Inconclusive for the planned progress-during-work observation. The
run supports working-tree extension activation, concise orientation, absence
of routine-call narration, and normal control return, but the lone orientation
does not establish a meaningful progress update after work began. The result
does not contradict deterministic prompt injection; it leaves probabilistic
behavioral effectiveness unresolved. The planned stop was honored and no
second generation was run.

## Human Acceptance 1: Sustained ordinary Pi work remains visibly active

**Status:** Accepted by the owner on 2026-09-02.

After the inconclusive early run, the owner authorized a matched A/B comparison
and set a maximum duration of five minutes per session. Both sessions used Pi
0.84.4, provider `openai-codex`, model `gpt-5.6-sol`, medium thinking, the same
read-only repository-analysis prompt, and only read, grep, find, and ls tools.
The baseline disabled extensions. The guided condition also disabled normal
extension discovery and loaded a temporary minimal extension containing only
the approved `before_agent_start` instruction, isolating the prompt guidance
from the package's other registered tools. Both sessions completed within the
owner's limit.

The baseline performed extensive tool work without a user-facing interim
update. The guided condition emitted a concise update after discovering an
existing related proposal: it explained that the discovery changed the route
and stated what evidence it would validate next. Neither condition narrated
routine tool calls, and both returned one normal final response.

**Result.** Supported within the tested conditions and explicitly accepted by
the owner as sufficient proof. The result is one stochastic matched pair, not
proof of universal causality, update frequency, host behavior, or compliance
across models and tasks. The earlier inconclusive run remains part of the
record rather than being superseded or hidden.

## Change Review

Automatic Change Review classified this first delivery as `new` and dispatched
one isolated read-only Stage 1 reviewer using the owner-selected
`gpt-5.6-sol`, medium pair. The harness requested that exact configuration;
independent actual runtime identity was unavailable to the reviewer. Stage 1
reported no critical, warning-level, or blocking finding. It passed
completeness, requirement and scenario correctness, design coherence,
documentation, isolated-role containment, focused evidence, simpler-
alternative assessment, and delta archive applicability.

Stage 2 accepted three nonblocking limitations: the post-delivery A/B result
needed durable preservation, the behavioral result remains conditional on its
tested stochastic conditions, and local untracked `node_modules/` used for the
authorized Pi trials is environment state rather than delivery. The first is
resolved by this record; the others accurately bound the claim and checkpoint.
The reviewed outcome is achieved and ready for Change Complete.

## Documentation writing evaluation

The updated package README was checked in context with the extension and
change specification. It states what compatible ordinary Pi users may observe,
keeps the fixed isolated-role boundary explicit, and avoids promising timing or
frequency. The explanation remains with the package that owns the behavior and
is not duplicated into Governance or general installation guidance. No Fresh
Reader was dispatched because this is a short package-reference addition with
no unresolved route, permission, or safety density. A later wording-only edit
would not require a rerun unless it materially changes the reader task or
boundary.

## Completion

The owner explicitly directed completion after stable Change Review on
2026-09-02. OpenSpec 1.8.0 archived the change exactly once as
`2026-09-02-pi-progress-visibility`, synchronized one added requirement and
four scenarios into the accepted `openspec-runtime-integration` specification,
and reported no modification, removal, rename, or warning. The active change
was removed and the complete record is present at this archive path.

The proposal's one outbound repository-relative improvement link was adjusted
for the additional archive-directory depth and resolves to the preserved
adopted improvement packet. The change is standalone, so no roadmap effect or
successor activation applies. Local untracked `node_modules/`, restored for the
authorized Pi trials, remained outside the archive and checkpoint scope.
