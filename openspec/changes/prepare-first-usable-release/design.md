## Context

See `proposal.md` for motivation and the eight delta specifications for the
behavior contract. The current product already has accepted installation,
recognized-current upgrade, governed lifecycle, proportional review, package
construction, distribution inventory, and OpenSpec 1.8 admission behavior.
This change must harden those surfaces into one release candidate without
replacing their architecture or repeating evidence whose assumptions remain
valid.

Current constraints that shape the approach:

- `.openspec-kit/` and `.agents/skills/osgk-*/` are the complete distributable
  source boundary. Project maintenance records, including `roadmaps/`, remain
  outside it.
- `.openspec-kit/bin/pack-osgk.mjs` already builds a local package that binds a
  clean source commit/tree and package version to a verified Git bundle.
- the packaged launcher and Toolkit Sync engine currently pass
  `add-toolkit-upgrade` to existing-change OpenSpec preflight. That change is
  now archived, so a release package built from current `HEAD` fails four
  bootstrap tests with `runtime-preflight-failed`.
- the active roadmap-review record contains closed history and current working
  context in one file. Git preserves history, but it is not a sufficient
  direct locator for ordinary readers.
- item 11 fixes package version `0.3.0`; V0.1 is the product-state label, not a
  second package identity. Tagging or publishing is a later effect.

## Goals / Non-Goals

**Goals:**

- add one shared doctrine and thin workflow-specific decisions rather than
  duplicate sufficiency checklists;
- add roadmap-fit, operation-boundary, improvement-reporting, history, and
  release-readiness behavior by composing the accepted lifecycle;
- make the package bootstrap independent of any active maintenance change;
- produce an execution plan with stable automated-evidence and human-
  acceptance labels; and
- leave one green, clean, commit-bound `0.3.0` candidate that can later be
  accepted and separately released.

**Non-Goals:**

- no new lifecycle phase, controller, plugin framework, database, retrieval or
  compaction engine, numerical scope/review budget, release automation, or
  custom skill beyond the one thin improvement-capture entry point required
  for agent discoverability;
- no telemetry, automatic issue creation, self-modification, automatic
  backlog/roadmap promotion, registry publication, tag, push, or deployment;
- no generalized migration, damaged-install recovery, or review-record
  reorganization outside roadmap-review history; and
- no repetition of accepted Finance installation or upgrade proof unless this
  delivery changes a supporting claim or assumption.

## Decisions

### 1. One doctrine, three distinct checks

The canonical minimum-sufficiency doctrine will live in the existing
`.openspec-kit/standards/change-boundaries.md`. Roadmap Develop will minimize
the sequence against the objective; Change Initiate will minimize the outcome
against its roadmap or standalone parent and the plan against that outcome;
Plan Review will independently challenge both with credible simpler
alternatives. Governance, the relevant skills, and human guidance will link to
that owner and state only their phase-specific decision.

This avoids two rejected alternatives: copying one large checklist into every
workflow, and introducing a separate scope-analysis artifact or skill. Both
would create divergence and ceremony without a distinct product outcome.

### 2. Roadmap fit is an initiation admission decision

Change Initiate will inspect active roadmap objective, next usable state,
items, order, dependencies, boundaries, and overlap before a standalone first
plan is created. A covered or contributing outcome uses the roadmap route. A
legitimate standalone route remains available only after a compact disclosure
of relationship, sequencing, dependency, overlap, divergence, and missing
roadmap effects followed by an explicit owner decision.

Roadmap Develop remains the owner of strategic corrections. Initiation will
not edit a roadmap to manufacture fit, and no roadmap will be required when
none applies. A repository-wide mandatory-roadmap rule was rejected because it
would turn the preference into a lifecycle lock and erase legitimate
change-driven work.

### 2A. The phase that causes an unambiguous lifecycle transition owns it

Roadmap-linked Change Initiate already owns the mechanical transition from a
Ready item to an Active item whose canonical next action is Change Execute.
Completed Change Execute will symmetrically keep that selected item Active and
advance only its canonical next-action pointer to Change Review in the same
delivery checkpoint. Neither transition requires a separate Roadmap Develop
invocation because it records the direct, predetermined consequence of the
phase rather than changing roadmap strategy.

Standalone changes receive no roadmap effect. If the selected item, required
status, next action, sequencing, or consequence is ambiguous or would change
strategy, the workflow stops the mechanical update and routes the question to
Roadmap Develop. Change Complete remains the owner of accepted completion and
successor selection. A universal roadmap updater was rejected because it would
separate causation from evidence and could mutate unrelated roadmap meaning.

### 3. Review hardening extends, but does not redesign, shared review

The accepted shared review contract already owns complete-pass inspection,
one consolidated return, and the bounded follow-up rule. This change preserves
those behaviors as regression claims rather than restating them normatively.
Its shared-review addition is only an explicit disposition for useful
nonblocking opportunities and the rule that a finding cannot promote itself
into implementation, change, roadmap, or external scope. Plan Review separately
adds the credible simpler-alternative challenge.

The proportional Preflight/Stage 1/Stage 2 architecture, isolated-review
selection, effectively-new rule, correction-cycle limit, and acceptance
ownership remain unchanged. A new review subsystem or recursive reviewer was
rejected because current architecture already owns the required behavior.

### 4. OPERATE is a classification, not a phase

Governance and installed-user guidance will distinguish ordinary use of an
accepted project capability from work that changes source, architecture,
governed behavior, defining configuration, specifications, workflows,
governing policy, or deployment contracts. The former remains under its
project-owned operational contract; the latter enters BUILD/CHANGE
qualification.

The classification grants no operational authority and adds no operation
phase, skill, checkpoint, or state. That preserves consumer-project ownership
and prevents ordinary API calls, notifications, data changes, or output from
being misclassified as kit development.

### 5. Improvement reporting uses a thin skill over one guide and template

The smallest reliable product surface is a new distributed
`.agents/skills/osgk-improvement-capture/SKILL.md` entry point backed by one
canonical reusable guide and packet template under `.openspec-kit/docs/`. The
skill owns trigger, qualification, minimal read-only evidence gathering,
ownership classification, sanitization, evidence-versus-finding separation,
stop behavior, and the final handoff. The guide and template own the packet
fields and reusable human-readable rules; the skill links to them and does not
copy their complete content.

The returned packet will identify the official Governance Kit maintenance
repository as `Domestic0641/openspec-governance-kit` and include its proposed
issue title and body, supported labels only when known, limitations, and two
possible next routes: manual copy, or a separately invoked compatible GitHub
integration. Preparation will stop before either route writes a file or issue,
and it will never assume credentials, connector availability, or external
authority. Any later issue submission is a new qualified owner action over the
exact previewed destination and content.

Guide-only preparation was rejected because the primary operator is an agent:
without a skill trigger, an ordinary improvement-capture request does not
reliably discover the guide or apply its privacy and authority stops. A skill
that directly creates issues was also rejected because it would couple the kit
to one integration and merge preparation authority with an external write.

### 6. Archive closed roadmap-review episodes with a direct index

Closed episodes in `roadmaps/openspec-governance-kit-v1-review.md` will be
moved without semantic rewriting into logically named files below
`roadmaps/reviews/archive/`. A small `roadmaps/reviews/README.md` will index
the objective, episode titles, immutable checkpoints, and paths. The active
review file will retain its purpose, current target-specific baseline, current
episode, and direct archive/index links.

The move will use heading/checkpoint boundaries and a focused preservation
check comparing the extracted text and episode inventory. The current migration
will also add the smallest Roadmap Develop close/archive procedure and focused
future-episode proof so later closed roadmap-review episodes follow the same
bounded rule. This is not a database or a generalized policy for other
lifecycle records.

### 7. Packaged runtime qualification uses read-only bootstrap admission

Toolkit Sync needs to prove the installed source's exact OpenSpec runtime,
Doctor, root, schema, and templates; it does not need an active maintenance
change. Its source assessment will therefore invoke bootstrap admission with
one reserved, validated, absent probe name and `spec-driven`, without creating
that change. Source validation will guarantee the probe name is absent.

Using another real active change was rejected because every completed change
is archived before release and would recreate the defect. Adding a runtime-
only preflight mode was also rejected because bootstrap admission already
provides the required read-only contract and is accepted behavior.

### 8. Release readiness is a testable gate over existing package mechanics

The implementation will add `docs/release-readiness.md` for source maintainers
with exact composed commands, plus focused deterministic assertions in the
directly affected existing tests or a clearly named focused test fixture. It
will not add a production release-orchestration script. The documented gate
composes strict accepted-spec and supported-active-change validation; the
source suite; documentation, link, and distribution checks; package build and
tarball verification; clean disposable installation; deterministic routing and
operation fixtures; and sanitized report preparation. Package and
documentation identities must agree on `@domestic0641/osgk` `0.3.0`, and the
package manifest must bind the exact clean commit/tree.

The executable identity sequence is:

1. Change Execute implements source, documentation, and tests and records all
   checks that can run before packaging.
2. Under the Change Execute Operations contract it creates a clean immutable
   `execute:` source-ready checkpoint.
3. Package construction and deterministic candidate tests bind their evidence
   to that checkpoint. This dependency makes the source-ready commit unsafe to
   amend.
4. Remaining evidence and review-record writes use one explicitly linked
   consolidated `execute:` successor under the Operations unsafe-to-amend
   exception; they never relabel the already built package.
5. The eventual accepted/taggable commit exists only after independent Change
   Review and explicit acceptance. Any separately authorized release action
   must rebuild and revalidate the package from that final accepted commit; the
   tested source-ready package is not automatically taggable or publishable.
6. A failed candidate is replaced by corrected source, a new source-ready
   checkpoint, and a newly built package. Stale package evidence is discarded
   and never credited to the replacement.

Evidence will be recorded in this change's later `evidence.md` during
execution/review. The gate will not tag or publish. A general release pipeline
was rejected because the roadmap requires one source candidate, not release
automation.

### 9. Put phase-specific rules where their decision occurs

BUILD/CHANGE versus OPERATE classification will precede Governance Kit mode
and lifecycle-owner selection, and OPERATE will exit to the project-owned
contract without entering the development route. Change Initiate will resolve
the applicable roadmap and selected item—or an informed standalone route—
before its authority declaration. Multiple active roadmaps are possible as
independent objectives; if more than one materially applies and one exact
relationship cannot be established, Initiate stops for roadmap/owner
resolution.

Plan Review's parent-to-outcome and outcome-to-plan challenge will be one
explicit Stage 1 inspection check. Roadmap objective-to-sequence sufficiency
will sit in the authoring step that settles the sequence, and roadmap-review
episode archival will occur only at review close. Stage 2 will retain the rule
that findings cannot self-promote, explain that deferral creates no active
scope, and reserve preservation for a separately authorized route; duplicate
recursive-review wording will remain only with convergence ownership.

Execute will choose the minimum sufficient implementation that fully satisfies
the stable plan. This is not authority to omit reviewed tasks or reassess the
parent/outcome/plan decisions. Change Review's existing complexity, redundancy,
maintainability, intent, and direct-effect checks verify the delivered result.

### 10. Layer Phase 1 documentation around owner tasks

The installed README will be the human product front door: purpose,
installation, primary owner actions, automatic/correction transitions, stops,
acceptance, and links to reference owners. Getting Started will retain the
three supported install/upgrade journeys, prerequisites, verification,
approval meaning, results, next action, and concise failure links; maintainer
packaging moves to `docs/release-readiness.md` and detailed cleanup/topology
mechanics stay in focused installation/upgrade references.

Durable guidance will use structural `osgk-*` inventory language rather than
manual counts. The OpenSpec integration guide will describe current projection
behavior and omit historical C01/C02 results; reusable planning guidance will
omit retired-change status. Tests will prove owner-needed facts and derive
inventory from the distribution contract instead of pinning incidental prose.

For improvement reporting, the human guide owns only trigger, result,
privacy/no-write boundary, and next authorization; the skill owns qualification
and procedure; the template owns packet shape. The skill distinguishes
Governance Kit-owned from project-owned observations. Unresolved evidence stops
for the minimum safe investigation. Project-owned learning remains with the
project's current owner and is never automatically promoted to future ideas,
roadmap scope, or a change.

## Documentation Plan

### Shared minimum sufficiency and roadmap-fit admission

- **Scope element:** Canonical doctrine plus Roadmap Develop, Change Initiate,
  and Plan Review decisions, including informed standalone bypass.
- **Audience and lasting need:** Installed agents and project owners need one
  predictable way to minimize strategy, outcomes, and plans and understand
  when standalone treatment is legitimate.
- **Document and location:** UPDATE
  `.openspec-kit/standards/change-boundaries.md`, directly affected standards,
  `.agents/skills/osgk-roadmap-develop/SKILL.md`,
  `.agents/skills/osgk-change-initiate/SKILL.md`,
  `.agents/skills/osgk-plan-review/SKILL.md`, `.openspec-kit/GOVERNANCE.md`,
  and the managed agent template only where routing changes.
- **References to update:** `.openspec-kit/README.md`, relevant installed-user
  lifecycle guidance, accepted specifications after completion, and focused
  behavior fixtures.
- **Proof:** Automated Evidence 2, Automated Evidence 3, Human Acceptance 1,
  and Documentation Fresh-Reader Check 1.

### Review pass, consolidated return, and nonblocking learning

- **Scope element:** Explicit complete-pass and non-promoting finding handling
  while preserving existing review architecture.
- **Audience and lasting need:** Installed review agents and owners need to
  receive a complete proportional review and understand why later ideas do not
  enlarge current scope automatically.
- **Document and location:** UPDATE
  `.openspec-kit/standards/review-and-response.md` and only the directly
  affected review/Plan Review workflow and human orientation surfaces.
- **References to update:** Review behavior tests and accepted specs after
  completion.
- **Proof:** Automated Evidence 3, Human Acceptance 1, and Documentation
  Fresh-Reader Check 1.

### BUILD/CHANGE versus OPERATE

- **Scope element:** Ordinary accepted project operation boundary.
- **Audience and lasting need:** Project owners and agents need to use accepted
  capabilities without accidental kit-development ceremony while preserving
  operational authority and safety.
- **Document and location:** UPDATE `.openspec-kit/GOVERNANCE.md`, the managed
  agent template, `.openspec-kit/README.md`, and one focused reusable guide or
  existing relevant section.
- **References to update:** Source README/index only if the new installed-user
  starting point would otherwise be undiscoverable.
- **Proof:** Automated Evidence 4, Human Acceptance 2, and Documentation
  Fresh-Reader Check 1.

### Improvement reporting

- **Scope element:** Ownership classification, sanitization, issue-ready
  structure, agent discoverability, exact maintenance handoff, and no-effect
  boundary.
- **Audience and lasting need:** Installed project owners and agents need to
  preserve evidence-backed product learning safely after real use.
- **Document and location:** ADD
  `.agents/skills/osgk-improvement-capture/SKILL.md`,
  `.openspec-kit/docs/improvement-reporting.md`, and the canonical packet
  template at `.openspec-kit/docs/templates/improvement-report.md`; UPDATE
  `.openspec-kit/README.md` and `docs/README.md` to expose the human and agent
  routes.
- **References to update:** Distribution/link tests and any getting-started or
  troubleshooting surface that claims the supported learning loop, plus the
  exact `Domestic0641/openspec-governance-kit` maintenance-repository link used
  by the handoff.
- **Proof:** Automated Evidence 5, Human Acceptance 3, and Documentation
  Fresh-Reader Check 1.

### Roadmap-review history

- **Scope element:** Closed review episodes move out of default working context
  while retaining direct durable location and baselines.
- **Audience and lasting need:** Source maintainers and roadmap reviewers need
  current context by default and exact historical reconstruction on demand.
- **Document and location:** ADD `roadmaps/reviews/README.md` and episode files
  under `roadmaps/reviews/archive/`; UPDATE
  `roadmaps/openspec-governance-kit-v1-review.md`, `docs/README.md`,
  `.agents/skills/osgk-roadmap-develop/SKILL.md`, and the owning roadmap-review
  procedure or standard with the thin future close/archive rule.
- **References to update:** Canonical roadmap/support links only if a moved
  episode is directly named there; strategy meaning and item state remain
  unchanged.
- **Proof:** Automated Evidence 6, Human Acceptance 4, and Documentation
  Fresh-Reader Check 1.

### Package bootstrap, distribution, and release candidate

- **Scope element:** Read-only runtime probe, green release gate, package and
  source identity, distribution inventory, and candidate-use commands.
- **Audience and lasting need:** Source maintainers need repeatable candidate
  preparation; installed owners need accurate package and getting-started
  identity.
- **Document and location:** UPDATE `.openspec-kit/bin/toolkit-sync.mjs`,
  `.openspec-kit/bin/osgk.mjs` only if its call contract changes,
  `.openspec-kit/distribution.txt`, `.openspec-kit/package/package.json`,
  relevant `.openspec-kit/config/` release inputs, `.openspec-kit/README.md`,
  `.openspec-kit/docs/getting-started.md`, root `README.md`, and source docs;
  ADD `docs/release-readiness.md`; ADD or UPDATE focused deterministic tests
  without adding a production release-orchestration script.
- **References to update:** Packaging/bootstrap/distribution tests, link
  indexes, and accepted specs after completion.
- **Proof:** Automated Evidence 1, Automated Evidence 7, Automated Evidence 8,
  Automated Evidence 9, Human Acceptance 5, and Documentation Fresh-Reader
  Check 1.

The complete evidence and acceptance contract, including timing, stable
inputs, limitations, safe alternatives, and the deterministic-versus-human
boundary, is owned by `proposal.md`. This design only maps implementation
surfaces to those stable labels.

## Risks / Trade-offs

- **[One launch change touches several contracts]** → Keep one canonical
  doctrine, use thin phase-specific edits, group tasks by independently
  testable behavior, and have Plan Review challenge one-execution feasibility.
- **[Minimum sufficiency could become a vague slogan]** → Tie each phase to an
  exact parent/child decision and behavioral fixtures, while explicitly
  retaining dependency closure and safe proof.
- **[Roadmap preference could become a mandatory lock]** → Preserve the
  no-applicable-roadmap route and require a specific informed bypass rather
  than a blanket prohibition.
- **[History movement could lose review meaning]** → Extract at episode
  boundaries, index immutable checkpoints, compare normalized moved text, and
  retain the current target-specific baseline in the active record.
- **[A reserved bootstrap probe could collide]** → Validate its absence in the
  release source and fail closed with a named diagnostic; never scaffold it.
- **[Release validation could drift into automation]** → Keep it as composed
  checks and evidence generation only; exclude tag, push, registry, release,
  and deployment actions.
- **[Repeated Finance proof adds cost or external risk]** → Map changed claims
  to accepted evidence first and repeat only invalidated proof.
- **[A capture skill could duplicate documentation or imply upload authority]**
  → Keep packet and sanitization rules canonical in the guide/template; make
  the skill a thin routing and handoff layer that stops before every external
  write.

## Migration Plan

1. Add behavior and documentation changes with focused fixtures while keeping
   accepted installation, upgrade, and review contracts intact.
2. Extract closed roadmap-review episodes and validate content/index
   preservation in the same delivery checkpoint.
3. Replace active-change package preflight with the read-only reserved
   bootstrap probe and rerun the previously failing bootstrap suite.
4. Reconcile distribution, package, documentation, and version surfaces; run
   the complete green baseline.
5. Create the clean immutable `execute:` source-ready checkpoint, build and
   verify its package, run deterministic disposable proof, and record remaining
   evidence in one linked consolidated `execute:` successor.
6. After independent Change Review, present Human Acceptance against the exact
   reviewed delivery identity. Only explicit owner acceptance can produce the
   later accepted/taggable identity, and any separately authorized release
   action must rebuild and revalidate from it.

Before acceptance, ordinary Git reversion of the execution checkpoint restores
the earlier source and record layout. No consumer migration, remote mutation,
tag, or published artifact exists to roll back. If package or scenario evidence
fails after the source-ready checkpoint, correct the source through the
governed change, create a replacement source-ready checkpoint, and rebuild;
discard stale package evidence. Evidence and review commits do not retroactively
change the package-bound identity.
