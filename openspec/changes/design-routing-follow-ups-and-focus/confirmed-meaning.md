# Confirmed protected planning meaning: design-routing-follow-ups-and-focus

Owner confirmation: "Approve" (2026-11-15), after the presiding planner session
(Paseo agent a1aecb78-479b-4fdd-8cd8-f1ab36aaf885) presented the plan and two
owner revisions below. Roadmap: action-framework-conversion item A6a
(published at main@2a15af7a, review stable). Base: main@2a15af7a.
Repository publication policy: balanced (AGENTS.md).

## Outcome
Text-only design for A6a, drafted in the conversion workspace in the schema's
shape. No kit behaviour change; A4b adopts later.

1. Routing: place every held `routing-layer:<topic>` row (~425 table rows across
   conversion ledgers: frame 250, planning 92, review 33, change 28, execute 13,
   complete 8, drift 1). Each: handled by today's Governance, adapter work,
   after cutover, or superseded by the owner's 2026-11-15 decisions. Make the
   `routing.*` rules final.
2. Follow-ups: one line format (what was noticed, evidence location, suggested
   destination) and one ledger entry; written to own target's ledger without
   approval, committed by the action's route; agent raises them proactively
   (own findings, out-of-scope review findings, owner feedback) and asks
   "later or now?"; workers put them in returns; outside GOVERNED, recorded via
   `idea.intent` "approve and leave for now" or offered at session end.
3. `idea.intent` gains "approve and leave for now": a route that ends after
   the commit, no parked state.
4. FOLLOW-UP OUTCOMES (owner revision, 2026-11-15). Every follow-up gets one of:
   - Start now: fresh planner session for the destination, in parallel or
     pausing this work.
   - Start after closing: this change completes; the item is the first
     numbered next step.
   - Send to its target: the line is added to the destination idea's open-items
     list (the existing `open-items` preamble fact, extended to accept lines from
     another idea), with a link to its evidence in the archived change; it
     surfaces at the start of that idea's next action. This change closes at
     once. If the destination does not exist, it creates a new idea via
     "approve and leave for now", with the follow-up as its first open item.
   - Drop: recorded, with the owner's yes.
   Closing rule: nothing archives or closes (change or idea) while any follow-up
   lacks an outcome. At close the agent lists open follow-ups with a
   recommendation each; "send to its target" is the default so one yes closes
   quickly. Lives in `change.complete`'s `record-completion` and its closing
   message (drafts/complete.md), and in closing an idea.
5. RELATED IDEAS (owner revision, 2026-11-15): NO separate related-ideas action.
   Replace with two rules:
   - Primary idea first: when a request touches several ideas, the agent picks
     the primary (for a merge, the idea that keeps the content; for anything
     with a new idea, the new one), says which, enters its ordinary action, and
     records each other side as a follow-up addressed to the affected idea,
     with "later or now?".
   - Close with a trace: closing an idea (absorbed, withdrawn, superseded)
     needs a filled trace table: every part of the idea from its template's
     headings against where it now lives, or "dropped, owner approved"; every
     other open item becomes a follow-up with an outcome. Any empty cell keeps
     it open.
   This departs from the published A6a roadmap text ("one small planner
   action"); record it as the owner's 2026-11-15 decision in the plan; the
   roadmap text is reconciled at completion.
6. Focus without a hook: static rules in the instruction file; one session label
   written by an `osgk` command (mode; target and action for GOVERNED; approved
   scope for DIRECT; named operation for OPERATE); no label = READ-ONLY;
   admission at each action start, action command re-shows the always-on rules;
   only route commands make governed commits; mode switch needs owner yes and
   rewrites the label; no per-message injection, no context binding, no tool
   guard; one-line reminder from the label held in reserve.
7. Settle design-review gaps (evidence/2026-11-15-simplest-design-review.md §3)
   items 1 (planning-lead text, incl. the broken path cite in
   openspec-kit2/docs/roadmap-as-idea.md), 4, 5, 6, 9. Items 2, 7, 8 are A6b's;
   3, 10 are A4b's.

## Sittings
0. Planner: script collects held rows into conversion/routing/ (mechanical);
   records base. No converter sitting.
1. Drafting: Claude Fable 5.2 at high (owner-approved over the table's 5.1).
   Drift from 64424a6f to base for sources read (only 3 changed files:
   .openspec-kit/pi/package/extensions/index.ts, its README, AGENTS.md, ~40
   lines) with sampled audit; place every row; write drafts/routing.md,
   drafts/routing.mapping.md, the drafts/complete.md change, a for-owner sheet.
2. Audit: Claude Opus 5.5 at high, fresh. Every row has a destination; sampled
   drift; paper replays: (a) a change closing with a follow-up sent to an
   existing idea, and that idea's next action surfacing it with evidence; (b) a
   follow-up creating a new idea; (c) a merge closed through the trace table.
3. Live focus check in Pi: `pi --no-extensions` (no hook), draft rules appended
   as system prompt, label simulated as a file, Claude Opus 5.5 at low (weakest
   planner setting). Build a long real session, then fork three probes: target
   switch is routed; DIRECT request is confirmed and labelled; unlabelled
   session writes nothing. On failure, rerun with a test-only one-line-reminder
   extension in the change folder; record which passed.
4. Remediation by the drafting session if the audit finds anything; owner sheet.

## Writes (effect envelope)
- roadmaps/action-framework-conversion/workspace/: new conversion/routing/;
  drafts/routing.md, drafts/routing.mapping.md; edit drafts/complete.md;
  STATUS.md.
- openspec-kit2/docs/roadmap-as-idea.md: one broken path fix.
- openspec/changes/design-routing-follow-ups-and-focus/.
- Launches: drafting, audit and live-check work sessions via session-handoff;
  Plan Review and Change Review sessions. Local Pi runs for the live check in a
  scratch directory.
## Not done
No edits to framework.md, the kit, the Pi extension or AGENTS.md; no planner
session/launch design (A6b); no engine, store or index; no improvement packet
edits (packets cited only: add-bounded-cheap-classifier,
guard-bulk-rewrite-commands).
## Minimum sufficiency
Smallest plan: one drafting + one audit session. Retained: mechanical row script
(cheaper than a session) and live Pi check (only way to test focus without a
hook; decides the reserve reminder). Dropped: separate converter sitting; the
related-ideas action.
