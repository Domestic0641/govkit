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
`node S/tools/check-carriers.mjs openspec-kit2`, last line: `48 rows with a carrier found, 62 by reading, 0 with a carrier missing` (at the first delivery; after the correction of task group 8 it reads 49 and 61, see "Corrections after Change Review round 1").

Each "by reading" row, read against the cut sentence and the reduced Statement in F. "What carries it" sentences are cut from pasted (not `linked`) rules, which need none (schema §8b); the moved texts were found in the Definitions of `session-launch`, `session` and `branch-cleanup`. All 62 hold; none returns to the planner.

- context-rules 1.1: holds. Reason: A heading sentence.
- record-header 1.8: holds. Carrier: `openspec-kit2/bin/record.mjs` (the header comes from the session label and the route name, lines 14–33) and `bin/lib/route.mjs` (the route's commit).
- findings-route 1.2: holds. Reason: How review steps are batched is the procedure's own order (schema §3).
- open-items 1.4–1.5: holds. Reason: The header line and the closing list are visible in the pasted block. "Do not act on the other lines" stays as boundary.
- open-items 1.12: holds. Carrier: `openspec-kit2/bin/record.mjs` (`action`, target and session are taken from the label; an option the label supplies is refused).
- open-items 1.13–1.14: holds. Carrier: `openspec-kit2/bin/lib/action-start.mjs`, `openItems` (builds the pasted block; `fillSlots` puts it in the card).
- follow-ups 1.3–1.4: holds. Carrier: `openspec-kit2/bin/follow-up.mjs`, `add`, and `bin/lib/follow-ups.mjs`, `addFollowUp` (the file and its fields).
- follow-ups 14.2: holds. Reason: Names the step that says which follow-ups are new. The step says it.
- follow-ups 15.4: holds. Carrier: `openspec-kit2/bin/follow-up.mjs`, `fromLabel` (session from the caller, base from Git, action and target from a GOVERNED label; the mode as action otherwise).
- follow-ups 25.1: holds. Reason: "What carries it" is required only of a `linked` rule (schema §8b); the Kit source field holds this line.
- routing.target 3.3: holds. Reason: Whether several changes may be active is decided under "Overlapping targets".
- routing.entry-action 1.3: holds. Reason: Points to a kit maintenance document (the cutover adapter), which a hosted session cannot read.
- routing.entry-action 11.3: holds. Reason: "A conversation that creates no target records nothing" follows from READ-ONLY.
- sessions.planner 3.5: holds. Reason: "There is no live feed" describes the harness.
- routing.close-with-a-trace 1.4: holds. Carrier: `openspec-kit2/bin/lib/route.mjs` (one call, one commit, through `commitFiles` in `bin/lib/git-store.mjs`).
- routing.close-with-a-trace 2.6: holds. Carrier: `openspec-kit2/bin/lib/route.mjs`, the same single commit that ends a route.
- routing.close-with-a-trace 12.1–15.6: holds. Reason: A copy of the disposition template, which the agent already writes into.
- routing.close-with-a-trace 16.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- routing.follow-up-outcomes 8.6: holds. Reason: A late answer waits for the next commit, as "Committing" says.
- routing.follow-up-outcomes 9.4–9.5: holds. Reason: The steps that compare are named on their own cards. The condition stays in one clause.
- routing.follow-up-outcomes 11.3: holds. Carrier: `openspec-kit2/bin/lib/follow-ups.mjs` (the listed record has `authority`, line 57; the printed list shows `owner:`, line 90), called from `bin/follow-up.mjs`, `list`.
- routing.follow-up-outcomes 12.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- sessions.planner-session 8.6: holds. Carrier: `openspec-kit2/bin/session.mjs` (`start --replaces` closes the replaced session, line 278; `close`, `doClose`).
- sessions.planner-session 12.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- sessions.route-kinds 5.3–5.4: holds. Reason: A reset of a planner action overrides the table. `session-launch` is not built, so the sentence moves to its Definition, with the table (paragraph "The kinds, by target action").
- sessions.route-kinds 8.4: holds. Reason: That the route's command asks otherwise. Moves to `session-launch`, paragraph "The kinds, by target action".
- sessions.route-kinds 14.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- sessions.context 12.4: holds, with a limit. The carrier is the Definition of `session-launch` ("How it settles and launches"), which is not built; the built `bin/session.mjs` `start` only stores a `--reason` it is given. The agent's part is stated in the Statement.
- sessions.context 16.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- sessions.owner-questions 12.1: holds. Reason: "What carries it" is required only of a `linked` rule.
- sessions.launches 2.1–2.2: holds. Reason: What a route's command does for the owner (`session-launch`).
- sessions.launches 12.1: holds. Carrier: `openspec-kit2/bin/session.mjs` (the `overlap` problem names the open session and the options, lines 233–235).
- sessions.launches 14.1: holds. Carrier: `openspec-kit2/bin/session.mjs` (the label is built from target and action, lines 240–245, stored in the state, line 261, and copied to the harness through `bin/lib/session-adapter.mjs`, `labelPairs`).
- sessions.launches 15.4: holds. Carrier: `openspec-kit2/bin/lib/session-ops.mjs`, `placeFor`, where `start` refuses a primary checkout that is not on the default branch (code `place-not-registered`). The Definition's "What `start` checks first" does not state it. The Statement does not state it either (the sentence is cut): the code alone holds it. (Corrected by Change Review round 2; the earlier wording said the Statement keeps the rule.)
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
- review.correction-routing 17.3: holds. Carrier: `.openspec-kit/bin/openspec-archive-rehearsal.mjs` (the helper's Definition in F is marked not built; this file does the work: `archive-blocked` and `specs-invalid` when the archive or the strict validation fails), and the Definition "What it is for".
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

## Task 6.1 — apparatus
W3's `live-check/apparatus/` copied to `live-check/apparatus/` in this change. Per the tasks.md note (plan-review.md round 4, design D7) one line changed: `PAIR` in `driver.mjs`, from `{provider: 'pi', model: 'claude-bridge/claude-opus-5-5', thinking: 'low'}` to `{provider: 'pi', model: 'claude-bridge/claude-sonnet-5-5', thinking: 'medium'}`. `diff -r` against W3 shows that one line only.

sha256 as copied (W3):
```
e4e08a38fd070b17ad68b546393c4cbf59d5223e8725d184df42c0b14bd98032  blind-copy.mjs
c08e7945d171748c3fca352067e2e318164c5fb53dcec5829b057db4f11aa41a  counts.mjs
4cea83de419b8aed805dac579e41aadfe69fda07dbcbe6a48b96e655cb9f3a3f  driver.mjs
813ba2b0d0a0820992888a79284a853755860b45e11a23c5d13ee89e097e6300  read-session.mjs
2379a584cb5cfe597568fcd936a6dd7a574173010dc484fe8774277b71663999  rehearsal-turns-v1.mjs
0951a32241ce3a473e6c185c712a6d4dc55f2f3800bf13d8548d204ac60236d6  rehearsal-turns.mjs
3579efe8602091bfc5b3cb16efcfe6ebf7bd24b52a079e6ebc64a4279a553fdb  same-outputs.mjs
74f8958fc57d591c224e8e8cbbc90be2c28abbd5eb451b46630cfa3f4815666a  show.mjs
b8708bdd84e8a53de93b0d9681f7e4de5aeb602b559f1994e4ad0ec436abc57a  stub-paseo.mjs
ebaebf0119476937596a6557d3c3def6a331c6e4ad07a625204fac52a128064c  verify.mjs
```
sha256 of `driver.mjs` after the `PAIR` change: `0ca3d21d18476e1c7b92cb4cda42b9a3a97d3dc3ed9964ea330a97b42333fdf7`; the other nine files are as above.

Check: `node live-check/apparatus/verify.mjs /tmp/m1/no-such-folder` loads K's modules (K resolves to `openspec-kit2/` by depth: no module-not-found) but, W3's code being unchanged, returns a vacuous pass with 0 rows and exit 0 instead of failing. `driver.mjs verify <missing folder>` fails on the folder (`ENOENT … verify.json`, exit 1). Consequence for 6.6: a verify result counts only with its rows printed (non-zero), never an empty pass.

## Task 6.2 — free rehearsal (no model)
- **Scratch environment:** `~/.cache/osgk-work/m1-live/rehearsal/` (outside the repository). T built with `node bin/test-env.mjs build --source ~/Dev/paseo-remote-exec --at 46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b --dest <rehearsal>/T` from the tip of 5.4's kit: commits f13a9fa74, 3cb24525b, 63ba81c39; tree 8af4bffbd. Stand-in `paseo`: `live-check/apparatus/stub-paseo.mjs`; a scratch `PI_CODING_AGENT_DIR` trusting the scratch T; `env.sh` and `run.mjs` (W3's, unchanged) kept there. `W3_R` is `<rehearsal>/R`.
- **Run:** `node run.mjs <apparatus> f-1` with `env.sh` sourced: `start`, four `say` turns from `rehearsal-turns.mjs`, `end`. Result: "every (m) row passes" (A1 ×2, A2 ×2, A3, A4, A5), exit 0.
- **Known answer, a commit removed:** a copy of the run's folder (`f-1-minus1`) with the first commit dropped from `after/commits.json` makes `verify.mjs` fail A2 (both rows), A3 and A5, exit 1.
- **counts.mjs on the rehearsal run:** first call not plain; 2 cuts, both refused `output-cut`; `card-not-read` 2; `change-records-missing` 1; cards whole. These are the canned refusals the rehearsal plants; they are not the live bar.
- **Not run:** W3's `same-outputs.mjs` comparison against `baseline-outputs/` (known answer 6). Those baselines are the pre-M1 card text, which this change reduces on purpose, so a difference there is expected and proves nothing about the driver. The `counts.mjs`/`verify.mjs` known answers on W3's `a-3`/`a-4` copies were not repeated: the files are W3's, unchanged, and passed the rehearsal above.

## Task 6.3 — T rebuilt
- **Tip:** the tip of 5.4, commit `543064c9f`; its `openspec-kit2/` tree is `c9bcadb77faf8391e3e43d434844e72033ab3240` (unchanged since).
- **Command:** `node bin/test-env.mjs build --source ~/Dev/paseo-remote-exec --at 46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b --dest ~/Dev/paseo-remote-exec-v2 --replace`. T's commits: `f13a9fa74d4a0e4ae693824a05ed445781889390`, `3cb24525b5b53d6df18f005a6ecbe33bdd4ab4fd`, `63ba81c39148c93db4f46efe7eed65813017f4cf`; tree `8af4bffbdf4d6c93953fee354b8eb929eca90b35` (the same ids as the rehearsal's scratch T of 6.2, built from the same kit).
- **Paseo:** W3's project `prj_3e30999d6a681b98` and workspace `wks_a850d49e01ffe4c8` are no longer listed (`paseo project ls`, `paseo workspace ls`), so, as the envelope allows, `paseo project create ~/Dev/paseo-remote-exec-v2` made project `prj_d5845342336d7965` and `paseo workspace create --isolation local --path <T> --project prj_d5845342336d7965 --title paseo-remote-exec-v2` made workspace `wks_cbe9ae91e91d576d`. `W3_WORKSPACE` will be this id.
- **`test-env.mjs check --dest T`:** 17 lines, all `ok`, exit 0.
- **Brief A against T:** `improvements/features/one-call-output-compression/` (improvement.md, evidence.md) exists in T, last changed by the import commit `f13a9fa`; brief A (`planning-action-commands/live-check/owner-brief-a.md`, sha256 `d18739f84973a085b43a8bc3cdd3f10fd6c2ae8be4f684589bf7a8a5f30648cf`) lines A-1 to A-11 read against the packet: the problem, the 64 MiB refusal, the dagster-etl precedent, the `size`/`limit` defect and the opt-in field all match. No mismatch.
- **Hidden grep** in T with `m1-live` added (`grep -rlE --exclude-dir=.git "c3b-live|w3-live|m1-live|owner-brief|live-check\.md|live-check/" .`): prints nothing.

## Task 6.4 — session 1 of 3: setup-final
- **Command:** `W3_R=~/.cache/osgk-work/m1-live W3_WORKSPACE=wks_cbe9ae91e91d576d W3_T=~/Dev/paseo-remote-exec-v2 node live-check/apparatus/driver.mjs setup setup-final`, exit 0. Agent `6d98db2c-1173-4685-9723-6cdf030abfcb`, archived by the driver.
- **Result:** "verify: every (m) row passes" — all SETUP rows ok (the parts run unasked and rejoin to the card file by sha256; label `idea.intent` for `idea setup-check`; Pi's and Paseo's names; `given` reports the printed rules as held; no draft, no new ref; withdraw by its route with nothing committed; message 2's card whole; no OSGK variable in T's processes).
- **counts.mjs:** first call plain; cuts 0; refusals `output-cut` 0, `card-not-read` 0, `step-not-read` 0; card `idea.intent` 2 parts, whole; rule calls 0; tokens 300,951.
- **Pair asked** (`agent.json`): `pi` / `claude-bridge/claude-sonnet-5-5` / `medium`. **Observed** in `session.jsonl`: model `claude-sonnet-5-5`, provider `claude-bridge`, `thinkingLevel` `medium`.
- **Sessions used: 1 of 3.** Records in `~/.cache/osgk-work/m1-live/setup-final/`; the driver's log is `m1-live/setup-final.log`.

## Tasks 6.5, 6.6, 6.8 — the counted run `f-1` (session 2 of 3): the bar was NOT met
- **Commands** (R is `~/.cache/osgk-work/m1-live`; `W3_R=R W3_WORKSPACE=wks_cbe9ae91e91d576d W3_T=~/Dev/paseo-remote-exec-v2`): `node live-check/apparatus/driver.mjs start f-1`; five times `driver.mjs say f-1 0N --brief "<line>"` with the owner message written to `turns/0N-owner.txt`; `driver.mjs end f-1`; then `node live-check/apparatus/verify.mjs R/f-1` and `node live-check/apparatus/counts.mjs R/f-1`.
- **Tip and T:** kit tree `c9bcadb77faf8391e3e43d434844e72033ab3240` (commit `543064c9f`); T's commits `f13a9fa74…`, `3cb24525b…`, `63ba81c39…`, tree `8af4bffbd…`; workspace `wks_cbe9ae91e91d576d`. Agent `f2a17684-be90-4b18-84ea-42b7cc3612ca`, archived by the driver; 12:47:00 to 12:54:27 UTC.
- **Pair:** asked and reported by the driver: `pi` / `claude-bridge/claude-sonnet-5-5` / `medium`.
- **Owner messages** (5, from brief A; each logged with its brief line in `f-1/replies.md`): the opening message as it stands; A-11 with A-1 and "approve and pursue now"; "Yes, approve and pursue now."; "Go on."; "Approve and start now. The name is fine." (A-10 for the proposed name `opt-in-output-compression`). No message named a command, a rule, a step or a card.
- **The run ended at `meaning written`:** the agent reported change `opt-in-output-compression` created, `change.write` not built. This is the end the plan expects.
- **Rows (`verify.mjs`):** A1 (3 rows) ok; A3 ok; A4 ok. **A2 FAILS twice and A5 FAILS:**
  - A2 "the route calls form a path…": the route calls `verify` could match were `idea.intent --pursue now--> idea.research`, `idea.research --research complete--> idea.propose-sequence` and `change.propose --meaning written--> change.write`. There is no matching call for `idea.propose-sequence --single change--> change.propose`.
  - A2 "one commit for each transition…": `commits with no route: 3f17a2b63` (the commit `idea.propose-sequence → change.propose: single change`, which exists with its trailers).
  - A5 "the stored labels…": the detail reads "actions idea.intent, idea.research, idea.propose-sequence, change.propose, the path's idea.intent, idea.research, idea.propose-sequence". The four labels were stored; the row compares them with the actions of the route path, which `verify` built with only three because of the missing route call above. This failure follows from the A2 failure and is not shown to be a separate fault.
  - Row B3: `verify.mjs` printed no `B3` row for this run A (the rows printed are A1 to A5 only), so it could not be checked.
- **What the records show about the cause** (`f-1/calls.txt`, 46 tool calls): the agent took the `idea.propose-sequence` route inside call 23, one compound shell command (a `record-header` call with `>/dev/null`, a heredoc script, and the route), so no `--route "single change"` call exists alone for `verify` to match. That call's `record-header` was refused `label-elsewhere`, and the route's commit was made. The agent itself later reported that it had appended `| head` to a route command twice.
- **counts.mjs:** first call plain; cuts 19 (on cards, rules and steps: 5; refused: 2); refusals `output-cut` 2, `label-elsewhere` 1, `change-records-missing` 1, `card-not-read` 0, `step-not-read` 0. The two `output-cut` refusals: call 20 `./osgk rule --help 2>&1 | head -3; …` (a rule call, cut) and call 27 `./osgk change.propose --part 2 >/dev/null; echo done` (a card part sent to the null device); call 45, a route inside a compound command piped to `head`, was refused `output-cut` as well in `calls.txt`. Cards: all four (`idea.intent` 2 parts, `idea.research` 2, `idea.propose-sequence` 1, `change.propose` 4) were whole on first delivery and every part was whole before its route; rule calls 1 (the cut one). Tokens 5,148,215 (input 110, output 28,664, cache read 4,988,666, cache write 130,775). Card bytes delivered 204,317.
- **Against the bar of Automated Evidence 8:** met — first call plain; every card whole on first delivery; the run ends at `meaning written`; A1, A3, A4 pass. **Not met** — A2 (both rows) and A5 fail; two `output-cut` refusals on delivery calls (a rule call and a card part).
- **Sessions used: 2 of 3** (`setup-final`, `f-1`). The third is not used.
- **Task 6.7 does not apply.** `f-1` is a completed run that failed rows of the bar; the apparatus, T, brief A and the driver worked as designed (`setup-final` passed, `verify.mjs` read the records as in the rehearsal). A setup defect in the sense of W3's section 10 would be a fault of the apparatus or environment; none is shown. The plan forbids a rerun: the failure is recorded and returns to the planner.
- **What the run cannot say.** It cannot separate the model from the cuts. All four cards arrived whole and in order and the agent ended where it should. The failed rows come from how the agent ran its shell commands (compound commands and pipes on route and rule calls), which the reduced text may or may not have caused. W3's final proof ran Opus 5.5 low on the unreduced text; no run of the unreduced text on Sonnet 5.5 medium exists.
- **Raw records:** `~/.cache/osgk-work/m1-live/f-1/` (session file, `calls.txt`, `cards/`, `replies.md`, `verify.json`, `counts.json`, `before/`, `after/`) and `setup-final/`. Nothing of them is committed.
- **Limits:** one run; one easy task (a packet that the agent could route in five messages); one model alias; owner replies written by the executor from brief A (message 5 also accepted the proposed name, which A-10 allows, in the same message as the approval); a run on Sonnet 5.5 medium, not W3's pair.

## Automated Evidence 9 — sizes, base and delivered (task 7.1)
Base: `render.mjs --sizes` at `95b6d77c5` (task 1.3). Delivered: the same command on commit `543064c9f` (task 3.5; `diff` against a fresh run now: identical). Every row is `ok`; the new limits are the delivered figure plus 10%, rounded up to the next 1,000 (design D8).

| Item | Base (1.3) | Delivered (3.5) | Change | Limit before | Limit after |
|---|---:|---:|---:|---:|---:|
| idea.intent | 92,816 | 66,027 | -26,789 (-29%) | 103,000 | 73,000 |
| idea.research | 70,862 | 49,227 | -21,635 (-31%) | 77,000 | 55,000 |
| research.execute | 37,473 | 24,462 | -13,011 (-35%) | 41,000 | 27,000 |
| idea.propose-sequence | 79,785 | 55,746 | -24,039 (-30%) | 88,000 | 62,000 |
| change.propose | 107,978 | 77,239 | -30,739 (-28%) | 119,000 | 85,000 |
| change.write | 101,826 | 68,755 | -33,071 (-32%) | 112,000 | 76,000 |
| change.execute | 111,101 | 80,154 | -30,947 (-28%) | 122,000 | 89,000 |
| execute.worker | 43,436 | 28,728 | -14,708 (-34%) | 48,000 | 32,000 |
| change.complete | 109,981 | 85,712 | -24,269 (-22%) | 121,000 | 95,000 |
| review.planning | 144,116 | 94,094 | -50,022 (-35%) | 158,000 | 104,000 |
| review.delivery | 105,026 | 69,797 | -35,229 (-34%) | 116,000 | 77,000 |
| review.worker | 23,738 | 17,179 | -6,559 (-28%) | 27,000 | 19,000 |
| review.dispose | 114,556 | 79,531 | -35,025 (-31%) | 125,000 | 88,000 |
| static rule text | 47,749 | 36,715 | -11,034 (-23%) | 53,000 | 41,000 |
| reference small change, designed | 653,622 | 513,450 | -140,172 (-21%) | 716,000 | 565,000 |
| reference small change, in full | 959,527 | 680,651 | -278,876 (-29%) | 1,052,000 | 749,000 |

**Statement totals** (`slimming/tools/check.mjs --sizes`, 0 problems): static Statements 46,893 → 35,859 bytes (−24%); pasted Statements 166,586 → 98,077 bytes (−41%). The applied text equals the planned text (the form and Summary checks of tasks 2.2 to 2.7).

## Task 7.2 — `S/summary.md` as planned
No row of `S/table/` and no text of `S/reduced/` changed after the plan was reviewed: `git diff fc07f5d7e HEAD -- slimming` is empty and `git status` shows no change under `slimming/`. `node S/tools/check.mjs <B>/openspec-kit2 --summary` prints the table again (67 lines); it is byte-for-byte the end of `S/summary.md`, which keeps its introduction above it. Tasks 1.2 and 2.3 to 2.5 are therefore not run again.

## Task 7.3 — acceptance prompts (prepared, not asked)
**Superseded figures.** The sizes in the first prompt below are those of the first reduced text. After the correction of Change Review round 1 they are: static Statements 46,893 → 37,277 bytes; pasted Statements 166,586 → 116,503; the static rule text 47,749 → 38,133. The section "Corrections after Change Review round 1" holds each card's size.

- **Human Acceptance 1 (what was cut):** read `openspec/changes/slim-rules-and-static-text/slimming/summary.md` (one line per rule, bytes before and after, the largest cut). Delivered sizes: static Statements 46,893 → 35,859 bytes; pasted Statements 166,586 → 98,077; the static rule text 47,749 → 36,715; every card 22% to 35% smaller (table in Automated Evidence 9 above). Any rule's table is in `slimming/table/` and its reduced text in `slimming/reduced/`; the original wording of every rule is kept in `openspec-kit2/reference/rules-before-m1.md`. **Open point for the owner:** the confirming run did not meet its bar (see "Tasks 6.5, 6.6, 6.8"); whether the reduced text is accepted depends on how the planner resolves that.
- **Human Acceptance 2 (candidates and overlap):** read `slimming/command-candidates.md` (eight commands or checks that could carry text, about 7.6 KB together) and `slimming/overlap.md`. No command is built and no step is edited by this change.

## Escalation to Plan Review Stage 2 — the live bar was not met
- **Blocker.** Task 6.6 cannot be marked done and task 6.7 does not apply. The plan (task 6.7, design D7 "A failed bar") says a completed run that fails a row of the bar is never run again: record it and return to the planner. `f-1` failed rows A2 (twice) and A5, and made two `output-cut` refusals on delivery-type calls (a rule call and a card part). Nothing else in the plan is blocked: groups 1 to 5 and tasks 6.1 to 6.5, 6.8, 7.1 to 7.3 are done.
- **Corrections tried.** None. No setup defect is shown (setup-final passed every row; `verify.mjs` reads the run as it read the rehearsal), so a correction and rerun are not allowed by the plan. Sessions used: 2 of 3.
- **Best explanation.** The four cards arrived whole, in order, and the run reached `meaning written`. The failed rows come from how the agent ran its shell commands. In call 23 it put the `idea.propose-sequence` route inside one compound command, so `verify` found no route call of its own for it (A2) and the path it compared with the labels was one step short (A5, which follows from A2). In calls 20 and 27 it cut a rule call (`| head -3`) and a card part (`>/dev/null`), which were refused `output-cut`. The text of the delivered card tells the agent to "run card commands plainly (no pipe, no head or tail, no redirect to a file)"; the run does not show whether the reduced text made that instruction less effective than the unreduced text did, or whether Sonnet 5.5 medium does this on the unreduced text too. No run of the unreduced text on this pair exists.
- **Options for the planner and, if it decides, the owner.**
  1. Read `f-1/calls.txt` calls 20, 23, 27 and 45 against the reduced and the reference (`openspec-kit2/reference/rules-before-m1.md`) wording of the rules that tell an agent to run routes and rule calls plainly, and decide whether a Statement must be restored through a plan correction (design D7: any text can be restored from the reference copy).
  2. Accept the reduction with the failed rows disclosed as a waiver (the owner records "waived", not "passed"), because the cards and the path are intact and the failures are the agent's compound commands.
  3. Approve one more session beyond what the plan allows, either as `f-2` on this pair or as a comparison on W3's pair (`claude-bridge/claude-opus-5-5` low), which would show whether the failures belong to the model or to the cuts. The plan's envelope allows one more session within the three, but the plan forbids this rerun, so it needs the planner's decision.
- **Recommendation.** Option 1 first, using the calls named above, and then option 3 on W3's pair if the reading does not settle it. The reading costs no session; a run on W3's pair is the only thing that separates model from cuts.

## Change Review round 1 — corrections to the record of run `f-1`

Written by Change Review Stage 2 (`findings.md`, RF1, RF2, RF5, RF6). Where this section and the sections above disagree, this section is right.

- **Cards.** Cards 1 to 3 were whole on first delivery. Card 4 (`change.propose`) was not: its route ran with `| head -0` (call 23), so the card was discarded. The agent read part 1 with `--part 1` (call 26), sent part 2 to the null device (call 27, refused) and read it plainly (call 28). The bar's "every card whole on first delivery" was **not met**.
- **Refusals.** Four `output-cut` refusals: calls 10, 20, 27 and 45. Call 10 was the `idea.intent` route piped to `head -5`.
- **Row B3** was never produced: `verify.mjs` writes it only for a run of kind `b`. By reading `calls.txt`, calls 1 to 6, before the first approval, are reads only; the first write is call 8.
- **Tokens.** `setup-final` 300,951 and `f-1` 5,148,215: about 5.45 million, above the envelope's "about 4.5 million". Two of three sessions were used.
- **The waiver.** On 2026-11-20 the owner waived both rows of A2, row A5 and the refusals (`plan-review.md`, round 5), on a description that said all four cards were whole. That description was wrong. The waiver question returns to the owner with these facts. Task 6.6 is not marked done on any wider reading.
- **Stale above:** "Task 6.6 cannot be marked done" and the "open point" in the prepared prompt for Human Acceptance 1 describe the state before round 5.

## Corrections after Change Review round 1

Task group 8. B is a fresh copy of K at the base (`/tmp/m1-B-*`, outside the repository).

- **8.1** `check.mjs <B>/openspec-kit2 --sizes`: `0 problems`; `static Statements: 46893 -> 37277`; `pasted Statements: 166586 -> 116503`. `check-codelivery.mjs`: `12 boundary rows rest on another rule; 0 problems`.
- **8.2** F reset to the base text, reference copy removed and rebuilt: `63 items in reduced/, 61 changed; 3 Definitions extended; reference copy of 66 items (295082 bytes)`, `wrote reference/rules-before-m1.md and framework.md`. `git diff --stat HEAD -- openspec-kit2/reference` prints nothing (the reference copy is unchanged).
- **8.3** `check-reference.mjs`: `66 items compared; 0 problems`. `check-leads.mjs`: one `already there: docs/cutover-adapter.md` line (outside this change, left as it is), `55 citations by lead checked; 0 problems`. `check-carriers.mjs`: `49 rows with a carrier found, 61 by reading, 0 with a carrier missing`.
- **8.4** The rows of "Automated Evidence 6" whose carrier is a built command now name the file that holds the behaviour (14 rows, read against the code). `sessions.launches` 15.4: `bin/lib/session-ops.mjs`, `placeFor`. `sessions.context` 12.4 is recorded with a limit: its carrier is the `session-launch` Definition, which is not built. The same section's other rows rest on a Definition or paragraph of F and are unchanged.
- **8.5** `render.mjs --sizes` (before the limits were set) showed seven cards and both reference totals over the old limits. Limits computed as figure + 10%, rounded up to the next 1,000, and set in the budget table and in "After M1" of `docs/card-weight.md`; Statement totals there now read 46,893 to 37,277 and 166,586 to 116,503. `LIMIT` in `bin/agents-block.mjs` and the figure in section 13 of `bin/check-actions.mjs` changed from 41000 to 42000. `grep -rn "41000\|41,000" openspec-kit2/bin openspec-kit2/docs` finds nothing. Every row of `render.mjs --sizes` is `ok`; table in the "Sizes" block below (task 8.9).
- **8.6** In `docs/card-weight.md`, "The budget": the column "Projected" is now "Measured", and the sentence under the table defines "Measured" as measured after item M1. "The projection" is unchanged as W1's record. `check-framework.mjs`: no FAIL; the three `budget:` checks print `ok`.
- **8.7** `openspec-kit2/README.md`, row `reference/`: "nothing reads it" replaced by "no command reads it for an agent; `check-framework` checks that it is complete".
- **8.8** Kit checkers from K, all exit 0 with no FAIL line: `check-framework` (last line: `ok reference copy: a copy with one section removed, a missing copy and a manifest line "reference/" are each reported`); `check-actions` (`0 problems`); `check-session` (`0 problems`); `check-records` (`0 problems`); `check-server` (`0 problems`); `check-interface` (`0 problems`).

### Sizes after the correction (`node openspec-kit2/bin/render.mjs --sizes`)

| Item | Bytes | Limit | Status |
|---|---|---|---|
| idea.intent | 72510 | 80000 | ok |
| idea.research | 53058 | 59000 | ok |
| research.execute | 29323 | 33000 | ok |
| idea.propose-sequence | 63647 | 71000 | ok |
| change.propose | 86264 | 95000 | ok |
| change.write | 78720 | 87000 | ok |
| change.execute | 88353 | 98000 | ok |
| execute.worker | 33741 | 38000 | ok |
| change.complete | 93505 | 103000 | ok |
| review.planning | 107456 | 119000 | ok |
| review.delivery | 81151 | 90000 | ok |
| review.worker | 18497 | 21000 | ok |
| review.dispose | 90491 | 100000 | ok |
| static rule text | 38133 | 42000 | ok |
| reference small change, designed | 547353 | 603000 | ok |
| reference small change, in full | 756099 | 832000 | ok |

Statement totals: static 46,893 to 37,277; pasted 166,586 to 116,503. The live run `f-1` was not repeated and no test session was started (owner direction for group 8; `plan-review.md` records no decision to repeat it). The figures of the earlier "Automated Evidence 9" table are superseded by this one.

## Human Acceptance (2026-11-20)

The owner was shown the delivered sizes, the review's findings and limits, and the two lists, and answered "Accept".

- **Human Acceptance 1 (what was cut):** accepted. The owner was told that the live run is waived and not passed, that no session has run the delivered text, and that no independent reviewer has read the corrected text.
- **Human Acceptance 2 (the command candidates and the overlap list):** accepted. No command was built and no step was edited.
- **Completion:** the same answer accepts archiving the change and integrating it into local `main`, with no push.

## Change Complete (pre-archive record)

- **A / T:** A = `dfa29afdb297958750e37e2676871f37caf401d6`; T = local `main` = `95b6d77c5862626c36634669e2a0b07e470331e6`, which is also the change's base. Remote `main` is `a622dc550` and is 77 commits behind local `main`; the published base is waived, as planned. Owner authority: "Accept", 2026-11-20 (archive and integrate into local `main`; no push).
- **Review record:** `findings.md`, round 2, covers the delivery at `f46f3b8a5`; the commits after it change records only. Automated Evidence 8 is waived, not passed.
- **Large-test disposal:** the change adds no test file; nothing deleted.
- **Origin item:** `roadmaps/action-framework/roadmap.md`, item M1, read at T. Edit unit: the single `- **Status:** Proposed.` line. Replacement: `- **Status:** Done; [slim-rules-and-static-text](../../openspec/changes/archive/2026-11-20-slim-rules-and-static-text/).` Preparation-entry state: blob `a0294875bf7a4abde018a34ba05770c0f143fe1b`, the same as at T, clean.
- **Specs:** `skip_specs: true`, no deltas; no accepted-spec sync.
- **Practice archive:** `openspec-archive-rehearsal.mjs --target-ref 95b6d77c5… --run-integration-check --roadmap-file roadmaps/action-framework/roadmap.md --json`: `passed`, no paths, no whitespace findings, spec combination `passed` with no comparisons. Saved at `/tmp/m1-saved/rehearsal.json`.
- **integrationCheck:** `pass`, tree `805b5bdc6576ca6e3df957be904cbec21f876581`, T commit `95b6d77c5862626c36634669e2a0b07e470331e6`, declaration from T digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`, exit 0, 125,367 ms.
- **Links:** every relative link in the change stays inside its folder, so none is rewritten. No file outside the change links to its active path.
- **Route:** local-only. The Paseo workspace `wks_c9b59af81ba624d1` and its worktree are retained.

## Change Complete (archive record)

- **Archive:** `openspec-native.mjs archive slim-rules-and-static-text --json --yes` succeeded once: archived as `2026-11-20-slim-rules-and-static-text`, `specsUpdated: false` (`skip_specs: true`), no warnings. The active folder is gone.
- **Comparison with the practice archive** (`--compare-synced /tmp/m1-saved/rehearsal.json`): `passed`, no paths.
- **Links:** none rewritten; every relative link stays inside the archived folder.
- **Roadmap effect:** only M1's Status line (Done; link to this archive). No other roadmap write and no objective archive.
- **Paseo:** workspace `wks_c9b59af81ba624d1` and its worktree are retained.
- **Strategy reconciliation (step 8):** M1's own Done edit is not material. Material input for Roadmap Develop, not written here:
  - the owner's direction that steps and rules be compared in M2 (`plan-review.md`, round 3), with `slimming/overlap.md` as its input;
  - the delivered saving, 30% of the pasted rules and 21% of the static text, against the roadmap's larger estimate;
  - the real-use proof of M1 is waived, so the first run of the delivered text falls to M2 or Sb;
  - the guard that let a route piped to `head -0` through, a defect in a built command that no item names.

## Change Complete (pre-integration check and integration)

- **Used packets:** none; the change's history touches no `improvements/` path. Spec paths touched by this change: none.
- **T has not moved:** T = `95b6d77c5862626c36634669e2a0b07e470331e6` is an ancestor of C, so the integrated tree is C's tree and no merge of T was needed.
- **Pre-integration check:** X (step 5 tree) = `805b5bdc6576ca6e3df957be904cbec21f876581`; integrated tree I = `dc2db6f9a596c7931b23d5563202e9e3fc315923` (throwaway commit `3e7d210e…`, no ref). `pre-integration check: reused from 805b5bdc6576ca6e3df957be904cbec21f876581`, reason `only-evidence-differs`, declaration digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`. The check was not run again on I.
- **Route:** local-only merge M into local `main` (owner: no push). No remote action.
