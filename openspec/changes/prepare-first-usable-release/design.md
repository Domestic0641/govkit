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
- no telemetry, GitHub Issue creation, self-modification, automatic
  backlog/roadmap promotion, registry publication, tag, release push, or
  deployment; the exact separately authorized Kit-proposal draft-PR route is
  the only remote-write exception;
- no generalized migration, damaged-install recovery, or review-record
  reorganization outside roadmap-review history; and
- no repetition of accepted Finance installation or upgrade proof unless this
  delivery changes a supporting claim or assumption.

## Decisions

### 1. One doctrine, three distinct checks

The canonical minimum-sufficiency doctrine will live in the existing
`.openspec-kit/standards/change-boundaries.md`. Roadmap Develop will minimize
the sequence against the objective; Change Initiate will minimize the outcome
against its roadmap objective/item or standalone owner objective and the plan
against that change outcome; Plan Review will independently challenge both
with credible simpler alternatives. Governance, the relevant skills, and human
guidance will link to that owner and state only their phase-specific decision.

This avoids two rejected alternatives: copying one large checklist into every
workflow, and introducing a separate scope-analysis artifact or skill. Both
would create divergence and ceremony without a distinct product outcome.

### 2. Roadmap fit is an initiation admission decision

Change Initiate will inspect every active roadmap that could materially apply
before its authority declaration and before a standalone first plan is
created. Independent strategic objectives can make multiple roadmaps active,
but one change selects exactly one roadmap and item; ambiguity stops for owner
or Roadmap Develop resolution. A covered or contributing outcome uses the roadmap route. A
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

The planning standard will own one pre-write protected-meaning summary rule.
Roadmap Develop, Change Initiate, and Change Update will each link to that
single owner and state only their timing: before a strategy write, before a
Change Initiate mutation admission/scaffold/first-plan write, and before a
correction write when review or earlier exact Direction has not already
confirmed the complete summary. Initiate performs read-only qualification
first, then runs mutation admission only after confirmation so admission stays
adjacent to its permitted write.
The summary covers proposed and preserved meaning, governing objective,
affected artifacts and consequences, proof/acceptance impact, planning effects,
and lifecycle sequence. The workflow preserves the exact summary and approval
source in its existing record and scope packet rather than creating another
artifact. This avoids three drifting approval procedures and hidden authority.

When feedback would require the agent to select new protected meaning, review
will assemble the same canonical summary before routing Change Update. A
stable feedback-derived Plan Review will return a corrected-plan summary and
stop before Execute unless that exact meaning and execution sequence was
already approved. Exact prior approval is reusable only when it covers the
complete summary; planning confirmation never supplies implementation or
external-effect authority.

### 4. OPERATE is a classification, not a phase

Governance and installed-user guidance will distinguish ordinary use of an
accepted project capability from work that changes source, architecture,
governed behavior, defining configuration, specifications, workflows,
governing policy, or deployment contracts. The former remains under its
project-owned operational contract; the latter enters BUILD/CHANGE
qualification.

The classification grants no operational authority and adds no governed
frame, operation phase, skill, checkpoint, or state. The agent—not the
requesting human—classifies the work and explains the boundary when it matters.
That preserves consumer-project ownership
and prevents ordinary API calls, notifications, data changes, or output from
being misclassified as kit development.

### 5. Improvement capture develops one durable dated proposal

The smallest reliable product surface is the distributed
`.agents/skills/osgk-improvement-capture/SKILL.md` entry point backed by
canonical reusable guidance and packet templates under `.openspec-kit/docs/`.
The skill investigates and develops a recommendation proportionally: a small
defect can receive a short diagnosis and likely fix, while an ambiguous or
consequential opportunity can use read-only `openspec-explore` for grounded
brainstorming, alternatives, architecture, phasing, and risks. Explore creates
no OpenSpec artifact or lifecycle effect in this composition.

Before drafting a new packet, the skill inspects active proposal metadata and
only the likely related content, then recommends enhancing an existing packet
when the new signal is duplicate or complementary. For a project-owned idea it
also assesses fit with the applicable active roadmap objective. A fit produces
a Roadmap Develop recommendation or an already-authorized exact handoff, never
automatic adoption or scope promotion. When more than one objective is a
credible fit, the skill reports the alternatives and stops for an owner or
Roadmap Develop selection rather than choosing one.

After one exact proposal-and-effects preview and owner approval, capture writes
`improvements/YYYY-MM-DD-<short-description>/` with required `improvement.md`.
That proposal normally contains its evidence. A separate `evidence.md` is
optional when detailed observations or reproduction would obscure the main
proposal. An optional open-ended `support-brief.md` may preserve research,
brainstorming, rationale, external recommendations, architecture, suggested
phasing, alternatives, rejected paths, sources, or reconsideration conditions;
sanitized `references/` remain available.
Type distinguishes defects, documentation, usability, enhancements, and new
capabilities; ownership is project-owned, Kit-owned, or unresolved. The human
guide stays a concise trigger/result/privacy orientation while the skill owns
qualification and procedure and the templates own packet shape.

Project packets remain in the project. Kit-owned packets are prepared for
`Domestic0641/openspec-governance-kit`; only a separately authorized exact
branch/commit/push/draft-PR sequence may place the packet in that maintenance
repository, with a fork PR as the permission-safe fallback. Capture never
creates a GitHub Issue, writes directly to the default branch, merges, or
promotes a packet into active roadmap/change scope.

Disposition moves the intact packet to `improvements/archive/` and adds a
disposition record. When Roadmap Develop or Change Initiate adopts a relevant
packet, that same workflow performs the archive move and links the archived
support from the roadmap item or change. Roadmap Develop can also answer an
explicit portfolio request by scanning proposal summaries, shortlisting by the
selected objective, user value, evidence, dependencies, risk, and minimum
sufficiency, then loading detailed briefs only for credible candidates. Change
Initiate consumes linked active or adopted archived packet evidence and support
as planning input, revalidates current applicability, and avoids duplicate
exploration without treating advisory material as approved meaning. Unrelated
packets are not loaded as routine planning overhead, and deferred packets
remain active.

Guide-only preparation was rejected because the primary operator is an agent:
without a skill trigger, an ordinary improvement-capture request does not
reliably discover the guide or apply its privacy and authority stops. Separate
bug and idea systems were rejected because ownership, evidence, research,
disposition, and later adoption are the same lifecycle. GitHub Issues were
rejected because the owner does not want an issue tracker for project or Kit
intake.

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

Plan Review's roadmap/owner-objective-to-change-outcome and
change-outcome-to-plan challenge will be one explicit Stage 1 inspection check.
Roadmap objective-to-sequence sufficiency
will sit in the authoring step that settles the sequence, and roadmap-review
episode archival will occur only at review close. Stage 2 will retain the rule
that findings cannot self-promote, explain that deferral creates no active
scope, and reserve preservation for a separately authorized route; duplicate
recursive-review wording will remain only with convergence ownership.

Execute will choose the minimum sufficient implementation that fully satisfies
the stable plan. This is not authority to omit reviewed tasks or reassess the
objective/outcome/plan decisions. Change Review's existing complexity, redundancy,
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

Getting Started will also explain how a maintainer obtains a prepared tarball
or builds and verifies one from a clean source checkout, then provide copyable
agent prompts for a brand-new project, an existing clean project, and a
recognized-current upgrade. Human-facing OpenSpec guidance will explain the
prerequisite and actionable stop; exact command/structured-contract mechanics
remain in the maintainer integration reference.

For improvement proposals, the human guide owns only trigger, result, privacy,
and authorization boundaries; the skill owns qualification and procedure; the
templates own packet shape. Project-owned learning remains with the project's
current owner. Kit-owned learning can enter the maintenance repository only by
the separately authorized draft-PR route. Unresolved ownership stops for the
minimum safe investigation. No packet promotes itself to roadmap scope or a
change.

### 11. Future Ideas is replaced through lossless migration

The current `roadmaps/future-ideas.md`, its support brief, the distributable
Future Ideas template, and all current guidance/tests that present that route
will be retired. Execution will first inventory every legacy idea and every
support-brief section, map each useful unit into one or more dated improvement
packets without losing provenance or support context, merge each current short
evidence file into its proposal, create focused packet-local support briefs for
the five proposals with substantial preserved research, and verify the
inventory before deleting active legacy surfaces. Historical archived records remain
untouched even when they mention the former system accurately.

This is a bounded source migration for the Kit repository, not a generalized
consumer migration framework. The distributable product supplies the new
packet templates for future project use but does not distribute this source
repository's migrated maintenance packets.

### 12. Checkpoint consolidation remains an instructional contract

The Operations standard will own one compact decision table placed before the
numbered checkpoint procedure so it visibly selects the action that procedure
performs for the commit created by a mutation and completed through its
automatic review. Safe,
unpublished `HEAD` remains a provisional working commit and is amended through
review records and bounded corrections. Mentioning its hash in commentary or
the review packet is not an actual Git dependency. A genuinely published,
depended-on, or otherwise unsafe commit may have one consolidated successor;
later work amends that successor or stops if it too becomes unsafe. Only a
manual record-only review outside a mutation run may use `review:`. The table
will name a package manifest that depends on its immutable source hash as the
concrete reason that one source commit can require one consolidated successor
for package evidence and review.

Change Update, Plan Review, and Change Review will link to the table and state
only their local consequence. For automatic delivery review, Change Review
amends its findings/evidence into the safe `execute:` working commit and
preserves that prefix; only a human record-only review outside an active
Execute/Review run may use `review:`. The change will add structural checks for
canonical ownership and non-conflicting references, but no helper, wrapper,
hook, controller, or other executable enforcement. Those checks prove
instruction integrity, not universal agent compliance. This is the minimum
current correction because the failure came from misapplying an existing
policy, while the owner expressly excluded new enforcement machinery.

## Documentation Plan

### Shared minimum sufficiency and roadmap-fit admission

- **Scope element:** Canonical doctrine plus Roadmap Develop, Change Initiate,
  and Plan Review decisions, including informed standalone bypass, plus one
  canonical pre-write confirmation rule for protected planning meaning.
- **Audience and lasting need:** Installed agents and project owners need one
  predictable way to minimize strategy, outcomes, and plans and understand
  when standalone treatment is legitimate.
- **Document and location:** UPDATE
  `.openspec-kit/standards/change-boundaries.md`, directly affected standards,
  `.openspec-kit/standards/planning-and-exploration.md`,
  `.agents/skills/osgk-roadmap-develop/SKILL.md`,
  `.agents/skills/osgk-change-initiate/SKILL.md`,
  `.agents/skills/osgk-change-update/SKILL.md`,
  `.agents/skills/osgk-plan-review/SKILL.md`, `.openspec-kit/GOVERNANCE.md`,
  the managed agent template only where routing changes, and the current
  roadmap only to replace superseded terminology without changing strategy.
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

### Improvement capture and Future Ideas retirement

- **Scope element:** Proportional investigation and recommendation,
  ownership/type classification, duplicate and roadmap-fit assessment,
  sanitization, flexible dated proposal structure, inline or optional split
  evidence, open-ended support research, disposition/archive lifecycle, exact
  maintenance draft-PR handoff, and lossless Future Ideas retirement.
- **Audience and lasting need:** Installed project owners and agents need to
  preserve evidence-backed product learning safely after real use.
- **Document and location:** ADD
  `.agents/skills/osgk-improvement-capture/SKILL.md`,
  RENAME `.openspec-kit/docs/improvement-reporting.md` to
  `.openspec-kit/docs/improvement-proposals.md`; UPDATE all direct links and
  canonical packet templates
  under `.openspec-kit/docs/templates/`; UPDATE `.openspec-kit/README.md`,
  `docs/README.md`, Roadmap Develop, Change Initiate, and the distribution
  inventory; MIGRATE `roadmaps/future-ideas.md` and its support brief into
  source-owned dated packets; REMOVE the legacy active files and distributable
  template only after preservation proof.
- **References to update:** Distribution/link tests and any getting-started or
  troubleshooting surface that claims the supported learning loop, plus the
  exact `Domestic0641/openspec-governance-kit` maintenance-repository draft-PR
  destination used by the handoff.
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

### Governed-run checkpoint instructions

- **Scope element:** One canonical commit-decision table placed before and
  consumed by the numbered procedure, provisional versus final identity, safe
  amendment, one consolidated unsafe successor, the package-source dependency
  example, and the manual record-only exception.
- **Audience and lasting need:** Mutation and review agents need to preserve a
  readable one-run/one-commit history without mistaking narration for a Git
  dependency or adding a commit at each automatic handoff.
- **Document and location:** UPDATE
  `.openspec-kit/standards/operations-and-handoffs.md`; UPDATE only thin
  references in `.agents/skills/osgk-change-update/SKILL.md` and
  `.agents/skills/osgk-plan-review/SKILL.md`, and
  `.agents/skills/osgk-change-review/SKILL.md`; UPDATE directly affected
  structural tests. Add no executable checkpoint mechanism.
- **References to update:** Only directly affected reusable workflow guidance
  or tests whose current wording conflicts with the canonical table.
- **Proof:** Automated Evidence 3 and Documentation Fresh-Reader Check 1, with
  an explicit limitation that structural checks do not certify agent behavior.

The complete evidence and acceptance contract, including timing, stable
inputs, limitations, safe alternatives, and the deterministic-versus-human
boundary, is owned by `proposal.md`. This design only maps implementation
surfaces to those stable labels.

## Risks / Trade-offs

- **[One launch change touches several contracts]** → Keep one canonical
  doctrine, use thin phase-specific edits, group tasks by independently
  testable behavior, and have Plan Review challenge one-execution feasibility.
- **[Minimum sufficiency could become a vague slogan]** → Tie each phase to an
  exact objective/outcome decision and behavioral fixtures, while explicitly
  retaining dependency closure and safe proof.
- **[A confirmation rule could become repetitive ceremony]** → Keep one
  canonical planning-standard summary, use thin timing references in the three
  authoring skills, and reuse exact prior approval only when it covers every
  required field and the named sequence; preserve it in existing records rather
  than introducing a confirmation artifact.
- **[Instruction strengthening cannot guarantee agent compliance]** → State
  the limitation, test canonical ownership and non-conflicting references, and
  avoid claiming executable enforcement or behavioral certification.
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
  → Keep packet and sanitization rules canonical in the guide/templates; make
  local creation require an exact preview approval and every remote write a
  separately authorized exact draft-PR sequence.
- **[A flexible proposal could become either empty or over-ceremonial]** → Use
  one adaptable template, require a supported observation and proportional
  recommendation, allow concise sections, and split evidence/support only when
  doing so improves usability.
- **[Roadmap-fit and duplicate checks could silently promote or merge scope]**
  → Make both results advisory previews, require exact packet-write authority,
  preserve Roadmap Develop's protected-meaning gate, and treat the change plan
  rather than a proposal as authoritative after adoption.
- **[Explore could mutate planning artifacts from proposal development]** →
  Compose it read-only, prohibit OpenSpec artifact creation in this context,
  and preserve only applicable reasoning in the proposal or support brief.
- **[Future Ideas migration could lose useful rationale]** → Inventory every
  idea and support-brief section first, retain provenance in dated packets,
  compare coverage before deletion, and preserve historical archives.

## Migration Plan

1. Add behavior and documentation changes with focused fixtures while keeping
   accepted installation, upgrade, and review contracts intact.
2. Inventory and losslessly migrate the Future Ideas files into dated
   source-owned improvement packets, validate every idea/support section, then
   remove the active files, distributable template, links, and tests for the
   retired intake.
3. Extract closed roadmap-review episodes and validate content/index
   preservation in the same delivery checkpoint.
4. Replace active-change package preflight with the read-only reserved
   bootstrap probe and rerun the previously failing bootstrap suite.
5. Reconcile distribution, package, documentation, and version surfaces; run
   the complete green baseline.
6. Create the clean immutable `execute:` source-ready checkpoint, build and
   verify its package, run deterministic disposable proof, and record remaining
   evidence in one linked consolidated `execute:` successor.
7. After independent Change Review, present Human Acceptance against the exact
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
