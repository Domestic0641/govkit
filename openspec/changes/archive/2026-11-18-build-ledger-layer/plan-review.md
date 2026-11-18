# Plan Review: build-ledger-layer

Short names as in `design.md`: K is `openspec-kit2/`, F is
`K/framework.md`, P is change `adopt-placement-decision`, and RF1 to RF8
are the Stage 1 findings below.

## Round 1 (2026-11-18)

### Preflight

- **Entry:** automatic, from Change Initiate. The handoff came through the
  session-handoff helper (launch approval: ask-on-escalation; model role
  `plan-reviewer`, Opus 5.5 high, through `claude-bridge`, from this
  change's `model-roles.yaml`).
- **Placement:** branch `change/build-ledger-layer`, worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/build-ledger-layer`, Paseo
  workspace `wks_22ddb57b39a1b6ec`. `HEAD` is `5e3e935f6879`, the tree is
  clean and the branch is unpublished. The merge base with local `main` is
  `001383614757` (one unpublished docs commit on `origin/main@0d9942017`).
- **Source session close:** `close-source` for planner agent
  `174d37e2-bf34-4656-bbac-91233cc4e551` was run once. Its output was not
  captured. Afterwards the agent no longer appears in `paseo ls`.
- **Plan readiness:** `openspec status` reports `isPlanningComplete: true`
  (proposal, design and tasks done; specs skipped). The action context is
  repository-local. `openspec validate --strict` is valid.
  `openspec-preflight --change build-ledger-layer` is `ready`. The task
  ledger has 16 open tasks in groups 1 to 9.
- **`skip_specs`:** `true` holds. K is outside
  `.openspec-kit/distribution.txt`, no accepted requirement under
  `openspec/specs/` describes K, and no delta exists.
- **Practice archive:** `openspec-archive-rehearsal.mjs --target-ref main`
  returned `passed`, with no paths, no detail, no whitespace findings and
  spec combination `passed`.
- **Overlap:** P is the only other active change. It has executed
  (`b8360088f` on `change/adopt-placement-decision`) and is not archived. Its
  diff does not touch F lines 288 or 431, the research item or the research
  templates. Its edits to the worked examples change body prose only, with
  no header, `of:` or `task` line, so D8's rows and the examples round-trip
  are unaffected. Its new F text for `follow-up` (Committing) matches D5
  step 8.
- **Coverage and rigor:** round 1 of the current count. Coverage is `new`
  (no earlier review baseline). Factors:
  - Scope: new v2 tooling under `K/bin/`, plus one property rename in
    non-normative design text.
  - Risk: concurrent Git writes to `ideas`, which C3 will build on.
  - Uncertainty: P and W1 are not adopted.
  - Reversibility: fully reversible by revert.
  - Alternatives: few credible ones, and the owner settled the main
    choices (decisions 1 to 4).

  Rigor: **Focused**. Stage 1 is isolated, as the rule requires for an
  automatic `new` Focused review.
- **Isolated Stage 1:** `session-handoff.mjs start --kind plan --coverage
  new --round 1`.
  - Session `92c712da-0b2a-4f35-91ef-c60927746b6c`,
    `paseo-session: contained (pi-reviewer)`.
  - Requested and observed: `claude-bridge/claude-opus-5-5`, high.
  - Status `completed` (`review-collected`). Validation found no problems
    (12,806 bytes).
  - The repository post-check completed. Its limit: it cannot detect
    pushes, writes outside the reviewed worktree, or changes to other
    branches, worktrees or the stash.
  - The result is not flagged, so it is usable.

### Stage 1 result (isolated reviewer, advisory)

The reviewer confirmed these points:

- the base refs;
- the roadmap's 17 items (4 done, P, C2, 11 not started);
- the 17 header templates;
- D4's line numbers;
- D8's rows against the examples;
- the 10 improvement packets;
- the `model-roles.yaml` overlay;
- sequential evidence labels.

Its limitations: no commands were run; ancestry was not confirmed; it read
P from P's worktree; it could not inspect the owner's session file; the
duration of section 8 is unmeasured. It raised eight findings:

- **RF1:** the storage parts are built from P's unadopted design. This is
  against the roadmap principle "Build only from adopted text"
  (`roadmaps/action-framework/roadmap.md:127-133`) and C2's sentence "If C2
  is built before P, this proof belongs to the bounded update" (`:576-577`).
  The proposal paraphrases the roadmap as allowing it.
- **RF2:** `commitFiles` treats a missing local `ideas` as a new branch.
  Where only `origin/ideas` exists, as on a fresh clone, it creates an
  unrelated root, and publish then has no merge base. It also does not
  refuse a branch that is checked out in a worktree. Section 8 commits
  `change/build-ledger-layer`, which is checked out in a `--no-local` clone
  of this worktree.
- **RF3:** F:288 ("a report entry of kind supplied") and F:431 ("report
  entries of kind answered") name the renamed property as `kind`. D4's
  search does not match them, so its stop never fires, and they are
  outside the approved surfaces.
- **RF4:** F's `follow-up` says `add` writes the header "from the session's
  label", but D9 takes the fields from the caller without recording a gap.
  The current-checkout-only drafts limit rests on A1d, which is done and
  built none of it.
- **RF5:** no planned reconciliation of the already-built parts with W1's
  adopted text.
- **RF6:** push rejection is detected by matching English output. v1's
  `.openspec-kit/lib/integrate.mjs:123` uses `git push --porcelain`.
- **RF7:** the push guard covers only runs of `check-records.mjs`. A
  debugging clone's `origin` is this repository.
- **RF8:** the confirmed meaning said gaps are "written up as a follow-up".
  The plan uses `design-gaps.md`, routed only at final acceptance.

### Stage 2 assessment (presiding session)

Independent checks: the roadmap lines cited by RF1 and RF5; F:288, F:431,
F:3721 and F:3743; `K/docs/rule-mechanics.md:125`; P's diff and P's F text
for `active-changes` and `follow-up`; `integrate.mjs:123`.

| Item | Disposition | Class | Route |
|---|---|---|---|
| RF1 | Partly accepted: the trace is corrected; the build order stands on owner decision 2 | Plan correction within protected meaning | Change Update (bounded) |
| RF2 | Accepted | Plan correction within protected meaning | Change Update (bounded) |
| RF3 | Accepted; the remedy needs the owner, because it widens the approved surfaces | Protected-meaning correction | Owner decision, then Change Update (bounded) |
| RF4 | Accepted | Plan correction within protected meaning | Change Update (bounded) |
| RF5 | Accepted | Plan correction within protected meaning | Change Update (bounded) |
| RF6 | Accepted | Plan correction within protected meaning | Change Update (bounded) |
| RF7 | Accepted; it narrows the envelope | Plan correction within protected meaning | Change Update (bounded) |
| RF8 | Accepted | Plan correction within protected meaning | Change Update (bounded) |

Roadmap impact: none. No roadmap write is needed; RF1 is a trace and
sequencing statement inside this change. Expected coverage of the Change
Update return: `bounded`. It stays in this session, and the next round is
context-integrated.

#### Realization for Change Update

**RF1.** The owner's decision 2 (`confirmed-meaning.md`, row 96) chose to
build the storage parts to P's planned option 3 now. The preview disclosed
that choice, but not the principle or the proof-placement sentence. The
principle is still met where it matters: C2 completes only after W1 is
adopted (decision 1), and W1 depends on P (`roadmap.md`, W1
Dependencies), so no C2 code reaches the default branch before P is
adopted. Edits:

- `proposal.md`, Origin, the P bullet: replace "The roadmap allows C2 to
  come first, with a bounded update if P's adopted text differs." with a
  statement that:
  - cites the principle (`roadmap.md:127-133`) and C2's sentences
    (`:551-552`, `:576-577`);
  - records owner decision 2 as the choice to build to P's planned text
    now;
  - says why integration still waits for P's adopted text (the W1
    dependency);
  - says that the post-W1 Change Update reruns Automated Evidence 4 to 6
    on a base that contains P. That rerun is the bounded update the
    roadmap names.
- `design.md` D11: the same statement. The "repeat before completion"
  comparison moves from the tasks' Workflow follow-up into the post-W1
  Change Update's scope (see RF5).

**RF2.** Edits:

- `design.md` D5, guarded commit:
  - **Step 1, choosing `old`.** `commitFiles` takes `remote` (default
    `origin`) and applies the rule in "Which `ideas` tip is read":
    - When the local branch is missing and `<remote>/<branch>` exists,
      `old` is the published tip. Step 7 creates the local branch with the
      all-zero expected value.
    - When the local branch is a strict ancestor of the published tip,
      `old` is the published tip. Step 7 updates the local branch from
      the value it read.
    - Only when neither exists does the commit have no parent.
  - **New refusal.** A branch that is checked out in any worktree of the
    repository (`git worktree list --porcelain`) is refused with an error
    naming the worktree.
- `design.md` D5, publish step 3: when the local and fetched tips have no
  merge base, every local commit that the remote lacks is rebuilt onto the
  fetched tip. A path conflicts when the fetched tip holds it with a
  different blob.
- `design.md` D12:
  - **Section 6 gains two cases.** A clone that has only `origin/ideas`
    commits: the result's parent is the `origin/ideas` tip, with no new
    root. The checked-out branch refusal.
  - **Section 7 gains two cases.** A fresh clone commits and publishes as
    a fast-forward. Two unrelated roots: disjoint paths rebuild, and the
    same path stops.
  - **Section 8 setup.** First `git switch -C main 001383614` in the
    clone, then delete every other local branch, then create
    `change/build-ledger-layer` and `change/adopt-placement-decision`
    through `commitFiles`. Neither is checked out.
- `tasks.md` 4.2, 4.3 and 5.2: the proofs name these cases.
- Not adopted: limiting `record.mjs commit` to `ideas`. The checked-out
  refusal removes the hazard, and the check and C3 need other branches.

**RF3.** This needs the owner's decision (see "Owner decision" below).

- **Recommended:** widen D4 by two phrase edits in F. F:288 "a report entry
  of kind supplied" becomes "a report entry with basis supplied". F:431
  "report entries of kind answered" becomes "report entries with basis
  answered". D4's search pattern adds `of kind supplied\|of kind answered`.
  Task 2.1's file list is unchanged (still six files). The confirmed-meaning
  surface "framework.md (research item only)" becomes "framework.md
  (research item, plus these two phrases in `idea.intent` and
  `research.execute`)".
- **Alternative:** no widening. Record both lines in `design-gaps.md` as
  G11 and widen the search so that task 2.1 records them knowingly instead
  of stopping. The two lines then stay stale until a later item.

**RF4.** Edits:

- `design.md` D11 gap table and task 5.1's list (G1 to G10) gain two gaps:
  - **G9.** F `follow-up`, "What `add` fills in": the header comes from
    the session's label, which does not exist until C3's `session-label`.
    Interim: the caller passes the fields. Suggested destination: C3.
  - **G10.** F `follow-up`, Kit source: visibility of uncommitted
    follow-ups is left to A1d, which is done and built none of it.
    `K/docs/rule-mechanics.md:125` lists it as still to build. Interim:
    the current checkout's drafts only. Suggested destination: the owner
    (C3 or later; candidate: `git worktree list`).
- D9, alternative (ii): restate it as above instead of "P leaves finding
  uncommitted follow-ups to A1d".

**RF5.** Edits to `design.md` D10 and D11, and to `tasks.md` 9.1 (the
next-step record) and its Workflow follow-up. The post-W1 Change Update:

- plans H9, H17 and the ledger and follow-up facts from W1's text;
- compares the already-built parts with W1's adopted definitions and with
  P's adopted text (D11's points), and plans any difference. The built
  parts are the writer for `record-header`, `sequence-status`, the
  `follow-up` verbs and filters, the derived state and `git-store`. W1's
  definitions cover each helper defined, merged or dropped, mechanics
  moved out of rules (`follow-ups` first), and `Ref` to helpers;
- reruns the full check set on a base that contains P and W1.

Add a Risks row: "[W1 redefines a built helper] → the post-W1 Change
Update compares and plans the differences."

**RF6.** Edits to `design.md` D5, publish steps 1 and 2: `git push
--porcelain <remote> refs/heads/<b>:refs/heads/<b>`, with `LC_ALL=C` in
the environment. A retry happens only when the ref's status line has flag
`!`, summary `[rejected]` and reason `(fetch first)` or
`(non-fast-forward)`. `[remote rejected]` and every other failure stop
with no retry. The Risks row "[Git's rejection wording changes]" is
replaced to match.

**RF7.** Edits to `design.md`, Effect envelope (Limits), and D12: every
scratch clone, including any the executor makes while debugging, has its
`origin` removed or pointed at a bare repository inside the temporary
folder immediately after `git clone`, before any other command. The check
does this through one function. The executor never runs `record.mjs
publish` in a clone whose remotes were not set this way. Task 4.3's proof
records it. This narrows the confirmed envelope; it does not widen it.

**RF8.** Edits:

- `proposal.md`, What Changes 2 and Human Acceptance 1: the confirmed
  "written up as a follow-up" becomes entries in `design-gaps.md`, each
  routed by the owner to a follow-up, an improvement packet, W1, W2 or C3,
  because the v2 follow-up list does not exist in this repository yet.
- `tasks.md` 8.3 and 9.1: the return to the planner names the gaps that
  bear on P (for example G4) and on W1 (for example G2 and G9), so the
  planner can raise them with the owner at that point, not only at
  acceptance.

#### Preserved meaning

These are unchanged:

- decisions 1 to 4;
- the outcome, boundaries and non-goals;
- the module layout (D1);
- the grammar (D2) and the writer (D3);
- the derived-state rules (D6);
- the grouped view (D8);
- Automated Evidence 1 to 9 and Human Acceptance 1, whose labels and
  meaning stay;
- the models;
- the effect envelope, which RF7 only narrows.

#### Owner decision

RF3: widen the `basis` rename to the two phrases at F:288 and F:431
(recommended), or record them as gap G11 and leave them.

The plan is not stable. No acceptance preview is given until the
corrected plan returns.

**Owner answers (2026-11-18).** The owner asked what `kind` and `basis`
are for, whether `supplied` and `answered` separate evidence inside and
outside the repository, and whether a plain provenance statement would do.
The answer explained the following:

- `basis` records why a report exists: an answer to a planned question,
  or evidence that arrived with the idea. It is not about where the
  evidence came from.
- Provenance per source is already required in the body.
- The property is read mechanically: `outcome` is required only on
  answered reports, supplied reports are read first, and answered reports
  are matched to questions.
- There were three options: keep and rename (recommended), infer from
  `outcome`, or split into two entry kinds.

The owner answered:

- "Ok option 1": the rename to `basis` stands (decision 3).
- RF3: "Ok", which accepts the recommendation to **widen** the rename to
  the two phrases.

This approves the protected-meaning correction for RF3. The other
corrections were dispositioned within protected meaning. Execution
authority is unchanged: Change Execute starts after a stable Plan Review.

### Change Update (same session, bounded)

Applied RF1 to RF8 as realized above. Changed paths, all in
`openspec/changes/build-ledger-layer/`:

- `proposal.md`:
  - Origin, the P bullet (RF1);
  - What Changes 2 (RF8) and 7 (RF3);
  - Boundaries, the `basis` bullet;
  - Impact, Changed files (RF3);
  - Automated Evidence 5, which gains the fresh-clone and checked-out
    cases (RF2);
  - Human Acceptance 1 (RF8).
- `design.md`:
  - D4: two table rows and the widened search (RF3);
  - D5: guarded commit step 0, steps 1, 5 and 7 (RF2); publish steps 1
    and 2 (RF6) and step 3 with no merge base (RF2);
  - D9: alternative (ii) restated, and "The header of `add`" (RF4);
  - D10: the post-W1 Change Update's scope (RF5, RF1);
  - D11: the P paragraph and "Why this build order is allowed" (RF1); the
    gap returns at 8.3 and 9.1 (RF8); G9 and G10 (RF4);
  - D12: "Scratch clones" (RF7); sections 6 and 7 gain cases, and section
    8's setup is fixed (RF2);
  - Risks: P, W1, Git output and the rename rows (RF1, RF5, RF6);
  - Documentation Plan row (RF3);
  - Effect envelope: the approved paths gain the two phrases (RF3), and
    Limits gain the scratch-clone rule (RF7, which narrows the envelope).
- `tasks.md`:
  - 2.1: nine edits and the widened search (RF3);
  - 4.2 and 4.3: the new cases, `--porcelain`, the scratch-clone function
    (RF2, RF6, RF7);
  - 5.1: G1 to G10 (RF4);
  - 5.2: the clone setup (RF2);
  - 8.3: the P comparison route and the P gaps (RF1, RF8);
  - 9.1: the full post-W1 scope and the W1 gaps (RF5, RF8);
  - Workflow follow-up (RF1).
- `confirmed-meaning.md`: the owner's answers above.

Preserved: decisions 1 to 4, the outcome, boundaries and non-goals; D1 to
D3, D6 to D8; Automated Evidence 1 to 9 and Human Acceptance 1 (labels and
meaning); the models; task labels (16 tasks); `skip_specs: true` (still
no accepted behaviour change and no delta). Invalidated: none of the
earlier proof claims. Automated Evidence 5 gains cases, and 4 to 6 are
also rerun after P and W1 by the post-W1 update. Expected coverage of the
return: `bounded`.

## Round 2 (2026-11-18)

### Preflight

- **Entry:** the return from the same-session Change Update
  (`e3476c6b8`). This is the first round after the owner's answers on the
  review, so it starts a new count (position 1).
- **Placement:** branch `change/build-ledger-layer`, same worktree. `HEAD`
  is `e3476c6b8`, the tree is clean, and the merge base with `main` is
  `001383614`.
- **Plan readiness:** `isPlanningComplete: true`. `openspec validate
  --strict` is valid. The task ledger has 18 open tasks: groups 1 to 9 hold
  1, 1, 3, 3, 2, 1, 2, 4 and 1. Round 1 wrote "16"; that was a counting
  slip, and no task was added or removed. `skip_specs: true` still holds.
- **Practice archive:** `passed` against `main`, with no paths, no detail,
  no whitespace findings and spec combination `passed`.
- **Coverage and rigor:** coverage `bounded`. Every changed surface is
  listed in round 1's Change Update section, and none replaces the result
  or its framing. Rigor stays Focused. Stage 1 is context-integrated, as
  the rule requires for a later bounded round.

### Stage 1 (context-integrated)

Read the full diff `39125b43e..e3476c6b8` of the proposal, design and
tasks, and re-read the affected passages for coherence. Checked:

- **RF1 to RF8:** each correction carries the round-1 realization at
  equal or greater detail, in the owning artifact and its task.
- **`commitFiles`:** step 1's three cases agree with "Which `ideas` tip is
  read"; step 7's expected value matches step 1; step 0 does not block any
  D12 section, because section 8's change branches are never checked out,
  and section 10 commits only `ideas`.
- **Publish:** the no-merge-base rule is consistent with the conflict rule.
- **Section 8:** the setup order (repoint `origin`, switch to `main`,
  delete the other branches) is valid in a `--no-local` clone.
- **Task 2.1:** it still names six files; D4's nine rows cover those six
  files.
- **Envelope:** it gains only the two phrase edits the owner approved and
  the narrowing scratch-clone rule.
- **Automated Evidence:** 5 gains cases, and 9 is unchanged.

No new or exposed defect.

### Stage 2

No item needs a disposition. The plan is **stable** at `e3476c6b8`.

### Acceptance preview

| Label | Preview |
|---|---|
| Automated Evidence 1 | Delivered by tasks 3.1 and 3.2: `check-records` sections 1 to 3. |
| Automated Evidence 2 | Task 5.2: section 8 replay, with its output in `evidence.md`. |
| Automated Evidence 3 | Task 6.1: section 9, D8's rows confirmed against the examples first. |
| Automated Evidence 4 | Task 4.1: section 5. Rerun after P and W1 by the post-W1 Change Update. |
| Automated Evidence 5 | Tasks 4.2 and 4.3: sections 6 and 7, with the fresh-clone, checked-out and no-merge-base cases. Rerun after P and W1. |
| Automated Evidence 6 | Tasks 7.1 and 7.2: section 10. Rerun after P and W1. |
| Automated Evidence 7 | Tasks 2.1 and 8.4: `check-framework` 41 `ok`, `check-server` 0 problems. |
| Automated Evidence 8 | Task 8.4: `openspec validate --strict`. |
| Automated Evidence 9 | Not in this execution. It is planned by the Change Update after W1 (task 9.1, D10). |
| Human Acceptance 1 | At acceptance, after the W1 parts. The owner routes `design-gaps.md` (G1 to G10 and any found). Gaps bearing on P and W1 are raised earlier at 8.3 and 9.1. |

Execution stops at task 9.1 with a recorded blocker unless W1 is adopted;
that stop is planned, not a failure.

### Return

The owner's confirmed meaning (`confirmed-meaning.md`, row 96) covers
Change Execute once Plan Review finds the plan stable. The worker role in
`model-roles.yaml` is Sonnet 5.5 medium, with Opus 5.5 low as the
first-line fallback. Change Execute is launched in a fresh session through
the session-handoff helper.

## Round 3 (2026-11-18): Change Execute escalation at 93c4ef790

### Preflight

- **Entry:** the helper's automatic return from Change Execute at
  `93c4ef790` (`evidence.md` sections 8.3 and 9.1). This is an Execute
  escalation, not a plan return.
- **Placement:** branch `change/build-ledger-layer` in the same worktree.
  `HEAD` is `93c4ef790` and the tree is clean. Governance continued the
  frame unchanged.
- **New facts on `origin/main`:**
  - P is archived (`6d9d48646`, merged at `8e92a4ed2`).
  - The roadmap reconciled P's completion in `42d0bb2cb`, reviewed in
    `1b0d3ccc9`. The reconciliation gives C2 the question of "how the next
    action finds drafts not yet committed", with the proof line "An
    uncommitted idea draft and an uncommitted follow-up draft are each
    found by the next action that reads them". Its review notes that C2's
    plan "takes the point up through its own update route".
  - The base `001383614` is published.
  - `git merge-tree` of `HEAD` with `origin/main` is clean.
- **Delivery:** all 18 tasks are ticked, and the check set is recorded at
  8.4. Two defects found while building were fixed within the plan (the
  follow-up id cut short, and `--idea` on change origin entries). Change
  Review checks them; they are not items for this round.

### Items and Stage 2 dispositions

Each item cites the executor's claim and the text it was checked against.

**E1. P's rebuild rule (D11 points 2 and 3).** Checked against `origin/main`:
schema §7 "Where a commit lands" (lines 414-428) and
infrastructure-requirements (lines 200-201). Both say the commit is rebuilt
only when the new commits "touch none of the route's paths"; otherwise it
stops and names them. `commitFiles` and `publishBranch` decide by blob
instead. Confirmed.

- **Disposition:** a plan correction within protected meaning.
- **Authority:** owner decision 2, "a bounded update follows if P's adopted
  text differs", and D11.
- **Route:** Change Update, bounded.
- **The correction:**
  - D5 steps 2 to 4 and publish step 3 use the touched-paths test: any
    commit between `old` and the new tip whose diff names a route path
    means stop.
  - The no-merge-base case conflicts on any route path that a commit
    reachable from the fetched tip ever touched.
  - New tasks change the code and re-prove sections 6 and 7, including a
    path changed and changed back, which must now stop.
- **Cycle:** a new blocker, cycle 1 of 2.

**E2. Active changes (D11 point 4).** Checked against F `active-changes`
(`origin/main` line 3649): "until completion its folder exists only on that
branch". `changeState` also counts a folder at the default ref.

- **Disposition and route:** as E1, within meaning, Change Update.
- **The correction:** remove the default-ref folder rule from D6 and
  `changeState`. `changeNames` keeps archived folders and drops active
  folders at the default ref.
- **Cycle:** a new blocker, cycle 1 of 2.

**E3. G4, the withdrawn change.** P's adopted text now defines the
mechanism. A withdrawn change's tip is on `archive/change/<name>`, it stops
being active then (`active-changes`, `branch-cleanup`), and from then on its
open follow-ups are orphaned ("Orphaned follow-ups", line 1460). C2 could
derive a `withdrawn` state and stop returning `unknown` with G4.

- **Why the owner decides:** the plan routes every gap to the owner at
  acceptance, and this adds a derived state to D6. It is a protected-meaning
  correction.
- **Recommendation:** build it now. The rule is adopted text, the cost is
  small, and building it closes G4.

**E4. Draft visibility (G10 and the roadmap reconciliation).** The
owner-approved roadmap now gives this to C2 and adds a proof line. The plan
records it as gap G10 and reads drafts only from the current checkout.

- **Why the owner decides:** taking it in adds a requirement, an Automated
  Evidence line and design. It is a protected-meaning correction, so it goes
  through the protected-planning extension.
- **Recommendation:** read the `ideas/` and `follow-ups/` drafts from every
  registered worktree of the repository (`git worktree list --porcelain`).
  Report each draft with its checkout and whether it is uncommitted.
  `follow-up list` and a new `record.mjs drafts` both show them. The stated
  limit is that other hosts and unregistered clones are not seen.
- **Simpler alternative:** read only the primary checkout and the current
  one. It misses a follow-up for change X drafted in change Y's worktree.

**E5. The base.** The comparison with P and the rerun need a base that
contains P.

- **Disposition:** within meaning, under the operations standard ("merge
  default history; do not rebase").
- **Correction:** the Change Update adds a first task: merge `origin/main`
  into the branch, which `merge-tree` shows is clean, then rerun the full
  check set. Section 8 keeps reading the fixed commit `001383614`.

**E6. W1.** It is not adopted: the roadmap says `Proposed`, and
`change/weight-design-catalogue` has no commits of its own. This is the
planned stop at task 9.1, not a defect. The Change Update for the W1 parts
stays after W1's adoption (D10), and the new tasks end with the same 9.1
stop.

**E7. Gaps the executor names for the owner.**

- **Bearing on P:** G4 is E3 and G10 is E4. G7 and G8 stay in
  `design-gaps.md` for routing at acceptance:
  - G7: P says "closed idea" without saying whether a realized idea counts.
  - G8: a draft records no base, so committing it can overwrite another
    session's commit of the same follow-up. P's rule "a rebuild never
    overwrites" does not reach this case, because no rebuild happens.
- **Bearing on W1:** G2 and G9, also G1, G3, G5, G6 and G11. They wait for
  W1.
- **G12** is new. It is listed and its code is tagged.

### Result

Not stable. E1, E2 and E5 go to a bounded Change Update in this session.
E3 and E4 need an owner decision first, because they change protected
meaning. One question goes to the owner, and the Change Update waits for
the answer. Expected coverage: `bounded`.

### Owner decision (2026-11-18)

The owner answered "Approve", which approves A (E3) and B (E4) as
recommended and covers running the corrected plan. The answer is recorded
in `confirmed-meaning.md`.

**Minimum sufficiency, after the meaning changed.**

- **Baseline:** C2's outcome, plus the roadmap's new proof line for drafts.
- **Material difference:** C2 now has one more derived state, a reader for
  drafts with three callers, and one more Automated Evidence line (10).
- **Work removed or routed:**
  - P's comparison leaves the update after W1 and moves to group 10.
  - F's A1d sentence is routed as G13 and not edited.
- **Complexity retained, and why:** the reader covers all registered
  worktrees, because P places a change's follow-up drafts in that change's
  worktree. A cheaper reader would miss them.

### Change Update (same session, bounded)

Changed paths, all in `openspec/changes/build-ledger-layer/`:

- **`proposal.md`:**
  - Origin: what happened with P at execution, the roadmap reconciliation,
    the owner's decision, and the base, now published;
  - What Changes 2, 5 and 6;
  - Boundaries: the archive branch is read, never created; the host limit
    on drafts; G4, G10 and G13;
  - Impact: the merge;
  - Automated Evidence 4, 5 and 6 gain cases, and 10 is new.
- **`design.md`:**
  - D1: `drafts`;
  - D5: "Withdrawn changes", "Drafts", step 8 and publish step 3 (E1);
  - D6: change state and the withdrawn-change reading (E2, E3);
  - D7: draft findings;
  - D9: `list`, `--orphaned` and alternative (ii) (E4);
  - D10: the P bullet;
  - D11: "What happened", and G4, G10 and G13;
  - D12: sections 5, 6, 7, 10 and 11;
  - Risks, the Documentation Plan, and the Effect envelope (merge and
    draft reads; E5).
- **`tasks.md`:** group 10 (tasks 10.1 to 10.7) and the Workflow
  follow-up. Ticked tasks are unchanged.
- **`confirmed-meaning.md`:** the owner's answer.

**Preserved:**

- decisions 1 to 4;
- RF1 to RF8;
- D2 to D4 and D8;
- Automated Evidence 1 to 3 and 7 to 9, and Human Acceptance 1;
- the models;
- `skip_specs: true`.

**Invalidated proof:** the evidence for sections 5, 6, 7, 10 and 11 at
`93c4ef790` stands as a record of the old rules. Task 10.6 reruns
everything on the merged base. Expected coverage of the return:
`bounded`.

## Round 4 (2026-11-18)

### Preflight

- **Entry:** the return from the same-session Change Update at
  `47456cbcb`. The owner answered at round 3, so this round starts a new
  count, at position 1.
- **Placement:** branch `change/build-ledger-layer`, in the same worktree.
  The tree was clean at `47456cbcb`.
- **Plan readiness:** `isPlanningComplete: true`, and `openspec validate
  --strict` is valid. Apply progress is 18 of 25: tasks 10.1 to 10.7 are
  open. `openspec-preflight.mjs` reports `ready`.
- **Practice archive:** `whitespace-failed`, on two lines of the 8.4
  output block in `evidence.md`, at lines 449 and 453. These are the
  executor's trailing spaces. Task 10.5 removes them and proves the change
  folder clean, so they are a known delivery item, not a plan defect. With
  them set aside, the rehearsal's spec synchronization passes.
- **Coverage and rigor:** coverage `bounded`. Every changed surface is
  listed in round 3's Change Update section. Rigor is Focused, and Stage 1
  is context-integrated.

### Stage 1 (context-integrated)

I read the full diff `e26123d74..47456cbcb` and the passages it affects.

**Defect found.** It was exposed by the update:

- **R4-1.** The proposal's P bullet, and the first Risks row, still read
  as if the update after W1 makes the P comparison. Group 10 now does.
- **Correction:** made in this same bounded update. Both now state the
  comparison's history and its current place (D10, D11).

**Checked and coherent:**

- **E1:** D5 step 8 and publish step 3 use one touched-paths rule.
  Sections 6 and 7 each gain a changed-and-back case.
- **E2, E3:** D6's four states, the both-branches rule, and the reading of
  `sequence.item-status` (a withdrawn change's ledger is not read) follow
  F. `--orphaned` includes withdrawn changes, as "Orphaned follow-ups"
  says.
- **E4:** `listDrafts` has three callers (D7, D9, `record.mjs drafts`).
  Automated Evidence 10 matches D12 section 10's drafts part and the
  roadmap's proof line. The host limit is stated in the proposal's
  Boundaries and in D5.
- **E5:** task 10.1 and the Effect envelope match the operations standard.
  `git merge-tree` showed a clean merge, and `check-framework` gives 41 on
  the merged tree.
- **Ticked tasks:** none changed. 10.7 repeats 9.1's stop.
- **Coverage:** every changed Automated Evidence line has a proving task:
  - 4 is task 10.3;
  - 5 is task 10.2;
  - 6 is tasks 10.3 and 10.4;
  - 10 is task 10.4.

### Stage 2

R4-1 is a wording correction within meaning, and it is applied. No
further item needs a disposition. The plan is **stable** at the commit
that records this round.

### Acceptance preview

| Label | Preview |
|---|---|
| Automated Evidence 1 to 3 | Delivered at `93c4ef790`, then rerun at 10.6 on the merged base. |
| Automated Evidence 4 | Task 10.3, then section 5 at 10.6: a withdrawn change, both branches, and a folder with no branch. |
| Automated Evidence 5 | Task 10.2, then sections 6 and 7 at 10.6: changed-and-back stops. |
| Automated Evidence 6 | Tasks 10.3 and 10.4, then section 10 at 10.6: `--orphaned` with a withdrawn change. |
| Automated Evidence 7 | Task 10.6: 41 `ok`, `0 problems`. |
| Automated Evidence 8 | Task 10.6: valid. |
| Automated Evidence 9 | After W1, planned by the Change Update of D10. |
| Automated Evidence 10 | Task 10.4, then section 10 at 10.6: the drafts are found across worktrees, and are no longer reported once committed. |
| Human Acceptance 1 | At acceptance, after the W1 parts: G1 to G3, G5 to G9 and G11 to G13 are routed by the owner. G4 and G10 are closed. |

Execution stops again at task 10.7 unless W1 is adopted. That stop is
planned.

### Return

The owner's round-3 "Approve" covers Change Execute for the corrected
plan (`confirmed-meaning.md`). The worker role is Sonnet 5.5 medium, with
Opus 5.5 low as the fallback. Change Execute is launched in a fresh
session through the helper.

## Round 5 (2026-11-18): Execute return at f16f29a61, planned W1 stop

### Preflight

- **Entry:** the helper's automatic return from Change Execute #2. Group
  10 is delivered at `f16f29a61`, whose parent `f9fe06902` merges
  `origin/main@816f08697` into `2cafd7126`. This is the planned stop of
  task 10.7, not a defect escalation.
- **Placement:** branch `change/build-ledger-layer`, same worktree. `HEAD`
  is `f16f29a61` and the tree is clean. Governance continued the frame
  unchanged.
- **W1:** after `git fetch origin`, `origin/main` is still `816f08697`.
  W1's roadmap entry ("Weight design: catalogue, rule delivery and the
  budget") reads `Status: Proposed`. No W1 change is under
  `openspec/changes/` or its archive.
- **Checks, rerun by the planner on the delivered tree:** from K,
  `check-records` gives `0 problems` (sections 1 to 11 `ok`),
  `check-framework` 41 `ok` and `check-server` `0 problems`. `openspec
  validate --strict` is valid. Apply progress is 25 of 25. The practice
  archive against `origin/main` is `passed`; the whitespace findings of
  round 4 are gone.

### Items and Stage 2 dispositions

**X1. The W1 stop.** This is the unmet recorded dependency of decision 1
and D10. The plan stays stable as it is, and nothing is corrected. The next
plan step is the Change Update after W1's adoption (D10):

1. plan H9, H17 and the ledger and follow-up facts from W1's text;
2. compare the built parts with W1's adopted definitions, and P's text
   only where it changed after `816f08697`;
3. rerun the full set on a base containing P and W1, keeping section 8's
   source commit `001383614` or replacing it on purpose.

**X2. `follow-up list --json` has no host-limit line** (the executor's
reported deviation). D5 says "every caller's output says so in one line".

- **What was delivered:** the text outputs of all three callers carry the
  line, and `record.mjs drafts --json` carries it as `limit`. `follow-up
  list --json` keeps its array, but every draft row has `checkout`.
- **Disposition:** nonblocking, with no correction now. The shape of the
  follow-up list's output is part of the follow-up facts that W1 defines
  (D10). So the Change Update after W1 settles it: either the JSON becomes
  an object with `limit`, or D5 is narrowed to the text output.
- **Record:** the evidence for this is in `evidence.md`, 10.4.

**X3. `readChangeFile` no longer reads a change folder on the default ref.**
This follows D5 and D6 as corrected at round 3. Archived changes are still
read from the archive folder. No action.

**X4. Gaps for the owner.**

- **Bearing on W1:** G2, G9, G1, G3, G5, G6 and G11.
- **G13** goes to W1 or the next edit of F.
- **The rest:** G7, G8 and G12 stay for acceptance.
- **Closed:** G4 and G10.

These gaps stay in `design-gaps.md` and are routed at acceptance (Human
Acceptance 1). The ones bearing on W1 are raised with W1's planning when it
starts.

### Result

Stable. The plan holds until W1 is adopted. No correction, no Change
Update, and no execution launch now. This is a recorded dependency that
has not been met, so the stable plan returns to the owner.

## Round 6 (2026-11-18): W1 adopted; the post-W1 update (D10)

### Preflight

- **Entry:** the owner's message "W1 is merged. Continue". It meets the
  recorded dependency of decision 1 and D10. Governance continued the frame
  unchanged.
- **Placement:** branch `change/build-ledger-layer` in the same worktree.
  `HEAD` is `ae3400146` and the tree is clean.
- **W1 is adopted.** `origin/main` is `baea776cf`. It holds W1's archive
  (`openspec/changes/archive/2026-11-18-weight-design-catalogue`, archived
  at `35c11653a`, integrated at `baea776cf`), and the roadmap marks W1 Done.
- **Merge preview.** `git merge-tree --write-tree HEAD origin/main` is
  clean (tree `92bc7ad3a`). On that tree, `node bin/check-framework.mjs`
  gives 41 `ok`, and the D4 grep finds only `check-records.mjs`'s own
  refusal case.
- **What W1 changed that bears on C2** (compared with `816f08697`):
  - F Commands gains `ledger-query`, `chain-reader`, `idea-state` and
    `checkpoint-publish`. F Facts gains FN10 to FN48 (W1
    `catalogue-map.md`).
  - Every command in F opens with a "**Not built yet.**" paragraph.
  - S §8 adds "A command's first paragraph" and "A command not built yet",
    and S §8b adds rule delivery.
  - F's opening line 10 adds: "A command prints, at use, the part of its
    Definition that a card does not show and the text of each rule it
    delivers".
  - The roadmap adds, after the open-items table: "Every item that builds
    a command (C2, C3, S and later) has the command print, when it is
    used, the part of its Definition that a card does not show, the how-to
    text W1 moved into it, and each rule it delivers. The same item removes
    the command's '**Not built yet.**' paragraph."

### Items and Stage 2 dispositions

**Y1. Plan the parts W1 defines (D10, first bullet).** This is within
meaning (decision 1). Route: Change Update.

- **Helpers to build** (these are the facts C2 builds; each is "built by
  the item that first uses it", roadmap item 44 (i)):
  - `ledger-query`, observing `review.coverage` (FN25),
    `review.round-count` (FN27), `ledger.open-items` (FN38),
    `change.acceptance-results` (FN44) and `review.execution-approval`
    (FN47);
  - `chain-reader`;
  - `idea-state`, observing `ledger.idea-state` (FN39). This is the
    command form of C2's derived idea state (roadmap C2, "derived state,
    including idea state").
- **Facts the built `follow-up` already observes:** FN33 to FN37 and
  `follow-ups.open`. The update proves each one against its F entry.
- **Not C2's:**
  - `ledger.target-admission` (FN15), `ledger.latest-action` (FN16),
    `change.archived-acceptance` (FN17) and `git.archive-location`
    (FN48), which `admission` (C3) observes;
  - `review.baseline` and `git.delivery-difference`, which
    `review-baseline` observes;
  - `checkpoint-publish`, which C6 builds. C2's `publishBranch` is its
    `ideas` part, so F's not-built paragraph for it stays;
  - `active-changes`, which remains a non-goal. Its F text changed only
    in form.
- **Ledger-query details from F, for the update to design:**
  - the queries `--kind [--of]`, `rounds`, `next-finding`, `coverage`,
    `acceptance` and `execution-approval`;
  - reading at a named commit or at the tip without a checkout, and
    reading the archived ledger of an archived change;
  - refusing an unknown kind or a query that names no entry.
- **A gap in the queries.** F's Definition has every action command run
  `ledger-query` for the open items, but its query list names no form for
  that. The update records this as gap G14 and takes the interim form
  `open-items --action <action>`. That form returns the lines
  `review.dispose` routed to the action and the blockers that stopped it,
  kept apart by source. The derived diff lines stay with the action
  command (C3).
- **`rounds`** returns the `round` recorded on the latest review or
  review disposition entry across both ledgers, with that entry. Deciding
  whether owner direction resets the count is the writer's job, not the
  query's.

**Y2. Compare the built parts with W1's text (D10, second bullet).**

- **`record-header`, `sequence-status`, `follow-up`:** W1 added the
  not-built paragraph. It also moved text into `follow-up` "Committing.";
  W1 `mechanics-mapping.md` marks that text "already there" or
  "verbatim". No behaviour differs.
- **Derived state:** `idea-ledger` now names helper `idea-state`. Its
  meaning is unchanged.
- **`active-changes` and `branch-cleanup`:** form only. `changeState`
  agrees with F.
- **Still open:** `follow-up` keeps the two sentences "How it finds them /
  How it does so is left open for roadmap item A1d" (G13), and
  `w2-input.md` section 3 lists the same point.
- **Disposition:** no code correction. The obligations are new; see Y4.

**Y3. P's text after `816f08697` (D10, third bullet).** Schema §7 is
unchanged; S's diff touches §2, §8 and §8b only. The P passages W1 edited
in F (`follow-up` "Committing.", the `follow-ups` preamble, `active-changes`
and `branch-cleanup`) changed in form, not in meaning for C2. No
correction.

**Y4. New obligations from the adopted text.**

- **What they require.** The roadmap sentence and S §8 require two
  things for each command C2 builds: `record-header` (`record.mjs
  write`), `sequence-status`, `follow-up`, `ledger-query`, `chain-reader`
  and `idea-state`.
  - (a) The command prints, at use, the part of its Definition that a
    card does not show: in its usage text, with its output and with each
    refusal's fix text. No rule is `linked` at W1, so it delivers no
    rule.
  - (b) The command's "**Not built yet.**" paragraph is removed from F.
- **Why this needs the owner.** It contradicts C2's recorded non-goal
  ("any edit to adopted text other than the `basis` rename") and widens
  the effect envelope to those six F entries. That is protected meaning.
- **Owner question:** Q6-1, below.

**Y5. X2 (the JSON form of `follow-up list`).** This is within meaning.
`follow-up list --json` becomes an object, `{followUps, unreadable,
limit}`, matching `record.mjs drafts --json`. Every caller then states the
host limit (D5). Route: Change Update.

**Y6. The check set (D10, fourth bullet).** Delivery merges `origin/main`
(merge only, never rebase), then reruns the full set. It also:

- adds sections for `ledger-query`, `chain-reader`, `idea-state` and the
  printing of each command's Definition at use;
- keeps section 8's source commit at `001383614` on purpose. It replays
  a fixed real sequence; W1 changed no record it reads.

**Y7. Gaps.**

- W1's proposal says C2's G2 and G9 "are raised with the owner in that
  change". W1 settled none of G1, G3, G5, G6 or G11.
- All of these stay for Human Acceptance 1, with G7, G8 and G12.
- G13 closes if Q6-1 is answered with option 1.
- New:
  - **G14:** the open-items query form (Y1);
  - **G15:** the `osgk <name>` entry. The K scripts are the built
    commands, and `osgk` wiring stays a non-goal. F's text calls them
    `osgk …`. The suggested destination is C3's command skeleton.

### Owner question Q6-1

**C2 edits F for the commands it builds.**

- **Option 1 (recommended):**
  - (a) and (b) of Y4, for the six commands;
  - (c) in `follow-up`, replace the two "left open for roadmap item A1d"
    sentences with the draft method C2 built (`listDrafts`, D5). This
    closes G13.
- **Option 2:** (a) and (b) only. G13 stays for acceptance.
- **Option 3:** C2's commands print their contract at use (a), but F is
  not edited. The paragraph removal waits for a later item. This departs
  from the roadmap sentence.

### Owner answer (2026-11-18)

The owner answered Q6-1 with "1": option 1, parts (a), (b) and (c). This is
recorded in `confirmed-meaning.md`. Y4 is settled. Governance continued the
frame unchanged.

### Change Update (same session, bounded)

- **Run base:** `16621aff1` (round 6), tree clean.
- **Applied:**
  - Y1: design D10 rewritten. It gives the commands built, the facts
    observed, what is not built here, the ledger query's target, ledgers,
    order, seven queries and refusals, the chain reader, and `idea-state`.
  - Y2 and Y3: recorded in D10; no code correction.
  - Y4: D10's "Printing the contract at use" and "The edits to F" give
    the exact text, as the owner answered.
  - Y5: D9 and D10 give the `list --json` object.
  - Y6: task 11.1 (merge) and 11.10 (full rerun), and D12 sections 12 to
    15.
  - Y7: `design-gaps.md` marks G13 closed and adds G14 to G18. G16 to G18
    were found during this update:
    - G16: `record-header`'s first paragraph is 623 bytes, over S §8's 600;
    - G17: no record names the chain reader's "approval commit";
    - G18: `routing.focus` keeps an A1d pointer that Q6-1 did not cover.
- **Changed paths:** `design.md` (Context, Goals, D1, D9, D10, D11's gap
  table, D12, Risks, Documentation Plan, Agent-behaviour surfaces, Effect
  envelope); `tasks.md` (group 11, Workflow follow-up); `proposal.md`
  (trace, What Changes 8 and 9, Boundaries, Impact, Automated Evidence 6
  and 9, new 11 and 12, Human Acceptance 1); `confirmed-meaning.md`;
  `design-gaps.md`; this file.
- **Base observed:** `origin/main` moved to `2c949aa19` after the round-6
  preflight. It adds only the roadmap's reconciliation of W1's completion
  (`roadmaps/action-framework/{roadmap,review}.md`), which includes the
  command-printing sentence Y4 quotes. F is byte-identical to
  `baea776cf`'s. `git merge-tree --write-tree HEAD origin/main` is clean
  (tree `057d48f3a`). No rule in F has `Applies: linked`.
- **Claims affected:**
  - Automated Evidence 9 is now planned; 11 and 12 are new.
  - Automated Evidence 6 gains the JSON and fact assertions.
  - Automated Evidence 4 to 7 are rerun on the new base (task 11.10).
  - The effect envelope adds a second merge and the six F entries. There
    is no new host, network use, publication or paid call.
  - `skip_specs: true` holds: K is still outside the payload and no
    accepted requirement changes.
- **Limitations:** the interim forms of G14 and G17 are design choices
  made within D10 where F is silent. Round 7's Stage 1 should test them
  against F's callers.

### Result

The corrected plan returns to Plan Review round 7. Round 7 has an isolated
Stage 1 (Opus 5.5 high, fresh session), because the update adds
substantial scope.

## Round 7 (2026-11-18): the post-W1 Change Update

### Preflight

- **Entry:** automatic, from the Change Update at `76e573a5b`. Governance
  continued the frame unchanged.
- **Placement:** branch `change/build-ledger-layer`, same worktree. `HEAD`
  is `76e573a5b` and the tree is clean. No other `change/*` branch is
  unmerged into `origin/main` (`2c949aa19`).
- **Plan readiness:** `openspec validate --strict` is valid.
  `openspec-preflight` is `ready`. The archive rehearsal against
  `origin/main` `passed`, with no paths, no whitespace findings and
  `synchronized-specs` and `prospective-integration` at status 0.
  `skip_specs: true` holds.
- **Round count:** the owner's answer to Q6-1 came after control returned
  at round 6, so round 7 is round 1 of a new count.
- **Coverage:** `bounded`. The update adds the parts that decision 1
  always kept in this change, and the owner-approved edits of Q6-1. It
  replaces neither the result nor its framing. Every changed surface is
  listed in round 6's Change Update record.
- **Correction to round 6's Result:** round 6 said round 7 would have an
  isolated Stage 1. That was wrong. A Change Update return is `bounded` and
  is reviewed context-integrated. An isolated Stage 1 would need either an
  owner yes to an explicit `effectively new` question, or an owner
  request for review. Neither was given. Stage 1 therefore runs in this
  session.
- **Rigor:** Focused. The update has new interfaces that C3 will call,
  interim forms where F is silent, and edits to adopted text.

### Stage 1 (context-integrated)

The update was checked against:

- F's `ledger-query`, `chain-reader` and `idea-state` entries, and FN25,
  FN27, FN33 to FN39, FN44 and FN47, at `origin/main`;
- S §8 and §8b;
- the change-ledger templates and examples: review, review disposition,
  blocker and acceptance;
- `check-records.mjs` section 11's gap-id check;
- the tasks, for whether a fresh executor can carry them out.

Findings:

- **Z1. The chain reader reads the proposal and design at the wrong
  commit.** F says the chain reader reads "the proposal and design at
  their approval commit, and whether either has changed since". D10
  reads them at the commit read and reports `changedSince`. It should
  return them as they are at the approval commit, with `changedSince`,
  and at the commit read only when the approval commit is `unknown`. D10
  also does not say that for an archived change the search covers both
  the change-folder path and the archive path of the ledger.
- **Z2. Appending the contract may break output that callers read.**
  D10 appends the contract after readable output. D9 says `add` "prints
  the id", and a caller reading the readable output would get more lines
  than before. D10 should say that the output's own lines are unchanged
  and that the contract follows after one blank line.
- **Z3. Task 11.9 is incomplete for section 11.** Section 11 has a fixed
  list of gaps that some code path must name (`check-records.mjs`, the
  list `G1` to `G12`). Task 11.9 does not say to add G14 and G17 to that
  list, or that G15, G16 and G18 have no code path. An executor could add
  all five to the list and fail the check.
- **Z4. `--at` is defined only for change targets.** D10's `--at` reads
  the change ledger at the named commit, so for an idea target it would
  do nothing. It should read the idea ledger at that commit.
- **Checked, no finding:**
  - The FN25, FN27, FN38, FN44 and FN47 mappings follow F's Definitions.
  - `open-items` uses the disposition template's **Disposition** and
    **Class and reach** wording ("addressed to `<action>`").
  - The `round` value's form matches the disposition template.
  - FN35 includes withdrawn changes by F's own words.
  - The order of group 11 puts the merge first and the cheap contract
    work before the three new helpers.
  - The envelope adds no host, network use, publication or paid call.
  - Section 12 names `checkpoint-publish` as a command that keeps its
    mark.
  - No rule is `linked`.

### Stage 2

- Z1 to Z4 are fidelity corrections within meaning. They follow F's text
  or make the plan executable, and they change no outcome, boundary,
  acceptance or effect. Route: Change Update, in this session.
- No owner question.

### Change Update (same session, bounded)

- **Run base:** `36c99096f` (the round 7 record).
- **Applied:**
  - Z1: D10, the chain reader reads the proposal and design at the
    approval commit, and searches both ledger paths for an archived
    change. Section 14 and task 11.6 follow.
  - Z2: D10, the contract follows the output after one blank line, and
    the output's own lines are unchanged.
  - Z3: task 11.9 adds G14 and G17, and only those, to section 11's
    list.
  - Z4: D10, `--at` reads the target's own ledger.
- **Changed paths:** `design.md` (D10 and D12 section 14), `tasks.md`
  (11.6 and 11.9), this file.
- **Claims affected:** Automated Evidence 11's chain-reader part (the
  proposal and design come from the approval commit). No other proof,
  effect or boundary changes.

## Round 8 (2026-11-18): verification of the round 7 update

### Preflight

- **Entry:** automatic, from the round 7 Change Update. It is round 2 of
  the current count.
- **Coverage:** `bounded`. **Rigor:** Verification. Four local
  corrections, each from F's text or the check code.
- **Plan readiness:** `openspec validate --strict` is valid. Nothing
  outside this change folder changed since round 7's rehearsal, which
  `passed`.

### Stage 1 (context-integrated)

- Z1: D10's chain reader now matches F's "at their approval commit, and
  whether either has changed since". The `unknown` case still has a
  defined result. Section 14 asserts the content at the approval commit.
- Z2: the text is in D10's list of where the contract is printed.
- Z3: task 11.9 names the two gaps and why the other three are not
  listed. This matches `check-records.mjs` (the fixed list in section
  11).
- Z4: `--at` is defined for both kinds of target. The rest of the
  ledger query is unchanged.
- No new finding. Proposal, design, tasks and gaps agree: AE9, AE11 and
  AE12 correspond to sections 13, 14 and 15, and 12. Every group 11 task
  names its proof.

### Stage 2

The plan is **stable**. Execution is approved by the owner's confirmed
meaning and the Q6-1 answer (`confirmed-meaning.md`). Next is Change
Execute for group 11 (Sonnet 5.5 medium, with Opus 5.5 low as fallback,
from `model-roles.yaml`).

### Acceptance preview

- Automated Evidence 1 to 12 are checked by group 11's full rerun
  (task 11.10) and by sections 12 to 15.
- Human Acceptance 1: the owner routes G1 to G3, G5 to G9, G11, G12 and
  G14 to G18. G4, G10 and G13 are closed.

## Round 9 (2026-11-18): Change Review round 1 finding CR1-1

### Preflight

- **Entry:** Change Review round 1 Stage 2 (`findings.md`), at
  `8875cc7a4`, routed CR1-1 here as a possible plan change. Same session.
- **Round count:** round 1 of a new count. A section for an originating
  Change Review round starts one.
- **Coverage:** `bounded`. **Rigor:** Focused.

### Stage 2

- **CR1-1, within meaning.** F defines a draft as a follow-up file "not
  yet committed onto the `ideas` branch", and says `list` "also gives"
  the drafts. D5 compares a file with the tip only. So a leftover copy of
  an earlier committed version counts as a draft, and D9 lets a draft
  replace the committed row. Bringing D5 and D9 back to F's words changes
  no outcome, boundary, acceptance or effect. The owner's round 3 B (read
  every registered worktree) is kept.
  - **D5:** a file that differs from the tip, but whose content equals a
    version of that path committed earlier on `ideas`, is `stale`. It is
    not a draft. `record.mjs drafts` lists stale copies separately, so
    they can be deleted. The other callers ignore them.
  - **D9:** the committed row of each id is always listed. Each draft is
    listed beside it, marked `uncommitted` with its checkout. Every filter
    judges each row by that row's own header lines. A stale copy in the
    current checkout counts as no draft for `point`, `done` and `drop`,
    which replace it with the committed file first. Otherwise an edit
    built on an old copy could overwrite a newer commit.
- **CR1-2 to CR1-5.** Change Review accepted these as implementation
  corrections. They are carried as tasks in group 12, so one Execute run
  delivers them.
- **CR1-5.5** becomes gap G19.
- Route: Change Update, in this session.

### Change Update (same session, bounded)

- **Run base:** `8875cc7a4`.
- **Applied:**
  - `design.md`: D5 steps 3 and 4, and its callers' paragraph (the
    `stale` copies); D9 `list`, its filters and the verbs; D12 §10's new
    "Stale copies" case; G19 in D11's table; the Documentation Plan row.
  - `design-gaps.md`: G19.
  - `proposal.md`: Automated Evidence 10's expected result, and Human
    Acceptance 1's gap list (G14 to G19).
  - `tasks.md`: group 12 (12.1 to 12.6, unticked) and the Workflow
    follow-up.
- **Claims affected:** Automated Evidence 10 (stale copies and the planned
  `change/y` run). Section 11 gains a fixture (CR1-4). No boundary,
  effect or acceptance changes. The new files and commands stay within
  the existing paths of the effect envelope.

## Round 10 (2026-11-18): verification of the round 9 update

- **Coverage:** `bounded`, round 2 of the count. **Rigor:** Verification.
- **Stage 1 (context-integrated):**
  - D5, D9 and §10 agree on what a stale copy is, and on who reports it.
  - The rule "the committed row is always listed" matches F's "also
    gives".
  - The verbs' replacement of a stale copy closes the overwrite risk
    without a new guard.
  - Group 12 has a task and a proof for each of CR1-1 to CR1-5.3.
  - G19 appears in D11, `design-gaps.md` and Human Acceptance 1.
  - `openspec validate --strict` is valid.
  - Limitation: the history search for a stale copy costs one `git log`
    per changed file. That is acceptable at the sizes of the drafts
    folders.
- **Stage 2:** stable. Next is Change Execute for group 12 (Sonnet 5.5
  medium), then Change Review round 2 in this session.
