# What was under way in the original repository, and what it means here

Read on 2026-12-03 from `/home/ubuntu/Dev/openspec-governance-kit`: the
`ideas` branch (9 ideas, 135 follow-ups: 79 open, 2 unconfirmed, 48 done,
6 dropped) and the three active changes. Read by the planner from the
records' summaries, the action-framework sequence (version 20) and the
placement-guide draft; the follow-up files were not each read in full.
Nothing here is decided.

## 1. The roadmap that was being worked

The action-framework idea's remaining items, in its delivery order, and
where each stands in the minimal kit.

| Old item | What it wanted | In the minimal kit |
|---|---|---|
| 18. Retire the conversion trace system | no trace tables, no "Kit source" upkeep | Done by design: nothing is traced; `trace.md` is one table. |
| 14. Placement guide and OSGK overlay | a guide saying what belongs in a command, template, route, card, rule; a kit-writing procedure; an overlay for changes that edit the kit | **Not carried yet.** The draft exists (change `placement-guide`, `drafts/placement-model.md`, 224 lines, with the owner's five principles of 2026-12-03). See section 6. |
| 15. Repository exploration and grounding check | exploration at every planning level, recorded with what was read and at which commit; a research index with summaries; entries flagged when their sources moved; research from any planning step | **Partly.** The research ledger, the summaries list and the "Repository surfaces" section are in. Missing: see additions 1 to 3. |
| 16. Fewer correction loops and a review audit | each stop shows the concrete thing the owner is most likely to correct; an approved correction goes straight to the step that writes it; everything reviewed once, only what changed reviewed again; a cost budget with a stop at 1.5 times | **Partly.** One findings rule, no dispose action, re-entry reviews only what changed, two rounds then the owner. Missing: additions 4 and 5. |
| 17. One planning card | intent, sequence and meaning on one card, stops kept | Done: `cards/planning.md`. |
| 13. Live-check routing and method | a cheap method: start from one real failure; one run, read at once for whether it reached the moment under test; at most two setup fixes; then about three counted runs; a task inside the change, approved once with its run count and cost cap | **Not carried.** This is the tightening the owner remembered. It is short and can be the whole standard. See addition 6. |
| 11. Leaner cards and delegation | smaller cards, a light worker tier, one home per sentence | Done by design; the light worker tier is a model question (section 5). |

Other ideas:

| Idea | State | Bearing here |
|---|---|---|
| `coding-and-testing-standards` | sequence of four items; item 1 (testing standard) delivered | The standard is carried whole. Items 3 and 4 (code design standard, refactoring path) are not started; nothing to carry. Its open follow-ups are in section 3. |
| `model-and-context` | intent only | It is the research the owner asked for on rigor and models: a profile chosen from a unit's stakes, ambiguity, complexity and scale; a light worker (Haiku) for well-specified units; compaction thresholds. Use its evidence as the starting point of the kit's first research question. |
| `domain-packs` | intent only | Parked. The split into files and the `standards/` folder are where a pack would attach. |
| `release-and-upgrade` | sequence of three items; change `kit-upgrade-and-release-bundle` in delivery rework | Belongs to step 9 (cutover and migration). |
| `dispatch-large-diff`, `session-close-stops-process`, `unit-guard-scope`, `guard-bulk-rewrite-commands` | small one-change fixes, at intent | The first two are defects in modules the minimal kit reuses (section 3). The last is the "formatters only on named files" line. |

Active changes: `placement-guide` (blocked at its real-use run: the scratch
copy is not a trusted Pi project), `decision-point-tests` (its screening
was inconclusive; the reviewer advised withdrawing it and enforcing the
ladder by a tool), `kit-upgrade-and-release-bundle` (six delivery findings
accepted, rework pending).

## 2. Additions these suggest

Each answers failures recorded in the original repository's follow-ups.

| # | Addition | The recorded failure | Where it would go |
|---|---|---|---|
| 1 | A report whose outcome is "stopped at the budget" or "blocked" cannot support a meaning without the owner knowing | a partial research report passed its review and planning went on (`research-review-passes-partial-report`) | a route check in `planning`; the plan review's "Research sufficient" |
| 2 | The command flags research entries whose sources changed since the entry's commit; each surface is marked exists, exists but unused, or missing | recommendations made without checking the kit; "it already exists" misses (`planning-post-mortem`, `recommending-steps-name-what-exists`, `propose-does-not-read-research`) | the research list; the report template |
| 3 | A last exploration pass over the exact files and tests the tasks touch, when the tasks are written | same | `cards/planning.md`, `write-tasks` |
| 4 | Each owner stop shows the concrete thing most likely to be corrected later (an interface, a schema, a placement table, an outline with one sample section), not a description of it | four to five correction entries per round in change testing-standard | the plan's Meaning: a "Shown to the owner" field |
| 5 | Every plan states a cost budget, and work stops for the owner at 1.5 times it | the owner set this on every remaining item | the plan's Meaning; needs the old `measure` command, which was parked |
| 6 | The live-check method of item 13, as `standards/live-check.md`, given when a task changes agent-facing text | about 60 live sessions with setup and prompting failures; the decision-point-tests post-mortem | `standards/` |
| 7 | A route to withdraw a plan after its branch exists | the agent improvised with "blocked" and branch cleanup (`withdraw-a-created-change`) | `cards/planning.md`, Routes |
| 8 | A place for support files beside the research and the plan ledger | routes refused evidence files that the templates told workers to keep (`evidence-files-refused`, `research-folder-refuses-support-file`) | `records/README.md` |
| 9 | An independent review of a purpose or of wanted items, when the owner asks or the stakes are high | it could not be started for an idea (`idea-level-independent-review`) | `cards/plan-review.md`, admitted before a plan exists |
| 10 | A wanted item has a stable name that a rename does not break | a retitled sequence item lost its change (`origin-item-retitled`, `origin-item-form`) | `records/capability.md`: an `id` line |
| 11 | The model and reasoning level of every started session come from the roles file or the owner's words, and the command refuses anything else | a session started on the wrong model; a planner chose high reasoning unasked (`session-start-wrong-model`, `reasoning-level-chosen-without-owner`) | the session command (step 7) |
| 12 | Completion does every check before it asks the owner, and after the yes it only merges | change.complete stopped three times after approval and had no way out once archived (`completion-without-needless-stops`) | already the card's shape; state it in Notes |

## 3. Known defects in modules the minimal kit reuses

To check and fix as each module is taken in (step 7).

| Module | Follow-up |
|---|---|
| `integrate.mjs` | local default branch diverges from the remote after integration; squashing the default branch into a change copies unpublished local commits |
| `dispatch.mjs`, `reviewer-dispatch.mjs` | a diff over 1 MiB refuses; review lines and result left empty; an unrelated commit on any ref makes an isolated review inadmissible (matters with a records branch); an undispatched entry counted as the first review; reviewer lines classed as owner feedback; a result truncated inside a code span; the reviewer has no git access; one review model for both reviews |
| `session.mjs`, `session-adapter.mjs` | a closed agent revived by reading its log; an executor that ends its turn after a progress line; a started reviewer that finishes without notifying; returns that arrive twice or late; workers left open; a planner that cannot close itself; a handed-off planner with no ready file; `session find` taking 7.6 s; workspace titles that collide or go stale |
| the pre-integration check | it ran long tests inside the change loop (`completion-check-too-long`); it must run the everyday lane only, as the testing standard says |
| `measure.mjs` | misclasses calls that start with `cd … &&` |

## 4. Not relevant here

The OpenSpec archive and its rehearsal, link inventory and spec validation
(seven follow-ups); the sequence mechanics that no longer exist (four); the
conversion trace; card-weight limits for the old cards.

## 5. Models

The original repository's evidence on models: the wrong-model and
unapproved-reasoning incidents (addition 11); "execution never delegates"
(a light worker tier was to be tested); one review model for both reviews;
and the `model-and-context` intent, whose profile framework assesses a unit
by stakes, ambiguity, complexity and scale. The minimal kit's two questions
for independent review (stakes; depends on judgment) are two of those four.
This is the starting evidence for the research on model choice.

## 6. The placement guide

The owner's direction: `docs.agent-instructions` becomes the overlay that
explains what goes where when developing cards. The draft in change
`placement-guide` already says most of it:

- five principles (prose only for judgment; records hold the audit trail; a
  rule states policy, never mechanics; ordered steps go on a card; a
  judgment one action makes stays on its card);
- the test in order: code, template, route, card, shared rule, removed;
- a table of what each kind of element holds and does not hold;
- a placement table for every kit change, checked by both reviews;
- a writing procedure (brief, draft in final form, review, edit, reread in
  place).

Recommended: adapt it as the minimal kit's authoring guide
(`minimal-kit/docs/placement.md`), in this kit's words, with
`standards/` and the plan sections added as places. It is kit-maintenance
documentation: loaded when a change edits the kit, never shipped as a rule.
It replaces the tier table in `audit/rules-review.md`.
