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
