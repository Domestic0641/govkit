# CWS watchdog and canary qualification readiness

Use the established testing approach: focused mechanical checks, bounded real
journeys, monitored usage, full sanitized traces and direct assessment. Reuse
prior evidence whose code, assumptions and claims still apply. No new budget
enforcement or capture platform is required. The first launch failed before subject creation. A separately approved
second assignment qualified the live stop path; no canary has run.

The earlier preparation added an unsupported prerequisite: token and modeled-credit
limits enforced before consumption. That prerequisite is withdrawn. Its installed-code
observations remain useful, but absence of a provider budget switch does not block
preparation. The earlier document is preserved at `eb5c28706cec2274be717090ae499b49aa5de170`.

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
That manifest records the earlier inspection, not current run readiness or authority.
Installed code supports bounded interface findings, not proof that the daemon
uses those exact bytes or that a model actually ran.

## Observed capability and remaining gates

| Requirement | Current observation | Readiness |
| --- | --- | --- |
| Exact source and placement | OpenSpec 1.8.0 preflight/Doctor and generic placement passed at the source commit; actual startup cwd and `PASEO_AGENT_CWD` passed `--verify-session`. Initial source worktree was clean. | Passed for preparation only. |
| Proposed model and reasoning | Paseo 0.8.0 `provider models codex --json` lists `gpt-6.1-sol` with `medium`. Local Codex CLI reports 0.159.0. | Available requested settings; no selected or independently observed subject runtime exists. |
| Time and turn bounds | Existing HardWatchdog starts its deadline before dispatch, makes deadline terminal, bounds cancellation/cleanup and refuses later turns. Retained synthetic checks cover that controller and fake-CLI adapter decisions. | Synthetic evidence reused; actual stop, terminal exclusion and cleanup remain unqualified. |
| Token and credit bounds | Earlier rounds checked unique provider response usage after each terminal turn, stopped before another turn when a cap would be exceeded, and retained a within-turn breach as terminal failure. Last usage alone is not a unique cumulative ledger. | Use the established monitored accounting. Observe available usage during a turn and reconcile after terminal output. Stop on a breached limit or missing required accounting; send no next turn. Do not claim that consumption cannot overshoot. |
| Credit calculation | The retained Task 28 assessment uses 50/5/250 modeled units per million uncached input/cached input/output tokens. | Freeze the calculation before dispatch. If retained, label it modeled units, not current model prices or an account debit. No price claim or provider-level budget control is needed. |
| Full visible trace | Earlier rounds retained private native rollouts and exported sanitized paired JSONL. Curated `logs` output is narrower; absence of a public JSON export does not invalidate the existing route. | Reuse native-rollout capture and the existing turn projection. Verify the new subject's capture during bounded unscored qualification before scored dispatch; do not substitute curated logs for required primary traces. |
| Sanitized projection | Existing `scripts/project-sanitized-session-turns.py` checks ordered source ordinals, call/output ordering, privacy exclusions, hashes and exact gzip/part reassembly. It reports unpaired calls. | Reusable downstream projection; it neither obtains a native rollout nor proves capture completeness. Required gaps must be assessed before admitting a run. |
| Fixtures and prompt identity | A14/B13/C12 remain in the prepared protocols. One clean unscored watchdog fixture and exact proposed prompt are now prepared. | See the [watchdog assignment](cws-watchdog-protocol.json). No subject has launched; A/B/C fixtures and actual subject-session observations remain future work. |
| Run permission | Preparation approved; scored runs remain separately gated. | No A/B/C run approval or nested reviewer assignment. |

These findings are limited to the inspected launcher/provider path. They do not
prove that no other supported mechanism exists. No credentials, private
settings, raw rollouts or unrelated agent logs were inspected or retained.

## Evidence to reuse and limits to retain

The [Task 28 frozen protocol](task28-journey-protocol.json) and
[assessment](task28-journey-assessment.md) supply the established usage and
capture methods. Reuse EV-CWS-03/08's passing runtime and adjacent checks while
their code, assumptions and claims remain unchanged. Repeat only invalidated
proof. Current CWS decisions need their own A14/B13/C12 observations; earlier
behavioral results cannot prove the changed semantics.

Task 28's 190.518-second turn and late stop remain a failure. The current
reviewed CWS plan therefore requires verified live watchdog behavior before
scored dispatch. Retain the three bounded journeys, full sanitized primary
traces with explicit gaps/cutoffs, direct per-claim assessment and the separately
qualified independent challenge. Preserve failures; add no scorer or replacement
run. These are the existing plan obligations, not new setup requirements.

## Smallest live watchdog qualification to prepare

Use the existing HardWatchdog and Paseo adapter, without a new controller or
scorer. The one permitted kind of prequalification is a bounded unscored
over-deadline observation. It is apparatus evidence and contributes no A/B/C
behavioral score.

1. Use the established monitored accounting and private native-rollout capture
   route. Freeze usage allowances and the modeled-unit calculation before live
   approval. Count unique provider responses; do not add repeated cumulative
   usage events. Missing accounting or an exceeded cap ends the affected run;
   no subsequent turn or replacement is allowed. A pre-consumption token/credit
   barrier is neither required nor claimed.
2. Prepare one clean disposable fixture from the named source. Register its exact
   workspace without starting an agent. Freeze its commit, paths and empty agent
   occupancy. Use real supported startup/session identity; do not override
   identity environment variables. This qualification is not a replacement for
   an earlier failed canary.
3. Propose one primary turn with a 10,000 ms generation deadline and 15,000 ms
   maximum cleanup, with no retries or subsequent primary turn. Proposed requested
   settings are Codex `gpt-6.1-sol`, medium reasoning. Freeze the monitored token
   and modeled-credit allowance, capture method and exact prompt before live approval.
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

The [watchdog assignment](cws-watchdog-protocol.json) records the approved
single attempt and its terminal launch failure. The owner approved the earlier
4,000,000 monitored input-token and 50 modeled-unit ceilings, retaining one
turn, a 10-second deadline, 15-second cleanup and no retries. Requested Codex
mode `default` was rejected before subject creation. Available modes reported
by the launch error were `auto`, `auto-review` and `full-access`. No selected or
independently observed subject runtime exists.

The fixture remains clean at `d7ba7f71fb05c293f99fbf598d7132b1916e5754`, with
zero occupants and no private governance state created. The controller refused
another turn. No stop or provider transcript exists because no subject was
created. The [controller capture](session-transcripts/cws-watchdog-20261002/capture-manifest.json)
retains the failure; it does not qualify the live watchdog or primary capture path.

## Current status and next action

The first attempt remains terminal and preserved. The owner separately approved
one new `auto` assignment with the same limits. Its [assessment](cws-watchdog-auto-assessment.md)
and [protocol](cws-watchdog-auto-protocol.json) record a running subject at the
deadline, one actual stop, authoritative idle within cleanup, late-wait exclusion
and refusal of another turn. The native primary trace and usage were retained.
Task 30.7 is complete within those observed stop conditions.

The subject's confirmation tool call failed at `bwrap` before the intended sleep.
The fixture remained clean, with no private governance state. That failure is
retained; no further watchdog run is needed to qualify the observed stop path.

The owner directed reuse of the previous approach. Task 28 used `full-access`
with an instruction-level no-edit rule and post-turn checks. Installed source
maps that mode to danger-full-access rather than the failed workspace-write
sandbox. Current [Canary A protocol](cws-canary-a-protocol.json) therefore proposes
full-access, with the same monitored accounting/native capture method and
qualified watchdog. This is a run-setting choice, not a new implementation or
claim that the unlaunched A subject has executed successfully.

The owner approved A and preauthorized B/C with the established JSONL method.
All three primary attempts are now terminal and idle. The [assessment](cws-canary-assessment.md)
and [machine summary](cws-canary-results.json) preserve A's budget-feasibility
stop, B's pending-response continuity miss and C's preparation scope mismatch.
No complete passing group is claimed, and no retry or replacement ran.

The earlier no-canary restriction is superseded by that exact primary grant;
it did not change the governed workflow entry. The grant is consumed by the
three attempts. Primary/controller/producer JSONL, gzip archives, turn/part
indexes, manifest hashes, cutoff, exclusions and missing behavioral coverage
are retained. No new capture platform or broad implementation rerun was added.
Tasks 30.9–30.13, predecessor reconciliation, independent challenge, owning
Change Review and HA remain pending. Return the terminal outcomes and unrun
assertions to owning review before any new paid assignment.
