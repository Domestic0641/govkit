# Evidence: slim-rules-and-static-text

B = `~/.cache/osgk-work/m1-base/openspec-kit2` (K at base 95b6d77c5). S = `openspec/changes/slim-rules-and-static-text/slimming/`.

## 1.1 Copy of K at the base
`git archive 95b6d77c5… openspec-kit2 | tar -x -C ~/.cache/osgk-work/m1-base`; `git diff --no-index --stat B openspec-kit2` printed nothing.

## Automated Evidence 1 — table complete at the base (task 1.2)
`node S/tools/check.mjs B --sizes`, last four lines:
```
static Statements: 46893 -> 35859
pasted Statements: 166586 -> 98077
sentences by kind and decision: {"boundary shorten":698,"boundary keep":420,"method cut":86,"description cut":141,"method shorten":9,"description shorten":32,"boundary cut":31,"description keep":2,"description move":16}
0 problems
```

## Automated Evidence 10 — co-delivery of boundary rows (task 1.2a)
`node S/tools/check-codelivery.mjs B`: `12 boundary rows rest on another rule; 0 problems`.

## Automated Evidence 9 — sizes at the base (task 1.3)
`node openspec-kit2/bin/render.mjs --sizes` on the unedited tree; matches design D8 "At the base":
```
item | bytes (as built) | limit | status
idea.intent | 92816 | 103000 | ok
idea.research | 70862 | 77000 | ok
research.execute | 37473 | 41000 | ok
idea.propose-sequence | 79785 | 88000 | ok
change.propose | 107978 | 119000 | ok
change.write | 101826 | 112000 | ok
change.execute | 111101 | 122000 | ok
execute.worker | 43436 | 48000 | ok
change.complete | 109981 | 121000 | ok
review.planning | 144116 | 158000 | ok
review.delivery | 105026 | 116000 | ok
review.worker | 23738 | 27000 | ok
review.dispose | 114556 | 125000 | ok
static rule text | 47749 | 53000 | ok
reference small change, designed | 653622 | 716000 | ok
reference small change, in full | 959527 | 1052000 | ok
```

## Task 2.1 — dry run
`node S/tools/apply.mjs openspec-kit2`: `63 items in reduced/, 61 changed; 3 Definitions extended; reference copy of 66 items (295082 bytes)`, `nothing written`.

## Task 2.2 — applied
`apply.mjs --write`: `wrote reference/rules-before-m1.md and framework.md`. `git status --short` outside this change folder: `M openspec-kit2/framework.md`, `?? openspec-kit2/reference/` only.

## Automated Evidence 2 — reference copy equals base (task 2.3)
`node S/tools/check-reference.mjs openspec-kit2 B`: `66 items compared; 0 problems`.

## Automated Evidence 5 — citations by lead (task 2.4)
`node S/tools/check-leads.mjs openspec-kit2 B`:
```
already there: docs/cutover-adapter.md: `follow-ups` has no paragraph "Feedback about another target"
55 citations by lead checked; 0 problems
```
The one `already there` citation is broken at the base and is outside this change; left as it is.

## Automated Evidence 6 — carriers (task 2.5)
`node S/tools/check-carriers.mjs openspec-kit2`, last line: `48 rows with a carrier found, 62 by reading, 0 with a carrier missing`.

Each "by reading" row, read against the cut sentence and the reduced Statement in F. "What carries it" sentences are cut from pasted (not `linked`) rules, which need none (schema §8b); the moved texts were found in the Definitions of `session-launch`, `session` and `branch-cleanup`. All 62 hold; none returns to the planner.

- context-rules 1.1: holds. Reason: A heading sentence.
- record-header 1.8: holds. Reason: Maps the v1 declaration onto the header and the route's commit. It asks nothing of the agent.
- findings-route 1.2: holds. Reason: How review steps are batched is the procedure's own order (schema §3).
- open-items 1.4–1.5: holds. Reason: The header line and the closing list are visible in the pasted block. "Do not act on the other lines" stays as boundary.
- open-items 1.12: holds. Reason: The header is written by the command (`record-header`), which takes the action and the authority from the label and the route.
- open-items 1.13–1.14: holds. Reason: What the command pastes and where. The pasted block shows it.
- follow-ups 1.3–1.4: holds. Reason: The file and its fields are what `osgk follow-up add` writes; its Definition ("`add`") lists them and prints at use.
- follow-ups 14.2: holds. Reason: Names the step that says which follow-ups are new. The step says it.
- follow-ups 15.4: holds. Reason: What `add` records (session and mode) is in its Definition ("What `add` fills in").
- follow-ups 25.1: holds. Reason: "What carries it" is required only of a `linked` rule (schema §8b); the Kit source field holds this line.
- routing.target 3.3: holds. Reason: Whether several changes may be active is decided under "Overlapping targets".
- routing.entry-action 1.3: holds. Reason: Points to a kit maintenance document (the cutover adapter), which a hosted session cannot read.
- routing.entry-action 11.3: holds. Reason: "A conversation that creates no target records nothing" follows from READ-ONLY.
- sessions.planner 3.5: holds. Reason: "There is no live feed" describes the harness.
- routing.close-with-a-trace 1.4: holds. Reason: The route's command commits every entry.
- routing.close-with-a-trace 2.6: holds. Reason: Describes the route's end.
- routing.close-with-a-trace 12.1–15.6: holds. Reason: A copy of the disposition template, which the agent already writes into.
- routing.close-with-a-trace 16.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- routing.follow-up-outcomes 8.6: holds. Reason: A late answer waits for the next commit, as "Committing" says.
- routing.follow-up-outcomes 9.4–9.5: holds. Reason: The steps that compare are named on their own cards. The condition stays in one clause.
- routing.follow-up-outcomes 11.3: holds. Reason: `list` returns `authority` (Definition, "`list`").
- routing.follow-up-outcomes 12.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- sessions.planner-session 8.6: holds. Reason: `osgk session close` and `--replaces` do it (Definition, "`close`", "What `start` does").
- sessions.planner-session 12.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- sessions.route-kinds 5.3–5.4: holds. Reason: A reset of a planner action overrides the table. `session-launch` is not built, so the sentence moves to its Definition, with the table (paragraph "The kinds, by target action").
- sessions.route-kinds 8.4: holds. Reason: That the route's command asks otherwise. Moves to `session-launch`, paragraph "The kinds, by target action".
- sessions.route-kinds 14.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- sessions.context 12.4: holds. Reason: A reset the action's fields require is settled and recorded by the command.
- sessions.context 16.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- sessions.owner-questions 12.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- sessions.launches 2.1–2.2: holds. Reason: What a route's command does for the owner (`session-launch`).
- sessions.launches 12.1: holds. Reason: The command refuses an overlap and names the session (Definition, "What `start` checks first"). The agent's part stays.
- sessions.launches 14.1: holds. Reason: `start` writes the label (Definition, "What `start` does", step 3).
- sessions.launches 15.4: holds. Reason: `start` refuses a wrong place (Definition, "What `start` checks first").
- sessions.launches 21.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- sessions.from-a-follow-up 5.1: holds. Reason: What the call returns when the destination has a planner session. Moves with 4.1–4.3.
- sessions.from-a-follow-up 5.3: holds. Reason: Preamble `open-items` says where a follow-up is shown.
- sessions.from-a-follow-up 8.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- sessions.waiting 8.7: holds. Reason: A dead process sends no notice (same paragraph of the Definition). "Picking up a result" already covers it.
- sessions.waiting 9.4: holds. Reason: "There is no live feed" describes the harness.
- sessions.waiting 11.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- sessions.orchestration 1.2: holds. Reason: Lists parts of the pattern.
- sessions.orchestration 9.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- sessions.cleanup 2.4: holds. Reason: What `branch-cleanup` does to the primary checkout's default branch. Its Definition does not say it; the sentence moves there as paragraph "The primary checkout".
- sessions.cleanup 6.4–6.6: holds. Reason: An idle session the cleanup may not close is an "open session of a closed target", which "Listed with a recommendation" covers.
- sessions.cleanup 10.3–10.5: holds. Reason: What the next cleanup lists, and why the list stays short.
- sessions.cleanup 13.3, 13.5: holds. Reason: Where answers are recorded and what the closing message adds follow from "Report".
- sessions.cleanup 16.2: holds. Reason: What the report says when the primary checkout was kept. Moves to `branch-cleanup`, paragraph "The primary checkout", with 2.4.
- sessions.cleanup 17.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- sessions.another-repository 3.3: holds. Reason: That repository's commands place, label and admit.
- sessions.another-repository 4.1: holds. Reason: What the session is there is that repository's business.
- planning.minimum-sufficiency 6.2: holds. Reason: Says at which step of which action the comparison is made. Each of those steps cites the rule and says so.
- planning.change-boundaries 6.3: holds. Reason: Names the two steps that decide it.
- roadmap.relationship 4.2: holds. Reason: The helper is named in a parenthesis.
- evidence.experiments 7.1–7.2: holds. Reason: Says the rule links to a readiness specification and then restates it.
- evidence.live-behaviour-check 8.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- review.rigor 3.7: holds. Reason: A helper's refusal text does not change coverage; `revision` is not a value. Both describe the old tooling.
- review.correction-routing 6.3: holds. Reason: "Plan review has no delivery step" describes the action.
- review.correction-routing 17.3: holds. Reason: Helper `openspec-archive-rehearsal` fails closed when validator and archive guards disagree (Definition, "What it is for").
- recovery.mechanical-resolution 4.1: holds. Reason: "What carries it" is required only of a `linked` rule. The helper is named in the first paragraph.
- recovery.spec-restoration 3.1: holds. Reason: "What carries it" is required only of a `linked` rule. The helper is named in the first paragraph.
- recovery.archived-change 3.1: holds. Reason: "What carries it" is required only of a `linked` rule.

## Automated Evidence 3 — form of the change to F (task 2.6)
Parsed F at the base and as edited with `bin/lib/framework.mjs` and compared every field of every topic, action, rule, information entry, fact, command and profile (scratch script, not kept). Fields that differ: `Statement` on 61 items, `Kit source` on the same 61, `Definition` on 3 commands (`branch-cleanup`, `session`, `session-launch`). No title, Summary, Applies, action, information or fact changed. `git diff -U0` shows no changed heading line or `**Summary/Applies/Status**` line. `routing.progress` and `work.delegation` have no Kit source line added (the 61 Kit source changes match the 61 changed Statements).

## Automated Evidence 11 — Summary against reduced Statement (task 2.7)
Each of the 61 changed items: its Summary read against its Statement in F as delivered. Every claim in the Summary is stated in the Statement; no missing part returns to the planner.

- blocked-route: holds
- context-rules: holds
- record-header: holds
- findings-route: holds
- open-items: holds
- follow-ups: holds
- routing.owner-messages: holds
- routing.working-mode: holds
- routing.target: holds
- routing.entry-action: holds
- routing.feedback: holds
- routing.primary-idea-first: holds
- routing.close-with-a-trace: holds
- routing.follow-up-outcomes: holds
- routing.focus: holds
- sessions.planner: holds
- sessions.planner-session: holds
- sessions.route-kinds: holds
- sessions.context: holds
- sessions.owner-questions: holds
- sessions.launches: holds
- sessions.from-a-follow-up: holds
- sessions.waiting: holds
- sessions.orchestration: holds
- sessions.cleanup: holds
- sessions.another-repository: holds
- planning.explore-stance: holds
- planning.minimum-sufficiency: holds
- planning.outcome-fidelity: holds
- planning.protected-meaning: holds
- planning.change-boundaries: holds
- planning.unique-meaning: holds
- planning.compose-existing: holds
- records.privacy: holds
- roadmap.relationship: holds
- roadmap.sequencing: holds
- research.sources-and-depth: holds
- research.credible-choices: holds
- evidence.validate-relative-to-claim: holds
- evidence.exploratory-vs-confirmatory: holds
- evidence.least-elaborate-method: holds
- evidence.reuse-truthfully: holds
- evidence.experiments: holds
- evidence.live-behaviour-check: holds
- verification.by-risk: holds
- verification.proportionate-tests: holds
- verification.observable-completion: holds
- build.coding: holds
- review.rigor: holds
- review.isolation: holds
- review.correction-routing: holds
- recovery.bounded: holds
- recovery.mechanical-resolution: holds
- recovery.spec-restoration: holds
- recovery.archived-change: holds
- owner.authority: holds
- owner.requests: holds
- owner.continue-or-stop: holds
- owner.clear-communication: holds
- docs.one-owner: holds
- docs.quality: holds

## Task 3.1 — delivered sizes and new limits
`render.mjs --sizes` after the adoption (figures to the byte equal design D8 "After"; limits = figure + 10%, rounded up to the next 1,000, equal D8 "New limit"):

| Item | Delivered | New limit |
|---|---|---|
| idea.intent | 66027 | 73000 |
| idea.research | 49227 | 55000 |
| research.execute | 24462 | 27000 |
| idea.propose-sequence | 55746 | 62000 |
| change.propose | 77239 | 85000 |
| change.write | 68755 | 76000 |
| change.execute | 80154 | 89000 |
| execute.worker | 28728 | 32000 |
| change.complete | 85712 | 95000 |
| review.planning | 94094 | 104000 |
| review.delivery | 69797 | 77000 |
| review.worker | 17179 | 19000 |
| review.dispose | 79531 | 88000 |
| static rule text | 36715 | 41000 |
| reference small change, designed | 513450 | 565000 |
| reference small change, in full | 680651 | 749000 |

## Task 3.2 — budget table
`K/docs/card-weight.md` "The budget": all sixteen Projected and Limit cells set to 3.1; C1 column and row labels unchanged; the sentence above the table says the figures are those measured after change `slim-rules-and-static-text` (M1), same formula. `render --sizes` reads the new limits (all `ok`).

## Task 3.3 — "After M1"
`K/docs/card-weight.md`: new section "After M1" before "How the budget changes" (base figures, delivered figures, new limits, the two Statement totals, pointer to `reference/rules-before-m1.md`); one sentence at the top of "The projection" says its figures are W1's record from before M1. The limit column was first filled from the pre-edit limits by a script slip and corrected to the computed limits; verified against `render --sizes`.

## Task 3.4 — constants
`LIMIT` in `K/bin/agents-block.mjs` and the pattern in `K/bin/check-actions.mjs` (line 907) set from 53000 to 41000. `grep -rn "53000\|53,000" openspec-kit2/bin docs README.md schema` finds nothing (rc 1).

## Automated Evidence 4 and 9 — sizes as delivered (task 3.5)
`node openspec-kit2/bin/render.mjs --sizes` after tasks 3.2 and 3.4; every row `ok`:
```
item | bytes (as built) | limit | status
idea.intent | 66027 | 73000 | ok
idea.research | 49227 | 55000 | ok
research.execute | 24462 | 27000 | ok
idea.propose-sequence | 55746 | 62000 | ok
change.propose | 77239 | 85000 | ok
change.write | 68755 | 76000 | ok
change.execute | 80154 | 89000 | ok
execute.worker | 28728 | 32000 | ok
change.complete | 85712 | 95000 | ok
review.planning | 94094 | 104000 | ok
review.delivery | 69797 | 77000 | ok
review.worker | 17179 | 19000 | ok
review.dispose | 79531 | 88000 | ok
static rule text | 36715 | 41000 | ok
reference small change, designed | 513450 | 565000 | ok
reference small change, in full | 680651 | 749000 | ok
```

## Task 4.1 — new check
`K/bin/check-framework.mjs` gains `referenceProblems` and `run("reference copy: every item whose Kit source names it has a section, and no install list names reference/")`: it requires the reference file, a `## <id> · ` section for each of the 61 items whose Kit source names `reference/rules-before-m1.md`, and no line naming `reference/` in `install-manifest.txt` or `.openspec-kit/distribution.txt` (read when present beside the framework file). Result: `ok`.

## Automated Evidence 7 — reference guard (task 4.2)
The failing-example run covers: a copy with one section removed, a missing copy, and a manifest text with a line `reference/`. `node openspec-kit2/bin/check-framework.mjs`: rc 0, no `FAIL`; both new checks `ok`. Sensitivity: with the manifest test temporarily disabled the example run printed `FAIL ... (1)`; the file was restored (`git diff --stat`: +19 lines only).

## Task 4.3 — README
`K/README.md` "What is here": row for `reference/` added with the task's wording; the `bin/check-framework.mjs` row now ends "the card budget and the reference copy of the rules". Note for review: the row says "nothing reads it", as the plan words it; only `check-framework` reads it, to check its sections.

## Task 5.1 — kit checkers (Automated Evidence 4)
Run from `openspec-kit2/` with `node bin/<name>.mjs`; none printed `FAIL`; all exit 0. Last lines:

- `check-framework`: `ok   reference copy: a copy with one section removed, a missing copy and a manifest line "reference/" are each reported`
- `check-actions`: `0 problems`
- `check-session`: `0 problems`
- `check-records`: `0 problems`
- `check-server`: `0 problems`

## Task 5.2 — check-interface
`node bin/check-interface.mjs` from `openspec-kit2/`: rc 0, no `FAIL`, last line `0 problems`.

## Automated Evidence 3 (scope) — task 5.3
`git status --short`: changes only in `openspec-kit2/framework.md`, `openspec-kit2/reference/` (rules-before-m1.md), `openspec-kit2/docs/card-weight.md`, `openspec-kit2/bin/agents-block.mjs`, `openspec-kit2/bin/check-actions.mjs`, `openspec-kit2/bin/check-framework.mjs`, `openspec-kit2/README.md`, and this change's folder (tasks.md, evidence.md). Nothing else.

## Task 5.4 — checkpoint
Working commit `execute:` of the delivery so far (groups 1 to 5), staged paths only, whitespace check against the merge-base with `main` (95b6d77c5…): `git diff --cached --check` clean. The confirming run uses the tree of `openspec-kit2/` of this commit; later commits add only this change folder.
