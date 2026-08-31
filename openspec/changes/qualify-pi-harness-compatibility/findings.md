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
