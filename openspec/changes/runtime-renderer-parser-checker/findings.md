# Findings

## Change Review round 1

- **Delivery checkpoint:** `c044fa0e` (32/32 tasks). Review baseline `1cdabecc`. Coverage `new`. Provenance: `automatic`, the Change Execute delivery handoff.
- **Stage 1:** isolated, session `91a75de1`, pi-reviewer claude-bridge/claude-opus-5-5 low. Validation passed, and the result was usable.
- **Presiding reruns at `c044fa0e`:**
  - `check-framework.mjs`: 37 ok, exit 0.
  - `check-server.mjs`: 0 problems.
  - `render.mjs idea.intent --json` parses.
  - The six `check-mapping.mjs` runs give problems 0/0, 0/1 and 0/23.
  - The `framework.md` diff is exactly the 12 planned form-only lines.
  - Nothing under `.openspec-kit/`, `.agents/`, the schema or `runtime.md` changed.
  - `openspec validate --strict` reports the change valid.
- **Behaviour and scope:** no defect found.

### Stage 2 dispositions

| # | Finding | Disposition | Route |
| --- | --- | --- | --- |
| 1 | Wrong task and invariant references:<br>• `evidence.md` §6.1 gives invariant 12 as "task 2.5"; it should be 2.4.<br>• §6.2 item 23 says "invariants 4 and 12 use it (tasks 2.1, 2.5)". Invariant 12 does not use `when`.<br>• §6.2 item 24 cites "task 2.8"; it should be 2.6.<br>• `card-comparison.md` cites "(task 1.7)" for the Records `when:`; it should be 1.2. | Accepted. These records feed the AE12 strategy reconciliation. | Execute correction |
| 2 | The head comment in `framework.mjs` (line 32) says only "a route has no Effects". The parser does read a route `- Effects:` line, at lines 160 and 195, so the checker can report it. The §1.8 claim "reads no form the comment omits" is therefore slightly wrong. | Accepted, low severity. | Execute correction: one clause in the head comment, and fix §1.8 |
| 3 | The evidence names base `382ef2e1`, which differs from the review baseline `1cdabecc`. | Rejected as a defect. `382ef2e1` is the branch base, equal to `origin/main`. The commits from `382ef2e1` to `1cdabecc` touch only this change's planning files, so the "at base" measurements hold for both commits. | None |
| 4 | Pre-integration record (found in Stage 2, step 9):<br>• `evidence/integration-check.txt` records `pass` for tree `2ed03377`, but `matchesCheckpoint(…, c044fa0e, {change})` returns `false`.<br>• `evidence.md` describes the same run as "mode=skip … only untested paths changed", which contradicts the file. | Accepted. This is an unresolved finding under step 9. `.osgk/integration-check.yaml` is unchanged from the base. | Execute correction: rerun the check on the final corrected tree and record it truthfully |

All four accepted items are implementation-only corrections inside the approved delivery paths and need no plan change. The return is `bounded`.

### Carried to Human Acceptance (not defects)

- **HA1 (owner reads the `idea.intent` card):** pending.
- **Owner question A:** the `idea-ledger` review template names rule `review.isolation`, but the rule is not on the card. Should a template's naming of a rule pull that rule onto the card?
- **Owner question B:** B1b's per-run row 3 sentences are no longer rendered. The adopted step 1 text carries the rule.

### Possible plan changes (owner answers, for Plan Review Stage 2)

- **P1 (owner question A: "yes"):** when a template a card renders names a rule, the card also renders that rule in full. This changes the card content rule in design D5 and needs a renderer change and a render check.
- **P2 (owner question B: "B2"):** keep the full-text guardrail from B1b. Add to `project.spec-text` in `framework.md`, as Use or Definition text, that a spec's full text is read only through its command and in full, with no `head`, `grep` or `sed`, and that a part is not the full text. This is new agent-read wording, so it goes beyond C1's form-only limit on `framework.md` and needs a plan amendment.

Neither change is dispositioned here. The review fixes 1, 2 and 4 above are carried into the same execute round as P1 and P2.

## Change Review round 2

- **Delivery checkpoint:** `62d50b98` (37/37 tasks). Review baseline `1cdabecc`, so the whole delivery is in view. Coverage `effectively new`, by owner yes (the isolated Opus-high follow-up review, recorded in `plan-review.md` Round 3). Round 2 of the current count.
- **Stage 1:** isolated, session `4085ecde`, pi-reviewer claude-bridge/claude-opus-5-5 high. Validation passed, and the result was usable.
- **Presiding reruns at `62d50b98`:**
  - `check-framework.mjs`: 39 ok, 0 FAIL.
  - `check-server.mjs`: 0 problems.
  - The `framework.md` diff since `c044fa0e` is only the D11 sentence.
  - `matchesCheckpoint('322184b5…', HEAD, {change})` returned `true`.

### Stage 2 dispositions

| # | Finding | Disposition | Route |
| --- | --- | --- | --- |
| 1 | The D11 sentence ("read all of the output … an excerpt is not the full text") contradicts `read-context`'s allowance for a very large spec. | Accepted. Needs an owner decision on the wording. | Change Update (D11), then Execute |
| 2 | `notes-inventory.md` cites route `Effects` as existing sources (5 cells; no route has an Effects line) and as destinations (about 7; invariant 17 forbids them). It also cites "task 2.8". | Accepted. | Execute record correction |
| 3 | The restored mapping tracing covers only adopted actions. Frame adopts none, and catalogue and preamble edits are never traced. The output line, both READMEs, D7 and §5.1/§5.3 overstate it. | Accepted. | Change Update (D7 sentence), Execute (output line, READMEs, evidence) |
| 4 | Task 7.5's `matchesCheckpoint` result was reasoned, not observed. | Resolved in Stage 2: observed `true` at `62d50b98`. Execute records the observed call with the next run. | Record only |
| 5 | The Notes render check covers only the card's own action and only whole lines of 30+ characters. D6 says "no text from any action's Notes". | Accepted. Strengthen to sentence-level checks across all actions' Notes, excluding sentences also stated outside Notes. | Execute |
| 6 | (a) §7.1 attributes `evidence.exploratory-vs-confirmatory` to the wrong template. (b) §7.2 says "no meaning changed". (c) The decision 6 paragraph sits under D10 and names only one added rule. (d) The `See:` default-route lines are generated by the renderer but classed as adopted. | (a), (b) accepted: Execute. (c) accepted: Change Update. (d) accepted: reclass as renderer layout and show at HA1. | As stated |
| 7 | D11 has no Kit source provenance in `framework.md`. | Accepted. Add a Kit source clause (never rendered). The Documentation Plan gains it. | Change Update, then Execute |

The correction round stays inside C1's approved paths. The next return is `bounded`.

## Change Review round 3

- **Delivery checkpoint:** `406802e6` (43/43 tasks). Review baseline `3beb6cc5`. Coverage `bounded`, rigor Verification. Stage 1 ran context-integrated in this session. Round 3 of the current count.
- **Observed by the presiding reviewer at `406802e6`:**
  - `check-framework.mjs`: 39 ok, 0 FAIL.
  - `check-server.mjs`: 0 problems.
  - The six `check-mapping.mjs` runs give 0/0, 0/1 and 0/23. The frame source line states the tracing scope.
  - `framework.md` differs from base `382ef2e1` only by the 12 D3 lines, so D11 is withdrawn.
  - The card carries no guardrail sentence. It shows `review.isolation` and `evidence.exploratory-vs-confirmatory` once each.
  - `notes-inventory.md` has no route `Effects` cell and no "task 2.8".
  - The sentence-level Notes check covers every action's Notes, with the outside-Notes exception.
  - Both README sentences match the code.
  - `matchesCheckpoint('cafde3ae…', 406802e6, {change})` returned `true`.
  - `openspec validate --strict` passes.
  - The changed paths are inside the approved scope.
- **Result:** every round 2 finding is resolved. No new finding.
- **Nonblocking:** the Notes check ignores sentences under 30 characters, as the evidence records.
- **Acceptance readiness:** Automated Evidence 1–15 are supported within the tested conditions. AE15 now checks that the guardrail is absent. Human Acceptance 1 is pending the owner's read of the card.

## Human Acceptance 1: owner read of the card

- **Result:** changes requested. The owner read `evidence/idea-intent-card.md` at `406802e6`.
- **Layout, corrected in this change** (owner: "make layout fixes"):
  - **L1:** the always-on list repeats each rule's name. Show the plain title, give the id once as a reference, and add one line saying the full rules follow under "Rules in full".
  - **L2:** open items are the action's input, not a general rule. Move the `open-items` topic out of the always-on list into "How to work this action", next to a `<!-- slot: open items -->` slot.
- **Text problems, recorded for the change that moves the rules out of Notes before C3** (owner: "yes record the text problems for future change"). This change does not edit them, because its `framework.md` edits are form-only:
  - **T1:** `routing.owner-messages` is `Applies: always`, but it describes the routing layer. An action's own steps already govern its owner interaction, so it should not be on action cards.
  - **T2:** `idea.intent` step 4 (`approve-and-pursue-now`) handles the withdraw-or-split overlap disposition itself. It should only flag a new overlap the owner has not already rejected, and route it to the routing layer for disposition.
  - **T3:** `idea.intent` step 5 says "No review covers the intent, so this step carries the fidelity check…". This is wrong, because step 6 `review-intent` reviews the intent.
  - **T4:** the preamble topics are plain prose, while the catalogue rules use keyword-led paragraphs. Rewrite them in the same style.
  - **The owner's recommendation for that change:** an isolated higher-model review (Opus 5.5 high or Fable) of every action's text.
- **For the strategy reconciliation (C2 and C3; no change here):**
  - **S1:** C2 decides whether a helper pre-fills an entry's header and headings, so the agent writes only the bodies. The recommendation is yes.
  - **S2:** C3's first live run tests whether an agent understands step types, review steps, properties and routes without the step legend that H5 removed.
  - **S3:** C3's command fills the fact and open-items slots in the pasted card.

## Change Review: layout fixes (after Human Acceptance 1)

- **Delivery checkpoint:** `28fe9a0f` (47/47). Baseline `1752db33`. Coverage `bounded`. Stage 1 ran context-integrated in this session.
- **Observed:**
  - `check-framework.mjs`: 41 ok, 0 FAIL.
  - `check-server.mjs`: 0 problems.
  - Only `render.mjs` and `check-framework.mjs` changed outside the change folder.
  - The card shows the lead-in line once.
  - The always-on lines read title, then id once.
  - `## Open items`, with its slot, sits under "How to work this action" and nowhere else.
  - `matchesCheckpoint('9b246076…', 28fe9a0f, {change})` returned `true`.
- **Result:** L1 and L2 are resolved. No new finding. Human Acceptance 1 is pending the owner's second read.

## Human Acceptance 1, second read

- **Result:** changes requested (owner: "yes").
- **L3, layout, corrected in this change:** the full `open-items` Statement goes back under "Rules in full". `## Open items` at the end of "How to work this action" keeps the slot and the topic's one-line Summary, with a reference to the full rule below.
- **T5, recorded for the Notes-move change:** rewrite the `open-items` topic in plain, step-by-step form, with a short "how to proceed" Summary. The agent has the right rules, but they are buried. The owner found this plain form clear:
  - it is a normal run with a list of decided fixes;
  - run every step from the start;
  - keep each record no item touches, and remake the ones they touch exactly as each item says;
  - do not re-judge an item, and act only on items addressed here;
  - do not re-ask an unchanged approval unless an item is a question for it;
  - commit everything together, recording that it was a correction and its authority.

## Change Review: open-items layout fix

- **Delivery checkpoint:** `f57ce391` (49/49). Baseline `18a0b54f`. Coverage `bounded`. Stage 1 ran context-integrated.
- **Observed:**
  - `check-framework.mjs`: 41 ok, 0 FAIL.
  - `check-server.mjs`: 0 problems.
  - Only `render.mjs` and `check-framework.mjs` changed outside the change folder.
  - `## Open items` shows the slot, the Summary and the pointer.
  - The full rule appears once under "Rules in full".
  - `matchesCheckpoint('e8f418f6…', f57ce391, {change})` returned `true`.
- **Result:** L3 is resolved. No new finding. Human Acceptance 1 is pending the owner's read.

## Acceptance

- **Human Acceptance 1:** passed. The owner read the rendered `idea.intent` card at `f57ce391` and said "ok approve". The text problems T1–T5 are known and are routed to the Notes-move change. They are not part of this acceptance.
- **Automated Evidence 1–15:** supported within the tested conditions (the Change Review rounds above).
- **Status:** acceptance ready. Completion is not yet approved.
