# Version 1 · intent · idea.intent · pursue now

version: 1
kind: intent
record: idea
idea: optimize-harness-context-compaction
action: idea.intent
route: pursue now
date: 2026-10-29
session: 84fe3b10-50e4-4cbe-ba5b-c7dcba4ea22c
source: the supplied packet improvements/features/optimize-harness-context-compaction/improvement.md and support-brief.md; the specs agent-action-runtime and toolkit-installation in full; the specs inventory, active changes (none) and the other ideas' summaries
purpose: define and approve the owner's objective for compacting long OSGK sessions earlier through each harness's native setting, so research can settle its open questions before a solution is proposed
authority: owner, 2026-10-29: "Approve" (accepting the recommended answers to the five discovery questions), then "Approve and pursue now" for this entry as presented
base: 8c8726d0c765428c074aef93467166d4de5a42af
summary: Make long OSGK sessions on qualified OpenAI models compact well before they near the context limit, using only each harness's native setting (Codex's project compaction threshold and Pi's per-model compaction override, starting at a trial 150,000 tokens), so the same allowance covers more governed work without losing decisions, unfinished work or authority boundaries. For the owner first and for every project that installs the kit, whose setup prepares or checks the project-owned setting and stops on conflicts. Concerns toolkit-installation (setup and project-owned .pi/settings.json and .codex/config.toml) and agent-action-runtime (its rule that compaction does not by itself disqualify Governance state); adds no OSGK compaction service. Adjacent to, but separate from, add-bounded-cheap-classifier. State: intent approved, sent to research; no change exists; starts after the action framework's cutover.

## Objective
Long OSGK sessions compact well before they near the context limit, using each harness's own setting, so the same allowance covers more governed work while decisions, unfinished work and authority boundaries survive each compaction. It is for the owner first, and for every project that installs the kit, where setup prepares or checks the setting.

## Boundaries
- Only the native settings: Codex's two-line project compaction threshold and Pi's per-model compaction override, starting at a trial value of 150,000 tokens. 150,000 is a trial value, not a constant.
- Project-owned files only. Never user-global configuration, model choice or reasoning settings.
- Setup stops with an exact message on a conflicting existing setting rather than rewriting it.
- Out: a new OSGK tool, service, store or summary format; treating summaries as governing state; a custom Codex compaction prompt; a different compaction model; changes to lifecycle, review or authority rules; any claim of a fixed allowance increase.
- Constraint: the work starts after the action framework's cutover; any Pi extension work waits for the runtime rework.

## Definition of done

1. Done 1: Setup in an installed project prepares or checks the Codex project setting (threshold 150,000, total scope); it accepts a compatible lower value, stops on a conflict without rewriting, and leaves user-global configuration alone. — observed by: check
2. Done 2: Setup does the same for Pi's project settings, one override per qualified model; unrelated settings, other models and contained Stage 1 child sessions stay unchanged. — observed by: check
3. Done 3: A Pi session does not compact at 149,999 tokens and compacts once at 150,000, from the settings alone. — observed by: check
4. Done 4: A continuity test (completed and unfinished tasks, a rejected alternative, tentative and blocking findings, an owner direction and a forbidden next step) survives compaction in both harnesses, with every protected item still correctly classified. — observed by: check
5. Done 5: After compaction, Governance state still qualifies under the runtime's existing compaction rule, and no new binding failures come from the earlier threshold. — observed by: check
6. Done 6: Pi summaries with the larger reserve are no worse than with the default reserve. — observed by: check
7. Done 7: A long planning session keeps its decisions and open points across repeated compactions. — observed by: owner
8. Done 8: Three to five paired runs (250,000 control vs 150,000) are recorded, with input, cached input and output reported separately, plus compactions, correctness, lost state, owner corrections and any request over 272,000 input tokens. — observed by: check
9. Done 9: The owner decides from those runs whether to keep, adjust or revert to defaults; with no net benefit, defaults are restored. — observed by: owner

## Measures of success

1. Success 1: Paired long sessions use at least about 10% less total consumption at 150,000 than at the 250,000 control. — confirmed: at completion
2. Success 2: The continuity test loses nothing. — confirmed: at completion
3. Success 3: Paired runs show no increase in lost state, repeated work, owner corrections or failed delivery. — confirmed: at completion
4. Success 4: In ordinary use afterwards, long sessions do not lose track or rediscover work, and the owner's allowance stretches further. — confirmed: in real use

## Open questions

1. Question 1: Are the version-sensitive facts still true for the current versions: Codex's compaction keys, project-configuration precedence and trusted-project behaviour; Pi's per-model override and its effect on summary length? — now
2. Question 2: Is the settings-only Pi route enough, or will the OSGK Pi extension fallback be needed? — now
3. Question 3: Does more frequent compaction raise Governance qualification failures under the runtime's compaction rule? — now
4. Question 4: How can usage be measured in each harness for the paired runs, and is allowance movement observable? — now
5. Question 5: Is a 10% bar meaningful given the noise in only three to five pairs? — now
6. Question 6: Should the threshold differ by role (for example, long planning sessions)? — deferred (reopen when: the planning-session check shows loss)
7. Question 7: Does pi-blackhole compress better than native compaction at the same trigger? — deferred (reopen when: native compaction loses continuity)

## Evidence at hand
The supplied report, entry 1 in `ideas/optimize-harness-context-compaction/research.md`, recorded with this intent.
