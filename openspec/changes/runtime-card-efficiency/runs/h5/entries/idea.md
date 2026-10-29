---
version: 1
kind: intent
record: idea
idea: optimize-harness-context-compaction
action: idea.intent
route: pursue now
date: 2026-10-29
session: c04a6e99-afd3-4349-bfc4-6e2521f23bde
source: improvements/features/optimize-harness-context-compaction/improvement.md and support-brief.md; specs toolkit-installation and agent-action-runtime (full text), governed-work and change-execution (compaction requirements); the idea inventory; the archived review-context-optimization and require-evidence-before-new-configuration-surface packets
purpose: define the owner's objective for earlier native harness compaction in long OSGK sessions, so research can settle the open facts before a solution is proposed
authority: owner, 2026-10-29: "Approve" (accepting the recommended answers to the five discovery questions, timing read as the action-framework cutover still holding) and "Approve as shown" (to this entry as presented)
base: 8c8726d0c765428c074aef93467166d4de5a42af
summary: Make long OSGK sessions in Codex and Pi compact much earlier than harness defaults (first candidate 150k active tokens) through each harness's own compaction setting, so the same usage allowance carries more governed work without losing working state or adding an OSGK subsystem; for the owner and every kit-installed project, prepared or checked by kit setup without rewriting existing settings. Concerns toolkit-installation (setup of project harness settings) and agent-action-runtime (Governance state after compaction); starts after the action-framework cutover. State: intent approved, sent to research; no change exists.
---

## Objective
Long OSGK sessions in Codex and Pi compact much earlier, through each harness's own compaction setting, so the same usage allowance carries more governed work without losing the state the work depends on. It is for the owner, who pays for the usage, and for every project that installs the kit.

## Boundaries
- No new OSGK subsystem: no compaction tool, service, memory store or session format.
- Conversation summaries never count as governing state; durable records do.
- No change to user-global Codex or Pi configuration, and no silent rewrite of existing project settings.
- 150k active tokens is a first candidate, not a constant.
- No claim of a fixed increase in allowance.
- Revert rule: if real-use measurement shows no net benefit, the threshold is raised or the setting returns to harness defaults.
- The work starts only after the action-framework cutover.
- Out for now: the `pi-blackhole` comparison, per-role thresholds, and a cheaper compaction model (see Open questions 6–8).

## Definition of done
1. Done 1: In a kit project, a Codex session on a qualified model compacts automatically once its active context reaches the threshold (first candidate 150k). — observed by: check
2. Done 2: A Pi session on a qualified `openai-codex` model compacts automatically once its active context reaches the threshold, with no early compaction below it; other models and contained Stage 1 child sessions are unchanged. — observed by: check
3. Done 3: Setup prepares the project's harness settings when they are absent, accepts a compatible existing lower threshold, and stops with an exact message on a higher, conflicting or ambiguous setting without rewriting it; user-global and unrelated settings stay unchanged. — observed by: check
4. Done 4: A continuity test containing completed and unfinished tasks, a rejected alternative, a tentative and a blocking finding, an owner direction and a forbidden next step survives compaction in both harnesses with every distinction intact. — observed by: check
5. Done 5: A long planning session crosses at least one compaction without losing owner direction, decisions or open work. — observed by: owner
6. Done 6: After a compaction, the current Governance state stays qualified as `agent-action-runtime` already requires. — observed by: check
7. Done 7: The kit documentation tells the owner what the setting does, where it lives, how to change or remove it, and that it is experimental. — observed by: owner

## Measures of success
1. Success 1: At least 10% lower total usage on sessions that cross the threshold, across 3–5 paired 250k-versus-150k runs. — confirmed: in real use
2. Success 2: No increase in lost state, repeated work, owner corrections or failed deliveries in those runs. — confirmed: in real use
3. Success 3: No request above 272k input tokens in qualified sessions. — confirmed: in real use

## Open questions
1. Question 1: What are the current harness facts: the Codex compaction keys, their scope, precedence and trusted-project behaviour; Pi's per-model override and how its reserve setting affects summary length; and the supported versions? — now
2. Question 2: Does Pi's native summary, with the larger reserve, keep governed distinctions, or is a custom compaction instruction needed (which only the extension fallback can supply)? — now
3. Question 3: Is 150k still the right first threshold under current pricing and real context-growth patterns? — now
4. Question 4: Which models qualify, and how does setup work out each Pi model's reserve? — now
5. Question 5: Where do the Pi extension and the Stage 1 child isolation live at the current commit, given the paths the packet cites are absent from this checkout? — now
6. Question 6: Does `pi-blackhole` lower total usage beyond native compaction without continuity loss? — deferred (reopen when: native compaction shows continuity loss or misses the 10% bar)
7. Question 7: Should the threshold differ by session role? — deferred (reopen when: the planning-session check shows loss, or action-framework session metadata makes the role visible)
8. Question 8: Would a cheaper model for compaction summaries help? — deferred (reopen when: native compaction works and summary cost turns out to be significant)

## Evidence at hand
Supplied research report entry 1 in `ideas/optimize-harness-context-compaction/research.md`.
