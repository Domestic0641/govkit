---
version: 1
kind: intent
record: idea
idea: optimize-harness-context-compaction
action: idea.intent
route: pursue now
date: 2026-10-29
session: d2337bc3-39fd-4307-9900-1e21a20d7748
source: improvements/features/optimize-harness-context-compaction/improvement.md and support-brief.md; openspec list and list --specs; specs agent-action-runtime, toolkit-installation and live-behaviour-checks in full; every idea's summary
purpose: define the owner's objective for earlier native compaction of long OSGK sessions and send it to research
authority: owner, 2026-10-29, "Appprve" (taken as accepting the recommended answers to the discovery questions, as stated back to the owner) and "Yes" to the intent entry as presented
base: 3a1a4b977631eae7fbcab7d9efe0be59c4d46fa6
summary: Make long OSGK sessions in Pi and Codex on supported OpenAI models compact at about 150,000 active tokens instead of near the full context window, using only each harness's native settings, delivered as a kit feature that OSGK setup prepares and checks in the project, so the same usage allowance covers more governed work without losing continuity. Concerns toolkit-installation (project-owned harness settings) and agent-action-runtime (Governance state qualification across compaction). Experimental threshold, decided by paired real-work runs. Intent approved; awaiting research; no change exists.
---

## Objective
Long OSGK sessions keep up to about a million tokens of conversation and only compact near the limit, so every model call re-sends history the next step does not need and spends allowance on it. For owners running OSGK through Pi or Codex on supported OpenAI models, long sessions should compact at about 150,000 active tokens, so the same allowance covers more governed work without losing continuity. It is delivered as a kit feature: OSGK setup prepares and checks each harness's own compaction settings in the project, with no new OSGK machinery.

## Boundaries
- No OSGK compaction CLI, service, cache, memory store or session format.
- No user-global configuration changes; no changes to model, reasoning or unrelated settings.
- Summaries never become governing state; repository records stay authoritative.
- 150,000 is an experimental value, not a permanent constant.
- `pi-blackhole`, alternate compaction models and per-role thresholds are deferred.
- No claim of a fixed allowance increase.
- Work starts only after the action-framework cutover.
- Approving this intent creates no change and authorizes no implementation, configuration change, experiment or paired run; each needs its own later approval.

Assumptions: Codex stays in scope as the supplied packet designs it (the owner did not say whether they run OSGK in Codex; "Pi only" was offered as a revision and not taken). Likely value: lower usage on long sessions; essentially no effect on sessions that never reach the threshold.

## Definition of done

1. Done 1: Pi sessions on qualified `openai-codex` models compact once active context reaches 150,000 tokens, from native settings alone, and not at 149,999. — observed by: check
2. Done 2: Codex sessions compact at 150,000 through the project `.codex/config.toml` with `total` scope. — observed by: check
3. Done 3: Setup prepares missing settings, accepts a compatible lower value, and stops with an exact diagnostic on a higher, duplicate or conflicting value, changing nothing else. — observed by: check
4. Done 4: Other models and contained Stage 1 child sessions are unchanged. — observed by: check
5. Done 5: After compaction, a continuity canary keeps every protected distinction: completed vs unfinished work, a rejected alternative, tentative vs blocking findings, owner direction, and a prohibited next action. — observed by: check
6. Done 6: Governance state still qualifies after the more frequent compactions, as `agent-action-runtime` requires. — observed by: check
7. Done 7: A long planning session keeps what it needs across compactions. — observed by: owner
8. Done 8: Three to five paired 250k vs 150k real-work runs are recorded, and the owner decides to keep, adjust or revert the threshold. — observed by: owner

## Measures of success

1. Success 1: Total consumption across the paired runs is at least 10% lower with the 150k trigger, price-weighted, with cached input counted once. — confirmed: at completion
2. Success 2: No material increase in lost state, repeated work, owner corrections or failed delivery. — confirmed: at completion, and again in real use
3. Success 3: Requests above 272,000 input tokens become rare. — confirmed: at completion
4. Success 4: In ordinary use, the owner's allowance visibly stretches further on long-session work. — confirmed: in real use

## Open questions

1. Question 1: Does Pi's large per-model reserve degrade summary quality or length compared with the default? — now
2. Question 2: Can the governed-state preservation instruction be supplied through native settings, or would it need extension code? — now
3. Question 3: What are the current Codex threshold semantics, clamping, precedence and trusted-project behaviour on the supported version? — now
4. Question 4: Which models qualify, and what are their context windows? — now
5. Question 5: Do the packet's local claims hold: the Pi extension gates, Stage 1 isolation and the roadmap links? — now
6. Question 6: Should `pi-blackhole` be compared with native compaction? — deferred (reopen when: native compaction is shown to lose needed continuity)
7. Question 7: Should the threshold differ by session role? — deferred (reopen when: the planning session loses continuity at 150k)
8. Question 8: Should an alternate compaction model be used? — deferred (reopen when: a candidate's availability and quality can be reverified)

## Evidence at hand
Supplied research report entry 1 in `ideas/optimize-harness-context-compaction/research.md`: the improvement packet and support brief that arrived with the idea. They cite official Pi and Codex documentation for the native settings and OpenAI pricing for token-sensitive usage. The 150k choice rests on an illustrative cost model, not a measurement, and the 5–25% savings ranges are hypotheses. This checkout lacks the Pi extension, `.pi/settings.json` and the two linked roadmaps, so those claims are unverified here.
