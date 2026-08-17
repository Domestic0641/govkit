# Post-Launch Handoff — Documentation Architecture & Management Enhancement Planning

## Context

The OpenSpec Governance Kit has completed its first production-launch documentation hardening. A broader documentation assessment identified a structural problem that should be addressed after launch rather than folded into the release correction.

The existing documentation principles are generally sound. The kit already calls for:

* progressive disclosure;
* distinct human and agent audiences;
* concise README and `AGENTS.md` entry points;
* one canonical owner for a complete explanation;
* avoidance of unnecessary repetition;
* fresh-reader validation;
* documentation planning during governed changes.

However, the current machinery has not consistently produced those outcomes over time.

The central diagnosis is:

> The system is effective at making individual passages and change-local documentation complete and understandable, but it is weaker at preserving corpus-level information architecture across many successive changes.

This has led to:

* normative rules being repeated across Governance, standards, skills, and entry points;
* agent-facing skills increasingly restating shared procedures;
* user-facing documentation exposing too much agent/internal machinery;
* manually copied structural facts drifting out of sync;
* stale change-specific or historical material persisting in enduring documentation;
* tests sometimes protecting duplicated prose rather than canonical ownership;
* fresh-reader checks improving duplicated passages without necessarily challenging whether those passages should exist;
* documentation changes tending to accumulate new explanation more readily than delete or consolidate old explanation.

The purpose of this new work is to improve the **documentation-management system itself** so future governed changes naturally preserve a cleaner documentation architecture.

## Planning objective

Design the smallest coherent post-launch enhancement that makes documentation ownership, consolidation, progressive disclosure, and audience separation operationally enforceable rather than merely aspirational.

The intended outcome is:

> Future changes can add or revise important project knowledge without steadily duplicating it across the documentation corpus, while fresh agents and human owners can still find and safely use the information they need.

This planning work should determine exactly what machinery needs to change before any broad cleanup of the existing governance documentation is attempted.

## Important sequencing principle

Do **not** begin by comprehensively rewriting the current Governance, standards, skills, or user documentation.

First improve the rules and workflow that govern documentation.

Then use that accepted machinery to plan and execute the broader documentation consolidation as a separate outcome.

The expected high-level sequence is:

1. strengthen documentation-management architecture;
2. update documentation-related tests to reinforce that architecture;
3. use the new machinery to consolidate agent governance instructions;
4. use it to complete deeper user-facing documentation restructuring;
5. validate the revised approach across real subsequent governed changes.

This handoff concerns **planning item 1 and the inseparable test implications of item 2**.

## Problems the plan must address

### 1. Canonical ownership is stated but not operationally required

The documentation standard says one document should explain a shared rule completely and other surfaces should include only what their audience needs.

Yet documentation plans and execution do not currently require an explicit answer to:

> Where is the single canonical owner of this concept?

The plan should consider making canonical ownership an explicit documentation-planning decision for every materially new or changed normative concept.

A possible model is:

* **Concept:** the rule or enduring knowledge being changed;
* **Canonical owner:** the document containing its complete normative explanation;
* **Consumer treatment:** what each other affected surface does with the concept.

Possible consumer treatments may include:

* `LINK` — refer to the canonical owner;
* `LOCAL INVARIANT` — retain only the minimum fact required locally before acting;
* `SUMMARY` — short audience-specific orientation;
* `REMOVE` — delete an obsolete restatement;
* `NONE` — no enduring documentation effect.

Do not adopt these exact labels automatically. Determine the minimum useful model during planning.

### 2. Documentation work needs an explicit consolidation/deletion check

The existing process strongly asks:

> What documentation must be added or updated?

It does not apply equal pressure to:

> What explanation is now redundant and should be removed?

For each materially changed durable concept, the planned workflow should require inspection of directly affected existing explanations and disposition them as:

* still canonical;
* necessary local context;
* summary/link;
* obsolete duplication;
* stale or historical residue.

The goal is to make deletion, shortening, and consolidation normal outcomes rather than exceptional cleanup work.

### 3. Clarify when critical information may be linked instead of repeated

Current guidance correctly says safety, authority, prerequisite, scope, and stop information must not be hidden behind links when the reader needs it before acting.

In practice, this exception can cause almost every governance rule to be copied into every consuming procedure.

The enhancement should distinguish at least conceptually between:

**Local prerequisite or invariant**

* must be known before the actor can safely decide or enter the next procedure;
* may be stated locally and tersely.

**Canonical procedure**

* is needed after the actor reaches that decision point;
* should remain with its canonical owner and be linked rather than restated.

The exact wording and mechanics should be developed during planning.

### 4. Strengthen the corpus-level architecture lens

Documentation review currently assesses completeness/correctness, writing/audience effectiveness, and organization/document relationships.

The plan should determine how to turn corpus-level architecture questions into a stronger gate for documentation-significant work.

Questions worth considering include:

* What canonical concept changed?
* Which document owns its complete explanation?
* Which other changed documents repeat it?
* Is each repetition actually required locally?
* Could a structural or version fact be derived instead of narrated?
* Is historical/change-specific information leaking into enduring guidance?
* Is a human-facing document carrying agent-only implementation detail?
* Is an agent entry point loading policy it could instead discover progressively?
* Does this change remove obsolete documentation as well as add new information?

Do not require a whole-repository audit for ordinary small changes. Design a proportional trigger.

### 5. Improve whole-repository documentation sweep semantics

The current Manage Documentation machinery has itself demonstrated drift through hard-coded workflow counts.

Whole-repository assessment should derive or structurally identify its target where practical—for example, all distributable `osgk-*` skills—rather than preserve manually maintained counts.

The plan should inspect which other documentation facts are better represented by:

* patterns;
* manifests;
* configuration;
* generated indexes;
* tests against canonical sources;
* links to an authoritative owner;

rather than manually synchronized prose.

Avoid creating a new generic inventory database or documentation controller unless evidence shows one is genuinely required.

### 6. Add an explicit release-level documentation architecture sweep

The pre-launch documentation assessment exposed issues that ordinary change-local checks did not.

Plan a reusable release-hardening assessment that can check, proportionately:

* conflicting facts;
* stale lifecycle/change-specific statements;
* duplicated normative ownership;
* user-versus-agent audience leakage;
* oversized entry points;
* historical evidence embedded in durable guidance;
* manually duplicated structural facts;
* broken progressive disclosure;
* unnecessarily large default agent-context surfaces;
* discoverability and links.

This should likely be a defined use/profile of Manage Documentation rather than a new lifecycle phase.

### 7. Reconsider the fresh-reader role without overloading it

Fresh-reader validation is good at assessing whether a supplied passage is understandable.

It is not inherently well positioned to determine whether that passage should exist or whether another document should own the concept.

Preserve the fresh reader as an editorial/comprehension check.

Do not turn it into a repository architecture reviewer unless there is a compelling reason.

Instead, ensure the governing documentation workflow retains explicit responsibility for:

* canonical ownership;
* duplication;
* document neighborhood;
* repository-wide discoverability when applicable;
* information architecture.

### 8. Change documentation tests to reinforce canonical ownership

Some existing tests protect duplicate English phrases across several surfaces.

The plan should define a testing principle that prefers:

> canonical owner + correct link/consumer relationship + behavioral invariant

over:

> the same rule wording exists in every relevant document.

Examples to consider:

* Roadmaps owns the complete roadmap transition semantics;
* Execute contains only the local trigger/invariant and links to Roadmaps;
* behavioral tests prove Execute actually produces the correct state.

Likewise:

* Getting Started should be tested for whether a new user has the information required to install safely;
* it should not be required to preserve every implementation detail that exists in installation reference material.

Do not eliminate useful deterministic documentation tests. Change what they protect.

## Existing documentation surfaces to inspect during planning

The planning assessment should examine the relationships among at least:

* `.openspec-kit/standards/documentation.md`;
* `.openspec-kit/standards/documentation-map.md`;
* `.agents/skills/osgk-manage-documentation/SKILL.md`;
* `.openspec-kit/docs/documentation-management.md`;
* documentation-related portions of Change Initiate;
* documentation-related portions of Change Execute;
* documentation-related portions of Plan Review and Change Review;
* release/documentation tests;
* representative examples of duplicated governance guidance, especially:

  * managed `AGENTS.md`;
  * Governance;
  * Review and Response;
  * Roadmaps;
  * Plan Review;
  * Change Review;
  * Change Execute.

Those representative consumers are evidence for designing the machinery. They are **not automatically implementation scope** for this change.

## Desired boundaries

Prefer a narrow governance enhancement over a documentation framework rewrite.

Do not create:

* a new lifecycle phase;
* a documentation state database;
* a generic documentation controller;
* mandatory repository-wide inventories;
* heavyweight taxonomy;
* a second review system;
* automated semantic rewriting;
* automatic deletion of documentation;
* an independent documentation approval bureaucracy;
* a requirement to run full-corpus review for every small documentation edit.

Preserve the current strengths:

* documentation remains part of normal governed delivery;
* Manage Documentation remains a supporting action rather than a second lifecycle router;
* fresh-reader remains advisory and read-only;
* user and agent audiences remain explicitly distinct;
* project documentation remains project-owned;
* kit documentation remains governed through kit-source work;
* behavior-changing skill or governance edits stay with their lifecycle owner.

## Questions the planning work should resolve

The plan should reach concrete decisions on:

1. What is the minimum new planning information required to establish canonical ownership?
2. At which lifecycle point is canonical ownership first decided?
3. Which workflow independently checks it?
4. What counts as acceptable intentional repetition?
5. What must remain local even when a canonical owner exists?
6. How does the system require consideration of deletion/consolidation without encouraging destructive cleanup?
7. What triggers a corpus-level architecture check?
8. What triggers a release-level documentation sweep?
9. How should Manage Documentation discover the full distributable skill/document surface without hard-coded counts?
10. Which current documentation tests should change, and what invariant should replace their prose assertions?
11. What evidence will show that the new machinery actually reduces documentation entropy without making agent execution harder?
12. Which cleanup of the existing documentation is explicitly deferred to a later change so this machinery change stays coherent?

## Evidence and acceptance expectations

The eventual plan should include behavioral evidence, not just rewritten policy.

Useful representative scenarios may include:

### Scenario A — Shared governance rule changes

A shared roadmap or review rule changes.

Expected result:

* exactly one complete canonical explanation is updated;
* directly affected skills retain only required local context and links;
* behavioral tests still prove the workflow acts correctly.

### Scenario B — New user-facing capability

A change adds a user-visible capability.

Expected result:

* human-facing orientation contains only what the owner needs to use it;
* agent procedure contains the execution contract;
* detailed reference remains discoverable without being pushed into the README.

### Scenario C — Structural fact changes

A new distributable skill is added.

Expected result:

* documentation-management sweep scope and inventory documentation do not require several manually synchronized workflow counts.

### Scenario D — Existing explanation becomes obsolete

A canonical standard absorbs an existing rule.

Expected result:

* planning explicitly identifies obsolete consumer restatements;
* execution deletes or reduces them rather than leaving both explanations.

### Scenario E — Critical local invariant

A consumer genuinely needs one constraint before it can safely follow a canonical procedure.

Expected result:

* the minimum local constraint remains visible;
* the full procedure is not copied.

Human acceptance should include practical inspection of whether the resulting planning/review experience is understandable and proportionate, not merely whether validation passes.

## Expected output of this planning phase

Produce a complete OpenSpec plan for the documentation-management enhancement, including:

* problem statement and intended outcome;
* explicit non-goals;
* current failure modes;
* proposed ownership model;
* workflow changes;
* documentation-standard changes;
* Manage Documentation changes;
* test-strategy changes;
* migration/compatibility considerations for existing project installations if relevant;
* representative scenarios;
* documentation plan;
* evidence and acceptance plan;
* rollout boundary;
* clear statement of what existing documentation consolidation is deferred.

The plan should identify the **smallest coherent machinery change** that is sufficient to alter future documentation behavior.

Do not bundle the large governance-document cleanup merely because its problems motivated this work.

## Expected next outcome after this enhancement

Once this machinery change is implemented, reviewed, accepted, and completed, initiate a separate governed outcome to use the improved documentation system to consolidate the current agent-facing governance corpus.

That later change should likely focus on:

* thinning the managed `AGENTS.md` kernel;
* making Governance the clear qualification/authority owner;
* making shared Review the single review-procedure owner;
* making Roadmaps the single roadmap-semantic owner;
* making Operations the single checkpoint/handoff owner;
* reducing Plan Review and Change Review to target-specific adapters;
* reducing repeated shared machinery in Execute, Update, Roadmap Develop, and Complete;
* validating that reduced local prose does not impair correct agent routing or execution.

A separate later human-documentation pass may further simplify installed-user guidance.

## Success criterion

The enhancement succeeds when future governed changes can materially modify a shared documentation concept by changing its canonical owner and only genuinely affected consumer context, without requiring coordinated restatement of the complete rule across several surfaces.

The resulting system should make this question routine:

> “Where does this knowledge live completely, and what can now be removed?”

rather than only:

> “Which documents should we add or update?”
