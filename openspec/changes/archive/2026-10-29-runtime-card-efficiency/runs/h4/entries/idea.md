---
version: 1
kind: intent
record: idea
idea: optimize-harness-context-compaction
action: idea.intent
route: pursue now
date: 2026-10-29
session: acc76199-8183-4d20-a55e-e186c690cf8a
source: improvements/features/optimize-harness-context-compaction/improvement.md and support-brief.md; openspec list and list --specs; openspec/config.yaml; every idea's summary; spec toolkit-installation in full; the compaction requirements located in governed-work and agent-action-runtime
purpose: Define and approve the owner's objective for compacting long Codex and Pi sessions earlier through native harness mechanisms, and send it to research
authority: Owner, 2026-10-29: "Yes approve" (accepting the six recommended answers to the discovery questions), then "Approve" (approving this intent entry as presented)
base: cd12c4b72fdd2c3840e5eff202bd289da32de4cd
summary: Make long-lived OSGK sessions in Codex and Pi compact materially earlier through each harness's native compaction mechanism, set in project-local harness configuration (.codex/config.toml, .pi/settings.json) that kit setup may prepare or check, so the same allowance supports more useful governed work without continuity loss or a new OSGK subsystem. Concerns toolkit-installation (which must be amended, since it now excludes session configuration changes) and touches the OSGK Pi integration covered by agent-action-runtime; respects governed-work's no-memory-subsystem rule. Starts after the action framework's cutover. Intent approved 2026-10-29; research next; no change exists.
---

## Objective
Long-lived OSGK sessions in Codex and Pi compact materially earlier, using each harness's own native compaction mechanism, so the same allowance supports more useful governed work without degrading continuity and without building a new OSGK subsystem. It is for the owner and other OSGK users running governed sessions in Codex or Pi with supported OpenAI models.

## Boundaries
In scope:
- Project-local harness configuration only, for Codex (`.codex/config.toml`) and Pi (`.pi/settings.json`).
- Kit setup may prepare these settings when absent, accepts an existing effective threshold at or below the chosen one with compatible semantics, and stops with an exact diagnostic on a higher, duplicated, conflicting or ambiguous setting; it never silently rewrites them. This extends the current `toolkit-installation` boundary, which excludes session configuration changes, so that spec must be amended.

Out of scope (non-goals):
- Any OSGK compaction tool or service, cache, memory, session format or usage database.
- User-global harness configuration, and model, reasoning or provider changes.
- Replacing native Codex or Pi compaction.
- Making conversation history or compaction summaries authoritative governing state.
- Changing lifecycle, review or authority rules.
- Claiming a fixed increase in weekly or five-hour allowance, or treating the threshold (150,000 is the candidate) as a permanent constant.
- A custom Codex compaction prompt, or a different compaction model.
- Models other than the qualified ones, and contained Stage 1 child sessions.

Constraints and assumptions:
- Work starts after the action framework's cutover.
- Summaries remain convenience state; durable governing state stays in repository artifacts, records, checkpoints, evidence and owner direction (consistent with `governed-work` and `agent-action-runtime`).
- Setup behaviour must hold on Linux and Windows.
- Assumption: usage is token-sensitive and repeated context consumes allowance even when cached, per the harness and pricing facts in the supplied evidence (inspected 2026-09-21, to be reverified).

## Definition of done
1. Done 1: Codex sessions on qualified models auto-compact at the chosen threshold, counted on the total active context, from the project settings alone. — observed by: check
2. Done 2: Pi sessions on qualified `openai-codex` models compact proactively once at the threshold, and not one token below it. — observed by: check
3. Done 3: Other models, incompatible projects and contained Stage 1 child sessions behave exactly as before. — observed by: check
4. Done 4: Setup prepares absent settings, accepts compatible same-or-lower settings, stops with an exact diagnostic on conflicting, higher, duplicated or ambiguous settings, and leaves user-global and unrelated settings untouched, on Linux and on Windows. — observed by: check
5. Done 5: A deterministic continuity canary (completed and unfinished work, a rejected alternative, a tentative finding, a blocker, an owner direction and a prohibited next action) passes after compaction: the continued session still classifies every item correctly. — observed by: check
6. Done 6: A long planning session keeps its continuity across compactions. — observed by: check

## Measures of success
1. Success 1: Across 3–5 paired real-work runs (a 250,000-token-threshold control against the chosen threshold), total token use is at least 10% lower. — confirmed: in real use
2. Success 2: In the same runs, lost state, repeated work, owner correction and failed delivery do not increase. — confirmed: in real use

The paired runs are an experiment that needs its own later authorization.

## Open questions
1. Question 1: What should the starting threshold be (150,000 active tokens is the candidate)? — now
2. Question 2: Should Pi use native per-model settings (`compaction.modelOverrides`) or the OSGK extension fallback, and does the larger reserve degrade compaction summaries? — now
3. Question 3: Can either harness's native settings carry a governed-state preservation instruction, and is one needed? — now
4. Question 4: Do the version-sensitive harness facts hold for the supported versions: Codex compaction keys and scope semantics, project-configuration precedence and trust, and Pi `modelOverrides`? — now
5. Question 5: How can setup identify the effective Codex project configuration, and what must the `toolkit-installation` amendment cover? — now
6. Question 6: Does `pi-blackhole` lower total consumption beyond native compaction at the same trigger? — deferred (reopen when: native compaction shows continuity loss, or saves less than 10%)
7. Question 7: Should the threshold differ by session role, for example longer context for planning sessions? — deferred (reopen when: the long-planning-session check shows continuity loss)

## Evidence at hand
Supplied research report, entry 1 in `ideas/optimize-harness-context-compaction/research.md`.
