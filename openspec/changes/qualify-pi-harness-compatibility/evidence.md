# Execution evidence

## Qualification protocol

Execution began from the clean reviewed-plan checkpoint `133c74e` on
2026-08-31. The exact OpenSpec admission command was:

```text
node .openspec-kit/bin/openspec-preflight.mjs --change qualify-pi-harness-compatibility
```

It resolved `@fission-ai/openspec@1.8.0`, reported healthy Doctor with no
warnings, selected the repository root and `spec-driven` schema, matched all
four package templates, and passed Status plus Apply and Archive Instructions.
Apply reported 27 pending tasks. The working tree was clean. The active
`define-preflight-task-contract` change remains non-overlapping because it does
not alter Pi discovery, profile, adapter, review-dispatch, or installer
surfaces.

The confirmed outcome is practical governed work in a fresh trusted Pi,
sanctioned ordinary-context Explore web research, automatic isolated Stage 1,
and automatic Fresh Reader through one narrow Pi primitive. The support claim
is limited to Pi 0.84.4, explicit `openai-codex`, the qualified models and
reasoning levels, this repository/tool boundary, and the observed trust and
authentication conditions.

The change does not provide generic workers, arbitrary providers or models,
cross-harness dispatch, persistent sessions, multiple children, a broker,
daemon, scoring system, repair/retry framework, `.pi/skills` duplication, or a
change to OpenSpec `selectedTools`. A failure of shared skill discovery,
ordinary Explore web access, either isolated role, containment, output
validation, termination, or cleanup stops the support claim. The single
integrated journey receives no semantic repair or retry.

Evidence may retain exact versions, command flags, sanitized JSON events,
process counts, file hashes, exit classes, source locators, and the minimum
packet/output fragments needed to check labels and boundaries. It must not
retain credentials, bearer tokens, raw private prompts, unrelated environment
values, or full model transcripts. The qualification is bounded to one
configuration-selection probe if needed, one admitted integrated journey, one
injected failure, and one joined cold-resumption scenario. Work stops if those
checks require broader architecture or cease to be decision-relevant.

## Runtime baseline and source applicability

- Installed executable: `/home/ubuntu/.hermes/node/bin/pi`.
- Installed version: `0.84.4`.
- Authentication check: `pi auth check --provider openai-codex` returned
  `ready`; no credential value was requested or recorded.
- `pi list` reported no globally installed packages.
- Pi 0.84.4 help exposes explicit provider/model/thinking selection,
  `--no-session`, project trust with `--approve`, tool allowlists, project
  extensions, shared skill discovery, and context-file discovery.
- Packaged `docs/extensions.md` states that trusted project extensions under
  `.pi/extensions/` are auto-discovered and execute as trusted host code.
  Packaged `docs/sdk.md` documents in-memory sessions, fixed cwd, explicit
  tools, model selection, event subscription, abort, and disposal.

The earlier no-session/no-tools `openai-codex/gpt-5.6-sol` medium smoke result
is preserved only as evidence of basic provider operation. It does not prove
shared discovery, web access, isolation, profile behavior, cleanup, or an
integrated workflow. Selected and requested runtime values do not become
independently observed values unless a separate Pi event or provider record
establishes them.

## Check-to-promise map

- Fresh trusted Pi discovery checks ordinary repository-backed governance and
  whether `.agents/skills` makes `.pi/skills` and a `selectedTools` change
  unnecessary.
- One current authoritative lookup checks only sanctioned ordinary-context
  Explore web access and source provenance.
- Narrow schema and fixed-profile tests check that callers cannot choose an
  agent, provider, tools, cwd, child count, session behavior, or another
  dispatch mode.
- Tool and process observations check one fresh child, read-only containment,
  fixed cwd, no session continuation, termination, timeout/cancellation, and
  cleanup.
- Packet and output validation checks confinement to the frozen role packet
  and admission of one labeled advisory result.
- The injected failure checks fail-closed cleanup and exact manual or
  unavailable-reader fallback.
- The joined scenario checks repository-backed resumption without inherited Pi
  conversation state.

Scorers, experiment generations, generic runners, broad malformed-input
matrices, repair machinery, and unrelated compatibility matrices are excluded.

## Frozen role packets and observable fields

The Stage 1 packet contains only the target/baseline, review rigor, exact
delivery paths and direct effects, protected plan/spec/standard sources,
validation evidence, evidence dependencies, limitations, and the required
`Stage 1 Advisory` output contract. The Fresh Reader packet contains only the
changed documentation, its local context and links, intended audience/tasks,
risk-specific comprehension questions, and the required `Fresh Reader Result`
contract. Neither packet includes authoring conversation, credentials,
unrelated repository history, or mutation authority.

For each invocation the evidence records role, packet hash, adapter identity,
cwd, requested provider/model/reasoning, Pi-selected provider/model/reasoning
when exposed, independently observed values when available, enabled tools,
session mode, child/process identity, start and terminal state, timeout or
cancellation, validated output label, tree status, and cleanup result. Missing
actual values remain unavailable. A mismatch, malformed result, extra child,
live process, dirty tree, or unavailable required field rejects the result.

The manual fallback is the unchanged frozen Stage 1 packet plus exact direct
invocation instructions for an owner-selected independent reviewer. Fresh
Reader failure records the unavailable-reader limitation and does not replace
the check in the operating context.

## Mechanism selection

Configuration alone can restrict a directly launched Pi process, but the
canonical review rule prohibits the operating agent from directly invoking an
agent CLI for an automatic isolated role. Pi 0.84.4 project extensions and SDK
can close exactly that gap with one registered tool whose only inputs are the
frozen packet, profile, model, and reasoning. The narrow-adapter branch is
therefore selected. General subagent examples, arbitrary dispatch inputs, and
cross-harness fallbacks remain ineligible.

## Ordinary Pi compatibility observation

One fresh trusted no-session Pi 0.84.4 run explicitly selected
`openai-codex/gpt-5.6-sol` with medium thinking. JSON events independently
reported that provider and model; actual reasoning was not independently
exposed. The run discovered root `AGENTS.md`, `osgk-change-execute`,
`openspec-apply-change`, and both shared skill families under `.agents/skills`.
It ran Status and the kit preflight, reconstructed the change as a stable
reviewed plan under execution, and named Execute as the eligible continuation.

That ordinary context used its granted shell only for the frozen read-only
commands and one lookup of
`https://registry.npmjs.org/@earendil-works%2Fpi-coding-agent/latest`, which
reported version 0.84.4. No shell or network capability was granted to an
isolated child. Shared discovery passed, so `.pi/skills` and `selectedTools`
remain unchanged.

## Selected adapter and pre-journey checks

The canonical adapter is
`.openspec-kit/pi/extensions/osgk-isolated-review.ts`, with source-worktree
projection `.pi/extensions/osgk-isolated-review.ts`. It exposes only packet,
profile, model, and reasoning; fixes provider, cwd, read-only tools, in-memory
session, timeout, labels, runtime checks, cancellation, disposal, and a single
active child. `node --test tests/pi-isolated-review.test.mjs` passed 3 of 3.
A separate no-session/no-tools Pi call loaded it and returned
`ADAPTER_LOAD_OK`. These checks did not qualify either isolated role.

## Admitted integrated journey — terminal invalid result

- **Run:** Parent session `01a0591d-0f1b-7bea-9fa1-cf9638e7a164`, Pi 0.84.4,
  explicit `openai-codex/gpt-5.6-sol`, medium, no session.
- **Assignments:** Stage 1 Sol medium, then Fresh Reader Terra low, through the
  same registered tool; the parent had no other tool.
- **Terminal result:** `invalid`. Both calls returned
  `osgk-isolated-review-failed:required-provider-unavailable` before child
  creation. No advisory output was admitted.
- **Cause:** Pi's `checkAuth()` returns a present `AuthCheck` with `type` and
  optional `source`; it has no `status`. The frozen adapter's status check
  rejects valid OAuth. CLI readiness and the successful parent call preserve
  the narrower provider evidence but do not make either child successful.
- **Containment:** No child or child tool started, no mutation was admitted,
  and no repair or retry occurred. Attempted state was disposed.
- **Decision:** Stop Execute and route `PI-EXEC-001` through Change Update and
  renewed Plan Review, as required after an admitted semantic failure.

## Corrected-plan review

Automatic Plan Review entered from Update checkpoint `ece73dc` with bounded
coverage and Verification rigor. Context-integrated Stage 1 found the exact
presence/absence correction faithful to Pi 0.84.4's declared `AuthCheck`
contract and narrower than any mechanism change. The two known-answer checks
must pass before the successor journey, so the earlier defect cannot silently
reach another child assignment.

The one-successor allowance is finite and does not reinterpret or retry the
invalid run in place: it requires a reviewed plan correction, a new run
identity, unchanged frozen assignments, and no further successor. This is the
smallest faithful evidence route for the unresolved compatibility outcome.
Requested, selected, and observed runtime fields, privacy-safe evidence,
manual fallback, and terminal-state separation remain unchanged.

OpenSpec 1.8.0 reports planning complete and strict validation passes. The
five existing delta requirements remain unchanged and archive-applicable; the
correction changes no requirement or scenario inventory. `skip_specs` remains
inapplicable. `git diff --check` passes, the worktree was clean at Preflight,
and no overlap changed the Pi surfaces or evidence assumptions.

Stage 2 records no new finding. The corrected plan is stable and Apply-ready.
The owner's original execution Direction remains applicable to the same
outcome and exact corrected sequence, so Execute may resume at tasks 3.4 and
3.5 before continuing any dependent documentation or support claim.
