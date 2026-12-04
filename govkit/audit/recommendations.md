# Recommendations (step 5)

Made from `needs.md`, `audit/machinery.md`, `audit/framework.md` and
`audit/questions.md`. Nothing here is decided: section 6 lists what the
owner is asked. I checked in the code the facts that sections 1 and 2 rest
on (the loader, the isolation and review constants, the blocked-route
check, the action list, the refusal to commit to a checked-out branch).
The inventory rows themselves are worker output and were not verified one
by one.

## 1. The framework as files, not one document

The old parser reads one `framework.md` (`legacy/bin/lib/framework.mjs`,
`load`, one line). Everything else in it works on the parsed document, not
on the file. So the split is a new loader, not a new parser.

| Part | One file per | Where | The loader builds from it |
|---|---|---|---|
| Actions | action | `cards/<id>.md`, as now | the actions |
| Rules | rule | `rules/<id>.md`, as now, with a two-line head: `Applies:` (`always` or `pasted`) and `Summary:` | the Rules catalogue |
| Records | record | `records/<record>.md`, as now, one `## Entry kind:` heading per kind | the Information catalogue |
| Profiles | all in one | `config/model-roles.yaml` | the Profiles catalogue |
| Shared text | topic | `preamble/<id>.md`: how to work, how to read a step, the default `blocked` and `findings` routes | the preamble topics |
| Commands | none | built from the command table in the entry point | the Commands catalogue |

Left out until proven needed: the Facts catalogue, `fetched` and `linked`
rules, the `Kit source` field, contingent Context and Profile. The parser
and `check()` already accept their absence (`audit/questions.md`, 1E).

Changes the parser needs, all small:

| Change | Where | Why |
|---|---|---|
| A loader that reads the folders above | `load` (now one line) | the split |
| The isolation value | `ISOLATION`, line 58 | the cards say `by independent-review` |
| The review entry's name | line 314 | accept an entry kind ending in `review` (`plan-review`, `delivery-review`) |
| The worker's id | `REVIEW_WORKER`, line 59 | the returning action is `worker` |

The cards then need one fix of their own: a `blocked-route` and a
`findings-route` preamble topic, so `Blocked if` and the `findings` routes
resolve (see gap 1 in section 5).

## 2. Where records live

The old kit never commits to a checked-out branch: `commitFiles` refuses
(`git-store.mjs`, line 350). It kept planning records on an `ideas` branch
that no checkout holds, kept the governing specs on the default branch, and
changed those only through the change's merge. That layout maps onto the
minimal kit directly, and I recommend it:

| Record | Branch | How it gets there | Old kit's equivalent |
|---|---|---|---|
| Capability: Purpose and Wanted; capability ledger; research; follow-ups | a `records` branch, never checked out | `commitFiles`, as it is | the `ideas` branch |
| Capability: Delivered | the default branch, one file per capability | edited on the change's branch by `completion`, arrives with the merge | `openspec/specs/` |
| Plan and plan ledger | the change's branch | ordinary commits in the change's worktree; arrive with the merge | `openspec/changes/<name>/` |

What this buys:

- `git-store.mjs` is reused whole: the guarded commit, the moved-tip
  handling, the publish with retries. Only the branch name changes.
- "The Delivered part has changed underneath" (clause 18) becomes an
  ordinary merge conflict, which `integrate.mjs` already detects.
- The only write to the default branch is the completion merge, which
  already reads the GitHub policy and takes the pull-request route when the
  branch is protected. Protected default branches stop being a problem.
- The Delivered text sits beside the code it governs, where a session
  working outside the kit will see it.

What it costs: a capability record is two files on two branches, and the
Purpose and Wanted parts are read with a command (`git show`), not opened
in the checkout. The constitution's definition still holds (one record,
three parts) but should say that the Delivered part is kept on the default
branch.

The alternative, everything on the default branch, needs new commit code
for a checked-out branch, and a pull request for every approval where the
branch is protected.

Folder names (hard-coded in the old kit; one constant each here):
`capabilities/<name>/` on the records branch, `follow-ups/` on the records
branch, `capabilities/<name>.md` for Delivered and `plans/<name>/` on the
default branch. To be named by the owner with the kit's name.

## 3. Follow-ups: one file each, not one list

The draft keeps follow-ups as lines in one list. The old kit keeps one file
per follow-up, and its conflict guard works per path: two sessions that add
different follow-ups never collide, and two that edit the same one are
stopped. One shared list would collide on every concurrent add. I recommend
one file per follow-up, with the list as a command's output
(`follow-up list`). The file is the line's fields as a header plus the
optional note sections, so context and evidence have a home. This reuses
`follow-ups.mjs` (149 lines) nearly as it is.

## 4. The machinery: reuse, adapt, leave

Sizes are lines of code from `audit/machinery.md`.

**Reuse as it is, or with a renamed constant (about 3,300 lines)**

| Module | Lines | Serves needs |
|---|---|---|
| `lib/git-store.mjs` | 429 | A5, P5, L9, F1: commits without a checkout, reads at a ref, drafts across worktrees |
| `lib/integrate.mjs`, `lib/integrated-tree.mjs`, `lib/github-repository-policy.mjs`, `lib/publish.mjs`, `lib/completion-default.mjs` | 512 | C7: the merge, the policy read, the guarded push (strip the archive-folder paths) |
| `lib/branch-cleanup.mjs`, `lib/cleanup-list.mjs` | 334 | cleanup after C7 |
| `lib/session-adapter.mjs`, `lib/label.mjs`, `lib/target-lock.mjs`, `lib/admission.mjs` | 935 | R4, D4, E2, E3: starting and reading other contexts; one planner per target |
| `lib/model-roles.mjs` | 118 | E6 |
| `lib/git-changes.mjs` | 57 | D1, D2, D6 |
| `lib/integration-check.mjs` | 247 | gap 3 in section 5 |
| `lib/yaml.mjs`, `lib/suggest.mjs`, `lib/output-check.mjs`, `lib/whitespace.mjs`, `lib/govkit.mjs` | 223 | support |
| `session.mjs` (the command) | 930 | E2, E3, R4, D4; names old actions in places |

**Adapt (about 3,500 lines, of which perhaps half survives)**

| Module | Lines | What changes |
|---|---|---|
| `lib/framework.mjs` | 443 | section 1 |
| `lib/render.mjs` | 104 | A1: render from the split files |
| `lib/records.mjs`, `lib/view.mjs`, `record.mjs` | 725 | A2, A3, A8, A9: paths and record names |
| `lib/route.mjs` | 261 | A5: branch name, record paths |
| `lib/follow-ups.mjs`, `follow-up.mjs` | 265 | F1 to F3: target is a capability |
| `lib/ledger.mjs` | 226 | L5, A4: open findings; drop the rounds and coverage queries |
| `lib/dispatch.mjs`, `reviewer-dispatch.mjs` | 471 | R4, R5, D4, D5: isolation read from the plan's line |
| `lib/execute.mjs` | 388 | E1, E3 to E5: packets and evidence; drop the OpenSpec task ticks |
| `lib/change-place.mjs`, `worktree.mjs` | 283 | L8: drop the OpenSpec CLI calls |
| `lib/readiness.mjs` | 181 | L10 to L14: new checks on the same frame |
| `lib/state.mjs` | 155 | L6, L7, C9: which wanted items are ready |
| `lib/chain.mjs` | 107 | R1, C1: the inputs at one commit |
| `lib/research-units.mjs` | 99 | W1: research packets |

**Write new**

| What | Why not reused |
|---|---|
| The action command (`action.mjs`, 1,140 lines, and `action-admission.mjs`, `action-start.mjs`, `change-start.mjs`, `complete*.mjs`: about 2,300 lines) | hard-wired to the 13 old action ids and their records. Rewrite as one small command driven by the card: start (print inputs, card, templates), route (check the records, commit). The old files are the reference. |
| Checks L7, L12, C3, C6 | new needs: dependencies between wanted items; Delivered before and after |
| Tests | the old checkers (about 11,000 lines) name old actions and fixed catalogue ids throughout. Reuse their fixtures (`check-lib/`, 257 lines) and the `git-store` sections of `check-records.mjs`; write small new tests beside each module as it is taken in. |

**Leave (about 3,000 lines, plus the checkers)**

- Everything OpenSpec: `openspec-*.mjs`, `lib/openspec.mjs`,
  `lib/rehearsal.mjs`, `lib/link-inventory.mjs`, `lib/practice-store.mjs`,
  `lib/check-background.mjs`, `lib/integrate-paths.mjs` (spec drift),
  `apply-edits`.
- The idea lifecycle: `idea-state`, `sequence-status`, `lib/trace-table.mjs`,
  `lib/dispose.mjs`, `execution-stop`.
- Parked, useful later: the browser tool (`framework-server.mjs`), the cost
  and time report (`measure.mjs`), the card budget, card delivery in parts,
  `given.mjs`, `install.mjs` and `test-env.mjs` (wanted at cutover, step 9).

## 5. The old framework's guarantees

Of the 188 sections: 21 actions, 72 rules, 44 facts, 36 commands and
helpers, 8 preamble topics, and catalogue entries. The facts and helpers
follow the machinery. The rules and topics sort as follows.

**Covered by a clause, card, rule or template now**

`owner.authority`, `owner.requests`, `owner.overrides` (clause 4 and the
completion entry), `context-rules`, `record-header`, `open-items`,
`follow-ups` and `routing.follow-up-outcomes`, `routing.working-mode` and
`routing.feedback` (always-on rule 4; findings rule),
`planning.minimum-sufficiency`, `planning.protected-meaning`,
`planning.change-boundaries`, `roadmap.sequencing`,
`research.sources-and-depth`, `review.isolation`,
`review.correction-routing`, `recovery.bounded` (execute, Notes),
`verification.observable-completion`, `work.handed-on`, `work.delegation`,
`work.task-size`, `records.privacy` (clause 19, no check).

**Proven gaps: recommended to add**

1. **The default `blocked` and `findings` routes.** Four cards say
   `Blocked if`, and no card or rule says where a blocked action goes or
   what it records. The old kit had one default route for each, stated
   once. Add both as preamble topics: a blocker is a finding line in the
   ledger, and the route returns to `planning` (or stops for the owner when
   only the owner can unblock it).
2. **A limit on correction rounds.** Nothing stops plan review, planning,
   and plan review again from circling. The old kit stopped for the owner
   at the third round (`review.correction-routing`). Add to the findings
   rule: after two rounds of findings on the same plan or delivery, stop
   and ask the owner.
3. **The project's own check before integration.** `completion` merges
   without running anything on the merged result. The old kit ran the
   project's declared check on the tree the merge would produce
   (`lib/integration-check.mjs`, reusable as it is). Add as a command check
   on the `accepted` route, for projects that declare one.
4. **One result word per proof.** The evidence template says `waived`
   but not the rest. Add the old vocabulary to it: `passed`, `not
   applicable` with the reason, `not verified` with the reason, `waived`
   with the owner's words. A skipped check never reads as passed
   (`evidence.skipped-checks`).

**Notable drops: recommended to park**

5. **The standards for testing, documents and code**
   (`verification.testing-standard`, `verification.by-risk`,
   `docs.quality`, `docs.one-owner`, `docs.agent-instructions`,
   `build.coding`). The constitution calls these standards the kit ships
   and loads on demand. None is carried over yet. Park until the trial
   shows which the cards need.
6. **The evidence rules** (eight: claim-fit, reuse, exploratory versus
   confirmatory, experiments, least elaborate method, proof work, live
   behaviour check). Two lines survive in the templates ("observed and
   inferred, kept apart"; the result words). The rest is parked.
7. **An owner stop before costly research.** The old kit had the owner
   approve a research plan. Now research has a budget in each question but
   no stop; the owner first sees it with the items or the meaning.
8. **Session focus and message routing** (`routing.focus`,
   `routing.owner-messages`, `routing.target`, `routing.entry-action`,
   `sessions.*`, thirteen rules). The lock that keeps one planner per
   target is kept as code. The rules about labels, switching targets and
   closing sessions are not carried over.
9. **Exploring an unclear objective with the owner**
   (`planning.explore-stance`). The Purpose card develops the purpose "with
   the owner" and says no more.
10. **The idea lifecycle** (closing with a trace table, merging ideas,
    primary idea first, `roadmap.relationship`) and **everything OpenSpec**
    (archive, spec restoration, archived-change recovery). Dropped by the
    decisions already made.
11. **Work in another repository** (`sessions.another-repository`).

## 6. What the owner is asked (step 6)

Structure:

- A. The framework as files, with a loader (section 1).
- B. Records on three branches: a `records` branch, Delivered on the
  default branch, the plan on the change's branch (section 2).
- C. One file per follow-up (section 3).
- D. A new, small action command and new tests; the rest reused or adapted
  as section 4 lists.

Gaps to add: 1 to 4. Drops to park: 5 to 11.
