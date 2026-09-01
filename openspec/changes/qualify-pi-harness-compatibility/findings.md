# Execution findings

## PI-EXEC-001 — admitted Pi journey rejected valid OAuth readiness

- **Status:** Blocking; requires Change Update and renewed Plan Review.
- **Observed:** The single admitted integrated Pi journey used no-session Pi
  0.84.4 with explicit `openai-codex/gpt-5.6-sol` and medium thinking. Its
  sequential Stage 1 and Fresh Reader calls both failed before child creation
  with `osgk-isolated-review-failed:required-provider-unavailable`.
- **Cause:** The adapter treated `ModelRuntime.checkAuth()` as if it returned a
  status object. Pi 0.84.4 declares `Promise<AuthCheck | undefined>`; a present
  `AuthCheck` contains `type` and optional `source`, not `status`. The
  `auth.status !== "ready"` condition therefore rejects valid OAuth. The CLI
  auth check and parent Pi call independently established provider readiness.
- **Boundary:** No child or child tool started, no result was admitted, and no
  mutation or lingering process was observed. Fail-closed behavior worked, but
  neither isolated role ran, so the confirmed outcome is not delivered.
- **Proof invalidated:** Adapter feasibility, both isolated-role support
  claims, the integrated journey, fallback comparison, joined portability
  scenario, and completion.
- **Proof preserved:** OpenSpec admission; Pi identity; explicit parent runtime;
  shared discovery; lifecycle reconstruction; npm lookup; narrow interface;
  adapter loading; and focused static tests.
- **Required route:** Do not repair or retry during this execution. Change
  Update must authorize the exact runtime-contract correction and a renewed
  admitted journey, followed by stable Plan Review before Execute resumes.

### Plan Review disposition

- **Disposition:** Accepted as a bounded plan-changing delivery correction.
- **Corrected meaning:** Preserve the original run as terminal `invalid`;
  correct only the Pi 0.84.4 `AuthCheck` presence/absence interpretation;
  require focused known-answer requalification; then permit one successor with
  a new identity and the same frozen assignments. A further semantic failure
  has no successor.
- **Review result:** Stable. The correction preserves provider exclusivity,
  isolation, tools, packets, profiles, runtime truth, failure handling,
  privacy, non-goals, and acceptance. It adds no retry framework or broader
  mechanism.
- **Return route:** Resume Change Execute under the owner's still-applicable
  execution Direction, beginning with corrected tasks 3.4 and 3.5.

## Change Review findings at delivery `80359aa`

### PI-CHANGE-S1-001 — timeout and cancellation do not cover the child lifecycle

- **Source:** One-shot isolated Stage 1, selected and requested
  `gpt-5.6-sol` with medium reasoning from the controlling Plan Review;
  actual runtime identity was not independently exposed.
- **Finding:** The adapter links timeout and parent cancellation to the prompt,
  but authentication, resource loading, and session creation remain outside
  that abort race. It also does not immediately handle an already-aborted
  parent signal. A stalled setup phase can therefore outlive the declared
  timeout and retain the active-call lock.
- **Stage 2 disposition:** Accepted as blocking and classified as a local
  implementation/evidence correction. The stable plan already requires full
  timeout, cancellation, termination, and cleanup behavior, so no protected
  planning or roadmap meaning changes.
- **Required correction:** Apply the linked abort/timeout contract to every
  awaited setup and prompt phase, handle pre-abort immediately, and add
  deterministic executable coverage for setup/authentication stall, prompt
  timeout, mid-run cancellation, and cleanup before lock release.

### PI-CHANGE-S1-002 — completion exceeds preserved branch evidence

- **Source:** The same isolated Stage 1 review of the full delivery and
  `133c74e..80359aa` diff.
- **Finding:** The recorded controlled failure rejected an unsupported model
  before child creation, so it did not satisfy task 6.1's injected child
  failure. The Pi adapter tests are source assertions rather than executable
  failure-path checks, and the principal Toolkit Sync fixture does not contain
  the canonical adapter source, leaving its install, upgrade, collision,
  drift, removal/recovery, and preservation branches unproved for this asset.
- **Stage 2 disposition:** Accepted as blocking and classified as a local
  implementation/evidence correction. It implements existing tasks 3.4, 5.3,
  6.1, and Automated Evidence 2, 4, and 6 without changing their meaning.
- **Required correction:** Add bounded executable adapter dependency tests and
  an adapter-bearing Toolkit Sync fixture, exercise the exact required failure
  and lifecycle branches, and preserve case-level commands, observations,
  cleanup/tree results, and limitations in `evidence.md`.

The unrelated improvement-packet formatting failure is rejected as a blocker
for this change: the offending packet and assertion already exist at baseline
`133c74e` and neither changed in this delivery.

### Correction disposition

- **PI-CHANGE-S1-001:** Closed. One linked controller now covers runtime
  creation, authentication with Pi's supported signal option, resource reload,
  session creation, and prompt. Pre-abort is handled immediately, an active
  child is aborted before disposal, and a session that resolves after setup
  timeout is disposed without admission.
- **PI-CHANGE-S1-002:** Closed. The focused test executes the adapter with
  injected dependencies for AuthCheck presence/absence, pre-abort,
  authentication timeout and lock release, child failure, mid-run
  cancellation, malformed output, and late-session cleanup. Toolkit Sync's
  primary source fixture now contains the canonical adapter, so its install,
  upgrade, collision, drift, recovery, checkpoint, and preservation matrix
  exercises the actual projection branch.

## Change Review stability decision

The bounded context-integrated return review found no additional item. The
correction preserves the registered tool's narrow public schema and production
defaults while making its dependencies executable under deterministic tests.
It changes no provider, model, reasoning, tool, cwd, packet, session, output,
distribution, Toolkit Sync ownership, documentation, or acceptance contract.
Both accepted findings are closed, archive applicability remains clean, and
the delivery is ready for the two explicit Human Acceptance decisions. Review
grants no acceptance or completion authority.

## Human Acceptance feedback correction

### Feedback Item 1 — Stage 1 needs Codex-equivalent web availability

- **Source:** Owner feedback during Human Acceptance.
- **Concern:** Repository-only Pi Stage 1 cannot independently discover
  current alternatives, upstream behavior, or best practices needed by some
  Deep and Adversarial reviews, while Codex reviewers ordinarily have public
  web search/read available.
- **Disposition:** Accepted as a blocking plan correction. The Stage 1 profile
  will expose sanctioned public web search/read in each qualified harness,
  with provenance and no shell networking, private/authenticated access,
  executable downloads, mutation, or external writes. Fresh Reader remains
  packet-bound and web-free.

### Feedback Item 2 — Pi must not hardcode the Stage 1 reviewer pair

- **Source:** Owner feedback and explicit confirmation `go ahead`.
- **Concern:** Pi's fixed Sol-medium mapping bypasses the canonical owner
  selection surface even though the adapter accepts model and reasoning.
- **Disposition:** Accepted as a blocking plan correction. Resolve the
  controlling plan's exact supported pair first, use an exact current owner
  choice only when the plan is silent, and otherwise ask. A conflict routes
  plan correction; producer configuration never selects or substitutes.

### Feedback Item 3 — Fresh Reader configuration must have one owner

- **Source:** Owner feedback and explicit confirmation `go ahead`.
- **Concern:** Repeating Terra-low in the Pi adapter creates a second model
  policy instead of consuming the same canonical Fresh Reader configuration
  as Codex.
- **Disposition:** Accepted as a blocking plan correction. Keep Fresh Reader
  automatic, separate, packet-bound, and comprehension-only, but define its
  pair once in the canonical profile and make every harness mapping consume
  it.

## Corrected-plan review finding

### PI-PLAN-S1-001 — public web search/read has no qualified backend

- **Source:** Context-integrated Stage 1 review of the feedback correction at
  checkpoint `2af32c4`, using the installed Pi 0.84.4 package documentation,
  SDK declarations, and project extension inventory.
- **Finding:** Pi can register a narrow custom tool, but the installed Pi API
  exposes no built-in general public-search tool and this workspace supplies no
  reusable web/search extension. The corrected plan promises sanctioned public
  search/read without selecting a search service, URL-reading mechanism,
  credential contract, provenance contract, or network protections such as
  private-address and redirect rejection. Execute would therefore have to make
  an unreviewed dependency and security decision or claim a capability it has
  not actually provided.
- **What remains stable:** Controlling-plan-first Stage 1 model selection,
  owner selection only when the plan is silent, the ask-on-ambiguity rule, and
  one canonical Fresh Reader pair consumed by both harnesses are coherent and
  implementable. Fresh Reader remains web-free.
- **Stage 2 disposition:** Correction authorized by the owner's “implement your
  recommendation” Direction. Change Update specifies a pinned, attributed
  adaptation of only `pi-web-access@0.27.0`'s OpenAI/Codex-auth search path,
  result-scoped hardened reading, no broad extension installation, no other
  provider or credential, and no automatic fallback. Closure remains pending
  renewed Plan Review.

### PI-PLAN-S1-002 — corrected web plan leaves four execution decisions open

- **Source:** Isolated Focused Stage 1 at checkpoint `59af6e7`, selected from
  the controlling plan as `gpt-5.6-sol` with medium reasoning.
- **Accepted findings:** The Pi selector matrix is not explicit; direct URL
  fetching does not prevent connection-time DNS rebinding; network/resource
  and untrusted-content limits are incomplete; and the evidence plan does not
  separately prove Codex and Pi web behavior.
- **Stage 2 disposition:** Blocking bounded correction. Define Pi parity with
  the canonical Codex Stage 1 matrix; keep search and read behind the official
  hosted-search endpoint rather than opening arbitrary URLs; add fixed budgets
  and untrusted-evidence rules; require separate Codex and Pi proof; preserve
  the complete upstream MIT notice; and record hosted search as an additional
  same-selected-model Responses call whose generated prose is not local proof.
- **Execution disposition:** Closed. The adapter implements the exact matrix,
  hosted-only boundary, budgets, untrusted-evidence handling, complete notice,
  and harness-specific proof without direct URL networking.

### PI-CHANGE-S1-003 — delivered hosted-web boundary was not fail-closed

- **Source:** Isolated Change Review of delivery `8b9c48d`, selected from the
  controlling plan as Sol-medium.
- **Accepted batch:** A recovered web-tool error could still admit a labeled
  advisory; hosted read could return and authorize unrelated citations; Fresh
  Reader duplicated its pair in adapter code; the MIT notice omitted the year;
  and evidence overstated executable/live detail.
- **Correction disposition:** Closed in bounded Execute remediation. A shared
  failure state rejects the entire result, read filters to the exact cited URL
  and never expands from read output, the adapter consumes the canonical
  profile marker, the complete 2025 MIT notice is present, focused tests execute
  failure and mixed-source cases, and live command/result evidence is recorded.

## Owner resolution of hosted architecture decision

- **Source:** Owner architectural Direction following the Paseo-host Plan Review stop.
- **Disposition:** The custom Paseo provider-command wrapper is rejected as the default. Route precedence is fixed: bounded `pi-subagents` qualification, then automatic fallback to packaging the existing narrow adapter as one installed Pi-native OSGK plugin. A wrapper is unavailable unless both routes are disproved and a later reviewed owner decision selects it.
- **Preserved evidence:** The failed Paseo session proves project-local adapter discovery is insufficient in hosted RPC entry. Successful native Pi isolation and adapter behavior remain applicable because activation/distribution, not child semantics, failed.
- **Route:** Change Update, renewed Plan Review, then—only if stable—the already-authorized bounded Execute sequence.

### PI-PLAN-S1-005 — plugin architecture correction lacked complete package and proof contracts

- **Source:** Automatic isolated Focused Plan Review at `30aea9e`.
- **Accepted batch:** Package/distribution ownership was incomplete; install/protocol/recovery facts were undeclared; Route A's probe and rejection threshold were overloaded; Paseo retained an unnamed configuration escape; obsolete proof and acceptance were not fully invalidated.
- **Correction:** Canonicalize kit-owned `openspec-governance-kit-pi` under `.openspec-kit/pi/package/`; bind exact release/integrity and protocol/preflight contracts; use a finite source/injected/two-live-call table; remove all Paseo correction authority; invalidate every architecture-dependent prior claim and require successful plugin-backed Human Acceptance.
- **Route:** Change Update and bounded renewed Plan Review. No implementation is authorized by this finding.

### Owner distribution correction — use the canonical Git release tag

- **Source:** Owner Direction during partial execution.
- **Disposition:** Replace public npm publication with exact immutable Git-tag installation from `Domestic0641/openspec-governance-kit`.
- **Preserved:** Route B, child semantics, fixed interface, protocol handshake, explicit user installation, preflight, and direct/Paseo proof boundary.
- **Invalidated:** npm identity/version/integrity/publication, package lock, nested npm manifest, and the npm-publication blocker recorded at `04c1f69`.
- **Route:** Change Update -> bounded Plan Review -> Change Execute.

## Owner correction: coarse timeout observation and no copied-web recovery

- **Source:** Owner Direction during active Execute, confirmed after disclosure of the exact protected-planning effects and lifecycle sequence.
- **Disposition:** Accepted as a blocking bounded plan correction within the existing Pi compatibility outcome.
- **Timeout boundary:** Diagnostics may report only setup-versus-review timeout, elapsed time, and a coarse last-activity category derived from events Pi already emits during normal execution. Polling, new progress instrumentation, transcript capture, partial-output admission, and deeper child-stage tracing remain excluded.
- **Deep-import boundary:** Failure of the exact pinned `pi-web-access@0.27.0` private import or its narrow facade contract is a stop. OSGK must not restore, recreate, adapt, or vendor the copied web implementation or add a compatibility shim.
- **Preserved meaning:** The ten-minute ceiling, parent cancellation, cleanup, web budgets, policy facade, provider/model restrictions, broad-tool exclusion, fallback behavior, standalone outcome, roadmap relationship, and Human Acceptance meaning remain unchanged.
- **Route:** Change Update -> renewed Plan Review -> Change Execute -> Change Review.

### PI-EXEC-RELEASE-003 — release inventory omits an existing test

- **Source:** Focused pre-publication check after current identity surfaces moved to `v1.5.4`.
- **Result:** `tests/release-command.test.mjs` failed its exact inventory assertion because existing `tests/plan-review-preflight-task.test.mjs` is absent from `scripts/test-inventory.mjs`.
- **Disposition:** Blocked outside this correction's exact release-identity effects. The reviewed sequence requires a stop on failed qualification and grants no authority to change unrelated release inventory.
- **Preserved:** No tag was created or pushed, no user package was upgraded, and no Paseo or global configuration changed. The 16 focused Pi adapter tests passed.

### PI-EXEC-RELEASE-004 — clean release clones lacked the declared runtime dependency

- **Source:** Retried `./osgk-release --patch` after unrelated branch separation.
- **Result:** Release qualification reached the fast suite but `tests/pi-isolated-review.test.mjs` could not resolve declared runtime dependency `pi-web-access`; the disposable clean clone had not installed root package dependencies.
- **Disposition:** Apply the reviewed dependency-installation proof directly: add one no-scripts, no-lock, no-audit, no-fund `npm install` release phase before tests and document/test that phase. This changes no release identity, publication destination, dependency, plugin behavior, or external effect.
- **Preserved:** Qualification created and pushed no tag. All preceding OpenSpec checks and 154 other fast tests passed.

### PI-EXEC-RELEASE-002 — dependency-backed candidate needs a successor release identity

- **Source:** Execute stop after dependency-backed local implementation and proof at `26096c2`.
- **Disposition:** Owner authorized Change Update to select a successor immutable tag and publication/upgrade sequence. Select `v1.5.4`, the next unused patch after immutable `v1.5.3`.
- **Correction:** Bind every current identity surface and the exact qualified checkpoint to annotated tag `v1.5.4`; publish only that tag, verify it canonically, explicitly upgrade the user Pi package, then run the pending direct/Paseo evidence. Preserve all historical tags and evidence.
- **Boundary:** No branch push, merge, GitHub Release, npm publication, force operation, other ref, credential/trust/provider/Paseo configuration mutation, acceptance, or completion.

## Human Change Review of two end-to-end Pi sessions

### PI-CHANGE-S1-004 — empty Fresh Reader payload is admitted as a valid result

- **Source:** Human-entry Change Review of Pi session `01a05cdc-faf4-78f8-ac64-70742d630fa0`, supplied by the owner after two end-to-end governed changes.
- **Observed:** The final `fresh-reader` invocation completed in 3.069 seconds and returned exactly `Fresh Reader Result:` with no substantive payload. The adapter admitted it because output validation requires only the label prefix and maximum size.
- **Assessment:** Blocking local implementation defect. Plugin loading, child creation, termination, cleanup, and label routing succeeded, but an empty labeled result does not satisfy the fixed profile's requirement to return one comprehension result and cannot support documentation evidence. The defect is bounded to shared child-output admission and its focused tests; it changes no plan, roadmap, profile, provider/model, web, timeout, dependency, release, or acceptance meaning.
- **Disposition:** Accept as an implementation-only correction within the stable plan.
- **Required correction:** Reject a label followed only by whitespace for both Stage 1 and Fresh Reader, preserve the existing maximum-size and exact-label checks, and add focused known-answer coverage for empty and non-empty labeled payloads. Reuse the two session records without rerunning either completed end-to-end change; repeat only the affected child-output admission check.
- **Route:** Change Execute remediation -> originating Change Review.
- **Status:** Resolved. The adapter now rejects a required label followed only by whitespace for both profiles while preserving exact-prefix and size checks. Focused known answers admit substantive Stage 1 and Fresh Reader results and reject empty labeled payloads; 16/16 adapter tests pass.

### Originating Change Review of `PI-CHANGE-S1-004`

- **Coverage / mode:** Bounded, context-integrated. Only shared output admission, its focused known answers, and owning records changed; no second isolated reviewer was dispatched.
- **Verification:** The production check requires the exact profile prefix, non-whitespace content after its colon, and the existing maximum size. Both profiles exercise empty rejection and substantive admission. The complete focused adapter suite passed 16/16 after exact dependency preparation; strict OpenSpec validation and `git diff --check` pass.
- **Preserved evidence:** The owner-supplied end-to-end sessions remain valid for plugin activation, web behavior, isolation, termination, findings, lifecycle completion, and archive results. The empty Fresh Reader result is excluded from comprehension evidence, and neither completed change requires rerun.
- **Result:** `PI-CHANGE-S1-004` is closed. No new finding, plan correction, roadmap effect, or additional proof obligation remains. Delivery is stable and acceptance-ready; Human Acceptance 1 and 2 remain pending and are not inferred.

### PI-EXEC-RELEASE-001 — published patch tag disagrees with plugin identity

- **Observed:** Immutable `v1.5.1` points to `b3a13c1`, while its protocol, preflight, documentation, and plugin constant name `v1.6.0`.
- **Cause:** The publication override waived lifecycle prerequisites, but execution failed to run the essential candidate-identity consistency check before tagging.
- **Effect:** The package is present but production preflight cannot recognize installation from the published tag. No compatibility or completion claim is valid from `v1.5.1`.
- **Correction:** Preserve `v1.5.1`; consistently bind the corrected candidate to `v1.5.2`; validate all identity surfaces before publishing the superseding tag.
- **Route:** Change Update -> bounded Plan Review -> Change Execute -> Change Review. The owner authorized the complete repair sequence.
