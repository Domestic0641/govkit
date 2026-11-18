# Weight assessment of the adopted framework (2026-11-18)

This file supports the [runtime roadmap](roadmap.md). It records the
measurements and comparisons behind the owner's decision of 2026-11-18 to
add items W1 and W2 and to make a card size budget a cutover condition. It
is evidence, not design: W1 sets the design and the budget.

## What was measured

- **Source:** `origin/main` at `2c8bd6a5`, after conversion A4b adopted the
  remaining drafts.
- **Method:** each action's card was rendered with
  `node openspec-kit2/bin/render.mjs <action>` and counted in bytes. v1
  figures are the byte sizes of the files a workflow loads.
- **Limits:** these are sizes of instruction text, not measured run
  costs. A token is taken as about four bytes. Adding card sizes compares
  what separate sessions load; a billed run also sends its context again
  on each turn. v1's figures leave out its per-message Governance
  instructions, the frame-confirmation output, the same-context-rewrite
  skill and the change-update skill, so v1's cost is understated. W1
  measures real runs.

## Result

The design is not bigger than v1. `openspec-kit2/framework.md` is 616 KB.
v1's skills, standards and `AGENTS.md` total 657 KB. The weight comes from
how the renderer delivers the text.

| Card | Bytes |
|---|---|
| `review.worker` | 72,989 |
| `research.execute` | 84,601 |
| `execute.worker` | 105,520 |
| `idea.propose-sequence` | 129,259 |
| `idea.research` | 132,538 |
| `idea.intent` | 140,863 |
| `change.write` | 149,418 |
| `change.propose` | 152,655 |
| `review.delivery` | 153,098 |
| `change.complete` | 158,131 |
| `review.dispose` | 158,170 |
| `change.execute` | 174,673 |
| `review.planning` | 190,593 |

- **Where the bytes go.** Between about 65% and 90% of each card, depending on where the
  section is split, is its "Rules
  in full" section.
- **Repetition.** Seventeen rules, 47 KB together, are pasted on all
  thirteen cards. `follow-ups` alone is 11 KB on each.
- **Growth.** The `idea.intent` card was 81 KB at B1 and is 141 KB now. No
  check reported the growth.
- **A renderer choice.** The schema marks 18 rules `linked`. C1 renders
  them in full, a departure it recorded in its design. W1 reconciles the
  two.

## Comparison with v1

| Work | v1 loads | v2 loads | What v2 adds | Verdict |
|---|---|---|---|---|
| Start an idea | capture skill 18 KB, improvement standard 18 KB | `idea.intent` card, 141 KB | a ledger entry, a built-in review, one stop | over weight |
| Review a plan | skill 38 KB, review standard 48 KB | `review.planning` 190 KB, `review.worker` 73 KB | six named judgments, an isolation rule | over weight |
| One small change, start to finish | five skills 191 KB, `AGENTS.md` 17 KB, standards as triggered (369 KB at most) | eight cards, 1.22 MB: `idea.intent`, `change.propose`, `change.write`, `review.planning`, `change.execute`, `execute.worker`, `review.delivery`, `change.complete` | nothing can be skipped | two to six times v1 |
| Route each owner message | frame command, declaration, footer | static rule, session label, admission at action start | the same focus with less ceremony | earns its weight |
| Correct reviewed work | `osgk-change-update` and review loops | one `review.dispose` route and whole-action re-entry | one mechanism | earns its weight if B2 passes |
| Keep records | prose files for each workflow | ledgers with derived state | `sequence-status`, mechanical reads | earns its weight |

The structure earns its weight. The delivery of rule text does not yet.
C7's promotion rule requires v2 to be no worse than v1 on cost, and as
rendered on 2026-11-18 it would fail.

## Mitigations W1 and W2 carry

1. **Deliver each rule once.** The seventeen universal rules move to the
   static instruction file and leave the cards. One planner session per
   target sees five or more cards, so repetition there is the largest
   cost. B1b showed that text in the static file survives compaction.
2. **Move mechanics out of rules into commands.** Where a command does
   the work, the rule keeps only the judgment, and the command's output
   says how at the moment of use. Candidates: `follow-ups`,
   `sessions.launches`, `sessions.cleanup` and `open-items`.
3. **Deliver route-specific rules when the route is taken.** B1b's H2
   showed that listing rules for the agent to fetch saves nothing, because
   the agent fetches them all. The route command hands them over instead.
4. **Build facts by source.** The 39 facts without a catalogue entry
   (FN10 to FN48) come from about five sources: Git, the ledgers,
   sessions, follow-ups and project settings. A ledger query (H9) and a
   chain reader (H17) cover most steps that are read by hand today. Facts
   save tool calls and errors more than card bytes.
5. **Add a size budget to `check-framework`.** A card over budget fails
   the check. W1 sets the number from a measured v1 baseline.

## Alternatives considered

- **Keep the sequence and fold item 44 into existing items.** Two changes
  fewer. Every live run from C3 to C6 would then use cards of 73 to 191
  KB (planner cards 129 to 191, worker cards 73 to 106), and the cost test would come only at C7, after everything is built.
  Not chosen.
- **Cut over the planning half first.** It needs a selector between v1
  and v2, which the owner ruled out on 2026-10-28. Not chosen.

## Sources

- Conversion handoff item 44:
  `roadmaps/action-framework-conversion/workspace/HANDOFF.md`.
- The facts and helpers inventory:
  `roadmaps/action-framework-conversion/workspace/conversion/mechanics/`
  (`facts-needed.md`, `helpers.md`, `homes.md`) and
  `openspec-kit2/docs/rule-mechanics.md`, "Future helper candidates".
- B1b's report:
  `openspec/changes/archive/2026-10-29-runtime-card-efficiency/report.md`.
