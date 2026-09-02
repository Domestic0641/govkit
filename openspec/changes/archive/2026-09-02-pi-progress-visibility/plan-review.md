# Plan Review: Pi progress visibility

## Preflight

- **Entry provenance:** Automatic handoff from Change Initiate.
- **Target:** Complete standalone `pi-progress-visibility` plan.
- **Immutable run base:** `21707c2`. Initial read-only qualification began at
  `06bf419`; the non-overlapping `install-or-upgrade-without-checkout` plan was
  independently checkpointed as `21707c2` before this plan's first working
  commit, making that checkpoint the actual parent and immutable run base.
- **Working plan checkpoint:** `a50e9d3` (`initiate: plan Pi progress visibility`).
- **Review baseline:** None; this is the first review of a new plan.
- **Changed paths:** The schema-reported plan under
  `openspec/changes/pi-progress-visibility/` and the intact adoption of
  `improvements/bugs/pi-progress-visibility/` into
  `improvements/archive/2026-09-02-pi-progress-visibility/`, including the new
  disposition and supplied empirical observation.
- **Direct effects:** Establish one added requirement in the existing
  `openspec-runtime-integration` capability, select a package-local Pi prompt
  hook design, define implementation tasks, and preserve the advisory source.
- **Preserved effects:** No implementation, accepted-spec, roadmap, release,
  installation, global configuration, publication, or external effect.
- **Evidence dependencies:** Pi 0.84.4's installed documentation and type
  contract; current package source and tests; the owner-reported prompt trial;
  the accepted `openspec-runtime-integration` specification; and OpenSpec
  1.8.0 structured diagnostics.
- **Overlap:** No working-tree overlap remains. The previously observed
  unrelated `install-or-upgrade-without-checkout` path is absent from the
  current working tree and was not included in this checkpoint.
- **Limitations:** The owner trial has unspecified runtime conditions and is
  exploratory. Prompt injection can establish guidance and achievable
  behavior, not deterministic model compliance or update frequency.

OpenSpec 1.8.0 reports all four schema artifacts complete and strict validation
passes. The action context resolves the repository-local root and all reported
artifact paths without ambiguity.

## Scope and rigor

- **Coverage:** `new`. The plan has no prior review baseline.
- **Scope:** Narrow: one existing Pi package extension, its focused tests and
  package README, one existing capability delta, and one execution evidence
  record.
- **Risk:** Low and reversible. The material risks are chained-prompt
  preservation, compatible-project failure timing, accidental isolated-role
  inheritance, and overclaiming probabilistic behavior.
- **Complexity:** Low. The design adds one documented per-turn hook and no new
  dependency, state, configuration, timer, counter, or service.
- **Uncertainty:** Bounded to qualitative model response and the conditions of
  one real-use observation. The API contract and injection boundary are
  directly inspectable.
- **Reversibility:** High; rollback removes the handler, tests, and package
  documentation without data or global-state migration.
- **Invalidated claims:** None; this adds behavior without replacing an
  accepted requirement or scenario.
- **Credible alternatives:** Shared instructions, project-local Pi prompt
  configuration, thresholds, generic progress machinery, and child-role
  changes are all broader than the supported outcome and are rejected with
  concrete ownership or complexity reasons.
- **Rigor:** Verification. The result is narrow, directly supported, easily
  reversible, and has no unresolved consequential choice. Automatic
  Verification remains context-integrated and dispatches no isolated reviewer.

## Stage 1 verification

No material review finding was identified.

The owner objective maps directly to one independently useful change outcome:
ordinary compatible Pi users receive restrained visibility during sustained
tool work. The plan closes that outcome with the supported prompt hook,
compatibility containment, focused tests, package documentation, and one real
user-path observation. A smaller complete alternative was not found: runtime
prompt injection without the containment tests or real-use observation would
leave either scope or owner-visible behavior unproved, while every broader
alternative adds an unnecessary ownership surface or mechanism.

The design composes with Pi's current upstream API rather than recreating
prompt assembly. It appends to the current chained prompt, keeps the existing
package boundary, and relies on `noExtensions: true` for isolated containment.
The tasks preserve those decisions and include failure, rollback,
documentation, validation, and evidence work. The planning artifacts are
owner-readable and distinguish direct evidence, recommendation, limitations,
protected meaning, and implementation detail.

## Delta archive applicability

`openspec show pi-progress-visibility --json --deltas-only` under OpenSpec
1.8.0 reports one `ADDED` requirement with four scenarios in the existing
`openspec-runtime-integration` capability. No accepted counterpart is modified,
renamed, or removed, so no accepted scenario can be lost through omission.
The operation, capability path, and proposal declaration agree, and strict
validation passes.

## Stage 2 disposition

There is no supplied review feedback and Stage 1 produced no material finding.
No correction, owner decision, or roadmap disposition is required. The plan's
protected meaning remains exactly as confirmed, and the standalone route
remains accurate.

## Evidence and acceptance preview

- **Automated Evidence 1: Main-agent-only prompt adaptation** is clear and
  feasible. The planned executable hook test covers chained-prompt
  preservation, a single instruction occurrence, compatible admission,
  incompatible failure, and fixed isolated prompts.
- **Automated Evidence 2: Package and accepted-contract coherence** is clear
  and proportional. Focused package, distribution, link, and strict OpenSpec
  checks cover the affected shared claims without requiring a broad harness.
- **Human Acceptance 1: Sustained ordinary Pi work remains visibly active**
  starts at the real user's ordinary Pi entry point and checks the three
  visible properties plus normal final control return. Its single-run scope,
  timing after automated checks, separate execution authority, and inability
  to prove universal compliance are explicit.

No controlled scored experiment or proof-specific persistent machinery is
planned, so the Proof Method Gate and experiment-readiness procedure do not
apply. Planned evidence is not recorded as observed, and Human Acceptance
remains outstanding.

## Verdict

**Stable.** The plan is complete, coherent, Apply-ready, minimum-sufficient,
strictly valid, and aligned with the confirmed standalone objective. Stability
grants no implementation authority; the next eligible action is an
owner-invoked `change-execute pi-progress-visibility`.
