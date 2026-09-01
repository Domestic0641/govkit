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

## Successor integrated journey

Focused requalification passed four of four adapter checks, confirmed ready
`openai-codex` OAuth, removed the invalid `auth.status` assumption, and loaded
the corrected project extension. One new no-session parent then invoked only
`osgk_isolated_review`, sequentially, for the unchanged Stage 1 Sol-medium and
Fresh Reader Terra-low assignments.

The terminal result was `INTEGRATED_PI_SUCCESS`. Stage 1 returned the required
`Stage 1 Advisory:` label; Fresh Reader returned `Fresh Reader Result:`. Both
children used the fixed provider, profile configuration, cwd, in-memory fresh
session, and read-only tool set, then terminated. No child received shell,
write, edit, network, session continuation, or arbitrary dispatch inputs.

Stage 1 identified incomplete canonical Pi mechanism, fallback, and runtime
test documentation. Fresh Reader independently found that shared discovery was
clear but Pi prerequisites, isolated review, Fresh Reader, and fallback were
not yet understandable. Those findings mapped directly to pending tasks 4 and
5. Delivery updated the canonical review/profile owners, installed-user
prerequisites, compatibility discovery fact, lifecycle references, Toolkit
Sync projection, and focused tests before completion.
## Failure, joined scenario, and final validation

A controlled Stage 1 call supplied Terra instead of the fixed Sol profile.
The adapter rejected it before child creation, performed no retry, and the
operating Pi returned `MANUAL_FALLBACK_RETURNED pi-fallback-1 COMPLETE
PACKET_PRESERVED`. The packet identity, completeness marker, and failure
boundary were checked without comparing prose or finding count.

The joined scenario began at non-Pi checkpoint `133c74e`, resumed in fresh
trusted no-session Pi using only repository state and ordinary Direction,
reconstructed the execution frame, performed the authoritative web lookup,
and later invoked both real isolated-role triggers through the successor
journey. The corrected delivery returns to a clean Git checkpoint for review
without relying on Pi session history.

Focused adapter, governed-review/profile, Fresh Reader, distribution, Toolkit
Sync lifecycle/upgrade/collision/drift/recovery/preservation, and documentation
tests passed 34 of 34. Node syntax checking, strict OpenSpec validation, and
`git diff --check` passed. `.openspec-kit/distribution.txt` and
`selectedTools: ["codex"]` remain unchanged; no `.pi/skills` tree exists.
Pi/global configuration, credentials, trust settings, and provider inventory
were not mutated.

The in-context writing evaluation corrected canonical ownership and reader
order: prerequisites and trust first, shared discovery versus source-tool
selection next, then the managed mechanism, separate Stage 1 and Fresh Reader
roles, fallback, and limits. A final qualified Pi Fresh Reader returned
`Fresh Reader Result: PASS` for the revised installed-user packet.

All four required outcomes now pass within the reviewed boundary: ordinary Pi
governance, ordinary-context Explore web research, sanctioned Pi Stage 1, and
Pi Fresh Reader. Human Acceptance remains pending for Change Review.

## Repository-wide integration validation

The first broad `tests/*.test.mjs` run exposed two delivery-related integration
gaps beyond the focused suite: the release inventory did not schedule the new
Pi regression test, and Toolkit Sync did not carry the Pi extension projection
field through its install and upgrade execution-plan payloads. The latter also
needed the canonical target-to-source mapping during predecessor verification.
All three paths were corrected within the planned Toolkit Sync and validation
scope. The Pi, release, Toolkit Sync, and full repository-root bootstrap tests
then passed, including install, upgrade, checkpoint, collision, drift, and
preservation coverage.

The final broad run reached one failure only:
`active improvement packets use the reviewed two-class migration`. It concerns
backticks around metadata in an existing active improvement packet. Neither
that packet nor the improvement-proposal contract is in this change's diff, so
the result is recorded as an unrelated pre-existing repository condition and
was not changed under Pi execution authority. Every Pi-related and integrated
bootstrap/release test passed in that run. Strict OpenSpec validation,
generated governance qualification checking, and `git diff --check` also
passed after the integration corrections.

## Change Review — first delivery

Automatic Change Review classified delivery `80359aa` as effectively new with
Deep rigor against pre-delivery reviewed baseline `133c74e`. The controlling
Plan Review supplied the owner choice `gpt-5.6-sol`, medium. One contained,
read-only Stage 1 was selected and requested with that configuration; the
harness did not independently expose actual runtime model or reasoning. The
reviewer returned one `Stage 1 Advisory:` result, terminated, wrote nothing,
and was not resumed or followed up.

OpenSpec 1.8.0 reported all 27 tasks complete. `openspec show
qualify-pi-harness-compatibility --json --deltas-only` reported five delta
requirements and 48 scenarios. Direct archive-applicability comparison found
the sole `MODIFIED` governed-review requirement preserves all 28 accepted
scenario identities and adds four Pi scenarios; the four `ADDED` requirements
do not collide with accepted requirements. Strict validation passed.

Stage 1 found two blocking proof defects. First, adapter timeout/cancellation
covered `session.prompt()` but not every awaited setup phase or a pre-aborted
parent. Second, the preserved failure was a pre-child configuration rejection,
not the required injected child failure; source-assertion tests did not execute
the adapter failure paths; and Toolkit Sync's main fixture omitted the adapter
source, so its lifecycle tests did not prove the new projection branch. Stage
2 accepted both as one local implementation/evidence correction batch already
required by the stable plan. The batch changes no requirement, architecture,
roadmap relationship, support boundary, or acceptance meaning and returns to
Change Execute under the still-applicable owner execution Direction.

The reviewer independently confirmed the broad-suite improvement metadata
failure predates the delivery baseline and is outside the change diff. It does
not block this correction route. Human Acceptance remains closed until the
accepted review findings are corrected and the originating Change Review
passes.

## Review correction evidence

Change Execute resumed from review checkpoint `8d92342` for only the accepted
implementation-and-proof batch. The adapter now uses one linked timeout and
parent-cancellation controller across `ModelRuntime.create`, `checkAuth` with
Pi 0.84.4's supported signal option, resource reload, session creation, and
prompt. It checks pre-abort before setup. If session creation resolves after
timeout, the late session is disposed before it can be admitted; active child
failure or cancellation aborts streaming, final disposal runs, and the
single-call lock is released.

`node --test tests/pi-isolated-review.test.mjs` passed 9 of 9 executable and
structural cases. The dependency-injected cases observed: present AuthCheck
completed and disposed once; absent AuthCheck failed; pre-abort failed before
child creation; two consecutive authentication stalls timed out, proving lock
release; an injected child prompt failure disposed the child; parent
cancellation aborted and disposed the streaming child; malformed output was
rejected and disposed; and a session resolving after setup timeout was
disposed. No case admitted an invalid result or changed repository state.

Toolkit Sync's canonical source fixture now includes
`.openspec-kit/pi/extensions/osgk-isolated-review.ts`. The command `node --test
tests/pi-isolated-review.test.mjs tests/governed-review-selection.test.mjs
tests/fresh-reader-conditional.test.mjs tests/toolkit-sync.test.mjs
tests/osgk-bootstrap.test.mjs tests/release-command.test.mjs
tests/distribution-boundary.test.mjs tests/documentation.test.mjs` passed 64 of
64. This exercised the adapter-bearing repository-root install and upgrade,
engine install/upgrade/already-current, collision and drift refusals,
recognized v1/v2 predecessor paths, failure recovery, checkpoint integrity,
worktree and project-owned-content preservation, distribution boundary,
release inventory, lifecycle delegation, and documentation. The tests use
temporary repositories and the installed Pi package only to load the trusted
adapter module; they perform no live model call and mutate no Pi global state.

## Change Review — bounded correction return

The originating Change Review classified `8d92342..8c6a58d` as bounded and
kept Stage 1 context-integrated. No second isolated reviewer was dispatched.
Direct inspection confirmed the production default still binds the real Pi
0.84.4 dependencies, the tool exposes no new caller-controlled input, every
setup and prompt await is governed by the linked controller, and late session
creation cannot admit or retain a child. The adapter-bearing Toolkit Sync
fixture covers the real conditional source/projection pair through the
existing lifecycle tests. No new finding was identified.

The planned evidence has these terminal review results:

- **Automated Evidence 1: Current Pi identity, discovery, and Explore web
  access — passed.** Supported within tested Pi 0.84.4, trusted repository,
  explicit `openai-codex`, and recorded web-access conditions.
- **Automated Evidence 2: Focused deterministic boundary checks — passed.**
  Supported by nine executable/structural adapter cases, with actual model
  reasoning remaining unavailable where Pi did not expose it independently.
- **Automated Evidence 3: One integrated Pi review journey — passed.** The
  first run remains invalid; the one reviewed successor completed both labeled
  roles under the frozen conditions. No further live journey was used for the
  review-only cleanup correction.
- **Automated Evidence 4: One injected failure and manual fallback — passed.**
  The corrected executable case injects failure after child creation and
  observes disposal; the recorded operating fallback preserves the complete
  packet and label boundary.
- **Automated Evidence 5: One joined portability scenario — passed.** Supported
  within the recorded fresh non-Pi to trusted Pi to fresh-checkpoint sequence.
- **Automated Evidence 6: Conditional adapter projection and focused
  regression — passed.** Supported by the adapter-bearing install, upgrade,
  collision, drift, recovery, checkpoint, and preservation suite.
- **Human Acceptance 1: Pi compatibility outcome and limitation — pending.**
  The owner must inspect the evidence and confirm the documented ordinary Pi
  entry plus isolated-review/fallback interaction is understandable and usable
  without a hidden Codex operating dependency.
- **Human Acceptance 2: Minimum architecture and truthful support claim —
  pending.** The owner must confirm the narrow Pi 0.84.4 `openai-codex`
  boundary, one registered adapter, unchanged `selectedTools`, and absence of
  `.pi/skills` duplication are the acceptable minimum architecture.

Strict OpenSpec validation, generated-governance checking, focused 64/64
tests, and `git diff --check` pass. The previously recorded broad-suite
improvement metadata failure remains unchanged and unrelated. The confirmed
Pi compatibility outcome is supported within tested conditions; general Pi
versions, other providers, untrusted projects, and arbitrary isolated workers
remain explicitly unsupported. Delivery is acceptance-ready, not accepted or
complete.

## Human Acceptance feedback and correction authority

The owner did not accept the delivery. They identified that Deep or
Adversarial reviewers may need independent current web research, rejected Pi's
hardcoded Sol-medium Stage 1 mapping, required the controlling plan's reviewer
pair to govern with an owner question when no exact pair is available, and
required Pi and Codex to consume one Fresh Reader configuration surface.

Change Review assessed these as protected review-permission, selector, and
configuration changes within the same standalone Pi compatibility outcome.
The owner confirmed the complete correction with `go ahead`: Pi Stage 1 gets
Codex-equivalent sanctioned public web search/read availability; the model
route is controlling plan, exact current owner choice only when the plan is
silent, then ask; and the canonical Fresh Reader profile is the sole pair
owner consumed by both harnesses. Fresh Reader remains web-free. Provider
exclusivity, trust, one-child isolation, no session, packet boundary, no
shell/write, timeout, cleanup, fallback, `selectedTools`, `.pi/skills`, and no
roadmap remain unchanged.

The earlier Stage 1 and Fresh Reader live results remain evidence for their
tested fixed configurations but no longer prove the corrected dynamic selector
or Stage 1 web boundary. Both Human Acceptance items are invalidated until the
corrected plan is reviewed, implemented, requalified, and returned through
Change Review.

Change Update used OpenSpec 1.8.0 to inspect the delta inventory. The corrected
`MODIFIED` requirement preserves all 28 accepted scenarios, explicitly changes
the plan/owner precedence and override behavior, and contains 34 scenarios
after the existing and new Pi cases. The other four delta operations remain
additive and non-colliding. Strict validation and `git diff --check` passed.

## Human-feedback corrected-plan review

Plan Review entered automatically from Change Update checkpoint `2af32c4`.
The review treated the correction as Focused because public network access adds
a permission-sensitive boundary even though the adapter remains narrow.

Installed Pi 0.84.4 primary documentation and SDK declarations confirm that an
in-memory child may receive caller-supplied custom tools. They do not expose a
built-in general public-web search tool through the qualified session API. A
targeted project and user Pi inventory found only
`.pi/extensions/osgk-isolated-review.ts`; no existing web/search extension is
available to reuse. The earlier ordinary Pi lookup used the presiding process's
shell and does not establish isolated-child web capability.

Consequently the plan cannot yet bind its promised search/read behavior to an
observable mechanism. A complete correction must name or constrain the search
backend, define public URL reading and provenance behavior, state whether any
credential is permitted, reject private/authenticated destinations and unsafe
redirects, preserve the no-shell/no-write boundary, and specify deterministic
tests and failure fallback. Selecting those terms during Execute would exceed
the reviewed plan.

Stage 2 accepts `PI-PLAN-S1-001` as the single blocking batch. The reviewer-pair
precedence and shared Fresh Reader configuration need no further owner decision,
but the change is not Apply-ready until the web backend decision is recorded
through Change Update and this Plan Review is renewed.

## Owner-selected Pi web correction

After research into current Pi practice, the owner directed “implement your
recommendation.” The selected route follows the most visible Pi extension
pattern while narrowing it for governance: audit and adapt only the
OpenAI/Codex-auth search path from MIT-licensed `pi-web-access@0.27.0`, whose
npm integrity is
`sha512-D/z7ILwbnJeDjzFPC1j3G1OvO+j2vl2H13ByYcH5FLbrJ1yBdbBwTBcl96Bbt2NEqH5vdmoZ/EpbDG8BTF9W7Q==`.
The package's full extension, endpoint overrides, provider cascade, keyless
Exa route, browser cookies, cloning, downloads, media processing, and other
broad capabilities are explicitly excluded.

The corrected plan keeps the repository-owned adapter authoritative, preserves
MIT attribution, resolves existing Pi `openai-codex` authentication only in
trusted host code, and exposes fixed search plus search-result-scoped public
reading to Stage 1. It adds DNS and redirect revalidation, private/reserved
destination rejection, provenance and resource limits, credential
non-disclosure, no provider fallback, and the existing complete manual fallback.
Fresh Reader remains web-free. This closes the backend choice without adding a
new vendor key or treating the third-party extension as trusted wholesale.

Focused isolated Plan Review at `59af6e7` independently matched the tarball
integrity and MIT license and confirmed Pi 0.84.4 exposes the required auth,
model-registry, and custom-tool primitives. It blocked Apply readiness on four
open execution decisions recorded as `PI-PLAN-S1-002`. Stage 2 accepted the
batch and selected the smaller correction: no adapter-owned arbitrary URL
fetching. Both search and source reading remain mediated by official OpenAI
hosted search, bound to the selected Stage 1 model. Fixed invocation budgets,
untrusted-evidence handling, exact selector parity, separate harness proof, and
complete license retention become explicit plan obligations.

## Reviewer configuration and Pi hosted-web delivery

The canonical profile now owns the twelve Stage 1 choices (Luna, Terra, and
Sol crossed with low, medium, high, and xhigh) and the automatic Terra-low
Fresh Reader pair. The Pi adapter validates the full Stage 1 matrix without a
fixed Sol-medium default and supplies web tools only to Stage 1.

The canonical adapter carries Nico Bailon's complete MIT notice and adapts the
Codex-auth and streamed-response parsing pattern from integrity-pinned
`pi-web-access@0.27.0`. It calls only the fixed ChatGPT Codex Responses endpoint
with the selected reviewer model. Search returns cited sources; read accepts
only a source cited during the same review and uses hosted search again. There
is no direct source fetch, endpoint override, browser cookie, other provider,
API key, or automatic fallback. Fixed call/query/result/excerpt/deadline and
aggregate limits apply, and results are labeled untrusted external evidence.

`node --test tests/pi-isolated-review.test.mjs` passed 13 cases, including all
twelve selector pairs, mocked OAuth non-disclosure, selected-model hosted
requests, result-scoped reads, uncited rejection, Fresh Reader non-inheritance,
failure, cancellation, timeout, and cleanup. The combined Pi, Toolkit Sync,
and release suite passed 24 of 24.

Real Pi 0.84.4 qualification used explicit `openai-codex`, project trust,
no-session operation, and only the registered adapter. An isolated Sol-medium
Stage 1 completed hosted search and a cited-source read and returned
`Stage 1 Advisory: OK`. A separate sequential boundary run completed Luna-low
and Terra-xhigh and returned `SELECTOR_BOUNDARIES_OK`; deterministic evidence
covers every matrix member. The earlier missing-tool allowlist and HTTP 400
probes failed closed with no admitted research result and led to the exact
custom-tool allowlist and upstream-compatible streamed request corrections.

The independent Codex Focused Plan Review used public primary-source research
with provenance while keeping external support distinct from repository proof.
Fresh Reader remains web-free. Human Acceptance remains pending after Change
Review.

## Change Review hosted-web correction

Isolated Change Review at delivery `8b9c48d` found `PI-CHANGE-S1-003`. The
bounded remediation makes any web-tool error terminal for the Stage 1 adapter
even if the child later returns a labeled result. Hosted read now returns only
the exact normalized cited URL and does not add read-response citations to the
search allowlist. Fresh Reader configuration is read from the canonical stable
marker in `isolated-agent-profiles.md`; the adapter owns no duplicate pair. The
in-file notice now exactly includes `Copyright (c) 2025 Nico Bailon` and the
complete MIT permission and warranty text.

The combined governed-selection and Pi adapter suite passed 23 of 23. It now
executes web-failure-to-terminal-rejection and mixed-source filtering in
addition to the prior selector, auth, isolation, timeout, cancellation, and
cleanup cases. Strict OpenSpec validation and `git diff --check` pass. The full
repository suite passed 203 of 204; its sole improvement-packet formatting
failure is byte-identical at reviewed plan base `a2abc0e` and delivery and is
therefore a preserved unrelated baseline failure.

The post-correction live command used Pi 0.84.4 with `--approve`,
`--no-session`, only the explicit managed adapter, `openai-codex/gpt-5.6-sol`,
medium reasoning, and parent allowlist `osgk_isolated_review`. The frozen child
packet required one hosted search for the official OpenAI web-search guide and
one read of the first cited `developers.openai.com` URL. It returned:

```text
Stage 1 Advisory: LIVE_WEB_OK URL=https://developers.openai.com/api/docs/guides/latest-model?model=gpt-5.2
```

An immediately prior live read whose exact citation was not reproduced set the
shared failure flag and returned no admitted child result, proving the corrected
fail-closed boundary under real OAuth. No credential, token, private prompt,
response body, or unrelated environment value was retained.

## Change Review final stability decision

The automatic bounded return review at `93ad896` stayed context-integrated and
found no new item. Direct inspection and the 23-case focused suite confirm the
shared web-failure state is checked before advisory admission, read output is
exact-source filtered without transitive authorization, the canonical profile
marker is the sole Fresh Reader pair source, the complete upstream notice is
distributed with the adapter, and Fresh Reader has no web tools. The successful
and fail-closed live OAuth observations establish both principal terminal paths
within Pi 0.84.4's tested conditions.

OpenSpec reports 33 of 33 tasks complete. Strict validation passes; five delta
operations remain archive-applicable, with all 28 accepted scenario identities
preserved by the modified requirement. The unrelated one-of-204 baseline test
failure remains nonblocking. `PI-PLAN-S1-001`, `PI-PLAN-S1-002`, and
`PI-CHANGE-S1-003` are closed. The delivery is stable and ready for the two
explicit Human Acceptance decisions; review grants no acceptance, completion,
archive, publication, or roadmap authority.

## Paseo-hosted Human Acceptance failure

The owner started real-work session
`01a05a09-b48e-7ccc-90ee-cdf4745bcfa5` through Paseo 0.6.1 in the managed
`shallow-monkey` worktree. The adapter projection was present and the delivery
commit was in the worktree's ancestry, but the session exposed only `bash`,
`read`, and `write`; `osgk_isolated_review` was never registered. Inspection of
Paseo's Pi runtime shows that RPC launch appends configured extension paths but
the session contained none, and the default launch does not add project
approval. This is a valid fail-closed result and not accepted compatibility.

The owner authorized the recommended narrow correction. Prior native trusted-Pi
evidence remains valid for its tested boundary, while the ordinary-entry and
both Human Acceptance claims are invalid for Paseo-hosted use. Required
successor evidence is one fresh Paseo-managed worktree session that receives
only the identity-verified managed adapter as an explicit Pi extension,
observes the registered tool before review, and completes one isolated Stage 1
without changing the existing child or fallback contracts.

## Pi plugin architecture correction evidence boundary

The owner resolved the prior hosted-architecture decision in favor of a Pi-native plugin boundary. Existing native Pi isolation evidence remains valid for the tested child contract; session `01a05a09-b48e-7ccc-90ee-cdf4745bcfa5` remains immutable evidence that project-local extension discovery did not activate under Paseo RPC.

Execution evidence must first identify the exact released/source `pi-subagents` package and run only the bounded decision probe recorded in the corrected design/tasks. One sufficient rejection fact ends Route A; no broad matrix or repair campaign follows. The selected plugin is then proved through ordinary terminal Pi and one fresh plus one resumed Paseo-managed Pi session without a provider-command override or per-launch OSGK arguments. If Paseo suppresses ordinary installed packages, exact host evidence is a stop rather than authority for a wrapper.

The plugin correction supersedes prior project-local activation, executable projection, Toolkit Sync projection, distribution/release, hosted-use, completion, and both Human Acceptance claims. Only evidence for the existing child's packet, profile, provider/model, read-only, web separation, runtime truth, termination, failure, cleanup, and fallback semantics remains reusable. Human Acceptance now requires a successful installed-plugin isolated review; fallback proves recovery only and a negative architecture result is a governed stop, not completion or archive acceptance.

## Task 8 Route A decision and plugin delivery evidence

On 2026-09-01, npm reported `pi-subagents@0.62.0`, integrity `sha512-Zup0siBTtfvI9mE1oraIMW/ahzyxOg/HPQAlHPw6L6rw4qdHK6B91XhJIFrt4oiPeWuauZm/d15n7HkliqXmnw==`, from `github.com/nicobailon/pi-subagents`. The published tarball, package manifest, README, extension API, delegation types, preflight API, public execution normalization, and runner sources were inspected from the registry artifact.

Route A is rejected from conclusive source/API evidence before live role calls. Loading the package as a Pi dependency loads its `index.ts` extension plus generic skills and prompts. Its public extension surfaces intentionally expose generic `subagent` execution, runtime agent registration, caller-selected agent/task/cwd/model/thinking/tool budget, workflow scripts, asynchronous/background runs, steering, follow-up, resume, schedules, missions, and external jobs. The foreground runner also contains retained-session abort recovery that may resume once after provider/transport abort. Importing only delegation types does not provide an execution owner; obtaining execution requires loading the generic extension. Bypassing package exports or extracting its runner would be broad adaptation and duplicate the already-qualified narrower adapter. This satisfies the reviewed automatic-rejection conditions: the admitted dependency cannot provide a restricted one-task execution primitive without loading generic lifecycle behavior, and narrowing it would require disproportionate compatibility machinery. No probe or redesign followed. Lifecycle/fleet/external-run metadata could support future Paseo observation, but is nonblocking and was not adopted.

Route B moved the existing qualified implementation, without semantic rewrite, to `.openspec-kit/pi/package/extensions/index.ts`. The package candidate is `openspec-governance-kit-pi@1.6.0`; `npm pack --json --dry-run` reported four published files, 6,659 packed bytes, and integrity `sha512-2QuuWg67Rea3+DNzkEG2Yd9ORGlpd+Uy2oMB5Nx5EQTYxvCUHVrPZ6kFuof0aYO/7qZfyrHoE+FVytbxMfQFrQ==`. The project handshake is `.openspec-kit/config/pi-isolated-review-protocol.json`. The compatibility preflight reads only allowlisted Pi/package/protocol facts and performs no mutation.

Focused executable tests passed 25/25 across the plugin adapter and Toolkit Sync lifecycle. A disposable user home then ran Pi's native `pi install <local-package-path>` and ordinary no-session Pi from this repository; the installed package registered the narrow tool and returned exactly `Fresh Reader Result: package activation passed`. The disposable home was removed. This proves native package shape and ordinary direct-Pi loading without changing the user's real Pi settings, but it does not substitute for the required pinned npm installation or Paseo-hosted proof.

Execution is blocked before task 8.6's production activation. `openspec-governance-kit-pi@1.6.0` is not yet an authorized/published npm artifact, and OSGK must not install or configure the user's global Pi package automatically. The next required external action is publication through the separately governed release path, followed by the user's explicit `pi install npm:openspec-governance-kit-pi@1.6.0`. Only then can fresh and resumed Paseo-managed sessions prove ordinary installed-package loading. No wrapper or Paseo configuration change is authorized.

## Git-pin distribution correction

The owner selected the canonical OSGK Git release as the plugin source. Earlier npm tarball facts remain historical implementation evidence only and no longer define production identity or a publication blocker. The local-path Pi installation still proves native package loading but must be repeated with an exact canonical Git tag. The correction requires a minimal root Pi manifest, removal of nested npm metadata, Git source/tag/commit/tree preflight truth, and existing release validation rather than npm publication.

## Git-package implementation evidence

After stable correction review at `f4a6af1`, execution added one minimal root Pi manifest that exposes only `.openspec-kit/pi/package/extensions/index.ts`, removed nested npm manifest/lock metadata, and changed protocol/preflight/documentation to canonical source `git:github.com/Domestic0641/openspec-governance-kit@v1.6.0`. A disposable user home installed the repository root through Pi's native local-package path and ordinary no-session Pi returned exactly `Fresh Reader Result: git package shape passed`. Focused adapter and Toolkit Sync tests passed 25/25. This proves the corrected root manifest and extension path without changing real user settings.

Production Git-pin and Paseo proof remains pending because immutable canonical tag `v1.6.0` does not yet exist. The current highest release is `v1.5.0`, which predates this plugin. Existing release governance must review and publish a successor tag before the user can explicitly install the production source and fresh/resumed Paseo sessions can observe it. No npm publication is needed.

## Defective `v1.5.1` publication

Under the owner's exact publication override, annotated tag `v1.5.1` was published and verified with tag object `97c37bbbd85c760ead05cb22ec40a6b67adfff4b`, commit `b3a13c15ebb60530342063ec85233f2bd3867fe4`, and tree `0da13dbd77127c0c6b6972de17fe2d096f67591d`. The tag is immutable and remains available, but its candidate files name `v1.6.0`; it is therefore a known unusable production compatibility release. The owner authorized a consistent superseding `v1.5.2` repair. No prior activation or acceptance evidence is restored by the defective tag.

## `v1.5.2` corrected candidate validation

The corrected candidate consistently names `v1.5.2` in protocol, plugin constant, preflight fallback and expected command, package guidance, and focused tests. No `v1.6.0`, npm package identity, or packed-integrity production claim remains in implementation or tests. The installed generic setup guide intentionally delegates the exact tag command to the release protocol/preflight so future releases do not hard-code stale tags. Focused adapter, Toolkit Sync, release-command, and documentation checks pass; strict OpenSpec validation and `git diff --check` pass. The candidate is eligible for the owner-authorized superseding annotated tag only at its resulting exact checkpoint.

## Published and activated `v1.5.2` Git pin

Annotated tag `v1.5.2` was published and independently verified with tag object `c4268c9c16299d0163b2f9debafcfa4104057ca7`, commit `50d04901b9af6b5432f8eda43bce15e692d6b5d2`, and tree `beeb866f1874349a0b83b972c8916835be1b2817`. The tag is immutable and supersedes defective `v1.5.1` without moving or deleting it.

A disposable user home with existing GitHub and Codex authentication linked but not copied ran `pi install git:github.com/Domestic0641/openspec-governance-kit@v1.5.2`. Pi cloned the canonical repository, detached exactly at `50d0490`, listed the exact pinned Git source, loaded the root package manifest during ordinary no-session Pi startup, and returned exactly `Fresh Reader Result: v1.5.2 git pin passed`. The disposable home was removed. This proves the production Git installation and direct-Pi activation path. Because the canonical repository requires GitHub authentication, missing Git access remains an explicit installation failure condition.

The real user's Pi settings were not changed. Fresh and resumed Paseo proof remains pending the user's explicit installation of the tag into the ordinary user package environment; no custom provider command or host configuration is authorized.

## Ordinary main-agent web correction

During active Execute, the owner established that sanctioned web search/read must be directly available to the ordinary main Pi agent as well as isolated Stage 1. Inspection confirmed the installed `v1.5.2` plugin registers only `osgk_isolated_review`; its `web_search` and `web_read` definitions are created only inside the isolated child. The earlier ordinary lookup used shell and therefore does not prove the required plugin-provided main-agent capability.

Plan Review Stage 2 accepted the gap and the owner approved the exact correction. Prior shell-based ordinary-web evidence, narrow-public-schema claims, package activation proof, pending direct/Paseo proof, completion, and Human Acceptance are superseded. The corrected plan requires separately stateful main-agent and Stage 1 web tools over the same audited hosted-search boundary, with Fresh Reader web-free. Execution implemented the shared hosted-search helper behind three registered plugin tools: ordinary `web_search`, ordinary result-scoped `web_read`, and `osgk_isolated_review`. Main-agent state resets on each `agent_start`; main and Stage 1 use independent citation allowlists and budgets; Fresh Reader remains web-free. Ordinary calls reject unsupported providers/models and unavailable Codex authentication, expose no runtime selectors or direct fetch, and return tool errors without invoking Stage 1's manual-packet lifecycle. Installed-user guidance now explains the three role boundaries.

`node --test tests/pi-isolated-review.test.mjs tests/toolkit-sync.test.mjs tests/governed-review-selection.test.mjs` passed 36 of 36. The focused executable cases cover main-agent registration and current-model binding, cited reads, per-run reset, unsupported model/provider, unavailable authentication, duplicate-tool failure, independent Stage 1 behavior, and Fresh Reader exclusion. `openspec validate --all --strict` passed 21 of 21 and `git diff --check` passed.

Production activation remains blocked on one release-identity decision. The implementation and installed protocol still identify immutable `v1.5.2`, which cannot contain this later correction. The owner selected and authorized immutable annotated tag `v1.5.3`, user-scope Pi package upgrade to that exact Git pin, and movement of the clean end-to-end branch from `v1.5.2` to the published checkpoint. Historical `v1.5.2` evidence remains unchanged. Qualification, publication, canonical verification, installation, and branch movement remain pending execution evidence.

The first contained `v1.5.3` release attempt failed before candidate-tag creation or push. OpenSpec version, accepted specifications, and active changes passed; the fast suite failed 169/170 on pre-existing active-improvement metadata formatting. The owner authorized the exact prerequisite repair; six active packets were normalized without changing values or proposal meaning, and the focused organization test passed 4/4.

The rerun passed OpenSpec version, accepted specifications, active changes, the complete fast tier, the integration tier, and release-delta integrity. Annotated tag `v1.5.3` was published with tag object `18a2383cbe9faa96ed1b59d13077986bf78b2e45`, commit `1f683ee455ed6aecdb15f3d5ffa4b62aa7a7697d`, and tree `3d8ae3dc0796d10382bc9b37b57aed0f380b96e0`. The release command's post-push fresh clone lacked its local credential helper and reported the immutable partial success; no retry or tag movement occurred.

Independent canonical verification cloned and detached the published tag, matched tag/commit/tree, passed the fast suite 170/170, integration suite 41/41, strict OpenSpec 21/21, and `git diff --check`. The user Pi package upgraded explicitly to `git:github.com/Domestic0641/openspec-governance-kit@v1.5.3`; source-worktree compatibility preflight returned `ready`. The clean `close-plan-review-obligation-and-terminal-evidence-gaps` branch/worktree had no unique commits beyond `v1.5.2`, moved exactly to published commit `1f683ee`, remained clean, and returned `ready`. A fresh no-session Pi in that worktree loaded ordinary `web_search`, returned cited public evidence, and produced exact sentinel `MAIN_WEB_OK`. An eligible installed-plugin Stage 1 and resumed-session proof remain pending the end-to-end governed run.

## Owner-confirmed diagnostic and deep-import boundary

The owner confirmed that timeout diagnostics must remain limited to coarse observation of events Pi already emits during normal execution. The correction authorizes no polling, progress instrumentation, transcript capture, partial-output admission, or deeper child-stage tracing. Existing setup-versus-review timeout and elapsed-time reporting remain.

The owner also confirmed that an unavailable or contract-incompatible exact `pi-web-access@0.27.0` private import is a terminal execution stop. No copied/adapted web implementation, vendored replacement, or compatibility shim may compensate for that failure. Focused proof therefore observes fail-closed import failure and existing-event timeout behavior only; it does not add upstream parser/protocol tests or diagnostic machinery.

## Superseding web-ownership and timeout correction basis

The v1.5.3 ordinary-web result remains valid historical evidence for the copied/adapted implementation shipped by that immutable tag. It does not prove a later dependency-backed implementation. Current inspection of exact npm artifact `pi-web-access@0.27.0` reconfirmed integrity `sha512-D/z7ILwbnJeDjzFPC1j3G1OvO+j2vl2H13ByYcH5FLbrJ1yBdbBwTBcl96Bbt2NEqH5vdmoZ/EpbDG8BTF9W7Q==`, shipped `openai-search.ts`, and exported function `searchWithCurrentModelOpenAI(query, options, ctx)`. The package has no `main`, `module`, or `exports` declaration, so this is a private source export rather than a documented stable library API. Pi package documentation states that runtime dependencies are installed automatically and package resources load through the owning package's manifest; this supports, but does not replace, the planned proof that the dependency's broad extension remains inactive.

The failed installed-plugin isolated review began and terminated almost exactly 180 seconds apart, matching the adapter's hard overall deadline. Cleanup evidence found no persistent child session or orphan process. Because the in-memory session was disposed without progress diagnostics, the stage that consumed the interval is unknown. The prior record therefore supports timeout and cleanup, not a claim that web use, model reasoning, or any particular operation caused the failure.

Implementation-dependent current claims are superseded pending correction: local provider/auth/search ownership, package activation with the new dependency graph, direct-Pi web over the upstream route, installed-plugin Stage 1 completion, and deadline adequacy. Reusable evidence includes the narrow facade semantics, main/Stage 1 state separation tests insofar as policy remains unchanged, child isolation and cleanup, provider/model/profile selection, Fresh Reader exclusion, immutable v1.5.3 identity, ordinary discovery, and unrelated OpenSpec/Toolkit/release proof. Minimum renewed evidence is dependency installation without broad resource registration, focused OSGK policy tests, one direct-Pi search/read, one installed-plugin Stage 1 search/read or justified no-web completion, deadline/cancellation cleanup, and the already-pending resumed-session check.

## Dependency-backed implementation and focused proof

On 2026-08-31, registry metadata and the exact npm tarball reconfirmed
`pi-web-access@0.27.0`, integrity
`sha512-D/z7ILwbnJeDjzFPC1j3G1OvO+j2vl2H13ByYcH5FLbrJ1yBdbBwTBcl96Bbt2NEqH5vdmoZ/EpbDG8BTF9W7Q==`, shipped
`openai-search.ts`, and the exported
`searchWithCurrentModelOpenAI(query, options = {}, ctx?)` function. The package
metadata has no `main`, `module`, or `exports` field. The selected Route 2
boundary is therefore the exact `pi-web-access/openai-search.ts` private import.
A public provider/library export remains a nonblocking upstream opportunity;
any package, integrity, path, signature, or behavior change requires reviewed
requalification.

The root OSGK Pi package now declares exact runtime dependency
`pi-web-access: 0.27.0`; its Pi manifest still lists only
`.openspec-kit/pi/package/extensions/index.ts`. The extension imports the
upstream current-model function and no longer contains credential decoding,
endpoint or header construction, hosted fetch, streamed Responses parsing,
source extraction, or provider-owned URL normalization. OSGK retains the
bounded facade, independent main/Stage 1 state and budgets, cited-source
allowlist, provenance warning, role failures, model admission, and web-free
Fresh Reader. Pi's own extension loader successfully loaded the private import.
No dependency extension or broad dependency tool registered.

The overall isolated-review ceiling is now 600,000 ms. Parent cancellation,
60-second web-operation deadlines, the 180-second aggregate web budget, abort,
disposal, and one terminal result remain. Timeout errors expose only setup or
review phase, elapsed milliseconds, and a coarse last-activity category from
normal Pi events. No polling, transcript, partial output, progress protocol, or
deeper child tracing was added.

Focused executable tests passed 16/16. They cover the exact manifest and import,
facade and role separation, main/Stage 1 model binding, state reset and
separation, cited reads, failure consequences, no copied provider fallback,
Fresh Reader exclusion, setup/review timeout observations, cancellation, late
setup disposal, and cleanup. A direct fresh no-session Pi load returned
`PLUGIN_LOAD_OK`. A direct plugin web journey searched and read a cited npm
source and returned `DIRECT_WEB_OK https://www.npmjs.com/package/pi-web-access`.
One isolated Stage 1 child used the dependency-backed web tools, searched and
read a cited source, and returned
`Stage 1 Advisory: STAGE1_WEB_OK https://www.npmjs.com/package/pi-web-access`.
These are local candidate proofs, not a new immutable release or installed
`v1.5.3` claim.

Historical `v1.5.3` evidence remains attributed to its copied/adapted
implementation. Current provider/auth/search ownership, dependency-backed
package activation, corrected-deadline completion, direct-Pi web, and Stage 1
claims are supported only for this local candidate. Task 10.6 and the reopened
8.6–8.8/9.4 claims remain pending the already-required installed-package
fresh/resumed Paseo evidence; no publication or user-package upgrade is
authorized by this Execute run.

The package README writing evaluation checked the instructions in place. It
states the dependency ownership, loaded-resource boundary, policy ownership,
and timeout relationship in the reader's decision order without duplicating
the canonical review procedure. No further Fresh Reader trigger applies to
this bounded package note.

## Owner-authorized successor release decision

After Execute checkpoint `26096c2` proved the dependency-backed candidate
locally, the owner authorized Change Update to select a successor immutable tag
and publication/upgrade sequence. The selected identity is `v1.5.4`, the next
unused patch after immutable `v1.5.3`. This preserves every historical tag and
keeps the existing annotated-tag release channel rather than introducing
another version source.

The authorized sequence is Change Update, Plan Review, Change Execute, and
Change Review. After stable review, Execute may make all current identity
surfaces agree on `v1.5.4`, run complete existing release qualification, create
and push only annotated tag `v1.5.4`, verify tag object/commit/tree/dependencies/
protocol from a fresh canonical checkout, explicitly upgrade the user Pi
package to the exact Git pin, and perform the pending direct and fresh/resumed
Paseo proof. It must stop on dirty state, mismatch, failed qualification,
ambiguous destination, failed canonical verification, partial installation, or
incompatible post-upgrade preflight. No branch push, merge, GitHub Release, npm
publication, force operation, other ref effect, credential/trust/provider/Paseo
configuration mutation, acceptance, or completion is included.

## `v1.5.4` identity implementation and release stop

Every current protocol, plugin constant, compatibility-preflight fallback,
installed-user package instruction, isolated-profile standard, integration
guide, and focused test now names `v1.5.4`. Repository-wide inspection found no
remaining current `v1.5.3` identity outside the change's explicitly historical
records. The exact local and canonical `v1.5.4` tag were absent before work.
Focused Pi adapter tests passed 16/16, including protocol and missing-package
instructions.

The combined focused release check then stopped before release qualification:
`tests/release-command.test.mjs` failed its inventory assertion because existing
`tests/plan-review-preflight-task.test.mjs` is not scheduled by
`scripts/test-inventory.mjs`. This is an unrelated release-evidence dependency,
not a `v1.5.4` identity defect. The reviewed sequence explicitly stops on a
failed qualification and does not authorize repairing unrelated release
inventory. No annotated tag was created or pushed, no user package was
upgraded, and no credential, trust, provider, Paseo, branch, GitHub Release, npm,
or other external state changed.

After the unrelated preflight-task work moved off `main`, the release inventory
test passed 15/15 and execution retried. The disposable qualification clone
passed OpenSpec version, accepted-spec, and active-change checks, then failed
one of 155 fast tests because `pi-web-access/openai-search.ts` was unavailable.
The clean clone had not installed the root package's declared runtime
dependency. No tag was created or pushed.

This failure directly exercises the reviewed requirement to verify dependency
installation. The bounded correction adds one release phase before tests:
`npm install --ignore-scripts --no-package-lock --no-audit --no-fund`. It
installs only the root manifest's exact dependency graph in the disposable
qualification/verification clone, creates no lock, executes no dependency
scripts, and changes no canonical release effect. Release documentation and a
focused release-command assertion record the phase.

## Published `v1.5.4` and completed hosted proof

After checkpoint `58ed647`, the complete release qualification passed OpenSpec
1.8.0 version, strict accepted specifications, strict active changes, exact Pi
runtime dependency installation, the full fast suite, the full integration
suite, and release-delta diff integrity against `v1.5.3`. The first
non-terminal invocation qualified the same candidate but received no terminal
publication answer and created no tag. The terminal invocation repeated every
check, created annotated tag object
`1d37c2a74afaa00917dff0db7a9079d13d8164f0`, and published only
`refs/tags/v1.5.4` at commit
`58ed6476395e1da60b1c905e1cde624e5752691c` and tree
`51948d9de61ba869486954b57b4fba0bc33afe96`. Its built-in post-push clone lacked
the local GitHub credential helper and reported immutable partial success; the
canonical ref comparison nevertheless established the exact published tag.
No branch, GitHub Release, npm package, force operation, or other ref changed.

Independent canonical verification then used a fresh normal clone with the
available credential path, detached exact `v1.5.4`, matched commit and tree,
and repeated the complete release inventory successfully, including dependency
installation, fast tests, integration tests, strict OpenSpec checks, and diff
integrity. The user Pi package was explicitly upgraded to
`git:github.com/Domestic0641/openspec-governance-kit@v1.5.4`; Pi installed the
runtime dependency, `pi list` reported only that exact OSGK Git pin, and the
read-only compatibility preflight returned `ready` for Pi 0.84.4, the exact
plugin source/tag, protocol revision, and qualified cwd. No credentials, trust,
provider settings, or Paseo configuration changed.

An ordinary installed-package Pi run used `web_search` and result-scoped
`web_read` and returned
`INSTALLED_DIRECT_OK https://www.npmjs.com/package/pi-web-access`. A separate
installed-plugin Stage 1 child used the same bounded route and returned
`Stage 1 Advisory: INSTALLED_STAGE1_OK https://www.npmjs.com/package/pi-web-access`.
These replace the local-candidate claims while historical `v1.5.3` evidence
remains attributed to its copied/adapted implementation.

Fresh Paseo-managed Pi agent `c14460df-f611-4b98-a1ed-be405b044717`, provider
`pi`, model `openai-codex/gpt-5.6-sol`, reasoning low, started in the ordinary
repository workspace with no custom provider command or OSGK launch arguments.
It observed installed `web_search`, `web_read`, and `osgk_isolated_review`, ran
one bounded Fresh Reader child, returned `PASEO_FRESH_V154_OK`, and reported no
persistent child or review session. A later message resumed that same Paseo
agent; it returned `PASEO_RESUMED_V154_OK`, confirmed the installed review tool
remained available, and confirmed the prior child/review session did not
persist. Paseo did not suppress ordinary installed packages, so the conditional
host-suppression stop did not trigger. Previously recorded `pi-subagents`
lifecycle metadata remains nonblocking only.

The final documentation writing evaluation checked the package README,
integration guide, profile standard, protocol instructions, and evidence in
place. The current tag, prerequisite, role boundaries, timeout relation,
installation owner, failure behavior, and historical-versus-current evidence
identity are explicit at their points of use without adding a second procedure
owner. Automated Evidence 6 is supported within the stated Pi 0.84.4,
`openai-codex`, `v1.5.4`, and Paseo-hosted conditions. Human Acceptance remains
pending independent Change Review.

## Human Change Review evidence from two end-to-end Pi changes

The owner supplied Pi sessions `01a05cd5-ad78-7259-aa03-50d350966e09` for `close-plan-review-obligation-and-terminal-evidence-gaps` and `01a05cdc-faf4-78f8-ac64-70742d630fa0` for `route-kit-owned-improvements-to-canonical-source`. Both sessions used `openai-codex/gpt-5.6-sol`, completed their governed changes, obtained explicit Human Acceptance, synchronized accepted specifications, archived once, committed clean checkpoints `3c8f00b` and `81de36c`, and returned completion footers. The archived change records preserve their review findings, remediation, validation, acceptance, and limitations.

The first session made one installed-plugin Stage 1 call. It completed in 143.681 seconds and returned a substantive labeled advisory that identified three material delivery defects later corrected before acceptance. The second session made two ordinary web searches, three result-scoped reads, two Stage 1 calls, and three Fresh Reader calls. One ordinary search reached its 60-second operation timeout and returned a bounded tool error; unrelated governed work continued, and a later agent-selected search succeeded without provider fallback. All five isolated calls terminated below the ten-minute ceiling. Their substantive results exposed plan, delivery, and documentation defects that were dispositioned and corrected. No session record shows a broad upstream tool, copied-web fallback, persistent review child, or timeout diagnostic beyond the reviewed coarse boundary.

These observations support installed-plugin activation, ordinary bounded web behavior, cited reading, repeated Stage 1 and Fresh Reader dispatch, useful advisory findings, termination, and complete repository-backed lifecycle work under Pi 0.84.4, `openai-codex`, and installed OSGK `v1.5.4`. They supplement rather than replace the recorded fresh/resumed Paseo proof. They do not independently expose actual child reasoning identity or credential contents.

One final Fresh Reader call returned only `Fresh Reader Result:` and was admitted. Source inspection confirms child-output validation checks the required prefix and maximum size but not non-whitespace content after the label. `PI-CHANGE-S1-004` therefore blocks acceptance readiness until a bounded implementation correction rejects empty labeled payloads. The other session evidence remains valid; neither end-to-end change needs rerun.

Review diagnostics reconfirmed OpenSpec 1.8.0 health, 56/56 task completion, strict change validity, and archive applicability: the modified governed-review delta preserves all 28 accepted scenario identities and contains 45 reviewed scenarios. A focused local adapter test could not run in the source worktree because ignored `node_modules/` and `pi-web-access/openai-search.ts` were absent; this is the already documented prepared-dependency condition, not contradictory implementation evidence. The immutable `v1.5.4` release and both supplied installed-plugin sessions demonstrate successful dependency loading. No dependency installation was performed during this read-only review.

## `PI-CHANGE-S1-004` remediation evidence

The owner approved the exact bounded implementation correction. Child-output admission now requires non-whitespace content after the exact profile label and retains the existing maximum-size check. The shared rule applies to Stage 1 and Fresh Reader without changing their packets, models, reasoning, tools, timeout, cleanup, or result schema.

After preparing the exact declared runtime dependency with `npm install --ignore-scripts --no-package-lock --no-audit --no-fund`, `node --test tests/pi-isolated-review.test.mjs` passed 16/16. The malformed-output case now rejects whitespace-only `Stage 1 Advisory:` and `Fresh Reader Result:` payloads and admits substantive known answers for both profiles. The same suite preserves selector, web-role, provider/authentication, timeout/cancellation, cleanup, dependency, and preflight checks. Strict OpenSpec validation and `git diff --check` pass. Temporary untracked `node_modules/` was removed after testing. The two completed end-to-end changes remain valid and were not rerun.

The originating bounded Change Review inspected the exact production diff and known answers. Requiring non-whitespace after the profile-owned label is the minimum correction and introduces no parser, scoring, content judgment, retry, or profile-specific mechanism. The focused suite covers the affected shared admission boundary and all existing adapter risks; broader release and end-to-end evidence is reused because its code basis and claims are otherwise unchanged. `PI-CHANGE-S1-004` is closed, and the delivery is acceptance-ready again.

## Change Review of `v1.5.4` delivery

Automatic Change Review entered from Execute checkpoint `77c2259`. Coverage is
bounded to the dependency-backed provider ownership, ten-minute timeout,
`v1.5.4` identity/release/installation, and reopened direct/Paseo proof. Stage 1
is context-integrated because child isolation, model/profile selection, Fresh
Reader semantics, plugin architecture, and unchanged policy-facade behavior
retain prior reviewed evidence. Commits between the stable plan and delivery
that remove the separate preflight-task change from `main` are excluded from
this delivery scope; their removal resolved the earlier release-inventory
overlap, and complete canonical release checks protect shared evidence
assumptions.

Stage 1 composed Verify and found all 56 CLI-reported tasks complete. The exact
published tag contains `pi-web-access: 0.27.0`, only the OSGK extension in the Pi
manifest, protocol/plugin identity `v1.5.4`, and the reviewed timeout and facade.
The release tag object, commit, and tree match canonical refs. Fresh canonical
verification passed dependency installation, fast and integration inventories,
strict accepted specs, strict active changes, and diff integrity. The installed
user package and read-only preflight match the same tag and protocol. Direct Pi,
installed Stage 1, fresh Paseo, and resumed Paseo observations support the
portability outcome within Pi 0.84.4, `openai-codex`, OSGK `v1.5.4`, and the
observed host/authentication conditions. No child/review session persisted.
External npm and hosted-search evidence remains support for upstream identity
and operation, separate from local package, tool, cleanup, and host proof.

Archive applicability passes independently. The complete governed-review
`MODIFIED` requirement preserves its accepted scenario set and explicitly adds
the reviewed Pi behavior. The distribution-boundary, runtime-integration, and
Toolkit installation additions have no accepted-name collision; the two
`v1.5.4` successor scenarios state publication success and failure explicitly.
`skip_specs` remains inapplicable. OpenSpec reports 56/56 tasks, complete
artifacts, and strict validity. No new review finding or roadmap effect exists.

**Stage 2 decision:** Delivery is stable and acceptance-ready. Automated
Evidence 1–6 is supported within its recorded conditions; superseded and
historical claims remain explicitly labeled. Human Acceptance 1 asks the owner
to confirm that ordinary Pi entry, bounded web tools, isolated review/Fresh
Reader behavior, fallback, and limitations are understandable and usable.
Human Acceptance 2 asks the owner to confirm that the delivered architecture
remains minimum-sufficient, contains no generic orchestration or skill/tool
selection duplication, and that the exact qualified Pi support boundary is
acceptable. Acceptance is not inferred.

## Human Acceptance

### Human Acceptance 1: Pi compatibility outcome and limitation

**Result: passed.** After the two supplied end-to-end Pi sessions and the reviewed empty-output remediation, the owner explicitly confirmed “both HA pass.” This accepts ordinary Pi entry, bounded main-agent web search/read, isolated Stage 1 and Fresh Reader behavior, fallback, and documented limitations as understandable and usable within the reviewed Pi 0.84.4, `openai-codex`, OSGK `v1.5.4`, and observed host/authentication boundary.

### Human Acceptance 2: Minimum architecture and truthful support claim

**Result: passed.** The same owner confirmation accepts the installed Pi-native plugin, exact pinned upstream dependency/private-import stop, narrow policy facade, no generic orchestration, unchanged OpenSpec source-tool selection, no `.pi/skills` duplication, and exact qualified support boundary as minimum-sufficient. This acceptance grants no completion, archive, roadmap, push, publication, release, or other external authority.

The reviewed delivery is accepted and eligible for Change Complete.

## Completion

**Result: passed.** After the owner instructed “complete,” exact OpenSpec 1.8.0 preflight, Status, Apply, Archive Instructions, strict validation, task progress, delta inventory, acceptance, findings, archive collision, and Git guards passed. All 56 tracked tasks were complete. The reviewed `skip_specs` conclusion remained inapplicable because the change contains four added requirements and one modified requirement across four accepted capabilities.

`openspec archive qualify-pi-harness-compatibility --json --yes` ran exactly once and returned structured success. It synchronized four added requirements and one modified requirement into `distribution-boundary`, `governed-review`, `openspec-runtime-integration`, and `toolkit-installation`, then moved the change to `openspec/changes/archive/2026-09-01-qualify-pi-harness-compatibility/`. No requirement was removed or renamed, and no warning was reported. Post-archive inspection confirmed the active path is absent, the archive exists, and all 19 remaining OpenSpec items pass strict validation.

The archive contains one same-directory `design.md` link to `proposal.md`, which remains valid, and one external GitHub source link, which requires no rewrite. No roadmap effect applies because the accepted change is standalone. OpenSpec's synchronized files carried one extra blank EOF line each; completion removed only those four validation-only blank lines, after which `git diff --check` passed. No implementation, roadmap, push, publication, release, installation, or successor action was performed.
