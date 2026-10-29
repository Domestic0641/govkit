---
version: 1
kind: intent
record: idea
idea: optimize-harness-context-compaction
action: idea.intent
route: pursue now
date: 2026-10-29
session: c7fdc83c-ba4c-41b3-89bd-7d99cd7c8976
source: improvements/features/optimize-harness-context-compaction/improvement.md; improvements/features/optimize-harness-context-compaction/support-brief.md; openspec/specs at base; card-ref/facts/idea-summary.md
purpose: Define the objective for compacting ordinary OSGK sessions early through native harness settings, so the idea can be researched.
authority: Owner, 2026-10-29, "Approve", given in reply to the objective presented in conversation at the approval stop (this objective, routed pursue now to idea.research).
base: aec8565bc23fb5c1481d67a0e50d875203da547a
summary: Compact qualified Codex and Pi sessions early (candidate 150,000 active tokens) through native settings only, and keep, adjust or revert the threshold on measured usage and continuity.
---

# Intent: Optimize harness context compaction

## Objective

**Problem.** Long governed OSGK sessions on million-token-class models carry
far more active context than the next request needs. Pi's ordinary automatic
compaction waits until near exhaustion (context window minus 16,384 tokens),
and Codex uses its model-derived default. Repeated context consumes usage even
when cached (cached input costs a tenth of fresh input), and requests above
272,000 input tokens fall under long-context pricing.

**Outcome and audience.** For the owner and the agents running ordinary OSGK
sessions in Codex and Pi on qualified `openai-codex` models: sessions compact
early through each harness's own native settings, with 150,000 active tokens as
the first candidate threshold, so the same allowance supports more governed
work without a material loss of continuity. If measurement shows no net
benefit, the harness defaults stay, and that is also a valid finish.

**Value.** Possibly materially lower usage per long session, from configuration
alone and with the smallest surface.

## Boundaries

Inside:

- Codex: the project's `.codex/config.toml` with
  `model_auto_compact_token_limit = 150000` and
  `model_auto_compact_token_limit_scope = "total"`.
- Pi: the project's `.pi/settings.json` with a `compaction.modelOverrides`
  entry per qualified model, setting `reserveTokens` to the model's context
  window minus 150,000.
- Both files are disclosed project-owned harness configuration, not managed
  release files. Setup prepares the minimal file when it is absent, accepts a
  compatible lower value, and stops with an exact diagnostic on a conflict
  without rewriting.
- Compaction preserves the current objective, lifecycle position, authority,
  decisions, and unfinished or unproven work. It never turns pending into
  completed or proposed into authorized.
- Fallback only if the larger reserve degrades summaries: compaction triggered
  from the OSGK Pi extension, after the action-framework runtime cutover.

Outside:

- No new OSGK CLI, service, daemon, cache, memory, session format or usage
  database.
- No change to user-global configuration, model, reasoning or provider.
- Summaries never become governing state.
- No change to lifecycle, review or authority rules.
- Contained Stage 1 child sessions are unchanged.
- No pi-blackhole adoption and no alternate compaction model.
- No claim of a fixed increase in allowance.

## Definition of done

1. Pi, from settings alone, does not compact at 149,999 tokens and compacts
   once at 150,000 or more; other models and Stage 1 children are unchanged.
   — observed by: check
2. Codex recognizes the project setting with `total` scope, accepts a
   compatible lower value, stops on a conflicting or ambiguous setting with an
   exact diagnostic and no rewrite, and leaves global and unrelated settings
   untouched. — observed by: check
3. A deterministic continuity canary passes after compaction in both
   harnesses, with every protected distinction intact. — observed by: check
4. Pi summary quality with the larger reserve is compared with the default
   reserve and the result recorded. — observed by: check
5. A long planning session stays continuous across compactions. — observed
   by: owner
6. Setup behaves correctly on Linux and Windows without global or unrelated
   changes. — observed by: check
7. Three to five paired real-work runs at 250,000 and 150,000 are recorded with
   input, cached input, output, compactions, elapsed time, requests above
   272,000 input tokens, correctness, and lost or restored state. — observed
   by: check
8. A keep, adjust or revert decision on the threshold is recorded. — observed
   by: owner

## Measures of success

1. Total consumption is materially lower at 150,000 than at 250,000. —
   confirmed: at completion
2. Lost state, repeated work, owner corrections and failed delivery do not
   increase materially. — confirmed: at completion
3. Fewer requests exceed 272,000 input tokens. — confirmed: at completion
4. Sessions continue after compaction without the owner re-supplying direction
   or state. — confirmed: in real use

## Open questions

- What saving counts as material? — deferred (reopen when: the proof is
  planned, before the paired runs)
- Whether thresholds should differ by role, such as planning and execution. —
  deferred (reopen when: planning-session loss appears and sessions carry
  action metadata)
- Whether to compare pi-blackhole with native compaction. — deferred (reopen
  when: the native baseline result is recorded)
- How the work fits the roadmaps and sequences after the Pi extension rework. —
  deferred (reopen when: idea.research)
- How Codex identifies effective project configuration and trusted projects
  for the supported version. — deferred (reopen when: idea.research)

## Evidence at hand

- The improvement packet and its support brief, both advisory. They are
  recorded in [research.md](research.md).
- The external sources (OpenAI pricing and model page, Codex configuration,
  Pi compaction and extension documentation) were inspected by the packet's
  author on 2026-09-21 and were not fetched again for this intent.
- The 150,000 knee comes from an illustrative sensitivity model. The savings
  ranges (5–15% on long mixed workloads, 10–25% where repeated context
  dominates) are hypotheses.
- Credit rates are an economic proxy, not proof of how included-plan
  allowances are counted.
- Not present at the base commit: the packet's linked `action-framework` and
  `owner-configured-models…` roadmaps, and the
  `.openspec-kit/pi/package/extensions/` path.
