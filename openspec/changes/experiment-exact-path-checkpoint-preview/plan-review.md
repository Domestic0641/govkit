# Plan Review

## Review frame

- **Target:** `experiment-exact-path-checkpoint-preview`
- **Immutable plan checkpoint reviewed:** `a52730f`
- **Plan baseline:** new standalone change; no prior stable plan
- **Changed capability:** eight `ADDED` requirements for
  `exact-path-checkpoint-preview`; no accepted-spec counterpart and no
  `skip_specs` marker
- **Preflight:** new, Focused, isolated Stage 1 required
- **Producer:** `gpt-5.6-sol` at high reasoning, resolved from the current Codex
  configuration after supplying `/home/ubuntu/.codex` explicitly
- **Selected and requested Stage 1 reviewer:** `gpt-5.6-sol` at xhigh reasoning
- **Actual reviewer runtime:** not exposed by the reviewer interface
- **Validation supplied to Stage 1:** OpenSpec 1.8.0 status complete, strict
  validation passed, eight focused tests passed, and `git diff --check` passed

## Stage 1 findings and Stage 2 dispositions

### PR-1 — Terminal removal left accepted deltas possible

- **Severity:** Critical
- **Finding:** The failed, inconclusive, or owner-rejected path removed the
  implementation but left eight `ADDED` delta requirements available for
  archive. It also removed focused tests before preserving the evidence needed
  to establish why removal was required.
- **Stage 2 disposition:** Accept as a plan correction. Collect and preserve
  focused evidence before deletion. After deletion, prove implementation and
  permanent-surface absence. Then route through Change Update to withdraw the
  delta, set `skip_specs: true`, and return through Plan Review and Change
  Review before acceptance or archive.
- **Affected surfaces:** proposal acceptance plan, retention requirement,
  migration/removal design, terminal tasks, evidence, review route, and archive
  applicability.

### PR-2 — Git observation was not structurally contained

- **Severity:** High
- **Finding:** `GIT_OPTIONAL_LOCKS=0` and a command allowlist did not exclude
  FSMonitor callbacks, hooks/config includes, lazy fetch, external filters and
  attributes, replacement objects, grafts, alternates, or partial-clone
  behavior.
- **Stage 2 disposition:** Accept as a plan correction. Inherit no `GIT_*`
  variables, force a contained Git environment, reject repository-local
  callback and partial-clone configuration, replacement refs, grafts, and
  alternates, and add hostile-configuration fixtures that must fail before the
  preview observations run.
- **Affected surfaces:** command design, read-only requirement, tests,
  failure/recovery behavior, security and external-effect evidence.

### PR-3 — The retention gate could reward wrapper compression

- **Severity:** High
- **Finding:** One agent call could hide more Git subprocess work while elapsed
  time, residual work, and maintenance cost regressed. Six matched scenarios
  and twelve calls support only a bounded feasibility result, not automatic
  retention or a general efficiency claim.
- **Stage 2 disposition:** Accept as a plan correction. Seal condition-neutral
  facts and scoring before implementation, balance condition order, score
  blindly and deterministically, require correctness and safety first, prevent
  a tool-call-only pass when elapsed time, internal Git work, residual work, or
  maintenance materially regresses, and leave final retention to explicit
  owner acceptance after Change Review.
- **Affected surfaces:** experimental protocol, retention requirement, tasks,
  evidence, Human Acceptance, limitations, and terminal route.

### PR-4 — Result-state boundaries were ambiguous

- **Severity:** Medium
- **Finding:** Several malformed, unavailable, contradictory, and caller-owned
  states could be labeled inconsistently.
- **Stage 2 disposition:** Accept as a plan correction. Freeze the closed table:
  malformed or absent required input is `failure`; an explicit acceptable
  caller-owned unknown is `unresolved`; supplied/observed contradiction or
  drift is `conflict`; and `preview` is available only when caller-state
  vocabulary is acceptable and observations agree. Every preview remains
  unverified and non-authorizing.
- **Affected surfaces:** request/result contract, requirements, tests, parser,
  oracle, and acceptance evidence.

### PR-5 — A create-only experiment is the credible simpler alternative

- **Severity:** Medium
- **Finding:** Amend previewing adds publication/dependency qualification that
  is outside the mechanical question. Create-only plus mechanical stops tests
  the core efficiency hypothesis with less risk and less supplied context.
- **Stage 2 disposition:** Pending owner decision, then accepted. The owner
  stated exactly: **“Create only is approved.”** The correction removes amend,
  publication-safety inputs, amend scenarios, and amend acceptance claims while
  preserving create previews, mechanical stops, the direct comparison, the
  predecessor dependency, and all non-authority and permanent-surface limits.
- **Affected surfaces:** all planning artifacts and evaluation fixtures. No
  implementation, roadmap, distribution, or permanent-documentation effect is
  authorized.

## Consolidated correction packet

- **Classification:** same-outcome complete-plan correction
- **Authority:** automatic Plan Review Stage 2 route plus the owner's exact
  create-only confirmation
- **Changed protected meaning:** support and evaluate only new checkpoint
  creation; add structural Git containment, a closed result-state table,
  neutral balanced scoring, an owner retention decision, and a complete
  removal/delta-withdrawal route
- **Preserved protected meaning:** one small read-only exact-path mechanical
  preview; no Git mutation or governance decision; direct instruction-versus-
  command comparison; standalone status; predecessor acceptance dependency;
  no permanent kit-facing retrospective, documentation, instruction,
  distribution, or discovery surface
- **Authorized paths:** this record plus existing `proposal.md`, `design.md`,
  `tasks.md`, and `specs/exact-path-checkpoint-preview/spec.md`
- **Validation dependencies:** OpenSpec 1.8.0 preflight, status, delta inventory,
  direct accepted-spec counterpart check, strict validation, focused plan
  checks, forbidden-surface inspection, and `git diff --check`
- **Route:** Change Update, then bounded Plan Review. No execution authority is
  granted. Change Execute remains blocked until the predecessor terminal
  removal receives explicit owner acceptance and lifecycle resolution.

## Update return and bounded review

### Change Update return

- **Run base and prior checkpoint:** the immutable parent of `a52730f`; prior
  plan checkpoint `a52730f`
- **Implemented findings:** PR-1 through PR-5
- **Changed paths:** `proposal.md`, `design.md`, `tasks.md`,
  `specs/exact-path-checkpoint-preview/spec.md`, and this review record
- **Requirements classification:** changed from eight to nine `ADDED`
  requirements because terminal delta withdrawal is now an explicit
  requirement; there remains no accepted-spec counterpart and `skip_specs`
  remains absent while retained behavior is still proposed
- **Invalidated claims:** create-or-amend support; caller-supplied publication
  qualification; the original result-state ambiguity; automatic threshold
  retention; and implementation removal without delta withdrawal
- **Preserved claims:** standalone status, predecessor acceptance dependency,
  read-only exact-path preview, non-authority boundary, direct comparison,
  no permanent documentation or distribution, and no implementation authority
- **Proof and acceptance effects:** hostile Git conditions and closed result
  transitions become required proof; comparison facts and scoring are neutral
  and balanced; the feasibility gate cannot pass through wrapper compression;
  retention remains pending explicit owner acceptance after Change Review
- **Failure and recovery effects:** focused evidence precedes deletion;
  executable absence follows deletion; Change Update removes deltas and adds
  `skip_specs: true`; Plan Review and Change Review repeat before acceptance or
  archive
- **Limitations:** the twelve-call result remains a bounded local feasibility
  test; contained Git rejection deliberately excludes repositories whose local
  configuration or topology could invoke callbacks or retrieve objects

### Bounded Plan Review result

- **Review checkpoint:** `210239f`, the Change Update return on the same
  dependency-free unpublished planning run
- **Scope and Stage 1:** Focused bounded recheck of PR-1 through PR-5 and their
  directly affected claims; context-integrated review was sufficient because
  the isolated Stage 1 concern set and correction packet were fixed. No new
  isolated reviewer was dispatched.
- **Archive applicability:** OpenSpec 1.8.0 reports nine `ADDED` requirements
  for a capability with no accepted-spec counterpart. The complete scenario
  inventory was inspected directly; no `MODIFIED`, `REMOVED`, or `RENAMED`
  counterpart can be omitted. `skip_specs` correctly remains absent for the
  retained-result plan. The terminal-removal branch now requires a later
  Change Update to remove this delta and add `skip_specs: true` before archive.
- **Finding resolution:** PR-1 through PR-5 are resolved. Create-only is
  coherent across proposal, design, tasks, and specification; Git containment
  is structural and testable; the result-state table is closed; the comparison
  is neutral, balanced, and resistant to wrapper-only compression; and final
  retention remains an owner decision after Change Review.
- **Validation:** existing-change preflight ready with OpenSpec 1.8.0 and a
  healthy Doctor result; planning status complete; strict change validation
  passed; the accepted-spec counterpart is absent; the applicable three-test
  planning-evidence suite passed; forbidden permanent-surface search found no
  reference; and `git diff --check` passed.
- **New findings:** None.
- **Stage 2 decision:** The corrected plan is stable and Plan Review passes.
  This does not authorize implementation, retention, acceptance, completion,
  archive, push, publication, or any roadmap effect.
- **Remaining gate:** Change Execute must stop until the predecessor terminal
  removal has explicit owner acceptance and completed or otherwise resolved
  lifecycle status. Execution then requires a separate qualified invocation.
