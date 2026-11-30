# Opinions

Work session S4, 2026-11-17. These are the sitting's own views, one per question of `brief.md`, kept apart from the facts (design D5). Each gives a view and its reason, or "no opinion". They carry no weight that the brief's evidence does not give them.

### Q1
View: drop, keeping K19 tied to the reserve rule `routing.focus-reminder`. Reason: the owner's direction of 2026-11-15 ("No per-message hook") is later than the one of 2026-10-28 and is written into `routing.focus`. The reserve rule already covers the one behaviour D8 might bring back.

### Q2
View: drop the confirmation's checks, but give the recovery classes a home (H-M76). Reason: most of the checks test fields that v2 does not have. The recovery classes apply to every command, and the roadmap names them as needing a home.

### Q3
View: leave K92 to A6b's decision on H-A6b-7. Reason: that decision is already held, and deciding K92 first would pre-empt it.

### Q4
View: helper (`admission`) for K99 to K105, drop for K98. Reason: `admission` must find the target somehow, while the entry-to-kind map has nothing to map in v2.

### Q5
View: rule (H-M75). Reason: a static rule in the instruction file needs no hook, and that agrees with `routing.md:492`.

### Q6
View: helper in the Pi adapter for the version and source checks; drop for the Bash bridge. Reason: `label` keeps an extension, so a load check is cheap to keep. The Bash bridge exists only for the confirmation.

### Q7
View: runtime-guard for the path and platform guards (K59, K88 to K90); drop for the rest. Reason: path and platform safety apply to any action, while the registry and history checks serve the one action that goes.

### Q8
View: helper (H-M81). Reason: v2 still needs to be installed, and dropping the updater leaves no route to install it.

### Q9
View: helper (H-M82). Reason: "the exact runtime" in `openspec-preflight` assumes a place to keep it.

### Q10
View: helper (H-M83). Reason: Windows checkouts are in use (the hosts in `AGENTS.md`).

### Q11
View: drop. Reason: nothing imports the file.

### Q12
View: dropped for the delivery and binding parts; osgk-command for the failure classes (following Q2) and the OpenSpec runtime (following Q9); pi-adapter for P11. Reason: it follows the views on Q1, Q2 and Q9. Returning per-request hooks to A6b would reopen a settled direction.

### Q13
View: the adapter keeps the host limit (H-M84); paseo-adapter for workspace making through `start`. Reason: the limit protects against a real failure, and the layouts already imply that `start` makes a workspace.

### Q14
View: helper (`find` and `return`). Reason: the design passages are explicit and recent.

### Q15
View: helper (`session`), with a gap for A6b if no operation lists workspaces. Reason: `sessions.md:617` records the owner's later direction.

### Q16
View: helper (`session` `wait` and `read`). Reason: `sessions.md:473` rules out a store.

### Q17
View: pi-adapter for P1 and P5; osgk-command for P3. Reason: `label` needs the extension; the project check already runs outside it.

### Q18
View: helper and paseo-adapter for the rows proven in daily use; the planner chooses which clauses of H-M85 to keep. Reason: `sessions.md:699` builds the adapter from today's helper.

### Q19
no opinion

### Q20
no opinion

### Q21
no opinion

### Q22
View: kit-command where today's code exists (the rehearsal, the integration check). Reason: they are proven, and the design names the same commands.

### Q23
no opinion

### Q24
no opinion

### Q25
no opinion

### Q26
View: observer-h, with today's code as the source the commands are built from; not-a-fact for FN1 has merit. Reason: the design names the commands, and the summary is a record line.

### Q27
View: one observer per fact through `session` and H21; FN13 merged into FN6. Reason: several readings of one fact invite disagreement.

### Q28
View: not-a-fact for the record contents (FN16, FN25, FN32, FN38), observer-h for the counts (FN27 through H9). Reason: counting is where an agent's reading goes wrong.

### Q29
no opinion

### Q30
no opinion

### Q31
View: outside-conversion for the document tests. Reason: they test documents that cutover replaces.

### Q32
no opinion
