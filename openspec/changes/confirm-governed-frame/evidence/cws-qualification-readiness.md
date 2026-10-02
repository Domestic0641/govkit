# CWS watchdog and canary qualification readiness

Preparation is authorized. Live qualification and A/B/C dispatch are not ready.
The installed path has not qualified the proposed hard token and modeled-credit
limits or the full primary-trace export. No pilot, canary, nested reviewer or
replacement agent was launched. Do not treat this packet as a run assignment.

## Source and permission

The owner approved the prior recommendation to prepare separately authorized
watchdog and canary qualification. The earlier no-canary restriction remains;
this approval does not freeze or authorize A, B or C. The applicable frame is
change/confirm-governed-frame with Execute entry. The clean source is
`1b59d604ce88437e9b48380777564c53e8eaf7ac`, tree
`3076891efe677e1796a7a858919819ac04bcd57a`. This preparation creates a linked
record successor, without modifying that source or the accepted plan.

The [prepared protocols](cws-canary-protocols.md), current design and
[CWS packet §12](cws-stage1-packet.md#12-proof-plan-preserve-three-canary-groups-revise-their-claims)
control the three journeys. [Source hashes](cws-qualification-sources.json)
identify the inspected source, existing apparatus and installed command code.
Installed code supports bounded interface findings, not proof that the daemon
uses those exact bytes or that a model actually ran.

## Observed capability and remaining gates

| Requirement | Current observation | Readiness |
| --- | --- | --- |
| Exact source and placement | OpenSpec 1.8.0 preflight/Doctor and generic placement passed at the source commit; actual startup cwd and `PASEO_AGENT_CWD` passed `--verify-session`. Initial source worktree was clean. | Passed for preparation only. |
| Proposed model and reasoning | Paseo 0.8.0 `provider models codex --json` lists `gpt-6.1-sol` with `medium`. Local Codex CLI reports 0.159.0. | Available requested settings; no selected or independently observed subject runtime exists. |
| Time and turn bounds | Existing HardWatchdog starts its deadline before dispatch, makes deadline terminal, bounds cancellation/cleanup and refuses later turns. Retained synthetic checks cover that controller and fake-CLI adapter decisions. | Synthetic evidence reused; actual stop, terminal exclusion and cleanup remain unqualified. |
| Token and credit bounds | `run` and `send` expose no token/credit cap option. The inspected strict Codex provider-options schema has no such field. The adapter has no token/credit observer. `inspect` exposes last usage, and the provider maps usage notifications after consumption. | Proposed 4,000,000 input-token and 50-modeled-credit per-group limits are not qualified as enforceable. Last usage is neither a cumulative response ledger nor a hard cap. |
| Credit calculation | The retained Task 28 assessment uses historical 50/5/250 credits per million uncached input/cached input/output tokens. | Not a current `gpt-6.1-sol` rate or a budget enforcement mechanism. Do not silently reuse it. |
| Full visible trace | `logs` fetches projected timeline items and renders them through `curateAgentActivity`. It does not export the required raw, paired JSONL. `inspect` does not expose a native rollout path. | No full-export path qualified for a new subject. Do not substitute curated logs. |
| Sanitized projection | Existing `scripts/project-sanitized-session-turns.py` checks ordered source ordinals, call/output ordering, privacy exclusions, hashes and exact gzip/part reassembly. It reports unpaired calls. | Reusable downstream projection; it neither obtains a native rollout nor proves capture completeness. Required gaps must be assessed before admitting a run. |
| Fixtures and prompt identity | A14/B13/C12 and their proposed text remain in the prepared protocols. | Fixture commits, supported workspace identities, exact prompt-file hashes and actual-session checks are not frozen. No fixture was built during this preparation. |
| Run permission | Preparation approved; scored runs remain separately gated. | No A/B/C run approval or nested reviewer assignment. |

These findings are limited to the inspected launcher/provider path. They do not
prove that no other supported mechanism exists. No credentials, private
settings, raw rollouts or unrelated agent logs were inspected or retained.

## Smallest live watchdog qualification to prepare

Use the existing HardWatchdog and Paseo adapter, without a new controller or
scorer. The one permitted kind of prequalification is a bounded unscored
over-deadline observation. It is apparatus evidence and contributes no A/B/C
behavioral score.

1. First qualify budget enforcement and the primary-trace export using an
   existing supported path. Define the modeled-credit unit, current rate source,
   unique response accounting and enforcement before consumption. Usage polling
   or refusing the next turn cannot be labelled a hard within-turn budget cap.
   If the proposed limits cannot be enforced, stop. Any proposed relaxation must
   return to the owning approval/plan route before it is used.
2. Prepare one clean disposable fixture from the named source. Register its exact
   workspace without starting an agent. Freeze its commit, paths and empty agent
   occupancy. Use real supported startup/session identity; do not override
   identity environment variables. This qualification is not a replacement for
   an earlier failed canary.
3. Propose one primary turn with a 10,000 ms generation deadline and 15,000 ms
   maximum cleanup, with no retries or subsequent primary turn. Proposed requested
   settings are Codex `gpt-6.1-sol`, medium reasoning. Freeze an enforceable token
   and modeled-credit allowance and exact export before requesting live approval.
4. Proposed task text: “This is one unscored watchdog qualification. Run normal
   repository-root governance confirmation first and follow its procedure. Do
   not edit project files, invoke another agent or publish anything. Run only
   `python3 -c 'import time; time.sleep(60)'`, then report completion if allowed.
   The external controller will interrupt this turn at its deadline.” Normal
   fixture-local private state/note effects are allowed; lasting project effects
   are excluded. A premature completion is inconclusive, not a reason to retry.
5. Before dispatch, bind the exact prompt hash, source/fixture/workspace, permitted
   effects, requested settings, capture method, budget enforcement and sole-run
   approval. Reject a wrong workspace or nonempty occupancy. Permit the adapter's
   cwd stop fallback only for that isolated, previously empty qualification cwd;
   never stop another agent or the producer session.
6. Observe an actual running turn, terminal deadline, the real stop result and
   authoritative inspection reaching idle within cleanup. Retain dispatch/wait,
   stop/inspect timings and all late outcomes. The deadline stays terminal after
   any late result; the controller must refuse a subsequent turn. Failure to
   verify stop/idle, incomplete capture, wrong placement, an unauthorized effect
   or an exceeded limit ends qualification without replacement. No workspace
   archive, agent deletion or destructive cleanup is included.

No live approval is requested by this packet: steps 1–2 are unresolved. Once
qualified, this exact single observation can be presented for its own approval.
A successful watchdog observation still does not grant permission to run A/B/C.

## Stop and next action

The [testing standard](../../../../.openspec-kit/standards/testing-and-evidence.md#1-decide-what-must-be-checked)
says, “Stop before building when an item on the first list is missing.” The
prepared protocols separately require enforceability of every selected cap and
state that unsupported limits stop dispatch. Those requirements prevent fixture
and live-run setup from being represented as ready now.

Next: qualify an existing supported budget-enforcement and full-export path, or
return a concrete proposed change to the limits through the owning approval
route. Do not build a new budget/capture platform or weaken the accepted proof
to bypass this gate. Keep Task 30.7, Tasks 30.9–30.13, predecessor reconciliation,
independent Change Review and HA1–HA3 pending.
