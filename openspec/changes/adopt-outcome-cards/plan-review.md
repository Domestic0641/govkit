# Plan Review: adopt-outcome-cards

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in the planner session (Paseo agent `20fe1545`), on 2026-11-20.
- **Placement:** branch `change/adopt-outcome-cards`, base `46e1b8689` (local `main`, equal to `origin/main`), tip `c1d57caad`, worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/adopt-outcome-cards`, clean.
- **Complete-plan readiness: ready.**
  - `openspec status`: proposal, design and tasks complete; specs skipped (`skip_specs: true`); `isPlanningComplete: true`. `validate --strict` passes.
  - One Evidence and Acceptance Plan, in the proposal, with labels Automated Evidence 1 to 10 and Human Acceptance 1 and 2, each in full and in order.
  - One Documentation Plan, in the design.
  - No delta artifact exists. No accepted specification names K, F, its commands or its cards. `openspec/specs/agent-action-runtime` is the current kit's runtime, not K.
  - Task ledger: 70 tasks in 15 groups, each with its result and its check, or an exact reference to the design or the adoption folder.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change adopt-outcome-cards --target-ref main`: `passed`, no paths, no whitespace findings.
- **Coverage:** `new`. **Rigor:** Deep.
  - Scope: everything a session of the new kit reads, about 1,650 sentences, with schema and code changes.
  - Risk and uncertainty: fetched rules and the pattern for work handed on are untested, and nine of thirteen actions can be proven only by reading.
  - Reversibility: good. K is not normative and is installed only in the test checkout; the reference copy holds the originals.
  - Alternatives: the split of M3 was shown to the owner and not taken.
  - Paid sessions are part of the proof.
- **Stage 1:** isolated, through `session-handoff.mjs start --kind plan --coverage new --round 1`. The pair came from the change's `plan-reviewer` role, which the owner approved: `claude-bridge/claude-opus-5-5`, `high`; requested and observed agree. `paseo-session: contained (pi-reviewer)`, session `bbb37941`, title "Review #1 [0f24d416]", status `completed`, markers and Limitations found (15,370 bytes). The repository post-check passed; it cannot detect pushes or writes outside the worktree. The result is usable.

### Stage 1 result

Seven Review Findings (RF1 to RF7) and a Limitations section. The reviewer found that the plan matches the confirmed meaning and roadmap item M3, that the counts of `groups.md` are consistent, and that readings 1 and 2 of example D are sound. It could run no command, and it read F, the schema, the trial's tables and the ledgers only in part. The full text is in the reviewer's session file under `~/.pi/agent/sessions/--home-ubuntu-.paseo-worktrees-2zzjpg1o-adopt-outcome-cards--/`, session `bbb37941`.

### Stage 2 dispositions

Checks made in this session, not taken from the reviewer:

- For RF1: example D's rule `work.handed-on`, its `sessions.context` paragraphs and "The other pairs" were read again beside reading 3, and beside the owner's words in `owner-direction.md`, "The next phase". The owner's "same context" for execution is the worker's tasks; the planner's session running the executor is named only for a simple change.
- For RF4: the gate's second point and task 2.5 were read together. Before G8 the tables are incomplete, so a `check-framework` line that runs the whole table check fails at every gate.
- For RF5: `K/bin/lib/action-admission.mjs`, `resolveContext`, returns `same` for any value it does not know, and no file under `K/bin/` writes `Osgk-Context`.
- For RF7: `git apply --check` of both patches was run at planning on the base only.

| Finding | Disposition | Class | Route |
|---|---|---|---|
| RF1. The frozen text drops the rule that a change which is not simple is executed apart from its planner session | **Accepted.** The plan's own reading 3 says it, and the frozen text did not. It restores a boundary the owner has not withdrawn; the confirmed meaning does not change | Bounded; boundary text | Change Update |
| RF2. The reading does not cover text moved into a fetched rule or onto one card, or a rule whose `Applies` changed | **Accepted.** Fetching is the riskiest new mechanism, and a move is where a sentence stops reaching a session | Bounded; evidence | Change Update |
| RF3. New text in an action's step is detected only if the author lists it | **Accepted,** with the reviewer's second remedy: a step is rewritten as a list and does not map sentence to sentence, so the reader reads each action whole for unsupported additions | Bounded; evidence | Change Update |
| RF4. The table check inside `check-framework` fails every gate before G8; `--groups` names a file that the archive moves; check 4 is not defined for always-on text | **Accepted.** | Bounded; task order and one definition | Change Update |
| RF5. S would say the `Osgk-Context` line is "always written" for `either`, and no built command writes it; `either` falls through to `same` unsaid | **Accepted.** S says which item builds it, and D6 names the one line of `action-admission.mjs` | Bounded; schema wording and one named code line inside "the new shape" | Change Update |
| RF6. The reading's packets are not sized, and task 13.4 contradicts the protocol on session 5 | **Accepted.** | Bounded; protocol | Change Update |
| RF7. Patch `01` is applied after task group 2 edited the same files | **Accepted.** | Bounded; task wording | Change Update |

**The correction packet,** for Change Update in this session. Expected coverage of the return: `bounded`.

1. **RF1.**
   - Example D, rule `work.handed-on`: "Here or apart" says that the execution of a change is the exception, and "A simple change in one session" says that for any other change execution runs in a session of its own, apart from the planner session.
   - Example D, `sessions.context`: the paragraph "Two contexts are fixed" stays, with the fixed execution context limited to a change that is not simple. Row 9.1 becomes `shortened` for that reason alone; 9.2 and 9.3 are kept.
   - Example D, "The other pairs": `review.planning` runs `change.execute` here *only* for a simple change; the profile `executor` keeps "never the planner's session" for a change that is not simple.
   - `schema-changes.md` §6a: the choice is made within the limits of `work.handed-on`.
   - Design D7 and the proposal's list of readings say the same.
2. **RF2.** `reading.md`, part M3, gains: every `kept` row whose target is a `fetched` rule or a card other than the element's own; and every rule whose `Applies` changed or that was split. Each has its question. A rule section's head states an `Applies` change, and check 8 of design D2 compares it with F.
3. **RF3.** `reading.md` gains one item for each of the thirteen actions, read whole. Design D2, check 6, says why actions are covered by the reader and not by the check.
4. **RF4.** The `check-framework` line moves from task 2.5 to task 11.5 and runs the check with no `--through`. Design D2, check 4, defines "reaches" for a sentence of the always-on text. D6 and D10 follow.
5. **RF5.** `schema-changes.md` §7: the line is written by the command that hands the work on, once Sb or C5 builds it. D6 gains a row for `action-admission.mjs`: `either` is read as `same`, said in the code, with a case in `check-actions`.
6. **RF6.** `reading.md`: the fifth session serves either need; what happens when both arise; task 13.1 measures each packet and a size limit applies. Task 13.4 agrees.
7. **RF7.** Task 4.2 and design D8: check the patch again before applying; a three-way apply or a port by hand is allowed when the content is unchanged.

**Preserved:** the confirmed meaning, the envelope, every Automated Evidence and Human Acceptance label, the groups and their order, and examples A, B and C. **Invalidated:** nothing that was proven; no proof exists yet.

**Roadmap:** no consequence. **Owner decision:** none needed.

### Result

**Seven corrections, routed to Change Update in this session.** The plan is not stable until the return is reviewed.

## Round 2

### Preflight

- **Entry:** automatic, the return from Change Update in this session, on 2026-11-20.
- **Placement:** branch `change/adopt-outcome-cards`, base `46e1b8689`, round 1 baseline `c1d57caad`, tip `6ba1a879d`, clean.
- **Complete-plan readiness: ready.** `openspec status` reports planning complete; `validate --strict` passes; one Evidence and Acceptance Plan and one Documentation Plan; the labels are unchanged; no delta artifact; 70 tasks.
- **`skip_specs`:** reassessed after the correction and unchanged. The correction touches only this change's folder and names no accepted behaviour.
- **Practice archive:** `passed` at `6ba1a879d`, no paths, no whitespace findings.
- **Round count:** 2 of the current count.
- **Coverage:** `bounded`. The diff `c1d57caad..6ba1a879d` touches seven plan files, 62 lines added and 35 removed, and every hunk belongs to one of round 1's seven corrections. The result and its framing are not replaced.
- **Stage 1:** in this session.

### What was checked

Each correction was read in the diff against round 1's packet.

| Finding | What the plan now says | Checked in |
|---|---|---|
| RF1 | `work.handed-on` limits execution in the planner's session to a simple change, in "Here or apart", in "A simple change in one session" and in its Summary. `sessions.context` keeps "Two contexts are fixed", with the execution context fixed for a change that is not simple. The profile `executor` and `review.planning` say the same. S §6a names the limit | Example D; `schema-changes.md` section 5; design D7; the proposal's list of readings |
| RF2 | Part M3 of the reading has three more kinds of item: moved rows, delivery kinds and actions whole, each with its question. A rule section's head states a changed `Applies`, and check 8 compares it | `reading.md`; design D2 and D12; `adoption/README.md` |
| RF3 | Each action is read whole for an unsupported duty, limit or permission and for a missing stop, record or exit. Check 6 says why the check cannot do this for an action | `reading.md`; design D2 |
| RF4 | The `check-framework` line is added at task 11.5 and reads nothing from the change folder. Check 4 defines "reaches" for a sentence of the always-on text, and its one exception is listed and read | Tasks 2.5 and 11.5; design D2, D6 and D10 |
| RF5 | S says the command that hands work on writes the line, built by Sb and C5, and that a built command reads `either` as `same` until then. D6 names the one line of `action-admission.mjs` and its case | `schema-changes.md` section 5; design D6; task 2.3 |
| RF6 | Each packet is measured; over 400 KB it is split; the fifth session is used once, for the first of three needs; a second need returns to the planner | `reading.md`; task 13.1 and 13.4; design D12 |
| RF7 | The patch is checked again before it is applied, and a three-way apply or a port by hand is allowed with the content unchanged | Task 4.2; design D8 |

- No new defect was found in the corrected text.
- The confirmed meaning, the effect envelope and every evidence label are unchanged. RF1 restores a boundary; it does not change what the owner approved.
- No paid session was used in this round.

### The plan against its checks

- **Outcome and plan baselines.** The proposal compares the change with the split the owner did not take and with a plan that writes every placement, and names each piece of complexity it keeps with its reason. Stage 1 found no simpler complete alternative.
- **Evidence.** Each agent-facing surface has a claim with a live check, a mechanical check, the independent reading, or a stated limit that the owner accepted. The reuse of M2's figures names their record and says what one run can show.
- **The effect envelope** is the one the owner confirmed. Each entry has its limits, its recovery and its stop, and task 14.3 is the readiness check.
- **Documentation.** The Documentation Plan names a reader, a change and a delivery source for each document, and each frozen draft says what may change.
- **Roadmap:** no consequence.

### Acceptance preview

| Label | What will show it |
|---|---|
| Automated Evidence 1: the originals are whole | Task 1.1: `cmp` of each reference copy against its source, and each sha256 |
| Automated Evidence 2: the table check finds what it should | Task 1.5: eleven planted defects, each reported |
| Automated Evidence 3: every sentence in scope has one row, and every row holds | The gate of each group, and tasks 11.5, 12.2 and 15.4 at the tip |
| Automated Evidence 4: K's checkers pass | The gate of each group and task 12.2; the planted cases of tasks 2.3 to 2.5, 6.1 and 11.5 |
| Automated Evidence 5: the adopted command changes do what the design says | Tasks 4.2 and 6.5, with no model |
| Automated Evidence 6: every card and total is within its budget | The gate of each group, and task 12.1 against the new limits |
| Automated Evidence 7: nothing outside the scope changed | Task 12.3 |
| Automated Evidence 8: the apparatus has known answers | Task 14.2 |
| Automated Evidence 9: the repeated run meets the bar | Task 14.5: the rows A1 to A5, the reading of `calls.txt`, the end at `meaning written`, and at most 3,058,429 tokens |
| Automated Evidence 10: the rare path | Task 14.6: rows RP1, RP2, RP4, RP5 and RP6, and RP3 with its call numbers |
| Human Acceptance 1: the owner is satisfied with the cards | The summary at the head of `evidence.md`, the output of `trace.mjs owner`, and the cards the owner chooses |
| Human Acceptance 2: the owner decides whether the result stands when the token bar alone is missed | Asked only if `f-1` passes every boundary row and uses more than 3,058,429 tokens |

No acceptance is inferred. Both Human Acceptance items are the owner's, at Change Review.

### Limits of this review

- Stage 1 of round 1 ran no command and read F, S, the trial's tables and the ledgers in part. The sentence numbers and ledger rows in the examples were produced with the trial's tools at planning; the table check verifies them at execution, and a row number that does not hold returns as the examples say.
- Round 2 was reviewed in the session that wrote the corrections.
- The text of nine actions, of most rules and of 39 facts does not exist yet. This review covers the model, the examples and the rules by which the executor writes it.

### Result

**Stable. No open finding.** Round 1's seven findings are closed.

The owner confirmed execution with the meaning on 2026-11-20 and did not say "plan only", so Change Execute starts in a fresh session on the change's `executor` pair (`claude-bridge/claude-fable-5-2`, medium).
