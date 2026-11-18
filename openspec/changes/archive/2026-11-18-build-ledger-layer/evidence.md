# Evidence: build-ledger-layer

Short names as in `design.md`: K is `openspec-kit2/`, F is `K/framework.md`.
Executor: Sonnet 5.5 medium, 2026-11-18.

## 1.1 Start state

- Branch `change/build-ledger-layer`, `HEAD` `4562c1f43` (plan stable at
  `e3476c6b8`). `git status --short` is empty; K is clean.
- From K, `node bin/check-framework.mjs`: 41 `ok` lines, 0 `FAIL`.
- From K, `node bin/check-server.mjs`: `0 problems`.
- **P** (`adopt-placement-decision`): branch tip `6d9d48646` ("complete:
  adopt-placement-decision: archive the change and mark roadmap item P
  Done"). It is archived at
  `openspec/changes/archive/2026-11-18-adopt-placement-decision/` and is an
  ancestor of `origin/main` (`44d57eba8`), where roadmap item P reads
  `Done`. It is not in the local `main` base `001383614` (local `main` is
  ahead 1, behind 11 of `origin/main`). So P is archived on the published
  default branch, but not in this change's base.
- **W1** (weight design): no change branch and no change folder, active or
  archived, on `origin/main` or locally. Roadmap item W1 reads `Proposed`
  at `origin/main` and in the base. Not archived.

## 2.1 The `basis` rename (D4)

- Nine edits made across the six files D4 names: `framework.md` (property
  in the research item's Entries, the Kit source sentence, and the two RF3
  phrases at the base's lines 288 and 431), `templates/research/report.md`
  (comment, property line, and the "when kind is supplied" note on the
  `outcome` line, which names the same property), `templates/examples/research/report.md`,
  `templates/examples/research-run.md` (two lines), `bin/check-framework.mjs`,
  `bin/lib/framework.mjs`.
- From K, `grep -rn "kind (answered\|kind: answered\|kind: supplied\|kind answered\|kind supplied" .`
  prints nothing. No other property reference to `kind` found.
- `node bin/check-framework.mjs`: 41 `ok`, 0 `FAIL`.
  `node bin/check-server.mjs`: `0 problems`.
- `git diff --stat` shows only the six K files plus `tasks.md` (the tick).

## 3.1 Reader and lossless writer-back

- Built `K/bin/lib/records.mjs` (reader, serializer, validation, sequence
  items, review lines, and the writer of task 3.2) and
  `K/bin/check-records.mjs` (temporary folder, `--keep`, `--section=N`).
- From K, `node bin/check-records.mjs`: `ok` for section 2 (17 example
  files, 37 entries: parse, validate, header keys in the writer's order,
  rewrite gives the same bytes) and section 3 (refusals: `kind` twice,
  undeclared property, old report `kind`, undeclared `basis` value,
  duplicate item field, unknown record, unknown kind, missing fixed key).
  `0 problems`.
- Design detail the examples required: a piece between two `---`
  separators with no header (the italic notes in `idea-run.md` and
  `idea-ledger-run.md`) is kept as a note piece, not an entry, so the file
  still writes back byte for byte. No example needed editing. D2 does not
  list this case; it follows from "writing the parsed file again gives
  the same bytes". Not a gap in adopted text.

## 3.2 The writer

- `records.mjs` now holds `buildEntry`, `appendEntry` (pure) and
  `writeEntry` (writes the working-tree file only): numbering, versions,
  new-file titles, appending, pre-filled `## ` headings, refusals (line
  break, missing field, undeclared property, undeclared value, no target,
  unknown entry).
- From K, `node bin/check-records.mjs`: `ok` for sections 1 to 4, `0
  problems`. Section 1 writes, reads back and rewrites all 17 entries
  (fields, headings and template header keys equal the writer's order);
  section 4: ledger entries 1, 2, 3; `idea-run.md` gets version 4; a
  follow-up file is the entry alone.

## 3.3 `record.mjs` write and read

Built `K/bin/record.mjs` (`write`, `read`, `--json`; exit 0, 1 for a
refused record, 2 for an unknown command or option). Run from K in a
fresh temporary folder (`W` stands for `node bin/record.mjs write --file
$T/ledger.md --record change-ledger --kind evidence --change demo --action
change.execute --route "task done" --session s1 --source … --purpose …
--authority "none needed" --base abc1234 --summary … --date 2026-01-02
--task N --outcome pass`):

- `W` with `--task 1`: `…/ledger.md: wrote entry 1 (change-ledger › evidence)`, exit 0.
- `W` with `--task 2`: `wrote entry 2`, exit 0.
- `node bin/record.mjs read $T/ledger.md --json`: two rows, numbers 1 and 2,
  `kind` evidence, summaries `evidence 1` and `evidence 2`, `task` 1 and 2.
- The same write without `--summary`: stderr `"summary" is missing`, exit 1.
- `node bin/record.mjs frob`: stderr `unknown command "frob"` and usage, exit 2.

## 4.1 Git readers

- Built `K/bin/lib/git-store.mjs`: `git` (argument array, `GIT_TERMINAL_PROMPT=0`),
  `readAt`, `listAt`, `childrenAt`, `blobAt`, `defaultRef` (the caller's ref,
  else `refs/remotes/<remote>/HEAD`, else "default branch unknown"),
  `branchTip` (the "which tip is read" rule), `changeBranches`,
  `archivedChange`, `readChangeFile` (local, published, both when they
  differ, default-ref folder, archive).
- Check section 5 (a scratch repository with a bare remote, both inside the
  temporary folder; a dirty index and untracked file left in place): `ok`.
  Branches found `x,y,z`; `archive/change/w` not listed; `x` read from both
  its local and its published tip (they differ); `y` read from
  `origin/change/y` with no local branch; `z` merged; archived `q` found
  and read from the default ref; no default ref is refused; `git status
  --porcelain=v2 --branch`, `ls-files -s`, `HEAD` and the symbolic HEAD are
  identical before and after the reads.
- The check sets `GIT_CONFIG_GLOBAL=/dev/null`, `GIT_CONFIG_NOSYSTEM=1` and a
  fixed identity for its own process, so it does not depend on the user's
  Git configuration.

## 4.2 Guarded commit

- Built `commitFiles` in `git-store.mjs` (D5 steps 0 to 8: refuses a branch
  checked out in any worktree; `old` from `branchTip`; blobs with
  `hash-object -w --no-filters`; temporary index file outside the
  repository; `commit-tree -F -` with the message unchanged;
  `beforeUpdate` hook; `update-ref` with the expected old value; on
  refusal a conflict check, then retry up to `tries`; a same-blob write by
  the other session is not treated as a conflict) and `record.mjs commit`.
  The check's scratch-clone function and push guard are in
  `check-records.mjs`.
- Check section 6: `ok`. Retry case (2 attempts, parent is the commit that
  moved the tip, message unchanged, three files on `ideas`); conflict case
  (`ConflictError` naming the path, draft unchanged, branch as the other
  session left it); clone with only `origin/ideas` (no local `ideas`; the
  result's parent is the `origin/ideas` tip, one root commit only);
  checked-out refusal for both a linked worktree and the main worktree (the
  message names the worktree, no ref moved); a missing path is refused.
- By hand in a temporary repository: `record.mjs commit` committed (exit 0),
  repeated it reported "nothing to commit" (exit 0), and on the checked-out
  `main` was refused (exit 1).
- Finding while writing the check: a branch named `ideas` and a folder
  `ideas/` make bare `ideas` ambiguous to `git log`; the check uses
  `refs/heads/ideas`. The library always uses full refs.

## 4.3 Publish with retry and the push guard

- Built `publishBranch` in `git-store.mjs` (D5 publish steps 1 to 4:
  `git push --porcelain` with `LC_ALL=C`, never `--force`; retry only on a
  `!` line with `[rejected] (fetch first)` or `(non-fast-forward)`; fetch
  into `refs/remotes/<remote>/<branch>`; rebuild each missing local commit
  on the fetched tip from its own changed paths with its message, author
  and author date; a conflict stops when the remote's blob differs from
  the merge base's and from the commit's; no merge base is the same rule
  with an absent base; the local branch moves with the old-tip guard; local
  merge commits are refused) and `record.mjs publish --remote <name>`. A
  `beforePush` hook runs before every `git push`.
- Check section 7: `ok`. Retry (B fast-forwards in 1 attempt; A's push is
  rejected, so 2 attempts and 1 rebuilt commit; the remote tip's parent is
  B's tip, so nothing was rewritten; message, author name and email, and the
  author date `1700000000 +0100` are kept; local `ideas` equals the new
  remote tip); same-path conflict (`ConflictError` naming the path, remote
  and local commits unchanged); fresh clone C with only `origin/ideas`
  (1 attempt, a fast-forward); two histories with no common commit (disjoint
  paths: 2 attempts, 1 rebuilt, the remote keeps one root; same path:
  conflict); a `pre-receive` hook refusal (1 attempt, no retry).
- Push guard: with `origin` set to a bare repository in a sibling folder
  outside the check's temporary folder, `publish` was refused by
  `pushGuard` before Git ran ("push refused: remote "origin" is …, not a
  path inside the temporary folder") and the outside repository had no
  refs; a URL remote (`https://example.invalid/x.git`) was refused the same
  way.
- Clones: every clone in the check is made by `scratchClone`, which sets
  `origin` at once to a bare repository inside the temporary folder (a new
  one, or the shared one named in `origin`) and fails if it is not inside.
  The executor made no clone of its own while debugging; all scratch
  repositories came from `scratchRepo` or `scratchClone`.
- Sensitivity checked by hand: with the retry regex broken, section 7 fails
  ("not retried: [rejected] (fetch first)"); with the conflict test
  disabled, it fails four assertions. Both edits were reverted.

## 5.1 Derived states and design gaps

- Built `K/bin/lib/state.mjs`: `itemStatus`, `changeState`, `ideaState`,
  `ledgerFacts`, `latestSequence`, and the loaders (`loadChanges`,
  `loadIdea`, `sequenceStatus`, `resolveTarget`) that read through
  `git-store.mjs`. Nothing writes a state.
- Created `design-gaps.md` with G1 to G10 as planned, plus G11 (an idea
  ledger with dispositions of different outcomes), found while writing the
  idea-state fixtures. Each entry has the passage, case, interim behaviour
  and suggested destination.
- Check section 11: `ok`. Fixtures cover each state row (not started,
  underway, delivered, dropped, two changes agreeing and disagreeing; archived,
  active by branch, active by folder, unknown; closed by each outcome,
  realized, not started, started, became, no intent, mixed outcomes). The
  check reads `design-gaps.md` and fails if an `undetermined`/gap result names
  an id not listed there, or if G4, G5, G6 or G11 has no fixture.

## 5.2 Sequence status and the replay

- Built `K/bin/sequence-status.mjs` (`--repo`, `--idea`, `--default`,
  `--remote`, `--json`; read-only; exit 0, 1, 2). It prints, per sequence,
  the idea, version and `ideas` commit read, then one line per item with
  its status and the change behind it with the commit its ledger was read at.
- Check section 8: `ok`. The clone is made by `scratchClone` (`origin`
  repointed at a bare repository in the temporary folder at once), `main`
  switched to `001383614`, every other local branch and every
  remote-tracking ref deleted. The sequence is written on `ideas` through
  `commitFiles`; the archived ledgers are committed on `main`; the two change
  branches are created at `main`, never checked out, and written with
  `commitFiles`; `adopt-placement-decision` is pushed (after `pushGuard`),
  fetched, and deleted locally so it exists only as `origin/...`. Result:
  4 delivered (B1, B1b, B3, C1), 2 underway (P, C2), 11 not started, and the
  synthetic item dropped. The check also asserts refs and the working tree
  are unchanged by the command, and that `--idea` and `--json` work.
- Printed output of the replay (`node bin/check-records.mjs --section=8 --show`):

```
action-framework · sequence version 2 · ideas read at 5e0ee66fd (local)
  1. B1. Hand-rendered card run — delivered — runtime-hand-rendered-card-run (archived, completed; ledger read at 06c13ed69 archive)
  2. B1b. Card efficiency (phase 2) — delivered — runtime-card-efficiency (archived, completed; ledger read at 06c13ed69 archive)
  3. B3. Git and Pi spike — delivered — runtime-git-pi-spike (archived, completed; ledger read at 06c13ed69 archive)
  4. C1. Renderer, parser and invariant checker — delivered — runtime-renderer-parser-checker (archived, completed; ledger read at 06c13ed69 archive)
  5. P. Where ideas and changes live in Git — underway — adopt-placement-decision (active; ledger read at a99eab517 published)
  6. W1. Weight design: catalogue, rule delivery and the budget — not started
  7. W2. Renderer, parser and checker for the lighter design — not started
  8. C2. Ledger layer — underway — build-ledger-layer (active; ledger read at c051fb16f local)
  9. C3. Planning action commands and route commits — not started
  10. S. The session interface and the Paseo adapter — not started
  11. C4. `change.write` and `review.planning` with the acceptance preview — not started
  12. E. Two experiments on a written plan: re-entry (B2) and the cheap executor (B5) — not started
  13. C5. Execute and delivery, including re-entry and `execution-stop` — not started
  14. C6. `change.complete`, `review.dispose` routing and cleanup — not started
  15. R2. The routing adapter and related ideas — not started
  16. C9. The front end stays read-only — not started
  17. C7. Governed cutover — not started
synthetic · sequence version 2 · ideas read at 5e0ee66fd (local)
  1. S1. Kept — not started
  2. S2. Dropped — dropped
```

## 6.1 The grouped view

- Built `K/bin/lib/view.mjs` (`parseOf`: the `of:` grammar of D8; `buildView`;
  `renderView`) and `record.mjs view <file>… [--json]` (validates each file
  first; exit 0, 1, 2).
- Confirmed each row of D8's table against the examples before writing the
  check: all eight rows hold as written; no correction was needed. Two
  details D8's prose did not spell out and the examples needed: an entry is
  cited by its own `of:` property and by its review lines' `of:` lines (the
  view says which: "the entry" and/or "line <label>"); `change › tasks v1
  task 3` and `against …` are kept as trailing text.
- Check section 9: `ok` (the eight rows; the grammar cases including
  names carried across a list, plural names, ranges with `to` and `–`, a
  note holding a comma, `review <n> line <m>`, and unresolved text; a
  `## Supersedes` section naming an earlier report; references resolved
  across two files and external ones listed by text).
- `node bin/record.mjs view templates/examples/change-ledger-run.md`
  (exit 0):

```
templates/examples/change-ledger-run.md · change-ledger · 10 entries
  1 · origin · change.propose / meaning written: single change from idea export-footnotes; no sequence item
  2 · review · change.write / plan written: corrected once (task 3's proof); pass after the correction
    cited by: 3 (review, the entry and line plan-faithful)
    cites: change › specs v1 (external); change › tasks v1 (external); change › drafts v1 (external); change › proposal v1 (external); change › design v1 (exter
  3 · review · review.planning / plan passed: pass; execution starts under the approval of the meaning
    cites: idea › intent v3 (external); research › plan 2 (external); research › report 3 (external); idea-ledger entry 2 (external); idea-ledger entry 5 (external)
  4 · evidence · change.execute / tasks done: passed at d8e4f21
    cited by: 8 (review, the entry and line review-delivery, outcome-evidenced); 9 (acceptance, the entry)
  5 · evidence · change.execute / tasks done: failed once (fixture line endings), corrected, passed at d8e4f21
    cited by: 8 (review, the entry and line review-delivery, outcome-evidenced); 9 (acceptance, the entry)
  6 · evidence · change.execute / tasks done: done at d8e4f21; the strict documentation build passes
    cited by: 8 (review, the entry and line review-delivery, documents-match-plan, outcome-evidenced); 9 (acceptance, the entry)
  7 · evidence · change.execute / tasks done: the tests that cover the delivery pass on the staged delivery
    cited by: 8 (review, the entry and line review-delivery)
  8 · review · review.delivery / delivery passed: pass; evidence per done item recorded
    cited by: 9 (acceptance, the entry)
    cites: change › tasks v1 (external); change › specs v1 (external); change › design v1 (external); change › drafts v1 (external); entry 4; entry 5; entry 6; en
    unresolved: the delivery at d8e4f21; the delivered `docs/export.md` and the changelog at d8e4f21
  9 · acceptance · change.complete / archived: accepted, done item 2 on the owner's observation; completion approved
    cites: entry 8; entry 4; entry 5; entry 6
  10 · completion · change.complete / archived: archived, specs synchronized, pre-integration check: none declared; success measure 2 pending
  evidence by task:
    1: entries 4
    2: entries 5
    3: entries 6
    none: entries 7
  external references (not in the files given):
    change › specs v1 — cited by 2 (review, the entry and line review-plan-fidelity); 3 (review, the entry and line plan-faithful); 8 (review, the entry and line revi
    change › tasks v1 — cited by 2 (review, the entry and line review-plan-fidelity); 3 (review, the entry and line done-items-reached, plan-faithful, envelope-and-se
    change › drafts v1 — cited by 2 (review, the entry and line review-plan-fidelity); 3 (review, the entry and line plan-faithful); 8 (review, the entry and line doc
    change › proposal v1 — cited by 2 (review, the entry and line meaning-still-holds); 3 (review, the entry and line solution-follows)
    change › design v1 — cited by 2 (review, the entry and line meaning-still-holds); 3 (review, the entry and line solution-follows, done-items-reached, plan-faithfu
    idea › intent v3 — cited by 2 (review, the entry and line review-plan-fidelity); 3 (review, the entry and line objective-sound, research-settled, solution-follows
    research › plan 2 — cited by 3 (review, the entry and line research-settled)
    research › report 3 — cited by 3 (review, the entry and line research-settled, solution-follows)
    idea-ledger entry 2 — cited by 3 (review, the entry and line research-settled)
    idea-ledger entry 5 — cited by 3 (review, the entry and line solution-follows, envelope-and-sequence)
```

## 7.1 Follow-ups: add and list

- Built `K/bin/lib/follow-ups.mjs` (`addFollowUp`, `listFollowUps`,
  `checkNote`, the five filters) and `K/bin/follow-up.mjs` (`add`, `list`;
  exit 0, 1, 2). `buildEntry` now accepts an empty `note` for a follow-up
  (its note starts empty). Drafts are `follow-ups/<id>.md` in the checkout;
  committed follow-ups are read from the `ideas` tip. Nothing is committed.
- In a temporary repository (removed afterwards), by hand:
  - `add --for 'idea x' --slug the-slug …` printed `2026-11-18-the-slug` and
    wrote a draft whose header has the fixed keys, `for: idea x`,
    `status: unconfirmed`, `authority: none yet`, an empty `note:`, and
    exactly nine `## ` headings (counted: 9). `record.mjs read` (reader and
    catalogue validation) accepted it.
  - The same `add` again on the same day printed
    `2026-11-18-the-slug-2`; with `--owner` and `--change c1` it was
    `open`, with `authority: yes do it` and `change: c1` in the header.
  - `add` with a note holding only `## Primary target` was refused, exit 1,
    with a line naming the nine headings and what the note had; no file was
    written.
  - `list` showed both drafts as `[uncommitted]`, with id, status, `for`,
    origin, summary and the owner's words.
- The filters (`--for`, `--origin`, `--new-idea`, `--unconfirmed`,
  `--orphaned`) are built; check section 10 (task 7.2) exercises each.

## 7.2 Follow-ups: point, done, drop

- Added `pointFollowUp`, `doneFollowUp`, `dropFollowUp` to `follow-ups.mjs`
  and the three verbs to `follow-up.mjs`. Each copies the committed file into
  the drafts when no draft exists, changes only the header lines D9 names
  through `setHeader` (the writer's lossless serializer keeps everything
  else), and validates the result. `note` takes one ` · ` clause per
  addition (gap G1). A done or dropped follow-up, a missing id, an empty
  owner's words and a bad target are refused.
- Check section 10: `ok` (and `node bin/check-records.mjs` ends `0 problems`
  with sections 1 to 11 `ok`). It uses a scratch repository with `main`, a
  bare remote in the temporary folder and a worktree on `change/x`:
  - `add` in the worktree (no owner words: `unconfirmed`); the main checkout
    sees nothing before the commit (G10); commit with `commitFiles` on
    `ideas`; `list --unconfirmed` from the main checkout shows exactly the
    two unconfirmed ids.
  - Each filter returns exactly the expected ids: `--for` (two targets),
    `--origin` (change and idea), `--new-idea`, `--unconfirmed`, and
    `--orphaned` = the follow-up for a closed idea (withdrawn), the one for a
    name that matches no idea, and the one for an archived change, while
    follow-ups for an active change, a live idea and a new idea are not
    orphaned.
  - `point` (copy from committed; changed lines `authority`, `for`, `status`,
    `note`; the same target again adds no clause; a second target appends one
    clause to the one `note` line), `done` and `drop` (changed lines `status`,
    `note`); the body is byte-identical in each; the six refusals above.
  - After the verbs the filters reflect the drafts; the drafts are committed,
    `ideas` is published through `pushGuard`, and a second clone with only
    `origin/ideas` lists all eight with none uncommitted and returns the same
    ids for `--unconfirmed`, `--new-idea`, `--orphaned` and `--for`. The
    command's `--orphaned --json` output matches.
- Defect found by section 10 and fixed: committed ids were cut one character
  too early (`slice(10)` left a leading `/`); now `slice(11)`.

## 8.1 K/README.md

- Added four rows to the "What is here" table (`bin/record.mjs`,
  `bin/sequence-status.mjs`, `bin/follow-up.mjs`, `bin/check-records.mjs`)
  and a "Records" section (before "Where the rest went") that names the
  three commands and the check, in the style of "Render a card".
- Every command in the section was run from `openspec-kit2/` as printed:
  `record.mjs read` and `view` on the examples (exit 0); `record.mjs write`
  to `/tmp/demo-ledger.md` ("wrote entry 1") then `read` of that file
  (removed afterwards); `sequence-status.mjs --repo ..` ("no ideas branch
  found … no sequences.", exit 0); `follow-up.mjs list --repo ..` ("no
  follow-ups.", exit 0); `check-records.mjs` (`0 problems`).
- Defect found by running the README's `write` command and fixed in
  `record.mjs`: `--idea` was always taken as the target, so the change
  origin entry (target `change`, property `idea`) could not be written from
  the command line. The target is now the entry's own target key; the other
  flag is a property.

## 8.2 design-gaps.md complete

- Added G12 (what `point`, `done` and `drop` do to a follow-up that is
  already done or dropped), found while building 7.2. `design-gaps.md` now
  lists G1 to G12.
- Added the gap id to the code of every interim choice: G3 and G9 (`add` in
  `follow-ups.mjs`), G8 and G10 (`listFollowUps`), G12 (the verbs), G1 (the
  note clauses), G2, G4, G5, G6, G7, G11 (`state.mjs`). `grep -on "G[0-9]\+"
  bin/lib/*.mjs` gives ids G1 to G12, each at least once, and none outside
  the file's list. Section 11 now fails if a `bin/lib` file names a gap the
  file does not list or if a gap has no code path; it prints `ok`.
- The `unknown` results in `loadIdea` (no ideas branch, no records) are not a
  gap: D9 counts a name that matches no idea as orphaned. A comment says so.

## 8.3 P's status and the comparison with D11

- **P's status:** archived. After `git fetch origin`, `origin/main` holds
  `openspec/changes/archive/2026-11-18-adopt-placement-decision/`, and the
  roadmap's P entry reads `Done`. This branch's base (`001383614`) does not
  contain it. Adopted text read on `origin/main`: `framework.md` (the
  follow-up helper, `active-changes`, "Orphaned follow-ups"),
  `schema/action-schema.md` §7 "Where a commit lands", and
  `docs/infrastructure-requirements.md` §3 (drafts, "How an idea moves
  through git").
- **Comparison with D11's five points:**
  1. Drafts in working-tree `ideas/` and `follow-ups/`: **matching.** The
     default branch's `.gitignore` lists `/ideas/` and `/follow-ups/`; a draft
     is written in the checkout of its target. Built: drafts in the current
     checkout's `follow-ups/`.
  2. Commits to `ideas` by B3's method with the old-tip guard and a rebuild
     on a moved tip: **different.** The method matches (`hash-object`,
     temporary index, `commit-tree`, `update-ref` with the old tip). The
     rebuild rule differs: P rebuilds only when the new commits "touch none of
     the route's paths" and otherwise stops naming the paths. `commitFiles`
     decides by blob: a path another session changed to the same content, or
     to something else and back, is treated as not touched; P's text would
     stop on both. The stop-and-name behaviour for a real clash matches.
  3. Publish retried after a fetch and a rebuild, never forced: **different
     only through point 2.** The never-forced push, the fetch on rejection and
     the stop after a few tries match; the same-path test in `publishBranch`
     is the blob test of point 2.
  4. Active changes read from `change/*` branches, local and published,
     without a checkout: **different in one rule.** The branch part matches
     `active-changes` (local and remote-tracking `change/<name>`, not
     contained in the default). `state.mjs` also counts a change active when
     `openspec/changes/<name>/` exists at the default ref, the placement
     before P. P's text says a change's folder "exists only on that branch"
     until completion, so that fallback is not in the adopted text.
  5. `archive/` branches excluded: **matching.** Only `refs/heads/change/` and
     `refs/remotes/<remote>/change/` are read.
- **Result:** points 2 (with 3) and 4 differ, so D11 makes this a blocker
  for a bounded Change Update by the planner. Nothing was changed to fit P.
  Candidate corrections for the planner to plan: make `commitFiles` and
  `publishBranch` stop when any new commit touched a route path; remove the
  default-ref folder rule from `changeState`; and, from P's
  `archive/change/<name>` branch, let `changeState` report a withdrawn change
  (closing G4).
- **Gaps that bear on P, for the planner to raise with the owner:**
  - **G4** (a withdrawn change cannot be derived): P now answers it with
    `archive/change/<name>` and the orphaned rule, so G4's interim `unknown`
    can be replaced.
  - **G10** (drafts visible in the current checkout only): P leaves how the
    next action reads uncommitted drafts to roadmap item A1d (command
    `follow-up`).
  - **G8** (a concurrent change to a follow-up between draft and commit):
    P's rule that a rebuild never overwrites another session's write is the
    adopted answer; it bears on point 2.
  - **G7** (a realized idea is not closed): P's "Orphaned follow-ups" text
    says "closed idea" without defining realized.

## 8.4 Full check set

Run from `openspec-kit2/` on the uncommitted tree (checkpoint follows):

- `node bin/check-records.mjs`: exit 0, sections 1 to 11 `ok`, `0 problems`.
- `node bin/check-framework.mjs`: exit 0, 41 `ok`, 0 FAIL.
- `node bin/check-server.mjs`: exit 0, `0 problems`.
- `openspec validate build-ledger-layer --strict`: "Change 'build-ledger-layer'
  is valid".

check-records output:

```
ok   1. templates round-trip: all 17 entries are written, read back and written again unchanged
ok   2. examples round-trip: every example entry parses, validates and writes back unchanged
ok   3. refusals: a duplicate key, an undeclared property, the old report kind and a duplicate item field are
ok   4. numbering and versions: ledger entries get 1, 2, 3; the next idea artifact entry is version 4; refusal
ok   5. change branch read: ledgers on unmerged local and published-only branches are read without a checkout
ok   6. guarded commit: a moved tip is retried, a same-path write is a conflict, a clone with only origin/idea
ok   7. publish retry: a rejected push is fetched, rebuilt and pushed without force; conflicts, hook refusals
ok   8. sequence status replay: roadmap action-framework at 001383614 (B1, B1b, B3, C1 delivered; P, C2 underw
ok   9. grouped view: every row of D8's table holds for the examples; the of: grammar; unresolved and external
ok   10. follow-ups: add in a worktree, commit with commitFiles, list from main and a second clone, every filt
ok   11. derived states: every row of D6 has a fixture, and every undetermined result names a gap listed in de
0 problems
```

## 9.1 W1 status: planned blocker recorded

- **Unmet condition: W1 is not adopted.** On `origin/main` (fetched at this
  task) W1's roadmap entry reads `Proposed`; no W1 change is under
  `openspec/changes/` or its `archive/`. A branch `change/weight-design-catalogue`
  exists locally, at the merge commit `816f08697` with no change of its own, so
  W1's change is started but not planned, built or archived.
- **Delivered (groups 1 to 8):** all tasks 1.1 to 8.4 are ticked. The code is
  `openspec-kit2/bin/{record,sequence-status,follow-up,check-records}.mjs` and
  `bin/lib/{records,git-store,state,view,follow-ups}.mjs`; the `basis` rename
  is in F, the templates, the examples and the checker; `design-gaps.md`
  lists G1 to G12; the README has the "Records" section. The full check set
  is recorded under 8.4. The commit is this change's first `execute:` commit,
  at the branch tip when this record was made; the return packet names its
  hash.
- **Next step (the planner's):** a Change Update after W1's adoption that
  (1) plans H9, H17 and the ledger and follow-up facts from W1's text; (2)
  compares the built parts with W1's and P's adopted text and plans any
  difference: P's differences are already recorded under 8.3 (the
  touch-none-of-its-paths rule in `commitFiles` and `publishBranch`, and the
  default-ref folder rule in `changeState`; G4 can now be answered from
  `archive/change/<name>`); and (3) reruns the full check set on a base that
  contains P and W1 (D10). The base `001383614` does not contain P.
  `check-records.mjs` section 8 reads that base, so the rerun on a new base
  must keep that section's source commit or replace it on purpose.
- **Gaps that bear on W1, for the planner to raise with the owner:**
  - **G2** (the form of the origin entry's `item` value): W1's definition of
    `sequence.item-status` should fix it.
  - **G9** (`add` takes its header from the caller because session labels do
    not exist yet): W1's facts for the follow-up list and C3's
    `session-label` decide it.
  - Also touching W1's facts: G6 (an item named by changes that disagree), G5
    and G11 (idea states), G1 (the one-line `note`), G3 (the `route` of an
    `add`).
- This task did not build any W1 part.

## 10.7 W1 status again: planned blocker recorded

- **Unmet condition: W1 is not adopted.** After `git fetch origin`,
  `origin/main` is still `816f08697`. W1's roadmap entry reads `Proposed`;
  no W1 change is under `openspec/changes/` or its `archive/`, on `origin/main`
  or here. The local branch `change/weight-design-catalogue` exists and is
  not archived. This task did not build any W1 part.
- **Delivered by group 10:** tasks 10.1 to 10.6, all ticked. The merge of
  `origin/main` (P) is `f9fe06902`. The group's changes are in the `execute:`
  commit at the branch tip when this record was made (the return packet names
  its hash): the touched-paths rule in `commitFiles` and `publishBranch`; the
  `withdrawn` state and `archiveBranches`; `listDrafts`, `record.mjs drafts` and
  the draft findings in `follow-up list` and `sequence-status`; `design-gaps.md`
  (G4 and G10 closed, G13 added); the README; the whitespace fix. The full
  check set is under 10.6.
- **Next step (the planner's), from task 9.1 without the P comparison (D10):**
  a Change Update after W1's adoption that (1) plans H9, H17 and the ledger
  and follow-up facts from W1's text; (2) compares the built parts with W1's
  adopted text and plans any difference, and checks only P text that changed
  after task 10.1; and (3) reruns the full check set on a base that contains
  P and W1. `check-records.mjs` section 8 reads the fixed commit
  `001383614`, so the rerun must keep that source commit or replace it on
  purpose.
- **Gaps that bear on W1, for the planner to raise with the owner:**
  - **G2** (the form of the origin entry's `item` value): W1's definition of
    `sequence.item-status` should fix it.
  - **G9** (`add` takes its header from the caller because session labels do
    not exist yet): W1's facts for the follow-up list and C3's
    `session-label` decide it.
  - Also touching W1's facts: G6, G5, G11, G1 and G3. G13 (F's `follow-ups`
    sentence still naming A1d) goes to W1 or the next edit of F.

## Writing-target reconciliation

Same-context rewrite pass over the new or revised durable writing: the
`K/README.md` "Records" section and table rows, and `design-gaps.md`
(G1 to G12). Each was reread for its reader (kit maintainers and C3's
builders; the owner at acceptance). Commands, identifiers, gap ids, quoted
passages and header fields were kept as written. Wording was unchanged
beyond what is in the entries above; no meaning, scope or authority changed,
and no ambiguity was left open for the parent workflow. Source code comments
and `evidence.md` entries are working records, not rewritten targets.

## 10.1 Merge of origin/main (P)

- `git fetch origin`; `git merge --no-edit origin/main` (no rebase), no
  conflict. Merge commit `f9fe06902`; parents `2cafd7126` (plan) and
  `816f08697` (origin/main).
- From K: `node bin/check-records.mjs` ended `0 problems` (11 `ok` lines in
  the tail shown, sections 1 to 11); `node bin/check-framework.mjs` gave 41
  `ok` and no other line; `node bin/check-server.mjs` ended `0 problems`.
  No failure caused by P's text.

## 10.2 Touched-paths rule (D5 step 8 and publish step 3)

- `git-store.mjs`: a new `touchedSince(repo, from, to, paths)` (`git log -z
  --format= --name-only --no-renames from..to -- :(literal)path`; `from`
  null means every commit reachable from `to`). `commitFiles` uses it after
  a refused ref update; `publishBranch` uses it per rebuilt commit against
  the merge base, or the whole fetched history when there is no merge base.
  The blob comparison is removed from both.
- `check-records.mjs`: section 6 gained a changed-and-changed-back case and
  a same-content-written-by-another-session case; section 7 gained a
  changed-and-changed-back publish case (two clones, remote V0 → V9 → V0).
- Result: `node bin/check-records.mjs` prints `ok` for sections 1 to 11 and
  `0 problems`. With the previous `git-store.mjs` restored for one run, the
  new cases fail (section 6: 3 problems, section 7: 2), so they exercise
  the rule. The new file was restored.

## 10.3 Change state per D6 (withdrawn)

- `git-store.mjs`: new `archiveBranches(repo, {remote})` (local and published
  `archive/change/<name>`); `readChangeFile` no longer reads a change folder
  on the default ref (since P an active change lives only on its branch).
- `state.mjs`: `changeState({archived, branch, withdrawn})` returns archived;
  active (a `change/<name>` branch, local or published, not merged, also when
  `archive/change/<name>` exists); withdrawn; else unknown with no gap. The
  default-folder rule and the G4 interim code are removed. `changeNames`
  lists withdrawn changes and no longer lists default-ref folders;
  `loadChange` does not read a withdrawn change's ledger, so an item named
  only by it stays not started. `follow-ups.mjs`: `--orphaned` now counts a
  withdrawn change (with archived and unknown).
- `check-records.mjs`: section 5 covers archive branches, a folder-only
  change `v` (unknown, not read), both branches (active), a withdrawn
  change whose ledger is not read, and the names list; section 10 adds a
  follow-up for a withdrawn change that `--orphaned` lists (main checkout
  and second clone, text and `--json`); section 11 replaces the change-state
  rows and drops the G4 and G10 expectations (G10's code reference is
  removed in 10.4).
- Result: `node bin/check-records.mjs` ends `0 problems`, sections 5, 10
  and 11 `ok`.

## 10.4 listDrafts, `record.mjs drafts` and the three callers (Automated Evidence 10, drafts part)

- `git-store.mjs`: `listDrafts({repo, remote})` reads `git worktree list
  --porcelain` (bare entries skipped; a missing or prunable folder, and a
  file that disappears while read, go to `unreadable`), lists the files under
  `ideas/` (any depth) and the `*.md` files directly under `follow-ups/` in
  each working tree, and compares each file's blob id (`git hash-object
  --no-filters`, which writes nothing) with the same path at the `ideas` tip
  that "Which `ideas` tip is read" chooses. It returns only `new` and
  `changed` drafts, with kind, path, checkout, branch (`detached` when
  detached) and a `diverged` mark. `DRAFTS_LIMIT` is the one host-limit line.
- `record.mjs drafts [--repo] [--remote] [--json]`: text, or JSON with
  `drafts`, `unreadable` and `limit`. `follow-up list` reads drafts from every
  checkout (two different drafts of one id give two rows, each with its
  checkout; text marks `[uncommitted in <checkout>]`); `add` also avoids ids
  taken by other worktrees' drafts. `sequence-status` prints
  `  uncommitted: <path> in <checkout>` after the idea's items, and its JSON has
  `drafts` per sequence; no status changes. Text output of all three ends
  with the host-limit line; `follow-up list --json` keeps its array shape and
  carries `checkout` on each draft row (the limit line is in the text output
  only).
- `check-records.mjs` section 10 gained the drafts part: main, a detached
  worktree and a registered worktree whose folder was removed; new, changed
  and nested drafts; a non-`.md` file ignored; two different drafts of one
  follow-up id; the three callers' text and JSON; the stale copies left in a
  worktree after a commit from another checkout; a repository with no `ideas`
  branch (every draft `new`). Section 10 earlier expected the main checkout to
  see no worktree draft; it now expects the draft with its checkout (G10).
- Result: `node bin/check-records.mjs` ends `0 problems`; section 10 `ok`.
- Output of `node bin/record.mjs drafts` in the check's scratch repository
  (`<tmp>` is the check's temporary folder):

```text
$ node bin/record.mjs drafts --repo <scratch>   (before the commit)
idea ideas/live/notes.md in <tmp>/s10 (main) — changed
follow-up follow-ups/2026-11-18-six.md in <tmp>/s10 (main) — changed
idea ideas/live/deep/extra.md in <tmp>/s10-wt2 (detached) — new
follow-up follow-ups/2026-11-18-six.md in <tmp>/s10-wt2 (detached) — changed
follow-up follow-ups/2026-11-18-ten.md in <tmp>/s10-wt2 (detached) — new
not readable: <tmp>/s10-wt3 (the folder is missing or prunable)
drafts: this host's registered worktrees were read; a draft on another host, or in a clone that is not a worktree of this repository, is not seen.

$ node bin/record.mjs drafts --repo <scratch>   (after the commit)
no uncommitted drafts.
not readable: <tmp>/s10-wt3 (the folder is missing or prunable)
drafts: this host's registered worktrees were read; a draft on another host, or in a clone that is not a worktree of this repository, is not seen.
```

## 10.5 Records and documents

- `design-gaps.md`: G4 and G10 are marked closed, each with the owner's
  round-3 decision ("Approve", decisions A and B) and the code that replaces
  the interim behaviour; G13 is added as D11 states it. A sentence in the
  introduction says what a closed entry holds. The gap ids in `bin/lib` are
  G1 to G3, G5 to G9, G11 and G12, all listed, so section 11's id check passes.
- `K/README.md`, "Records": `record.mjs drafts` is in the command list and a
  sentence says which drafts are found (files under `ideas/` and `*.md` files
  directly under `follow-ups/` that differ from, or are missing at, the `ideas`
  tip, in the primary checkout and every registered worktree) and the host
  limit. Reread against D5 and D9: it matches.
- `evidence.md`: the trailing spaces are removed from the two lines of the 8.4
  output block that had them (the section 5 and section 7 lines); the text is
  otherwise unchanged.
- Whitespace: `git diff --cached --check $(git merge-base HEAD origin/main) --
  openspec/changes/build-ledger-layer` finds nothing. `node bin/check-records.mjs`
  ends `0 problems` (section 11 `ok`).

## 10.6 Full set on the merged base (rerun of Automated Evidence 4 to 6)

Base: the merge commit of task 10.1 (contains P), plus this group's changes.
Section 8 still reads the fixed commit `001383614`, on purpose.

- `node bin/check-records.mjs` (from K): sections 1 to 11 `ok`, `0 problems`.
- `node bin/check-framework.mjs`: 41 `ok`, no other line, exit 0.
- `node bin/check-server.mjs`: `0 problems`.
- `openspec validate build-ledger-layer --strict`: `Change 'build-ledger-layer'
  is valid`.

Group 10 repeated the pass over the revised durable writing: the `K/README.md`
"Records" paragraph and command row for `record.mjs drafts`, and
`design-gaps.md` (G4 and G10 closed, G13 added, the introduction sentence on
closed gaps). Commands, identifiers, gap ids and quoted passages were kept as
written; the owner's round-3 decision is cited as recorded in
`plan-review.md`. No meaning, scope or authority changed beyond what tasks
10.3 to 10.5 state, and no ambiguity was left open for the parent workflow.

## 11.1 W1 brought into the branch

- `git fetch origin`; `origin/main` is `2c949aa197755b79c05fa2b5c67ed7f45b0eb634`.
- `git merge --no-edit origin/main` (no rebase): merge commit `23ab09b0b`, clean.
  Parents: `98cd6f61b4a31e1693858b7f84b2de78448bd8e4` (first) and
  `2c949aa197755b79c05fa2b5c67ed7f45b0eb634` (second).
- The second parent contains
  `openspec/changes/archive/2026-11-18-weight-design-catalogue` (`git ls-tree`
  lists it).
- From K: `node bin/check-records.mjs` sections 1 to 11 `ok`, `0 problems`;
  `node bin/check-framework.mjs` 41 `ok`, no other line; `node bin/check-server.mjs`
  `0 problems`.

## 11.2 Contract printing (`K/bin/lib/contract.mjs`)

- `contractText(id)` reads F's Definition with `load()` at run time, skips a leading
  "**Not built yet.**" paragraph and the card (first paragraph), and returns the rest;
  `contractBlock(id)` adds the line `Contract (framework.md, command <id>):`.
- `record.mjs write`, every verb of `follow-up.mjs` and `sequence-status.mjs` print it in
  usage (help, `--help`, exit 2), after readable output (one blank line) and after a refusal's
  first stderr line; nothing more with `--json`. Other `record.mjs` commands print nothing more.
- Check section 12 (contract part): `ok`. It compares the printed text with F's Definition after
  the first paragraph (read independently of `contract.mjs`), shows the same result on a copy of
  F with and without the "Not built yet" paragraph, and asserts `record-header` and
  `sequence-status` print no contract line. Sections 1 to 11 still `ok`; `check-framework` 41 `ok`.

## 11.3 F edit (b): the six commands are marked built

- Removed the "**Not built yet.**" paragraph from the Definitions of `record-header` (the helper
  under Commands), `sequence-status`, `follow-up`, `ledger-query`, `chain-reader` and `idea-state`;
  appended D10's Kit source sentence to each, with `record.mjs`, `sequence-status.mjs`,
  `follow-up.mjs`, `ledger-query.mjs`, `chain-reader.mjs` and `idea-state.mjs`.
- `git diff 23ab09b0b -- openspec-kit2/framework.md` (the merge commit of 11.1) shows only those
  paragraph removals and Kit source lines (six of each); the 11.4 lines are added next.
- Section 12 (F part) `ok`; `node bin/check-framework.mjs` 41 `ok`, no other line. The check also
  asserts `checkpoint-publish` keeps its mark (C6's).

## 11.4 F edit (c): the draft reader in `follow-up`

- Replaced the two "left open for roadmap item A1d" sentences in `follow-up`'s Definition with D10's
  two sentences, and appended D10's paragraph to its Kit source right after "…under the repository
  policy." (before the 11.3 build sentence). `routing.focus` is untouched (gap G18).
- `grep -c "left open for roadmap item A1d" openspec-kit2/framework.md` gives `1`: the
  "**Governed commits.**" sentence of `routing.focus`.
- Section 12 `ok` (asserts each sentence once, the Kit source text, and the one remaining mention);
  `check-framework` 41 `ok`. `git diff 23ab09b0b -- openspec-kit2/framework.md`: 8 insertions, 20
  deletions, all in the lines of 11.3 and 11.4.

## 11.5 The ledger query (`K/bin/lib/ledger.mjs`, `K/bin/ledger-query.mjs`)

- Built as D10 says: target resolution (`change <name>`, `idea <slug>`, a bare name that is one and not
  both), both ledgers (active branch local else published, `archive/change/<name>` for a withdrawn
  change, the archive folder at the default ref, the idea ledger at the `ideas` tip), `--at`
  (the target's own ledger only), the order rule (date, entry number, then the ledger file changed in the
  later commit; G14), the seven queries and the refusals. The usage text, the readable output and each
  refusal print the contract; `--json` prints nothing more.
- Automated Evidence 9: `node bin/check-records.mjs` section 13 prints `ok`. It covers every
  query, the `--of` forms (entry, line, entries range, artifact entry, commit by prefix in both
  directions), the tie in both directions, `--at`, each refusal, the command's contract printing, and
  that status, index and `HEAD` do not change.
- Output of `rounds` and of `--kind review --of <baseline>` from the section's scratch repository
  (`node bin/check-records.mjs --section=13 --show`; the baseline is the `base` of review entry 2;
  at that point entry 6 of the change ledger and entry 2 of the idea ledger share a date, and the
  change ledger file changed in the later commit, so the change ledger's round is the latest):

```text
$ node bin/ledger-query.mjs rounds --target c1 --repo <scratch>
rounds · change c1
  read change-ledger openspec/changes/c1/ledger.md at 04530ac18 (local; 9 entries)
  read idea-ledger ideas/bar/ledger.md at c560ef1e7 (local; 2 entries)
round 2 (stopped at the limit)
  change-ledger openspec/changes/c1/ledger.md @ 04530ac18 · entry 6 · review disposition · review.dispose / resume · 2026-01-04: one line

$ node bin/ledger-query.mjs --kind review --of 0123456789abcdef0123456789abcdef01234567 --target c1 --repo <scratch>
kind · change c1
  read change-ledger openspec/changes/c1/ledger.md at 04530ac18 (local; 9 entries)
  read idea-ledger ideas/bar/ledger.md at c560ef1e7 (local; 2 entries)
change-ledger openspec/changes/c1/ledger.md @ 04530ac18 · entry 2 · review · review.planning / a route · 2026-01-01: one line
```

## 11.6 The chain reader (`K/bin/lib/chain.mjs`, `K/bin/chain-reader.mjs`)

- Built as D10 says: one call returns the target's idea records (latest intent whole, research plans and
  reports, idea ledger) at the `ideas` tip, and a change's specs, tasks with ids and ticks, drafts, ledger
  entries, proposal and design at the approval commit with `changedSince`, and the delivered work
  (files changed outside the change folder since the merge base; not computed for an archived change).
  Each record carries its path and the commit it was read at. Nothing is checked out.
- G17 interim rule: the approval commit is the latest commit that adds a `change.propose` change-ledger
  entry, searched across the move to the archive path; with none, the approval is `unknown` and
  `changedSince` is `undetermined`, naming G17.
- Automated Evidence 11: `node bin/check-records.mjs` section 14 prints `ok`. It covers `--at` before,
  at and after the approval, a second `change.propose` entry, an unknown approval, an archived change, an
  idea target, refusals, contract printing (readable, `--json`, refusal, exit 2) and that status, index
  and `HEAD` do not change.
- check-framework 0 problems besides its ok lines; check-server 0 problems.

## 11.7 Idea state (`K/bin/idea-state.mjs`)

- Built on `state.mjs`'s `loadIdea` as D10 says: `node bin/idea-state.mjs <idea> [--repo] [--default]
  [--remote] [--json]` prints D6's state, `undetermined` with its gap id, the changes that name the idea
  with their states, the `became` dispositions with their targets, the `ideas` commit read, and the
  entries the state rests on (intent and sequence versions, disposition entries). Usage, readable
  output and refusals print the contract; `--json` prints nothing more. D6's rules and section 11 are unchanged.
- Automated Evidence 11: `node bin/check-records.mjs` section 15 prints `ok`: closed, realized (not
  closing), not started, started with a naming change and a `became` target, `undetermined` G5 and G11,
  an unknown idea, agreement with `loadIdea`, the `--json` forms, exit 2, and no change to status,
  index or `HEAD`.

## 11.8 `follow-up list --json` and the facts `follow-up` observes

- `follow-up list --json` now prints the object `{followUps, unreadable, limit}`, where `limit` is
  `DRAFTS_LIMIT`, as `record.mjs drafts --json` does (round 6, Y5; round 5, X2). The text form is unchanged.
- Automated Evidence: `node bin/check-records.mjs --section=10` prints `ok`. Each assertion below is in
  section 10 and runs on the second clone (only `origin/ideas`), through the command's `--json`.

| Fact | F Definition's words | Call that observes it | Assertion (section 10) |
| --- | --- | --- | --- |
| `follow-ups.open` | "The open follow-ups that are for the action's target … each with its id, its one-line summary, where it came from and its analysis note … A follow-up that is `unconfirmed`, `done` or `dropped` is not in it." | `follow-up list --for <target>` | "follow-ups.open: `list --for` gives the open ones …" and "… an unconfirmed follow-up for the same target is not in it" |
| FN33 `follow-ups.status` | "A follow-up's status: `unconfirmed`, `open`, `done` or `dropped` … returned by `osgk follow-up list`." | the `status` of every `list` result | "FN33: every list result carries a status of the four" |
| FN34 `follow-ups.raised` | "The follow-ups a target raised, with their status (`osgk follow-up list --origin <target>`)" | `follow-up list --origin <target>` | "FN34: `list --origin` gives what a target raised, each with its status" |
| FN35 `follow-ups.orphaned` | "a closed idea, an archived change, or a name that matches no idea, no active change and no archived change" | `follow-up list --orphaned` (a withdrawn change matches neither an active nor an archived change, so it counts) | "FN35: `list --orphaned` counts a withdrawn change, an archived change, a closed idea and a name that matches nothing" |
| FN36 `follow-ups.new-ideas` | "the open follow-ups whose primary target is a new idea (`osgk follow-up list --new-idea`)" | `follow-up list --new-idea` | "FN36: `list --new-idea` gives the open follow-ups whose primary target is a new idea" |
| FN37 `follow-ups.uncommitted` | "The follow-up files written in a checkout and not yet committed onto the `ideas` branch" | the drafts in `list` (`uncommitted`, `checkout`) and `record.mjs drafts` | "FN37 …" here, and the existing "main sees the worktree draft before the commit …" and the `record.mjs drafts` assertions |

## 11.9 Records and documents

- `openspec-kit2/README.md`: rows for `bin/ledger-query.mjs`, `bin/chain-reader.mjs` and `bin/idea-state.mjs`
  in "What is here"; their calls in the "Records" block; one sentence saying each command prints its
  contract from F at use (nothing more with `--json`). Reread against D10's commands, options and the
  Documentation Plan's round-6 row: they agree.
- `design-gaps.md` carries G13 closed and G14 to G18 already (unchanged). G14 is named in
  `bin/lib/ledger.mjs` and G17 in `bin/lib/chain.mjs`; section 11's fixed list of gaps that a code path
  must name now has those two added and no others (G15, G16, G18 have no code path; round 7, Z3).
- `node bin/check-records.mjs --section=11` prints `ok`.

## 11.10 Full rerun on the final tree (base contains P and W1)

- `node bin/check-records.mjs`: sections 1 to 15 `ok`, `0 problems` (section 8 still reads `001383614`).
- `node bin/check-framework.mjs`: 41 `ok`, no failure.
- `node bin/check-server.mjs`: `0 problems`.
- D4 search (`grep -rn "kind (answered\|kind: answered\|kind: supplied\|kind answered\|kind supplied"` over
  `openspec-kit2` and `.openspec-kit`): one hit, `bin/check-records.mjs:130`, the refusal case.
- `openspec validate build-ledger-layer --strict`: `Change 'build-ledger-layer' is valid`.
- `git diff --cached --check $(git merge-base HEAD origin/main)` over the staged paths: exit 0, no whitespace error.

## Change Review round 1 (presiding session reruns)

At `62a4480ba`, from `openspec-kit2/`:

- `node bin/check-records.mjs`: sections 1 to 15 `ok`, `0 problems`.
- `node bin/check-framework.mjs`: 41 `ok`, `0 problems`.
- `node bin/check-server.mjs`: `0 problems`.
- `openspec validate build-ledger-layer --strict`: valid.
- `git status --short`: empty.

The findings and their dispositions are in `findings.md`, round 1.

## 12.1 Stale copies (CR1-1; design D5, D9, D12 §10)

- `git-store.mjs` `listDrafts` classifies a `changed` file whose blob equals an earlier committed version of
  that path on the `ideas` tip's history (both tips when diverged) as `stale`, and returns
  `{drafts, stale, unreadable}`. `record.mjs drafts` prints `stale copy: <path> in <checkout>` and gives
  `stale` in its JSON. `sequence-status` and `follow-up list` read only `drafts`.
- `follow-ups.mjs` `listFollowUps` lists every committed row and every draft beside it, and filters each row
  by its own header lines. `draftFor` (so `point`, `done`, `drop`) replaces a stale copy with the committed
  file before editing.
- Section 10: the hand deletion of the leftover copies before the commit is gone for the worktree `wt`
  (they are now stale copies). The one hand deletion left is wt2's pointed copy of follow-up six, a
  different draft that was never committed, so it is not stale. Assertions that relied on a draft
  replacing the committed row were updated: `--new-idea` and `--for` after the verbs now give the committed
  row and the draft row, and the two-drafts case also lists the committed row. New "Stale copies"
  assertions: `listDrafts` gives three stale copies and no draft; `record.mjs drafts` text and JSON; the
  committed rows once with the new status; `--for`, `--new-idea` and `--orphaned` read the committed state;
  `point` run in `wt` replaces the stale copy (copied, both clauses present).
- Before the section 10 update the check failed with the four expected assertions (4 problems); after, section 10 prints `ok`.

## 12.2 Automated Evidence 10 as planned (CR1-2)

- Section 10 now also runs the planned case: an idea draft in the primary checkout, a follow-up draft in
  the `change/x` worktree, and `record.mjs drafts`, `follow-up list` and `sequence-status` run with
  `--repo` set to a worktree on `change/y`, before and after both are committed with `commitFiles`. Before:
  both drafts listed with their checkouts; the follow-up is `uncommitted`; the idea draft is a
  `sequence-status` finding and the item status is unchanged; the stale copies are no finding. After: no
  draft, no finding, the follow-up one row.
- Departure noted: task 10.4 had run every command from the primary checkout and put the new follow-up
  draft in a detached worktree (CR1-2). The earlier cases are kept; this one is added.
- `node bin/check-records.mjs` section 10 prints `ok`.

## 12.3 Entry guards (CR1-3)

- `follow-up.mjs`, `sequence-status.mjs`, `ledger-query.mjs`, `chain-reader.mjs` and `idea-state.mjs` use
  `process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href`.
- Correction of the planned wording: the task names `pathToFileURL(resolve(process.argv[1])).href`. Run
  through a symlink to the file, that form is still false, because node sets `import.meta.url` to the real
  path (observed: false through a symlink, true directly). The proof the task asks for (each prints its
  output through a symlink) needs `realpathSync`, so it is added. The old guard printed nothing through
  a symlink (observed on a copy of the old `idea-state.mjs`).
- Section 12: each of the five prints its usage through a symlinked folder and through a symlink to the file in a folder whose name has a space. Prints `ok`.

## 12.4 No ledger for an unknown change (CR1-4; D6)

- `state.mjs` `loadChange` reads no ledger for a `withdrawn` or `unknown` change.
- Section 11: a scratch repository with `change/m` merged into `main`, an origin entry naming idea `i` item
  1, and no archive folder. `loadChange` gives `unknown`, origin `null`, no reads; `loadIdea` gives `not started`.
  With the fix reverted the fixture fails with three problems (observed), restored and passing.

## 12.5 `K/README.md` (CR1-5.1 to .3)

- Target: the "Records" section of `openspec-kit2/README.md`, from "`record.mjs` also commits files" to
  "tools report them as `undetermined`". Reader: someone running the ledger commands for the first time;
  they need to know what each command prints and what a stale copy is. Written over the old paragraph.
- CR1-5.1: the contract sentence no longer lists `record.mjs` and `sequence-status.mjs` among the commands
  that print a contract. It says each command whose Definition has more than its first paragraph prints
  the rest at use (usage, output, each refusal; `--json` nothing more), names `follow-up`, `ledger-query`,
  `chain-reader` and `idea-state`, says `sequence-status` has nothing more to print yet, and says that of
  `record.mjs` only `write` is an F command (`record-header`). Checked against `record.mjs` (contract
  printed for `write` only), `contractText('sequence-status') === ''` (section 12) and D10.
- CR1-5.2: one paragraph of four subjects is now five short ones (`record.mjs commit` and `publish`; the
  `follow-up.mjs` verbs; `drafts` and stale copies; contract printing; derived state and gaps), wrapped
  at about 80 columns like the rest of the README. No line is over 80 characters.
- Same-context rewrite (producer reconciliation): meaning kept: every command, option, file name, the
  host-limit statement, the gap pointer and `--json` rule. Added: the stale-copy sentence, from D5 and D9
  as revised for CR1-1 (12.1). Nothing removed except the wrong sentence. No claim about F beyond D10;
  CR1-5.5 (F's `follow-up` wording) is gap G19, not changed here. This also covers CR1-5.3, the missing
  reconciliation record for group 11's README text: the rows and the Records block of 11.9 are unchanged
  and were reread against D10 here.
- Proof: README reread against D10: it agrees. No test covers prose.

## 12.6 Full rerun on the final tree

- `node bin/check-records.mjs`: sections 1 to 15 `ok`, `0 problems` (section 8 still reads `001383614`).
- `node bin/check-framework.mjs`: 41 `ok`, no failure.
- `node bin/check-server.mjs`: `0 problems`.
- D4 search (same `grep` as 11.10): one hit, `bin/check-records.mjs:130`, the refusal case.
- `openspec validate build-ledger-layer --strict`: `Change 'build-ledger-layer' is valid`.
- `git diff --cached --check $(git merge-base HEAD origin/main)` over the staged paths: exit 0, no whitespace error.
- No edit to `openspec-kit2/framework.md` (F) in group 12.

## Change Review round 2 (presiding session reruns)

At `fb56ead0f`, from `openspec-kit2/`:

- `node bin/check-records.mjs`: sections 1 to 15 `ok`, `0 problems`.
- `node bin/check-framework.mjs`: 41 `ok`, `0 problems`.
- `node bin/check-server.mjs`: `0 problems`.
- `openspec validate build-ledger-layer --strict`: valid.
- `git diff --check $(git merge-base HEAD origin/main) HEAD`: no error.

The findings are in `findings.md`, round 2.

## Human Acceptance

Human Acceptance 1 `passed` (owner, 2026-11-18, "ok approve"). The
authoritative entry is `findings.md`, "Human Acceptance".

## Completion (2026-11-18)

- **Checkpoints:** A = `0920882b0651d89ae78f3de08be38f78ad2f28a2`; T =
  `main` = `origin/main` = `2c949aa197755b79c05fa2b5c67ed7f45b0eb634`
  (also the merge base). Policy: balanced.
- **Origin-item Status edit:** roadmap `action-framework`, item C2. At T the
  Status line read `- **Status:** Proposed.`; the branch file was
  byte-identical to T's. Replaced with
  `- **Status:** Done; [build-ledger-layer](../../openspec/changes/archive/2026-11-18-build-ledger-layer/).`
- **Practice archive** (`--target-ref main --run-integration-check
  --roadmap-file roadmaps/action-framework/roadmap.md`): `passed`;
  `specCombination` passed with no comparisons (`skip_specs: true`, no
  deltas); whitespace checks clean, no findings.
- **pre-integration check:** `pass` on tree
  `2b4ac7b1cb7a59ff9155423d9d6a90d83b8071c2` (T `2c949aa19`; declaration
  digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`).
  Two test-rules budget notices (EOF-retry and restoration tests) are
  non-failing.
- **Saved rehearsal JSON:** `/tmp/bll-save/rehearsal.json` (outside the
  repository).
- **Links:** the change has no relative links that leave its folder; no
  incoming links to the active path (the one code reference,
  `openspec-kit2/bin/check-records.mjs`, already reads the archive path).
- **Human Acceptance:** passed; see `findings.md`. CR2-1 stays a
  nonblocking finding.
- **Archive:** `openspec-native archive build-ledger-layer --json --yes`
  succeeded once: archived as `2026-11-18-build-ledger-layer`,
  `specsUpdated: false`. `--compare-synced` against the saved rehearsal:
  `passed`, no divergence. The active folder is gone. The Paseo workspace
  and worktree are retained.
- **Pre-integration gate at integration (step 11):** `pre-integration
  check: reused from 2b4ac7b1cb7a59ff9155423d9d6a90d83b8071c2` (X). I (C's
  tree, T being an ancestor of C) was `2acab424d1a8d5689b246924aea0ee72efb2ab0b`;
  T `2c949aa19`; declaration digest `8064a6c3...d41d`; reason
  `only-evidence-differs`. This is a reuse, not a pass.
- **Route:** local-only. The owner said not to push, so no remote
  publication and no remote verification. Local no-fast-forward merge M
  into `main`, first parent T, second parent C.
- **Roadmap reconciliation:** the C2 Done edit alone is not material; no
  priority, sequence, dependency, boundary or objective change, and not
  every item is Done. No Roadmap Develop follow-up.
