version: 1
kind: intent
record: idea
idea: optimize-harness-context-compaction
action: idea.intent
route: pursue now
date: 2026-10-29
session: 4051423e-757d-411b-9532-f72065f4de6d
source: improvements/features/optimize-harness-context-compaction/improvement.md and support-brief.md; specs agent-action-runtime, toolkit-installation, roadmap-development; the active idea packets; owner conversation of 2026-10-29
purpose: define and approve the owner's objective for earlier harness compaction, so research can settle how to achieve it
authority: owner, 2026-10-29, accepting the recommended scope (Pi only, the owner's own sessions, a 10% success bar) with "Approve", then approving the intent entry as presented with "Approve"
base: 07404af619165581ad06c4e0b5ae0048c2ba57bd
summary: Reduce the usage allowance consumed by the owner's own long governed Pi sessions (qualified openai-codex models) by compacting materially earlier (first candidate 150,000 active tokens) through Pi's native compaction, without losing continuity and without a new OSGK subsystem. Concerns Pi session behaviour in OSGK projects and the continuity guarantees in agent-action-runtime (compaction does not disqualify current state; summaries grant no authority); touches project-level Pi settings or the OSGK Pi extension, to be decided by research. Out of scope: Codex, kit installation or setup changes, user-global settings, other models, contained review sessions, pi-blackhole. Starts after the action framework cutover. State: intent approved; research questions open; no change exists.

## Objective
The owner's long governed Pi sessions use less allowance because they compact materially earlier with Pi's own compaction, so the same allowance covers more governed work without losing continuity. It is for the owner, working in their own OSGK projects.

## Boundaries
- In scope: Pi sessions in the owner's own OSGK projects, on the qualified `openai-codex` models.
- Out: Codex; changes to kit installation or setup (including preparing `.pi/settings.json` or `.codex/config.toml` for installing projects); user-global settings; other models and the contained review sessions OSGK starts; `pi-blackhole` and any alternate compaction model; any new OSGK CLI, service, store or summary format.
- Conversation summaries stay convenience state; repository records and owner direction remain the authority.
- The work starts after the action framework's cutover.
- The paired measurement runs are an experiment and need their own authorization later; approving this intent authorizes none.

## Definition of done
1. Done 1: In the owner's OSGK Pi sessions on the qualified `openai-codex` models, compaction triggers automatically once active context reaches the chosen threshold (first candidate 150,000 tokens), and never below it. — observed by: check
2. Done 2: Other models, contained review sessions and non-OSGK projects behave exactly as before. — observed by: check
3. Done 3: After compaction, a continuity canary passes: every item survives, and nothing pending becomes completed, advisory becomes accepted, or proposed becomes authorized. — observed by: check
4. Done 4: A long planning session crosses at least one compaction and keeps its objective, the owner's directions, its decisions and its unfinished work. — observed by: owner
5. Done 5: Three to five paired long sessions, current default against the earlier threshold, are recorded with input, cached input, output, compactions, correctness, lost state, owner corrections, and any request over 272,000 input tokens. — observed by: check
6. Done 6: No new OSGK subsystem exists and no user-global setting has changed. — observed by: check
7. Done 7: The owner has a readable decision to keep, adjust or revert the threshold, based on the paired runs. — observed by: owner

## Measures of success
1. Success 1: Total usage is at least 10% lower across the paired sessions. — confirmed: at completion
2. Success 2: No canary item is lost, and repeated work and owner corrections do not increase in the paired sessions. — confirmed: at completion
3. Success 3: In everyday use the owner notices no continuity loss in planning sessions, and the allowance lasts longer. — confirmed: in real use

## Open questions
1. Question 1: Settings route (Pi's per-model reserve override) or the OSGK extension trigger; does the larger reserve make summaries worse? — now
2. Question 2: Is 150,000 tokens the right threshold, and should planning and execution sessions use different thresholds? — now
3. Question 3: Which project-level Pi setting takes effect in the owner's projects, and how is it applied without the kit owning that file? — now
4. Question 4: Does Pi's compaction instruction need wording that preserves governed state? — now
5. Question 5: Support for Codex. — deferred (reopen when: the owner runs governed work in Codex)
6. Question 6: Shipping the setting to every project that installs the kit. — deferred (reopen when: the paired runs show a net benefit)
7. Question 7: Comparison with `pi-blackhole`. — deferred (reopen when: native compaction shows continuity loss)

## Evidence at hand
Supplied research report, entry 1 in `ideas/optimize-harness-context-compaction/research.md`.
