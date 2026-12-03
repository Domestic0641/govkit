# Audit part: three questions about the old kit

Facts only. Paths are relative to the repository root. `FW` is `legacy/bin/lib/framework.mjs`.
`CF` is `legacy/bin/check-framework.mjs`. `CA` is `legacy/bin/check-actions.mjs`.
Parse results for the seven cards were obtained by running `parse()` and `check()` from `FW` on each card
(read only; nothing written). Each card was run once wrapped as `# Actions` + card, and once all seven together.

## Question 1: what the parser and checks require of an action

### 1A. Text format the parser reads

1. The parser is `parse(text)` in FW:121-190. It reads one whole document. CR LF is read as LF (FW:125).
2. Level-1 heading `# Name` (FW:126). `# Actions` opens the actions section (FW:128). A heading equal to `Rules`, `Information`, `Facts`, `Commands` or `Profiles` opens a catalogue (FW:128, CATALOGUES FW:89-95). The first other level-1 heading before any section is the title (FW:128).
3. Before any section, every line is preamble. In the preamble, `## id · Title` makes a preamble topic, not an action (FW:131-132).
4. Action heading: `## id · Title`, regex `^## ([^\s·]+)\s*(?:·\s*(.*))?$` (FW:136). It is an action only after `# Actions` (FW:138). A missing title falls back to the id (FW:137).
5. Action fields are bold names at the start of a line: `**Name:** text` (regex FW:142). Names read for an action: Workflow, Purpose, Context, Profile, Isolation, Notes (FIELDS FW:48), plus Procedure, Records, Routes (FW:143). A bold line with any other name is not a field; it is added to the current field's text (FW:184).
6. Field text runs until the next field or heading. Text may start on the same line as the bold name or on the lines after it (FW:144, 184). A line starting `#` inside a field is stored escaped as `\#` and read back (FW:100-101, 184).
7. Step line: `N. type \`label\` · sentence`, regex `^\d+\.\s+(observe|judge|act|delegate|review)\s+\`([^\`]+)\`\s*(?:·\s*(.*))?$` (FW:153; STEP_TYPES FW:50). The `·` and sentence are optional in the regex.
8. Step continuation text: a line indented 3 or more spaces, read as sentence text, with 3 spaces removed (FW:160). Only when no step field has started (FW:160).
9. Step field line: exactly 3 spaces, `- `, a name of letters and spaces, a colon (`^ {3}- ([A-Za-z ]+?):\s*(.*)$`, FW:155). The name must be in STEP_PARTS (FW:52-56): Options, Ref, Stop, Ask, Produces, Mutates, Blocked if, Invokes, Passes, Expects, Then, Of, Against. An unknown name is dropped and ends the field (FW:156). A line with 4 spaces before `- ` does not match the field regex.
10. Which step types may carry which field (STEP_PARTS FW:52-56): Options on judge only; Mutates on act only; Invokes, Passes, Expects, Then on delegate only; Of and Against on review only; Blocked if on act, delegate, observe, review; Ref, Stop, Ask, Produces on every type.
11. Step field continuation: a line with 5 or more spaces, added to string fields only (FW:159).
12. Field value syntax: Ref is `rules \`a\`, \`b\`; facts \`f\`; helpers \`h\`; steps \`label\`` (FW:116-119). Produces and Against are `\`record\` › entry; \`record\` › entry` (FW:114). Of is backticked labels (FW:157). Passes and Expects are `;`-separated; an item is `\`id\`: detail`, or the whole text as the id when it has no backticks (FW:115). Invokes has backticks stripped (FW:158). Options, Stop, Ask, Mutates, Blocked if and Then are kept as plain text, backticks included (FW:158).
13. Records section line: `` - `record` › entry — `step`, `step` · when: text `` (regex FW:163; `when` split FW:164). Lines that do not match are ignored (FW:166).
14. Routes section: route line `- **name** → target` (also `->`) (FW:168). Route fields, each 2 spaces then `- `: `Kind:` (FW:181; unknown value becomes `next`, FW:182), `Decided by:` alone on its line (FW:171), `Command:` (FW:177), `Effects:` (FW:179), `Information:` alone on its line (FW:172). Decided-by items: 4 spaces, `- \`label\` → answer` (FW:173). Information items: 4 spaces, `- [writes|sets|passes|drafts] \`id\`: detail` (FW:175). Kinds: next, re-route, end, return, blocked (FW:81). Text after `Information:` on the same line is not read (FW:172 needs end of line).
15. Context may be `same`, `fresh`, `fork`, `either` (CONTEXTS FW:61), or contingent text `by \`record\` [or \`record\`] › entry.property → value: context | …` (parseContingent FW:281). Profile is a catalogue id or contingent.
16. Isolation, when present, must be `none` or `by review.isolation` (ISOLATION FW:58; check FW:373-375).
17. Schema: `legacy/schema/action-schema.md` §2 table (lines 60-80) lists the sections; §3 the five step types (lines 86-160); §9 the 19 invariants (lines 716-737). FW:2 says FW implements the schema and adds nothing.

### 1B. Mandatory sections and fields (what check() enforces)

18. The parser itself requires nothing: a missing field reads as an empty string (FW:138). A missing `**Records:**` section reads as no records (FW:104).
19. `check(doc)` is FW:285-421. For every action it reports: Context empty (`no Context`) and Profile empty (`no Profile`) (FW:376-377). So Context and Profile are mandatory.
20. Purpose, Procedure, Records, Routes and Notes: no check reports them empty. An action with no routes or no steps raises no message from `check()` (read of FW:285-421).
21. Per step: label present and unique (FW:292-293); label not ending in a joining word like `-and`, `-the` (FW:295); type in STEP_TYPES (FW:296); field only on the types that carry it (FW:297).
22. Deciding step (judge with Options) must be named by a route's Decided by, or have a Stop, or Produce an entry (FW:305-307). A Stop needs an Ask (FW:308).
23. Review step: needs sentence text, a non-empty Of, each Of an earlier step, each Against an existing catalogue entry, a Produces whose entry is named exactly `review`, and no Options or Stop (FW:309-316).
24. Delegate step: Invokes must name an action in the same document; that action's Context must be `fresh` or `either`; it must have a return route; each Expects id must be drafted by that return route (FW:317-322).
25. Records: each `record › entry` must exist in the Information catalogue (FW:325), have a producing step (FW:327), and each named step must exist and produce it (FW:328). A record with no `· when:` must be written on every terminal route (next, re-route, end) by a non-judge step that runs before the route leaves (FW:333-341).
26. A step with `Blocked if` needs a route of Kind blocked in the action, or a preamble topic with id `blocked-route` (FW:343).
27. Routes: a command named by a route must exist in Commands with Kind route (FW:350-352); a route may not carry Effects (FW:353); a route needs a target (FW:354); a Decided by label must be a step, an answer needs that step to have Options and to match one by prefix (FW:355-358); Information ids must be in the Information catalogue (FW:359-360); `drafts` only on return routes, `writes` not on return routes, `sets` only on the action's Records (FW:361-363). Route targets are not checked to be actions.
28. Return route: must be the action's only route, decided by a judge step, and some action must delegate to it (or route to it) (FW:367-371). Each `drafts` id must be a preamble topic or committed by a caller (FW:372).
29. Contingent Context/Profile: entry must exist, declare the property, be written by an action upstream, and map each declared value once; targets must be valid contexts or catalogued profiles (FW:378-387). A non-contingent Context must be in CONTEXTS (FW:388). A Profile must be a catalogued profile (FW:389).
30. Whole document: no dated or "(owner, …)" text outside Notes and Kit source (FW:393-396); every rule has a non-empty Summary (FW:398); fact Definition at most 300 bytes (FW:407); a step's Ref facts must be named in its text (FW:408-412); fetched and linked rule rules (FW:400-419).

### 1C. Catalogues a reference must resolve against

31. Rules: `Ref: rules` ids must be in the Rules catalogue (FW:298). A rule with Applies `always` may not be cited (FW:298). A rule with Applies `fetched` may not be listed in Ref (FW:299).
32. Facts: `Ref: facts` ids must be in the Facts catalogue (FW:300).
33. Helpers: `Ref: helpers` ids must be in the Commands catalogue (FW:301). Any Commands kind is accepted (the `kinds` list at FW:93 is not tested).
34. Steps: `Ref: steps` ids must be labels in the same action (FW:302).
35. Records and Produces: `record › entry` must be an entry of an Information item (FW:303, 325; entryOf FW:287).
36. Profiles: Profile id must be in the Profiles catalogue (FW:389). Route Command ids: Commands catalogue (FW:350).
37. Delegate Invokes: an action id in the same document (FW:317-318). Review Against: Information entries (FW:313).
38. The `applies`, `kinds` and `use` lists in CATALOGUES (FW:90, 92, 93) are not read by any check (grep of `.applies`, `.kinds`, `.use` in `legacy/bin/*.mjs` and `legacy/bin/lib/*.mjs` found no use).

### 1D. Where the checks read the action from

39. `legacy/bin/lib/framework.mjs` `load(root)` reads `<root>/framework.md` only (FW:431). `exists(root)` tests the same file (FW:443).
40. CF reads one file: `--framework <path>`, default `legacy/framework.md` (CF:18-20). It parses that one file and runs every test on it.
41. CA reads `legacy/framework.md` directly (CA:16-17, `K` at CA:~42, `FW.load(K)` CA:294, 1404-1405, 1475). It appends test actions found by searching for `\n## idea.intent · ` in that file (FW:434-437, 442).
42. `legacy/bin/lib/action-admission.mjs:11` holds a fixed list `ACTIONS` of 13 action ids (idea.intent, idea.research, …). Line 182 refuses any action id not in it (`not-built`).
43. CF and CA name legacy actions and catalogue items by id and fail without them: CF:69 (`idea.intent` Context), CF:74 (information `research` › `report`), CF:82 (exact list of 8 preamble topic ids), CF:92 (`act()` throws `no action <id>`), CF:94-122 (mutation examples on `idea.intent`, `change.propose`, `research.execute`, `review.planning`, `change.write`), CF:249-251 (exactly 17 static items).
44. CF also reads files beside the framework file: `docs/card-weight.md` (CF:326-328), two adapter docs (CF:350-353), `install-manifest.txt` (CF:386-387), `templates/` (CF:164).

### 1E. What fails for the four cases asked about

45. Action has no facts (no `Ref: facts`, empty Facts catalogue): `parse()` raises nothing. `check()` raises nothing for it (facts checked only when cited, FW:300). The card renders with no Facts section (render.mjs:86-88). In CF the run fails where it takes a fixed fact: CF:122 (`d.facts.find(f => f.id === 'project.inventory')` then `f.fields` throws on undefined, which `run` reports as `threw:` at CF:25-26), CF:293, CF:305 (`project.context`), CF:308 (expects slots for `project.inventory`).
46. Action has no Kit source field: `Kit source` is not a field of an action (FIELDS FW:48). For catalogue items it is listed (FW:90-94), optional on facts, commands and profiles (FW:92-94; serialize skips it when empty FW:238), and written as an empty block on rules and information (FW:239). No check in FW, CF or CA reports a missing Kit source. CF:177 checks only that "Kit source" text is not on a rendered card.
47. Rule has no Applies field: `parse()` reads it as empty (FW:139). `check()` raises nothing for it: FW:298-299 compare Applies only to `always` and `fetched`, FW:79 and FW:400-404 likewise. The card renderer treats an empty Applies as neither always (render.mjs:33, 50), nor fetched (render.mjs:99), nor linked (render.mjs:100), so it prints the rule in full like a `pasted` rule (render.mjs:102). CF:332 (`pasted` filter for the budget test) would not count it.
48. Action sits in its own file, not in one `framework.md`: `parse(<file>)` with no `# Actions` heading gives `doc.actions = []`; the `## id · Title` line becomes a preamble topic (FW:130-132; run result for each of the seven cards: actions 0, topics 1). With a `# Actions` heading added, the action parses (actions 1). Then `check()` has empty catalogues, so every Ref rule, Produces/record entry, Profile and Against is reported as "not in the catalogue" (FW:298, 300-304, 313, 325, 389). `load()` and CA/CF read only `framework.md` (FW:431; CF:19-20; CA:16-17), so a separate action file is not read by any of them.

### 1F. The seven cards in `minimal-kit/cards/`, read through `parse()` and `check()`

Cards are `purpose.md`, `planning.md`, `plan-review.md`, `execute.md`, `delivery-review.md`, `completion.md`, `worker.md`.

49. All seven: no `# Actions` heading and no title heading. `parse(card)` gives zero actions and one preamble topic. (FW:128-132; run: purpose, planning, plan-review, execute, delivery-review, completion, worker each `actions=0 topics=<id>`.)
50. All seven: no Rules, Information, Facts, Commands or Profiles catalogue exists in `minimal-kit/`. Wrapped as `# Actions`+card, `check()` reports "not in the catalogue" for: rules `research`, `findings`, `follow-ups`, `independent-review` (purpose:24,33; planning:24,28,39,53; plan-review:30,37,55; execute:25; completion:25; worker:19); every `Produces`, record and `Against` entry such as `research › question`, `capability › purpose`, `capability-ledger › approval`, `plan › meaning`, `plan-ledger › approval`, `plan-ledger › evidence` (cards' Produces, Records and Against lines); and Profiles `planner`, `executor`, `worker`.
51. Step action id `worker` in the delegate steps of `purpose.md:27`, `planning.md:31`, `execute.md:18`: `Invokes: worker` resolves only if `worker.md` is in the same document (FW:317-318). In the combined run it resolves.
52. `purpose.md:20-21`, `purpose.md:35-37` etc: judge steps with Options are all named by a route or have a Stop; no message.
53. `plan-review.md:13-14` and `delivery-review.md:12-13`: `**Isolation:** by independent-review`. The checker accepts only `none` or `by review.isolation` (FW:58, 373-374). Message: `Isolation "by independent-review" is not one of none, by review.isolation`.
54. `plan-review.md` steps 2-6 (lines 24-56) and `delivery-review.md` steps 2-4 (lines 22-37): review steps produce `plan-ledger › plan-review` or `plan-ledger › delivery-review`. The checker requires a Produces entry named `review` (FW:314). Message `produces no \`review\` entry line (schema invariant 14)`, once per review step: 5 in plan-review, 3 in delivery-review.
55. `plan-review.md:22-23`, `execute.md:15`, `delivery-review.md:20-21`, `completion.md:18`: steps with `Blocked if`. None of the cards has a route of Kind blocked, and a single card has no preamble topic `blocked-route`. Message at FW:343, once each.
56. `planning.md:62-69` (steps 10 and 11, `write-meaning`, `write-tasks`): the field lines are indented 4 spaces (`    - Mutates:`, `    - Produces:`). FW:155 needs exactly 3. The parser reads them as step text (FW:160): `mutates` and `produces` are empty on both steps (run output). Consequences from `check()`: records `plan › meaning`, `plan-ledger › approval`, `plan › tasks` report "has no producing step" or "names step … which does not produce it".
57. `planning.md`, steps 1-9: `Mutates`/`Produces` etc. are indented 3 spaces and parse correctly.
58. Delegate steps: `Passes:` text without backticks (`purpose.md:28`, `planning.md:32`, `execute.md:19`) is read as one item whose id is the whole sentence (FW:115). `Expects:` in `execute.md:20` is `` `plan-ledger` › evidence; finding lines; follow-up lines ``: items `plan-ledger`, `finding lines`, `follow-up lines`.
59. `Then:` lines hold backticked labels (`purpose.md:30`, `planning.md:34`, `execute.md:21`); the parser keeps the backticks in the text (FW:158). No check reads Then.
60. `worker.md:29`: the return route has `- Information: drafts: …` on one line. The parser needs `Information:` alone on its line, with items on following lines (FW:172, 175). `route.info` is empty (run output). So the check `expects … which worker's return does not draft` (FW:322) fires for each Expects item: `research` (purpose:29, planning:33), `plan-ledger`, `finding lines`, `follow-up lines` (execute:20).
61. `worker.md` has no `**Records:**` section; the parser reads no records and `check()` raises nothing for that. `worker.md:3`-`worker.md:10`: Context `either`, Profile `worker`. Profile `worker` is not in any Profiles catalogue (FW:389).
62. `worker.md:21-22` (`result-complete`): a judge with no Options, named by the return route's Decided by; accepted (FW:369).
63. `worker.md` return route: target text `the calling action` is kept as the target; not checked.
64. `execute.md:6-7` and `worker.md:7-8`: Context `either` is accepted (FW:61, 388); an invoked action must be `fresh` or `either` (FW:320): `worker` is `either`, accepted.
65. `purpose.md:45-49`: records `capability › purpose` (no `when:`) and `capability-ledger › approval` (no `when:`). Routes `belongs elsewhere` (re-route, leaves at `covered-already`, `purpose.md:57-60`) and `withdrawn` (end, leaves at `approve-purpose`, `purpose.md:61-64`) end before the producing act step `write-purpose` (step 7). Message at FW:339 for `capability › purpose` and `capability-ledger › approval` on route "belongs elsewhere".
66. `completion.md:31-33`: record `plan-ledger › completion` (no `when:`) is produced by `apply-delivered` (step 3, act). Route `not accepted` leaves at `accept` (step 2, `completion.md:41-44`). Message at FW:339.
67. `completion.md:31-33`: record `plan-ledger › completion` names step `accept`, but step `accept` has no Produces for it (`completion.md:19-25`). Message at FW:328 `names step accept, which does not produce it`.
68. `execute.md:28-29`: record `plan-ledger › evidence` names steps `hand-tasks` and `assess-returns`; `hand-tasks` (delegate, `execute.md:16-21`) has no Produces. Message at FW:328 for `hand-tasks`.
69. `purpose.md:47`, `planning.md:73`: record `research › report` names step `conduct-research`, which has no Produces (`purpose.md:26-30`, `planning.md:30-34`). Messages at FW:327-328.
70. `plan-review.md:61-69`: two routes `passed` and `findings`, both decided by `independence-right` with no answer, both Kind next. No check forbids it (a review step is not deciding, FW:257, 305).
71. `plan-review.md:16`-`74`, `delivery-review.md:15`-`55`: Context `same`, Profile `planner`; the Profile fails only because no Profiles catalogue exists.
72. The cards use `Isolation` with value `by independent-review`; FW:59 (`REVIEW_WORKER = 'review.worker'`) and FW:370 look for the id `review.worker` and the value `by review.isolation`.
73. Card text layout: the schema says a step's text is a short line then a list with bold leads (schema §3 lines 91-92); no check tests it for the seven cards (the schema statement is not in `check()`).
74. Card step text "ask together with `approve-items`" (`planning.md:59-61`) and similar prose: not read by any check.

## Question 2: committing to a branch that is not checked out (the `ideas` branch)

### 2A. Modules and functions

1. `legacy/bin/lib/route.mjs` `commit({repo, files, msg, remote, beforeUpdate})` (route.mjs:163-167). It writes each draft file to its path (route.mjs:164) and calls `commitFiles` with `branch: 'ideas'` (route.mjs:165). The name `'ideas'` is written in the call.
2. `legacy/bin/lib/git-store.mjs` `commitFiles({repo, branch, paths, message, remote, tries = 3, beforeUpdate})` (git-store.mjs:346-371). The header comment says it is "B3's checkout-less method with the old-tip guard" (git-store.mjs:325).
3. Support functions: `git()` runs `git -C repo …` through `execFileSync` with an argument array and `GIT_TERMINAL_PROMPT=0` (git-store.mjs:14-22); `branchTip()` (git-store.mjs:194-211); `worktreeOf()` (git-store.mjs:329-336); `touchedSince()` (git-store.mjs:339-342); `ConflictError` (git-store.mjs:326-328).
4. Before the commit, `route.mjs prepare()` (route.mjs:73-142) reads drafts with `listDrafts` (git-store.mjs:295-316) and the `ideas` tip with `ideasRead` (state.mjs:120-124).

### 2B. Git plumbing commands used by `commitFiles`

5. `git rev-parse --show-toplevel` (git-store.mjs:348).
6. `git worktree list --porcelain` (via `worktreeList`, git-store.mjs:88) to find a worktree that has the branch checked out. If one has it, `commitFiles` throws `GitError` and commits nothing (git-store.mjs:349-350).
7. Each path must exist in the working tree, else `GitError` (git-store.mjs:351).
8. `git hash-object -w --no-filters -- <file>` for each path (git-store.mjs:356).
9. A temporary index file in the system temp folder (`mkdtempSync(tmpdir()/commit-files-)`, `GIT_INDEX_FILE`) (git-store.mjs:352, 357). `rm` of the folder in `finally` (git-store.mjs:370).
10. `git read-tree <old tip>` into that index, or `git read-tree --empty` when the branch has no tip (git-store.mjs:359).
11. `git update-index --add --cacheinfo 100644,<blob>,<path>` per path (git-store.mjs:360). Mode is fixed at 100644.
12. `git write-tree` (git-store.mjs:361).
13. If the new tree equals `old^{tree}`, it returns `{commit: old, unchanged: true}` and makes no commit (git-store.mjs:362; uses `git rev-parse <old>^{tree}`).
14. `git commit-tree <tree> [-p <old>] -F -` with the message on stdin (git-store.mjs:363). With no old tip there is no parent (a root commit).
15. `git update-ref refs/heads/<branch> <commit> <expected>`, where `expected` is the local branch value, or the zero id when no local branch exists (git-store.mjs:355, 365). A non-zero exit is read as "the tip moved" (`soft`).
16. HEAD, the index and the working tree of any checkout are not touched; the module header says so (git-store.mjs:3).

### 2C. How a moved branch tip is handled

17. Tip chosen for each attempt: `branchTip(repo, branch, {remote})` (git-store.mjs:355). It reads `refs/heads/<b>` and `refs/remotes/<remote>/<b>` with `git for-each-ref` (git-store.mjs:198). If both exist and differ it runs `git merge-base`: local older than published → the published tip is used; published older → the local tip; neither (diverged) → the local tip, with `diverged: true` and `other` set (git-store.mjs:201-207). Only local: local. Only published: published (git-store.mjs:208-209).
18. If `update-ref` fails because the ref no longer equals `expected`, `commitFiles` computes which of the route's paths were touched by commits in `old..newTip` with `git log -z --format= --name-only --no-renames <range> -- :(literal)<path>` (git-store.mjs:366, 339-342).
19. If any route path was touched: it throws `ConflictError` naming the paths: "another session changed … nothing was committed and the drafts are unchanged" (git-store.mjs:367).
20. If none was touched: the loop runs again from the new tip and rebuilds the tree and commit (git-store.mjs:354-368). Default `tries = 3` (git-store.mjs:346). After the last try it throws `GitError`: `"<branch>" moved on each of N attempts; nothing was committed and the drafts are unchanged` (git-store.mjs:369).
21. `route.mjs commit()` catches any error and puts the draft files back: writes the original text, or removes the file when it was copied from another checkout (route.mjs:166). A `ConflictError` becomes a refusal `clash (retry-safe)` (route.mjs:166).
22. `beforeUpdate({attempt, old, repo})` runs after the commit object exists and before `update-ref` (git-store.mjs:364; comment git-store.mjs:345).
23. Follow-up drafts have a second check in `route.mjs prepare()`: `git log --format=%h <draftOf>..<ideas.tip> -- :(literal)<path>`; any commit found gives refusal `follow-up-moved (retry-safe)` (route.mjs:114-117).
24. When the local branch is missing and only the published one exists, `expected` is the zero id (git-store.mjs:355) and the parent is the published tip.

### 2D. How pushes are handled

25. `commitFiles` and `route.mjs commit` do not push (git-store.mjs:346-371; route.mjs:163-167). Route output in `legacy/bin/action.mjs:455` and `:740` ends with the line `not published: publication under the policy is checkpoint-publish's, which is not built.`
26. Push code is `publishBranch({repo, remote, branch = 'ideas', tries = 3, beforePush})` (git-store.mjs:392-429). Callers: `legacy/bin/record.mjs:217-222` (`record publish --remote <name> [--branch]`, remote required, record.mjs:218-219) and `legacy/bin/lib/publish.mjs:73` (`checkpointPublish`, used by `legacy/bin/checkpoint-publish.mjs:25`, registered at `legacy/bin/osgk.mjs:47`).
27. The push command: `git push --porcelain <remote> refs/heads/<b>:refs/heads/<b>`, with `LC_ALL=C` and `GIT_TERMINAL_PROMPT=0` (git-store.mjs:400). Never forced; there is no `--force` or `+` in the refspec.
28. Success: exit 0 and a status line whose flag is space, `*` or `=` (git-store.mjs:402). Status line found by regex on `git push --porcelain` output (git-store.mjs:376-381).
29. Retry only when the line flag is `!` and the summary starts `[rejected] (fetch first)` or `[rejected] (non-fast-forward)` (git-store.mjs:403).
30. On retry: `git fetch -q <remote> +refs/heads/<b>:refs/remotes/<remote>/<b>` (git-store.mjs:405); refuse if local-only commits include merge commits (`git rev-list --merges theirs..mine`, git-store.mjs:407); then, for each local-only commit in `git rev-list --reverse theirs..mine` (git-store.mjs:410): list its changed paths with `git diff-tree -r -z --no-commit-id --no-renames --root` (git-store.mjs:387-391, 411), check if the remote touched any of them since the merge base (`touchedSince`, git-store.mjs:413), then `git read-tree <tip>` into a temp index, `git update-index` (`--force-remove` for deletes, `--add --cacheinfo mode,blob,path` otherwise), `git write-tree`, skip the commit if the tree did not change, else `git commit-tree <tree> -p <tip> -F -` with the original message and the original author name, email and date (git-store.mjs:415-422, 382-386).
31. After rebuilding, `git update-ref refs/heads/<b> <rebuiltTip> <mine>` moves the local branch; if that fails, it goes round again (git-store.mjs:425).
32. Retry count `tries` defaults to 3 (git-store.mjs:392). `checkpointPublish` passes 3 for `ideas` and 1 for any other branch (publish.mjs:73).
33. `checkpointPublish` (publish.mjs:65-78) first refuses with `not-published` when: the branch does not exist locally (:68), the remote is not configured (:69), or the publication policy does not permit a remote effect (:70-71; policy read from the project context line by `publicationPolicy`, publish.mjs:14-17; `manual` and `local-only` do not permit). After `publishBranch` it reads the remote tip with `git ls-remote --refs` (publish.mjs:19-23, 75) and reports `published` if it equals the local tip, even if the push reported a failure (publish.mjs:76), else `not-published` with the reason (publish.mjs:77).

### 2E. If the target branch is protected or the push is rejected

34. Any rejection that is not `[rejected] (fetch first)` or `(non-fast-forward)`, including a remote refusal line like `[remote rejected]`, is not retried. `publishBranch` throws `GitError`: `push of "<b>" to <remote> failed and is not retried: <status summary or last stderr line>` (git-store.mjs:404). The local commits stay on the local branch.
35. When the fetch-first/non-fast-forward retry hits a path the remote also changed: `ConflictError`: `<paths> changed on <remote>/<b> and in local commit <sha9>; nothing was published and the local commits are unchanged` (git-store.mjs:414).
36. When all tries are used: `GitError` `could not publish "<b>" in N attempts; the local commits stay on the local branch` (git-store.mjs:427).
37. There is no check of branch protection or rules for `ideas` in `publishBranch` or `checkpointPublish`. `githubPolicy()` (publish.mjs:39-49, using `inspectGitHubRepositoryPolicy`, github-repository-policy.mjs:20-40, which reads `branchState.protected`, branch rules and classic protection) is called only with the default branch: `integrate.mjs:77` and `integrate.mjs:166`.
38. For the default branch, `publishMerge` (integrate.mjs:76-98) re-reads the policy before pushing and stops with `code: 'policy'` and `publication: 'not-attempted'` unless the route is `direct-eligible` (integrate.mjs:77-78). It uses `guardedPush` (publish.mjs:52-61), a push with a temporary pre-push hook that allows only one ref update from the expected old tip. It reads the remote tip back (integrate.mjs:81) and reports `not-published` with `uncertain` or `not-verified` when the read-back differs (integrate.mjs:82-83).
39. `legacy/bin/lib/branch-cleanup.mjs:109, 125, 129` also pushes (`--force-with-lease`, branch deletions, `archive/` copies); these are for `change/*` branches, not `ideas`.

## Question 3: where each record is kept

Layout of the table: item; path; branch; module that defines the path; fixed or configurable.

1. Ideas branch itself. Name `ideas` (an orphan branch: first commit has no parent, git-store.mjs:359, 363). It is not checked out: records are committed by `commitFiles` (section 2) and read by `git cat-file`/`ls-tree` at the ref (git-store.mjs:113-166). Hard-coded as a string: route.mjs:165, state.mjs:121, git-store.mjs:296, 320, 392 (default parameter), record.mjs:220, publish.mjs:73. Overridable only where a caller passes a branch: `record commit --branch` (record.mjs:208-212 flag list) and `record publish --branch` (record.mjs:218-220); the route commit passes `'ideas'` itself. The framework text says the same: legacy/framework.md:3533, 3598, 3707 (Location fields).
2. Idea artifact (intent, sequence, etc.). `ideas/<slug>/idea.md`, on `ideas`. Defined in records.mjs:32 (title line), state.mjs:129 and 141 (read path). Fixed. Slug list is derived from the folder names under `ideas/` at the tip (state.mjs:124-126).
3. Idea ledger. `ideas/<slug>/ledger.md`, on `ideas`. Defined in records.mjs:22-23, 30 (header derived from path regex), ledger.mjs:66, state.mjs:129, change-place.mjs:201 and 211. Fixed.
4. Research artifact. `ideas/<slug>/research.md`, on `ideas`. Defined in records.mjs:33, research-units.mjs:16 and 86, route.mjs:77. Fixed.
5. Research unit files (drafts). `ideas/<slug>/research/<unit>.md`, written in the primary checkout as drafts and folded into `research.md`; the unit files are left out of the commit (route.mjs:86; research-units.mjs:4, 11, 77-81). Defined in research-units.mjs:11 (`unitFile`). Fixed.
6. Follow-ups. One file each, `follow-ups/<id>.md`, on `ideas`. The id is `<yyyy-mm-dd>-<short-slug>` with `-2`, `-3` added when taken (legacy/framework.md:3707). Drafts: `<checkout>/follow-ups/<id>.md` (follow-ups.mjs:13 `draftDir`, :49, :100). Committed read: follow-ups.mjs:102. The draft scan in git-store.mjs:305 reads `follow-ups/*.md` (not deeper) and `ideas/` (deep); `draftPaths` filter at git-store.mjs:319-321. Fixed.
7. Drafts of ideas and follow-ups before a route. Uncommitted files in any registered worktree (git-store.mjs:280-284, 295-316). Fixed folder names `ideas` and `follow-ups`.
8. Change folder. `openspec/changes/<name>/` with `proposal.md`, `design.md`, `tasks.md`, `ledger.md` (project.mjs:24, 32), on branch `change/<name>` in its own worktree (git-store.mjs:221, 263; framework.md:3481-3482). Not on the default branch while active (git-store.mjs:257). Fixed.
9. Change ledger. `openspec/changes/<name>/ledger.md` on `change/<name>`. Defined in records.mjs:21-22, 31; ledger.mjs:48, 63; change-place.mjs:125. Fixed.
10. Change unit and evidence files. `openspec/changes/<name>/units/<ids>.md` and `openspec/changes/<name>/evidence/` (execute.mjs:53, 267; complete.mjs:32-33; records.mjs:21). Fixed. Drafts folder `openspec/changes/<name>/drafts/<target path>` is stated in legacy/framework.md:3482 (not checked in code here).
11. Archived change. `openspec/changes/archive/<yyyy-mm-dd>-<name>/` on the default branch (git-store.mjs:246-253; state.mjs:94, 110; ledger.mjs:48). Fixed.
12. Withdrawn change. Branch `archive/change/<name>` (git-store.mjs:231-244; branch-cleanup.mjs:24, 116-129; ledger.mjs:56). Fixed.
13. Default branch. Not hard-coded. `defaultResolution` (git-store.mjs:168-187): the caller's ref (`--default`), else `refs/remotes/<remote>/HEAD`, else the primary checkout's branch unless it is `change/*` or detached, else an error. Configurable per call.
14. Remote name. Default `'origin'` in `branchTip`, `listDrafts`, `commitFiles`, `publishBranch` signatures (git-store.mjs:194, 295, 346, 392); `--remote` flags in record.mjs:218, 208-213.
15. Templates used to build records: `templates/<record>/…` under the kit root (records.mjs:41, 138). Fixed relative to the kit root.
16. Configuration files in `legacy/config/` (`model-roles.yaml`, `prices.yaml`, `session-admission.yaml`): a search of them for `ideas`, `follow-ups` and `openspec/changes` found only a comment on `model-roles.yaml:3` about `openspec/changes/<name>/model-roles.yaml`. No setting there changes a record path.
17. No environment variable or config key that renames the `ideas` branch or the record folders was found in `legacy/bin` (search for `OSGK_` in git-store.mjs, records.mjs, state.mjs, follow-ups.mjs, route.mjs found none, and for ideas-branch settings found none).
