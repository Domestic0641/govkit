## Why

At the original planning baseline, installing OSGK required a second, user-global Pi extension selection. That selection couples unrelated repositories and can mismatch projects using different Kit releases; bundling the existing extension makes each project's Kit the single version choice.

## What Changes

- **BREAKING:** Replace ordinary separate OSGK Git-package installation with release-bundled, project-local activation, subject to Pi trust and observed loading.
- Manage one thin local discovery entry with the existing release manifest and updater; refuse collisions and preserve unrelated Pi settings.
- **BREAKING:** Remove OSGK main-agent and isolated-review web tools and `pi-web-access`; recommend optional project-selected web access instead.
- Replace separate package-tag recommendations with bundled-source integrity, host compatibility and truthful loading diagnostics.
- Provide one-time, explicitly authorized legacy selection migration and recovery. Kit file installation never silently administers global packages, trust or running sessions.
- Preserve automatic per-input Governance, native action/Bash/session integration, progress guidance and bounded Stage 1 review without web.
- Use Pi 0.84.4 as the minimum, admit compatible later releases through the existing protocol/source/session checks, and report actual incompatible interfaces rather than exact-version mismatches.
- Make the normal human guide cover the Pi-integrated setup; keep diagnostics and legacy transition/recovery in one distributed agent runbook.

## Capabilities

### New Capabilities

None. This changes existing distribution and integration contracts rather than adding an extension-management capability.

### Modified Capabilities

- `distribution-boundary`: one managed project-local entry and same-release extension; retire separate plugin distribution contract.
- `toolkit-installation`: deliver bundled integration and report readiness without separate OSGK installation.
- `toolkit-upgrade`: safely add/update the entry, protect incoming new paths, and report bundled compatibility.
- `openspec-runtime-integration`: project-local source identity, optional independent web, truthful diagnostics and web-free Stage 1.
- `governed-review`: remove mandatory sanctioned web from OSGK profiles while retaining selection, containment and manual fallback safeguards.
- `agent-action-runtime`: minimum Pi eligibility with retained native-context, history and workspace safeguards.
- `release-readiness`: bind bundled extension/protocol to the Kit asset rather than prepare a separate Git-package recommendation.

## Impact

Implementation targets include `.openspec-kit/pi/package/extensions/index.ts`, protocol and compatibility preflight, updater managed-path/transformation logic, `.openspec-kit/distribution.txt`, `scripts/osgk-release-bundle.mjs`, root package metadata and `.pi/settings.json`. The leading entry is `.pi/extensions/osgk.ts`; exact thin syntax remains mechanical. Documentation targets and test rationale are in design.md. No generated OpenSpec integration or global OpenSpec runtime changes are planned.

## Confirmed outcome and authority

The first useful result is one trusted compatible project loading its own bundled OSGK extension exactly once, without an OSGK Git-package installation or OSGK web dependency. The complete outcome includes safe release installation/upgrade, multiple-project isolation, truthful compatibility, and practical legacy transition/recovery. Files alone do not establish loading or session continuity.

Standalone relationship: the owner approved this route after disclosure that `cli-agent-actions` supplies the supported Pi-through-Paseo context but no packaging item. This change does not advance its items, modify sequence/dependencies or claim measured/default promotion. Overlapping extension/action sources must preserve accepted behavior. No improvement packet is adopted or manufactured.

The complete owner-visible explanation approved on October 10, 2026 is preserved in [planning context](planning-context.md#approved-planning-explanation). Approval source: the owner's next message, “I approve and please observe the additional guidelines,” followed by Temporary Supplemental Planning Instructions. Those preferences require numbered working increments, independently verifiable checkboxes, short feedback cycles and proportional proof; they grant no implementation authority.

Authorized sequence: qualify OpenSpec and existing Paseo placement; scaffold and author only this change's first plan/support; validate; create `initiate:` checkpoint; automatically enter Plan Review. Excluded: implementation, package acquisition/removal, settings/trust changes, model dispatch except separately qualified review authority, session operation, release and publication. Plan Review still owns its reviewer-selection decision. No reviewer pair is selected by this plan.

### Approved correction on October 11, 2026

After the completed delivery review and guide feedback, the owner approved the
minimum-version policy with retained compatibility guards. The same correction
addresses the requested normal human setup and agent-owned integration/migration
guidance, as qualified in findings.md under PSP-CR-H-02 through -04. Keep the
standalone outcome and all prior safety boundaries. Change Update returns to
Plan Review before qualified Execute and the originating Change Review. This
approval grants no global upgrade, download, credential, real-model, host-session,
publication or completion effect. Original approvals and evidence remain history.

## Evidence and Acceptance Plan

Primary real-use scenario: an owner installs or upgrades one project through the normal verified Kit route, then a separately approved trusted Pi-through-Paseo startup loads that project's bundled source exactly once. The owner does not perform a second OSGK package installation. Later observations extend this to a second Kit version, an unrelated repository and one bounded legacy-host transition.

### Automated Evidence 1: Bundled source has no OSGK web dependency

Use existing extension/isolated-review fixtures and import/package inspection. Expected: Governance tools and hooks remain, no OSGK `web_search`/`web_read` registers, no removed dependency is needed, and child tool inventory remains repository-read only with arbitrary resource discovery disabled. Fixtures prove registration and child contracts, not actual normal loading.

### Automated Evidence 2: Release and updater manage the local entry safely

Extend existing distribution/updater/release fixtures only for the incoming entry, its digest/mode/source, fresh install, old-to-new new-path collisions, managed replacement and unrelated settings preservation. Expected: exact payload/state, safe refusal before overwrite, no global Pi effects. Existing repository-shaped fixtures are necessary because manifest and committed-base behavior depend on repository shape.

### Automated Evidence 3: Compatibility diagnostics remain read-only and truthful

Focused preflight cases cover absent Pi, below-minimum/malformed versions, eligible newer versions and incompatible protocol/API state, correct source, missing/drifted entry or extension, identifiable legacy global/local/direct-path conflicts, malformed/unknown configuration and no live evidence. Expected: source/configuration readiness is distinct from loading; no install/downgrade workaround, package/trust write or false positive. Unsupported unknown selection stays indeterminate. Include an `autoload:false` delta both with and without its matching global base: the orphan is a residual project-package selection, not harmless disabled configuration. Distinguish recognized installed-consumer integrity from exact source-development qualification without consumer state; neither fabricate release identity nor universally bypass consumer integrity.

### Automated Evidence 4: Non-web isolated-review safeguards survive

Reuse the existing adapter fixture for exact owner-selected supported pair, provider/auth, fixed cwd/packet, fresh in-memory child, permitted repository tools, disabled inherited resources, runtime identity, output validation, timeout/cancellation/disposal and manual failure. Expected: no substitution or automatic host web inheritance. Do not rerun paid reviewer trials solely to prove web removal.

### Automated Evidence 5: Supported startup loads the bundled source

This claim needs separately authorized host observation, not a deterministic
fixture. Pi 0.84.4 is the minimum baseline; requalify the revised runtime contract
at that baseline and one available newer stable Pi version. Reuse unchanged
isolation/migration evidence for its exact conditions. No version matrix or
universal future compatibility is claimed. Paseo's observed versions are not
an exact host pin; qualify its actual workspace/startup contract. Pair actual
startup and effective OSGK tool
`sourceInfo` with the public native SDK's complete extension inventory and
loader diagnostics under qualified equivalent inputs, following design.md and
planning-context.md “Paired loading proof realization.” Record trust, settings,
package availability and launch differences, and distinguish direct observations
in each process from cross-process inference. A registered tool alone is
insufficient; unknown equivalence or relevant offline omissions leave proof
inconclusive. Expected early result: intended native entry/interface without
another OSGK package, mandatory web or model inference. Preserve unproved exact
Paseo-process cardinality for final isolation qualification. Consumer installation
and applicable native confirmation/session evidence remain required later;
model-bound confirmation requires its own approval. Reuse valid unchanged early
loading evidence without claiming it proves the installed-consumer journey.

### Automated Evidence 6: Project isolation and legacy cutover work in their observed scope

Separately authorized observations compare two participating projects/worktrees with distinct Kit extension sources and one designated unrelated repository. Exercise one approved legacy-host cutover if disposable supported package/configuration observations cannot faithfully prove it. Expected: respective actual loaded bundled sources, no competing legacy instance after approved restart/reload, and zero loaded OSGK instances in the unrelated repository. Dependent old projects, filter-only declarations and independent global resources must be dispositioned before restart after global removal; fresh session qualification is required. Tool-name cardinality alone is insufficient; pre-cutover sessions remain unqualified until addressed. Where hosting RPC cannot enumerate resources, use complete native loader inventory paired with actual Paseo tool-source provenance only under documented equivalent inputs. State the cross-process limit; unknown selectors, relevant missing/skipped packages, unequal inputs or stale sessions prevent complete isolation qualification. Unobserved same-process cardinality is not passed or waived. Record partial results and residual dependencies honestly.

### Human Acceptance 1: One integrated installation journey

After stable Change Review, the owner uses or inspects the demonstrated normal install/upgrade and startup journey. Expected: the Kit supplies its matching extension, the normal guide covers the Pi-integrated path and ordinary trust prompt, users can update compatible harnesses, optional web research is understandable, and detailed diagnostics belong to the agent. Earlier planning approval is not acceptance.

### Human Acceptance 2: Bounded migration and recovery are practical

After stable Change Review, present pre/post inventory and one approved observed or safely representative transition, including preserved unrelated settings and any unconverted projects. Expected: an agent can follow the dedicated canonical runbook and present understandable grouped approval/results, preserved unrelated resources and explicit recovery/remaining-session limits; the normal new-user guide does not require the legacy procedure. An unresolved migration cannot be presented as completed.

### Proof Method Gate

Decision: whether native project discovery and existing release/updater machinery deliver isolation and safe transition. Select focused existing fixtures plus the smallest separately approved supported-host observations. Inspection cannot prove actual loading; fixtures cannot prove cross-project host selection or live cutover. Introduce no new test framework, scorer, persistent proof venue or migration state. Existing expensive Pi/updater/release groups retain distinct contract value; narrow changed cases first and run affected integration only when ready. Consult `docs/testing.md` and `scripts/test-inventory.mjs`; update group rationale where web/package assumptions change. Stop/reframe if repeated setup does not approach loading/cutover, host boundaries are unknown, or proof requires broader unapproved effects. No controlled scored experiment is warranted.

Evidence limitations: advisory sources and focused tests were inspected, not run as delivery proof. Current executables report Pi 0.84.4/Paseo 0.8.0, but this session does not certify the proposed entry, trust, host package inventory or migration. Freeze each later host observation's exact targets, predicted result, failure/inconclusive criteria, authority, limits and cleanup before effects; no blind retry after uncertain package/session outcomes.


### Approved three-host pre-rollout evidence correction

The owner approved final reconciled candidate qualification on Linux VPS,
Windows laptop and Windows remote desktop before immediate rollout. Evidence
5–6 now require the three host-specific observations in design.md “Three-host
qualification before immediate rollout”: ordinary candidate installation and
normal loading/source census, real Governance continuation and Bash correlation,
one actual isolated review, and safe session reopen/fresh qualification. Existing
Evidence 1–4 and historical failures/Windows skips remain. This is bounded added
proof for the existing outcome; no product/specification, architecture, roadmap
or migration permission changes. Each agent qualifies exact local effects and
model choice before operation. Human Acceptance follows the combined return to
Change Review. The approved sequence is Update -> Plan Review -> prepare/publish
three host handoffs; actual observations require receiving Execute admission and
local operational authority. Completion/release/rollout remain separate.


## Approved reviewer availability correction

The owner chose `gpt-6.1-sol`, reasoning `low`, for the Linux contained-review operational check and directed removal of arbitrary OSGK reviewer-model limits. After the exact correction briefing, the owner replied “Approve”. This authorizes removal of the artificial model-name list from the adapter and canonical profile guidance, while retaining provider/authentication, reasoning validation, repository-read containment, runtime identity checks and cleanup; Update → Plan Review → Execute → originating Review; and a corrected product checkpoint followed by resumed Linux qualification and published evidence/handoffs before Windows proceeds. Existing host effect and practical budget authority remains; no production rollout, acceptance, archive, main merge, broader provider support or new reviewer framework is authorized.

Evidence 4 additionally checks an available model outside the former list, unavailable exact-ID refusal and malformed input refusal, retaining all existing non-model safeguards. Evidence 5–6 must use the corrected product checkpoint; the original Linux SDK/install receipt remains historical proof at its recorded source. Human Acceptance remains pending for the final combined result.
