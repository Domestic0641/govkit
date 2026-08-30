## 1. Establish the source contract and generation boundary

- [x] 1.1 Add the plain-language versioned rule manifest under `.openspec-kit/config/governance-qualification/` with only the admitted `plan-review.preflight` rules, the design-frozen public keys and field value schemas, exact canonical source anchors and supplier paths, supported reviewer values, current-invocation freshness, conflict inputs, failure mapping, consequences, limitations, presentation order, and explicit excluded judgments.
- [x] 1.2 Implement dependency-free manifest schema validation and deterministic normalization, rejecting unknown fields, duplicate IDs, unsupported operations or result classes, incomplete provenance, invalid source anchors, and rules with no declared first-slice use.
- [x] 1.3 Implement deterministic generation and check-only modes for the normalized JSON contract and generated Markdown rule catalog with its bounded operation flow; generate both projections and prove repeated generation is byte-for-byte stable.
- [x] 1.4 Add focused known-answer tests for valid and invalid manifests, source-owner drift, generated source/version identity, exact public keys/types/cardinality, manual projection drift, stable ordering and serialization, and the absence of the historical four-category taxonomy or a programmable rule language.

## 2. Compose authoritative suppliers into neutral facts

- [x] 2.1 Add a thin read-only process adapter that invokes the existing OSGK preflight and supported bare OpenSpec Status and Apply Instructions commands, preserves their command/result identity and diagnostics, and does not recreate OpenSpec routing, name, schema, artifact, dependency, task, completion, or template logic.
- [x] 2.2 Add neutral probes for request identity, runtime and Doctor health, schema and templates, schema-reported artifact paths and action context, planning completion, nested task progress, required-object exact structure, reviewer-configuration exact structure, provenance, and source compatibility.
- [x] 2.3 Implement the design-frozen v1 report envelope, per-rule value shapes, structured source observations and diagnostics, conservative `fact`, `unknown`, `conflict`, and `deterministic_blocker` mapping, exact class counts, attention flag, and exit behavior, ensuring no field claims phase, authority, approval, acceptance, quality, strategy, or readiness.
- [x] 2.4 Add fixture-controlled tests with a frozen clock for valid, missing, malformed, conflicting, unsupported-version or schema, exact-provenance, unknown, false-authority, and byte-identical report paths; prove production rejects cached/replayed payloads and follow each decision-relevant value from its exact supplier JSON path or Markdown check through its neutral fact.

## 3. Deliver the advisory Plan Review Preflight policy and adapter

- [x] 3.1 Implement the `plan-review.preflight` policy as a consumer of neutral probes, limited to the manifest-admitted runtime, plan, task, required-object, reviewer-configuration, provenance, conflict, unknown, and structural-blocker rules.
- [x] 3.2 Add the thin `.openspec-kit/bin/governance-qualify.mjs` JSON adapter with explicit `change`, `action`, `operation`, and opaque qualified-frame-reference inputs; reject every other lifecycle operation without fallback, dispatch, mutation, or inferred route.
- [x] 3.3 Prove the exact request/change, repository-root, and schema comparisons produce conflicts without precedence; missing Documentation Plan or Evidence and Acceptance Plan headings and malformed or unsupported explicit reviewer configuration produce explainable advisory blockers; valid presence claims only narrow structural success; and an absent optional reviewer choice remains a nonblocking `fact`.
- [x] 3.4 Add architectural and read-only checks proving policy-to-probe dependency direction, no Plan Review consumer dependency or Level-2 gate, no other lifecycle policy, no persistent state or general parser, no OpenSpec command reimplementation, and no project or external mutation during qualification.

## 4. Document use, ownership, and later qualification

- [x] 4.1 Add `.openspec-kit/docs/governance-qualification.md` with the supported invocation, input meanings, result interpretation, advisory and safety boundaries, troubleshooting, rollback, and links to the generated catalog and canonical OpenSpec integration owner.
- [x] 4.2 Record the lightweight shadow-qualification contract in that guide: initial fields, qualifying naturally occurring use, supported/contradicted/inconclusive rules, false and missed blocker handling, privacy-safe evidence fields, cost and stop boundaries, and owner-only Item 3 disposition.
- [x] 4.3 Narrowly update `.openspec-kit/docs/openspec-integration.md` to state the compose-or-thin-wrap boundary without repeating upstream command behavior, and add only the necessary navigation links in `.openspec-kit/README.md` and `docs/README.md`.
- [x] 4.4 Apply Documentation's in-context writing evaluation to the maintained guide, generated catalog, and changed navigation neighborhood; remove duplicated procedure, correct unclear rule explanations, and verify every non-owner surface retains only justified local context plus its canonical link.

## 5. Prove each bounded claim separately

- [x] 5.1 Record Automated Evidence 1 by comparing every admitted report field with the same-invocation OpenSpec Status or Apply Instructions JSON path, including opaque nested values and full capability paths; identify every compared field and limitation.
- [x] 5.2 Record Automated Evidence 2 by exercising successful and failing existing OSGK preflight fixtures, comparing preserved facts and diagnostics, and inspecting the adapter to prove invocation or thin wrapping without recreated preflight or OpenSpec behavior.
- [x] 5.3 Record Automated Evidence 3 by running existing Plan Review, reviewer-profile, and lifecycle ownership checks with report-available, absent, blocked, and conflicting cases and proving the governing workflow remains authoritative and unchanged.
- [x] 5.4 Record Automated Evidence 4 through fixture-controlled known answers with a frozen clock for every admitted structural rule, public v1 value, provenance path, result class, diagnostic, aggregate count, attention flag, and exit behavior.
- [x] 5.5 Record Automated Evidence 5 through pre/post repository and relevant external-state comparison plus dependency inspection across success and failure, proving read-only advisory behavior, one-policy scope, and no authority, persistence, dispatch, or lifecycle effect.
- [x] 5.6 Record Automated Evidence 6 by validating the manifest, generating JSON and Markdown twice, introducing controlled drift and source-owner mismatch, and proving deterministic output, drift rejection, and one canonical bounded rule owner.
- [x] 5.7 Record Automated Evidence 7 by starting at the documented installed-user entry point, exercising one owned representative missing-object or invalid-configuration case, then running focused links and structure, distribution synchronization, strict OpenSpec validation, archive applicability, the proportionate project test tier, rollback-path inspection, and `git diff --check`.
- [x] 5.8 Create or update `evidence.md` with separate Automated Evidence 1–7 sections recording exact baselines or suppliers, commands or observations, compared paths and fields, expected and actual results, source identities, and limitations; preserve Human Acceptance 1 as pending until after independent Change Review and state explicitly that delivery proves neither overall Plan Review parity nor superiority, burden reduction, retention, or promotion.

## 6. Correct the human fact surfaces

- [x] 6.1 Rename the generated human surface to “Fact catalog,” give every
  entry a descriptive heading, separately label its stable fact-definition ID
  and report field, and explain meaning, provenance, rationale, outcomes, and
  limitations without embedding lifecycle-specific instructions.
- [x] 6.2 Preserve the public v1 `ruleId` key and generated compatibility path,
  and add tests proving the fact catalog remains synchronized and does not
  claim that Plan Review or another phase consumes the report automatically.
- [x] 6.3 Rewrite “Shadow qualification contract” as a workflow-ordered
  explanation of actor, timing, comparison, retained evidence,
  classification, stops, and Roadmap Item 3 effect without changing its
  measurement or authority boundary.
- [x] 6.4 Repeat the writing evaluation, bounded Fresh Reader check, focused
  generation/documentation tests, full suite, strict validation, and Human
  Acceptance presentation against the intended human surfaces.
