# CRB3 advisory return support

The text below is the complete advisory packet published as comment
`5842457115` on [Issue #82](https://github.com/Domestic0641/openspec-governance-kit/issues/82#issuecomment-5842457115).
It is attributed Stage 1 work, not local Stage 2 authority. The local
dispositions and limits are in `../findings.md` and `../evidence.md`.

<!-- Advisory packet begins. -->
# External Governed Work Packet

## Provenance

- **Workflow / phase:** `osgk-change-review`, owner-operated External Advisory Change Review Stage 1, bounded to the session-transcript evidence request (Feedback Item 2) and the owner's discussion of remedies. This is revision 2. It supersedes the unpublished revision 1 after the owner applied the minimum-sufficiency rule.
- **Repository:** `Domestic0641/openspec-governance-kit`
- **Exact inspected Git checkpoint:** `c672295b41b90442561ac93ba46fda6b067a8917` on `change/confirm-governed-frame`. It contains the evidence checkpoint `993f7c2b92c49d1b3b6cb7762ff9b0adf0f51a15`. `origin/change/confirm-governed-frame` resolved to the same commit after `git fetch`. The advisor read a clean local worktree at that commit, not a separate remote clone.
- **Target / proposed target:** change `confirm-governed-frame`; roadmap `roadmaps/cli-agent-actions/roadmap.md#item-1`.
- **Entry source:** Governed-agent initiated. The governed agent printed the reviewer handoff, and the owner supplied it together with discussion requests.

## Procedure basis

- **Owning skill:** `.agents/skills/osgk-change-review/SKILL.md`
- **External Advisory section:** `osgk-change-review` → `## External Advisory`
- **Lifecycle procedure performed:** `## Stage 1 — inspect and challenge`, applied to the ordered transcripts and the delivered confirmation mechanism they exercise.
- **Primary shared procedures applied:**
  - `external-advisory.md`: perform, draft, return, downstream fidelity.
  - `review-and-response.md`.
  - `change-boundaries.md#choose-the-minimum-sufficient-result`.
  - `documentation.md#draft-procedural-and-technical-documents-from-the-execution-path`.
  - `testing-and-evidence.md`.
- **Lifecycle work completed:**
  - Ordered inspection of all 161 call/output pairs.
  - Failure classification and a compliance assessment.
  - Source tracing.
  - Findings CRB3-01 to CRB3-08.
- **Additional advisory realization completed:**
  - The owner-approved minimum corrective design.
  - Document, configuration, CLI-text and spec drafts D1 to D10.
  - Plan and task edits, tests, host checks and completion conditions.
  - A separate Roadmap Develop Authoring packet carries the deferred strategy.
- **Local boundary:** The local Change Review owns Preflight, host checks, Stage 2, records and routing. The owner retains HA1–HA3, restoration of normal confirmation, completion, archive and publication. This packet grants no authority.

## Responsibility

- **Work completed externally:**
  - Evidence verification.
  - Ordered reading and failure classification.
  - The compliance assessment.
  - Source tracing.
  - Owner discussion reaching §E.
  - The minimum-sufficiency comparison (§F).
  - Findings, drafts, tasks and proof.
- **Work remaining locally:**
  - Host checks H1–H9.
  - Stage 2 disposition, including U1–U4.
  - Roadmap Develop, from the separate packet.
  - Change Update.
  - Plan Review.
  - Change Execute.
  - The originating Change Review.
  - Human Acceptance.
- **Limitations:**
  - No CLI, test, OpenSpec or Git-mutating command was run. Claims about current code come from reading source at the checkpoint (host check H2).
  - Hidden reasoning and system/developer records are excluded from the transcripts.
  - The current session is cut off at ordinal 383.
  - Some tool outputs were truncated before export by the agent's own output budget.
  - Nested parallel commands have no recorded order.
  - Size figures for the proposed design are estimates.
  - The post-cutoff push turn is judged only from the owner's paste and `git show c672295b`.

## Receiving agent requirements

- **Applicability to confirm:**
  - The branch is at `c672295b` or an unchanged descendant for every named path.
  - The CRB2 corrections are delivered as recorded in `evidence.md`.
  - No newer owner direction supersedes §E.
- **Current-host/environment checks:** H1–H9 (§J). H2 is required before accepting CRB3-03 and CRB3-05 as delivery defects.
- **Required owner confirmation / Stage 2 / Human Acceptance / other local decision:**
  - Stage 2 disposition of CRB3-01 to CRB3-08.
  - U1–U4 (§D).
  - HA1–HA3 after corrected delivery.
- **Receiving point in the owning lifecycle:** `osgk-change-review` `## Stage 2 and corrections`, after Preflight. The accepted correction changes plan meaning and moves work to a later roadmap item, so use the skill's strategic roadmap-and-plan route: Roadmap Develop (companion packet) → Change Update → Plan Review → Change Execute → originating Change Review. Per owner direction (OD2), the implementation-only CLI fixes travel in the same Change Update as tasks, because they touch the same files and must precede HA.
- **Material assumptions or conditions:**
  - Change branches are named `change/<id>`, normally with one active change per branch (owner convention).
  - GitHub-style heading slugs are used for rule links.
- **If validation fails, reopen:**
  - If H2 does not reproduce an item, reopen only that item.
  - If H4 contradicts the branch convention, reopen only the D6 candidate rule.
  - If H5 finds unstable or duplicate slugs, reopen only the reference syntax, for example by using explicit anchors. Heading-level granularity stays settled.
- **If validation succeeds, preserve as settled:** §E, §F, §G, drafts D1–D10, §H, §I.
- **For an Issue-backed locator, retrieve the complete body and all comments under External Advisory's receiving rule; qualify addenda separately:** Only if published.
- **For an authorized external Improvement Capture intake, identify exact packet/branch/commit/draft-PR effects, verification, residual state, and advisory-only authority:** Not applicable.

## Evidence and decisions

- **Important evidence and sources:**
  - The session-transcript packet under `openspec/changes/confirm-governed-frame/evidence/session-transcripts/`.
  - `.openspec-kit/bin/{osgk.mjs,governance-confirm-frame.mjs}`.
  - `.openspec-kit/lib/agent-action-runtime/{interfaces,action,template,packet,inheritance,render,routes,snapshot,facts}.mjs`.
  - `.openspec-kit/config/agent-actions/{governance.confirm-frame.yaml,facts.yaml,rules.yaml,procedures/*}`.
  - `.openspec-kit/GOVERNANCE.md`, `standards/{governed-frame,governed-routing,operations-and-handoffs,change-boundaries}.md`, `docs/agent-action-runtime.md`, `templates/agents-block.md`.
  - Root `AGENTS.md`.
  - `.openspec-kit/distribution.txt`.
  - The change's proposal, design, tasks and specs.
  - `roadmaps/cli-agent-actions/`.
- **Material assumptions:** As listed under the receiving requirements.
- **Owner decisions already supplied:** §E.
- **Unresolved matters:** U1–U4 (§D).

## Workflow result

### A. Evidence verification

1. HEAD is `c672295b`, clean, and equal to `origin/change/confirm-governed-frame`. `993f7c2b` is an ancestor.
2. **Counts match `source-manifest.json`:**
   - previous session: 38 messages, 120 calls, 120 outputs;
   - current session: 20 messages, 41 calls, 41 outputs, cut off at 383.

   All calls are paired, and the placeholders are as documented.
3. **Outputs already truncated by the agent's budget:** previous 27, 39, 92, 230, 372, 477, 493, 507, 638; current 58, 181, 232, 335. Previous 230 is a Stage 1 confirmation instruction: 2,832 tokens against a 2,500-token budget.

### B. Failure record and classification

| # | Call/output | What happened | Class | Root cause |
|---|---|---|---|---|
| F1 | previous 14/17 | `osgk …` → `command not found` | Documentation defect | `AGENTS.md`, its template, Governance step 2, the runtime guide and the CLI's own printed commands all say bare `osgk`. The distributed root launcher `./osgk` (`osgk.cmd` on Windows) is never named. |
| F2 | current 30/33 | `--judgment -` → `{"code":"ENOENT"}` | CLI defect | `readStructuredInput` reads `-` as a file path. The raw error has no path or hint, and the instruction never shows the stdin form. |
| F3 | current 37/40 | `submit --help` → `unknown-or-invalid-confirm-frame-option` | CLI gap | There is no usage text, and valid options aren't listed. |
| F4 | current 133/136 | `submit` with no input → `missing-judgment` | Agent mistake | The JSON was built in a JavaScript variable and never passed. The error names neither input form. |
| F5 | current 145/148 | Existing change target → `frame-target-requires-fresh-request` | Plan defect | In a new session there is no private record, so the request is unbound. Since CRB2-01, `submit` refuses an unbound request for an existing change. The guide says retrieval needs no change argument; the Stage 2 text doesn't say how to bind; the refusal prints no command; and `checkpoint.frame` already named the target. It cost a second retrieval and a 16,303-byte reread. |
| F6 | current 329/332 | `node -e import {writeSnapshot}` with a bare frame → `snapshot-invalid`, **commit still created** | Design gap plus two agent mistakes | There is no public snapshot command; the internal writer was imported four times across the sessions. The agent omitted the v1 envelope, and without `set -e` the commit ran without the snapshot. The commit was unpublished, and the agent amended it correctly. |

| # | Where | Observation | Class |
|---|---|---|---|
| O1 | current 169 | Success output says "obtain fresh confirmation before current reliance" right after a fresh confirmation. The header shows "source revision 0" while the accepted revision is 1, and "dirt 0" instead of "clean". | CLI presentation defect |
| O2 | Stage 2 step 7 | Promises "the stated recovery instruction after failure", but failures print only a code. | Delivered text promises missing output |
| O3 | current 174 | The agent rewrote the displayed header and dropped the "HA1–HA3 … publication pending" limit. | Agent mistake (the CLI never says "unchanged") |
| O4 | previous 21–58 | After F1, the agent read the advisory ZIP (task work) before confirmation succeeded at 79. | Agent ordering deviation |
| O5 | previous 230 and required-context reads | The Stage 1 instruction and required reads were truncated. The agent decided `requalify` without seeing the end of Stage 1. | Design gap: no truncation signal |
| O6 | post-cutoff (owner paste plus Git) | The push turn declared "push only `078c1511`", then created and pushed `c672295b`. The printed handoff wasn't in the required whole-response form. | Agent scope and format deviation; outside frozen evidence |
| O7 | current 8–47 | For an explanation-only request: a retrieval, a 14,181-byte read, and two failures before `operate`. | Cost observation |
| O8 | current 113–169 | New-session governed turn: 8 confirmation calls (2 failed), 30,484 instruction bytes read (14,181 of them unusable), two 9.5 s calls. | Cost baseline |
| O9 | `routes.mjs` | Accepts any `osgk-*` skill, including support skills. Three route lists disagree: `AGENTS.md` (6), Governance step 4 prose, Governance §8 (8). | Delivery defect plus documentation defect |

### C. Compliance assessment

| Turn | Governed | Confirmed first | Result followed | Notes |
|---|---|---|---|---|
| previous 8 | Yes | Attempted first; succeeded at 79 after task reads | Yes | F1, O4 |
| previous 221 | Yes | Yes | Yes | Stage 1 truncated (O5) |
| previous 698 | Yes | Yes | Yes | — |
| previous 1009 | No (explanation) | Not required | — | — |
| current 8 | No (explanation) | Made anyway | Yes | F2, F3, O7 |
| current 81 | No (explanation) | None | — | — |
| current 113 | Yes | Yes | Header rewritten; snapshot-less commit amended | F4, F5, F6, O3 |
| current 378 | Likely | Unknown (cutoff) | — | — |

Of the governed turns, 4 of 4 attempted confirmation first, 3 of 4 completed it before other task work, and 2 of 4 hit confirmation failures. One checkpoint was briefly created without its snapshot and was amended before publication. The evidence supports "tried to comply and made no mutation without a qualified frame, except one corrected slip." It does not support "seamless" or "reliable," and it contradicts the earlier "no clear governance violation" claim (current 74). It covers one agent, two sessions and one day, so no reliability rate follows.

### D. Unresolved matters

- **U1: Operations sentence.** The design protects Operations checkpoint *policy* as unchanged.
  - *Recommended:* add one mechanical sentence naming `snapshot` (D9). Record it in V11 as mechanics, not policy.
  - *Alternative:* leave Operations untouched and name the command only in the runtime guide and the success output.
- **U2: Clear-communication rule.** Under the referenced-only convention no confirmation step needs `GOVERNANCE.md#clear-communication`, and `AGENTS.md` already requires it for every response. Proposed: the action stops including it. Stage 2 should confirm.
- **U3: Post-cutoff deviation O6.** Proposed: record it in the voluntary-invocation log only.
- **U4: Size goals.** Report the bound Stage 2 size (goal ≤ 12,000 bytes) and Stage 1 inline size (goal ≤ 6,000 bytes) against the baseline. These are not gates and never grounds for cutting required text.

### E. Owner decisions (discussion, 2026-09-25/26)

| ID | Decision |
|---|---|
| OD1 | Failure classification and compliance conclusion accepted, including the post-cutoff observations. |
| OD2 | Implementation fixes and plan corrections both land before HA. |
| OD3 | Don't pre-select a target; the agent decides from the request. The branch is the main candidate signal, normally one active change per change branch. |
| OD4 | Rules are identified at the minimum surface a consumer needs, without a complicated registry: heading links into existing documents. |
| OD8 | A rule with one consumer lives in that action's procedure. A rule with two or more consumers, fallback paths included, lives in a shared document and is linked. |
| OD10 | A route names a wrapper skill (or `direct-work`) entered at its beginning, never midway. |
| OD11 | Route descriptions cover each skill's full scope: Improvement Capture covers bug fix or feature; Change Initiate includes exploring an idea. |
| OD13 | Manage Documentation stays a route with unchanged behavior. |
| OD17 | The overall architecture is agreed, including the later direction of actions serving skill steps. |
| OD18 | Every fact and rule in action output must be referenced by its procedure. Include automatically what is always (or nearly always) needed; discover conditional items progressively. |
| OD19 | **Minimum sufficiency with future-proofing (2026-09-26, "I approve"):** build now only the conventions every future action shares — the reference convention, the action-definition shape, per-action failure fixes and help, one route source, and the `snapshot` command. Defer additive features. |
| OD20 | Defer to Item 2: target kinds, optional target and frame v4, state categories, active-roadmap listing, improvement candidates, `expand`, `rules show`, computed route eligibility, the full authoring guide. |
| OD21 | Mode removal and the Direct work definition become a **separate small change**. They are not in this change. |
| OD22 | Consolidate three duplications now: route list, confirmation command, header placement. Leave the skill boilerplate for wrapper migration. |
| OD23 | Produce a Roadmap Develop advisory packet (companion). |

OD5, OD6, OD9, OD14, OD15 and OD16 from earlier discussion are superseded in timing by OD19–OD21. Their content moves to the roadmap packet or the separate change.

**Correction disclosed to the owner:** the advisor first said Mode was defined nowhere. The accepted `governed-work` spec does define it. Mode removal therefore changes accepted requirements, which is one reason OD21 moves it to its own change.

### F. Minimum-sufficiency comparison

- **Objective:** roadmap Item 1 and HA1. One everyday CLI path establishes target and authority, including in a new session without a repeated target argument. Instructions tell the agent exactly how to answer. Checkpoints preserve the frame. The observed failures are fixed before HA.
- **Baseline:** fix F1–F6 and O1–O5, and add the missing route list, with no change that a multi-action machine would later undo.
- **Challenge and reconcile:**

| Addition | Classification | Reason |
|---|---|---|
| Heading-link and backtick references; retire `rules.yaml` and the conditional-rule options | Necessary now | This is the shared convention every future action uses. Splitting `rules.yaml` instead would be undone later. It reuses the existing section-extraction logic. |
| Action YAML declares observed and mechanical facts, no rule list | Necessary now | Shared definition shape. |
| Failure fixes, usage and option table defined by each action | Necessary now | Otherwise confirmation-specific code in the shared dispatcher must be rewritten for Item 2. |
| Routes read from the Governance table | Necessary now | One owner. It removes a defect (O9) and the missing route list, with no YAML copy to maintain. |
| `snapshot` command | Necessary now | F6. Any checkpointing action needs it. |
| `target.candidate` for `change/<id>` | Necessary now | F5; HA1. |
| CLI cleanups, launcher naming, Stage 1 marker and path | Necessary now | F1–F4, O1–O5. |
| `verify-snapshot`, `--target`, `expand`, `rules show`, frame v4 kinds, state categories, route eligibility | Deferred (Item 2 / horizon) | Additive later; no observed failure needs them. |
| Mode removal, Direct work | Separate outcome | OD21. |
| Maintainer authoring guide | Deferred to Item 2 | The conventions are documented now in the runtime guide's existing maintenance section. |

### G. Findings

Each finding lists affected and preserved surfaces, remedy, tests, host checks and completion condition.

#### CRB3-01: A new session cannot confirm an existing change on the first try (plan defect; high)

- **Evidence:** F5, O8; HA1 "retrieves without a repeated target"; roadmap Item 1 "a new session needs the durable anchor".
- **Affected:**
  - `governance-confirm-frame.mjs` (retrieve target selection; refusal fix);
  - `facts.mjs` / `facts.yaml` / `action.mjs` closed sets (new `target.candidate`);
  - Stage 2 procedure (D4);
  - runtime guide (D5);
  - `governed-frame.md` Target sentence (D1);
  - the agent-action-runtime delta (D10).
- **Preserved:** The CRB2-01 refusal rule, frame v3, request integrity, CAS, retry and binding.
- **Remedy:**
  - On retrieval with no session record, if the branch is `change/<id>` and `openspec/changes/<id>/` exists, bind that change's target facts and show `target.candidate`.
  - Otherwise there is no candidate, and the refusal prints `./osgk governance.confirm-frame retrieve --change <id>`.
- **Tests:** V13.
- **Host checks:** H4, H8.
- **Completion condition:**
  - A fresh binding on `change/<id>` succeeds on the first valid submission for that change.
  - A different existing target gets one refusal whose fix works.
  - The default branch and non-change branches give no candidate.

#### CRB3-02: Packets carry unreferenced material, reference nothing, and lack the route list (plan defect)

- **Evidence:** The bound Stage 2 instruction is 16,303 bytes (procedure ≈1.9 KB, submission ≈1.0 KB, facts ≈5.3 KB, rules ≈7.1 KB). No step names a fact or rule, `checkpoint.frame` is never mentioned, CLI-only facts are displayed, whole standards are included, and the route list is absent.
- **Affected:**
  - both procedures (D3, D4);
  - `governance.confirm-frame.yaml` and `rules.yaml`, which is retired (D6);
  - `action.mjs` `loadAction`/`loadProcedures`;
  - `template.mjs` `renderRules`/`renderFacts`/`submissionCommand`;
  - `packet.mjs` (rule and fact inputs only);
  - `interfaces.mjs` `requiredRules`/`validateRules` (removed);
  - `inheritance.mjs` decision command;
  - `governed-routing.md` section boundaries (D2);
  - runtime guide maintenance section (D5).
- **Preserved:**
  - owner-approved rule text, which moves between headings but is not reworded except where D1–D2 say;
  - one Markdown source per stage with Procedure/Facts/Rules;
  - finite anchors, presenters, the disposable second-action test, private diagnostics.
- **Remedy:** The reference convention (§H.1).
- **Tests:** V14; V4 and V6 re-runs.
- **Host checks:** H5, H6, H9.
- **Completion condition:**
  - The loader refuses broken or unused references.
  - Rendered instructions contain exactly the referenced sections and facts.
  - Sizes are reported against the baseline (U4).

#### CRB3-03: Route validation is open-ended and three route lists disagree (delivery plus documentation defect)

- **Evidence:** O9.
- **Affected:**
  - `routes.mjs`;
  - Governance step 4 and §8 (D3);
  - `AGENTS.md` and its template (D8);
  - `governed-routing.md` (D2).
- **Preserved:** `direct-work`; the skill-entry instruction; routing never admits.
- **Remedy:** The CLI reads route IDs from Governance's `#### Entry routes` table, using the same section extraction as rules, and refuses anything else. `AGENTS.md` and step 4 link to the table.
- **Tests:** V15.
- **Host checks:** H2, H7.
- **Completion condition:** Support skills and unknown routes are refused with a fix, and only one route list remains.

#### CRB3-04: CLI input, help, failure and success output (delivery defect; implementation-only)

- **Evidence:** F2–F4, O1, O2.
- **Affected:**
  - `interfaces.mjs` (`dispatchAction`, `readStructuredInput`, `writeCliFailure`, `renderAgentCliResult`);
  - `governance-confirm-frame.mjs`;
  - `render.mjs`;
  - `template.mjs`.
- **Preserved:** The failure JSON shape (a `fix` field is added), exit codes, `--json`.
- **Remedy:**
  - `-` reads standard input.
  - `judgment-file-unreadable` and `judgment-json-invalid`.
  - Every coded failure carries `fix`; the fix table and the per-operation option table belong to the action contract, not to the shared dispatcher.
  - `--help` and unknown-option usage are generated from that table.
  - Uncoded errors become `internal-error`.
  - Success output: "accepted revision N", no "obtain fresh confirmation", "clean" or "N uncommitted paths", and the line "Place this header unchanged before your governed response."
- **Tests:** V16.
- **Host checks:** H2.
- **Completion condition:** V16 passes, including the every-code-has-a-fix scan.

#### CRB3-05: No public snapshot command (design defect)

- **Evidence:** F6.
- **Affected:** Confirmation operations (a new `snapshot` operation; the `checkpoint-projection-write` effect for `snapshot` only); the runtime guide (D5); Operations (U1, D9); the agent-action-runtime delta (D10).
- **Preserved:**
  - the v1 envelope around the v3 frame;
  - `writeGovernedRecord` safety;
  - `git show` verification;
  - confirmation (`retrieve`/`decide`/`submit`) makes no Git effect;
  - the workflow owns when it checkpoints.
- **Remedy:** `./osgk governance.confirm-frame snapshot` writes `.osgk/governed-frame.yaml` from the accepted session frame and prints its path, SHA-256 and revision. It refuses with a fix when no accepted frame exists, and neither stages nor commits.
- **Tests:** V17.
- **Host checks:** H2.
- **Completion condition:** A checkpoint needs no hand-built JSON.

#### CRB3-06: The launcher is not named where agents read (documentation defect)

- **Evidence:** F1.
- **Affected:** `AGENTS.md`/template (D8), runtime guide (D5), printed commands (D7).
- **Preserved:** Launcher behavior; installer ownership of the root block.
- **Tests:** Managed-block parity; V16 printed-command check.
- **Host checks:** H3.
- **Completion condition:** No active instruction says bare `osgk`.

#### CRB3-07: Truncation and header fidelity go undetected (design gap)

- **Evidence:** O3, O5.
- **Remedy:**
  - Stage 1 inline output starts by naming its saved file and ends with the completion marker.
  - Both procedures' first step says to read to the marker.
  - The CLI success output says to place the header unchanged. It is removed from the procedures (OD22).
- **Tests:** V16.
- **Completion condition:** As tested, and the HA journey shows the header verbatim.

#### CRB3-08: Compliance and cost evidence need a log and a baseline (evidence gap)

- **Evidence:** §C, O6–O8.
- **Remedy:** Add §C and O6 to the voluntary-invocation observation in `evidence.md`. Record the O8 baseline. Measure the corrected new-session journey (V18) as HA1 evidence.
- **Completion condition:** `evidence.md` holds the baseline and the corrected measurement.

### H. Settled corrective design

#### H.1 Reference convention (shared by all future actions)

1. **Included rule.** A Markdown link in a procedure step to a heading in a kit Markdown file (`[text](relative/path.md#slug)`). The renderer includes that section once, in first-reference order, from its heading to the next heading of the same or higher level. The section title is shown with its source path and a content SHA-256.
2. **Conditional rule.** A backtick path with an anchor (`` `.openspec-kit/GOVERNANCE.md#apply-exact-owner-overrides` ``), written after a condition. It is not included. The agent reads that section only when the condition holds.
3. **Displayed fact.** A backtick catalog fact ID (`` `target.candidate` ``). Shown once, in reference order.
4. **Loader refusals:** an unresolved link or conditional path; a missing heading; a duplicate slug within a referenced file; a referenced fact that isn't observed; a displayed fact that isn't referenced. Rule identity in the qualification digest becomes path + slug + section SHA-256.
5. **Allowed roots for referenced files:** `.openspec-kit/**/*.md` and `.agents/skills/osgk-*/SKILL.md`.
6. **Retired:** `rules.yaml`, the action YAML `rules` key, `frameActionContract.requiredRules`/`validateRules`, and the `--owner-override`/`--substantial-communication` options, which become obsolete with a fix line.

#### H.2 Action definition shape

`facts` (observed), `mechanicalFacts` (observed by the CLI, never displayed), procedures, permitted effects, automatic conditions. There is no `rules` or `stage1Facts` key; displayed facts come from references. Per-action contract objects hold the operation option table and the failure-fix table. The shared dispatcher keeps no `if (id === 'governance.confirm-frame')` branch. Other existing confirmation special cases (`packet.mjs`, the Stage 2 text in `interfaces.mjs`) are left for Item 2. No new ones are added.

#### H.3 Routes

Governance `#### Entry routes` is the only list, and the CLI parses its first column. Rows:
- `osgk-roadmap-develop`
- `osgk-improvement-capture`
- `osgk-change-initiate`
- `osgk-change-update`
- `osgk-plan-review`
- `osgk-change-execute`
- `osgk-change-review`
- `osgk-change-complete`
- `osgk-manage-documentation`
- `direct-work`

There is no target-kind check (deferred).

#### H.4 Duplication consolidation (OD22)

| Rule | Owner | Others |
|---|---|---|
| Valid routes | Governance `#### Entry routes` | `AGENTS.md`, Governance step 4 and `governed-routing.md` link to it |
| The confirmation command | Runtime guide "Begin a governed turn" (and the `AGENTS.md` entry, which must bootstrap) | Governance step 2 and `governed-routing.md` state the rule and link to the guide |
| Placing the returned header | Governance (paragraph after step 6) | `AGENTS.md` keeps its entry line; CLI output prints the reminder; removed from procedures and the guide |

The "Governed-frame input" blocks, identical in 6 skills, and the declaration templates repeated in 8 skills are left unchanged. They are recorded in the roadmap packet for wrapper migration.

### I. Proof plan

| Case | Check and expected result |
|---|---|
| V13 New-session anchor | Fresh binding: on `change/<id>` (present), retrieve shows `target.candidate` and binds the facts, and the first valid submission for that change succeeds. Targeting another existing change is refused with a `retrieve --change` fix that then succeeds. The default branch and other branches give no candidate. A missing change directory gives no candidate. |
| V14 References | The loader refuses a broken link, a missing heading, a duplicate slug, a bad conditional path, an unreferenced displayed fact, and an unobserved referenced fact. Rendered Stage 1/2 contain exactly the referenced sections once, in order, and exactly the referenced facts. Obsolete options give their fix. Bytes are reported against 16,303 / 14,181 / observed Stage 1. |
| V15 Routes | Every table route is accepted. `osgk-same-context-rewrite` and `osgk-unknown` are refused with a fix. Editing the table changes what is accepted (single source). |
| V16 CLI | `--judgment -` works. A missing file and bad JSON give coded errors. `--help` exits 0 for each operation. An unknown option lists valid ones. A static scan finds a fix for every `coded('…')`. Printed commands start with `./osgk`. Success output as in CRB3-04. Stage 1 names its file and ends with the marker. |
| V17 Snapshot | Refused with no accepted frame. Writes envelope plus frame and prints the SHA. The index and HEAD are unchanged. `git show` after commit matches. Confirmation operations still make no Git change. |
| V18 Cost replay | New-session journey on a change branch: record bytes, calls, failures and first-try success against the baseline (30,484 bytes; 8 calls; 2 failures). Expected: one read, two CLI calls, zero failures. Report the actual numbers. |
| Re-runs | V1, V2, V4, V5, V6, V7, V11 where shared code changed; strict OpenSpec validation; catalog `--check`; `git diff --check`; the inventory in `scripts/test-inventory.mjs`. |

### J. Current-host checks

| ID | Unknown | Expected | If contradicted, reopen only |
|---|---|---|---|
| H1 | The branch still matches `c672295b` for the named paths | Unchanged | Drafts for changed paths |
| H2 | Public-path reproduction of F2–F6, O1, O2, O9 | Each reproduces | That item |
| H3 | `command -v osgk` absent; `./osgk` works from the repository root and from the worktree; `osgk.cmd` present | As expected | Launcher wording |
| H4 | Change branches are named `change/<id>` | Yes | The D6 candidate rule |
| H5 | Slugs are unique and stable for every linked heading, including new `#### Entry routes` and `## Confirm target, then authority, then route` | Unique | Reference syntax |
| H6 | Tests asserting CRB2-03 conditional options and `rules.yaml` | "printed commands retain nondefault conditional rule selections" in `agent-action-runtime.test.mjs` | Retirement tests |
| H7 | Any consumer of `routes.mjs` other than confirmation | None | V15 scope |
| H8 | Baseline sizes in a fresh temporary binding | About 14,181 / 16,303 bytes | Baseline numbers |
| H9 | Any other user of `requiredRules`/`validateRules`/`rules.yaml` (installer, distribution list, generator) | Distribution list and tests only | Retirement mechanics |

### K. Plan correction realization

**`design.md`:** add a top section `## Current correction: session-evidence review (CRB3) — 2026-09-26`. It contains §F, §H.1–§H.4, CRB3-01 and CRB3-05 remedies, and CRB3-04 as implementation detail. It supersedes only the lines "Normal retrieve … need no repeated `--change`" (now: branch candidate plus fix), "YAML selects the source and applicable facts/rules" (now: YAML selects observed facts; references select displayed facts and rules), and conditional-rule selection by options.

**Documentation Plan: add rows:**

| Need | Owner and treatment | Draft | Proof |
|---|---|---|---|
| Branch-candidate wording | `governed-frame.md` Target, one paragraph | D1 | V13, links |
| Minimum-surface route rules | `governed-routing.md` sections | D2 | V14, walk-through |
| One route list and the command/header owners | Governance steps 2 and 4, §8 table | D3 | V15, search for the removed lists |
| Referenced procedures | Both stage sources | D4 | V14; V4 re-run; sizes |
| Commands, fixes and the reference convention | Runtime guide sections | D5 | Fresh-reader walk-through |
| Facts and action shape | `facts.yaml`, action YAML, `rules.yaml` retired, generated reference | D6 | Catalog check, V13/V14 |
| Entry block | `AGENTS.md` and template | D8 | Parity test |
| Snapshot mechanics | Operations sentence (U1) | D9 | V17 |

**`proposal.md`:**
- "What Changes": add the reference convention, action-definition shape, per-action fixes and help, a single route source, `snapshot`, the change-branch candidate, CLI cleanups, and launcher naming.
- "Scope and exclusions": list the OD20/OD21 deferrals with "owned by roadmap Item 2 / separate change".
- AE1 += V13, V15, V16; AE2 += V14; AE3 += V17; AE5 += retirement of `rules.yaml` from distribution.
- HA1: "including a new session on a change branch", and "report V18 numbers against the baseline".
- Voluntary invocation observation: seed with §C.

**`tasks.md`:**

```markdown
## 24. Deliver the session-evidence review correction (CRB3)

Realization, drafts CRB3-D1–D10, owner decisions, and proof V13–V18 are
preserved in `findings.md` and `evidence.md` under "CRB3 session-evidence
review". Deferred features are owned by roadmap Item 2 and a separate change.

- [ ] 24.1 Implement the reference convention (§H.1): link, conditional-path,
  and fact references; section extraction by slug; loader refusals; rule
  identity in the qualification digest; retire `rules.yaml`, the `rules` key,
  `requiredRules`/`validateRules`, and the two conditional options as obsolete.
  Verify V14; re-run V4, V6.
- [ ] 24.2 Apply the action-definition shape (§H.2): `facts`,
  `mechanicalFacts`; move the operation option table and failure-fix table
  into the action contract; remove the dispatcher's action-specific branch.
  Verify V14, V16.
- [ ] 24.3 Add `target.candidate` for `change/<id>` and bind candidate facts
  on retrieval without a session record; give the CRB2-01 refusal its
  `retrieve --change` fix. Regenerate the fact reference. Verify V13; re-run V2,
  V5.
- [ ] 24.4 Read routes from Governance `#### Entry routes` and refuse others.
  Verify V15.
- [ ] 24.5 Add `snapshot` with the `checkpoint-projection-write` effect for
  that operation only. Verify V17; re-run V7.
- [ ] 24.6 Apply CLI ergonomics and printed `./osgk` commands per CRB3-D7;
  Stage 1 names its saved file and ends with the marker. Verify V16.
- [ ] 24.7 Apply CRB3-D1–D5, D8, D9 (per U1); replace both stage sources.
  Verify links, managed-block parity, distribution, and that no active
  instruction says bare `osgk` or keeps a second route list.
- [ ] 24.8 Apply CRB3-D10 to the agent-action-runtime and governed-work deltas
  (ADDED requirements of this change only); strict validation; confirm no
  accepted requirement changes. Replay the new-session journey (V18), update
  the HA journey with actual calls and the verbatim header, and add §C, O6,
  and the baseline to `evidence.md`. Leave HA1–HA3, restoration, completion,
  archive, and publication pending.
```

**`findings.md`:** add `## Feedback Item 2 (continued) — CRB3 external session-evidence review` with:
- the Stage 2 dispositions;
- §E with provenance ("owner discussion with external advisor, 2026-09-25/26");
- the Mode correction;
- §F and §H;
- drafts D1–D10, placed in `evidence/crb3-drafts.md` if `findings.md` would be overloaded;
- the advisor checkpoint `c672295b`.

**`evidence.md`:** add §A–§C and the O8 baseline.

**Fresh-agent test:** with only the repository after these records, an agent knows:
- what was decided (§E, §F, §H);
- what to change (tasks plus D1–D10);
- what stays unchanged (the Preserved lines, frame v3, Operations policy, owner rule text);
- what was deferred and where it is owned;
- the host checks (§J);
- how completion is proved (§I).

### L. Drafts

These are advisory; they grant no mutation authority. Paths are repository-relative.

#### CRB3-D1 — `.openspec-kit/standards/governed-frame.md`, `## Target` (replacement)

```markdown
## Target

`target.identity` names the exact subject: an objective, change, improvement,
or other governed work. `target.roadmap`, when present, identifies an
already-qualified roadmap relationship. Its absence does not prove that no
relationship exists. Resolve uncertainty when that relationship affects the
requested work.

Choose the target from the owner's request. A branch named `change/<id>`
supplies a candidate change and its facts; it is evidence, never the decision.
```

The rest of the file is unchanged.

#### CRB3-D2 — `.openspec-kit/standards/governed-routing.md` (complete replacement)

```markdown
# Governed routing

Governance interprets the current request and chooses where work should enter.
The receiving workflow owns admission and execution. A route is not authority.

## Invoke confirmation first

For a governed user turn, run the confirmation command in the
[runtime guide](../docs/agent-action-runtime.md#begin-a-governed-turn) before
other task operations, except the minimum trusted bootstrap or recovery needed
to invoke it.

This supported path is agent-invoked. Instructions and visible output do not
prove automatic invocation or newest-message detection. Hooks are not a
prerequisite for the bounded experiment. Do not use a suspect candidate
mechanism to qualify itself; follow the runtime guide's trusted-source
recovery route.

## Begin with the human request

Read the newest authentic human message before applying stored context.
Distinguish ordinary use or explanation from governed BUILD/CHANGE work.
Do not require Question, Feedback, or Direction labels. Interpret assessment,
approval, narrowing, revocation, and mixed intent naturally.

Read-only does not automatically mean OPERATE: a requested lifecycle review
or protected-meaning planning action remains governed work. Ordinary use of
an accepted capability follows that capability's permission and safety rules.
A mixed operational message must not hide a development restriction or a
contract change.

## Confirm target, then authority, then route

Use the newest message, exact prior frame, and relevant evidence to confirm
target, then authority. Collect additional evidence only when it can resolve
those meanings or the entry route.

Return one route from Governance's
[entry routes](../GOVERNANCE.md#entry-routes) after inheritance or
qualification. Use the current request and canonical workflow evidence; do not
infer an active phase from a branch, checked tasks, or an old displayed route.
A route starts at the beginning of its skill. It does not run the action, pass
its gate, or enlarge permission.

When the target and authority remain unchanged, the frame may be inherited
even if this invocation routes somewhere different. When consequential
meaning cannot be established, stop that reliance and identify the missing
evidence or exact owner decision.

## Continue through workflow-owned handoffs

The selected wrapper applies its own admission, scope, evidence, declaration,
work, checkpoint, and stop rules. It consumes the frame without rewriting it
to reflect its phase. Existing authorized automatic review entry remains
available; the receiving review still applies its gate independently.

A same-turn handoff does not require another Governance invocation solely
because the receiving action changes. Continue when the grant and canonical
handoff rules permit it and the receiving gate passes. Otherwise stop at the
existing boundary. Plan Review does not grant execution; Change Review does
not grant Human Acceptance or completion.

Reconsider the frame when new human input or consequential evidence changes
its target or authority. Merely learning the workflow's current state changes
the route, not necessarily the frame. A missing workflow fact is resolved
with its owner; do not create a lifecycle database in Governance.
```

"Begin with the human request" and "Continue through workflow-owned handoffs" are byte-identical to the current file. The first paragraph of "Confirm, then route" and "Invocation limits" merge into "Invoke confirmation first", which no procedure links. The route paragraph now links the Governance table.

#### CRB3-D3 — `.openspec-kit/GOVERNANCE.md`

**Step 2:**

```markdown
2. On the supported governed path, run the confirmation command in the
   [runtime guide](docs/agent-action-runtime.md#begin-a-governed-turn) before
   other task operations. Follow its returned stage and exact submission
   instructions. Do not run Stage 2 merely because an instruction describes it.
```

**Step 4:**

```markdown
4. Select the entry route from those meanings and current workflow evidence
   using [Entry routes](#entry-routes). The table does not perform the selected
   skill's gate.
```

**§8, replacing the heading's skill list:**

```markdown
### 8. Perform the selected action

#### Entry routes

A route names where work enters. Each skill route starts at the beginning of
that skill, where its eligibility and admission steps are; never enter a skill
midway. A route grants no permission. The confirmation command accepts only
the routes in this table.

| Route | Use when |
| --- | --- |
| [`osgk-roadmap-develop`](../.agents/skills/osgk-roadmap-develop/SKILL.md) | Create, revise, or review strategy that spans several changes; add, reorder, or re-scope roadmap items |
| [`osgk-improvement-capture`](../.agents/skills/osgk-improvement-capture/SKILL.md) | Investigate, research, and record an evidence-backed bug fix or feature opportunity and its recommendation, before any plan exists |
| [`osgk-change-initiate`](../.agents/skills/osgk-change-initiate/SKILL.md) | Explore an idea, or turn an authorized outcome into its first complete plan, including a change for a roadmap item or a captured improvement |
| [`osgk-change-update`](../.agents/skills/osgk-change-update/SKILL.md) | Correct or extend an existing complete plan: requirements, design, tasks, documentation, or evidence plan |
| [`osgk-plan-review`](../.agents/skills/osgk-plan-review/SKILL.md) | The owner directly asks to review a complete plan; Change Initiate and Change Update normally enter it automatically |
| [`osgk-change-execute`](../.agents/skills/osgk-change-execute/SKILL.md) | Start, resume, or make an authorized correction to delivery of a reviewed plan |
| [`osgk-change-review`](../.agents/skills/osgk-change-review/SKILL.md) | Review delivered work, bring owner feedback or new evidence about it, or re-review after a correction |
| [`osgk-change-complete`](../.agents/skills/osgk-change-complete/SKILL.md) | Archive reviewed work the owner has explicitly accepted and apply its roadmap effects |
| [`osgk-manage-documentation`](../.agents/skills/osgk-manage-documentation/SKILL.md) | Assess and improve project documentation outside a change lifecycle |
| `direct-work` | A qualified prompt-driven direct action, as described below |

Support skills such as `osgk-same-context-rewrite` are steps inside other
workflows, not entry routes.
```

The existing §8 paragraphs that follow ("Every selected skill reads root `AGENTS.md` …", "For a qualified prompt-driven direct action …", "Apply linked standards …") stay unchanged. Mode and Direct work belong to the separate change (OD21). The paragraph "On successful confirmation, place the short returned frame header …" stays as the header rule's owner.

#### CRB3-D4 — `.openspec-kit/config/agent-actions/procedures/confirm-frame-stage-2.md` (complete replacement)

```markdown
# Establish the current frame

## Procedure

1. Read this whole instruction; it ends with the completion marker. If your
   tool cut it short, read the rest before deciding. Stage 2 has already begun;
   do not retrieve again because a rule describes normal entry.
2. Start with the newest authentic human message
   ([Begin with the human request](../../../standards/governed-routing.md#begin-with-the-human-request)).
   The prior frame and `checkpoint.frame` are candidates only
   ([Continued applicability](../../../standards/governed-frame.md#continued-applicability)).
3. Decide the target ([Target](../../../standards/governed-frame.md#target)).
   `target.candidate` and `plan.progress` are evidence. If the target is an
   existing change other than the bound candidate, submission is refused with
   the exact command for a fresh request; run it and read the new instruction.
4. Decide the authority
   ([Authority](../../../standards/governed-frame.md#authority)). If the owner
   waives a prerequisite, first read
   `.openspec-kit/GOVERNANCE.md#apply-exact-owner-overrides`.
5. Choose the entry route
   ([Entry routes](../../../GOVERNANCE.md#entry-routes);
   [Confirm target, then authority, then route](../../../standards/governed-routing.md#confirm-target-then-authority-then-route)).
   If meaning is unresolved, submit `unresolved` with the specific reason and
   ask a question only when an owner decision is missing. Submit `operate` for
   a pure accepted operation, but not when the message also restricts
   development.
6. Submit one JSON object. Do not add status, sequence, route, or revision
   fields to the frame.

{{submission}}

7. Follow the returned result. On failure, run the fix printed with the error.
   Replay only an identical payload.

## Facts

Prior session frame, shown once:

{{accepted-frame}}

{{facts}}

## Rules

{{rules}}

{{completion-marker}}
```

- **Included rules:** `governed-routing#begin-with-the-human-request`, `governed-frame#continued-applicability`, `governed-frame#target`, `governed-frame#authority`, `GOVERNANCE#entry-routes`, `governed-routing#confirm-target-then-authority-then-route`.
- **Conditional rule:** `GOVERNANCE#apply-exact-owner-overrides`.
- **Displayed facts:** `checkpoint.frame`, `target.candidate`, `plan.progress` (when a target is bound), plus the prior frame.
- **Size (estimate):** about 11–13 KB against 16,303 bytes. A new-session turn falls from about 30.5 KB to about 11–13 KB.

**Submission block** (`{{submission}}`):

````markdown
Issued request: `<R>`

From the repository root, save the JSON to a private file and run
`./osgk governance.confirm-frame submit --judgment <file>`, or pipe it with
`--judgment -`.

```json
{
  "request": "<R>",
  "outcome": "qualified",
  "frame": {
    "schema": "osgk-governed-frame/v3",
    "target": { "identity": "example-change" },
    "authority": {
      "grant": "The exact current owner permission and limits.",
      "provenance": ["Current owner direction."]
    }
  },
  "route": "osgk-change-review"
}
```

For an accepted operation use {"request":"<R>","outcome":"operate"}. For
unresolved meaning use {"request":"<R>","outcome":"unresolved","reason":"The specific missing meaning.","question":"The exact owner decision, if needed."}.
Unknown or extra fields are refused.
````

#### CRB3-D4b — `.openspec-kit/config/agent-actions/procedures/confirm-frame-stage-1.md` (complete replacement)

```markdown
# Confirm the current request

## Procedure

1. Read this whole instruction; it ends with the completion marker. If your
   tool cut it short, read the file named at the top of the output. Start with
   the newest authentic human message
   ([Begin with the human request](../../../standards/governed-routing.md#begin-with-the-human-request)).
   The accepted frame is a candidate, not continuing permission
   ([Continued applicability](../../../standards/governed-frame.md#continued-applicability)).
2. If target and authority both still apply, choose `inherit` and an entry
   route ([Entry routes](../../../GOVERNANCE.md#entry-routes)), using
   `plan.progress` and any changed facts. A different route after ordinary
   workflow progress needs no new frame.
3. Choose `requalify` with the exact changed meaning when the target or
   authority changed or cannot be established. Choose `operate` for a pure
   accepted operation, but not when the message also restricts development.
4. Submit one JSON object.

{{submission}}

5. Follow the returned result. After `requalify`, read the whole Stage 2
   instruction file it names. On failure, run the fix printed with the error.

## Facts

Accepted frame, shown once:

{{accepted-frame}}

{{facts}}

## Rules

{{rules}}

{{completion-marker}}
```

Add `completion-marker` to `STAGE_ANCHORS.stage1`. Changed facts (deltas) remain displayed automatically as today, because they are decision-bearing by definition.

#### CRB3-D5 — `.openspec-kit/docs/agent-action-runtime.md` (section replacements)

**"## Begin a governed turn":**

```markdown
## Begin a governed turn

From the repository root, run `./osgk governance.confirm-frame retrieve`
(`osgk.cmd` on Windows) before other task operations. Ordinary accepted
operations and explanations can stay outside development confirmation; a
mixed authority restriction or proposed contract change cannot be ignored.

Retrieval needs no change argument. The runtime finds the private session by
the verified repository, worktree, user, Codex thread, and Paseo agent, and
uses that session's target. In a new session on a `change/<id>` branch, it
binds that change as a candidate; the candidate is evidence, and the agent
decides the target from the owner's request. For another existing change, the
refusal prints the exact `retrieve --change <id>` command to run.
```

**In "## Follow Stage 2 only when needed":** delete the paragraph beginning "Use the complete command printed with the request. It includes selected nondefault `--owner-override` …". Add:

```markdown
When a step names a rule as a path in backticks, read that section only if the
step's condition applies.
```

**"## Follow the result", first paragraph:**

```markdown
After qualification or inheritance, follow the returned skill entry. The skill
owns exact admission, scope, work, records, and handoff. Address the human's
request rather than treating the governance exchange as the task.
```

(The header rule stays in Governance and the CLI output.)

**"## Understand storage and checkpoints", second paragraph:**

```markdown
A governed checkpoint remains owned by its workflow. Before staging, run
`./osgk governance.confirm-frame snapshot`; it writes
`.osgk/governed-frame.yaml` from the accepted session frame, as a v1 outer
envelope containing the exact v3 frame, and prints its SHA-256. It does not
stage or commit. Stage only authorized paths, commit, and verify with
`git show HEAD:.osgk/governed-frame.yaml`. An inherited snapshot proves content
association, not fresh authorization or acceptance.
```

**"## Handle failure and uncertain responses", first paragraph:**

```markdown
Every failure prints a code and a one-line fix, for example
`{"status":"failed","code":"frame-target-requires-fresh-request","fix":"…"}`.
Run the fix. Every operation accepts `--help`, and `-` reads JSON from standard
input. An identical retry returns the same accepted revision. A changed
payload for the same request is a conflict, not an exact retry. Recovery
returns retained historical material and requires fresh qualification before
present reliance.
```

**"## Maintain the reusable action boundary"** (complete replacement):

```markdown
## Maintain the reusable action boundary

The runtime keeps finite action registration, declared input/output contracts,
observed facts, inert procedure sources, private request transport, and
reusable record mechanics. Each stage's Markdown source owns its procedure and
layout. Code validates references, input, output, and substitution.

Procedures select what the agent sees:

- A link to a heading in a kit Markdown file includes that section once. The
  section runs to the next heading of the same or higher level.
- A path with an anchor in backticks marks a conditional rule that the agent
  reads only when the step's condition applies.
- A catalog fact ID in backticks displays that fact.

The action definition lists observed `facts` and `mechanicalFacts`, which the
CLI uses but never displays. Each action supplies its operation options and a
fix line for every failure code. The loader refuses broken or unused
references. A rule with one consumer belongs in that action's procedure; a rule
with several consumers, including fallback readers, lives in a shared document
and is linked. Add shared runtime features only when a second action needs
them.
```

The other sections are unchanged.

#### CRB3-D6 — Configuration

**`facts.yaml` (add):**

```yaml
  - id: target.candidate
    label: Candidate change from the branch
    presenter: fields
    implementation: target.candidate
    valueContract: candidate status with identity and reason
    supplier: git
    source: git.branch and openspec/changes/<id>
    freshness: every-confirmation
    failure: unknown
    applicability: always
    limitation: A branch suggests a candidate only; the target comes from the owner's request.
```

- **Derivation:**
  - `change/<id>` where `openspec/changes/<id>/` is a directory → `{status: candidate, identity: <id>}`.
  - `change/<id>` without that directory → `{status: none, reason: branch-target-missing}`.
  - Anything else → `{status: none, reason: no-matching-branch}`.
- Add the value contract to `action.mjs`'s closed set.
- The `git` supplier gains the derivation.
- Regenerate `.openspec-kit/docs/generated/agent-action-facts.md`.

**`governance.confirm-frame.yaml`:**

```yaml
schema: osgk-agent-action/v1
id: governance.confirm-frame
purpose: Confirm the governed frame before a governed response.
inputSchema: osgk-governed-frame-record/v2
resultSchema: osgk-frame-confirmation-result/v2
consumer: frame-confirmation
facts:
  - repository.identity
  - worktree.identity
  - git.branch
  - git.head
  - git.changes
  - runtime.codex-paseo
  - session.binding
  - checkpoint.frame
  - target.candidate
mechanicalFacts:
  - repository.identity
  - worktree.identity
  - git.branch
  - git.head
  - git.changes
  - runtime.codex-paseo
  - session.binding
permittedEffects:
  - session-read
  - session-compare-and-swap
  - checkpoint-projection-write
failureRoute: governance-requalification
stage1Procedure: .openspec-kit/config/agent-actions/procedures/confirm-frame-stage-1.md
stage2Procedure: .openspec-kit/config/agent-actions/procedures/confirm-frame-stage-2.md
automaticConditions:
  - accepted-observation-baseline-unavailable
  - observation-definition-baseline-unverifiable
  - accepted-record-unusable
  - session-binding-mismatch
  - qualification-identity-mismatch
  - mechanical-target-identity-conflict
```

- Target facts still join when a target is bound. `openspec.*` and `change.identity` join as mechanical.
- `rules` and `stage1Facts` are removed; `definitionKeys`/`listDefinitionKeys` are updated.
- Whether the definition keeps `osgk-agent-action/v1` or becomes `v2` is a local mechanical choice for this unaccepted experiment, recorded in design.
- `checkpoint-projection-write` is permitted only for the `snapshot` operation.
- Delete `rules.yaml` and update `distribution.txt` and inventory checks.

#### CRB3-D7 — CLI texts

**Stage 2 pointer:**

```text
# Governed-frame Stage 2 required

Reason: <reason>
Candidate change: <id> (from branch <branch>) | none (<reason>)

Read the whole instruction file (<n> bytes; it ends with OSGK_CONFIRM_FRAME_PACKET_COMPLETE):

`<path>.md`

- Request: `<R>`
- Accepted revision: <n>
- Diagnostics: `<path>.packet`

Then, from the repository root:

    ./osgk governance.confirm-frame submit --judgment <file>
    ./osgk governance.confirm-frame submit --judgment -   (JSON on standard input)
```

**Success:**

```text
Governed Frame
- **Confirmation result:** qualified; accepted revision <n>
- **Target:** <identity>[ (<roadmap>)]
- **Authority:** <grant>
- **Observed workspace:** <branch> at <head>; clean | <n> uncommitted paths
- **Next:** Read `<skill path>` from its start and apply its admission steps. Use the newest human message and this frame. This route neither admits the action nor enlarges authority.

Place this header unchanged before your governed response.
```

An identical retry says instead: "Historical retry — revision <n> from an earlier submission; run retrieve before relying on it now."

**Stage 1 inline:** the first line is `Stage 1 instruction (also saved at \`<path>.md\`)`; the last line is the marker.

**Failure:** `{"status":"failed","code":"<code>","fix":"<one line>"}`.

**Fix table** (the action contract; a static test requires an entry for every coded failure):

| Code | Fix |
|---|---|
| `unsupported-confirm-frame-operation` | Use retrieve, decide, submit, snapshot, inspect, or recover. Run `./osgk governance.confirm-frame --help`. |
| `unknown-or-invalid-confirm-frame-option` | Valid options for <op>: <list>. Run `./osgk governance.confirm-frame <op> --help`. |
| `duplicate-confirm-frame-option` | Pass <option> once. |
| `obsolete-confirm-frame-option` | `--owner-override`/`--substantial-communication` are no longer needed; the instruction names any conditional rule. `--safety`: follow the runtime guide's trusted-source recovery. |
| `missing-judgment` / `missing-decision` | Pass `--judgment <file>` (or `--decision <file>`), or `-` with JSON on standard input. |
| `judgment-file-unreadable` (new) | Could not read `<path>`: <reason>. Write the JSON there or use `-`. |
| `judgment-json-invalid` (new) | Input is not valid JSON: <message>. |
| `request-reference-invalid` / `request-unissued` | Use the request printed by your latest retrieve in this session. |
| `request-integrity-mismatch` | The request file changed. Run retrieve again. |
| `confirmation-context-changed` / `confirmation-source-revision-mismatch` / `stale-inheritance-decision` | The repository or session changed after the request was issued. Run retrieve again and reread. |
| `frame-target-requires-fresh-request` | Request <R> has no facts for change <id>. Run `./osgk governance.confirm-frame retrieve --change <id>` and read the new instruction. |
| `frame-target-conflicts-with-request` / `target-hint-conflicts-with-request` | Request <R> is bound to <A>. For <B>, run `./osgk governance.confirm-frame retrieve --change <B>`. |
| `target-hint-conflicts-with-session` | The session frame targets <A>. Run `retrieve --change <B>` to retarget. |
| `route-unsupported` | `<route>` is not an entry route. Choose one from Governance's Entry routes. |
| `route-source-invalid` | The route's skill file is missing or invalid; report this. |
| `changed-confirmation-replay` / `changed-inheritance-replay` | This request already accepted a different payload. Run retrieve for a fresh request. |
| `accepted-revision-unavailable` | Only revision <n> is retained. Use `recover --revision <n>`. |
| `unsupported-session-binding` | This client isn't the supported binding. Use the runtime guide's trusted-source route. |
| `snapshot-frame-unavailable` (new) | No accepted frame in this session. Confirm the frame first. |
| `internal-error` (new; wraps uncoded) | <message>. Report this; do not retry blindly. |

#### CRB3-D8 — `AGENTS.md` managed block and `.openspec-kit/templates/agents-block.md`

First bullet:

```markdown
- Start with the newest human request. For governed BUILD/CHANGE work, run
  `./osgk governance.confirm-frame retrieve` from the repository root
  (`osgk.cmd` on Windows) before other task operations and follow its stage
  instructions and returned entry route. Ordinary accepted operations and
  explanations remain lightweight; uncertainty or a simultaneous authority
  restriction must not bypass governed interpretation.
```

In the header bullet, "Place the short returned confirmation header before substantive governed content" becomes "Place the short returned confirmation header, unchanged, before substantive governed content".

Route bullet (replacing "Route strategy to …"):

```markdown
- Choose the entry route from Governance's
  [entry routes](.openspec-kit/GOVERNANCE.md#entry-routes). Every route starts
  at the beginning of its skill.
```

The template follows its own link convention, and the installer parity tests must pass.

#### CRB3-D9 — Operations sentence (U1, recommended)

In `.openspec-kit/standards/operations-and-handoffs.md`, "Checkpoint one governed workflow run", second paragraph, replace "Before staging, write `.osgk/governed-frame.yaml`," with "Before staging, write `.osgk/governed-frame.yaml` with `./osgk governance.confirm-frame snapshot`,". This is mechanics only; the policy is unchanged.

#### CRB3-D10 — Spec deltas (this change's ADDED requirements only; no accepted requirement changes)

**`agent-action-runtime`, "Ordinary retrieval uses the bound frame target": add**

```markdown
#### Scenario: A new session starts on a change branch
- **WHEN** no session record exists and the branch is `change/<id>` for an
  existing change
- **THEN** the first Stage 2 request carries that change's facts as a
  candidate and a valid submission for that change succeeds without a second
  retrieval

#### Scenario: The agent chooses a different existing change
- **WHEN** the submitted target is an existing change other than the bound one
- **THEN** submission is refused and prints the exact command for a fresh
  request bound to that change
```

In its statement, append: "In a new session, a `change/<id>` branch for an existing change SHALL supply a candidate whose facts are bound; the candidate SHALL NOT decide the target."

**"Confirmation returns a transient entry route":** append to the statement "The route SHALL be one listed in Governance's entry-route table, which is the only route list. A skill route starts at the beginning of that skill." Then add:

```markdown
#### Scenario: A support skill is submitted as a route
- **WHEN** a submission names a skill that is not in the entry-route table
- **THEN** the runtime refuses it with a fix naming where the valid routes are
```

**"Confirmation and checkpoints have different owners":** append "The runtime's snapshot operation SHALL write the projection from the accepted session frame without staging or committing." Then add:

```markdown
#### Scenario: The snapshot is written without hand-built input
- **WHEN** a workflow checkpoint needs the frame file
- **THEN** the snapshot operation writes it from the accepted session frame,
  refuses when none exists, and leaves the index and HEAD unchanged
```

**New ADDED requirements:**

```markdown
### Requirement: Instructions contain only referenced facts and rules
A stage instruction SHALL include a rule section only when a procedure step
links to its heading and SHALL display a fact only when a step names it.
Conditional rules SHALL be named by path and anchor for reading only when
their condition applies. Loading SHALL fail on an unresolved reference, a
duplicate heading slug, an unreferenced displayed fact, or a referenced fact
that is not observed.

#### Scenario: An unreferenced fact is selected for display
- **WHEN** an action displays a fact that no step names
- **THEN** loading fails before any instruction is issued

### Requirement: Every failure states its fix
Each coded CLI failure SHALL include one line naming the exact next command
or decision, defined by the owning action. Every operation SHALL accept
`--help`, standard input SHALL be available as `-`, and printed commands
SHALL name the repository-root launcher.

#### Scenario: The agent passes standard input as a dash
- **WHEN** the agent runs submit with `--judgment -` and JSON on standard input
- **THEN** the submission is read from standard input
```

**`governed-work`, "Shared instruction authoring has one documentation owner"** (ADDED in this change): replace "The finite action definition SHALL select the source and relevant facts/rules;" with "The finite action definition SHALL select the source and observed facts; procedure references SHALL select displayed facts and rules;". Nothing else changes.

V11: confirm no accepted requirement or scenario text changes.

### M. Deferred work and owners

| Deferred | Owner |
|---|---|
| Target kinds, optional target, frame v4, state categories, active-roadmap listing, improvement candidates, `expand`, `rules show`, `verify-snapshot`, generalized packet code, full authoring guide | Roadmap Item 2 boundary (companion roadmap packet) |
| Computed route eligibility, structured review/acceptance records, enforcement hook, transcript-replay evaluation, per-step model choice, serving skill steps | Roadmap conditional horizon (companion packet) |
| Skill "Governed-frame input" boilerplate (6 skills) and declaration templates (8) | Wrapper migration in Items 3–4 (companion packet) |
| Mode removal and the Direct work definition (changes accepted `governed-work` requirements) | Separate small change (OD21) |

### N. Recommended local route

1. Preflight, then H1–H9.
2. Stage 2: disposition CRB3-01 to CRB3-08 and U1–U4, and record §K `findings.md`/`evidence.md` content.
3. Roadmap Develop with the companion packet, per the skill's strategic roadmap-and-plan correction route.
4. Change Update applies §K and D10.
5. Plan Review.
6. Change Execute runs tasks 24.1–24.8.
7. The originating Change Review.
8. The owner runs HA1–HA3 with the V18 numbers.
