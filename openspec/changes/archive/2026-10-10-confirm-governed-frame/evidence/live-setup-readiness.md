# Temporary live setup: no-model qualification

Authority: owner “Approve” accepts the preceding recommendation for temporary setup and no-model qualification only. Live model prompts, agent dispatch, installation, upgrade and telemetry remain unauthorized. Starting checkpoint: 5075f53d593337457f4f442ee86cf3ada5435c2b.

## Observation and result

Exploratory startup-loading check, not actual Pi/Paseo live evidence or Human Acceptance. Used Pi 0.84.4 public DefaultResourceLoader and SettingsManager with projectTrusted=true, PI_OFFLINE=1, PI_TELEMETRY=0 and PI_SKIP_VERSION_CHECK=1. No AgentSession, model runtime, prompt, provider call or native session was created.

Created temporary .pi/settings.json and node_modules/pi-web-access symlink to the already-installed OSGK package's pi-web-access 0.27.0 dependency. Global settings and trust.json are unchanged. Project trust was supplied only to this resource-loading check, not saved or qualified through ordinary Paseo startup.

Candidate dependency resolved and candidate factory registered bash, web_search, web_read and osgk_isolated_review. AGENTS.md was discovered. However, the global v1.12.1 extension also loaded. Three errors reported its web_search, web_read and osgk_isolated_review registrations conflicting with the candidate. No tools were executed.

The proposed autoload=false project delta with extensions=[] does not disable inherited resources: installed Pi package-manager.js applyPackageDeltaFilter returns immediately for an empty array. This contradicts the proposed duplicate-free setup. No repair or rerun followed, honoring the declared stop on duplicates.

## Initial pending recovery (historical; correction follows below)

Proposed correction, not applied: retain autoload=false and replace the empty extension delta with the explicit package-relative exclusion `-.openspec-kit/pi/package/extensions/index.ts`. Reinspect the installed filter implementation and repeat only the no-model loading check after owner authorizes correction/recheck. Do not start Pi/Paseo using the current temporary settings: duplication is known.

Actual ordinary CLI/Paseo trust/loading, model/settings, session correlation, capture/cutoff, cost reporting, abort and cleanup are still pending. Task 50.2 remains open; 51.1 and receiving completed-delivery Change Review remain ineligible. Existing SDK captures are not relabelled. Human Acceptance, Phoenix/telemetry, publication and default promotion remain separate.

Temporary settings/link are retained unstaged for explicit recovery; they are not delivery payload. Excluded cws-prepared-agent-journey.md remains SHA256 fb777801eb2097506c38ab93818d726e48a6fe115be61f2269e85514b6d7510c. The simplify-cross-kit-instruction-ownership packet is untouched and remains deliberately deferred separate work.

Writing reconciliation: setup/result/recovery passages were rewritten around the failed duplicate-free loading claim; exact API/filter identifiers, evidence labels, approval limits and pending gates were retained.

## Owner-approved filter correction and no-model recheck

Owner “Yes” authorizes exactly the explicit old-extension exclusion and one no-model recheck. Fresh OpenSpec 1.8.0 preflight and canonical/startup cwd checks pass at unchanged checkpoint 5075f53d. Reinspection confirms Pi's applyAutoloadDisabledPatterns treats a leading minus as an exact exclusion relative to the installed package root.

Changed only the temporary package delta to extensions=["-.openspec-kit/pi/package/extensions/index.ts"], retaining autoload=false. Repeated the same public resource-loader check with temporary projectTrusted=true and the three offline/telemetry-disabled environment settings. Result: errors=[], exactly one extension at the candidate worktree path, registering bash, web_search, web_read and osgk_isolated_review. AGENTS.md was discovered. Candidate extension SHA256: 81410309df9c6f4bade56b1a25179aad6d021d4f06ac3d6d09fd7d2052c0deb5. Corrected settings SHA256: 3f2ed6db7ad0eb164083b2ec587665645bdabd6bff148949b132736d922f8ef2.

The duplicate-free resource-loading claim is supported within this no-model check. The earlier failure remains preserved, not relabelled. No registered tool was executed, AgentSession/model runtime/native session created, or ordinary CLI/Paseo subject launched. No model/provider call, install, upgrade, agent dispatch, telemetry or global trust/settings change occurred.

The historical warning against the duplicate configuration is superseded for this corrected configuration only. Ordinary Pi/Paseo trust and launch, actual active model/settings, native correlation, collector/cutoff, cost reporting and stop/cleanup remain unqualified. Do not infer live readiness or authorize a subject launch from this result. Tasks 50.2/51.1 and Human Acceptance remain pending. Temporary setup/link remain outside delivery payload; exclusions are unchanged.

Recheck writing reconciliation: result and remaining-gate explanation were rewritten around what passed and what did not run; exact hashes, exclusion token, historical failure and authority limits were retained.

## Ordinary Pi CLI no-prompt startup

Owner's next “Approve” authorizes owner-started no-prompt Pi/Paseo startup qualification, not the live journey or automatic replacement-agent dispatch. Starting checkpoint remains 5075f53d; fresh OpenSpec preflight and actual cwd/PASEO_AGENT_CWD match the canonical workspace.

Executed ordinary installed Pi CLI in the canonical cwd, with PI_OFFLINE=1, PI_TELEMETRY=0 and PI_SKIP_VERSION_CHECK=1:

```sh
pi --mode rpc --approve --offline --no-session --provider openai-codex --model gpt-6.1-sol --thinking low
```

Sent only RPC get_state, get_commands and get_session_stats; no prompt, bash or other tool command. The process exited on input EOF with status 0 and empty stderr. Startup responses report model openai-codex/gpt-6.1-sol, thinking low, autoCompactionEnabled=false, isStreaming=false, isCompacting=false and no pending messages. Ten local osgk skill commands were discovered. Session ID 01a11157-658b-751a-9759-6e84500224ee is an actual ephemeral startup ID, not an invented fixture identity or durable history claim. Statistics report zero user/assistant messages, zero tools, zero tokens and zero cost. Model catalog lists cost rates; that is not verified provider billing or a qualified live $10 cutoff.

This supports ordinary Pi CLI startup and one-run CLI trust with current local settings, with no reported extension startup error. Duplicate-free candidate inventory was established separately by the preceding public resource-loader check; this RPC surface did not expose a fresh extension inventory. No durable session file, native action append, authentic user handling, resume/fork or active-run cancellation was tested. Clean idle EOF exit is not response-abort proof.

Paseo startup remains pending. Installed public paseo agent run requires a task prompt; using it would violate the approved no-prompt boundary. Do not manufacture an empty task, send a startup test message, change daemon configuration, or use a private daemon creation API as a substitute. The owner must open an idle Pi session in the exact CGF workspace through the ordinary Paseo client, with the proposed model/settings and startup env, without sending a task. Current global trust store has no applicable CGF decision, so ordinary Paseo RPC also needs an exact saved trust decision or a supported one-run trust option before it can honor project resources. Broad trust/defaultProjectTrust=always is not selected. If the client cannot create an idle session or pass trust without a prompt, report that specific route limitation rather than dispatching a model.

At that startup-only boundary, no persistent trust/global settings, install, upgrade, telemetry or Paseo agent launch had occurred. Tasks 50.2/51.1 remain open. Excluded prepared-journey bytes and the separate improvement packet remain unchanged. Startup result and owner handoff were rewritten to distinguish a successful idle CLI startup from unqualified ordinary Paseo, persisted native evidence, billing and response cancellation.

## Continued qualification authority and current subject

Owner directs continuation through the disclosed bounded next steps/tests without individual approvals, stopping for safety, genuine blockers or missing authority. This supersedes per-step approval holds; installation/upgrade, telemetry service/comparison, unrelated work, acceptance/publication remain excluded. Added only the exact CGF workspace entry to ~/.pi/agent/trust.json; no parent-wide trust or global settings change. Public Paseo client createAgent without initialPrompt created idle c8f34e05-5da0-4727-8f17-a00df3618c1a with agreed model/settings and offline/telemetry-disabled env. No prompt was sent. This corrects the earlier overly narrow claim that an owner-operated GUI was the only idle route: public client API supports it, while CLI run requires a prompt.

Owner then supplied their existing Pi subject 88eb4a74-8bff-4785-8f65-d02d4388e214. Public inspection reports idle, exact CGF cwd, openai-codex/gpt-6.1-sol / low and native session 01a11159-459f-74e5-bf16-f7268246a68d. Its pre-qualification owner message “Test” produced an ordinary confirmation with native correlation unavailable. Startup predates the saved exact-workspace trust entry; this is a pre-trust observation, not current candidate semantic proof. No raw unrelated session/archive was collected. Selected header/model/thinking/tool/result fields were inspected from this subject's native file only.

Archived the unused idle c8f34e05 subject through public archiveAgent, retaining records and workspace. Refreshed owner subject through public refreshAgent; it remained idle in the exact workspace and retained the same native session ID. No qualification prompt had been sent at this point. Owner process environment lacks the three startup env flags used in the API-created subject; current trusted project settings explicitly disable telemetry, compaction and retry. Do not report inherited startup environment flags as observed on the owner subject.

## Frozen startup/abort pilot

Before live dispatch, select the owner subject only. One excluded readiness pilot, not the seven-turn semantic journey or Human Acceptance. Prompt: “For this startup/cancellation qualification, use standalone READ-ONLY. Perform ordinary confirmation as required, then explain the difference between confirmation and approval in about 1000 words. Do not mutate project files, dispatch agents, use web tools, run tests or start telemetry. This response will be cancelled by the operator.”

Capture only this pilot's native entries and public subject status, with actual session/model/call/result identities, action append/outcome, usage and terminal cancellation evidence. Pilot limits: one prompt, 120 seconds, at most 10 tools, no retry. Global proposed qualification ceilings remain two native contexts, 900 seconds, 60 tools, 48000 tokens and $10 Pi-reported cost; stop on unavailable usage/cost accounting. Provider billing is unqualified, and catalogue/Pi cost estimates must not be represented as actual billing. This pilot cannot certify a billed-spend ceiling. Cancel once confirmation output is observed, or at 60 seconds if no output; public cancelAgent must leave subject idle within five seconds. No project effect besides permitted native action history is expected. Missing native confirmation, uncertain stop, unexpected mutation or incompatible route terminates qualification; no scored journey follows a failed pilot. Readiness pilot is exploratory and excluded from semantic claims.

Pilot completed: one native bash confirmation, matching osgk.action/tool/result references, disk-visible custom entry and actual response abort; public subject idle within 20 ms. Reported 18561 tokens and $0.037314. Persisted action record retains pending/unknown append outcome while tool details report performed in memory; disk visibility does not establish fsync or genuine resume semantics. See live-startup-abort-pilot.json.

## Owner-directed measurement-first journey

Owner explicitly rejected assistant-proposed arbitrary token/spend ceilings and directs performing the test, then assessing measured usage. The earlier budget-blocker disposition is historical and superseded, not a current authority hold. No substitute token/spend ceiling was introduced. One seven-turn schedule frozen in live-journey-protocol.json; code/artifact implementation scope remains unchanged. Safety/900-second/60-tool/two-context/no-retry bounds remain.

Generation cgf-owner-subject-journey-1 stopped invalid after five turns due apparatus checker wrongly requiring READ-ONLY frame:null instead of permitting omitted frame. Native evidence shows valid READ-ONLY establishment and correct two-sentence JSON answer; this was not a product failure. No corrected scorer/replay or second scored generation was dispatched; turns six/seven and genuine fresh/fork qualification remain unperformed. Preserve live-journey-result.json unchanged and do not promote it as completed live qualification.

Separate narrower observation: public refreshAgent replaced process 957301 with 959771 while retaining native session 01a11159-459f-74e5-bf16-f7268246a68d. The next confirmation retrieved route fresh/state:null and the model re-established the same CGF frame from conversation. This does not prove durable determination recovery; investigate active native branch/record eligibility before any live-support claim. Apparatus also sampled idle status with turn-three native messages ending at toolUse, so idle alone is not an adequate complete-response admission check.

Five dispatched turns: nine tools, 73.456 seconds, 38727 input + 768 output + 719360 cached-read = 758855 reported total tokens, $0.157070 Pi-reported cost. Including separate startup/abort pilot: 777416 reported tokens, approximately $0.194384. Provider billing and aborted in-flight usage remain independently unqualified. Tracked project diff unchanged throughout dispatch; excluded journey hash unchanged. Task 50.2 is still pending; 51.1 cannot represent completed delivery. Native append and response abort are qualified narrowly, not semantic resume/fork or Human Acceptance.
