# Sweep: the kit since each read, to the base `03d40b79`

Sitting S1 of `openspec/changes/adopt-remaining-drafts`, 2026-11-17. The base
is `main@03d40b79` (`03d40b79c0b5e0035c346fa69cc1e0c691c6d2af`). The changed
places are those of `conversion/adoption/hunks.md`. For each of the six ledgers,
an entry names the ledger rows that cite the old text and the new rows S1 added
(Notes begin `T=03d40b79`). For each of the three catalogue segments, an entry
names the catalogue rows that cite the old text, and no ledger row is added.
A changed place with no changed statement is under "Carried forward".

## Counts

| List | Read at | Hunks | Entries | Carried forward | New rows | New `review:` rows |
|---|---|---|---|---|---|---|
| planning | `64424a6f` | 10 | 17 (SW1–SW17) | 0 | 63 | 26 |
| frame | `64424a6f` | 104 | 76 (SW18–SW93) | 45 | 111 | 81 |
| change | `64424a6f` | 8 | 11 (SW94–SW104) | 1 | 30 | 23 |
| review | `9fd9aedd` | 41 | 19 (SW105–SW123) | 24 | 18 | 15 |
| execute | `d4fadebb` | 40 | 22 (SW124–SW145) | 21 | 49 | 37 |
| complete | `d359e0e3` | 11 | 7 (SW146–SW152) | 3 | 40 | 14 |
| seg1 (routing) | `2a15af7a` to `137ebaa3` | 95 | 9 (SW153–SW161), 13 hunks; 27 more hunks cite a ledger entry | 55 | none | none |
| seg2 (routing, sessions) | `137ebaa3` to `9c653ade` | 34 | 2 (SW162–SW163), 2 hunks; 19 more cite a ledger entry | 13 | none | none |
| seg3 (routing, sessions, mechanics) | `9c653ade` to `03d40b79` | 28 | 6 (SW164–SW169), 7 hunks; 17 more cite a ledger entry | 4 | none | none |

A ledger entry can hold several hunks, and one hunk can feed several entries,
so entries and hunks do not add up across a row. In total there are 371 hunks,
169 entries and 166 carried-forward lines. Of the carried lines, 72 are segment
hunks.

## Could not establish

- **Feeds of 93 old rows.** Their trail ends at the ledger row: no distillation
  group, mapping line or catalogue row names them. By destination, 37 are
  `out-of-scope:*`, 26 `left-to:*`, 23 `superseded:*`, 6 `tool:*` and one
  `command:integration-check` (frame R2326). Each is listed in the Feeds field
  of its entry as "not traced".
- **Whole-file and partial locators.** Three catalogue rows cite a source more
  broadly than the changed place, so it is not established whether they cite
  the changed text. Routing DR11 cites `.openspec-kit/pi/package/extensions/index.ts`
  as a whole file (SW156). Sessions SD8 cites `.openspec-kit/lib/session-handoff/paseo.mjs`
  as a whole file (HK-seg2-1 to HK-seg2-13). Sessions SD7 cites "the dispatch
  steps" of three skills; the seg3 skill hunks are outside those steps, and
  SD7 is not counted for them. Mechanics K142 cites
  `openspec/specs/project-integration-check/spec.md` from line 119 to its end,
  which holds the insertion point of SW168.
- **Segment text.** Segment entries quote the text at the segment's end commit.
  Each says whether the base text is the same. `repository-test-limits`
  (SW161) gains two more requirements by the base, SW162 and SW169.
- **Drift register attribution.** Hunks are attributed to changes by matching
  their lines against each first-parent commit's own diff, not by blame. A
  commit counts when it holds at least half as many of the hunk's lines as the
  best match, or at least five. 19 hunks match more than one commit, for
  example HK-frame-104 (five) and HK-seg1-95 (four). One commit that archives no change, the DIRECT commit
  `b057925c1`, holds HK-execute-1 to HK-execute-5.

## planning

### SW1 · `.agents/skills/osgk-change-initiate/SKILL.md` › Authority gate and declaration: adds “the continuation from the current checkout with `node .openspec-kit/bin/session-handoff.mjs start …”, drops “helper result.”
- Hunks: HK-planning-1
- Class: modified
- Kit text now: "When Paseo is the active outer harness, run the existing `.openspec-kit/bin/paseo-workspace.mjs` helper with `--apply` as the sole source transition after bootstrap qualification. Bind its change, repository, canonical branch, checkpoint, title, and worktree slug to the qualified facts. For an absent branch the helper verifies that the qualified local default ref equals the checkpoint, then asks Paseo once to create the branch and worktree together by public branch-off semantics. For an unoccupied existing branch it may preserve the exact ref through checkout-branch with an explicit Paseo comparison limitation; an exact workspace may be reused. An occupied foreign checkout without one remains native or stops Paseo-bound initiation with the exact limitation, never an attachment. Do not create a worktree directly, delegate into the destination with `git -C`, create the scaffold, or continue after the handoff; after the helper result, launch the continuation from the current checkout with `node .openspec-kit/bin/session-handoff.mjs start --entry osgk-change-initiate --target <name>` under [Owner-approved session launch](../../../.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch), and return the manual continuation only when its result is not `launched`. Follow canonical [workspace provisioning](../../../.openspec-kit/standards/harness-workspaces.md#paseo-workspace-provisioning) for exact reuse, eligible manual fallback, unresolved creation, and conflicts."
- Kit text before: "When Paseo is the active outer harness, run the existing `.openspec-kit/bin/paseo-workspace.mjs` helper with `--apply` as the sole source transition after bootstrap qualification. Bind its change, repository, canonical branch, checkpoint, title, and worktree slug to the qualified facts. For an absent branch the helper verifies that the qualified local default ref equals the checkpoint, then asks Paseo once to create the branch and worktree together by public branch-off semantics. For an unoccupied existing branch it may preserve the exact ref through checkout-branch with an explicit Paseo comparison limitation; an exact workspace may be reused. An occupied foreign checkout without one remains native or stops Paseo-bound initiation with the exact limitation, never an attachment. Do not create a worktree directly, delegate into the destination with `git -C`, create the scaffold, or continue after the handoff; a launch follows [Owner-approved session launch](../../../.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch) after the helper result. Follow canonical [workspace provisioning](../../../.openspec-kit/standards/harness-workspaces.md#paseo-workspace-provisioning) for exact reuse, eligible manual fallback, unresolved creation, and conflicts."
- Rows: planning R47 cite the old text; new R1222
- Feeds: R47 (`command:change.write`) → G31 → `command:change.write` (`K/framework.md:2419`); no register entry names `change.write`
- Already read by: `W/conversion/routing/drift.md:95` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:185` (64424a6f → 137ebaa3)

### SW2 · `.agents/skills/osgk-change-initiate/SKILL.md` › Create the OpenSpec plan: adds “(passed as `--approval`)”, drops “launch-statement”
- Hunks: HK-planning-2
- Class: modified
- Kit text now: "Before launching the continuation, apply [Model roles](../../../.openspec-kit/standards/harness-workspaces.md#model-roles), including its `always-ask` yes (passed as `--approval`) when no explicit pair applies. When the owner-approved launch then reports `launched`, end with only the short launch report from [Owner-approved session launch](../../../.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch); the referenced session carries the meaning. Otherwise, a successful automatic or reused result returns exactly one final response titled `# Governed Change Initiate Continuation`. The whole response must contain the workflow, repository, change, branch, qualified base, checkpoint, exact Paseo workspace identity, lifecycle position, and fresh destination instructions. When material pre-incorporation external advice applies, include the complete External Governed Work Packet and label it as prior inbound work. Use Governance's qualified presentation exception: no introduction, trailing prose, ordinary footer, or instruction to select a fragment. This presentation grants no destination authority. If required input is missing, truncated, inaccessible, or inconsistent, stop instead of reconstructing or summarizing it."
- Kit text before: "Before launching the continuation, apply [Model roles](../../../.openspec-kit/standards/harness-workspaces.md#model-roles), including its `always-ask` launch-statement yes when no explicit pair applies. When the owner-approved launch then reports `launched`, end with only the short launch report from [Owner-approved session launch](../../../.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch); the referenced session carries the meaning. Otherwise, a successful automatic or reused result returns exactly one final response titled `# Governed Change Initiate Continuation`. The whole response must contain the workflow, repository, change, branch, qualified base, checkpoint, exact Paseo workspace identity, lifecycle position, and fresh destination instructions. When material pre-incorporation external advice applies, include the complete External Governed Work Packet and label it as prior inbound work. Use Governance's qualified presentation exception: no introduction, trailing prose, ordinary footer, or instruction to select a fragment. This presentation grants no destination authority. If required input is missing, truncated, inaccessible, or inconsistent, stop instead of reconstructing or summarizing it."
- Rows: planning R61, R61a, R61b, R61c, R61d cite the old text; new R1223, R1223a, R1223b, R1223c, R1223d
- Feeds: R61 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R61a (`command:change.write`) → G31 → `command:change.write` (`K/framework.md:2419`); R61b (`superseded:M7`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R61c (`command:change.write`) → G31 → `command:change.write` (`K/framework.md:2419`); R61d (`preamble:blocked-route`) → G80 → `preamble:blocked-route` (`K/framework.md:24`); `W/history/adopted-drafts/planning.mapping.md:26` (step `write-intent` (act)), `W/history/adopted-drafts/planning.mapping.md:62` (step `investigate` (observe)); register entries naming `change.write`, `blocked-route`: AD26, AD154
- Already read by: `W/conversion/routing/drift.md:95` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:185` (64424a6f → 137ebaa3); drift rows DR6

### SW3 · `.agents/skills/osgk-roadmap-develop/SKILL.md` › External advisor task: adds “Step 0 is local only.”
- Hunks: HK-planning-3
- Class: modified
- Kit text now: "For **Authoring**, perform read-only `## Authoring procedure` steps 1–4 and develop the recommended protected strategy that step 5 would present; do not confirm it. In steps 3–4, develop the proposed write set and packet disposition without materializing, archiving, closing, or changing any packet. Apply materially triggered Roadmaps, Research & Decisions, Planning & Exploration, and Documentation methods. Develop roadmap content, item structure, sequence, dependencies, boundaries, next usable states, support/evidence, proposal disposition, and significant drafts. For **Review**, perform only `### Stage 1 — inspect and challenge` and triggered read-only methods. Local Preflight, Stage 2, confirmation, writes, checkpoint, and effects remain local. Step 0 is local only."
- Kit text before: "For **Authoring**, perform read-only `## Authoring procedure` steps 1–4 and develop the recommended protected strategy that step 5 would present; do not confirm it. In steps 3–4, develop the proposed write set and packet disposition without materializing, archiving, closing, or changing any packet. Apply materially triggered Roadmaps, Research & Decisions, Planning & Exploration, and Documentation methods. Develop roadmap content, item structure, sequence, dependencies, boundaries, next usable states, support/evidence, proposal disposition, and significant drafts. For **Review**, perform only `### Stage 1 — inspect and challenge` and triggered read-only methods. Local Preflight, Stage 2, confirmation, writes, checkpoint, and effects remain local."
- Rows: planning R88 cite the old text; new R1224
- Feeds: R88 (`superseded:M7`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:101` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:191` (64424a6f → 137ebaa3)

### SW4 · `.agents/skills/osgk-roadmap-develop/SKILL.md` › Placement and conditional publication: adds “Run cleanup and publication only through Publish and clean up.”
- Hunks: HK-planning-4
- Class: modified
- Kit text now: "The initial protected-meaning approval may cover authoring, checkpoint, review, conditional publication and safe cleanup as one disclosed sequence. Inventory eligible residue at entry and batch exact historical release/deletion into that approval; missing release retains candidates. Local-only approval stays local. Run cleanup and publication only through [Publish and clean up](#publish-and-clean-up). After stable Review, use sufficient unchanged publication authority under [Operations' roadmap-only contract](../../../.openspec-kit/standards/operations-and-handoffs.md#publish-reviewed-roadmap-only-work): verified B, reviewed R, fresh T and result P with parents T then R, scoped tree, policy and read-back, or reviewed R pending. No change A/C/archive analogue or active-change edit. Reconcile only drift that changes strategy or invalidates review claims before affected Authoring/Review; unrelated drift adds no gate."
- Kit text before: "The initial protected-meaning approval may cover authoring, checkpoint, review, conditional publication and safe cleanup as one disclosed sequence. Inventory eligible residue at entry and batch exact historical release/deletion into that approval; missing release retains candidates. Local-only approval stays local. After stable Review, use sufficient unchanged publication authority under [Operations' roadmap-only contract](../../../.openspec-kit/standards/operations-and-handoffs.md#publish-reviewed-roadmap-only-work): verified B, reviewed R, fresh T and result P with parents T then R, scoped tree, policy and read-back, or reviewed R pending. No change A/C/archive analogue or active-change edit. Reconcile only drift that changes strategy or invalidates review claims before affected Authoring/Review; unrelated drift adds no gate."
- Rows: planning R124 cite the old text; new R1225
- Feeds: R124 (`superseded:M10`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:101` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:191` (64424a6f → 137ebaa3)

### SW5 · `.agents/skills/osgk-roadmap-develop/SKILL.md` › Authoring procedure: new paragraph (“0. From the checkout where the session started, …”)
- Hunks: HK-planning-5
- Class: added
- Kit text now: "0. From the checkout where the session started, run `./osgk branch-cleanup --sweep --dry-run --json`. In the step 5 approval request, list each merged `roadmap/*`, `improvement/*` and `change/*` candidate with its tip, worktree and the reason the command would keep it. Ask the owner to release them by exact branch, and include this roadmap's branch for removal once publication succeeds. After approval, clean each released leftover as in [Clean up released leftovers](#clean-up-released-leftovers). Keep and report any candidate the owner does not release. Unrelated kept residue does not block strategy work."
- Rows: no planning row cites old text; new R1226
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:101` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:191` (64424a6f → 137ebaa3); drift rows SD10

### SW6 · `.agents/skills/osgk-roadmap-develop/SKILL.md` › Authoring procedure: 4 paragraphs moved unchanged (¶2→¶3, ¶3→¶4, ¶4→¶5, ¶5→¶6)
- Hunks: HK-planning-5
- Class: moved
- Kit text now: ¶3 "1. Verify one owner-visible functional outcome and audience, its functional component results, sequence, dependencies, strategic boundaries, important architecture, primary real-use proof, current evidence, and active work. While settling …"; ¶4 "2. For new or ambiguous strategy, load the planning standard's [Explore composition](../../../.openspec-kit/standards/planning-and-exploration.md#apply-research-evidence-and-decision-rules-throughout-explore) and follow the [installed …"; ¶5 "3. Propose the smallest write set inside the selected roadmap collection. Materialize applicable validated advisory strategy from confirmed meaning, host results, and recorded divergences. Keep `roadmap.md` as the sole canonical …"; ¶6 "4. During discovery, apply the improvement standard's [full scan and comparison](../../../.openspec-kit/standards/improvement-proposals.md#inspect-relevant-proposals-and-roadmaps) and record candidates, use and unrelated judgments in …"
- Rows: planning R129, R129a, R129b, R129c, R129d, R129e, R130, R130a, R130b, R130c, R131, R131a, R131b, R131c, R131d, R131e, R132, R132a, R132b cite the old text; new R1227, R1227a, R1227b, R1227c, R1227d, R1227e, R1228, R1228a, R1228b, R1228c, R1229, R1229a, R1229b, R1229c, R1229d, R1229e, R1230, R1230a, R1230b
- Feeds: R129 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R129a (`action:idea.propose-sequence/step:what-sequence`) → G19 → `action:idea.propose-sequence` (`K/framework.md:328`); `W/history/adopted-drafts/planning.mapping.md:73` (step `what-sequence` (judge, developing)); R129b (`rule:planning.minimum-sufficiency`) → G41 → `rule:planning.minimum-sufficiency` (`K/framework.md:1019`); `W/history/adopted-drafts/planning.mapping.md:23` (step `develop-objective` (judge, developing)), `W/history/adopted-drafts/planning.mapping.md:94` (step `approve-meaning` (judge, deciding, Stop always)); R129c (`rule:roadmap.sequencing`) → G54 → `rule:roadmap.sequencing` (`K/framework.md:1295`); `W/history/adopted-drafts/planning.mapping.md:74` (step `approve-sequence` (judge, deciding, Stop always)), `W/history/adopted-drafts/planning.mapping.md:116` (`research`); R129d (`rule:planning.minimum-sufficiency`) → G41 → `rule:planning.minimum-sufficiency` (`K/framework.md:1019`); `W/history/adopted-drafts/planning.mapping.md:23` (step `develop-objective` (judge, developing)), `W/history/adopted-drafts/planning.mapping.md:94` (step `approve-meaning` (judge, deciding, Stop always)); R129e (`routing-layer:target`); `W/conversion/routing/held-rows.md:347` (placement adapter; drafts/routing.md › preamble `follow-ups` › "Excluded work"); R130 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R130a (`rule:planning.explore-stance`) → G40 → `rule:planning.explore-stance` (`K/framework.md:986`); `W/history/adopted-drafts/planning.mapping.md:23` (step `develop-objective` (judge, developing)), `W/history/adopted-drafts/planning.mapping.md:73` (step `what-sequence` (judge, developing)), `W/history/adopted-drafts/planning.mapping.md:90` (step `what-solution` (judge, developing)); R130b (`rule:research.sources-and-depth`) → G55 → `rule:research.sources-and-depth` (`K/framework.md:1318`); `W/history/adopted-drafts/planning.mapping.md:23` (step `develop-objective` (judge, developing)), `W/history/adopted-drafts/planning.mapping.md:62` (step `investigate` (observe)); R130c (`tool:one-commit`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R131 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R131a (`superseded:M2`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R131b (`superseded:M7`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R131c (`superseded:M2`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R131d (`information:research`) → G73 → `information:research` (`K/framework.md:2126`); `W/history/adopted-drafts/planning.mapping.md:63` (step `what-is-established` (judge, developing)), `W/history/adopted-drafts/planning.mapping.md:116` (`research`); R131e (`rule:docs.one-owner`) → G69 → `rule:docs.one-owner` (`K/framework.md:1946`); R132 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R132a (`routing-layer:related-targets`); `W/conversion/routing/held-rows.md:348` (placement adapter; drafts/routing.md › `routing.primary-idea-first` › "Reading related ideas"); R132b (`superseded:M2`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); register entries naming `idea.propose-sequence`, `planning.minimum-sufficiency`, `roadmap.sequencing`, `planning.explore-stance`, `research.sources-and-depth`, `research`, `docs.one-owner`: AD20, AD112, AD177, AD180, AD182
- Already read by: `W/conversion/routing/drift.md:101` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:191` (64424a6f → 137ebaa3); drift rows SD10

### SW7 · `.agents/skills/osgk-roadmap-develop/SKILL.md` › Authoring procedure: adds “Include the step 0 candidate list and release request.”
- Hunks: HK-planning-6
- Class: modified
- Kit text now: "5. Before the first roadmap/support write, apply the planning standard's [protected-planning extension](../../../.openspec-kit/standards/planning-and-exploration.md#add-requirements-for-protected-planning-meaning). For roadmap strategy, emphasize the objective, sequencing rationale, dependencies, boundaries, and next usable states. Preserve the exact explanation, confirmation source, and authorized sequence in the existing roadmap review record and frozen scope packet. Reuse prior approval only when it covers the exact explanation and sequence; include conditional stable-review publication and cleanup when requested, without granting implementation authority. Include the step 0 candidate list and release request."
- Kit text before: "5. Before the first roadmap/support write, apply the planning standard's [protected-planning extension](../../../.openspec-kit/standards/planning-and-exploration.md#add-requirements-for-protected-planning-meaning). For roadmap strategy, emphasize the objective, sequencing rationale, dependencies, boundaries, and next usable states. Preserve the exact explanation, confirmation source, and authorized sequence in the existing roadmap review record and frozen scope packet. Reuse prior approval only when it covers the exact explanation and sequence; include conditional stable-review publication and cleanup when requested, without granting implementation authority."
- Rows: planning R133, R133a, R133b, R133c cite the old text; new R1231, R1231a, R1231b, R1231c
- Feeds: R133 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R133a (`out-of-scope:pointer`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R133b (`action:idea.propose-sequence/step:approve-sequence/ask`) → G20 → `action:idea.propose-sequence` (`K/framework.md:328`); `W/history/adopted-drafts/planning.mapping.md:74` (step `approve-sequence` (judge, deciding, Stop always)); R133c (`preamble:record-header`) → G81 → `preamble:record-header` (`K/framework.md:55`); register entries naming `idea.propose-sequence`, `record-header`: AD110, AD112, AD177, AD182
- Already read by: `W/conversion/routing/drift.md:101` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:191` (64424a6f → 137ebaa3); drift rows SD10

### SW8 · `.agents/skills/osgk-roadmap-develop/SKILL.md` › Authoring procedure: 3 paragraphs moved unchanged (¶7→¶8, ¶8→¶9, ¶9→¶10)
- Hunks: HK-planning-6, HK-planning-5
- Class: moved
- Kit text now: ¶8 "6. Apply only authorized mutations. Immediately before the existing owner confirmation, invoke the [same-context rewrite](../osgk-same-context-rewrite/SKILL.md) over the protected-meaning explanation. Before sending a new or materially …"; ¶9 "7. Validate the result and create the working `roadmap:` commit through Operations."; ¶10 "8. Hand the exact scope packet automatically to Review Preflight."
- Rows: planning R134, R134a, R134b, R135, R136 cite the old text; new R1232, R1232a, R1232b, R1233, R1234
- Feeds: R134 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R134a (`rule:owner.authority`) → G65 → `rule:owner.authority` (`K/framework.md:1802`); `W/history/adopted-drafts/planning.mapping.md:25` (step `approve-and-pursue-now` (judge, deciding, Stop always)); R134b (`superseded:M7`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R135 (`tool:one-commit`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R136 (`action:idea.propose-sequence/route:sequence-written`) → G21 → `action:idea.propose-sequence` (`K/framework.md:328`); `W/history/adopted-drafts/planning.mapping.md:79` (route `sequence written` → change.propose (review.sequence retired 2026-10-26)); register entries naming `owner.authority`, `idea.propose-sequence`: AD39, AD112, AD169, AD177, AD182
- Already read by: `W/conversion/routing/drift.md:101` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:191` (64424a6f → 137ebaa3); drift rows SD10

### SW9 · `.agents/skills/osgk-roadmap-develop/SKILL.md` › Preflight: new paragraph (“When entry is review-only, run Authoring step 0's …”)
- Hunks: HK-planning-7
- Class: added
- Kit text now: "When entry is review-only, run Authoring step 0's inventory. If it lists candidates, ask the owner separately for exact release; this is a standalone cleanup approval, not review authority. Clean only released candidates as in [Clean up released leftovers](#clean-up-released-leftovers); report the rest as kept."
- Rows: no planning row cites old text; new R1235
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:101` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:191` (64424a6f → 137ebaa3)

### SW10 · `.agents/skills/osgk-roadmap-develop/SKILL.md` › Publish and clean up: new section (3 paragraphs)
- Hunks: HK-planning-8
- Class: added
- Kit text now: § "Publish and clean up"; ¶1 "Every command below runs from a neutral checkout of the same repository other than the roadmap worktree: normally the checkout where the session started; the repository's primary checkout when the session started in the roadmap worktree."; ¶2 "When the command keeps the local default branch (for example because the invoking checkout has it checked out), report that outcome and its reason. It is a normal result. Do not create extra checkouts or worktrees to advance it."; ¶3 "Write each release file in the transport format of Operations' [Assess and clean integrated residue](../../../.openspec-kit/standards/operations-and-handoffs.md#assess-and-clean-integrated-residue), with a new operation ID. Leftovers from earlier sessions use owner release (`sourceKind: owner-release`) with the owner's exact approval as provenance. This roadmap's branch uses creator release (`same-operation`, with `creationIdentity` and `endOfUse: true`) when this session created it, and owner release otherwise. Delete the file when the operation ends."
- Rows: no planning row cites old text; new R1236, R1237, R1238, R1239
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:101` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:191` (64424a6f → 137ebaa3); drift rows SD10, SD11

### SW11 · `.agents/skills/osgk-roadmap-develop/SKILL.md` › Clean up released leftovers: new section (4 paragraphs)
- Hunks: HK-planning-8
- Class: added
- Kit text now: § "Clean up released leftovers"; ¶1 "1. Write the release file listing only leftovers the owner released."; ¶2 "2. For each, run `./osgk branch-cleanup --branch <name> --release-file <file> --operation-id <id> --json`."; ¶3 "3. Delete the release file. Record each result for the return."; ¶4 "This runs after approval whether or not publication happens. It never cleans this roadmap's branch."
- Rows: no planning row cites old text; new R1240, R1241, R1242, R1243, R1244
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:101` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:191` (64424a6f → 137ebaa3)

### SW12 · `.agents/skills/osgk-roadmap-develop/SKILL.md` › Publish: new section (7 paragraphs)
- Hunks: HK-planning-8
- Class: added
- Kit text now: § "Publish"; ¶1 "Use only after Review returns stable and the initial approval covers publication. Otherwise skip to Stop and return and report this roadmap's branch as kept and unpublished."; ¶2 "1. Complete steps 1–2 of Operations' [Publish reviewed roadmap-only work](../../../.openspec-kit/standards/operations-and-handoffs.md#publish-reviewed-roadmap-only-work)."; ¶3 "2. Run `./osgk integrate-paths --tip <R> --base <B> --expected-default <T> --json`. Require `ok` and confirm every reported path is inside the approved roadmap scope; otherwise stop, keep R pending and report the path."; ¶4 "3. Write the release file for this roadmap's branch."; ¶5 "4. Run `./osgk integrate --branch <roadmap branch> --tip <R> --base <B> --expected-default <T> --path <file> [--path <file> …] --release-file <file> --operation-id <id> --json`, with one `--path` per approved path."; ¶6 "5. Delete the release file."; ¶7 "Never substitute a manual `git merge` or `git push`. When `integrate` returns `stopped` or `partial`, R stays pending; report the command's reason."
- Rows: no planning row cites old text; new R1245, R1246, R1247, R1248, R1249, R1250, R1251, R1252
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:101` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:191` (64424a6f → 137ebaa3)

### SW13 · `.agents/skills/osgk-roadmap-develop/SKILL.md` › Stop and return: adds “Report each cleanup candidate and this roadmap's branch as removed, …”
- Hunks: HK-planning-9
- Class: modified
- Kit text now: "Return only stable roadmap strategy, one exact correction/decision, or concrete blocker. Report each cleanup candidate and this roadmap's branch as removed, or kept with the command's own reason, and the command's `localDefault` outcome. Without publication authority, report this roadmap's branch as kept and unpublished. Recommend one next governed action without starting it. End with the Governance footer."
- Kit text before: "Return only stable roadmap strategy, one exact correction/decision, or concrete blocker. Recommend one next governed action without starting it. End with the Governance footer."
- Rows: planning R155, R155a, R155b, R155c cite the old text; new R1253, R1253a, R1253b, R1253c
- Feeds: R155 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R155a (`preamble:blocked-route`) → G80 → `preamble:blocked-route` (`K/framework.md:24`); `W/history/adopted-drafts/planning.mapping.md:26` (step `write-intent` (act)), `W/history/adopted-drafts/planning.mapping.md:62` (step `investigate` (observe)); R155b (`routing-layer:entry-action`); `W/conversion/routing/held-rows.md:350` (placement adapter; drafts/routing.md › `routing.follow-up-outcomes` › "At the close"); R155c (`tool:one-commit`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); register entries naming `blocked-route`: AD26, AD154
- Already read by: `W/conversion/routing/drift.md:101` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:191` (64424a6f → 137ebaa3); drift rows SD11

### SW14 · `openspec/specs/roadmap-development/spec.md` › Requirement: Roadmap entry inventory is a numbered step with exact release: new requirement
- Hunks: HK-planning-10
- Class: added
- Kit text now: "Refining "Roadmap entry and integration invoke safe cleanup", Roadmap Develop SHALL run the entry inventory as a numbered step, list each merged `roadmap/*`, `improvement/*` and `change/*` candidate with tip, worktree and retention reason in the initial approval request, and ask for exact release."
- Rows: no planning row cites old text; new R1254
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:107` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:155` (64424a6f → 137ebaa3); drift rows SD10

### SW15 · `openspec/specs/roadmap-development/spec.md` › Requirement: Released leftovers are cleaned by exact branch: new requirement
- Hunks: HK-planning-10
- Class: added
- Kit text now: "Roadmap Develop SHALL clean each owner-released leftover with `./osgk branch-cleanup --branch` and a release file from a neutral checkout other than the roadmap worktree, independent of whether publication happens, and SHALL never clean the current roadmap branch this way."
- Rows: no planning row cites old text; new R1255
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:107` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:155` (64424a6f → 137ebaa3); drift rows SD10

### SW16 · `openspec/specs/roadmap-development/spec.md` › Requirement: Roadmap publication follows a numbered procedure: new requirement
- Hunks: HK-planning-10
- Class: added
- Kit text now: "Refining "Roadmap publication composes the shared direct integration command", Roadmap Develop SHALL complete the Operations publication checks, confirm each `./osgk integrate-paths` path is in the approved roadmap scope, and run `./osgk integrate` with `--release-file` and `--operation-id` from a neutral checkout other than the roadmap worktree. Manual `git merge` or `git push` SHALL NOT substitute."
- Rows: no planning row cites old text; new R1256
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:107` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:155` (64424a6f → 137ebaa3); drift rows SD11

### SW17 · `openspec/specs/roadmap-development/spec.md` › Requirement: Roadmap return reports every cleanup candidate: new requirement
- Hunks: HK-planning-10
- Class: added
- Kit text now: "Roadmap Develop's return SHALL report every cleanup candidate and the current roadmap branch as removed, or as kept with the command's own reason, and SHALL report the command's local default outcome. Without publication authority it SHALL report the roadmap branch as kept and unpublished."
- Rows: no planning row cites old text; new R1257
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:107` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:155` (64424a6f → 137ebaa3); drift rows SD11

## frame

### SW18 · `.openspec-kit/bin/integration-check.mjs` › (usage line): adds “[--practice <rehearsal-json>]”
- Hunks: HK-frame-1
- Class: modified
- Kit text now: "Usage: ./osgk integration-check run [--ref <commit>] [--declaration-from <commit>] [--practice <rehearsal-json>] [--json]"
- Kit text before: "Usage: ./osgk integration-check run [--ref <commit>] [--declaration-from <commit>] [--json]"
- Rows: frame R2326 cite the old text; new R2380
- Feeds: R2326 (`command:integration-check`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: none

### SW19 · `.openspec-kit/bin/paseo-workspace.mjs` › (usage line): adds “[--branch-prefix <segment>]”
- Hunks: HK-frame-14
- Class: modified
- Kit text now: "Usage: paseo-workspace.mjs --change <name> --checkpoint <sha> [--repository <path>] [--branch-prefix <segment>]"
- Kit text before: "Usage: paseo-workspace.mjs --change <name> --checkpoint <sha> [--repository <path>]"
- Rows: frame R406 cite the old text; new R2381
- Feeds: R406 (`command:worktree`) → G48 → `command:worktree` (`K/framework.md:2709`); `W/history/adopted-drafts/frame.mapping.md:79` (`worktree`); no register entry names `worktree`
- Already read by: `W/conversion/sessions/drift.md:105` (64424a6f → 137ebaa3); drift rows SD13

### SW20 · `.openspec-kit/standards/harness-workspaces.md` › Run and verify the transition: new paragraph (“A non-governed caller may pass `--branch-prefix <segment>` to …”)
- Hunks: HK-frame-33
- Class: added
- Kit text now: "A non-governed caller may pass `--branch-prefix <segment>` to provision `<segment>/<change>`; governed workflows never pass it, and `change/` remains the default."
- Rows: no frame row cites old text; new R2382
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows SD13

### SW21 · `.openspec-kit/standards/harness-workspaces.md` › Run and verify the transition: 8 paragraphs moved unchanged (¶3→¶4, ¶4→¶5, ¶5→¶6, ¶6→¶7, ¶7→¶8, ¶8→¶9, ¶9→¶10, ¶10→¶11)
- Hunks: HK-frame-33
- Class: moved
- Kit text now: ¶4 "The helper reports read-only Pi trust coverage as `result.piTrust` after `--apply` has resolved the worktree and on every destination `--verify-session`; trust never changes placement status. Handle that result as follows:"; ¶5 "- For `no-saved-decision` after provisioning, tell the owner once during that provisioning run that no saved decision covers the worktree. Name `piTrust.suggestedFolder`. Explain that the choice must be made when the destination session …"; ¶6 "- For `declined`, report the saved decline without asking again. For `unknown`, report that Pi trust could not be checked, also without asking again."; ¶7 "- Do not block the handoff or launch on any trust status. Destination `--verify-session` reports the status again; if the extension does not load, confirmation reports the corresponding recovery instruction."; ¶8 "- Never write `trust.json` or grant Pi trust on the owner's behalf."; ¶9 "At every change lifecycle mutation boundary, transfer precedes mutation placement for a Paseo-bound agent outside the canonical workspace. After Operations qualifies the exact repository, branch and checkpoint, do not create or adopt a …"; ¶10 "The destination, started manually or through an approved launch, invokes the helper with `--verify-session`. Its actual startup cwd and canonical `PASEO_AGENT_CWD` must equal the exact governed worktree in addition to generic Git …"; ¶11 "After the one create call, reconcile inventory and registered Git worktrees read-only for at most 120 seconds. Success requires one workspace whose worktree has the canonical branch and checkpoint. New-branch branch-off also requires …"
- Rows: frame R205, R206, R207, R208, R209, R210, R211, R212 cite the old text; new R2383, R2384, R2385, R2386, R2387, R2388, R2389, R2390
- Feeds: R205 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R206 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R207 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R208 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R209 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R210 (`command:worktree`) → G48 → `command:worktree` (`K/framework.md:2709`); `W/history/adopted-drafts/frame.mapping.md:79` (`worktree`); R211 (`command:worktree`) → G48 → `command:worktree` (`K/framework.md:2709`); `W/history/adopted-drafts/frame.mapping.md:79` (`worktree`); R212 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); no register entry names `worktree`
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows SD13

### SW22 · `.openspec-kit/standards/harness-workspaces.md` › Confirm the launch: adds “pass the yes as `--approval`”, drops “record `--approval-source launch-statement-yes` and `--owner-words`”
- Hunks: HK-frame-34
- Class: modified
- Kit text now: "| Setting | Default tier | Higher tier | | --- | --- | --- | | `always-ask` | State the local launch and pair, then obtain yes; pass the yes as `--approval` | Record `--escalation-approval`; that approval also confirms this launch | | `ask-on-escalation` | Launch the configured pair | Record `--escalation-approval` | | `always-external` | Return the manual or External Advisory packet; do not start | Same |"
- Kit text before: "| Setting | Default tier | Higher tier | | --- | --- | --- | | `always-ask` | State the local launch and pair, then obtain yes; record `--approval-source launch-statement-yes` and `--owner-words` | Record `--escalation-approval`; that approval also confirms this launch | | `ask-on-escalation` | Launch the configured pair | Record `--escalation-approval` | | `always-external` | Return the manual or External Advisory packet; do not start | Same |"
- Rows: frame R230 cite the old text; new R2391
- Feeds: R230 (`command:session-launch`) → G46 → `command:session-launch` (`K/framework.md:2675`); `W/history/adopted-drafts/frame.mapping.md:77` (`session-launch`); no register entry names `session-launch`
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR5, SD1

### SW23 · `.openspec-kit/standards/harness-workspaces.md` › Confirm the launch: 4 new paragraphs (“Original request words alone do not confirm a …”)
- Hunks: HK-frame-35
- Class: added
- Kit text now: ¶3 "Original request words alone do not confirm a default-tier `always-ask` launch."; ¶4 "- Under `ask-on-escalation`, a lifecycle start may omit `--approval`. The packet header then records automatic provenance: `no launch approval needed under ask-on-escalation`, plus any escalation approval words. Pass `--note "<context>"` to name the covering act; the header shows it as an agent note."; ¶5 "- Non-change and work starts, and every start under `always-ask`, pass the owner's words once as `--approval "<words>"` (optional `--note`). The helper records them in the packet."; ¶6 "- `approval-missing` means: pass the existing request or recorded approval words. Ask the owner only for a session you start on your own outside governed work or an established procedure."
- Rows: no frame row cites old text; new R2392, R2393, R2394, R2395
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR5, SD1

### SW24 · `.openspec-kit/standards/harness-workspaces.md` › Who approves which launch: new section (0 paragraphs)
- Hunks: HK-frame-35
- Class: added
- Kit text now: "Who approves which launch"
- Rows: no frame row cites old text; new R2396
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR4

### SW25 · `.openspec-kit/standards/harness-workspaces.md` › Who approves which launch: adds “stated launch (`always-ask`) or an escalation approval | that launch …”, drops “Plan Review's start of Execute for that plan (record `--approval-source …”
- Hunks: HK-frame-35, HK-frame-38
- Class: modified
- Kit text now: "| Owner act | Covers | | --- | --- | | Confirmed planning meaning (Change Initiate) | provisioning and the Initiate continuation | | Confirmed plan or execution authority | every launch the plan names: Execute, the escalation to Plan Review and the return to the planner | | Approved transition into a lifecycle workflow (for example completion) | that workflow's launch | | Owner request to start a session ("start a session for X") | that launch, including its command and the task text the agent writes from the request (labelled as agent-written) | | Yes to a stated launch (`always-ask`) or an escalation approval | that launch | | Isolated-review route choice or role setting | that dispatch |"
- Kit text before: "1. Identify approval: an explicit lifecycle-session request; Initiate's confirmed planning meaning (including provisioning and continuation); the plan's confirmed execution authority, which covers Execute's escalation to Plan Review and Plan Review's start of Execute for that plan (record `--approval-source plan-confirmation` and the owner's confirmation words); the review's local/external choice or configured review role; the owner's approval of the transition into the destination lifecycle workflow (for example, a direction to complete accepted work; record `--approval-source` with that approval and its words); or yes to a handoff offer. Apply [Model roles](#model-roles), including `always-ask`. When no source applies, no or silence means manual handoff, no launch."
- Rows: frame R243 cite the old text; new R2397
- Feeds: R243 (`command:session-launch`) → G46 → `command:session-launch` (`K/framework.md:2675`); `W/history/adopted-drafts/frame.mapping.md:77` (`session-launch`); no register entry names `session-launch`
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR4

### SW26 · `.openspec-kit/standards/harness-workspaces.md` › Who approves which launch: adds “or a yes, or a plan that names it. Escalation …”, drops “default-tier `always-ask` launch.”
- Hunks: HK-frame-35
- Class: modified
- Kit text now: "A non-change launch needs an owner request or a yes, or a plan that names it. Escalation to a higher tier needs its own approval. An explicit owner-named pair counts as approval and bypasses this table. Escalation is a situational recommendation with reasons, never automatic; every escalation needs owner approval. For isolated review, selection order is controlling plan → current Direction → review role under this setting → local-or-external question. Under `always-ask`, state the local pair and offer external as the alternative. If no usable role exists, recommend an available pair with a task-based reason, list alternatives and ask; do not launch until selected."
- Kit text before: "Original request words alone do not confirm a default-tier `always-ask` launch. An explicit owner-named pair counts as approval and bypasses this table. Escalation is a situational recommendation with reasons, never automatic; every escalation needs owner approval. For isolated review, selection order is controlling plan → current Direction → review role under this setting → local-or-external question. Under `always-ask`, state the local pair and offer external as the alternative. If no usable role exists, recommend an available pair with a task-based reason, list alternatives and ask; do not launch until selected."
- Rows: frame R231 cite the old text; new R2398
- Feeds: R231 (`command:model-roles`) → G40 → `command:model-roles` (`K/framework.md:2505`); `W/history/adopted-drafts/frame.mapping.md:65` (`model-roles`); register entries naming `model-roles`: AD48, AD259
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR4

### SW27 · `.openspec-kit/standards/harness-workspaces.md` › Who approves which launch: 3 paragraphs moved unchanged (¶4→¶3, ¶5→¶4, ¶6→¶5, from Confirm the launch)
- Hunks: HK-frame-34, HK-frame-35, HK-frame-38
- Class: moved
- Kit text now: ¶3 "Before composing the launch statement, inspect the configuration and live IDs without starting or changing a session:"; ¶4 "```sh node .openspec-kit/bin/session-handoff.mjs profile --entry <osgk-skill> node .openspec-kit/bin/session-handoff.mjs profile --kind plan ```"; ¶5 "The preview lists the layers it read and the layer that supplied each tier and `launch-approval`. An owner-named pair reports `owner-named` and no layer."
- Rows: frame R232, R233, R2310 cite the old text; new R2399, R2400, R2401
- Feeds: R232 (`command:model-roles`) → G40 → `command:model-roles` (`K/framework.md:2505`); `W/history/adopted-drafts/frame.mapping.md:65` (`model-roles`); R233 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R2310 (`command:model-roles`) → `command:model-roles` (`K/framework.md:2505`); `W/history/adopted-drafts/frame.mapping.md:141` (KM-3); register entries naming `model-roles`: AD48, AD259
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR4

### SW28 · `.openspec-kit/standards/harness-workspaces.md` › Owner-approved session launch: adds “limit and give the owner the packet; never use `paseo …”, drops “owner's words; a plan confirmation or lifecycle transition never approves …”
- Hunks: HK-frame-36, HK-frame-37
- Class: modified
- Kit text now: "Use `.openspec-kit/bin/session-handoff.mjs` for eligible fresh-session change-lifecycle handoffs into the verified change workspace, and for Roadmap Develop and Improvement Capture launches into the project's default workspace. Start every session through the helper. When a limit in [Helper limits](#helper-limits) stops it, report the limit and give the owner the packet; never use `paseo send` (except through the helper's return routes) or a direct `paseo run`. Apply the configured `launch-approval` policy in [Model roles](#model-roles) first. A fresh session is used on entry into Change Initiate, Change Execute, and Change Complete from Change Review. Plan-changing work from Execute goes back to the change's planner (see [Return to the planner](#return-to-the-planner)). When the owner has approved the transition into that workflow, a default-tier `ask-on-escalation` launch starts without a separate question; otherwise offer it. An explicit request for a fresh planner session is also covered. A request for an independent Plan or Change Review is not a session launch: the current session dispatches one isolated reviewer under [Classify the review scope and choose Stage 1](review-and-response.md#classify-the-review-scope-and-choose-stage-1). A Roadmap Develop or Improvement Capture launch is a side launch through the helper's non-change form (step 4); approval follows the table above, and under `always-ask` the agent first states the launch and pair. It lands in the primary checkout's `default`/`local` workspace and only while that checkout is on the `origin/HEAD` branch, whatever checkout the caller is in; otherwise the helper returns the manual handoff. It sets no role labels, closes no session and never returns to a planner. The source session reports the launch (session, workspace, status) and continues its own workflow."
- Kit text before: "Use `.openspec-kit/bin/session-handoff.mjs` for eligible fresh-session change-lifecycle handoffs into the verified change workspace, and for Roadmap Develop and Improvement Capture launches into the project's default workspace. When the helper cannot start a needed session, an approved direct `paseo run` always passes `--workspace <id>` and is checked afterwards with `paseo inspect <id> --json` (the *Offered direct launch* paragraph below has the rule). Apply the configured `launch-approval` policy in [Model roles](#model-roles) first. A fresh session is used on entry into Change Initiate, Change Execute, and Change Complete from Change Review. Plan-changing work from Execute goes back to the change's planner (see [Return to the planner](#return-to-the-planner)). When the owner has approved the transition into that workflow, a default-tier `ask-on-escalation` launch starts without a separate question; otherwise offer it. An explicit request for a fresh planner session is also covered. A request for an independent Plan or Change Review is not a session launch: the current session dispatches one isolated reviewer under [Classify the review scope and choose Stage 1](review-and-response.md#classify-the-review-scope-and-choose-stage-1). A Roadmap Develop or Improvement Capture launch is a side launch through the helper's non-change form (step 4). Its approval is an explicit owner request for that target's session or a yes to one launch offer, recorded with the owner's words; a plan confirmation or lifecycle transition never approves it. Under `launch-approval: ask-on-escalation` that request or yes is the whole approval. Under `always-ask` the agent first states the launch and pair, then records the owner's yes as `--approval-source launch-statement-yes`, as for lifecycle launches; `owner-request` alone is refused. It lands in the primary checkout's `default`/`local` workspace and only while that checkout is on the `origin/HEAD` branch, whatever checkout the caller is in; otherwise the helper returns the manual handoff. It sets no role labels, closes no session and never returns to a planner. The source session reports the launch (session, workspace, status) and continues its own workflow."
- Rows: frame R2311, R2311a, R2311b, R2311c, R2311d, R2311e, R2311f, R2311g, R2311h cite the old text; new R2402, R2402a, R2402b, R2402c, R2402d, R2402e, R2402f, R2402g, R2402h
- Feeds: R2311 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R2311a (`command:session-launch`) → `command:session-launch` (`K/framework.md:2675`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); R2311b (`routing-layer:owner-messages`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); `W/conversion/routing/held-rows.md:301` (placement governance-today; v1: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch ¶1`; design: A6b), `W/conversion/sessions/rows.md:9` (home drafted; `drafts/sessions.md`, `sessions.launches` › "Where a session runs" and "A session outside a route"; the session is the idea's planner session: `sessions.planner-session` › "An idea has one too"); R2311c (`routing-layer:owner-messages`); `W/conversion/routing/held-rows.md:302` (placement governance-today; v1: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch ¶1`; design: A6b; the cited text changed since `64424a6f`, current text: DR2 (`drift.md`)), `W/conversion/sessions/rows.md:10` (home drafted; `drafts/sessions.md`, command `session` › "What `start` does" (steps 5 and 6: the place is checked before the packet is delivered); the `paseo` commands go with the direct run (DR2)); R2311d (`command:session-launch`) → `command:session-launch` (`K/framework.md:2675`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); R2311e (`superseded:M3`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R2311f (`command:session-launch`) → `command:session-launch` (`K/framework.md:2675`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); R2311g (`superseded:M3`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R2311h (`routing-layer:owner-messages`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); `W/conversion/routing/held-rows.md:303` (placement governance-today; v1: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch ¶1`; design: A6b; the cited text changed since `64424a6f`, current text: DR4 (`drift.md`)), `W/conversion/sessions/rows.md:11` (home drafted; `drafts/sessions.md`, `sessions.launches` › "Who approves which launch" (the sentence after its table keeps the exclusion: entering an action or approving a route never covers a session outside any route), "The launch setting" and "Where a session runs"; its clause "sets no role labels … never returns to a planner" is not carried (`drafts/sessions.mapping.md`, departure D3)); no register entry names `session-launch`
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR10, SD3, SD9

### SW29 · `.openspec-kit/standards/harness-workspaces.md` › Owner-approved session launch: new paragraph (“1. Identify approval from the table and apply …”)
- Hunks: HK-frame-38
- Class: added
- Kit text now: "1. Identify approval from [the table](#who-approves-which-launch) and apply [Model roles](#model-roles), including `always-ask`. When none applies, no or silence means manual handoff, no launch."
- Rows: no frame row cites old text; new R2403
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR10, SD3, SD9

### SW30 · `.openspec-kit/standards/harness-workspaces.md` › Owner-approved session launch: paragraph removed (“Once `start` has returned, never run it again …”)
- Hunks: HK-frame-40
- Class: removed
- Kit text now: none (removed)
- Kit text before: "Once `start` has returned, never run it again for the same work; if its output cannot be read, inspect it or ask the owner instead of retrying."
- Rows: frame R2313 cite the old text; no new row
- Feeds: R2313 (`command:session-launch`) → `command:session-launch` (`K/framework.md:2675`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); no register entry names `session-launch`
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR10, SD3, SD9

### SW31 · `.openspec-kit/standards/harness-workspaces.md` › Owner-approved session launch: adds “[--approval '<owner words>']”, drops “--owner-words <words> --handoff <handoff>”
- Hunks: HK-frame-39
- Class: modified
- Kit text now: "```sh node .openspec-kit/bin/session-handoff.mjs start --entry <osgk-skill> \ [--model <model> --thinking <level>] [--approval "<owner words>"] \ [--note "<context>"] [--feedback-file <f>] \ [--tier first-line|extraordinary] [--escalation-approval <words>] ```"
- Kit text before: "```sh node .openspec-kit/bin/session-handoff.mjs start --entry <osgk-skill> \ [--model <model> --thinking <level>] --approval-source <source> \ --owner-words <words> --handoff <handoff> [--feedback-file <f>] \ [--tier first-line|extraordinary] [--escalation-approval <words>] ```"
- Rows: frame R247 cite the old text; new R2404
- Feeds: R247 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR10, SD3, SD9

### SW32 · `.openspec-kit/standards/harness-workspaces.md` › Owner-approved session launch: new paragraph (“The helper checks the whole call before any …”)
- Hunks: HK-frame-40
- Class: added
- Kit text now: "The helper checks the whole call before any Paseo command. A refusal with `attempts: []` launched nothing and lists every problem with a `correctedCommand`; correct the call from it and run it again under the same approval, up to 3 calls in total. When a start may have happened (`ambiguous`, `launch-outcome-unknown` or unreadable output), do not rerun at once: wait at least 60 s, list `paseo ls --all --json`, and look for the reported marker (the title's `[marker]`). If a session carries it, report it and do not rerun; only when none exists rerun, which counts as the next call. For `host-memory-insufficient`, close one of your own finished sessions with `close-source` and retry within the same limit. After 3 calls, or on a documented limit, report the cause and the packet. A correction never changes provider, model, thinking, workspace, task, approval meaning or the review values `--coverage`, `--round`, `--owner-decision`, `--owner-request` and `--baseline`. `--help` prints usage."
- Rows: no frame row cites old text; new R2405
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR10, SD3, SD9

### SW33 · `.openspec-kit/standards/harness-workspaces.md` › Owner-approved session launch: adds “disclaimers; the”, drops “words, the handoff point”
- Hunks: HK-frame-40
- Class: modified
- Kit text now: "Supply only what the receiving workflow needs: the owner's actual words and, where the receiver accepts them, specific questions, issues or initial ideas. Don't carry forward the sending workflow's limits, gates or disclaimers; the receiver takes its authority from its own skill, recorded approvals and repository policy."
- Kit text before: "Supply only what the receiving workflow needs: the owner's actual words, the handoff point and, where the receiver accepts them, specific questions, issues or initial ideas for it. Don't carry forward the sending workflow's own limits, gates or disclaimers. The receiver takes its authority and restrictions from its own skill, recorded approvals and repository policy."
- Rows: frame R2371 cite the old text; new R2406
- Feeds: R2371 (`preamble:context-rules`) → `preamble:context-rules` (`K/framework.md:41`); `W/history/adopted-drafts/frame.mapping.md:140` (KM-2); no register entry names `context-rules`
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR10, SD3, SD9

### SW34 · `.openspec-kit/standards/harness-workspaces.md` › Owner-approved session launch: adds “For a roadmap or improvement session, run the non-change form …”, drops “The manual handoff”
- Hunks: HK-frame-41
- Class: modified
- Kit text now: "The helper composes the packet from these fields; it refuses free caller text. The packet only routes the session: this approval header, then `Invoke the <entry> skill (.agents/skills/<entry>/SKILL.md) for target <name>.` It restates no scope, files, tasks, procedure or plan content; the receiver's Governance and skill take those from the repository. Change Initiate alone adds a reference to its source session (Paseo agent, Pi session ID and file, read from the environment), because the confirmed meaning, the discovery behind it and any External Governed Work Packet are only there; without a readable session file the manual handoff applies. When it starts a planner or an executor, the helper adds a "Source session close" section naming older idle sessions of that role. Owner feedback the owner asks the receiver to assess may follow verbatim. For a roadmap or improvement session, run the non-change form from any checkout of the project; the target is named, not derived from the branch:"
- Kit text before: "The helper composes the packet from these fields; it refuses free caller text. The packet only routes the session: this approval header, then `Invoke the <entry> skill (.agents/skills/<entry>/SKILL.md) for target <name>.` It restates no scope, files, tasks, procedure or plan content; the receiver's Governance and skill take those from the repository. Change Initiate alone adds a reference to its source session (Paseo agent, Pi session ID and file, read from the environment), because the confirmed meaning, the discovery behind it and any External Governed Work Packet are only there; without a readable session file the manual handoff applies. When it starts a planner or an executor, the helper adds a "Source session close" section naming older idle sessions of that role. Owner feedback the owner asks the receiver to assess may follow verbatim. The manual handoff is the same packet."
- Rows: frame R2372, R2314 cite the old text; new R2407, R2407a, R2407b
- Feeds: R2372 (`command:session-launch`) → `command:session-launch` (`K/framework.md:2675`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); R2314 (`routing-layer:owner-messages`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); `W/conversion/routing/held-rows.md:304` (placement governance-today; v1: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch ¶15`; design: A6b), `W/conversion/sessions/rows.md:12` (home drafted; `drafts/sessions.md`, command `session` › "`start`" (the target is named in the call, never derived from the caller's branch)); no register entry names `session-launch`
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR10, SD3, SD9

### SW35 · `.openspec-kit/standards/harness-workspaces.md` › Owner-approved session launch: adds “--approval '<owner words>'”, drops “--approval-source <owner-request|offer-yes|launch-statement-yes> \ --owner-words <words> --handoff <handoff>”
- Hunks: HK-frame-42
- Class: modified
- Kit text now: "```sh node .openspec-kit/bin/session-handoff.mjs start \ --entry osgk-improvement-capture|osgk-roadmap-develop --target <name> \ [--model <model> --thinking <level>] --approval "<owner words>" ```"
- Kit text before: "```sh node .openspec-kit/bin/session-handoff.mjs start \ --entry osgk-improvement-capture|osgk-roadmap-develop --target <name> \ [--model <model> --thinking <level>] --approval-source <owner-request|offer-yes|launch-statement-yes> \ --owner-words <words> --handoff <handoff> ```"
- Rows: frame R2315 cite the old text; new R2408
- Feeds: R2315 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR10, SD3, SD9

### SW36 · `.openspec-kit/standards/harness-workspaces.md` › Owner-approved session launch: adds “the approval is”, drops “Use `owner-request` or `offer-yes` under `ask-on-escalation`; under”
- Hunks: HK-frame-43
- Class: modified
- Kit text now: "Under `always-ask` the approval is the owner's yes to your stated launch."
- Kit text before: "Use `owner-request` or `offer-yes` under `ask-on-escalation`; under `always-ask` use `launch-statement-yes` with the owner's yes to your stated launch."
- Rows: frame R2316 cite the old text; new R2409
- Feeds: R2316 (`routing-layer:owner-messages`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); `W/conversion/routing/held-rows.md:305` (placement governance-today; v1: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch ¶17`; design: A6b; the cited text changed since `64424a6f`, current text: DR4 (`drift.md`)), `W/conversion/sessions/rows.md:13` (home drafted; `drafts/sessions.md`, `sessions.launches` › "The launch setting" and "Record the approval once")
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR10, SD3, SD9

### SW37 · `.openspec-kit/standards/harness-workspaces.md` › Owner-approved session launch: new paragraph (“Change Initiate takes the same `--target <name>` from …”)
- Hunks: HK-frame-43
- Class: added
- Kit text now: "Change Initiate takes the same `--target <name>` from any checkout, including the default branch, where no change branch exists to derive it from. With one registered `change/<name>` worktree at the default-branch commit (the state straight after provisioning), the helper binds the change, branch and checkpoint from it and launches there. With none, it launches into the default workspace and the receiving Initiate provisions the branch and worktree. The approval is Initiate's usual approval of the confirmed planning meaning, and the source-session reference stays required."
- Rows: no frame row cites old text; new R2410
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR10, SD3, SD9

### SW38 · `.openspec-kit/standards/harness-workspaces.md` › Owner-approved session launch: adds “osgk-improvement-capture|osgk-roadmap-develop|osgk-change-initiate”, drops “osgk-improvement-capture|osgk-roadmap-develop”
- Hunks: HK-frame-44
- Class: modified
- Kit text now: "```sh cd <other project's primary checkout> && node .openspec-kit/bin/session-handoff.mjs start \ --entry osgk-improvement-capture|osgk-roadmap-develop|osgk-change-initiate --target <name> … ```"
- Kit text before: "```sh cd <other project's primary checkout> && node .openspec-kit/bin/session-handoff.mjs start \ --entry osgk-improvement-capture|osgk-roadmap-develop --target <name> … ```"
- Rows: frame R2318 cite the old text; new R2411
- Feeds: R2318 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR10, SD3, SD9

### SW39 · `.openspec-kit/standards/harness-workspaces.md` › Owner-approved session launch: adds “<name>`,”, drops “in place of the change (`for <improvement|roadmap> <name>`”
- Hunks: HK-frame-45
- Class: modified
- Kit text now: "Its packet is the same routing header with `for <improvement|roadmap> <name>` instead of `for change <name>`, the primary checkout's branch and commit, and the source-session reference when readable."
- Kit text before: "Its packet is the same routing header with `for <improvement|roadmap> <name>` in place of the change (`for <improvement|roadmap> <name>` instead of `for change <name>`), the primary checkout's branch and commit, and the source-session reference when readable."
- Rows: frame R2320 cite the old text; new R2412
- Feeds: R2320 (`routing-layer:owner-messages`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); `W/conversion/routing/held-rows.md:308` (placement governance-today; v1: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch ¶21`; design: A6b; the cited sentence was shortened since `64424a6f`, same duty (`drift.md`)), `W/conversion/sessions/rows.md:16` (home drafted; `drafts/sessions.md`, command `session` › "The packet")
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR10, SD3, SD9

### SW40 · `.openspec-kit/standards/harness-workspaces.md` › Owner-approved session launch: adds “'<owner words>'[ (<note>)],”, drops “<approval source> ('<owner words>') at <handoff>,”
- Hunks: HK-frame-46
- Class: modified
- Kit text now: "```text Launch approval: "<owner words>"[ (<note>)], for change <name> (submit `--target <name>`) / <authorized entry> at <branch>@<checkpoint> in workspace <id>. Provider/model/reasoning requested: pi | <provider>, <pair | unspecified>. Selection: <source>; role <role | none>; tier <tier>. This approval covers this handoff only. Verify your placement matches, then run your own Governance and admission checks; if anything disagrees, ask the owner. ```"
- Kit text before: "```text Launch approval: <approval source> ("<owner words>") at <handoff>, for change <name> (submit `--target <name>`) / <authorized entry> at <branch>@<checkpoint> in workspace <id>. Provider/model/reasoning requested: pi | <provider>, <pair | unspecified>. Selection: <source>; role <role | none>; tier <tier>. This approval covers this handoff only. Verify your placement matches, then run your own Governance and admission checks; if anything disagrees, ask the owner. ```"
- Rows: frame R2373 cite the old text; new R2413
- Feeds: R2373 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR10, SD3, SD9

### SW41 · `.openspec-kit/standards/harness-workspaces.md` › Return to the planner: adds “These two return routes (to a change's planner, and `return` …”, drops “This is”
- Hunks: HK-frame-47
- Class: modified
- Kit text now: "When this change's labelled executor starts `--entry osgk-plan-review` or `--entry osgk-change-review`, the helper looks for the change's planner after the checkpoint, worktree and workspace checks. If exactly one live, idle `pi` planner of this change runs in this worktree, the helper sends it the packet once with `paseo send` and reports `returned`. It starts no session, runs no memory admission and keeps the planner's model pair. These two return routes (to a change's planner, and `return` to a work identity's planner) are the only `paseo send` to an existing session that an agent may cause."
- Kit text before: "When this change's labelled executor starts `--entry osgk-plan-review` or `--entry osgk-change-review`, the helper looks for the change's planner after the checkpoint, worktree and workspace checks. If exactly one live, idle `pi` planner of this change runs in this worktree, the helper sends it the packet once with `paseo send` and reports `returned`. It starts no session, runs no memory admission and keeps the planner's model pair. This is the only `paseo send` to an existing session that an agent may cause."
- Rows: frame R264 cite the old text; new R2414
- Feeds: R264 (`superseded:M3`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3)

### SW42 · `.openspec-kit/standards/harness-workspaces.md` › Return to the planner: adds “the owner's yes as `--approval`.”, drops “`launch-statement-yes`.”
- Hunks: HK-frame-48
- Class: modified
- Kit text now: "The `launch-approval` setting applies as for a launch. `always-external` never returns. `always-ask` returns only with the owner's yes as `--approval`. An owner-named pair bypasses neither. A failed send reports `ambiguous`, is not retried, and returns the manual packet."
- Kit text before: "The `launch-approval` setting applies as for a launch. `always-external` never returns. `always-ask` returns only with `launch-statement-yes`. An owner-named pair bypasses neither. A failed send reports `ambiguous`, is not retried, and returns the manual packet."
- Rows: frame R265 cite the old text; new R2415
- Feeds: R265 (`superseded:M3`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3)

### SW43 · `.openspec-kit/standards/harness-workspaces.md` › Return to the planner: adds “`planner-wrong-worktree` (change route only; a work return accepts any worktree …”, drops “`planner-wrong-worktree`,”
- Hunks: HK-frame-49
- Class: modified
- Kit text now: "Otherwise the helper starts a fresh labelled planner as before and adds `plannerFallback` with one reason: `planner-not-found`, `planner-ambiguous`, `planner-busy` (no waiting), `planner-wrong-worktree` (change route only; a work return accepts any worktree of the same repository), `planner-provider-mismatch`, `planner-lookup-failed`, or `fresh-planner-owner-request` when the start carries `--fresh-planner owner-request`. A returned packet is an automatic lifecycle handoff: the planner re-runs placement and Governance and takes authority only from the packet's recorded approval."
- Kit text before: "Otherwise the helper starts a fresh labelled planner as before and adds `plannerFallback` with one reason: `planner-not-found`, `planner-ambiguous`, `planner-busy` (no waiting), `planner-wrong-worktree`, `planner-provider-mismatch`, `planner-lookup-failed`, or `fresh-planner-owner-request` when the start carries `--fresh-planner owner-request`. A returned packet is an automatic lifecycle handoff: the planner re-runs placement and Governance and takes authority only from the packet's recorded approval."
- Rows: frame R266 cite the old text; new R2416
- Feeds: R266 (`superseded:M3`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: none

### SW44 · `.openspec-kit/standards/harness-workspaces.md` › Work transitions inside a stage: paragraph removed (“Always use the helper for governed work and …”)
- Hunks: HK-frame-52
- Class: removed
- Kit text now: none (removed)
- Kit text before: "Always use the helper for governed work and handoffs when a lifecycle, non-change or work launch fits, and never use direct Paseo commands to get around it."
- Rows: frame R2323 cite the old text; no new row
- Feeds: R2323 (`command:session-launch`) → `command:session-launch` (`K/framework.md:2675`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); no register entry names `session-launch`
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR7, SD5

### SW45 · `.openspec-kit/standards/harness-workspaces.md` › Work transitions inside a stage: paragraph removed (“**Offered direct launch.** When the owner asks for …”)
- Hunks: HK-frame-52
- Class: removed
- Kit text now: none (removed)
- Kit text before: "**Offered direct launch.** When the owner asks for a handoff or new session that the helper cannot start, or when a new session would help fulfil the owner's request, consider whether a direct `paseo run` would work. If it would, offer it without waiting to be asked. State exactly what the session will do (workspace, workflow and target), the full prompt it will receive, and the provider, model and thinking level, with a recommendation. Then ask for approval. The raw command need not be shown. One offer may list several sessions. Run only the approved launches, each exactly as described. Take the intended workspace's identity from `paseo workspace ls --json` and always pass `--workspace <id>`; Paseo otherwise uses the caller's own workspace and ignores `--cwd`. Before sending anything, run `paseo inspect <id> --json` and compare its `Cwd` with the intended workspace's cwd. On a mismatch, run `paseo stop <id>`, send it nothing and report the mismatch to the owner. If the owner declines or does not answer, return the prompt for the owner to start. The launched session establishes its own Governance and admission and inherits no authority. `paseo send` to an existing session remains prohibited, except through the helper's return route to the change's planner."
- Rows: frame R2324 cite the old text; no new row
- Feeds: R2324 (`routing-layer:owner-messages`); `W/conversion/routing/held-rows.md:309` (placement governance-today; v1: `.openspec-kit/standards/harness-workspaces.md#Work transitions inside a stage ¶6`; design: A6b; the cited text changed since `64424a6f`, current text: DR2 (`drift.md`)), `W/conversion/sessions/rows.md:17` (home drafted; `drafts/sessions.md`, `sessions.launches` › "A session outside a route" and "The new session's label"; the check of the place: command `session` › "What `start` does")
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR7, SD5

### SW46 · `.openspec-kit/standards/harness-workspaces.md` › Work sessions: new section (3 paragraphs)
- Hunks: HK-frame-50
- Class: added
- Kit text now: § "Work sessions"; ¶1 "A project that orchestrates its own work sessions can use the same route under a work identity it chooses. `start --work --work-id <id>` labels the session it starts `osgk-work=<id>` and `osgk-role=<role>` (`--role`, or `worker`), never `osgk-change`, so change routes and `close-source` never see it."; ¶2 "The session that launches the work is its planner. Before launching a worker (any role except `planner`), `start --work --work-id <id>` labels the calling session `osgk-work-planner-<id>=yes`, confirms it, and then launches. The id is in the label key because Paseo replaces a label with the same key, so one session can plan several work ids. The label leaves the caller's other labels alone, so a change executor keeps `osgk-role=executor` and `close-source` and the change routes are unaffected. An existing live planner for the id in the target workspace's repository is kept and nothing is labelled. If no planner is registered and the caller cannot be labelled (no `PASEO_AGENT_ID`, a caller that cannot be inspected or runs outside the target workspace's Git repository, an unconfirmed label, or a failed lookup), the helper starts nothing and refuses with `work-planner-not-registered` and `manualHandoff`. `--role planner` starts a planner session and does not label the caller. `mark-planner --work-id <id>` adds the calling session as a planner: it adds the same label on any branch, with no role conflict, for a session whose cwd is the current worktree. It does not remove any other planner, so marking a second session for an id that already has a registered planner (for example the launcher) makes returns `planner-ambiguous`. A session that should receive the return should launch the work itself, or mark itself before any launch. Existing planners labelled `osgk-work=<id>` and `osgk-role=planner` keep working."; ¶3 "A worker then runs `node .openspec-kit/bin/session-handoff.mjs return --work-id <id> --packet-file <f> [--approval "<owner words>"]`. The helper composes a work-return packet around the file text and finds the planner by either label style, counting only agents whose cwd is in the same Git repository (same Git common directory) as the returning session, and an agent with both styles once. The planner may run in any worktree of that repository; a planner in another repository is not found. The helper then delivers through the change route's planner checks (exactly one, `pi`, idle), `launch-approval` rules and single send. The change route keeps its exact-worktree check. Only `planner-not-found` with `--approval` starts one fresh `planner` session (`plannerFallback: planner-not-found`); every other reason starts nothing and returns `manualHandoff`, so a return never starts a planner while one is found. Concurrent approved returns are not serialized: two that both find no planner can each start one. Consumer contract: the planner, including a change executor that launched the work, must end its turn after launching work and wait for the return without polling, because a busy planner is a reported fallback, never a wait."
- Rows: no frame row cites old text; new R2417, R2418, R2419, R2420
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR8

### SW47 · `.openspec-kit/standards/harness-workspaces.md` › Work transitions inside a stage: adds “[--task-source owner|agent] [--workspace <registered workspace cwd>] [--work-id <id>]”, drops “--owner-words <words> --handoff <handoff>”
- Hunks: HK-frame-51
- Class: modified
- Kit text now: "```sh node .openspec-kit/bin/session-handoff.mjs start --work --task-file <f> \ (--role <role> | --model <model> --thinking <level>) --approval "<owner words>" \ [--task-source owner|agent] [--workspace <registered workspace cwd>] [--work-id <id>] ```"
- Kit text before: "```sh node .openspec-kit/bin/session-handoff.mjs start --work --task-file <f> \ --model <model> --thinking <level> --approval-source <source> \ --owner-words <words> --handoff <handoff> ```"
- Rows: frame R271 cite the old text; new R2421
- Feeds: R271 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR7, SD5

### SW48 · `.openspec-kit/standards/harness-workspaces.md` › Work transitions inside a stage: adds “with `--thinking`; when neither is clear from the request, ask …”, drops “`--thinking` remain required. All launch safeguards above apply.”
- Hunks: HK-frame-52
- Class: modified
- Kit text now: "The packet is a work-session header (not a lifecycle handoff; the receiver establishes its own frame), the task under *Owner-approved task* (`--task-source owner`) or *Task (written by the agent from the owner's request)* (default), and the source-session reference. Show the owner the task text before launch only when the owner did not ask for that session. Model: pass `--role <role>` (the role's default tier) or `--model` with `--thinking`; when neither is clear from the request, ask once. `--workspace` takes the cwd of any existing registered Paseo workspace, including another project's; the helper starts the session there, inspects its identity and only then sends the packet. `--role` also resolves project roles (such as `planner`, `reviewer`, `worker`) defined in the project's `.osgk/model-roles.yaml`."
- Kit text before: "The packet is a work-session header (not a lifecycle handoff; the receiver establishes its own frame), the task under *Owner-approved task*, and the source-session reference. Ask for the model/reasoning pair before every work launch; reuse an earlier pair only when the owner says so. Both `--model` and `--thinking` remain required. All launch safeguards above apply."
- Rows: frame R2375 cite the old text; new R2422
- Feeds: R2375 (`command:session-launch`) → `command:session-launch` (`K/framework.md:2675`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); no register entry names `session-launch`
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR7, SD5

### SW49 · `.openspec-kit/standards/harness-workspaces.md` › Work transitions inside a stage: adds “agent; `return` sends to one work identity's planner.”, drops “`profile`; a non-change `start` takes `--target <name>`.”
- Hunks: HK-frame-53, HK-frame-54
- Class: modified
- Kit text now: "The helper exposes `start`, `wait`, `collect`, `end`, `detach`, `close-source`, `mark-planner`, `return` and read-only `profile`. `manual` returns the complete packet without Paseo effects. Paseo supports `start`, `close-source`, `mark-planner`, `return` and `profile`: review start waits, collects and ends; lifecycle start detaches; `close-source` stops and archives only a labelled executor or planner of this change, and never sends to the agent or deletes it; `mark-planner` labels only the calling agent; `return` sends to one work identity's planner. `manual` reports `manual-unsupported` for all three. Recovery adopts only a session created by this attempt. Other separate session operations are refused. Every unsuccessful start includes `manualHandoff`. The helper is not a scheduler, delegated executor or monitoring service: only one qualified title retry, no persistent session registry, orchestration loop or Paseo MCP agent tools."
- Kit text before: "The helper exposes `start`, `wait`, `collect`, `end`, `detach`, `close-source`, `mark-planner` and read-only `profile`; a non-change `start` takes `--target <name>`. `manual` returns the complete packet without Paseo effects. Paseo supports `start`, `close-source`, `mark-planner` and `profile`: review start waits, collects and ends; lifecycle start detaches; `close-source` stops and archives only a labelled executor or planner of this change, and never sends to the agent or deletes it; `mark-planner` labels only the calling agent. `manual` reports `manual-unsupported` for both. Recovery adopts only a session created by this attempt. Other separate session operations are refused. Every unsuccessful start includes `manualHandoff`. The helper is not a scheduler, delegated executor or monitoring service: only one qualified title retry, no persistent session registry, orchestration loop or Paseo MCP agent tools."
- Rows: frame R2325 cite the old text; new R2423
- Feeds: R2325 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR7, SD5

### SW50 · `.openspec-kit/standards/harness-workspaces.md` › Helper limits: new section (1 paragraph)
- Hunks: HK-frame-55
- Class: added
- Kit text now: § "Helper limits"; ¶1 "The helper stops a launch only for these limits, each returning the complete packet: Linux and the local Paseo host only (a session on another host is this limit: report it with the packet and never reach that host through other tools, such as a Windows host connection or remote command); existing workspaces only; host memory admission (close your own finished sessions first); a provider or model that is not installed; bounded-review and round-4 rules; owner approval for higher tiers; Paseo unavailable."
- Rows: no frame row cites old text; new R2424, R2425
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:37` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:25` (64424a6f → 137ebaa3); drift rows DR3

### SW51 · `.openspec-kit/standards/isolated-agent-profiles.md` › Local reviewer profile: adds “up to 60 minutes across `start` and `review-poll` (ending a …”, drops “within ten minutes,”
- Hunks: HK-frame-56, HK-frame-57
- Class: modified
- Kit text now: "Local isolated review uses [bounded launch recovery](harness-workspaces.md#bounded-launch-recovery), waits up to 60 minutes across `start` and `review-poll` (ending a reviewer whose log has not grown for 5 minutes or whose session failed or is missing, as `review-stalled`, or one still running at 60 minutes), collects one final advisory result and stops/archives. Label successful evidence `paseo-session: contained (pi-reviewer)`. Compare repository snapshots again after collection; reject mutations, unlocated, empty or oversized output, timeout, stall or cleanup failure and return the frozen external-reviewer handoff."
- Kit text before: "Local isolated review uses [bounded launch recovery](harness-workspaces.md#bounded-launch-recovery), waits within ten minutes, collects one final advisory result and stops/archives. Label successful evidence `paseo-session: contained (pi-reviewer)`. Compare repository snapshots again after collection; reject mutations, unlocated, empty or oversized output, timeout or cleanup failure and return the frozen external-reviewer handoff."
- Rows: frame R310 cite the old text; new R2426
- Feeds: R310 (`command:reviewer-dispatch`) → G45 → `command:reviewer-dispatch` (`K/framework.md:2641`); `W/history/adopted-drafts/frame.mapping.md:72` (`reviewer-dispatch`), `W/history/adopted-drafts/frame.mapping.md:73` (`reviewer-dispatch`), `W/history/adopted-drafts/frame.mapping.md:74` (`reviewer-dispatch`); no register entry names `reviewer-dispatch`
- Already read by: `W/conversion/sessions/drift.md:55` (64424a6f → 137ebaa3)

### SW52 · `.openspec-kit/standards/isolated-agent-profiles.md` › Validate and record runtime truth: adds “or the stall and 60-minute limits,”, drops “pair or”
- Hunks: HK-frame-58
- Class: modified
- Kit text now: "If local dispatch cannot honor the selected pair, any containment check, or the stall and 60-minute limits, return the frozen external-reviewer handoff with the reason; no partial result is admitted. Format-only problems follow the usability decision above instead. Reviewer selection grants no mutation authority."
- Kit text before: "If local dispatch cannot honor the selected pair or any containment check, return the frozen external-reviewer handoff with the reason; no partial result is admitted. Format-only problems follow the usability decision above instead. Reviewer selection grants no mutation authority."
- Rows: frame R322 cite the old text; new R2427
- Feeds: R322 (`tool:role-separation`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/sessions/drift.md:55` (64424a6f → 137ebaa3)

### SW53 · `.openspec-kit/standards/operations-and-handoffs.md` › Integrate approved work directly: adds “\ [--eligible-prefix <prefix/> ...]”
- Hunks: HK-frame-59
- Class: modified
- Kit text now: "```sh ./osgk integrate --branch <branch> --tip <H> --base <B> \ --expected-default <T> --path <file> [--path <file> ...] \ [--eligible-prefix <prefix/> ...] --json ```"
- Kit text before: "```sh ./osgk integrate --branch <branch> --tip <H> --base <B> \ --expected-default <T> --path <file> [--path <file> ...] --json ```"
- Rows: frame R501 cite the old text; new R2428
- Feeds: R501 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:76` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:47` (64424a6f → 137ebaa3)

### SW54 · `.openspec-kit/standards/operations-and-handoffs.md` › Integrate approved work directly: new paragraph (“The optional `--eligible-prefix` is passed only to post-publication …”)
- Hunks: HK-frame-60
- Class: added
- Kit text now: "The optional `--eligible-prefix` is passed only to post-publication branch cleanup, as for `branch-cleanup`, and changes no integration check."
- Rows: no frame row cites old text; new R2429
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:76` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:47` (64424a6f → 137ebaa3)

### SW55 · `.openspec-kit/standards/operations-and-handoffs.md` › Integrate approved work directly: 4 paragraphs moved unchanged (¶6→¶7, ¶7→¶8, ¶8→¶9, ¶9→¶10)
- Hunks: HK-frame-59, HK-frame-60
- Class: moved
- Kit text now: ¶7 "The command fetches and compares T before worktree/merge creation, verifies source/history scope excluding only proven default imports, builds a detached no-ff merge, checks exact T/H parents and actual tree scope, rechecks …"; ¶8 "4. Read `result` (`osgk-integrate/v1`) and preserve its bound tips, changed paths, publication and recovery state. `integrated` means independently verified publication; `already-integrated` means exact H was contained without a new …"; ¶9 "5. Record the command's embedded shared cleanup assessment after verified integration; do not invoke cleanup a second time. Report verified publication separately from retained or failed cleanup. Paseo-held state remains human managed. …"; ¶10 "Use `./osgk integrate --help` for the bounded interface. Its result records expected/observed default, source/base/merge tips, publication, cleanup and a recoverable worktree. Missing prerequisites or uncertain verification stop the …"
- Rows: frame R502, R503, R504, R505 cite the old text; new R2430, R2431, R2432, R2433
- Feeds: R502 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R503 (`command:integrate`) → G39 → `command:integrate` (`K/framework.md:2471`); `W/history/adopted-drafts/frame.mapping.md:63` (`integrate`), `W/history/adopted-drafts/frame.mapping.md:64` (`integrate-paths`); R504 (`command:integrate`) → G39 → `command:integrate` (`K/framework.md:2471`); `W/history/adopted-drafts/frame.mapping.md:63` (`integrate`), `W/history/adopted-drafts/frame.mapping.md:64` (`integrate-paths`); R505 (`command:integrate`) → G39 → `command:integrate` (`K/framework.md:2471`); `W/history/adopted-drafts/frame.mapping.md:63` (`integrate`), `W/history/adopted-drafts/frame.mapping.md:64` (`integrate-paths`); register entries naming `integrate`: AD67, AD68
- Already read by: `W/conversion/routing/drift.md:76` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:47` (64424a6f → 137ebaa3)

### SW56 · `.openspec-kit/standards/operations-and-handoffs.md` › Assess and clean integrated residue: adds “A caller may add branch families for one run with …”
- Hunks: HK-frame-61
- Class: modified
- Kit text now: "3. From a safe neutral checkout invoke `./osgk branch-cleanup --branch <name> --release-file <assessment.json> --operation-id <current-id> --json`, or `--sweep` in place of `--branch`. Delete the transport file when its operation ends. The command binds current facts, containment and release, retaining current/primary/nested/foreign, dirty/recovery, locked, ambiguous, moved, still-needed and Paseo-held state. Missing/unknown provider evidence retains. Only improvement/*, roadmap/*, change/*, osgk/upgrade-* and osgk/install-* qualify; default/archive/other branches never do. Prefixes alone prove nothing. A caller may add branch families for one run with repeatable `--eligible-prefix <prefix/>`. `archive` prefixes are refused and the default branch is never selected. Every retention guard still applies, including exact release evidence and Paseo-held retention."
- Kit text before: "3. From a safe neutral checkout invoke `./osgk branch-cleanup --branch <name> --release-file <assessment.json> --operation-id <current-id> --json`, or `--sweep` in place of `--branch`. Delete the transport file when its operation ends. The command binds current facts, containment and release, retaining current/primary/nested/foreign, dirty/recovery, locked, ambiguous, moved, still-needed and Paseo-held state. Missing/unknown provider evidence retains. Only improvement/*, roadmap/*, change/*, osgk/upgrade-* and osgk/install-* qualify; default/archive/other branches never do. Prefixes alone prove nothing."
- Rows: frame R512 cite the old text; new R2434
- Feeds: R512 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:76` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:47` (64424a6f → 137ebaa3); drift rows SD12

### SW57 · `.openspec-kit/standards/operations-and-handoffs.md` › Publish reviewed roadmap-only work: adds “Take the paths from `./osgk integrate-paths` and require each to …”
- Hunks: HK-frame-62
- Class: modified
- Kit text now: "3. Invoke [shared direct integration](#integrate-approved-work-directly) with source base B, stable tip R, exact approved strategy/link/packet paths and caller-qualified `--expected-default T`. Take the paths from `./osgk integrate-paths` and require each to be inside the approved roadmap scope. Run the call from a neutral checkout of the same repository other than the roadmap worktree, with `--release-file` and `--operation-id` so the command can remove the roadmap branch, and delete the release file afterwards. That command owns merge/push/read-back and cleanup mechanics. Preserve B/R/T/P: P must have parents T then R and only approved reviewed changes. Inspect the resulting packet tree and, as applicable, intact bytes, source absence, reconciled remainder and reference closure. A conflict or unexpected content stops with recoverable state, not automatic overwrite."
- Kit text before: "3. Invoke [shared direct integration](#integrate-approved-work-directly) with source base B, stable tip R, exact approved strategy/link/packet paths and caller-qualified `--expected-default T`. That command owns merge/push/read-back and cleanup mechanics. Preserve B/R/T/P: P must have parents T then R and only approved reviewed changes. Inspect the resulting packet tree and, as applicable, intact bytes, source absence, reconciled remainder and reference closure. A conflict or unexpected content stops with recoverable state, not automatic overwrite."
- Rows: frame R521 cite the old text; new R2435
- Feeds: R521 (`superseded:M2`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:76` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:47` (64424a6f → 137ebaa3); drift rows SD11

### SW58 · `.openspec-kit/standards/operations-and-handoffs.md` › Publish reviewed roadmap-only work: adds “substitution, and never substitute a manual merge or push.”, drops “substitution.”
- Hunks: HK-frame-63
- Class: modified
- Kit text now: "4. Required-PR, incompatible or unresolved policy, or a `stopped` or `partial` integration result, stops publication; retain R pending with no PR fallback, bypass, squash, rebase or force substitution, and never substitute a manual merge or push. Reuse the initial approval only if it disclosed this conditional sequence and remains sufficient. Report verified publication separately from retained cleanup; a still-needed or Paseo-held roadmap branch remains untouched."
- Kit text before: "4. Required-PR, incompatible or unresolved policy stops publication; retain R pending with no PR fallback, bypass, squash, rebase or force substitution. Reuse the initial approval only if it disclosed this conditional sequence and remains sufficient. Report verified publication separately from retained cleanup; a still-needed or Paseo-held roadmap branch remains untouched."
- Rows: frame R522 cite the old text; new R2436
- Feeds: R522 (`superseded:M2`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:76` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:47` (64424a6f → 137ebaa3); drift rows SD11

### SW59 · `.openspec-kit/templates/agents-block.md` › OpenSpec Governance Kit: adds “only when no applicable Governance instructions were supplied for the …”, drops “If neither applicable Governance instructions nor that reminder is available, …”
- Hunks: HK-frame-64
- Class: modified
- Kit text now: "During tool follow-ups for the same message, continue under the frame confirmed for that message without restarting confirmation. Run `./osgk governance.confirm-frame` (`osgk.cmd` on Windows) only when no applicable Governance instructions were supplied for the current owner message, once from the root of the checkout where this session started, even when work happens in a worktree, and follow its returned procedure; unresolved qualification stops dependent work."
- Kit text before: "During tool follow-ups for the same message, continue under the qualified current mode/frame reminder without restarting confirmation. If neither applicable Governance instructions nor that reminder is available, run `./osgk governance.confirm-frame` (`osgk.cmd` on Windows) once from the root of the checkout where this session started, even when work happens in a worktree, and follow its returned procedure; unresolved qualification stops dependent work."
- Rows: frame R5, R5a, R5b cite the old text; new R2437, R2437a, R2437b
- Feeds: R5 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R5a (`routing-layer:frame`); `W/conversion/routing/held-rows.md:71` (placement superseded; owner 2026-11-15, "No per-message hook" (roadmap `roadmap.md#source-direction`; confirmed meaning, outcome 6); replaced by drafts/routing.md › `routing.focus` › "Static rules"; the cited text changed since `64424a6f`, current text: DR1 (`drift.md`)); R5b (`routing-layer:frame`); `W/conversion/routing/held-rows.md:72` (placement superseded; owner 2026-11-15, "No per-message hook" (roadmap `roadmap.md#source-direction`; confirmed meaning, outcome 6); replaced by drafts/routing.md › `routing.focus` › "No label"; the cited text changed since `64424a6f`, current text: DR1 (`drift.md`))
- Already read by: `W/conversion/routing/drift.md:27` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:60` (64424a6f → 137ebaa3); drift rows DR1, DR2, DR3

### SW60 · `.openspec-kit/templates/agents-block.md` › OpenSpec Governance Kit: adds “packet. A session on another host (for example a Windows …”, drops “helper cannot start, or one would help the owner's request, …”
- Hunks: HK-frame-65
- Class: modified
- Kit text now: "- Start or message another agent session through [`session-handoff.mjs`](.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch) whenever a lifecycle handoff, owner-approved work transition or owner-requested session fits. Start every session through the helper; when a documented limit stops it, report the limit and give the owner the packet. A session on another host (for example a Windows laptop) is such a limit: report it with the packet and never reach that host through other tools. Never use `paseo send`; only the helper's return routes may send, to this change's planner or to a work identity's planner."
- Kit text before: "- Start or message another agent session through [`session-handoff.mjs`](.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch) whenever a lifecycle handoff or owner-approved work transition fits. When the owner asks for a session the helper cannot start, or one would help the owner's request, offer a direct `paseo run`: describe what it will do, its full prompt and the provider/model/thinking, and ask for approval. Run only what the owner approves; otherwise give the owner the prompt. Never use `paseo send`; only the helper's return route may send to this change's planner."
- Rows: frame R9, R9a, R9b cite the old text; new R2438, R2438a, R2438b
- Feeds: R9 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R9a (`command:session-launch`) → G46 → `command:session-launch` (`K/framework.md:2675`); `W/history/adopted-drafts/frame.mapping.md:77` (`session-launch`); R9b (`routing-layer:owner-messages`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); `W/conversion/routing/held-rows.md:74` (placement governance-today; v1: `.openspec-kit/templates/agents-block.md#OpenSpec Governance Kit ¶6`; design: A6b; the cited text changed since `64424a6f`, current text: DR2 (`drift.md`)), `W/conversion/sessions/rows.md:7` (home drafted; `drafts/sessions.md`, `sessions.launches` › "A session outside a route" (the offer and the owner's approval); the direct `paseo run` the row names was removed from the kit (DR2)); no register entry names `session-launch`
- Already read by: `W/conversion/routing/drift.md:27` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:60` (64424a6f → 137ebaa3); drift rows DR1, DR2, DR3

### SW61 · `openspec/specs/governed-review/spec.md` › Requirement: Isolation failures admit no partial result and selection grants no authority: adds “cleanup, a stalled reviewer, or expiry of the overall limit”, drops “cleanup”
- Hunks: HK-frame-67
- Class: modified
- Kit text now: "Failure of required permission, packet, runtime truth, output collection, session end or cleanup, a stalled reviewer, or expiry of the overall limit SHALL admit no partial result and route to the external reviewer. A collected result with only format problems is not an output failure; it follows the presiding usability decision. Selection SHALL grant no mutation authority."
- Kit text before: "Failure of required permission, packet, runtime truth, output collection, session end or cleanup SHALL admit no partial result and route to the external reviewer. A collected result with only format problems is not an output failure; it follows the presiding usability decision. Selection SHALL grant no mutation authority."
- Rows: frame R1845 cite the old text; new R2439
- Feeds: R1845 (`command:reviewer-dispatch`) → G45 → `command:reviewer-dispatch` (`K/framework.md:2641`); `W/history/adopted-drafts/frame.mapping.md:72` (`reviewer-dispatch`), `W/history/adopted-drafts/frame.mapping.md:73` (`reviewer-dispatch`), `W/history/adopted-drafts/frame.mapping.md:74` (`reviewer-dispatch`); no register entry names `reviewer-dispatch`
- Already read by: `W/conversion/sessions/drift.md:172` (64424a6f → 137ebaa3)

### SW62 · `openspec/specs/governed-review/spec.md` › Requirement: The local reviewer runs one bounded session: adds “a 60-minute overall limit,”, drops “the ten-minute ceiling,”
- Hunks: HK-frame-69
- Class: modified
- Kit text now: "The single supported session-handoff helper SHALL start exactly one new `pi-reviewer` session in the change workspace, deliver only the frozen packet, wait for its result within a 60-minute overall limit, collect one labeled advisory result for the presiding agent, and end the session. It SHALL never send the packet to, resume or import a session it did not start for this review."
- Kit text before: "The single supported session-handoff helper SHALL start exactly one new `pi-reviewer` session in the change workspace, deliver only the frozen packet, wait within the ten-minute ceiling, collect one labeled advisory result for the presiding agent, and end the session. It SHALL never send the packet to, resume or import a session it did not start for this review."
- Rows: frame R1852 cite the old text; new R2440
- Feeds: R1852 (`command:reviewer-dispatch`) → G45 → `command:reviewer-dispatch` (`K/framework.md:2641`); `W/history/adopted-drafts/frame.mapping.md:72` (`reviewer-dispatch`), `W/history/adopted-drafts/frame.mapping.md:73` (`reviewer-dispatch`), `W/history/adopted-drafts/frame.mapping.md:74` (`reviewer-dispatch`); no register entry names `reviewer-dispatch`
- Already read by: `W/conversion/sessions/drift.md:172` (64424a6f → 137ebaa3)

### SW63 · `openspec/specs/governed-review/spec.md` › Requirement: Session-handoff start instructions state its time limit: adds “Instructions for a review start SHALL also state that a …”
- Hunks: HK-frame-71
- Class: modified
- Kit text now: "Instructions that tell an agent to run `session-handoff.mjs start` SHALL state that it blocks until it finishes (a review waits up to 600 seconds), and that it needs a Bash time limit of at least 660 seconds. Instructions for a review start SHALL also state that a `pending` result is followed by running the returned `review-poll` command, under the same 660-second limit, until a final result, and that polling is not a retry."
- Kit text before: "Instructions that tell an agent to run `session-handoff.mjs start` SHALL state that it blocks until it finishes (a review waits up to 600 seconds), and that it needs a Bash time limit of at least 660 seconds."
- Rows: frame R2350 cite the old text; new R2441
- Feeds: R2350 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/sessions/drift.md:172` (64424a6f → 137ebaa3)

### SW64 · `openspec/specs/governed-review/spec.md` › Requirement: A running local review is polled until it ends: new requirement
- Hunks: HK-frame-72
- Class: added
- Kit text now: "`start` SHALL wait up to 600 seconds for the reviewer. When the reviewer is still running then, `start` SHALL leave it running and return `pending`, and each `review-poll` call SHALL wait up to a further 600 seconds. A poll SHALL leave the reviewer running only while it is on track: the session is running and its log has grown within the last 5 minutes. Polling a session the helper started for this review SHALL send it nothing and is not a retry."
- Rows: no frame row cites old text; new R2442
- Feeds: none: no old row
- Already read by: `W/conversion/sessions/drift.md:172` (64424a6f → 137ebaa3); drift rows SD7

### SW65 · `openspec/specs/governed-work/spec.md` › Requirement: Launch approval comes from a named owner source: adds “`harness-workspaces.md`, and each act SHALL cover only”, drops “source: an explicit request for a new session for identified …”
- Hunks: HK-frame-73
- Class: modified
- Kit text now: "Launch approval SHALL come from one owner act listed in the single approval table of `harness-workspaces.md`, and each act SHALL cover only the launches the table gives it. The helper SHALL record the owner's words through one `--approval` field. A no, silence or no answer SHALL produce the manual handoff."
- Kit text before: "Launch approval SHALL come from one owner source: an explicit request for a new session for identified lifecycle work, which under `always-ask` suffices only when it names the pair; for Change Initiate, approval of the confirmed planning meaning; for isolated review, the owner's route choice or yes, or a `launch-approval` setting that permits launch without a question; or a yes to one launch offer. A no, silence or no answer SHALL produce the manual handoff."
- Rows: frame R2237 cite the old text; new R2443
- Feeds: R2237 (`command:session-launch`) → G46 → `command:session-launch` (`K/framework.md:2675`); `W/history/adopted-drafts/frame.mapping.md:77` (`session-launch`); no register entry names `session-launch`
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3); drift rows DR4

### SW66 · `openspec/specs/governed-work/spec.md` › Requirement: The recorded approval is owner direction for one handoff only: adds “owner's `--approval` words, any `--note`,”, drops “provider, model and reasoning,”
- Hunks: HK-frame-76
- Class: modified
- Kit text now: "The owner's `--approval` words, any `--note`, the requested pair, the selection source, role and tier, and the derived handoff identity SHALL be recorded in the packet. The recorded approval SHALL be authentic owner direction for that one handoff: its stated target, authorized entry and any quoted owner direction, exactly as a continuation pasted by the owner would be. It SHALL authorize nothing beyond that handoff and SHALL NOT be reused for another session or handoff."
- Kit text before: "The approval source, the requested provider, model and reasoning, the selection source, role and tier, and the handoff identity SHALL be recorded in the sent packet. The recorded approval SHALL be authentic owner direction for that one handoff: its stated target, authorized entry and any quoted owner direction, exactly as a continuation pasted by the owner would be. It SHALL authorize nothing beyond that handoff and SHALL NOT be reused for another session or handoff."
- Rows: frame R2240 cite the old text; new R2444
- Feeds: R2240 (`command:session-launch`) → G46 → `command:session-launch` (`K/framework.md:2675`); `W/history/adopted-drafts/frame.mapping.md:77` (`session-launch`); no register entry names `session-launch`
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3); drift rows SD9

### SW67 · `openspec/specs/governed-work/spec.md` › Requirement: The Paseo implementation exposes only its named operations: adds “start, `close-source`, `mark-planner`”, drops “Only `close-source` MAY address a session the helper did not …”
- Hunks: HK-frame-77
- Class: modified
- Kit text now: "The helper's Paseo implementation SHALL expose only start, `close-source`, `mark-planner` and `return`, composing the other operations for the session that call started: a review start waits, collects and ends; a lifecycle start detaches. Separate Paseo wait, collect, end and detach calls SHALL be refused. The read-only `profile` operation, which reads only the provider inventory, SHALL be allowed."
- Kit text before: "The helper's Paseo implementation SHALL expose only start and `close-source`, composing the other operations for the session that call started: a review start waits, collects and ends; a lifecycle start detaches. Separate Paseo wait, collect, end and detach calls SHALL be refused. Only `close-source` MAY address a session the helper did not start: the one executor named by a received packet. The read-only `profile` operation, which reads only the provider inventory, SHALL be allowed."
- Rows: frame R2245 cite the old text; new R2445
- Feeds: R2245 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3)

### SW68 · `openspec/specs/governed-work/spec.md` › Requirement: Paseo launches are Linux-local only and fall back to the manual handoff: adds “helper cannot start a session SHALL be listed in one …”, drops “other platform, remote host, missing or incompatible Paseo CLI, workspace …”
- Hunks: HK-frame-79
- Class: modified
- Kit text now: "The Paseo implementation SHALL be supported only on Linux against the local Paseo host and SHALL refuse a remote host. Every condition under which the helper cannot start a session SHALL be listed in one *Helper limits* section of `harness-workspaces.md`. On any listed limit, a start still refused or ambiguous after the allowed recovery, or a failed send, the helper SHALL report the exact result and return the same manual handoff."
- Kit text before: "The Paseo implementation SHALL be supported only on Linux against the local Paseo host; it SHALL pass no remote host and SHALL refuse when the configured Paseo host is remote. On any other platform, remote host, missing or incompatible Paseo CLI, workspace mismatch, start that stays refused or ambiguous after the allowed reconciliation and correction, or failed send, the helper SHALL report the exact result and return the same manual handoff."
- Rows: frame R2248 cite the old text; new R2446
- Feeds: R2248 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3)

### SW69 · `openspec/specs/governed-work/spec.md` › Requirement: Duplicate placement records stop without repair: adds “handoff. At launch, when several workspace records share the cwd, …”, drops “This change enforces the placement rules on the local Linux …”
- Hunks: HK-frame-81
- Class: modified
- Kit text now: "When more than one project or more than one workspace matches during provisioning, OSGK SHALL create nothing, report the exact records and return the manual handoff. At launch, when several workspace records share the cwd, the helper SHALL use the one belonging to the change's project and otherwise refuse with every record. OSGK SHALL NOT merge, delete or archive records outside the existing reconciliation and archive rules."
- Kit text before: "When more than one project or more than one workspace matches, OSGK SHALL create nothing, report the exact records and return the manual handoff; it SHALL NOT merge, delete or archive records except under the existing workspace-title reconciliation and archive rules. This change enforces the placement rules on the local Linux host only; other hosts keep them as guidance until a separately governed change supports them."
- Rows: frame R2252 cite the old text; new R2447
- Feeds: R2252 (`command:worktree`) → G48 → `command:worktree` (`K/framework.md:2709`); `W/history/adopted-drafts/frame.mapping.md:79` (`worktree`); no register entry names `worktree`
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3); drift rows SD8

### SW70 · `openspec/specs/governed-work/spec.md` › Requirement: Work transitions launch with owner-approved task text: adds “request or confirmed plan that covers the launch; the packet …”, drops “it through the same workspace, start, placement and report safeguards.”
- Hunks: HK-frame-83
- Class: modified
- Kit text now: "The owner MAY have the agent start a work session, for the same change or for other ad-hoc work. The helper SHALL apply every launch safeguard. The task text SHALL be written by the owner, approved verbatim, or written by the agent under an owner request or confirmed plan that covers the launch; the packet SHALL label agent-written text as such. It SHALL land in the change workspace unless `--workspace` names another registered workspace."
- Kit text before: "Within a lifecycle stage, the owner MAY have the agent start a session for the same change to continue or split work. The helper SHALL launch it through the same workspace, start, placement and report safeguards. The task text SHALL be written or approved verbatim by the owner before launch."
- Rows: frame R2255 cite the old text; new R2448
- Feeds: R2255 (`superseded:M14`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3); drift rows DR7, SD5

### SW71 · `openspec/specs/governed-work/spec.md` › Requirement: Work launches and unmapped workflows need an owner-named pair: requirement removed
- Hunks: HK-frame-88
- Class: removed
- Kit text now: none (removed)
- Kit text before: "Work launches, workflows no role covers, and an unusable profile SHALL need an owner-named pair. The source session SHALL recommend one pair with a short reason, list the available options, and dispatch only the owner's choice. An earlier choice SHALL NOT be reused silently."
- Rows: frame R2263 cite the old text; no new row
- Feeds: R2263 (`profile:user-selected`) → G61 → `profile:user-selected` (`K/framework.md:2770`); `W/history/adopted-drafts/frame.mapping.md:88` (`user-selected`); no register entry names `user-selected`
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3)

### SW72 · `openspec/specs/governed-work/spec.md` › Requirement: The agent states the launch before it starts: adds “start without `--approval` SHALL be refused as `launch-confirmation-required`. Under `ask-on-escalation` …”, drops “Under `ask-on-escalation` the default tier SHALL proceed after the statement.”
- Hunks: HK-frame-89
- Class: modified
- Kit text now: "Before a profile launch the source SHALL state route, role, tier, pair, workflow and reason. Under `always-ask` a default-tier start without `--approval` SHALL be refused as `launch-confirmation-required`. Under `ask-on-escalation` a lifecycle start SHALL NOT need `--approval`. Any other start without required `--approval` SHALL be refused as `approval-missing`; the agent SHALL ask only when nothing covers the launch. Higher-tier escalation approval SHALL also confirm that launch."
- Kit text before: "Before a profile launch the source SHALL state route, role, tier, pair, workflow and reason. Under `always-ask` a default-tier launch SHALL need the owner's yes via `launch-statement-yes`; request words alone SHALL mean `launch-confirmation-required`. Higher-tier escalation approval SHALL also confirm that launch. Under `ask-on-escalation` the default tier SHALL proceed after the statement."
- Rows: frame R2265 cite the old text; new R2449
- Feeds: R2265 (`command:session-launch`) → G46 → `command:session-launch` (`K/framework.md:2675`); `W/history/adopted-drafts/frame.mapping.md:77` (`session-launch`); no register entry names `session-launch`
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3); drift rows SD1

### SW73 · `openspec/specs/governed-work/spec.md` › Requirement: Session titles are helper-built and capped: adds “name, approval words”, drops “caller handoff”
- Hunks: HK-frame-92
- Class: modified
- Kit text now: "The session title SHALL be built by the helper as `#<n> <workflow> [<marker>]`, where `<workflow>` is the entry or review kind without a leading `osgk-` and `<marker>` is the launch marker. The title SHALL NOT contain the change name, approval words or note text, and SHALL NOT exceed 200 characters or the observed Paseo title limit, whichever is lower. The full approval details SHALL stay in the packet."
- Kit text before: "The session title SHALL be built by the helper as `#<n> <workflow> [<marker>]`, where `<workflow>` is the entry or review kind without a leading `osgk-` and `<marker>` is the launch marker. The title SHALL NOT contain the change name or caller handoff text, and SHALL NOT exceed 200 characters or the observed Paseo title limit, whichever is lower. The full approval details SHALL stay in the packet."
- Rows: frame R2272 cite the old text; new R2450
- Feeds: R2272 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3); drift rows SD9

### SW74 · `openspec/specs/governed-work/spec.md` › Requirement: Launch corrections never change approved meaning: adds “title. An agent's corrections between calls SHALL follow the retry …”, drops “title, which guards against a future Paseo limit change.”
- Hunks: HK-frame-94
- Class: modified
- Kit text now: "The helper's own corrections SHALL be limited to shortening the title. An agent's corrections between calls SHALL follow the retry requirement. Any other helper correction class SHALL ship only after a Change Update names it. No correction SHALL change the model, reasoning level, provider, workspace, task, packet, review values or approval scope."
- Kit text before: "Allowed corrections SHALL be limited to shortening the title, which guards against a future Paseo limit change. Any other correction class SHALL ship only after a Change Update names it. No correction SHALL change the model, reasoning level, provider, workspace, task, packet or approval scope."
- Rows: frame R2274 cite the old text; new R2451
- Feeds: R2274 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3)

### SW75 · `openspec/specs/governed-work/spec.md` › Requirement: Uncertain launch outcomes are reconciled before any retry: adds “`ambiguous`; the helper SHALL NOT retry, and an agent rerun …”, drops “before adoption, requiring explicit non-archived state and exact provider/model/thinking/cwd. Missing …”
- Hunks: HK-frame-95
- Class: modified
- Kit text now: "After start failure, timeout or unparseable output, the helper SHALL list sessions, including archived ones, matching the title's unique marker and canonical workspace, and SHALL adopt a unique candidate only after inspection verifies it. Otherwise it SHALL stop without retry or send. No match without proven rejection SHALL mean `ambiguous`; the helper SHALL NOT retry, and an agent rerun SHALL follow the delayed marker check of the retry requirement."
- Kit text before: "After start failure, timeout or unparseable output, the helper SHALL list sessions, including archived ones, matching the title's unique marker and canonical workspace. It SHALL inspect the unique candidate before adoption, requiring explicit non-archived state and exact provider/model/thinking/cwd. Missing fields, inspect failure or mismatch SHALL stop without retry or send; several matches SHALL stop. No match without proven rejection SHALL mean `ambiguous`, no retry."
- Rows: frame R2275 cite the old text; new R2452
- Feeds: R2275 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3)

### SW76 · `openspec/specs/governed-work/spec.md` › Requirement: Helper launches label planners and executors: adds “without `--work-id`,”, drops “lifecycle, work”
- Hunks: HK-frame-96
- Class: modified
- Kit text now: "The helper SHALL label each lifecycle session it launches with `osgk-change=<change>` and a role: `osgk-role=planner` for Change Initiate, Plan Review and Change Update entries, and `osgk-role=executor` for Change Execute. Other lifecycle and review sessions, and work sessions without `--work-id`, SHALL get no role label. A `mark-planner` operation SHALL label only the calling agent, and only when it runs non-archived in this change's worktree."
- Kit text before: "The helper SHALL label each lifecycle session it launches with `osgk-change=<change>` and a role: `osgk-role=planner` for Change Initiate, Plan Review and Change Update entries, and `osgk-role=executor` for Change Execute. Other lifecycle, work and review sessions SHALL get no role label. A `mark-planner` operation SHALL label only the calling agent, and only when it runs non-archived in this change's worktree."
- Rows: frame R2294 cite the old text; new R2453
- Feeds: R2294 (`superseded:M3`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3)

### SW77 · `openspec/specs/governed-work/spec.md` › Requirement: Non-change governed entries launch into the default workspace: adds “It SHALL NOT check that workspace's title.”, drops “its”
- Hunks: HK-frame-97
- Class: modified
- Kit text now: "With owner approval, the helper SHALL launch an `osgk-improvement-capture` or `osgk-roadmap-develop` session for one kebab-case target into the project's default workspace: the one `local` Paseo workspace whose cwd is the primary checkout, which must be on the default branch. It SHALL NOT check that workspace's title. Otherwise it SHALL refuse before any launch. A caller in a change worktree SHALL still get the default workspace."
- Kit text before: "With owner approval, the helper SHALL launch an `osgk-improvement-capture` or `osgk-roadmap-develop` session for one kebab-case target into the project's default workspace: its one `local` Paseo workspace at the primary checkout, which must be on the default branch. Otherwise it SHALL refuse before any launch. A caller in a change worktree SHALL still get the default workspace."
- Rows: frame R2359 cite the old text; new R2454
- Feeds: R2359 (`routing-layer:owner-messages`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); `W/conversion/routing/held-rows.md:314` (placement governance-today; v1: `openspec/specs/governed-work/spec.md#Requirement: Non-change governed entries launch into the default workspace`; design: A6b; the cited text changed since `64424a6f` (the default-workspace sentence): current text in the source at `2a15af7a` (`drift.md`)), `W/conversion/sessions/rows.md:22` (home drafted; `drafts/sessions.md`, `sessions.launches` › "Where a session runs" (the primary checkout, and only while it is on the default branch); the refusal: command `session` › "What `start` checks first"; the Paseo workspace that the row names is placed with SD8 (`# Harness adapters`, "Paseo", the layout, lines L1 and L2))
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3); drift rows SD8

### SW78 · `openspec/specs/governed-work/spec.md` › Requirement: Direct launches name the workspace and verify the cwd: requirement removed
- Hunks: HK-frame-101
- Class: removed
- Kit text now: none (removed)
- Kit text before: "Every direct `paseo run` SHALL pass `--workspace <id>` for the intended workspace, taken from `paseo workspace ls --json`. After launch and before sending anything, the agent SHALL check the new session's cwd with `paseo inspect <id> --json`; when it differs from the intended workspace's cwd, the agent SHALL stop that session, send it nothing and report the mismatch."
- Rows: frame R2361 cite the old text; no new row
- Feeds: R2361 (`routing-layer:owner-messages`); `W/conversion/routing/held-rows.md:316` (placement governance-today; v1: `openspec/specs/governed-work/spec.md#Requirement: Every session launches through the helper`; design: A6b; the requirement the row cites, "Direct launches name the workspace and verify the cwd", existed at `64424a6f` and was removed by `2a15af7a`, where this requirement replaces it; current text: DR2 (`drift.md`)), `W/conversion/sessions/rows.md:24` (home drafted; `drafts/sessions.md`, command `session` › "What `start` does" (steps 5 and 6, and the mismatch); the current kit text is DR2)
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3)

### SW79 · `openspec/specs/governed-work/spec.md` › Requirement: Non-change launches need an explicit owner request or offer yes: adds “words through `--approval`. Lifecycle-transition”, drops “words. Plan confirmation and lifecycle-transition”
- Hunks: HK-frame-102
- Class: modified
- Kit text now: "A Roadmap Develop or Improvement Capture launch SHALL be approved only by an explicit owner request for that target's session, a yes to one launch offer, or a confirmed plan that names that launch, recorded with the owner's words through `--approval`. Lifecycle-transition approval SHALL NOT approve it. `always-ask` SHALL apply unchanged."
- Kit text before: "A Roadmap Develop or Improvement Capture launch SHALL be approved only by an explicit owner request for that target's session or a yes to one launch offer, recorded with the owner's words. Plan confirmation and lifecycle-transition approval SHALL NOT approve it. `always-ask` SHALL apply unchanged."
- Rows: frame R2362 cite the old text; new R2455
- Feeds: R2362 (`routing-layer:owner-messages`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); `W/conversion/routing/held-rows.md:317` (placement governance-today; v1: `openspec/specs/governed-work/spec.md#Requirement: Non-change launches need an explicit owner request or offer yes`; design: A6b; the cited text changed since `64424a6f`, current text: DR4 (`drift.md`)), `W/conversion/sessions/rows.md:25` (home drafted; `drafts/sessions.md`, `sessions.launches` › "Who approves which launch" (as the current kit text has it, DR4: a plan that names the launch also covers it; the sentence after the table keeps the exclusion: entering an action or approving a route never covers a session outside any route))
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3)

### SW80 · `openspec/specs/governed-work/spec.md` › Requirement: Paseo provisioning accepts a caller branch prefix: new requirement
- Hunks: HK-frame-104
- Class: added
- Kit text now: "The Paseo provisioning helper SHALL accept `--branch-prefix <segment>`, defaulting to `change`. Creation and inspection SHALL expect the branch `<segment>/<change>`, and the default `--branch`, including for `--verify-session`, SHALL be that branch. The segment SHALL be one safe Git ref component. Without the option, behavior SHALL be unchanged."
- Rows: no frame row cites old text; new R2456
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3); drift rows SD13

### SW81 · `openspec/specs/governed-work/spec.md` › Requirement: Change Initiate launches name their target from any checkout: new requirement
- Hunks: HK-frame-104
- Class: added
- Kit text now: "With owner approval, `start --entry osgk-change-initiate --target <name>` SHALL launch the Initiate continuation from any checkout of the project. With one registered `change/<name>` worktree at the default-branch HEAD, the helper SHALL bind the change, branch and checkpoint from it and launch there under the existing placement checks. With none, it SHALL launch into the default workspace under the non-change safeguards. Approval is Initiate's existing approval on both routes."
- Rows: no frame row cites old text; new R2457
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3); drift rows DR6

### SW82 · `openspec/specs/governed-work/spec.md` › Requirement: Named Initiate launches keep their guards: new requirement
- Hunks: HK-frame-104
- Class: added
- Kit text now: "The helper SHALL refuse a named Initiate launch before any Paseo command when the name is not kebab-case, when the caller is on a `change/*` branch for a different change, or when the worktree lookup fails. Without `--target`, Initiate and every other entry SHALL behave as before. Both routes SHALL still require the source-session reference."
- Rows: no frame row cites old text; new R2458
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3); drift rows SD6

### SW83 · `openspec/specs/governed-work/spec.md` › Requirement: Every session launches through the helper: adds “SHALL remain prohibited except through the helper's return routes: to …”, drops “proactively offer an owner-approved direct `paseo run`, run only approved …”
- Hunks: HK-frame-85, HK-frame-104
- Class: modified
- Kit text now: "An agent SHALL start every session through the helper and SHALL NOT run `paseo run` directly. When a launch hits a documented limit, the agent SHALL report the limit and return the manual packet. `paseo send` to an existing session SHALL remain prohibited except through the helper's return routes: to the change's planner, or `return` to a work identity's planner."
- Kit text before: "An agent SHALL use the helper whenever a lifecycle, non-change or work launch fits and SHALL NOT use direct Paseo commands to get around it. When a needed session cannot be started by the helper, the agent SHALL proactively offer an owner-approved direct `paseo run`, run only approved launches, and otherwise return the prompt. `paseo send` to an existing session remains prohibited."
- Rows: frame R2354 cite the old text; new R2459
- Feeds: R2354 (`command:session-launch`) → `command:session-launch` (`K/framework.md:2675`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); no register entry names `session-launch`
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3); drift rows DR2, SD5

### SW84 · `openspec/specs/governed-work/spec.md` › Requirement: Work launches take an owner-named pair or role: new requirement
- Hunks: HK-frame-104
- Class: added
- Kit text now: "Governed workflow launches SHALL use the workflow's configured role without asking about the model. A work launch SHALL take either an owner-named model and reasoning level or a role name through `--role`, which resolves that role's default tier. Supplying both, neither, or an unknown role SHALL be refused as `model-choice-required` with both fixes, and `--role` SHALL be refused on lifecycle and review starts. When the owner's choice is missing or unclear, the agent SHALL ask once."
- Rows: no frame row cites old text; new R2460
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3); drift rows DR9

### SW85 · `openspec/specs/governed-work/spec.md` › Requirement: The helper validates the whole call before any effect: new requirement
- Hunks: HK-frame-104
- Class: added
- Kit text now: "The helper SHALL check every option and every form-level and identity requirement it can check locally before running any Paseo command. A refusal SHALL keep one `reason` code and SHALL list every problem found, each with its field and fix, a corrected command, the usage text and an empty attempt list. Retired options SHALL be refused as `option-retired`. Review classification values SHALL never be corrected for the caller."
- Rows: no frame row cites old text; new R2461
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3); drift rows SD2

### SW86 · `openspec/specs/governed-work/spec.md` › Requirement: The helper prints usage for help in every form: new requirement
- Hunks: HK-frame-104
- Class: added
- Kit text now: "`--help` or `-h` anywhere in a helper call SHALL print the usage and succeed before any other check."
- Rows: no frame row cites old text; new R2462
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3); drift rows SD2

### SW87 · `openspec/specs/governed-work/spec.md` › Requirement: The helper derives values it can prove: new requirement
- Hunks: HK-frame-104
- Class: added
- Kit text now: "The helper SHALL derive only values it can prove: the full commit for a short `--baseline`, `origin/HEAD` recorded with `git remote set-head origin --auto` when it is unset, and the one workspace record of the change's project among duplicates. Otherwise it SHALL refuse with the fix. It SHALL NOT guess any value it cannot prove."
- Rows: no frame row cites old text; new R2463
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3); drift rows SD2

### SW88 · `openspec/specs/governed-work/spec.md` › Requirement: Agents correct and retry a refused launch up to three attempts: new requirement
- Hunks: HK-frame-104
- Class: added
- Kit text now: "When a result shows nothing launched, the agent SHALL correct the call and rerun it under the same approval, up to three calls in total for one approved launch. When a start may have happened, the agent SHALL rerun only after a delayed marker check finds no session. Corrections SHALL NOT change the pair, provider, workspace, task, approval or review values. After three calls the agent SHALL report the cause and the packet."
- Rows: no frame row cites old text; new R2464
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:57` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:124` (64424a6f → 137ebaa3); drift rows DR10, SD3

### SW89 · `openspec/specs/governed-work/spec.md` › Requirement: Only close-source and return address sessions the helper did not start: new requirement
- Hunks: HK-frame-104
- Class: added
- Kit text now: "Only `close-source` and `return` SHALL address a session the helper did not start: `close-source` the one executor named by a received packet, and `return` only the one planner registered for the given work identity in the current Git repository. Adding a planner label to the calling agent itself (`start --work --work-id`, `mark-planner`) is not addressing another session."
- Rows: no frame row cites old text; new R2465
- Feeds: none: no old row
- Already read by: none

### SW90 · `openspec/specs/governed-work/spec.md` › Requirement: Work identities label work sessions and their planner: new requirement
- Hunks: HK-frame-104
- Class: added
- Kit text now: "A work session started with `--work-id <id>` SHALL carry `osgk-work=<id>` and `osgk-role=<role>` (`--role`, or `worker`), never `osgk-change`. Before launching one with a role other than `planner`, the helper SHALL ensure a registered planner, labelling the caller `osgk-work-planner-<id>=yes` if needed, or start nothing. `mark-planner --work-id <id>` SHALL add that label to the calling agent in the current worktree. It SHALL refuse `--work-id` on lifecycle, review and non-change starts."
- Rows: no frame row cites old text; new R2466
- Feeds: none: no old row
- Already read by: none

### SW91 · `openspec/specs/governed-work/spec.md` › Requirement: Work sessions return to their work identity's planner: new requirement
- Hunks: HK-frame-104
- Class: added
- Kit text now: "The helper SHALL provide `return --work-id <id> --packet-file <f> [--approval "<owner words>"]`, which composes a work-return packet around the file text and delivers it to the identity's one registered planner in any worktree of the current Git repository. It SHALL otherwise apply the change return route's planner checks, approval rules and single send through one shared function, and SHALL NOT wait, poll, retry or store session state."
- Rows: no frame row cites old text; new R2467
- Feeds: none: no old row
- Already read by: none

### SW92 · `.openspec-kit/bin/openspec-archive-rehearsal.mjs` › (help text): new help sentence on the checked tree for integration-check reuse
- Hunks: HK-frame-10
- Class: added
- Kit text now: "With --run-integration-check the result's integrationCheck also carries change and checkedTree (path, mode, blob of the checked tree) so a later run can decide whether to reuse a pass (./osgk integration-check run --ref <commit> --practice <json>)."
- Rows: no frame row cites old text; new R2468
- Feeds: none: no old row
- Already read by: none

### SW93 · `.openspec-kit/bin/session-handoff.mjs` › (usage text): usage text gains the named Initiate form, `--approval`, `--note`, the work-session options, `return`, `review-poll` and `--help`; drops `--approval-source`, `--owner-words` and `--handoff`
- Hunks: HK-frame-18, HK-frame-19
- Class: modified
- Kit text now: "start --entry <osgk-skill> [--approval "<owner words>" (not needed under ask-on-escalation)] [--note <text>] [--model <m> --thinking <t>] [--feedback-file <f>] | start --entry osgk-change-initiate --target <name> [--approval "<owner words>" (not needed under ask-on-escalation)] (from any checkout; launches in the change worktree, or the default workspace when none exists) | start --entry osgk-improvement-capture|osgk-roadmap-develop --target <name> --approval "<owner words>" | start --work --task-file <f> --approval "<owner words>" (--model <m> --thinking <t> | --role <name>) [--workspace <path of an existing registered workspace>] [--task-source owner|agent] [--work-id <id>] | close-source --agent <id> | mark-planner [--work-id <id>] | return --work-id <id> --packet-file <f> [--approval "<owner words>"] (sends a work-return packet to that identity's planner) | review-poll --session <id> (after a pending review start; waits up to 600 s per call) | <operation> --implementation manual --packet-file <f>; start also accepts --tier <tier> --escalation-approval <words>; --help prints this text. start blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s. A review start may return pending: run the returned review-poll command under the same limit until a final result; polling is not a retry." (the review `start` form also gains "[--approval <owner words> (needed only under always-ask)]" and `--baseline <commit>`)
- Kit text before: "start --entry <osgk-skill> [--model <m> --thinking <t>] --approval-source <s> --owner-words <w> --handoff <h> [--feedback-file <f>] | start --entry osgk-improvement-capture|osgk-roadmap-develop --target <name> [--model <m> --thinking <t>] --approval-source <s> --owner-words <w> --handoff <h> | start --work --task-file <f> --model <m> --thinking <t> --approval-source <s> --owner-words <w> --handoff <h> | close-source --agent <id> | mark-planner | <operation> --implementation manual --packet-file <f>; start also accepts --tier <tier> --escalation-approval <words>. start blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s."
- Rows: frame R2379a, R2379b, R2379c cite the old text (their statements paraphrase the usage text and are still true of the new text, so none is superseded); new R2469, R2470, R2471, R2472, R2473, R2474, R2475, R2476
- Feeds: R2379a (`command:session-launch`) → `command:session-launch` (`K/framework.md:2675`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); R2379b (`routing-layer:owner-messages`); `W/history/adopted-drafts/frame.mapping.md:145` (KM-7); `W/conversion/routing/held-rows.md:319` (placement governance-today; v1: `.openspec-kit/bin/session-handoff.mjs`; design: A6b), `W/conversion/sessions/rows.md:27` (home drafted; `drafts/sessions.md`, command `session` › "`start`" (the target and the action are named in the call)); R2379c (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); no register entry names `session-launch`
- Already read by: `W/conversion/routing/drift.md:70` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:68` (64424a6f → 137ebaa3); drift rows SD2, SD7

## change

### SW94 · `.agents/skills/osgk-change-initiate/SKILL.md` › Create the OpenSpec plan: adds “(passed as `--approval`)”, drops “launch-statement”
- Hunks: HK-change-2
- Class: modified
- Kit text now: "Before launching the continuation, apply [Model roles](../../../.openspec-kit/standards/harness-workspaces.md#model-roles), including its `always-ask` yes (passed as `--approval`) when no explicit pair applies. When the owner-approved launch then reports `launched`, end with only the short launch report from [Owner-approved session launch](../../../.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch); the referenced session carries the meaning. Otherwise, a successful automatic or reused result returns exactly one final response titled `# Governed Change Initiate Continuation`. The whole response must contain the workflow, repository, change, branch, qualified base, checkpoint, exact Paseo workspace identity, lifecycle position, and fresh destination instructions. When material pre-incorporation external advice applies, include the complete External Governed Work Packet and label it as prior inbound work. Use Governance's qualified presentation exception: no introduction, trailing prose, ordinary footer, or instruction to select a fragment. This presentation grants no destination authority. If required input is missing, truncated, inaccessible, or inconsistent, stop instead of reconstructing or summarizing it."
- Kit text before: "Before launching the continuation, apply [Model roles](../../../.openspec-kit/standards/harness-workspaces.md#model-roles), including its `always-ask` launch-statement yes when no explicit pair applies. When the owner-approved launch then reports `launched`, end with only the short launch report from [Owner-approved session launch](../../../.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch); the referenced session carries the meaning. Otherwise, a successful automatic or reused result returns exactly one final response titled `# Governed Change Initiate Continuation`. The whole response must contain the workflow, repository, change, branch, qualified base, checkpoint, exact Paseo workspace identity, lifecycle position, and fresh destination instructions. When material pre-incorporation external advice applies, include the complete External Governed Work Packet and label it as prior inbound work. Use Governance's qualified presentation exception: no introduction, trailing prose, ordinary footer, or instruction to select a fragment. This presentation grants no destination authority. If required input is missing, truncated, inaccessible, or inconsistent, stop instead of reconstructing or summarizing it."
- Rows: change R62, R62a, R62b, R62c, R62d cite the old text; new R449, R449a, R449b, R449c, R449d
- Feeds: R62 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R62a (`superseded:M10`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R62b (`superseded:M7`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R62c (`superseded:M10`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R62d (`preamble:blocked-route`) → G41 → `preamble:blocked-route` (`K/framework.md:24`); `W/history/adopted-drafts/change.mapping.md:19` (step `write-plan` (act)); register entries naming `blocked-route`: AD26, AD154
- Already read by: `W/conversion/routing/drift.md:95` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:185` (64424a6f → 137ebaa3); drift rows DR6; the same hunk is HK-planning-2 in the planning list (SW2)

### SW95 · `.openspec-kit/standards/testing-and-evidence.md` › Keep tests and verification proportionate over time: new paragraph (“This section covers tests and their apparatus: fixtures, …”)
- Hunks: HK-change-3
- Class: added
- Kit text now: "This section covers tests and their apparatus: fixtures, mocks, snapshots, harnesses, and temporary or canary repositories. Count their whole burden (building, setup, running, diagnosis, cleanup, maintenance), not only run time, and match each explanation to the behaviour's importance and burden. [Choose evidence by risk](#choose-evidence-by-risk) already decides when a test earns its cost, when to retire one and when a broad rerun is needed. For a materially expensive group of related tests, record its claim and recurring risk, distinct value, cheapest faithful level, total burden, trigger, and when to narrow, merge, run less often or retire it. Investigation apparatus is disposable unless that record supports keeping it; keep only the smallest focused check a durable contract needs. Beyond the contract below, require no registry, score, quota, per-test form or change to every group."
- Rows: no change row cites old text; new R450
- Feeds: none: no old row
- Already read by: none

### SW96 · `.openspec-kit/standards/testing-and-evidence.md` › Keep tests and verification proportionate over time: two opening paragraphs and three subsections removed (“Choose verification that earns its cost”, “Keep expensive groups of tests only when justified”, “Run broader checks only when needed”)
- Hunks: HK-change-3
- Class: removed
- Kit text now: none (removed)
- Kit text before: "Apply this rule when proposing, adding, running, maintaining, or removing tests and their supporting tools. It covers unit and integration tests, fixtures, mocks, snapshots, harnesses, and temporary or canary repositories. Consider the total effort required to build, set up, run, diagnose, clean up, and maintain them, not just execution time."; "Assess related tests together when they protect the same behavior or share substantial setup and maintenance costs. For example, installation tests might share a temporary repository and package-building setup. Grouping them helps assess their combined cost; it does not justify keeping redundant tests."; "Choose verification that earns its cost"; "For proposed or materially revised verification, name the accepted behavior, credible regression risk, and cheapest faithful method. Match the explanation and implementation to the behavior's importance and total burden: construction, setup, execution, failure diagnosis, cleanup, and maintenance. Fast runtime alone does not make a check cheap. A cheap focused check needs only a brief risk-and-method explanation."; "Keep expensive groups of tests only when justified"; "For each materially expensive group of tests, record:"; "- its accepted claim and credible recurring risk;"; "- its distinct value and cheapest faithful level;"; "- its total lifecycle burden and intentional trigger; and"; "- when to narrow, consolidate, run less often, or retire it."; "Prior cost, apparent rigor, or test count does not justify retention. Treat decision-investigation apparatus as disposable unless this account supports promotion. Preserve only the smallest focused check needed for a durable contract."; "Run broader checks only when needed"; "Run broad verification only for a named affected shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface, or similar risk that narrower evidence cannot cover. Otherwise reuse evidence whose basis, assumptions, and claims still apply, and record why."; "Do not require a registry, score, quota, per-test form, universal tier, or a change to every group of tests."
- Rows: change R170, R171, R172, R173, R174, R175, R176, R177, R178, R179, R180, R181, R182, R183 cite the old text; no new row
- Feeds: R170 (`rule:verification.proportionate-tests`) → G20 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); `W/history/adopted-drafts/change.mapping.md:19` (step `write-plan` (act)), `W/history/adopted-drafts/change.mapping.md:93` (`verification.proportionate-tests`); R171 (`rule:verification.proportionate-tests`) → G20 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); `W/history/adopted-drafts/change.mapping.md:19` (step `write-plan` (act)), `W/history/adopted-drafts/change.mapping.md:93` (`verification.proportionate-tests`); R172 (`out-of-scope:no duty`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R173 (`rule:verification.proportionate-tests`) → G20 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); `W/history/adopted-drafts/change.mapping.md:19` (step `write-plan` (act)), `W/history/adopted-drafts/change.mapping.md:93` (`verification.proportionate-tests`); R174 (`out-of-scope:no duty`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R175 (`rule:verification.proportionate-tests`) → G20 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); `W/history/adopted-drafts/change.mapping.md:19` (step `write-plan` (act)), `W/history/adopted-drafts/change.mapping.md:93` (`verification.proportionate-tests`); R176 (`rule:verification.proportionate-tests`) → G20 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); `W/history/adopted-drafts/change.mapping.md:19` (step `write-plan` (act)), `W/history/adopted-drafts/change.mapping.md:93` (`verification.proportionate-tests`); R177 (`rule:verification.proportionate-tests`) → G20 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); `W/history/adopted-drafts/change.mapping.md:19` (step `write-plan` (act)), `W/history/adopted-drafts/change.mapping.md:93` (`verification.proportionate-tests`); R178 (`rule:verification.proportionate-tests`) → G20 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); `W/history/adopted-drafts/change.mapping.md:19` (step `write-plan` (act)), `W/history/adopted-drafts/change.mapping.md:93` (`verification.proportionate-tests`); R179 (`rule:verification.proportionate-tests`) → G20 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); `W/history/adopted-drafts/change.mapping.md:19` (step `write-plan` (act)), `W/history/adopted-drafts/change.mapping.md:93` (`verification.proportionate-tests`); R180 (`rule:verification.proportionate-tests`) → G20 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); `W/history/adopted-drafts/change.mapping.md:19` (step `write-plan` (act)), `W/history/adopted-drafts/change.mapping.md:93` (`verification.proportionate-tests`); R181 (`out-of-scope:no duty`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R182 (`rule:verification.proportionate-tests`) → G20 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); `W/history/adopted-drafts/change.mapping.md:19` (step `write-plan` (act)), `W/history/adopted-drafts/change.mapping.md:93` (`verification.proportionate-tests`); R183 (`rule:verification.proportionate-tests`) → G20 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); `W/history/adopted-drafts/change.mapping.md:19` (step `write-plan` (act)), `W/history/adopted-drafts/change.mapping.md:93` (`verification.proportionate-tests`); register entries naming `verification.proportionate-tests`: AD22
- Already read by: none

### SW97 · `.openspec-kit/standards/testing-and-evidence.md` › Declare a test-suite contract: new section (8 paragraphs)
- Hunks: HK-change-3
- Class: added
- Kit text now: § "Declare a test-suite contract"; ¶1 "A project with an automated test suite declares these limits in its testing guidance. This is guidance: the project's own runner or check enforces it, and no Kit workflow checks it. It fixes which limits exist; the project measures and chooses every number (the Kit source repository's are an example only)."; ¶2 "- **Sizes.** Each test is *small* (in-process: no subprocess or network), *medium* (local subprocesses, temporary repositories) or *large* (anything heavier, such as network access or end-to-end runs)."; ¶3 "- **Lanes.** The *change lane* runs small and medium tests for every change. Large tests run only in a separately triggered *slow lane*."; ¶4 "- **Budget and timeout.** Each size has a per-test budget and each lane a wall-clock budget, measured on a named reference machine. Each timeout is about twice its budget. Only a timeout fails a run; time over budget is reported. Check what the runner's timeout bounds: it may cover more than one test (Node's `--test-timeout` also bounds each file)."; ¶5 "- **Limits list.** One checked-in list names each existing test or file allowed over a default, with its measured limit or exemption and reason. New tests meet the defaults."; ¶6 "- **Only down.** An ordinary change may only lower or remove limits and entries. To raise a limit, add an entry or widen an exemption, first get an explicit owner-approved planning decision that records the reason and the measurement. Until then, make no such edit and do not skip or weaken the project's limit check."; ¶7 "- **Lowest runtime.** Run the change lane on the lowest runtime version the project supports."; ¶8 "- **Failure reporting.** The project's declared test command names each failure in its last output lines and prints the path of its full log."
- Rows: no change row cites old text; new R451, R452, R453, R454, R455, R456, R457, R458, R459
- Feeds: none: no old row
- Already read by: none

### SW98 · `.openspec-kit/standards/testing-and-evidence.md` › Share the host test lock: new section (5 paragraphs)
- Hunks: HK-change-3
- Class: added
- Kit text now: § "Share the host test lock"; ¶1 "This applies when a project's heavy test runs share a host with other projects. A project that never shares a host need not add the lock. On a host without `flock` (for example Windows or macOS) the run warns once and continues uncoordinated. Like the contract, this is guidance the project's own runner enforces; the Kit source repository's `scripts/host-test-lock.mjs` is a design reference, not Kit payload."; ¶2 "- **Heavy runs only.** The change lane, the integration check and completion or slow-lane checks take the host lock `/tmp/host-test.lock`. Fast tiers, single files and ad-hoc runs do not. Agents never wrap a command in `flock` by hand."; ¶3 "- **Short holds.** A test group is one runner invocation bounded by its own declared timeout. One hold covers at most one test-group run. A check made of several groups releases the lock between groups. Holds never expire automatically."; ¶4 "- **Blocking waits.** A run waits for the lock by blocking, never by polling. Waiting, including between a check's groups, never counts toward lane or group time."; ¶5 "- **Shared details.** A separate holder process, which test processes do not inherit, holds the lock with `flock`. The holder writes `/tmp/host-test.lock.note` as JSON with `checkout`, `branch` and `startedAt`, which a waiting run names. A holding run sets `OSGK_HOST_TEST_LOCK=held` for its children, and a nested run that sees it does not wait again."
- Rows: no change row cites old text; new R460, R461, R462, R463, R464, R465
- Feeds: none: no old row
- Already read by: none

### SW99 · `.openspec-kit/standards/testing-and-evidence.md` › Run the project's declared pre-integration check: adds “Change Complete runs the check; Change Execute and Change Review …”, drops “The three workflows that use it state”
- Hunks: HK-change-4
- Class: modified
- Kit text now: "This subsection owns the pre-integration check rules. Change Complete runs the check; Change Execute and Change Review handle its failures. Each states only its step and links here. Adoption guidance is in [Declare a pre-integration check](../docs/pre-integration-check.md)."
- Kit text before: "This subsection owns the pre-integration check rules. The three workflows that use it state only their step and link here. Adoption guidance is in [Declare a pre-integration check](../docs/pre-integration-check.md)."
- Rows: change R425 cite the old text; new R466
- Feeds: R425 (`out-of-scope:pointer`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: none

### SW100 · `.openspec-kit/standards/testing-and-evidence.md` › Run the project's declared pre-integration check: adds “there, unless the helper reuses the”, drops “result is never reused (see”
- Hunks: HK-change-5
- Class: modified
- Kit text now: "- At the pre-integration step: after the completion checkpoint `C`, Complete computes the exact tree integration will produce and runs the check there, unless the helper reuses the pre-archive pass under the four conditions in **Rerun** below."
- Kit text before: "- At the pre-integration step: after the completion checkpoint `C`, Complete computes the exact tree integration will produce and reruns the check there. The pre-archive result is never reused (see **Rerun** below)."
- Rows: change R438 cite the old text; new R467
- Feeds: R438 (`action:change.complete/route:archived`) → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/history/adopted-drafts/change.mapping.md:141` (KM-11); register entries naming `change.complete`: AD53, AD69, AD71, AD104, AD105, AD177, AD187, AD280
- Already read by: none

### SW101 · `.openspec-kit/standards/testing-and-evidence.md` › Run the project's declared pre-integration check: adds “failing part the record names, or runs targeted tests and …”, drops “gate described above and requires every run to pass. Change …”
- Hunks: HK-change-5
- Class: modified
- Kit text now: "**Which workflow runs it.** Change Complete only, as the gate above, and it requires every run to pass. Change Execute does not run it, in a first delivery or a fix round. Before its checkpoint it runs the tests that cover what it changed and records them in `evidence.md`. After a Complete-returned failure it reruns the failing part the record names, or runs targeted tests and records the limitation when the record names none. When the failing step the record names is the whole declared command, it reruns only the failing tests the output names, or takes the targeted-tests path when it names none. Change Review does not run it or check a run record."
- Kit text before: "**Which workflow runs it.** Change Execute runs it on its staged delivery before its checkpoint and records the result in `evidence.md`; the recorded tree is the staged delivery before that record is added. Change Complete is the gate described above and requires every run to pass. Change Review confirms Execute's record matches the delivery checkpoint apart from the change's own `evidence.md` and flags any edit to the declaration; it does not rerun the check."
- Rows: change R439, R439a, R439b, R439c cite the old text; new R468, R468a, R468b, R468c
- Feeds: R439 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R439a (`action:change.execute/route:tasks-done`) → `action:change.execute` (`K/framework.md:543`, `W/drafts/execute.md:7`); `W/history/adopted-drafts/change.mapping.md:141` (KM-11); R439b (`action:change.complete/route:archived`) → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/history/adopted-drafts/change.mapping.md:141` (KM-11); R439c (`action:review.delivery/step:review-delivery`) → `action:review.delivery` (`K/framework.md:769`, `W/drafts/review.md:104`); `W/history/adopted-drafts/change.mapping.md:141` (KM-11); register entries naming `change.execute`, `change.complete`, `review.delivery`: AD2, AD23, AD32, AD50, AD51, AD53, AD69, AD71, AD72, AD73, AD104, AD105, AD106, AD113, AD115, AD117, AD155, AD162, AD177, AD185, AD187, AD189, AD240, AD250, AD268, AD280
- Already read by: none

### SW102 · `.openspec-kit/standards/testing-and-evidence.md` › Run the project's declared pre-integration check: adds “failed. Only a pass is reused: a waiver never carries …”, drops “step Complete always reruns the declared check”
- Hunks: HK-change-6
- Class: modified
- Kit text now: "**Rerun.** Complete saves the practice archive's JSON outside the repository and passes it to the helper (`--ref <throwaway> --practice <saved>`) at the pre-integration step, on a throwaway two-parent commit with no ref. The helper reports `reused` and runs nothing only when all four hold: the practice run passed (and its saved tree listing rebuilds its tree id); the integration target `T` is unchanged; the declaration digests are the same; and the integrated tree differs from the practice tree only in this change's archived `evidence.md` and `evidence/` files. Otherwise it runs the check on the integrated tree and states the first condition that failed. Only a pass is reused: a waiver never carries over. A project whose check reads change evidence, `HEAD`, history, refs, time or the environment sets `reuse-practice-pass: false` in its declaration. Complete records a reused result as `pre-integration check: reused from <practice tree id>` with the integrated tree id and the reason, never as a pass, and records any other result with the reason reuse did not apply. It integrates only a tree whose result passed, was reused or carries an exact waiver."
- Kit text before: "**Rerun.** The pre-archive result is not reused. At the pre-integration step Complete always reruns the declared check on the exact integrated tree, using a throwaway two-parent commit with no ref, and records both the pre-archive checked tree and the integrated tree with every run's result. Rerunning on the tree that will integrate costs one run and removes any need to prove that an earlier result still applies. Complete integrates only a tree whose runs all passed or whose failing result carries an exact waiver."
- Rows: change R444 cite the old text; new R469
- Feeds: R444 (`action:change.complete/route:archived`) → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/history/adopted-drafts/change.mapping.md:141` (KM-11); register entries naming `change.complete`: AD53, AD69, AD71, AD104, AD105, AD177, AD187, AD280
- Already read by: none

### SW103 · `.openspec-kit/standards/testing-and-evidence.md` › Run the project's declared pre-integration check: adds “rerun of the failing part”, drops “result”
- Hunks: HK-change-7
- Class: modified
- Kit text now: "**Recovery for an already-archived change.** When the check fails for a change already archived on its own unintegrated branch, including one archived by an earlier Kit version and a failed pre-integration rerun, Complete performs no further archive, link, roadmap or integration effect and implements nothing. It commits `complete: recovery checkpoint after pre-integration check failure for <name>`, records a stop of kind `pre-integration-check` in the archived `evidence.md`, and names the correction route and the owner waiver. Change Execute then changes implementation files only, appends the correction and a passing rerun of the failing part to the archived `evidence.md`, and checkpoints; Change Review checks that correction and records its finding in the archived `evidence.md`; Complete resumes at the pre-integration step with the correction's descendant as `C`. Neither workflow edits `.osgk/integration-check.yaml` in that mode without the owner's exact approval, and a fix that would change accepted meaning needs a new change. Unarchiving stays forbidden."
- Kit text before: "**Recovery for an already-archived change.** When the check fails for a change already archived on its own unintegrated branch, including one archived by an earlier Kit version and a failed pre-integration rerun, Complete performs no further archive, link, roadmap or integration effect and implements nothing. It commits `complete: recovery checkpoint after pre-integration check failure for <name>`, records a stop of kind `pre-integration-check` in the archived `evidence.md`, and names the correction route and the owner waiver. Change Execute then changes implementation files only, appends the correction and a fresh passing result to the archived `evidence.md`, and checkpoints; Change Review checks that correction and records its finding in the archived `evidence.md`; Complete resumes at the pre-integration step with the correction's descendant as `C`. Neither workflow edits `.osgk/integration-check.yaml` in that mode without the owner's exact approval, and a fix that would change accepted meaning needs a new change. Unarchiving stays forbidden."
- Rows: change R446 cite the old text; new R470
- Feeds: R446 (`action:change.complete/route:blocked`) → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/history/adopted-drafts/change.mapping.md:141` (KM-11); register entries naming `change.complete`: AD53, AD69, AD71, AD104, AD105, AD177, AD187, AD280
- Already read by: none

### SW104 · `.openspec-kit/standards/testing-and-evidence.md` › Run the project's declared pre-integration check: adds “records”, drops “Execute and”
- Hunks: HK-change-8
- Class: modified
- Kit text now: "**No declaration.** Nothing about integration changes. Complete records the single line `pre-integration check: none declared`."
- Kit text before: "**No declaration.** Nothing about integration changes. Execute and Complete each record the single line `pre-integration check: none declared`."
- Rows: change R447 cite the old text; new R471
- Feeds: R447 (`command:integration-check`) → `command:integration-check` (`W/drafts/complete.md:242`); `W/history/adopted-drafts/change.mapping.md:141` (KM-11); register entries naming `integration-check`: AD58, AD264
- Already read by: none

## review

### SW105 · `.agents/skills/osgk-change-review/SKILL.md` › Archived-correction review: adds “rerun of the failing part.”, drops “fresh check result.”
- Hunks: HK-review-1
- Class: modified
- Kit text now: "2. The recorded stop kind is `pre-integration-check`, followed by Execute's correction and its rerun of the failing part."
- Kit text before: "2. The recorded stop kind is `pre-integration-check`, followed by Execute's correction and its fresh check result."
- Rows: review R99 cite the old text; new R780
- Feeds: R99 (`action:review.delivery/step:read-delivery`) → G14 → `action:review.delivery` (`K/framework.md:769`, `W/drafts/review.md:104`); `W/drafts/review.mapping.md:32` (step `read-delivery` (observe)), `W/drafts/review.mapping.md:33` (step `read-delivery` Blocked if); register entries naming `review.delivery`: AD2, AD23, AD115, AD177, AD189, AD250
- Already read by: none

### SW106 · `.agents/skills/osgk-change-review/SKILL.md` › Archived-correction review: adds “record named none and recorded targeted tests. Review runs no …”, drops “check matches the correction: it must be”
- Hunks: HK-review-2
- Class: modified
- Kit text now: "Then confirm Execute recorded a passing rerun of the failing part named by Complete's record, or stated that the record named none and recorded targeted tests. Review runs no tests here. A declaration edit (`.osgk/integration-check.yaml`) is an unresolved finding with the exact difference unless the owner's approval for that edit is recorded."
- Kit text before: "Then confirm the recorded check matches the correction: it must be a `pass` whose tree equals the correction's tip tree, or differs from it only in the archived change's own `evidence.md`. A declaration edit (`.osgk/integration-check.yaml`) is an unresolved finding with the exact difference unless the owner's approval for that edit is recorded."
- Rows: review R101 cite the old text; new R781
- Feeds: R101 (`command:integration-check`) → G63 → `command:integration-check` (`W/drafts/complete.md:242`); register entries naming `integration-check`: AD58, AD264
- Already read by: none

### SW107 · `.agents/skills/osgk-change-review/SKILL.md` › Archived-correction review: adds “rerun check”, drops “tree match”
- Hunks: HK-review-3
- Class: modified
- Kit text now: "- a **no-defect finding** when the conditions and the rerun check hold; that finding is the condition for Change Complete to resume at its pre-integration step;"
- Kit text before: "- a **no-defect finding** when the conditions and the tree match hold; that finding is the condition for Change Complete to resume at its pre-integration step;"
- Rows: review R103 cite the old text; new R782
- Feeds: R103 (`action:review.delivery/route:delivery-passed`) → G20 → `action:review.delivery` (`K/framework.md:769`, `W/drafts/review.md:104`); `W/drafts/review.mapping.md:38` (route `delivery passed` → change.complete), `W/drafts/review.mapping.md:39` (route `blocked` → review.dispose (explicit)), `W/drafts/review.mapping.md:40` (Notes); register entries naming `review.delivery`: AD2, AD23, AD115, AD177, AD189, AD250
- Already read by: none

### SW108 · `.agents/skills/osgk-change-review/SKILL.md` › Preflight: adds “If it returns `pending`, run the returned `review-poll` command with …”
- Hunks: HK-review-4
- Class: modified
- Kit text now: "2. For automatic isolation follow [Freeze a contained packet](../../../.openspec-kit/standards/review-and-response.md#freeze-a-contained-packet) for the local/external route under [Model roles](../../../.openspec-kit/standards/harness-workspaces.md#model-roles), validation, fallback and one-shot read-only return; record the usability decision for a flagged result before Stage 2. Pass `--coverage new|effectively-new` and `--round <n>` as recorded, and `--owner-decision <ref>` for an `effectively-new` coverage (cite the owner's recorded yes) or when the owner decided to continue past round 3. For an owner-requested review pass `--owner-request "<their words>"`. `start` blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s. If it returns `pending`, run the returned `review-poll` command with the same time limit until it returns a final result. Polling is not a retry; never start another reviewer for that review. Do not change anything in the worktree (no edits, staging or commits) until the final result: the repository post-check compares it with its state before the review. If a `review-poll` call is killed by its time limit, run the same `review-poll` command again. A bounded round makes no helper call. A helper refusal is not a setup failure: fix the command, or correct the classification from the review record, or stop for the owner. Never change the recorded values to get past it."
- Kit text before: "2. For automatic isolation follow [Freeze a contained packet](../../../.openspec-kit/standards/review-and-response.md#freeze-a-contained-packet) for the local/external route under [Model roles](../../../.openspec-kit/standards/harness-workspaces.md#model-roles), validation, fallback and one-shot read-only return; record the usability decision for a flagged result before Stage 2. Pass `--coverage new|effectively-new` and `--round <n>` as recorded, and `--owner-decision <ref>` for an `effectively-new` coverage (cite the owner's recorded yes) or when the owner decided to continue past round 3. For an owner-requested review pass `--owner-request "<their words>"`. `start` blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s. A bounded round makes no helper call. A helper refusal is not a setup failure: fix the command, or correct the classification from the review record, or stop for the owner. Never change the recorded values to get past it."
- Rows: review R147 cite the old text; new R783
- Feeds: R147 (`command:reviewer-dispatch`) → G55 → `command:reviewer-dispatch` (`K/framework.md:2641`); no register entry names `reviewer-dispatch`
- Already read by: `W/conversion/sessions/drift.md:210` (64424a6f → 137ebaa3)

### SW109 · `.agents/skills/osgk-change-review/SKILL.md` › Stage 1 — inspect and challenge: paragraph removed (“9. Confirm the pre-integration record. `evidence.md` must record …”)
- Hunks: HK-review-5
- Class: removed
- Kit text now: none (removed)
- Kit text before: "9. Confirm the pre-integration record. `evidence.md` must record a `pass` result (or `pre-integration check: none declared`) whose tree matches the delivery checkpoint once the change's own `evidence.md` is excluded; use the helper's exported `matchesCheckpoint(recordedTree, checkpoint, { change })` with the change's name, rather than a hand comparison. A missing, mismatched, failing or `invalid-declaration` record is an unresolved finding unless the owner waived it under the shared override rule. Do not rerun the check; Change Complete's gate owns the run. Report any difference to `.osgk/integration-check.yaml` between the change's base and the delivery tip — added, removed or edited — as a finding for the owner, naming the exact difference ([rules](../../../.openspec-kit/standards/testing-and-evidence.md#run-the-projects-declared-pre-integration-check))."
- Rows: review R155, R155a, R155b, R155c, R155d cite the old text; no new row
- Feeds: R155 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R155a (`action:review.delivery/step:review-delivery`) → G15 → `action:review.delivery` (`K/framework.md:769`, `W/drafts/review.md:104`); `W/drafts/review.mapping.md:34` (step `review-delivery` (review)); R155b (`command:integration-check`) → G63 → `command:integration-check` (`W/drafts/complete.md:242`); R155c (`action:review.delivery/step:review-delivery`) → G15 → `action:review.delivery` (`K/framework.md:769`, `W/drafts/review.md:104`); `W/drafts/review.mapping.md:34` (step `review-delivery` (review)); R155d (`action:review.delivery/step:review-delivery`) → G15 → `action:review.delivery` (`K/framework.md:769`, `W/drafts/review.md:104`); `W/drafts/review.mapping.md:34` (step `review-delivery` (review)); register entries naming `review.delivery`, `integration-check`: AD2, AD23, AD58, AD115, AD177, AD189, AD250, AD264
- Already read by: none

### SW110 · `.agents/skills/osgk-plan-review/SKILL.md` › Preflight: adds “If it returns `pending`, run the returned `review-poll` command with …”
- Hunks: HK-review-6
- Class: modified
- Kit text now: "4. For automatic isolation follow [Freeze a contained packet](../../../.openspec-kit/standards/review-and-response.md#freeze-a-contained-packet) for the local/external route under [Model roles](../../../.openspec-kit/standards/harness-workspaces.md#model-roles), validation, fallback and one-shot read-only return; record the usability decision for a flagged result before Stage 2. Pass `--coverage new|effectively-new` and `--round <n>` as recorded, and `--owner-decision <ref>` for an `effectively-new` coverage (cite the Stage 2 record of the owner's yes) or when the owner decided to continue past round 3. For an owner-requested review pass `--owner-request "<their words>"`. `start` blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s. If it returns `pending`, run the returned `review-poll` command with the same time limit until it returns a final result. Polling is not a retry; never start another reviewer for that review. Do not change anything in the worktree (no edits, staging or commits) until the final result: the repository post-check compares it with its state before the review. If a `review-poll` call is killed by its time limit, run the same `review-poll` command again. A bounded round makes no helper call. A helper refusal is not a setup failure: fix the command, or correct the classification from the review record, or stop for the owner. Never change the recorded values to get past it."
- Kit text before: "4. For automatic isolation follow [Freeze a contained packet](../../../.openspec-kit/standards/review-and-response.md#freeze-a-contained-packet) for the local/external route under [Model roles](../../../.openspec-kit/standards/harness-workspaces.md#model-roles), validation, fallback and one-shot read-only return; record the usability decision for a flagged result before Stage 2. Pass `--coverage new|effectively-new` and `--round <n>` as recorded, and `--owner-decision <ref>` for an `effectively-new` coverage (cite the Stage 2 record of the owner's yes) or when the owner decided to continue past round 3. For an owner-requested review pass `--owner-request "<their words>"`. `start` blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s. A bounded round makes no helper call. A helper refusal is not a setup failure: fix the command, or correct the classification from the review record, or stop for the owner. Never change the recorded values to get past it."
- Rows: review R54 cite the old text; new R784
- Feeds: R54 (`command:reviewer-dispatch`) → G55 → `command:reviewer-dispatch` (`K/framework.md:2641`); no register entry names `reviewer-dispatch`
- Already read by: `W/conversion/sessions/drift.md:210` (64424a6f → 137ebaa3)

### SW111 · `.openspec-kit/standards/review-and-response.md` › Freeze a contained packet: adds “[--approval '<owner words>']”, drops “[--approval-source launch-statement-yes --owner-words <yes>]”
- Hunks: HK-review-7
- Class: modified
- Kit text now: "```sh node .openspec-kit/bin/session-handoff.mjs start --kind plan|change \ --coverage new|effectively-new --round <n> \ [--owner-decision <ref> | --owner-request "<owner words>"] \ [--model <model> --thinking <level>] [--baseline <sha>] [--feedback-file <f>] \ [--approval "<owner words>"] \ [--tier first-line|extraordinary] [--escalation-approval <words>] ```"
- Kit text before: "```sh node .openspec-kit/bin/session-handoff.mjs start --kind plan|change \ --coverage new|effectively-new --round <n> \ [--owner-decision <ref> | --owner-request "<owner words>"] \ [--model <model> --thinking <level>] [--baseline <sha>] [--feedback-file <f>] \ [--approval-source launch-statement-yes --owner-words <yes>] \ [--tier first-line|extraordinary] [--escalation-approval <words>] ```"
- Rows: review R630 cite the old text; new R785
- Feeds: R630 (`command:reviewer-dispatch`) → G55 → `command:reviewer-dispatch` (`K/framework.md:2641`); no register entry names `reviewer-dispatch`
- Already read by: `W/conversion/routing/drift.md:83` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:214` (64424a6f → 137ebaa3); drift rows SD7

### SW112 · `.openspec-kit/standards/review-and-response.md` › Freeze a contained packet: new paragraph (“A refused or uncertain start is recovered as …”)
- Hunks: HK-review-8
- Class: added
- Kit text now: "A refused or uncertain start is recovered as in [Owner-approved session launch](harness-workspaces.md#owner-approved-session-launch) step 4: correct and rerun only when `attempts` is empty, and check the session list for the marker before any other rerun."
- Rows: no review row cites old text; new R786
- Feeds: none: no old row
- Already read by: `W/conversion/routing/drift.md:83` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:214` (64424a6f → 137ebaa3); drift rows SD7

### SW113 · `.openspec-kit/standards/review-and-response.md` › Freeze a contained packet: paragraph removed (“Once `start` has returned, never run it again …”)
- Hunks: HK-review-8
- Class: removed
- Kit text now: none (removed)
- Kit text before: "Once `start` has returned, never run it again for the same work, except once after `handoff-authority-or-identity-missing` or `model-choice-required`: those refusals launch nothing, so supply the missing arguments from the same approval and run it once more. If its output cannot be read, inspect it or ask the owner instead of retrying."
- Rows: review R631 cite the old text; no new row
- Feeds: R631 (`command:reviewer-dispatch`) → G55 → `command:reviewer-dispatch` (`K/framework.md:2641`); no register entry names `reviewer-dispatch`
- Already read by: `W/conversion/routing/drift.md:83` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:214` (64424a6f → 137ebaa3); drift rows SD7

### SW114 · `.openspec-kit/standards/review-and-response.md` › Freeze a contained packet: adds “If it returns `pending`, run the returned `review-poll` command with …”
- Hunks: HK-review-9
- Class: modified
- Kit text now: "`start` blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s. If it returns `pending`, run the returned `review-poll` command with the same time limit until it returns a final result. Polling is not a retry; never start another reviewer for that review. Do not change anything in the worktree (no edits, staging or commits) until the final result: the repository post-check compares it with its state before the review. If a `review-poll` call is killed by its time limit, run the same `review-poll` command again."
- Kit text before: "`start` blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s."
- Rows: review R632 cite the old text; new R787
- Feeds: R632 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/sessions/drift.md:214` (64424a6f → 137ebaa3); drift rows SD7

### SW115 · `.openspec-kit/standards/review-and-response.md` › Freeze a contained packet: adds “stall,”
- Hunks: HK-review-10
- Class: modified
- Kit text now: "Validate the packet. For change Plan/Change Review, use the profile standard's explicit-choice or configured-role precedence. Local starts a fresh contained Paseo `pi-reviewer` session through the session-handoff helper; external returns the External Advisory packet. The owner choice or configured role selects the route and pair, not a mechanism. Only [bounded launch recovery](harness-workspaces.md#bounded-launch-recovery) may retry a start. Native Codex has no local reviewer route. Missing or mismatched profile/bridge, unavailable pair, dispatch/wait/collection failure, unlocated, empty or oversized output, timeout, stall, cleanup failure or repository post-check failure admits no partial result and returns the external-reviewer handoff. Ask before any required push."
- Kit text before: "Validate the packet. For change Plan/Change Review, use the profile standard's explicit-choice or configured-role precedence. Local starts a fresh contained Paseo `pi-reviewer` session through the session-handoff helper; external returns the External Advisory packet. The owner choice or configured role selects the route and pair, not a mechanism. Only [bounded launch recovery](harness-workspaces.md#bounded-launch-recovery) may retry a start. Native Codex has no local reviewer route. Missing or mismatched profile/bridge, unavailable pair, dispatch/wait/collection failure, unlocated, empty or oversized output, timeout, cleanup failure or repository post-check failure admits no partial result and returns the external-reviewer handoff. Ask before any required push."
- Rows: review R635 cite the old text; new R788
- Feeds: R635 (`command:reviewer-dispatch`) → G55 → `command:reviewer-dispatch` (`K/framework.md:2641`); no register entry names `reviewer-dispatch`
- Already read by: `W/conversion/sessions/drift.md:214` (64424a6f → 137ebaa3); drift rows SD7

### SW116 · `.openspec-kit/standards/review-and-response.md` › Freeze a contained packet: adds “A reviewer whose log has not grown for 5 minutes …”, drops “the ten-minute ceiling,”
- Hunks: HK-review-11
- Class: modified
- Kit text now: "The local reviewer writes nothing and returns one labeled advisory result within up to 60 minutes through `start` and `review-poll`, then stops/archives; never resume it or send follow-up work. A reviewer whose log has not grown for 5 minutes (after the first 600 s), or whose session failed or is missing in `start` or a poll, ends as `review-stalled`, and one still running at 60 minutes ends as `review-timeout`; neither admits a partial result. An abandoned review (its presiding agent stopped polling) keeps running until Paseo ends it; a later helper call deletes its private state and diff. Record `paseo-session: contained (pi-reviewer)`, requested/observed identity and the repository post-check, including its inability to detect pushes/external writes. Roadmap isolation returns only the manual or External Advisory frozen packet. Bounded Stage 1 stays in the presiding context and dispatches no reviewer unless the owner asked for the review. An owner's request dispatches from the current session; no fresh session is opened for isolation."
- Kit text before: "The local reviewer writes nothing and returns one labeled advisory result within the ten-minute ceiling, then stops/archives; never resume it or send follow-up work. Record `paseo-session: contained (pi-reviewer)`, requested/observed identity and the repository post-check, including its inability to detect pushes/external writes. Roadmap isolation returns only the manual or External Advisory frozen packet. Bounded Stage 1 stays in the presiding context and dispatches no reviewer unless the owner asked for the review. An owner's request dispatches from the current session; no fresh session is opened for isolation."
- Rows: review R636, R636a, R636b, R636c cite the old text; new R789, R789a, R789b, R789c
- Feeds: R636 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R636a (`action:review.worker/route:return`) → G24, G55 → `action:review.worker` (`K/framework.md:811`, `W/drafts/review.md:163`); `W/drafts/review.mapping.md:63` (route `return` → caller), `W/drafts/review.mapping.md:64` (Notes); R636b (`superseded:M2`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R636c (`rule:review.isolation`) → G38 → `rule:review.isolation` (`K/framework.md:1668`); register entries naming `review.worker`, `review.isolation`: AD3, AD177, AD190
- Already read by: `W/conversion/sessions/drift.md:214` (64424a6f → 137ebaa3); drift rows SD7

### SW117 · `openspec/specs/change-review/spec.md` › Requirement: Review checks a correction to an archived change: adds “It SHALL NOT run the declared check.”
- Hunks: HK-review-32
- Class: modified
- Kit text now: "Change Review SHALL accept an archived change under the same conditions as Change Execute's archived-correction mode and SHALL review only the correction made since the recovery checkpoint. It SHALL record its finding in the archived `evidence.md` and SHALL NOT reopen acceptance or edit earlier review records. It SHALL NOT run the declared check."
- Kit text before: "Change Review SHALL accept an archived change under the same conditions as Change Execute's archived-correction mode and SHALL review only the correction made since the recovery checkpoint. It SHALL record its finding in the archived `evidence.md` and SHALL NOT reopen acceptance or edit earlier review records."
- Rows: review R396 cite the old text; new R790
- Feeds: R396 (`action:review.delivery/step:read-delivery`) → G14 → `action:review.delivery` (`K/framework.md:769`, `W/drafts/review.md:104`); `W/drafts/review.mapping.md:32` (step `read-delivery` (observe)), `W/drafts/review.mapping.md:33` (step `read-delivery` Blocked if); register entries naming `review.delivery`: AD2, AD23, AD115, AD177, AD189, AD250
- Already read by: none

### SW118 · `openspec/specs/change-review/spec.md` › Requirement: Review verifies the recorded pre-integration check result: requirement removed
- Hunks: HK-review-31
- Class: removed
- Kit text now: none (removed)
- Kit text before: "Change Review SHALL confirm that `evidence.md` records a `pass` result, or `pre-integration check: none declared`, whose tree id matches the delivery checkpoint once the change's own `evidence.md` is excluded. A missing, mismatched, failing or `invalid-declaration` record SHALL be an unresolved finding unless the owner waived it under the shared override rule. Review SHALL NOT rerun the check as a substitute for Change Complete's gate."
- Rows: review R394, R394a, R394b cite the old text; no new row
- Feeds: R394 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R394a (`action:review.delivery/step:review-delivery`) → G15 → `action:review.delivery` (`K/framework.md:769`, `W/drafts/review.md:104`); `W/drafts/review.mapping.md:34` (step `review-delivery` (review)); R394b (`action:review.delivery/step:review-delivery`) → G15 → `action:review.delivery` (`K/framework.md:769`, `W/drafts/review.md:104`); `W/drafts/review.mapping.md:34` (step `review-delivery` (review)); register entries naming `review.delivery`: AD2, AD23, AD115, AD177, AD189, AD250
- Already read by: none

### SW119 · `openspec/specs/change-review/spec.md` › Requirement: Review flags edits to the declaration: requirement removed
- Hunks: HK-review-31
- Class: removed
- Kit text now: none (removed)
- Kit text before: "Change Review SHALL report any difference to `.osgk/integration-check.yaml` between the change's base and the delivery tip as a finding for the owner."
- Rows: review R395 cite the old text; no new row
- Feeds: R395 (`action:review.delivery/step:review-delivery`) → G15 → `action:review.delivery` (`K/framework.md:769`, `W/drafts/review.md:104`); `W/drafts/review.mapping.md:34` (step `review-delivery` (review)); register entries naming `review.delivery`: AD2, AD23, AD115, AD177, AD189, AD250
- Already read by: none

### SW120 · `openspec/specs/governed-review/spec.md` › Requirement: Isolation failures admit no partial result and selection grants no authority: adds “cleanup, a stalled reviewer, or expiry of the overall limit”, drops “cleanup”
- Hunks: HK-review-36
- Class: modified
- Kit text now: "Failure of required permission, packet, runtime truth, output collection, session end or cleanup, a stalled reviewer, or expiry of the overall limit SHALL admit no partial result and route to the external reviewer. A collected result with only format problems is not an output failure; it follows the presiding usability decision. Selection SHALL grant no mutation authority."
- Kit text before: "Failure of required permission, packet, runtime truth, output collection, session end or cleanup SHALL admit no partial result and route to the external reviewer. A collected result with only format problems is not an output failure; it follows the presiding usability decision. Selection SHALL grant no mutation authority."
- Rows: review R523 cite the old text; new R791
- Feeds: R523 (`command:reviewer-dispatch`) → G55 → `command:reviewer-dispatch` (`K/framework.md:2641`); no register entry names `reviewer-dispatch`
- Already read by: `W/conversion/sessions/drift.md:172` (64424a6f → 137ebaa3)

### SW121 · `openspec/specs/governed-review/spec.md` › Requirement: The local reviewer runs one bounded session: adds “a 60-minute overall limit,”, drops “the ten-minute ceiling,”
- Hunks: HK-review-38
- Class: modified
- Kit text now: "The single supported session-handoff helper SHALL start exactly one new `pi-reviewer` session in the change workspace, deliver only the frozen packet, wait for its result within a 60-minute overall limit, collect one labeled advisory result for the presiding agent, and end the session. It SHALL never send the packet to, resume or import a session it did not start for this review."
- Kit text before: "The single supported session-handoff helper SHALL start exactly one new `pi-reviewer` session in the change workspace, deliver only the frozen packet, wait within the ten-minute ceiling, collect one labeled advisory result for the presiding agent, and end the session. It SHALL never send the packet to, resume or import a session it did not start for this review."
- Rows: review R530 cite the old text; new R792
- Feeds: R530 (`command:reviewer-dispatch`) → G55 → `command:reviewer-dispatch` (`K/framework.md:2641`); no register entry names `reviewer-dispatch`
- Already read by: `W/conversion/sessions/drift.md:172` (64424a6f → 137ebaa3)

### SW122 · `openspec/specs/governed-review/spec.md` › Requirement: Session-handoff start instructions state its time limit: adds “Instructions for a review start SHALL also state that a …”
- Hunks: HK-review-40
- Class: modified
- Kit text now: "Instructions that tell an agent to run `session-handoff.mjs start` SHALL state that it blocks until it finishes (a review waits up to 600 seconds), and that it needs a Bash time limit of at least 660 seconds. Instructions for a review start SHALL also state that a `pending` result is followed by running the returned `review-poll` command, under the same 660-second limit, until a final result, and that polling is not a retry."
- Kit text before: "Instructions that tell an agent to run `session-handoff.mjs start` SHALL state that it blocks until it finishes (a review waits up to 600 seconds), and that it needs a Bash time limit of at least 660 seconds."
- Rows: review R551 cite the old text; new R793
- Feeds: R551 (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/sessions/drift.md:172` (64424a6f → 137ebaa3)

### SW123 · `openspec/specs/governed-review/spec.md` › Requirement: A running local review is polled until it ends: new requirement
- Hunks: HK-review-41
- Class: added
- Kit text now: "`start` SHALL wait up to 600 seconds for the reviewer. When the reviewer is still running then, `start` SHALL leave it running and return `pending`, and each `review-poll` call SHALL wait up to a further 600 seconds. A poll SHALL leave the reviewer running only while it is on track: the session is running and its log has grown within the last 5 minutes. Polling a session the helper started for this review SHALL send it nothing and is not a retry."
- Rows: no review row cites old text; new R794
- Feeds: none: no old row
- Already read by: `W/conversion/sessions/drift.md:172` (64424a6f → 137ebaa3); drift rows SD7

## execute

### SW124 · `.agents/skills/osgk-change-execute/SKILL.md` › Report every task: adds “of under 100 characters each as visible text. Longer notes …”, drops “in the conversation:”
- Hunks: HK-execute-1
- Class: modified
- Kit text now: "This rule applies throughout delivery, on every model. For each `tasks.md` task, post two lines of under 100 characters each as visible text. Longer notes are turned into hidden progress updates, so keep each line short."
- Kit text before: "This rule applies throughout delivery, on every model. For each `tasks.md` task, post two lines in the conversation:"
- Rows: execute R8 cite the old text; new R440
- Feeds: R8 (`action:execute.worker/step:do-task`) → G10 → `action:execute.worker` (`K/framework.md:599`, `W/drafts/execute.md:76`); `W/drafts/execute.mapping.md:29` (step `do-task` (act)), `W/drafts/execute.mapping.md:48` (`change/tasks.md`), `W/drafts/execute.mapping.md:68` (H-T1–H-T6); register entries naming `execute.worker`: AD33, AD106, AD177, AD186
- Already read by: `W/conversion/routing/drift.md:89` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:204` (64424a6f → 137ebaa3)

### SW125 · `.agents/skills/osgk-change-execute/SKILL.md` › Report every task: adds “`▶ <label> <short title> (N/M): <a few words on what …”, drops “sequential `id`), its title and the counts. Directly below it, …”
- Hunks: HK-execute-1
- Class: modified
- Kit text now: "- **Start line**: write it in the same response as the task's first tool call, before that call: `▶ <label> <short title> (N/M): <a few words on what and why>`. `<label>` is the `tasks.md` number (such as `2.3`), not the CLI's `id`. Never begin a task's tool calls in a response that lacks its start line."
- Kit text before: "- **Start line**: write it as text in the same response as the task's first tool call, before that call: the task's `tasks.md` label (such as `2.3`, not the CLI's sequential `id`), its title and the counts. Directly below it, write at least one plain sentence saying what the task will do and why. Never begin a task's tool calls in a response that lacks its start line."
- Rows: execute R9 cite the old text; new R441
- Feeds: R9 (`action:execute.worker/step:do-task`) → G10 → `action:execute.worker` (`K/framework.md:599`, `W/drafts/execute.md:76`); `W/drafts/execute.mapping.md:29` (step `do-task` (act)), `W/drafts/execute.mapping.md:48` (`change/tasks.md`), `W/drafts/execute.mapping.md:68` (H-T1–H-T6); register entries naming `execute.worker`: AD33, AD106, AD177, AD186
- Already read by: `W/conversion/routing/drift.md:89` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:204` (64424a6f → 137ebaa3)

### SW126 · `.agents/skills/osgk-change-execute/SKILL.md` › Report every task: adds “`✓ <label> (N/M): <result, a few words>`”, drops “the same label, title and refreshed counts as text”
- Hunks: HK-execute-2
- Class: modified
- Kit text now: "- **Completion line**: after the tool call that ticks the task's checkbox and refreshes `openspec instructions apply --change <name> --json` returns, write `✓ <label> (N/M): <result, a few words>` in your next response, before any tool call for the next task. That response may also carry the next task's start line."
- Kit text before: "- **Completion line**: after the tool call that ticks the task's checkbox and refreshes `openspec instructions apply --change <name> --json` returns, write the same label, title and refreshed counts as text in your next response, before any tool call for the next task. That response may also carry the next task's start line."
- Rows: execute R10 cite the old text; new R442
- Feeds: R10 (`action:change.execute/step:verify-units`) → G6 → `action:change.execute` (`K/framework.md:543`, `W/drafts/execute.md:7`); `W/drafts/execute.mapping.md:16` (step `verify-units` (review)), `W/drafts/execute.mapping.md:17` (record `change-ledger › evidence` · when), `W/drafts/execute.mapping.md:18` (record `change-ledger › review` · when); register entries naming `change.execute`: AD32, AD50, AD51, AD72, AD73, AD106, AD113, AD117, AD155, AD162, AD177, AD185, AD240, AD268
- Already read by: `W/conversion/routing/drift.md:89` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:204` (64424a6f → 137ebaa3)

### SW127 · `.agents/skills/osgk-change-execute/SKILL.md` › Report every task: adds “Counts N/M come”, drops “Take counts”
- Hunks: HK-execute-3
- Class: modified
- Kit text now: "Counts N/M come from the `progress` field of the latest Apply instructions. Add `· blocked: <label> (<condition>)` when any task is blocked. For example:"
- Kit text before: "Take counts from the `progress` field of the latest Apply instructions. Add `· blocked: <label> (<condition>)` when any task is blocked. For example:"
- Rows: execute R11, R11a, R11b cite the old text; new R443, R443a, R443b
- Feeds: R11 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R11a (`fact:plan.progress`) → G38 → `fact:plan.progress` (`K/framework.md:2366`); `W/drafts/execute.mapping.md:11` (step `are-the-tasks-done` (judge)), `W/drafts/execute.mapping.md:66` (H-F1); R11b (`action:change.execute/step:verify-units`) → G6 → `action:change.execute` (`K/framework.md:543`, `W/drafts/execute.md:7`); `W/drafts/execute.mapping.md:16` (step `verify-units` (review)), `W/drafts/execute.mapping.md:17` (record `change-ledger › evidence` · when), `W/drafts/execute.mapping.md:18` (record `change-ledger › review` · when); register entries naming `plan.progress`, `change.execute`: AD32, AD46, AD50, AD51, AD64, AD72, AD73, AD106, AD113, AD117, AD155, AD162, AD177, AD185, AD240, AD268
- Already read by: `W/conversion/routing/drift.md:89` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:204` (64424a6f → 137ebaa3)

### SW128 · `.agents/skills/osgk-change-execute/SKILL.md` › Report every task: adds “(7/15): adds --export for”, drops “can document it; the plan needs it before release.”
- Hunks: HK-execute-4, HK-execute-5
- Class: modified
- Kit text now: "```text ▶ 2.3 Add export flag (7/15): adds --export for task 2.4 ... ✓ 2.3 (8/15): flag added, tests pass ```"
- Kit text before: "```text ▶ 2.3 Add the export flag — 7/15 done · 8 remaining Adds `--export` so task 2.4 can document it; the plan needs it before release. ... ✓ 2.3 Add the export flag — 8/15 done · 7 remaining ```"
- Rows: execute R12 cite the old text; new R444
- Feeds: R12 (`out-of-scope:no duty`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: `W/conversion/routing/drift.md:89` (64424a6f → 2a15af7a); `W/conversion/sessions/drift.md:204` (64424a6f → 137ebaa3)

### SW129 · `.agents/skills/osgk-change-execute/SKILL.md` › Archived-correction mode: adds “passing rerun of the failing part Complete's record names (or, …”, drops “fresh `./osgk integration-check run --ref <correction-commit>` result, whose tree matches”
- Hunks: HK-execute-6
- Class: modified
- Kit text now: "- Append the correction and a passing rerun of the failing part Complete's record names (or, when it names none, targeted tests and that limitation, as in Procedure step 2; when the named step is the whole declared command, only the failing tests its output names) to the archived `evidence.md` before the `execute:` checkpoint. Do not run the full declared check; Complete reruns it at its pre-integration step."
- Kit text before: "- Append the correction and a fresh `./osgk integration-check run --ref <correction-commit>` result, whose tree matches the staged correction apart from the archived `evidence.md`, to the archived `evidence.md` before the `execute:` checkpoint."
- Rows: execute R29 cite the old text; new R445
- Feeds: R29 (`action:change.execute/route:tasks-done`) → G7 → `action:change.execute` (`K/framework.md:543`, `W/drafts/execute.md:7`); `W/drafts/execute.mapping.md:12` (step `plan-executable` (observe) and its Blocked if), `W/drafts/execute.mapping.md:19` (route `tasks done` → review.delivery), `W/drafts/execute.mapping.md:46` (`change-ledger/evidence.md`); register entries naming `change.execute`: AD32, AD50, AD51, AD72, AD73, AD106, AD113, AD117, AD155, AD162, AD177, AD185, AD240, AD268
- Already read by: none

### SW130 · `.agents/skills/osgk-change-execute/SKILL.md` › Procedure: adds “checkpoint. When the record names no failing part (timeout, start …”, drops “staged correction,”
- Hunks: HK-execute-7
- Class: modified
- Kit text now: "- **Active change returned by Change Complete** because the pre-archive check failed: that recorded failure is a delivery defect inside the approved plan, not a new scope. Read it from the active `evidence.md`, correct it, rerun the failing part that record names (its failing tests or step), plus targeted tests for what the correction changed, record the new result and checkpoint. When the record names no failing part (timeout, start failure, or a tail that identifies nothing), run targeted tests for the correction and record that limitation. When the failing step the record names is the whole declared command, rerun only the failing tests its output names, or take this targeted-tests path when it names none. Never run the full declared check; review of the new delivery then follows the stale-review rule. If the defect cannot be fixed inside the plan, report the blocker and route to Change Update instead of widening scope."
- Kit text before: "- **Active change returned by Change Complete** because the pre-archive check failed: that recorded failure is a delivery defect inside the approved plan, not a new scope. Read it from the active `evidence.md`, correct it, rerun the declared check on the staged correction, record the new result and checkpoint; review of the new delivery then follows the stale-review rule. If the defect cannot be fixed inside the plan, report the blocker and route to Change Update instead of widening scope."
- Rows: execute R67, R67a, R67b cite the old text; new R446, R446a, R446b
- Feeds: R67 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R67a (`action:change.execute/route:tasks-done`) → G7 → `action:change.execute` (`K/framework.md:543`, `W/drafts/execute.md:7`); `W/drafts/execute.mapping.md:12` (step `plan-executable` (observe) and its Blocked if), `W/drafts/execute.mapping.md:19` (route `tasks done` → review.delivery), `W/drafts/execute.mapping.md:46` (`change-ledger/evidence.md`); R67b (`action:change.execute/step:plan-executable/blocked`) → G3 → `action:change.execute` (`K/framework.md:543`, `W/drafts/execute.md:7`); `W/drafts/execute.mapping.md:12` (step `plan-executable` (observe) and its Blocked if); register entries naming `change.execute`: AD32, AD50, AD51, AD72, AD73, AD106, AD113, AD117, AD155, AD162, AD177, AD185, AD240, AD268
- Already read by: none

### SW131 · `.agents/skills/osgk-change-execute/SKILL.md` › Procedure: adds “If it returns `pending`, run the returned `review-poll` command with …”, drops “The recorded tree is the staged delivery before that record …”
- Hunks: HK-execute-8, HK-execute-9
- Class: modified
- Kit text now: "11. Before the `execute:` working commit, with the delivery or correction changes staged, run the tests that cover what the delivery or correction changed, chosen with the project's testing guidance where it exists, and record each command and result in the change's `evidence.md`. A failing targeted test is a delivery defect to correct within the approved plan or a blocker to report under step 4: never checkpoint it as complete delivery, and never describe it as passing. Do not run the project's full declared pre-integration check; Change Complete runs it ([rules](../../../.openspec-kit/standards/testing-and-evidence.md#run-the-projects-declared-pre-integration-check)). Then create one `execute:` working commit through Operations and hand its exact delivery scope packet to the change's planner with `session-handoff.mjs start --entry osgk-change-review`, using the plan's confirmed execution authority ([Return to the planner](../../../.openspec-kit/standards/harness-workspaces.md#return-to-the-planner)). A `returned` result, like a launch report, ends this session; no further owner prompt is needed. Execute never runs Change Review: it does not classify the review scope, select Stage 1, launch a reviewer, perform review, or decide that delivery is stable. The planner enters Change Review Preflight ([Change Review](../osgk-change-review/SKILL.md#preflight)). `start` blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s. If it returns `pending`, run the returned `review-poll` command with the same time limit until it returns a final result. Polling is not a retry; never start another reviewer for that review. Do not change anything in the worktree (no edits, staging or commits) until the final result: the repository post-check compares it with its state before the review. If a `review-poll` call is killed by its time limit, run the same `review-poll` command again."
- Kit text before: "11. Before the `execute:` working commit, with the delivery or correction changes staged, run `./osgk integration-check run` and record its full result record, or the single line `pre-integration check: none declared`, in the change's `evidence.md`. The recorded tree is the staged delivery before that record is added. A `fail` or `invalid-declaration` result is a delivery defect to correct within the approved plan or a blocker to report under step 4: never checkpoint one as complete delivery, and never describe a failing check as passing. This record is an early warning; it does not replace Change Complete's gate ([rules](../../../.openspec-kit/standards/testing-and-evidence.md#run-the-projects-declared-pre-integration-check)). Then create one `execute:` working commit through Operations and hand its exact delivery scope packet to the change's planner with `session-handoff.mjs start --entry osgk-change-review`, using the plan's confirmed execution authority ([Return to the planner](../../../.openspec-kit/standards/harness-workspaces.md#return-to-the-planner)). A `returned` result, like a launch report, ends this session; no further owner prompt is needed. Execute never runs Change Review: it does not classify the review scope, select Stage 1, launch a reviewer, perform review, or decide that delivery is stable. The planner enters Change Review Preflight ([Change Review](../osgk-change-review/SKILL.md#preflight)). `start` blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s."
- Rows: execute R90, R90a, R90b, R90c, R90d, R90e, R90f, R90g cite the old text; new R447, R447a, R447b, R447c, R447d, R447e, R447f, R447g
- Feeds: R90 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R90a (`action:change.execute/route:tasks-done`) → G7, G48 → `action:change.execute` (`K/framework.md:543`, `W/drafts/execute.md:7`); `W/drafts/execute.mapping.md:12` (step `plan-executable` (observe) and its Blocked if), `W/drafts/execute.mapping.md:16` (step `verify-units` (review)), `W/drafts/execute.mapping.md:17` (record `change-ledger › evidence` · when); R90b (`action:change.execute/route:tasks-done`) → G7 → `action:change.execute` (`K/framework.md:543`, `W/drafts/execute.md:7`); `W/drafts/execute.mapping.md:12` (step `plan-executable` (observe) and its Blocked if), `W/drafts/execute.mapping.md:19` (route `tasks done` → review.delivery), `W/drafts/execute.mapping.md:46` (`change-ledger/evidence.md`); R90c (`out-of-scope:pointer`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R90d (`tool:one-commit`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R90e (`action:change.execute/route:tasks-done`) → G7 → `action:change.execute` (`K/framework.md:543`, `W/drafts/execute.md:7`); `W/drafts/execute.mapping.md:12` (step `plan-executable` (observe) and its Blocked if), `W/drafts/execute.mapping.md:19` (route `tasks done` → review.delivery), `W/drafts/execute.mapping.md:46` (`change-ledger/evidence.md`); R90f (`tool:role-separation`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R90g (`left-to:kit-mechanics`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); register entries naming `change.execute`: AD32, AD50, AD51, AD72, AD73, AD106, AD113, AD117, AD155, AD162, AD177, AD185, AD240, AD268
- Already read by: none

### SW132 · `.openspec-kit/standards/testing-and-evidence.md` › Keep tests and verification proportionate over time: new paragraph (“This section covers tests and their apparatus: fixtures, …”)
- Hunks: HK-execute-10
- Class: added
- Kit text now: "This section covers tests and their apparatus: fixtures, mocks, snapshots, harnesses, and temporary or canary repositories. Count their whole burden (building, setup, running, diagnosis, cleanup, maintenance), not only run time, and match each explanation to the behaviour's importance and burden. [Choose evidence by risk](#choose-evidence-by-risk) already decides when a test earns its cost, when to retire one and when a broad rerun is needed. For a materially expensive group of related tests, record its claim and recurring risk, distinct value, cheapest faithful level, total burden, trigger, and when to narrow, merge, run less often or retire it. Investigation apparatus is disposable unless that record supports keeping it; keep only the smallest focused check a durable contract needs. Beyond the contract below, require no registry, score, quota, per-test form or change to every group."
- Rows: no execute row cites old text; new R448
- Feeds: none: no old row
- Already read by: none

### SW133 · `.openspec-kit/standards/testing-and-evidence.md` › Keep tests and verification proportionate over time: two opening paragraphs and three subsections removed (“Choose verification that earns its cost”, “Keep expensive groups of tests only when justified”, “Run broader checks only when needed”)
- Hunks: HK-execute-10
- Class: removed
- Kit text now: none (removed)
- Kit text before: "Apply this rule when proposing, adding, running, maintaining, or removing tests and their supporting tools. It covers unit and integration tests, fixtures, mocks, snapshots, harnesses, and temporary or canary repositories. Consider the total effort required to build, set up, run, diagnose, clean up, and maintain them, not just execution time."; "Assess related tests together when they protect the same behavior or share substantial setup and maintenance costs. For example, installation tests might share a temporary repository and package-building setup. Grouping them helps assess their combined cost; it does not justify keeping redundant tests."; "Choose verification that earns its cost"; "For proposed or materially revised verification, name the accepted behavior, credible regression risk, and cheapest faithful method. Match the explanation and implementation to the behavior's importance and total burden: construction, setup, execution, failure diagnosis, cleanup, and maintenance. Fast runtime alone does not make a check cheap. A cheap focused check needs only a brief risk-and-method explanation."; "Keep expensive groups of tests only when justified"; "For each materially expensive group of tests, record:"; "- its accepted claim and credible recurring risk;"; "- its distinct value and cheapest faithful level;"; "- its total lifecycle burden and intentional trigger; and"; "- when to narrow, consolidate, run less often, or retire it."; "Prior cost, apparent rigor, or test count does not justify retention. Treat decision-investigation apparatus as disposable unless this account supports promotion. Preserve only the smallest focused check needed for a durable contract."; "Run broader checks only when needed"; "Run broad verification only for a named affected shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface, or similar risk that narrower evidence cannot cover. Otherwise reuse evidence whose basis, assumptions, and claims still apply, and record why."; "Do not require a registry, score, quota, per-test form, universal tier, or a change to every group of tests."
- Rows: execute R221, R222, R223, R224, R225, R226, R227, R228, R229, R230, R231, R232, R233, R234 cite the old text; no new row
- Feeds: R221 (`rule:verification.proportionate-tests`) → G24 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); R222 (`rule:verification.proportionate-tests`) → G24 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); R223 (`out-of-scope:no duty`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R224 (`rule:verification.proportionate-tests`) → G24 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); R225 (`out-of-scope:no duty`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R226 (`rule:verification.proportionate-tests`) → G24 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); R227 (`rule:verification.proportionate-tests`) → G24 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); R228 (`rule:verification.proportionate-tests`) → G24 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); R229 (`rule:verification.proportionate-tests`) → G24 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); R230 (`rule:verification.proportionate-tests`) → G24 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); R231 (`rule:verification.proportionate-tests`) → G24 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); R232 (`out-of-scope:no duty`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R233 (`rule:verification.proportionate-tests`) → G24 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); R234 (`rule:verification.proportionate-tests`) → G24 → `rule:verification.proportionate-tests` (`K/framework.md:1550`); register entries naming `verification.proportionate-tests`: AD22
- Already read by: none

### SW134 · `.openspec-kit/standards/testing-and-evidence.md` › Declare a test-suite contract: new section (8 paragraphs)
- Hunks: HK-execute-10
- Class: added
- Kit text now: § "Declare a test-suite contract"; ¶1 "A project with an automated test suite declares these limits in its testing guidance. This is guidance: the project's own runner or check enforces it, and no Kit workflow checks it. It fixes which limits exist; the project measures and chooses every number (the Kit source repository's are an example only)."; ¶2 "- **Sizes.** Each test is *small* (in-process: no subprocess or network), *medium* (local subprocesses, temporary repositories) or *large* (anything heavier, such as network access or end-to-end runs)."; ¶3 "- **Lanes.** The *change lane* runs small and medium tests for every change. Large tests run only in a separately triggered *slow lane*."; ¶4 "- **Budget and timeout.** Each size has a per-test budget and each lane a wall-clock budget, measured on a named reference machine. Each timeout is about twice its budget. Only a timeout fails a run; time over budget is reported. Check what the runner's timeout bounds: it may cover more than one test (Node's `--test-timeout` also bounds each file)."; ¶5 "- **Limits list.** One checked-in list names each existing test or file allowed over a default, with its measured limit or exemption and reason. New tests meet the defaults."; ¶6 "- **Only down.** An ordinary change may only lower or remove limits and entries. To raise a limit, add an entry or widen an exemption, first get an explicit owner-approved planning decision that records the reason and the measurement. Until then, make no such edit and do not skip or weaken the project's limit check."; ¶7 "- **Lowest runtime.** Run the change lane on the lowest runtime version the project supports."; ¶8 "- **Failure reporting.** The project's declared test command names each failure in its last output lines and prints the path of its full log."
- Rows: no execute row cites old text; new R449, R450, R451, R452, R453, R454, R455, R456, R457
- Feeds: none: no old row
- Already read by: none

### SW135 · `.openspec-kit/standards/testing-and-evidence.md` › Share the host test lock: new section (5 paragraphs)
- Hunks: HK-execute-10
- Class: added
- Kit text now: § "Share the host test lock"; ¶1 "This applies when a project's heavy test runs share a host with other projects. A project that never shares a host need not add the lock. On a host without `flock` (for example Windows or macOS) the run warns once and continues uncoordinated. Like the contract, this is guidance the project's own runner enforces; the Kit source repository's `scripts/host-test-lock.mjs` is a design reference, not Kit payload."; ¶2 "- **Heavy runs only.** The change lane, the integration check and completion or slow-lane checks take the host lock `/tmp/host-test.lock`. Fast tiers, single files and ad-hoc runs do not. Agents never wrap a command in `flock` by hand."; ¶3 "- **Short holds.** A test group is one runner invocation bounded by its own declared timeout. One hold covers at most one test-group run. A check made of several groups releases the lock between groups. Holds never expire automatically."; ¶4 "- **Blocking waits.** A run waits for the lock by blocking, never by polling. Waiting, including between a check's groups, never counts toward lane or group time."; ¶5 "- **Shared details.** A separate holder process, which test processes do not inherit, holds the lock with `flock`. The holder writes `/tmp/host-test.lock.note` as JSON with `checkout`, `branch` and `startedAt`, which a waiting run names. A holding run sets `OSGK_HOST_TEST_LOCK=held` for its children, and a nested run that sees it does not wait again."
- Rows: no execute row cites old text; new R458, R459, R460, R461, R462, R463
- Feeds: none: no old row
- Already read by: none

### SW136 · `.openspec-kit/standards/testing-and-evidence.md` › Run the project's declared pre-integration check: adds “Change Complete runs the check; Change Execute and Change Review …”, drops “The three workflows that use it state”
- Hunks: HK-execute-11
- Class: modified
- Kit text now: "This subsection owns the pre-integration check rules. Change Complete runs the check; Change Execute and Change Review handle its failures. Each states only its step and links here. Adoption guidance is in [Declare a pre-integration check](../docs/pre-integration-check.md)."
- Kit text before: "This subsection owns the pre-integration check rules. The three workflows that use it state only their step and link here. Adoption guidance is in [Declare a pre-integration check](../docs/pre-integration-check.md)."
- Rows: execute R236 cite the old text; new R464
- Feeds: R236 (`out-of-scope:pointer`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it)
- Already read by: none

### SW137 · `.openspec-kit/standards/testing-and-evidence.md` › Run the project's declared pre-integration check: adds “there, unless the helper reuses the”, drops “result is never reused (see”
- Hunks: HK-execute-12
- Class: modified
- Kit text now: "- At the pre-integration step: after the completion checkpoint `C`, Complete computes the exact tree integration will produce and runs the check there, unless the helper reuses the pre-archive pass under the four conditions in **Rerun** below."
- Kit text before: "- At the pre-integration step: after the completion checkpoint `C`, Complete computes the exact tree integration will produce and reruns the check there. The pre-archive result is never reused (see **Rerun** below)."
- Rows: execute R249 cite the old text; new R465
- Feeds: R249 (`action:change.complete/route:archived`) → G16 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/execute.mapping.md:87` (R247, R249, R250b, R255); register entries naming `change.complete`: AD53, AD69, AD71, AD104, AD105, AD177, AD187, AD280
- Already read by: none

### SW138 · `.openspec-kit/standards/testing-and-evidence.md` › Run the project's declared pre-integration check: adds “failing part the record names, or runs targeted tests and …”, drops “gate described above and requires every run to pass. Change …”
- Hunks: HK-execute-12
- Class: modified
- Kit text now: "**Which workflow runs it.** Change Complete only, as the gate above, and it requires every run to pass. Change Execute does not run it, in a first delivery or a fix round. Before its checkpoint it runs the tests that cover what it changed and records them in `evidence.md`. After a Complete-returned failure it reruns the failing part the record names, or runs targeted tests and records the limitation when the record names none. When the failing step the record names is the whole declared command, it reruns only the failing tests the output names, or takes the targeted-tests path when it names none. Change Review does not run it or check a run record."
- Kit text before: "**Which workflow runs it.** Change Execute runs it on its staged delivery before its checkpoint and records the result in `evidence.md`; the recorded tree is the staged delivery before that record is added. Change Complete is the gate described above and requires every run to pass. Change Review confirms Execute's record matches the delivery checkpoint apart from the change's own `evidence.md` and flags any edit to the declaration; it does not rerun the check."
- Rows: execute R250, R250a, R250b, R250c cite the old text; new R466, R466a, R466b, R466c
- Feeds: R250 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R250a (`action:change.execute/route:tasks-done`) → G7, G48 → `action:change.execute` (`K/framework.md:543`, `W/drafts/execute.md:7`); `W/drafts/execute.mapping.md:12` (step `plan-executable` (observe) and its Blocked if), `W/drafts/execute.mapping.md:16` (step `verify-units` (review)), `W/drafts/execute.mapping.md:17` (record `change-ledger › evidence` · when); R250b (`action:change.complete/route:archived`) → G16 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/execute.mapping.md:87` (R247, R249, R250b, R255); R250c (`action:review.delivery/step:review-delivery`) → G14 → `action:review.delivery` (`K/framework.md:769`, `W/drafts/review.md:104`); `W/drafts/execute.mapping.md:83` (R250c); register entries naming `change.execute`, `change.complete`, `review.delivery`: AD2, AD23, AD32, AD50, AD51, AD53, AD69, AD71, AD72, AD73, AD104, AD105, AD106, AD113, AD115, AD117, AD155, AD162, AD177, AD185, AD187, AD189, AD240, AD250, AD268, AD280
- Already read by: none

### SW139 · `.openspec-kit/standards/testing-and-evidence.md` › Run the project's declared pre-integration check: adds “failed. Only a pass is reused: a waiver never carries …”, drops “step Complete always reruns the declared check”
- Hunks: HK-execute-13
- Class: modified
- Kit text now: "**Rerun.** Complete saves the practice archive's JSON outside the repository and passes it to the helper (`--ref <throwaway> --practice <saved>`) at the pre-integration step, on a throwaway two-parent commit with no ref. The helper reports `reused` and runs nothing only when all four hold: the practice run passed (and its saved tree listing rebuilds its tree id); the integration target `T` is unchanged; the declaration digests are the same; and the integrated tree differs from the practice tree only in this change's archived `evidence.md` and `evidence/` files. Otherwise it runs the check on the integrated tree and states the first condition that failed. Only a pass is reused: a waiver never carries over. A project whose check reads change evidence, `HEAD`, history, refs, time or the environment sets `reuse-practice-pass: false` in its declaration. Complete records a reused result as `pre-integration check: reused from <practice tree id>` with the integrated tree id and the reason, never as a pass, and records any other result with the reason reuse did not apply. It integrates only a tree whose result passed, was reused or carries an exact waiver."
- Kit text before: "**Rerun.** The pre-archive result is not reused. At the pre-integration step Complete always reruns the declared check on the exact integrated tree, using a throwaway two-parent commit with no ref, and records both the pre-archive checked tree and the integrated tree with every run's result. Rerunning on the tree that will integrate costs one run and removes any need to prove that an earlier result still applies. Complete integrates only a tree whose runs all passed or whose failing result carries an exact waiver."
- Rows: execute R255 cite the old text; new R467
- Feeds: R255 (`action:change.complete/route:archived`) → G16 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/execute.mapping.md:87` (R247, R249, R250b, R255); register entries naming `change.complete`: AD53, AD69, AD71, AD104, AD105, AD177, AD187, AD280
- Already read by: none

### SW140 · `.openspec-kit/standards/testing-and-evidence.md` › Run the project's declared pre-integration check: adds “rerun of the failing part”, drops “result”
- Hunks: HK-execute-14
- Class: modified
- Kit text now: "**Recovery for an already-archived change.** When the check fails for a change already archived on its own unintegrated branch, including one archived by an earlier Kit version and a failed pre-integration rerun, Complete performs no further archive, link, roadmap or integration effect and implements nothing. It commits `complete: recovery checkpoint after pre-integration check failure for <name>`, records a stop of kind `pre-integration-check` in the archived `evidence.md`, and names the correction route and the owner waiver. Change Execute then changes implementation files only, appends the correction and a passing rerun of the failing part to the archived `evidence.md`, and checkpoints; Change Review checks that correction and records its finding in the archived `evidence.md`; Complete resumes at the pre-integration step with the correction's descendant as `C`. Neither workflow edits `.osgk/integration-check.yaml` in that mode without the owner's exact approval, and a fix that would change accepted meaning needs a new change. Unarchiving stays forbidden."
- Kit text before: "**Recovery for an already-archived change.** When the check fails for a change already archived on its own unintegrated branch, including one archived by an earlier Kit version and a failed pre-integration rerun, Complete performs no further archive, link, roadmap or integration effect and implements nothing. It commits `complete: recovery checkpoint after pre-integration check failure for <name>`, records a stop of kind `pre-integration-check` in the archived `evidence.md`, and names the correction route and the owner waiver. Change Execute then changes implementation files only, appends the correction and a fresh passing result to the archived `evidence.md`, and checkpoints; Change Review checks that correction and records its finding in the archived `evidence.md`; Complete resumes at the pre-integration step with the correction's descendant as `C`. Neither workflow edits `.osgk/integration-check.yaml` in that mode without the owner's exact approval, and a fix that would change accepted meaning needs a new change. Unarchiving stays forbidden."
- Rows: execute R257 cite the old text; new R468
- Feeds: R257 (`action:change.complete/route:blocked`) → G16 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/execute.mapping.md:88` (R251, R252a, R252c, R253, R257); register entries naming `change.complete`: AD53, AD69, AD71, AD104, AD105, AD177, AD187, AD280
- Already read by: none

### SW141 · `.openspec-kit/standards/testing-and-evidence.md` › Run the project's declared pre-integration check: adds “records”, drops “Execute and”
- Hunks: HK-execute-15
- Class: modified
- Kit text now: "**No declaration.** Nothing about integration changes. Complete records the single line `pre-integration check: none declared`."
- Kit text before: "**No declaration.** Nothing about integration changes. Execute and Complete each record the single line `pre-integration check: none declared`."
- Rows: execute R258 cite the old text; new R469
- Feeds: R258 (`command:integration-check`) → G45 → `command:integration-check` (`W/drafts/complete.md:242`); `W/drafts/execute.mapping.md:19` (route `tasks done` → review.delivery), `W/drafts/execute.mapping.md:49` (`examples/change-ledger-run.md`), `W/drafts/execute.mapping.md:65` (H-I3); register entries naming `integration-check`: AD58, AD264
- Already read by: none

### SW142 · `openspec/specs/change-execution/spec.md` › Requirement: Execution corrects an archived unintegrated change after a failed pre-integration check: adds “rerun the failing part and”, drops “a fresh check”
- Hunks: HK-execute-36
- Class: modified
- Kit text now: "Change Execute SHALL accept an archived change only under Change Complete's resumption conditions plus a `pre-integration-check` stop recorded in the archived `evidence.md`; otherwise it SHALL refuse and change nothing. In this mode it SHALL change only implementation files, SHALL rerun the failing part and append the correction and the rerun's result to the archived `evidence.md`, and SHALL NOT edit the archived plan, specifications, acceptance or review records, or archive again."
- Kit text before: "Change Execute SHALL accept an archived change only under Change Complete's resumption conditions plus a `pre-integration-check` stop recorded in the archived `evidence.md`; otherwise it SHALL refuse and change nothing. In this mode it SHALL change only implementation files, SHALL append the correction and a fresh check result to the archived `evidence.md`, and SHALL NOT edit the archived plan, specifications, acceptance or review records, or archive again."
- Rows: execute R188, R188a, R188b cite the old text; new R470, R470a, R470b
- Feeds: R188 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R188a (`command:admission`) → G39 → `command:admission` (`K/framework.md:2385`); `W/drafts/execute.mapping.md:19` (route `tasks done` → review.delivery), `W/drafts/execute.mapping.md:86` (R17, R20a, R21, R22, R23, R24, R188a, R435); R188b (`action:change.execute/step:next-tasks`) → G4 → `action:change.execute` (`K/framework.md:543`, `W/drafts/execute.md:7`); `W/drafts/execute.mapping.md:13` (step `next-tasks` (judge)), `W/drafts/execute.mapping.md:17` (record `change-ledger › evidence` · when); register entries naming `admission`, `change.execute`: AD32, AD50, AD51, AD65, AD72, AD73, AD106, AD110, AD113, AD117, AD155, AD162, AD177, AD185, AD240, AD245, AD246, AD255, AD256, AD268
- Already read by: none

### SW143 · `openspec/specs/change-execution/spec.md` › Requirement: Execution does not checkpoint a failing check as complete: requirement removed
- Hunks: HK-execute-35
- Class: removed
- Kit text now: none (removed)
- Kit text before: "A `fail` or `invalid-declaration` result SHALL be corrected within the approved plan, or reported as a blocker, before the checkpoint. Execute SHALL NOT describe a failing check as passing. The result is an early warning and SHALL NOT replace Change Complete's gate."
- Rows: execute R187, R187a, R187b cite the old text; no new row
- Feeds: R187 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R187a (`action:change.execute/route:tasks-done`) → G7 → `action:change.execute` (`K/framework.md:543`, `W/drafts/execute.md:7`); `W/drafts/execute.mapping.md:12` (step `plan-executable` (observe) and its Blocked if), `W/drafts/execute.mapping.md:19` (route `tasks done` → review.delivery), `W/drafts/execute.mapping.md:46` (`change-ledger/evidence.md`); R187b (`out-of-scope:pointer`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); register entries naming `change.execute`: AD32, AD50, AD51, AD72, AD73, AD106, AD113, AD117, AD155, AD162, AD177, AD185, AD240, AD268
- Already read by: none

### SW144 · `openspec/specs/change-execution/spec.md` › Requirement: A pre-archive failure returns an active change to Execute: adds “failing part named by Complete's record (its failing tests or …”, drops “staged correction,”
- Hunks: HK-execute-38
- Class: modified
- Kit text now: "When Change Complete returns an active change because the pre-archive check failed, Change Execute SHALL treat the recorded failure as a delivery defect within the approved plan, SHALL correct it, SHALL rerun the failing part named by Complete's record (its failing tests or step) plus targeted tests for what the correction changed, and SHALL hand the corrected delivery to Change Review under the existing stale-review rule. It SHALL NOT run the full declared check."
- Kit text before: "When Change Complete returns an active change because the pre-archive check failed, Change Execute SHALL treat the recorded failure as a delivery defect within the approved plan, SHALL correct it, SHALL rerun the declared check on the staged correction, and SHALL hand the corrected delivery to Change Review under the existing stale-review rule."
- Rows: execute R190 cite the old text; new R471
- Feeds: R190 (`action:change.execute/route:tasks-done`) → G7 → `action:change.execute` (`K/framework.md:543`, `W/drafts/execute.md:7`); `W/drafts/execute.mapping.md:12` (step `plan-executable` (observe) and its Blocked if), `W/drafts/execute.mapping.md:19` (route `tasks done` → review.delivery), `W/drafts/execute.mapping.md:46` (`change-ledger/evidence.md`); register entries naming `change.execute`: AD32, AD50, AD51, AD72, AD73, AD106, AD113, AD117, AD155, AD162, AD177, AD185, AD240, AD268
- Already read by: none

### SW145 · `openspec/specs/change-execution/spec.md` › Requirement: Execution runs targeted tests before its checkpoint: adds “project's full declared pre-integration check, in a first”, drops “record, or the line `pre-integration check: none declared`,”
- Hunks: HK-execute-35, HK-execute-40
- Class: modified
- Kit text now: "Before creating the delivery or correction checkpoint, Change Execute SHALL run the tests that cover what it changed and record each command and result in the change's `evidence.md`. It SHALL NOT run the project's full declared pre-integration check, in a first delivery or in a fix round; Change Complete runs it."
- Kit text before: "Before creating the delivery or correction checkpoint, Change Execute SHALL stage the delivery changes, run `./osgk integration-check run`, and then record the full result record, or the line `pre-integration check: none declared`, in the change's `evidence.md`. The recorded tree id is the staged delivery before that evidence record is added."
- Rows: execute R186 cite the old text; new R472
- Feeds: R186 (`action:change.execute/route:tasks-done`) → G7, G48 → `action:change.execute` (`K/framework.md:543`, `W/drafts/execute.md:7`); `W/drafts/execute.mapping.md:12` (step `plan-executable` (observe) and its Blocked if), `W/drafts/execute.mapping.md:16` (step `verify-units` (review)), `W/drafts/execute.mapping.md:17` (record `change-ledger › evidence` · when); register entries naming `change.execute`: AD32, AD50, AD51, AD72, AD73, AD106, AD113, AD117, AD155, AD162, AD177, AD185, AD240, AD268
- Already read by: none

## complete

### SW146 · `.agents/skills/osgk-change-complete/SKILL.md` › Procedure: adds “as one file, record its path once in the active …”, drops “comparison.”
- Hunks: HK-complete-1
- Class: modified
- Kit text now: "- On any non-passing retry, restore and verify the original preparation-entry state again before following the failure routes below. Uncertain restoration stops immediately. Apply those routes to the unresolved retry result, not the first whitespace failure already handled by a passing retry. If `merge-conflict` names only the roadmap file carrying the prepared status edit and restoration succeeded, rerun the practice archive without `--roadmap-file`. Record the conflict as material Roadmap Develop input for step 8. This fallback does not restart Execute or Review; only a passing rerun permits archive. All other results follow the rules below. For `merge-conflict`, inspect `resolution` and `mechanical`. A mechanical merge is permitted only under [Mechanical resolution and judged stops](#mechanical-resolution-and-judged-stops): every conflict must be `whitespace` or `generated`, all other paths must merge cleanly, and changed-base assessment must find no change-owned accepted-truth effect. Merge qualified **T** into the change branch, never rebase; resolve only by the reported classes. Verify strict validation, `git diff --check`, the declared pre-integration check when the project declares one, and a repeated rehearsal. At most one such merge is allowed before the real archive. Record its commit and resolutions; **A** stays unchanged. The rehearsal's `specCombination` compares touched specs in the prospective merge with a second pinned archive onto **T**'s specs. Record its paths and digests. `spec-combination-mismatch` and failure to compute that comparison are judged stops, not mechanical merge permission. Every other unresolved result follows the judged-stop procedure below. Leave the change active and record its evidence before stopping. A setup failure requires its exact prerequisite; never bypass the rehearsal. On `integration-check-failed`, restore and record as above, then route by the run records. A `fail`, or an `invalid-declaration` held by the change branch, is a delivery defect: return the change to Change Execute, whose correction then follows the stale-review rule and returns here, where this step restarts from the beginning. An `invalid-declaration` held only by **T**, with no change-side edit, is a project-configuration stop for the owner. Nothing is archived, linked, synchronized or integrated either way. Only an exact owner waiver under the shared override rule may continue past the failure; it must name this change, the failing result, the checked tree id and the risk, and Complete then records `pre-integration check: waived` with that tree id and never describes the check as passed. Do not add a merge to **A..C** except this verified mechanical merge or the one permitted at step 11. A serious protected-meaning change returns to Execute, Update and Review rather than being resolved here. When the gate passes, record `integrationCheck` and its tree id in the active `evidence.md` before the real archive; when its status is `none-declared`, record `pre-integration check: none declared` once instead. Then save the last passing rehearsal JSON (after any retry or trim rerun) outside the repository as one file, record its path once in the active `evidence.md`, and use that same file for the step 7 comparison and as step 11's `--practice` input. After that comparison passes, apply only the prequalified exact spec-output correction, checking its original bytes first. Report output drift as `archive-divergence` and follow step 7, not as a whitespace failure. Rerun strict specs validation and the shared final-tree policy after actual archive/link/ evidence effects, using accepted **A** and the actual archive destination. Repeat if **T** or the prepared tree changes; never reuse the projection as proof of later writes or rewrite preserved evidence. After the real archive, apply eligible `whitespace` corrections and continue. Any other failed post-archive validation or final-tree check requires a recovery checkpoint and the judged-stop report below."
- Kit text before: "- On any non-passing retry, restore and verify the original preparation-entry state again before following the failure routes below. Uncertain restoration stops immediately. Apply those routes to the unresolved retry result, not the first whitespace failure already handled by a passing retry. If `merge-conflict` names only the roadmap file carrying the prepared status edit and restoration succeeded, rerun the practice archive without `--roadmap-file`. Record the conflict as material Roadmap Develop input for step 8. This fallback does not restart Execute or Review; only a passing rerun permits archive. All other results follow the rules below. For `merge-conflict`, inspect `resolution` and `mechanical`. A mechanical merge is permitted only under [Mechanical resolution and judged stops](#mechanical-resolution-and-judged-stops): every conflict must be `whitespace` or `generated`, all other paths must merge cleanly, and changed-base assessment must find no change-owned accepted-truth effect. Merge qualified **T** into the change branch, never rebase; resolve only by the reported classes. Verify strict validation, `git diff --check`, the declared pre-integration check when the project declares one, and a repeated rehearsal. At most one such merge is allowed before the real archive. Record its commit and resolutions; **A** stays unchanged. The rehearsal's `specCombination` compares touched specs in the prospective merge with a second pinned archive onto **T**'s specs. Record its paths and digests. `spec-combination-mismatch` and failure to compute that comparison are judged stops, not mechanical merge permission. Every other unresolved result follows the judged-stop procedure below. Leave the change active and record its evidence before stopping. A setup failure requires its exact prerequisite; never bypass the rehearsal. On `integration-check-failed`, restore and record as above, then route by the run records. A `fail`, or an `invalid-declaration` held by the change branch, is a delivery defect: return the change to Change Execute, whose correction then follows the stale-review rule and returns here, where this step restarts from the beginning. An `invalid-declaration` held only by **T**, with no change-side edit, is a project-configuration stop for the owner. Nothing is archived, linked, synchronized or integrated either way. Only an exact owner waiver under the shared override rule may continue past the failure; it must name this change, the failing result, the checked tree id and the risk, and Complete then records `pre-integration check: waived` with that tree id and never describes the check as passed. Do not add a merge to **A..C** except this verified mechanical merge or the one permitted at step 11. A serious protected-meaning change returns to Execute, Update and Review rather than being resolved here. When the gate passes, record `integrationCheck` and its tree id in the active `evidence.md` before the real archive; when its status is `none-declared`, record `pre-integration check: none declared` once instead. Then save the passing rehearsal JSON outside the repository for the step 7 comparison. After that comparison passes, apply only the prequalified exact spec-output correction, checking its original bytes first. Report output drift as `archive-divergence` and follow step 7, not as a whitespace failure. Rerun strict specs validation and the shared final-tree policy after actual archive/link/ evidence effects, using accepted **A** and the actual archive destination. Repeat if **T** or the prepared tree changes; never reuse the projection as proof of later writes or rewrite preserved evidence. After the real archive, apply eligible `whitespace` corrections and continue. Any other failed post-archive validation or final-tree check requires a recovery checkpoint and the judged-stop report below."
- Rows: complete R66, R66a, R66b, R66c, R66d, R66e, R66f, R66g, R66h, R66i, R66j, R66k, R66l, R66m, R66n, R66o cite the old text; new R328, R328a, R328b, R328c, R328d, R328e, R328f, R328g, R328h, R328i, R328j, R328k, R328l, R328m, R328n, R328o
- Feeds: R66 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R66a (`superseded:M4`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R66b (`action:change.complete/step:ready-to-archive`) → G3 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/complete.mapping.md:12` (step `ready-to-archive` (observe) and its Blocked if), `W/drafts/complete.mapping.md:108` (change), `W/drafts/complete.mapping.md:113` (change); R66c (`superseded:M4`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R66d (`rule:recovery.mechanical-resolution`) → G4 → `rule:recovery.mechanical-resolution` (`W/drafts/complete.md:122`); `W/drafts/complete.mapping.md:13` (step `resolve-before-archive` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:14` (step `archive-change` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:15` (step `links-and-integration-check` (act), Mutates and Blocked if); R66e (`command:openspec-archive-rehearsal`) → G32 → `command:openspec-archive-rehearsal` (`K/framework.md:2539`); `W/drafts/complete.mapping.md:12` (step `ready-to-archive` (observe) and its Blocked if), `W/drafts/complete.mapping.md:13` (step `resolve-before-archive` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:14` (step `archive-change` (act), Mutates and Blocked if); R66f (`preamble:blocked-route`) → G40 → `preamble:blocked-route` (`K/framework.md:24`); `W/drafts/complete.mapping.md:12` (step `ready-to-archive` (observe) and its Blocked if), `W/drafts/complete.mapping.md:21` (route `blocked` → review.dispose (explicit)); R66g (`preamble:blocked-route`) → G40 → `preamble:blocked-route` (`K/framework.md:24`); `W/drafts/complete.mapping.md:12` (step `ready-to-archive` (observe) and its Blocked if), `W/drafts/complete.mapping.md:21` (route `blocked` → review.dispose (explicit)); R66h (`action:change.complete/route:blocked`) → G8 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/complete.mapping.md:21` (route `blocked` → review.dispose (explicit)), `W/drafts/complete.mapping.md:111` (change), `W/drafts/complete.mapping.md:112` (change); R66i (`preamble:blocked-route`) → G40 → `preamble:blocked-route` (`K/framework.md:24`); `W/drafts/complete.mapping.md:21` (route `blocked` → review.dispose (explicit)); R66j (`rule:owner.authority`) → G13 → `rule:owner.authority` (`K/framework.md:1802`); `W/drafts/complete.mapping.md:11` (step `owner-acceptance` (judge, Stop always)); R66k (`rule:recovery.mechanical-resolution`) → G4 → `rule:recovery.mechanical-resolution` (`W/drafts/complete.md:122`); `W/drafts/complete.mapping.md:13` (step `resolve-before-archive` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:14` (step `archive-change` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:15` (step `links-and-integration-check` (act), Mutates and Blocked if); R66l (`action:change.complete/record:change-ledger.completion`) → G5 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/complete.mapping.md:16` (step `record-completion` (act)), `W/drafts/complete.mapping.md:18` (record `change-ledger › completion` · when), `W/drafts/complete.mapping.md:30` (`change-ledger` (whole, from `drafts/review.md`)); R66m (`command:openspec-archive-rehearsal`) → G32 → `command:openspec-archive-rehearsal` (`K/framework.md:2539`); `W/drafts/complete.mapping.md:12` (step `ready-to-archive` (observe) and its Blocked if), `W/drafts/complete.mapping.md:13` (step `resolve-before-archive` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:14` (step `archive-change` (act), Mutates and Blocked if); R66n (`command:openspec-archive-rehearsal`) → G32 → `command:openspec-archive-rehearsal` (`K/framework.md:2539`); `W/drafts/complete.mapping.md:12` (step `ready-to-archive` (observe) and its Blocked if), `W/drafts/complete.mapping.md:13` (step `resolve-before-archive` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:14` (step `archive-change` (act), Mutates and Blocked if); R66o (`action:change.complete/step:links-and-integration-check`) → G4 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/complete.mapping.md:13` (step `resolve-before-archive` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:14` (step `archive-change` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:15` (step `links-and-integration-check` (act), Mutates and Blocked if); register entries naming `change.complete`, `recovery.mechanical-resolution`, `openspec-archive-rehearsal`, `blocked-route`, `owner.authority`: AD26, AD27, AD39, AD53, AD54, AD66, AD69, AD71, AD104, AD105, AD154, AD169, AD177, AD187, AD196, AD261, AD280
- Already read by: `W/conversion/sessions/drift.md:200` (64424a6f → 137ebaa3)

### SW147 · `.agents/skills/osgk-change-complete/SKILL.md` › Procedure: adds “differs. The helper reuses the step 5 pass only when …”, drops “pre-integration result for **I**.”
- Hunks: HK-complete-2, HK-complete-3
- Class: modified
- Kit text now: "11. Before integration, recheck the incoming links, executable dependencies and retained recovery state from step 4. Resolve the used packet paths and planning base from this change's origin and confirmed-plan records; missing or ambiguous evidence stops affected integration. Invoke the improvement standard's [used-packet drift check](../../../.openspec-kit/standards/improvement-proposals.md#disposition-packets-used-in-planning) against qualified **T** before integration. Verify that the complete first-parent change history (excluding merged **T** history) and prospective tree contain only the confirmed, enumerated packet effects, including any active remainder. Immediately re-invoke Operations' integration guards. Re-read target **T**, repository policy, effective GitHub integration report when applicable, authority, overlap, cleanliness, active workspaces, and Git-operation state and actual prospective roadmap tree. Strategy-only drift is not a completion veto; genuine change-owned dependency, requirement, compatibility, effect, evidence or accepted-result drift requalifies only affected truth while preserving A and unfinished lineage. Apply the explicit preservation route or required-PR stop before effect. Every non-direct policy result stops without a PR fallback. After archive, compare the current **T** with the passing rehearsal's **T** for spec paths touched by this change. If any of those paths changed, give a judged stop instead of merging; the active-change rehearsal cannot prove that new combination after archive. Do not squash, rebase, bypass, force or change settings. If **T** moves and a conflict appears after the real archive, run the exported `checkTree` against the prepared **C** and current **T**, with source **A**, actual archive destination and qualified preserved-evidence paths. Do not classify a raw merge in place of that final-tree check. When it is mechanical and changed-base assessment finds no accepted-truth effect, merge **T** into the change branch and resolve by class. At most one mechanical merge is permitted at this stage. Verify strict specs validation, `git diff --check`, the declared pre-integration check when the project declares one, and the shared `checkTree` final-tree policy against **A**/**T**. No active-change rehearsal can run after archive. Preserve the existing **C**; the verified descendant becomes the new **C**. Repeat step 10's first-parent effect and merge checks, excluding second-parent history from packet/roadmap checks. Otherwise record the conflict or failed verification, commit a recovery checkpoint descending from **C**, and give the judged-stop report. Name [Resume after the real archive](#resume-after-the-real-archive) as the route. Then, before choosing the route, run the pre-integration gate. Compute the exact integrated tree **I**: **C**'s tree when **T** is an ancestor of **C**, otherwise the conflict-free `git merge-tree --write-tree T C` result. Step 5's result may be reused only by the helper. Wrap **I** in a throwaway two-parent commit (`git commit-tree <tree> -p T -p C`) with no ref and run `./osgk integration-check run --ref <throwaway> --practice <saved step 5 JSON>` on the declaration found in **T**, and on **C**'s when it differs. The helper reuses the step 5 pass only when that pass is intact, **T** and the declarations are unchanged, no declaration opts out, and **I** differs from step 5's checked tree only in this change's archived `evidence.md` and `evidence/`; a moved **T** (the post-archive mechanical merge) therefore runs the check. For a `reused` result record `pre-integration check: reused from <practice tree id>` with **I** and the reason, and never call it a pass. For any other result record the run with the reason reuse did not apply. If the saved JSON is unavailable, omit `--practice`; the helper then runs the check. Record **X** (step 5's checked tree), **I**, **T** and every run's record. Every result must be `pass`, `reused` or waived. When neither declares a check, record `pre-integration check: none declared` once and continue. A `fail` or `invalid-declaration` stops before any integration effect: record the full result, commit `complete: recovery checkpoint after pre-integration check failure for <name>`, record a stop of kind `pre-integration-check` in the archived `evidence.md`, and give the judged-stop report naming [Resume after the real archive](#resume-after-the-real-archive) and the archived-correction route. Only an exact owner waiver under the shared override rule may continue; disclose the failure and risk, record `pre-integration check: waived`, and never describe the check as passed ([rules](../../../.openspec-kit/standards/testing-and-evidence.md#run-the-projects-declared-pre-integration-check)). Step 12 integrates only a tree whose pre-integration results all passed, were reused or are covered by a recorded waiver."
- Kit text before: "11. Before integration, recheck the incoming links, executable dependencies and retained recovery state from step 4. Resolve the used packet paths and planning base from this change's origin and confirmed-plan records; missing or ambiguous evidence stops affected integration. Invoke the improvement standard's [used-packet drift check](../../../.openspec-kit/standards/improvement-proposals.md#disposition-packets-used-in-planning) against qualified **T** before integration. Verify that the complete first-parent change history (excluding merged **T** history) and prospective tree contain only the confirmed, enumerated packet effects, including any active remainder. Immediately re-invoke Operations' integration guards. Re-read target **T**, repository policy, effective GitHub integration report when applicable, authority, overlap, cleanliness, active workspaces, and Git-operation state and actual prospective roadmap tree. Strategy-only drift is not a completion veto; genuine change-owned dependency, requirement, compatibility, effect, evidence or accepted-result drift requalifies only affected truth while preserving A and unfinished lineage. Apply the explicit preservation route or required-PR stop before effect. Every non-direct policy result stops without a PR fallback. After archive, compare the current **T** with the passing rehearsal's **T** for spec paths touched by this change. If any of those paths changed, give a judged stop instead of merging; the active-change rehearsal cannot prove that new combination after archive. Do not squash, rebase, bypass, force or change settings. If **T** moves and a conflict appears after the real archive, run the exported `checkTree` against the prepared **C** and current **T**, with source **A**, actual archive destination and qualified preserved-evidence paths. Do not classify a raw merge in place of that final-tree check. When it is mechanical and changed-base assessment finds no accepted-truth effect, merge **T** into the change branch and resolve by class. At most one mechanical merge is permitted at this stage. Verify strict specs validation, `git diff --check`, the declared pre-integration check when the project declares one, and the shared `checkTree` final-tree policy against **A**/**T**. No active-change rehearsal can run after archive. Preserve the existing **C**; the verified descendant becomes the new **C**. Repeat step 10's first-parent effect and merge checks, excluding second-parent history from packet/roadmap checks. Otherwise record the conflict or failed verification, commit a recovery checkpoint descending from **C**, and give the judged-stop report. Name [Resume after the real archive](#resume-after-the-real-archive) as the route. Then, before choosing the route, run the pre-integration gate. Compute the exact integrated tree **I**: **C**'s tree when **T** is an ancestor of **C**, otherwise the conflict-free `git merge-tree --write-tree T C` result. Step 5's result is never reused. Always rerun the check on **I**: wrap it in a throwaway two-parent commit (`git commit-tree <tree> -p T -p C`) with no ref, run `./osgk integration-check run --ref <throwaway>` on the declaration found in **T**, and on **C**'s when it differs, and record that result as the pre-integration result for **I**. Record **X** (step 5's checked tree), **I**, **T** and every run's record. Every run must pass. When neither declares a check, record `pre-integration check: none declared` once and continue. A `fail` or `invalid-declaration` stops before any integration effect: record the full result, commit `complete: recovery checkpoint after pre-integration check failure for <name>`, record a stop of kind `pre-integration-check` in the archived `evidence.md`, and give the judged-stop report naming [Resume after the real archive](#resume-after-the-real-archive) and the archived-correction route. Only an exact owner waiver under the shared override rule may continue; disclose the failure and risk, record `pre-integration check: waived`, and never describe the check as passed ([rules](../../../.openspec-kit/standards/testing-and-evidence.md#run-the-projects-declared-pre-integration-check)). Step 12 integrates only a tree whose pre-integration runs all passed or are covered by a recorded waiver."
- Rows: complete R74, R74a, R74b, R74c, R74d, R74e, R74f, R74g, R74h, R74i, R74j, R74k, R74l, R74m, R74n cite the old text; new R329, R329a, R329b, R329c, R329d, R329e, R329f, R329g, R329h, R329i, R329j, R329k, R329l, R329m, R329n
- Feeds: R74 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R74a (`action:change.complete/step:links-and-integration-check`) → G4 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/complete.mapping.md:13` (step `resolve-before-archive` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:14` (step `archive-change` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:15` (step `links-and-integration-check` (act), Mutates and Blocked if); R74b (`routing-layer:related-targets`) → G12; `W/drafts/complete.mapping.md:93` (R4a, R4d, R13b, R5, R74b, R140); `W/conversion/routing/held-rows.md:46` (placement adapter; drafts/routing.md › `routing.primary-idea-first` › "Using another idea's substance"; the used-packet drift check before integration is `framework.md` › `open-items`: the lines the command derives by comparing each entry the action reads, at its recorded base commit, with that entry now); R74c (`command:integrate`) → G27 → `command:integrate` (`K/framework.md:2471`); `W/drafts/complete.mapping.md:19` (route `archived` → archived, Command `integrate`); R74d (`action:change.complete/step:ready-to-archive`) → G3 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/complete.mapping.md:12` (step `ready-to-archive` (observe) and its Blocked if), `W/drafts/complete.mapping.md:108` (change), `W/drafts/complete.mapping.md:113` (change); R74e (`command:integrate`) → G27 → `command:integrate` (`K/framework.md:2471`); `W/drafts/complete.mapping.md:19` (route `archived` → archived, Command `integrate`); R74f (`action:change.complete/step:links-and-integration-check/blocked`) → G4 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/complete.mapping.md:13` (step `resolve-before-archive` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:14` (step `archive-change` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:15` (step `links-and-integration-check` (act), Mutates and Blocked if); R74g (`command:integrate`) → G27 → `command:integrate` (`K/framework.md:2471`); `W/drafts/complete.mapping.md:19` (route `archived` → archived, Command `integrate`); R74h (`action:change.complete/step:links-and-integration-check`) → G4 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/complete.mapping.md:13` (step `resolve-before-archive` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:14` (step `archive-change` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:15` (step `links-and-integration-check` (act), Mutates and Blocked if); R74i (`action:change.complete/route:blocked`) → G8 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/complete.mapping.md:21` (route `blocked` → review.dispose (explicit)), `W/drafts/complete.mapping.md:111` (change), `W/drafts/complete.mapping.md:112` (change); R74j (`command:integration-check`) → G29 → `command:integration-check` (`W/drafts/complete.md:242`); `W/drafts/complete.mapping.md:12` (step `ready-to-archive` (observe) and its Blocked if), `W/drafts/complete.mapping.md:13` (step `resolve-before-archive` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:15` (step `links-and-integration-check` (act), Mutates and Blocked if); R74k (`action:change.complete/record:change-ledger.completion`) → G5 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/complete.mapping.md:16` (step `record-completion` (act)), `W/drafts/complete.mapping.md:18` (record `change-ledger › completion` · when), `W/drafts/complete.mapping.md:30` (`change-ledger` (whole, from `drafts/review.md`)); R74l (`action:change.complete/route:blocked`) → G8 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/complete.mapping.md:21` (route `blocked` → review.dispose (explicit)), `W/drafts/complete.mapping.md:111` (change), `W/drafts/complete.mapping.md:112` (change); R74m (`rule:owner.authority`) → G13 → `rule:owner.authority` (`K/framework.md:1802`); `W/drafts/complete.mapping.md:11` (step `owner-acceptance` (judge, Stop always)); R74n (`action:change.complete/route:archived`) → G6 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/complete.mapping.md:19` (route `archived` → archived, Command `integrate`), `W/drafts/complete.mapping.md:56` (`examples/timeline.md`), `W/drafts/complete.mapping.md:106` (frame); register entries naming `change.complete`, `integrate`, `integration-check`, `owner.authority`: AD39, AD53, AD58, AD67, AD68, AD69, AD71, AD104, AD105, AD169, AD177, AD187, AD264, AD280
- Already read by: `W/conversion/sessions/drift.md:200` (64424a6f → 137ebaa3)

### SW148 · `openspec/specs/change-completion/spec.md` › Requirement: Completion checks the exact tree integration will produce: adds “tree and `--practice` naming the saved practice JSON, which”, drops “of completion checkpoint `C`”
- Hunks: HK-complete-4
- Class: modified
- Kit text now: "After its default-branch currency rechecks and before choosing the integration route, Change Complete SHALL check the prospective integrated tree: `C`'s tree when `T` is an ancestor of `C`, otherwise the conflict-free `git merge-tree --write-tree T C` result. It SHALL call the helper with `--ref` on a throwaway two-parent commit of that tree and `--practice` naming the saved practice JSON, which the helper may reuse, and SHALL record the tree id."
- Kit text before: "After its default-branch currency rechecks and before choosing the integration route, Change Complete SHALL run the declared check on the prospective integrated tree: the tree of completion checkpoint `C` when the default tip `T` is an ancestor of `C`, otherwise the conflict-free `git merge-tree --write-tree T C` result. It SHALL run the check with `--ref` on a throwaway two-parent commit of that tree, SHALL NOT reuse the pre-archive result, and SHALL record the tree id."
- Rows: complete R210, R210a, R210b cite the old text; new R330, R330a, R330b
- Feeds: R210 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R210a (`command:integration-check`) → G29 → `command:integration-check` (`W/drafts/complete.md:242`); `W/drafts/complete.mapping.md:12` (step `ready-to-archive` (observe) and its Blocked if), `W/drafts/complete.mapping.md:13` (step `resolve-before-archive` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:15` (step `links-and-integration-check` (act), Mutates and Blocked if); R210b (`action:change.complete/record:change-ledger.completion`) → G5 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/complete.mapping.md:16` (step `record-completion` (act)), `W/drafts/complete.mapping.md:18` (record `change-ledger › completion` · when), `W/drafts/complete.mapping.md:30` (`change-ledger` (whole, from `drafts/review.md`)); register entries naming `integration-check`, `change.complete`: AD53, AD58, AD69, AD71, AD104, AD105, AD177, AD187, AD264, AD280
- Already read by: `W/conversion/sessions/drift.md:168` (64424a6f → 137ebaa3)

### SW149 · `openspec/specs/change-completion/spec.md` › Requirement: Completion runs every distinct declaration: adds “end `pass` or `reused`, or be exactly waived.”, drops “pass.”
- Hunks: HK-complete-6
- Class: modified
- Kit text now: "Complete SHALL run the declaration found in `T` (using `--declaration-from T`) and, when `C` holds a different or newly added declaration, SHALL also run `C`'s. Every run SHALL end `pass` or `reused`, or be exactly waived. When neither declares a check, Complete SHALL record `pre-integration check: none declared` and proceed."
- Kit text before: "Complete SHALL run the declaration found in `T` (using `--declaration-from T`) and, when `C` holds a different or newly added declaration, SHALL also run `C`'s. Every run SHALL pass. When neither declares a check, Complete SHALL record `pre-integration check: none declared` and proceed."
- Rows: complete R211, R211a, R211b cite the old text; new R331, R331a, R331b
- Feeds: R211 (`out-of-scope:split`): not traced; the trail ends at the ledger row (no distillation group, mapping line or catalogue row names it); R211a (`command:integration-check`) → G29 → `command:integration-check` (`W/drafts/complete.md:242`); `W/drafts/complete.mapping.md:12` (step `ready-to-archive` (observe) and its Blocked if), `W/drafts/complete.mapping.md:13` (step `resolve-before-archive` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:15` (step `links-and-integration-check` (act), Mutates and Blocked if); R211b (`action:change.complete/record:change-ledger.completion`) → G5 → `action:change.complete` (`K/framework.md:630`, `W/drafts/complete.md:9`); `W/drafts/complete.mapping.md:16` (step `record-completion` (act)), `W/drafts/complete.mapping.md:18` (record `change-ledger › completion` · when), `W/drafts/complete.mapping.md:30` (`change-ledger` (whole, from `drafts/review.md`)); register entries naming `integration-check`, `change.complete`: AD53, AD58, AD69, AD71, AD104, AD105, AD177, AD187, AD264, AD280
- Already read by: `W/conversion/sessions/drift.md:168` (64424a6f → 137ebaa3)

### SW150 · `openspec/specs/change-completion/spec.md` › Requirement: The declared check runs on the prospective merged tree before the real archive: adds “tree's listing (path, mode, blob). Complete SHALL save that JSON …”, drops “declared check on the”
- Hunks: HK-complete-8
- Class: modified
- Kit text now: "After the practice archive passes and before the real archive, Change Complete SHALL run the practice archive helper with `--run-integration-check`, which checks the tree of `T` merged with the change branch plus the practice archive and reports the tree id, `T`'s commit id, the declaration digests, the change name and the tree's listing (path, mode, blob). Complete SHALL save that JSON outside the repository. Every run SHALL pass or be exactly waived."
- Kit text before: "After the practice archive passes and before the real archive, Change Complete SHALL run the practice archive helper with `--run-integration-check`, which runs the declared check on the tree of the default tip `T` merged with the change branch plus the practice archive, and reports the checked tree id, the `T` commit id and the declaration digests. Every run SHALL pass or be exactly waived."
- Rows: complete R214 cite the old text; new R332
- Feeds: R214 (`command:integration-check`) → G29 → `command:integration-check` (`W/drafts/complete.md:242`); `W/drafts/complete.mapping.md:12` (step `ready-to-archive` (observe) and its Blocked if), `W/drafts/complete.mapping.md:13` (step `resolve-before-archive` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:15` (step `links-and-integration-check` (act), Mutates and Blocked if); register entries naming `integration-check`: AD58, AD264
- Already read by: `W/conversion/sessions/drift.md:168` (64424a6f → 137ebaa3)

### SW151 · `openspec/specs/change-completion/spec.md` › Requirement: The integration-step rerun is a separate result: adds “`pass` MAY be reused there only as a `reused` result …”, drops “over to it, and”
- Hunks: HK-complete-10
- Class: modified
- Kit text now: "The result of the check at the pre-integration step SHALL be its own result. A pre-archive `pass` MAY be reused there only as a `reused` result decided by the helper; a pre-archive waiver SHALL NOT carry over. Change Complete SHALL integrate only a tree whose pre-integration-step result passed, was reused, or was exactly waived."
- Kit text before: "The result of the check at the pre-integration step SHALL stand on its own. A pre-archive pass or waiver SHALL NOT carry over to it, and Change Complete SHALL integrate only a tree whose pre-integration-step run passed or was exactly waived."
- Rows: complete R216 cite the old text; new R333
- Feeds: R216 (`command:integration-check`) → G29 → `command:integration-check` (`W/drafts/complete.md:242`); `W/drafts/complete.mapping.md:12` (step `ready-to-archive` (observe) and its Blocked if), `W/drafts/complete.mapping.md:13` (step `resolve-before-archive` (act), Mutates and Blocked if), `W/drafts/complete.mapping.md:15` (step `links-and-integration-check` (act), Mutates and Blocked if); register entries naming `integration-check`: AD58, AD264
- Already read by: `W/conversion/sessions/drift.md:168` (64424a6f → 137ebaa3)

### SW152 · `openspec/specs/change-completion/spec.md` › Requirement: A reused result is recorded as reused: new requirement
- Hunks: HK-complete-11
- Class: added
- Kit text now: "Change Complete SHALL record a `reused` result as `pre-integration check: reused from <practice tree id>` with the integrated tree id and the reason, and SHALL NOT describe it as a pass on the integrated tree. For any other result it SHALL record the run with the helper's stated reason that reuse did not apply. An unavailable saved JSON SHALL NOT stop Complete; the helper then runs the check."
- Rows: no complete row cites old text; new R334
- Feeds: none: no old row
- Already read by: `W/conversion/sessions/drift.md:168` (64424a6f → 137ebaa3)

## segments

The three catalogue segments of `N/hunks.md`. Each changed place here gets an entry, a line in the table of places already described by a ledger entry, or a line under Carried forward. Rows name the catalogue rows that cite the old text; the segments add no ledger row. Kit text is quoted at the segment's end commit, and the entry says when the base differs.

### Segment seg1 (2a15af7a → 137ebaa3; applies to routing)

### SW153 · `.openspec-kit/docs/pre-integration-check.md` › Declare the check: adds the optional key “`reuse-practice-pass`”
- Hunks: HK-seg1-28, HK-seg1-29, HK-seg1-30
- Class: modified
- Kit text now: (at `137ebaa3`) Declare the check ¶2: “```yaml version: 1 command: [node, scripts/pre-integration-check.mjs] timeout: 900 reuse-practice-pass: true ```” Declare the check ¶6: “- `reuse-practice-pass` is optional: `true` (the default) or `false`. Set it to `false` when the check reads change evidence, `HEAD`, history, refs, time or the environment, or anything else that can differ between the practice run and the final run. See [When the Kit runs it](#when-the-kit-runs-it).” Declare the check ¶7: “Any other key, a missing or wrong `version`, an empty or non-string `command`, an out-of-range `timeout`, or a `reuse-practice-pass` that is not a boolean makes the declaration invalid, and the helper reports `invalid-declaration` with the reason.” Unchanged at the base.
- Kit text before: (at `2a15af7a`) Declare the check ¶6: “Any other key, a missing or wrong `version`, an empty or non-string `command`, or an out-of-range `timeout` makes the declaration invalid, and the helper reports `invalid-declaration` with the reason.”
- Rows: no routing row cites the old text
- Feeds: none: no catalogue row cites it
- Already read by: none

### SW154 · `.openspec-kit/docs/pre-integration-check.md` › What the result means: adds the status “`reused`”; adds “Only `pass` is a pass: a `reused` result is recorded as `reused from <practice tree id>`, never as a pass on the new tree.”
- Hunks: HK-seg1-31, HK-seg1-32
- Class: modified
- Kit text now: (at `137ebaa3`) What the result means ¶2: “| Status | Meaning | | --- | --- | | `pass` | The command exited `0` within its timeout. | | `reused` | A matching earlier pass stood for this tree; nothing ran. The record names `reusedFrom` and the reason. | | `fail` | Non-zero exit, timeout, start failure or a dirty checkout. | | `none-declared` | No declaration exists; nothing ran. Not a failure. | | `invalid-declaration` | The file is malformed; nothing ran. |” What the result means ¶3: “The helper exits `0` for `pass`, `reused` and `none-declared`, and non-zero otherwise. Only `pass` is a pass: a `reused` result is recorded as `reused from <practice tree id>`, never as a pass on the new tree. When `--practice` is given and the check runs, the record also carries `reuse: {applied: false, reason}`.” Unchanged at the base.
- Kit text before: (at `2a15af7a`) What the result means ¶3: “The helper exits `0` for `pass` and `none-declared`, and non-zero otherwise. Only `pass` is a pass.”
- Rows: no routing row cites the old text
- Feeds: none: no catalogue row cites it
- Already read by: none

### SW155 · `.openspec-kit/docs/pre-integration-check.md` › When the Kit runs it: adds “`./osgk integration-check run --ref <throwaway> --practice <saved JSON>`”, drops “The earlier result is never reused”
- Hunks: HK-seg1-33, HK-seg1-34
- Class: modified
- Kit text now: (at `137ebaa3`) When the Kit runs it ¶3: “1. **Before the real archive.** Once the practice archive passes, Complete runs `openspec-archive-rehearsal.mjs --run-integration-check`. That helper checks the tree the archive would integrate: the default tip `T` merged with the change branch plus the practice archive. It runs `T`'s declaration and, when the change branch holds a different or newly added declaration, that one too, and reports the checked tree id, `T`'s commit id, each declaration's digest, the change name and the checked tree's file listing (path, mode, blob). Complete saves that JSON outside the repository. Nothing in the repository changes.” When the Kit runs it ¶4: “2. **At the pre-integration step.** After the completion checkpoint, Complete recomputes the exact tree integration will produce and runs `./osgk integration-check run --ref <throwaway> --practice <saved JSON>`, naming the rehearsal JSON it saved at step 1. The helper reports `reused` and runs nothing only when the practice run passed (and its saved tree listing rebuilds its tree id), the default tip `T` is unchanged, the declaration digests are the same, no declaration sets `reuse-practice-pass: false`, and the integrated tree differs from the practice tree only in this change's archived `evidence.md` and `evidence/` files. Otherwise it runs the check and states the first condition that failed (`practice-unreadable`, `practice-unverified`, `practice-not-passed`, `target-changed`, `declaration-changed`, `opted-out` or `tree-differs:<path>`). A waiver is never reused. Reuse assumes the tree's content is the check's only input, so a check that reads anything else should opt out.” Unchanged at the base.
- Kit text before: (at `2a15af7a`) When the Kit runs it ¶3: “1. **Before the real archive.** Once the practice archive passes, Complete runs `openspec-archive-rehearsal.mjs --run-integration-check`. That helper checks the tree the archive would integrate: the default tip `T` merged with the change branch plus the practice archive. It runs `T`'s declaration and, when the change branch holds a different or newly added declaration, that one too, and reports the checked tree id, `T`'s commit id and each declaration's digest. Nothing in the repository changes.” When the Kit runs it ¶4: “2. **At the pre-integration step.** After the completion checkpoint, Complete recomputes the exact tree integration will produce and always reruns the check there. The earlier result is never reused; rerunning on the tree that will integrate is simpler than proving the first result still applies.”
- Rows: no routing row cites the old text
- Feeds: none: no catalogue row cites it
- Already read by: none

### SW156 · `.openspec-kit/pi/package/extensions/index.ts` › `FAILURE_RECOVERY` › `osgk-native-timeout`: adds “The one exception is a killed `session-handoff.mjs review-poll`: rerun the same `review-poll` command, which continues from saved state and starts nothing; never rerun `start`.”
- Hunks: HK-seg1-63
- Class: modified
- Kit text now: (at `137ebaa3`) `fix`: “No confirmation attempt was discovered; the command reached its Bash time limit and was not interrupted by the owner. Do not rerun it: anything it started, such as a review or handoff session, may still be running. The one exception is a killed `session-handoff.mjs review-poll`: rerun the same `review-poll` command, which continues from saved state and starts nothing; never rerun `start`. Report it to the owner, and use a longer time limit (at least 660 s for `session-handoff.mjs start`) if they ask you to continue. This does not certify any unrelated command effects.” Unchanged at the base.
- Kit text before: (at `2a15af7a`) `fix`: “No confirmation attempt was discovered; the command reached its Bash time limit and was not interrupted by the owner. Do not rerun it: anything it started, such as a review or handoff session, may still be running. Report it to the owner, and use a longer time limit (at least 660 s for `session-handoff.mjs start`) if they ask you to continue. This does not certify any unrelated command effects.”
- Rows: routing DR11 (`W/conversion/routing/held-rows.md:471`) cites `.openspec-kit/pi/package/extensions/index.ts` as a whole file; its statement is the within-turn Governance reminder, not this recovery text
- Feeds: DR11: Placement `superseded`; its Draft locator names drafts/routing.md › `routing.focus` › "Static rules"
- Already read by: `W/conversion/sessions/drift.md:114` (64424a6f → 137ebaa3)

### SW157 · `openspec/specs/project-integration-check/spec.md` › Requirement: A project declares at most one pre-integration check: adds “and optionally `reuse-practice-pass` as a boolean (default `true`)”
- Hunks: HK-seg1-87
- Class: modified
- Kit text now: (at `137ebaa3`) Requirement: A project declares at most one pre-integration check: “A project MAY declare its pre-integration check in the tracked file `.osgk/integration-check.yaml`. The file SHALL contain `version: 1`, `command` as a non-empty list of strings, optionally `timeout` as a positive integer number of seconds (default 900, maximum 3600), and optionally `reuse-practice-pass` as a boolean (default `true`). The helper SHALL read the file from the tree being checked: the index without `--ref`, the named commit with `--ref`, never an untracked file.” Unchanged at the base.
- Kit text before: (at `2a15af7a`) Requirement: A project declares at most one pre-integration check: “A project MAY declare its pre-integration check in the tracked file `.osgk/integration-check.yaml`. The file SHALL contain `version: 1`, `command` as a non-empty list of strings, and optionally `timeout` as a positive integer number of seconds (default 900, maximum 3600). The helper SHALL read the file from the tree being checked: the index without `--ref`, the named commit with `--ref`, never an untracked file.”
- Rows: no routing row cites the old text
- Feeds: none: no catalogue row cites it
- Already read by: none

### SW158 · `openspec/specs/project-integration-check/spec.md` › Requirement: An invalid declaration fails loudly: adds “`reuse-practice-pass`” to the allowed keys and “a non-boolean `reuse-practice-pass`” to the invalid cases
- Hunks: HK-seg1-90
- Class: modified
- Kit text now: (at `137ebaa3`) Requirement: An invalid declaration fails loudly: “Any key other than `version`, `command`, `timeout` and `reuse-practice-pass`, a missing or wrong `version`, an empty `command` or a non-string element, an out-of-range `timeout`, a non-boolean `reuse-practice-pass`, or unparseable YAML SHALL make the declaration invalid, and the helper SHALL report `invalid-declaration` with the reason.” Unchanged at the base.
- Kit text before: (at `2a15af7a`) Requirement: An invalid declaration fails loudly: “Any key other than `version`, `command` and `timeout`, a missing or wrong `version`, an empty `command` or a non-string element, an out-of-range `timeout`, or unparseable YAML SHALL make the declaration invalid, and the helper SHALL report `invalid-declaration` with the reason.”
- Rows: no routing row cites the old text
- Feeds: none: no catalogue row cites it
- Already read by: none

### SW159 · `openspec/specs/project-integration-check/spec.md` › Requirement: The helper reports one result record: adds the status “`reused`” and exit 0 for it
- Hunks: HK-seg1-92
- Class: modified
- Kit text now: (at `137ebaa3`) Requirement: The helper reports one result record: “The helper SHALL print one record stating `status` (`pass`, `reused`, `fail`, `none-declared` or `invalid-declaration`), the checked tree id, the declaration's SHA-256 digest, the exit code when one exists, the duration, a reason when not `pass`, and the last at most 40 lines or 4000 characters of combined output with control characters other than newline removed. It SHALL exit 0 for `pass`, `reused` and `none-declared`, and non-zero otherwise.” Unchanged at the base.
- Kit text before: (at `2a15af7a`) Requirement: The helper reports one result record: “The helper SHALL print one record stating `status` (`pass`, `fail`, `none-declared` or `invalid-declaration`), the checked tree id, a SHA-256 digest of the declaration, the exit code when one exists, the duration, a reason when not `pass`, and the last at most 40 lines or 4000 characters of combined output with control characters other than newline removed. The helper SHALL exit 0 for `pass` and `none-declared`, and non-zero otherwise.”
- Rows: no routing row cites the old text
- Feeds: none: no catalogue row cites it
- Already read by: none

### SW160 · `openspec/specs/project-integration-check/spec.md` › Requirement: The helper reuses a matching practice pass: new requirement
- Hunks: HK-seg1-94
- Class: added
- Kit text now: (at `137ebaa3`) Requirement: The helper reuses a matching practice pass: “With `--ref <commit>` and `--practice <path>` naming a saved practice-archive JSON, the helper SHALL report `reused`, running nothing, only when the practice passed and its listing rebuilds its tree id, `T` and the declarations are unchanged, no declaration opts out, and only the change's archived evidence differs. Otherwise it SHALL run the check and name the first failed condition.” Unchanged at the base.
- Rows: no routing row cites the old text
- Feeds: none: no catalogue row cites it
- Already read by: none

### SW161 · `openspec/specs/repository-test-limits/spec.md` › (whole file): new specification (9 requirements)
- Hunks: HK-seg1-95
- Class: added
- Kit text now: (at `137ebaa3`) Purpose: “Sets the size, time limits and automatic checks for this repository's own test suite, so a slow or forbidden test pattern fails the check instead of slipping in.” Requirements: “Every test file has a size”; “Sizes have budgets and timeouts”; “Existing files keep a measured limit that only goes down”; “The ratchet has a defined base”; “The static check refuses forbidden patterns”; “Both entry points enforce the rules”; “The change lane has a budget and a timeout”; “Every exemption gives a reason”; “A test run names its failures and keeps its full output”. At the base it has two more requirements: SW162 and SW169.
- Rows: no routing row cites the old text
- Feeds: none: no catalogue row cites it
- Already read by: none

Places in seg1 that a ledger entry already describes:

| Hunk | Same change as | Entry | Catalogue rows that cite the old text |
|---|---|---|---|
| HK-seg1-1 | HK-complete-1 | SW146 | no routing row cites the old text |
| HK-seg1-2 | HK-complete-2 | SW147 | routing complete R74b (`W/conversion/routing/held-rows.md:46`) |
| HK-seg1-3 | HK-complete-3 | SW147 | routing complete R74b (`W/conversion/routing/held-rows.md:46`) |
| HK-seg1-4 | HK-execute-9 | SW131 | no routing row cites the old text |
| HK-seg1-5 | HK-review-4 | SW108 | no routing row cites the old text |
| HK-seg1-6 | HK-review-6 | SW110 | no routing row cites the old text |
| HK-seg1-7 | HK-frame-1 | SW18 | no routing row cites the old text |
| HK-seg1-16 | HK-frame-10 | SW92 | no routing row cites the old text |
| HK-seg1-17 | HK-frame-19 | SW93 | routing frame R2379b (`W/conversion/routing/held-rows.md:319`) |
| HK-seg1-18 | HK-frame-19 | SW93 | routing frame R2379b (`W/conversion/routing/held-rows.md:319`) |
| HK-seg1-64 | HK-frame-56 | SW51 | no routing row cites the old text |
| HK-seg1-65 | HK-frame-57 | SW51 | no routing row cites the old text |
| HK-seg1-66 | HK-frame-58 | SW52 | no routing row cites the old text |
| HK-seg1-67 | HK-review-9 | SW114 | no routing row cites the old text |
| HK-seg1-68 | HK-review-10 | SW115 | no routing row cites the old text |
| HK-seg1-69 | HK-review-11 | SW116 | no routing row cites the old text |
| HK-seg1-70 | HK-change-5, HK-execute-12 | SW100, SW101, SW137, SW138 | no routing row cites the old text |
| HK-seg1-71 | HK-change-6, HK-execute-13 | SW102, SW139 | no routing row cites the old text |
| HK-seg1-72 | HK-complete-4 | SW148 | no routing row cites the old text |
| HK-seg1-74 | HK-complete-6 | SW149 | no routing row cites the old text |
| HK-seg1-76 | HK-complete-8 | SW150 | no routing row cites the old text |
| HK-seg1-78 | HK-complete-10 | SW151 | no routing row cites the old text |
| HK-seg1-79 | HK-complete-11 | SW152 | no routing row cites the old text |
| HK-seg1-81 | HK-frame-67, HK-review-36 | SW61, SW120 | no routing row cites the old text |
| HK-seg1-83 | HK-frame-69, HK-review-38 | SW62, SW121 | no routing row cites the old text |
| HK-seg1-85 | HK-frame-71, HK-review-40 | SW63, SW122 | no routing row cites the old text |
| HK-seg1-86 | HK-frame-72, HK-review-41 | SW64, SW123 | no routing row cites the old text |

### Segment seg2 (137ebaa3 → 9c653ade; applies to routing, sessions)

### SW162 · `openspec/specs/repository-test-limits/spec.md` › Requirement: Test runs on one host do not overlap: new requirement
- Hunks: HK-seg2-33
- Class: added
- Kit text now: (at `9c653ade`) Requirement: Test runs on one host do not overlap: “The shared test runner SHALL hold one host-wide lock, `/tmp/host-test.lock`, for the whole of each heavy run (`./osgk-test --integration` and the pre-integration check), through a holder process that test processes do not inherit. The fast tier (`./osgk-test` without arguments) SHALL NOT take or wait for the lock. A busy lock SHALL be reported and waited for, and the wait SHALL NOT count toward lane time. Where `flock` is unavailable the runner SHALL warn and run without the lock.” Unchanged at the base.
- Rows: no routing, sessions row cites the old text
- Feeds: none: no catalogue row cites it
- Already read by: none

### SW163 · `openspec/specs/test-suite-contract/spec.md` › (whole file): new specification (5 requirements)
- Hunks: HK-seg2-34
- Class: added
- Kit text now: (at `9c653ade`) Purpose: “Define the test-suite contract in the Kit's testing standard: which limits a project declares for its tests, that each project chooses its own numbers, and that limits only go down without an owner-approved planning decision.” Requirements: “The testing standard defines which test-suite limits a project declares”; “Each project chooses its own numbers”; “Test-suite limits only go down without an owner-approved planning decision”; “The contract is guidance that the project enforces”; “Projects that share a host share one test lock”. Unchanged at the base.
- Rows: no routing, sessions row cites the old text
- Feeds: none: no catalogue row cites it
- Already read by: none

Places in seg2 that a ledger entry already describes:

| Hunk | Same change as | Entry | Catalogue rows that cite the old text |
|---|---|---|---|
| HK-seg2-14 | HK-frame-49 | SW43 | no routing, sessions row cites the old text |
| HK-seg2-15 | HK-frame-50 | SW46 | routing DR8 (`W/conversion/routing/held-rows.md:468`); sessions DR8 (`W/conversion/sessions/rows.md:36`) |
| HK-seg2-16 | HK-frame-50 | SW46 | routing DR8 (`W/conversion/routing/held-rows.md:468`); sessions DR8 (`W/conversion/sessions/rows.md:36`) |
| HK-seg2-17 | HK-frame-50 | SW46 | routing DR8 (`W/conversion/routing/held-rows.md:468`); sessions DR8 (`W/conversion/sessions/rows.md:36`) |
| HK-seg2-18 | HK-change-3, HK-execute-10 | SW95, SW96, SW97, SW98, SW132, SW133, SW134, SW135 | no routing, sessions row cites the old text |
| HK-seg2-19 | HK-frame-104 | SW80, SW81, SW82, SW83, SW84, SW85, SW86, SW87, SW88, SW89, SW90, SW91 | sessions SD4 (`W/conversion/sessions/rows.md:51`); no routing row cites the old text |
| HK-seg2-20 | HK-frame-104 | SW80, SW81, SW82, SW83, SW84, SW85, SW86, SW87, SW88, SW89, SW90, SW91 | no routing, sessions row cites the old text |
| HK-seg2-21 | HK-frame-104 | SW80, SW81, SW82, SW83, SW84, SW85, SW86, SW87, SW88, SW89, SW90, SW91 | no routing, sessions row cites the old text |
| HK-seg2-22 | HK-frame-104 | SW80, SW81, SW82, SW83, SW84, SW85, SW86, SW87, SW88, SW89, SW90, SW91 | no routing, sessions row cites the old text |
| HK-seg2-23 | HK-frame-104 | SW80, SW81, SW82, SW83, SW84, SW85, SW86, SW87, SW88, SW89, SW90, SW91 | no routing, sessions row cites the old text |
| HK-seg2-24 | HK-frame-104 | SW80, SW81, SW82, SW83, SW84, SW85, SW86, SW87, SW88, SW89, SW90, SW91 | no routing, sessions row cites the old text |
| HK-seg2-25 | HK-frame-104 | SW80, SW81, SW82, SW83, SW84, SW85, SW86, SW87, SW88, SW89, SW90, SW91 | no routing, sessions row cites the old text |
| HK-seg2-26 | HK-frame-104 | SW80, SW81, SW82, SW83, SW84, SW85, SW86, SW87, SW88, SW89, SW90, SW91 | routing DR8 (`W/conversion/routing/held-rows.md:468`); sessions DR8 (`W/conversion/sessions/rows.md:36`) |
| HK-seg2-27 | HK-frame-104 | SW80, SW81, SW82, SW83, SW84, SW85, SW86, SW87, SW88, SW89, SW90, SW91 | no routing, sessions row cites the old text |
| HK-seg2-28 | HK-frame-104 | SW80, SW81, SW82, SW83, SW84, SW85, SW86, SW87, SW88, SW89, SW90, SW91 | no routing, sessions row cites the old text |
| HK-seg2-29 | HK-frame-104 | SW80, SW81, SW82, SW83, SW84, SW85, SW86, SW87, SW88, SW89, SW90, SW91 | no routing, sessions row cites the old text |
| HK-seg2-30 | HK-frame-104 | SW80, SW81, SW82, SW83, SW84, SW85, SW86, SW87, SW88, SW89, SW90, SW91 | no routing, sessions row cites the old text |
| HK-seg2-31 | HK-frame-104 | SW80, SW81, SW82, SW83, SW84, SW85, SW86, SW87, SW88, SW89, SW90, SW91 | no routing, sessions row cites the old text |
| HK-seg2-32 | HK-frame-104 | SW80, SW81, SW82, SW83, SW84, SW85, SW86, SW87, SW88, SW89, SW90, SW91 | no routing, sessions row cites the old text |

### Segment seg3 (9c653ade → 03d40b79; applies to routing, sessions, mechanics)

### SW164 · `.openspec-kit/docs/pre-integration-check.md` › When the Kit runs it: adds “**Change Execute and Change Review** do not run or check it.”, drops “**Change Execute** stages the delivery, runs the check” and “**Change Review** confirms Execute recorded a `pass`”
- Hunks: HK-seg3-8, HK-seg3-9
- Class: modified
- Kit text now: (at `03d40b79`) When the Kit runs it ¶4: “- **Change Execute and Change Review** do not run or check it. Execute runs and records the tests that cover what it changed, and Complete's gate decides.”
- Kit text before: (at `9c653ade`) When the Kit runs it ¶1: “- **Change Execute** stages the delivery, runs the check, and records the result in `evidence.md` before its checkpoint. This is an early warning.” When the Kit runs it ¶5: “- **Change Review** confirms Execute recorded a `pass` (or `none-declared`) whose tree matches the delivered checkpoint apart from `evidence.md`, and flags any edit to the declaration. Review does not rerun the check.”
- Rows: no routing, sessions, mechanics row cites the old text
- Feeds: none: no catalogue row cites it
- Already read by: none

### SW165 · `.openspec-kit/docs/pre-integration-check.md` › If the change is already archived: adds “a passing rerun of the failing part Complete's record names”, drops “a fresh passing result”
- Hunks: HK-seg3-10
- Class: modified
- Kit text now: (at `03d40b79`) If the change is already archived ¶1: “A change archived on its own unintegrated branch whose check fails takes one narrow route. Complete commits a recovery checkpoint and records a `pre-integration-check` stop in the archived `evidence.md`. Change Execute then changes implementation files only and appends the correction and a passing rerun of the failing part Complete's record names; Change Review checks that correction; Complete resumes at the pre-integration step with the correction as the tree it integrates. A fix that would change accepted requirements needs a new change, and the change is never unarchived.”
- Kit text before: (at `9c653ade`) If the change is already archived ¶1: “A change archived on its own unintegrated branch whose check fails takes one narrow route. Complete commits a recovery checkpoint and records a `pre-integration-check` stop in the archived `evidence.md`. Change Execute then changes implementation files only and appends the correction and a fresh passing result; Change Review checks that correction; Complete resumes at the pre-integration step with the correction as the tree it integrates. A fix that would change accepted requirements needs a new change, and the change is never unarchived.”
- Rows: no routing, sessions, mechanics row cites the old text
- Feeds: none: no catalogue row cites it
- Already read by: none

### SW166 · `.openspec-kit/docs/pre-integration-check.md` › No declaration: adds “Complete records”, drops “Execute and Complete each record”
- Hunks: HK-seg3-11
- Class: modified
- Kit text now: (at `03d40b79`) No declaration ¶1: “A project without `.osgk/integration-check.yaml` behaves as before. Complete records the single line `pre-integration check: none declared` and continue.”
- Kit text before: (at `9c653ade`) No declaration ¶1: “A project without `.osgk/integration-check.yaml` behaves as before. Execute and Complete each record the single line `pre-integration check: none declared` and continue.”
- Rows: no routing, sessions, mechanics row cites the old text
- Feeds: none: no catalogue row cites it
- Already read by: none

### SW167 · `openspec/specs/project-integration-check/spec.md` › Requirement: No declaration leaves integration behaviour unchanged: adds “Change Complete SHALL record”, drops “workflows SHALL record”
- Hunks: HK-seg3-26
- Class: modified
- Kit text now: (at `03d40b79`) Requirement: No declaration leaves integration behaviour unchanged: “When the checked tree has no `.osgk/integration-check.yaml`, the helper SHALL report `none-declared`, exit 0 and run nothing, and Change Complete SHALL record the single line `pre-integration check: none declared` and continue as before.”
- Kit text before: (at `9c653ade`) Requirement: No declaration leaves integration behaviour unchanged: “When the checked tree has no `.osgk/integration-check.yaml`, the helper SHALL report `none-declared`, exit 0 and run nothing, and workflows SHALL record the single line `pre-integration check: none declared` and continue as before.”
- Rows: mechanics K141 (`W/conversion/mechanics/code-behaviours.md:163`); no routing, sessions row cites the old text
- Feeds: K141 through the mechanics row’s home `command:integration-check` (`drafts/complete.md:242`) in `W/conversion/mechanics/homes.md`
- Already read by: none

### SW168 · `openspec/specs/project-integration-check/spec.md` › Requirement: Change Complete is the only lifecycle workflow that runs the declared check: new requirement
- Hunks: HK-seg3-27
- Class: added
- Kit text now: (at `03d40b79`) Requirement: Change Complete is the only lifecycle workflow that runs the declared check: “Within the change lifecycle, only Change Complete SHALL run the declared pre-integration check, in its practice archive and at its pre-integration step. Change Execute SHALL NOT run the full declared check, in a first delivery or in any fix round, and Change Review SHALL NOT run it or check a recorded run of it. A change therefore runs the full check once at Change Complete, apart from any rerun Complete's own rules require.”
- Rows: mechanics K142 (`W/conversion/mechanics/code-behaviours.md:164`) cites the spec from line 119 to its end, which holds this insertion point; no routing, sessions row cites the old text
- Feeds: K142 through the mechanics row’s home `command:integration-check` (`drafts/complete.md:242`) in `W/conversion/mechanics/homes.md`
- Already read by: none

### SW169 · `openspec/specs/repository-test-limits/spec.md` › Requirement: CI reports the change lane on main: new requirement
- Hunks: HK-seg3-28
- Class: added
- Kit text now: (at `03d40b79`) Requirement: CI reports the change lane on main: “The repository SHALL have a GitHub Actions workflow that runs on each push to `main` and on manual dispatch. It SHALL run the fast tier (`./osgk-test`) and then the change lane (`./osgk-test --integration`) on a GitHub-hosted Linux runner, log the runner's CPU count and memory, and keep the runner's test logs as a run artifact whether the run passes or fails. The workflow SHALL report only: it SHALL NOT be a required check, and no governed lifecycle step SHALL depend on its result.”
- Rows: no routing, sessions, mechanics row cites the old text
- Feeds: none: no catalogue row cites it
- Already read by: none

Places in seg3 that a ledger entry already describes:

| Hunk | Same change as | Entry | Catalogue rows that cite the old text |
|---|---|---|---|
| HK-seg3-1 | HK-execute-6 | SW129 | mechanics K194 (`W/conversion/mechanics/code-behaviours.md:231`); no routing, sessions row cites the old text; sessions SD7 (`W/conversion/sessions/rows.md:54`) cites only the dispatch steps of this skill, which this hunk does not touch |
| HK-seg3-2 | HK-execute-7 | SW130 | no routing, sessions, mechanics row cites the old text; sessions SD7 (`W/conversion/sessions/rows.md:54`) cites only the dispatch steps of this skill, which this hunk does not touch |
| HK-seg3-3 | HK-execute-8 | SW131 | no routing, sessions, mechanics row cites the old text; sessions SD7 (`W/conversion/sessions/rows.md:54`) cites only the dispatch steps of this skill, which this hunk does not touch |
| HK-seg3-4 | HK-review-1 | SW105 | no routing, sessions, mechanics row cites the old text; sessions SD7 (`W/conversion/sessions/rows.md:54`) cites only the dispatch steps of this skill, which this hunk does not touch |
| HK-seg3-5 | HK-review-2 | SW106 | no routing, sessions, mechanics row cites the old text; sessions SD7 (`W/conversion/sessions/rows.md:54`) cites only the dispatch steps of this skill, which this hunk does not touch |
| HK-seg3-6 | HK-review-3 | SW107 | no routing, sessions, mechanics row cites the old text; sessions SD7 (`W/conversion/sessions/rows.md:54`) cites only the dispatch steps of this skill, which this hunk does not touch |
| HK-seg3-7 | HK-review-5 | SW109 | mechanics K143 (`W/conversion/mechanics/code-behaviours.md:165`); no routing, sessions row cites the old text; sessions SD7 (`W/conversion/sessions/rows.md:54`) cites only the dispatch steps of this skill, which this hunk does not touch |
| HK-seg3-12 | HK-change-4, HK-execute-11 | SW99, SW136 | no routing, sessions, mechanics row cites the old text |
| HK-seg3-13 | HK-change-5, HK-execute-12 | SW100, SW101, SW137, SW138 | no routing, sessions, mechanics row cites the old text |
| HK-seg3-14 | HK-change-7, HK-execute-14 | SW103, SW140 | no routing, sessions, mechanics row cites the old text |
| HK-seg3-15 | HK-change-8, HK-execute-15 | SW104, SW141 | no routing, sessions, mechanics row cites the old text |
| HK-seg3-16 | HK-execute-35 | SW143, SW145 | no routing, sessions, mechanics row cites the old text |
| HK-seg3-17 | HK-execute-36 | SW142 | no routing, sessions, mechanics row cites the old text |
| HK-seg3-19 | HK-execute-38 | SW144 | no routing, sessions, mechanics row cites the old text |
| HK-seg3-21 | HK-execute-40 | SW145 | no routing, sessions, mechanics row cites the old text |
| HK-seg3-22 | HK-review-31 | SW118, SW119 | no routing, sessions, mechanics row cites the old text |
| HK-seg3-23 | HK-review-32 | SW117 | no routing, sessions, mechanics row cites the old text |

## Carried forward

Changed places with no changed statement in them. Each gets no entry.

| Hunk | File | Reason |
|---|---|---|
| HK-frame-2 | `.openspec-kit/bin/integration-check.mjs` | script code for `--practice` and reuse reporting; no statement text; the usage line is SW18 |
| HK-frame-3 | `.openspec-kit/bin/integration-check.mjs` | script code for `--practice` and reuse reporting; no statement text; the usage line is SW18 |
| HK-frame-4 | `.openspec-kit/bin/integration-check.mjs` | script code for `--practice` and reuse reporting; no statement text; the usage line is SW18 |
| HK-frame-5 | `.openspec-kit/bin/integration-check.mjs` | script code for `--practice` and reuse reporting; no statement text; the usage line is SW18 |
| HK-frame-6 | `.openspec-kit/bin/integration-check.mjs` | script code for `--practice` and reuse reporting; no statement text; the usage line is SW18 |
| HK-frame-7 | `.openspec-kit/bin/integration-check.mjs` | script code for `--practice` and reuse reporting; no statement text; the usage line is SW18 |
| HK-frame-8 | `.openspec-kit/bin/integration-check.mjs` | script code for `--practice` and reuse reporting; no statement text; the usage line is SW18 |
| HK-frame-9 | `.openspec-kit/bin/openspec-archive-rehearsal.mjs` | script code that records the checked tree; no statement text; the help sentence is SW92 |
| HK-frame-11 | `.openspec-kit/bin/paseo-workspace.mjs` | script code for `--branch-prefix`; no statement text; the usage line is SW19 |
| HK-frame-12 | `.openspec-kit/bin/paseo-workspace.mjs` | script code for `--branch-prefix`; no statement text; the usage line is SW19 |
| HK-frame-13 | `.openspec-kit/bin/paseo-workspace.mjs` | script code for `--branch-prefix`; no statement text; the usage line is SW19 |
| HK-frame-15 | `.openspec-kit/bin/paseo-workspace.mjs` | script code for `--branch-prefix`; no statement text; the usage line is SW19 |
| HK-frame-16 | `.openspec-kit/bin/paseo-workspace.mjs` | script code for `--branch-prefix`; no statement text; the usage line is SW19 |
| HK-frame-17 | `.openspec-kit/bin/session-handoff.mjs` | script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-frame-20 | `.openspec-kit/bin/session-handoff.mjs` | script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-frame-21 | `.openspec-kit/bin/session-handoff.mjs` | script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-frame-22 | `.openspec-kit/bin/session-handoff.mjs` | script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-frame-23 | `.openspec-kit/bin/session-handoff.mjs` | script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-frame-24 | `.openspec-kit/bin/session-handoff.mjs` | script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-frame-25 | `.openspec-kit/bin/session-handoff.mjs` | script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-frame-26 | `.openspec-kit/bin/session-handoff.mjs` | script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-frame-27 | `.openspec-kit/bin/session-handoff.mjs` | script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-frame-28 | `.openspec-kit/bin/session-handoff.mjs` | script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-frame-29 | `.openspec-kit/bin/session-handoff.mjs` | script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-frame-30 | `.openspec-kit/bin/session-handoff.mjs` | script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-frame-31 | `.openspec-kit/bin/session-handoff.mjs` | script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-frame-32 | `.openspec-kit/bin/session-handoff.mjs` | script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-frame-66 | `openspec/specs/governed-review/spec.md` | scenario lines only: edits “Overall deadline expires”; the ledger reads the requirement statement of “Isolated Stage 1 retains one bounded owner-selected profile without web”, which this hunk leaves unchanged |
| HK-frame-68 | `openspec/specs/governed-review/spec.md` | scenario lines only: edits “Overall deadline expires”; adds “Reviewer stalls”; the ledger reads the requirement statement of “Isolation failures admit no partial result and selection grants no authority”, which this hunk leaves unchanged |
| HK-frame-70 | `openspec/specs/governed-review/spec.md` | scenario lines only: edits “Uncertain review start is reconciled”; the ledger reads the requirement statement of “Review launches share the lifecycle launch safeguards”, which this hunk leaves unchanged |
| HK-frame-74 | `openspec/specs/governed-work/spec.md` | scenario lines only: edits “Owner asks for a new session”; adds “Plan names the launch”; the ledger reads the requirement statement of “Launch approval comes from a named owner source”, which this hunk leaves unchanged |
| HK-frame-75 | `openspec/specs/governed-work/spec.md` | scenario lines only: edits “Approved Initiate meaning launches the continuation”; the ledger reads the requirement statement of “Launch approval comes from a named owner source”, which this hunk leaves unchanged |
| HK-frame-78 | `openspec/specs/governed-work/spec.md` | scenario lines only: adds “Return is requested without Paseo”; the ledger reads the requirement statement of “The Paseo implementation exposes only its named operations”, which this hunk leaves unchanged |
| HK-frame-80 | `openspec/specs/governed-work/spec.md` | scenario lines only: adds “Requested session within the limits”; the ledger reads the requirement statement of “Paseo launches are Linux-local only and fall back to the manual handoff”, which this hunk leaves unchanged |
| HK-frame-82 | `openspec/specs/governed-work/spec.md` | scenario lines only: edits “Duplicate projects or workspaces stop placement”; the ledger reads the requirement statement of “Duplicate placement records stop without repair”, which this hunk leaves unchanged |
| HK-frame-84 | `openspec/specs/governed-work/spec.md` | scenario lines only: edits “Owner asks for a test session in the same stage”; the ledger reads the requirement statement of “Work transitions launch with owner-approved task text”, which this hunk leaves unchanged |
| HK-frame-86 | `openspec/specs/governed-work/spec.md` | scenario lines only: adds “Named workspace is not registered or is ambiguous”; removes “Helper launch fits”; the ledger reads the requirement statement of “Work transitions launch with owner-approved task text”, which this hunk leaves unchanged |
| HK-frame-87 | `openspec/specs/governed-work/spec.md` | scenario lines only: adds “Work launch without task text”; removes “No helper launch fits”, “Offer declined or unanswered”, “Existing session”; the ledger reads the requirement statement of “Work transitions launch with owner-approved task text”, which this hunk leaves unchanged |
| HK-frame-90 | `openspec/specs/governed-work/spec.md` | scenario lines only: edits “Escalation approval also confirms the launch”; the ledger reads the requirement statement of “The agent states the launch before it starts”, which this hunk leaves unchanged |
| HK-frame-91 | `openspec/specs/governed-work/spec.md` | scenario lines only: edits “Ask-on-escalation launches the default tier”; adds “Recorded job approval keeps work starts running”; the ledger reads the requirement statement of “The agent states the launch before it starts”, which this hunk leaves unchanged |
| HK-frame-93 | `openspec/specs/governed-work/spec.md` | scenario lines only: edits “Long handoff text does not reach the title”; the ledger reads the requirement statement of “Session titles are helper-built and capped”, which this hunk leaves unchanged |
| HK-frame-98 | `openspec/specs/governed-work/spec.md` | scenario lines only: edits “Launch from another governed project”; adds “Default workspace keeps another title”, “origin/HEAD is unset”; the ledger reads the requirement statement of “Non-change governed entries launch into the default workspace”, which this hunk leaves unchanged |
| HK-frame-99 | `openspec/specs/governed-work/spec.md` | scenario lines only: edits “Primary checkout not on the default branch”; the ledger reads the requirement statement of “Non-change governed entries launch into the default workspace”, which this hunk leaves unchanged |
| HK-frame-100 | `openspec/specs/governed-work/spec.md` | scenario lines only: edits “Packet content”; the ledger reads the requirement statement of “Non-change launches reuse the lifecycle launch safeguards”, which this hunk leaves unchanged |
| HK-frame-103 | `openspec/specs/governed-work/spec.md` | scenario lines only: edits “Owner asks for an improvement session from a change session”; the ledger reads the requirement statement of “Non-change launches need an explicit owner request or offer yes”, which this hunk leaves unchanged |
| HK-change-1 | `.agents/skills/osgk-change-initiate/SKILL.md` | outside the change ledger's sources: the paragraph is in § Authority gate and declaration, which only the planning ledger reads; the same hunk is HK-planning-1 (SW1) |
| HK-review-12 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: the hunk is in requirement “One automatic model-context projection per eligible delivered human input”, which the ledger does not read |
| HK-review-13 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: the hunk is in requirement “One automatic model-context projection per eligible delivered human input”, which the ledger does not read |
| HK-review-14 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: the hunk is in requirement “One automatic model-context projection per eligible delivered human input”, which the ledger does not read |
| HK-review-15 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: the hunk is in requirement “One automatic model-context projection per eligible delivered human input”, which the ledger does not read |
| HK-review-16 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: the hunk is in requirement “One automatic model-context projection per eligible delivered human input”, which the ledger does not read |
| HK-review-17 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: the hunk is in requirement “One automatic model-context projection per eligible delivered human input”, which the ledger does not read |
| HK-review-18 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: the hunk is in requirement “One automatic model-context projection per eligible delivered human input”, which the ledger does not read |
| HK-review-19 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: removes requirement “Later requests in a turn receive at most one compact qualified reminder”, “The within-turn reminder identifies the current frame without granting permission”, “Within-turn reminders are ephemeral and distinct from delivery evidence”, which the ledger does not read (its sources.txt lists the requirements it reads) |
| HK-review-20 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: the hunk is in requirement “Essential later context comes from stable sources rather than repeated packets”, which the ledger does not read |
| HK-review-21 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: the hunk is in requirement “Compaction does not by itself disqualify the current state”, which the ledger does not read |
| HK-review-22 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: the hunk is in requirement “Compaction does not by itself disqualify the current state”, which the ledger does not read |
| HK-review-23 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: the hunk is in requirement “Compaction does not by itself disqualify the current state”, which the ledger does not read |
| HK-review-24 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: the hunk is in requirement “Compaction does not by itself disqualify the current state”, which the ledger does not read |
| HK-review-25 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: the hunk is in requirement “Authorized candidate edits preserve continuing Governance context”, which the ledger does not read |
| HK-review-26 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: the hunk is in requirement “Authorized candidate edits preserve continuing Governance context”, which the ledger does not read |
| HK-review-27 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: the hunk is in requirement “Authorized candidate edits preserve continuing Governance context”, which the ledger does not read |
| HK-review-28 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: the hunk is in requirement “Target refusals preserve the earlier qualified state”, which the ledger does not read |
| HK-review-29 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: the hunk is in requirement “Target refusals preserve the earlier qualified state”, which the ledger does not read |
| HK-review-30 | `openspec/specs/agent-action-runtime/spec.md` | outside the review ledger's sources: adds requirement “Later requests in a turn receive no injected Governance reminder”, which the ledger does not read (its sources.txt lists the requirements it reads) |
| HK-review-33 | `openspec/specs/change-review/spec.md` | scenario lines only: edits “Correction touches only implementation”; the ledger reads the requirement statement of “Review checks a correction to an archived change”, which this hunk leaves unchanged |
| HK-review-34 | `openspec/specs/change-review/spec.md` | scenario lines only: edits “Tree match”; the ledger reads the requirement statement of “Review checks a correction to an archived change”, which this hunk leaves unchanged |
| HK-review-35 | `openspec/specs/governed-review/spec.md` | scenario lines only: edits “Overall deadline expires”; the ledger reads the requirement statement of “Isolated Stage 1 retains one bounded owner-selected profile without web”, which this hunk leaves unchanged |
| HK-review-37 | `openspec/specs/governed-review/spec.md` | scenario lines only: edits “Overall deadline expires”; adds “Reviewer stalls”; the ledger reads the requirement statement of “Isolation failures admit no partial result and selection grants no authority”, which this hunk leaves unchanged |
| HK-review-39 | `openspec/specs/governed-review/spec.md` | scenario lines only: edits “Uncertain review start is reconciled”; the ledger reads the requirement statement of “Review launches share the lifecycle launch safeguards”, which this hunk leaves unchanged |
| HK-execute-16 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: the hunk is in requirement “One automatic model-context projection per eligible delivered human input”, which the ledger does not read |
| HK-execute-17 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: the hunk is in requirement “One automatic model-context projection per eligible delivered human input”, which the ledger does not read |
| HK-execute-18 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: the hunk is in requirement “One automatic model-context projection per eligible delivered human input”, which the ledger does not read |
| HK-execute-19 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: the hunk is in requirement “One automatic model-context projection per eligible delivered human input”, which the ledger does not read |
| HK-execute-20 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: the hunk is in requirement “One automatic model-context projection per eligible delivered human input”, which the ledger does not read |
| HK-execute-21 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: the hunk is in requirement “One automatic model-context projection per eligible delivered human input”, which the ledger does not read |
| HK-execute-22 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: the hunk is in requirement “One automatic model-context projection per eligible delivered human input”, which the ledger does not read |
| HK-execute-23 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: removes requirement “Later requests in a turn receive at most one compact qualified reminder”, “The within-turn reminder identifies the current frame without granting permission”, “Within-turn reminders are ephemeral and distinct from delivery evidence”, which the ledger does not read (its sources.txt lists the requirements it reads) |
| HK-execute-24 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: the hunk is in requirement “Essential later context comes from stable sources rather than repeated packets”, which the ledger does not read |
| HK-execute-25 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: the hunk is in requirement “Compaction does not by itself disqualify the current state”, which the ledger does not read |
| HK-execute-26 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: the hunk is in requirement “Compaction does not by itself disqualify the current state”, which the ledger does not read |
| HK-execute-27 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: the hunk is in requirement “Compaction does not by itself disqualify the current state”, which the ledger does not read |
| HK-execute-28 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: the hunk is in requirement “Compaction does not by itself disqualify the current state”, which the ledger does not read |
| HK-execute-29 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: the hunk is in requirement “Authorized candidate edits preserve continuing Governance context”, which the ledger does not read |
| HK-execute-30 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: the hunk is in requirement “Authorized candidate edits preserve continuing Governance context”, which the ledger does not read |
| HK-execute-31 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: the hunk is in requirement “Authorized candidate edits preserve continuing Governance context”, which the ledger does not read |
| HK-execute-32 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: the hunk is in requirement “Target refusals preserve the earlier qualified state”, which the ledger does not read |
| HK-execute-33 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: the hunk is in requirement “Target refusals preserve the earlier qualified state”, which the ledger does not read |
| HK-execute-34 | `openspec/specs/agent-action-runtime/spec.md` | outside the execute ledger's sources: adds requirement “Later requests in a turn receive no injected Governance reminder”, which the ledger does not read (its sources.txt lists the requirements it reads) |
| HK-execute-37 | `openspec/specs/change-execution/spec.md` | scenario lines only: edits “Correction is checkpointed”; the ledger reads the requirement statement of “Execution corrects an archived unintegrated change after a failed pre-integration check”, which this hunk leaves unchanged |
| HK-execute-39 | `openspec/specs/change-execution/spec.md` | scenario lines only: edits “Active change returns from Complete”; adds “Record names no failing part”; the ledger reads the requirement statement of “A pre-archive failure returns an active change to Execute”, which this hunk leaves unchanged |
| HK-complete-5 | `openspec/specs/change-completion/spec.md` | scenario lines only: edits “Check passes on the integrated tree”; adds “Practice pass reused”; the ledger reads the requirement statement of “Completion checks the exact tree integration will produce”, which this hunk leaves unchanged |
| HK-complete-7 | `openspec/specs/change-completion/spec.md` | scenario lines only: edits “Change weakens the declaration”; the ledger reads the requirement statement of “Completion runs every distinct declaration”, which this hunk leaves unchanged |
| HK-complete-9 | `openspec/specs/change-completion/spec.md` | scenario lines only: edits “Check passes on the merged tree”; the ledger reads the requirement statement of “The declared check runs on the prospective merged tree before the real archive”, which this hunk leaves unchanged |
| HK-seg1-8 | `.openspec-kit/bin/integration-check.mjs` | same change as HK-frame-2, carried there: script code for `--practice` and reuse reporting; no statement text; the usage line is SW18 |
| HK-seg1-9 | `.openspec-kit/bin/integration-check.mjs` | same change as HK-frame-3, carried there: script code for `--practice` and reuse reporting; no statement text; the usage line is SW18 |
| HK-seg1-10 | `.openspec-kit/bin/integration-check.mjs` | same change as HK-frame-4, carried there: script code for `--practice` and reuse reporting; no statement text; the usage line is SW18 |
| HK-seg1-11 | `.openspec-kit/bin/integration-check.mjs` | same change as HK-frame-5, carried there: script code for `--practice` and reuse reporting; no statement text; the usage line is SW18 |
| HK-seg1-12 | `.openspec-kit/bin/integration-check.mjs` | same change as HK-frame-6, carried there: script code for `--practice` and reuse reporting; no statement text; the usage line is SW18 |
| HK-seg1-13 | `.openspec-kit/bin/integration-check.mjs` | same change as HK-frame-7, carried there: script code for `--practice` and reuse reporting; no statement text; the usage line is SW18 |
| HK-seg1-14 | `.openspec-kit/bin/integration-check.mjs` | same change as HK-frame-8, carried there: script code for `--practice` and reuse reporting; no statement text; the usage line is SW18 |
| HK-seg1-15 | `.openspec-kit/bin/openspec-archive-rehearsal.mjs` | same change as HK-frame-9, carried there: script code that records the checked tree; no statement text; the help sentence is SW92 |
| HK-seg1-19 | `.openspec-kit/bin/session-handoff.mjs` | same change as HK-frame-20, carried there: script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-seg1-20 | `.openspec-kit/bin/session-handoff.mjs` | same change as HK-frame-21, carried there: script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-seg1-21 | `.openspec-kit/bin/session-handoff.mjs` | same change as HK-frame-24, carried there: script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-seg1-22 | `.openspec-kit/bin/session-handoff.mjs` | same change as HK-frame-27, carried there: script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-seg1-23 | `.openspec-kit/bin/session-handoff.mjs` | same change as HK-frame-30, carried there: script code (argument parsing, refusals, `return` and `review-poll` handling); no statement text; the usage text is SW93 |
| HK-seg1-24 | `.openspec-kit/docs/generated/governance-actions.html` | generated page: only the `sourceIdentity` digest in the embedded JSON changes; no statement text |
| HK-seg1-25 | `.openspec-kit/docs/generated/governance-actions.html` | generated page: only the `sourceIdentity` digest in the embedded JSON changes; no statement text |
| HK-seg1-26 | `.openspec-kit/docs/generated/governance-actions.html` | generated page: only the `sourceIdentity` digest in the embedded JSON changes; no statement text |
| HK-seg1-27 | `.openspec-kit/docs/generated/governance-actions.html` | generated page: only the `sourceIdentity` digest in the embedded JSON changes; no statement text |
| HK-seg1-35 | `.openspec-kit/lib/integration-check.mjs` | script code (`lib/integration-check.mjs`: declaration key, practice-pass reuse); no statement text; the statements are SW153 to SW155 and SW157 to SW160 |
| HK-seg1-36 | `.openspec-kit/lib/integration-check.mjs` | script code (`lib/integration-check.mjs`: declaration key, practice-pass reuse); no statement text; the statements are SW153 to SW155 and SW157 to SW160 |
| HK-seg1-37 | `.openspec-kit/lib/integration-check.mjs` | script code (`lib/integration-check.mjs`: declaration key, practice-pass reuse); no statement text; the statements are SW153 to SW155 and SW157 to SW160 |
| HK-seg1-38 | `.openspec-kit/lib/integration-check.mjs` | script code (`lib/integration-check.mjs`: declaration key, practice-pass reuse); no statement text; the statements are SW153 to SW155 and SW157 to SW160 |
| HK-seg1-39 | `.openspec-kit/lib/integration-check.mjs` | script code (`lib/integration-check.mjs`: declaration key, practice-pass reuse); no statement text; the statements are SW153 to SW155 and SW157 to SW160 |
| HK-seg1-40 | `.openspec-kit/lib/integration-check.mjs` | script code (`lib/integration-check.mjs`: declaration key, practice-pass reuse); no statement text; the statements are SW153 to SW155 and SW157 to SW160 |
| HK-seg1-41 | `.openspec-kit/lib/integration-check.mjs` | script code (`lib/integration-check.mjs`: declaration key, practice-pass reuse); no statement text; the statements are SW153 to SW155 and SW157 to SW160 |
| HK-seg1-42 | `.openspec-kit/lib/integration-check.mjs` | script code (`lib/integration-check.mjs`: declaration key, practice-pass reuse); no statement text; the statements are SW153 to SW155 and SW157 to SW160 |
| HK-seg1-43 | `.openspec-kit/lib/integration-check.mjs` | script code (`lib/integration-check.mjs`: declaration key, practice-pass reuse); no statement text; the statements are SW153 to SW155 and SW157 to SW160 |
| HK-seg1-44 | `.openspec-kit/lib/session-handoff/index.mjs` | script code (`lib/session-handoff/index.mjs`: the `review-poll` operation); no statement text; no routing row cites the file |
| HK-seg1-45 | `.openspec-kit/lib/session-handoff/index.mjs` | script code (`lib/session-handoff/index.mjs`: the `review-poll` operation); no statement text; no routing row cites the file |
| HK-seg1-46 | `.openspec-kit/lib/session-handoff/index.mjs` | script code (`lib/session-handoff/index.mjs`: the `review-poll` operation); no statement text; no routing row cites the file |
| HK-seg1-47 | `.openspec-kit/lib/session-handoff/review.mjs` | script code (`lib/session-handoff/review.mjs`: saved review state and polling); no statement text; no routing row cites the file |
| HK-seg1-48 | `.openspec-kit/lib/session-handoff/review.mjs` | script code (`lib/session-handoff/review.mjs`: saved review state and polling); no statement text; no routing row cites the file |
| HK-seg1-49 | `.openspec-kit/lib/session-handoff/review.mjs` | script code (`lib/session-handoff/review.mjs`: saved review state and polling); no statement text; no routing row cites the file |
| HK-seg1-50 | `.openspec-kit/lib/session-handoff/review.mjs` | script code (`lib/session-handoff/review.mjs`: saved review state and polling); no statement text; no routing row cites the file |
| HK-seg1-51 | `.openspec-kit/lib/session-handoff/review.mjs` | script code (`lib/session-handoff/review.mjs`: saved review state and polling); no statement text; no routing row cites the file |
| HK-seg1-52 | `.openspec-kit/lib/session-handoff/review.mjs` | script code (`lib/session-handoff/review.mjs`: saved review state and polling); no statement text; no routing row cites the file |
| HK-seg1-53 | `.openspec-kit/lib/session-handoff/review.mjs` | script code (`lib/session-handoff/review.mjs`: saved review state and polling); no statement text; no routing row cites the file |
| HK-seg1-54 | `.openspec-kit/lib/session-handoff/review.mjs` | script code (`lib/session-handoff/review.mjs`: saved review state and polling); no statement text; no routing row cites the file |
| HK-seg1-55 | `.openspec-kit/lib/session-handoff/review.mjs` | script code (`lib/session-handoff/review.mjs`: saved review state and polling); no statement text; no routing row cites the file |
| HK-seg1-56 | `.openspec-kit/lib/session-handoff/review.mjs` | script code (`lib/session-handoff/review.mjs`: saved review state and polling); no statement text; no routing row cites the file |
| HK-seg1-57 | `.openspec-kit/lib/session-handoff/review.mjs` | script code (`lib/session-handoff/review.mjs`: saved review state and polling); no statement text; no routing row cites the file |
| HK-seg1-58 | `.openspec-kit/lib/session-handoff/review.mjs` | script code (`lib/session-handoff/review.mjs`: saved review state and polling); no statement text; no routing row cites the file |
| HK-seg1-59 | `.openspec-kit/lib/session-handoff/review.mjs` | script code (`lib/session-handoff/review.mjs`: saved review state and polling); no statement text; no routing row cites the file |
| HK-seg1-60 | `.openspec-kit/lib/session-handoff/review.mjs` | script code (`lib/session-handoff/review.mjs`: saved review state and polling); no statement text; no routing row cites the file |
| HK-seg1-61 | `.openspec-kit/lib/session-handoff/review.mjs` | script code (`lib/session-handoff/review.mjs`: saved review state and polling); no statement text; no routing row cites the file |
| HK-seg1-62 | `.openspec-kit/lib/session-handoff/review.mjs` | script code (`lib/session-handoff/review.mjs`: saved review state and polling); no statement text; no routing row cites the file |
| HK-seg1-73 | `openspec/specs/change-completion/spec.md` | same change as HK-complete-5, carried there: scenario lines only: edits “Check passes on the integrated tree”; adds “Practice pass reused”; the ledger reads the requirement statement of “Completion checks the exact tree integration will produce”, which this hunk leaves unchanged |
| HK-seg1-75 | `openspec/specs/change-completion/spec.md` | same change as HK-complete-7, carried there: scenario lines only: edits “Change weakens the declaration”; the ledger reads the requirement statement of “Completion runs every distinct declaration”, which this hunk leaves unchanged |
| HK-seg1-77 | `openspec/specs/change-completion/spec.md` | same change as HK-complete-9, carried there: scenario lines only: edits “Check passes on the merged tree”; the ledger reads the requirement statement of “The declared check runs on the prospective merged tree before the real archive”, which this hunk leaves unchanged |
| HK-seg1-80 | `openspec/specs/governed-review/spec.md` | same change as HK-frame-66, HK-frame-68, HK-review-35, HK-review-37, carried there: scenario lines only: edits “Overall deadline expires”; the ledger reads the requirement statement of “Isolated Stage 1 retains one bounded owner-selected profile without web”, which this hunk leaves unchanged |
| HK-seg1-82 | `openspec/specs/governed-review/spec.md` | same change as HK-frame-68, HK-review-37, carried there: scenario lines only: edits “Overall deadline expires”; adds “Reviewer stalls”; the ledger reads the requirement statement of “Isolation failures admit no partial result and selection grants no authority”, which this hunk leaves unchanged |
| HK-seg1-84 | `openspec/specs/governed-review/spec.md` | same change as HK-frame-70, HK-review-39, carried there: scenario lines only: edits “Uncertain review start is reconciled”; the ledger reads the requirement statement of “Review launches share the lifecycle launch safeguards”, which this hunk leaves unchanged |
| HK-seg1-88 | `openspec/specs/project-integration-check/spec.md` | scenario lines only: edits “Valid declaration”; the requirement statement of “A project declares at most one pre-integration check” is SW157 |
| HK-seg1-89 | `openspec/specs/project-integration-check/spec.md` | scenario lines only: adds “Project opts out of reuse”; the requirement statement is SW157 |
| HK-seg1-91 | `openspec/specs/project-integration-check/spec.md` | scenario lines only: adds “Non-boolean opt-out”; the requirement statement of “An invalid declaration fails loudly” is SW158 |
| HK-seg1-93 | `openspec/specs/project-integration-check/spec.md` | scenario lines only: adds “Reused record” and “Reuse not applied”; the requirement statement of “The helper reports one result record” is SW159 |
| HK-seg2-1 | `.openspec-kit/lib/session-handoff/paseo.mjs` | script code (`lib/session-handoff/paseo.mjs`: planner registration and delivery for a work identity); no statement text; sessions SD8 (`W/conversion/sessions/rows.md:55`) cites `paseo.mjs` as a whole file; its statement is workspace-record choice at launch; no routing row cites the file |
| HK-seg2-2 | `.openspec-kit/lib/session-handoff/paseo.mjs` | script code (`lib/session-handoff/paseo.mjs`: planner registration and delivery for a work identity); no statement text; sessions SD8 (`W/conversion/sessions/rows.md:55`) cites `paseo.mjs` as a whole file; its statement is workspace-record choice at launch; no routing row cites the file |
| HK-seg2-3 | `.openspec-kit/lib/session-handoff/paseo.mjs` | script code (`lib/session-handoff/paseo.mjs`: planner registration and delivery for a work identity); no statement text; sessions SD8 (`W/conversion/sessions/rows.md:55`) cites `paseo.mjs` as a whole file; its statement is workspace-record choice at launch; no routing row cites the file |
| HK-seg2-4 | `.openspec-kit/lib/session-handoff/paseo.mjs` | script code (`lib/session-handoff/paseo.mjs`: planner registration and delivery for a work identity); no statement text; sessions SD8 (`W/conversion/sessions/rows.md:55`) cites `paseo.mjs` as a whole file; its statement is workspace-record choice at launch; no routing row cites the file |
| HK-seg2-5 | `.openspec-kit/lib/session-handoff/paseo.mjs` | script code (`lib/session-handoff/paseo.mjs`: planner registration and delivery for a work identity); no statement text; sessions SD8 (`W/conversion/sessions/rows.md:55`) cites `paseo.mjs` as a whole file; its statement is workspace-record choice at launch; no routing row cites the file |
| HK-seg2-6 | `.openspec-kit/lib/session-handoff/paseo.mjs` | script code (`lib/session-handoff/paseo.mjs`: planner registration and delivery for a work identity); no statement text; sessions SD8 (`W/conversion/sessions/rows.md:55`) cites `paseo.mjs` as a whole file; its statement is workspace-record choice at launch; no routing row cites the file |
| HK-seg2-7 | `.openspec-kit/lib/session-handoff/paseo.mjs` | script code (`lib/session-handoff/paseo.mjs`: planner registration and delivery for a work identity); no statement text; sessions SD8 (`W/conversion/sessions/rows.md:55`) cites `paseo.mjs` as a whole file; its statement is workspace-record choice at launch; no routing row cites the file |
| HK-seg2-8 | `.openspec-kit/lib/session-handoff/paseo.mjs` | script code (`lib/session-handoff/paseo.mjs`: planner registration and delivery for a work identity); no statement text; sessions SD8 (`W/conversion/sessions/rows.md:55`) cites `paseo.mjs` as a whole file; its statement is workspace-record choice at launch; no routing row cites the file |
| HK-seg2-9 | `.openspec-kit/lib/session-handoff/paseo.mjs` | script code (`lib/session-handoff/paseo.mjs`: planner registration and delivery for a work identity); no statement text; sessions SD8 (`W/conversion/sessions/rows.md:55`) cites `paseo.mjs` as a whole file; its statement is workspace-record choice at launch; no routing row cites the file |
| HK-seg2-10 | `.openspec-kit/lib/session-handoff/paseo.mjs` | script code (`lib/session-handoff/paseo.mjs`: planner registration and delivery for a work identity); no statement text; sessions SD8 (`W/conversion/sessions/rows.md:55`) cites `paseo.mjs` as a whole file; its statement is workspace-record choice at launch; no routing row cites the file |
| HK-seg2-11 | `.openspec-kit/lib/session-handoff/paseo.mjs` | script code (`lib/session-handoff/paseo.mjs`: planner registration and delivery for a work identity); no statement text; sessions SD8 (`W/conversion/sessions/rows.md:55`) cites `paseo.mjs` as a whole file; its statement is workspace-record choice at launch; no routing row cites the file |
| HK-seg2-12 | `.openspec-kit/lib/session-handoff/paseo.mjs` | script code (`lib/session-handoff/paseo.mjs`: planner registration and delivery for a work identity); no statement text; sessions SD8 (`W/conversion/sessions/rows.md:55`) cites `paseo.mjs` as a whole file; its statement is workspace-record choice at launch; no routing row cites the file |
| HK-seg2-13 | `.openspec-kit/lib/session-handoff/paseo.mjs` | script code (`lib/session-handoff/paseo.mjs`: planner registration and delivery for a work identity); no statement text; sessions SD8 (`W/conversion/sessions/rows.md:55`) cites `paseo.mjs` as a whole file; its statement is workspace-record choice at launch; no routing row cites the file |
| HK-seg3-18 | `openspec/specs/change-execution/spec.md` | same change as HK-execute-37, carried there: scenario lines only: edits “Correction is checkpointed”; the ledger reads the requirement statement of “Execution corrects an archived unintegrated change after a failed pre-integration check”, which this hunk leaves unchanged |
| HK-seg3-20 | `openspec/specs/change-execution/spec.md` | same change as HK-execute-39, carried there: scenario lines only: edits “Active change returns from Complete”; adds “Record names no failing part”; the ledger reads the requirement statement of “A pre-archive failure returns an active change to Execute”, which this hunk leaves unchanged |
| HK-seg3-24 | `openspec/specs/change-review/spec.md` | same change as HK-review-33, carried there: scenario lines only: edits “Correction touches only implementation”; the ledger reads the requirement statement of “Review checks a correction to an archived change”, which this hunk leaves unchanged |
| HK-seg3-25 | `openspec/specs/change-review/spec.md` | same change as HK-review-34, carried there: scenario lines only: edits “Tree match”; the ledger reads the requirement statement of “Review checks a correction to an archived change”, which this hunk leaves unchanged |
