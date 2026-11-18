# Evidence: adopt-placement-decision

Short names as in `design.md`: K is `openspec-kit2/`, F is `K/framework.md`,
S is `K/schema/action-schema.md`, IR is `K/docs/infrastructure-requirements.md`.
Every command ran from this change's worktree on the VPS.

## 1.1 Start state

- Branch `change/adopt-placement-decision`, HEAD `f57ffed99` (stable
  reviewed plan), merge base with `origin/main` `0d9942017e91` (the base).
- `git status --short openspec-kit2`: empty (K clean).
- From K, `node bin/check-framework.mjs`: exit 0, 41 `ok` lines, no failure.
- From K, `node bin/check-server.mjs`: `0 problems`.

## 2.1 `change.propose`

Changed in F (D1, D8 item 1): the Purpose ("create the change folder on the
change's own branch"); `target-name` (extra passage: "the change's branch and
folder are created under it"); `approve-meaning`'s "State what approval does"
(branch and worktree created, folder created there); `write-meaning` (runs
helper `worktree`, creating or reusing; writes inside the worktree; re-entry
and the empty branch of an interrupted first run reuse the branch and
rewrite the proposal and design whole; "own branch" defined as D1 does;
`Mutates:` and `Blocked if:` as D8 item 1; `Ref:` adds helper `worktree`);
the `meaning written` route's Information (origin entry in the worktree on
`change/<name>`; the `became` disposition names the commit on
`change/<name>` and is committed onto `ideas` without a checkout); the
`withdraw` route's Information (extra passage: "no change branch, worktree
or folder is created"); a Notes paragraph with provenance for P.

Proof: `node bin/check-framework.mjs` 41 `ok`, no failure. Within
`change.propose`, "default branch" appears only in the new Notes provenance
paragraph. `Blocked if:` names only an archive branch or a branch or folder
that is not this change's own, so neither re-entry nor the empty branch of
an interrupted first run is blocked.

## 2.2 `worktree` helper

Changed in F (D1, D8 item 5): Definition (run at `change.propose`'s
`write-meaning`, at `change.execute` entry and before every change-relative
mutation; the create-or-reuse paragraph moved to `write-meaning`, branching
from the qualified default at the commit `change.propose`'s command
observed, reusing an unoccupied branch only when it is this change's own; at
execution entry it verifies and reuses, and a missing branch or worktree is
a blocker; the transfer sentence reuses, or creates only at
`write-meaning`), Effects, and Kit source (provenance for P).

Proof: `node bin/check-framework.mjs` 41 `ok`, no failure. The helper's
text no longer says it creates the branch or worktree at execution.

## 2.3 Remaining placement passages in F

Changed (D8 items 2, 3, 4, 6, 7):

- `review.planning` Notes: "the branch and worktree are execution's" →
  "execution runs in the change's worktree, made at `change.propose`".
- `sessions.planner-session`, "A change's commands run in its worktree":
  the branch and worktree are made at meaning approval (`change.propose`,
  `worktree`); the default-branch sentence removed; "no planning action
  writes the change on the default branch" added. Kit source: provenance
  for P appended.
- `change.write` command: admission names `change/<name>` in the change's
  worktree; "What it does not do": "(execution does)" → "(`change.propose`
  did)".
- `target-creation-check`: "before the change's branch, worktree and folder
  are created".
- Information `change` and `change-ledger` Location: "the change's branch
  `change/<name>`, in its worktree, `openspec/changes/<name>/` (… `ledger.md`)
  (integrated into the default branch at completion)".

Proof: `node bin/check-framework.mjs` 41 `ok`, no failure. Automated
Evidence 2's patterns (other than the example-only ones) over F: no hit.
A wider search of F for "default branch", "at execution", "execution
entry", "creates the branch/worktree" and `worktree` references found no
other passage that plans a change on the default branch; the remaining
"default branch" hits concern integration, cleanup, session start and
target collision, and are unchanged by design.

## 2.4 S §1 and §3

Changed in S (D1, D8 "S"): §3 `act`'s exception now reads "… (the change
folder at `change.propose`; owner, 2026-10-25) and, at `change.propose`'s
`write-meaning`, the change's branch and worktree, through helper
`worktree`", with provenance for P; §1's consequence "Act steps mutate the
worktree; they never commit" now points at that exception and says creating
the branch and worktree is not a commit.

Proof: S §1 and §3 now allow what D1 has `write-meaning` do, so they no
longer contradict it. `node bin/check-framework.mjs` 41 `ok`, no failure.

## 3.1 Helper `active-changes`

Added to F's Commands catalogue as its first entry (alphabetically before
`admission`): Kind `helper`, Status `draft`; Definition per D2 (unmerged
`change/*` branches, local and remote-tracking; name, tip, location and
tip difference; proposal, design, tasks and ledger read with `git show`
without a checkout; `archive/` branches ignored; fetch first under a
remote-read policy; the cross-host limit; the one definition of "the active
changes"); Effects in D2's words; Kit source naming item P and the
placement decision's condition 1.

Proof: `node bin/check-framework.mjs` 41 `ok` (the checker does not count
helpers separately), no failure; `node bin/check-server.mjs` `0 problems`
(it renders the framework).

## 3.2 Readers of the active changes

Changed in F (D2, D8 "F, reading active changes"), each now reading the
active changes through `active-changes`:

- `project-context` Definition (runs `active-changes` for the inventory) and
  Kit source (P provenance);
- `project.inventory` Definition (read from branches through the helper;
  the second home of the one definition) and Kit source;
- `change.propose` › `review-solution` `Ref:` (helpers `follow-up`,
  `active-changes`);
- `sequence-status` Definition and Kit source; `sequence.item-status`
  Definition (active from branches, archived from the default branch's
  archive);
- `routing.target` › "Resolving a reference" (candidates from the records
  and `active-changes`);
- the `session` overview ("the changes underway are read from their
  branches through `active-changes`"; the sentence "a change counts from
  the commit that creates it until it is archived or withdrawn" kept);
- `idea.intent` › `objective-sound`; "Reading related ideas"; the
  `follow-ups` rule › "Choose the primary target";
- `routing.follow-up-outcomes` › "Orphaned follow-ups" and `follow-up` ›
  `--orphaned`: "a name that matches no idea, no active change
  (`active-changes`) and no archived change"; "an archived change" stays its
  own orphan case.

Proof: `grep -n "active-changes" F` shows the helper (3640), the definition
in `project.inventory` (3506) and the readers at 179, 527, 889, 1240,
1350, 1460, 3515, 3559, 3747, 3993, 3999, 4044, 4050, 4172.
`node bin/check-framework.mjs` 41 `ok`, no failure. A search for "active
change" without the helper name found only passages about merging ideas
(226, 241), the `review-solution` text whose `Ref:` names the helper (524),
the `idea.summary` fact describing that same check (3489), and the helper
itself; none needs a change.

## 4.1 S §7 "Where a commit lands"

Added as a subsection at the end of S §7 (line 414), with provenance for
P. It carries D4's four points: a change's commits in its worktree on
`change/<name>`; `ideas` commits by B3's checkout-less method
(`hash-object`, temporary index, `read-tree`, `update-index`, `write-tree`,
`commit-tree`, `update-ref` with the old tip as guard); rebuild on a moved
tip only when the new commits touch none of the route's paths, otherwise
stop with nothing lost, name the paths, re-read and write again; the same
rule after a rejected (never forced) push; stop and report after a few
tries with nothing lost; `change.propose`'s route makes one commit on each
branch; and the reason Q4, Q5 and Q6 fall away.

Proof: the paragraph is present and names each point listed in task 4.1.
`node bin/check-framework.mjs` 41 `ok`, no failure.

## 4.2 Drafts and `ideas` commits in F and rule-mechanics

Changed (D3, D4):

- F `follow-ups` rule › "In every action": the route commits onto `ideas`
  without a checkout by S §7; the default branch's `.gitignore` lists
  `ideas/` and `follow-ups/`.
- F `follow-up` helper › "Committing": commits onto `ideas` in the same
  route as the action's records, without a checkout, by S §7 (old-tip
  guard, path-overlap rebuild rule, stop with nothing lost). Kit source:
  the first A1d point is settled by P (S §7); the other two stay A1d's.
- F `kit-update`: Definition and Effects write and commit the two
  `.gitignore` lines; Kit source carries P's provenance.
- `K/docs/rule-mechanics.md` line 125: the "not designed" sentence is
  replaced by a pointer to S §7.

Proof: `node bin/check-framework.mjs` 41 `ok`, no failure. `grep -n "not
designed; whoever builds it decides" K/docs/rule-mechanics.md`: no hit
(exit 1).

## 5.1 Withdrawn changes stay reachable

Changed in F `branch-cleanup` (D5): Definition adds the one exception to
"An unmerged branch is listed and never removed" (on the owner's release
naming a withdrawn change: create and verify `archive/change/<name>` at the
observed tip, publish it first where the change branch was published, then
remove `change/<name>` and its worktree under every other guard;
`archive/` branches never removed and not active changes). Effects state
the same sequence and that a failed archive step keeps the change branch.
Kit source carries P's provenance.

Proof: `node bin/check-framework.mjs` 41 `ok`, no failure. "An unmerged
branch is listed and never removed" is kept (now followed by the one
exception) and "`archive` prefixes are refused" is unchanged.

## 6.1 The answers to Q2 to Q9 (Automated Evidence 5)

`grep -n` in F and S for each D6 sentence; each is found once, in the
place D6 names:

| Q | Place | Line | Provenance |
|---|---|---|---|
| Q2 | `branch-cleanup` Effects, after "is kept as it is and reported with the reason." | F 3686 | `branch-cleanup` Kit source |
| Q3 | `integrate` Definition, after "runs `branch-cleanup` in its local-only mode with the default branch and the merge it was given." | F 3806 | `integrate` Kit source |
| Q4–Q6 | S §7 "Where a commit lands" (reason) | S 442 | S §7 subsection header (item P) |
| Q7 | `branch-cleanup` Definition, after "no unresolved Git operation." | F 3683 | `branch-cleanup` Kit source |
| Q8 | `sessions.cleanup` › "From where", at the end | F 1938 | `sessions.cleanup` Kit source (1981) |
| Q9 | `branch-cleanup` Effects, after "may fast-forward an idle, clean primary checkout that is not the caller." | F 3686 | `branch-cleanup` Kit source |

Each provenance note cites the owner's answer (a), 2026-11-18, the A4b
owner file's section "Sessions that share the primary checkout (Q2 to
Q9)" and design D6. `node bin/check-framework.mjs` 41 `ok`, no failure.

## 7.1 One label command (Automated Evidence 3)

Changed in F (D7): command `session` Definition lists eight operations
(`start`, `branch`, `send`, `return`, `wait`, `read`, `find`, `close`) and
says the label is read and written by command `session-label`; `start`
steps 3 and 4 store and name the label through `session-label`; the
`label` paragraph and its name block are removed from `session` (the
removed text is kept at `evidence/removed-session-label-paragraph.md` for
review) and its content moved into `session-label` as "The session's name";
the `label` sentence is removed from Effects; Kit source notes the move.
`session-label`: "Where it is kept" now says the label is read and written
only through this command, and the `.osgk-session-label` fallback sentence
is removed with nothing in its place; Effects add the name; Kit source
records the move and the removed fallback. `sessions.planner` › "No state
line" and `sessions.planner-session` › "An idea has one too" now cite
command `session-label`.

Proof: from K,
`grep -rn -E 'osgk session label|command .session., .label.|`label` operation|osgk-session-label' .`
gives no hit (not even in `docs/framework-history.md`). Command
`session`'s operation list has eight operations without `label`.
`node bin/check-framework.mjs` 41 `ok`, no failure.

## 7.2 `K/docs/harness-adapters.md`

The first cell of rows 41, 42, 69, 111 and 112 changed from `label` to
`session-label`, and row 71's "By the gap named for `label`" now names
`session-label`. Nothing else in the file changed (`git diff --stat`: 6
lines changed, 6 removed).

Proof: `grep -n "| \`label\` |" K/docs/harness-adapters.md` gives no hit
(exit 1).

## 8.1 Principle 15

`K/docs/principles.md` principle 15 replaced with design D8's quotation,
word for word (list indentation of the file kept).

Proof: the principle reads as D8's text. Its only mention of the default
branch is the reason a change is not planned there, and it no longer says
the change folder is created on the default branch or that option 3 moves
change planners out of the primary checkout.

## 8.2 IR §3.2 and §3.7 to §3.10

Changed in `K/docs/infrastructure-requirements.md` as D8's IR list says:

- §3.2 "Where things live in git": "Each change on its own branch, ideas
  on `ideas`"; "Records never move" names the change's branch and worktree;
  "The branch and worktree come at meaning approval"; new bullet "Drafts
  stay off the default branch" (D3).
- §3.2 "How an idea moves through git": item 3 commits on `change/<name>`
  and on `ideas`, the change's commit first and the `ideas` commit naming
  it; item 4 adds `archive/change/<name>` for a change withdrawn after it
  was created; "Reading and writing need no checkout" names B3's method;
  "Concurrent writers" states D4's old-tip guard and path-overlap rule;
  "Readers know about it" adds `active-changes`; "Meaning reaches the
  default branch through the change" says it does so at completion.
- §3.7: the Write-the-plan bullet gains "; then replaced (2026-11-17, option
  3 of the placement decision): the branch, worktree and folder at
  `change.propose`"; a new bullet records planning on the default branch,
  forking at execution (2026-10-25), as superseded.
- §3.8: the departure bullet says the branch, worktree and folder are
  created at `change.propose`; the `ideas` bullet adds that active changes
  are read from `change/*` branches.
- §3.9: "Propose writes the meaning …" creates the branch and worktree and
  the folder in it; "`change.execute` creates the branch and worktree" is
  gone; "A sequence item's status is derived" reads active changes through
  `active-changes`.
- §3.10: "the worktree at meaning approval"; step 2 commits onto `ideas`
  "without a checkout (3.2)"; "A transition that commits on two branches"
  names `change/<name>` and `ideas`.

Proof: Automated Evidence 2's patterns over IR: one hit, line 340, in the
new §3.7 bullet that records the earlier design as superseded (allowed).
`grep -n "each commit naming the other" K/docs/infrastructure-requirements.md`:
no hit (exit 1). The remaining "default branch" mentions in IR concern
`ideas` being orphan, completion, `.gitignore`, readers and §3.7 history.

## 9.1 Worked examples

Changed under `K/templates/examples/` (D8 "Worked examples"):

- `idea-ledger-run.md` (223, 262), `idea-ledger/review.md` (26),
  `idea-ledger/disposition.md` (22): the proposal and design at `2f7d8c4`
  on `change/export-footnotes`; "created the branch `change/export-footnotes`
  from `main` at `e5f3a02`, its worktree, and the change folder
  `openspec/changes/export-footnotes/` there at `2f7d8c4` …".
- `idea-ledger-run.md` (232) and `idea-ledger/review.md` (35): "(none;
  `active-changes` lists no change branch)".
- `change-ledger-run.md` (54, 97), `change-ledger/review.md` (27): "on
  `change/export-footnotes`".
- `change-ledger/completion.md` (21, 24, 33) and `change-ledger-run.md`
  (405, 408, 417): "`main` at `e5f3a02`".
- `timeline.md`: item 7's commit on `change/export-footnotes`; the change
  heading "(branch `change/export-footnotes`; …)"; item 13's merge parents
  "`e5f3a02` then `1f6b3d7`". Extra passage found by the search: item 7's
  "Writes: … on `main`, `openspec/changes/export-footnotes/` …" now says the
  folder is on `change/export-footnotes`, created from `main` at `e5f3a02`
  with its worktree, and that `main` does not move until the merge.

Each changed line of a single-entry file is present word for word in its
`-run.md` copy (checked by script for review, disposition and completion).

Proof: `grep -rn "on \`main\`" K/templates/examples` gives no hit for
`2f7d8c4` or `4a1c9e7`; `grep -rn "main\` at \`6c0d2b8" K/templates/examples`
and `grep -rn "openspec list" K/templates/examples` give no hit;
`node bin/check-server.mjs` prints `0 problems`.

## 10.1 Delivery checked

All commands ran from K unless stated, after every edit including the
rewrite pass below.

### Automated Evidence 1: the design text checks clean

- `node bin/check-framework.mjs`: exit 0, 41 `ok` lines, 0 other lines.
- `node bin/check-server.mjs`: `0 problems`.
- Result: met.

### Automated Evidence 2: no adopted passage plans a change on the default branch

`grep -rn -i -E` over `framework.md schema docs/principles.md
docs/infrastructure-requirements.md docs/rule-mechanics.md templates` for
each listed pattern, plus `on .main.` with `2f7d8c4|4a1c9e7`, and
`grep -rn "openspec list" templates/examples`:

- One hit: `docs/infrastructure-requirements.md:340`, pattern `change
  folder[^.]{0,80}default branch`, in the new IR §3.7 bullet that records
  "planning on the default branch, forking at execution (2026-10-25)" as
  superseded. Allowed exception (IR §3.7 history).
- The `change.propose` Notes paragraph (F 593) and the
  `sessions.planner-session` Kit source (F 1602) describe the earlier
  design in provenance fields; neither matches a listed pattern.
- No other hit. No example names the active changes by `openspec list`.
- Result: met.

### Automated Evidence 3: one label command, and no fallback

- `grep -rn -E 'osgk session label|command .session., .label.|`label` operation|osgk-session-label' .`:
  no hit anywhere in K, including `docs/framework-history.md`.
- Command `session`: "It has eight operations: `start`, `branch`, `send`,
  `return`, `wait`, `read`, `find` and `close`."
- Result: met.

### Automated Evidence 4: every passage of design D8 is changed

`git diff --cached --stat 0d9942017e91` (the base) lists 13 files under K
and the change folder only; `git diff --cached --name-only` filtered for
paths outside `openspec-kit2/` and this change folder gives nothing.
`git diff --cached --check <merge-base>` is clean.

D8 passage → where its change is recorded above:

| D8 passage | Task |
|---|---|
| F `change.propose` Purpose, `approve-meaning`, `write-meaning` (`Mutates:`, `Blocked if:`, `Ref:`, re-entry), `meaning written` Information, Notes | 2.1 |
| F `review.planning` (~953) | 2.3 |
| F `sessions.planner-session` "A change's commands run in its worktree" and Kit source | 2.3 |
| F `change.write` "What it does not do" and admission | 2.3 |
| F `worktree` Definition, Effects, Kit source | 2.2 |
| F `target-creation-check` | 2.3 |
| F Information `change` and `change-ledger` Location | 2.3 |
| F `session` › `find` overview | 3.2 |
| F helper `active-changes`; `project-context`; `project.inventory`; `review-solution` `Ref:`; `sequence-status`; `sequence.item-status`; `routing.target`; `objective-sound`; "Reading related ideas"; "Choose the primary target"; "Orphaned follow-ups"; `follow-up list --orphaned` | 3.1, 3.2 |
| F `follow-ups` rule › "In every action"; `follow-up` "Committing" and Kit source; `kit-update` | 4.2 |
| F `branch-cleanup` withdrawn-change exception | 5.1 |
| F Q2 to Q9 in `branch-cleanup`, `integrate`, `sessions.cleanup` | 6.1 |
| F labels: `sessions.planner` "No state line"; `sessions.planner-session` "An idea has one too"; `session` Definition, `start` step 4, `label` paragraph, Effects, Kit source; `session-label` | 7.1 |
| S §7 "Where a commit lands"; §3 `act`; §1 | 4.1, 2.4 |
| `K/docs/principles.md` principle 15 | 8.1 |
| IR §3.2, §3.7, §3.8, §3.9, §3.10 | 8.2 |
| `K/docs/rule-mechanics.md` ~125 | 4.2 |
| `K/docs/harness-adapters.md` `label` rows | 7.2 |
| Worked examples (seven files) | 9.1 |

Extra passages found by the searches, each changed the same way:

- F `change.propose` › `target-name`: "the change's branch and folder are
  created under it at once" (2.1).
- F `change.propose` › `withdraw` route Information: "no change branch,
  worktree or folder is created" (2.1).
- F `worktree` transfer sentence: reuses the worktree, creating it only at
  `write-meaning` (2.2).
- S §3 `act`: one sentence that the folder is written inside the worktree
  and the route commits it there (2.4).
- `K/docs/harness-adapters.md` row 71: "By the gap named for
  `session-label`" (7.2; the task lists line 71).
- `timeline.md` item 7's "Writes: … on `main` …" (9.1).
- IR §3.10 step 2's "commits onto `ideas` … without a checkout (3.2)" and
  §3.9's "`change.write` writes the specs and tasks from them there" (8.2).

Passages searched and left unchanged, with the reason: F's other "default
branch" mentions (integration, cleanup, session start in the primary
checkout, target-creation observation, `admission`, `session` checks) do not
place a change's planning; F `sessions.launches` "Where a session runs"
already runs every non-planner session of a change in its worktree;
`K/docs/harness-adapters.md` lines 3 and 5 ("the operations of command
`session`") were left as the design's "nothing else in that file changes"
requires.

Result: met.

### Automated Evidence 5: Q2 to Q9 are recorded

See 6.1: each Q2, Q3, Q7, Q8 and Q9 sentence is found once (`grep -c` = 1
for each), in the place D6 names, with provenance in the item's Kit source;
the Q4 to Q6 reason is in S §7 (`grep -c "Q4 (commit only one's own
paths)"` = 1). Result: met.

### Automated Evidence 6: the plan validates

`openspec validate adopt-placement-decision --strict` (from the worktree
root): "Change 'adopt-placement-decision' is valid" (`skip_specs` info
line). Result: met.

### Writing pass on the new text

A same-context rewrite pass ran over the materially new passages in this
conversation. Two were simplified: the last sentence of `active-changes`'
Definition (it also now says a change becomes active with the first commit
on its branch, which matches the `session` overview; the earlier wording
said "the commit that creates its branch", but creating the branch makes
no commit) and the `follow-up` › "Committing" sentence, split in two.
Retained as written: principle 15 (D8's quotation), the D6 sentences (the
owner's adopted wording), S §7 (D4's points, already one per bullet), the
`write-meaning` re-entry text and `Blocked if:` (the precise conditions D1
defines), the `branch-cleanup` exception (an ordered guard sequence), and
the `session-label` name paragraphs (moved word for word). Both checkers
were rerun after the pass: 41 `ok`, `0 problems`.

### Agent-behaviour surfaces and specs

No live check: K governs no installed agent (design, "Agent-behaviour
surfaces"). `skip_specs: true` holds: delivery changed only K's design
text, and no accepted behaviour contract under `openspec/specs/` changed.
Independent review and Human Acceptance 1 are pending.

## Change Review round 1 corrections

Base: `227523bc8` (`update:`), which succeeds the reviewed `execute:`
`b8360088f`. The entries above are the history of the first delivery and
stay as they are. Line numbers below are at this delivery.

### 11.1 RF2 and RF7: anchored lines and the placement sentence

- F `follow-ups` rule › "In every action" (F:236): the lines read
  `/ideas/` and `/follow-ups/`, "anchored at the repository root"; D3's
  placement sentence added: "A draft is written in the checkout of the
  target it belongs to: the primary checkout for an idea's records and
  follow-ups, and the change's worktree for a change's follow-ups."
- F `kit-update` Definition (F:3857) and Effects (F:3860): the anchored
  lines; the Definition says why they are anchored.
- IR §3.2 "Drafts stay off the default branch" (IR:161): the anchored lines
  and the same placement sentence.
- Proof: `grep -n -i gitignore K/framework.md K/docs/infrastructure-requirements.md`
  shows only `/ideas/` and `/follow-ups/` (F:236, 3857, 3860; IR:161-162;
  F:3863 names no line). The placement sentence is found once in F and once
  in IR (IR counted with line breaks joined). Result: met.

### 11.2 RF1: uncommitted drafts

- F `follow-ups` rule › "In every action" (F:236) and `follow-up` ›
  "Committing" (F:3755): the claim that the next action reports
  uncommitted drafts through "Governed commits" is replaced. Each now says
  `git status` and fact `git.changes` do not show the ignored paths, the
  next action reads the draft paths themselves, and how it does so is left
  open for roadmap item A1d (command `follow-up`). The wording avoids the
  words "Kit source", which the checker forbids on a rendered card (see
  11.9).
- `follow-up` Kit source (F:3761): A1d's open point now covers "idea drafts
  as well as follow-up files", citing D3 and RF1.
- Rule "Governed commits" (F:1513): one added sentence names the ignored
  paths `/ideas/` and `/follow-ups/` as outside `git.changes` and points at
  A1d's open point.
- Proof: `grep -n '"Governed commits"' K/framework.md` finds only F:236,
  where the rule is named as a rule that does *not* show drafts. "Committing"
  no longer cites it. No other passage in K says uncommitted drafts are
  reported through it (`grep -rn -i -E "reports them as a finding|stay
  uncommitted"`). Result: met.

### 11.3 RF3: `branch-cleanup` for a withdrawn change

- Definition (F `branch-cleanup`): "Acts only after verified integration"
  now opens "Except for a withdrawn change (below)". "Under every other
  guard" is replaced by the guards that apply to a withdrawn change: the
  archive branch verified at the observed tip, a clean worktree of that
  branch, no recovery artifacts, no other worktree or running session
  needing the branch, and no unresolved Git operation. A new sentence says
  the integration guards (completion tip, accepted checkpoint, exact
  parents) do not apply, since the branch is unmerged.
- Effects: the local `change/<name>` is deleted with force, only after the
  archive branch has been verified at the same tip; the remote copy only
  when its tip is the one observed. Publication of the archive branch still
  comes first.
- Proof: "under every other guard" no longer appears in `branch-cleanup`
  (`grep -c` over the item = 0); the Effects state the forced local delete
  and its condition. Result: met.

### 11.4 RF4: the examples name the idea at `a6c91d2`

- Changed `9b3e5f1` to `a6c91d2` (timeline item 6's commit, the last
  `ideas` commit before the transition) on these lines of
  `K/templates/examples/`: `timeline.md:26` (item 8),
  `change-ledger/origin.md:13,20`, `change-ledger-run.md:18,25`,
  `idea-ledger/review.md:14`, `idea-ledger-run.md:211,262`,
  `idea-ledger/disposition.md:22`, `idea-run.md:147`.
- Unchanged: `timeline.md:22` (item 7, the commit itself), and the change
  ledger review entry, which reads `ideas` at `9b3e5f1` after the
  transition: `change-ledger/review.md:27` and `change-ledger-run.md:97`
  (baseline). Extra passage in the same review entry, left unchanged for
  the same reason: `change-ledger/review.md:30` and `change-ledger-run.md:100`
  ("the reviewer saw the planning records on the `ideas` branch at
  `9b3e5f1`"), a later read of the commit.
- Word-for-word copies: every non-empty line of `change-ledger/origin.md`,
  `change-ledger/review.md`, `idea-ledger/review.md` and
  `idea-ledger/disposition.md` is found verbatim in its `-run.md`, except
  the files' own header comments, as before.
- Proof: `grep -rn 9b3e5f1 K/templates/examples` gives `timeline.md:22`,
  `change-ledger/review.md:27,30` and `change-ledger-run.md:97,100` only,
  all in timeline item 7 or the change ledger review entry.
  `node bin/check-server.mjs`: `0 problems`. Result: met.

### 11.5 RF5: the withdrawn-change window

The same rule, from D2, is stated in four passages: a change withdrawn
after it was created counts as active until `branch-cleanup`, on the
owner's release, has moved its tip to `archive/change/<name>` and removed
`change/<name>`.

- `active-changes` Definition: the rule, "until then it is listed like any
  other", no withdrawal record to read, and the window as a stated limit of
  the result.
- `session` overview (F:4172): "until it is archived, or, when it is
  withdrawn, until `branch-cleanup` has moved its tip to
  `archive/change/<name>` on the owner's release (`active-changes`)".
- `routing.follow-up-outcomes` › "Orphaned follow-ups" (F:1460): the rule,
  and "only then do its open follow-ups become orphaned".
- `follow-up list --orphaned` (F:3747): the rule, and its open follow-ups
  are listed only after that.
- Proof: `grep -n "archived or withdrawn" K/framework.md` gives no hit. The
  rule's sentence is found three times (`grep -c` = 3), and the overview
  states it in its own words with the cleanup condition. Result: met.

### 11.6 RF6: `target-creation-check` at `write-meaning`

- `write-meaning` (F:540): after the definition of the change's own branch,
  "Helper `target-creation-check` runs here only on a first run, before
  `worktree`, and treats this change's own branch as reuse, not a
  collision; a rerun after an interrupted first run still checks for every
  other collision. On re-entry it does not run: that is work on an existing
  target." The step's `Ref:` adds the helper.
- `target-creation-check` Definition (F:4270): runs at `write-meaning` only
  on a first run, treats the change's own branch (as `write-meaning`
  defines it) as reuse, not a collision, and does not run on re-entry.
- Rule "Before creating a target" (F:1248): the same, in one sentence.
- Proof: the three passages agree (`grep -n -o "only on a first run[^.]*"`
  finds F:540, F:1248, F:4270, each with first run, own branch as reuse,
  no run on re-entry). Result: met.

### 11.7 RF7: where `change.propose`'s `ideas` drafts are written

- `write-meaning` (F:540), at the end of the step: the change folder and
  the origin entry are written in the worktree; "The idea's drafts (its
  review entries, its `became` disposition and the follow-ups it settles)
  are written in the primary checkout, the idea's place, even when `osgk
  follow-up done` runs from the change's worktree; the route's command
  reads each draft from the checkout it was written in."
- `meaning written` route, Information, `idea-ledger` disposition bullet:
  written in the primary checkout, like the review entries and the settled
  follow-ups, even when `osgk follow-up done` runs from the worktree, and
  the route's command reads each of them there. The `change-ledger` bullet
  already said "in the change's worktree on `change/<name>`".
- S §7 "Where a commit lands", `change.propose` bullet: D3's placement
  sentence, then the same split and reading rule.
- Proof: the sentence "the route's command reads each draft from the
  checkout it was written in" is found once in F's `change.propose` and once
  in S §7 (S counted with line breaks joined). Result: met.
- Note: S §7 gains the sentence as part of its existing `change.propose`
  bullet, with the placement sentence before it, rather than as a new
  paragraph.

### 11.8 RF8: how the label is written

- `session` › `start` (F:4100-4101): step 3 stores the label "by
  `session-label`'s rules, through its adapter (`session-label` acts only on
  the calling session)"; step 4 names the session "by `session-label`'s
  rules ("The session's name"), through its adapter". Step 4 also said
  "through `session-label`", so it is changed the same way (extra passage).
- `session-label` › "Where it is kept" (F:4222): read and written only
  through `osgk`, this command for the calling session and `session start`
  for the session it starts, by this command's rules.
- `K/docs/harness-adapters.md` intro: both opening sentences name commands
  `session` and `session-label`. Line numbers: D8 and the task say lines 1
  and 5; line 1 is the title, and the two sentences are on lines 3 and 5
  (the lines the 10.1 entry named), so those are the ones changed.
- Proof: ``grep -n "through `session-label`" K/framework.md`` gives no hit
  anywhere, so none in `session start`; the harness-adapters intro names
  `session-label`. Result: met.

### 11.9 Automated Evidence 1 to 6, rerun

All commands ran from K unless stated, after every edit of tasks 11.1 to
11.8, including the writing pass below. Base for the diff: `227523bc8`.

- **Automated Evidence 1.** `node bin/check-framework.mjs`: exit 0, 41 `ok`
  lines, no other line. `node bin/check-server.mjs`: `0 problems`.
  The first run failed twice, and both were ordinary defects in this
  delivery's wording, fixed before the rerun: (a) the `meaning written`
  route's `idea-ledger` bullet said "the idea's review entries", which the
  checker reads as the route writing record `review`; the bullet now says
  "with the idea's other drafts" and points at `write-meaning`. (b) The
  new sentences in the `follow-ups` rule, rule "Governed commits" and
  `follow-up` › "Committing" named "Kit source", which must not appear on
  a rendered card; they now say "left open for roadmap item A1d". Result:
  met.
- **Automated Evidence 2.** Each listed pattern with `grep -rn -i -E` over
  `framework.md schema docs/principles.md docs/infrastructure-requirements.md
  docs/rule-mechanics.md templates`, plus `on .main.` with
  `2f7d8c4|4a1c9e7`, and `grep -rn "openspec list" templates/examples`. One
  hit, as in 10.1: IR:343 (the line moved from 340 with 11.1's added lines),
  pattern `change folder[^.]{0,80}default branch`, in the IR §3.7 bullet
  that records the earlier design as superseded. Allowed exception. Result:
  met.
- **Automated Evidence 3.** The label search gives no hit anywhere in K.
  Command `session`: "It has eight operations: `start`, `branch`, `send`,
  `return`, `wait`, `read`, `find` and `close`." Result: met.
- **Automated Evidence 4.** `git diff --name-only 227523bc8` lists 11 files
  under K and this change's `evidence.md` and `tasks.md`; none outside K
  and this change folder. `git diff --check 227523bc8` is clean. Each
  passage of D8's "Change Review round 1 corrections" block → its entry:
  RF1, RF2, RF7 (D3) → 11.1, 11.2; RF3 → 11.3; RF4 → 11.4; RF5 → 11.5;
  RF6 → 11.6; RF7 (D1, S §7) → 11.7; RF8 → 11.8. Extra passages, each
  listed in its entry: `kit-update` Effects' line names (11.1); the
  `follow-up` Kit source's A1d sentence (11.2); `change-ledger/review.md:30`
  and `change-ledger-run.md:100`, left at `9b3e5f1` (11.4); `session` ›
  `start` step 4 (11.8); the `write-meaning` `Ref:` line, which now names
  `target-creation-check` (11.6). Result: met.
- **Automated Evidence 5.** Each Q2, Q3, Q7, Q8 and Q9 sentence: `grep -c
  -F` in F = 1. The Q7 sentence still follows "no unresolved Git
  operation." in `branch-cleanup`'s Definition. The Q4 to Q6 reason: `grep
  -c "Q4 (commit only one's own paths)" schema/action-schema.md` = 1.
  Result: met.
- **Automated Evidence 6.** `openspec validate adopt-placement-decision
  --strict`, from the worktree root: "Change 'adopt-placement-decision' is
  valid", with the `skip_specs` info line. Result: met.

**Writing pass.** A same-context rewrite pass ran over the new sentences
of 11.1 to 11.8. One sentence was rewritten: the `follow-ups` rule's
sentence on what `git status` shows is now two plain sentences. The others
are kept as written, because they state exact guards, conditions or
identifiers from D1 to D7 (the withdrawn-change guards, the first-run rule,
the window rule, the draft placement). Both checkers were rerun after the
pass: 41 `ok`, `0 problems`.

**Specs and agent surfaces.** `skip_specs: true` still holds: only K's
design text changed. No live check (design, "Agent-behaviour surfaces").
Independent review and Human Acceptance 1 remain pending.

## Change Complete (2026-11-18)

### Completion guards

- **A:** `6a1206432df8e84e939dc32317dec21852a7de9d` (`execute:` Change
  Review round 2 record), clean worktree on `change/adopt-placement-decision`.
- **T:** `origin/main@0d9942017e918d89488302fbd66c4987e6ade660`, also the
  merge base. Local `main` (`001383614`) is one docs commit ahead of
  `origin/main`, outside this change's paths; it is not touched.
- **Review record:** `findings.md`, Change Review round 2: stable, covering
  delivery `3fa8a72ff`; `6a1206432` adds only that record. No blockers.
- **Acceptance:** Human Acceptance 1 passed ("Ok approve and complete",
  2026-11-18). Automated Evidence 1 to 6: met (round 2 table).
- **Diagnostics:** `status` reports `isPlanningComplete: true`; apply
  reports 26 of 26 tasks done; `validate --strict` valid with the
  `skip_specs` info line.
- **Specs:** `skip_specs: true`, no delta files, delivery changes only K
  design text and this change folder. No accepted spec is synchronized.
- **Links:** one internal link (`proposal.md` → `confirmed-meaning.md`, a
  sibling), unchanged by the move; no reference-style, angle-bracket or
  image links. No incoming link or executable dependency names the active
  change path. No link rewrite is needed.
- **Recovery tips:** none.

### Origin item status

- **Item:** `roadmaps/action-framework/roadmap.md`, heading
  "### P. Where ideas and changes live in Git", read at **T** with
  `git show`; the file at A is identical to **T**.
- **Edit unit:** the single line `- **Status:** Proposed.` replaced by
  `- **Status:** Done; [adopt-placement-decision](../../openspec/changes/archive/2026-11-18-adopt-placement-decision/).`
- **Preparation-entry state:** the file existed, clean, sha256
  `042374c2a4bf9d9ada553f9ee6e540913ff903e7f00d63a1f76d87d5d9f6bf81`
  (copy kept outside the repository).

### Practice archive and pre-integration check

- First run: `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change
  adopt-placement-decision --target-ref 0d9942017e91… --run-integration-check
  --roadmap-file roadmaps/action-framework/roadmap.md --json` was killed by
  the agent tool's 120 s time limit (Completion's own invocation, not a
  rehearsal result). Its temporary integration-check worktree at **T**
  (`/tmp/osgk-integration-check-54b32d20-…`) was removed with
  `git worktree remove --force` and `git worktree prune`. The prepared
  roadmap bytes were unchanged.
- Rerun, same arguments, longer limit: `passed` in 2 min 6 s. Paths: none.
  Whitespace: `synchronized-specs` and `prospective-integration` checks
  exit 0, no findings. `specCombination`: `passed`, no comparisons.
- **integrationCheck:** `pass`; checked tree
  `7a42f896fef4409627b6ab1180199166337f609e` on **T**
  `0d9942017e91…`; one run (declaration from **T**, same on the branch),
  `node scripts/pre-integration-check.mjs`, exit 0, 120546 ms, declaration
  digest `8064a6c3b1e4…`.
- **Saved rehearsal JSON:** `/tmp/apd-complete.LhAY/rehearsal.json`
  (sha256 `7efd8358a41be4acdffb25feee27a32e23af74fd003820e10eb1d9f600f9caad`).

### Archive

- `node .openspec-kit/bin/openspec-native.mjs archive adopt-placement-decision --json --yes`:
  exit 0, `archivedAs: 2026-11-18-adopt-placement-decision`,
  `specsUpdated: false`, no warnings.
- `--compare-synced /tmp/apd-complete.LhAY/rehearsal.json`: `passed`, no
  paths.
- No active `openspec/changes/adopt-placement-decision/` remains; the change
  is present only at `openspec/changes/archive/2026-11-18-adopt-placement-decision/`.
- `validate --specs --strict`: 29 passed, 0 failed.
- Links: the internal `confirmed-meaning.md` link and the roadmap's item P
  archive link both resolve. No rewrite was applied.
- Roadmap: the item P Done Status entry is the only roadmap write. The
  Roadmap Develop lane reconciles the rest of item P separately, using the
  proposal's "Notes for the Roadmap Develop lane".

### Before integration

- **T** refetched: `origin/main@0d9942017e91…`, unchanged and an ancestor of
  **C**, so the integrated tree **I** is **C**'s tree. No spec path changed
  on **T** since the rehearsal.
- Used-packet drift check: not applicable; the proposal records that no
  improvement packet is used, edited or given a disposition.
- Overlap: no other active change folder; the only other remote
  `change/*` branch (`origin/change/report-only-ci`) is merged into
  `origin/main`. No incoming links or recovery state.
- Pre-integration gate: `./osgk integration-check run --ref <throwaway
  T+C commit> --practice /tmp/apd-complete.LhAY/rehearsal.json`.
  Pre-integration check: reused from
  `7a42f896fef4409627b6ab1180199166337f609e` (**X**), reason
  `only-evidence-differs`; declaration `8064a6c3b1e4…`, command
  `node scripts/pre-integration-check.mjs`. It is not described as a new
  pass. The gate is rerun on the final **I** after this record is added.
