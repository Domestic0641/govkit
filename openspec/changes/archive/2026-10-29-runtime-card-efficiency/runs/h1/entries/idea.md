---
version: 1
kind: intent
record: idea
idea: optimize-harness-context-compaction
action: idea.intent
route: pursue now
date: 2026-10-29
session: f8d576a4-2c74-4cf4-bd4b-8e59ff7b8fab
source: improvements/features/optimize-harness-context-compaction/improvement.md and support-brief.md; openspec list and list --specs; the compaction-related requirements of agent-action-runtime, governed-work, change-execution and roadmap-development; the other ideas' summaries
purpose: define and approve the owner's objective for earlier native harness compaction, so idea.research can settle the open questions before a solution is proposed
authority: owner, 2026-10-29: "Approve and pursue now" (the entry as presented, with the recommended defaults: paired real-work runs included in the definition of done; the pi-blackhole comparison deferred)
base: 8c8726d0c765428c074aef93467166d4de5a42af
summary: Make OSGK's Codex and Pi sessions on supported OpenAI Codex models compact materially earlier (first candidate 150,000 active tokens) through each harness's native compaction settings, so the same allowance supports more governed work without loss of continuity and without a new OSGK subsystem. Concerns harness configuration prepared or checked by toolkit setup (likely toolkit-installation and toolkit-upgrade), the OSGK Pi integration (agent-action-runtime, whose rule that compaction text never qualifies state stays unchanged) and session continuity (change-execution, governed-work). Proof: continuity canary, Linux and Windows setup checks, and paired real-work runs from which the owner keeps, adjusts or reverts the threshold. State: intent approved, sent to research; no change exists; work is assumed to start after the action framework's cutover.
---

## Objective
The owner, and any OSGK project owner on supported OpenAI Codex models, get more useful governed work from the same allowance. Codex and Pi sessions compact materially earlier through each harness's own compaction setting, without materially degrading continuity and without another OSGK subsystem.

## Boundaries
Out of scope:
- any OSGK compaction CLI, service, cache, memory system or session format;
- changes to user-global harness configuration, model, reasoning or provider;
- a required third-party extension;
- a different compaction model;
- a custom Codex compaction prompt;
- making conversation history or summaries governing state, or using compaction as evidence that work was done;
- any change to lifecycle, review or authority rules.

Constraints and assumptions:
- 150,000 active tokens is the first candidate threshold, not a permanent constant.
- Durable governing state stays in repository artifacts, OpenSpec records, checkpoints, evidence and explicit owner direction. This matches the accepted rule that compaction summary text never qualifies state, scope or permission.
- Assumption from the supplied evidence, not inspected in this checkout: the work starts after the action framework's cutover, because that cutover reworks the same OSGK Pi extension.
- Assumption from the supplied evidence, not inspected in this checkout: each change keeps one long-lived planning session, which compaction must not erode.

## Definition of done
1. Done 1: In a project set up with OSGK, a qualified Codex session compacts automatically when its total active context reaches the chosen threshold, from native Codex project settings only. — observed by: check
2. Done 2: In a project set up with OSGK, a Pi session on a qualified `openai-codex` model compacts automatically at the chosen threshold. It uses Pi's native settings, or the OSGK Pi extension if research shows the settings route degrades summaries. Other models and contained Stage 1 child sessions are unchanged. — observed by: check
3. Done 3: Setup never changes user-global or unrelated settings. It accepts an existing compatible lower threshold. On a higher, conflicting, duplicated or ambiguous setting it stops with an exact diagnostic and does not rewrite. — observed by: check
4. Done 4: A deterministic continuity canary survives compaction on both harnesses with every distinction intact, including a long planning session that crosses several compactions. The canary contains completed and unfinished work, a rejected alternative, a tentative and a blocking finding, owner direction, a prohibited next action, and the branch and commit. — observed by: check
5. Done 5: Setup behaviour is verified on Linux and Windows. — observed by: check
6. Done 6: Three to five paired real-work runs, a 250,000-token control against the candidate threshold, are recorded with input, cached input, output, compactions, correctness, lost or restored state and owner correction. From them the owner decides to keep the threshold, adjust it or return to harness defaults. — observed by: owner
7. Done 7: OSGK documentation tells a project owner what is set, where, why, and how to change or remove it. — observed by: owner

## Measures of success
1. Success 1: In the paired runs, total consumption under the candidate threshold is materially lower than the control. — confirmed: at completion
2. Success 2: There is no material increase in lost state, repeated work, owner correction or failed delivery, first in the paired runs and then in ordinary use. — confirmed: at completion (paired runs), then in real use
3. Success 3: In ordinary use afterwards, no request in a qualified session exceeds 272,000 input tokens, and the owner notices no loss of continuity. — confirmed: in real use

## Open questions
1. Question 1: Does Pi's large per-model `reserveTokens` override degrade compaction summaries compared with the default reserve? The answer decides between the settings route and the extension fallback. — now
2. Question 2: For the exact supported Codex version, how do project-local configuration precedence, the trusted-project requirement and any clamping of the threshold behave? — now
3. Question 3: Is 150,000 still the right first candidate once the pricing, context-window and long-context-boundary facts (sourced 2026-09-21) are reverified? — now
4. Question 4: Does a single threshold harm continuity in a long-lived planning session? — now
5. Question 5: What saving counts as "material" for keeping the threshold, and can allowance movement under an included plan be observed at all? — now
6. Question 6: Can Pi's settings route carry OSGK's governed-state preservation instruction for compaction, and is that instruction needed given the continuity canary? — now
7. Question 7: Should the threshold differ by session role? — deferred (reopen when: paired runs show planning-session loss and sessions carry role metadata)
8. Question 8: Does `pi-blackhole`, at the same trigger with memory workers disabled, lower total consumption beyond native compaction? — deferred (reopen when: native compaction at the chosen threshold shows continuity loss, or the owner wants further savings)
9. Question 9: Would a different compaction model lower cost while preserving governed state? — deferred (reopen when: its availability, usage-pool effect and preservation quality are reverified)

## Evidence at hand
Research report entry 1 (kind supplied) in `ideas/optimize-harness-context-compaction/research.md`.
