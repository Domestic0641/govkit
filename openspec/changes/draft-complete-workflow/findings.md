# Findings: draft-complete-workflow

W is `roadmaps/action-framework-conversion/workspace/`; K is
`openspec-kit2/`; C is this change folder.

## Change Review round 1

### Preflight

- **Entry:** automatic. Change Execute's delivery packet came back to
  this planner session (`10daf965`, `execute: draft-complete-workflow
  delivery checkpoint, pre-integration check pass (task 7.8)`) with the
  owner's execution approval ("approve.", 2026-11-10, at `84f5fd44`).
- **Placement:** branch `change/draft-complete-workflow`, merge base with
  `main` `d359e0e3` (`main` is at `f76b14b2`), tip `10daf965`, worktree
  clean. Baseline: the approved plan, `84f5fd44` (design D9).
- **Status:** `isPlanningComplete: true`; the CLI reports 20 of 20 tasks
  done (`all_done`); `openspec validate --strict` passes; `skip_specs:
  true`, no delta files.
- **Pre-integration record:** `pass`, tree `25824697`.
  `matchesCheckpoint(25824697, 10daf965, {change})` returns `true`; the
  only path that differs is `C/evidence.md`. `.osgk/` is unchanged since
  the base.
- **Count:** round 1 (no earlier `findings.md`).
- **Coverage and rigor:** `new` (first complete delivery); Focused. The
  drafts are non-normative and K is unchanged.
- **Stage 1:** isolated and read-only.

### Stage 1 (isolated)

- **Session:** `paseo-session: contained (pi-reviewer)`,
  `e527c373-a286-4a60-80ca-e32112a04131`, "Review #1 [c89d608a]".
- **Selection:** role `planner`, tier default, source `model-role`, layer
  `change`. Requested and observed: `pi-reviewer`,
  `claude-bridge/claude-opus-5-5`, `high`. One attempt, `started`.
- **Helper result:** `completed` (`review-collected`); cleanup done; the
  repository post-check completed. The post-check cannot detect pushes,
  writes outside the worktree, or changes to other branches, worktrees or
  the stash. Validation: markers and Limitations found, no problems.
- **Usability:** usable; the result is unflagged.
- **Result:** three Review Findings, CR1 to CR3 below; no Feedback Items.
  Checked with no finding:
  - K is unchanged;
  - HANDOFF items 32 and 34 have correct locators;
  - the `sequence-status` condition is step text;
  - the Q4 sentence change is the owner's;
  - W1 went through Plan Review before it was used;
  - AF-1 to AF-6 carry `Remediated:` lines and the matching text;
  - departure D3 is consistent;
  - the checker and server counts agree with D6;
  - the HANDOFF, STATUS and Note-cell edits are within DP-5 and DP-6.
  The full text was the helper output, kept at `/tmp/dcw-cr1-start.out`
  for this session only. This section is the record.
- **Reviewer limitations:** nothing was rerun; the recorded outputs were
  used. `distillation.md`, `ledger.md`, `catalogue-additions.md`, the
  later parts of the mapping and most of the delivery diff were read in
  part. Row-level coverage of the held rows relies on the audit and the
  recorded diffs. Not checked: the drift-register Notes, the two edited
  A1b examples, the H-T7 blocker-template edit, the sitting transcripts
  and AF-7.

### Stage 2 (presiding planner)

Each finding was checked against the files before it was assessed.

| Label | Finding | Planner check | Assessment | Class and route |
|---|---|---|---|---|
| CR1 | H-K1 refuses the owner-only recovery that D5, H-D2 and the owner's Q3 answer rely on | Confirmed. `W/drafts/complete.mapping.md:49` and `W/conversion/complete/distillation.md:193` admit an archived change only when "the tip is a committed blocked-route commit of this action, or, after a pre-integration-check stop, review.delivery's passing commit for the correction". H-D2 (`complete.mapping.md:57`) sends an owner-only blocker back "by `resume` to change.complete". `W/drafts/review.md`'s Review disposition entry is "committed by the one route it takes". So after `review.dispose` takes `resume`, the tip is the disposition commit, and H-K1 refuses. R1 saw this (`progress.md:179`) and R2 repeated it (`:200`); neither changed it. | Material. A held item, due for adoption by A4b, contradicts the recovery the owner approved. | Delivery defect. No permitted actor is left to correct it under the plan: the five sessions are used, and D2 lets the orchestrator edit sitting-written files only to normalize whitespace. **Possible plan change → Plan Review Stage 2.** |
| CR2 | The owner sheet, STATUS and R2's handoff note say nothing is open | Confirmed. `for-owner.md`: "Remediation needed first: none", and A1's R1 note ("H-K1 now admits the corrected change"). R2's handoff: "Nothing waits on a further answer", directly after its "Not changed, still for the owner to weigh". The STATUS Next step lists only AF-7. The point was mentioned at the owner stop (`evidence.md` §6.1) but is not on the sheet the owner will read for Human Acceptance 1. | Material for Human Acceptance 1: the owner's reading surface must state every open point. | Delivery defect, tied to CR1's fix. Same route as CR1. |
| CR3 | `progress.md` has no R2 row, yet R2's step 5 check is recorded as passed | Confirmed. The pass table ends "R1 remediation", then "owner review \| not started". R2 wrote only its handoff note. D2 step 5 requires "its `progress.md` row and handoff note". `evidence.md` §6.2 records the check as passed. | Minor. R2's work is fully recorded elsewhere, but step 5 was recorded as passed with one of its conditions unmet. | Delivery record defect plus an Execute verification miss. Same route as CR1. `evidence.md` must also record the miss. |

- **Disposition:** not made here. CR1 to CR3 go to Plan Review Stage 2 in
  this planner session (`plan-review.md`, "Change Review round 1
  findings").
- **Roadmap:** no roadmap consequence.
- **Acceptance:** not open. Human Acceptance 1 waits until the findings
  are resolved.

## Change Review round 2

### Preflight

- **Entry:** automatic. The delivery of the round 1 corrections returned
  to this planner session: checkpoint `ca511dbf`, correction commit
  `c6830a45`, executed under the owner's "i choose 1".
- **Placement:** branch `change/draft-complete-workflow`, merge base with
  `main` `d359e0e3`, tip `ca511dbf`, worktree clean. The baseline is the
  stable plan, `a3281219`.
- **Status:** 22 of 22 tasks (`all_done`); `openspec validate --strict`
  passes; `skip_specs: true`.
- **Count:** round 2 of the count that round 1 started.
- **Coverage and rigor:** `bounded` (a delivery returned after a review
  correction); Focused. Stage 1 runs context-integrated, in this session,
  and covers the changed surfaces and the proof that depends on them.

### Stage 1 (context-integrated)

- **Verbatim check.** I applied the packet's replacements to the
  `a3281219` text of `W/drafts/complete.mapping.md`,
  `W/conversion/complete/distillation.md` and `W/STATUS.md`. The results
  equal the `c6830a45` files byte for byte. The insertions in
  `for-owner.md` (A1 line, Remediation sentence) and `progress.md` (R2
  row, corrections section) match the packet text, at the packet's
  positions. `git diff --name-only a3281219 c6830a45` lists only the five
  W files.
- **CR1.** Both H-K1 statements now admit `review.dispose`'s disposition
  commit, with reach none, for an owner-only blocker (H-D2). The other
  conditions of H-K1 are unchanged.
- **CR2.** `for-owner.md` A1 and its opening, and the STATUS Next step,
  now state CR1 and its fix. R2's handoff note is unchanged; the new
  `progress.md` section says its "Nothing waits on a further answer" now
  holds.
- **CR3.** R2's row is in the pass table with its commits. `evidence.md`
  §8.2 records the verification miss and leaves §6.2 as written.
- **Proof** (reused where the basis is unchanged; checked here where
  cheap):
  - I reran the strict ledger checks: complete 0 problems; planning 7,
    frame 16, change 0, review 0 and execute 0 problems (D6).
  - `git diff --check d359e0e3 HEAD` is clean.
  - The practice archive (source `ca511dbf`, target `main` `f76b14b2`)
    passed, with no paths and no whitespace findings.
  - `openspec-kit2/` and `.osgk/` are unchanged since the base.
  - The pre-integration record is `pass` on tree `2074949e`, and
    `matchesCheckpoint(2074949e, ca511dbf, {change})` returns `true`.
  - The K checks and the normal-mode ledger outputs are reused from
    `evidence/cr1/`, which the executor recorded as byte-identical to
    `evidence/final/`.
- **Result:** no finding. Round 1's claims are resolved; nothing else in
  the delivery changed.

### Stage 2 (presiding planner)

No item needs disposition or correction. Nonblocking items, recorded:

- **Automated Evidence 6, partly met.** `evidence.md` names every
  sitting's commits, pair, session, waits and archive. `progress.md`
  does not name every sitting's commits (A1b had the same gap, its CR3).
  R2's row now names its commits. This is a records gap with no effect
  on the drafts. Accepted as nonblocking, with that limitation.
- **AF-7 / for-owner T3.** A1c's own Change Complete runs and records the
  pre-integration check on the integrated tree. Carried to Change
  Complete.
- **`43c78c2f` without the `execute:` prefix.** Recorded in `evidence.md`
  7.8. History is not rewritten; the checkpoints `10daf965` and
  `ca511dbf` carry the prefix. Nonblocking.
- **Automated Evidence 9 (cost record):** Change Complete's, before the
  real archive (D8).

**Acceptance readiness.**
- Automated Evidence 1 to 5, 7 and 8: passed (`evidence.md` 7.1 to 7.7,
  rechecked in 8.2).
- Automated Evidence 6: passed for the session records, with the
  `progress.md` limitation above.
- Automated Evidence 9: pending at Change Complete.
- Human Acceptance 1 (the owner reads the drafts): open, requested now.
  It is not inferred.

Result: **stable; ready for Human Acceptance 1.**

## Owner feedback FB1 on round 2: step density (Stage 2)

- **Source:** the owner, 2026-11-10, after round 2 returned control:
  "OK pass to a revewer. Agree with the recommendations. However, I don't
  want to introduce risk of divergence from the current kit's behaviour.
  And keep in mind we have a sperate roadmap item for comparing against
  existing helpers and recognizing new helper opportunities." It came back
  through the Execute session with its measurements and recommendations,
  on delivery `ca511dbf`; that session made no edit.
- **Count:** owner direction after control returned, so the next review
  round starts a new count (round 1).
- **Finding FB1 (readability, owner-raised).** `change.complete`'s steps
  in `W/drafts/complete.md` average 622 procedure words per step. The
  other drafted actions average 105 to 303. `archive-change` alone has a
  608-word body and a 153-word "Blocked if". The owner agreed to two
  recommendations:
  1. split `archive-change` into about three steps: resolving problems
     before the archive; the archive with spec verification and
     restoration; the links and the pre-integration check;
  2. move the mechanical-merge and spec-restore text into rule items that
     the steps cite.

  Constraints: layout only, with every ledger row keeping its meaning and
  staying mapped; nothing dropped, weakened, generalized or added; the
  checkers unchanged; no helpers.
- **Classification:** a delivery correction that needs a plan change, so
  it is a possible plan change, routed to Plan Review Stage 2 in this
  session. Three things in the approved plan stop it from being made
  inside the plan as written:
  - no sitting is left: the envelope allows five sessions, and five ran;
  - the orchestrator may not write draft wording (D5), and a restructure
    is not a verbatim packet;
  - D4 allows new commands, facts and profiles, but not rules.

## Owner question on `ready-to-archive` (Stage 2, nonblocking)

- **Source:** the owner, 2026-11-10: "also i was wondering why the
  'observe' step is so long. isnt that a set of facts that it has to
  invoke?" They chose option 1: leave the step as drafted and record the
  candidates for the helper roadmap item.
- **Assessment:** the step has 497 procedure words, plus a 167-word
  "Blocked if":
  - specs, 140 words;
  - links, 135;
  - practice archive, 72;
  - review and tasks, 68;
  - archived-change state, 51;
  - drift, 31.

  It cites one fact, `plan.progress`. The rest is written out because the
  kit's skill writes it out and no fact item exists for it. Judgments
  that a fact cannot make stay as step text: scenario-set fidelity,
  retirement authority, and whether drift is owned by the change.
- **Candidate facts and helpers, for the helper roadmap item** (not
  drafted here: they are new design, outside FB1's layout-only limit):
  - the link inventory and its archived-path resolution (the recorded
    link-helper candidate, Q6, T4, O7);
  - the practice-archive result (`openspec-archive-rehearsal`), as a
    fact;
  - whether the branch differs from the reviewed delivery commit only in
    records;
  - the change's delta inventory against the accepted specs;
  - what an earlier run already applied to an archived change.
- **Also noted:** the step settles things, so it reads as `judge`. It is
  typed `observe` because a judge step carries no `Blocked if` (schema
  §6, departure notes). That is a schema matter, not FB1's.
- **Disposition:** no correction in this change. Carried to the helper
  roadmap item.

## Change Review round 1 of the FB1 count

### Preflight

- **Entry:** automatic. The delivery of the FB1 correction returned to
  this planner session: checkpoint `8384fc7e` (from `5745132a`), R3's
  commits `49933124..7c8b06a2`, executed under the owner's "1".
- **Placement:** branch `change/draft-complete-workflow`, merge base with
  `main` `d359e0e3`, tip `8384fc7e`, worktree clean. The baseline is the
  stable plan, `00060da2`.
- **Status:** 25 of 25 tasks (`all_done`); `openspec validate --strict`
  passes.
- **Count:** round 1 of the count that FB1 started.
- **Coverage and rigor:** `bounded`; Focused. Stage 1 runs
  context-integrated, in this session, on R3's surfaces and the proofs
  that depend on them.

### Stage 1 (context-integrated)

- **Clause comparison, rerun independently.** My own splitter (the
  prototype from the FB1 re-review) on `ca511dbf` and `7c8b06a2` gives
  219 and 272 clauses, 6 gone and 59 new: the same six as `restructure.md`
  O1 to O6. The Execute script also exits 0. `W/` does not change after
  `7c8b06a2`.
- **Ledgers.** Row sets are unchanged in all six. Complete: 24 rows
  changed, destination and Note cells only; 22 are rows that were at
  `archive-change`, and R74k and R145a changed one label in their Notes.
  Change R438, R444 and R446 and execute R249, R255 and R257 changed only
  their Notes. Every changed cell is a label swap under the label rule;
  no other words changed. Frame, planning and review are unchanged.
  Strict checks: complete 0; planning 7; frame 16; change, review and
  execute 0 (D6).
- **Other proofs.** `openspec-kit2/` and `.osgk/` unchanged since
  `d359e0e3`; `git diff --check d359e0e3 HEAD` clean. The pre-integration
  check and Automated Evidence 7 and 8 are taken from `evidence.md` 9.3.
  The Automated Evidence 8 method fix (Q8's sentences no longer chosen
  from the action's Notes, which hold agent wording) is sound. Q8's
  sentence is present whole in `links-and-integration-check`.
- **Class b entries.** O1/N19 ("Only after `archive-change`'s passing
  comparison") keeps the order: the link work still follows the
  comparison, and `archive-change` precedes it. O2/N20 is the task's own
  example. N2 and N3 repeat "apply only what remains of the above …" with
  "the above" now meaning each step's own text; together the three cover
  what the one clause covered, and the owner's one resolution is not
  multiplied.
- **FB1-CR1 (material): a prohibition now covers less of the work.** At
  `ca511dbf` the paragraph "For an archived change: …" closed the one
  step `archive-change`, so each of its clauses governed all of that
  step's work. R3 repeated "never edit acceptance or review records" in
  all three new steps (N4, N5), and "apply only what remains …" too (N2,
  N3). But it put two prohibitions in one step only:
  - "never implement the correction of a failed check here, which is
    change.execute's, reviewed by review.delivery" is only in
    `links-and-integration-check`. Checks also run in
    `resolve-before-archive` (the rule's strict validation, `git diff
    --check`, declared check and repeated practice archive) and in
    `archive-change` (the comparison and the verification of the
    accepted-spec effects).
  - "never archive again or unarchive" is only in `archive-change`. An
    agent re-entering an archived change at `resolve-before-archive`,
    whose header is "Before the archive", no longer reads it there.

  The clause comparison cannot see this, because each clause still
  appears as often as before. It breaks R3's "Never drop, weaken …" and
  the owner's "I don't want to introduce risk of divergence". Fix: the
  same paragraph, whole and word for word as at `ca511dbf`, closes each
  of the three steps, as N2 to N5 already do in part. The provenance
  (`restructure.md`, mapping D7) records the extra repeats as class a.
- **FB1-CR2 (minor, plan gap): one stale label in the drafts.**
  `integration-check`'s Definition (`W/drafts/complete.md:206`) still
  says the check after the archive runs "from `archive-change`"; it now
  runs from `links-and-integration-check`. The R3 task froze Information,
  and my label rule (RR1) did not reach drafted items, so R3 correctly
  left it and recorded it under mapping D7 for A4b. It is a plain
  location error in a drafted item, and the label rule applies to it.
- No other finding.

### Stage 2 (presiding planner)

- **Result:** not ready for acceptance. FB1-CR1 is material, and FB1-CR2
  is minor. Both are delivery corrections to sitting-written text, and
  neither changes the plan's intent.
- **Who can make them:** under the current plan, no one. D5 allows no
  session beyond R3, and D2 lets the orchestrator edit sitting-written
  files only for whitespace and the round 1 corrections. The fix is
  exact text (a repeat of an existing paragraph and one label), so it
  fits the round 1 precedent: a named orchestrator exception with an
  exact packet, through Change Update, a bounded re-review and the
  owner's yes.
- **Owner decision:** recorded below when given.
- **Owner decision, 2026-11-10:** "approve 1", after the owner asked
  whether FB1-CR1 is "not the definition of what a shared rule should
  provide". Revised option 1: fix FB1-CR1 with a third `pasted` rule,
  `recovery.archived-change`, whose Statement is the old paragraph "For an
  archived change: …" moved whole (with "the above" rewritten as a
  reference to the citing step), cited by each of the three act steps;
  fix FB1-CR2's label; all as exact text written into the plan through
  Change Update, re-reviewed, and brought back for the owner's yes before
  the orchestrator applies it.

## Change Review round 2 of the FB1 count

### Preflight

- **Entry:** automatic. The delivery of the FB1 corrections returned to
  this planner session: checkpoint `5a99fff1`, correction commit
  `641bf122`, executed under the owner's "approve.".
- **Placement:** branch `change/draft-complete-workflow`, merge base with
  `main` `d359e0e3`, tip `5a99fff1`, worktree clean. The baseline is the
  stable plan, `aa8ee264`.
- **Status:** 27 of 27 tasks (`all_done`); `openspec validate --strict`
  passes.
- **Coverage and rigor:** `bounded`; Focused; Stage 1 context-integrated,
  on the corrected surfaces and the proofs that depend on them.

### Stage 1 (context-integrated)

- **Verbatim check:** `641bf122` changes exactly the nine files of
  `corrections/fb1-cr/expected-blobs.txt`, and each blob equals its listed
  blob. Those are the files the re-review proved on the scratch worktree.
  `W/` does not change after `641bf122`. `5a99fff1` changes only the
  change folder: `evidence.md` section 10, `evidence/fb1-cr/`, and the
  10.1 and 10.2 ticks.
- **Proofs rerun here:**
  - Automated Evidence 10 (`ca511dbf` → `HEAD`): pass.
  - Automated Evidence 8: pass.
  - Strict ledger checks: complete 0; planning 7; frame 16; change,
    review and execute 0 (D6).
  - `openspec-kit2/` and `.osgk/` are unchanged.
  - `git diff --check d359e0e3 HEAD` is clean.
- **Pre-integration check:** taken from `evidence.md` 10.2. It passed on
  tree `b737ecfb`, which differs from the checkpoint only in `evidence.md`.
- **FB1-CR1 and FB1-CR2:** resolved as reviewed in the Change Update
  re-review. Each of the three act steps cites `recovery.archived-change`,
  whose Statement is the whole paragraph, and the `integration-check`
  Definition names `links-and-integration-check`.
- No finding.

### Stage 2 (presiding planner)

- **Result:** stable; ready for Human Acceptance 1.
- **Acceptance readiness:**
  - Automated Evidence 1 to 5, 7, 8 and 10: passed.
  - Automated Evidence 6: passed, with the `progress.md` limitation
    recorded in round 2 of the first count.
  - Automated Evidence 9 (cost record): pending, Change Complete's,
    before the real archive (D8).
  - AF-7 (for-owner T3): carried to Change Complete.
  - Human Acceptance 1: open.

## Owner feedback FB2 on round 2 of the FB1 count: paragraphs (Stage 2)

- **Source:** the owner, 2026-11-10, in place of Human Acceptance 1: "Part
  of the issue is that the step 1 and 2 espeically are long unborken
  paragraph . any way these can be split into paragaphs with key
  pghrase/heading introudcing them... eg. "archival links: lorum
  ipsem"...."
- **Assessment:**
  - The owner's Statement style (schema, 2026-10-26) already asks for
    paragraphs of one idea each, about 80 words at most, each with a bold
    lead phrase of two to five words. It covers rule Statements and long
    Definitions, not step text.
  - `owner-acceptance` (537 body words) and `ready-to-archive` (497) are
    each one line.
  - Proposed: line breaks and lead phrases only, written as exact text
    through Change Update, with no writing session.
- **Owner decision:** "apporve." (2026-11-10), in answer to "option 1 or
  2?". It is read as the recommended option 2:
  - steps `owner-acceptance`, `ready-to-archive` and
    `links-and-integration-check`;
  - lead phrases in the three rules' Statements;
  - the other actions unchanged, with a schema proposal recorded.

  The exact text returns for the owner's yes before it is applied, so
  the scope is confirmed then.

## Change Review of the FB2 paragraph layout

### Preflight

- **Entry:** automatic. The FB2 delivery returned to this planner
  session: checkpoint `79e10e4a`, layout commit `b2119ff8`, executed
  under the owner's "Approve" with the condition that the layout does not
  change the meaning of the kit source.
- **Placement:** branch `change/draft-complete-workflow`, merge base
  `d359e0e3`, tip `79e10e4a`, clean. The baseline is the stable plan,
  `04295167`; the approval is recorded at `07c6992a`.
- **Status:** 29 of 29 tasks. `openspec validate --strict` passes.
- **Coverage and rigor:** `bounded`; Focused; Stage 1
  context-integrated. The scope is the applied layout, its proofs, and
  the owner's condition.

### Stage 1 (context-integrated)

- **Verbatim:**
  - `b2119ff8` changes exactly the five files in
    `corrections/fb2/expected-blobs.txt`, and each blob matches.
  - The packet is unchanged from `04295167`.
  - `W/` does not change after `b2119ff8`. `79e10e4a` changes only the
    change folder.
- **Proofs rerun here:**
  - Automated Evidence 11 (`641bf122` → `HEAD`): pass. 19 step leads and
    5 rule leads; otherwise the text is identical. Fields, records,
    routes, step parts and non-Statement catalogue fields are identical.
  - Automated Evidence 8: pass.
  - No `ledger.md` changed since `641bf122`. Strict checks: complete 0,
    planning 7, frame 16, change, review and execute 0.
  - K and `.osgk/` are unchanged, and the whitespace check is clean.
  - The pre-integration check is taken from `evidence.md` section 11: it
    passed on tree `4f84d680`, which differs from the checkpoint only in
    `evidence.md`.
- **The owner's condition: meaning against the kit source.** Each
  applied lead and split point was read again in `W/drafts/complete.md`
  and checked against the rows recorded in `plan-review.md`, "FB2
  meaning check against the kit source".
  - "After the comparison" holds the whole sentence. The link rewrites
    (R68e), the formatting corrections (R66o) and the validation and
    diff inspection (R131a) all stay under "Only after `archive-change`'s
    passing comparison".
  - The two rule lists stay under their opening sentence's colon.
  - Every split in `owner-acceptance` falls at a sentence end.
  - The splits in `ready-to-archive` fall at semicolons inside a topic.
    Each new lead keeps that topic: "Spec …" covers R31c, R51c, R167 and
    R168; "Link resolution and rewrites" covers R172 to R174.
  - "The sequence" keeps "the owner's answer" read as the realized
    answer (planning G38, absorbed into G2). That ambiguity was already
    in the accepted text, where the word means acceptance one item
    earlier; the lead narrows rather than widens it.
  - Each step's header line still governs all of its items.
  - No lead states a duty, condition or exception.
- No finding.

### Stage 2 (presiding planner)

- **Result:** stable. The owner's condition is met: the applied layout
  does not change the meaning of the kit source text it carries.
- **Acceptance readiness:**
  - Automated Evidence 1 to 5, 7, 8, 10 (at `641bf122`) and 11: passed.
  - Automated Evidence 6: passed with its recorded limitation.
  - Automated Evidence 9 and AF-7 (T3): Change Complete's.
  - Human Acceptance 1: open.

## Owner feedback FB3 on the FB2 layout (Stage 2)

- **Source:** the owner, 2026-11-10, in place of Human Acceptance 1:
  "The bullets under the step procedure are the same idndcntditon and
  style as the other bullets related to records and blockers etc … hard
  to distinguish between them logically".
- **Assessment:**
  - The FB2 paragraph items sit at the same indent and in the same list
    as the step parts (`- Options:`, `- Ref:`, `- Blocked if:` and the
    rest). In the file and in Markdown previews they read as one list.
  - The K parser fixes the layout options. Step text is any line indented
    three spaces. Blank lines and deeper-indented lines inside a step are
    dropped. A part is a `- Name:` line. The drafts viewer runs plain lines
    together into one block.
  - The one layout that keeps the paragraphs apart and unlike the parts is
    plain lines, each opening with its bold lead, and each but the last
    ending in a backslash (a Markdown hard line break).
  - Rendering was checked with `marked`. In the viewer's step text and in
    a preview of the whole file, each paragraph shows on its own line and
    the parts stay a bulleted list.
  - The FB2 leads, split points and wording are unchanged, so the meaning
    check against the kit source still holds.
- **Route:** a layout-only correction through Change Update, as for FB2.
  Exact scripts are returned for the owner's yes before they are applied.

## Change Review of the FB3 paragraph lines

### Preflight

- **Entry:** automatic. The FB3 delivery returned to this planner
  session: checkpoint `c91c8afc`, layout commit `af24b85b`, executed
  under the owner's "Approve" (recorded at `07187352`).
- **Placement:** branch `change/draft-complete-workflow`, merge base
  `d359e0e3`, tip `c91c8afc`, clean. The baseline is the stable plan,
  `1c1b1e2b`.
- **Status:** 31 of 31 tasks. `openspec validate --strict` passes.
- **Coverage and rigor:** `bounded`; Focused; Stage 1
  context-integrated, on the applied layout and its proofs.

### Stage 1 (context-integrated)

- **Verbatim:**
  - `af24b85b` changes exactly the five files in
    `corrections/fb3/expected-blobs.txt`, and each blob matches.
  - The packet is unchanged from `1c1b1e2b`.
  - `W/` does not change after `af24b85b`. `c91c8afc` changes only the
    change folder.
- **Proofs rerun here:**
  - Automated Evidence 12 (`fc3fd078` → `HEAD`): pass. The text is
    byte for byte identical once the breaks are removed and the 24
    markers restored, and parts and catalogue items are identical.
  - Automated Evidence 8: pass.
  - No `ledger.md` changed since `641bf122`. Strict checks: complete 0,
    planning 7, frame 16, change, review and execute 0.
  - K and `.osgk/` are unchanged, and the whitespace check is clean.
  - The pre-integration check is taken from `evidence.md` section 12: it
    passed on tree `22f4d76a`, which differs from the checkpoint only in
    `evidence.md`.
- **Reading:**
  - In the three steps, the paragraphs are lines that each open with a
    bold lead. Only the parts (`Options`, `Ref`, `Stop`, `Ask`,
    `Produces`, `Mutates`, `Blocked if`) are list items. FB3's feedback
    is met.
  - The leads, split points and wording are FB2's, so the FB2 meaning
    check against the kit source still holds.
- No finding.

### Stage 2 (presiding planner)

- **Result:** stable; ready for Human Acceptance 1.
- **Acceptance readiness:**
  - Automated Evidence 1 to 5, 7, 8 and 10 to 12: passed. Evidence 10 and 11
    each held at its own commit, and later layout changes are bridged by
    Automated Evidence 11 and 12.
  - Automated Evidence 6: passed with its recorded limitation.
  - Automated Evidence 9 and AF-7 (T3): Change Complete's.
  - Human Acceptance 1: open.
