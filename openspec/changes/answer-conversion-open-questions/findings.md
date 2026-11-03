# Change Review: answer-conversion-open-questions

## Round 1 (first complete delivery)

### Preflight

- **Provenance:** automatic. Change Execute (session `1642d625`) returned its
  delivery scope packet to this planner at `48d3d7fd`, under the owner's
  "Proceed" (2026-11-02).
- **Placement:** branch `change/answer-conversion-open-questions`, HEAD
  `48d3d7fd`, clean, merge base `81a1ffe6`. Review baseline is the stable
  reviewed plan `e2e2d685`.
- **Diagnostics:** `openspec status` reports all artifacts present.
  `instructions apply` reports 19 of 19 tasks complete (`all_done`).
  `skip_specs: true`, and no delta specs exist.
- **Coverage / rigor:** `new` (first delivery) / Focused. Round 1; no prior
  `findings.md`.
- **Pre-integration record:** `pass` with tree `4f014b81`.
  `matchesCheckpoint(tree, 48d3d7fd, {change})` returns `false`. The only
  difference outside `evidence.md` is the task 7.3 checkbox in `tasks.md`,
  ticked after the check ran. `.osgk/integration-check.yaml` is unchanged
  between the base and the tip. The check was not rerun (Change Complete's
  gate owns the run).
- **Isolated Stage 1:** model `claude-bridge/claude-opus-5-5` at high
  (design D1 and the owner's approval). The first two helper calls were
  refused before any session started (`attempts: []`): the first lacked
  `--baseline`, and the second had a mistyped baseline SHA. The third
  started session `4a6cd69b-92e3-4575-99a4-df1bb69c8d2d`. Requested and
  observed model matched, validation found no problems (10569 bytes),
  cleanup and the post-check completed, and the result is usable.

### Stage 1 (isolated, verbatim)

> # Change Review Stage 1: answer-conversion-open-questions, round 1
>
> **Target:** change/answer-conversion-open-questions@48d3d7fd against reviewed plan e2e2d685 (branch base 81a1ffe6). Read-only and advisory.
>
> ## Verdict
>
> **The delivery does what it claims.** I compared every landed edit in the delivery diff with `drafts/settled-realization.md` (SR) §1 to §13, and each one carries the SR text exactly, in the place SR names. No REPLACEd OLD string survives. No file outside the Boundaries list changed. I found no added text that an agent reads which goes beyond the owner's A3 answers. On overlap, the steps state only the owner's dispositions and leave how they are carried to the routing layer and A6.
>
> The four findings below are minor. Three trace to gaps in SR (plan class). One is a small inaccuracy in the evidence record (implementation class). None blocks Human Acceptance.
>
> ## Focus checks
>
> **1. Fidelity.**
> - **Planning steps.** `idea.intent` steps 1, 2, 4, 5 and 6, the Ask and the Blocked if line match SR. In step 4 the §3.1 text lands first, then the "After approval" sentence, then the protected-meaning sentence, which is the order SR gives. `change.propose` step 5 and its Ask (SR §2, §3.2) match too.
> - **Notes.** The §1.3 PA20 and §1.4 Notes replacements match, and their provenance lines are placed correctly.
> - **Other drafts.** The `idea` Write rule (§3.3) and the `idea-ledger` `subject` (§4) match. So do `project.context` (§5), `blocked-route` (§6), `worker` (§7), the `change-ledger` fold (§8), `integrate-paths` (§9.1), R44 (§9.3), PA33/PA32 (§10), the preamble topics (§11), the infrastructure answers (§12, §12a, §12b) and the records (§13).
> - **Overlap.** The agent-read overlap text names only the owner's dispositions:
>   - at the objective: withdraw this idea, or split the work with its planning operations approved there;
>   - at the proposal: split so both are updated, or withdraw the sequenced idea as superseded.
>
>   Carrying a disposition and the other scenarios are left to "the routing layer". The Notes, the decision log and HANDOFF item 41 name A6. "Nothing is recorded" on a withdrawal at the objective follows the existing rule that "Abandoning an idea before anything is written needs no route", so it adds no mechanics.
>
> **2. Executor choices.** I accept all four:
> - **Field cells for the new topic rows (task 3.3).** The three topic rows use "Status, Summary, Statement, Kit source", and the `Summary (all topics)` row uses "Summary". This fits the table's Field column and the §11.1 layout, and the checker does not parse these tables.
> - **Decision-log entry placement.** It is the last item of `## Decision log` (line 1346), directly before `## Open questions (asked 2026-10-18)` (line 1388). There is no blank line between them, but the base had none either, so the layout is preserved.
> - **"Pending you" mark at the paragraph end.** SR says to append there. The mark lists the four items it decides, so the `proposal.md` front matter clause is visibly left open, as SR requires.
> - **De-indentation.** The §12b bullet landed at column 0 with a two-space continuation, the same as the bullets around it. The §9.1 and §13.1 blocks landed at column 0 with their headings intact.
>
> **3. Automated Evidence, re-checked where cheap:**
> - **AE1 holds.** All six before/after checker files have the same git blob hashes (planning 8d791f7d, frame 1ace8e86, frame-strict ba5927c7, change 00958181, change-strict 222911c2), so they are byte-identical.
> - **AE2 matches the record, but I did not re-run it.** The recorded outputs are `0` and "0 problems". The `/api/drafts` "1 problems reported" line is attributed to the base; I could not confirm that.
> - **AE3 holds.** My own SR-to-diff comparison covered every SR operation and found no difference. This is stronger than `landing.py`'s check, which counts strings from operation lists the executor wrote. The recorded result is 128 checks, 0 exceptions.
> - **AE4 holds.** I scanned every added agent-read string (steps, Asks, Statement, Definitions, Write rules, Summaries, topic Statements, template bodies) and found no `2026-`, `owner,`, `A3`, `PA[0-9]` or `H[0-9]`.
> - **AE5 holds where I could check it.**
>   - The changed-file list contains only Boundaries paths. Nothing under `framework.md`, `schema/`, `bin/`, the roadmap files, the audit files or the kit changed.
>   - No added line has trailing whitespace. Only the six `ops*.json` files lack a final newline, which the whitespace check does not flag.
>   - `tasks.md` changes only its checkboxes.
>
> **4. The pre-integration tree difference** was not re-derived, as instructed.
>
> ## Findings
>
> **Review Finding 1: two mapping cells still describe the settled conflicts as open.**
> - **Source:** Stage 1. **Target:** 48d3d7fd. **Class:** plan.
> - **Claim:** The duplicates-cut tables still call the `blocked-route` and `project.context` conflicts "for the owner" and say both texts are "both kept". That is no longer true:
>   - `W/drafts/frame.mapping.md:94`, `blocked-route` row, last cell: "**Conflict, for the owner:** G80 … against G55 …; both kept, recorded in the Kit source". The same row's parts cell now reads "the return condition (G80, narrowed at A3 to one concrete blocker)", so the row contradicts itself.
>   - `W/drafts/planning.mapping.md:115`, `project.context` row, last cell: "**Conflict, for the owner:** G71 … against frame G35 …; both kept as the Definition's last paragraph". The Definition now has one rule.
> - **Evidence:** The Kit sources in `frame.md:24` and `planning.md` now say "Conflict settled (owner, 2026-11-02, A3)". SR §6 and §5 did not name these cells, and SR §14 forbids edits it does not name, so the executor was right to leave them.
> - **Effect:** A4a reads these mappings when adopting the drafts and could take the conflicts as still open. The A3 note at the top of `planning.mapping.md` partly offsets this; `frame.mapping.md` has no equivalent note.
> - **Remedy:** Through Change Update, add two SR edits. In each cell, replace "**Conflict, for the owner:** … both kept …" with a short "Conflict settled at A3 (owner, 2026-11-02): …" clause that matches the Kit source.
> - **Confidence:** high.
>
> **Review Finding 2: the fold note has no separator, so "Departure D3 A3" reads as one phrase.**
> - **Source:** Stage 1. **Target:** 48d3d7fd. **Class:** plan (SR is silent on the separator); the implementation followed SR's APPEND convention.
> - **Claim:** `W/drafts/frame.mapping.md:38` now ends "… | Departure D3 A3 (owner, 2026-11-02): the verify-units result is the evidence entry's Verification section |". SR §6's similar cell append starts with "; ", but SR §8 gives none.
> - **Evidence:** evidence.md task 3.1 records the one-space choice.
> - **Remedy:** Make it "Departure D3; A3 (owner, 2026-11-02): …". This is a one-character fidelity correction under the existing approval.
> - **Confidence:** high. **Severity:** low.
>
> **Review Finding 3: two synchronized example copies now differ, and nothing outside SR tells A1b.**
> - **Source:** Stage 1. **Target:** 48d3d7fd. **Class:** plan.
> - **Claim:** `K/templates/examples/change-ledger/evidence.md` is the same entry as the task 2 evidence entry in `K/templates/examples/change-ledger-run.md` (lines 177–192). Only the first copy now has a `## Verification` section. Also, `K/templates/examples/timeline.md:28` (entry 11) still describes verify-units as a review entry, which disagrees with the new `change-ledger` Write rule.
> - **Evidence:** Design D4 and SR §8 leave the run example and timeline entry 11 to A1b on purpose, so the deferral itself is approved. But it is recorded only in SR §8, inside this change folder. HANDOFF §c, the STATUS decision-log entry (6) ("for A1b") and the roadmap's A1b dependency name the fold answer, not these two passages.
> - **Remedy:** Name the two example passages where A1b will find them. Options: a clause in decision-log entry (6), a HANDOFF §c item, or a line in this change's evidence for Change Complete to carry. Alternatively, Stage 2 can confirm that A1b's execute drafting already covers the run examples and dismiss this.
> - **Confidence:** medium on the tracking gap; high on the divergence.
>
> **Review Finding 4: task 3.2's line numbers in evidence.md no longer match the checkpoint.**
> - **Source:** Stage 1. **Target:** 48d3d7fd. **Class:** implementation.
> - **Claim:** evidence.md task 3.2 says `## integrate-paths` is "at line 243, between `# Commands` (156) and `# Profiles` (447)". At the checkpoint these are lines 318, 231 and 522. The numbers were taken before task 3.3 added about 75 preamble lines, and the record does not say so. Task 3.3's numbers are correct (topics 9 to 87, `# Rules` 122, Commands `## record-header` 437), as are task 6.1's (STATUS 246, 309, 1346, 1388).
> - **Effect:** Human Acceptance 1 asks the owner to read evidence.md, and a reader checking these numbers would not find the heading where the record says.
> - **Remedy:** Either update the numbers to the checkpoint or add "(before task 3.3)".
> - **Confidence:** high. **Severity:** low.
>
> No other material findings. No feedback items were supplied beyond the focus list, so there are no Feedback Item entries.
>
> ## Limitations
>
> - I had no shell, so I could not re-run anything:
>   - `check-mapping.mjs`, the `framework.md` `check()`, `check-server.mjs`, `openspec validate --strict`, `git diff --check` or the pre-integration check;
>   - therefore AE2 and the validation and whitespace parts of AE5 rest on the recorded outputs and my scan of the diff;
>   - I could not confirm that the `/api/drafts` "1 problems reported" line exists at the base.
> - I did not check `ops*.json` entry by entry against SR. I compared the landed diff with SR directly, which supersedes that check.
> - I could not read the planner session transcripts (`01a19d47` and the A3 planner session). So fidelity to the owner's words rests on SR's quotations and the proposal's Origin. This includes provenance-only rationale such as the mapping Q2 phrase "because today's Change Complete calls it separately".
> - I did not review whether the plan-approved SR wording is right in substance (for example, "the action stops at its step" in `blocked-route`). Plan Review accepted it, and its open schema questions are recorded for A4a.
> - Human Acceptance 1 to 4 are pending, and I infer nothing about them.
> - I checked the documentation surfaces only for the passages this change touched and their direct neighbours (stale-statement greps across W and K/docs), not the whole of each file.
### Stage 1 (planner checks)

- **CR-1 (pre-integration record does not match the checkpoint):** as
  Preflight records. Class: implementation.
- **AE2 rerun:** the `framework.md` check prints `0` and `check-server`
  reports `0 problems`. This supplies the reviewer's AE2 limitation.

### Stage 2

- **Review Finding 1 (two mapping cells still call settled conflicts open):
  accepted, plan.** Confirmed at `frame.mapping.md:94` and
  `planning.mapping.md:115`. Both contradict the settled Kit sources. It is
  a possible plan change, so it continues in Plan Review Stage 2 in this
  planner. The remedy records the owner's settled answers (SR §5 and §6)
  and adds no meaning.
- **Review Finding 2 (missing separator in "Departure D3 A3"): accepted,
  plan.** Confirmed at `frame.mapping.md:38`. Continues in Plan Review
  Stage 2 with Finding 1.
- **Review Finding 3 (A1b deferral recorded only inside this change):
  accepted, plan.** A1b's roadmap outcome does not name the run example or
  timeline entry 11, so the deferral SR §8 records is not visible where A1b
  looks. Continues in Plan Review Stage 2.
- **Review Finding 4 (task 3.2's line numbers are stale): accepted,
  implementation.** Confirmed: `# Commands` 231, `## integrate-paths` 318,
  `# Profiles` 522.
- **CR-1: accepted, implementation.** Execute must finish every other
  tree change, including task ticks, before it runs the check.

Route: Findings 1 to 3 go to Plan Review Stage 2, then Change Update, then
a bounded Plan Review. Finding 4 and CR-1 ride with the resulting Change
Execute as implementation tasks. That delivery returns here for Change
Review round 2 (bounded, context-integrated). Execution authority is the
owner's "Proceed" (2026-11-02). No item needs an owner decision.
Human Acceptance 1 to 4 stay pending until Stage 2 is stable.

## Round 2 (correction return, bounded)

### Preflight

- **Provenance:** automatic. The correction executor (session `03ac4100`)
  returned at `13cbd070` (parent `97fdc586`) under the owner's "Proceed"
  (2026-11-02).
- **Placement:** branch `change/answer-conversion-open-questions`, HEAD
  `13cbd070`, clean.
- **Coverage / rigor:** `bounded` / Focused, context-integrated. Round 2 of
  the current count.

### Stage 1 (context-integrated)

- **Changed paths:** `W/drafts/frame.mapping.md`,
  `W/drafts/planning.mapping.md`, `W/STATUS.md`, and change-folder records
  and scripts only. All are within Boundaries. `.osgk/integration-check.yaml`
  is unchanged.
- **SR §15 landing:** each NEW string occurs once. "Conflict, for the
  owner" and "Departure D3 A3" return 0.
- **Checkers:** planning and frame, normal and strict, are byte-identical to
  the round 1 after runs (rerun by the planner).
- **Review Finding 4:** evidence task 3.2 now reads lines 318, 231 and 522,
  matching the checkpoint.
- **CR-1:** the new pre-integration record passes on tree `bc6a8642`.
  `matchesCheckpoint(bc6a8642, 13cbd070, {change})` returns `true`. The
  round 1 record is kept and marked superseded.
- **Validation:** strict validation passes.
- **Preserved proof:** round 1's AE1 to AE4 are reused. Round 2 changes no
  agent-read text and does not touch `frame.md`, the change ledger or the
  templates.

### Stage 2

No item needs disposition. Review Findings 1 to 4 and CR-1 are resolved.
Delivery is **stable and acceptance-ready**. Human Acceptance 1 to 4 are
pending the owner.

## Human Acceptance (authoritative entry)

The owner answered "Accept and complete" (2026-11-03). They read the files
listed at the acceptance request and took up one point (stops).

- **Human Acceptance 1 (answers carried as given): passed.** The owner
  accepted the seven quoted carrying sentences: shape approval, overlap at
  the objective, overlap at the proposal, `blocked-route`,
  `project.context`, the `verify-units` fold and `worker`.
- **Human Acceptance 2 (planning drafts, HANDOFF #20): passed.**
- **Human Acceptance 3 (change drafts, HANDOFF #21): passed.**
- **Human Acceptance 4 (infrastructure §3, HANDOFF #28): passed.**
- **New work raised at acceptance:** HANDOFF §c item 42 (stops only where a
  step permits one), for A4a, committed at `34f04f5e`. The owner kept A3's
  landed `blocked-route` text. It is not an A3 defect.
- **Limitation:** `34f04f5e` changes records only (`W/HANDOFF.md` and
  `evidence.md`) after Change Review round 2, so review coverage stands.
  The round 2 pre-integration record (tree `bc6a8642`) no longer matches
  the tip, because `HANDOFF.md` changed. Change Complete's gate reruns the
  check.

Completion approved: the owner's "Accept and complete" (2026-11-03).
