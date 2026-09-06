# Proportional test and evidence architecture support brief

## Scope boundary

Three evidence activities answer different questions and should not grant one
another authority.

| Activity | Decision question | Typical mechanisms | Durable default |
| --- | --- | --- | --- |
| Decision investigation | What should we build, choose, or continue? | research, spikes, prototypes, pilots, controlled experiments | Disposable unless explicitly promoted |
| Product verification | Did we correctly implement approved behavior, and what should protect it from regression? | unit, contract, component, integration, end-to-end, release checks | Retained only while incremental protection earns recurring cost |
| Human acceptance | Is the result understandable, usable, operationally acceptable, and satisfactory? | maintainer reconstruction, operator observation, real use, owner acceptance | Recorded where automation cannot establish the claim |

The active residual is product verification. Decision research and controlled
experiments remain governed by the research-and-decisions and testing-and-
evidence methods. Human acceptance remains independently required where the
claim concerns comprehension, burden, usability, or satisfaction.

## Already-delivered governance

`2026-08-31-prevent-proof-system-overbuild` already delivered:

- selection of the least elaborate faithful evidence method;
- a Proof Method Gate for material proof machinery;
- parent-relative reset when apparatus stops advancing its decision;
- reuse of broad evidence while assumptions and covered surfaces remain valid;
- separation of ordinary tests from controlled scored experiments;
- experiment-value and readiness boundaries;
- finite, prospectively defined experiment recovery; and
- warning evidence for repeated setup-only correction, apparatus growth,
  broad reruns without a new shared risk, and owner feedback that proof has
  displaced the outcome.

Those rules address whether and how to gather decision-bearing evidence. The
residual question is what automation should remain after a behavior or contract
is accepted, when it should run, and when it should be reconsidered.

## Family-level product-verification account

For an ordinary cheap check, a short statement of claim and risk is enough.
For a materially expensive, fixture-heavy, overlapping, or frequently invoked
family, planning and review should be able to explain:

- accepted product claim or contract;
- credible recurring failure or regression;
- unique protection beyond other checks;
- cheapest faithful verification level;
- fixture and setup cost;
- approximate recurring runtime and operator effort;
- expected execution trigger;
- maintenance and debugging burden; and
- reconsideration or retirement condition.

This is family-level reasoning, not per-test paperwork. It should live in the
existing plan, evidence record, or bounded forensic work that owns the change.
No central inventory or permanent manifest is proposed.

## Decision-apparatus promotion rule

**Decision apparatus is disposable by default. It becomes permanent product
verification only through an explicit justified promotion decision.**

The decision must identify an accepted behavior or contract, credible recurring
regression risk, cheapest faithful retained check, justified recurring cost,
intentional trigger, and reconsideration or retirement condition. Promotion
may retain only a narrow part of an apparatus. For example, a stable parser or
privacy boundary may merit regression protection while a synthetic scorer,
generation engine, aggregation model, or experiment fixture does not.

This rule prevents sunk effort from becoming product scope. It does not presume
that every prototype, scorer, runner, corpus, recovery mechanism, or synthetic
comparison framework is valueless, and it never permits omission of a material
safety or privacy risk.

## Intentional verification tiers

A useful starting model is:

1. **Fast default verification** for inexpensive deterministic contracts and
   stable structural checks.
2. **Affected-surface verification** for components and boundaries changed by
   the current work.
3. **Intentional integration verification** for named repository, process,
   installation, upgrade, migration, recovery, or cross-component risks.
4. **Release qualification** for distributable artifacts and primary supported
   use paths at the release boundary.
5. **Human or real-use acceptance** for claims automation cannot decide.

Projects may use fewer or differently named tiers. The governance result is
intentional selection and triggers, not one universal command taxonomy.

## Broad-suite selection

Broader execution is justified when a changed shared assumption, common
component, integration boundary, migration, security property, release
contract, test infrastructure, or comparable risk makes focused evidence
insufficient or earlier evidence stale. Reuse earlier broad evidence while its
code basis, assumptions, and claims remain unchanged.

A local correction does not by itself invalidate unrelated evidence. A broad
failure still matters, but review should classify whether it falsifies the
changed claim, exposes a shared regression, reveals fixture coupling, or is an
environment/dependency limitation. Repeated execution without this
classification converts machine time and diagnosis burden into ceremony.

## Verification cost

Elapsed runtime is only one cost. A proportional assessment includes:

- temporary repositories, clones, worktrees, and cleanup;
- package or runtime installation;
- subprocess and process lifecycle;
- network, platform, model, or service dependencies;
- fixture and synthetic-data construction;
- calibration, diagnosis, and unrelated-fixture churn;
- maintainer and operator effort; and
- ongoing repair when implementation details or repository topology change.

High cost may be justified by high-consequence contracts. The purpose is to
make the tradeoff explicit, not to prefer shallow tests.

## Bounded forensic inventory

The bounded read-only inventory inspected the OSGK families most likely to
change the decision:

- bootstrap and Toolkit Sync installation/upgrade families;
- release and archive transaction families;
- OpenSpec preflight and subprocess-heavy fast checks;
- improvement-organization and other topology fixtures that have failed during
  unrelated packet maintenance;
- experiment-readiness static assertions and its synthetic harness; and
- families appearing to protect the same distribution or lifecycle claim.

For each, establish the family-level account above. Use history only far enough
to recover the risk the family was introduced to protect. Preserve
counterevidence: bootstrap, installation, upgrade, release, and archive tests
protect real user-visible and recoverability contracts.

The inventory produced evidence-backed candidates for later retain, narrow,
consolidate, re-tier, release-only, or retirement assessment. It implemented
none of those outcomes. Its principal conclusion is that the residual
governance check is small, while exact project-local test decisions still need
affected-family evidence.

Observed family direction, without implementation authority:

- cheap deterministic policy, documentation, and contract checks remain
  credible default verification, with phrase- or topology-coupled fixtures
  eligible for opportunistic consolidation;
- OpenSpec preflight is a subprocess-heavy affected-surface or intentional
  integration candidate despite its current `fast` label;
- Pi qualification needs a prepared dependency context and an intentional
  trigger rather than an assumption that every checkout can execute it;
- bootstrap and Toolkit Sync protect different wrapper and engine contracts,
  while their repeated install, upgrade, and managed-content journeys warrant
  bounded overlap comparison;
- archive transaction and release checks protect consequential destructive and
  publication behavior whose cost is plausibly justified; and
- experiment readiness should retain only the accepted contracts whose
  recurring risk and unique value justify promotion from decision apparatus.

## Credible approaches and trade-offs

### Add another fixed runtime budget

This is easy to measure but unsupported as universal Kit policy. A project may
own a local budget, but a threshold can reward shallow proof or merely shift
cost between commands.

### Keep every test and run expensive checks less often

This improves feedback but grants existing tests permanent entitlement and can
hide duplication or obsolete contracts.

### Delete slow or synthetic tests

This treats cost as the only value and risks removing necessary release,
recovery, privacy, or integration protection. Exact retirement requires the
family inventory.

### Add a lightweight portfolio responsibility

This is the preferred direction if the inventory confirms the gap: extend
existing planning and review questions so materially expensive retained
verification and decision-apparatus promotion are justified. Keep commands,
markers, thresholds, and tier membership project-owned.

## Suggested phasing

### Phase 1: preserve current evidence

Use the measurements in `evidence.md` as a baseline with their environment and
causal limitations. Do not treat counts as value judgments.

### Phase 2: perform the bounded OSGK family inventory

Completed read-only at canonical main commit `ab36ab7`. The inventory recovered
protected claims, approximate isolated costs, plausible execution triggers,
overlap candidates, and experiment-harness boundaries. It did not make exact
test-retirement or tier decisions.

### Phase 3: select the smallest reusable correction

The inventory supports only the minimum planning/review responsibility in
existing canonical owners: materially significant retained families and any
promotion of decision apparatus should expose their protected claim, recurring
risk, unique value, cost, trigger, and retirement condition. Exact project-
local portfolio selection remains separately authorized work. Create no new
phase, artifact, registry, or scoring system.

### Phase 4: separately authorize any portfolio repair

Test deletion, consolidation, narrowing, marker changes, or tier movement is
implementation work and requires its own governed scope and evidence. Dagster
is evidence only and remains outside OSGK implementation authority.

## Success and stopping conditions

A future result is successful when:

- decision investigation, product verification, and human acceptance remain
  distinct;
- materially costly retained families can be explained proportionately;
- decision apparatus enters permanent verification only through explicit
  promotion;
- broad-suite triggers correspond to named shared risks;
- justified integration and release protection remains intact;
- obsolete or duplicative checks can be reconsidered without treating their
  existence as authority; and
- ordinary cheap tests incur no new bureaucracy.

Stop or reframe if the work begins creating a registry, universal score,
coverage quota, mandatory detailed accounting, or test orchestration platform.

## Reconsideration conditions

Reconsider the recommendation if the bounded inventory shows current rules and
ordinary review already produce a coherent, low-burden portfolio; if material
contracts cannot be protected without the current integration cost; or if the
apparent overlap disappears once family claims are compared. Reconsider any
retirement candidate when a credible recurrence, release failure, or changed
supported environment restores its unique value.
