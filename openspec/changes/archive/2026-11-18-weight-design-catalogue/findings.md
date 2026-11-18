# Change Review: weight-design-catalogue

Short names as in `design.md`: K is `openspec-kit2/`, F is `K/framework.md`,
S is `K/schema/action-schema.md`, RM is `K/docs/rule-mechanics.md`, and CW
is `K/docs/card-weight.md`.

## Round 1 (2026-11-18)

### Preflight

- **Entry:** automatic, from Change Execute, returned to the change's
  planner session (Paseo agent `864c6f27-211c-4c05-a19d-dd62e6bda96c`) by
  the session-handoff helper. Round 1 of the current count.
- **Placement:** branch `change/weight-design-catalogue`, worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/weight-design-catalogue`. The
  delivery tip is `db58947ddfa7fae93c58fa3a61a422f892c13258` and the tree
  was clean. Review baseline: `f5b76c4a4`, the plan that Plan Review
  returned stable. Trusted base: `816f08697`.
- **Scope packet:** ten commits from the baseline; 23 files. K files:
  `framework.md`, `schema/action-schema.md`, `docs/rule-mechanics.md`,
  `docs/card-weight.md` (new), `README.md` and `runtime.md` (two sentences,
  found by task 7.3's search). The rest is in this change folder.
- **Checks run by the presiding session:** `openspec instructions apply`
  reports 35 of 35 tasks complete. `openspec validate --strict` is valid.
  From K, `check-framework.mjs` prints 41 `ok` lines and no failure, and
  `check-server.mjs` prints `0 problems`.
- **`skip_specs`:** still holds. The delivery changed only K and this
  change folder; no accepted requirement describes K.
- **Coverage:** `new`, the first complete delivery. Stage 1 is isolated.
- **Isolated Stage 1:** `session-handoff.mjs start --kind change
  --coverage new --round 1 --baseline f5b76c4a4`.
  - Session `47a32d4e-2090-4fb6-9f22-523ac0f2e3d6`, "Review #1
    [7a1cdac7]", `paseo-session: contained (pi-reviewer)`.
  - Requested and observed: `claude-bridge/claude-fable-5-2`, medium; the
    role `change-reviewer` comes from the change overlay.
  - Status `completed` (`review-collected`). Validation found no problems
    (12,907 bytes). The result is not flagged, so it is usable.
  - The repository post-check completed. Its limit: it cannot detect
    pushes, writes outside the reviewed worktree, or changes to other
    branches, worktrees or the stash.
  - The result is copied whole, as captured output, to
    `evidence/change-review-round-1-stage-1.md`.

### Stage 1 result (isolated reviewer, advisory)

The reviewer found that the delivery matches the plan in structure: 18
rules now `pasted`, 37 command entries with the not-built paragraph, 36
new facts and 9 new helpers, the map's 18 and 39 rows, a budget table
that agrees with the projection, the held words not adopted, and changes
only in K and the change folder. It ran no command. It raised six
findings, RF1 to RF6, and an outcome note: the designed small change is
about 1.8 times the measured v1 run, which the delivery discloses and the
owner decides at acceptance.

### Stage 2

No Feedback Item came with this review. The presiding session checked
each finding's quoted text in the delivery. All six stand.

| Finding | Checked | Disposition and route |
|---|---|---|
| RF1. The default not-built sentence, "do by hand what this Definition says", contradicts several Definitions | 17 entries carry the sentence; `record-header` says the agent never composes the header by hand; `admission` is never agent-facing; `sessions.launches` forbids starting a session any other way | **Accepted.** The sentence is the plan's (design D6), so this is a possible plan change: continued in Plan Review Stage 2 (`plan-review.md`, round 3). The executor also under-applied D6's "name today's command" case; that part is an implementation correction |
| RF2. A moved sentence lost "as they were said"; Automated Evidence 5 proves presence, not equivalence; one Kit source clause is stale; one Effects sentence was narrowed | `grep` finds no "as they were said" in F; F:1794; F:1981 | **Accepted,** implementation correction: restore the clause in the rule, restore the narrowed wording, update the Kit source clause and the mapping row, and record the reading of the "already there" rows |
| RF3. RM and CW point into the change folder, which the archive moves | RM:102, RM:131, CW:172 | **Accepted,** implementation correction: cite the change by name and fix "the map above" |
| RF4. The first-paragraph rule is stated for every command but applied only to helpers a step cites; the lead rule and a cross-reference are off | S §8, S §8b line 618; `integrate-paths` reaches a card as a fact's observer | **Accepted.** The scope gap is the plan's (design D5 named only commands a step cites): continued in Plan Review Stage 2. The cross-reference is an implementation correction |
| RF5. The baseline counts the isolated reviewer's launch as 104 bytes, the marker message only | `evidence/session-weight.mjs` line 27: the pattern matches the marker, not the packet that follows it | **Accepted,** implementation correction: count the packet message, rerun, and carry the figures through. v1 is understated, so the direction of the comparison does not change |
| RF6. Four small inaccuracies in `evidence.md`, the acceptance prompts and CW | `evidence.md` lines 790 and 1058; CW line 6 | **Accepted,** implementation correction |

**Outcome so far.** The delivery achieves the structure the owner
confirmed. It is not acceptance ready: RF1 would put a contradictory
instruction on cards in the first live runs, and RF2 removed a duty from
a rule, which the confirmed limits forbid. The reviewer's outcome note
stands for acceptance: the designed small change is heavier than the
measured v1 run, and the delivery says so.

**Route.** The plan parts of RF1 and RF4 go to Plan Review Stage 2 in
this session, then Change Update. The corrections then run in a new
Change Execute session under the plan's confirmed execution authority,
and its delivery returns here for round 2. Human Acceptance is not
opened.

## Round 2 (2026-11-18)

### Preflight

- **Entry:** automatic, the corrected delivery returned from Change
  Execute to this planner session. Round 2 of the current count.
- **Placement:** branch `change/weight-design-catalogue`, the same
  worktree, tip `97b6435ffd6af4ec68cebbfe987cb07a79a23a33`, clean.
  Baseline: `559e2bcb0`, the plan Plan Review round 3 returned stable.
- **Scope packet:** nine commits, 13 files: F, S, RM and CW in K;
  `evidence.md`, three evidence files, `mechanics-mapping.md`,
  `w2-input.md`, `cutover-cost-recommendation.md` and `tasks.md` in this
  folder.
- **Coverage:** `bounded`, a delivery returned after a review
  correction. Stage 1 runs in this session; no reviewer is dispatched.
- **Checks run here:** 42 of 42 tasks complete; `openspec validate
  --strict` valid; `check-framework.mjs` 41 `ok` and no failure;
  `check-server.mjs` `0 problems`. `skip_specs` still holds.

### Stage 1 (context-integrated) and Stage 2

| Finding | Observed at `97b6435ff` | Result |
|---|---|---|
| RF1 | The old sentence is nowhere in F. All 37 not-built sentences were read: 7 say stop and report, 18 name today's command or the call wrapped, 12 say what to read or do by hand where nothing reserves it | Corrected |
| RF2 | F:1794 says "once, as they were said"; `branch-cleanup` Effects has "a route that publishes nothing, as `change.complete`'s local-only route"; `evidence.md` 11.2 records the reading of the "already there" rows | Corrected |
| RF3 | No path into this change folder and no "map above" remains in K | Corrected |
| RF4 | S §8 states the rule and the mark; S §8b cites "A command's first paragraph"; `w2-input.md` lists the exceptions | Corrected, with the limits below |
| RF5 | The script counts the packet message; the v1 run is 374,911 bytes (launch 11,473) | Corrected |
| RF6 | The prompts and CW carry the corrected wording; Human Acceptance 1 lists the six cards over their limit until their commands are built | Corrected |

No new defect that blocks acceptance was found.

**Nonblocking, recorded:**

- `evidence.md` 10.3 still gives round 1's interim total (1,086,598; it
  is 1,090,260) and names three long first paragraphs; `w2-input.md`
  holds the current list, which adds `plan-readiness` and
  `change.write`.
- Twelve continuation paragraphs in `session` and `session-label` have
  no lead; listed for W2.
- The C1 renderer shows no route command; noted for W2.
- The executor's `close-source` was refused as already archived. No
  effect on the delivery.

**Automated Evidence 1 to 10:** the executor's round 2 results are in
`evidence.md`, "Round 2". The presiding session reran the checkers and
the validation, and read the corrected text. The projection and the
sentence check were not rerun here.

**Result:** stable. The delivery is ready for Human Acceptance 1 to 3.
What it means for the confirmed outcome: the baseline, the budget, the
delivery design, the catalogue and the W2 input are delivered. The
designed small change is heavier than the measured v1 run (656,452
against 374,911 bytes), which the budget admits as a growth limit and
the owner decides at acceptance. No live run proves agents follow the
lighter cards; that is W2's and C3's.

## Owner feedback after round 2 (2026-11-18)

Round 2 returned the delivery stable and presented Human Acceptance 1 to
3. The owner did not answer them. The owner asked how the lighter cards
could be known not to degrade performance and reliability, and then
directed additions (the owner's words are in `confirmed-meaning.md`,
"Owner amendment after delivery"):

- each rule has a one- to two-sentence summary, addressed to the agent,
  printed on every card that cites the rule; one field, not two; the
  planner drafts them;
- once-per-session printing reverts to full text or a reference where
  the runtime cannot detect that a rule is still held, and that option is
  tested against the recommended design.

This is owner direction that changes the plan, not a finding. It is a
possible plan change and is continued in Plan Review Stage 2
(`plan-review.md`, round 4). No Human Acceptance result is recorded. The
next delivery starts a new count of rounds here.

## Round 1 of the second count (2026-11-18)

### Preflight

- **Entry:** automatic, the delivery of the owner's amendment returned
  from Change Execute to this planner session. The owner's direction
  after round 2 started a new count; this is its round 1.
- **Placement:** branch `change/weight-design-catalogue`, the same
  worktree, tip `09b439de88808127eb953587b339e2e2733915de`, clean.
  Baseline: `ae3da12d1`, the plan Plan Review round 4 returned stable.
- **Scope packet:** nine files. In K: F (the 58 `Intent` fields), S (§8
  and §8b) and CW. In this folder: `evidence.md`, `tasks.md`,
  `w2-input.md`, `cutover-cost-recommendation.md`,
  `evidence/projection-w1.txt` and `evidence/check-summaries.mjs` (new).
  Nothing under `openspec-kit2/bin/` changed.
- **Coverage:** `bounded`: the amendment adds to the delivered result and
  replaces none of it. Stage 1 runs in this session; no reviewer is
  dispatched.
- **Checks run here:** 48 of 48 tasks complete; `openspec validate
  --strict` valid; `check-framework.mjs` 41 `ok` and no failure;
  `check-server.mjs` `0 problems`; the always-on digest is the same in
  the working tree and at the base `816f08697`. `skip_specs` holds.

### Stage 1 (context-integrated) and Stage 2

- Tasks 12.1 and 12.3 to 12.6 are delivered as planned. The designed
  small change is 649,573 bytes; the limits were recomputed.
- The executor read each draft against its rule's whole Statement, as
  task 12.2 asked, copied all 58 unchanged, and reported five that
  differ. The presiding session read the cited Statement paragraphs. All
  five reports are right.

| Finding | Checked | Disposition and route |
|---|---|---|
| RF7. `routing.working-mode`: "keep questions and inspection READ-ONLY" | "Questions keep the mode": a question about work under way is answered in that work's mode | **Accepted.** The draft is the plan's, so a plan change: Plan Review Stage 2 (`plan-review.md`, round 5) |
| RF8. `sessions.owner-questions`: "brings the rest to the owner unchanged" | "Bring it in your own words"; only the issue and the facts stay unchanged | **Accepted,** as RF7 |
| RF9. `sessions.orchestration`: adds a duty to show the owner a sequence the owner prescribed | "Their words are the approval. Ask nothing more" | **Accepted,** as RF7 |
| RF10. `review.isolation`: omits the further isolated review of an effectively new plan correction the owner approved | "Effectively new" | **Accepted,** as RF7 |
| RF11. `review.correction-routing`: has `review.dispose` bring a correction to the owner "whenever meaning could change" | "When the owner decides", "The proposing action asks" | **Accepted,** as RF7 |

**Nonblocking, recorded:** the comment at `bin/lib/framework.mjs` line 68
still describes the old form of Intent; it is listed for W2
(`w2-input.md`). `evidence/check-summaries.mjs` needs
`rule-summaries.md` as its argument.

**Outcome so far.** Not acceptance ready: five summaries in F would tell
an agent something their rules do not say. The other 53 agree.

**Route.** Plan Review Stage 2 in this session, Change Update of the five
drafts, then a new Change Execute session for tasks 13.1 and 13.2, whose
delivery returns here for round 2. Human Acceptance is not opened.

## Round 2 of the second count (2026-11-18)

- **Preflight:** automatic return from Change Execute; tip
  `96069f1accefd54ee8283b896882014fc4ac9e29`, clean; baseline
  `095419197`. Coverage `bounded`; Stage 1 in this session. Checks run
  here: 50 of 50 tasks; `openspec validate --strict` valid;
  `check-framework.mjs` 41 `ok`; `check-server.mjs` `0 problems`;
  `check-summaries.mjs` and the always-on digest as the executor
  reported. Nothing under `openspec-kit2/bin/` changed.
- **RF7, RF8, RF9, RF11:** corrected; each draft agrees with its
  Statement.
- **RF10, `review.isolation`:** still differs, narrowly. The draft says
  "whenever the owner asks for a review"; the Statement says an
  owner-requested review is isolated "unless the owner asks for an
  in-context review". **Accepted.** The draft is the plan's: Plan Review
  Stage 2 (`plan-review.md`, round 6). The presiding session read the
  rule's five paragraphs whole for the new draft.
- **Figures:** designed small change 650,157 bytes; limits recomputed by
  D7's rule; CW and the prompts carry them.
- **Route:** Change Update of the one draft, then Change Execute for task
  14.1; its delivery returns here for round 3. This is the one defect
  batch the limit allows; a further difference stops for the owner.
  Human Acceptance is not opened.

## Round 3 of the second count (2026-11-18)

- **Preflight:** automatic return from Change Execute; tip
  `37bb8a255559ff69ebda8f724fd6c33242c05e23`, clean; baseline
  `e4bd5e803`. Coverage `bounded`; Stage 1 in this session.
- **Checks run here:** 51 of 51 tasks; `openspec validate --strict`
  valid; `check-framework.mjs` 41 `ok` and no failure;
  `check-server.mjs` `0 problems`; `check-summaries.mjs` 58 of 58 equal,
  none over 350 bytes, no other field changed; the always-on digest
  unchanged; `project-cards.mjs` output equal to
  `evidence/projection-w1.txt`. Nothing under `openspec-kit2/bin/`
  changed.
- **RF10:** corrected. F's diff is the one `Intent` line of
  `review.isolation`, which now says "unless they ask for it in
  context". It agrees with the Statement.
- **Figures:** designed small change 650,277 bytes; no limit changed.
- **Result:** stable. No finding is open. The delivery is ready for
  Human Acceptance 1 to 3. Limits: no live run proves agents follow the
  lighter cards (W2 and C3); the field keeps the name `Intent` until W2;
  the designed limit is provisional until W2's comparison.
