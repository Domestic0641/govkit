## Context

See `proposal.md` for the outcome. The canonical testing standard already says that a new automated test must protect a named risk and earn its cost, prefers narrow checks, and permits reuse of broader evidence while its basis remains unchanged. The design makes that principle one explicit proportional-verification rule across proposing, building, and retaining tests, adds the missing durable family-level retention decision, and then applies the installed rule repository-wide to OSGK's suite as its primary real-use proof. The archived family assessment provides detailed starting evidence, but it predates the current tree and cannot decide present changes by itself.

OSGK currently keeps explicit fast and integration inventories in `scripts/test-inventory.mjs`, invoked through `osgk-test`. Test files mix cheap structural contracts, focused deterministic behavior, Git and process integration, release and archive proof, and some synthetic apparatus originally built for decision investigation.

## Goals / Non-Goals

**Goals:**

- Put the complete proposed, built, and retained verification rule with the canonical testing-and-evidence owner and keep lifecycle consumers thin.
- Reconcile every current OSGK test family against accepted behavior and current implementation.
- Deliver useful cleanup with truthful before-and-after evidence while preserving necessary protection.
- Leave a simple inventory, maintained family guide, and execution arrangement that maintainers can understand without a parallel test-governance system.

**Non-Goals:**

- Modify Dagster or another consumer repository.
- Predetermine deletion, require every family to change, or optimize toward a numeric test-count or runtime target.
- Weaken risk-justified safety, permission, privacy, migration, recovery, integration, platform, installation, upgrade, archive, or release proof.
- Add a registry, database, score, quota, semantic classifier, automatic deletion mechanism, or orchestration service.

## Decisions

### Keep one canonical proportional-verification rule

Extend `.openspec-kit/standards/testing-and-evidence.md` so its existing rule for adding tests and the new retained-family account form one complete proportional tests-and-verification rule. It applies to tests and supporting apparatus, including unit and integration tests, fixtures, mocks, snapshots, harnesses, and temporary or canary repositories. Proposed and built verification is justified by the accepted behavior, credible regression risk, cheapest faithful method, and effort proportionate to importance and total lifecycle burden. That burden includes construction, setup, execution, diagnosis, cleanup, and maintenance; a fast-running check can still be materially expensive. Materially expensive retained families also require distinct value, execution trigger, and reconsideration condition. Change Initiate and Plan Review invoke the rule while plans are formed and assessed. Change Execute and Change Review state only their local application and verification duties.

The alternative was to repeat the account in every lifecycle skill. That would make later corrections drift across several owners and burden ordinary focused checks. One canonical rule with thin invocations preserves current ownership.

### Assess the suite by behavioral family, not individual test form

Start from the current explicit test inventory, then group checks only where they protect the same accepted claim and share an execution trigger. Reconcile every file to exactly one primary family decision while allowing a file to contain separately treated mechanisms when current evidence requires it. Use accepted specifications, source, directly relevant history, and measured setup/runtime or maintenance burden proportionately.

The alternative was a mandatory per-test worksheet. It would add considerable administrative work and mistake uniform documentation for sound judgment. Family-level decisions preserve the useful unit from the archived assessment while allowing focused inspection where a family mixes durable contracts with disposable apparatus.

### Cleanup follows evidence instead of a preset target

Delivery may simplify fixtures and phrase coupling, consolidate duplicate journeys, move intentionally expensive checks out of the default tier, or remove apparatus that no longer uniquely protects accepted behavior. Each change must preserve or replace any accepted claim it affects. A family may remain unchanged when it already earns its cost.

The archived assessment identifies credible candidates, especially synthetic experiment-readiness machinery and setup overlap, but it does not authorize those exact edits. Rechecking current source prevents stale evidence from driving removal.

### Constrain repository-shaped test apparatus

Prefer direct checks, inline data, or an existing bounded environment when they faithfully exercise the risk. Retain a fixture tree or temporary or canary repository only for a named behavior that genuinely depends on repository shape or lifecycle, such as discovery, installation, upgrade, migration, or recovery. Keep its contents and lifetime to the minimum needed for that claim, and include authoring, synchronization, failure diagnosis, and cleanup in its burden. A convenient reusable repository is not self-justifying test infrastructure.

### Do not use prose presence as evidence of compliance

An exact-text assertion is legitimate when the exact token, marker, command, field, link, or syntax is a stable machine-consumed interface. Otherwise, a passing search for prescribed words or phrases proves only that the text is present. It does not prove that writing is clear, a rule was followed, judgment was sound, or a governed event occurred. Verify those claims by inspecting the artifact or record, exercising the behavior, or performing the required review. Existing prose-coupled tests whose only claim is wording presence must be removed or replaced; this change does not replace them with a semantic classifier or another proof harness.

### Treat execution tiers as project-owned triggers

Keep the existing fast/integration mechanism unless evidence shows that a smaller project-owned adjustment is needed. A family's trigger follows its risk: ordinary fast verification, affected-surface verification, intentional integration, release qualification, or real-use/Human Acceptance. Do not create a universal taxonomy or runtime policy in the reusable standard.

### Keep current family rationale in one maintained project guide

Put the complete admission procedure in the reusable Testing and Evidence rule. That rule requires a project to create or reuse discoverable project-owned family guidance when it retains materially expensive families or repository-shaped apparatus, or when several families need durable explanation for safe maintenance. It exempts projects whose few straightforward cheap tests need no separate guide and permits an existing suitable testing document instead of requiring one filename.

Create `docs/testing.md` as this repository's human-readable oversight surface for current OSGK test families. It records family purpose, credible regression risk, apparatus and total burden, intentional trigger, known limitations, and reconsideration condition, and links to the shared admission rule rather than repeating its procedure.

Keep file and tier membership solely in `scripts/test-inventory.mjs`; the guide links to that executable source instead of copying its mapping. Update the guide only when a family’s purpose, protected risk, apparatus, trigger, limitation, or reconsideration condition changes. Adding an ordinary case within an unchanged family does not require a new governance record. Change-local `evidence.md` remains the historical delivery record rather than the current oversight surface.

The alternative was either to leave rationale only in historical change evidence or to create a formal registry. Historical evidence is hard for future agents to discover and becomes stale as the suite changes; a second registry would duplicate executable membership and add ceremony. One maintained guide plus the existing inventory supplies oversight without a database, score, or per-test approval system.

### Use the repository-wide cleanup as primary real-use proof

The shared rule and thin lifecycle invocations must be usable before the family assessment begins. The assessment is an implementation task and durable evidence belongs in `evidence.md`, not a new registry. Capture the baseline inventory and meaningful cost signals before edits, then record how the rule determined retention and cleanup decisions and the resulting after-state. Run focused behavioral tests only for affected machine-consumed contracts and broaden only where the cleanup changes shared test infrastructure or an integration/release assumption. Change Review inspects the actual artifacts and decisions rather than treating an automated prose proxy as proof. This repository-wide application is the primary real-use proof that the rule can guide useful decisions; Human Acceptance remains a separate owner decision about that usefulness and preserved protection.

## Documentation Plan

- **Canonical owner:** Update `.openspec-kit/standards/testing-and-evidence.md` for the reusable retained-family and broad-evidence rule.
- **Direct consumers:** Update only the local timing, action, consequence, and canonical link in `.agents/skills/osgk-change-initiate/`, `osgk-plan-review/`, `osgk-change-execute/`, and `osgk-change-review/` where their existing text is insufficient.
- **Project testing guidance:** Create `docs/testing.md` for maintainers and future agents, link it from `docs/README.md`, list it in `docs/documentation-map.md`, and promote the validated current-family rationale from delivery evidence. Do not duplicate the shared admission procedure or the inventory's file or tier mapping.
- **Reusable placement guidance:** Add proportionate project test-family guidance to `.openspec-kit/standards/documentation-map.md`, using `docs/testing.md` as a suggested location rather than a required filename.
- **User-facing kit guidance:** Update `.openspec-kit/README.md`, `.openspec-kit/docs/README.md`, or test command documentation only if the delivered execution-tier or supported-command behavior changes. Do not add documentation merely to repeat the standard.
- **Distribution:** Reconcile every changed distributable source with `.openspec-kit/distribution.txt` and generated installed fixtures through the existing synchronization path.
- **Proof:** Run focused ownership, link, documentation, distribution, and test-inventory checks plus strict OpenSpec validation. Use exact-text assertions only for stable machine-consumed contracts, and review the actual resulting text and records for owner and maintainer usability.

## Risks / Trade-offs

- **Repository-wide scope could become an open-ended rewrite.** → Bound decisions to the current inventory and accepted claims, require concrete value for each edit, and stop once every family is reconciled and justified cleanup is delivered.
- **Cleanup could delete slow but necessary integration proof.** → Treat cost only as a reason to assess; retain or replace checks according to credible risk and cheapest faithful protection.
- **Family grouping could hide distinct mechanisms.** → Split a family decision where checks protect different claims or have different triggers; avoid per-test ceremony elsewhere.
- **Before-and-after timing can vary by environment.** → Use runtime as one burden signal, preserve environment and command context, and avoid absolute performance claims unsupported by repeated evidence.
- **Test changes can invalidate the proof used to assess them.** → Run affected checks after each coherent cleanup batch and broaden when shared test infrastructure or a covered boundary changes.
- **A maintained guide can drift or become a second registry.** → Make lifecycle workflows consult and update it only when family meaning changes, keep executable membership solely in the inventory, and verify their semantic coherence by inspection rather than prose-presence tests.

## Migration Plan

1. Implement the canonical proposed, built, and retained tests-and-verification rule and thin lifecycle invocations described by the four proposed contract deltas. Add focused behavioral evidence for stable machine-consumed contracts and use artifact or record inspection for prose and judgment claims; accepted-spec synchronization remains a Change Complete responsibility.
2. Confirm the installed rule and thin invocations are usable, then capture the current suite inventory and proportionate family baseline through that rule.
3. Apply coherent cleanup batches through the same rule, preserving or replacing named protection and updating inventory or test commands only when justified.
4. Promote the validated current-family rationale into `docs/testing.md`, link it from the project documentation index, record how the rule produced the before-and-after decisions, run affected and risk-required broader verification, and reconcile distributable surfaces.
5. If a cleanup batch weakens necessary protection, restore the last reviewed behavior through ordinary Git correction and retain the family pending better evidence. No data or external-system migration is involved.
