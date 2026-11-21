# The groups

The text in scope is written in eight groups, in this order. A group is finished when the table check reports `0 problems` for it and for every group before it ([`README.md`](README.md), "The gate between groups"). No group starts before the one before it is finished.

The counts are at the base, `main@46e1b8689`, in sentences as `openspec-kit2/bin/trace.mjs split` numbers them (task 1.2). They were measured with the splitter of the archived trial (`openspec/changes/archive/2026-11-20-trial-outcome-cards/trial/tools/split.mjs`), which the new tool keeps.

| Group | What it holds | Sentences at the base |
|---|---|---|
| G1 | The four built planning actions, the 29 rules their steps cite and the five record templates the trial changed | 137 + 551 |
| G2 | The always-on text: eight preamble topics and the eleven rules with `Applies: always` | 153 + 176 |
| G3 | The 45 facts, and the shape of a card's Facts section | 121 |
| G4 | `research.execute`, and the pattern for work handed on (schema, session rules, profiles) | 10 |
| G5 | `change.write`, `review.planning`, `review.worker`, and eight rules first cited there | 73 + 133 |
| G6 | `change.execute`, `execute.worker`, `review.delivery`, and one rule first cited there | 83 + 6 |
| G7 | `review.dispose`, `change.complete`, and six rules first cited there | 80 + 96 |
| G8 | The rules that no step cites, the Notes of the thirteen actions, and the closing work | 35 |

In all: 383 action sentences, 997 rule sentences, 153 topic sentences and 121 fact sentences, which is 1,654.

## How a rule gets its group

- A rule with `Applies: always` is in G2.
- Any other rule is in the first of G1, G4, G5, G6 and G7 that holds an action whose step cites it at the base.
- A rule that no step cites is in G8. Two of the three are placed early: example B, in G2, makes `sessions.from-a-follow-up` and `sessions.another-repository` fetched rules and gives all their rows.

A later group may change the rows of a rule that an earlier group placed, when one of its own actions needs the rule to say something else or to be split. The row then gives the reason, and the check must still report `0 problems` for the earlier group.

## What each group adds beyond its own text

- **G1** starts from the trial's text and table (`openspec/changes/archive/2026-11-20-trial-outcome-cards/trial/`). The executor carries the trial's rows forward and resolves the two kinds of row the trial left open: `rule · on demand` and `later` ([`placement-model.md`](placement-model.md), "What became of the trial's two open categories"). It applies the corrections in [`README.md`](README.md), "Corrections from the trial's run and review". [`examples/a-fetched-rule.md`](examples/a-fetched-rule.md) is part of this group.
- **G2** applies [`examples/b-always-on-split.md`](examples/b-always-on-split.md) as it stands, then sorts the other sixteen static items and the two topics that are not in the static text the same way.
- **G3** applies [`examples/c-facts-on-one-card.md`](examples/c-facts-on-one-card.md) as it stands, then sorts the other 39 facts. It rewrites the fact wording in the steps of the four built actions. The steps of the other nine actions get their fact wording in their own groups, by the same rule.
- **G4** applies [`examples/d-work-handed-on.md`](examples/d-work-handed-on.md) as it stands: `research.execute`, the session rules and the profiles. The schema text of that example is applied earlier, in task group 2, because the parser must read the new `Context` value before any card uses it.
- **G5 to G7** write the other eight actions by the model and the examples. G6 applies the pattern to execution, the tasks and the delivery review, by the rules in example D, "The other pairs".
- **G8** places `docs.agent-instructions`, which is for kit maintenance only and reaches no session, and confirms the rows that G2 gave the two session rules. It adds to each action's Notes the line that points to its original, and removes from the Notes what names a step that no longer exists.

## The elements of each group

### G1. The four built planning actions

| Action | Sentences (Purpose and steps) | Steps |
|---|---|---|
| `idea.intent` | 46 | 7 |
| `idea.research` | 20 | 6 |
| `idea.propose-sequence` | 23 | 5 |
| `change.propose` | 48 | 7 |

| Rule | `Applies` at the base | Sentences | Cited at the base by |
|---|---|---|---|
| `routing.close-with-a-trace` | pasted | 17 | `idea.intent`, `change.propose` |
| `routing.follow-up-outcomes` | pasted | 30 | `idea.intent`, `idea.propose-sequence`, `change.propose`, `change.complete`, `review.planning` |
| `sessions.planner-session` | pasted | 19 | `idea.intent`, `change.propose`, `change.write`, `change.complete`, `review.planning`, `review.delivery`, `review.dispose` |
| `sessions.route-kinds` | pasted | 17 | `idea.research`, `change.execute`, `review.planning`, `review.dispose` |
| `sessions.context` | pasted | 31 | `idea.intent`, `idea.research`, `idea.propose-sequence`, `change.propose`, `change.write`, `change.execute`, `change.complete`, `review.planning`, `review.delivery`, `review.dispose` |
| `sessions.owner-questions` | pasted | 16 | `idea.research`, `research.execute`, `change.execute`, `execute.worker`, `review.worker`, `review.dispose` |
| `sessions.launches` | pasted | 46 | `idea.research`, `change.execute`, `review.planning`, `review.dispose` |
| `sessions.waiting` | pasted | 25 | `idea.research`, `change.execute`, `review.planning`, `review.dispose` |
| `sessions.orchestration` | pasted | 17 | `idea.research`, `change.propose`, `change.execute` |
| `planning.explore-stance` | pasted | 13 | `idea.intent`, `idea.propose-sequence`, `change.propose`, `review.planning`, `review.delivery`, `review.worker` |
| `planning.minimum-sufficiency` | pasted | 24 | `idea.intent`, `idea.propose-sequence`, `change.propose`, `change.write`, `review.planning`, `review.delivery`, `review.dispose` |
| `planning.outcome-fidelity` | pasted | 24 | `idea.propose-sequence`, `change.propose`, `change.write`, `change.complete`, `review.planning`, `review.delivery` |
| `planning.protected-meaning` | pasted | 22 | `idea.intent`, `idea.propose-sequence`, `change.propose`, `change.write`, `change.complete`, `review.planning`, `review.dispose` |
| `planning.change-boundaries` | pasted | 21 | `idea.propose-sequence`, `change.propose`, `review.dispose` |
| `planning.compose-existing` | pasted | 7 | `change.propose` |
| `roadmap.relationship` | pasted | 24 | `change.propose`, `change.complete`, `review.planning`, `review.delivery`, `review.dispose` |
| `roadmap.sequencing` | pasted | 8 | `idea.propose-sequence`, `change.propose` |
| `research.sources-and-depth` | pasted | 12 | `idea.intent`, `idea.research`, `research.execute`, `change.write`, `review.planning` |
| `research.credible-choices` | pasted | 7 | `idea.research`, `change.propose` |
| `evidence.validate-relative-to-claim` | pasted | 19 | `idea.intent`, `idea.research`, `research.execute`, `change.execute`, `execute.worker`, `review.planning`, `review.delivery`, `review.worker`, `review.dispose` |
| `evidence.exploratory-vs-confirmatory` | pasted | 3 | `idea.research`, `research.execute` |
| `evidence.least-elaborate-method` | pasted | 12 | `idea.research`, `research.execute`, `change.write`, `review.planning`, `review.delivery` |
| `evidence.reuse-truthfully` | pasted | 11 | `idea.propose-sequence`, `change.propose`, `change.write`, `change.execute`, `review.planning`, `review.delivery`, `review.dispose` |
| `evidence.experiments` | pasted | 20 | `idea.research`, `research.execute`, `change.write`, `change.execute`, `execute.worker`, `review.planning`, `review.delivery` |
| `review.rigor` | pasted | 25 | `idea.intent`, `idea.research`, `idea.propose-sequence`, `change.propose`, `change.write`, `change.execute`, `change.complete`, `review.planning`, `review.delivery`, `review.worker`, `review.dispose` |
| `owner.authority` | pasted | 49 | `idea.intent`, `research.execute`, `idea.propose-sequence`, `change.propose`, `change.execute`, `change.complete`, `review.planning`, `review.delivery`, `review.dispose` |
| `owner.clear-communication` | pasted | 11 | `idea.intent`, `idea.propose-sequence`, `change.propose`, `review.planning` |
| `work.delegation` | pasted | 5 | `idea.research`, `change.write`, `change.execute`, `review.planning` |
| `docs.one-owner` | pasted | 16 | `idea.propose-sequence`, `change.write`, `change.execute`, `review.planning`, `review.delivery` |

Totals: 4 actions, 137 action sentences; 29 rules, 551 rule sentences.

### G2. The always-on text

| Topic | Sentences | Bytes | In the static text |
|---|---|---|---|
| `blocked-route` | 12 | 1757 | yes |
| `context-rules` | 8 | 1059 | yes |
| `record-header` | 11 | 1261 | yes |
| `findings-route` | 5 | 615 | yes |
| `how-to-work` | 4 | 273 | no |
| `how-to-read-a-step` | 22 | 1705 | no |
| `open-items` | 26 | 3028 | yes |
| `follow-ups` | 65 | 8100 | yes |

| Rule | Sentences | Bytes |
|---|---|---|
| `routing.owner-messages` | 18 | 2092 |
| `routing.working-mode` | 25 | 2824 |
| `routing.target` | 23 | 2747 |
| `routing.entry-action` | 22 | 2955 |
| `routing.feedback` | 13 | 1627 |
| `routing.primary-idea-first` | 15 | 1903 |
| `routing.focus` | 32 | 3425 |
| `routing.progress` | 3 | 187 |
| `sessions.planner` | 10 | 1146 |
| `records.privacy` | 4 | 889 |
| `owner.requests` | 11 | 1662 |

Totals: 8 topics, 153 sentences; 11 rules, 176 sentences.

### G3. Facts

| Fact | `Use` at the base | Definition, bytes | Observed by | Cited at the base by |
|---|---|---|---|---|
| `idea.summary` | selective | 915 | `idea` › intent.summary | `idea.intent`, `review.planning` |
| `project.inventory` | always | 670 | project-context | `idea.intent` |
| `project.context` | always | 1405 | project-context | `idea.intent`, `idea.propose-sequence`, `change.propose`, `change.write` |
| `project.spec-text` | selective | 377 | openspec-show | `idea.intent`, `change.propose` |
| `sequence.item-status` | selective | 900 | sequence-status | `change.propose`, `change.complete` |
| `git.changes` | selective | 353 | git-changes | `change.execute`, `review.delivery` |
| `plan.artifacts` | always | 233 | plan-readiness | no step |
| `plan.progress` | always | 1054 | openspec-apply-instructions | `change.write`, `change.execute`, `change.complete`, `review.delivery` |
| `follow-ups.open` | always | 516 | follow-up | no step |
| `git.branch` | selective | 433 | session | no step |
| `git.head` | selective | 343 | session | `change.complete`, `review.planning`, `review.delivery` |
| `git.default-branch` | selective | 312 | session | no step |
| `git.default-tip` | selective | 427 | integrate-paths | `change.complete` |
| `git.removal-guards` | selective | 356 | branch-cleanup | no step |
| `git.write-placement` | selective | 291 | worktree | no step |
| `git.same-repository` | selective | 361 | session | no step |
| `git.delivery-difference` | selective | 331 | review-baseline | `change.complete` |
| `git.spec-drift` | selective | 282 | integrate-paths | `change.complete` |
| `git.archive-location` | selective | 294 | admission | `change.complete` |
| `ledger.target-admission` | always | 424 | admission | no step |
| `ledger.latest-action` | always | 276 | admission | no step |
| `change.archived-acceptance` | always | 276 | admission | no step |
| `review.coverage` | selective | 335 | ledger-query | `review.planning`, `review.delivery` |
| `review.baseline` | selective | 296 | review-baseline | `change.complete`, `review.delivery` |
| `review.round-count` | selective | 239 | ledger-query | `review.dispose` |
| `ledger.open-items` | always | 276 | ledger-query | `review.dispose` |
| `ledger.idea-state` | selective | 302 | idea-state | no step |
| `change.acceptance-results` | selective | 209 | ledger-query | `change.complete` |
| `review.execution-approval` | selective | 215 | ledger-query | `review.dispose` |
| `session.reference` | selective | 247 | session | no step |
| `session.target-sessions` | selective | 249 | session | no step |
| `session.planner` | selective | 243 | session | no step |
| `session.label` | selective | 342 | session-label | no step |
| `session.state` | selective | 278 | session | no step |
| `session.record` | selective | 237 | session | `change.execute` |
| `session.live-execution` | selective | 218 | execution-stop | no step |
| `follow-ups.status` | selective | 284 | follow-up | `change.complete` |
| `follow-ups.raised` | selective | 248 | follow-up | `idea.intent`, `change.complete` |
| `follow-ups.orphaned` | selective | 275 | follow-up | no step |
| `follow-ups.new-ideas` | selective | 210 | follow-up | `idea.intent` |
| `follow-ups.uncommitted` | selective | 403 | follow-up | no step |
| `project.launch-approval` | selective | 190 | model-roles | no step |
| `project.publication-policy` | selective | 273 | project-context | `change.complete` |
| `project.pre-integration-check` | selective | 295 | integration-check | `change.complete` |
| `project.openspec-version` | selective | 242 | openspec-preflight | no step |

Totals: 45 facts, 121 sentences, 16935 bytes of Definition.

### G4. Research, and the pattern for work handed on

| Action | Sentences (Purpose and steps) | Steps |
|---|---|---|
| `research.execute` | 10 | 2 |

Totals: 1 actions, 10 action sentences; 0 rules, 0 rule sentences.

### G5. Writing the plan and reviewing it

| Action | Sentences (Purpose and steps) | Steps |
|---|---|---|
| `change.write` | 35 | 5 |
| `review.planning` | 29 | 8 |
| `review.worker` | 9 | 2 |

| Rule | `Applies` at the base | Sentences | Cited at the base by |
|---|---|---|---|
| `planning.unique-meaning` | pasted | 12 | `review.planning`, `review.dispose` |
| `evidence.live-behaviour-check` | pasted | 23 | `change.write`, `change.execute`, `execute.worker` |
| `verification.by-risk` | pasted | 4 | `change.write`, `change.execute`, `execute.worker`, `review.delivery` |
| `verification.proportionate-tests` | pasted | 15 | `change.write`, `review.planning`, `review.delivery` |
| `verification.observable-completion` | pasted | 19 | `change.write`, `change.execute`, `execute.worker`, `change.complete`, `review.planning`, `review.delivery` |
| `review.isolation` | pasted | 10 | `review.planning`, `review.delivery`, `review.dispose` |
| `recovery.bounded` | pasted | 36 | `change.write`, `change.execute`, `execute.worker`, `change.complete`, `review.planning`, `review.delivery`, `review.dispose` |
| `docs.quality` | pasted | 14 | `change.write`, `change.execute`, `execute.worker`, `review.planning`, `review.delivery` |

Totals: 3 actions, 73 action sentences; 8 rules, 133 rule sentences.

### G6. Execution and the delivery review

| Action | Sentences (Purpose and steps) | Steps |
|---|---|---|
| `change.execute` | 49 | 6 |
| `execute.worker` | 15 | 2 |
| `review.delivery` | 19 | 4 |

| Rule | `Applies` at the base | Sentences | Cited at the base by |
|---|---|---|---|
| `build.coding` | pasted | 6 | `change.execute`, `execute.worker` |

Totals: 3 actions, 83 action sentences; 1 rules, 6 rule sentences.

### G7. Findings and completion

| Action | Sentences (Purpose and steps) | Steps |
|---|---|---|
| `review.dispose` | 28 | 3 |
| `change.complete` | 52 | 6 |

| Rule | `Applies` at the base | Sentences | Cited at the base by |
|---|---|---|---|
| `sessions.cleanup` | pasted | 23 | `change.complete` |
| `review.correction-routing` | pasted | 48 | `review.dispose` |
| `recovery.mechanical-resolution` | pasted | 4 | `change.complete` |
| `recovery.spec-restoration` | pasted | 3 | `change.complete` |
| `recovery.archived-change` | pasted | 5 | `change.complete` |
| `owner.continue-or-stop` | pasted | 13 | `review.dispose` |

Totals: 2 actions, 80 action sentences; 6 rules, 96 rule sentences.

### G8. Rules that no step cites

| Rule | `Applies` at the base | Sentences | Cited at the base by |
|---|---|---|---|
| `sessions.from-a-follow-up` | pasted | 11 | no step |
| `sessions.another-repository` | pasted | 12 | no step |
| `docs.agent-instructions` | kit maintenance only | 12 | no step |

Totals: 0 actions, 0 action sentences; 3 rules, 35 rule sentences.
