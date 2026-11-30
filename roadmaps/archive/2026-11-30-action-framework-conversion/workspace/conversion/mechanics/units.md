# Units to account for

Written by the collection script and not edited. Every id below must be named, in backticks, by a row of the
file the design gives for it (design D3). Locators are `path:line` at the collection commit.

## Steps

| Unit | Type | Where | Ref facts | Ref helpers |
|---|---|---|---|---|
| `step:idea.intent/read-context` | observe | roadmaps/action-framework-conversion/workspace/drafts/routing.md:121; openspec-kit2/framework.md:170 | `project.inventory`, `project.context`, `project.spec-text`, `idea.summary` | `openspec-show` |
| `step:idea.intent/develop-objective` | judge | openspec-kit2/framework.md:172 |  |  |
| `step:idea.intent/review-objective` | review | roadmaps/action-framework-conversion/workspace/drafts/routing.md:123; openspec-kit2/framework.md:175 |  |  |
| `step:idea.intent/approve-and-pursue-now` | judge | roadmaps/action-framework-conversion/workspace/drafts/routing.md:124; openspec-kit2/framework.md:180 |  |  |
| `step:idea.intent/write-intent` | act | roadmaps/action-framework-conversion/workspace/drafts/routing.md:128; openspec-kit2/framework.md:186 |  |  |
| `step:idea.intent/review-intent` | review | openspec-kit2/framework.md:190 |  |  |
| `step:idea.intent/record-evidence` | act | openspec-kit2/framework.md:195 |  |  |
| `step:idea.research/research-needed` | judge | openspec-kit2/framework.md:237 |  |  |
| `step:idea.research/plan-questions` | judge | openspec-kit2/framework.md:242 |  |  |
| `step:idea.research/conduct-where` | judge | openspec-kit2/framework.md:247 |  |  |
| `step:idea.research/conduct-here` | observe | openspec-kit2/framework.md:252 |  |  |
| `step:idea.research/delegate-research` | delegate | openspec-kit2/framework.md:255 |  |  |
| `step:idea.research/review-research` | review | openspec-kit2/framework.md:261 |  |  |
| `step:research.execute/investigate` | observe | openspec-kit2/framework.md:306 |  |  |
| `step:research.execute/what-is-established` | judge | openspec-kit2/framework.md:310 |  |  |
| `step:idea.propose-sequence/single-change-or-sequence` | judge | openspec-kit2/framework.md:343 |  |  |
| `step:idea.propose-sequence/what-sequence` | judge | openspec-kit2/framework.md:347 | `project.context` |  |
| `step:idea.propose-sequence/approve-sequence` | judge | openspec-kit2/framework.md:350 |  |  |
| `step:idea.propose-sequence/write-sequence` | act | openspec-kit2/framework.md:356 |  |  |
| `step:idea.propose-sequence/review-sequence` | review | openspec-kit2/framework.md:359 |  |  |
| `step:change.propose/what-solution` | judge | openspec-kit2/framework.md:410 | `project.spec-text`, `project.context` | `openspec-show` |
| `step:change.propose/review-solution` | review | openspec-kit2/framework.md:413 |  |  |
| `step:change.propose/target-name` | judge | openspec-kit2/framework.md:418 |  |  |
| `step:change.propose/single-change-or-sequence` | judge | openspec-kit2/framework.md:343 | `sequence.item-status` | `sequence-status` |
| `step:change.propose/approve-meaning` | judge | openspec-kit2/framework.md:423 |  |  |
| `step:change.propose/write-meaning` | act | openspec-kit2/framework.md:429 |  |  |
| `step:change.propose/review-meaning` | review | openspec-kit2/framework.md:433 |  |  |
| `step:change.write/read-approved-meaning` | observe | openspec-kit2/framework.md:496 | `project.context`, `plan.progress` | `openspec-show` |
| `step:change.write/plan-documentation` | act | openspec-kit2/framework.md:498 |  |  |
| `step:change.write/write-plan` | act | openspec-kit2/framework.md:502 | `project.context`, `plan.progress` |  |
| `step:change.write/review-plan-fidelity` | review | openspec-kit2/framework.md:507 |  |  |
| `step:change.write/meaning-still-holds` | judge | openspec-kit2/framework.md:512 |  |  |
| `step:change.execute/are-the-tasks-done` | judge | roadmaps/action-framework-conversion/workspace/drafts/execute.md:22; openspec-kit2/framework.md:558 | `plan.progress`, `git.changes` |  |
| `step:change.execute/verify-units` | review | roadmaps/action-framework-conversion/workspace/drafts/execute.md:45; openspec-kit2/framework.md:562 | `plan.progress` |  |
| `step:change.execute/plan-executable` | observe | roadmaps/action-framework-conversion/workspace/drafts/execute.md:27; openspec-kit2/framework.md:567 |  |  |
| `step:change.execute/next-tasks` | judge | roadmaps/action-framework-conversion/workspace/drafts/execute.md:31; openspec-kit2/framework.md:571 |  |  |
| `step:execute.worker/is-each-task-done` | judge | roadmaps/action-framework-conversion/workspace/drafts/execute.md:94; openspec-kit2/framework.md:614 |  |  |
| `step:change.complete/owner-acceptance` | judge | roadmaps/action-framework-conversion/workspace/drafts/complete.md:24; openspec-kit2/framework.md:645 | `sequence.item-status` | `sequence-status` |
| `step:change.complete/record-completion` | act | roadmaps/action-framework-conversion/workspace/drafts/complete.md:75; openspec-kit2/framework.md:652 |  |  |
| `step:review.planning/read-plan` | observe | roadmaps/action-framework-conversion/workspace/drafts/review.md:27; openspec-kit2/framework.md:696 |  |  |
| `step:review.planning/objective-sound` | review | roadmaps/action-framework-conversion/workspace/drafts/review.md:31; openspec-kit2/framework.md:699 |  |  |
| `step:review.planning/research-settled` | review | roadmaps/action-framework-conversion/workspace/drafts/review.md:36; openspec-kit2/framework.md:704 |  |  |
| `step:review.planning/solution-follows` | review | roadmaps/action-framework-conversion/workspace/drafts/review.md:41; openspec-kit2/framework.md:709 |  |  |
| `step:review.planning/done-items-reached` | review | roadmaps/action-framework-conversion/workspace/drafts/review.md:46; openspec-kit2/framework.md:714 |  |  |
| `step:review.planning/plan-faithful` | review | roadmaps/action-framework-conversion/workspace/drafts/review.md:51; openspec-kit2/framework.md:719 |  |  |
| `step:review.planning/envelope-and-sequence` | review | roadmaps/action-framework-conversion/workspace/drafts/review.md:56; openspec-kit2/framework.md:724 |  |  |
| `step:review.planning/execute-now-or-hold` | judge | roadmaps/action-framework-conversion/workspace/drafts/review.md:61; openspec-kit2/framework.md:729 |  |  |
| `step:review.delivery/read-delivery` | observe | roadmaps/action-framework-conversion/workspace/drafts/review.md:122; openspec-kit2/framework.md:787 | `plan.progress`, `git.changes` |  |
| `step:review.delivery/review-delivery` | review | roadmaps/action-framework-conversion/workspace/drafts/review.md:126; openspec-kit2/framework.md:790 |  |  |
| `step:review.worker/read-product` | observe | roadmaps/action-framework-conversion/workspace/drafts/review.md:178; openspec-kit2/framework.md:826 |  |  |
| `step:review.worker/inspect-and-challenge` | judge | roadmaps/action-framework-conversion/workspace/drafts/review.md:180; openspec-kit2/framework.md:828 |  |  |
| `step:review.dispose/read-open-items` | observe | roadmaps/action-framework-conversion/workspace/drafts/review.md:212; openspec-kit2/framework.md:860 |  |  |
| `step:review.dispose/verify-each-finding` | judge | roadmaps/action-framework-conversion/workspace/drafts/review.md:214; openspec-kit2/framework.md:861 |  |  |
| `step:review.dispose/correction-reach` | judge | roadmaps/action-framework-conversion/workspace/drafts/review.md:217; openspec-kit2/framework.md:864 |  |  |
| `step:review.delivery/documents-match-plan` | review | roadmaps/action-framework-conversion/workspace/drafts/review.md:131 |  |  |
| `step:review.delivery/outcome-evidenced` | review | roadmaps/action-framework-conversion/workspace/drafts/review.md:136 |  |  |
| `step:change.execute/do-here` | act | roadmaps/action-framework-conversion/workspace/drafts/execute.md:36 |  |  |
| `step:change.execute/delegate-tasks` | delegate | roadmaps/action-framework-conversion/workspace/drafts/execute.md:39 |  |  |
| `step:execute.worker/do-task` | act | roadmaps/action-framework-conversion/workspace/drafts/execute.md:91 |  |  |
| `step:change.complete/ready-to-archive` | observe | roadmaps/action-framework-conversion/workspace/drafts/complete.md:42 | `plan.progress` | `openspec-archive-rehearsal`, `integration-check`, `openspec-show` |
| `step:change.complete/resolve-before-archive` | act | roadmaps/action-framework-conversion/workspace/drafts/complete.md:54 |  | `openspec-archive-rehearsal`, `integration-check` |
| `step:change.complete/archive-change` | act | roadmaps/action-framework-conversion/workspace/drafts/complete.md:59 |  | `openspec-archive`, `openspec-archive-rehearsal` |
| `step:change.complete/links-and-integration-check` | act | roadmaps/action-framework-conversion/workspace/drafts/complete.md:67 |  | `openspec-archive-rehearsal`, `integration-check` |

## Catalogue items and preamble topics of the five drafts

| Unit | Where |
|---|---|
| `item:review/information/change-ledger` | roadmaps/action-framework-conversion/workspace/drafts/review.md:289 |
| `item:review/information/idea-ledger` | roadmaps/action-framework-conversion/workspace/drafts/review.md:340 |
| `item:review/commands/execution-stop` | roadmaps/action-framework-conversion/workspace/drafts/review.md:384 |
| `item:execute/rules/evidence.live-behaviour-check` | roadmaps/action-framework-conversion/workspace/drafts/execute.md:114 |
| `item:complete/rules/recovery.mechanical-resolution` | roadmaps/action-framework-conversion/workspace/drafts/complete.md:122 |
| `item:complete/rules/recovery.spec-restoration` | roadmaps/action-framework-conversion/workspace/drafts/complete.md:144 |
| `item:complete/rules/recovery.archived-change` | roadmaps/action-framework-conversion/workspace/drafts/complete.md:163 |
| `item:complete/information/change-ledger` | roadmaps/action-framework-conversion/workspace/drafts/complete.md:187 |
| `item:complete/commands/integration-check` | roadmaps/action-framework-conversion/workspace/drafts/complete.md:242 |
| `item:complete/commands/openspec-archive` | roadmaps/action-framework-conversion/workspace/drafts/complete.md:259 |
| `item:routing/topics/follow-ups` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:13 |
| `item:routing/topics/open-items` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:90 |
| `item:routing/rules/routing.owner-messages` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:156 |
| `item:routing/rules/routing.feedback` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:192 |
| `item:routing/rules/routing.working-mode` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:220 |
| `item:routing/rules/routing.target` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:261 |
| `item:routing/rules/routing.entry-action` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:302 |
| `item:routing/rules/routing.primary-idea-first` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:344 |
| `item:routing/rules/routing.close-with-a-trace` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:375 |
| `item:routing/rules/routing.follow-up-outcomes` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:441 |
| `item:routing/rules/routing.focus` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:480 |
| `item:routing/rules/routing.focus-reminder` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:521 |
| `item:routing/information/follow-ups` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:13 |
| `item:routing/information/idea-ledger` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:620 |
| `item:routing/facts/follow-ups.open` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:629 |
| `item:routing/commands/follow-up` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:648 |
| `item:routing/commands/session-label` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:685 |
| `item:routing/commands/A1` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:726 |
| `item:routing/commands/A2` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:730 |
| `item:routing/commands/A3` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:747 |
| `item:routing/commands/A4` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:751 |
| `item:routing/commands/A5` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:762 |
| `item:routing/commands/A6` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:766 |
| `item:routing/commands/A7` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:770 |
| `item:sessions/rules/sessions.planner` | roadmaps/action-framework-conversion/workspace/drafts/sessions.md:7 |
| `item:sessions/rules/sessions.planner-session` | roadmaps/action-framework-conversion/workspace/drafts/sessions.md:30 |
| `item:sessions/rules/sessions.route-kinds` | roadmaps/action-framework-conversion/workspace/drafts/sessions.md:70 |
| `item:sessions/rules/sessions.context` | roadmaps/action-framework-conversion/workspace/drafts/sessions.md:122 |
| `item:sessions/rules/sessions.owner-questions` | roadmaps/action-framework-conversion/workspace/drafts/sessions.md:175 |
| `item:sessions/rules/sessions.launches` | roadmaps/action-framework-conversion/workspace/drafts/sessions.md:213 |
| `item:sessions/rules/sessions.from-a-follow-up` | roadmaps/action-framework-conversion/workspace/drafts/sessions.md:279 |
| `item:sessions/rules/sessions.waiting` | roadmaps/action-framework-conversion/workspace/drafts/sessions.md:308 |
| `item:sessions/rules/sessions.orchestration` | roadmaps/action-framework-conversion/workspace/drafts/sessions.md:342 |
| `item:sessions/rules/sessions.cleanup` | roadmaps/action-framework-conversion/workspace/drafts/sessions.md:376 |
| `item:sessions/rules/sessions.another-repository` | roadmaps/action-framework-conversion/workspace/drafts/sessions.md:433 |
| `item:sessions/commands/session` | roadmaps/action-framework-conversion/workspace/drafts/sessions.md:462 |
| `item:sessions/commands/Pi` | roadmaps/action-framework-conversion/workspace/drafts/sessions.md:0 |
| `item:sessions/commands/Paseo` | roadmaps/action-framework-conversion/workspace/drafts/sessions.md:0 |

## Facts the design defines

| Unit | Where | Observed by, as written |
|---|---|---|
| `fact:idea.summary` | openspec-kit2/framework.md:2245 | `idea` › intent.summary |
| `fact:project.inventory` | openspec-kit2/framework.md:2262 | project-context |
| `fact:project.context` | openspec-kit2/framework.md:2279 | project-context |
| `fact:project.spec-text` | openspec-kit2/framework.md:2298 | openspec-show |
| `fact:sequence.item-status` | openspec-kit2/framework.md:2315 | sequence-status |
| `fact:git.changes` | openspec-kit2/framework.md:2332 | git-changes |
| `fact:plan.artifacts` | openspec-kit2/framework.md:2349 | plan-readiness |
| `fact:plan.progress` | openspec-kit2/framework.md:2366 | openspec-apply-instructions |
| `fact:follow-ups.open` | roadmaps/action-framework-conversion/workspace/drafts/routing.md:629 | follow-up |

## Commands the design defines

| Unit | Kind | Where |
|---|---|---|
| `command:admission` | helper | openspec-kit2/framework.md:2385 |
| `command:branch-cleanup` | helper | openspec-kit2/framework.md:2402 |
| `command:change.write` | action | openspec-kit2/framework.md:481 |
| `command:git-changes` | helper | openspec-kit2/framework.md:2437 |
| `command:github-repository-policy` | helper | openspec-kit2/framework.md:2454 |
| `command:integrate` | route | openspec-kit2/framework.md:2471 |
| `command:integrate-paths` | helper | openspec-kit2/framework.md:2488 |
| `command:model-roles` | helper | openspec-kit2/framework.md:2505 |
| `command:openspec-apply-instructions` | helper | openspec-kit2/framework.md:2522 |
| `command:openspec-archive-rehearsal` | helper | openspec-kit2/framework.md:2539 |
| `command:openspec-preflight` | helper | openspec-kit2/framework.md:2556 |
| `command:openspec-show` | helper | openspec-kit2/framework.md:2573 |
| `command:plan-readiness` | helper | openspec-kit2/framework.md:2590 |
| `command:project-context` | helper | openspec-kit2/framework.md:2607 |
| `command:record-header` | helper | openspec-kit2/framework.md:55 |
| `command:reviewer-dispatch` | helper | openspec-kit2/framework.md:2641 |
| `command:sequence-status` | helper | openspec-kit2/framework.md:2658 |
| `command:session-launch` | route | openspec-kit2/framework.md:2675 |
| `command:target-creation-check` | helper | openspec-kit2/framework.md:2692 |
| `command:worktree` | helper | openspec-kit2/framework.md:2709 |
| `command:execution-stop` | route | roadmaps/action-framework-conversion/workspace/drafts/review.md:384 |
| `command:integration-check` | helper | roadmaps/action-framework-conversion/workspace/drafts/complete.md:242 |
| `command:openspec-archive` | helper | roadmaps/action-framework-conversion/workspace/drafts/complete.md:259 |
| `command:follow-up` | helper | roadmaps/action-framework-conversion/workspace/drafts/routing.md:648 |
| `command:session-label` | helper | roadmaps/action-framework-conversion/workspace/drafts/routing.md:685 |
| `command:session` | helper | roadmaps/action-framework-conversion/workspace/drafts/sessions.md:462 |

## H items

`h:H1`, `h:H2`, `h:H3`, `h:H4`, `h:H5`, `h:H6`, `h:H7`, `h:H8`, `h:H9`, `h:H10`, `h:H11`, `h:H12`, `h:H13`, `h:H14`, `h:H15`, `h:H16`, `h:H-A1d-1`

## Code files

| Unit | Lines | Mentions of Paseo |
|---|---|---|
| `file:.openspec-kit/pi/package/extensions/index.ts` | 699 | 2 |
| `file:.openspec-kit/lib/agent-action-runtime/action.mjs` | 120 | 5 |
| `file:.openspec-kit/lib/agent-action-runtime/confirmation.mjs` | 31 | 0 |
| `file:.openspec-kit/lib/agent-action-runtime/contracts.mjs` | 172 | 3 |
| `file:.openspec-kit/lib/agent-action-runtime/facts.mjs` | 269 | 6 |
| `file:.openspec-kit/lib/agent-action-runtime/governance-family.mjs` | 55 | 0 |
| `file:.openspec-kit/lib/agent-action-runtime/interfaces.mjs` | 178 | 0 |
| `file:.openspec-kit/lib/agent-action-runtime/paths.mjs` | 5 | 0 |
| `file:.openspec-kit/lib/agent-action-runtime/records.mjs` | 34 | 0 |
| `file:.openspec-kit/lib/agent-action-runtime/render.mjs` | 74 | 0 |
| `file:.openspec-kit/lib/agent-action-runtime/routes.mjs` | 28 | 0 |
| `file:.openspec-kit/lib/agent-action-runtime/safe-files.mjs` | 109 | 0 |
| `file:.openspec-kit/lib/agent-action-runtime/session.mjs` | 43 | 4 |
| `file:.openspec-kit/lib/agent-action-runtime/targets.mjs` | 269 | 0 |
| `file:.openspec-kit/lib/agent-action-runtime/template.mjs` | 152 | 0 |
| `file:.openspec-kit/lib/agent-action-runtime/working-session.mjs` | 72 | 0 |
| `file:.openspec-kit/lib/agent-action-runtime/yaml.mjs` | 81 | 0 |
| `file:.openspec-kit/lib/branch-cleanup.mjs` | 230 | 16 |
| `file:.openspec-kit/lib/github-repository-policy.mjs` | 148 | 0 |
| `file:.openspec-kit/lib/governance-qualification/suppliers.mjs` | 33 | 0 |
| `file:.openspec-kit/lib/governed-workspace.mjs` | 305 | 16 |
| `file:.openspec-kit/lib/integrate.mjs` | 226 | 0 |
| `file:.openspec-kit/lib/integration-check.mjs` | 434 | 0 |
| `file:.openspec-kit/lib/line-endings.mjs` | 22 | 0 |
| `file:.openspec-kit/lib/local-residue.mjs` | 35 | 1 |
| `file:.openspec-kit/lib/openspec-runtime/bash-init.sh` | 8 | 0 |
| `file:.openspec-kit/lib/openspec-runtime/index.mjs` | 113 | 0 |
| `file:.openspec-kit/lib/openspec-runtime/prepare.mjs` | 52 | 0 |
| `file:.openspec-kit/lib/openspec-runtime/windows-store.mjs` | 39 | 0 |
| `file:.openspec-kit/lib/pi-bundled-source.mjs` | 67 | 0 |
| `file:.openspec-kit/lib/pi-trust.mjs` | 35 | 0 |
| `file:.openspec-kit/lib/pi-version.mjs` | 13 | 0 |
| `file:.openspec-kit/lib/session-handoff/admission.mjs` | 61 | 0 |
| `file:.openspec-kit/lib/session-handoff/index.mjs` | 56 | 16 |
| `file:.openspec-kit/lib/session-handoff/launch.mjs` | 148 | 2 |
| `file:.openspec-kit/lib/session-handoff/paseo.mjs` | 557 | 36 |
| `file:.openspec-kit/lib/session-handoff/profiles.mjs` | 177 | 3 |
| `file:.openspec-kit/lib/session-handoff/review.mjs` | 376 | 18 |
| `file:.openspec-kit/lib/session-handoff/snapshot.mjs` | 59 | 0 |
| `file:.openspec-kit/lib/target-creation-check.mjs` | 145 | 0 |
| `file:.openspec-kit/bin/agent-action-tools.mjs` | 45 | 0 |
| `file:.openspec-kit/bin/branch-cleanup.mjs` | 12 | 0 |
| `file:.openspec-kit/bin/generate-agent-action-catalog.mjs` | 239 | 2 |
| `file:.openspec-kit/bin/github-repository-policy.mjs` | 25 | 0 |
| `file:.openspec-kit/bin/governance-confirm-frame.mjs` | 7 | 0 |
| `file:.openspec-kit/bin/integrate.mjs` | 26 | 0 |
| `file:.openspec-kit/bin/integration-check.mjs` | 66 | 0 |
| `file:.openspec-kit/bin/openspec-archive-rehearsal.mjs` | 594 | 0 |
| `file:.openspec-kit/bin/openspec-native.mjs` | 17 | 0 |
| `file:.openspec-kit/bin/openspec-preflight.mjs` | 420 | 0 |
| `file:.openspec-kit/bin/openspec-runtime.mjs` | 29 | 0 |
| `file:.openspec-kit/bin/osgk-updater.mjs` | 869 | 1 |
| `file:.openspec-kit/bin/osgk-upgrade.mjs` | 3 | 0 |
| `file:.openspec-kit/bin/osgk.mjs` | 39 | 0 |
| `file:.openspec-kit/bin/paseo-workspace.mjs` | 119 | 20 |
| `file:.openspec-kit/bin/pi-compatibility-preflight.mjs` | 134 | 0 |
| `file:.openspec-kit/bin/session-handoff.mjs` | 186 | 11 |
| `file:.openspec-kit/bin/target-creation-check.mjs` | 23 | 0 |
| `file:.openspec-kit/config/agent-actions/governance/command.mjs` | 134 | 0 |
| `file:osgk` | 4 | 0 |
| `file:osgk.cmd` | 2 | 0 |
| `file:.pi/extensions/osgk.ts` | 1 | 0 |

## Exports

- `export:.openspec-kit/pi/package/extensions/index.ts#createOsgkExtension`
- `export:.openspec-kit/pi/package/extensions/index.ts#FAILURE_RECOVERY`
- `export:.openspec-kit/pi/package/extensions/index.ts#failureRecovery`
- `export:.openspec-kit/pi/package/extensions/index.ts#confirmationFailureDetails`
- `export:.openspec-kit/pi/package/extensions/index.ts#nativeFailureOf`
- `export:.openspec-kit/pi/package/extensions/index.ts#registerActionBash`
- `export:.openspec-kit/lib/agent-action-runtime/action.mjs#containedFile`
- `export:.openspec-kit/lib/agent-action-runtime/action.mjs#loadAction`
- `export:.openspec-kit/lib/agent-action-runtime/action.mjs#actionSourceIdentity`
- `export:.openspec-kit/lib/agent-action-runtime/action.mjs#serveAction`
- `export:.openspec-kit/lib/agent-action-runtime/action.mjs#telemetryProjection`
- `export:.openspec-kit/lib/agent-action-runtime/confirmation.mjs#CGF_MESSAGE`
- `export:.openspec-kit/lib/agent-action-runtime/confirmation.mjs#CGF_DELIVERY`
- `export:.openspec-kit/lib/agent-action-runtime/confirmation.mjs#CGF_FAILURE`
- `export:.openspec-kit/lib/agent-action-runtime/confirmation.mjs#nativeDeliveries`
- `export:.openspec-kit/lib/agent-action-runtime/contracts.mjs#validatePublicSchemaValue`
- `export:.openspec-kit/lib/agent-action-runtime/contracts.mjs#validateFrame`
- `export:.openspec-kit/lib/agent-action-runtime/contracts.mjs#schemas`
- `export:.openspec-kit/lib/agent-action-runtime/contracts.mjs#validateWorkingState`
- `export:.openspec-kit/lib/agent-action-runtime/contracts.mjs#validateWorkingStateInput`
- `export:.openspec-kit/lib/agent-action-runtime/contracts.mjs#validateWorkingResult`
- `export:.openspec-kit/lib/agent-action-runtime/contracts.mjs#validateActionInvocation`
- `export:.openspec-kit/lib/agent-action-runtime/contracts.mjs#validateSchemaDefinition`
- `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry`
- `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#supplierImplementations`
- `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#validateFactDefinition`
- `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#validateFactValue`
- `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#factValueIsFresh`
- `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#collectRegisteredFacts`
- `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts`
- `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#observeFrameFacts`
- `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#observationValue`
- `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#observeTargetFacts`
- `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#factExecutionTrace`
- `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#createObservationContext`
- `export:.openspec-kit/lib/agent-action-runtime/governance-family.mjs#renderAction`
- `export:.openspec-kit/lib/agent-action-runtime/governance-family.mjs#familyCatalog`
- `export:.openspec-kit/lib/agent-action-runtime/governance-family.mjs#withinTurnReminderSource`
- `export:.openspec-kit/lib/agent-action-runtime/governance-family.mjs#renderWithinTurnReminder`
- `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#beginConfirmationAttempt`
- `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#finiteRegistry`
- `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#frameActionContract`
- `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#actionRegistry`
- `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#TARGET_REFUSALS`
- `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#establishmentInputError`
- `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#dispatchAction`
- `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#readStructuredInput`
- `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#renderAgentCliResult`
- `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#writeAgentCliSuccess`
- `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#writeCliSuccess`
- `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#writeCliFailure`
- `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#writeActionCliFailure`
- `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#verifiedInputRejection`
- `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#frameInputFromArgs`
- `export:.openspec-kit/lib/agent-action-runtime/paths.mjs#ABSOLUTE_PATH_PATTERN`
- `export:.openspec-kit/lib/agent-action-runtime/paths.mjs#isAbsoluteIdentity`
- `export:.openspec-kit/lib/agent-action-runtime/records.mjs#writeGovernedRecord`
- `export:.openspec-kit/lib/agent-action-runtime/records.mjs#verifyCommittedGovernedRecord`
- `export:.openspec-kit/lib/agent-action-runtime/render.mjs#formatFrame`
- `export:.openspec-kit/lib/agent-action-runtime/render.mjs#renderConfirmationHeader`
- `export:.openspec-kit/lib/agent-action-runtime/render.mjs#renderControlReturnFooter`
- `export:.openspec-kit/lib/agent-action-runtime/render.mjs#nestInstructionHeadings`
- `export:.openspec-kit/lib/agent-action-runtime/render.mjs#renderActionDelivery`
- `export:.openspec-kit/lib/agent-action-runtime/routes.mjs#resolveRoute`
- `export:.openspec-kit/lib/agent-action-runtime/safe-files.mjs#privateFile`
- `export:.openspec-kit/lib/agent-action-runtime/safe-files.mjs#privateDirectory`
- `export:.openspec-kit/lib/agent-action-runtime/safe-files.mjs#privateDirectoryIfPresent`
- `export:.openspec-kit/lib/agent-action-runtime/safe-files.mjs#projectDirectory`
- `export:.openspec-kit/lib/agent-action-runtime/safe-files.mjs#containedPrivatePath`
- `export:.openspec-kit/lib/agent-action-runtime/safe-files.mjs#existingContainedPrivatePath`
- `export:.openspec-kit/lib/agent-action-runtime/safe-files.mjs#projectFile`
- `export:.openspec-kit/lib/agent-action-runtime/safe-files.mjs#atomicPrivateWrite`
- `export:.openspec-kit/lib/agent-action-runtime/session.mjs#CONTEXT_LIMIT`
- `export:.openspec-kit/lib/agent-action-runtime/session.mjs#nativeContext`
- `export:.openspec-kit/lib/agent-action-runtime/session.mjs#MINIMUM_PI_VERSION`
- `export:.openspec-kit/lib/agent-action-runtime/targets.mjs#SLUG`
- `export:.openspec-kit/lib/agent-action-runtime/targets.mjs#targetKindForEntry`
- `export:.openspec-kit/lib/agent-action-runtime/targets.mjs#branchTarget`
- `export:.openspec-kit/lib/agent-action-runtime/targets.mjs#targetCatalog`
- `export:.openspec-kit/lib/agent-action-runtime/targets.mjs#selectedTargetEvidence`
- `export:.openspec-kit/lib/agent-action-runtime/targets.mjs#qualifySelectedTarget`
- `export:.openspec-kit/lib/agent-action-runtime/targets.mjs#qualifyTarget`
- `export:.openspec-kit/lib/agent-action-runtime/targets.mjs#classifyPlacement`
- `export:.openspec-kit/lib/agent-action-runtime/template.mjs#resolveInstructionTemplate`
- `export:.openspec-kit/lib/agent-action-runtime/template.mjs#fenced`
- `export:.openspec-kit/lib/agent-action-runtime/template.mjs#factPresenters`
- `export:.openspec-kit/lib/agent-action-runtime/template.mjs#observationText`
- `export:.openspec-kit/lib/agent-action-runtime/template.mjs#renderFacts`
- `export:.openspec-kit/lib/agent-action-runtime/template.mjs#renderRules`
- `export:.openspec-kit/lib/agent-action-runtime/template.mjs#readInstructionSource`
- `export:.openspec-kit/lib/agent-action-runtime/template.mjs#instructionPresent`
- `export:.openspec-kit/lib/agent-action-runtime/template.mjs#instructionSection`
- `export:.openspec-kit/lib/agent-action-runtime/working-session.mjs#projectHistory`
- `export:.openspec-kit/lib/agent-action-runtime/working-session.mjs#relevantNativeEntries`
- `export:.openspec-kit/lib/agent-action-runtime/yaml.mjs#parseReadableYaml`
- `export:.openspec-kit/lib/agent-action-runtime/yaml.mjs#renderReadableYaml`
- `export:.openspec-kit/lib/branch-cleanup.mjs#CLEANUP_SCHEMA`
- `export:.openspec-kit/lib/branch-cleanup.mjs#CLEANUP_HELP`
- `export:.openspec-kit/lib/branch-cleanup.mjs#validateEligiblePrefix`
- `export:.openspec-kit/lib/branch-cleanup.mjs#eligibleBranch`
- `export:.openspec-kit/lib/branch-cleanup.mjs#parseCleanupArgs`
- `export:.openspec-kit/lib/branch-cleanup.mjs#cleanupResult`
- `export:.openspec-kit/lib/branch-cleanup.mjs#cleanupBranches`
- `export:.openspec-kit/lib/github-repository-policy.mjs#POLICY_SCHEMA`
- `export:.openspec-kit/lib/github-repository-policy.mjs#inspectGitHubRepositoryPolicy`
- `export:.openspec-kit/lib/github-repository-policy.mjs#createGhApiReader`
- `export:.openspec-kit/lib/github-repository-policy.mjs#assessPreMergeHeadCleanup`
- `export:.openspec-kit/lib/github-repository-policy.mjs#decidePostMergeHeadCleanup`
- `export:.openspec-kit/lib/governance-qualification/suppliers.mjs#invokeJson`
- `export:.openspec-kit/lib/governance-qualification/suppliers.mjs#observeProduction`
- `export:.openspec-kit/lib/governed-workspace.mjs#resolvePaseoLauncher`
- `export:.openspec-kit/lib/governed-workspace.mjs#parseWorkspaceInventory`
- `export:.openspec-kit/lib/governed-workspace.mjs#inspectGitCheckout`
- `export:.openspec-kit/lib/governed-workspace.mjs#inspectRegisteredWorktrees`
- `export:.openspec-kit/lib/governed-workspace.mjs#validateBranchPrefix`
- `export:.openspec-kit/lib/governed-workspace.mjs#prepareCanonicalBranch`
- `export:.openspec-kit/lib/governed-workspace.mjs#inspectPaseoCreationState`
- `export:.openspec-kit/lib/governed-workspace.mjs#inspectPaseoComparison`
- `export:.openspec-kit/lib/governed-workspace.mjs#evaluateGitPlacement`
- `export:.openspec-kit/lib/governed-workspace.mjs#workspaceCreateArgs`
- `export:.openspec-kit/lib/governed-workspace.mjs#renderManualCommand`
- `export:.openspec-kit/lib/governed-workspace.mjs#reconcileProvisioning`
- `export:.openspec-kit/lib/governed-workspace.mjs#provisionWorkspace`
- `export:.openspec-kit/lib/governed-workspace.mjs#classifyPrimaryWorkspaces`
- `export:.openspec-kit/lib/governed-workspace.mjs#parseProjectInventory`
- `export:.openspec-kit/lib/governed-workspace.mjs#resolveProjectWorkspace`
- `export:.openspec-kit/lib/governed-workspace.mjs#resolveOrCreateProject`
- `export:.openspec-kit/lib/integrate.mjs#INTEGRATE_SCHEMA`
- `export:.openspec-kit/lib/integrate.mjs#INTEGRATE_HELP`
- `export:.openspec-kit/lib/integrate.mjs#INTEGRATE_PATHS_HELP`
- `export:.openspec-kit/lib/integrate.mjs#integrationPaths`
- `export:.openspec-kit/lib/integrate.mjs#parseIntegrationArgs`
- `export:.openspec-kit/lib/integrate.mjs#integrationResult`
- `export:.openspec-kit/lib/integrate.mjs#git`
- `export:.openspec-kit/lib/integrate.mjs#remoteTip`
- `export:.openspec-kit/lib/integrate.mjs#resolveIntegrationTopology`
- `export:.openspec-kit/lib/integrate.mjs#fetchDefault`
- `export:.openspec-kit/lib/integrate.mjs#guardedPush`
- `export:.openspec-kit/lib/integrate.mjs#checkedTopicPaths`
- `export:.openspec-kit/lib/integrate.mjs#integrate`
- `export:.openspec-kit/lib/integration-check.mjs#DECLARATION_PATH`
- `export:.openspec-kit/lib/integration-check.mjs#DEFAULT_TIMEOUT_SECONDS`
- `export:.openspec-kit/lib/integration-check.mjs#MAXIMUM_TIMEOUT_SECONDS`
- `export:.openspec-kit/lib/integration-check.mjs#OUTPUT_TAIL_LINES`
- `export:.openspec-kit/lib/integration-check.mjs#OUTPUT_TAIL_CHARACTERS`
- `export:.openspec-kit/lib/integration-check.mjs#exitCodeForStatus`
- `export:.openspec-kit/lib/integration-check.mjs#parseDeclaration`
- `export:.openspec-kit/lib/integration-check.mjs#cleanOutputTail`
- `export:.openspec-kit/lib/integration-check.mjs#digestDeclaration`
- `export:.openspec-kit/lib/integration-check.mjs#decideReuse`
- `export:.openspec-kit/lib/integration-check.mjs#runCheck`
- `export:.openspec-kit/lib/integration-check.mjs#matchesCheckpoint`
- `export:.openspec-kit/lib/line-endings.mjs#toLf`
- `export:.openspec-kit/lib/line-endings.mjs#splitLines`
- `export:.openspec-kit/lib/line-endings.mjs#stripFinalNewline`
- `export:.openspec-kit/lib/line-endings.mjs#lineEndingKind`
- `export:.openspec-kit/lib/local-residue.mjs#proveTerminalIntegration`
- `export:.openspec-kit/lib/local-residue.mjs#assessLocalResidue`
- `export:.openspec-kit/lib/local-residue.mjs#recheckLocalResidue`
- `export:.openspec-kit/lib/openspec-runtime/index.mjs#SHARED_CONTRACT`
- `export:.openspec-kit/lib/openspec-runtime/index.mjs#digest`
- `export:.openspec-kit/lib/openspec-runtime/index.mjs#refuse`
- `export:.openspec-kit/lib/openspec-runtime/index.mjs#readJson`
- `export:.openspec-kit/lib/openspec-runtime/index.mjs#projectRoot`
- `export:.openspec-kit/lib/openspec-runtime/index.mjs#storeRoot`
- `export:.openspec-kit/lib/openspec-runtime/index.mjs#privateStore`
- `export:.openspec-kit/lib/openspec-runtime/index.mjs#runtimeMetadata`
- `export:.openspec-kit/lib/openspec-runtime/index.mjs#qualifyGeneration`
- `export:.openspec-kit/lib/openspec-runtime/index.mjs#preparedRuntime`
- `export:.openspec-kit/lib/openspec-runtime/index.mjs#resolveRuntime`
- `export:.openspec-kit/lib/openspec-runtime/index.mjs#runRuntime`
- `export:.openspec-kit/lib/openspec-runtime/index.mjs#spawnRuntime`
- `export:.openspec-kit/lib/openspec-runtime/prepare.mjs#prepareRuntime`
- `export:.openspec-kit/lib/openspec-runtime/windows-store.mjs#windowsStore`
- `export:.openspec-kit/lib/pi-bundled-source.mjs#BUNDLED_ENTRY`
- `export:.openspec-kit/lib/pi-bundled-source.mjs#BUNDLED_SOURCE`
- `export:.openspec-kit/lib/pi-bundled-source.mjs#inspectBundledSource`
- `export:.openspec-kit/lib/pi-bundled-source.mjs#default`
- `export:.openspec-kit/lib/pi-trust.mjs#piTrustCoverage`
- `export:.openspec-kit/lib/pi-version.mjs#MINIMUM_PI_VERSION`
- `export:.openspec-kit/lib/pi-version.mjs#isSupportedPiVersion`
- `export:.openspec-kit/lib/session-handoff/admission.mjs#CONFIG_PATH`
- `export:.openspec-kit/lib/session-handoff/admission.mjs#reportsAdmission`
- `export:.openspec-kit/lib/session-handoff/admission.mjs#checkAdmission`
- `export:.openspec-kit/lib/session-handoff/index.mjs#handoffResult`
- `export:.openspec-kit/lib/session-handoff/index.mjs#sessionHandoff`
- `export:.openspec-kit/lib/session-handoff/launch.mjs#TITLE_LIMIT`
- `export:.openspec-kit/lib/session-handoff/launch.mjs#HOLD`
- `export:.openspec-kit/lib/session-handoff/launch.mjs#validatePair`
- `export:.openspec-kit/lib/session-handoff/launch.mjs#KINDS`
- `export:.openspec-kit/lib/session-handoff/launch.mjs#kindForEntry`
- `export:.openspec-kit/lib/session-handoff/launch.mjs#buildTitle`
- `export:.openspec-kit/lib/session-handoff/launch.mjs#identityMatches`
- `export:.openspec-kit/lib/session-handoff/launch.mjs#isTitleRejection`
- `export:.openspec-kit/lib/session-handoff/launch.mjs#launchSession`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#workLabels`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#workPlannerLabel`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#readSourceSession`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#composeLifecyclePacket`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#composeNonChangePacket`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#defaultBranchOf`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#defaultGitCommonDir`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#sameRepository`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#findLabelledAgents`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#findWorkPlanners`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#findRoleAgents`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#deliverToPlanner`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#composeWorkPacket`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#startProblems`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#startLifecycle`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#closeSource`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#markPlanner`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#composeWorkReturnPacket`
- `export:.openspec-kit/lib/session-handoff/paseo.mjs#returnToWorkPlanner`
- `export:.openspec-kit/lib/session-handoff/profiles.mjs#hostProfilePath`
- `export:.openspec-kit/lib/session-handoff/profiles.mjs#loadProfiles`
- `export:.openspec-kit/lib/session-handoff/profiles.mjs#seedHostProfile`
- `export:.openspec-kit/lib/session-handoff/profiles.mjs#selectPair`
- `export:.openspec-kit/lib/session-handoff/profiles.mjs#rolePair`
- `export:.openspec-kit/lib/session-handoff/profiles.mjs#reviewWorkflow`
- `export:.openspec-kit/lib/session-handoff/profiles.mjs#inspectProfiles`
- `export:.openspec-kit/lib/session-handoff/review.mjs#REVIEWER_FLAGS`
- `export:.openspec-kit/lib/session-handoff/review.mjs#REVIEW_LABEL`
- `export:.openspec-kit/lib/session-handoff/review.mjs#WAIT_SECONDS`
- `export:.openspec-kit/lib/session-handoff/review.mjs#POLL_INTERVAL_SECONDS`
- `export:.openspec-kit/lib/session-handoff/review.mjs#STALL_SECONDS`
- `export:.openspec-kit/lib/session-handoff/review.mjs#OVERALL_SECONDS`
- `export:.openspec-kit/lib/session-handoff/review.mjs#FINISH_RESERVE_SECONDS`
- `export:.openspec-kit/lib/session-handoff/review.mjs#checkReviewerProfile`
- `export:.openspec-kit/lib/session-handoff/review.mjs#readStage1Contract`
- `export:.openspec-kit/lib/session-handoff/review.mjs#reviewIdentity`
- `export:.openspec-kit/lib/session-handoff/review.mjs#writeReviewDiff`
- `export:.openspec-kit/lib/session-handoff/review.mjs#reviewIntake`
- `export:.openspec-kit/lib/session-handoff/review.mjs#composeReviewPacket`
- `export:.openspec-kit/lib/session-handoff/review.mjs#validateReviewResult`
- `export:.openspec-kit/lib/session-handoff/review.mjs#coverageRefusal`
- `export:.openspec-kit/lib/session-handoff/review.mjs#awaitReview`
- `export:.openspec-kit/lib/session-handoff/review.mjs#reviewStateRoot`
- `export:.openspec-kit/lib/session-handoff/review.mjs#startReview`
- `export:.openspec-kit/lib/session-handoff/review.mjs#pollReview`
- `export:.openspec-kit/lib/session-handoff/snapshot.mjs#RESIDUE_ALLOWLIST`
- `export:.openspec-kit/lib/session-handoff/snapshot.mjs#snapshotRepository`
- `export:.openspec-kit/lib/session-handoff/snapshot.mjs#compareSnapshots`
- `export:.openspec-kit/lib/target-creation-check.mjs#createCreationApiReader`
- `export:.openspec-kit/lib/target-creation-check.mjs#inspectTargetCreation`
- `export:.openspec-kit/lib/target-creation-check.mjs#renderCreationCheck`
- `export:.openspec-kit/bin/agent-action-tools.mjs#runTools`
- `export:.openspec-kit/bin/branch-cleanup.mjs#runCleanupCli`
- `export:.openspec-kit/bin/generate-agent-action-catalog.mjs#render`
- `export:.openspec-kit/bin/generate-agent-action-catalog.mjs#renderEffects`
- `export:.openspec-kit/bin/generate-agent-action-catalog.mjs#deliveredFactAudit`
- `export:.openspec-kit/bin/generate-agent-action-catalog.mjs#renderReview`
- `export:.openspec-kit/bin/generate-agent-action-catalog.mjs#rebaseInstructionLinks`
- `export:.openspec-kit/bin/generate-agent-action-catalog.mjs#renderMarkdownProjections`
- `export:.openspec-kit/bin/generate-agent-action-catalog.mjs#managedEntryOutputs`
- `export:.openspec-kit/bin/governance-confirm-frame.mjs#run`
- `export:.openspec-kit/bin/integrate.mjs#runIntegrationPathsCli`
- `export:.openspec-kit/bin/integrate.mjs#runIntegrationCli`
- `export:.openspec-kit/bin/integration-check.mjs#INTEGRATION_CHECK_USAGE`
- `export:.openspec-kit/bin/integration-check.mjs#parseRunArgs`
- `export:.openspec-kit/bin/integration-check.mjs#runIntegrationCheckCli`
- `export:.openspec-kit/bin/openspec-archive-rehearsal.mjs#checkTree`
- `export:.openspec-kit/bin/openspec-archive-rehearsal.mjs#compareSynced`
- `export:.openspec-kit/bin/openspec-archive-rehearsal.mjs#rehearseFromRef`
- `export:.openspec-kit/bin/openspec-archive-rehearsal.mjs#rehearse`
- `export:.openspec-kit/bin/openspec-preflight.mjs#findExecutable`
- `export:.openspec-kit/bin/openspec-preflight.mjs#resolveExecutable`
- `export:.openspec-kit/bin/openspec-preflight.mjs#serializeWindowsCommand`
- `export:.openspec-kit/bin/openspec-preflight.mjs#completePreflight`
- `export:.openspec-kit/bin/openspec-preflight.mjs#spawnPortableCommand`
- `export:.openspec-kit/bin/openspec-preflight.mjs#run`
- `export:.openspec-kit/bin/openspec-runtime.mjs#main`
- `export:.openspec-kit/bin/osgk-updater.mjs#REPOSITORY`
- `export:.openspec-kit/bin/osgk-updater.mjs#STATE_SCHEMA`
- `export:.openspec-kit/bin/osgk-updater.mjs#MANIFEST_SCHEMA`
- `export:.openspec-kit/bin/osgk-updater.mjs#COMPATIBILITY_SCHEMA`
- `export:.openspec-kit/bin/osgk-updater.mjs#STATE_PATH`
- `export:.openspec-kit/bin/osgk-updater.mjs#BEGIN_MARKER`
- `export:.openspec-kit/bin/osgk-updater.mjs#END_MARKER`
- `export:.openspec-kit/bin/osgk-updater.mjs#canonicalize`
- `export:.openspec-kit/bin/osgk-updater.mjs#sha256`
- `export:.openspec-kit/bin/osgk-updater.mjs#normalizeRepoPath`
- `export:.openspec-kit/bin/osgk-updater.mjs#splitManagedBlock`
- `export:.openspec-kit/bin/osgk-updater.mjs#validateReleaseManifest`
- `export:.openspec-kit/bin/osgk-updater.mjs#validateCompatibilityManifest`
- `export:.openspec-kit/bin/osgk-updater.mjs#validateInstalledState`
- `export:.openspec-kit/bin/osgk-updater.mjs#recognizeCurrentState`
- `export:.openspec-kit/bin/osgk-updater.mjs#recognizeInstallation`
- `export:.openspec-kit/bin/osgk-updater.mjs#planTransformation`
- `export:.openspec-kit/bin/osgk-updater.mjs#applyTransformation`
- `export:.openspec-kit/bin/osgk-updater.mjs#applyInstallation`
- `export:.openspec-kit/bin/osgk-updater.mjs#containedGitEnv`
- `export:.openspec-kit/bin/osgk-updater.mjs#runUpdaterCommand`
- `export:.openspec-kit/bin/osgk-updater.mjs#resolveGitHubTopology`
- `export:.openspec-kit/bin/osgk-updater.mjs#prepareUpgrade`
- `export:.openspec-kit/bin/osgk-updater.mjs#prepareInstall`
- `export:.openspec-kit/bin/osgk-updater.mjs#publishPrepared`
- `export:.openspec-kit/bin/osgk-updater.mjs#validateArchiveListing`
- `export:.openspec-kit/bin/osgk-updater.mjs#requireGitHubCliVersion`
- `export:.openspec-kit/bin/osgk-updater.mjs#runTarAttempt`
- `export:.openspec-kit/bin/osgk-updater.mjs#extractBundle`
- `export:.openspec-kit/bin/osgk-updater.mjs#acquireCandidate`
- `export:.openspec-kit/bin/osgk-updater.mjs#acquireRelease`
- `export:.openspec-kit/bin/osgk-updater.mjs#attachPiCompatibility`
- `export:.openspec-kit/bin/osgk-updater.mjs#piCompatibilityRoot`
- `export:.openspec-kit/bin/osgk-updater.mjs#validateUpgradeSpecs`
- `export:.openspec-kit/bin/osgk-updater.mjs#seedsHostProfile`
- `export:.openspec-kit/bin/osgk-updater.mjs#runUpgradeCli`
- `export:.openspec-kit/bin/osgk-updater.mjs#main`
- `export:.openspec-kit/bin/osgk-updater.mjs#updaterFailureResult`
- `export:.openspec-kit/bin/pi-compatibility-preflight.mjs#inspectLegacyPiSelections`
- `export:.openspec-kit/bin/pi-compatibility-preflight.mjs#inspectPiCompatibility`
- `export:.openspec-kit/bin/pi-compatibility-preflight.mjs#renderPiCompatibility`
- `export:.openspec-kit/bin/pi-compatibility-preflight.mjs#formatPiCompatibility`
- `export:.openspec-kit/bin/session-handoff.mjs#deriveTarget`
- `export:.openspec-kit/bin/session-handoff.mjs#main`
- `export:.openspec-kit/bin/target-creation-check.mjs#runCreationCheck`
- `export:.openspec-kit/config/agent-actions/governance/command.mjs#command`
- `export:.openspec-kit/config/agent-actions/governance/command.mjs#selectRoute`
- `export:.openspec-kit/config/agent-actions/governance/command.mjs#commandFailure`
- `export:.openspec-kit/config/agent-actions/governance/command.mjs#confirmationPresentation`
- `export:.openspec-kit/config/agent-actions/governance/command.mjs#renderConfirmationInstructions`
- `export:.openspec-kit/config/agent-actions/governance/command.mjs#runConfirmFrame`
- `export:.pi/extensions/osgk.ts#default`

## Pi hooks and registrations

- `hook:before_agent_start@29` in `.openspec-kit/pi/package/extensions/index.ts`
- `hook:session_start@125` in `.openspec-kit/pi/package/extensions/index.ts`
- `hook:session_tree@136` in `.openspec-kit/pi/package/extensions/index.ts`
- `hook:context@265` in `.openspec-kit/pi/package/extensions/index.ts`
- `hook:before_agent_start@432` in `.openspec-kit/pi/package/extensions/index.ts`
- `hook:session_before_fork@147` in `.openspec-kit/pi/package/extensions/index.ts`
- `hook:session_before_switch@147` in `.openspec-kit/pi/package/extensions/index.ts`
- `register:tool@438` in `.openspec-kit/pi/package/extensions/index.ts`

## Failure-code strings

| Unit | Files |
|---|---|
| `code:osgk-automatic-preparation-unavailable` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-bash-settings-unreadable` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-confirmation-attempt-unresolved` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-confirmation-attempt-unresolved:loaded-definition-mismatch` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-confirmation-transport-required` | `.openspec-kit/lib/agent-action-runtime/interfaces.mjs` |
| `code:osgk-confirmation-transport-too-large` | `.openspec-kit/lib/agent-action-runtime/interfaces.mjs` |
| `code:osgk-confirmation-transport-unqualified` | `.openspec-kit/lib/agent-action-runtime/interfaces.mjs` |
| `code:osgk-context-binding-changed` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-context-binding-changed:history-rewritten` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-context-binding-changed:history-too-long` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-context-binding-changed:retained-entry-missing` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-context-binding-changed:session-or-worktree-changed` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-context-binding-changed:state-result-mismatch` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-context-binding-changed:system-prompt-missing` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-context-body-too-large` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-context-receipt-uncertain` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-context-receipt-unverified` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-context-source-changed` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-native-bash-overlap-unsupported` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-native-input-rejection-context-mismatch` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-native-interruption` | `.openspec-kit/pi/package/extensions/index.ts` |
| `code:osgk-native-timeout` | `.openspec-kit/pi/package/extensions/index.ts` |

Recovery classes named in the extension: `new-session`, `owner-action`, `re-establish`, `retry-safe`, `stop`.

## `osgk` subcommands

`subcommand:branch-cleanup`, `subcommand:integrate-paths`, `subcommand:integration-check`, `subcommand:integrate`, `subcommand:target-creation-check`, `subcommand:runtime`, `subcommand:actions`, `subcommand:presentation`, `subcommand:governance.confirm-frame`, `subcommand:default-updater`

## Facts in today's fact catalogue (`.openspec-kit/config/agent-actions/facts.yaml`)

`fact-today:repository.identity`, `fact-today:worktree.identity`, `fact-today:git.branch`, `fact-today:git.branch-target`, `fact-today:git.head`, `fact-today:git.changes`, `fact-today:runtime.pi-paseo`, `fact-today:session.binding`, `fact-today:target.catalog`, `fact-today:target.selected`, `fact-today:openspec.runtime`, `fact-today:openspec.health`, `fact-today:openspec.schema`, `fact-today:change.identity`, `fact-today:plan.artifacts`, `fact-today:plan.progress`
