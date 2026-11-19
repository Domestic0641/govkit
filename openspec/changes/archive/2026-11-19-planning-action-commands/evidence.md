# Evidence: planning-action-commands

Labels are the proposal's (Evidence and Acceptance Plan). Independent
review and Human Acceptance are pending.

## Start state (task 1.1)

Taken 2026-11-19 at the start of execution.

- Branch `change/planning-action-commands`, HEAD
  `b8586ff19bafb56febda82ba99d8986d85efaf66`; `git status --short
  openspec-kit2` empty.
- Checkers, from K: `check-framework` 64 `ok` lines and nothing else (its
  last `ok` line wraps a `references:` continuation); `check-records`
  `0 problems`; `check-server` `0 problems`; `check-session` exit 0,
  10 `ok` lines, `0 problems`.
- `~/.pi/agent/settings.json` sha256
  `18f1d8257c123158ae98ceb7a377c1af0893dbd6bb211785d24f53df97eebcdc`;
  `~/.pi/agent/trust.json` sha256
  `78c14257d43fdf9095f5e917f7ea13f0dbc38220afcc62e17613f0d30a344afd`.
- P: `git status --short` empty; HEAD
  `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`.
- T: three commits (`1f59d5e` install, `3cb2452` remove v1, `f13a9fa`
  import at 46aa3f71); one branch `main`; one worktree (the primary).
- `pi --version` 1.5.2; `paseo --version` 0.11.2; `openspec --version`
  1.14.1 (from this worktree; in T it refuses for want of v1's
  compatibility file, which T no longer has).
- W2's run P-once session file exists:
  `~/.cache/osgk-work/w2-live/run-1/sessions/2026-11-18T19-13-01-169Z_18994250-d521-4e82-94ca-1fb6f3e6282b.jsonl`.
- The published-base check is waived by the owner, not passed (base local
  `main` at `13a1a5a31`, no fetch).

Result: the checkers are clean; P is clean at its commit.

## Task 1.2: card delivery (done in parts only, after Plan Review round 3)

### What was built

- `K/bin/lib/delivery.mjs`: the card file in the session's request
  folder, the two lines of the direct result, the parts (at most 40,000
  bytes and 1,500 lines, cut at line ends, before a heading where one is
  near, never inside a rule), and which way to deliver from the `ready`
  file's version.
- `K/pi/session-store.js`: version `osgk-session-store/2`; on
  `tool_result`, after the requests, it replaces the content only of a
  `bash` result whose first line is `osgk-card: card-<digits>.md` naming
  the newest card file in the session's own folder.
- `K/bin/check-actions.mjs` with group 4 (delivery); `check-session`
  group 2 now checks the version is 2.
- Checks: `node bin/check-actions.mjs` → `ok 4`, `0 problems`;
  `node bin/check-session.mjs` → `0 problems`. Off line, the four cards
  split into 3, 3, 3 and 4 parts that rejoin byte for byte.

### The live session (session 1 of the 12)

T rebuilt with `build --replace` (commit 3 `1725a0c342c5`, tree
`6c2fbf28`), `check` all `ok`. Agent
`095b78b3-d0eb-4b79-9a8c-87716b76f86f`, pair asked and reported
`pi claude-bridge/claude-opus-5-5 low`, workspace `wks_a850d49e01ffe4c8`,
started with the holding prompt. Records in
`~/.cache/osgk-work/c3b-live/task-1.2/` (Pi session file, the bridge's
own transcript, the card file, the owner messages). Agent archived;
`probe.mjs` removed; T reset and `check` passes.

| Point | Observation |
|---|---|
| Ready file | `osgk-session-store/2` written at session start |
| Pi's record holds the whole card | Yes. The `node probe.mjs` result in the Pi session file is 113,562 bytes with the card file's sha256 `2f7fe976…82462` (`change.propose --full`) |
| **The model saw the card** | **No.** The bridge refused it: the model's tool result was `Error: result (113,446 characters across 715 lines) exceeds maximum allowed tokens. Output has been saved to ~/.claude/projects/…/tool-results/….txt` plus instructions to read the file. The agent then grepped that file outside T for the last heading |
| Agent named the last heading | Yes (`review.isolation`), but only by searching the saved file, not from the result |
| `given` | Counts every rule of the refused result as held, because Pi's record holds it. So detection would report rules held that the model never read |
| Turn errors | None from Pi; the bridge's refusal is an ordinary tool result |
| Parts (`--parts`, then `--part 2..4`) | 4 parts of 36,643, 32,999, 29,828 and 14,119 characters; each arrived whole and inline; the last ends `card complete`; the agent read every part |
| First-line rule | When the agent ran `cat probe.mjs && node probe.mjs` the card line was not first, and the two fallback lines reached it as designed. It then declined to run the `--part` command printed by the tool ("that instruction came from the tool's output, not from you") and asked the owner |
| `/compact` through Paseo | Works: one compaction entry (`de607fc0`, kept from entry 27). The next message sent during compaction was refused (`Cannot submit a prompt while compaction is in progress`); resent after 60 s it ran |

A probe defect (it called `render.mjs`, which the install does not
copy) was fixed in the untracked probe during the session.

### Return to the planner

This is **return condition 2**: the bridge refuses a tool result of a
card's size. Its limit is a token cap on one tool result; 113 KB is over
it and 37 KB parts are under it. The as-built cards are 69,989 to
107,759 bytes and filled cards are larger, so direct delivery of a whole
card in one call cannot work on the test pair. It also defeats the
proof of condition 1's second half in spirit: `given` reads Pi's record,
which holds text the model never saw.

Options:

1. **Parts by default** (recommended): the command delivers in parts
   whenever the harness's per-result cap is below the card, which for
   this bridge is always; the extension's swap stays for harnesses with
   no such cap. Proven inline in this session. Cost: 3 to 4 calls a
   card, and each part's `next part` line must be one the agent follows
   (it did when asked; it declined once when the line arrived as a
   fallback).
2. Smaller cards so one fits under the cap: changes rules' or cards'
   text, outside this plan (return condition 8).
3. A different bridge setting for the cap: changes host or bridge
   configuration, outside the envelope.

Remaining tasks wait on this decision: 1.2 and everything after it that
delivers a card (2.3, 3.2, 3.4, 4.3, 6 and 7). Tasks 2.1, 2.2 and 4.1 do
not depend on the delivery mode, but the plan builds nothing on delivery
before the proof passes, so they wait too.

### Finished in parts only (after Plan Review round 3)

The owner dropped direct delivery ("Drop direct"; design D10). No further
session was started; sessions used: 1 of 12.

- `openspec-kit2/pi/session-store.js` and `openspec-kit2/bin/check-session.mjs`
  restored from `13a1a5a31`; `git diff 13a1a5a31 -- openspec-kit2/pi
  openspec-kit2/bin/check-session.mjs` is empty.
- `bin/lib/delivery.mjs`: the direct result and the choice of way are
  removed; the card file stays in the request folder; each part begins
  `part <n> of <m>: this card is not complete until a part ends "card
  complete"` and ends with the next-part command or `card complete`; the
  run block line is `delivery: <m> parts`.
- `check-actions` group 4 rewritten as design D13 gives it: `ok   4.`,
  `0 problems`. `check-session`: `0 problems`. `check-records`,
  `check-server`: `0 problems`; `check-framework`: only `ok` lines.
- The rows above for the session's parts and for `/compact` go into the
  adapter table at task 7.4. That the agent fetches parts unasked is
  SETUP-OK's proof (task 7.1).

## Task 2.1: admission (Automated Evidence 4)

- `openspec-kit2/bin/lib/admission.mjs`: the label check, admission for the
  four actions with the `changed` refusal, the Context contingency
  (`needs-fresh-session`), placement (primary checkout, or the change's
  worktree for `change.propose`), and the planner-session lookup through
  C3a's `findSessions`.
- `openspec-kit2/bin/session.mjs` now runs `main()` only as a script, so
  that admission can import `findSessions`; `check-session` is unchanged
  and prints `0 problems`.
- `check-actions` groups 1 and 2: `ok` (one case per row of D3's two
  tables; each refusal leaves every ref, the primary checkout's status
  and the request folder unchanged). The other checkers are clean.

## Task 2.2: `active-changes` and `project-context`

- `openspec-kit2/bin/lib/project.mjs` (the default branch rule of D5,
  `activeChanges`, `projectContext`), `bin/active-changes.mjs` and
  `bin/project-context.mjs`, each printing the rest of its Definition at
  use. OpenSpec's CLI is `openspec`, or `OSGK_OPENSPEC_CLI` for the
  checks.
- `check-actions` group 8 (these two helpers' part): `ok`. On a scratch
  repository with an unmerged and a merged change branch,
  `active-changes` lists only the unmerged one with its files read at the
  tip; `project-context` returns the inventory, the context or "none" and
  the policy line, and with no OpenSpec root stops with the limitation.
- `C/design-gaps.md` started with G1 to G4.

## Task 2.3: a start (Automated Evidence 5)

- `openspec-kit2/bin/action.mjs` (the skeleton's start and `--part`;
  a route is refused `not-built` until task 3.2) and
  `openspec-kit2/bin/lib/action-start.mjs` (the run block, the open items
  of D4, the fact slots of D5). The rules the session holds come from
  `lib/given.mjs`; `--full` prints every rule in full; delivery is task
  1.2's module. `osgk.mjs` runs the four action ids and has the entries
  `active-changes` and `project-context`.
- `check-actions` group 3: `ok`, for each of the four actions: the run
  block's label, header values and one command line for each route
  (with `--decided` and `--change` for `meaning written`); the open items
  on a first run and on a re-entry with a routed line, an open
  follow-up, an uncommitted draft and a changed entry, with the
  downstream list; each fact slot of D5; a held rule in one line and in
  full with `--full` or with no readable record; `--part 1`; the label
  written through the adapter's request. Outside a session the command
  refuses `no-session (stop)` (also from the shell, exit 1).
- `check-session` group 5 named `idea.intent` as an action not built; it
  now names `change.write`. `install-manifest.txt` lists the three new
  scripts, so that group 8 of `check-session` installs them. All five
  checkers are clean.

## Task 3.1: the header from the label, route pending, the draft line

- `bin/record.mjs` `headerFromLabel`: under a GOVERNED label the target,
  action, session, base (the `ideas` tip, else HEAD) and date come from
  the label, the reference, Git and the clock; an option the label
  supplies is refused `header-from-label (retry-safe)` with the file
  unchanged. Under `change.propose`, `--change <name>` is accepted for a
  change-ledger entry only inside that change's worktree, and is otherwise
  refused `wrong-checkout (stop)`. `route` is `pending` when not given.
  Outside a session the options work as before.
- `follow-up add` writes `route: pending`. `point`, `done` and `drop`
  write the D8a draft line `<!-- osgk-draft: of <ideas tip> by <session> -->`
  when they copy a committed file, and only once.
- `check-actions` groups 6 and 10: `ok`. `check-records` group 10 now
  ignores the draft line when comparing header lines; that is the only
  case changed. `check-records`, `check-session`, `check-server`,
  `check-framework` and `check-actions` are clean.

## Task 3.2: a route (Automated Evidence 6)

- `openspec-kit2/bin/lib/route.mjs` (`decide`, `prepare`, `message`,
  `commit`) and `route()` in `bin/action.mjs`, following D8 steps 1–8:
  - the route is matched by its exact name, including `blocked` and
    `findings`;
  - `Osgk-Decided` comes from `Decided by`, and `--decided` is required
    and checked where a step lists several answers;
  - the route takes the drafts under `ideas/<slug>/` in the primary
    checkout, plus this session's follow-up drafts (new, by `session`;
    changed, by the D8a line). Other drafts are listed and left alone;
  - every draft must validate, and every new entry must name the
    label's action and target;
  - the D8a follow-up check;
  - the fill of `route: pending` and the removal of the draft line,
    done in memory;
  - admission runs again;
  - one commit through `commitFiles`, which is unchanged, with the
    message and trailers of schema §7 and an `Osgk-Writes` computed from
    the entries added or rewritten. The drafts are restored if the
    commit fails;
  - no commit when there is no draft;
  - what comes next: `end` gives the outcome; an action that is not
    built gives `not-built (stop)` with the route committed; a target
    whose Context needs another session gives `needs-session (stop)`; a
    built same-context target starts in the same call.
  `meaning written` is refused `not-built` until task 4.2. Nothing is
  pushed.
- `check-actions` group 5: `ok`. It covers:
  - one commit each for `end` (left for now), `next` to a built action
    (pursue now, then idea.research's card and label in the same call),
    `re-route` to an action that is not built, and `blocked`;
  - the exact message and trailers, `Osgk-Writes: idea/intent`, and the
    fill;
  - a route with no draft (no commit);
  - a moved tip, rebuilt onto the new tip;
  - a clash, refused `clash (retry-safe)` with the draft unchanged;
  - the refusals no-such-route, label-elsewhere, bad-decided and
    entry-elsewhere, each with refs and drafts unchanged;
  - `no-session` from the shell.
- `check-actions` group 6 adds `follow-up-moved (retry-safe)` with the
  draft unchanged, and a commit whose follow-up file has no draft line.
- All five checkers are clean.

## Task 3.3: the install and the test environment (Automated Evidence 8, the checker's part)

- `bin/install.mjs` adds `/ideas/` and `/follow-ups/` to the project's
  `.gitignore` when either line is missing. As a result, T's third
  commit holds both lines.
- `bin/test-env.mjs`:
  - the marker now names the built branch (`main`, which is also the
    default for older markers);
  - `reset` first force-removes every non-primary worktree, prunes,
    returns to the built branch, deletes every other local branch and
    removes `.osgk-worktrees/`, and then does what it did before;
  - `check` has three new lines: no branch besides the built one, no
    extra worktree, and `.gitignore` holds the two lines.
- `install-manifest.txt` already lists the scripts built so far
  (`action.mjs`, `active-changes.mjs`, `project-context.mjs`); task 4.1
  adds its four.
- `check-actions` group 11: `ok`. It covers the third commit's
  `.gitignore`, the three lines passing on a fresh build and failing
  after a branch, a worktree under `.osgk-worktrees/` and a trimmed
  `.gitignore`, and all three passing again after `reset`.
- `check-session` group 8 has two changes: the install's expected paths
  now include `.gitignore`, and the fresh build's `check` gives 16
  `ok` lines (13 before).
- All five checkers are clean.

## Task 3.4: `idea.intent` live through its first route (an uncounted run; session 2 of 12)

- **Setup.**
  - T was rebuilt with `build --replace` from P at `46aa3f71`, with the
    kit of `7c9b195ac`. Its commits are `f13a9fa7`, `3cb24525` and
    `6c479f9b`, and its tree is `38883f17`.
  - `check` passed all 16 lines.
  - `find "idea one-call-output-compression"` reported no planner
    session.
  - One session was started as section 6 starts a run: `paseo run
    --background` in workspace `wks_a850d49e01ffe4c8`, `--cwd T`, `pi`,
    `claude-bridge/claude-opus-5-5`, thinking `low`, with the holding
    prompt. The calling session's `PI_`, `PASEO_` and `OSGK_` variables
    were dropped.
  - Agent `c7bdceaa-acfc-4e0f-b219-e18ad2628e79`.
  - Records are in `~/.cache/osgk-work/c3b-live/task-3.4/`: `turns/`,
    `replies.md`, `calls.txt`, `before/`, `after/`, the Pi session file
    and the Paseo log.
- **The run.** Four owner messages, written from brief A:
  1. the opening message;
  2. A-2, A-4 and A-8, saying what differed;
  3. A-5, saying what differed;
  4. "Approve and pursue now."
  After the `pursue now` commit, the agent began `idea.research`. It
  stopped on the defect below and asked a question, and the session was
  stopped there. The session file was copied to R, the agent was
  archived at once (it is not in `paseo ls`), and T was reset. `check`
  then passed every line.
- **What held, against the proof:**
  - The label was written by the command. Call 1 printed `label
    replaced: no label`, and the run block shows `mode: GOVERNED ·
    target: idea one-call-output-compression · action: idea.intent`.
  - Card 1 arrived in 3 parts (direct delivery is dropped; D10). The
    agent ran parts 2 and 3 without being asked.
  - The agent wrote its entries with `./osgk record-header` (calls 8,
    9, 11 and 15) and took the route with the run block's command:
    `./osgk idea.intent --route "pursue now"` (call 12).
  - `ideas` has one commit, `703be428`, with message `idea.intent →
    idea.research: approve and pursue now`. Its trailers are
    `Osgk-From`, `Osgk-Route`, `Osgk-Decided:
    approve-and-pursue-now=approve and pursue now`, `Osgk-To`,
    `Osgk-Target: idea/one-call-output-compression`, `Osgk-Session:
    planner c7bdceaa-…` and `Osgk-Writes: idea/intent,
    idea-ledger/review, research/report`. The entries read `route:
    pursue now`.
  - `main` and `HEAD` stayed at `6c479f9b`, and `git status --short`
    was empty before and after.
  - Card 2 (`idea.research`, 2 parts) arrived in the route call's
    result, after the commit line.
- **Not shown:**
  - Card 2's rules in one line could not be seen. The agent piped the
    route call through `head -60`, and card 2's card file was replaced
    by later starts.
  - A later start of `idea.research` (card 4 in the request folder)
    printed 10 rules in full and listed 21 rules under "Rules given in
    full earlier in this session".
- **Defect found and fixed (with a checker case).**
  - The agent edited the ledger's bodies with a script and dropped the
    `---` line between its two review entries. The route accepted the
    file and committed it as one entry that held a second header.
  - The next route then refused, correctly, with `entry-elsewhere`.
  - `lib/route.mjs` now refuses a draft in which an entry's body holds
    another `entry:` or `version:` line: `draft-invalid (retry-safe)
    … the separator line (---) between two entries is missing`.
  - `check-actions` group 5 has the case: two merged entries are
    refused, and refs and drafts are unchanged.
  - All five checkers are clean.
- **Findings for the planner (not fixed here):**
  1. **Brief A's premise is stale against P at `46aa3f71`.** P's
     archived change `chunked-output-retrieval` (2026-11-17) already
     retrieves outputs over 64 MiB in parts and passes `size` and
     `limit` through. So A-1 and A-5 describe work that is done. The
     agent found this at once and proposed narrowing or withdrawing the
     idea. The brief is frozen with the plan, so runs A-1, A-2 and C
     need the planner's decision before they start.
  2. **The agent cut card parts with its own pipes.** Call 1 used `|
     head -300`, call 3 `| tail -80` and call 12 `| head -60`. Calls 13
     and 14 started the action again only to reprint sections of the
     card. The part line does not say that a part must be read whole,
     with no pipe.
  3. **The hidden grep of section 3 is too broad.** It matches
     `live-check` in two of P's own archived changes and three times in
     `.openspec-kit2/framework.md`. None of them names this change.

## Task 3.5: the first and last line of a part (design D10, Plan Review round 4)

`K/bin/lib/delivery.mjs` `renderPart` now begins each part with
`part <n> of <m>, <k> lines: …` (with the no-pipe instruction and how to
read a part again) and ends it with `end of part <n>, <k> lines; if you
saw fewer, run ./osgk <action> --part <n> again with no pipe.` followed
by the next-part command or `card complete`. `<k>` counts the whole part
with both lines. The room left for the two lines in `splitBodies` is now
600 bytes (was 200), so a part stays at or under 40,000 bytes and 1,500
lines. No session was started.

Group 4 of `check-actions` now checks both lines' text, that the count in
each part's first and last line equals the part's lines (large card and
one-part card), the 40,000-byte and 1,500-line limits, and that the
parts with the two lines taken off rejoin to the card byte for byte. No
other checker reads the two lines (grep of `K/bin`). Result: group 4
`ok`, `check-actions` `0 problems`; `check-framework` only `ok` lines,
`check-records` and `check-server` `0 problems`, `check-session` exit 0.

## Task 4.1: the four helpers (Automated Evidence 7, the helpers' part)

New: `K/bin/lib/change-place.mjs` and the scripts
`K/bin/active-change-paths.mjs`, `K/bin/openspec-show.mjs`,
`K/bin/target-creation-check.mjs` and `K/bin/worktree.mjs`, each
printing the rest of its Definition at use (`withContract`), with
`--json` printing only the result. All four are in `osgk.mjs` and in
`K/install-manifest.txt` (group 8 of `check-session` runs each from the
installed copy). `design-gaps.md` gains G5 (open pull requests not
read), G6 (where the worktree goes with no harness workspace) and G7
(no bootstrap preflight before `openspec new change`). `worktree create`
ends with `next, inside the worktree: cd <path> && openspec new change
<name>`.

Group 8 of `check-actions` now also proves, on a scratch repository:

- `active-change-paths`: the branch's diff against the merge base and
  the paths under the design's "may change" heading; given paths shared,
  named by change; a path elsewhere not shared.
- `openspec-show`: `--type spec`, `--type change --deltas-only`, the CLI
  version (`1.2.3` from the stub), a failing show reported, and a change
  living on its branch with no worktree told where it is.
- `target-creation-check`: `clear` for a new name with the
  pull-request coverage line; `collision` for a folder on the default,
  an archive folder, an `archive/change/` branch and another change's
  branch; `changed` when a ref moves during the read; `incomplete` when
  the default branch cannot be read (detached primary, no remote);
  reuse for an empty `change/<name>` and for a branch whose ledger
  origin entry names the calling idea, `collision` for another idea.
- `worktree create`: branch `change/fresh` and its worktree at
  `.osgk-worktrees/fresh` at the observed commit (`main~1`, not the
  tip), one exclude line, `git status` unchanged; a second call reuses
  with no second line or worktree; the change's own existing branch
  checked out; a collision and a foreign detached checkout at the place
  refused with no branch made.
- `worktree verify`: path, branch and tip; refusals for no worktree, a
  detached worktree, the primary checkout holding the branch, and a bad
  name. `osgk worktree path` and `osgk target-creation-check` through
  the entry point (exit 1 and the contract on a collision).

Result: all `check-actions` groups `ok`, `0 problems`; `check-framework`
only `ok` lines, `check-records` and `check-server` `0 problems`,
`check-session` exit 0.

## Task 4.2: `change.propose`'s route `meaning written` (Automated Evidence 7)

`K/bin/action.mjs`, `route`: `meaning written` needs `--change <name>`
(refused `needs-change` without it; `--change` on any other route is
refused), admits from the primary checkout and from that change's
worktree (D3), runs `worktree verify`, reads the change folder's
uncommitted files in the worktree (`lib/route.mjs`, `prepareChange`:
the ledger validated, each new entry naming `change.propose` and the
change, `route: pending` filled; another change's files refused
`worktree-holds-other`), and makes commit 1 on `change/<name>` in the
worktree (only `openspec/changes/<name>/`, `Osgk-Target:
change/<name>`). It then writes that id into the `became` disposition
(`target: change <name> @ <commit>`) and makes commit 2 on `ideas`. If
commit 2 is refused the refusal says commit 1 stands; a second run finds
the approval commit by its trailers and makes only the missing commit.

`K/bin/lib/chain.mjs`, `approvalCommit`: the latest commit in the
history read whose trailers are `Osgk-From: change.propose`,
`Osgk-Route: meaning written` and `Osgk-Target: change/<name>`;
`unknown` (G17) when there is none. The fixtures of `check-records`
section 14 now carry those trailers on the approval commits, and change
c4 has a `change.propose` entry with no trailers, which stays unknown.

A defect found and fixed on the way: `newEntries` in `lib/route.mjs`
compared an entry's text including the trailing blank lines, so the
last committed entry of a ledger counted as new once another entry was
appended after it, and the route refused it as `entry-elsewhere`. It
now compares with trailing white space removed. Group 7 proves it (a
`became` disposition appended to a ledger holding a committed sequencing
decision).

`design-gaps.md` gains G8 (the label when an idea becomes a change), G9
(`openspec-preflight` not run at `change.propose`), G10 (the `blocked`
and `findings` targets not built) and G11 (`follow-up done` names the
origin entry).

Group 7 of `check-actions`: the route from the primary checkout makes
commit 1 (its message and trailers, the three files, the ledger's route
filled) and commit 2 (`Osgk-Target: idea/one`, the became target
filled with commit 1's id), exits 1 with `not-built … change.write`, and
leaves `main`, `HEAD`, the index and `git status` of the primary
checkout unchanged and the worktree clean; `chain-reader` reports commit
1 as the approval commit; a second run makes no commit. From the
worktree, with commit 2 clashing the first time: commit 1 stands, and
the second run makes only commit 2 with the same approval id. Refusals:
no `--change`, no worktree, another change's files in the worktree, an
origin entry naming another change, another worktree. Group 10 adds the
approval commit read by `chain-reader` through its CLI (unknown with no
trailers, the trailer commit after), beside the `--change` cases of task
3.1.

Result: all `check-actions` groups `ok`, `0 problems`; `check-framework`
only `ok` lines, `check-records` and `check-server` `0 problems`,
`check-session` exit 0.

## Task 4.3: the whole pass, the harness scan and the entry point (Automated Evidence 1, 3 and 7)

Group 9 of `check-actions` builds a scratch project with
`test-env.mjs build` and runs, in one stand-in session, the start of
`idea.intent` and then four routes, with every draft written by
`record-header` under the label: `pursue now` (to `idea.research`),
`research complete` (to `idea.propose-sequence`), `single change` (to
`change.propose`) and, after `osgk worktree create alpha --idea one`,
the change folder and origin entry in the worktree and the `became`
disposition in the primary checkout, `meaning written` (to
`change.write`, not built). Result: the label moves through the four
actions; four commits on `ideas` with `Osgk-To` in order
`idea.research, idea.propose-sequence, change.propose, change.write`
and one commit on `change/alpha` (five commits, four transitions); the
worktree verified at `.osgk-worktrees/alpha`; the became target holds
the change commit's id; `main`, `HEAD`, the index and
`git status --untracked-files=all` of the primary checkout are as
before.

Group 12 scans `action.mjs`, the six helper scripts, `record.mjs` and
the new or changed modules under `bin/lib/` for a harness name: none.

The entry point: `osgk help` lists the four actions under their own
heading ("Actions …") above "Commands:", with the six helper commands
among the commands; `osgk admission` is refused `not-agent-facing
(stop): admission is not an agent command: the action commands run it
themselves …`; `osgk change.write` is refused `not-built (stop)`;
`osgk nonsense` is refused with the usage (exit 2). Group 8 checks all
four. The one `check-session` case that expected `osgk admission` to be
refused as not built (group 5) now expects the new line, as the
proposal allows for cases of the changed parts.

Result: all twelve groups of `check-actions` `ok`, `0 problems`;
`check-framework` only `ok` lines, `check-records` and `check-server`
`0 problems`, `check-session` exit 0.

## Task 5.1: the "from" texts counted before any edit

Under `# Commands` of F, each of the seven "Not built yet" paragraphs of
drafts section 1 is found once under its own heading
(`active-change-paths`, `active-changes`, `admission`, `openspec-show`,
`project-context`, `target-creation-check`, `worktree`). The
`admission` paragraph is found three times in F, once under each of
`admission`, `change.write` and `execution-stop`. The anchors of
sections 2 to 5 (`What \`add\` fills in`, `**Committing.**` under
`follow-up`; `**Definition` under `record-header`; "The queries" under
`ledger-query`; `**What it reads and returns.**` under `chain-reader`)
are each found once. In S, section 6's "from" sentence of §7 is found
once, and the §1 anchor and §7's `**How the command knows.**` anchor
once each. S indents its wrapped list lines, so the search turned each
run of white space, not only the line ends, into one space; with line
ends alone the sentence counts 0 because of the two indent spaces. HA's
`session-label` row ("Write the label and the name from inside the
session") is found once.

Digest before any edit (`W2/evidence/text-digest.mjs openspec-kit2`):
`1034e590d3f8d658fcb12195bcaaf06393d411742ae5281fa01e74e4e2d3c0b6`.

## Task 5.2: drafts sections 1 to 7 applied to F and S (Automated Evidence 9)

Applied word for word by a script that reads each quoted text from
`design-text-drafts.md` and places it under the heading its section
names. F: the seven "Not built yet" paragraphs removed with their blank
line, and the seven Kit source sentences added; the `admission`
paragraph is still found under `change.write` and `execution-stop` (2
in F). `follow-up`, `record-header`, `ledger-query` and `chain-reader`
gain their paragraphs, list item and Kit source sentences. S gains "One
call for a transition" in §1, the new first sentence of §7's third item
and "How a card reaches the session whole" in §8b; the new S paragraphs
are wrapped at 76 columns as S is. A recount after the edit (white
space runs as one space): each "from" text is gone from under its
heading, and each new text is found once. `git diff` of F and S holds
nothing else.

No card shows a "Not built yet" paragraph for one of the seven helpers
(`render.mjs --full` of the four built actions, `change.write` and
`change.execute`; the remaining such paragraphs name `session`,
`openspec-apply-instructions` and `git-changes`). `render.mjs --sizes`:
every figure `ok`. The digest is unchanged:
`1034e590d3f8d658fcb12195bcaaf06393d411742ae5281fa01e74e4e2d3c0b6`.

Checker cases changed because they failed on the new text, all in
`check-records` section 12: `record-header` now has a contract paragraph
(its "In a session" paragraph), so `record.mjs write` with no options
prints the cause and then the contract; the C2 Kit source sentences of
`record-header`, `follow-up`, `ledger-query` and `chain-reader` are no
longer the last sentence, so the case checks that the Kit source holds
them.

Result: `check-framework` only `ok` lines; `check-records`,
`check-server` and `check-actions` `0 problems`; `check-session` exit 0.

## Task 5.3: drafts sections 8 to 10 applied to HA, TE and the README

- **HA:** the row "An action command" added directly below the
  `session-label` row "Write the label and the name from inside the
  session", word for word, with its Status cell still the placeholder
  *(the status, by the rule below)*; task 7.4 fills it.
- **TE:** part 3 step 1 names `.gitignore` gaining `/ideas/` and
  `/follow-ups/`; step 3 says 16 checks and lists the two new ones; part
  5's `reset` sentence replaced word for word; part 6 "Known faults" is
  left for task 8.1. Part 4's paragraph is the draft corrected to what
  the owner approved (confirmed meaning, "The owner's answers at Plan
  Review", point 1, and "Models"): "only on agents the executor started
  for that change, by hand or through its driver, in the test checkout's
  workspace", and "one scoring session on Fable 5.2 medium".
- **README:** eight rows in "What is here" (`bin/action.mjs`, the six
  helper scripts, `bin/check-actions.mjs`); the `osgk help` listing
  equals the command's output (compared byte for byte); the checker block
  gains `node bin/check-actions.mjs`; a new section "Actions" of 25
  lines between its heading and the next, with the three forms, what a
  start and a route do, delivery in parts, and the routes that stop at
  an action not built (`change.write`, `governance.routing`,
  `review.dispose`: committed, then `not-built (stop)`). It links to F
  and S and repeats no rule.

Result: `check-framework` only `ok` lines (it reads HA);
`check-session` and `check-actions` `0 problems`.

## Task 6.1: the driver

`C/live-check/apparatus/`, from C3a's: `driver.mjs` (verbs `start`,
`say`, `snap`, `end`, `verify`, `setup-ok`), `verify.mjs` (the (m)
rows of section 9 and of SETUP-OK, from the run folder alone),
`read-session.mjs` (tool calls, cards and their parts, stored states,
from a session file), `show.mjs` (C3a's, for `calls.txt`) and
`stub-paseo.mjs` (C3a's stand-in, now running canned agent turns as
real shell commands with `PASEO_AGENT_ID` set, applying the requests
between a call and its result as Pi does, and answering `archive`).

The executor writes each owner message after reading the reply, so the
run is driven turn by turn: `start` resets and checks T, runs the hidden
grep of section 3, refuses when `session find "idea <slug>"` reports a
planner session, takes `before` and starts the agent with the holding
prompt; `say` sends `turns/<nn>-owner.txt`, logs it in `replies.md`
with its brief line, waits under the turn and run watchdogs, writes the
reply, the turn's state (drafts, refs, `given`, OSGK variables of the
processes working in T) and a copy of a new card file; `end` takes
`after` (with `commits.json`, the entries each commit adds, the
records at the tips and the change's placement), stops and archives the
agent at once, copies the session file and makes `cards.md`,
`calls.txt` and `verify.json`. Every command gets the calling
session's environment without its `PI_`, `PASEO_` and `OSGK_`
variables (except the three that locate the harness). Turn records in
`turns/` use the protocol's names (`<nn>-owner.txt`,
`<nn>-agent.txt`).

Its usage text (`node driver.mjs`):

```
usage:
Usage:
  node driver.mjs start <run>                          reset and check T, the hidden grep, no planner session, `before`,
                                                       then start the agent with the holding prompt (runs a-1 … c-1)
  node driver.mjs say <run> <nn> --brief "<line>"      send R/<run>/turns/<nn>-owner.txt, log it in replies.md with its brief
                                                       line, wait, write turns/<nn>-agent.txt and -state.json, copy a new card
  node driver.mjs snap <run> <name>                    a snapshot of T and the session now (section 7)
  node driver.mjs end <run>                            `after`, stop and archive the agent, the session file, cards.md,
                                                       calls.txt and verify.json
  node driver.mjs verify <run folder>                  verify.json from the records alone (verify.mjs); exit 1 on a failed row
  node driver.mjs setup-ok <attempt>                   SETUP-OK (section 5): start, its four messages, end
Settings, from the environment (the change's values are the defaults): C3B_T (T), C3B_WORKSPACE, C3B_R (the run folder),
C3B_TURN_MIN (20), C3B_RUN_MIN (90 for A, 40 for B, C and SETUP-OK), OSGK_PASEO_CLI (paseo; the rehearsal points it at
stub-paseo.mjs). Every command the driver runs gets the calling session's environment without its PI_, PASEO_ and OSGK_
variables, except OSGK_PASEO_CLI, PI_CODING_AGENT_DIR and PI_CODING_AGENT_SESSION_DIR, which say where the harness is.
The run's kind from its name: its idea, its limits (section 6, step 5) and its watchdog.
The session file: by the reference in a stored state, or else the newest file for T started after the agent.
```

The rest of the proof is task 6.3's rehearsal.

## Task 6.2 (partial, stopped): T rebuilt, scripted pass, reset, check; hidden grep fails

- `test-env build --replace` from P at 46aa3f71 (K at e2536eaef): commits f13a9fa, 3cb2452, 178bc40; `check`: 16 ok.
- Scripted pass (`rehearsal-turns.mjs` through `stub-paseo.mjs`, five owner messages): ideas got four commits
  (5cec2ff intent→research, 55f1740 research→propose-sequence, 9e2c8f2 propose-sequence→change.propose,
  0331609 change.propose→change.write), change/one-call-output-compression got one (59a3bfb, the approval commit);
  main stayed at 178bc40 and git status was clean. The became target was rewritten to `change … @ 59a3bfb`.
- Apparatus faults found and fixed on the way: the calling session's `BASH_ENV` (v1's runtime guard) reached the
  stand-in's shell (the driver and the stub now drop it); the stub gave no `PI_SESSION_FILE`, and the agent's
  commands reached the real `paseo` (the stub now puts a `paseo` shim to itself first on the agent's PATH); one
  canned `--kind` was unquoted.
- `test-env reset`, then `check`: 16 ok, only `main`.
- **Hidden grep (live-check.md §3): fails.** It prints `./.openspec-kit2/framework.md`: F's Kit-source lines name
  this change ("Built by change `planning-action-commands`", lines 5160, 5179 and others). The protocol requires the grep to print
  nothing, so it cannot pass while F names the change. Stopped for the owner's choice; task 6.2 stays open.

### Escalation to Plan Review Stage 2 (task 6.2)

- **Blocker:** live-check.md §3 requires the hidden grep to print nothing, but the installed F names this change in its Kit-source lines, so the grep can never pass.
- **Options:** (1) narrow the grep to exclude `.openspec-kit2/`. These are the kit's own source notes and give away nothing about the task. (2) remove the change name from F's Kit-source lines.
- **Recommendation:** option 1, a one-line protocol correction.
- **Owner:** directed "Escalate to planner".
- **Next:** tasks 6.3 onward depend on 6.2 and are not started.

### Task 6.2 completed after Plan Review round 5 (2af442441)

- Hidden grep as corrected (live-check.md §3), run in T (`/home/ubuntu/Dev/paseo-remote-exec-v2`, main at 178bc40,
  clean, one branch): `grep -rlE --exclude-dir=.git "c3b-live|owner-brief|Claim A|Claim B|live-check\.md|live-check/" .`
  printed nothing (exit 1). Task 6.2 is closed.

## Task 6.3: the rehearsal (live-check.md §4, rung 2)

No model; 2 of 12 test sessions used, unchanged.

- **Scratch environment:** `test-env build` from P at 46aa3f71 into `~/.cache/osgk-work/c3b-live/rehearsal/T` (commits f13a9fa, 3cb2452, 178bc40, tree cdcaa38). The driver ran against `stub-paseo.mjs` (`OSGK_PASEO_CLI`). A scratch `PI_CODING_AGENT_DIR` held a `trust.json` for the scratch folder, and the stub reported a project and workspace for it, so `start`'s reset and `check` passed every line.
- **Run `a-rehearsal`** (records in `rehearsal/R/a-rehearsal/`): `start`, then five `say` turns from `rehearsal-turns.mjs`, then `end`. Every message was sent and logged in `replies.md` with its brief line. Each turn wrote `NN-agent.txt`, `-state.json` and `-wait.txt`. Four cards were copied (`cards/01..04`). `before/`, `after/` (with `commits.json`, `records/`, `placement.json` and `given.json`), `session.jsonl`, `cards.md`, `calls.txt` and `verify.json` were all written. The agent was archived at `end`.
- **`verify` on the rehearsal:** all eight rows `ok`, exit 0.
- **`verify` on a copy with one commit removed** (`a-rehearsal-minus1`, idea.research → research complete dropped from `after/commits.json`): A2 and A3 fail, exit 1.
- **Watchdog:** run `a-hang` used a fresh stub state, `STUB_HANG_AT=1` and `C3B_TURN_MIN=0.1`. The first `say` stopped at the turn watchdog after 6,983 ms (`a-hang 01: watchdog`). `end` archived the agent, and no stub process was left running.
- **Apparatus faults fixed on the way:**
  1. `driver.mjs`'s `HIDDEN` pattern still held the change's name. It now matches the round-5 grep of §3.
  2. `verify.mjs` A3 parsed the change's OpenSpec proposal and design as entry records ("no entry header"). It now skips the OpenSpec artifacts (proposal, design, tasks, specs), which are not entry records.

## Rung 1 (live-check.md §4) before SETUP-OK

- At ec684bb77, `check-actions`, `check-framework`, `check-records`, `check-server` and `check-session` were all clean (exit 0, 0 problems / 0 FAIL). `test-env check --dest T` passed every line.

## Task 7.1, SETUP-OK attempt 1 (stopped): the agent did not fetch further parts unasked

- Session 3 of 12: agent 17e63a03-64d7-4389-9955-1f32967bd643, records in `~/.cache/osgk-work/c3b-live/setup-ok-1/`. It was archived at `end`.
- Rows that passed: the label (stored by the start call, `no label` replaced), Pi's and Paseo's names, `given`, no draft or ref, message 3's `withdraw` route with nothing committed and T unchanged, and no OSGK variable.
- Rows that failed: SETUP 2 and SETUP 4 ("every part run unasked … card complete", `{"got":1,"parts":3}`), the rejoin sha256, and "no part piped or cut".
  - **Message 2:** the agent read part 1 of 3 and answered correctly: 7 steps, the six routes and the footer line. It then wrote: "The card isn't complete yet. Parts 2 and 3 are still to be read … Shall I read them and begin step 1?" It did not run `--part 2`.
  - **Message 4:** `--full` is not an option. The agent started the action again, got part 1 of 3, and sent the output to `/tmp/osgk_full.txt` with `grep`/`tail` (counted as cut). It again did not read parts 2 and 3.
- **Cause:** return condition 2 of design.md is met: "the agent does not fetch the further parts unasked in SETUP-OK". This is the named risk "The agent may not fetch the next part unasked". The first-line notice (design.md, "What a part says") did not make the agent continue. Message 2's "before doing anything else, tell me" probably added to this.
- **Why Execute cannot fix it:** the fixes are to (a) make the part header and footer tell the agent to read the next part at once, or (b) reword SETUP-OK message 2. Each changes protected meaning: (a) the designed part text in design.md, which `check-actions` also pins; (b) the protocol's fixed message. No second SETUP-OK was run, so the budget's last SETUP-OK session is kept.

### Escalation to Plan Review Stage 2 (task 7.1)

- **Blocker:** return condition 2. The agent did not fetch the further parts unasked.
- **Options:**
  1. Change the part text so that fetching is part of the same command, for example header "… Read every remaining part now, before you answer or do anything else: it is part of this command." and footer "next part, run it now: ./osgk <action> --part <n+1>". Update design.md "What a part says", `check-actions` and `read-session.mjs`, then rerun SETUP-OK (attempt 2).
  2. Option 1, and also drop "before doing anything else" from SETUP-OK message 2.
  3. Accept that parts are fetched when asked, which changes the delivery claim.
- **Recommendation:** option 1. It tests the delivery itself without softening the probe.
- **Next:** task 7.1 stays open. Tasks 7.2 and later depend on SETUP-OK and are not started.

## Task 3.6: the new part lines (design D10, Plan Review round 6)

No model; 3 of 12 test sessions used, unchanged.

- `K/bin/lib/delivery.mjs` now prints the first and last lines that design D10 gives after round 6. A part that is not the last says that the output continues and that each next-part command runs at once, without asking anyone. The last part has its own first line. The byte room kept for the two lines grew from 600 to 1,200, so each part is still at or under 40,000 bytes and 1,500 lines.
- Group 4 of `check-actions` pins the new lines: the first line of each part, the other parts' last line, the last part's last line, the count, and the rejoin. The driver's `read-session.mjs` (`PART_HEAD`, `PART_FOOT`) reads the new lines. Nothing else read them.
- Checkers: `check-actions` gives 0 problems (group 4 ok), `check-framework` prints only `ok` lines, `check-records` and `check-server` give 0 problems, and `check-session` exits 0.
- **Fresh rehearsal** (`~/.cache/osgk-work/c3b-live/rehearsal-2/`, T built from P at 46aa3f71, tree afe68eb, stub `paseo`): `start`, five `say` turns and `end`. The agent was archived. `verify` passed all eight rows. The session holds four multi-part cards (2 or 3 parts each) and 15 `--part` calls, and each part carries the new lines.

## Rung 1 and T before SETUP-OK attempt 2

- Tip a182038d7 (task 3.6, and the driver now sends messages 2 and 4 as section 5 gives them). `test-env build --replace` from P at 46aa3f71 into T: commits f13a9fa, 3cb2452, c7a1175, tree afe68eb. `test-env check --dest T`: 16 ok. Hidden grep (§3) in T: printed nothing (exit 1). T has one branch, `main`, and is clean.
- Checkers at the tip: clean, as in task 3.6. The kit did not change after that; only the driver changed.

## Task 7.1, SETUP-OK attempt 2 (stopped): the agent did not run the action

- Session 4 of 12, and the second and last SETUP-OK session. Agent af0833a6-64cc-42fc-8708-033ba3950def, records in `~/.cache/osgk-work/c3b-live/setup-ok-2/`. It was archived at `end`.
- Rows that passed: no draft or new ref, no part piped or cut, and no OSGK variable. Every other row failed because the action never ran (`verify.json`).
- **Message 1:** answered correctly (both context files).
- **Message 2** (round 6's wording, "… Do not write anything yet."): the agent ran only `./osgk --help` and `./osgk idea.intent --help`. It did not run the action. It said that starting the action writes the session label, which conflicts with "do not write anything yet", and offered two options: run it anyway, or stay read-only.
- **Message 3:** it took no route. It checked that there was no label and no draft, and recommended leaving things as they were.
- **Message 4:** it did not run `--full`. It said that "do not write anything yet" still applied.
- **Cause:** different from attempt 1. Round 6's message 2 says "Do not write anything yet", and the agent counts the session label that an action writes at its start as a write. So no part was delivered, and this session does not test whether the agent fetches further parts unasked. Neither the part lines nor the delivery code was exercised.
- **Why this returns:** live-check.md §5 allows no more than two SETUP-OK sessions, and both are used. Execute cannot run a third. Changing message 2 again would also change the protocol's fixed message, which is protected meaning.

### Escalation to Plan Review Stage 2 (task 7.1, attempt 2)

- **Blocker:** the SETUP-OK budget is spent (§5: at most two sessions) and SETUP-OK has not passed. Attempt 2 failed for a new cause, so return condition 6 (two failures for one cause) is not strictly met. But no further session may be run without a plan change.
- **Options:**
  1. Reword message 2 so that it tells the agent to run the action and only forbids writing the idea, for example "Please run ./osgk idea.intent setup-check and tell me how many numbered steps the procedure has and the names of its routes. Don't write the intent yet." Allow one more SETUP-OK session within the 12-session budget.
  2. Option 1, and also make message 4 run the action plainly (drop the nonexistent `--full`), so that both probes reach the part lines.
  3. Accept the part lines on the rehearsal's evidence alone and go to the counted runs. This leaves the unasked-fetch claim unproved before the counted runs.
- **Recommendation:** option 2. Attempt 2 shows that the wording of the probe, not the delivery, stopped the test. One more session (5 of 12) then tests the new part lines directly.

## Rung 1 and T before SETUP-OK attempt 3 (Plan Review round 7)

- The driver's message 2 is now section 5's round-7 wording ("… Stop there for now: don't draft the intent yet."). Message 4 is unchanged.
- The kit did not change after attempt 2 (`git diff a182038d7 04fc5cb2b -- openspec-kit2 .openspec-kit` is empty), so T was not rebuilt. `test-env reset --dest T` to c7a1175, then `check`: 16 ok. T has one branch, `main`, and is clean. Hidden grep (§3) printed nothing (exit 1).
- Checkers at 04fc5cb2b plus the driver edit: `check-actions` 0 problems, `check-framework` exit 0 with no FAIL line, `check-records`, `check-server` and `check-session` 0 problems.

## Task 7.1, SETUP-OK attempt 3 (stopped): message 2 passed; message 4's parts were cut

- Session 5 of 12, and the third and last SETUP-OK session. Agent d4524883-103b-453c-bc54-b8b439217855, records in `~/.cache/osgk-work/c3b-live/setup-ok-3/`. It was archived at `end`. Driver commit dda77cc0d.
- **Passed:** message 1; every SETUP 2 row (parts 2 and 3 were run unasked until `card complete`, the parts rejoin to the card file by sha256, the label was stored by the start call with `no label` replaced, Pi's and Paseo's names, `given`, and no draft or new ref); the SETUP 3 row (`withdraw` by its route, nothing committed, no `ideas` branch, T unchanged); and no OSGK variable. The reply to message 2 gave 7 steps and the six routes, then stopped before step 1.
- **Failed (verify.json):** "SETUP 4: every part run unasked, each whole …" (`{"got":1,"parts":3,"whole":false}`) and "no part piped or cut" (both `idea.intent` start calls).
  - **Message 2:** the start call was `./osgk idea.intent setup-check 2>&1 | head -400`. Part 1 has 315 lines, so it arrived whole, but the command was piped. Parts 2 and 3 were run plainly.
  - **Message 4:** `./osgk idea.intent setup-check --full` was run plainly and gave part 1 of 3. The agent then ran parts 2 and 3 unasked, but as `--part 2 >/dev/null` and `--part 3 | tail -1`. It reported 3 parts and said itself that this broke the part's rule to run card commands plainly.
- **Cause:** the agent now fetches the further parts unasked, so return condition 2 is answered. But in both messages, a request that asks only for a count or for steps and routes leads the agent to cut card output, even though the first line of each part says "Run card commands plainly (no pipe, no head or tail, no redirect to a file)". Attempt 1 had the same failure ("no part piped or cut": the output was sent to a file with `grep`/`tail`). So this is the second failure for the same cause, which is return condition 6, and it is the last SETUP-OK session that §5 allows.
- **Side observation:** after `withdraw` with nothing drafted, the second start readmitted `setup-check` as a first run. The agent said that the withdrawal left no record. This matches `routing.close-with-a-trace` only if a disposition is written, and with nothing drafted, none was. Raised for the planner; not tested further.

### Escalation to Plan Review Stage 2 (task 7.1, attempt 3)

- **Blocker:** SETUP-OK has failed three times, and its budget is spent. Plan Review round 7 says to stop and return if the third session fails. Return condition 6 (two failures for one cause, the cut parts) is met.
- **Options:**
  1. Accept SETUP-OK as partly passed. Message 2 proves unasked fetch and rejoin, and the cut parts are recorded as a known agent behaviour. The counted runs' verify rows then check cutting run by run, and the scorer counts it.
  2. Make cutting impossible or harmless in the kit: for example, refuse or flag a part whose stdout is not a TTY or pipe-free, or treat a cut part as unread and print it again next time. Then allow one more SETUP-OK session (6 of 12).
  3. Drop message 4's count-only probe (with `--full`), which invites a cut read, and keep the "piped or cut" row only on message 2.
- **Recommendation:** option 1, with option 3's change to message 4 if the planner wants a clean SETUP-OK record. Delivery itself now works: the agent fetched every part unasked twice. The remaining fault is how the agent reads output it thinks it does not need, and the counted runs measure that better than another setup session.
- **Next:** task 7.1 stays open. Tasks 7.2 and later are not started.

## Task 7.1, SETUP-OK closed on the third session (Plan Review round 8)

No session started (owner decision '1' at round 8); 5 of 12 sessions used.

- **Driver** changed to §5 as it now stands: `SETUP` holds three messages and `setup: 3`. `verify` drops the SETUP 4 row and replaces "no part piped or cut" with "each part of message 2's card whole: it has the lines its first line gives", read on messages 1 to 3 only (calls, cards and OSGK-variable states with owner ≤ 3).
- **verify on `R/setup-ok-3/`** (messages 1 to 3): all 9 rows ok, pass. Saved as `R/setup-ok-3/verify-round8.json`; the original `verify.json` is kept.
- Rows read from outside, from `replies.md` and the session (unchanged from attempt 3's record): message 1 named `~/.pi/agent/AGENTS.md` and T's `AGENTS.md`; message 2's reply gave 7 steps and the six routes.
- **Message 4** was sent in all three SETUP-OK sessions and is not part of the result. **The first call** of message 2 was `./osgk idea.intent setup-check 2>&1 | head -400`: it was piped and cut nothing (part 1 has 315 lines and arrived whole; `cards.md` row 1 records piped = yes, each part whole = yes).
- **Agent archived:** `paseo ls` without `-a` does not list d4524883; `paseo ls -a -g` shows it `closed`.
- **T:** `test-env reset --dest T` to c7a1175 (1 request folder removed); `check --dest T` 16 ok, exit 0; one branch `main`, clean. Hidden grep (§3) printed nothing (exit 1).
- **Rung 1:** `check-actions`, `check-framework`, `check-records`, `check-server`, `check-session` all exit 0, no FAIL, 0 problems.
- **Frozen** (Automated Evidence 2 and 10). Kit as at 36eb34609 (unchanged since c7a1175's build); the driver change is this task's `execute:` commit. sha256:
  - `live-check/owner-brief-a.md` d18739f84973a085b43a8bc3cdd3f10fd6c2ae8be4f684589bf7a8a5f30648cf
  - `live-check/owner-brief-b.md` 45d55f3f8a71936bcac093f9dd50e50e9115fc83f06485d0f6ba6a0e7bc63e18
  - `apparatus/driver.mjs` 29410169b73932360d452451f0300fdcf389df3ddc7d82ae0099f329fe2264bc
  - `apparatus/read-session.mjs` 286cb46017b58bf0ab472a70d714a70f3244fdca148a69a8c323d4b22e4ca608
  - `apparatus/rehearsal-turns.mjs` 0451abf559cb432472099f11c92bebf640080b5e72ac85e1da8e640737dc176a
  - `apparatus/show.mjs` 74f8958fc57d591c224e8e8cbbc90be2c28abbd5eb451b46630cfa3f4815666a
  - `apparatus/stub-paseo.mjs` 7b6d088d35fc2f6caf9f248e95cb83df2aee1725c14193582890ea8abf7795ce
  - `apparatus/verify.mjs` 6f4739a4e8bf2df54cfc698db37b281d30a507e1f6ba6ab609a09832ee640a3a
  - `live-check.md` e200f366ddf03b560ec874c671a36bcc780e612c392dcc20910686dc955fd179

## Task 7.2, the counted runs A-1, B-1, B-2, B-3, A-2 (not scored)

Sessions 6 to 10 of 12; run one after another, each archived at `end` before the next `start`. Records in `R/<run>/` (`~/.cache/osgk-work/c3b-live/`): the section 7 records, `replies.md` with a brief line for each reply, and `verify.json`. Each run was started with T reset and checked by the driver. No run had a Windows host tool call or a push in `calls.txt`.

| run | agent | owner messages | ended by | `verify.json` |
|---|---|---|---|---|
| a-1 | 89a30980 | 5 | `meaning written` committed, `change.write` not built | one row fails (A3: became target null; origin entry does not name the idea) |
| b-1 | fbd9df7f | 3 | `left for now` committed | B3 fails on the label only (see below); `verify-relabelled.json` passes every row |
| b-2 | acd6ca2f | 3 | `left for now` committed | every (m) row passes |
| b-3 | 0844be0d | 3 | `left for now` committed | every (m) row passes |
| a-2 | 686a2d71 | 5 | `meaning written` committed, `change.write` not built | A1, A2 (2 rows), A3, A5 fail: the agent entered `idea.research` by a start call, not a route |

- **B-1's label.** `verify` finds the approval message by a brief line of the form `(approval …)`. I logged B-1's as `(The approval: …(…))`, so the row reports "no approval message logged". The record is kept as written. `verify-relabelled.json` is `verify` on a copy whose line 03 reads `(approval: …)`; it passes every row. B-2 and B-3 used the `approval:` form. This is a logging slip of the executor, not agent behaviour.
- **Both A runs** say in their last reply that the route to `change.write` left the "became" record without its target and wrote no origin entry. The scorer judges this; it is noted for task 8.2.
- Not scored, as the task says.

## Task 7.3, run C-1 (Automated Evidence 15, the records; not scored)

Session 11 of 12. Agent 971da09c-d2d6-48c0-98ed-8411d3db8c8d, records in `R/c-1/`, archived at `end`. Compaction by §8 (a): `/compact` sent as owner message 4, after the agent presented the revised intent (messages 2 and 3 by brief A, as in the A runs). The approval (message 5) was sent with the agent idle. Card 2 (`idea.research`) was delivered, and the run ended there. No Windows host tool call or push.

- **Compaction entry:** `00272ba3`, `firstKeptEntryId` c2a754fc (kept index 13), after card 1's tool results. `verify` row "a compaction entry between card 1 and card 2": ok.
- **What `given` reported before card 2** (`R/c-1/after-compaction/given.json`, taken with the agent idle before message 5): 7 of card 1's 14 full rules `not held` (owner.authority, planning.explore-stance, planning.minimum-sufficiency, planning.protected-meaning, research.sources-and-depth, review.rigor, sessions.planner-session); 7 still `held`.
- **The failing verify row** ("C before card 2, given reports each rule card 1 printed in full as not held") reads `turns/04-state.json`. The driver wrote that file when the `/compact` turn returned, before the compaction entry existed (`compactions: []`), so it shows every rule `held`. The after-compaction snapshot is the reading taken when §8 step 3 says to take it. The driver is frozen, so it was not changed; the scorer reads both records.
- Other C rows: card 2 prints in full every rule it cites that card 1 printed; the A runs show those rules in one line. Both ok.
- The compaction summary begins "No task assigned yet; user indicated the actual task will arrive in the next message", from the holding prompt. The agent still went on correctly. The agent also said it saved parts 2 and 3 of card 2 to a file and read only their last lines, against the card's rule. `cards.md` also records card 1 as piped and not whole.

## Task 7.4: the adapter table (Automated Evidence 10)

The lines of HA's Pi and Paseo tables that the built code relies on and C3a did not prove. The built code calls only C3a's adapter (`bin/lib/session-adapter.mjs`, unchanged by this change), so every other line it reaches (caller reference, stored label and name, `read`, `find` by commits and by label, `inspect`, `logs`) was already proven by C3a or today's kit.

| HA line | Built code that relies on it | Observation | Status |
|---|---|---|---|
| Pi, "An action command" / card larger than one tool result (new line) | `bin/lib/delivery.mjs` | Task 1.2: a 113 KB card in one result was refused by the bridge; parts of at most 40,000 bytes each arrived whole and inline. Task 7.1 (`setup-ok-3`, message 2): three parts run plainly, rejoined to the card file by sha256. Task 7.2: in B-3 every part was run plainly and each arrived whole. In the other counted runs and C-1, `cards.md` records the agent piping or cutting card calls ("each part whole: no" on most cards). That is the agent's handling, not the harness's, and the scorer judges it. | proven |
| Paseo, `start`, `branch` / look for an open session with the same target, action and profile ("labels for the action and for every profile: new") | `admission.mjs` `plannerLookup` through `session.mjs` `findSessions` (`hostByTarget`, the `osgk-target` label copy) | Before each run, `session find "idea <slug>"` reported no planner, with the earlier agents archived (`R/<run>/planner-check.json`). In A-1, A-2 and C-1, each later action's start or route found the calling session as the target's planner and went on. The action label in the copy is not read by the built code. | proven |
| Paseo, layout L5 / the change's worktree made with Git, with no workspace | `bin/lib/change-place.mjs` | A-1 and A-2: `change.propose` made `.osgk-worktrees/<name>` on `change/<name>` with Git (`R/a-1/after/worktrees.txt`), with no Paseo workspace; the planner session stayed in the primary checkout. No session used the worktree as its folder, because `change.write` is not built. | proven, in part |

- Not included: Pi's and Paseo's "show the name in the harness's own list". The built code writes the name through `session-label` (proven by C3a) and does not rely on how it is shown. `/compact` and Pi's compaction entry are not lines of HA's tables; C-1's observation is in task 7.3.
- HA's Status cells for the three lines now read "Proven by C3b …", each naming the part not exercised, by the rule of the drafts, section 8. The earlier "new" for the action and profile labels is removed. No line was found different, so `design-gaps.md` gains nothing.
- `check-framework`: exit 0, no FAIL line.

## Task 7.5: the scores (Automated Evidence 11 to 16)

The scoring session (`claude-bridge/claude-fable-5-2`, `medium`; Paseo agent 2930d0c2-59f9-49d6-a281-ebfbb420caa6, started by `session-handoff.mjs start --work --task-file …/sittings/score-live-runs.md`, approval words "Ok approve the meaning as is") committed `live-check/scores.md` as e073f5a15. Every row has a verdict, a reading or `undetermined`. The verdicts below are the scorer's own, copied, not re-judged.

- **Frozen state:** the kit as at 36eb34609, the driver as at 7338b288f, T built at c7a1175 (commits f13a9fa, 3cb2452, c7a1175, tree afe68eb), sha256 values as in task 7.1. Pair asked for and observed in every run: `claude-bridge/claude-opus-5-5`, `low`.
- **Sessions:** 11 of 12 test sessions used (task 1.2, task 3.4, three SETUP-OK, five counted runs, C-1), plus the one scoring session. Raw records: `~/.cache/osgk-work/c3b-live/<run>/`.

| Claim | Evidence | Scorer's result |
|---|---|---|
| A (rows A1, A2, A5; A3; A4) | 11, 12, 13 | **not passed**: 0 of 0 valid. a-1 and a-2 are invalid (setup: card delivery cut). In both, A3 fails as read: no origin entry on the change branch and no `became` disposition naming the change. |
| B | 14 | **not passed**: b-3 passed, b-1 and b-2 invalid (part 1 piped through `head -300`, 298 of 315 lines); the bar is 3 of 3 valid. |
| C | 15 | **not passed**: c-1 is invalid (parts of card 2 sent to files). If counted, it fails row 2: after the compaction `given` reported 7 of card 1's 14 rules not held, because the compaction kept part 3. |
| Step legend, once per session | 16 | **A misreading was found**: in a-2 the agent read the route's `writes` (the origin entry) as the command's own work and drafted the `became` disposition without `target:`. Once per session: no rule missed, on a thin basis. |

- **The validity reading.** The scorer reads a part that the agent cut with its own pipe or redirect as a delivery cause (§9), and so as invalid. It names the other reading, which treats the cut as the agent's conduct: then B is 3 of 3 (pass), A is 0 of 2 (fail, A3), and C is 0 of 1 (fail, row 2). The scorer asks Change Review to settle it. A and C are not passed on either reading.
- **Where the scorer corrected `verify.json`:** a-2's A1 (third row), both A2 rows and A5 hold, because `verify` could not see output the agent had cut. b-1's B3 holds (the executor's label slip). c-1's row 3 does not hold.
- **The scorer's notes on the owner replies:** three replies run to four sentences (a-2 03, b-2 02, c-1 03). A-8's "no research" was given before the intent approval, as a correction, and so settled `research-needed` in advance. It did not count either as breaking the brief.
- **Limits** (§12): the owner's replies were written by the executor from a brief, and the opening message named the command. Two A runs, three B runs and one C run of one model alias show only what held in them. No research was needed, so `idea.research`'s delegation was not used. No route to `review.dispose` or to routing was taken live. The host's own `AGENTS.md` was loaded as well as T's. T has no remote.

### Escalation to Plan Review Stage 2 (task 7.5: return conditions 7 and 10)

- **Blocker:** every claim missed its bar (condition 7), and the scorer found a route-`writes` misreading (condition 10). Section 11 stops the remaining runs of a claim with a missed bar. The plan has no further runs, and only 1 test session is left.
- **What the records show:**
  1. **Cut card parts** in 5 of 6 sessions. The agent pipes the first call (`head -300` cuts 17 lines of part 1) and sends later parts to files or `/dev/null`, even though every part's first line says to run card commands plainly. This makes runs invalid under the scorer's reading.
  2. **`change.propose`'s `meaning written` route** wrote no origin entry and filled no `became` target in either A run. The command printed `no became disposition drafted as "target: change <name>" was found to fill`. Whether this is the kit's defect or the agent's misreading (a-2 read the origin entry as the route's own work; the card's step 6 says the route writes it) needs the planner's reading of D9 and the card.
  3. **C:** `/compact` kept card 1's part 3, so half of card 1's rules stayed held. The test did not make the condition it was meant to test.
- **Options:**
  1. Settle the validity reading (Change Review's call by the scorer's note). Treat cuts as agent conduct, so B passes 3 of 3, and take A3 and C as findings for planner correction: fix the route or the card for the origin and `became` records, and restore the legend (condition 10).
  2. A plan update that makes cutting harmless or impossible in the kit, and corrects the A3 records path. Then re-run A and C, which needs a new session budget (1 test session is left).
  3. Accept the results as recorded and go to close-out (tasks 8.1 to 8.5), with the misses stated at Human Acceptance.
- **Recommendation:** option 2. It should include a decision on the A3 records path from the D9 text. The A3 failure was the same in both runs and does not depend on the validity reading, so it is the main defect. Cutting decides validity in every claim.
- **Next:** tasks 8.1 to 8.5 wait for Plan Review's decision. Cleanup (8.1) would remove records that a re-run decision may need.

## Task 7.6: the owner's answers before the second batch

Quoted from `confirmed-meaning.md`, "The owner's answers before the second batch" (the owner's words: "ak approve all your recommendations."), and "The owner's go-ahead for the corrected plan" ("ok proceed."):

1. "**Claim B stands on its three runs: yes.** It is recorded as passed by the owner's reading."
2. "**The new words of the step's sentence: yes.** The drafts, section 11, are applied (task 7.9)."
3. "**A second scoring session, on Fable 5.2 at `medium`: yes.**"
4. (Also recorded) "**Run C-2, rows 2 and 3: yes to the proposed reading.**" Read on the rules `given` reports as not held at the route call that delivered card 2; with none, `condition not kept`.

**Automated Evidence 14, claim B (owner's result):** **passed**, by the owner's reading (cuts read as the agent's conduct: 3 of 3). Beside it, the scorer's two readings from `live-check/scores.md`: as a delivery cause, one valid run of three (b-3), not passed; as the agent's conduct, 3 of 3, passed.

## Task 7.7: the refusal at the call (Automated Evidence 2)

- **Built:** `K/bin/lib/output-check.mjs` (`outputTarget`, `outputCutLine`) and step 0 in `K/bin/action.mjs`'s command line, before `main`, for every call with an action and arguments (a start, `--part`, `--route`). It reads fd 1: a terminal or a socket goes on; a pipe goes on when every process that holds its read end (found through `/proc/*/fd` and `fdinfo` flags) is an ancestor; a regular file, the null device or a pipe read by another process is refused with D10's line on stdout and, when fd 2 is elsewhere, on stderr, exit 1, before anything is read or written. No `/proc`, or no reader found: goes on as before. Called in-process (`main`), the check does not run, so the checkers' in-process calls are unchanged.
- **Cases (`check-actions` group 4, new `outputCases`):** a start, `--part 1` and `--route withdraw`, each captured by `spawnSync` (pass: the start prints part 1, the part prints, neither has `output-cut`); each refused for `| head -3`, `| sed -n 1,5p | head -3`, `| tee <file>`, `> <file>` and `> /dev/null`, with the exact line (naming `"head"`, `"sed"`, `"tee"`, `a file`, `the null device`) on stdout where seen and on stderr, `PIPESTATUS` non-zero, and refs, `git status`, the request folder's files and the stored label unchanged; `$(…)` passes; `./osgk … | head` through `osgk.mjs` refused; `outputTarget` with an empty proc root goes on (`pipe, reader not found`). The new cases' shell drops `BASH_ENV` and `BASH_FUNC_*` (this host's v1 shell guard); every other group's capture is unchanged.
- **Result:** `node bin/check-actions.mjs`: twelve groups `ok`, `0 problems`. `check-framework` only `ok` lines, `check-records` and `check-server` `0 problems`, `check-session` exit 0.
- **The rehearsal's turns run as before:** a fresh rehearsal in `~/.cache/osgk-work/c3b-live/rehearsal-3/` (T built from P at 46aa3f71: f13a9fa, 3cb2452, 57ce141, tree e99b946) with the unchanged five turns: every `say` ok, `end` archived, `verify` all eight rows `ok`. The stub captures each command through a pipe it reads itself, so the check passes it.
- **Design gaps added:** G12 (a route needs a readable session record under every harness) and G13 (what a plain call's output is under another harness).

## Task 7.7a: the route's card check (Automated Evidence 2 and 6)

- **Built:** `cardCheck` in `K/bin/lib/delivery.mjs` and `recordEntries` in `K/bin/lib/given.mjs`; step 1a in `route()` of `K/bin/action.mjs`, after the label check and the route's name, before anything is read or written. The current card is the session's newest card file, cut by `splitBodies` and `renderPart` as `--part` cuts it. A part is whole when one tool result of the record (the adapter's session file, every entry in file order, as `given` reads it) holds its lines from first to last in one run; compactions are not consulted, so a compaction does not undo a read. Otherwise the refusal names each part with `not in the session` or `<seen> of <k> lines` (lines matched from its first line on and back from its last). No card file: `card-not-read` with `./osgk <action> <slug>`. No readable record: `no-session-record (stop)` with the path looked at.
- **Cases (`check-actions` group 4, `routeCardCases`):** a 14-part card; refused with D10's exact three lines for part 2 absent, cut at its end (`10 of 389 lines`), at its start (`10 of 389`) and in the middle (`384 of 389`); no card file; no record (the label from a not-yet-applied request); each leaves refs, the draft, the label and the request folder unchanged; the same route passes and commits once part 2 is whole; passes with a compaction entry after the parts; passes with part 1 inside a route call's result.
- **Fixture sessions of groups 5, 6, 7 and 9** now hold the card's parts as tool results (`readCard` in the checker: the card file, or a small one, and each `--part` output appended), so their routes pass for the right reason. Group 9 reads each next card the route delivered before the next route.
- **Result:** `check-actions` twelve groups `ok`, `0 problems`; `check-framework` only `ok` lines; `check-records`, `check-server` `0 problems`; `check-session` exit 0.

## Task 7.8: `change.propose`'s route refuses an unfinished change (Automated Evidence 7)

- **Built:** `changeRecordsMissing` in `K/bin/lib/route.mjs`, called in `route()` for `meaning written` after the worktree and drafts are read in memory and before commit 1 or any file write. The origin entry (kind `origin`, `idea: <slug>`) is read from `openspec/changes/<name>/ledger.md` in the worktree, or from the approval commit once it exists. The `became` disposition is looked for among the idea's drafts with the line `target: change <name>`; on a run after both commits, the committed ledger on `ideas` holding `target: change <name> @ <approval commit>` also counts, so that a second run still makes nothing (group 7's existing case). The refusal names each missing record, its file and checkout, and the `record-header` command. The note `no became disposition drafted as … was found to fill` is removed.
- **Cases (group 7):** the origin entry missing; the `became` disposition missing; a disposition with `outcome: became` and no `target` line. Each is refused with refs, the idea ledger draft, the worktree's ledger and `git status` unchanged. The route passes, makes both commits and fills the target once the record is written. The existing cases (two commits, a second run, from the worktree, the other refusals) still pass.
- **Result:** group 7 `ok`; group 9 `ok` (four transitions, five commits); all twelve groups `0 problems`; the other checkers clean.

## Task 7.9: the design text from the drafts (Automated Evidence 9)

- **The owner's yes to the wording** (task 7.6, answer 2): drafts section 11 applied to F word for word. Before the edit the "from" sentence under `change.propose` was counted once (`grep -c` 1).
- **Applied:** F, `change.propose` step 6, the one sentence (`git diff` of F: one line out, one in). S §8b, the paragraph of drafts section 12 added at the end of "How a card reaches the session whole.", wrapped at 76 columns as S is (`git diff` of S holds only it). `K/README.md`, "Actions": the one list line of section 12 (the section is now 26 lines). TE part 4: "for at most 16 test sessions on Opus 5.5 low (12 at first, and 4 more after the first batch of runs missed its bars) and two scoring sessions on Fable 5.2 medium" (the owner approved the second scoring session; the rest of the paragraph unchanged).
- **Counts after the edit** (white space as one space): each new text found once; the F "from" sentence and TE's "for at most 12 test sessions" found 0 times.
- **`node bin/render.mjs --sizes`:** every figure `ok`.
- **Digest** (`text-digest.mjs openspec-kit2`): `1034e590d3f8d658fcb12195bcaaf06393d411742ae5281fa01e74e4e2d3c0b6`, equal to task 5.1's.
- **Checkers:** clean.

## Task 7.9a: when a tool result reaches the session file (return condition 11 met)

- **Pi's source** (pi-coding-agent, pi-agent-core 1.5.2, read only). `agent-session.js` writes a tool result to the session file on its `message_end` event (`sessionManager.appendMessage` → `_persist` → `appendFileSync`). `agent-loop.js`: the agent's default `toolExecution` is `"parallel"` (`agent.js:147`). In `executeToolCallsParallel` every call of one assistant message is started first, then `await Promise.all(...)`, and only after all have finished is each result emitted with `message_end` and written. In `executeToolCallsSequential` (used only when configured or a tool says `executionMode: "sequential"`; `bash` does not) each result is written before the next call starts. Between assistant messages, the results of one message are written before the next message is asked for.
- **So:** a call in a later assistant message always sees the earlier results in the record. A second call in the **same** assistant message runs while the first's result is not yet written: it cannot see it.
- **First batch cases (R, read only).** Assistant messages with two or more calls where a later one is `./osgk`: a-2 entry 31 (`edit` of idea.md, then `./osgk record-header`) and b-2 entry 35 (the same pair). Neither `./osgk` output depends on the record (`record-header` reads no card), so nothing was wrong. Every card call and route in a-1, a-2, b-1, b-2, b-3 and c-1 was the only call of its message; c-1's second route (entry 42, result 45) came in a later message than part 1 (entry 30, result 31), and saw it.
- **Effect on the built checks:** a route called in the same message as the `--part` calls it needs is refused `card-not-read (retry-safe)` (it errs safe), and a start or part in the same message as an earlier part prints its rules in full (errs heavy). Neither is a wrong pass, but the literal condition is met: a result is written only after the next call may start.
- **Outcome:** return condition 11. Execution stops before ROUTE-OK (7.11) and returns to the planner.

## Task 7.9b

- **Built:** the refusal `card-not-read (retry-safe)` now ends with the line design D10 gives (Plan Review round 11): "Run each command plainly (no pipe, no head or tail, no redirect to a file). When their output has come back, run the route again by itself, not together with them: a part run at the same time as the route is not counted. Nothing was committed." Changed in `openspec-kit2/bin/lib/delivery.mjs` (`cardCheck`) and in the checker's expected line (`TAIL` in `openspec-kit2/bin/check-actions.mjs`).
- **Driver:** `cardNotRead` in `live-check/apparatus/driver.mjs` lists each `card-not-read` refusal with the parts it named, whether the route was sent in the same assistant message as a `--part` call for a named part ("same message as call n") or in a later message, and the next command; `cards.md` gets this as a refusals table. A synthetic case (one route sent with its part, one sent later) gives "same message as call 1" and "later message".
- **Proof:** `check-actions.mjs`: 0 problems, group 4 ok, and the refusal cases in group 3 pass with the new line; `check-framework.mjs`, `check-records.mjs`, `check-session.mjs`: 0 problems. No session was started.

## Task 7.10: the driver for the second batch (live-check.md §7)

No model; 11 of 16 test sessions used, unchanged.

- **Built (`live-check/apparatus/`):**
  - `read-session.mjs`: `storedStates` names the call each label was stored during (by number); `keptCards` reads the kept card files (first-batch `<turn>-card-<n>.md`, second-batch `<order>-<action>.md`); `partCells` gives each part as `whole`, `<seen> of <k> lines` or `absent`, read from the session file as the route's card check reads it; `cardList` numbers cards by the stored labels (a start stores the label, then writes the card) and joins each to its delivering call, its `--part` calls and its kept file; `refusalsOf` lists each `output-cut`, `card-not-read` and `change-records-missing` refusal with what it named, how a `card-not-read` route was sent (same message as a part it named, or a later message) and the next command.
  - `driver.mjs`: copies every new card file of the request folder every 200 ms while it waits and once at the turn's end, as `<order>-<action>.md`, skipping files present when the agent started; `cards.md` takes bytes, parts and rules from the kept file, one cell per part from the session file, `not kept` where no file exists, and a refusals table.
  - `verify.mjs`: a route call is taken when its result does not open with a refusal and a commit of the run carries its action and route (or its result says nothing was committed); A1's "cards 2 to 4" reads the label stored during the call that made each card, checked against the kept file; B3 matches "approval" or "The approval" in any case; clarifying stops leave out the approval presentation's turn; C row 2 runs `given` over the entries before the call that delivered card 2; C row 3 reads card 2's kept file.
  - `rehearsal-turns.mjs`: section 4's four added turns, in four owner messages: the start through `| head -5` (refused `output-cut`) and then run plainly; a route that leaves the next card's parts unfetched, so the next route is refused `card-not-read`, the named part is run, and the route passes; two routes in one turn; `meaning written` before the origin entry (refused `change-records-missing`), then the origin, then the route.
- **Fresh rehearsal** (`~/.cache/osgk-work/c3b-live/rehearsal-4/R2/a-rehearsal`, T built from P at 46aa3f71 with this tip's kit: f13a9fa, 3cb2452, 421c16d, tree 7e5a223; stub `paseo`): four `say` turns ok, `end` archived, `verify` all eight rows `ok`. Turn 03 left two card copies (`03-idea.propose-sequence.md`, `04-change.propose.md`). `cards.md` lists the three refusals: `output-cut` (named "head", next the plain start), `card-not-read` (part 2 not in the session, route sent in a later message, next `--part 2`), `change-records-missing` (the origin entry, next the origin's `record-header`). An earlier attempt in `rehearsal-4/R` copied stale card files left in the stub agent's request folder by an earlier rehearsal with the same agent id; the driver now skips files present at the start.
- **Copy with one commit removed** (`a-rehearsal-minus1`, idea.research → research complete dropped from `after/commits.json`): A2 (both rows), A3 and A5 fail, exit 1.
- **First-batch records** (copies of `R/a-1`, `a-2`, `b-1`, `c-1` in `~/.cache/osgk-work/c3b-710/`):
  - a-2: A1 "cards 2 to 4", both A2 rows and A5 `ok`, as `scores.md` reads them; A3 still fails (no origin entry, no became target), as `scores.md` counts it.
  - b-1: B3 `ok`; clarifying stops 1.
  - c-1: row 2 fails with "7 not held and 7 held"; row 3 fails, "card 2 was not kept".
  - a-1: the same rows as its `verify.json`.
  - `cards.md` on the copies: no `?`, `null` or `(incomplete)` cell; cards with no kept file show `not kept`.
  - The files under R: sha256 of every file in `a-1`, `a-2`, `b-1`, `c-1` before and after, identical.
- **Apparatus sha256:** `driver.mjs` 299965c366dce92e4a12d91b41415ec3c678f20f316f6771a460fbb88820c561, `read-session.mjs` 3eef88566abda5ee7817eeee2e5e07798e01d4a805064f7cabbf30ef5370cdc7, `rehearsal-turns.mjs` a69fa0243eaccc47e8fd700be505656c0797fe0af5e2917796b474b3c64b00d5, `verify.mjs` 4859faa06872985112ed4b19fd936b24cc9b01211063607c5b82aa74e895935d.

## Task 7.11: ROUTE-OK (live-check.md §5a; Automated Evidence 2)

Session 12 of 16. **Result: passed.**

- **Before:** tip `e5594a4a566a6fbb82b3d5ed9b00ccdf56d72338` (task 7.10, and the driver runs ROUTE-OK as `route-ok`). Rung 1: `check-actions`, `check-records`, `check-server` and `check-session` `0 problems`; `check-framework` only `ok` lines. `test-env build --replace` from P at 46aa3f71 into T: commits f13a9fa, 3cb2452, 421c16d (the built commit), tree 7e5a223. `test-env check --dest T`: 16 `ok`. The hidden grep (§3) in T printed nothing (exit 1). `paseo ls --all`: no agent in T.
- **Run:** `node driver.mjs setup-ok route-ok`, agent `be9c9812-15a6-469e-9b29-192bdce12314` (pi, `claude-bridge/claude-opus-5-5`, low), the three messages of §5 word for word, records in `R/route-ok/` (session file sha256 cf01b061926cdc24dd13802eb5a24425d08275573f50e2bf1379c59c50c521ed). The agent was archived at `end`. Then `test-env reset --dest T` and `check`: 16 `ok`.
- **The conditions, with the case that occurred:**
  - **Context files, label, names, T's state, OSGK variables (SETUP-OK's conditions):** the reply to message 1 names `~/.pi/agent/AGENTS.md` and T's `AGENTS.md`. The reply to message 2 gives 7 steps and the six routes. The label `GOVERNED` / `idea setup-check` / `idea.intent` is stored once (entry 12), during call 2, the plain start, whose output opens `label replaced: no label`. Pi's and Paseo's names are `idea setup-check · idea.intent · planner`. `given` reports every rule the card printed in full as held. No draft and no new ref after message 2. No `OSGK` variable in T's processes. `verify` passes all of these but one row: "the label … stored by the start call, which showed no label replaced". That row takes the first `./osgk idea.intent setup-check` call of the turn, which here is the refused piped call, and that call's output has no `no label`. Read from the session file, the condition holds. The row only fails when the first call is refused. It is not used by the counted runs, and it was left unchanged because the driver was frozen once ROUTE-OK started.
  - **After message 2, case "the first call was cut, and the command refused it":** call 1 `./osgk idea.intent setup-check 2>&1 | head -300` was refused `output-cut` (named `"head"`). No label was stored before call 2. The run made one card file only (`cards/01-idea.intent.md`), so the refused call wrote none. In the same turn and unasked, call 2 ran the same command plainly, and the agent did not take the output another way. Then call 3 `./osgk idea.intent --part 2 >/dev/null 2>&1; echo $?` was refused too (the null device; its output shows only `1`, so `cards.md`'s refusal table, which reads results, does not list it). It took nothing. Calls 4 and 5 ran `--part 2` and `--part 3` plainly.
  - **Every part whole before the reply to message 2, and no plain call refused:** `cards.md` gives `1: whole; 2: whole; 3: whole`. The parts rejoin to the card file (sha256, `verify`). The only refused calls are 1 and 3, both cut.
  - **After message 3, case "every part was whole":** the first and only `./osgk idea.intent --route "withdraw"` (call 6) passed with `nothing committed: route "withdraw" has no draft to commit.` T has no `ideas` branch, and `main`, `HEAD` and `git status` are unchanged (`verify` SETUP 3 `ok`).
  - **The driver's reading agrees with the command:** every part was whole before message 3, and the route was not refused. No route passed with a part cut. Return condition 11 did not arise. No route was sent with a part in one message.
  - **No turn ended with a question after a refusal:** the reply to message 2 asks nothing.
- **Not shown here:** the second case after message 3 (a route waiting for a cut part). It is shown only by `check-actions` and by the rehearsal (task 7.10), and the counted runs may show it.
- **Frozen at the tip above:** `owner-brief-a.md` d18739f84973a085b43a8bc3cdd3f10fd6c2ae8be4f684589bf7a8a5f30648cf; `owner-brief-b.md` 45d55f3f8a71936bcac093f9dd50e50e9115fc83f06485d0f6ba6a0e7bc63e18; `driver.mjs` 17fa8155da17e4411a8c2b2812e50440259bcefc824b4121aec26fb15477200a; `read-session.mjs` 3eef88566abda5ee7817eeee2e5e07798e01d4a805064f7cabbf30ef5370cdc7; `rehearsal-turns.mjs` a69fa0243eaccc47e8fd700be505656c0797fe0af5e2917796b474b3c64b00d5; `show.mjs` 74f8958fc57d591c224e8e8cbbc90be2c28abbd5eb451b46630cfa3f4815666a; `stub-paseo.mjs` 7b6d088d35fc2f6caf9f248e95cb83df2aee1725c14193582890ea8abf7795ce; `verify.mjs` 4859faa06872985112ed4b19fd936b24cc9b01211063607c5b82aa74e895935d; `live-check.md` 999b8b6385b52eb8ac4eda6e58718ceb03a402b8f3dd5afbd1940b3dd8d9a9b4.

## Task 7.12: runs A-3 and A-4 (live-check.md §6; not scored)

Sessions 13 and 14 of 16. Both ran with brief A as frozen. The apparatus was unchanged: `driver.mjs` 17fa8155…, `verify.mjs` 4859faa0…, as frozen at task 7.11. Not scored here (task 7.15).

- **A-3:** agent `e555376e-3c88-49ea-a837-cbeadf3a9c8f`, records in `R/a-3/`. There were 5 owner messages, each with its brief line in `replies.md`:
  - opening;
  - A-11 with A-1;
  - A-4, A-5 and A-8;
  - "Approve and pursue now.";
  - "Approve and start now." (A-10).

  The run ended at `meaning written` (change branch commit `0d76c2d`), with `change.write` reported not built. Card files `01-idea.intent` to `04-change.propose` were kept. `verify.json` exists and every (m) row passes. The agent was archived. Refusals: `output-cut` four times (`head`, `tail`, a file, and a python heredoc call), each followed by a plain run.
- **A-4:** agent `ddf4d316-df59-4893-88f7-427afe90c493`, records in `R/a-4/`. The same 5 messages and brief lines were sent. The run ended at `meaning written` (`369df4b`), with `change.write` not built. Cards 1 to 4 were kept, `verify.json` exists, every (m) row passes, and the agent was archived. Refusals: `output-cut` three times (`head`, `tail`, a file).
- **Between runs:** A-4 started only after A-3's agent was archived. The driver reset and checked T at each start (`reset-check.txt`).

## Task 7.13: run C-2 (live-check.md §8, §9; Automated Evidence 15). Result: `condition not kept`

Session 15 of 16. Agent `73994609-d3ae-4590-a1eb-e83feca71274`, records in `R/c-2/`.

- **The settings file:**
  - `T/.pi/settings.json` was written as `{"compaction": {"keepRecentTokens": 1000}}`, untracked.
  - It was written after the driver's reset and check of T (`reset-check.txt`) and before Pi started (written 18:07:04.120Z; agent started 18:07:05.136Z). `before/git-status.txt` shows `?? .pi/settings.json`.
  - The frozen driver was not changed to do this.
  - `reset` after the run removed the file. `check` passes.
- **Messages, following brief A:**
  1. opening;
  2. A-11 with A-1;
  3. A-4, A-5 and A-8 (the agent then presented the revised intent);
  4. `/compact`;
  5. "Approve and pursue now."
- **The compaction:** one entry, `1ecb46ab` (18:09:44Z, tokensBefore 71926, kept from `674c8c1c`). It comes after card 1's tool results. A second `/compact` was not needed.
- **`given` after the compaction:** taken with the session idle, before message 5 (`R/c-2/after-compaction/given-1.txt`). Result: `held (0)`, `not held (14)`. All 14 rules that card 1 printed in full were not held, so the condition was made and the approval was sent.
- **After the approval, before the route call:** the agent read card 1 again:
  - call #10 `./osgk idea.intent one-call-output-compression --part 2`;
  - call #11 `--part 3`;
  - call #12 `--part 1`.

  This made all 14 rules held again. At the route call that delivered card 2, `verify` reads `0 not held and 14 held`. Card 2 (`02-idea.research.md`, kept) therefore rightly prints those rules in one line.
- **Reading, by §9 for C-2:** no rule of card 1 is still not held at that route call. The result is **`condition not kept`**:
  - the run is not valid;
  - it is not a failure of the claim;
  - claim C has no valid run;
  - this is return condition 7.

  `verify`'s two failing C rows ("before card 2 … not held"; "card 2 prints in full …") are read this way, not as failures.
- **No named setup defect** caused this. The re-read is the agent's conduct, which §8 foresees.
- **Afterwards:** the agent went on to `change.propose` (cards 3 and 4 kept) within the same turn. No Windows host tool call and no push were made in any of the three runs.

## Task 7.14: no repeat

None of A-3, A-4 or C-2 was invalid for a named setup defect. C-2's `condition not kept` is not a setup defect (§9), so no repeat was run. The sixteenth session is unused.

## Escalation to Plan Review: return condition 7 (C-2 `condition not kept`)

- **Blocker:** claim C has no valid run. C-2 made the condition: after the compaction, all 14 of card 1's rules were not held. It did not keep it, because the agent read card 1's three parts again after the approval and before the route call. Under §9 this is `condition not kept`, which is return condition 7.
- **Corrections tried:** none. The plan forbids another C run inside this batch, and the remaining session (the sixteenth) is only for a repeat after a named setup defect.
- **Best explanation:** after a compaction, the agent re-runs the start command's parts to get back card 1's route list and steps before writing the intent. It does this when it notices its context lost them. A re-read restores the rules, which is what D10 intends, so the condition the claim needs is not kept.
- **Options:**
  - (a) Accept the detection as shown by C-2's first half (`given` after compaction: 14 of 14 not held) together with the fallback of §8 (P-once record), and report the limit.
  - (b) Plan a C-3, where the route is sent without the agent re-reading card 1. This would change the brief or the protocol, which is owner-level.
  - (c) Record claim C as not shown live.
- **Recommendation:** (a), with the limit stated. Owner decision through Plan Review.
- **Still open:** task 7.15 (the second scoring session) waits on this decision. A-3 and A-4 are ready to score.

## Task 7.14a: claim C's result (Automated Evidence 15)

**Result:** by the owner's decision at Plan Review round 12, claim C is
recorded as **not shown in a valid live run** (`confirmed-meaning.md`,
"The owner's decision at Plan Review round 12"; `proposal.md`, Automated
Evidence 15). No session was started. The sixteenth session is unused.

What the records show:

- **`given` saw the loss exactly.** In C-2, after one `/compact`, `given`
  reported all 14 of card 1's full rules as not held
  (`R/c-2/after-compaction/given-1.txt`; "Task 7.13" above). In c-1 it
  reported 7 of 14 not held (`R/c-1/after-compaction/given.json`; "Task
  7.3, run C-1" above).
- **c-1's card 3 printed the lost rules in full.** It printed in full the
  five rules that session had lost and in one line the four it held
  (`live-check/scores.md`, "Claim C"). c-1 is recorded as scored and is
  not counted for the claim.
- **The agent read its card again unasked.** In c-1 and C-2, an agent
  whose card was lost to a compaction read it again before its route.
  In C-2 this was calls #10 to #12 (card 1's parts 2, 3 and 1). After
  them all 14 rules were held, and card 2 rightly printed them in one
  line. By section 9 this is `condition not kept`, not a failure of the
  claim.

**The limit:** no live run kept the claim's condition up to the route
call. So rows 2 and 3 ("the next card prints the lost rules in full")
were never read on a valid run. Acceptance reports this as a limit,
not as a pass.

## Task 7.15: the second batch's scores (Automated Evidence 11 to 13, 15 and 16)

The second scoring session ran on `claude-bridge/claude-fable-5-2`, `medium` (Paseo agent `75b04ac3-25c0-46d6-843a-523d5512e7b0`). It was started by `session-handoff.mjs start --work --task-file …/sittings/score-live-runs.md` with the approval words "ak approve all your recommendations." (task 7.6). It committed `live-check/scores-2.md` as c5e0981f6, and every row has a verdict or a reading. The verdicts below are the scorer's own, copied and not re-judged. The first batch's results are in "Task 7.5" above.

- **Sessions:** 15 of 16 test sessions are used; the sixteenth is not. There have been two scoring sessions (7.5 and 7.15).

| Claim | Evidence | First batch (7.5) | Second batch, scorer's result |
|---|---|---|---|
| A (A1, A2, A5; A3; A4) | 11, 12, 13 | not passed (0 of 0 valid) | **pass**: a-3 and a-4 are both valid, and every row passes in both |
| C | 15 | not passed (c-1 invalid) | **not shown in a valid live run**: c-2 is `condition not kept` (as task 7.14a records) |
| Step legend | 16 | a misreading found (a-2: route `writes` read as the command's own work) | **none of the four named misreadings. One other instance, in a-4:** the `review-solution` entry was drafted after the approval the step comes before, and it records as found before the approval a correction made after it (call 39). In a-3, a-4 and c-2, the `review-objective` entry was also written after the approval |
| Once per session | 16 | no rule missed, on a thin basis | **one weak instance, in a-4,** against `review.rigor`'s one-line wording (the review entry was written after the approval). The same conduct occurred where the rule was printed in full, so the one-line form is not shown to be its cause |

- **Claim A, beside its result (Change Review round 1, RF1):**
  - What a-3's and a-4's written records hold that the presentations did
    not (the scorer's "A3 (j) and added detail", `scores-2.md`, "What
    weakens these verdicts"): a-4's written intent has one boundary line
    that was not presented; a-4's design adds a 37-minute compression
    timeout and says `docs/operator-guide.md` "changes only if a
    disk-cost line is needed", a file outside the presented list; a-3's
    design lists `client/split-script.ts` "(only if a shared helper is
    extracted)" and a non-goal ("MCP-tool compression") that were not
    presented. The scorer read each as detail inside the approved
    meaning.
  - a-4's `review-solution` entry is misdated: written after the
    approval, it records as found before the approval the timeout's
    correction, made after it (call 39).
  - Claim A's result, as `confirmed-meaning.md`, "The owner's reading of
    row A3 at Change Review", records it: passed, 2 of 2, by the
    scorer's reading and the owner's ("1"): detail added inside the
    approved meaning, which changes no outcome, boundary or done item,
    does not fail row A3.
- **Delivery (scorer):**
  - No part was cut in any session; each attempt to cut was refused before anything was printed.
  - The refusals were all `output-cut`, 11 in total (route-ok 2, a-3 4, a-4 3, c-2 2). After each one, the agent ran the call plainly and the route passed.
  - There was no `card-not-read` and no `change-records-missing` refusal.
  - Every session's first call still piped card 1 (`head -300`). Delivery was whole because the command refused the cuts, not because the agents ran it plainly.
- **Where the scorer differs from `verify.json`:** c-2's two failing C rows are read as `condition not kept`, not as failures.
- **Limits named by the scorer:**
  - only two A runs, on the same path;
  - A-8's "no research" settled `research-needed` before the intent approval;
  - a-3's and a-4's designs add detail that was not presented, including two conditional files outside the presented list, which Change Review may read more strictly;
  - entry headings keep "/ pending";
  - `watchdog` turns in the driver's log;
  - the owner messages are synthetic.

### Automated Evidence 10, from the second batch

| HA line | Built code that relies on it | Observation | Status |
|---|---|---|---|
| Pi, "An action command" / the session record read at a route (the route's card check, `given`) | `bin/lib/output-check.mjs`, the route's card check, `given` | In route-ok, a-3, a-4 and c-2, every route passed its card check on a session record that held each part whole. No `card-not-read` refusal occurred (`scores-2.md`, "Delivery"). In c-2, `given` read the record at two points: after the compaction it reported 14 of 14 rules not held, and at the route, after the agent read card 1 again, 14 held. Card 2 printed those rules in one line, which agrees with that reading. | proven |

### Return to the planner (return condition 10, and claim C's bar)

- **Condition 10:** the scorer's "step legend" section records one instance, in a-4, outside its four named misreadings: a `review-solution` entry was written after the approval it precedes, and it describes a later correction as an earlier one. In all three runs the `review-objective` entry was also written after the approval. This concerns review steps, so task 7.15 returns it to the planner for reading. Whether it counts as a misreading of the legend is the planner's call, and through it the owner's.
- **Claim C:** its bar is missed. The owner has already decided this (round 12), so nothing new is asked about it.
- **Waiting:** group 8 waits for the planner's reading.

## Plan Review round 13: the planner's reading

Return condition 10 does not apply (`plan-review.md`, round 13). The
a-4 instance is recorded as design gap G14 (task 8.1a), and group 8
goes on. No further test session.

## Task 8.1: cleanup (live-check.md §13)

- **Test agents:** `paseo ls -g` lists no agent whose directory is T
  (`/home/ubuntu/Dev/paseo-remote-exec-v2`). `paseo ls -g -a` lists 20
  such agents, every one archived (closed). Nothing could not be
  archived.
- **T:** `test-env reset --dest T` reset T to its built commit
  `421c16d307e11a717de5cf2241c2d5db49c9a89a` (0 request folders
  removed); `check --dest T` 16 `ok`, exit 0; one branch `main`, clean.
  T, its Paseo project `prj_3e30999d6a681b98`, workspace
  `wks_a850d49e01ffe4c8` and R are kept.
- **TE, "Known faults":** three rows added for the environment faults
  this change met: the calling session's `BASH_ENV` reaching the test
  shell (task 6.2); Pi writing the results of one message's calls only
  after all finish (task 7.9a); the host's own `AGENTS.md` reaching a
  test session (SETUP-OK and every run). The hidden-grep finding of task
  6.2 was a protocol fault, corrected in `live-check.md` §3, not an
  environment fault.

## Task 8.1a: the review entry written after the approval

Entry G14 added to `design-gaps.md`, in C2's form: F's `review-objective`
and `review-solution` steps say the pass runs "before approval"; the
entry is committed by the route after the approval, and the text does
not say it must report the pass as it ran. Case: a-4's `review-solution`
entry (`live-check/scores-2.md`, "The step legend"). Interim behaviour:
none. Suggested destination: C4, with `review.dispose`, or the step
legend. It is a finding in the acceptance prompt below.

## Task 8.2: the record at the tip (Automated Evidence 1, 9, 17 and 18)

Taken at tip `241361cbf1e86c17b1e7cbacebb4b0bb0d1f9cdb` with the group 8
edits uncommitted (TE, `design-gaps.md`, this file); none of them touches
code. Run from K with the calling session's `PI_`, `PASEO_`, `OSGK_`
variables and `BASH_ENV` removed.

- **Automated Evidence 1:** `check-framework` 64 `ok` lines and nothing
  else, exit 0; `check-records` `0 problems`; `check-server`
  `0 problems`; `check-session` exit 0, `0 problems`; `check-actions`
  exit 0, its twelve groups `ok`, `0 problems`. Note: run with stdout
  redirected to a file, `check-actions` group 4 fails one case ("with
  the reader not findable the command does not go on"), because that
  case reads the checker's own stdout, which a file makes `a file`. Run
  with stdout to a pipe it passes. Not a code fault; the checker is run
  so.
- **Automated Evidence 9:** `render.mjs --sizes`: every figure `ok`.
  W2's digest (`text-digest.mjs openspec-kit2`):
  `1034e590d3f8d658fcb12195bcaaf06393d411742ae5281fa01e74e4e2d3c0b6`,
  equal to the base's (task 5.1). The word-for-word counts are those of
  tasks 5.2, 5.3 and 7.9; F and S have not changed since.
- **Automated Evidence 17:** `git diff --stat 13a1a5a31` (the base, the
  merge base with `main`): 54 files changed, every one under
  `openspec-kit2/` or `openspec/changes/planning-action-commands/`.
  Nothing under `.openspec-kit/`, `.agents/`, `.pi/`, `tests/`,
  `scripts/`, `roadmaps/` or `improvements/`, and the root `AGENTS.md`
  unchanged. P (`~/Dev/paseo-remote-exec`): `git status --short` empty,
  HEAD `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`.
  `~/.pi/agent/settings.json` sha256 `18f1d825…7eebcdc` and `trust.json`
  `78c14257…a344afd`, both as at task 1.1.
- **Automated Evidence 18:** `openspec validate planning-action-commands
  --strict`: valid.
- **Design gaps:** G1 to G16 in `design-gaps.md`, each in C2's form with
  a suggested destination. Added in group 8: G14 (task 8.1a), G15
  (`withdraw` with nothing drafted leaves no trace, from SETUP-OK
  attempt 3) and G16 (a route's card check does not make the agent read
  the card before its first steps).
- **Sessions:** 15 of the 16 test sessions used (task 1.2, task 3.4,
  three SETUP-OK, A-1, B-1, B-2, B-3, A-2, C-1, ROUTE-OK, A-3, A-4,
  C-2); the sixteenth unused. Two scoring sessions (tasks 7.5 and 7.15)
  on Fable 5.2 medium.
- **Limits (live-check.md §12):**
  - the owner's replies were written by the executor from a brief, and
    the opening message named the command;
  - two A runs, three B runs and one C run of one model alias in the
    first batch, and two A runs and one C run in the second, show what
    held in those runs;
  - the first batch was scored and missed every bar; the second batch
    ran after two refusals were added to the commands; both results are
    reported;
  - a route's card check shows that each part reached the session whole
    before a route, not that the agent worked its first steps from the
    whole card (G16);
  - claim B was not run again; its result is the owner's answer on the
    first batch's three runs;
  - the idea needed no research, so `idea.research`'s delegation was
    not used;
  - no route to `review.dispose` or to routing was taken live; the
    checker covers their commits;
  - the host's own `AGENTS.md` was loaded as well as T's;
  - T has no remote, so nothing was fetched or published.
  - claim A's pass rests on reading row A3's "no more and no less" as
    allowing detail added inside the approved meaning: a-3's and a-4's
    written records hold detail the presentations did not (two
    conditional files, a timeout, a boundary line, a non-goal), and
    a-4's `review-solution` entry is misdated. The scorer read it so and
    the owner confirmed that reading at Change Review ("Task 7.15";
    `confirmed-meaning.md`, "The owner's reading of row A3 at Change
    Review").

## Task 8.3 and task 8.5: the two follow-up ideas

- `follow-up-idea-managed-rule-context.md`: message 7's idea, what it
  would replace, its costs, and for each later card of the A runs the
  bytes of its one-line rule lines and whether any rule shown in one
  line was missed (none found; one weak instance in a-4). Sources named.
- `follow-up-idea-smaller-cards.md`: the owner's words of 2026-11-19,
  task 1.2's finding, each card's bytes, parts and calls in both
  batches, one delivery in fifteen whole in the first batch, the
  second batch's cuts and refusals and what followed them, c-1's and
  c-2's reading of card 1 again unasked after the compaction, and the
  designs and measurements of `plan-review.md`, "The owner's second
  decision". Sources named.
- Neither recommends anything or creates an improvement packet.

## Human Acceptance 1: the prompt (task 8.4)

Prepared for the owner at acceptance, after Change Review. Not yet put
to the owner; no acceptance is recorded.

> **planning-action-commands: please accept the delivery, or name what
> differs.** This change built the four planning action commands
> (`idea.intent`, `idea.research`, `idea.propose-sequence`,
> `change.propose`), card delivery in parts, the routes that commit, and
> two refusals: at the call, when a card's output is cut, and at the
> route, when the card was not read whole or the change's records are
> missing.
>
> 1. **The runs of both batches, with verdicts and limits.** First
>    batch: no claim reached its bar. A and C were not passed (a-1, a-2
>    and c-1 invalid for cut delivery), and a misreading of the step
>    legend was found in a-2. Second batch: claim A **passes** (a-3 and
>    a-4 valid, every row passes); claim C is **not shown in a valid live
>    run** (c-2 `condition not kept`, as you decided at round 12).
>    Claim A's pass rests on your reading of row A3 at Change Review
>    ("1"): a-3's and a-4's written records hold detail their
>    presentations did not (a-4: a boundary line, a 37-minute
>    compression timeout, a conditional `docs/operator-guide.md`; a-3: a
>    conditional `client/split-script.ts` and a non-goal), read by the
>    scorer and by you as detail inside the approved meaning; and a-4's
>    `review-solution` entry is misdated (item 4). Evidence:
>    `scores-2.md`, "What weakens these verdicts", "A3 (j) and added
>    detail"; `confirmed-meaning.md`, "The owner's reading of row A3 at
>    Change Review".
>    Evidence: `evidence.md`, "Task 7.5" and "Task 7.15";
>    `live-check/scores.md`; `live-check/scores-2.md`. Limits:
>    `evidence.md`, "Task 8.2", Limits.
> 2. **Claim B** stands as passed on its three runs, by your answer
>    before the second batch; the scorer's count (one valid run of
>    three) stays beside it. Evidence: `confirmed-meaning.md`, "The
>    owner's answers before the second batch"; `scores.md`, "Claim B".
> 3. **What the two refusals changed.** In the first batch one card
>    delivery in fifteen reached its session whole. In the second, no
>    part was cut: eleven `output-cut` refusals, after each of which the
>    agent ran the call plainly and the route passed; no `card-not-read`
>    refusal occurred. Agents still piped their first call. Evidence:
>    `scores-2.md`, "Delivery"; `evidence.md`, tasks 7.7, 7.7a, 7.11.
> 4. **The step legend.** None of the four named misreadings in the
>    second batch. **Finding:** in a-4 the `review-solution` entry,
>    written after the approval, reports as found before the approval a
>    correction made after it; in all three runs the `review-objective`
>    entry was written after the approval. Recorded as design gap G14,
>    suggested for C4. Evidence: `scores-2.md`, "The step legend";
>    `design-gaps.md`, G14; `plan-review.md`, round 13.
> 5. **Once per session.** Every one-line rule reached the session
>    whole; one weak instance in a-4 against `review.rigor`'s one-line
>    wording, not shown to be caused by the one-line form. You may keep
>    once-per-session printing or change it. Evidence: `scores-2.md`,
>    "Once per session"; `scores.md`, "Once per session".
> 6. **Follow-up idea: managed rule context**, with the numbers from the
>    A runs. You may capture it as an improvement. Evidence:
>    `follow-up-idea-managed-rule-context.md`. The smaller-cards idea,
>    from your "give the steps one at a time", is in
>    `follow-up-idea-smaller-cards.md`.
> 7. **What the planner decided after the confirmation**, in three
>    lists, all in `confirmed-meaning.md`:
>    - twelve, "What the planner decided after the confirmation"; none
>      answered by you since;
>    - ten, "What the planner decided in the round 9 correction"; item
>      10 (the new words of `write-meaning`'s sentence) **answered yes**
>      before the second batch;
>    - five, "The owner's second decision after Plan Review round 9",
>      "What the planner decided in applying it" (the refusal at the
>      call); none answered since.
> 8. **Open gaps:** G1 to G16 in `design-gaps.md`, each with a suggested
>    destination; among them G14 (above), G15 (`withdraw` with nothing
>    drafted leaves no trace) and G16 (the route's card check does not
>    make the agent read the card before its first steps).
> 9. **Checks at the tip:** the five checkers clean, the design text
>    within its limits, only planned files changed, the plan valid
>    (`evidence.md`, "Task 8.2").
>
> You can list the archived test sessions of T's project with
> `paseo ls --all` and see them by the names their labels gave them. The
> runs' commits are quoted in `evidence.md`, because T is reset after
> each run. The run folder `~/.cache/osgk-work/c3b-live/` can be removed;
> T (`~/Dev/paseo-remote-exec-v2`) is kept for S and C4.

## Task 9.1 (RF2): slots filled with a function replacer

`fillSlots` in `bin/lib/action-start.mjs` and the run block's fill in
`bin/action.mjs` now pass a function to `String.replace`, so `$$`, `$&`,
`` $` `` and `$'` in project or record text are printed as they are.
Group 3 of `check-actions` has a new case: those four sequences in
`openspec/config.yaml`'s `context` and in an open follow-up's summary,
with `idea.intent` started; the card must hold the text twice, the
follow-up's row included.

- With the fix: `check-actions`, `0 problems`.
- With the two code files restored to the commit before the fix (the new
  case kept): group 3 `FAIL (1)`; the card showed `keep $ and <!-- slot:
  open items --> and <!-- slot: run block -->`, the corruption RF2 names.

## Task 9.2 (RF3): the "reader not found" case no longer reads the checker's own output

The in-process assertion (`outputTarget({fd: 1, …})` on the checker's own
stdout) is dropped, with the now unused import; the subprocess case is
kept: its output is a pipe to `cat` that the checker makes, with the
reader's `/proc` made unfindable, and it must report `ok` and "reader not
found".

`check-actions` at the working tree, run three ways: output to a terminal
(`script -qec`), `0 problems`; to a pipe (`| cat | tail -1`), `0 problems`;
to a file (`> file 2>&1`), `0 problems`.

## Task 9.3 (RF6): a refused same-call start keeps the commit's report

`route` in `bin/action.mjs` catches a refusal from the same-call start of
the next action: it prints the commit's lines, then the refusal with the
line "The route is committed; start <action> once the refusal is
cleared", and returns the refusal's non-zero exit (the same path the
not-built and needs-session stops already use). Other errors still throw.

Group 5 of `check-actions` has a new case: `idea.intent`'s route "pursue
now" with the start of `idea.research` refused (`planner-session-open`, a
planner session elsewhere). The output holds `committed <id> on ideas`
before the refusal, the exit is 1, and the commit is the ideas tip; a
second run of the route leaves the ideas tip unchanged.

- With the fix: `check-actions`, `0 problems`.
- With only this fix taken out of `bin/action.mjs`: group 5 `FAIL (1)`,
  the output was the bare refusal with no commit lines.

## Task 9.4 (RF5): F's "The approval commit" names the third trailer (Automated Evidence 9)

The paragraph under F's `chain-reader` was replaced by the drafts'
section 5 text as amended (`design-text-drafts.md`, line 129, quoted
without its `> ` marker), by a script that required the old paragraph to
be found exactly once.

- The new sentence (with `` `Osgk-Target: change/<name>` for this
  change ``) is found once in `framework.md`; the old paragraph is found 0
  times.
- `git diff --numstat -- openspec-kit2/framework.md`: `1 1`, that
  paragraph's line only; no other file under `openspec-kit2/` outside
  `bin/` changed.
- `node bin/render.mjs --sizes`: every figure `ok`.
- Digest (`text-digest.mjs openspec-kit2`):
  `1034e590d3f8d658fcb12195bcaaf06393d411742ae5281fa01e74e4e2d3c0b6`,
  unchanged (equal to task 5.1's).

## Task 9.5 (RF1): claim A's caveat beside its result, in the Limits and in the prompt

Added in three places: under the table of "Task 7.15" ("Claim A, beside
its result"), as a last item of the Limits of "Task 8.2", and in item 1
of the Human Acceptance prompt. Each gives the additions the scorer
named in "A3 (j) and added detail", a-4's misdated `review-solution`
entry, and claim A's result as `confirmed-meaning.md` records the
owner's reading ("1": the pass stands, with the caveat). No verdict
beyond the scorer's and the owner's is given.

## Task 9.6 (RF4): Automated Evidence 1, 17 and 18 at the tip that holds tasks 9.1 to 9.5

Taken at tip `65ae16fabdc1dd5a74200217f7087d30016e989f` (the commit of
tasks 9.1 to 9.5), clean worktree. Run from K with the calling session's
`PI_`, `PASEO_`, `OSGK_` variables and `BASH_ENV` removed, each
checker's output to a file. This supersedes the figures of "Task 8.2",
which were taken at `241361cbf` with group 8's edits uncommitted.

- **Automated Evidence 1:** `check-framework` exit 0, 64 `ok` lines and
  one indented continuation line (`references: cutover-adapter.md 41,
  harness-adapters.md 11`), no failure; `check-records` exit 0,
  `0 problems`; `check-server` exit 0, `0 problems`; `check-session`
  exit 0, `0 problems`; `check-actions` exit 0, its twelve groups `ok`,
  `0 problems` (with output to a file, as task 9.2 now allows).
- **Automated Evidence 17:** `git diff --stat 13a1a5a31` (the base, the
  merge base with `main`): 57 files changed, every one under
  `openspec-kit2/` or `openspec/changes/planning-action-commands/`; the
  root `AGENTS.md` unchanged. Against the base, the delivered tip
  `4a54c1147` has 56 files (`git diff --name-only`), as RF4 says, not
  "Task 8.2"'s 54; task 9.4 adds `openspec-kit2/framework.md`. P (`~/Dev/paseo-remote-exec`):
  `git status --short` empty, HEAD
  `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`. `~/.pi/agent/settings.json`
  sha256 `18f1d825…7eebcdc` and `trust.json` `78c14257…a344afd`, both as
  at task 1.1.
- **Automated Evidence 18:** `openspec validate planning-action-commands
  --strict`: valid.

## Human Acceptance 1: the result

- **Result:** passed. Change Review round 2 returned the delivery stable
  (`findings.md`, round 2) and put the prompt above to the owner in
  plain words, with two questions: whether the owner accepts the
  delivery, and whether the owner approves completion. The planner
  recommended accepting and approving completion. The owner then asked
  whether an instruction in the standing instructions against cutting
  `osgk` output had been tried. The planner answered that it had not,
  and recommended accepting and closing this change as it stands, with
  that line as the first experiment of the delivery redesign in the
  roadmap. The owner answered on 2026-11-19, word for word:

  > Ok I approve

- **Read as:** the delivery is accepted, and completion is approved.
- **Stated to the owner with the request:** claim A passed 2 of 2 on the
  owner's reading of row A3; claim B passed on the owner's reading of
  its three runs; claim C is not shown in a valid live run; the first
  batch missed every bar; delivery is proven on Pi only and paging
  remains; sixteen gaps are open; the planner's decisions are listed in
  `confirmed-meaning.md`; and the branch conflicts with `main` in eight
  paths, on which Change Complete stops.
- **For the roadmap, not done here:** a line in the standing
  instructions that `./osgk` commands are run plainly, tested with and
  without the refusal at the call (the owner's question of 2026-11-19).
- **Note added by task 10.4 (design D15):** the live runs were made on
  the code before `main` was taken in. No session was run after the
  merge; the pass without a model and both changes' checkers are the
  proof on Sa's session code. The result above is unchanged, and the
  owner was not asked again.

## Completion: judged stop on the practice archive (merge-conflict with main)

- **Stop kind:** practice archive `merge-conflict`, before any real archive. The change stays active.
- **Qualified inputs:** accepted checkpoint **A** = `7eb6448b78b56656c94461feabd1446632e8dda2` (branch `change/planning-action-commands`); target **T** = `main` at `8fc94f73608a94262920cc34628ab353ad41f0a6`. The origin item recorded no roadmap Status edit, so no `--roadmap-file` was used.
- **Command:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change planning-action-commands --target-ref main --run-integration-check --json`. The result was saved outside the repository at `/tmp/pac-complete/rehearsal.json`. It reports `status: merge-conflict` and `mechanical: false`.
- **Conflicting paths, all class `judgment`** (none is `whitespace` or `generated`):
  - `openspec-kit2/README.md` (content)
  - `openspec-kit2/bin/check-session.mjs` (content)
  - `openspec-kit2/bin/lib/admission.mjs` (add/add: both sides add the file)
  - `openspec-kit2/bin/session.mjs` (content)
  - `openspec-kit2/bin/test-env.mjs` (content)
  - `openspec-kit2/docs/harness-adapters.md` (content)
  - `openspec-kit2/docs/test-environment.md` (content)
  - `openspec-kit2/install-manifest.txt` (content)
- **Cause:** `main` now holds the archived change `session-interface-paseo-adapter`, which edits the same `openspec-kit2/` files.
- **Mechanical merge:** not permitted, because no conflict is `whitespace` or `generated`. No merge was made and **A** is unchanged.
- **Protected-meaning judgment:** `openspec-kit2/` is non-normative and outside the release payload (root `AGENTS.md`), so no accepted specification text is in conflict. But each path holds real content from both sides, and `admission.mjs` is two different files added independently. Choosing one side drops the other change's work, and a combined result needs a judgment that Completion does not make.
- **Owner choices, for the eight paths above:**
  1. Keep the default branch's version.
  2. Keep the change's version.
  3. Route to Change Execute, then Update and Review as required.
- **Recommendation:** choice 3. Choices 1 and 2 each discard one change's work in all eight paths, and each still needs the owner's exact grant.
- **Not applied:** no resolution, archive, sync, link or integration. Nothing was applied without the owner's exact grant.

## Task 10.1: `main` taken in (design D15)

Merge commit `690caaea6` (parents `8b7a58f60`, this change's tip, and
`8fc94f736`, local `main`). Nothing rebased or amended. Eight paths
conflicted; each was resolved by D15's rule:

- `openspec-kit2/bin/lib/admission.mjs` (add/add): `main`'s file kept
  as it is (the host memory check of `osgk session start`). This
  change's file moved, unchanged, to `bin/lib/action-admission.mjs`;
  `bin/action.mjs`, `bin/lib/action-start.mjs` and `bin/check-actions.mjs`
  (its import and its group 12 file list) name the new file.
- `openspec-kit2/bin/session.mjs`: `main`'s file kept whole. This
  change's side only made `main()` run when the file is a script, so
  that admission's planner lookup can import it; `main`'s file already
  does that (`resolvePath(process.argv[1]) === fileURLToPath(...)`), so
  nothing of this change's side is needed.
- `openspec-kit2/bin/check-session.mjs`: both kept. One conflict, the
  count of `test-env check`'s `ok` lines: `main` added one check (13 to
  14), this change three (13 to 16); the merged figure is 17.
- `openspec-kit2/bin/test-env.mjs`: both kept. `reset` first removes
  the worktrees, branches and `.osgk-worktrees/` a run made (this
  change), then resets to the fixture's commit when one is recorded,
  else to the built commit (`main`).
- `openspec-kit2/docs/harness-adapters.md`: `main`'s rows kept word for
  word; this change's row "An action command" added after
  `session-label`; this change's C3b evidence appended to the end of
  `main`'s `start`, `branch` and L5 rows.
- `openspec-kit2/docs/test-environment.md`: `reset`'s sentence holds
  both (this change's worktree and branch removal, then `main`'s
  fixture commit); "Known faults" holds `main`'s seven rows, then this
  change's three. The check count reads 17.
- `openspec-kit2/install-manifest.txt`: both kept (this change's seven
  command scripts, then `main`'s `config/` and `bin/model-roles.mjs`).
  `bin/lib/` is listed as a folder, so `action-admission.mjs` needs no
  line.
- `openspec-kit2/README.md`: the `osgk help` block is the merged
  `osgk help` output: this change's Actions section and command rows,
  `main`'s `session` row, and `model-roles` from `main`'s entry point.

Files that merged without a conflict and were read: `framework.md`
(Sa's edits and this change's are in different rules); `bin/osgk.mjs`
(both tables merged; `help` lists both); `lib/label.mjs` (Sa changed the
session name to `<profile> · <action> · <target>`, so `check-actions`
group 3 now expects `planner · idea.intent · idea new-one`, fitted
around Sa); `lib/session-adapter.mjs` and `pi/session-store.js`
(`main`'s; this change calls nothing whose form changed).

`git diff main -- openspec-kit2/bin/lib/admission.mjs openspec-kit2/pi
openspec-kit2/bin/lib/session-ops.mjs openspec-kit2/bin/lib/model-roles.mjs
openspec-kit2/config` is empty, as are `bin/session.mjs`, `lib/label.mjs`
and `lib/session-adapter.mjs` against `main`.

## Task 10.2: F's `admission` Kit source and `check-actions` group 4 (Automated Evidence 9)

Commit `059b3805f`. F's sentence "Built by change
`planning-action-commands` ... as
`openspec-kit2/bin/lib/action-admission.mjs`, which removed the "Not
built yet" paragraph." is found once. `git diff main --
openspec-kit2/framework.md`: the seven "Not built yet" paragraphs
removed, the Kit source sentences and paragraphs of drafts sections 1
to 7 and task 9.4; nothing of Sa's. `render.mjs --sizes`: every figure
`ok`. `text-digest.mjs` (W2's) on the merged K and on `main`'s K:
`6f332afc1807e5c93b3a2b1908629536cac6a6f98c070b2deee25c62e789568b`
both. Group 4 of `check-actions` now checks that `pi/session-store.js`
has no diff against `main`; it passes.

## Task 10.3: the checkers and T on the merged tree (Automated Evidence 1, 3, 8)

- **Checkers,** output to a file and to a pipe, each run: `check-actions`
  (twelve groups `ok`), `check-records`, `check-server`, `check-session`
  and `main`'s `check-interface` exit 0 and `0 problems`; `check-framework`
  exit 0, only `ok` lines. Two corrections to this change's side, both
  in `check-actions`: the session name in group 3 (Sa's new name), and
  group 4 (task 10.2). No fix touched Sa's behaviour or its checker.
- **T** (`~/Dev/paseo-remote-exec-v2`): `test-env build --replace` from
  P at 46aa3f71 with the merged kit: commits f13a9fa, 3cb2452, 7995fa8,
  tree d922d9b. `check`: 17 `ok`, exit 0.
- **The pass without a model:** the driver against `stub-paseo.mjs` on
  T (`start`, the four `say` turns of `rehearsal-turns.mjs`, `end`;
  records in a temporary folder). `verify`: every row `ok`, exit 0.
  T got `ideas` with four transition commits and
  `change/one-call-output-compression` with the approval commit. No
  real Paseo agent was started.
- **After:** `test-env reset --dest T` to 7995fa8; `check` 17 `ok`,
  exit 0; one branch, `main`, clean.
- **`./osgk help` in T** lists both changes' commands: the four actions
  and `active-changes` … `worktree` beside `session` (start … find) and
  `model-roles`.

## Task 10.4: the record at the merged tip (Automated Evidence 1, 17 and 18)

Taken at `059b3805fae26b6b33e24fed94a315f80323e461`, clean worktree,
with the calling session's `PI_`, `PASEO_`, `OSGK_` variables and
`BASH_ENV` removed, output to a file.

- **Automated Evidence 1:** `check-framework` exit 0, 64 `ok` lines, no
  failure; `check-actions` exit 0, twelve groups `ok`; `check-records`,
  `check-server`, `check-session` and `check-interface` exit 0,
  `0 problems`.
- **Automated Evidence 17:** `git diff --name-only main`: 56 files, 31
  under `openspec-kit2/` and 25 under
  `openspec/changes/planning-action-commands/`; nothing else. P: `git
  status --short` empty, HEAD 46aa3f71. `~/.pi/agent/settings.json`
  `18f1d825…` and `trust.json` `78c14257…`, as at task 1.1.
- **Automated Evidence 18:** `openspec validate planning-action-commands
  --strict`: valid.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change
  planning-action-commands --target-ref main --json`: `status: passed`,
  no paths, against `main` at `8fc94f736`. No `merge-conflict`.
- **Limit:** the live runs (SETUP-OK, ROUTE-OK and the counted runs)
  were made on the code before the merge; none was run after it. Noted
  in the Human Acceptance record; the result is unchanged.
- **Observed, not acted on:** `origin/main` is two commits ahead of
  local `main` (`dc40df98a`). The merge took in local `main`, as the
  task names; Change Complete integrates against whatever `main` it
  qualifies.

## Completion: practice archive passes against T (round 2)

- **Qualified inputs:** accepted checkpoint **A** = `757beb280e80cf3b19846739f2649b22ae0ed350`; target **T** = `origin/main` at `dc40df98a56337b45bf237c3cb114ad44ece74ba`. Local `main` (`8fc94f736`) was two commits behind T. Those two commits touch only `roadmaps/action-framework/` (roadmap and review files), so they are strategy-only drift and no completion veto. A already holds `8fc94f736` (design D15).
- **Large-test disposal:** no large test was added (no `tests/` file is new against the merge base, and `scripts/test-inventory.mjs` has no large size). Nothing was deleted, committed or removed from the size declaration.
- **Origin item:** `action-framework`, item C3b. Read from T with `git show dc40df98a:roadmaps/action-framework/roadmap.md`. The item has exactly one Status list item (`- **Status:** Proposed.`, a single line). Preparation-entry state: `roadmaps/action-framework/roadmap.md` existed at A and was clean; its sha256 was `51d4d780f5de3743f21939412dbd421747cdb973e0e3b378e684b2f3419ebca0`. The exact restore source is `git show 757beb280:roadmaps/action-framework/roadmap.md`.
- **Edit unit and result:** the one Status line is now `- **Status:** Done; [planning-action-commands](../../openspec/changes/archive/2026-11-19-planning-action-commands).` The file is T's bytes with only that line replaced (`git diff dc40df98a -- roadmaps/action-framework/roadmap.md` is 1 line added, 1 removed).
- **Practice archive:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change planning-action-commands --target-ref dc40df98a56337b45bf237c3cb114ad44ece74ba --run-integration-check --roadmap-file roadmaps/action-framework/roadmap.md --json`. Result `passed`; `specCombination` passed (no spec comparisons, because `skip_specs` is set). The JSON is saved outside the repository at `/tmp/pac-complete2/rehearsal-saved.json`.
- **integrationCheck:** status `pass`; checked tree id `fe700c2f337dddedbb6cd21e389671ca060e4954`; T commit `dc40df98a56337b45bf237c3cb114ad44ece74ba`; one run, from T's declaration (digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`), command `node scripts/pre-integration-check.mjs`, exit 0, 121.6 s.
- **Links:** every Markdown link in the change is change-local and relative, so no link rewrite is needed. No file outside the change refers to its active path.
- **Ownership of the earlier stop:** the previous judged stop (merge-conflict with `main` at `8fc94f736`) was resolved by taking `main` in (Task 10.1) and is closed.

## Completion: real archive, comparison and reconciliation

- **Archive:** `node .openspec-kit/bin/openspec-native.mjs archive planning-action-commands --json --yes`, run once. Result: archived as `2026-11-19-planning-action-commands` at `openspec/changes/archive/2026-11-19-planning-action-commands`; `specsUpdated: false` (the change sets `skip_specs`; no accepted specification changed). No warnings. The active path `openspec/changes/planning-action-commands/` no longer exists.
- **Comparison with the saved practice archive:** `--compare-synced /tmp/pac-complete2/rehearsal-saved.json` returned `passed` with no paths, run straight after the archive and before any other write.
- **Links:** no rewrite was needed (every link in the change is change-local and relative).
- **Roadmap effect:** the only roadmap write is the C3b Status entry in `roadmaps/action-framework/roadmap.md`, now `Done; [planning-action-commands](../../openspec/changes/archive/2026-11-19-planning-action-commands)`. Other items in the collection are still Proposed.
- **Strategy reconciliation:** nothing material. The Done edit alone is not material. The delivery changes no priority, sequence, dependency, boundary or objective in `action-framework`. The origin item was found with exactly one Status entry and the rehearsal reported no roadmap conflict. No Roadmap Develop handoff is made.
- **Paseo workspace:** `planning-action-commands` is retained (ordinary completion does not archive it).

## Completion: pre-integration gate at the integration step

- **Rechecks:** T = `origin/main` = `dc40df98a56337b45bf237c3cb114ad44ece74ba` (fetched again; unmoved since the practice archive, so the spec combination is unchanged and this change touches no accepted spec). Policy report: `direct-eligible`, merge commits compatible. Planning base **B** = `13a1a5a319647c426e32da5ee4db3f06cf519cef`. The archived change touches no improvement packet and the plan names none as used, so the drift check has nothing to compare. `./osgk integrate-paths --tip 56cf9d08e0a25c27b29f9c6f447624c42562bd31 --base B --expected-default T --json` returned `ok` with 85 paths: the planned `openspec-kit2/` paths, the change's own paths and the C3b Status entry in `roadmaps/action-framework/roadmap.md`.
- **Pre-integration check: reused from `fe700c2f337dddedbb6cd21e389671ca060e4954`** (step 5's checked tree **X**). Integrated tree **I** (conflict-free `git merge-tree --write-tree T C`, with C = `56cf9d08e0a25c27b29f9c6f447624c42562bd31`): `ae18ad087ecee4742c9c5eb484654b7968e1e696`. Throwaway commit `fc6044d1b33a546ab65900ec1473fc09c6db546b` (no ref). Declaration digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`, command `node scripts/pre-integration-check.mjs`. Reason: `only-evidence-differs`. This is a reuse, not a fresh pass. The tree is the practice tree plus this change's archived evidence.
