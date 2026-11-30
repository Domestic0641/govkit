Model: Claude Opus 5.5 (`claude-opus-5-5`), high reasoning. Fresh session.

```
You are the distiller for the OSGK action mapping, running remediation
sitting R1+R5 of the propagation audit: bring framework.md, the schema and
the brief into line with the owner's decisions. Fix only what is listed
here. Work in <workspace>. The kit is read-only.

Read only: conversion/propagation/audit.md (Part 1 entries cited below,
Part 5), STATUS.md log entries #9, #11, #16, #19, #23, #25, #30 (search
"2026-10-2"), schema/action-schema.md §2–§8a, docs/mapping-brief.md §5,
M1, M3, M5, M9, M14, §9 and §13, and the framework.md / draft lines each
item names. Do not read the whole STATUS log, drafts.md, sketch.md,
actions/ or reference.md.

The owner's answers (2026-10-27), which this sitting records as decisions:
A. framework.md keeps its old rule format until the new design is adopted;
   no Intent/Statement-style/rigor-label changes there (PA15).
B. review.dispose: two unattended correction rounds; on the third round it
   stops for the owner (continue another round, or decide the open findings
   themselves). This is the round limit, consistent with recovery.bounded.
C. Records conditions will become a structured `when:` part (owner's bin/
   change, later). Until then edit Records lines by hand only and keep every
   bracketed condition.
D. plan-executable is a blocking condition like any other: make it an
   observe step with `Blocked if: the plan is wrong or a task cannot be done
   as written`, no Options; the preamble's blocked route applies.
E. Move the "Earlier ..." and "(Draft by the agent, ...)" history Notes out
   of framework.md into docs/framework-history.md (PA20).
F. Rewrite brief §5 and the register in place to the current design (PA9),
   keeping dated amendment notes; add the compressed-pass shape to §9 (PA25).
G. Support material (decided #23 item 1, never written): write it in.

Apply:
1. framework.md (dated edits; agent wording marked draft):
   PA1 delete the six step-level Isolation lines; PA2 rewrite
   idea.propose-sequence's Purpose; PA3 remove the start-step re-entry
   reading (Notes of idea.propose-sequence and change.propose,
   review.dispose Notes, review.correction-routing Statement, change.execute
   Notes "where to resume", correction-reach) - a correction re-enters the
   action whole; PA7 roadmap.relationship: realization is asked at
   change.complete's acceptance stop; PA11 drop "status approved"; PA5
   origin Properties change, idea, item, summary plus the observability
   sentence; PA4 tasks entry two writers (ticked frozen, unticked the
   writer's, completion marks execution's) in the tasks entry and
   change.execute Notes; PA27 research › report Properties kind, outcome and
   align develop-objective / what-solution / intent producers with
   drafts/planning.md; PA30 idea-ledger subject and rigor values; PA28
   review.dispose correction routes set coverage; B in review.dispose's
   Purpose and the recovery rule's round limit; D; E; G as one Write rule on
   research and change (where support files live, how named, nothing reads
   them unless cited).
2. drafts/rules.md: PA3 (review.correction-routing "Bounded corrections
   route automatically"), PA7 (roadmap.relationship), B in the review/
   recovery rules, G in records.privacy. drafts/frame.md: PA4 tasks
   paragraph. Templates research/report.md and change-ledger/evidence.md: one
   line naming support files beside the entry (G).
3. schema/action-schema.md (PA10): §4 182-183 (execution approval is
   review.planning's; review.dispose stops only at the round limit), §6
   remove the optional Context transition, §6a and §10 retired example
   names, §8 tick definition (PA4) and route commands on any route (#10).
4. docs/mapping-brief.md: F, plus M14 and docs/review-design.md D5 to B.

Rules: no dates, owner tags or "replaces" clauses in agent-read text (#30);
history goes in Notes, Kit source or docs/framework-history.md. Do not edit
bin/ (note for the owner: bin/lib/framework.mjs 61's tick comment, and C).
Change no ledger, distillation or for-owner file.

Check: node bin/check-mapping.mjs <w> and --strict for planning, frame,
change before and after (expected unchanged: planning 0/0 with 26 warnings,
frame 0/1, change 0/23) and the framework.md check (0 problems). Then grep
for "re-enters at", "status approved", "review.sequence", "Isolation:" at
step level, "review.plan.dispose", "17 actions" in the edited files; report
any remaining hit.

Record in STATUS.md: one decision-log entry dated today with A-G, the PA
ids applied, and a plan-of-record line that framework.md's rules, Facts,
Commands and preamble wait for the owner's adoption of the drafts. Set
"Next step" to sitting R2+R4 (Opus 5.5 medium: PA8, PA12, PA19, PA21, PA14
merges at high, PA22-PA24 with infrastructure §3 rewritten to the current
design) and R3 with the AU12 planning rows (Opus 5.5 high).
Commit "remediation R1+R5: framework.md, schema and brief against the
owner's decisions (distiller)". Reply with the counts of edits per file,
any item you could not apply and why, and the checker results.
Do not launch agents, start services or publish.
```
