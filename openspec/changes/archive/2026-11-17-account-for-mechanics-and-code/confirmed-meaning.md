# Confirmed protected planning meaning: account-for-mechanics-and-code

- **Owner confirmation:** "Please go ahead and approve", 2026-11-17, in the
  planner session on `main` (Paseo agent
  `1c05d490-949f-4c0a-ae1e-aef8b6100815`, Pi session
  `01a1e7b1-a4a4-74a0-ba6e-73ea1574096c`). It answered the message below,
  which that session presented. The message is this change's protected
  planning meaning. The owner's whole reply, which also adds a direction, is
  quoted after the message.
- **Roadmap:** `action-framework-conversion`, item A1d, as published at
  `main@9c653ade` (review stable, 2026-11-17).
- **Base:** `main@9c653ade`.
- **Repository publication policy:** balanced (`AGENTS.md`).
- **What the approval authorizes:** the planning writes, the effect envelope
  in the design, and Change Execute of the plan once Plan Review returns it
  stable. The owner did not say "plan only".

Everything between the two marker comments is the presented message, word
for word, with its closing footer. Nothing in it is edited. The proposal's
"Facts refined at planning" section records where a figure in it is counted
more exactly, and how the owner's added direction shapes the sittings. The
words below stay as the owner saw them.

<!-- BEGIN CONFIRMED MESSAGE (verbatim) -->

# A1d planning: what I propose, for your approval

Nothing is written yet. I checked placement (`main` at `9c653ade`, clean apart from the untracked `dist/`), set the governed frame, and read the roadmap item, its review record, the earlier session, the design text, the drafts, the kit code and the tests.

## The problem

The conversion read the kit's standards, skills and specs, but hardly its code or tests. Three things could be lost at cutover without anyone noticing:

- **Mechanical steps with no named helper.** The drafts for review, execute, complete, routing and sessions were never checked against the helper list in `rule-mechanics.md`, which is unchanged since 2026-10-28.
- **Behaviour that lives only in code.** The Pi extension has 12 failure codes, five recovery classes and several hooks. `.openspec-kit/lib/` and `bin/` hold about 7,900 lines of rules. Most of this appears nowhere in the design.
- **Facts the agent would have to remember.** `framework.md` defines eight facts, each with an observer. Nobody has checked whether the draft steps read everything they need through a defined fact.

## Proposed outcome

One inventory in the conversion workspace, read at `main@9c653ade`, with four parts as the roadmap item says:

1. **Steps to helpers.** Every fixed-procedure step in the thirteen actions and the A6a and A6b designs is named to an existing command, a fact and its helper, an existing H item, or a new H item. This includes `osgk follow-up` (H-A1d-1).
2. **Code to design.** Every guard, hook, failure code with its recovery class, and code-only rule gets a home: a rule, a helper, a runtime guard, or a drop you approve.
   - Each part of the Pi extension is classed as dropped, moved into an `osgk` command, or kept in the Pi adapter.
   - Each Paseo-dependent part is classed as retired or moved into the Paseo adapter.
3. **Tests to drafts.** Each of the 66 test files is matched to the draft rule or helper it covers, recorded as a gap, or recorded as retired with the code it tests.
4. **Facts and observations.** Every fact a step needs is listed with what it is, where it comes from and when it is read, and is given an observer. Every helper that reads project, Git, OpenSpec or session state is matched to the facts it can supply.

Rewrites of steps, new observe steps, new fact definitions and new H items are drafted as held items for A4b. Gaps that belong to the session design are listed for it.

## Decisions I need from you

1. **One change, not two.** The roadmap allows a split into facts and steps first, then code and tests. I recommend against it:
   - Giving a fact its observer means reading the code, so the "facts" half would either read the code anyway or stay half finished.
   - The roadmap's proof needs helpers, failure codes and facts together, so a first half could not be proved honestly.
   - The size is handled by separate sittings instead, each a fresh session working from files.
   - If the raw inventories turn out too large to join in one change, the executor stops and I bring you a split through a roadmap update.
2. **Code scope includes `.openspec-kit/bin/` and the `osgk` launcher.** The roadmap names the Pi extension and `.openspec-kit/lib/`. Several commands keep their rules in `bin/`, such as `openspec-preflight` and `openspec-archive-rehearsal`. I recommend including them. The v2 code under `openspec-kit2/bin/` stays out.
3. **Sittings and models, following your guidance.** I ask for up to seven work sessions: the six below and one spare fix sitting.

   | Sitting | Work | Model |
   |---|---|---|
   | S1 | Design side: every step and every fact needed, from `framework.md` and the five drafts | Opus 5.5 high |
   | S2 | Code side: extension, `lib/`, `bin/`; guards, hooks, failure codes, Paseo dependence, and what each helper reads | Opus 5.5 high |
   | S3 | Tests: the 66 files | Opus 5.5 high |
   | S4 | Join: observers, H items, classes, gaps, held drafts for A4b, and a one-page owner sheet | Opus 5.5 high |
   | S5 | Independent audit in a fresh session, changing nothing: sample rows against sources, completeness counts, and the replay proof | Opus 5.5 high |
   | F1 | Apply your answers and the audit's findings | Opus 5.5 high |

   - I stay the planner on Fable 5.2 medium for the recommendations on the owner sheet and Stage 2 of both reviews.
   - Stage 1 of both reviews runs on Opus 5.5 high.
   - The executor only orchestrates, on Opus 5.5 medium.
   - `model-roles.yaml` is not changed.
4. **Execution starts automatically once Plan Review returns the plan stable.** This is the kit's default. Say "plan only" to withhold it.

## One stop for you during execution

After the audit you get the owner sheet: the drops proposed for approval, the gaps returned to the session design, and any conflict, each with a recommendation. F1 applies your answers.

## Boundaries

- It names and drafts only. No helper or guard is built.
- Nothing under `openspec-kit2/` changes, and no kit code, test, standard, skill or spec changes.
- No roadmap file is written by this change.
- No accepted spec changes, so the change carries `skip_specs: true`.
- The drafts are not edited in place. Their rewrites are held for A4b.
- Tests are matched per file, not per test. A file that covers several behaviours gets one row per behaviour.
- The generated docs are covered through the command that generates them, not line by line.
- None of the ten improvement packets is used or changed.
- `change/report-only-ci` adds only its own plan files, so there is no overlap.

## How it is proved

- **Completeness counts**, by a small script kept in the change folder. Every step id, every exported function, hook and failure code, every test file and every fact appears in the inventory with a destination.
- **The audit's sample** of rows against their sources.
- **The roadmap's replay.** `draft-execute-workflow`'s Change Complete run is replayed against the drafted `change.complete`. Its session file is still on this host, and it is read without copying its content. The replay checks that:
  - every step done by hand maps to a helper or H item;
  - both failure codes that run hit map to a home in the design;
  - every fact it used maps to a defined fact and observer.
- **The front end:** `check-server` reports 0 problems.
- **Human Acceptance:** your read of the owner sheet.

## What your approval covers

- **Planning writes:** the change `account-for-mechanics-and-code`, its branch `change/account-for-mechanics-and-code` and worktree, created from `main@9c653ade`, and its plan files.
- **Execution after stable Plan Review:** writes only in the conversion workspace and the change folder, and up to seven work sessions with the models above.
- **Not covered:** acceptance, completion, archiving, any roadmap update, and any Windows host.

Do you approve this, or want something changed?

---

- **Working mode:** GOVERNED
- **Target:** change / account-for-mechanics-and-code (action-framework-conversion)
- **Authorized entry:** osgk-change-initiate
- **Authority evidence:** owner, 2026-11-17: "Appprve" to the A1d roadmap update and to this Change Initiate launch for item A1d
- **Current workflow / gate:** osgk-change-initiate / protected planning meaning awaiting confirmation; nothing written
- **Branch:** main
- **Checkpoint / commit:** `main@9c653ade`; clean apart from the untracked `dist/`
- **Next recommended action:** approve the planning meaning, with the four decisions as recommended

**Control returned because:** Approval required — the protected planning meaning and its four decisions need your yes before any scaffold or plan file is written.

<!-- END CONFIRMED MESSAGE (verbatim) -->

## The owner's reply, word for word

Everything between the two marker comments is the owner's reply as the
session received it, with its punctuation unchanged.

<!-- BEGIN OWNER REPLY (verbatim) -->

Yeah, and make sure that all of the analysis and cataloging that Opus does, that it really just feeds a very comprehensive, complete, and clear set of facts and information to Fable. And Fable's really. Set up to make the right decisions. It's not biased by what Opus is doing. It's given complete, balanced information, including that's honest about. Gaps and where in its own opinions, so that Fable can make a very good form judgment. Please go ahead and approve.

<!-- END OWNER REPLY (verbatim) -->

## What the reply settles

- **The approval.** "Please go ahead and approve" accepts the message with
  its four decisions as recommended: one change; the code scope includes
  `.openspec-kit/bin/` and the `osgk` launcher; the sittings and models of
  the table, with up to seven work sessions; and execution after stable Plan
  Review.
- **The added direction.** The sittings on Opus catalogue and analyse. They
  give the planner on Fable a comprehensive, complete, clear and balanced
  set of facts, honest about gaps and with their own opinions marked as
  opinions. Fable is not to be biased by Opus's work, and Fable makes the
  judgments. The design applies it in D5 and D6: the sittings name
  candidates and never choose a class, a drop, a gap or a recommendation;
  their opinions are kept in a separate file; and the planner decides
  before the owner sheet reaches the owner.
