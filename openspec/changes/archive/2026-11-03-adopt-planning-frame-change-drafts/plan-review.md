# Plan Review: adopt-planning-frame-change-drafts

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate (checkpoint `640a2af2`,
  `initiate: plan adopt-planning-frame-change-drafts (roadmap A4a)`).
- **Placement:** branch `change/adopt-planning-frame-change-drafts`, base
  `f5900359` (merge base with `main`), tip `640a2af2`, worktree clean.
- **Readiness:** `openspec status` reports `isPlanningComplete: true`;
  proposal, design and tasks exist; `skip_specs: true` with no delta files.
  `openspec validate --strict` passes.
- **Practice archive:** `passed`; no paths; whitespace checks
  (synchronized-specs, prospective-integration) exit 0, no findings;
  spec combination passed.
- **Count:** round 1 of the current count.
- **Coverage and rigor:** `new`; Focused. The change adopts non-normative
  design text and writes schema wording; no runtime, permission or
  distributed-kit effect.
- **Stage 1:** isolated, read-only, plan-reviewer role from the change
  overlay (`claude-bridge/claude-opus-5-5`, thinking `high`; design D1,
  owner-approved model strategy).

### Stage 1 (isolated)

- **Session:** `paseo-session: contained (pi-reviewer)`, `70431057-a681-4eff-9892-460ce65a3114`.
- **Requested and observed:** `pi-reviewer`, `claude-bridge/claude-opus-5-5`, thinking `high`.
- **Helper result:** `completed` (`review-collected`); validation found markers and Limitations, 15973 bytes, no problems; cleanup done; repository post-check completed. The post-check cannot detect pushes, writes outside the worktree, or changes to other branches, worktrees or the stash.
- **Usability:** usable; the result is unflagged.
- **Result:** nine Review Findings (RF1 to RF9). The full text is the helper output, kept at `/tmp/a4a-scripts/pr1.json` for this session only. The summaries below are the record.
- **Reviewer limitations:** it ran no commands, only sampled anchors, did not compare all draft text, had no access to the owner's words, and did no browser check.

### Stage 2 (presiding planner)

Each finding was checked against the files before it was disposed.

| Label | Finding | Planner check | Disposition | Class |
|---|---|---|---|---|
| RF1 | SR §4.1's "asks even when unchanged" contradicts schema §6b and `open-items` ("an approval stop is not re-asked when what was approved is unchanged"). | Confirmed: `drafts/change.md:20`, schema §6b. | Accept. Add the exception to §6b and the `open-items` Statement, and point §4.1 to it. Name the AU2 narrowing in Human Acceptance 1. This realises the confirmed item 2 meaning ("route it to an action whose step allows input", source session), so it is not new meaning. | correction within protected meaning |
| RF2 | Item 2 is not fully reconciled: (1) `blocked-route` paragraph 1 and Kit source; (2) `recovery.bounded`'s "an action without a route asks the owner"; (3) actions or paths with no review entry; (4) when the route leaves. | Confirmed: `frame.md:19,24`, `rules.md:816`. Every action has the default findings route (schema §6). Only the worker `research.execute` has no review step. §3a already says an open line stops the procedure at the first non-review step, where the findings route leaves. | Accept. (1) Replace both phrases. (2) Reword the clause for workers. (3) A worker returns the need to its caller, which records it; on a path where no review step ran, the line still opens the action's review entry. (4) The line stops the procedure at the step that raised it, and the findings route leaves there (§3a). | correction within protected meaning |
| RF3 | Ten `owner`-status rules become `draft`, and the plan does not disclose it. | Confirmed: `planning.protected-meaning`, `planning.minimum-sufficiency`, `planning.unique-meaning`, `planning.compose-existing`, `research.sources-and-depth`, `recovery.bounded`, `owner.requests`, `docs.one-owner`, `docs.quality`, `docs.agent-instructions`. | Accept. Keep D2: the merged wording is agent-written, so `draft` is truthful. Disclose in the proposal and D2. T's report lists each item whose status changes. Human Acceptance 1 asks the owner to accept the merged wording, or to name the rules to mark `owner` (by a later change). | disclosure |
| RF4 | The §11 text claims owner acceptance before Human Acceptance happens. | Confirmed: SR §6.4. | Accept. Reword to "adopted by change … subject to the owner's Human Acceptance". Removing the labels stays in Execute; an owner correction at acceptance goes through the correction route. | wording |
| RF5 | After the move, the mapping checker silently skips its drafts-only checks. | Confirmed by the reviewer's line citations. | Accept. Correct D3 and the history README wording. `evidence.md` states that the drafts-present run (task 2.4) is the traceability proof. Add HANDOFF item 43 (e) for C1. | wording and record |
| RF6 | Items 5 and 6 rest on the threshold, not on explicit approval. | Confirmed: the meaning confirmed with "Approve" named four wording items. However, roadmap A4a's outcome includes "the schema wording that decided items still lack". A3's accepted design D4, which the owner accepted, assigns both items to A4a. Item 6 realises an owner decision (A3, 2026-11-02). | Accept as an authority record, not a scope change. The authority is the roadmap outcome plus A3's accepted assignment; the threshold is not the authority. The proposal's Origin is rewritten to say so. Human Acceptance 1 keeps naming both items. No owner stop. | record |
| RF7 | Stale pointers in `K/docs/infrastructure-requirements.md`; the README's "empty" claim; Human Acceptance 2's "empty". | Confirmed: lines 99, 155, 222; the server still lists the templates. | Accept. Repoint the three lines to `framework.md` and add the file to Boundaries. Reword the README text and Human Acceptance 2. | correction |
| RF8 | SR §3.1's example line has escaped backticks inside a fence. | Confirmed. | Accept. Use a double-backtick code span. | correction |
| RF9 | The improvement's tasks-template part has no stated landing. | Confirmed: no tasks template under `K/templates/`. The documentation duties land in `change.write`'s `plan-documentation` and `write-specs-and-tasks` steps. | Accept. One sentence in the proposal's Origin, and HANDOFF item 43 (b) records the template for C1's template work. | record |

- **Judgment count:** RF1, RF2 (3) and RF2 (4) need new wording. That is three items, under the threshold of about five, so the planner writes them and no second Fable sitting is needed.
- **Roadmap:** no roadmap consequence.
- **Owner:** no owner decision is required. Human Acceptance 1 now also names RF1's exception and RF3's status changes.
- **Route:** Change Update in this session. Expected coverage is `bounded`, so round 2 is a context-integrated Stage 1.

**Correction packet.**
- **Base:** `f5900359`. **Reviewed checkpoint:** `640a2af2` (preserved).
- **Changed paths:** this change's `proposal.md`, `design.md`, `tasks.md`, `drafts/settled-realization.md` and `plan-review.md`.
- **Preserved:** the outcome; the six wording items; Boundaries, apart from adding one K doc for RF7; the effect envelope; Automated Evidence 1 to 5 (AE4 gains greps); `skip_specs: true`; the model strategy.

## Round 2

### Preflight

- **Entry:** automatic, a Change Update return (`b80eaa7d`, `update: correct … from Plan Review round 1 (RF1-RF9)`). The reviewed checkpoint `640a2af2` is preserved.
- **Placement:** same branch, base `f5900359`, tip `b80eaa7d`, worktree clean.
- **Readiness:** `isPlanningComplete: true`; `openspec validate --strict` passes; `skip_specs: true` kept, since the corrections change no accepted behaviour.
- **Practice archive:** `passed`; no paths; no whitespace findings; spec combination passed.
- **Count:** round 2 of the current count.
- **Coverage:** `bounded`. The corrections apply the round 1 dispositions and replace neither the result nor its framing. Stage 1 is context-integrated, in this session.

### Stage 1 (context-integrated)

- **Checked:** each RF1 to RF9 correction against its disposition.
- **Anchors:** every new OLD anchor (SR §4.4, §4.5, §10.1's two new mapping lines, §10.5) occurs once at base.
- **Scratch run:** on the assembled scratch copy, with the new edits to `framework.md`, the schema and `infrastructure-requirements.md`: `check()` 0 problems, `check-server` 0 problems, residue greps 0.
- **R2-1 (new, low):** SR writes `` \` `` inside single-backtick spans in about 30 places, and its Conventions do not say that the backslash is not literal. RF8 was one instance of this. A mechanical executor could insert backslashes into `framework.md`.

### Stage 2

- **R2-1:** accepted, and corrected in this round as a fidelity correction within protected meaning.
  - One SR Conventions line says that `` \` `` stands for one literal backtick.
  - Automated Evidence 4's grep now covers every target. Base counts: the schema has 1, every other target has 0.
  - This is the one newly exposed defect batch the round allows.
- **Result:** no other item. The plan is **stable** at the commit that records this round.
- **Acceptance preview:**
  - Automated Evidence 1 to 5 are planned with exact commands and expected counts.
  - Human Acceptance 1 (the owner's reading of the new wording, including RF1's narrowing of AU2, items 5 and 6, and the ten status changes) and Human Acceptance 2 (front-end spot-check) stay pending for the owner after Change Review.
  - Nothing is inferred as accepted.
- **Execution authority:** the owner's "Approve" of the plan meaning, given together with the approval of the unattended run through the sessions (Pi session `01a19f53`, 2026-11-03). Route: Change Execute in a fresh session (Opus 5.5 medium, overlay role `worker`).

## Round 1 (new count: originating Change Review round 1, `findings.md`)

### Preflight

- **Entry:** automatic. Change Review round 1 Stage 2 passed CR1, CR2 and CR3 and the cosmetic item here as possible plan changes. Authority is the plan's recorded execution authority; no owner question is needed.
- **Placement:** same branch; delivery checkpoint `eb8a50c9`; worktree carries only the review records.
- **Practice archive:** to run on the correction checkpoint.
- **Coverage:** `bounded`. These corrections reconcile wording and replace neither the result nor its framing.
- **Stage 1:** the Change Review Stage 1 result, isolated, in `findings.md`.

### Stage 2

| Item | Disposition | Correction (Change Update, SR §12) |
|---|---|---|
| CR1 | Accepted, within protected meaning (item 2 fidelity) | `owner.continue-or-stop` "Why control returns": a stop happens only at a step whose `Stop` permits it; a need elsewhere becomes an open line for the findings route; "approval required" is tied to such a stop; Kit source provenance. The "the owner withdrew" blocked cause is left as it stands (see `findings.md`). |
| CR2 | Accepted, within protected meaning (it matches the owner's "requires or allows user input") | Schema §4 adds one sentence: a step whose own instruction develops content with the owner in conversation asks within that work, which is not a stop; the paragraph governs a need outside that work. `blocked-route` and `findings-route` already cite schema §4 and are unchanged. Human Acceptance 1 names the reading. |
| CR3 | Accepted | `change.propose` `meaning written` origin-entry line: add "and any planning-only exception, or none". |
| Cosmetic | Accepted | Reflow the dangling "A" in schema §4. |

- **Placement of the correction:** the drafts are retired, so SR §12 edits `K/framework.md` and `K/schema/action-schema.md` directly. The frozen copies in `W/history/adopted-drafts/` are not edited. The history README records that these three edits followed adoption.
- **New judgment items:** 2 (CR1 and CR2 wording). Under the threshold.

### Practice archive (round 1, on `e5e7e216`)

- **Raw run:** `whitespace-failed`. The one path is `openspec/changes/archive/2026-11-03-adopt-planning-frame-change-drafts/evidence/after-landing.txt`, with trailing whitespace on 17 lines. `E/ae4.py` line 83 cuts each snippet to 70 characters, and the cut can end in a space. This was not caught at delivery: the staged whitespace check excludes captured outputs, but the practice archive's full-tree check does not.
- **Run with `--preserved-evidence` for that path:** `passed`; spec combination passed; no other path. This only locates the finding; it is not a clean result and not a waiver.
- **Stage 2:** CR4, accepted as a plan defect from the practice archive and the one newly exposed batch of this count. The correction is in tasks 8.3 and 8.4: `ae4.py` trims the snippet, AE4 is rerun into `E/after-landing.txt`, and a raw practice archive must pass before the executor's checkpoint. Change Review round 2 checks the raw result.

## Round 2 (bounded)

### Preflight

- **Entry:** Change Update returns `e5e7e216` (CR1 to CR3) and `8c2405c2` (CR4). Coverage `bounded`; Stage 1 runs in this session.
- **Practice archive:** as recorded for round 1. The raw finding is the CR4 path only, and the corrected tasks remove it in Execute.

### Stage 1 (context-integrated)

- **SR §12:** applied on a full scratch copy (`git archive`). Each OLD anchor occurs once, and each NEW string occurs once. In schema §4, a word-level diff shows only the new sentence pair. `check()` reports 0 problems, `check-server` is clean, and the strict mapping summaries for planning, frame and change are the same as `E/after-*`.
- **Proposal, design and tasks:** AE2's rerun scope, the new Human Acceptance 1 point under item 2, D5a, and tasks 8.1 to 8.4 agree with SR §12 and the dispositions.
- **Wording:** one fix in this round, task 8.4's archive step reworded to run on the checkpoint commit. No other item.

### Stage 2

- **Result:** stable at the commit that records this round. No new item.
- **Execution authority:** the owner's plan confirmation and approval of the unattended run (Pi session `01a19f53`, 2026-11-03). Route: a new Change Execute (Opus 5.5 medium); its delivery returns here for Change Review round 2.

## Round 1 (new count: owner direction recorded in `findings.md`, "Yes, to all three")

### Preflight

- **Entry:** owner feedback OF1, from Change Review Stage 2.
- **Authority:** the owner's yes to the planner's stated correction: an owner need at a step that cannot stop is a blocker on the `blocked` route, and its entry names the owner question as what would unblock it.
- **Placement:** checkpoint `1d51fbb3`; worktree clean.
- **Coverage:** `bounded`. The correction changes how item 2's need is carried, and keeps the result and its framing. Stage 1 is context-integrated.

### Stage 2

- **OF1:** accepted. It changes protected meaning with the owner's approval.
- **Correction:** SR §13 replaces the open-line realization with the blocked route:
  - schema §4 and §6 `Kind: blocked`;
  - `blocked-route` (Statement and Kit source);
  - `findings-route` (Statement and Kit source);
  - `owner.continue-or-stop`;
  - `W/STATUS.md`, the HANDOFF item 42 mark and the history README.
- **What stays the same:**
  - `review.dispose` routes the need to the earliest approval stop that can ask it.
  - That stop asks it even when the approval is unchanged (§6b and `open-items`).
  - A worker returns the need to its caller.
- **Route:** Change Update in this session, then a bounded Plan Review round.

## Round 2 (bounded)

- **Entry:** Change Update return `29a7bec9` (OF1, SR §13).
- **Practice archive (raw):** `passed`; no paths; spec combination passed.
- **Stage 1 (context-integrated):**
  - SR §13 was applied to a `git archive` scratch copy of `1d51fbb3`. Each OLD anchor occurs once, and each NEW string occurs once.
  - The three open-line greps return 0 in the schema and in `framework.md`.
  - The schema word diff shows only the open-line text giving way to the blocker text.
  - `check()` and `check-server` report 0 problems. The six mapping outputs are byte-identical to `E/after-*`.
  - The `blocker` entry's fields (what stopped, at which step, what would unblock it) already hold an owner question, so no Information change is needed.
  - Proposal item 2, Human Acceptance 1, D5a and tasks 9.1 to 9.4 agree with SR §13.
- **Stage 2:** no item; stable.
- **Execution authority:** the plan confirmation, and the owner's yes to this correction. Route: a new Change Execute (Opus 5.5 medium), returning here for Change Review.
