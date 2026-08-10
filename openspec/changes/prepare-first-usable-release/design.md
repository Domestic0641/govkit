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

- no new lifecycle phase, custom skill, controller, plugin framework,
  database, retrieval or compaction engine, numerical scope/review budget, or
  release automation;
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

### 3. Review hardening extends, but does not redesign, shared review

The shared review standard and the existing `osgk-plan-review` and presiding
review procedures will make three behaviors explicit: Stage 1 completes its
material pass, Stage 2 returns one consolidated disposition/correction batch,
and bounded recheck opens the already permitted follow-up cycle only for a
genuinely introduced or previously unobservable blocker. Plan Review adds the
simpler-alternative challenge. Useful nonblocking opportunities receive a
disposition and optional authorized future route but create no active scope.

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

### 5. Improvement reporting is a document-and-template route

The smallest sufficient product surface is a reusable guide under
`.openspec-kit/docs/` with a copyable report structure, linked from the kit
README and source documentation index. It will classify likely ownership,
sanitize evidence, state limitations, and produce issue-ready Markdown. It
will stop before any issue, telemetry, repository write outside the user's
chosen report destination, or lifecycle promotion.

A new `osgk-*` skill and GitHub integration were rejected: the route is
deliberately preparation-only, can be followed from existing documentation,
and does not need a new authority-bearing workflow.

### 6. Archive closed roadmap-review episodes with a direct index

Closed episodes in `roadmaps/openspec-governance-kit-v1-review.md` will be
moved without semantic rewriting into logically named files below
`roadmaps/reviews/archive/`. A small `roadmaps/reviews/README.md` will index
the objective, episode titles, immutable checkpoints, and paths. The active
review file will retain its purpose, current target-specific baseline, current
episode, and direct archive/index links.

The move will use heading/checkpoint boundaries and a focused preservation
check comparing the extracted text and episode inventory. This is a one-time
project-owned record migration, not a database or a generalized policy for
other lifecycle records.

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

The implementation will add a focused source check that composes, rather than
replaces, existing commands: strict accepted-spec and supported-active-change
validation; source test suite; documentation/link/distribution checks;
package build and tarball verification; clean disposable installation; the
roadmap's bounded governance scenario; ordinary accepted operation; and
sanitized report preparation. Package and documentation identities must agree
on `@domestic0641/osgk` `0.3.0`, and the package manifest must bind the exact
clean commit/tree.

Evidence will be recorded in this change's later `evidence.md` during
execution/review. The gate will not tag or publish. A general release pipeline
was rejected because the roadmap requires one source candidate, not release
automation.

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
- **Proof:** `AE-02`, `AE-03`, `HA-01`.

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
- **Proof:** `AE-03`, `HA-01`.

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
- **Proof:** `AE-04`, `HA-02`.

### Improvement reporting

- **Scope element:** Ownership classification, sanitization, issue-ready
  structure, and no-effect boundary.
- **Audience and lasting need:** Installed project owners and agents need to
  preserve evidence-backed product learning safely after real use.
- **Document and location:** ADD
  `.openspec-kit/docs/improvement-reporting.md`; UPDATE `.openspec-kit/README.md`
  and `docs/README.md` to expose it.
- **References to update:** Distribution/link tests and any getting-started or
  troubleshooting surface that claims the supported learning loop.
- **Proof:** `AE-05`, `HA-03`.

### Roadmap-review history

- **Scope element:** Closed review episodes move out of default working context
  while retaining direct durable location and baselines.
- **Audience and lasting need:** Source maintainers and roadmap reviewers need
  current context by default and exact historical reconstruction on demand.
- **Document and location:** ADD `roadmaps/reviews/README.md` and episode files
  under `roadmaps/reviews/archive/`; UPDATE
  `roadmaps/openspec-governance-kit-v1-review.md` and `docs/README.md`.
- **References to update:** Canonical roadmap/support links only if a moved
  episode is directly named there; strategy meaning and item state remain
  unchanged.
- **Proof:** `AE-06`, `HA-04`.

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
  ADD or UPDATE focused tests and a source-maintainer release-validation guide
  only if existing orientation cannot hold the exact commands clearly.
- **References to update:** Packaging/bootstrap/distribution tests, link
  indexes, and accepted specs after completion.
- **Proof:** `AE-01`, `AE-07`, `AE-08`, `AE-09`, `HA-05`.

## Evidence and Acceptance Plan

### Automated Evidence

- **AE-01 — Strict OpenSpec baseline:** At delivery completion, record
  OpenSpec 1.8.0 and run strict validation for every accepted specification and
  supported active change. Expected: all pass; no obsolete
  `strengthen-project-exploration` target exists.
- **AE-02 — Doctrine and admission structure:** Focused structural and
  behavioral tests prove one canonical doctrine, thin phase-specific uses,
  applicable-roadmap preference, complete disclosure, and explicit standalone
  decision. Expected: overbroad work is minimized without dropping required
  closure, and uninformed bypass stops before mutation.
- **AE-03 — Review behavior:** Focused review fixtures prove simpler-
  alternative challenge, complete-pass batching, one consolidated correction
  return, bounded recheck, and non-promoting disposition of later ideas.
  Expected: the accepted proportional architecture and cycle limits remain
  unchanged.
- **AE-04 — Operational boundary:** Behavioral fixtures classify ordinary
  accepted API/data/notification/output use as OPERATE, contract-changing work
  as BUILD/CHANGE, and missing operational authority as a stop. Expected: no
  operation phase or permission grant appears.
- **AE-05 — Reporting route:** Documentation/fixture checks generate one
  issue-ready report from representative private project evidence. Expected:
  required fields remain, sensitive values and unrelated logs are absent, and
  no issue, telemetry, repository mutation, or roadmap/change record is
  created.
- **AE-06 — Review-history preservation:** Compare the before/after closed-
  episode inventory, headings, checkpoint identifiers, and normalized moved
  text; run links from the active record and index. Expected: every closed
  episode is directly locatable with unchanged meaning and current context
  remains in the active file.
- **AE-07 — Source and distribution suite:** Run the complete supported source
  test suite plus focused documentation, distribution, generated-integration,
  and link checks. Expected: every supported check passes with no unexplained
  failure and inventory/identity surfaces agree.
- **AE-08 — Immutable package:** From a clean committed candidate, run the
  supported pack command and tarball verifier. Expected: package
  `@domestic0641/osgk@0.3.0`, source commit/tree, compatibility revision,
  bundle hash, refs, modes, and exact inventory verify.
- **AE-09 — Disposable primary scenario:** Install the candidate package in a
  clean disposable Git project and exercise roadmap minimization, initiation
  minimization, Plan Review alternative challenge, informed standalone bypass,
  consolidated finding return, one ordinary operation, and one sanitized
  report. Expected: bounded results, no recursive scope growth, no reporting
  side effects, and a truthful exact evidence ledger. Reuse Finance evidence
  only after recording why its claim and assumptions remain valid.

### Human Acceptance

- **HA-01 — Scope discipline:** Owner observes the representative overbroad
  proposal and confirms roadmap, initiation, and review decisions are distinct,
  understandable, preserve required closure, and do not create recursive scope.
- **HA-02 — Ordinary use clarity:** Owner reads and exercises the OPERATE
  boundary and confirms it is clear what can proceed under project authority
  and what requires governed BUILD/CHANGE qualification.
- **HA-03 — Safe improvement report:** Owner reviews the representative
  issue-ready report and confirms it is useful, copyable, correctly owned, and
  free of private or unnecessary project detail.
- **HA-04 — Review-history usability:** A fresh reader locates the current
  roadmap review baseline and at least one closed episode from the active
  record/index without Git-history reconstruction and confirms the episode's
  meaning is intact.
- **HA-05 — Release identity and commands:** Owner follows the release-
  candidate/getting-started instructions, observes the immutable `0.3.0`
  identity and green evidence summary, and confirms no text implies a `0.1.0`
  package, completed tag, publication, or deployment.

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

## Migration Plan

1. Add behavior and documentation changes with focused fixtures while keeping
   accepted installation, upgrade, and review contracts intact.
2. Extract closed roadmap-review episodes and validate content/index
   preservation in the same delivery checkpoint.
3. Replace active-change package preflight with the read-only reserved
   bootstrap probe and rerun the previously failing bootstrap suite.
4. Reconcile distribution, package, documentation, and version surfaces; run
   the complete green baseline.
5. Commit the candidate source, build and verify the package from that clean
   immutable commit, then run disposable scenario and human acceptance.

Before acceptance, ordinary Git reversion of the execution checkpoint restores
the earlier source and record layout. No consumer migration, remote mutation,
tag, or published artifact exists to roll back. If package or scenario evidence
fails after the candidate commit, correct the source through the governed
change and rebuild from the new clean immutable commit; do not reuse stale
package evidence.
