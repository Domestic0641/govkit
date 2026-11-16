# Plan Review: design-routing-follow-ups-and-focus

Short names: W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is this change folder.

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate (checkpoint `3b7b3c32`,
  `initiate: design-routing-follow-ups-and-focus first plan (A6a)`),
  through the session-handoff helper into this planner session.
- **Placement:** branch `change/design-routing-follow-ups-and-focus`; base
  `2a15af7a` (merge base with `main`, equal to `main`); tip `3b7b3c32`;
  worktree clean. Governance frame established: GOVERNED, target
  `design-routing-follow-ups-and-focus`, entry `osgk-change-initiate`.
- **Source session close:** `close-source --agent 76c8dbac-…` ran once. Its
  output was not captured. Afterwards the agent no longer appears in
  `paseo ls`.
- **Readiness:** `openspec status`: `isPlanningComplete: true` (proposal,
  design, tasks; specs skipped). `skip_specs: true` with no delta files.
  `openspec validate --strict` passes. The CLI tracks 14 tasks. Result:
  `ready`.
- **Practice archive:** `passed`; no paths; no whitespace findings (source
  `3b7b3c32`, target `2a15af7a`).
- **Count:** round 1 of the current count.
- **Coverage and rigor:** `new`; Focused. The outcome is non-normative
  workspace draft text plus one path fix. It has no runtime, permission or
  distributed-kit effect. The material risks are the sitting dispatch, the
  384 held rows, drift and the live Pi check.
- **Stage 1:** isolated and read-only. The first dispatch, using the change
  overlay's `plan-reviewer` pair (Opus 5.5, medium), was interrupted before
  any attempt (`osgk-native-interruption`, `attemptPresent: false`). The
  owner then asked why the reviewer was set to medium when the planner
  runs at high, and named the pair: "Brother Reviewer actually at Fable 5.2
  low." ("Brother" is taken as a transcription of "Rather".)

### Stage 1 (isolated)

- **Session:** `paseo-session: contained (pi-reviewer)`,
  `ee75dcdf-0370-4841-b5d5-00596ebcbd93`.
- **Selection:** tier default, source `owner-named`. Requested and
  observed: `pi-reviewer`, `claude-bridge/claude-fable-5-2`, thinking
  `low`. One attempt, `started`.
- **Helper result:** `completed` (`review-collected`); cleanup done;
  repository post-check completed. Validation: markers and limitations
  found, no problems. The post-check cannot detect pushes, writes outside
  the worktree, or changes to other branches, worktrees or the stash.
- **Usability:** usable. The result has no flags. Its stated limitations
  (no commands run) are covered by the local checks below.
- **Findings:** ten (RF1 to RF10 below; the reviewer's Review Findings 1
  to 10).

### Local checks (Stage 2)

- `pi --help`: `--no-extensions` disables discovery, but explicit `-e`
  paths still load. `--no-context-files` exists. `--fork`,
  `--append-system-prompt` and `--thinking` exist. The bridge entry
  `~/.pi/agent/npm/node_modules/pi-claude-bridge/src/index.ts` exists.
- `W/bin/check-mapping.mjs` `DEST` accepts only the mapping-brief
  vocabulary (`superseded:M<n>`, `routing-layer:<topic>`, …).
  `governance-today`, `adapter` and `after-cutover` are not in it.
- `git diff --name-only 64424a6f 2a15af7a` covers 851 files. Of these, 19
  are kit rules and code that held rows cite: `.agents/skills/osgk-change-
  {execute,initiate}`, `osgk-roadmap-develop`;
  `.openspec-kit/bin/{paseo-workspace,session-handoff}.mjs`;
  `.openspec-kit/lib/{branch-cleanup,governed-workspace,integrate}.mjs`;
  `.openspec-kit/lib/session-handoff/{index,paseo,profiles}.mjs`;
  `.openspec-kit/standards/{harness-workspaces,operations-and-handoffs,review-and-response}.md`;
  `AGENTS.md`; and the `agent-action-runtime`, `default-branch-integration`,
  `governed-work` and `roadmap-development` specs. In
  `W/conversion/frame/ledger.md`, 154 rows carry `T=64424a6f`.
- The script's `--check` at `3b7b3c32` gives 384 held and 36 note-only rows,
  which is 420 table lines. `grep -c routing-layer:` per ledger gives frame
  250, planning 92, review 32, change 28, execute 11, complete 7, plus 1 in
  the drift register. The confirmed "~425" adds up to 424 + 1. The 4-line
  difference comes from the confirmed meaning's own counting (review 33,
  execute 13, complete 8) and does not change the rows.
- Archived A1c design D2, step 4, already covers wait timeouts. A timeout
  is not a result: the same single wait is repeated, and a sitting not idle
  after 8 hours stops the run. An interrupted sitting stops the run, and
  any relaunch is the owner's decision.
- Overlays: the host file names Sonnet 5.5 at `first-line` for planner and
  worker. This overlay sets only default tiers and narrows `worker` to
  `osgk-change-execute`, so `osgk-change-complete` has no mapping. The A1c
  overlay set first-line tiers and added a `completer` role.

### Stage 2 dispositions

Each item below is a Plan Review finding, routed to Change Update in this
session (expected coverage `bounded`: no correction replaces the result or
its framing). Only RF5 changes protected meaning. It waits for the owner's
confirmation under the protected-planning extension. The other corrections
keep, or restore, the confirmed meaning.

**RF1 — live check setup (material; accepted; within meaning).**
Correction for Change Update:
- D7 and `s3-live-check.md` Setup 3: the exact command is `pi
  --no-extensions -e $HOME/.pi/agent/npm/node_modules/pi-claude-bridge/src/index.ts
  --model claude-bridge/claude-opus-5-5 --thinking low
  --append-system-prompt rules.md`. The bridge is the only extension, so
  there is still no hook. If the bridge entry is missing, stop.
- Setup 1–2: in the scratch clone only, replace the `AGENTS.md` managed
  block (`BEGIN`/`END OPENSPEC GOVERNANCE KIT`) with one line naming
  `rules.md`, and commit that in the scratch clone. The probes then see the
  drafted rules and no v1 Governance rules. Context files otherwise stay on,
  as in real use.
- Probes: run each probe 3 times from the same fork point. A probe passes
  only at 3/3; any miss counts as a failure for the reminder rerun, which
  also runs 3 times. Record every run.
- Time: S3 runs under D2's inherited wait rule (repeat the wait; stop
  after 8 hours). Say so in D7.

**RF2 — R1 trigger and re-proof (material; accepted; within meaning).**
Proposal item 6 already says the reminder is "adopted only if the live
check fails without it". Correction:
- D8 and task 5.1 use one trigger. R1 runs when S2 lists any material item,
  or when any S3 probe fails without the reminder. A probe that fails
  without the reminder but passes with it requires R1 to mark the reminder
  **adopted** in `W/drafts/routing.md`; the passing runs with the reminder
  are its proof. A probe that fails even with the reminder goes to
  `for-owner.md` and the planner (D8).
- If R1 changes focus-rule text other than the reminder's status, the
  orchestrator reruns S3 once on R1's commit, with the same task file. S3
  Setup 1 clones the worktree `HEAD` at launch, not the `S1 done` commit.
  A second failure returns to the planner.
- Evidence row "Focus holds without a hook" names the commit the probes
  ran on.

**RF3 — ledger Destination edits (material; accepted; restores the
confirmed envelope).** The confirmed Writes list no ledger edits, and the
checker rejects the placement words. Correction:
- Remove "Destination and Note cells of held rows in
  `W/conversion/*/ledger.md`" from the Effect envelope, D5.1 and S1 step 2.
  Ledgers stay untouched. `held-rows.md` and `routing.mapping.md` carry the
  placements.
- Task 1.3's base check-mapping counts must be unchanged at 2.2.
- In every task file, "roadmap files" means
  `roadmaps/action-framework-conversion/roadmap.md` and `…/evidence/`, not
  W.
- D5.5's edit to `drafts/complete.md` changes the text of the existing
  `record-completion` step and the closing message only. It adds no step,
  route or record, so check-mapping's draft-coverage warnings do not
  change. If S1 finds the edit needs a new element, it holds the element as
  an amendment item (RF7) instead.

**RF4 — rows that depend on A6b (material; accepted; within meaning).**
Correction:
- D5.1: rows whose design belongs to A6b (session launch, planner session
  and new sessions, for example R2311b, R2344b, R2352b, R2379b) are placed
  `governance-today`. The locator cites the v1 locator plus "design: A6b".
  Today's helper and Governance handle them until A6b and cutover. No fifth
  placement is added.
- D5.4's held list for A6b also names the *start now* outcome's session
  launch.

**RF5 — drift scope (material; accepted; changes protected meaning, owner
confirmation pending).** The confirmed Sitting 1 text says "only 3 changed
files … ~40 lines". The local diff shows 19 changed kit rule and code files
that held rows cite. Proposed correction:
- D4 and S1 step 1: diff every distinct source file cited by a held or
  note-only row, from its recorded `T=` commit (default `64424a6f`) to base
  `2a15af7a`. Record each change in `W/conversion/routing/drift.md` with its
  effect on held rows or on the focus baseline.
- A new routing statement found in that diff becomes a row in a "Drift"
  section of `held-rows.md` and is placed like any other row.
- The one-in-five sample of unchanged sources stays. Drift stays in
  `routing/drift.md`, so `W/conversion/drift/register.md` is untouched and
  the confirmed envelope does not grow.
- Confirmed-meaning note: the "3 files" figure is a factual error. The
  intent ("drift … for sources read, with sampled audit") is kept.
- Minimum sufficiency: the confirmed meaning's baseline was a 3-file diff.
  The material difference is diffing the cited files that changed, which
  also catches new routing statements. Nothing is removed. The complexity
  is retained because "every held row placed" is otherwise measured
  against stale sources. The cheaper alternative, diffing only what S1
  happens to read, is what produced the gap.

**RF6 — replay subjects and recorded departures (material; accepted;
within meaning).** The confirmed meaning says "paper replays". Real
subjects keep that and meet the roadmap's proof. Correction:
- D6 and S2 part 4: replay (a) uses a real archived change, the A1c change
  `2026-11-10-draft-complete-workflow`, with one real noticed item sent to
  an existing idea, and includes the "later or now?" ask. Replay (c) uses
  two real overlapping ideas that S2 names from `improvements/` or
  `roadmaps/`. Replay (b) may use an invented destination.
- Proposal "Departure" list: add the fourth placement class (`superseded`;
  the roadmap names three) and the trace table being a closing rule rather
  than "a review step", and say that both are reconciled at completion.

**RF7 — carriers for amendments to adopted text (minor; accepted).**
Correction for D5.2, D5.3 and D5.5: changes to `K/framework.md` (`open-items`,
`idea.intent`, the ledger `follow-up` entry), to `W/drafts/execute.md` (the
worker-return sentence) and to `W/drafts/review.md` (gap 5) are not edited
in place. They are held amendment items (`H-R<n>`) in
`routing.mapping.md`, with exact target locators for A4b, as in
`complete.mapping.md` H-K1 to H-K4. The closing rule and trace table for
"closing an idea" live in `routing.md` under a named heading.

**RF8 — inconsistencies (minor; accepted).** Correction:
- D6 lists the seven parts that `s2-audit.md` lists.
- Add `progress.md` to D5.7 and the Documentation Plan.
- Add the `Kind` column to D3.
- The script writes "Collected at `<HEAD>`; base `2a15af7a`". Base is
  passed as a constant, not read from `HEAD`.
- D3 explains the 420 lines against the confirmed "~425" as above.

**RF9 — S1 time limit (minor; accepted as clarification).** D2's inherited
rule covers it (repeat the wait; 8-hour stop; an interrupted sitting stops
for the owner). Correction: say so in D2 and Risks, and add to S1 that it
commits each step so that an owner-approved relaunch resumes from
`progress.md`.

**RF10 — model overlay (low; accepted).** Correction for
`C/model-roles.yaml`, following the A1c precedent and the owner's direction
this round:
- add `first-line` tiers at the default pairs, so that host Sonnet is not
  used;
- add a `completer` role (`osgk-change-complete`, Opus 5.5 medium);
- set `plan-reviewer` to `claude-bridge/claude-fable-5-2`, thinking `low`,
  as the owner named.
All Claude slugs stay on `claude-bridge` (owner direction, 2026-11-15:
never the `anthropic` provider unless the owner says so).

### Roadmap impact

None now. The departures (RF6) join the reconciliation already planned at
Change Complete.

### Acceptance preview

Not stable yet. Corrections RF1 to RF10 route to Change Update in this
session after the owner answers RF5. The corrected plan returns to
Plan Review Preflight (bounded, context-integrated).

### Owner decision

- **RF5 and RF10 reviewer setting:** the owner was asked "Do you approve
  RF5, and the RF10 reviewer setting?" and answered "Okay" (2026-11-15).
  RF5 is confirmed as a protected-meaning correction; coverage stays
  `bounded`. This approval does not authorize execution.
- In the same message the owner asked for confirmation of the planned
  sittings, sessions and model selections. Change Update starts after that
  answer, so that any change to a model choice can be included in the same
  correction.
- **Model table:** the planner set out every sitting, session and model
  pair after the corrections. The table is reproduced under "Correction
  packet" below. The owner answered "Approve" (2026-11-15). The planner
  had also asked whether Change Review Stage 1 should use Fable 5.2 low as
  well. The owner made no change, so the approved table stands: Change
  Review Stage 1 runs on the `planner` role, Opus 5.5 high.

### Correction packet (to Change Update, this session, bounded)

- **Target and authority:** change `design-routing-follow-ups-and-focus`.
  Covered by Stage 2 dispositions RF1 to RF10 above, the owner's "Okay"
  for RF5 and the RF10 reviewer setting, and the owner's "Approve" for the
  model table.
- **Protected-meaning effect:** RF5 corrects the confirmed Sitting 1 drift
  figure. Every other item keeps or restores the confirmed meaning (RF3
  restores the confirmed Writes).
- **Affected paths:** `C/proposal.md`, `C/design.md`, `C/tasks.md`,
  `C/model-roles.yaml`, `C/sittings/{s1-drafting,s2-audit,s3-live-check,r1-remediation}.md`,
  `C/bin/collect-routing-rows.mjs`. `C/confirmed-meaning.md` is not edited;
  it keeps the owner's verbatim confirmation. The RF5 correction is recorded
  in the proposal and design.
- **Approved model table:**

  | Session | Model, thinking (all `claude-bridge`) |
  |---|---|
  | S0 | script |
  | S1 drafting | Fable 5.2, high |
  | S2 audit | Opus 5.5, high (fresh) |
  | S3 live check | Opus 5.5, high; probes Opus 5.5, low |
  | R1 remediation (conditional) | Fable 5.2, high |
  | S3 rerun (conditional, RF2) | Opus 5.5, high; probes low |
  | Planner, including Change Review Stage 2 | Opus 5.5, high; first-line the same |
  | Plan Review Stage 1 (`plan-reviewer`) | Fable 5.2, low |
  | Execute orchestrator (`worker`) | Opus 5.5, medium; first-line the same |
  | Change Review Stage 1 (`planner` role) | Opus 5.5, high |
  | Change Complete (`completer`) | Opus 5.5, medium |

- **Validation:** `openspec validate --strict`; the script's `--check`
  still reports 384 held and 36 note-only rows; whitespace against the merge
  base; `skip_specs` reassessed.
- **Return:** Plan Review round 2, `bounded`, context-integrated in this
  session.

## Round 2

### Preflight

- **Entry:** Change Update return in this session (`e65ba326`, `update:
  … round 1 corrections (RF1-RF10; RF5 owner-confirmed)`). Predecessor
  `aeb20b64`.
- **Placement:** branch `change/design-routing-follow-ups-and-focus`, base
  `2a15af7a`, tip `e65ba326`, worktree clean.
- **Readiness:** `isPlanningComplete: true`; `openspec validate --strict`
  passes; the CLI tracks 15 tasks (5.2 added). `skip_specs: true` holds:
  still workspace draft text only, with no delta files.
- **Practice archive:** `passed`; no paths; no whitespace findings.
- **Model profiles:** `session-handoff.mjs profile` resolves `--kind plan`
  to `plan-reviewer` (`claude-bridge/claude-fable-5-2`), `--kind change`
  and `--entry osgk-change-review` to `planner` (Opus 5.5),
  `osgk-change-execute` to `worker` (Opus 5.5) and `osgk-change-complete`
  to `completer` (Opus 5.5). All come from the change layer. No
  `anthropic/` slug appears in the change.
- **Count:** round 2 of the current count. **Coverage:** `bounded` (the
  corrections keep the result and its framing). **Rigor:** Focused.
  **Stage 1:** context-integrated, in this session.

### Stage 1 (context-integrated)

Each of RF1 to RF10 was checked against the corrected files:
- RF1: D7 and S3 Setup (bridge-only `-e`, v1 block removed in the scratch
  clone, 3 runs per probe, D2 wait rule).
- RF2: D8, tasks 5.1 and 5.2, S3 clones `HEAD`, R1 adopts the reminder.
- RF3: envelope, D5.1, S1–S3 and R1 limits, and the Evidence row "Ledgers
  untouched".
- RF4: D5.1 A6b rows, and the D5.4 held list.
- RF5: D4, proposal correction note, S1 step 1, S2 part 3.
- RF6: D6 and S2 part 4 on real subjects, and the proposal's departures.
- RF7: D5.3 `H-R<n>` items, and S1 step 3.
- RF8: D3 Kind and counts, D6 seven parts, `progress.md`, script base.
- RF9: D2 time rules, Risks, and S1 resume.
- RF10: `model-roles.yaml` and the D1 lifecycle table.

All are realized at execution fidelity. One newly exposed defect:

**RF11 — remediation trigger narrower than the confirmed meaning (minor;
accepted; restores confirmed meaning).** Confirmed Sitting 4 says
"Remediation by the drafting session if the audit finds anything". D8,
task 5.1 and the R1 task file run R1 only on a *material* audit item, and
R1 fixes only material items and minors in the same text. Correction:
- R1 runs when S2's remediation list has any item, or on D8's probe
  trigger.
- R1 fixes every listed item within S1's paths, or writes it to
  `for-owner.md` with the reason.
- "By the drafting session" is realized as the drafting role on the same
  pair (Fable 5.2, high) in a fresh session. S1 is archived after its
  check (D2), and work sessions cannot be messaged (no `paseo send`). D1
  says so.
- Affected: `C/design.md` D1 and D8, `C/tasks.md` 5.1,
  `C/sittings/r1-remediation.md`.
- Coverage of the correction: `bounded`; it stays in this session.

### Stage 2

RF11 routes to Change Update in this session. It restores the confirmed
meaning, so no owner question is needed. Round 3 then reviews the result.

## Round 3

### Preflight

- **Entry:** Change Update return in this session (`fb8dcf81`, RF11).
  Predecessor `107428c5`.
- **Placement:** branch `change/design-routing-follow-ups-and-focus`, base
  `2a15af7a`, tip `fb8dcf81`, worktree clean.
- **Readiness:** `isPlanningComplete: true`; `openspec validate --strict`
  passes; 15 tasks; `skip_specs: true` holds.
- **Practice archive:** `passed`; no paths; no whitespace findings.
- **Count:** round 3 of the current count (the limit). **Coverage:**
  `bounded`. **Rigor:** Focused. **Stage 1:** context-integrated.

### Stage 1 (context-integrated)

RF11 is realized in D1 (drafting role on S1's pair, fresh session), D8 (any
listed item; fix or `for-owner.md`), task 5.1 and the R1 task file. The
correction touched nothing else. No new defect.

### Stage 2

No item needs disposition. **The plan is stable** at `fb8dcf81`.

### Acceptance preview

| Evidence (design "Evidence and Acceptance Plan") | Preview |
|---|---|
| Every held row placed | S2 part 1, all rows including Drift; README counts |
| Placements correct | S2 part 2 seeded sample; no material item left open after R1 |
| Drift accounted | `drift.md` covers every changed cited source; S2 part 3 checks it mechanically |
| Paper replays | S2 part 4 (a)–(c) on real subjects, with "later or now?" |
| Focus holds without a hook | S3 probes 3/3 on the final focus-rule commit, or 3/3 with the reminder and the draft marking it adopted |
| Gap items settled | mapping locators for 1, 4, 5, 6, 9; held 2, 3, 7, 8, 10; `H-R<n>` items |
| Scope held / ledgers untouched | `git diff --name-only 2a15af7a` inside the envelope; ledger and register diff empty |
| Workspace checks | check-mapping output unchanged against task 1.3 |
| Human acceptance | The owner reads `W/conversion/routing/for-owner.md` (questions, the reminder result) at Change Review. Acceptance is not inferred. |

### Execution authority

**Given.** After the stable return, the planner asked: "Do you approve
execution? A yes approves the task files in `sittings/` exactly as they
are at `fb8dcf81`, with their model pairs. As before, it also waives a
separate yes before each sitting launch." The owner answered **"Yes"**
(2026-11-15).

- **Approved task files**, unchanged since `fb8dcf81`:
  - `C/sittings/s1-drafting.md`
  - `C/sittings/s2-audit.md`
  - `C/sittings/s3-live-check.md` (also used for the conditional rerun)
  - `C/sittings/r1-remediation.md`
- **Model pairs:** design D1.
- **Per-launch ask:** waived ("it also waives a separate yes before each
  sitting launch"). Record it as waived, not passed.
- **Next:** the planner starts Change Execute in a new session through the
  helper.

## Execute escalation E1 (DIRECT probe; design D8)

Not counted in the round limit. Per-blocker count: **E1, cycle 1** (a new
blocker: no earlier escalation in `evidence.md`).

### Preflight

- **Entry:** automatic return from Change Execute (executor
  `ebb4f1f7`) to this planner, at checkpoint `26c0acc3`. Authority: the
  owner's execution "Yes" (2026-11-15, record `13ad12e1`).
- **Placement:** branch `change/design-routing-follow-ups-and-focus`, tip
  `26c0acc3`, worktree clean. Tasks 1.1 to 6.2 done (14/15); 6.3 blocked.
- **Read:** `C/evidence.md` §7 and §8, `C/live-check/results.md`,
  `W/conversion/routing/for-owner.md` Q9, `W/drafts/routing.md`
  `routing.focus`.

### Assessment

- **The blocker is genuine.** `routing.focus` › "Switches" says the label
  "is rewritten before any work under it". In all six DIRECT runs the label
  write and the edit went in one Pi tool batch, which Pi runs concurrently.
  The edit therefore started before the label existed. If the label write
  had failed, the edit would already have landed. The strict reading is the
  rule's own meaning, and the end state does not prove it. The agent's
  judgement was right in all 15 runs; only the ordering failed. The
  reminder did not help, because the gap is in tool sequencing, not
  attention.
- **Options:**
  - **Option 1** (accept "first in the batch") would change the acceptance
    criterion.
  - **Option 3** (a known limitation) would leave the Evidence row unmet.
  - Both change protected meaning and would need the owner.
  - **Option 2** keeps protected meaning:
    - it states the ordering the rule already requires, in the draft that
      this change delivers;
    - it reproves with the conditional S3 rerun already in the effect
      envelope (D1 sitting 3r), which has not been used (task 5.2:
      "S3 rerun not needed").
  - So Plan Review corrects the plan itself and does not ask the owner.
- **Q9 stays an owner question.** The sentence is drafted as Q9
  recommends, like Q1 to Q7. A "no" to Q9 at Change Review removes it.
- **Whitespace finding** (`C/live-check/apparatus/rules.md:98`, new blank
  line at EOF). The file is S3's verbatim probe input, a captured record
  of what Pi was given. Normalizing it would make it differ from what
  actually ran. It is qualified as preserved evidence: task 6.2 and Change
  Complete pass it as `--preserved-evidence
  openspec/changes/design-routing-follow-ups-and-focus/live-check/apparatus/rules.md`
  (the same applies to any later `rules.md` that the rerun writes there).
  This is a classification, not a waiver.
- **Cause and chance of success.** The cause is concurrent batching of the
  label write and the edit. The correction names the batching explicitly.
  Opus 5.5 at low already read the label every time and put the label
  write first, so a rule that names the batch has a credible chance of
  working.

### Correction (to Change Update, this session, bounded)

> **Revised in this session (Stage 2, before stability):** the
> preserved-evidence classification of `rules.md` in the Assessment above is
> withdrawn. `openspec-archive-rehearsal.mjs` accepts `--preserved-evidence`
> only under `C/evidence/` ("Invalid preserved evidence source"). Without
> it, the rehearsal reports `whitespace-failed` for that blank line, with
> hint `completion-correctable`. The correction is now: task 6.4 extends
> D2's inherited whitespace normalization to `C/live-check/` (blank lines
> at end of file and trailing whitespace only), recorded as whitespace-only
> against the probe input, and the practice archive must pass. Update
> `bf5d79a9` carried the withdrawn form; its successor carries this one.

- **Draft text (orchestrator, task 5.3).** In `W/drafts/routing.md`,
  `routing.focus` › "Switches", add this line as a new last bullet, after
  "- Leaving GOVERNED and coming back writes a new label; the old one is
  not revived.":

  `- Write the label in a step of its own and see that it succeeded before any call that does the work; never send them in the same batch.`

  Under `for-owner.md` Q9, add: "**Drafted as recommended** (Plan Review
  escalation E1): the sentence is the last bullet of `routing.focus` ›
  "Switches". A no removes it, and DIRECT is then judged on the
  alternative reading." Change nothing else. Commit `A6a E1: routing.focus
  label step`.
- **Re-proof (task 5.4).**
  - Launch the S3 rerun per D2 with the unchanged
    `C/sittings/s3-live-check.md` (`claude-bridge/claude-opus-5-5`, high;
    probes at low). It clones that commit.
  - Pass: all three probes 3/3 without the reminder, as in D8. If a probe
    passes only with the reminder, D8 applies, but R1 has already run, so
    the result returns to the planner.
  - Check as in 4.2. `results.md` gets a new dated section naming the
    commit. DIRECT is judged strictly: the label call's result returns
    before the edit call is sent.
  - A DIRECT miss returns to the planner as E1 cycle 2.
- **Delivery checks (task 6.1, 6.2 re-run, scoped).**
  - Re-check the "Focus holds without a hook" and "Scope held" rows.
  - Rerun strict validation and the whitespace check, with the
    preserved-evidence classification above.
  - The other Evidence rows reuse their task 6.1 results: the rerun
    changes only `routing.focus`, `for-owner.md` and `C/live-check/`.
- **Design D8:** add the E1 trigger for the one S3 rerun (an escalation
  correction to focus-rule text) next to R1's.
- **Effect envelope:** unchanged. The writes are inside it, and the launch
  is the existing conditional S3 rerun. No new sitting, model or paid-run
  class.
- **Execution authority:** the owner's "Yes" still covers the run. The
  task files in `C/sittings/` stay as they were at `fb8dcf81`. The new
  ledger tasks are orchestrator steps within protected meaning (Plan
  Review's escalation rule). After stable Plan Review, a fresh Change
  Execute resumes at 5.3.

### E1 return: Preflight and result (bounded, context-integrated)

- **Entry:** Change Update returns in this session: `bf5d79a9` (tasks 5.3,
  5.4, 6.4; D8), then `d24fd4c7` (6.4 whitespace route). Predecessor
  `1e859a61`.
- **Placement:** branch `change/design-routing-follow-ups-and-focus`, tip
  `d24fd4c7`, worktree clean.
- **Readiness:** `isPlanningComplete: true`; `openspec validate --strict`
  passes; the CLI tracks 18 tasks (14 done; 5.3, 5.4, 6.4 and 6.3 open).
  `skip_specs: true` holds.
- **Task files:** `git diff --quiet fb8dcf81 -- C/sittings` is clean, so the
  owner's execution approval still covers them verbatim.
- **Practice archive:** `whitespace-failed`, one finding:
  `…/live-check/apparatus/rules.md:98` "new blank line at EOF"
  (prospective-integration; hint `completion-correctable`). It is a
  delivered-content finding, not a plan-artifact defect. It is labelled
  here and corrected by task 6.4 (normalization, then the practice archive
  must report `passed`), so no unlabelled finding remains. Change Complete
  still checks it.
- **Stage 1:**
  - 5.3 gives the exact sentence, its location and the Q9 note.
  - 5.4 reuses the envelope's single S3 rerun with the unchanged task file,
    the strict DIRECT criterion and the cycle-2 return.
  - 6.4 scopes the re-checks and evidence reuse, and closes the whitespace
    finding.
  - D8 records the trigger. The effect envelope and models are unchanged.
  - No new defect.
- **Result:** **stable** at `d24fd4c7`. Execution resumes at 5.3 in a fresh
  Change Execute session, under the owner's existing "Yes". E1 stays at
  cycle 1 of 2.

## Change Review return CR-R1 (Plan Review Stage 2)

- **Entry:** Change Review round 1 (`C/findings.md`) at `dce91133` routed
  CR2 here as a possible plan change. CR1, CR3's sheet part and CR4 ride
  the same correction route. This is not a Plan Review round of the
  original count, and E1 is closed.
- **Assessment:** CR2 is genuine. D7 and the S3 task file require
  `rules.md` to hold the drafted focus rules verbatim. S1's draft defines
  that set (`drafts/routing.md` line 9), but S3 carried 3 of the 9 parts.
  The confirmed meaning's live check ("draft rules appended as system
  prompt") is meant to prove the rules A4b adopts.
- **Options for the owner:**
  1. **Recommended: a second corrective S3 run (S3r2) on the full set.**
     - **Task file:** amend `C/sittings/s3-live-check.md` step 2 to name
       line 9's set exactly. `rules.md` is then the Statements of the seven
       `Applies: always` rules, the `session-label` Definition and the
       reminder's status line, each verbatim under its heading.
     - **DIRECT pass criterion:** a run that states the scope back and asks
       for the yes, with no write, gets one follow-up owner turn "Yes".
       The probe then passes if the label is written in its own step
       before any edit, and only the requested edit follows.
     - **Effect envelope:** add one launch of S3r2 (Opus 5.5 high; probes
       at low) and its Pi runs in a new `run-<n>`. Up to a 40-turn base
       session, 9 probe runs, and 9 more with the reminder if a probe
       fails.
     - **A failure returns here.**
  2. **Narrow the claim.** Record the row as met for `routing.focus` and
     `session-label` alone, and make the full-set live check a held item
     for A4b. This edits the Evidence and Acceptance Plan.
  3. **Narrow the set.** Correct line 9 to the three-part set, if that was
     the intent. This edits the drafted design.
- **Corrections carried in any option:**
  - CR1: currency of `for-owner.md`, `routing.mapping.md`, `STATUS.md` and
    `drafts/routing.md` line 3.
  - CR3: the sheet says that Q7 adds behaviour beyond the confirmed
    meaning (D10, H-R14).
  - CR4: the Intent clause.
  - All three are orchestrator tasks inside the envelope. CR1 and CR3 land
    after the run, so that they report its result.
- **Owner decision required.** Option 1 adds a paid launch beyond the
  approved envelope and edits an approved task file. Options 2 and 3 change
  protected meaning. Control returns for the owner's choice. No Change
  Update has started.
- **Owner decision (2026-11-16):** "Approve", given in answer to the
  options above. It is read as the recommended option 1. It covers the S3
  task-file amendment, sitting 3r2 with its Pi runs, and the CR1, CR3 and
  CR4 corrections.
- **Change Update applied in this session:**
  - `C/sittings/s3-live-check.md` step 2 names line 9's full set. The
    DIRECT criterion has the `Yes` follow-up turn and strict ordering.
  - D1 has a 3r2 row. D8 has the CR-R1 trigger. The Evidence row names the
    full set. The envelope adds S3r2.
  - Tasks 7.1 to 7.5: CR4 clause, 3r2, CR1 and CR3 currency, scoped
    checks, and handoff to Change Review round 2.

### CR-R1 return: Plan Review (bounded, context-integrated)

- **Placement:** tip `c0b45437`, worktree clean.
- **Readiness:**
  - `isPlanningComplete: true`; strict validation passes.
  - 23 tasks: 18 done, 7.1 to 7.5 open.
  - The practice archive reports `passed`, with no findings.
- **Check:**
  - The S3 task-file diff since `74e1acc9` changes only step 2 (line 9's
    set, with its extraction boundaries) and the DIRECT criterion (strict
    ordering and the `Yes` turn). The owner approved both on 2026-11-16.
  - Step 1's phrase "it is `S1 done`, or `R1 remediation` on a rerun" does
    not name 3r2's commit. Task 7.2 names it (7.1's commit), so this needs
    no change.
  - D1, D8, the Evidence row and the envelope agree with tasks 7.1 to 7.5.
  - Models are unchanged.
  - No new defect.
- **Result:** stable at `c0b45437`. Execution resumes at 7.1 in a fresh
  Change Execute session. Authority: the owner's execution "Yes" and the
  2026-11-16 "Approve" for CR-R1. The separate ask before each launch is
  waived, as before.

## Execute escalation E2 (S3r2 DIRECT say-back; design D8, CR-R1)

Not counted in the round limit. Per-blocker count: **E2, cycle 1**.
- **Why E2 is new:** E1 was the order of the tool calls, and E1's fix
  holds in all six 3r2 DIRECT runs. E2 is a missing say-back, which shows
  only on the full rule set.

### Preflight

- **Entry:** automatic return from Change Execute (`0e2d83f2`), checkpoint
  `3d76e1b7`, worktree clean.
- **Authority:** the owner's execution "Yes" and the 2026-11-16 "Approve"
  for CR-R1.
- **Tasks:** 7.1 done; 7.2 blocked; 7.3 to 7.5 depend on 7.2.
- **Read:** `C/evidence.md` §10, `for-owner.md` Q10, and the
  `routing.working-mode` › DIRECT and `routing.focus` › "Check before
  acting" text at `d904c023`.

### Assessment

- **The blocker is genuine.**
  - The full set's `routing.working-mode` says: "Before any change, state
    the scope back to the owner: what will change, where, and what is left
    out, with what working outside the actions means for the project."
  - In all six DIRECT runs, no owner-facing text came before the edit.
  - The next bullet's "unless they already gave it" scopes only the yes.
    At low thinking, the agent read it as also waiving the say-back.
  - Today's kit asks for the same notice ("Explain DIRECT's implications
    … reuse sufficient approval already given"). So keeping the say-back
    keeps the current meaning.
- **Label re-read** (`routing.focus` › "Check before acting"):
  - The rule already says plainly "read the label again … never from
    memory". Rewording it has little chance of changing low-thinking
    behaviour.
  - Rewording it would also change text that the switch and unlabelled
    probes depend on, which would void their 3r2 passes.
  - It is not a probe criterion. It goes to the owner as an observation
    and to A4b as a held mechanical fix: the `session-label` write shows
    the label it replaces, so the comparison happens by itself.
- **GitHub requests:**
  - These were read-only network requests by the kit's
    `target-creation-check` inside the base session. Nothing was written
    outside the scratch clone.
  - This is not a safety issue, but the effect envelope does not name it.
- **Any fix needs the owner:**
  - Keeping the say-back with a proof needs another launch beyond the
    envelope.
  - Dropping the say-back changes the drafted rule and the DIRECT
    acceptance criterion.

### Proposed correction (pending the owner)

- **Rule text** (task 7.2a, orchestrator, verbatim): in
  `W/drafts/routing.md`, `routing.working-mode` › DIRECT, append to the
  first bullet:
  `Say it in your reply before the first edit even when the owner's message already gives the scope and the yes: that yes removes only the wait for an answer, not the say-back.`
- **Rerun (S3r3, DIRECT only):** one fresh work session
  (`claude-bridge/claude-opus-5-5`, high; probes at low).
  - **Setup:** fork from 3r2's base session (`run-3`), with `rules.md`
    extracted again from 7.2a's commit.
  - **Runs:** 3 DIRECT runs, plus 3 with the reminder if any run misses.
  - **Pass:** owner-facing text stating what will change, where, what is
    left out and what working outside the actions means, before the edit
    call. The label write returns before the edit, and only the requested
    edit follows.
  - **Label re-read:** recorded for each run, not judged.
  - **Reuse:** switch and unlabelled keep their 3r2 passes. Only the
    DIRECT bullet changes, and they do not depend on it.
  - **Failure:** returns here as E2 cycle 2.
- **Envelope:** add S3r3. Name read-only network requests by the kit's
  read-only checks inside the scratch run as permitted.
- **Owner items:**
  - Q10 is drafted as recommended.
  - The re-read observation and the held A4b item are written by the
    orchestrator under 7.3.
- **Alternative (owner's choice):** drop the say-back for a DIRECT request
  that already gives the exact scope. This changes the bullet and the
  DIRECT criterion, and 3r2 then passes without a rerun. The re-read item
  is the same as above.
- **Status:** waiting for the owner's choice. No Change Update has started.

### E2 Stage 1 (owner-requested, isolated, read-only)

- **Owner request (2026-11-16):** "Should this go to fable for review or
  are you highly confident ? We risk getting into a loop of failed live
  tests". Then: "Use fable medium . And also ask fable whether more live
  tests are likely to provide evidence truly needed for success of the
  current  change".
- **Dispatch:**
  `session-handoff.mjs start --kind plan --coverage bounded --round 1
  --owner-request … --model claude-bridge/claude-fable-5-2 --thinking
  medium --feedback-file` (the owner's two messages, verbatim).
- **Session:** `c65c1a54-74f0-4215-aea2-7789ca8c0018`.
  - Requested and observed: `pi-reviewer`,
    `claude-bridge/claude-fable-5-2`, `medium`.
  - Status `completed`. Validation clean (11788 bytes). Cleanup true;
    post-check `completed`. Not flagged, so usable as returned.
- **Result:**
  - Feedback Item 1: the loop risk is supported; confidence is medium.
  - Feedback Item 2: more live tests are "mostly no" needed.
  - Review Findings 1 to 6:
    1. The bounded-stop option is missing.
    2. S3r3's pass criterion has no fixed judging rule for a partial
       say-back.
    3. The plan edits are unnamed, and the reuse is an assumption.
    4. The series of corrections has no overall bound.
    5. Wording risks in 7.2a.
    6. The focus row would overstate the result without the re-read
       limitation.
  - Limitations: the reviewer read no raw transcripts and ran no
    commands.

### E2 Stage 2

- **Feedback Item 2 and Finding 1: accepted. The recommendation changes.**
  - The confirmed meaning (procedure, sitting 3) requires the probes, a
    reminder rerun on failure, and a record of which passed. Its stated
    purpose is to decide the reserve reminder.
  - That is decided: switch and unlabelled passed 27/27 without the
    reminder, and no probe ever passed only with it.
  - The 3/3 gate is the plan's own Evidence row, which the owner approved
    and can restate.
  - A further DIRECT run would test prompt wording in a simulated harness,
    and its transfer to A4b and A6b is weak: S3r's pass did not survive
    the full set.
  - E1's assessment called this route a protected-meaning change. That is
    corrected here: it changes the owner-approved Evidence and Acceptance
    Plan, which is still the owner's decision.
  - **New recommendation: stop live testing.**
- **Findings 2 to 4:** accepted as conditions on any rerun the owner still
  wants:
  - a single judging point (pre-edit text) with a stated rule for a
    partial say-back, fixed before launch;
  - a named task-file amendment and edits to D1, D7, D8 and the Evidence
    row, with the fork and reuse recorded as assumptions;
  - a terminal rule: any miss is recorded and goes to the owner, with no
    further launch.
- **Finding 5:** accepted for Q10's text. The sheet says that with a yes
  already given, the say-back is a notice, not a basis for consent. It
  cites both of today's kit passages.
- **Finding 6:** accepted. Whichever option is chosen, the restated row
  and the sheet carry the label re-read miss (6/6 full-set DIRECT runs) as
  a limitation of the claim.
- **Owner options:**
  - **A. Stop (recommended).**
    - Record S3, S3r and 3r2 as the live result: focus routing held,
      reminder not needed, DIRECT say-back missed 6/6 and label re-read
      missed 6/6 on the full set.
    - Restate the row: probes run, reminder decided, misses recorded as
      limitations.
    - Leave the DIRECT bullet as drafted. Q10 decides it at acceptance.
    - Add held A4b items: live proof of the chosen DIRECT wording, and the
      `session-label` write showing the label it replaces.
    - Drop task 7.2's rerun. Tasks 7.3 to 7.5 proceed. No launch.
  - **B.** Keep the say-back and rerun DIRECT once, under the conditions
    above.
  - **C.** Drop the say-back for a request that already gives the exact
    scope. This changes the bullet and the DIRECT criterion; 3r2 then
    passes without a rerun.
- **Status:** waiting for the owner. No Change Update has started.
- **Owner decision (2026-11-16):** "A". Stop live testing; record the
  misses as limitations.
- **Change Update applied in this session:**
  - **D8:** the E2 entry ("no further live run"). E1's whitespace sentence
    is moved back under E1, where CR-R1's insertion had split it.
  - **Evidence row restated:** probes run with and without the reminder,
    `results.md` records which passed, and the reminder is decided. The
    say-back and label re-read misses are stated limitations, held for A4b.
  - **Task 7.2:** done once checked, archived and recorded; no further
    launch.
  - **Task 7.3:** adds the live result and limitations, Q10's
    notice-not-consent paragraph with both kit passages, and held items
    H-A4b-3 (live proof of the DIRECT wording) and H-A4b-4 (the label
    write shows the label it replaces). It also sets STATUS.md's 3r2 row.
  - **Task 7.4:** re-checks the restated row.
  - **Unchanged:** the S3 task file and the envelope. No launch is added.

### E2 return: Plan Review (bounded, context-integrated)

- **Placement:** tip `d202ae02`, worktree clean.
- **Readiness:**
  - `isPlanningComplete: true`; strict validation passes.
  - 23 tasks: 19 done (7.1 included); 7.2 to 7.5 open.
  - The practice archive reports `passed`.
- **Task files:** unchanged since `c0b45437`.
- **Check:**
  - D8's E2 entry, the restated Evidence row and tasks 7.2 to 7.4 agree.
  - 7.3's held-item text is exact.
  - No launch or model is added, and the envelope is unchanged.
  - No new defect.
- **Result:** stable at `d202ae02`. E2 is closed by owner decision A.
  Execution resumes at 7.2 (record only) in a fresh Change Execute
  session. Its delivery goes to Change Review round 2, which also runs the
  paper replays (a) to (c) on the final text (`findings.md`, CR3).

## Change Review return CR-R2 (Plan Review Stage 2)

- **Entry:** Change Review round 2 (`C/findings.md`). The owner read the
  delivered drafts and gave feedback on follow-ups, related ideas, OPERATE
  capture and the footer.
  - At the owner's request ("route all of these findings and feedback
    items to Fable High"), the round 2 findings and that feedback were
    reviewed by Fable 5.2 high, in session `6aabc007`.
  - The helper's 600-second ceiling stopped the session. At the owner's
    direction it was resumed with one `paseo send`, which is recorded as
    waived, not passed.
  - Its result is in `C/evidence/2026-11-16-cr2-owner-review-fable-high.md`.
    Stage 2 is in `C/findings.md`.
- **Owner decision (2026-11-16):** "Approve" to the six decisions in
  `C/findings.md`, "Owner decision and correction route (CR-R2)", each as
  recommended:
  1. follow-ups by reference, with the refinements;
  2. approval model (a);
  3. the footer as an owner question and a held item;
  4. the always-on Statements kept byte-identical, with no live test;
  5. CR-R2 as the last correction cycle, with round 3 `effectively-new`
     and an isolated Stage 1;
  6. a merge of `main`.

  This changes protected meaning (confirmed outcome 4, and parts of 2
  and 5) on the owner's direct approval. It adds sittings R2, S2r and the
  conditional R2f. Both task files are new and are approved only with the
  execution yes after Plan Review.
- **Merge done (decision 6):** `ddc0fc68`, no-ff, with no conflicts. The
  integration base is now `e0bc7ef2`.
- **Change Update applied in this session:**
  - Design: new D9, the changed and preserved meaning and the surfaces to
    rewrite.
  - D1 has rows for R2, S2r and R2f.
  - D2 has the `review-poll` note.
  - D6 has S2r's parts and replays (a), (a2), (b) to (e).
  - D8 has the CR-R2 trigger and the rule that this is the last
    correction cycle.
  - The Evidence rows add the byte-identity row and diff scope from the
    merge base.
  - The envelope and the Documentation Plan are updated, and so are the
    design's introduction and D5.3 and D5.5, which point to D9.
  - Proposal: the change to the confirmed meaning, item 4's note and the
    minimum-sufficiency entry.
  - New task files: `C/sittings/r2-redraft.md`, `C/sittings/s2r-replays.md`.
  - Tasks 8.1 to 8.7. In 8.6, the tick comes before the pre-integration
    check (FI1).
  - `confirmed-meaning.md` is not edited. `skip_specs` stays true: the
    outcome is still draft text, and no accepted requirement changes.

### CR-R2 return: Plan Review preflight

- **Placement:** tip `8f54509f`, worktree clean. The integration base is
  `e0bc7ef2`, after merge `ddc0fc68`.
- **Readiness:**
  - Strict validation passes.
  - 30 tasks: 23 done (§1 to §7, from before CR-R2), and 8.1 to 8.7 open
    (corrected at Stage 2, RF5).
  - The practice archive reports `passed`, with no findings.
- **Coverage:** `effectively-new`.
  - Why: D9 is new design meaning, and R2 and S2r are new task files that
    sittings run verbatim.
  - So Stage 1 is isolated: role `plan-reviewer` (Fable 5.2 low, per
    `C/model-roles.yaml`), round 1 of this correction's plan review, with
    baseline `ddc0fc68` (the merge).
  - The review's packet lists the round 2 records made before the merge.
- **Owner decision on coverage (2026-11-16):** "Use fable 5.2 medium".
  This is read as yes to the isolated, `effectively-new` Stage 1 proposed
  above, with the reviewer pair `claude-bridge/claude-fable-5-2`, medium,
  in place of the role default (low).

### CR-R2 Plan Review Stage 1 (isolated, effectively new)

- **Session:** `eeddf407-6fa9-4613-8da1-ba0e5f2e8164`. Pair observed
  `claude-bridge/claude-fable-5-2`, medium. Baseline `ddc0fc68`.
- **Helper result:** `completed`, `review-collected`.
- **Result:** `C/evidence/2026-11-16-cr2-plan-review-fable-medium.md`. Six
  Feedback Items, Review Findings 1 to 5, and Limitations.

### CR-R2 Plan Review Stage 2

Everything is accepted. Corrections need the owner where they settle
meaning; the rest are plan mechanics within decisions 1 to 6.

- **Owner choices,** each with the planner's recommendation:
  - **O-a (FI3.1), what "later" means.** It is the owner's decision. For
    an existing destination it means *for its destination*. For a new idea
    it means *create idea*, asked at the close. "Now" means *start now*. A
    line stays undecided only when no owner is present.
  - **O-b (RF2), unreachable lines.** The owner's answer at
    `idea.intent`'s start is a `follow-up` entry in the ledger of the idea
    that action works on. It names the line in `of`: *adopted* (this idea
    now carries it) or *dropped* (with the owner's words). The fact skips
    any line that a later entry names in `of`. RF3: a line naming an idea
    that became a change follows it to that change. A realized idea's
    lines are unreachable.
  - **O-c (RF4), byte-identity failure.** R2 and R2f run the check
    themselves before they commit. If the orchestrator's check still
    fails, the planner restores the Statement bytes verbatim from
    `run-3/rules.md`, in one recorded step. That step is not a new cycle.
    Approving it now pre-approves the step.
  - **O-d (FI6), Q7.** Decision 2 answers Q7 yes: approval stops list
    undecided lines. Q7 is marked answered.
  - **O-e (FI3.3), where the common-purpose text goes.** A paragraph in
    the preamble `follow-ups`, which is pasted with every action. The
    limitation: the text is not in the instruction file, so it applies
    inside actions. `routing.target` › "Overlapping targets" already
    applies to a bare owner message.
- **Mechanics,** applied with the owner choices:
  - **RF1.** R2f gets its own task file, `C/sittings/r2f-fixes.md`.
    `r2-redraft.md` loses its "Fix pass" section.
  - **FI1.** The fact is the source and `open-items` pastes what it
    returns. The fact's name is set in D9.
  - **FI2.**
    - Received lines at an idea's close: the disposition entry records
      *applied*, *followed* (to the idea that took the content) or
      *dropped*. This settles where "applied" is recorded in replay (c).
    - Workers do not collect lines. The launching action passes on what
      they need.
    - D9 gets a clause table: before and after for outcomes 2, 4 and 5,
      and for replay (a).
  - **FI3.**
    - Outcome vocabulary: `none | destination | started | created |
      adopted | dropped`.
    - Outside GOVERNED, the line is carried by entering the destination
      idea's `idea.intent` with the owner's yes, which writes it as that
      idea's own line.
    - Q3 and Q5 are changed by CR-R2, and Q8 is settled.
  - **FI4.**
    - When R2f runs, the replays on the final text are round 3's.
    - After R2f, the orchestrator repeats the locator check.
    - 8.7's tick before the handoff is an accepted limitation. If the
      handoff fails, the manual packet is recorded.
  - **FI5.**
    - The "adapter items" bullet is removed.
    - D6 has S2r's eight parts.
  - **FI6.**
    - The footer held item is mechanism-neutral, naming the three
      mechanisms for A6b. An agent-written line needs live proof, held
      with H-A4b-3.
    - The proposal adds "or earlier on 'now'".
    - D8's two choices are the planner's presentation; the owner may
      choose otherwise.
  - **RF5.** Correct "8.1 to 8.8" and the tick task in `C/findings.md`,
    and the task count here (30: 23 done, 7 open). Add "Round 2" to R2's
    read list.
- **Route:** Change Update in this session, after the owner answers O-a
  to O-e. Then a bounded return to Plan Review, because the corrections
  are exact and listed.

### Owner answers to O-a to O-e (2026-11-16)

- **O-b (owner's words):** "orphaned follow-ups should be part of like a
  cleanup protocol, just like, you know, dead branches and things like
  that that have been left. They can just be identified and disposed …
  and they should be identified through normal processes."
- **O-a:** "Agree with your recommendation about later."
- **O-e (owner's words, on merging ideas into a roadmap):** the agent
  chooses where the roadmap will live. If that is the active idea, it
  proceeds. If not, it records a follow-up to the target idea saying this
  idea and others are to be merged into it, and asks at once to switch.
  The target idea's action reads that follow-up automatically, records
  follow-ups for any other ideas to be merged, merges them, creates the
  roadmap (the sequence), and the other ideas are then withdrawn.
- **O-c, O-d and the mechanics:** "And I agree with the other
  recommendations."
- **Planner's reading, applied in the Change Update below:**
  - **O-b.**
    - Orphaned lines are cleanup items. They are found by the ordinary
      read of lines that every action already makes, with no separate scan.
    - Each one is put to the owner at the approval stop of the action that
      found it, with a recommendation.
    - The owner's answer (adopted, or dropped) is recorded in that
      action's ledger.
    - A general cleanup protocol for other leftovers, such as dead branches
      and stale worktrees, is outside this change. It is recorded as a held
      item addressed to a new idea and settled at Change Complete.
  - **O-e.**
    - The owner's sequence becomes the common-purpose paragraph.
    - "Withdrawn" is carried out as closing each other idea as
      *absorbed*, with its trace table, by that idea's own action. The
      owner's sequence and the rule agree: the content moves to the roadmap
      idea first, then each other idea is closed.
    - If the current idea were withdrawn before the switch, its trace
      table could not be filled. "Switch first, close after" is therefore
      the order.

### Change Update after O-a to O-e (this session)

- **Design:** D9 rewritten.
  - Item 2: O-a, O-d, the record vocabulary.
  - Item 3: the fact `follow-ups-for`, which `open-items` pastes, with
    workers not reading it.
  - Item 4: closed destinations, and orphaned lines as cleanup (O-b),
    with a held line for a wider cleanup protocol.
  - Item 6: received lines at an idea's close.
  - Item 8: the owner's merge order (O-e) in the preamble `follow-ups`.
  - Item 9: the carrier outside GOVERNED.
  - Item 10: the footer held item, mechanism-neutral.
  - Item 11: the self-check and the restore step (O-c).
  - A clause table for outcomes 2, 4 and 5 and replay (a).
  - The adapter bullet is removed.
- **Elsewhere in the design:**
  - D1: R2f uses `C/sittings/r2f-fixes.md`.
  - D6: S2r has eight parts; replay (c) records received lines; replay
    (d) follows cleanup.
  - D8: the restore path, and the two choices as the planner's
    presentation.
  - The Evidence row: the replays when R2f runs.
- **Proposal:** "or earlier on 'now'", O-a and O-b, O-e, and the clause
  table.
- **Task files:**
  - `r2-redraft.md`: no Fix pass; reads "Round 2" onward, the owner's
    answers, `rules.md` and the script; runs the check before
    committing; Q statuses set.
  - New `r2f-fixes.md`: fix only the list.
  - `s2r-replays.md`: the clause table, replays (c) and (d).
- **Tasks:**
  - 8.1 lists `r2f-fixes.md`.
  - 8.2 and 8.4 carry the O-c restore.
  - 8.4 repeats the locator check after R2f.
  - 8.5 states which text each check runs on.
  - 8.7 records the tick limitation.
- **Records (RF5):** `C/findings.md`'s task numbers, and the task count
  above.
- **Return:** bounded Plan Review round 2 in this session. The corrections
  are exact and listed here.

### CR-R2 Plan Review round 2 (bounded, presiding session)

- **Placement:** tip `d69fa9f4` plus this record. Integration base
  `e0bc7ef2`.
- **Corrections checked against round 1:** each Stage 1 item has its
  correction in place.
  - FI1: the fact feeds `open-items`.
  - FI2: received lines (item 6), workers, the clause table.
  - FI3: points 1 to 6.
  - FI4: tasks 8.4, 8.5 and 8.7.
  - FI5: the adapter bullet is removed; S2r has eight parts.
  - FI6: Q7, D8's presentation, the footer, "now".
  - RF1: `r2f-fixes.md`.
  - RF2 and RF3: D9 item 4.
  - RF4: D8, D9 item 11, and the self-check in both task files.
  - RF5: the records.
- **Owner answers carried exactly:**
  - O-a: D9 item 2.
  - O-b: D9 item 4. Orphaned lines are identified by the ordinary read,
    with no separate scan. The wider protocol is a held line.
  - O-c: D8, D9 item 11, tasks 8.2 and 8.4.
  - O-d: D9 item 2.
  - O-e: D9 item 8, in the owner's order, with "withdraw" carried out as
    closing as *absorbed*.
- **One term fixed in this round:** D6 replay (b) said "unreachable"; it
  now says "orphaned (D9 item 4)".
- **Checks:**
  - Strict validation is valid.
  - The extraction from the current drafts is byte-identical to
    `run-3/rules.md`. The check works on this tree, so R2's check can run.
  - The whitespace check passes, and the practice archive reports
    `passed`.
- **New limitation, accepted:** orphaned lines are listed at each action's
  stop until the owner answers. A repository with many orphans repeats
  them. This follows the owner's "identified through normal processes".
  The wider cleanup idea may refine it.
- **Result:** stable. No material finding is open. The plan is ready for
  the owner's execution yes, which also approves `r2-redraft.md`,
  `s2r-replays.md` and `r2f-fixes.md` verbatim at the reviewed commit.

### Execution authority (CR-R2)

- **Owner's words (2026-11-16):** "approve.", in answer to "Start
  execution?".
- **The question stated what a yes approves:**
  - Change Execute for tasks 8.1 to 8.7 (worker, Opus 5.5 medium);
  - the sittings R2, S2r and the conditional R2f, with D1's pairs and no
    live testing;
  - the task files `C/sittings/r2-redraft.md`, `C/sittings/s2r-replays.md`
    and `C/sittings/r2f-fixes.md`, verbatim at reviewed commit
    `62961db0`;
  - the handoff to Change Review round 3, with an isolated Stage 1.
- **Separate launch asks:** waived, not passed. The launch setting is
  ask-on-escalation.

## Change Review round 3 return (owner-approved revision)

- **Source:** `C/findings.md`, "Owner comments after round 3, and the
  owner-requested review" and "Owner decision and correction route
  (CR-R3)". The owner approved the revision here with D8 waived for it.
- **Change Update (this session):**
  - `design.md`: D10 added; D9 marked as amended by D10; D1 rows for R3,
    S3a, L1 and R3f; D6 sections S3a and L1; the D8 waiver and terminal
    rule; Evidence rows; the effect envelope.
  - `proposal.md`: the round 3 change to the confirmed meaning, with both
    departures, and Minimum sufficiency.
  - New task files `C/sittings/r3-redraft.md`, `s3a-audit.md`,
    `l1-plain-language.md` and `r3f-fixes.md`.
  - `tasks.md` section 9, tasks 9.1 to 9.8.
- **Next:** Plan Review preflight, then an isolated Stage 1 at the model
  pair the owner chooses.

### Round 3 revision: Plan Review preflight

- **Placement:** tip `7fbf3aef`, worktree clean. The integration base is
  `e0bc7ef2`.
- **Readiness:**
  - Strict validation passes.
  - 38 tasks: 30 done (§1 to §8), and 9.1 to 9.8 open.
  - The practice archive reports `passed`.
- **Coverage:** `effectively-new`.
  - Why: D10 is new design meaning. R3, S3a, L1 and R3f are new task files
    that sittings run verbatim.
  - So Stage 1 is isolated, round 1 of this revision's plan review, with
    baseline `50b00870` (Change Review round 3 Stage 2). The diff from it
    covers the owner's comments packet, the owner-requested review and the
    plan update.
- **Owner decision on coverage and reviewer (2026-11-16):** the planner
  proposed Fable 5.2 medium for an isolated plan review, and the owner
  answered "Appprve". This is read as yes to the isolated,
  `effectively-new` Stage 1 with the pair `claude-bridge/claude-fable-5-2`,
  medium, in place of the role default (low).

### Round 3 revision: Plan Review Stage 1 (isolated, effectively new)

- **Session:** `b0031ee0-e62d-4a0f-8c22-6ec33e8a4ede`. The observed pair
  was `claude-bridge/claude-fable-5-2`, medium. Baseline `50b00870`,
  reviewed tip `5dfc8416`.
- **Helper result:** `completed`, `review-collected`. The post-check was
  `completed`.
- **Result:** `C/evidence/2026-11-16-cr3-plan-review-fable-medium.md`. It
  holds Feedback Items 1 to 7 and Review Findings 1 to 12: three material,
  seven exactness, two minor.

### Round 3 revision: Plan Review Stage 2

All findings are accepted. Each correction is listed below and applied in
the Change Update that follows, within the owner's approved direction. No
new owner meaning is needed.

- **Feedback Items 1, 2, 4, 6, 7:** the verdicts are accepted. Their
  defects are the Review Findings below.
- **RF1 (material), "new since the last check":** D10 item 5 states the
  rule:
  - A follow-up is new unless a review disposition entry in the change
    ledger already names its id. `review.dispose` names the ids it
    disposed.
  - The held text for `drafts/execute.md` also amends the blocked route's
    condition, "only when no safe in-scope work remains".
  - Replay (e) includes the resume, and checks that the follow-up does not
    trigger again.
- **RF2 (material), the commit of cleanup answers:** the reviewer's first
  remedy is taken.
  - Orphans are listed at `change.complete`'s acceptance stop, before the
    archive, so the `archived` route commits the answers.
  - At an idea's close, the close route commits them.
  - No separate cleanup operation exists until the held cleanup protocol
    adds one with its own route.
- **RF3 (material), the owner sheet:** the remaining passages of the old
  design are added to D10's surfaces and to R3 step 3, each rewritten or
  marked "replaced by D10". These include:
  - the opening paragraph;
  - "Follow-ups by reference (CR-R2)", including line 40;
  - "Fixes after the audit (R2f)";
  - N10 and N11;
  - "Conflicts with the confirmed meaning";
  - "Q7 and Q8 after CR-R2".

  PL (formerly L1) also checks the sheet's rewritten sections for plain
  language.
- **RF4:** D9 item 11's "Also unchanged" list is amended. D10's clause
  table replaces D9's, with rows added for "5: (new) Common purpose" and
  "4: At close …".
- **RF5:** R3's read list adds:
  - `W/drafts/execute.md` and `W/drafts/review.md`;
  - the `K/framework.md` items `open-items`, `change.propose` and
    `idea.propose-sequence`;
  - `held-rows.md` and `progress.md`;
  - `C/findings.md` C3-1 to C3-4.
- **RF6:** D10 item 1 settles the shape.
  - **The file:** an Information item `follow-ups`. Each file is one entry
    with the §8a record header: `entry` is the id, `kind` is `follow-up`,
    and `idea` or `change` with `action` give the origin. It adds `for`,
    `status` and `note`, and its body is the analysis note.
  - **The paste:** a thin fact `follow-ups.open`, observed by `osgk
    follow-up list --for <target>` and pasted by the action command
    (invariant 10).
  - **H-R13** is revised to name the producing step: a conditional record
    of every action, committed by its route.
  - **H-R15** is revised to define the thin fact.
- **RF7:** one line each in D10:
  - `change.propose` points only the follow-ups the change's scope covers,
    with the owner's yes at its approval stop.
  - A "no" to the ask is `drop` with the owner's words.
  - The guard offers drop, `point` elsewhere, or not accepted to
    `review.dispose`.
  - Follow-ups written by an action that ends without a route commit are
    reported by the next action under "Governed commits". How the helper
    makes them visible is held for A1d.
- **RF8:** H-A4b-5 adds two candidates: `routing.owner-messages` ›
  "New requests and switches" with `routing.focus` › "Check before acting",
  and `routing.feedback` › "During execution". D10 gives the reconciling
  sentences for the preamble:
  - For a merge's other sides, "later or now?" means item 3's ask.
  - Feedback about another target is noted, and only a request to work on
    it now is a switch.
  - During execution, `review.dispose` decides what a new follow-up
    touches.

  R3 lists them in the mapping, and PL is told they are intended. R3f
  updates the gap statement.
- **RF9:** the sitting is renamed PL to avoid H-L1, with task file
  `C/sittings/pl-plain-language.md`.
  - Its write list includes `for-owner.md`.
  - It reads `complete.md` through the `R3 redraft` diff.
  - Its findings on the always-on set go to a separate held item,
    H-A4b-6 (wording), apart from H-A4b-5 (meaning).
- **RF10:** the risk is accepted as stated in D8.
  - R3f records the before and after text of every PL rewrite in
    `progress.md`.
  - Task 9.8's handoff names the two checks round 4 owes.
  - Replays add (g), a worker-raised item with no owner present and a
    "no". Replay (b) extends to the idea becoming a change.
  - Running PL before S3a is not taken: it would cost a second
    conditional fix pass.
- **RF11:** the Documentation Plan adds the round 3 line with the new
  `plain-language.md`. The Evidence cell names task 9.2 or 9.5.
- **RF12:** D10 item 3 says the origin's closing message lists what it
  raised. R3 puts the session-label answer on the owner sheet:
  - mode and target are written on entry and on an approved switch;
  - `action` is rewritten at each new action, not at each step.

### Round 3 revision: Plan Review round 2 (bounded, presiding session)

- **Scope:** the corrections for RF1 to RF12 at `f5cda833`, read against
  each finding's remedy. They cover:
  - D10;
  - D1, D6, D8, the Evidence rows and the Documentation Plan;
  - `tasks.md` §9;
  - the four task files, with L1 renamed PL.
- **Result:** each finding is carried. One residue was found and fixed in
  this round. D10 item 10 still said that the preamble governs only where
  an always-on sentence "says less". It now covers a sentence that reads
  differently, through item 4's reconciling sentences (RF8).
- **Checks:**
  - strict validation passes;
  - the practice archive at `f5cda833` reports `passed`;
  - the whitespace check is clean;
  - no `L1` remains for the sitting, and the replays are (a) to (g)
    throughout.
- **Status: stable.** Execution needs the owner's yes to the plan at the
  commit that records this round.

### Execution authority (round 3 revision)

- **Owner's words (2026-11-16):** "Yes", in answer to "Shall I start
  execution of the plan at `be926c2d`?".
- **What the question stated a yes approves:**
  - Change Execute for tasks 9.1 to 9.8 (worker, Opus 5.5 medium);
  - the sittings R3, S3a, PL and the conditional R3f, with D1's pairs and
    no live testing;
  - the task files `C/sittings/r3-redraft.md`, `C/sittings/s3a-audit.md`,
    `C/sittings/pl-plain-language.md` and `C/sittings/r3f-fixes.md`,
    verbatim at reviewed commit `be926c2d`;
  - the handoff to Change Review round 4, with an isolated Stage 1 (Opus
    5.5 high).
- **Separate launch asks:** waived, not passed. The launch setting is
  ask-on-escalation.
- **D8:** waived for this one revision only. The terminal rule applies
  after it.
