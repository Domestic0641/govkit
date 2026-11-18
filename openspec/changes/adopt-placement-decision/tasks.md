# Tasks

Short names as in `design.md`: K is `openspec-kit2/`, F is
`K/framework.md`, S is `K/schema/action-schema.md`, IR is
`K/docs/infrastructure-requirements.md`. Run every command from this
change's worktree. Record results in `evidence.md`.

## 1. Start state

- [ ] 1.1 Record the start state in `evidence.md`: branch, HEAD, a clean
  K, and from K `node bin/check-framework.mjs` (41 `ok`, no failure) and
  `node bin/check-server.mjs` (`0 problems`). Proof: the two outputs
  recorded; any other result stops the work and goes to the planner.

## 2. A change forks at meaning approval (design D1 and D8, "F, change planning and placement")

- [ ] 2.1 Rewrite `change.propose` as D1 and D8 item 1 say: Purpose,
  `approve-meaning`'s "State what approval does", `write-meaning` (runs
  `worktree`, creating or reusing the branch and worktree, and writes
  inside the worktree; re-entry reuses them and rewrites the proposal and
  design whole; `Mutates:`; `Blocked if:` only on `archive/change/<name>`
  or a `change/<name>` branch or folder that is not this change's own, as
  D1 "Re-entry and an interrupted run" defines it; `Ref:`), the `meaning
  written` route's Information, and provenance in its Notes or Kit source.
  Proof: `node bin/check-framework.mjs` clean; the item names no
  default-branch placement for the change folder; `write-meaning` blocks
  neither re-entry nor the empty branch of an interrupted first run.
- [ ] 2.2 Rewrite the `worktree` helper (Definition, Effects, Kit source)
  as D1 and D8 item 5 say: created at `write-meaning`, verified and reused
  at execution entry, a missing branch or worktree a blocker there. Proof:
  the checker is clean; the helper no longer says it creates at execution.
- [ ] 2.3 Change the remaining placement passages of D8 items 2, 3, 4, 6
  and 7: `review.planning` (~953), `sessions.planner-session` "A change's
  commands run in its worktree" and its Kit source, `change.write` "What it
  does not do", `target-creation-check`, and the Locations of Information
  `change` and `change-ledger`. Proof: the checker is clean, and
  Automated Evidence 2's searches over F give no hit outside provenance.
- [ ] 2.4 Extend S as D8 "S" says: §3 `act`'s exception adds "and, at
  `change.propose`'s `write-meaning`, the change's branch and worktree,
  through helper `worktree`", with provenance for P; §1's consequence "Act
  steps mutate the worktree; they never commit" points at that exception.
  Proof: S §1 and §3 no longer contradict D1; `node bin/check-framework.mjs`
  is clean.

## 3. Active changes read from their branches (design D2)

- [ ] 3.1 Add helper `active-changes` to F's Commands catalogue in its
  alphabetical place, with Kind `helper`, Status `draft`, the Definition of
  D2 (what it lists, how it reads without a checkout, the fetch under the
  policy, the cross-host limit, `archive/` excluded, and the one
  definition of "the active changes"), the Effects D2 words ("No
  working-tree, record or branch write; under a policy that permits remote
  reads, its fetch updates remote-tracking refs."), and a Kit source naming
  item P and the placement decision's condition 1.
  Proof: the checker is clean, including the render checks.
- [ ] 3.2 Point the readers at it as D8 "F, reading active changes" lists:
  `project-context`, `project.inventory`, `change.propose` ›
  `review-solution` (`Ref:`), `sequence-status`, `sequence.item-status`,
  `routing.target` › "Resolving a reference", the `session` overview's
  targets underway (D8 item 8), `idea.intent` › `objective-sound`, the rule
  paragraph "Reading related ideas", the `follow-ups` rule › "Choose the
  primary target", and the orphan check in `routing.follow-up-outcomes` ›
  "Orphaned follow-ups" and `follow-up` › `list --orphaned` (a change name
  matches when it names an active change or an archived one). Proof:
  `grep -n "active-changes" F` shows the helper, the definition in
  `project.inventory`, and each reader; the checker is clean.

## 4. Drafts and `ideas` commits (design D3 and D4)

- [ ] 4.1 Add S §7 "Where a commit lands" with the four points of D4,
  including the reason Q4, Q5 and Q6 fall away and its provenance. Proof:
  the paragraph is present and names B3's method, the old-tip guard, the
  rebuild on a moved tip only when the new commits touch none of the
  route's paths, the stop and re-read when they do, the same rule after a
  rejected push, and the stop with nothing lost.
- [ ] 4.2 Change F's `follow-ups` rule › "In every action", the `follow-up`
  helper's "Committing" and Kit source (the first A1d point settled; the
  other two stay A1d's), and `kit-update` (the two `.gitignore` lines, D3);
  and replace the "not designed" sentence of `K/docs/rule-mechanics.md`
  (~125) with a pointer to S §7. Proof: the checker is clean; `grep -n "not
  designed; whoever builds it decides" K/docs/rule-mechanics.md` gives no
  hit.

## 5. Withdrawn changes stay reachable (design D5)

- [ ] 5.1 Add D5's exception to `branch-cleanup`'s Definition and Effects:
  on the owner's release naming a withdrawn change, `archive/change/<name>`
  is created and verified at the observed tip (and published first where
  the change branch was published), then `change/<name>` and its worktree
  are removed under every other guard. Proof: the checker is clean; the
  text keeps "An unmerged branch is listed and never removed" for every
  other branch, and the refusal of `archive` prefixes.

## 6. The answers to Q2 to Q9 (design D6)

- [ ] 6.1 Insert the Q2, Q7 and Q9 sentences in `branch-cleanup`, the Q3
  sentence in `integrate` and the Q8 sentence in `sessions.cleanup` › "From
  where", each in the place D6 names and with its provenance in the item's
  Kit source. Proof: Automated Evidence 5; the checker is clean.

## 7. One label command (design D7)

- [ ] 7.1 Move the `label` operation's content into `session-label`;
  remove `osgk session label`, the operation from command `session` (list
  of operations, `start` step 4, Effects) and the `.osgk-session-label`
  fallback sentence; change every "command `session`, `label`" to "command
  `session-label`"; note the move in `session`'s Kit source. Proof:
  Automated Evidence 3; the checker is clean.
- [ ] 7.2 Rename the `label` rows of `K/docs/harness-adapters.md` (~41,
  42, 69, 71, 111, 112) to `session-label`, changing nothing else there.
  Proof: `grep -n "| \`label\` |" K/docs/harness-adapters.md` gives no hit.

## 8. Principle 15 and the infrastructure requirements (design D8)

- [ ] 8.1 Replace principle 15 in `K/docs/principles.md` with the text in
  design D8. Proof: the principle reads as D8's quotation, and it no
  longer says the change folder is created on the default branch or that
  option 3 moves change planners out of the primary checkout.
- [ ] 8.2 Restate IR §3.2, §3.7, §3.8, §3.9 and §3.10 as D8's IR list
  says, marking superseded statements in §3.7 rather than deleting them;
  §3.2 item 3 says the `ideas` commit names the change's commit, and
  "Concurrent writers" states D4's path-overlap rule. Proof: Automated
  Evidence 2's searches over IR give no hit outside §3.7; `grep -n "each
  commit naming the other" K/docs/infrastructure-requirements.md` gives no
  hit.

## 9. The worked examples (design D8, "Worked examples")

- [ ] 9.1 Change the example lines D8 lists in `idea-ledger-run.md`,
  `idea-ledger/review.md`, `idea-ledger/disposition.md`,
  `change-ledger-run.md`, `change-ledger/review.md`,
  `change-ledger/completion.md` and `timeline.md`, including the "active
  changes (none; …)" line of `idea-ledger-run.md` (~232) and
  `idea-ledger/review.md` (~35), keeping each entry and its copy in the
  `-run.md` file word for word the same. Proof: `grep -rn "on \`main\`"
  K/templates/examples` gives no hit for `2f7d8c4` or `4a1c9e7`; `grep -rn
  "main\` at \`6c0d2b8" K/templates/examples` gives no hit; `grep -rn
  "openspec list" K/templates/examples` gives no hit; `node
  bin/check-server.mjs` prints `0 problems`.

## 10. Delivery checked

- [ ] 10.1 Run Automated Evidence 1 to 6 of the proposal and record each
  command and result in `evidence.md`, with D8's passages and every extra
  passage found, each with its disposition. Proof: every expected result is
  met; a result that is not met is fixed inside D8's scope or goes to the
  planner as a blocker.
