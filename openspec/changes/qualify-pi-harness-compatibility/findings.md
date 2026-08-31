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
