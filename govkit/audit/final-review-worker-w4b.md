# W4b: facts about govkit's code (repo `/home/ubuntu/Dev/osgk-minimal`, HEAD `e4a897ec7`)

Marks: **[repro]** = I ran it (scripts in `/tmp/final-review/scripts/`, throwaway repos in `/tmp/final-review/scratch/`). **[read]** = from reading the code only. **[inferred]** = not directly observed.
Paths are under `govkit/bin/` unless they start with `govkit/` or `bin/`. Nothing in `/home/ubuntu/Dev/osgk-minimal` or `~/Dev/openspec-governance-kit` was changed (`git status --short` empty, HEAD unchanged after my runs).

**Side effect outside the repos (mine):** my first `start planning foo` in the scratch repo `/tmp/final-review/scratch/r1` ran with Paseo present, so `ensureWorkspace` (launch.mjs:56-79) made a Paseo project for `/tmp/final-review/scratch/r1` and a workspace `foo` (`wks_ce437361f1610555`). They are still there (`paseo project ls --json`, `paseo workspace ls --json` list the path). Later scratch runs set `GOVKIT_LAUNCHER=none`. I did not archive them.

Read-only commands run in the real repo: `bin/govkit help` (exit 0), `bin/govkit status` (printed 1 capability, 1 ready item, no plans, no workers), `node govkit/bin/check-cards.mjs` ("6 actions, 5 rules, 7 records, 2 topics, 8 profiles: no problems"), `bin/govkit follow-up list` (15 open). A first `bin/govkit status` I piped to `head` was refused by output-check (see §7).

---
## 1. Defects on reachable inputs

### 1.1 Concurrent invocations
1. **Two `draft` calls at once lose one registration. [repro]** `items.mjs:27` reads `.start.json`; `items.mjs:42-43` sets `started.drafts = {...(started.drafts ?? {}), [file]: ...}` and `writeFileSync(join(dir, '.start.json'), ...)`. No lock, no atomic rename. `items.mjs:75` collects only files listed in `started.drafts`. `/tmp/final-review/scripts/race.mjs`: 40 rounds of `draft foo item a<i>` and `draft foo item b<i>` started together; **40 of 40 rounds: 2 draft files on disk, 1 registered.** The unregistered file is silently never collected by the route. Matches open follow-up `two-govkit-draft-calls-run-at-the-same-t-20261204`.
2. Other writers of the same `.start.json` with the same read-modify-write shape [read]: `action.mjs:256` (start), `action.mjs:480` (route records-commit note), `hand.mjs:265-266` and `hand.mjs:279-280` (hand wait: `started.independent`, `now.hands`). Not run concurrently.
3. `readStart` (`target.mjs:45`) returns null on any JSON parse error (`catch { return null; }`); a half-written `.start.json` from a racing writer reads as "nothing started". `start` then treats it as no prior (`action.mjs:193`) and overwrites. [read]
4. **Hand: the one-worker-at-a-time check is read-then-write.** `hand.mjs:139-148` scans hand dirs, `hand.mjs:216-221` writes `hand.json` later; two simultaneous `hand` calls can both pass. `hand.json` written by `writeJson` (`hand.mjs:31`, plain `writeFileSync`). [read]
5. **Records branch writes are safe against concurrent ledger/follow-up writers. [read]** `git-store.mjs:194-222` `commitFiles` builds a commit with a private index (`GIT_INDEX_FILE`), then `update-ref refs/heads/<b> <new> <expected>` (`:214`), retries 3 times, throws `ConflictError` only when a later commit touched the same paths (`touchedSince`, `:184`). `store.mjs:34-46` re-checks append-only and `expect` inside `beforeUpdate`. `action.mjs:455-476` retries a ledger append 3 times. I did not run a concurrent test of this.
6. Follow-up ids: `follow-up.mjs:77-85` picks `stem`, then `-2`, `-3` while `readRecord` finds the file; two same-day adds with the same summary pick the same id, the second `commitFiles` sees the path touched, `ConflictError`, loop retries (`:83-92`). [read]
7. **Paseo workspace create is check-then-create.** `launch.mjs:72` finds by `w.cwd === path && w.name === title`, then `:74` creates. Two callers can both create. Open follow-up `the-kit-creates-duplicate-paseo-workspac-20261204` says duplicates were seen for "one change and for main". [read; the follow-up text is the trial's observation]
8. `bin/govkit:20-23` (concurrent first run): `mv "$tmp" "$dir" 2>/dev/null || rm -rf "$tmp"`. If `$dir` already exists, `mv` moves `$tmp` *inside* it and exits 0, so `rm -rf` never runs and a stray `<dir>/<tmp>` folder is left. **[repro]** of the `mv` behaviour in `/tmp/final-review/scratch/mvt` (`mv dir.tmp dir` → exit 0, `dir/dir.tmp` exists). Not run as two simultaneous `bin/govkit` calls.

### 1.2 Parsing a worker's result (`hand.mjs:202-228`, `resultProblem`; `records.mjs:26-36` `parseLedger`)
Script `/tmp/final-review/scripts/parse.mjs` **[repro]**:
| Input to `parseLedger` | Result |
|---|---|
| a valid entry | 1 entry |
| entry wrapped in a ```` ```markdown ```` fence | 0 entries, `title` = the fence line plus the first line → hand says "the result holds text before its first entry" (`hand.mjs:206`) |
| a line of prose before the entry | 0 entries, same message |
| prose after the entry ("Done. Let me know…") | **1 entry; the prose becomes the end of the entry's body, no error** |
| CRLF line endings | throws `ledger piece 1: "" is not a "key: value" header line` → `hand.mjs:205` "the result does not parse as ledger entries: …" |
| two entries separated by `---` without blank lines | 1 entry (no error) |
`resultProblem` also fails a result whose entry count, `kind`, `record`, `plan`, `action` or `summary` differs (`:207-218`). Failure output (`hand.mjs:247`) is `<id>: failed: <why>`, `worker: <state>`, `last words:` and the last 20 lines; **it has no "Then:" line** and the hand is stored `failed`. Open follow-up `a-worker-s-result-wrapped-in-a-markdown-20261204` is the fence case.

### 1.3 Parsing plan / ledger / items markdown
- `plan.mjs` header: "Nothing here throws on odd input" (missing → `''`, `[]`, null). [repro, `parse.mjs`]: `parsePlan` on CRLF text gives the same name and items as LF; `Items:a` and `Items: a, b` parse; `#  Plan: foo` (two spaces) gives name `""` (then refused as `plan-invalid` "the plan's title names "", not foo", `action.mjs:530`); `## meaning` (lower case) is not found: the `meaning` field is empty (the keys exist, I did not print values).
- `records.mjs:26-36` has no `\r` handling (§1.2). `grep '\\r'` over `lib/*.mjs`: only `yaml.mjs:31`, `framework.mjs:125`, `records.mjs:68` strip `\r`. A CRLF draft the agent saves fails at `action.mjs:394` with `<file>: ledger piece 1: "" is not a "key: value" header line.` [read for the route; repro for `parseLedger`]
- `---` inside user text: `follow-up add --why "a\n\n---\n\nb"` **[repro]** → `failed (stop): ledger piece 2 does not start with an "entry:" line` (from `follow-up.mjs:81`), exit 1, nothing committed, no hint what to change.
- Markdown tables with `|`: the kit parses no markdown tables of user content. `|` splitting occurs only in the kit's own files (`framework.mjs:113, 282, 448`, `records.mjs:55`). I did not test a `|` in a card or README table. [read]
- `items.mjs:63` `purposeField` regex stops a field at the next `- **` line, `#`, or blank line, so a purpose field with a blank line inside is cut at the blank line. [read] (Open follow-up `small-unclear-points-met-in-planning-s-m…`: "the inputs cut a capability's purpose mid-sentence".)

### 1.4 Git operations
- **Records branch checked out in a worktree: every write refuses with a raw git-layer message. [repro]** `git-store.mjs:197-199`. In scratch: `git worktree add ../wtr records`, then `follow-up add` and `follow-up set` both print `failed (stop): branch "records" is checked out in the worktree /tmp/final-review/scratch/wtr; updating its ref would leave that worktree's index out of step` (exit 1). No next step is named.
- Records branch missing: first write creates it (`commitFiles` with `expected = ZERO`, `git-store.mjs:205`). Reads return null/[] (`store.mjs:9-17`). `status` on a repo with no records branch printed "none" for each list. [repro in scratch `e1`, `r1`]
- **Detached HEAD, intent stage: not refused. [repro]** `target.mjs:39` refuses only `b?.startsWith('change/')`; `b` is null on a detached HEAD, so `start planning foo` on a detached HEAD printed the whole card and wrote drafts. At the open stage the same state is refused (`target.mjs:35-38`, "…this checkout is on … a detached HEAD").
- Dirty tree: `start` checks nothing about it. `route` refuses a dirty tree only for review actions (`action.mjs:429`, `dirty-worktree`) and for `accepted` (`complete.mjs:166`, tracked files only: `--untracked-files=no`). For `execute`/`planning` the change-branch commit is `git add -A` (`action.mjs:496`), so every non-ignored file in the worktree is committed. [read]
- Staged changes: `action.mjs:494` `saved = write-tree` and `:503` restores the index on failure; if `write-tree` fails (unmerged index) `saved` is null and the failure path runs `git reset -q` (`:503`). [read]
- Branch moved during completion: handled by `advance` (`integrate.mjs:113-130`: `default-moved` when `sha(ref) !== base`; `update-ref ref merge base` has the old value). [read]
- Primary checkout on a different branch than the default: `advance` finds no worktree on the default ref and uses `update-ref` (`integrate.mjs:129`). [read]
- **Cleanup deletes the change branch with `git branch -d` (`integrate.mjs:180`), run in the primary checkout. `-d` checks "merged" against the primary's current HEAD, not the default branch. [repro of the git behaviour]** `/tmp/final-review/scratch/br`: change/x merged into `main`, HEAD on branch `other`, `git branch -d change/x` → `error: the branch 'change/x' is not fully merged.` exit 1. In `complete.mjs:286-289` that would print `kept: change/x (<first line>)`. I did not run a full completion. The primary in this repo is on `main` today (`git branch`), so this repo's normal flow does not hit it. [inferred for the full flow]
- `buildMerge` uses `git worktree add --detach <tmp>/tree <base>` under `os.tmpdir()` (`integrate.mjs:75-78`); a killed process leaves `/tmp/kit-merge-*` (the `fail` helper cleans on error paths only). [read]
- A `git merge` failure that is not a conflict (any non-zero exit) is reported as `merge-conflict` with `detail` = unmerged paths, possibly empty, printed as "the merge conflicts in (unknown paths)." (`integrate.mjs:84-88`, `complete.mjs:207`). [read]

### 1.5 Completion merge (`complete.mjs:158-238`, `integrate.mjs:65-130`)
Order in code: checks (`complete.mjs:161-212`), `buildMerge` in a scratch tree (`:216`), `--check` report (`:221`), `advance` (`:229`), `finish` (publish, then cleanup, then Paseo archive; `:269-310`).
- Conflict: scratch tree removed, nothing changed, refusal class `blocked`, tail `BACK` (`:207-209`). [read]
- Failed project check: same path, code `check-failed` with the last 20 lines of output (`integrate.mjs:94-100`). The check command is read **from the merged tree** (`integrate.mjs:91` `projectCheck(repo, tree)`), so a change that edits `govkit.yaml` changes the command run for its own completion; the publication policy is read at the default branch (`complete.mjs:174`). [read] `docs/completion.md:187` says only "`govkit.yaml` at the repository's top".
- Commit of the merge uses `--no-verify` (`integrate.mjs:103`): hooks are skipped. [read]
- Half-way states: after `advance` moves the default branch, nothing is refused; a re-run takes the `merged` path (`complete.mjs:176-177`, `finishedCompletion` `:240`) and repeats publish and cleanup. `publish`/`cleanup`/`archiveWorkspace` failures are reported as lines `not pushed:` / `kept:` and the route still ends with `next: integrated` (`complete.mjs:281, 290-304`). [read]
- If the default branch is checked out in the primary and has tracked changes: `primary-dirty`, owner-action (`integrate.mjs:118-127`). Untracked files that the fast-forward would overwrite also surface as `primary-dirty` with git's stderr (`:122-125`). [read]
- Publish: `integrate.mjs:133-160` plain `git push` (never forced), then `ls-remote` read-back; delete of the remote change branch only when merged into the pushed default. The retrying publisher `git-store.mjs:241-279` `publishBranch` is **not called** by any command (§6).

### 1.6 Paseo in `launch.mjs` / `hand.mjs`
- Every Paseo call is `spawnSync(cli, args)` with a 60 s limit (`launch.mjs:10, 43`). No shell.
- **Workspace creation also creates a Paseo project** for the folder (`launch.mjs:63`, `paseo project create <repo>`). Seen [repro]: my scratch folder got one.
- `startWorker` (`launch.mjs:92-113`): Paseo timeout or exit 0 without an id → `uncertain` → hand saved as `unknown` (`hand.mjs:168-175`); other failure → `launch-failed`, folder removed. If Paseo reports another `cwd`, it archives the agent with `--force` and throws (`launch.mjs:108-110`).
- Agent states (`launch.mjs:134-156`): missing `Status` → `unknown`; `error` → `failed`; `idle` → `idle`; `closed`/`archived`/`Archived: true` → `gone`; anything else → `running`. `handWait` treats every state except `running`/`unknown` as finished (`hand.mjs:234-238`). If a freshly started agent reports `idle` before it begins, the wait would end at once and report "the worker wrote no result file". [inferred; not observed]
- `handWait` default timeout 540 s (`hand.mjs:229`), poll 5 s (`:231`). At the timeout it returns `running` or `unknown` with a `Then: govkit hand wait <id>` line (`:236-238`).
- A worker that dies: state `failed`/`gone`/`idle`, then `result.md` is read; absent → `failed: the worker wrote no result file` plus last words (`hand.mjs:241-248`). Last words come from `paseo logs … --tail 20` (`launch.mjs:162`); returns `''` on failure, printed as `(none)`. [read]
- A `running` hand whose worker ended and whose `result.md` is absent is marked `failed` ("was not waited for") by the next `hand` (`hand.mjs:159`). [read]
- Archive/removal: `archiveWorkspace` (`launch.mjs:186-198`) finds the workspace by `cwd === path && name === title`, with `path` the worktree path; it is called from `finish` after `cleanup` has removed the worktree (`complete.mjs:286-292`). Errors come back as `{archived:false, why}` and print `kept: workspace <id> (<why>)`. Worker agents themselves are never archived or stopped by the kit after the wait (grep for `archive` in `launch.mjs`: lines 109 and 196 only). [read]
- **Usage/cost:** `usageOf` (`launch.mjs:173-183`) returns null when `inspect` fails or `InputTokens`/`OutputTokens`/`Model` are missing; `CachedTokens` missing counts 0. `hand.mjs:279` omits `usage` silently when null; `action.mjs:306-309` writes `Govkit-Usage` only when `PASEO_AGENT_ID === usage0.ref`, with `Math.max(0, now - first)` per field (a counter that restarts gives 0, not an error). `usage.mjs:63`: if all token totals are 0 and nothing is unpriced, the line is `cost so far: not recorded`. So **a true zero, a missing reading and a failed read all print "not recorded"**. [read]
- `cost:` in `hand wait` output is `LastUsage.CostUsd` printed only when not null (`hand.mjs:283`); 0 prints `cost: 0`. [read]

### 1.7 Stale-item marking from the trial (commits `7e630ff63..212a00bf6`)
The code change is in `212a00bf6`'s range: `inputs.mjs` +11 lines (`git diff --stat`: `govkit/bin/lib/inputs.mjs | 11 +-`, `cards/execute.md`, two tests, `capabilities/wanted-items.md`, plan and ledger files).
- `inputs.mjs:184-187`: `stale[id] = staleOf(...)` is computed **only for items whose state is `ready`** (`states[id] === 'ready'`). A stale item that is blocked on dependencies, or in progress, is not marked. [read]
- `inputs.mjs:199-201`: a stale ready item prints `— stale: <reasons>` in place of `ready`; `itemLines(..., {ready:true})` omits it.
- `staleOf` (`inputs.mjs:156-175`): for each `change`/`remove` op compares the requirement at the item's `base` with the one at the default ref (`sameReq` compares name, removed, sentence, scenarios as JSON); for `add` ops it matches a live requirement by case-insensitive name. Item `base` not a commit → one reason string.
- `projectItems` now runs `staleOf` for every ready item on every call (`status`, `start` inputs, `open`, `items`). Cost not measured.
- Real data: `bin/govkit status` shows `wanted-items-compatible … — ready` (no stale item present now). [repro]

---
## 2. States per command (classes: **R** clear refusal naming a next step · **R-** clear refusal, no next step · **T** raw/unclassified message (`failed (stop): …`, no stack trace; `govkit.mjs:89-90`) · **S** silently wrong)
Uncaught errors print `failed (stop): <first line of message>` and exit 1; I found no path that prints a stack trace (`govkit.mjs:87-91`). The `Refusal` form is `code (class): text. Nothing was …` (`refusal.mjs`).

| Call / state | Result |
|---|---|
| any call outside a git folder | `not-a-checkout (stop)… Nothing was written or committed.` **R-** [repro]. Via `bin/govkit`: `set -e` stops at `git rev-parse` (`bin/govkit:9`) with git's own "fatal: not a git repository" [read] |
| `next foo`, no branch | `next: planning for plan foo` + reason, exit 0 [repro] |
| `next foo` inside another change's worktree | answers normally, no `wrong-checkout` check [repro: `wt1`] **S** (nothing wrong is claimed; the checkout is not tested) |
| `start execute/plan-review foo`, no branch | `not-open (stop)… plan it first: govkit start planning foo, then govkit open foo --items <id>` **R** [repro] |
| `start X Foo` (bad name) | `bad-name (retry-safe)` states the rule **R-** [repro] |
| `start planning foo` in a `change/zzz` worktree | `wrong-checkout (stop)… calls run in the primary checkout, and this checkout is on change/zzz` **R-** (does not give the primary's path) [repro] |
| `start planning foo` on detached HEAD, no branch | **not refused**, card printed, drafts written **S** [repro] |
| `start planning foo` in a repo with no commits | succeeds, prints card, `base` = `none` (`action.mjs:238`) [repro: `e1`, 25,561 chars] |
| `start` open stage, not on `change/<name>` | `wrong-checkout (stop)` names the worktree path (`target.mjs:35-38`) **R** [read] |
| `start` an action that is not next (open stage) | `not-next (stop)… the next action … is <a>… Run: govkit start <a> <name>` (`action.mjs:187-188`); `planning`, `plan-review`, `delivery-review` exempt (`:187`) **R** [read] |
| `start` when a name's plan folder exists on default | `plan-exists (stop)… choose another name` **R** [read] |
| `start` while another action's drafts exist | `other-action-started (stop)… finish it with govkit route <a> <name>, or start <x> again with --fresh` **R** [read] |
| `start` the same action twice | succeeds, **reprints the whole card** (26,942 vs 26,969 chars for planning) and keeps drafts unless `--fresh` [repro] |
| `start --request-file` unreadable | `bad-request-file (retry-safe)` **R-** [read] |
| `route … foo "plan written"` before open | `not-open (retry-safe): open the change first: govkit open foo --items <id>` **R** [repro] |
| `route planning foo bogus` | `no-such-route`, lists routes **R** [repro] |
| `route … "intent approved"` without `--owner` | `needs-owner (owner-action)… ask them, then pass their words: --owner "<their words>"` **R** [repro] |
| `route planning foo findings` with no open finding | `no-finding`: "needs at least one open finding line in an entry" **R-** [repro] |
| `route` for an action never started | `not-started … run: govkit start <a> <name>` (`action.mjs:344`) **R** [read] |
| `route` twice | the first route removes the drafts folder (`action.mjs:~513`); the second finds nothing started → `not-started` [read] |
| `open foo --items nothere` before start | `not-started (retry-safe)… run: govkit start planning foo` [repro]; with a started plan: `no-such-item … the items are none` [repro] |
| `open` on a change branch | `wrong-checkout (stop)… run it in the primary checkout` (`action.mjs:560`) **R** [read] |
| `open` when branch/folder exists | `plan-exists (stop)` **R-** [read] |
| `draft` before start | `not-started … run: govkit start planning foo` **R** [repro] |
| `draft` twice for one file | `draft-exists … edit it, or delete it to draft it again` **R** [read, `items.mjs:33`] |
| `hand foo --unit research` before start | `not-started (retry-safe)… (govkit start <action> foo)` **R** [repro] |
| `hand` bad unit | `no-such-unit` lists units **R** [repro] |
| `hand` a unit the started action cannot hand | `wrong-unit… it can hand …` **R** [read] |
| `hand` with a worker out / unknown / result waiting | `worker-out (stop)` each with `govkit hand wait <id>` **R** [read, `hand.mjs:141-146`] |
| `hand wait ../x` | `no-such-hand… is not a hand id (like tasks-20261204120000)` [repro]; unknown id: `no-such-hand… there is no hand <id> in <dir>` **R-** [repro] |
| `hand wait` result valid but action no longer started | `not-started (stop)… start it again, then run govkit hand wait <id>` **R** [read, `hand.mjs:255-256`] |
| `hand wait` for a review when the branch moved | `failed: the plan's branch moved since the review was handed; hand it again` **R** [read, `hand.mjs:258-262`] |
| `hand` launched twice in a row | second refuses `worker-out` while the first runs **R** [read] |
| `follow-up add` w/o `--for` | `no-capability … --for is required: a capability name, or new.` **R** [repro]; unknown capability: names the options **R** [repro] |
| `follow-up show/set zz` | `no-such-follow-up … the follow-ups are none.` **R-** (adds did-you-mean when ids exist) [repro] |
| `follow-up set zz bogus` where zz exists | `bad-move (stop)… can move to open or dropped, not to bogus` [read] **R** |
| `follow-up list --status bogus` | `bad-status … is one of offered, open, taken, dropped` **R** [repro] |
| `follow-up add` text containing a `---` line | `failed (stop): ledger piece 2 does not start with an "entry:" line` **T** [repro] |
| any records write with `records` checked out elsewhere | **T** (see §1.4) [repro] |
| `item show/drop zz` | `no-such-item … the items are none` **R-** [repro] |
| `status` | never refuses on state; prints `unknown (<reason>)` for a failing section (`hand.mjs:297, 312`) [read] |
| `route completion … accepted` not after `delivery-review: passed` | `not-next (stop)… completion follows delivery-review: passed, and the last route on <branch> is …` [read] |
| `accepted` with offered follow-ups | `follow-ups-offered (owner-action)… Ask the owner … for each, run govkit follow-up set <id> open|dropped …` [read, `complete.mjs:164`] |
| `accepted` with tracked changes | `dirty-worktree (stop)… commit them through a route or put them back` [read] |
| `accepted` a second time after success | finishes what is left; prints `Nothing was changed: the completion was already finished.` (`complete.mjs:305`) [read] |
| `start`/`route` while the default has diverged from origin | `default-diverged` is checked only at `open` (`action.mjs:561`) and `accepted` (`complete.mjs:170`), not at `start`/other routes [read] |

---
## 3. Guarantees assigned to the command vs. what the code does

### 3a. Text says the command does or checks it; code does not (looked in `action.mjs`, `inputs.mjs`, `hand.mjs`, `complete.mjs`, `items.mjs`, `usage.mjs`)
1. **Delivery review's header: "the command writes the commits reviewed and every changed file with the task that names it, or 'no task'"** (`govkit/records/plan-ledger.md:119-120`); card `govkit/cards/delivery-review.md:16-17` "the command's list of every changed file with the task that names it"; `docs/action-command.md:94-95` "The delivery review maps each changed file to a task". In code the only header keys the command sets on a route are `authority`, `date`, `route`, `meaning-unchanged` (`action.mjs:409-414`) and `reviewer` (`hand.mjs:264`); `base`/`session`/`date`/`route` at start (`action.mjs:215`). No code builds a file-to-task list: `grep` for `no task` finds only `plan.mjs:452` ("the plan has no task"). `inputs.mjs` for delivery-review prints the plan, items, requirements (`:330-345`), evidence entries and (for a hand) a diff stat (`hand.mjs:110-118`), no per-file task map. `docs/action-command.md:225` lists "Files changed outside what the tasks name" as moved to "7e" (not marked done).
2. **"the command writes the commit reviewed and each input supplied"** (`records/plan-ledger.md:33`, plan-review) and **"the command writes the commit"** (`:93`, evidence): no code sets `source`/`purpose` lines or writes the commits into those entries; they are template fields the agent fills. [read; grep `setHeader(` finds the five calls above]
3. **Budget stop**: `govkit/cards/planning.md` Meaning template: "Work stops for the owner at 1.5 times it". Code only displays the budget text beside cost (`complete.mjs:42-44`, `usage.mjs:61-70`); no comparison or stop. [read]
4. **Two rounds, then the owner** (`rules/findings.md`): nothing counts rounds (`docs/action-command.md:229-230` says it is not built). [read]
5. **Clause 19 "No credentials, personal data or raw transcripts"**: no code scans for them (`grep -i secret|credential|password|personal` over `lib/*.mjs`: no hits). [read]
6. **The owner really answered**: not checked; `--owner "<words>"` is any non-empty string (`action.mjs:358-362`). Stated openly in `docs/action-command.md:170-172` and `docs/hand-over.md:12-14`. Constitution clauses 1-2 name the owner's decision as the only authority.
7. `check-cards.mjs` passes (`6 actions, 5 rules, 7 records, 2 topics, 8 profiles: no problems`), so the card/record structure invariants hold. I did not check that every constitution clause maps to something (`constitution.md:10-11` says "the kit keeps one table that shows which"; I did not look for it; `govkit/trace.md` exists, unread).

### 3b. Enforced in code; where it is also described
Described: `plan-moved` (action-command.md:150-157), `item-not-wanted`/`item-stale`/`change-failed` (completion.md:150-156), `default-behind` (completion.md:177-180), review dirty tree (action-command.md:211), pending second commit (action-command.md:97-105), owner words on owner routes (:107-114), independent review (hand-over.md:88-98), `worker-out` (hand-over.md:81-86).
Enforced, and I found no sentence describing it in the four docs, the cards or the rules:
- `dirty-worktree` on `accepted` (tracked files) `complete.mjs:166`.
- `default-diverged` at `open` and `accepted` `action.mjs:31-34`.
- `plan-exists` (a plan name used on the default branch or a branch/folder exists) `action.mjs:189-190, 563-570`.
- `other-action-started` / `--fresh` `action.mjs:196-197`.
- `primary-dirty` `integrate.mjs:118-127`; `remote-unreachable` `complete.mjs:150`; `default-moved` `complete.mjs:230-234`.
- `item-taken` ("one item has one plan") `action.mjs:540` (the idea appears in action-command.md:125-126 as "no open plan names it").
- `follow-ups-offered` blocks `accepted` (`complete.mjs:164`); `rules/follow-ups.md` says "`completion` does not ask for acceptance while a follow-up this change raised is still `offered`" (described).
- Follow-up status moves `offered→open|dropped`, `open→taken|dropped` (`follow-up.mjs:16`); `rules/follow-ups.md` describes the statuses but I found no table of allowed moves.
- Hook skip on the merge commit `--no-verify` (`integrate.mjs:103`) and check command read from the merged tree (§1.5): no text.
- Hand ids limited to `^(research|tasks|plan-review|delivery-review)-\d{14}(-\d+)?$` (`hand.mjs:25`).

---
## 4. What each `start <action>` prints, and its size
`start` output = inputs block + card (rendered by `renderCard`, `render.mjs:34-69`) + `# Drafts` list + one sentence + (owner routes) a `--check` line + (intent stage, Paseo) a `workspace:` line (`action.mjs:258-266`).
- Static always-rules and preamble topics are **not** in the card: `render.mjs:66` skips `always` rules; they sit in `AGENTS.md` between `BEGIN GOVKIT STATIC RULES` markers (4,645 chars, verbatim match with `renderStatic` **[repro]**; `AGENTS.md` is 10,708 chars).
- `start` calls `renderCard(doc, action, kitRoot, {standards})` (`action.mjs:209`) with **no `given` list**, so every `start` prints the full text of each non-`always` rule the card cites; the `given`/"Rules this session already holds" form (`render.mjs:32-33, 67-68`) is used only by `hand.mjs` (`given: ['research']`, `hand.mjs:~205`) and `render.mjs` CLI (`--given`).
- No short/"resume" form exists. Second `start planning foo` (same action) printed 26,942 chars vs 26,969 for the first **[repro]**. Open follow-up `approve-and-plan-now-has-no-route-of-its-20261204` says the same ("starting planning again reprints the whole card and every template").
- Card sizes (`/tmp/final-review/scripts/sizes.mjs`, chars, standards empty) **[repro]**:

| action | card total | Procedure | Records and templates | Rules | other |
|---|---|---|---|---|---|
| planning | 22,908 | 5,452 | 8,280 | 7,299 | routes 507, notes 1,034 |
| plan-review | 9,249 | 2,373 | 2,610 | 3,327 | |
| execute | 6,502 | 874 | 888 | 3,980 | |
| delivery-review | 3,262 | 1,469 | 1,160 | none | |
| completion | 6,730 | 1,237 | 1,711 | 2,434 | |
| worker (hand packet) | 12,621 | 552 | 5,351 | 5,791 | |
- `start planning foo` at intent stage with an empty project: inputs 1,015 chars + card 22,908 + drafts, total 26,969 **[repro]**.
- Inputs block contents (`inputs.mjs`, `action.mjs:204-211`): target, stage, date, session, next; owner's request when given; capabilities (purpose + requirement names), wanted items, open follow-ups, research entry summaries, open plans, project standards path lines, drafting help (intent). At the open stage and for review/execute/completion also: the whole plan text in a fence (`inputs.mjs:331-345`: "## The plan as it stands"), each item's file, findings, the **full requirements file of each touched capability** ("## Requirements now"), research cited (plan-review), then `rulesBlock` (project rules from `govkit.yaml`). Execute appends `costBlock`; completion appends `completionBlocks` (`action.mjs:210-211`).
- Standards named by the plan (`standardsFor`, for plan-review, execute, delivery-review: `action.mjs:208`) are **appended whole** to the card (`render.mjs:69`; `standards/testing.md` is 7,650 bytes, `testing-guide.md` 2,922, `documentation.md` 1,660, `live-check.md` 1,115).
- Things printed that the agent already has: the card's own routes include `blocked` and `findings` stanzas pointing at `blocked-route`/`findings-route` (`render.mjs:58-61`), which are in AGENTS.md; the plan text is printed in full (`inputs.mjs:339`) though the agent is told to read it from the worktree; the Meaning of the plan is printed again by `planItems`/`completionBlocks` at completion. [read; the last is inferred from the function names, not measured]
- `govkit/docs/action-command.md:56-65` describes `start` as "the inputs… the card… the path of each draft file"; matches.

---
## 5. Failure messages with no next step (text as printed; every one ends "Nothing was written/committed." unless noted)
Found by reading every `refuse(` and `throw new Error(` call, and by running the cases marked [repro]. Messages that name a command to run were left out.
1. `bad-name`: `"<n>" is not a valid name (lower-case letters, digits and hyphens).` (`target.mjs:26`; `paths.mjs:15`)
2. `wrong-checkout` at intent: `<plan> has no change open, so its calls run in the primary checkout, and this checkout is on change/<x>.` (`target.mjs:39-40`) [repro]
3. `not-a-checkout (stop): this folder is not inside a git checkout.` (`govkit.mjs:67`)
4. `bad-request-file`: `cannot read <file>: <first line>.` (`action.mjs:203`)
5. `no-finding`: `the route findings needs at least one open finding line in an entry.` [repro]
6. `findings-open` names the two ways out in words but no command (`action.mjs:423`).
7. `draft-invalid`: `<file>: <first line of the parse/validation error>.` (`action.mjs:394, 416`), e.g. `ledger piece 1: "" is not a "key: value" header line`.
8. `plan-invalid`: `the plan's title names "<x>", not <name>.`, `the plan's items are …; the change was opened for …` (`action.mjs:530, 533`).
9. `plan-exists`: `the branch change/<n> already exists.` / `the folder <wt> already exists.` (`action.mjs:563, 570`)
10. `item-not-ready`: `the item <id> is not ready: <state>.` (`action.mjs:579`)
11. `no-such-item`: `there is no item "<id>" on the records branch; the items are none.` [repro]
12. `no-such-follow-up`: `there is no follow-up "<id>"; the follow-ups are none.` [repro]
13. `no-such-hand`: `there is no hand <id> in <dir>.` [repro]
14. `no-launcher`: `this call has no launcher, so no worker can be started.` / `…so the worker cannot be read.` (`hand.mjs:138, 226`)
15. `no-such-model`: `the host does not offer the model <m> (role <r>).` (`hand.mjs:152`)
16. `launch-failed`: `the worker could not be started: <first line>.` (`hand.mjs:179`)
17. `commit-failed`: `the commit on <branch> failed: <first line>. The records branch commit above was made.` + tail `The ledger file was put back.` (`action.mjs:505`). Next step is stated elsewhere (`earlier-commit-pending` on the next `start`/`route`), not here.
18. `hand wait` → `failed: <why>` + `worker: …` + `last words:` (no instruction) (`hand.mjs:247`); `failed: the start was uncertain and no result came back` (`hand.mjs:224`); `failed: the plan's branch moved…hand it again` does say what to do.
19. `follow-up add` with `---` in text: `failed (stop): ledger piece 2 does not start with an "entry:" line` [repro]
20. Records branch checked out in a worktree: `failed (stop): branch "records" is checked out in the worktree <path>; updating its ref would leave that worktree's index out of step` [repro]
21. `commitFiles` retry exhaustion: `"records" moved on each of 3 attempts; nothing was committed` (`git-store.mjs:218-219`) → printed as `failed (stop): …` [read]
22. `merge-conflict`, `check-failed`, `change-failed`: carry the detail and the class `blocked` plus tail `BACK` (`complete.mjs:207-209`); what `BACK` says I did not print.
23. `remote-unreachable (owner-action): the policy publishes at completion and origin cannot be reached;` (`complete.mjs:150`) ends after the semicolon, then `nothing was changed.`
24. `needs-owner-route`/`needs-owner`: name the action to take. Not listed.
25. Generic `failed (stop): <first line>` is the output of every non-`Refusal` error (`govkit.mjs:90`). Examples reachable: `itemFile`/`purposeFile`/`followUpFile` throwing `"<x>" is not a valid name (…)` (`paths.mjs:14-16`) when a plan's `Items:` line holds a bad id and the caller does not pre-check (`action.mjs:577`, `hand.mjs:101` do pre-check). [read]

---
## 6. Dead code, unused exports, leftovers, TODOs
- TODO/FIXME/XXX in `govkit/bin/**`: none (grep over `govkit.mjs record.mjs render.mjs check-cards.mjs lib/*.mjs`).
- Script `/tmp/final-review/scripts/unused.py` lists exports not imported by any other file under `govkit/bin`. Not used anywhere in `govkit/bin` **and** not in its own file **and** not in `tests/govkit/**`: `follow-up.mjs:44 openFollowUps`; `framework.mjs:85 CATEGORIES`, `:79 uncitedRules`, `:262 printedFacts`, `:263 helpersOf`, `:268 usedBy`; `suggest.mjs:30 exactCall`.
- Exported only for tests (no command imports them): `git-store.mjs:241 publishBranch` (the retry/rebuild publisher; `complete.mjs` uses `integrate.mjs:133 publish` instead), `plan.mjs:6 PLACEHOLDER`, `records.mjs:38 serializeLedger`, `records.mjs:70 HEADER_KEYS`, `records.mjs:71 REQUIRED`, `usage.mjs:21 parseUsage` (used inside `usage.mjs` too).
- Exported but used only inside their own file (not dead; export is surplus): e.g. `action.mjs:35 configOf, :65 writtenPlan, :170 workspaceLine, :304 usageTrailers`, `complete.mjs:52 planItems`, `config.mjs:9 CONFIG_FILE, :18 parseConfig`, `paths.mjs:4-5 WORKTREES, DRAFTS`, many `framework.mjs` constants and helpers (list in the script output). `inputs.mjs:242 researchEntries` is used by `inputs.mjs` only.
- Old-kit leftovers:
  - `govkit.mjs:38` `.replace('./osgk ', 'govkit ')` and `output-check.mjs:69` building `./osgk <args>` (the string is then rewritten by `govkit.mjs`).
  - `framework.mjs:64-68, 399-412`: `ruleCalls` and invariant checks about calls of `osgk rule`; `grep -rn "osgk rule" cards rules preamble records` finds **0** uses, so these checks have nothing to check. [read; I did not run `check-cards` with them removed]
  - `govkit/config/prices.yaml:1-2` names `$XDG_CONFIG_HOME/osgk/prices.yaml`, `~/.config/osgk/prices.yaml`, `.osgk/prices.yaml`; `govkit/config/model-roles.yaml:2-3` names the same kind of overrides plus `openspec/changes/<name>/model-roles.yaml`. `usage.mjs` and `launch.mjs` read only `join(kitRoot, 'config', …)` (`launch.mjs:17`), so these overrides are described but not read. [read]
  - `grep -rn "osgk\|OpenSpec\|openspec\|legacy" govkit/{bin,cards,rules,records,preamble,standards,config,docs}` outside `framework.mjs`: only the two config files above (and `docs/*` none).
  - Comments such as `framework.mjs:64` "(schema §8b)", `:68` "(Sb D6, decision 4)" refer to the old design documents (`legacy/`); `plan.mjs`/`git-store.mjs:149` "P's adopted rule" likewise. [read]
- Env vars read by code: `GOVKIT_SESSION`, `PI_SESSION_ID` (`inputs.mjs:17`), `PASEO_AGENT_ID` (`action.mjs:244, 306`), `GOVKIT_LAUNCHER`, `GOVKIT_PI_CLI`, `GOVKIT_PASEO_CLI` (`launch.mjs:34-37`), `GOVKIT_SELF_BRANCH`, `GOVKIT_SELF_COMMIT` (`bin/govkit`). Only `GOVKIT_SELF_COMMIT` is described in `AGENTS.md`; I did not search for the others in docs.
- Test seams in production code: `ctx.afterCheck`, `ctx.beforeBranchCommit`, `ctx.beforeMerge`, `ctx.afterAdvance`, `ctx.pollMs` (`store.mjs:32`, `action.mjs:495`, `complete.mjs:215, 230`, `hand.mjs:231`). Never set by `govkit.mjs` (`ctx` built at `govkit.mjs:68`).

---
## 7. Piped-output refusal (`lib/output-check.mjs`, called at `govkit.mjs:34-42` before any other work)
**How it works** (`output-check.mjs:44-65`): `fstat` on fd 1.
- socket → ok. regular file → refuse. character device: `/dev/null` (by link or `rdev === 259`) → refuse; else (terminal) → ok.
- FIFO: find the pipe id from `/proc/<pid>/fd/1`; scan all `/proc/*/fd/*` for processes that hold the same pipe open for reading (`flags & 3 !== O_WRONLY`, `:28`); readers that are ancestors of this process → ok ("read by the caller"); any other reader → refuse, naming its `comm`.
- No reader found and `/proc` lists processes: write one `\n` to the pipe; `EPIPE` → refuse ("a reader that has already exited"), success → ok (the output then starts with an empty line). No reader found and `/proc` empty → ok.
- Anything else (`!isFIFO` and not the above, `fstat` error, link not `pipe:[n]`) → ok.
- Refusal text (`:69`): `output-cut (retry-safe): this command prints instructions that must reach you whole, and its output was going to "<comm>". Nothing was started, written or committed. Run it again plainly, with no pipe and no redirect to a file (a plain 2>&1 is fine): govkit <args>`; written to fd 1 and, if fds 1 and 2 differ, to fd 2; exit 1. Applies to **every** command including `help`: the check (`govkit.mjs:34-42`) runs before `help` is handled (`:44`), so `help | head` is refused too. [read; I did not run `help | head`]
- Seen [repro]: `bin/govkit status | head -40` → refused naming `"head"`. `node govkit.mjs start planning foo | tail -8` → refused naming `"tail"`. With stdio `ignore` (→ `/dev/null`) → refused "the null device" (my first race script).
**False refusals**
- Any harness that captures stdout through a file (regular file) is refused, e.g. `cmd > out.txt`, and a tool that redirects the child's output to a temp file (kind `file`, `:47`). [read]
- A pipe whose reader is not an ancestor of the process is refused even when it is a legitimate capturer: a sibling process or a supervisor that is not an ancestor (e.g. a daemonised capturer, a `docker exec` shim). The code's comment (`:9`) says it "names no harness". [read; not observed]
- A reader found only by `comm` name, shown in quotes, is whatever `/proc/<pid>/comm` says (15 chars). [read]
- A caller that starts `govkit` with stdout ignored (→ `/dev/null`) is refused; my `race.mjs` needed `stdio: 'pipe'` read by the parent (an ancestor) to pass. [repro]
**Bypasses** (all by reading unless marked)
- A pipe read only by an ancestor passes by design (`:62-63`); `govkit … | cat` is refused because `cat` is not an ancestor. [read]
- `exec 3>&1 …` / `govkit … 1>&3 | head`: stdout is then fd 3's pipe with `head` as reader → refused. A reader inside `/proc` hidden by `hidepid` mounts, or a container where `/proc` shows no other processes: the kit goes on after the one-newline probe (`:57-60`); with `/proc` unlistable it goes on with no probe (`:58`). [inferred; `/proc` mounted with `hidepid` not tested]
- `script`/a pty (character device, not null) passes (`:48-52`): `govkit … | tee` is refused, but `script -qc 'govkit …' file` is not. [read]
- A reader that exits after the probe but before the output (a `head -1`-style reader) is not detected: the probe succeeds only while the reader is still alive. [inferred]
- Output size: the probe writes one `\n` to a pipe before the command's real output; if the reader is not an ancestor and is not visible, the kit's output starts with an empty line (`:7`). [read]

---
## 8. Shelling out: command construction
- **No shell string is built from records, plan, item ids or follow-up text.** Every external call is an argument array: `git-store.mjs:15` `execFileSync('git', ['-C', repo, ...args], …)`, `git-store.mjs:250` and `inputs.mjs:238` and `integrate.mjs:94` and `launch.mjs:43, 117` `spawnSync`/`spawn` with arrays, `complete.mjs:148` `execFileSync('git', [...])`. A grep for `execSync|shell: true|sh -c` over `govkit/bin/**` found none (the only `sh` is `bin/govkit`, which has no user text in commands).
- Names that reach `git`/Paseo arguments are validated by `NAME = /^[a-z0-9][a-z0-9-]*$/` (`paths.mjs:6`): plan names (`target.mjs:26`), item ids (`action.mjs:557`, `paths.mjs:14-16`), capability names, follow-up ids, hand ids (`hand.mjs:25`). Branch is `change/<NAME>`; worktree `.govkit/worktrees/<NAME>`; Paseo title/labels use the plan name, unit, hand id.
- Text from records goes to git as **data**: commit messages via `-F -` stdin (`git-store.mjs:211`, `action.mjs:498`, `integrate.mjs:103`); log filters `--grep=<fixed text>` with `-F` or fixed `Govkit-Target: plan <NAME>` (`integrate.mjs:44`, `usage.mjs:44`); `action.mjs:43` `trailersWhere` passes a regex `grep` supplied by the code (`'^Govkit-Action: completion$'`).
- `inputs.mjs:238` uses `--literal-pathspecs`; `git-store.mjs:187` uses `:(literal)` pathspecs. `git-store.mjs:226-228` builds `update-index --cacheinfo 100644,<blob>,<path>` with `path` from `rels` (the command's own paths).
- Free text passed to a **program argument**: the Paseo `run` prompt is the fixed sentence plus the packet path (`hand.mjs:~188`); `--title` has the plan name. The packet's content (rules, plan, items) is written to a file, not to the command line. [read]
- The project check: `spawnSync(cmd, args)` from `govkit.yaml` `check.command` (an array of strings validated at `config.mjs:33`), `cwd` the scratch merge tree, with the full inherited environment and the 10-minute default timeout (`integrate.mjs:94`). The command is read from the merged tree (§1.5), so a change's `govkit.yaml` runs at completion with the agent's environment. It is code supplied by the repository by design (`docs/completion.md:185-195`). [read]
- `bin/govkit`: `$ref` from `GOVKIT_SELF_COMMIT` goes to `git rev-parse --verify -q "$ref:govkit"` quoted (`:17`); `$tree`, `$dir`, `$tmp` quoted; `$XDG_CACHE_HOME`/`$HOME` define where it unpacks and runs code from. [read]
- Prompt text begins with a fixed word, so an option-injection into `paseo run` through the prompt is not possible by reading (`launch.mjs:93-103` puts the prompt last as one array element). [read]
- `--request-file <file>`: any readable path, resolved against cwd (`action.mjs:202`). [read]
- Paseo is trusted for `--workspace`/`--cwd` (`launch.mjs:96-98`); the kit verifies the returned `cwd` (`:105-110`).

## Not looked at
`framework.mjs` 140-468 beyond the parts cited (only its card checks were exercised through `check-cards.mjs`); `inputs.mjs` `openPlans`/`researchEntries` internals; `plan.mjs` tasks/measured-by parsing beyond `parsePlan` on one sample; `tests/govkit/**`; `govkit/trace.md`, `PLAN.md`, `needs.md`, `audit/*`; the open stage end to end (`open`, plan written, review, execute, delivery, accepted) was **not** run: all open-stage and completion statements are [read].
