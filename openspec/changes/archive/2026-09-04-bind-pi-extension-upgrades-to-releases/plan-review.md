# Plan Review

## Preflight

- **Entry:** Automatic handoff from Change Initiate checkpoint `f1766e5`.
- **Scope:** New standalone corrective plan; no active roadmap applies and no
  roadmap effect is proposed.
- **Rigor:** Focused, context-integrated review. The defect and affected
  package/release boundaries are concrete, while deterministic fixtures can
  exercise all planned decisions without publication or user-level mutation.
- **Admission:** OpenSpec 1.8.0 preflight, structured Status, Apply and Archive
  Instructions, strict validation, and `git diff --check` pass. Status reports
  all schema-required artifacts complete.
- **Correction return:** Owner-authorized Change Update checkpoint `7cbe4e2`
  narrowed the implementation and evidence architecture. Re-entry is bounded
  and remains context-integrated.

## Stage 1 findings

### PR-1 — Initial distribution delta contradicted the accepted fixed tag

- **Priority:** Blocking before correction.
- **Evidence:** The accepted `Pi isolated review is one explicitly installed
  narrow plugin` requirement mandated `v1.5.4`; the initial plan added a second
  candidate-relative requirement without replacing it.
- **Risk:** Archive would preserve mutually incompatible package identities.
- **Remedy:** Express candidate-relative binding as a complete MODIFIED block,
  preserving all prior scenarios and security boundaries.
- **Disposition:** Corrected through Change Update and rechecked. The delta now
  modifies the existing requirement and retains every prior scenario while
  adding changed/unchanged package cases.

### PR-2 — The outcome is one sufficient correction

- **Priority:** Pass.
- **Evidence:** Preflight recommendation, post-operation presentation,
  documentation, and release binding all close the same false-ready package
  lifecycle. Splitting release enforcement would leave another publishable
  inconsistent intermediate state.
- **Simpler alternative:** Documentation-only instructions are cheaper but do
  not prevent stale protocol pins. Automatically running `pi install` reduces
  a step but improperly combines repository and user-level executable effects.
- **Disposition:** Retain the single read-only recommendation contract and
  explicit user-run Pi mutation.

### PR-3 — Evidence is proportional and preserves retained gates

- **Priority:** Pass.
- **Evidence:** Focused process/fixture tests can distinguish package states,
  prove no global command execution, preserve repository checkpoints, and stop
  release before tag mutation. Human Acceptance begins at the documented user
  entry point. Live `v1.9.1` publication and Pi upgrade remain separate owner
  actions.
- **Disposition:** Stable. No scored experiment or broad integration campaign
  is justified unless implementation invalidates another boundary.

## Stage 2 disposition

The owner-approved outcome and standalone relationship are preserved. PR-1 was
a within-outcome planning representation defect and is resolved. No unresolved
choice, roadmap effect, permission expansion, destructive action, or external
effect remains in the plan.

### PR-4 — Human-requested proportionality review narrowed implementation and proof

- **Priority:** Blocking before correction; resolved in Change Update.
- **Evidence:** The prior plan duplicated candidate identity across protocol,
  documentation, and tests and requested five composed route fixtures. The
  proportional-test improvement identifies fixture-coupled structural checks,
  broad unrelated failures, and retained apparatus without unique value as
  recurring failure modes.
- **Remedy:** Keep version ownership out of docs and tests, use one shared
  post-operation hook, render human-readable classifier output by default, and
  replace repeated full journeys with table-driven focused checks under
  existing test owners.
- **Disposition:** Pass after bounded recheck. Owner approved the exact
  narrowing and clarified the human-readable default. One source-free hook
  owns post-operation advice, and
  existing focused test owners cover the decision boundaries without repeated
  full journeys.

### PR-5 — Archive applicability and release surface remain complete

- **Priority:** Pass.
- **Evidence:** The MODIFIED distribution requirement retains all eight
  accepted scenarios and adds only user-adoption and unchanged-package cases.
  Root `package.json` is the dedicated Pi package entry and the extension path
  contains its runtime; comparing those complete paths is cheaper and clearer
  than field-level semantic diff machinery.
- **Disposition:** The five deltas remain applicable under OpenSpec 1.8.0.
  Documentation, preflight-only, and test-only changes do not force synthetic
  Pi tag advancement.

### PR-6 — Runtime self-identity is required for a valid handshake

- **Priority:** Blocking implementation discovery; corrected with owner
  approval.
- **Evidence:** The installed extension embeds `PLUGIN_TAG` and compares it to
  the project protocol. Removing that independent value would let an old
  extension accept a newer project's requirement as its own identity and
  recreate the false-ready defect.
- **Remedy:** Retain exactly two authoritative handshake identities: project
  requirement in the protocol and installed extension self-tag. Require both
  to match the release candidate when the Pi runtime/package surface changes;
  documentation and tests own no third value.
- **Disposition:** Pass after bounded Plan Review. The two values answer
  different questions—required version and installed version—and are both
  necessary. A package-manifest lookup or generated identity layer would add
  runtime and fixture machinery without removing that distinction.

## Acceptance preview

- **Automated Evidence 1:** Actionable compatibility-state fixtures are
  necessary and sufficient for the shared result contract.
- **Automated Evidence 2:** One injected shared-hook matrix must prove advice
  occurs after safe Kit outcomes and never mutates Pi or the checkpoint,
  without repeating full installation journeys.
- **Automated Evidence 3:** Release regression must reproduce changed extension
  plus stale pin and stop before tag creation/push.
- **Human Acceptance 1:** A Pi user must find and understand the required action
  from install/upgrade output and documentation.
- **Human Acceptance 2:** Requires separately approved `v1.9.1` publication and
  explicit real package upgrade; it cannot be inferred during execution.

## Result

**Stable.** The corrected identity handshake is Apply-ready and the prior
execution authority resumes. Stability grants no publication or user-level Pi
package authority.

## Current-architecture requalification — stable

- **Entry:** Owner-authorized Change Update after `simplify-toolkit-setup-and-upgrade` became accepted architecture.
- **Scope:** Bounded correction of the same confirmed Pi outcomes at two current integration points: release-bundled updater results and release-bundle candidate construction.
- **Findings:** The classifier remains correct and current. Updater composition and release-binding behavior were absent. Earlier source-free-hook and old release-command evidence is historical only.
- **Plan disposition:** The proposal, design, deltas, and tasks now name only current production machinery. The obsolete distribution delta was removed because the accepted distribution requirement already preserves separately user-managed Pi.
- **Evidence disposition:** Focused current-code tests are sufficient for classifier, composition, binding, documentation, and non-mutation. One current-journey usability observation remains Human Acceptance; the old publication-coupled item is superseded.
- **Result:** Stable and Apply-ready. No architecture choice, external effect, publication authority, or Pi mutation is introduced.
