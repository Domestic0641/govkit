# Plan Review: weight-design-catalogue

Short names as in `design.md`: K is `openspec-kit2/`, F is `K/framework.md`,
S is `K/schema/action-schema.md`, RM is `K/docs/rule-mechanics.md`, and CW
is the new `K/docs/card-weight.md`.

## Round 1 (2026-11-18)

### Preflight

- **Entry:** automatic, from Change Initiate, in the session that wrote the
  plan (Paseo agent `864c6f27-211c-4c05-a19d-dd62e6bda96c`, planner role,
  Fable 5.2 medium through `claude-bridge`). The owner gave no separate
  direction for this review. The four model pairs the owner named are in
  `confirmed-meaning.md`.
- **Placement:** branch `change/weight-design-catalogue`, worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/weight-design-catalogue`, Paseo
  workspace `wks_10403093ef5b791c`. The tree is clean and the branch is
  unpublished. Trusted base: `main` and `origin/main`, both at
  `816f086976927a051d39bff9a2fae48609f3e969`, which is the merge base. The
  plan was first committed as `a1229efe9`. This record is added to that
  working commit by amendment, which is safe: no one had relied on it.
- **Change Initiate's readiness result:** `ready`. The schema-reported
  artifacts were inspected (proposal, design and tasks done; specs
  skipped). The design holds one Documentation Plan and one Effect
  envelope, and the proposal holds one Evidence and Acceptance Plan with
  the labels Automated Evidence 1 to 10 and Human Acceptance 1 to 3 in
  order. No delta exists, and none applies (`skip_specs: true`). The task
  ledger has 34 tasks in 10 groups.
- **Plan readiness, checked again here:** `openspec status` reports
  `isPlanningComplete: true`, and the action context is repository-local.
  `openspec validate weight-design-catalogue --strict` is valid.
  `openspec instructions apply` reports 34 tasks, none complete, state
  `ready`. `skip_specs: true` holds: K is outside
  `.openspec-kit/distribution.txt`, no accepted requirement describes K's
  design text, and no delta file exists. Each task names a deliverable and
  a proof, and the groups are named for results. Result: `ready`.
- **Same-context rewrite at Initiate:** the proposal, design and tasks were
  reread against the confirmed meaning before the checkpoint. One
  difference was found and corrected before the commit: an earlier draft
  kept the six preamble topics with the card, and the confirmed meaning
  puts all seventeen universal items in the static file. The design now
  follows the confirmed meaning and records the lighter option as an
  alternative for the owner (design D2).
- **Practice archive:** `openspec-archive-rehearsal.mjs --change
  weight-design-catalogue --target-ref origin/main --json` returned
  `passed`, with no paths, no detail and no whitespace findings (source
  `a1229efe9`, target `816f08697`).
- **Baseline checks (run by the presiding session):** from K,
  `check-framework.mjs` prints 41 `ok` lines and no failure, and
  `check-server.mjs` prints `0 problems`.
  `evidence/planning-card-sizes.mjs` reproduces the table in design,
  "Planning measurements".
- **Overlap:** one other change is active, `build-ledger-layer` (item C2),
  in planning on `change/build-ledger-layer`. Its plan edits no file in K
  and waits for this change at its task 9.1.
- **Coverage and rigor:** round 1 of the current count; coverage `new` (no
  earlier review baseline). Factors:
  - Scope: design text in five K files and records in the change folder;
    non-normative; nothing is built.
  - Risk: W2, C2, C3 and C7 build or judge from this text, so an error
    would spread. A wrong delivery design could weaken how agents follow
    the rules.
  - Complexity: nine decisions that interact (delivery, the command
    Definitions, the catalogue, the budget), in a 4,362-line file.
  - Uncertainty: no live run shows how agents behave when a rule was given
    earlier in the session; the session records may not show every v1
    load.
  - Reversibility: fully reversible by revert.
  - Invalidated claims: none; this is the first review.
  - Alternatives: each of D2, D3, D5, D6 and D7 has several credible
    approaches.

  Rigor: **Deep**, because several credible approaches exist for each main
  decision and the decisions interact. Stage 1 is isolated, as the rule
  requires for an automatic `new` Deep review.
- **Isolated Stage 1:** `session-handoff.mjs start --kind plan --coverage
  new --round 1`, on checkpoint `1eb2a0242` (the plan with this record's
  Preflight section).
  - Session `97fe38a7-a97a-4472-a1a0-591a6956d6fe`, "Review #1
    [2559e0f2]", `paseo-session: contained (pi-reviewer)`.
  - Requested and observed: `claude-bridge/claude-opus-5-5`, high; the
    role `plan-reviewer` comes from the change overlay `model-roles.yaml`.
    One start attempt, classified `started`.
  - Status `refused`, reason `review-result-empty`. The session ran from
    12:31 to 12:37 UTC, read the plan and K, and ended without a final
    result. The helper returned the external-reviewer handoff.
  - The repository post-check completed. Its limit: it cannot detect
    pushes, writes outside the reviewed worktree, or changes to other
    branches, worktrees or the stash.
  - **Usability:** no result is admitted. An empty result admits nothing
    in part. The presiding session read the end of the reviewer's activity
    log to find the cause. The log holds the reviewer's working notes, not
    findings, and none of it is used as Stage 1.
  - **Consequence:** Stage 1 has not run. A workflow run dispatches at
    most one isolated Stage 1 for the same target and baseline, so no
    second reviewer was started. The owner chooses how Stage 1 runs:
    another isolated review at the owner's request, Stage 1 in the
    presiding session, or an external reviewer with the handoff packet.
    The plan is not stable.

### The Stage 1 result, admitted on the owner's decision

- **What was found.** The owner said "Read the session log". The
  reviewer's Pi session record
  (`01a1eea4-11c7-7321-a090-32a388584f63`, last message at 12:37:36 UTC)
  ends with a complete result inside the helper's result markers: 15,060
  characters, eight findings and a Limitations section. The helper did
  not collect it. The cause was not found.
- **The owner's decision.** Owner, 2026-11-18: "Admit it". The helper's
  refusal is waived for this result. It is recorded as waived, not as
  passed: the helper's own validation of the result did not run.
- **The result.** Copied whole, as captured output, to
  `evidence/plan-review-round-1-stage-1.md`. It reviewed checkpoint
  `1eb2a0242`. Requested and observed: `claude-bridge/claude-opus-5-5`,
  high.
- **Its limits, as it states them.** No shell: it ran no checker, no
  validation and no `git` command. It did not see the
  `build-ledger-layer` branch, opened no Pi session record, read the
  inventory, S and the roadmap in part, and did not check the owner's
  quotes against the source session. The presiding session ran the
  checkers, the validation and the practice archive (Preflight above).

### Stage 2

No Feedback Item came with this review. Each finding was checked against
the plan and K before its disposition. All eight are accepted. None
changes the outcome, a boundary, an acceptance criterion or the effect
envelope, so each is a correction within the confirmed meaning, routed to
Change Update in this session with coverage `bounded`.

| Finding | Checked | Disposition and correction |
|---|---|---|
| RF1. The two rules kept `linked` fail the plan's own test; the lever saves nothing; the wording is wider than the confirmed meaning | `sessions.from-a-follow-up` (F:1821) and `sessions.another-repository` (F:1983) both govern what is decided before `session start`; the `session` Definition names no other repository | **Accepted.** D2 decides neither rule at planning: execution tests all seven candidates (task 4.6). One that fails is `pasted` and stays on no card, as at the base. D2 states that the lever is expected to save little or nothing and why the meaning is still adopted, and records the wider wording. Human Acceptance 3 shows the count and the wording. Task 3.5's pre-decided delivery is removed |
| RF2. No item is asked to make commands print the moved text | F's opening requires only a code and fix text | **Accepted.** D5 adds one sentence to F's opening (task 3.5), shows the whole Definition while a command is unbuilt, and D8 and the roadmap notes carry the obligation to W2, C2, C3 and S |
| RF3. Splitting "without changing a word" breaks S §8's style; 80 words and 800 bytes disagree | S §8, "Statement style" | **Accepted.** A split adds bold leads, listed as form edits. The cap and the trigger are both 600 bytes (D5, task 5.4) |
| RF4. `open-items` has no valid destination | F catalogues one action command, `change.write`; S §6b is outside F and D10 | **Accepted.** S §6b is not a destination. An `open-items` sentence moves only to a catalogued command the topic names; otherwise it stays (D4, task 4.3) |
| RF5. The baseline and the projection cover different work; the Static class has no source | D1's run rule left out the pre-workspace Initiate session | **Accepted.** D1 includes that session's part for the change, defines the same span on both sides with a fallback, and defines a derived Static figure for both versions. D9 states what remains (tasks 2.2, 2.3) |
| RF6. The roadmap notes omit two departures | Roadmap W1: "set from the baseline"; "one real idea" | **Accepted.** Both are added to the notes with the owner's authority for each |
| RF7. The not-built mark follows who defined a helper | No v2 command is built at the base; `git-changes` has an ad hoc note | **Accepted.** One rule by build state: every command entry carries the paragraph until its building item removes it (D6, task 5.5) |
| RF8. CW would hold a third copy of the `linked` pairs | D2 and D7 | **Accepted.** CW points to where F states the pairs and lists none (D2, D7, task 8.3) |

**Minimum sufficiency after the corrections.** The outcome and its
baselines are unchanged. Material differences: task 5.5 adds the
not-built paragraph to every command entry (about 30 one-paragraph
edits), kept because a mark that follows authorship would mislead the
first live runs; the projection also prints an interim size. Work
removed: the pre-decided delivery of two rules, the S §6b destination and
CW's list of pairs.

**Roadmap effect.** None by this change. The proposal's notes for the
Roadmap Develop lane gain four entries.

**Checkpoint action.** Entry: Stage 2 correction in the presiding
session. The commits `1eb2a0242` (reviewed by Stage 1) and `0feaf1630`
are preserved. The corrections and this record are one successor commit
with the prefix `update:`.

## Round 2 (2026-11-18)

### Preflight

- **Entry:** automatic, from Change Update in this session. Round 2 of
  the current count.
- **Coverage:** `bounded`. Every changed surface is known: design D1, D2,
  D4, D5, D6, D7, D8, D9 and D10; the proposal's roadmap notes, Automated
  Evidence 6 and Human Acceptance 3; tasks 1.3, 2.2, 2.3, 3.3, 3.5, 4.3,
  4.6, 5.4, 8.3 and the new 5.5. The outcome, boundaries, envelope and
  evidence labels are unchanged. Stage 1 is context-integrated; no
  reviewer is dispatched. Rigor: Verification.
- **Plan readiness:** `openspec status` reports `isPlanningComplete:
  true`; `openspec validate --strict` is valid; 35 tasks, none complete.
  One Documentation Plan, one Effect envelope, one Evidence and
  Acceptance Plan; labels Automated Evidence 1 to 10 and Human Acceptance
  1 to 3 in order. `skip_specs: true` still holds: the corrections add no
  behaviour and no delta. Result: `ready`.

- **Practice archive:** run on the committed corrections; it returned
  `passed` against `origin/main` (`816f08697`), with no paths, no detail
  and no whitespace findings. This line was then added to the same
  commit by amendment, before anyone relied on it.

### Stage 1 (context-integrated)

Each correction was read in the plan against its finding:

- RF1: D2 names seven candidates and decides none; tasks 1.3, 3.3 and 4.6
  agree; no text still says two rules "meet the test".
- RF2: D5 "The command must say it" and "Until a command is built"; task
  3.5; D8's list by item; the proposal's note.
- RF3: D5 and task 5.4 both say 600 bytes and add leads.
- RF4: D4 and task 4.3 exclude S §6b; D10's S row is unchanged, so
  Automated Evidence 5's "destination text is in F" holds.
- RF5: D1's three paragraphs; tasks 2.2 and 2.3; D9's first bullet. The
  envelope already covers records of this repository's sessions.
- RF6: the two notes are in the proposal.
- RF7: D6 and task 5.5; D5 ties the whole-Definition showing to the same
  paragraph; D7 prints the interim size.
- RF8: D2, D7 and task 8.3.

One defect was introduced and corrected in the same batch: task 3.3 still
left the two uncited rules `linked` by decision; it now leaves them for
task 4.6. No new finding remains.

### Stage 2 and acceptance preview

- **Result:** stable. No item is open.
- **Automated Evidence 1 to 10:** each has a check an executor can run in
  this worktree and an expected result. Automated Evidence 2 depends on
  what the session records hold, and D1 says what is done when they fall
  short. Automated Evidence 7 depends on the projection reaching D7's
  threshold; missing it returns to the planner.
- **Human Acceptance 1 to 3:** the owner confirms the budget, the Q10
  wording, and the delivery design with the catalogue decisions. None is
  inferred here.
- **Limits:** no live run proves agents comply with the lighter cards;
  that proof is W2's and C3's. The Stage 1 result was admitted by the
  owner's waiver of the helper's refusal.
- **Execution authority:** the owner's confirmation of the meaning covers
  Change Execute once the plan is stable (`confirmed-meaning.md`).

## Round 3 (2026-11-18): from Change Review round 1

This round starts a new count. It takes the plan parts of Change Review
round 1 (`findings.md`, RF1 and RF4).

### Stage 2

| Item | Assessment | Disposition |
|---|---|---|
| RF1. The plan's default not-built sentence tells the agent to do by hand what a Definition reserves for the command | True for `record-header`, `admission`, `session` and others. Design D6 wrote the sentence | **Accepted.** D6 now gives three cases in order: today's command; what to read by hand; stop and report. Within the confirmed meaning: the meaning says only that an unbuilt entry is marked |
| RF4. D5 named only commands a step cites, while a card also shows fact observers and route commands; the not-built paragraph's place in the lead rule was unsaid | True: `integrate-paths` reaches a card as an observer | **Accepted.** D5 covers every command a card shows, the exceptions go to `w2-input.md`, and the not-built paragraph is a mark outside the lead and size rules |

Both corrections preserve the outcome, boundaries, acceptance criteria
and envelope. Expected coverage: `bounded`. They go to Change Update in
this session. Tasks 11.1 to 11.7 carry these and the implementation
corrections of `findings.md` to a new Change Execute session.

### Change Update return and bounded review

- **Changed:** design D5 (scope, exceptions, the mark) and D6 (the three
  cases); `tasks.md`, new group 11. Nothing else in the plan changed.
- **Readiness:** `openspec validate --strict` is valid; 42 tasks, 35
  complete. One Documentation Plan, one Effect envelope, one Evidence and
  Acceptance Plan, labels unchanged. `skip_specs: true` holds.
- **Stage 1 (context-integrated, Verification):** D6's three cases cover
  every entry the reviewer named and conflict with no other decision.
  D5's wider scope agrees with S §2 as delivered. Each task of group 11
  names its target, its correction and its proof, and each finding has a
  task. Automated Evidence 5's label and check are unchanged; task 11.2
  adds the reading that proves equivalence.
- **Result:** stable. Execution authority: the owner's confirmation of
  the meaning (`confirmed-meaning.md`); the corrections stay inside it.

## Round 4 (2026-11-18): the owner's amendment after delivery

This round starts a new count: it follows owner direction given after
control returned (`findings.md`, "Owner feedback after round 2").

### Stage 2

| Item | Assessment | Disposition |
|---|---|---|
| A summary for each rule, addressed to the agent, in one field, on every card that cites the rule; drafted by the planner | S §8b already shows Intent in each one-line form, but Intent is written for the owner ("Encourage: … Prevent: …"), and `work.delegation` has none. Renaming the field needs code, which W1 excludes | **Accepted on the owner's direction.** It adds to the confirmed meaning; the owner's words are recorded there. Design D11; the drafts are in `rule-summaries.md`; the rename is asked of W2 |
| Revert to full text or a reference where the runtime cannot detect that a rule is still held; test that against the recommended design | D3's fallback covers a missing record, not a stale one. W1 has no renderer and excludes live checks | **Accepted on the owner's direction.** Design D12: the condition is stated in S §8b, the comparison is asked of W2, and the designed budget is provisional |

The planner read the owner's "Ok" as taking both recommendations it had
put: the field is renamed in W2, and the test is W2's. Both are stated
to the owner in the handoff.

### Change Update return and bounded review

- **Changed:** `confirmed-meaning.md` (the amendment); design D11 and D12
  (new), D10 (three rows) and one return condition; the proposal's What
  Changes, Automated Evidence 6's expected result and Human Acceptance
  3's check; `tasks.md`, new group 12; `rule-summaries.md` (new).
- **Coverage:** `bounded`. The amendment adds to the result and replaces
  none of it or its framing. Stage 1 is context-integrated; no reviewer
  is dispatched. Rigor: Verification, with each draft read as below.
- **Readiness:** `openspec validate --strict` is valid; 48 tasks, 42
  complete. One Documentation Plan, one Effect envelope, one Evidence and
  Acceptance Plan; labels Automated Evidence 1 to 10 and Human Acceptance
  1 to 3 unchanged. `skip_specs: true` holds: K is not described by an
  accepted requirement.
- **Effect envelope:** unchanged. The edits are in S, F, CW and this
  folder, which the envelope covers. No file under `openspec-kit2/bin/`
  is edited.
- **Stage 1 (context-integrated):**
  - The 58 drafts were written from each rule's earlier Intent and the
    opening and paragraph leads of its Statement, not from every
    sentence. That is the limit of the planner's reading. Task 12.2 has
    the executor read each draft against its whole Statement and return
    any that differs, and Change Review reads them again.
  - All 58 rule ids of F have a draft; the longest is 327 bytes.
  - D11 and D12 contradict no earlier decision. D3's text stays; D12
    conditions it. Automated Evidence 6 allows the `Intent` change and
    still requires equal Statement digests.
  - Each task of group 12 names its target and its proof.
- **Minimum sufficiency:** one field, no code, no new document in K. The
  only new file is the drafts, which the owner asked for.
- **Roadmap effect:** none by this change. W2 gains three inputs through
  `w2-input.md`.
- **Result:** stable. Execution authority: the owner, 2026-11-18, "Ok.
  You update the plan", with the drafts supplied for the executor.

## Round 5 (2026-11-18): five drafts corrected

Round 2 of the count that the owner's amendment started. It takes RF7 to
RF11 of `findings.md`.

- **Stage 2:** each of the five drafts in `rule-summaries.md` said
  something its rule's Statement does not. The planner had drafted from
  each Statement's opening and paragraph leads; round 4 recorded that
  limit. **Accepted.** Each is rewritten from the Statement paragraphs
  the finding cites. Within the amended meaning; coverage `bounded`.
- **Change Update:** `rule-summaries.md` (five drafts and a note) and
  `tasks.md` (new group 13). Nothing else in the plan changed.
- **Bounded review (context-integrated):** each corrected draft was read
  against the cited paragraphs: questions about work under way keep the
  mode; the planner asks in its own words and keeps the issue and facts;
  the owner's prescription is the approval; a further isolated review
  follows an effectively new plan correction the owner approved; a
  correction that changes meaning, or is material or unbounded, goes to
  the proposing action, which asks. Each is at most 350 bytes. The other
  53 drafts are unchanged and were read whole by the executor.
- **Readiness:** `openspec validate --strict` is valid; 50 tasks, 48
  complete; labels and `skip_specs` unchanged.
- **Result:** stable. Execution authority: the owner's direction of
  2026-11-18 for the amendment; the corrections stay inside it.

**A failed write, corrected.** The commit `df3339837` recorded this
round, but the script that wrote the five drafts and group 13 had
stopped on its own length check (two drafts were over 350 bytes), so
neither `rule-summaries.md` nor `tasks.md` had changed, and the executor
was launched on that commit. The two drafts were shortened to fit and both
files are written in the successor commit. The readiness figures above
(50 tasks, 48 complete) hold from that successor.

## Round 6 (2026-11-18): one draft corrected

Round 3 of the count that the owner's amendment started. It takes RF10 as
`findings.md` records it in round 2 of its second count.

- **Stage 2:** accepted. The draft for `review.isolation` left out that
  the owner may ask for an in-context review.
- **Change Update:** `rule-summaries.md` (that draft) and `tasks.md` (new
  task 14.1). Nothing else changed.
- **Bounded review (context-integrated):** the draft was read against the
  rule's five paragraphs: where isolation applies, by rigor, effectively
  new, when the owner asks, decided from facts. It adds and contradicts
  nothing. It is under 350 bytes.
- **Readiness:** `openspec validate --strict` is valid; 51 tasks, 50
  complete; labels and `skip_specs` unchanged.
- **Result:** stable. Execution authority: the owner's direction of
  2026-11-18 for the amendment.
- **The round limit:** a fourth round in this count needs the owner's
  decision to continue.
