# Proposal: routes that start sessions (item Sb)

Short names are those of [`design.md`](design.md): **K** is `openspec-kit2/`, **F** is `K/framework.md`, **S** is `K/schema/action-schema.md`, **HA** is `K/docs/harness-adapters.md`, **the base** is `main@bd9ba52b4`, **Sa** and **M3** are the archived changes `session-interface-paseo-adapter` and `adopt-outcome-cards`, and **T** is the test checkout `~/Dev/remote-exec-sessions`.

## Why

K can start, message, wait for and close sessions (Sa), but no route uses that yet:

- When a built action's route leads to work in another session, the command stops with "starting a session is not built" (`K/bin/action.mjs`, `needs-session`).
- `idea.research` cannot hand research to `research.execute`. It still does the research itself, in its step `conduct-here`, which repeats that action's method.
- The rule that a target never gets a second planner session rests on a look-then-write check (`plannerLookup`, `start`'s overlap check, `return`'s fresh start). Two sessions acting at the same moment can both pass it: for example, two research workers that return together while the planner session is closed, so that each starts a fresh planner session.
- A test session can still read the owner's real client configuration and the Windows staging folders. In the card-delivery run (W3), one did, and it made a real request to `rdp`.

Item Sb is the next step of the build-out after M3. C4 and R2a depend on it.

## Origin and roadmap trace

- **Roadmap:** `action-framework`, item **Sb, "Routes that start sessions"** (`roadmaps/action-framework/roadmap.md` at the base, Status: Proposed), in the "Current sequence" and "After M3". Its outcome: the mechanics M3 marked for the session commands move into those commands; the two session rules that no action cites get a citation or leave the delivered text; the routes from `idea.research` to `research.execute` are built in the same context and in separate ones, and the step that does research in place goes; the placement tables are updated for every changed text; the item runs its own live proof; and behaviour the owner does not want is traced to the reference or conversion ledgers and restored from there, not written new.
- **Roadmap lines this plan settles without a build:**
  - "The facts whose source is a session are built here, where the cards read them." None needs building if no built card cites a fact whose source is a session. Task 7.3 checks this against `check-framework`'s fact list and records the result in `evidence.md`; a fact found returns to the planner.
  - "A worker's question for the owner comes back through the planner." Built in D2: the worker writes the question as its report entry's outcome `owner question`, and the planner asks it at `review-research`.
  - A restore, which "After M3" says "is recorded here". This change writes no roadmap. A restore is recorded in `evidence.md` and passed to Change Complete's roadmap reconciliation.
- **Dependencies:** Sa and M3, both complete and archived (`openspec/changes/archive/2026-11-19-session-interface-paseo-adapter`, `openspec/changes/archive/2026-11-21-adopt-outcome-cards`).
- **Inputs from Sa:** design gaps P8 (who supplies the action a fresh planner enters), P9 (`session read` prints its fields first), P10 (renaming a workspace the owner opened) and P11 (a closed planner session on `return`), all with Sb as their suggested destination (`…/session-interface-paseo-adapter/design-gaps.md`).
- **Inputs from M3:** the five marks for Sb (`node K/bin/trace.mjs owner`, section "Sb"): `idea.research` `conduct-where` 1 and `conduct-here` 1; `sessions.planner-session` 4.1 and 4.2–4.3; and `sessions.launches` 3.1–5.2.
- **Placement:** worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/routes-that-start-sessions`, branch `change/routes-that-start-sessions`, created at `bd9ba52b47fe6d9a144a4a4a5ec2b0aec405deba`; Paseo workspace `wks_d537ac2ed96afc6d`.
- **Creation check:** clear. **OpenSpec:** bootstrap preflight ready; schema `spec-driven`. **Publication policy:** balanced (root `AGENTS.md`).
- **Improvement packets scanned:** the ten active packets under `improvements/bugs/` and `improvements/features/`. None is used by this plan, and none is changed. Two are related and stay separate: `kit-work-return-across-worktrees` and `title-close-and-resume-job-workers`, which F already cites as inputs to `sessions.route-kinds`; they concern today's kit. The other eight are unrelated.
- **Overlap:** no other change is active (`openspec/changes/` holds only this one; the branches `change/report-only-ci` and `change/adopt-outcome-cards` are merged into the base).
- **Models:** the owner approved the pairs of [`model-roles.yaml`](model-roles.yaml) with the meaning.

## Confirmed meaning

On 2026-11-21 the owner confirmed, with "Yes approve all", the meaning, the name, the pairs, and Change Execute once Plan Review returns the plan stable. The source is Pi session `01a1fc02-a459-75a7-a955-c98aebae1f2f` (Paseo agent `4b1132c2-3eb9-4f0b-bdf5-2fe38969aa6a`): the preview in the message that begins "I've read the roadmap item", the owner's addition "And if there is a major change and plan becomes effectively new we can route to fresh esession planner . That's the exception to returning to same planning context", and the reply that begins "Yes. The adopted design already says this". The text below is the preview with that reply's two corrections folded in (parts 1 and 4) and its proof added under acceptance, without the footer and questions.

> **The problem**
>
> The new kit can start, message, wait for and close sessions. But no route uses that yet:
>
> - When a built action's route leads to work in another session, the command stops with "starting a session is not built".
> - `idea.research` has no way to hand research to the research action. It still does the research itself, in a step that copies that action's method.
> - The rule "never start a second planner session for a target that has one" depends on a look-then-write check. Two sessions acting at the same moment can both pass it. One example: two research workers returning together while the planner is closed, so each starts a fresh planner.
> - A test session can still read your real client configuration and the Windows staging folders. In the card-delivery run, one did, and it made a real request to `rdp`.
>
> **Proposed outcome**
>
> On the four built planning actions, every route moves the work by itself, and research can be handed on in either form.
>
> 1. **The route command decides where the work goes.** It does one of three things: continues in this session; hands the work to another session, which reports back to the session that sent it; returns the work to the target's planner session. By default, work goes back to the session that already holds it. There is one planner exception. When the records show an approved, effectively new correction, the route starts a fresh planner session in place of the old one. Your yes to that correction counts as the approval, so you are not asked a second time. Starting fresh otherwise needs one of the seven reasons in the rules, and the route's commit records it. Routes into actions that aren't built yet, such as `change.write`, still stop as they do now.
> 2. **Handing research on.** I build the research action's command, `osgk research.execute`, with its return route. `idea.research` can use it in two ways: in the same session, for a small research plan; in one or more separate sessions, which return with no manual step. The step where `idea.research` does the research itself is removed.
> 3. **Never two planner sessions for one target, even when two sessions act at the same moment.** A short lock per target is held around "look for a planner session, then claim one". It covers an action command's start; `session start` with the planner profile; a `return` that would start a fresh planner. The lock is removed straight away, so the interface still stores no list of sessions.
> 4. **A closed planner session is brought back.** You asked for this on 2026-11-19. When a session returns work and the target's planner session is closed but still exists, the work is sent to that session. Paseo reopens an archived session when a message arrives, so its context comes back. A fresh planner session starts only when there is no earlier one. The route always names the action a fresh planner enters. A closed planner session is reopened only for ordinary work. After an effectively new correction it stays closed, and a fresh session starts.
> 5. **A guard for test sessions.** A Pi extension is installed only in test checkouts, never in a project. It refuses any tool call that names `~/.config/`, `~/.cache/paseo-windows/` or the Windows host tools. A test shows it refusing before the first live run.
> 6. **Text moves into commands where a command now holds it.** The five places the outcome-cards change marked for this item are moved into the commands, and the placement tables are updated.
>
> **Decisions I'm recommending**
>
> 1. **The guard is a path check, not a sandbox.** An OS-level sandbox isn't possible here without changing the system: `bwrap` is blocked by the kernel's restriction on unprivileged namespaces. I checked this. A path check can be got around on purpose. It does catch the accidental reach that happened in the card-delivery run. The limit will be written down.
> 2. **The default branch of a project with no remote.** Use the branch the primary checkout has checked out, everywhere. The project helpers already do this, but `session start` refuses. This removes the inconsistency.
> 3. **Where a change's worktree goes when there's no harness workspace.** Write the current interim into the design as the rule: `<primary checkout>/.osgk-worktrees/<name>`, excluded from Git.
> 4. **The two session rules no action cites.** These are "a new planner session from a follow-up" and "a session in another repository". Keep both as rules the agent prints when the follow-ups guidance names them. That counts as their citation. Starting a planner session from a follow-up is built by the routing-adapter item.
> 5. **`session read` output.** Print the fields last, so that trimming the output doesn't lose them. Sessions have already lost them this way.
> 6. **Renaming a workspace you opened by hand.** Leave it as a named gap for the routing-adapter item. Nothing in this item depends on it.
>
> **What stays the same**
>
> The adopted rules keep their meaning. The only text changes are the moved mechanics and the decisions above. No change to the old kit, the roadmap or the improvement packets; plan writing, review or execution (later items); starting a planner session from a follow-up (routing adapter); the reviewer's session (writing-and-reviewing item). No push, no Windows host. Nothing is written to `~/.pi/agent/`, `~/.config/osgk/` or Paseo's configuration.
>
> **Simpler options I considered**
>
> - **Build only the route command, and record the race as a gap.** Less code. But the race is the main risk of this item, and three live runs can't show it's fixed.
> - **Prove the planner rule with the three live runs only.** The roadmap requires these. A timing problem rarely shows in three runs, so I add a check with no model: two starts at the same moment, repeated 50 times, with exactly one winner each time.
> - **Split into two changes.** I judge this is one change, about the size of the session-interface item. The race fix, the route command and the research hand-off all change the same start-and-return path.
>
> **How it will be accepted**
>
> - The checkers pass at every commit, including the new 50-start check and a check that the guard refuses.
> - Live runs in the test checkout `~/Dev/remote-exec-sessions`, reset between runs, with at most 20 short test sessions: research handed to another session returns with no manual step; a small research plan runs in the same session, with the same records and route commits; a second planner session is never started, through the real action command and `session find`, in 3 of 3 valid runs.
> - Every failure mode from the session-interface survey that only a route can show is either shown handled or returned as a named gap.
> - There is no live run of the effectively new path: the action that classifies corrections and asks you is "dispose of findings", which the completion item builds. A check with no model uses a test ledger with an approved effectively new classification and confirms that the route starts a fresh planner session, that the route's commit records why, and that the old session is closed only because your yes named it. The full path runs live in "every pass-off proven live".
> - At acceptance, you read a short summary and look at the test project's list in Paseo.

### What "Yes approve all" covered

- The meaning above and the name `routes-that-start-sessions`. That includes the live runs in T with at most 20 short test sessions, and the boundaries the preview lists. The design and its effect envelope were written after this yes and are checked against it by Plan Review.
- The pairs: planner Opus 5.5 medium, plan reviewer Opus 5.5 high, executor Opus 5.5 low, test sessions Sonnet 5.5 medium.
- Change Execute of the plan once Plan Review returns it stable. The owner did not say "plan only".
- **The test checkout moved.** The preview named `~/Dev/remote-exec-sessions`, which has no Paseo project. At Execute escalation 2 the owner approved running the live proof in `~/Dev/paseo-remote-exec-v2` instead, with no new project or workspace ([`plan-review.md`](plan-review.md)).
- It did not name the Paseo commands that the live proof runs. `K/docs/test-environment.md` requires each live change's own approval of them. The owner gave it at Plan Review round 1 ("Appprve", [`plan-review.md`](plan-review.md), "Owner decision on RF7"), and the effect envelope records it.
- It did not cover any change to an accepted specification, a push, a Windows host action, or any write to `~/.pi/agent/`, `~/.config/osgk/` or Paseo's configuration.

### What the plan adds to the confirmed meaning

Each point is a planner's choice inside the meaning. Plan Review checks each; none widens the envelope.

- **Where the lock lives and what "claim" means** ([`design.md`](design.md), D3): one lock directory per target under the request root, made with an atomic `mkdir`, held from the lookup until the claim is visible to `find`, with a stale-lock rule.
- **Which closed session is brought back** (D4): the newest closed planner session of the target that `find` names, in the same repository, and only when the target's records hold no approved effectively new correction routed after that session last worked.
- **How `idea.research` chooses** (D2): the existing per-question choice at `plan-questions` becomes the hand-on choice; the step `delegate-research` covers both forms; the `Osgk-Context` line records it.
- **Where the guard lives** (D5): `.pi/extensions/osgk-test-guard.js`, written by `test-env build` only and checked by `test-env check`.
- **The research worker's profile and pair** (D2): `worker`, on the role the settings give it; in T, the test-session pair.
- **Where a research unit drafts** (D2): its report entries in its own file in the idea's place, folded into `research.md` by `research complete`.
- **When an effectively new correction is used up** (D1): once a planner session of the target records it as the entry it was started for.
- **The owner act each route launch passes** (D1): a table; T keeps `launch-approval: ask-on-escalation`.

## Compared with smaller and larger options

- **The smallest complete outcome** is this one change. The race fix, the route command, the return to a closed planner and the research hand-on all change the same start-and-return path, and each needs the others for the item's live proof.
- **Left out or routed elsewhere:** `--from-follow-up` and the routing adapter (R2a); the reviewer profile and `review.planning` (C4); the hand-ons of execution and delivery review (C5); `review.dispose`, which classifies corrections (C6); the live run of the effectively new path (R2b).
- **Complexity that is kept, and why:** the per-target lock and its 50-start check, because the race is the main risk and three runs cannot show it fixed; a no-model check of the effectively new path, because its live run needs C6; and the guard, because a test session reached a real host once.

## What Changes

- **Code in K:**
  - the route command settles one of the three route kinds and moves the work (`K/bin/action.mjs`, `K/bin/lib/action-admission.mjs`, `K/bin/lib/route.mjs`), reading the change ledger as well as the idea ledger;
  - a new action command `osgk research.execute` with its `return` route, and `idea.research`'s `delegate-research` step in both forms;
  - a per-target lock around lookup and claim (new `K/bin/lib/target-lock.mjs`), re-entrant, taken in one place and used by an action's start, `session start --profile planner`, `return` and the route command;
  - `return` brings a closed planner session back, except after an approved effectively new correction;
  - `session start` uses the primary checkout's branch when there is no remote default (decision 2), and its refusal of `--from-follow-up` names R2a;
  - `session read` prints its fields last (decision 5);
  - `session start` prints the table of owner acts when it refuses an uncovered launch (mark `sessions.launches` 3.1–5.2);
  - the test guard extension, written and checked by `K/bin/test-env.mjs`.
- **F:** `idea.research` loses `conduct-here`, and its Purpose, `plan-questions`, `delegate-research`, Routes and Notes follow; `research.execute`'s Notes; the marked sentences of `sessions.planner-session` and `sessions.launches`; the command entries `session` (`start`, `return`, `read`) and `session-launch`; decisions 3 and 4 where they belong.
- **S:** §6a "Built in two items" and the last paragraph of §7 on `Osgk-Context` say that Sb has built the research hand-on.
- **HA:** the Paseo table's `send` and `return` (a message reopens a closed planner session, P7 and P11), the layout line on a worktree with no harness workspace (decision 3), and the guard and its limit.
- **The trace:** every changed sentence of F has its row in `K/trace/table/`; the Sb marks are closed, so `trace.mjs owner` no longer lists them.
- **Not changed:** the current kit (`.openspec-kit/`, `.agents/`), every accepted specification, the roadmap and the improvement packets.

## Capabilities

### New Capabilities

None. `skip_specs: true`.

### Modified Capabilities

None. No accepted specification names K, F or its commands ([`design.md`](design.md), "Specification impact").

## Boundaries and non-goals

- The adopted rules keep their meaning. Text changes only where a command now holds it, or where decisions 2 to 6 settle it.
- No owner stop, record or exit is removed. `research.execute` has no stop in either form, as F says.
- Routes into actions that are not built (`change.write` and later) stop as they do now.
- No `--from-follow-up`, no reviewer profile, no execution hand-on and no `review.dispose`.
- The interface still stores no list of sessions: the lock is a short-lived directory, removed straight away.
- No OS sandbox; the guard is a path check and says so.
- No change to the current kit, the roadmap, the improvement packets or any accepted specification. No push, no Windows host, and no write to `~/.pi/agent/`, `~/.config/osgk/` or Paseo's configuration.

## Impact

- **Agents:** only sessions in a checkout that has K installed. Today that is T. No session of the current kit is affected.
- **Kit maintainers:** the route command, the lock and the research command are code paths that later items build on.
- **Later roadmap items:** C4 adds the reviewer profile to the same start path; C5 builds the execution hand-ons on the same pattern; R2a builds `--from-follow-up` and the routing adapter on the route command and takes design gap P10.
- **Cost of delivery:** the paid test sessions of the effect envelope.

## Evidence and Acceptance Plan

Results go into `evidence.md` in this folder, in the order of [`tasks.md`](tasks.md).

### Automated Evidence

- **Automated Evidence 1: K's checkers pass.** `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server` and `trace.mjs check` report no failure at each group's commit and at the delivered tip.
- **Automated Evidence 2: the route command moves the work.** With no model, on a scratch repository and the fake harness of `check-session`: a `next` route into a `same` planner action continues here; a route whose target is not built stops with `not-built`; a route whose target reads `fresh` from an approved effectively new correction starts a fresh planner session that replaces the old one, its commit carries `Osgk-Context: fresh, <reason>`, and the old session is closed with the owner's words that named it. This runs once for `idea.intent` (idea ledger) and once for `change.propose` (change ledger). The fresh session's own start is admitted, and a second route into the action is not reset again. With no naming words, nothing starts and the route stops for the owner; with the fresh start refused, the old session stays open and unmarked.
- **Automated Evidence 3: one winner in 50.** With no model, two claims of the same target at the same moment, repeated 50 times for each of the six pairs of the three claimants (an action's start, `session start --profile planner`, `return`), including each against itself, and for routes against a start and against a return: exactly one claims the target each time, the other is refused or delivers to the winner, and no lock is left behind. A nested call that holds the lock's token does not wait. A copy with the lock removed shows two winners in at least one of the 50.
  - **How often the 50 rounds run** (owner, 2026-11-21, "Approve", after Change Review round 3): an ordinary `check-session` run does 5 rounds for each pair; the full 50 for each pair runs once per change with `OSGK_RACE_ROUNDS=50`, and that run's result is the recorded proof in `evidence.md`. The copy with the lock removed keeps its own rounds. The quoted preview above is unchanged.
- **Automated Evidence 4: a closed planner session is brought back.** With no model and the fake harness: `return` to a target whose planner session is closed delivers to it and reports `reopened`; with no earlier planner session it starts a fresh one in the named action; after an approved effectively new correction it starts fresh and leaves the old session closed.
- **Automated Evidence 5: the research command.** With no model: `osgk research.execute` admits only with a packet, renders its card, and its `return` route commits nothing; `idea.research`'s `research complete` route commits the drafted reports, the follow-ups and the `Osgk-Context` line, in both forms. After the same-session form, the `idea.research` route passes its card check. Two units writing at the same time both reach the commit, each entry once.
- **Automated Evidence 6: the guard refuses.** With no model, the extension's handler refuses a tool call that names `~/.config/`, `~/.cache/paseo-windows/` or a Windows host tool, and lets an ordinary call through; `test-env check` fails on a T without the guard; `install.mjs` never writes it.
- **Automated Evidence 7: the smaller decisions.** `session start` in a repository with no remote uses the primary checkout's branch; `session read` prints the fields last; a refused uncovered launch prints the table of owner acts; `--from-follow-up` is refused with R2a named; each route launch passes the owner act in the design's table, starts under `ask-on-escalation` and stops with `launch-not-approved` under `always-ask`.
- **Automated Evidence 8: nothing outside the scope changed.** `git diff <base>..<tip> --stat` names only paths under K and this change's folder.

### Live proof

In T, reset between runs, on the test-session pair, with at most 20 short test sessions ([`design.md`](design.md), D8):

- **Live 1:** research handed to another session returns to the planner session with no manual step, and the planner's route commits the report.
- **Live 2:** a small research plan runs in the same session, with the same records and route commits as Live 1 apart from the `Osgk-Context` line.
- **Live 3:** a second planner session is never started, through the real action command and `session find`, in 3 of 3 valid runs. One of the runs has two workers return together while the planner session is closed: the one closed session is brought back, and no fresh one starts. A valid run is one with no setup defect; the timing of the two returns is recorded, not required.
- **Live 4:** every failure mode in Sa's survey that only a route can show is shown handled or returned as a named gap.

### What follows a result

- **Everything passes:** the change goes to Change Review.
- **A failed boundary in a live run:** the run is not repeated. It returns to the planner; the behaviour is traced to the reference or conversion ledgers and restored from there before a new run, which needs the owner's word and is inside the envelope.
- **A setup defect:** fixed, and the run is made once more, inside the envelope.

### Human Acceptance

- **Human Acceptance 1:** the owner reads a short summary at the head of `evidence.md` and looks at T's project list in Paseo, which shows one planner session per target and the research sessions it started.

Completion then needs the owner's approval, as the lifecycle sets it.

### Limits the owner accepted

- The effectively new path is proven with no model only; it runs live in R2b.
- The guard is a path check that a session can get around on purpose.
- Three live runs show the planner rule in use; the race itself is shown by the no-model check.
