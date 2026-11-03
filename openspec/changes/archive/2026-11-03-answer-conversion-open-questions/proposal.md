# Answer the conversion's open questions

## Why

The conversion roadmap's item A3 holds the owner's open questions: HANDOFF
§c items 10, 12, 13 and 15 to 19, the B1 card questions, and audit-rerun
PA20, PA32 and PA33. It also takes the owner's three pending readings,
HANDOFF items 20, 21 and 28, as its Human Acceptance. Item 14 stays with A1
and A4. A1b, A4a and C1 draft or adopt text that depends on
these answers. The owner answered them in a walkthrough on 2026-11-02 and
confirmed the plan with one amendment. This change records the answers and
writes them into the drafts, templates and records. It adds no new design.

## What Changes

The governing text is `drafts/settled-realization.md` (SR) in this change.
W is `roadmaps/action-framework-conversion/workspace/`; K is `openspec-kit2/`.

- **Objectives (#1, B1/H1).** `idea.intent` gets the decision boundary. The
  owner approves the objective's shape (outcome, boundaries, done items,
  measures). The agent decides the rest and recommends defaults. There is
  one stop after `review-objective`, and another only if the shape changes
  (SR §1.1).
- **Overlap (#4 as amended; HANDOFF #12).** Overlap with sequenced work is
  flagged at the objective and again at the proposal.
  - At the objective, the owner withdraws the new idea (it is dropped and
    nothing is recorded), or splits the work and approves the planning
    operations that achieve the split.
  - At the proposal, the owner splits the work (both updated), or withdraws
    the sequenced idea as superseded.
  - How a disposition is carried to the other work, and routing for every
    overlap scenario, are roadmap item A6's; A3 writes no mechanics for
    them (owner, 2026-11-02, after Plan Review round 4).
  - A sequence left with one item becomes a single change (SR §3).
- **Conflicts settled.**
  - `blocked-route` keeps G55's reading: when only an owner decision
    remains, the action stops instead of taking the blocked route
    (HANDOFF #18, SR §6).
  - `project.context` becomes one rule: nothing is copied unless the owner
    asks for it (HANDOFF #19, SR §5).
- **The idea-ledger review `subject`** becomes `proposal and design`, in the
  draft, the template and the two examples (HANDOFF #13, SR §4).
- **The `verify-units` fold.** Its result becomes the Verification section
  of the task's evidence entry, written in the same run and commit. This
  goes into the change-ledger Write rules and the evidence template for
  A1b (HANDOFF #10, SR §8).
- **Explorer.** No new profile is added. The `worker` profile states that it
  is the cheap delegated worker for research and discovery (HANDOFF #16,
  SR §7).
- **Defaults (HANDOFF #15).**
  - `integrate-paths` becomes a standalone callable command.
  - R44's sentence is restored.
  - R183 and R198 are confirmed as already carried.
  - The other defaults are recorded as confirmed (SR §9).
- **Infrastructure open questions 1 to 3** are closed with their answers
  (HANDOFF #17, SR §12).
- **Card questions (B1).**
  - Preamble topics get a Summary field.
  - Three new topics are added: the default findings route, how to work an
    action, and how to read a step. The last includes the glossary and
    states that Notes are not rendered.
  - `idea.intent` reads specs proportionally.
  - H7 moves to C1 (SR §1.2, §11).
- **Audit items.**
  - PA20: the Context contingency reads the routed review entry.
  - PA32: confirmed as drafted.
  - PA33: a deferrable design question is answered on its task (SR §1.3,
    §10).
- **Records.**
  - A STATUS decision-log entry and an A3 section.
  - Each answered HANDOFF §c item is marked answered.
  - The for-owner sheets record the results (SR §13).

## Origin

Roadmap `action-framework-conversion` item A3 ("The owner's open questions").
The walkthrough took place in planner session `01a19d47`, in batches 1 to 4
and the replies after them. The owner launched it with "Agree w the other
recommendations . Please launch". At this change's plan confirmation, the
owner said "Everything else ok" and amended #4: "when a new idea is
identified as at the objective stage, the overlap should also be identified.
And ideally, Either at that point we would withdraw the new idea,
recognizing that it's already in a sequence, or we would decide that the two
items should be split and would approve the sequence of planning operations
to achieve that."

The plan confirmation also settled five points where the plan departs from
the walkthrough:

- the #4 dispositions, as amended;
- `idea.summary` keeps its existing definition;
- PA32 is only confirmed;
- HANDOFF #14 stays with A1 and A4;
- measures are part of the objective's shape.

The research decision ("proportional at both ends") is recorded only,
because the drafts already carry it.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`. The workspace and `openspec-kit2/` are
non-normative and govern nothing, so every accepted behaviour contract is
preserved. No delta files are created.

## Boundaries and non-goals

- Write only:
  - W/drafts/{planning.md,frame.md,frame.mapping.md,change.md,rules.md};
  - W/drafts/planning.mapping.md and W/drafts/change.mapping.md (one A3 note each);
  - W/conversion/frame/catalogue-additions.md;
  - W/conversion/change/ledger.md (row R44's note only);
  - W/conversion/{planning,frame,change}/for-owner.md;
  - W/STATUS.md and W/HANDOFF.md;
  - K/templates/idea-ledger/review.md and K/templates/change-ledger/evidence.md;
  - K/templates/examples/idea-ledger-run.md, K/templates/examples/idea-ledger/review.md
    and K/templates/examples/change-ledger/evidence.md;
  - K/templates/examples/idea-run.md, K/templates/examples/timeline.md and
    K/templates/examples/idea/sequence.md (the sequence passages only);
  - K/docs/context-transitions.md (row 3 and Q3 only);
  - K/docs/infrastructure-requirements.md;
  - this change folder.
- Do not touch:
  - `openspec-kit2/framework.md` and `openspec-kit2/schema/`;
  - `W/bin/` and `K/bin/`;
  - the roadmap files (`roadmaps/action-framework-conversion/roadmap.md` and
    `roadmaps/action-framework/`);
  - the audit files;
  - the kit (`.openspec-kit/`, `.agents/`).
- No new design. Any edit SR cannot place exactly goes back to the planner
  through Change Update. The executor does not decide it.
- HANDOFF #11 and #14 are out of scope, and so is A1b's application of the
  fold to `change.execute` and its run example.
- The routes, Options and records that carry an overlap disposition to
  other work, and routing for every overlap scenario, are A6's; the single
  change route's effect on the sequence entry and which steps may stop for
  a lone owner decision are A4a's. None is drafted here (design D4).

## Impact

Only the conversion roadmap's working files, `openspec-kit2/` templates and
docs, and this change folder are affected. No behaviour change is expected,
because no installed agent reads these files.

## Evidence and Acceptance Plan

Results go in `evidence.md`, and checker outputs under `evidence/`. The
before-counts were taken at base `81a1ffe6` (design D3). Agent behaviour is
not expected to change and no live check is planned.

### Automated Evidence

#### Automated Evidence 1: The mapping checkers show no new problems

- **Check:** from W, run `node bin/check-mapping.mjs <ledger>` and the same
  with `--strict`, for planning, frame and change, before and after. Save
  each run to `evidence/before|after-<ledger>[-strict].txt`.
- **Expected result:** the after problem counts equal the before counts in
  design D3. Every changed warning count is named in `evidence.md` and
  explained by an item SR adds.

#### Automated Evidence 2: The framework text and the server still check

- **Check:** from `openspec-kit2/`, the `framework.mjs` `check()` on
  `framework.md`, and `node bin/check-server.mjs`.
- **Expected result:** 0 problems from each.

#### Automated Evidence 3: Every SR edit landed exactly once

- **Check:** one-line NEW strings are checked with `grep -cF` in their
  target file. Multi-line blocks (SR §9.1, §11.3, §12, §12b, §13.1, §15.1, §15.2) are checked by
  their heading or first line plus a heading count:
  - `grep -c "^## integrate-paths"` and `"^## command:integrate-paths"`;
  - `grep -cE "^## (findings-route|how-to-work|how-to-read-a-step) "`;
  - `grep -c "^\*\*Summary:\*\*"` in `frame.md` (6: three existing topics and three new) and `change.md` (1);
  - the six `**Summary:**` lines in `frame.md` all lie between `# Preamble` and `# Rules`;
  - the first line of the §12, §12b and §13.1 blocks.
  Each REPLACEd OLD string returns 0. `grep -rn "subject: meaning\|sequence | meaning)" K/templates`
  returns nothing. `## Verification` appears once in the evidence template
  and once in the evidence example. Strings SR repeats on purpose (the
  Summary label, the provenance tag) are not counted alone.
- **Expected result:** every count is as stated. Each exception is named in
  `evidence.md` and returned to the planner.

#### Automated Evidence 4: Agent-read text hygiene

- **Check:** grep the NEW agent-read strings of SR §1 to §3, §4's Write rule
  line, §5 to §8, §9.1's Definition, §9.3's Write-rule sentence, §10.1
  and §11.2 to §11.3 (steps, Asks, Statements, Summaries, Definitions and
  Write rules, not Notes, Kit source, mapping rows or the §11.1 file intro
  line) for `2026-`, `owner,`, `A3`, `PA[0-9]` and `H[0-9]`.
- **Expected result:** no hits.

#### Automated Evidence 5: Boundaries held and validation passes

- **Check:**
  - `git diff --name-only $(git merge-base HEAD main)`;
  - `openspec validate answer-conversion-open-questions --strict`;
  - the staged whitespace check against the base.
- **Expected result:** only the paths under Boundaries appear, validation
  passes, and the whitespace check exits 0.

### Human Acceptance

#### Human Acceptance 1: The answers are carried as given

- **Observation or decision:** read `evidence.md` and the A3 decision-log
  entry, then decide that the edits say what the answers say, no more and no
  less.
- **Expected result:** the owner accepts.
- **Timing:** After independent review.

#### Human Acceptance 2: Spot-read of the planning drafts (HANDOFF #20)

- **Observation or decision:** spot-read `W/drafts/planning.md` as it now
  stands, and decide whether it is consistent with the A3 answers.
- **Expected result:** the owner finds it consistent with the A3 answers. An
  inconsistency in an SR edit is a defect of this change and is corrected
  before completion. Any other correction the owner names is new work: the
  planner records it as a new HANDOFF §c item before Change Complete, and
  `evidence.md` names that item.
- **Timing:** Last, after Human Acceptance 1.

#### Human Acceptance 3: Review of the change drafts (HANDOFF #21)

- **Observation or decision:** review `W/drafts/change.md` as it now stands.
- **Expected result:** as for Human Acceptance 2.
- **Timing:** Last.

#### Human Acceptance 4: Read the infrastructure §3 rewrite (HANDOFF #28)

- **Observation or decision:** read §3 of
  `openspec-kit2/docs/infrastructure-requirements.md`, which R2+R4 part 1
  rewrote.
- **Expected result:** as for Human Acceptance 2.
- **Timing:** Last.
