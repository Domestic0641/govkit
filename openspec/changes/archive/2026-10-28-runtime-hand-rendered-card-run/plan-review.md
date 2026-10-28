# Plan Review: runtime-hand-rendered-card-run

## Round 1 (automatic entry from Change Initiate)

### Preflight

- **Entry provenance:** `automatic`. The first complete plan from Change
  Initiate, at checkpoint `be7f8e813d964335de7c40e9a6087a1a84021e80`.
- **Placement:**
  - branch `change/runtime-hand-rendered-card-run`;
  - worktree `~/.paseo/worktrees/2zzjpg1o/runtime-hand-rendered-card-run`
    (Paseo workspace `wks_ccd98fa009df6d86`; `--verify-session` returned
    `ready-for-scaffold` before the scaffold);
  - trusted base `84d9fe35` (equal to `main`);
  - clean.
- **Review baseline:** none, because this is the first review of the plan.
- **Complete-plan readiness: `ready`.**
  - Status: `isPlanningComplete: true`. Proposal, design and tasks are done.
    Specs are skipped (`skip_specs: true`, no delta files).
  - One Evidence and Acceptance Plan, in `proposal.md`, with sequential
    labels Automated Evidence 1–4 and Human Acceptance 1–3.
  - One Documentation Plan, in `design.md`.
  - Delta applicability: no deltas. No accepted requirement owner is
    affected. The change writes only inside its own folder, and B1 and the
    drafts it reads have no accepted requirements.
  - Task ledger: 13 tasks in four groups, each with its check. Host effects
    sit inside the design's effect envelope.
  - `openspec validate runtime-hand-rendered-card-run --strict` passes, and
    `git diff --check` is clean.
- **Practice archive:** `openspec-archive-rehearsal.mjs --target-ref
  refs/heads/main` returned `passed`, with no paths and no whitespace
  findings.
- **Coverage:** `new` (round 1 of the count).
- **Rigor:** Focused. The plan writes outside the repository (a scratch
  clone), runs one paid model session in which the owner takes part, and
  commits a transcript of the owner's words. It makes no production,
  publication or permission changes.
- **Stage 1:** isolated read-only, on the pair the owner confirmed with the
  plan: `claude-bridge/claude-opus-5-5` at medium thinking (proposal,
  "Models").

### Stage 1 (isolated)

- **Reviewer:** Paseo session `c689e1c9-4c89-4c08-87e2-487f41333765`,
  `paseo-session: contained (pi-reviewer)`. Requested and observed:
  `pi-reviewer` / `claude-bridge/claude-opus-5-5` / medium. Pair source:
  owner-named. Reviewed checkpoint `43cd3763`.
- **Repository post-check:** completed. Limitation as the helper reports it:
  it cannot detect pushes, writes outside the reviewed worktree, or changes
  to other branches, worktrees or the stash.
- **Usability:** usable. The result is complete, labelled and within the
  reviewed target. Validation found no format problems.
- **Findings:**
  - RF1: D2 pastes `linked` rules in full without saying that this departs
    from the schema and `renderAction`, which link them.
  - RF2: the always-applying rule `records.privacy` is missing from the
    card.
  - RF3: the card's routes leave out the schema's default `findings` route.
  - RF4: committing a full readable transcript conflicts with the testing
    standard and is more than the minimum.
  - RF5: the clone keeps the B1 item, `openspec-kit2/` and worked
    `idea.intent` examples, which can stand in for the card.
  - RF6 (minor): no task checks the session's first message, and Human
    Acceptance 2's record location conflicts between proposal and design.
- **Reviewer limitations, resolved here:**
  - `be7f8e81` → `43cd3763` adds only `plan-review.md` (the Preflight
    record), so the reviewed plan is the plan Preflight saw.
  - `~/.cache/osgk-b1-run/` does not exist yet.
  - `paseo run` 0.11.2 takes `-d` (background), `--thinking`, `--label` and
    `--cwd`, as D5 uses them.
  - The owner's confirmation was read in Pi session `01a18285`. The preview
    said "The full run is kept as evidence" and did not specifically present
    a committed full transcript.

### Stage 2

Each finding was checked against the sources it cites. All six are
accepted as bounded corrections: each makes the card or the evidence more
faithful, and none changes the outcome, the boundaries, the effect envelope
or the owner's card review.

- **RF1: accepted.**
  - **Verified:** `drafts/rules.md` marks `planning.minimum-sufficiency`,
    `research.sources-and-depth`, `evidence.validate-relative-to-claim` and
    `owner.authority` `linked`. Schema §2 shows linked rules as links, while
    `runtime.md` § Materialization says "rendered in full (not links)".
  - **Correction:**
    - D2 keeps pasting linked rules in full. A link to a distillation Kit
      source would mean nothing to the run agent, and B1 asks whether a card
      can be enough.
    - D2 names this as a rendering choice that is shown at the D4 stop.
    - D7 has the report record the schema/runtime conflict and the link
      target problem as a C1 requirement.
- **RF2: accepted.**
  - **Verified:** `records.privacy` (`rules.md` l.266) and `owner.requests`
    (l.881) are the two `Applies: always` rules.
  - **Correction:** D2 item 5 adds the Statement of every `Applies: always`
    rule. Automated Evidence 1 and task 1.4 check for them.
- **RF3: accepted.**
  - **Verified:** schema §6 gives every action a default `findings`
    re-route to `review.dispose`, and §3's "Batches and interruption"
    paragraph says where an open line stops the procedure. No drafted
    preamble topic carries either.
  - **Correction:** D2 adds both schema texts to the preamble section, as a
    command would render them, marked as taken from the schema because the
    drafts have no topic for them. D7 records that gap for C1 and the
    conversion roadmap.
- **RF4: accepted.**
  - **Verified:** `.openspec-kit/standards/testing-and-evidence.md` § Judge
    and record says to record "a compact per-run record" with brief quotes,
    and "Do not commit raw transcripts, output streams, session logs".
  - **Correction:** `run/transcript.md` becomes `run/run-record.md`, a
    compact step-by-step trace with short quotes and tool-call
    observations. Its paths are written with `~`. The Pi session file stays
    on the host as the full evidence, and its path is recorded in
    `evidence.md`. This keeps "the full run is kept as evidence" from the
    owner's preview.
- **RF5: accepted.**
  - **Verified:** text naming `idea.intent` is found in `roadmaps/action-framework/`,
    `roadmaps/action-framework-conversion/`,
    `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/`,
    `openspec-kit2/` and two archived changes
    (`2026-10-28-runtime-git-pi-spike`,
    `2026-10-28-bootstrap-openspec-kit2`). No card fact reads any of them.
  - **Correction:**
    - D3 removes them in the clone's `b1-run` commit.
    - Before launch, `grep -rl 'idea\.intent'` in the clone must return
      nothing outside `improvements/`. That folder is the real idea list
      the facts read, and its one hit (`domain-packs`) only names the
      action. Hits there are recorded, not removed.
    - D7 adds a report check that lists every file the run agent opened
      beyond the card's named inputs.
- **RF6: accepted.**
  - **Correction:** task 3.2 compares the session's first user message with
    the approved card. Human Acceptance 2 is recorded in `evidence.md`, and
    the report quotes it.
- **Also corrected, from the reviewer's limitations:**
  - D2's `session` value: the agent writes `$PASEO_AGENT_ID`. The executor
    records the matching Pi session id beside it, because B3's trailers name
    Pi session ids.
  - D5: if the card exceeds 120 KB, it is too large to pass as one argument,
    and Execute raises this at the D4 stop.
- **Minimum sufficiency:** unchanged. The corrections add no files beyond
  renaming the transcript to a smaller run record, no tooling and no host
  effects.
- **Route:** Change Update in this session, expected coverage `bounded`,
  then Plan Review round 2.

## Round 2 (return from Change Update)

- **Entry provenance:** `automatic`. Change Update applied the round 1
  corrections in commit `1b284f03` and returned the plan here.
- **Coverage:** `bounded`. The update changes only what the round 1 Stage 2
  dispositions named, so this round is reviewed in the planner session.
- **Review:** each disposition was checked against the corrected plan.
  - **RF1:** D2 item 8 states the linked-rules rendering choice. Task 1.5
    shows it at the owner stop. D7 lists it as a planning-time C1
    requirement.
  - **RF2:** D2 item 5 carries every `Applies: always` rule. Automated
    Evidence 1 and task 1.4 check for them.
  - **RF3:** D2 items 5 and 10 carry the default `findings` route and the
    open-line stop, marked as schema text. D7 records the gap.
  - **RF4:** `run/transcript.md` is replaced by `run/run-record.md`
    everywhere. The session file stays on the host and is not committed.
  - **RF5:** D3 step 3 removes the named folders. Automated Evidence 2 and
    task 1.1 check with the grep.
    - **Refined during the update:** the grep excludes `improvements/`. It
      is the real idea list the facts read, and its one hit
      (`improvements/features/domain-packs/improvement.md`) only names the
      action. Hits there are recorded, not removed.
  - **RF6:** task 3.2 compares the first message with the card. Human
    Acceptance 2 is recorded in `evidence.md` in the proposal, design and
    task 3.4.
  - **Cross-references:** one stale reference (the host-wide `AGENTS.md`
    limitation, now D3 step 6) was corrected in this round. The others
    resolve.
- **Checks:** `openspec validate --strict` passes, `git diff --check` is
  clean, and the practice archive at `1b284f03` returned `passed` with no
  paths and no whitespace findings.
- **New findings:** none.
- **Result: stable.** The plan is ready for Change Execute.

## Round 3 (owner request from Change Execute, task 1.5 card review)

### Preflight

- **Entry provenance:** `human`. The owner, at the Execute card-review stop,
  asked: "Can you please route my feedback to plan review? I want to make
  sure that it's considered in the larger context of the entire roadmap and
  the overall objective of this project. What of my feedback needs to be
  layered into future roadmap items and what can be actioned now." Execute
  returned to this planner at checkpoint `d220b10f`.
- **Placement:** branch `change/runtime-hand-rendered-card-run`, this
  planner's worktree, HEAD `d220b10f`, clean. Trusted base `84d9fe35`.
  `main` has since advanced to `9f9a03e0`, which archives the unrelated
  change `enforce-whitespace-at-checkpoint` and touches no roadmap or this
  change.
- **Since the stable plan (`e1b1cdec`):** Execute completed tasks 1.1–1.4,
  wrote `card.md`, `evidence.md` and `evidence/owner-card-review-1.md`, and
  restructured the card as owner-directed changes under design D4 step 3.
  Proposal and design are unchanged. The run has not started.
- **Complete-plan readiness:** `ready` (unchanged artifacts; tasks.md
  changed only by completion marks).
- **Practice archive:** `--target-ref refs/heads/main` (`9f9a03e0`)
  returned `passed`, with no paths and no whitespace findings.
- **Count and coverage:** owner feedback given after control returned starts
  a new count; this is round 1 of it. Coverage `bounded`: no plan correction
  has been made, and the question is how the owner's card feedback divides
  between this change and later roadmap items.
- **Rigor:** Focused, as before.
- **Stage 1:** the owner asked for Plan Review, so one isolated read-only
  Stage 1 is dispatched with `--owner-request` and the owner's feedback
  verbatim, on the plan's confirmed pair (`claude-bridge/claude-opus-5-5`,
  medium).

### Stage 1 (isolated): not admitted

- **Reviewer:** Paseo session `adb134a8-f0ae-4c44-8ba1-dcc72206cc01`
  ("Review #1 [4eb5127e]"), `pi-reviewer` / `claude-bridge/claude-opus-5-5`
  / medium. Pair source: owner-named. Reviewed checkpoint `c9c9726e`.
- **Result:** the helper refused with `review-result-unlocated`. The
  repository post-check completed, and the worktree is unchanged.
- **Decision:** under `isolated-agent-profiles.md` (local isolated review),
  an unlocated result admits no partial result and permits no retry,
  follow-up or model substitution. The frozen external-reviewer handoff
  the helper returned is kept outside the repository at
  `~/.cache/osgk-b1-review/round3-external-reviewer-handoff.md`.
- **Next:** the owner chooses between the external handoff and keeping
  Stage 1 in this session. Stage 2 waits for an admitted Stage 1.

### Stage 1 result admitted from the session record (owner direction)

- **Owner direction:** "Wait, you just sent this to an independent
  reviewer? And the reviewer disappeared? Just find the pie session a
  record." The owner overrides the refusal for this result. This is
  recorded as **waived**, not passed: the helper's own collection did not
  admit it.
- **Source:** the reviewer's Pi session `01a18412-377d-71ef-a1b9-4b28113182a5`
  (Paseo agent `adb134a8`, archived). Its final assistant message is one
  complete result between the `<<<OSGK-REVIEW-RESULT` and
  `OSGK-REVIEW-RESULT>>>` markers (14,309 bytes), with findings and a
  limitations section. Kept outside the repository at
  `~/.cache/osgk-b1-review/round3-stage1-result.md`.
- **Helper defect observed:** the helper reported `review-result-unlocated`
  although the session's last message holds a complete, marked result.
  The cause was not investigated. It is a candidate improvement for the
  session-handoff helper, outside this change.
- **Usability:** usable. In scope, labelled, read-only (the repository
  post-check completed and the worktree was unchanged).
- **Feedback items assessed by the reviewer:** each part of the owner's
  three comments is divided into "now, in B1" and "later", by roadmap item.
- **Findings:**
  - RF1: the restructured card no longer matches design D1/D2, Automated
    Evidence 1 or tasks 1.3–1.4; the plan does not say B1 now tests the
    owner's layout.
  - RF2: C1's and A4a's proofs ("reproduces B1's card") cannot be met
    while card-only text has no design source. Rules already have an
    `Intent` field that could source the one-liners.
  - RF3: D7 sends findings only to C1, C2 and B2, but most of the
    feedback belongs to the conversion roadmap (A3, A4a, A6) and to C3
    and R.
  - RF4: inconsistencies in the card: (a) the Notes still carry Context
    and drafting-history text; (b) the added specs note contradicts the
    verbatim step 3; (c) "two parts" where there are three.
  - RF5: the owner co-designed the card, which weakens Human Acceptance 2.

### Stage 2

- **RF1: accepted. Bounded correction.** My earlier statement to the owner
  that no plan update was needed was wrong. The owner's layout is now what
  B1 tests, and the plan must say so.
  - **Verified:** D1 requires renderAction order and verbatim text, D2
    item 3 includes Profile and Context, task 1.3 checks "D2's order".
  - **Correction:** D1 and D2 describe the owner-directed layout and list
    every piece of text written for the card. Automated Evidence 1 and
    tasks 1.3–1.4 check against it. D7's limitations say the drafted
    layout was not run. The restructured card is kept.
- **RF2: accepted.**
  - **Verified:** every rule in `drafts/rules.md` has an `Intent` field
    (for example `planning.explore-stance`, l.15–16).
  - **Correction:** the always-on rule one-liners are built from each
    rule's `Intent` text. Preamble topics and schema texts have no such
    field, so their one-liners stay written for the card. D7 lists every
    piece of card-only text and the design owner it needs. Whether the C1
    and A4a proof wording must change is raised at Change Complete's
    roadmap reconciliation.
- **RF3: accepted.** D7 gains a section, "Design questions for the
  conversion roadmap and other runtime items", with each entry naming its
  item (A3, A4a, A6, C2, C3, R), the owner's words and B1's evidence. The
  change still writes no roadmap. Routing happens at Change Complete.
- **RF4: accepted.**
  - (b) and (c): the specs note is reworded to agree with step 3 ("for
    whether the objective concerns a capability the project already
    has"), and "two parts" is corrected.
  - (a): an owner choice. At the round-2 card stop Execute asks whether
    the Notes keep or drop their Context-contingency and drafting-history
    sentences, recommending drop (runtime-internal, as the owner said of
    Profile and Context) and keeping the behavioural notes. The choice is
    recorded as a deviation.
- **RF5: accepted.** D7's limitations add that the owner co-designed the
  card's layout before judging Human Acceptance 2.
- **The owner's question, answered from this assessment:** "now" is the
  card already restructured plus RF1, RF2, RF4 and RF5; "later" is the
  D7 routing section from RF3.
- **Route:** Change Update in this session, expected coverage `bounded`,
  then Plan Review round 4 in this session, then a fresh Change Execute
  launch that resumes at task 1.5.

## Round 4 (return from Change Update)

- **Entry provenance:** `automatic`. Change Update applied the round 3
  corrections in commit `de996e94`.
- **Coverage:** `bounded`, reviewed in the planner session.
- **Review:**
  - **RF1:** D1 now names the owner's layout and keeps `b8821362` as the
    drafted-layout comparison. D2 lists the eleven items in the card's
    order and the text written for the card. Automated Evidence 1 checks
    order, single full texts, resolving references, `Intent` lines and
    card-only text. Tasks 1.3 and 1.4 are reopened so Execute revises the
    card and re-records the evidence.
  - **RF2:** D2 item 5 takes drafted rules' lines from `Intent`. D7
    section 5 lists the card-only text and the proof-wording question.
  - **RF3:** D7 section 5 routes each design question to A3/A4a, C1, C2,
    C3 or A6/R, with no roadmap write.
  - **RF4:** D2 item 10 sets the specs note's wording and the two-part
    inventory. D4 step 2 and task 1.5 add the Notes choice at round 2.
  - **RF5:** D7's limitations add the owner's co-design.
  - **Cross-references:** D2 item numbers in the design and tasks were
    updated (items 7 and 8 became 10 and the D2 rendering-choice note).
- **Checks:** `openspec validate --strict` passes, `git diff --check` is
  clean, and the practice archive at `de996e94` returned `passed`.
- **New findings:** none.
- **Result: stable.** Change Execute resumes at task 1.3 (card revision),
  then the round-2 card stop.

## Round 5 (owner request from Change Execute, round-2 card review)

### Preflight

- **Entry provenance:** `human`. At the round-2 card stop (task 1.5) the
  owner said "Please route back to planning agent for stage 2", with
  feedback (verbatim in `evidence/owner-card-review-2.md`). Execute
  returned to this planner at `cceb575a`. The card at `a5bacf9c` is not
  approved, and no run has started.
- **Placement:** branch `change/runtime-hand-rendered-card-run`, HEAD
  `cceb575a`, clean. Trusted base `84d9fe35`; `main` is `9f9a03e0`.
- **Since round 4 (`750cfe54`):** Execute revised the card (tasks 1.3,
  1.4) and recorded the owner's round-2 feedback. Proposal and design are
  unchanged.
- **Readiness:** `ready`. **Practice archive** at `cceb575a`: `passed`, no
  paths, no whitespace findings.
- **Count and coverage:** owner feedback after control returned starts a
  new count; round 1 of it. Coverage `bounded`.
- **Rigor:** Focused.
- **Stage 1:** in this session. The owner asked for the planner's
  Stage 2, not for an isolated review.

### Stage 1 (context-integrated)

- **OF1: the agent is given the schema's vocabulary without its meaning.**
  Each step carries a type (observe, judge, review, act) and fields
  (`Ref`, `Of`, `Against`, `Produces`, `Mutates`, `Options`, `Stop`,
  `Ask`, `Blocked if`, helpers), but the card never says what they mean.
  The meanings are in schema §3 (for example: an act step "never
  commits"; a review step "has no Options and no Stop: it reports";
  `Of:` "the earlier steps whose output is checked"). The run agent would
  have to infer them, and a failure would be misread as a card-content
  failure.
- **OF2: helpers are not explained.** Step 1 references helper
  `openspec-show`; the card lists it only inside fact `project.spec-text`.
  Schema §2 says selectively used facts "are linked by the helper that
  observes them", so a helper is the retrieval command for a selective
  fact. The card does not say so.
- **OF3: a card rendering defect.** The research template's fence opens
  with four backticks (line 173) and closes with three (line 198). The
  fence never closes, so Routes, Notes, Facts and Rules render inside one
  code box. The first card (`b8821362`) was balanced; the round-3
  revision introduced it. Automated Evidence 1 has no check for it.
- **OF4: serving the whole schema instead.** The schema (527 lines) is
  written for whoever writes actions: lifecycle, catalogues, invariants,
  open points, and §10, a worked example of `idea.intent` itself, which
  D3 keeps out of the run. Serving it whole would add writer-only text and
  leak the worked example. Serving the action in its structured source
  form is a format choice B1's one run cannot compare with the rendered
  form.

### Stage 2

- **OF1 and OF2: accepted. Bounded correction.** D2 item 4 adds "How to
  read a step": each step type and field the card uses, with its meaning
  taken from schema §3 and §2 (verbatim sentences where they serve the
  agent, marked as schema text), including that a helper is the command a
  step may run to read a selective fact, listed with that fact. D7 routes
  the legend's source (the schema has no agent-facing glossary) to A3/A4a
  and C1.
- **OF3: accepted. Bounded correction.** Execute closes the research
  template's fence. Automated Evidence 1 and task 1.4 add a check that
  every code fence on the card closes with a matching fence.
- **OF4: accepted as a routed question, not acted on in B1.** The legend
  gives the agent the part of the schema it needs. Whether actions should
  be served in a structured form, or with a schema excerpt, instead of
  rendered prose, goes to D7 section 5 for C1 and A3/A4a. Testing it
  would need a second card and a second run, which is outside B1's one
  run. The owner can still ask for that at the card stop; it would be a
  plan change.
- **Route:** Change Update in this session, expected coverage `bounded`,
  then Plan Review round 6 in this session, then a fresh Change Execute
  that resumes at task 1.3.

## Round 6 (return from Change Update)

- **Entry provenance:** `automatic`. Change Update applied the round 5
  corrections in commit `b7ef13e6`.
- **Coverage:** `bounded`, reviewed in the planner session.
- **Review:**
  - **OF1, OF2:** D2 item 4 adds "How to read a step", sourced from schema
    §3 and §2, with writer-only text left out and helpers shown with their
    facts. D2's card-only text list covers its joining text.
  - **OF3:** Automated Evidence 1 and task 1.4 check that every code fence
    closes. Task 1.3 is reopened to close the research template's fence.
  - **OF4:** D7 section 5 routes the glossary gap and the structured-form
    question to A3/A4a and C1. No B1 test is added.
- **Checks:** `openspec validate --strict` passes, `git diff --check` is
  clean, and the practice archive at `b7ef13e6` returned `passed`.
- **New findings:** none.
- **Result: stable.** Change Execute resumes at task 1.3 (card revision),
  then the round-3 card stop.

## Round 7 (owner direction after round 6: widen B1 to a format comparison)

### Owner input

After the round 6 handoff the owner asked what B1 is for and said, verbatim
(speech-to-text): "if the experiment is to find the optimal way to present
the action to the Agent, then I think we need to look holistically at all of
the options. I think we want to convey the task as efficiently and clearly as
possible for the agent in a format. That they can follow reliably,
consistently, and accurately with as little ambiguity as possible. So I think
translating the schema could be one way of doing that as long as the agent
has clear instructions. On how to interpret the schema ... versus translating
it into prose form, which may introduce greater ambiguity and really actually
creates almost. second schema."

The planner recommended a format comparison before the live run. The owner
replied, verbatim: "I agree. I think we should broaden the scope of this to do
the more fulsome testing of the different options with scoring. Um, but I want
to be too rigorous with the scoring, I think there should be. There can be
several different success metrics that can be measured, and then there should
be holistic, holistic analysis to determine what worked best. And there could
be gray areas, some might be better than others. In different domains. And
then there could be areas where, like, there's specific defects or
improvement opportunities that are identified. So I want to just take this,
keep the important thing, I think, is to record the evidence and to come back
with. Some recommendations. And I think we will want to route the results to
an independent reviewer."

Read as "I don't want to be too rigorous with the scoring" (speech-to-text;
the rest of the sentence asks for several metrics and holistic analysis).
To confirm with the owner.

### Stage 2

- **Accepted: plan change (protected meaning).** B1's question widens from
  "is a hand-made card enough?" to "which form of an action does an agent
  follow most reliably, consistently and accurately, and is it enough to run
  `idea.intent` properly?" Within this change: B1 stays an experiment that
  builds nothing, and the format choice is what C1 needs before it starts.
- **Correction packet (proposed, for the owner's confirmation):**
  1. **Versions** of the same action, with the same run block, rules, facts
     and templates, differing only in form:
     - A: the current card (prose frame, always-on summaries, step legend);
     - B: the drafted action block in its schema form, with Profile and
       Context kept internal, plus an interpretation guide from schema §2–§3,
       and no restating prose;
     - C: a prose-first version that turns the procedure into instructions.
  2. **Probe:** a fixed question set about running the action (order,
     stops, what to write and under which template, headers, review lines
     and open lines, routes, the commit ban, helpers, privacy, batching),
     plus a short walkthrough to the first stop. The answer key is written
     from the drafts and schema and committed before any probe runs. Three
     fresh read-only sessions per version, on the live run's model and
     thinking level (Opus 5.5, medium): nine sessions, no owner time.
  3. **Measures, not a single score:** accuracy against the key, consistency
     across trials, ambiguity (hedges, disagreements, questions back), size,
     and defects or improvement opportunities each version exposes.
  4. **Analysis:** holistic, by domain (sequencing, stops and approval,
     writing and templates, review and routes, rules), with gray areas
     named. The result is recommendations, not a mechanical winner.
  5. **Owner chooses** the form at a stop. The live run (D4, D5) uses it.
  6. **Report and evidence:** probe transcripts' answers and scoring in the
     change folder; the report adds the comparison and recommendations.
  7. **Change Review:** the owner directs an isolated, independent Stage 1
     for the results.
  8. **Host effects added:** nine probe sessions, archived afterwards, and
     their model calls.
  9. **Roadmap:** B1's question and pass wording are updated at Change
     Complete.
- **Expected coverage:** the correction replaces B1's framing, so the
  planner proposes `effectively new` (fresh planner for Change Update, then
  isolated Plan Review). Only the owner's yes makes it so.
- **Execute:** the session revising the card continues; its card becomes
  version A. It stops at task 1.5 and nothing runs.

### Owner answer to the outline (round 7)

Verbatim: "In my opinion, it's really between A and B. The current card is
very prose heavy. I don't imagine we would need to test an even more prose
heavy version. And then for the schema version, are you saying this the The
referenced rules and so on would not be the values wouldn't be provided. I
think one of the things that's attractive is that we would want the rules to
Be present in whatever the schematic version is in full text so that the
agent doesn't have to do a ton of reading. So please measure token use."

Packet amended:
- **Versions:** A and B only; C is dropped.
- **B's content:** every rule, fact value and template in full text, as in
  A. Only the form differs: B has no always-on summaries and no prose
  restating rules or steps.
- **Measures:** token use is added: each version's size in tokens, and each
  probe session's input and output tokens from its Pi session file.
- **Probe sessions:** three per version, six in total.
- The owner did not object to the reading of the scoring sentence ("not too
  rigorous").
- The coverage question (`effectively new`) is still open.

### Coverage decision and correction packet for Change Update (round 7)

- **Owner decision:** asked whether the correction counts as `effectively
  new` because it replaces B1's question, the owner answered "yes". This
  approves the fresh planner for Change Update and the isolated Plan Review
  after it (`--owner-decision`).
- **Expected coverage:** `effectively new`.
- **Correction packet (final), for the fresh planner:**
  1. **Question:** which form of an action does an agent follow most
     reliably, consistently and accurately, at what token cost, and is the
     chosen form enough to run `idea.intent` properly? The original pass and
     fail criteria still apply to the live run.
  2. **Versions:** A, the current `card.md` (at the latest Execute commit);
     B, the same run block and the same rules, fact values and templates in
     full text, with the action shown in its drafted schema form (Profile and
     Context internal) plus a short reading guide from schema §2–§3, and no
     always-on summaries or prose restating rules or steps. No version C.
  3. **Probe:** a fixed question set about running the action (step order,
     stops, what to write under which template, headers, review and open
     lines, routes, the commit ban, helpers, privacy, batching) and a
     walkthrough to the first stop. The answer key is written from the
     drafts and schema and committed before any probe. Three fresh read-only
     sessions per version (six), on the live run's pair (Opus 5.5, medium),
     with no owner time and no access to the drafts or schema.
  4. **Measures:** accuracy against the key; consistency across trials;
     ambiguity (hedges, disagreements, questions back); token use (each
     version's size in tokens, and each probe session's input and output
     tokens from its Pi session file); defects and improvement
     opportunities each version exposes. Not a single score; the owner does
     not want the scoring to be too rigorous.
  5. **Analysis:** holistic, by domain (sequencing, stops and approval,
     writing and templates, review and routes, rules), with gray areas
     named, ending in recommendations.
  6. **Owner stop:** the owner chooses the form; the live run (D4 card
     review, D5) then uses it, unchanged otherwise.
  7. **Evidence and report:** probe answers, scoring and token counts in the
     change folder; the report adds the comparison and recommendations; the
     C1/A3/A4a routing in D7 section 5 is kept.
  8. **Change Review:** the owner directs an isolated, independent Stage 1
     for the results.
  9. **Host effects added:** six probe sessions, archived afterwards, and
     their model calls; nothing on Windows.
  10. **Roadmap:** B1's question and pass wording are updated at Change
      Complete, not in this change.
  11. **Owner words:** the round 7 sections above, verbatim.

## Round 8 (return from Change Update, effectively new)

### Preflight

- **Entry provenance:** `automatic`. A fresh planner applied the round 7
  final correction packet in commit `51c4baea` (`proposal.md`, `design.md`,
  `tasks.md`; new design D8, task 1.5 reordered after new tasks 1.6–1.10,
  Automated Evidence 5 and Human Acceptance 0 added). The planner session
  `a11adc89` was closed.
- **Placement:** branch `change/runtime-hand-rendered-card-run`, tip
  `51c4baea`, clean; the review baseline is `51c4baea`.
- **Readiness:** all schema artifacts done, `skip_specs: true` kept (the
  comparison changes no accepted behaviour), `openspec validate --strict`
  passes, `git diff --check` clean.
- **Practice archive** (`--target-ref main`, at `51c4baea`): `passed`, no
  paths, no whitespace findings.
- **Round count:** round 7 began a new count (owner direction after round
  6); this is round 2 of that count.
- **Coverage:** `effectively new`, by the owner's "yes" in round 7,
  "Coverage decision and correction packet for Change Update".
- **Rigor:** Focused. The correction adds an experiment design (answer key,
  probes, measures), six paid host sessions and a new owner stop.
- **Stage 1:** isolated and read-only, as the owner approved for an
  effectively new return.

### Stage 1 (isolated, read-only)

- Contained `pi-reviewer` session `1aa3c1f0`, `claude-bridge/claude-opus-5-5`
  at medium thinking (requested and observed), at `20cd2cbc`. Validation:
  markers and Limitations found, no problems; post-check completed.
- Seven findings (RF1–RF7). The reviewer's limitations: it ran no commands
  and read only parts of `card.md` and the drafts.

### Stage 2

- **RF1 (A and B barely differ): accepted, owner decision needed.** Checked
  by the planner: `card.md` already shows Purpose, the seven steps with
  their fields, Records, Routes and Notes verbatim from
  `drafts/planning.md`. The prose the owner sees is mostly the drafts' own
  step and rule text, which both versions carry. B as planned removes only
  the how-to (4 lines), the nine always-on lines, and recasts the legend:
  about 40 lines of an 81 KB card. The comparison would test "do the
  card-written guidance and summaries help?", not "schema against prose".
  The owner chooses the comparison's form; options are in the owner
  question below.
- **RF2 (B's contents and checklist undefined): accepted, plan correction.**
  D8 lists B's contents as D2 lists A's, including the schema texts and
  the default routes, so that content is identical; B's checklist becomes
  Automated Evidence 1b; D4 names which criteria apply to the chosen
  version.
- **RF3 (probe reads not controlled): accepted, plan correction.** Remove
  the "cannot read them" claim; task 1.8 and Automated Evidence 5 list
  every tool call and path each probe read or wrote, from its session file,
  and treat a read outside the card as a recorded defect; tokens are
  reported with and without tool-call turns.
- **RF4 (no blinding): accepted, plan correction.** Fix D7's limitation
  wording (Execute writes the key); score answers under neutral file names
  before unblinding; say at the owner stop that the analysis is not yet
  independently reviewed.
- **RF5 (Notes reading unconfirmed, stale round references): accepted.**
  The owner confirms the Notes reading (owner question below); the round
  references in D1, D2 item 9, D4 step 2 and task 1.5 are updated.
- **RF6 (token stand-in, prompt conflict, reset): accepted, plan
  correction.** D8 says the first-call input tokens stand in for "size in
  tokens"; the read-only instruction comes before the card and says the
  opener does not apply; the reset is `git reset --hard` plus
  `git clean -fdx` in the clone.
- **RF7 (mixed choice, label order): accepted, plan correction.** A mixed
  choice goes to the D4 review as an owner-directed deviation, recorded in
  the report as an untested form; labels listed in numeric order.
- **Coverage of the follow-up correction:** `bounded` if the owner keeps
  the comparison's framing (option 1 or 3 below); option 2 replaces B's
  design and would be proposed as `effectively new`.
- **Result: not stable.** Waiting for the owner's answers to RF1 and RF5.
  RF2–RF4, RF6 and RF7 are then applied together through Change Update.

### Owner answer (round 8)

- **RF1:** the owner answered "Okay option 1": keep A and B as planned,
  with the question narrowed to whether the card-written guidance and
  summaries help, and at what token cost. Coverage of the follow-up
  correction: `bounded`.
- **RF5:** not answered. Per RF5's remedy, the comparison uses the current
  Notes reading (paragraphs 1 and 3 kept), and the owner confirms it at
  the comparison stop (task 1.10), before the card review. If the owner
  drops all Notes, both versions are regenerated and the change is
  recorded as an owner-directed deviation.
- **Packet for Change Update:** RF1 option 1 and RF2–RF7 as dispositioned
  above.

## Round 9 (return from Change Update)

- **Entry provenance:** `automatic`. Change Update applied the round 8
  packet in commit `b7f6c631`.
- **Coverage:** `bounded` (RF1 option 1 keeps the comparison's framing),
  reviewed in the planner session. Round 3 of the current count.
- **Review:**
  - **RF1:** D8's opening and the proposal's Why state the narrowed
    question: whether the card-written guidance and summaries help, and at
    what token cost; not schema form against a prose rewrite.
  - **RF2:** D8 step 1 lists B's contents in order, including the default
    routes and schema texts, so A and B carry the same content. B's
    checklist is Automated Evidence 1b (proposal, task 1.6); D4 names the
    criteria for A, B or a mix.
  - **RF3:** the "cannot read them" claim is replaced; D8 step 3, task 1.8
    and Automated Evidence 5 list each probe's tool calls and paths read
    or written from its session file, and treat a read beyond the prompt
    as a defect. Tokens are given with and without tool-call turns.
  - **RF4:** D7's limitation says Execute writes the key and scores;
    scoring uses neutral names `p1`–`p6` before unblinding (D8 step 4,
    task 1.9); the owner stop says the analysis is not yet independently
    reviewed.
  - **RF5:** stale round references updated (D1, D2 item 9, D4 step 2,
    task 1.5); the owner confirms the Notes reading at the comparison
    stop (D8 step 6, task 1.10).
  - **RF6:** the first-call input-token stand-in is stated; the probe
    instruction comes first and says the opener does not apply; the reset
    is `git reset --hard` plus `git clean -fdx`.
  - **RF7:** a mixed choice is an owner-directed deviation under D4 step 3,
    recorded as an untested form; Automated Evidence labels are listed in
    numeric order.
- **Checks:** `openspec validate --strict` passes, `git diff --check` is
  clean, and the practice archive at `b7f6c631` returned `passed`.
- **New findings:** none.
- **Result: stable.** Change Execute resumes at task 1.6 (version B), then
  1.7–1.10, then the card review at task 1.5.

## Round 10 (owner direction after round 9: phased approach)

### Owner input

Asked whether the A/B difference was big enough to matter, the planner said
probably not and recommended dropping the probes. The owner then directed,
verbatim: "I would like to proceed with phases: use the existing approved
card as it is for an initial live test. Evaluate for agent
alignment/compliacne with the desired behavour. Goal is to assess whether
the agent is following the instructions as desired. Then once we have a
baseline that is being complied with we can do a phase 2 where you
identify hypotheses for how to improve efficiecny wihtout breaking
compliance, and then we can run several tests to try out diffent options
(full vs thin refrences of rules, facts on demand or fully provided,
always on rules in agents.md , etc)."

The planner asked two questions: (1) phase 2 as a separate follow-up
change, with B1's report ending in ranked efficiency hypotheses, each with
its test, routed at Change Complete; (2) whether the message approves the
card as it is (`card.md`, sha256 `3ed3e34e…`, Notes paragraphs 1 and 3
kept) and the D5 launch command. The owner answered: "yes to both".

### Stage 2

- **Accepted: plan correction (protected meaning).** The format comparison
  (D8, tasks 1.6–1.10, Automated Evidence 1b and 5, Human Acceptance 0, the
  probe effects) is removed. The plan returns to its round-6 framing: one
  live run on the approved card. Its evaluation is stated as compliance:
  each step, stop, ask, write and review checked against the card's
  wording, with a deviation list. The report adds a phase 2 section of
  ranked efficiency hypotheses, each with the test that would check it.
- **Card review:** the owner's "yes to both" approves `card.md` as it
  stands and the D5 launch command (Human Acceptance 1); Execute records
  it in `evidence.md` at task 1.5. The Notes reading (paragraphs 1 and 3
  kept) is confirmed.
- **Phase 2:** a separate follow-up change, routed at Change Complete.
- **Round count:** this owner direction starts a new count; round 1.
- **Coverage:** `bounded`. The correction returns to the reviewed round-6
  framing and sharpens its criteria; it does not replace B1's result.
- **Packet for Change Update:** restore `proposal.md`, `design.md` and
  `tasks.md` from `4e3b7725` (no plan edit between it and round 7), then
  add: the round 7–10 provenance; the compliance evaluation (D6 step 2,
  D7 section 1, the proposal's report verdicts); the phase 2 hypotheses
  section (D7, task 4.1); the Notes and card approval facts (D1, D2 item
  9, D4, task 1.5).

## Round 11 (return from Change Update)

- **Entry provenance:** `automatic`. Change Update applied the round 10
  packet in commit `3b4e8d09`: `proposal.md`, `design.md` and `tasks.md`
  restored from `4e3b7725`, then edited.
- **Coverage:** `bounded`, reviewed in the planner session. Round 2 of the
  current count.
- **Review:**
  - No comparison text remains (no D8, probes, `card-b.md`, Automated
    Evidence 1b or 5, Human Acceptance 0); the effect envelope is the
    round-6 one (clone and one run session).
  - Compliance: D6 step 2 adds the compliance table to `run-record.md`;
    D7 section 1 judges criteria 1, 2 and 4 from it; task 3.2 and 4.1
    checks and the proposal's verdict text match.
  - Phase 2: D7 section 7 and task 4.1 give ranked hypotheses with card
    change, saving, compliance risk and test, including the owner's three
    examples; routed at Change Complete as a separate change.
  - Card approval and Notes: D4, D1, D2 item 9 and task 1.5 record the
    round-10 approval; task 1.5 closes by recording it.
  - Provenance for rounds 7–10 is in the proposal's origin trace.
- **Checks:** `openspec validate --strict` passes, `git diff --check` is
  clean, and the practice archive at `3b4e8d09` returned `passed`.
- **New findings:** none.
- **Result: stable.** Change Execute resumes at task 1.5 (record the
  approval), then the run (task 2.1).
