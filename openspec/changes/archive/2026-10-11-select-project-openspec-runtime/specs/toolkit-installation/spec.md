## MODIFIED Requirements

### Requirement: Runtime admission uses the accepted exact global prerequisite
Except for the narrowly scoped first-root prerequisite below, before any governed OpenSpec mutation, installation SHALL invoke complete package-aware preflight using the verified incoming release's exact runtime contract. Shared-runtime selection SHALL use its qualified user-scoped generation, not the operator's checkout, installed pin or global fallback. Missing, inconsistent or incompatible state SHALL stop with every known path, package/version, generation, failed-contract and rerun fact.

The updater SHALL report an explicit preparation/recovery operation when needed, then return without invoking npm or changing package, registry, cache, credential/proxy, global PATH or host extension state. For blank or older targets, the verified incoming bundle SHALL provide executable preparation guidance to its own preparer before new target commands exist, using verified incoming metadata without target/global mutation. Runtime preparation requires separate owner approval; package-manager success SHALL NOT substitute for fresh complete admission. A narrow shared guard and runtime source/metadata are permitted, but no installed dependency tree, application dependency, self-update, generated-command rewrite or machine-wide default store SHALL be included. Older kits MAY retain their separately administered global 1.8.0 route; the legacy scenario names below remain for compatibility.

Only for a genuinely blank OpenSpec target, installation MAY perform separately authorized upstream root-only initialization in its owned inactive worktree after verifying incoming source and qualifying the exact prepared package. This prerequisite SHALL create only initial root structure/configuration, not tool workflows or a change. Ambiguous, partial, pointer-backed and existing unhealthy roots SHALL refuse rather than use this exception. Installation SHALL then require fresh complete incoming-package bootstrap preflight against that actual isolated root before selected-tool generation, and successful final admission before installed-state success or a preparation commit. Failures SHALL retain exact isolated residue without active-checkout or global mutation. Existing initialized targets SHALL require complete incoming-package admission before public update/generation. This exception SHALL NOT add an ordinary preflight mode or reclassify failed Doctor health as healthy.

#### Scenario: Blank target establishes its first root before full admission
- **WHEN** the exact incoming package is qualified and separately authorized installation encounters a genuinely blank OpenSpec target
- **THEN** only root structure/configuration is initialized in the inactive worktree before full admission, complete preflight against that root precedes selected-tool generation, and successful final admission is required before success state or a preparation commit

#### Scenario: Exact global prerequisite is already available
- **WHEN** the runtime selected by the applicable incoming contract is exact and every required contract passes
- **THEN** installation records the accepted preflight result and continues through its remaining authority and safety gates without package mutation

#### Scenario: Global prerequisite needs external administration
- **WHEN** preflight reports a missing or incompatible runtime
- **THEN** the workflow reports the exact applicable preparation/recovery instruction and known facts and returns control without package, network, or user-global mutation

#### Scenario: External package installation does not prove admission
- **WHEN** the owner later retries after separately preparing the prerequisite selected by the applicable contract
- **THEN** the workflow runs a fresh preflight and continues only if path, version, Doctor health, schema, templates, and required contracts pass
