# Plan Review

## Plan Review Preflight

- **Entry provenance:** Human. The owner supplied an External Governed Work
  Packet containing owner-operated external Plan Review Stage 1 work under
  Operations' [external-advisory procedure](../../../../.openspec-kit/standards/operations-and-handoffs.md#reuse-owner-operated-external-advisory-work);
  it continues the automatic Change Initiate plan run. Stage 1 remained
  context-integrated in the presiding context; no OSGK isolated reviewer was
  dispatched.
- **Target:** The complete spec-driven plan for standalone change
  `make-windows-launcher-diagnostics-accurate`: `proposal.md`, `design.md`,
  `tasks.md`, and the planning support record `research.md`, with
  `.openspec.yaml` `skip_specs: true` and no schema-reported delta artifact.
- **Roadmap relationship:** Standalone, change-driven. The active
  `deterministic-governance-action-packets` roadmap is unrelated; its one Ready
  item (8) is untouched, and the owner's recorded disclosure in `research.md`
  declined roadmap routing. This review creates no roadmap effect.
- **Immutable run base:** `3931912765bce07a2e81e6aac1f61decaffd491f`.
- **Working plan checkpoint:** `2d5ce13d70227c64a2a3668513b47f81c59264cd`
  (parent `3931912765bce07a2e81e6aac1f61decaffd491f`), tree
  `7c406efaa7e8d5adf0cc3df50f9bf7c5e397aa42`.
- **Prior plan-review baseline:** None. This is the first review of this plan.
- **Bound branch and workspace:** `change/make-windows-launcher-diagnostics-accurate`
  in `/home/ubuntu/Dev/openspec-governance-kit`; clean at entry and at this
  Stage 2 assessment. The checkpoint is published: `git ls-remote origin`
  resolves `refs/heads/change/make-windows-launcher-diagnostics-accurate` to
  `2d5ce13d…`, so it cannot be amended safely. An authorized correction must be
  consolidated into one explicitly linked successor that preserves
  `2d5ce13d…`.
- **Changed paths (change-relative):** `.openspec.yaml`, `proposal.md`,
  `design.md`, `research.md`, `tasks.md`, and the adopted archived packet
  `improvements/archive/2026-09-18-make-windows-launcher-diagnostics-accurate/`
  (`improvement.md`, `evidence.md`, `disposition.md`).
- **Direct effects:** Three operator-visible Windows diagnostics are repaired —
  launch-failure classification for external tools, release-bundle extraction
  where `tar` is absent or GNU/MSYS-only, and the documented Pi compatibility
  command; the operator guide states the archive-extraction prerequisite and
  GNU recovery; a frozen pre-fix native Windows baseline and post-fix
  comparison are required.
- **Preserved claims:** Behavior where OSGK already works (the first extraction
  attempt, success-path results, archive-safety rules, commands that already
  launch, `pi` lookups that already resolve); no caller-environment or
  Pi-package mutation; no new required external tool for working hosts; the
  standalone route; documentation ownership.
- **Invalidated claims:** None from an earlier reviewed plan; this is the first
  review. The plan's own Decision 2 rationale (a `tar` "reachable but absent
  from the spawned `PATH`") and its Pi fallback mechanism are contradicted by
  current source inspection, as recorded below.
- **Evidence dependencies:** Current source at `2d5ce13d…`
  (`.openspec-kit/bin/osgk-updater.mjs`,
  `.openspec-kit/bin/pi-compatibility-preflight.mjs`,
  `.openspec-kit/bin/openspec-preflight.mjs`,
  `.openspec-kit/docs/install-or-upgrade.md`); accepted requirements in
  `openspec-runtime-integration` (Pi compatibility reporting; Windows launcher
  resolution and `.cmd` invocation), `toolkit-upgrade`, and
  `release-readiness`; the adopted packet's recorded Windows Server 2016
  observation and `evidence.md`; OpenSpec 1.8.0 status, show, and strict
  validation; Node.js Windows command-script launch behavior.
- **Overlap:** No other active change exists. Active improvement packets under
  `improvements/` were inspected during planning and none touches the affected
  files. Planning writes stay in the change root; the successor correction
  touches only planning artifacts and this record.
- **Limitations and uncertainty:** The external Stage 1 could not execute the
  repository's OpenSpec CLI or the planned native Windows journeys; native
  Windows behavior remains planned evidence. This presiding context is Linux
  and cannot execute Windows launcher behavior; `.cmd` invocation conclusions
  rest on the repository's own accepted boundary, its tests, current Node.js
  behavior, and the corrected plan's own proof, plus the owner's planned
  Windows observation.

## Complete-plan Readiness Result

**Result: ready.** OpenSpec 1.8.0 reports `isPlanningComplete: true` in the
repository-local action context, with the schema-reported `proposal`, `design`,
and `tasks` present and `specs` skipped under `skip_specs: true`. The
Documentation Plan appears once in `design.md`; the Evidence and Acceptance
Plan appears once in `proposal.md` with sequential labels `Automated Evidence
1`–`5` and `Human Acceptance 1`. All CLI-tracked checkboxes are coherent
delivery-only units and exclude independent review, finding disposition, Human
Acceptance, completion, archive, and roadmap transitions.
`openspec show --deltas-only` reports `deltaCount: 0`; the plan restores
defective implementations of accepted behavior and changes no accepted
requirement or scenario, so archive applicability has no changed delta
requirement to reconcile. Strict validation passes and `git diff --check` is
clean.

## Coverage and Rigor

- **Coverage: New.** No prior reviewed plan checkpoint exists.
- **Scope:** Bounded to one coherent operator-diagnostics correction across two
  Kit scripts, their focused tests, one canonical guide, and a frozen native
  Windows baseline.
- **Risk:** The change alters archive extraction and process invocation on
  Windows-sensitive paths. The plan keeps first-attempt behavior, archive-safety
  validation, and genuine failure codes, and confines new results to branches
  that cannot start a tool.
- **Complexity:** Small: two scripts, two existing test files, one guide, no
  new component, dependency, or apparatus.
- **Uncertainty:** The observed Windows host provides direct evidence for the
  defects and the GNU `tar` behavior; native Windows post-fix behavior and the
  exact invocability of the installed Pi launcher on the reporting host remain
  planned observations.
- **Reversibility:** Ordinary reversible Git changes; no external effect beyond
  a read-only Windows observation.
- **Invalidated claims:** The planned middle `tar` retry's stated rationale and
  the sufficiency of resolver-only Pi retry are contradicted by current source
  inspection; the confirmed outcome itself is unchanged.
- **Credible alternatives:** Unconditional `--force-local` or path rewriting, a
  bundled `tar`, environment mutation, SKU/session branching, and in-process
  extraction are already examined and correctly rejected or deferred in the
  design. Copying the ComSpec invocation rules into a second file is the
  alternative the correction rejects in favor of the Kit's existing boundary.
- **Direct provability:** Existing `osgk-updater` and `pi-isolated-review`
  focused groups can prove the decision logic and the production
  resolution-plus-launch seam without a Windows machine or a host `tar`; the
  owner's Windows observation supplies the operator-visible result.
- **Rigor: Focused challenge.** The change has bounded platform risk, one or
  two credible alternatives, and directly supported evidence; no consequential
  cross-layer interaction or alternative-rich framing requires Deep or
  Adversarial review.
- **Stage 1 mode:** Context-integrated. Human entry selects it, and the
  owner-operated external Stage 1 supplies the substantive analysis; the
  presiding context completed the affected local checks. `design.md` contains
  no `Isolated Stage 1 reviewer` choice, so no model/reasoning pair requires
  validation.

## Stage 1 Source and Result

- **Source:** Owner-operated external advisory agent. The returned packet names
  Plan Review Stage 1, this repository, this target, inspected checkpoint
  `2d5ce13d…`, and comparison base `39319127…`. It claims only read-only
  advisory work and records no repository or external mutation.
- **Applicability check:** The inspected checkpoint matches local `HEAD` and the
  published `origin/change/make-windows-launcher-diagnostics-accurate` ref.
  Branch, worktree, and cleanliness facts agree; the packet is admissible and
  its substantive result passes to Stage 2 without internal redispatch.
- **Local checks performed at Stage 2:** inspection of the three Kit scripts and
  their tests; confirmation that `resolveExecutable` applies Windows `PATHEXT`
  candidates and never the extensionless name; confirmation that its failure
  path reports an `openspec-preflight` failure to stderr and throws; comparison
  of the updater's `run()` environment with `resolveExecutable`'s default
  environment for `extractBundle`; inspection of the existing ComSpec command
  script boundary and its tests; OpenSpec 1.8.0 status, show, and strict
  validation; roadmap, active-change, and improvement-overlap checks.
- **Supporting Stage 1 conclusions needing no change:** the change boundary and
  scope are coherent; deferring in-process extraction, a bundled `tar`, Windows
  CI, environment mutation, and SKU branching is correct; the frozen pre-fix
  native Windows baseline is part of the confirmed outcome and is proportionate
  to the repository's Windows-sensitive release-evidence boundary; the
  Documentation Plan is sufficient; the adopted packet remains advisory; and
  `skip_specs: true` is appropriate because the plan restores existing accepted
  behavior.
- **External corroboration:** current Node.js Windows process behavior does not
  permit direct `.bat`/`.cmd` execution without a shell; supported Node versions
  reject such a spawn, which the repository's own accepted launcher requirement
  already anticipates.
- **Limitation:** the external analysis did not execute the OpenSpec CLI or
  native Windows journeys. The real-use Human Acceptance remains future
  evidence, as the plan states.

### Review Finding 1 — The Pi fallback can still misdiagnose an installed Windows Pi

- **Source:** External Plan Review Stage 1 at `2d5ce13d…`; every material claim
  reconfirmed locally against current source.
- **Claim:** Design Decision 5 does not establish a production launch path that
  can execute the Windows Pi installation forms implicated by the packet
  evidence, so the associated evidence and Human Acceptance can pass while the
  original false diagnosis remains.
- **Verification:**
  - `inspectPiCompatibility` keeps raw `spawnSync` as its production runner and
    would retry only a resolved path through that same runner.
  - On Windows, `resolveExecutable` searches `PATHEXT` candidates
    (`.COM;.EXE;.BAT;.CMD` by default) and never the extensionless name; the
    repository's own test asserts that the extensionless shim is not attempted.
    The recorded host exposed that extensionless POSIX shim.
  - If the canonical npm installation exposes `pi.cmd`, resolving the file is
    still insufficient: raw `spawnSync` cannot launch a `.cmd` command script on
    supported Node versions, and the repository already handles exactly this
    boundary in `openspec-preflight.mjs` by spawning `ComSpec` with restricted
    quoting. The accepted `openspec-runtime-integration` requirement makes that
    boundary normative for the Kit's Windows launchers.
  - The planned injected-resolver test can return an artificial "resolved Pi"
    that the real resolver plus runner combination cannot invoke.
  - `Automated Evidence 4` and `Human Acceptance 1` accept "output is produced"
    or "a result is printed", which a false
    `skipped`/`pi-unavailable` result satisfies on the recorded host where Pi
    and the extension are actually present.
  - Additional defect found during verification: `resolveExecutable` reports a
    missing command by writing an `openspec-preflight` failure object to stderr
    through module-global failure context and throwing. A Pi lookup must not emit
    that misleading output or break the updater's post-operation Pi reporting, so
    the correction needs a non-reporting resolution path.
- **Consequence:** Fixing the entry guard converts a silent no-op into a visible
  but false "Pi is not installed or unavailable" diagnosis on Windows, which is
  weaker than the accepted behavior ("Compatibility cannot be established"
  reports `indeterminate`) and does not meet the change's own accuracy
  objective.
- **Affected surfaces:** `design.md` Decisions 5–6, `proposal.md` What Changes,
  `Automated Evidence 4` and `Human Acceptance 1`, `tasks.md` task 4,
  `.openspec-kit/bin/pi-compatibility-preflight.mjs`, and
  `.openspec-kit/bin/openspec-preflight.mjs` or its shared boundary if the
  correction factors the command-script invocation for reuse.
- **Suggested remedy:** Make the fallback production-capable by composing with
  the Kit's existing Windows-aware command-script execution boundary where it
  fits, keep a non-reporting resolution path, and exercise the real
  production resolution-plus-launch path in proof. Require the native Windows
  acceptance to establish a known Pi/package state and return the correct
  compatibility classification or recommendation for it; merely producing
  output must not count. Declaring the observed installation form unsupported
  would be a different protected-behavior decision and is not part of this
  correction.
- **Confidence:** High.

### Review Finding 2 — The middle tar retry is redundant for the planned path

- **Source:** External Plan Review Stage 1 at `2d5ce13d…`; every material claim
  reconfirmed locally.
- **Claim:** Design Decision 2's second attempt — the same arguments with `tar`
  resolved through `resolveExecutable` — does not provide the capability it
  claims, because for `extractBundle` the bare invocation and the resolver
  observe the same environment.
- **Verification:**
  - The updater's `run()` supplies `containedGitEnv()`, which inherits the
    current `PATH`; `extractBundle` passes no alternative environment; and
    `resolveExecutable` defaults to the same `process.env`. If bare `tar`
    launches, the resolver finds that same tool; if bare `tar` cannot be found
    through this environment, the resolver searches the same `PATH`.
  - For command-script launchers, resolving a path alone would not make the
    updater's raw runner a Windows command-script adapter, so that case cannot
    rescue the attempt either.
  - A first attempt that launches but rejects GNU-hostile Windows operands fails
    identically on the same-argument retry, so the middle attempt repeats a
    known failure before the GNU-compatible attempt that can actually succeed.
- **Consequence:** The extra attempt adds paths, tests, and diagnostic cases to
  a small correction without making the supported outcome more complete, and
  its stated justification is false for the production environment.
- **Affected surfaces:** `design.md` Decision 2, `proposal.md` What Changes and
  `Automated Evidence 3`, `tasks.md` task 3.
- **Suggested remedy:** Reconcile against minimum sufficiency: keep today's
  invocation first; distinguish launch failure from an actual `tar` failure; try
  the GNU-compatible form (`--force-local`, forward-slash path operands) when
  `tar` launched but rejects the operands, or when no usable `tar` can launch
  report the missing capability accurately. Remove the middle attempt unless a
  concrete environment is named where it adds behavior bare invocation cannot.
- **Confidence:** High.

## Stage 2 Assessment

Each item was assessed under Review and Response's complete impact procedure.
Both are accepted as blocking plan defects and route through Change Update and
Plan Review.

### Review Finding 1

- **Disposition:** Accept — blocking now.
- **Response class:** Plan correction (route `Change Update → Plan Review`).
- **Reason:** The plan cannot reliably achieve its own confirmed Pi outcome on
  the Windows evidence the change exists to fix, and its acceptance criterion
  can pass while the operator is told a healthy installation is unavailable.
  That is a correctness and truthful-evidence consequence that makes deferral
  unacceptable.
- **Verified failure and consequence:** See the finding. The documented command
  would print a false result on an npm Windows installation because only a
  resolved path is retried through a runner that cannot launch `.cmd` scripts;
  on the recorded host the extensionless shim is not even resolvable by
  `PATHEXT` lookup.
- **Protected meaning:** Changed. The confirmed plan settled the fallback
  mechanism, its proof, and its acceptance conditions; the correction alters
  those fields. Exact prior authority ("Approve both" on the earlier four-part
  statement) does not cover the corrected fields, so Stage 2 stops for one owner
  confirmation before Change Update.
- **Affected surfaces:** as listed under the finding, plus this record.
- **Authority:** One owner confirmation requested below. No implementation,
  test, documentation, Pi-package, publication, acceptance, or completion
  authority is granted here.

### Review Finding 2

- **Disposition:** Accept — blocking now.
- **Response class:** Plan correction (route `Change Update → Plan Review`).
- **Reason:** The plan retains an execution attempt whose stated justification
  is false for its own production environment. Minimum sufficiency requires the
  corrected plan to remove unsupported complexity; the removal also reduces
  test and diagnostic surface without weakening the outcome.
- **Verified failure and consequence:** See the finding. Both the bare
  invocation and the resolver observe the same `PATH`, and the middle attempt
  cannot launch command-script launchers either.
- **Protected meaning:** Changed. The confirmed plan settled a three-attempt
  sequence; the correction removes one attempt and its evidence case. The owner
  confirmation below covers this field as well.
- **Affected surfaces:** as listed under the finding, plus this record.
- **Authority:** Included in the single owner confirmation requested below.

### Minimum-sufficiency reconciliation

The confirmed outcome is unchanged, so the correction keeps the same baseline:
repair the three Windows diagnostics, declare the extraction prerequisite
accurately, and prove the repair against a frozen pre-fix Windows baseline.

- **Work removed:** the resolved-executable `tar` retry, its false rationale,
  its `Automated Evidence 3` case, and its diagnostic cases; nothing else is
  removed.
- **Work added:** composing the Pi fallback with the Kit's existing Windows
  command-script invocation boundary and a non-reporting resolution path; a
  production-path proof case; and a sharper native Windows acceptance
  condition. No new tool, dependency, package action, spec delta, harness,
  fixture, roadmap item, or lifecycle step is added.
- **Retained complexity:** the owner-confirmed frozen baseline and post-fix
  comparison; the launch-failure-versus-exit classification; the GNU-compatible
  `tar` attempt (required by the observed GNU/MSYS host); the Pi entry-guard fix
  and ENOENT-bounded fallback; and the canonical documentation correction. Each
  serves a named current requirement, safeguard, compatibility need, recovery
  path, or truthful-proof obligation.

### Owner decision required before correction

One exact decision remains: confirm this correction packet and authorize the
sequence `Change Update → Plan Review`.

1. **Pi launch path.** Correct the plan so the Pi fallback can actually launch
   the Windows Pi launcher: after the existing direct launch reports the command
   absent, resolve `pi` without emitting a misleading preflight failure, invoke a
   resolved Windows command script through the Kit's existing `ComSpec`
   boundary, keep today's behavior wherever `pi` already launches, and prove the
   real resolution-plus-launch path. Strengthen `Automated Evidence 4` and
   `Human Acceptance 1` so a known Pi/package state must receive the correct
   classification or recommendation, not merely output. Do not redefine which
   Windows Pi installations are supported; if that question arises, stop and
   return for an owner decision.
2. **Tar retry removal.** Remove the resolved-executable middle attempt from
   `design.md` Decision 2, `proposal.md` What Changes and `Automated Evidence
   3`, and `tasks.md` task 3; keep today's invocation first, then the
   GNU-compatible form with forward-slash operands, and report a genuinely
   missing `tar` accurately.

Preserved without change: the owner-confirmed four-part outcome and the frozen
pre-fix native Windows baseline; the standalone route and zero roadmap effect;
the no-op boundary where OSGK already works; archive-safety validation and
genuine failure codes; no caller-environment or Pi-package mutation; no bundled
`tar`, Windows CI, or Windows fixture; the deferred in-process extraction;
`skip_specs: true`; the Documentation Plan; `Automated Evidence 1`, `2`, and
`5`; and all non-goals.

After confirmation, Change Update edits only the existing planning artifacts
and this record; Plan Review then rechecks the affected surfaces and decides
stability. Implementation remains separately authorized and is not granted
here.

## External-Advisory Source Preservation Decision

Normal owning records are sufficient; no separate permanent packet is retained.
This record preserves each material finding, its evidence basis, the verified
current-source facts, the suggested bounded remedy, affected surfaces, the
minimum-sufficiency reconciliation, the preserved-meaning list, limitations,
and the correction route, which covers the packet's useful source reasoning for
the current decision and foreseeable reuse. Packet locator: owner-supplied
External Governed Work Packet for Plan Review Stage 1 presented in the
governing conversation on 2026-09-19, bound to `2d5ce13d…`. The packet remains
advisory and grants no lifecycle, mutation, stability, acceptance, or
implementation authority.

## Evidence and Acceptance Preview

- **Automated Evidence 1:** Ready. The frozen pre-fix Windows baseline remains
  proportionate and is part of the confirmed outcome; it is unaffected by both
  corrections.
- **Automated Evidence 2:** Ready. The launch-failure classification claim and
  its focused cases are unaffected.
- **Automated Evidence 3:** Requires the Finding 2 correction before stability —
  remove the resolved-executable case and align the expected fallback order with
  the corrected two-attempt sequence.
- **Automated Evidence 4:** Requires the Finding 1 correction before stability —
  prove the production resolution-plus-launch path and the correct classification,
  not merely that the command produces output.
- **Automated Evidence 5:** Ready. The affected groups keep their purpose, and
  it already anticipates shared-resolution changes in `openspec-preflight`.
- **Human Acceptance 1:** Requires the Finding 1 correction before stability —
  establish a known Pi/package state on the Windows host and require the correct
  compatibility classification or recommendation. No acceptance is inferred
  here.

## Bounded Re-Review After Change Update

- **Entry:** Automatic return from owner-authorized Change Update after the
  owner's "Approve" of the Stage 2 correction packet, verified in the presiding
  context.
- **Externally reviewed predecessor:** `2d5ce13d70227c64a2a3668513b47f81c59264cd`
  (published; preserved unamended).
- **Coverage: Bounded.** Only `design.md`, `proposal.md`, `tasks.md`, and this
  record changed; no new surface, owner, dependency, risk, acceptance method,
  or roadmap effect was introduced.
- **Stage 1 mode:** Context-integrated verification in the presiding context;
  no isolated reviewer was dispatched, because human entry and the
  bounded-correction rule both select context-integrated Stage 1.
- **Implemented finding labels:** `Review Finding 1`, `Review Finding 2`.
- **Changed paths:**
  - `design.md` — Decision 2 now states the two-attempt sequence and records why
    the resolved-executable attempt was removed; Decision 3 keeps the
    launch-failure-versus-genuine-failure distinction and repairs its wording;
    Decision 5 requires a non-reporting resolution lookup and invocation of a
    resolved Windows command script through the existing `ComSpec` boundary
    with one owner; Decision 6 records spawn-seam proof; Goals, Non-Goals, and
    Risks reflect the corrected boundary.
  - `proposal.md` — the two updater bullets, the Pi implementation surface,
    `Automated Evidence 3`, `Automated Evidence 4`, and `Human Acceptance 1`
    now match the corrected design.
  - `tasks.md` — tasks `3.1`, `4.2`, and `4.3` deliver the corrected behavior
    and proof.
  - `plan-review.md` — Stage 2 findings and dispositions, the owner decision,
    this bounded re-review, and the stability decision.
- **Invalidated and preserved claims:** the Finding 2 middle-attempt rationale
  and the Finding 1 resolver-only fallback are replaced. The confirmed
  four-part outcome, the frozen pre-fix native Windows baseline, the no-op
  boundary, archive safety, existing failure codes, the Documentation Plan,
  `skip_specs: true`, and all non-goals are preserved with their earlier
  support intact.
- **`skip_specs` reassessment:** unchanged — `true`. The corrected plan still
  restores existing accepted behavior, changes no accepted requirement or
  scenario, and has no schema-reported delta artifact (`deltaCount: 0`). Prior
  classification `true`; new classification `true`.
- **Same-context rewrite:** the materially revised planning targets were
  rewritten for directness before handoff; exact identifiers and conditions
  (`PATHEXT`, `ComSpec`, `--force-local`, `fileURLToPath`, `tool-unavailable`)
  were retained because they carry the decision.
- **Validation:** a fresh kit compatibility preflight passed
  (`@fission-ai/openspec@1.8.0`, doctor healthy) immediately before this
  correction mutation; `openspec status` reports `isPlanningComplete: true`;
  `openspec validate make-windows-launcher-diagnostics-accurate --strict`
  passes; `git diff --check` is clean.
- **Residual review:** no stale reference to the removed middle attempt remains
  except the explicit removal rationale, and the corrected surfaces introduce
  no new unqualified choice. The exact factoring of the non-reporting lookup
  and the command-script invocation (extending `resolveExecutable` or exporting
  a shared spawn helper) stays ordinary implementation latitude inside the
  approved boundary; a larger architectural change must return to Plan Review.
- **Evidence and acceptance status:** `Automated Evidence 1`, `2`, `3`, `4`,
  and `5` and `Human Acceptance 1` are now Ready; this supersedes the interim
  "requires correction" notes in the preview above. No acceptance is inferred.
- **Limitations:** native Windows behavior remains planned evidence, as the
  plan states.

## Stability Decision

The plan is **stable and Apply-ready**. `Review Finding 1` and `Review Finding
2` are resolved by the corrected plan; the owner-confirmed outcome, boundaries,
non-goals, Documentation Plan, and standalone roadmap relationship are
preserved; `skip_specs: true` remains coherent; and the affected evidence and
acceptance labels now support the corrected production path.

`2d5ce13d…` remains the externally reviewed predecessor and is preserved
unamended. This record finalizes into the single explicitly linked `update:`
successor whose parent is `2d5ce13d…`.

Plan stability grants no execution authority. A separate owner direction is
required to invoke `change-execute make-windows-launcher-diagnostics-accurate`.
