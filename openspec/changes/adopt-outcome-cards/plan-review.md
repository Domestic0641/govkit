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
