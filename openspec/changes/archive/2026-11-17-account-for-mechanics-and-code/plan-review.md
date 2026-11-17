# Plan Review: account-for-mechanics-and-code

Short names: W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is this change folder, and M is
`W/conversion/mechanics/`.

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in this planner session
  (checkpoint `e800c9d6`, `initiate: account-for-mechanics-and-code first
  plan (roadmap action-framework-conversion item A1d)`).
- **Placement:** branch `change/account-for-mechanics-and-code`; base
  `9c653ade` (merge base with `main`); tip `e800c9d6`; worktree clean.
  `main` and `origin/main` are both at `9c653ade`. Governance frame:
  GOVERNED, target `account-for-mechanics-and-code`, entry
  `osgk-change-initiate`.
- **Planner mark:** `session-handoff.mjs mark-planner` returned `marked`
  for agent `545e47d4-3df6-429d-8928-29cd41f56f87`.
- **Readiness:** `ready`.
  - `openspec status`: `isPlanningComplete: true` (proposal, design and
    tasks done; specs skipped).
  - `skip_specs: true`, with no delta files.
  - `openspec validate --strict` passes.
  - The CLI tracks 17 tasks.
  - One Evidence and Acceptance Plan, in the proposal, with labels
    Automated Evidence 1 to 8 and Human Acceptance 1 in order. One
    Documentation Plan and one Effect envelope, in the design.
  - Delta applicability: no delta. Accepted owners checked in the other
    direction: none is affected, because the outcome is an inventory and
    held text in the conversion workspace, and no kit behaviour changes.
  - Delivery tasks: seven groups, each named for a result, each task with
    its check and expected result or an exact design reference.
- **Practice archive:** `passed`; no paths; spec combination `passed`
  (source `e800c9d6`, target `main`).
- **Count:** round 1 of the current count.
- **Coverage and rigor:** `new`; Focused.
  - *Scope:* an inventory and held text in the conversion workspace, plus
    change-local records and one change-local script.
  - *Risk and reversibility:* no runtime, permission or distributed-kit
    effect. Every write can be reverted. One private-data read, of a Pi
    session file, named in the envelope.
  - *Complexity:* the sitting dispatch, a planned escalation for the
    planner's judgments and the owner's read, and the script.
  - *Uncertainty:* how many rows and questions the sittings will produce,
    and so the planner's load at the stop. The plan records it as a risk.
  - *Alternatives:* the owner settled the consequential ones in the four
    decisions and the added direction.
- **Stage 1:** isolated and read-only, on the change overlay's
  `plan-reviewer` pair.

### Stage 1 (isolated)

- **Session:** `paseo-session: contained (pi-reviewer)`,
  `8c4c4bda-a80f-47e6-b7d3-b0d202947761`, title `Review #1 [c5ed7c68]`.
- **Selection:** role `plan-reviewer`, tier default, source `model-role`,
  layer `change`. Requested and observed: `pi-reviewer`,
  `claude-bridge/claude-opus-5-5`, thinking `high`. One attempt, `started`.
- **Helper result:** `completed` (`review-collected`); cleanup done;
  repository post-check `completed`. Validation: markers and limitations
  found, 10,868 bytes, no problems. The post-check cannot detect pushes,
  writes outside the reviewed worktree, or changes to other branches,
  worktrees or the stash.
- **Usability:** usable. The result has no flags. Its limitations (nothing
  was run, Git history and the roadmap review record were not inspected)
  are covered by the local checks below.
- **Findings:** six (Review Findings 1 to 6; RF1 to RF6 below), two
  material and four minor. The result is kept word for word at the end of
  this round.

### Local checks (Stage 2)

- **RF1.** Confirmed in the script and the design. An `X` row needed a
  home unless it named a `K` row, and its only home was `no-behaviour`,
  "holds no guard, rule or state read". S2 is told to name `K` and `O`
  rows for each export, so an export that only reads state would name `O`
  rows and still need a home that is false for it.
- **RF2.** Confirmed. The README the script wrote had the counts and two
  pointers. It had no file table and no homes, and it pointed at the
  active change path, which moves at the archive. Every sitting is barred
  from editing it. The archived A6b `W/conversion/sessions/README.md`
  carries its vocabularies in the workspace.
- **RF3.** Confirmed. The check accepted an `X` row as the code a test is
  retired with, and an `X` row can never be a drop.
- **RF4.** Confirmed. The opinion check matched one phrase. `settled:` was
  accepted with any text after it. The planted-defect run used that
  phrase.
- **RF5.** Confirmed in `.openspec-kit/bin/osgk.mjs`. Besides the six
  names matched with `===`, it dispatches `actions` and `presentation`
  through a list, `governance.confirm-frame` through the action handlers,
  and the updater when no name matches.
- **RF6.** (a) `K/runtime.md` exists and states what the framework's
  commands do at invocation; the plan's "design text" left it out.
  (b) Confirmed: the group judgment on `single` rows rested on a summary
  and the audit's sample.
- **Reviewer limitations, checked here.**
  - The script's `--dry-run` at `e800c9d6` gave the planning counts of
    design D3. After the RF5 correction the subcommand count is 10.
  - From K, `check-framework.mjs` exits 0 with 41 `ok` lines, and
    `check-server.mjs` ends with `0 problems`.
  - `session-handoff.mjs profile` resolves the five role rows to design
    D1's pairs, on the `change` layer. Both models appear in
    `paseo provider models pi`.
  - `git log -1 -- openspec-kit2/docs/rule-mechanics.md` gives `0d58f305`
    (2026-10-28). `git rev-parse main origin/main` gives `9c653ade` twice.
  - The roadmap review record has the section "A1d gains facts and
    observations (2026-11-17)", stable, with the owner's "Appprve" and the
    model guidance.
  - The owner's words in `C/confirmed-meaning.md` were compared with the
    source session file
    (`01a1e7b1-a4a4-74a0-ba6e-73ea1574096c`): the message and the reply
    are the last presented message and the owner's answer to it, word for
    word.
  - The Execute escalation route: the archived A6b change ran the same
    route for its owner's read (its `plan-review.md`, "Execute escalation:
    owner's read (design D6)"), and the helper returned the packet to the
    planner.

### Stage 2 dispositions

Each item is a Plan Review finding, routed to Change Update in this
session. Expected coverage: `bounded`, because no correction replaces the
result or its framing. No correction changes protected meaning: each one
makes the apparatus or a task truthful to the confirmed outcome. No owner
question is needed.

**RF1 — exports that only observe (material; accepted; within meaning).**
Correction: an `X` row needs a home only when it names no `K` row and no
`O` row. An export that only reads state names its `O` rows and gets its
place through the `FN` rows those observers supply. Affected: the script;
design D3 ("Rows that need a home", "Forms the script reads", the README's
file table); `s2-code-side.md`, `s4-join.md`, `f1-apply.md`.

**RF2 — the entry point (material; accepted; within meaning).**
Correction: the collection writes into `M/README.md` a "Where to look"
list, the file table of design D3 and the homes with their meanings, and
names the change folder's place before and after the archive. The README
stays written by the script only. Affected: the script; design D3 (the
file table).

**RF3 — tests retired with an `X` row (minor; accepted).** Correction:
`retired-with-code` names a `K` or `P` row. An export's drop is carried by
its `K` rows or its part. When the code under test has only an `X` row, S4
says so and marks the row `open`. Affected: the script; design D3;
`s4-join.md`; `f1-apply.md`.

**RF4 — what the script proves (minor; accepted).** Correction:
- Automated Evidence 2 says that the script proves the form, and that
  Change Review checks each cited direction and each home's fit.
- Automated Evidence 6 names the audit's part 8 as the proof of balance,
  and the script's check as structure and a tripwire.
- The tripwire covers four files and a few more phrases. At the `final`
  stage it leaves out the owner's sheet, which then holds the planner's
  recommendations.
- A drop that rests on an earlier owner direction needs a planner judgment
  as well: `J<n>; settled: <locator>`. `settled:` alone no longer passes.
- Affected: the script; proposal (Automated Evidence 2 and 6); design D3;
  `f1-apply.md`.

**RF5 — today's command surface (minor; accepted).** Correction: the
script lists ten subcommands: the six named ones, `actions`,
`presentation`, `governance.confirm-frame` and `default-updater`. S2 gives
each a row and adds any other it finds. Affected: the script; design D3
(units table); `s2-code-side.md`.

**RF6 — `runtime.md`, and the group judgment (minor; accepted).**
Correction:
- (a) S4 reads `K/runtime.md` and cites it as evidence only, for example
  as the locator of a candidate `runtime-guard`. It is not text A4b
  adopts. Affected: design D5; `s4-join.md`.
- (b) Before its judgment on the `single` rows, the planner reads the
  audit's part 6 and checks its own sample against the sources: at least
  ten rows of each kind, or all when fewer. The judgment records the rows,
  what it found and the error rate it relied on. A kind whose rate is too
  high is decided row by row or returned to the owner at the stop.
  Affected: design D6; proposal (Automated Evidence 6).

### Roadmap impact

None. No correction changes the outcome, the boundaries or the item's
relationship to A4b or the runtime roadmap.

### Stage 1 result, word for word

#### Plan Review Stage 1: account-for-mechanics-and-code

**Target:** `change/account-for-mechanics-and-code@e800c9d6e4fc480ffa07e0fadda3f2e68ed64ea3`, files in `openspec/changes/account-for-mechanics-and-code/`.
**Role:** isolated, read-only and advisory. This review gives no disposition, authority, route or record.
**Supplied human input:** none in this launch, so there are no Feedback Items.

I found two material defects and four minor ones. The rest of the plan held up well:

- **Fit with the roadmap:** the plan matches roadmap item A1d and its four parts.
- **Fit with the owner's approval:** it follows the confirmed meaning and the owner's added direction (Opus sittings report facts; Fable decides).
- **Model setup works:** the change overlay `model-roles.yaml` merges correctly. The overlay replaces each named role's workflow list whole, so the `planner` role no longer claims `stage-1-change-review` and there is no duplicate-workflow error.
- **Simpler alternative:** the comparison with a smaller plan is reasoned. The owner declined the two-change split.
- **Facts I checked by hand, all correct:**
  - 63 suite test files;
  - 62 code files in scope;
  - 16 facts in `facts.yaml`;
  - H1 to H16 present in `rule-mechanics.md`;
  - one extension file (`index.ts`);
  - the replay session file is present;
  - the `## Change Complete` section exists in the archived evidence;
  - the session interface has nine operations;
  - `scripts/test-inventory.mjs` exports the lists the script imports;
  - the helper accepts `--task-source`, `--approval`, `profile --entry/--kind` and `start --work`.

##### Material findings

###### Review Finding 1: some code rows can only get a false home

- **Source:** Stage 1, from the plan and its script.
- **Target:** design D3, `sittings/s2-code-side.md`, `sittings/s4-join.md`, `sittings/f1-apply.md`, and `bin/mechanics-inventory.mjs`.
- **Claim:** the plan's rules leave no truthful home for an export that is carried only by observer (`O`) rows.
- **Evidence:**
  - `design.md:302` says an `X` row needs a home "only when it names no `K` row". The script does the same at `mechanics-inventory.mjs:148` (`!/\bK\d+/`).
  - The only home allowed for an `X` row is `no-behaviour`, defined as "The export holds no guard, rule or state read" (`design.md:329`, script line 128).
  - S2 is told to list the "`K` and `O` rows that carry its behaviour" for each export and file row. An export or file that only reads state therefore names `O` rows and no `K` rows.
  - Such a row still needs a home, and `no-behaviour` would be false for it. Design D3 says `O` rows need no home because observers are matched to facts through `FN` rows. That matching is never applied to `X` rows.
- **Effect:**
  - S4 and the planner must either write a false `no-behaviour` or leave these rows open.
  - F1 is told never to invent a home, so it lists them as "Undecided".
  - `--check final` then cannot pass honestly. This uses up F2 and the seventh launch, and falls back to the owner (D8) because of a defect in the apparatus, not in the inventory.
  - The library has many state readers (for example `session-handoff/`, `agent-action-runtime/facts.mjs` and `governed-workspace.mjs`), so many rows are affected.
- **Confidence:** high (read directly from the design and the script).
- **Suggested remedy:** count an `X` row as homed when it names any `K` **or** `O` row. That means changing the design D3 sentence, the S4 and F1 wording, and the regex to `/\b[KO]\d+/`. Alternatively, add an `X` home for observers.
- **Permission supplied or preserved:** none. This is a correction to tasks and apparatus inside the confirmed envelope; Stage 2 decides the route.

###### Review Finding 2: the inventory's entry point won't say which file answers which question

- **Source:** Stage 1, documentation review of the planning target.
- **Target:** design "Documentation Plan", the README the script writes, `sittings/f1-apply.md`, and tasks 1.4 and 7.x.
- **Claim:** the Documentation Plan promises that "`M/README.md` is the entry point and says which file answers which question" (`design.md:803`). No task delivers that.
- **Evidence:**
  - The README the script writes (`mechanics-inventory.mjs:210` onward) has the counts, a pointer to `units.md` and `units-tests.md`, and "The other files are written by the sittings". It has no file map, no row-id key and no home vocabulary.
  - It sends the reader to "its design … (design D3 to D8)" under `openspec/changes/account-for-mechanics-and-code`. That path moves to `openspec/changes/archive/…` at Change Complete.
  - Every sitting, F1 included, is told never to edit `M/README.md`. Design D3 says "Never edited".
  - The words used in `homes.md` (`framework`, `h-new`, `observer-h`, `gap-a6b`, …) are defined only in the change's `design.md`.
  - The A6b precedent (`W/conversion/sessions/README.md`) carries its home and disposition vocabularies in the workspace.
- **Effect:** A4b's adopter and the runtime's builder, the stated audience, get no durable map or vocabulary in the workspace. The link they rely on goes stale at archive.
- **Confidence:** high.
- **Suggested remedy:** have the collection write the D3 file table and the home vocabulary into `M/README.md`, and refer to the design by change name and archive location. Or let F1 add a "Files and homes" section to the README, and add that to F1's permitted writes and the scope check.
- **Permission supplied or preserved:** none. This is a documentation and task correction inside the envelope; Stage 2 decides.

##### Minor findings

###### Review Finding 3: a `T` row can never be "retired with" an `X` row

- **Source and target:** Stage 1; design D3 (`design.md:328`), S4 step 1, script line 189.
- **Claim:** `retired-with-code` may name an `X` row "which must itself be a drop". But the only home an `X` row can have is `no-behaviour`, so an `X` row is never a drop. A test retired with an `X` row always fails the check.
- **Confidence:** high.
- **Suggested remedy:** limit it to `K` or `P` rows, or explain how an `X` row's drop is carried through its `K` rows.
- **Permission:** none.

###### Review Finding 4: the script's checks prove less than the plan says

- **Source and target:** Stage 1; proposal Automated Evidence 2 and 6; design D3 ("planted defects", `design.md:388`); script lines 166, 185 and 187.
- **Claim:** the plan says the script shows "the brief holds no opinion" and that every drop has an owner answer or a settled direction.
  - The opinion test only matches the literal phrase `sitting's opinion`.
  - `settled: <anything>` is accepted without checking it against an owner direction.
  - The planted-defect run passed only because the planted text used that phrase.
- **Effect:** these points actually rest on audit part 8 and Change Review. The plan should say so, and not present them as mechanically proven.
- **Confidence:** high.
- **Suggested remedy:**
  - Rephrase Automated Evidence 2 and 6 to name the real proof.
  - Optionally, have the script accept `settled:` only for the one direction already settled (retire the context binding with the binding), with a locator.
- **Permission:** none.

###### Review Finding 5: some of today's commands aren't on the script's list

- **Source and target:** Stage 1; design D3 units table (`subcommand:` 6); script `codeUnits`; `.openspec-kit/bin/osgk.mjs:15-35`.
- **Claim:** only commands matched by `process.argv[2] === '…'` become units. These are also dispatched today but are left out:
  - `actions` and `presentation` (dispatched through `includes`; `./osgk actions facts` is how agents reach facts today);
  - every action command dispatched through `actionHandlers`.
- **Effect:** `helpers.md` and the `join` check will never require them. Today's command surface is understated in the helper list that A4b uses to update `rule-mechanics.md`. The "lists are a floor" note softens this, but nothing checks it.
- **Confidence:** high on the missing units; the effect is medium.
- **Suggested remedy:** add these to the units, or have S2 and S4 list them explicitly.
- **Permission:** none.

###### Review Finding 6: the design pages and the group acceptance of `single` rows

- **Source and target:** Stage 1; design "Words used" (the design text), D5 and D6.
- **Claim, two parts:**
  - (a) "The design text" leaves out `K/runtime.md`. That page states the framework's invocation effects and materialization, which are credible existing homes for code-held behaviour such as reminders and rendering. S4 may then report `none found` or draft held items that duplicate it.
  - (b) The planner accepts `single` rows with one group judgment, informed by a brief summary and the audit's 1-in-10 sample. On rows with many `single` marks, the choice of home is effectively Opus's. The owner directed that Fable makes the judgments "not biased by what Opus is doing".
- **Confidence:** medium.
- **Suggested remedy:**
  - (a) Add `K/runtime.md` to what S4 reads as design passages, for evidence only.
  - (b) Have the planner's `single`-rows judgment say what it inspected (each kind, a sample) and the error rate it relied on.
- **Permission:** none.

##### Limitations

- **Nothing was run.** I did not run the script in any mode (`--dry-run`, `--units`, `--check`). So I did not confirm these planning counts:
  - 63 steps, 54 in `framework.md`, 35 in drafts;
  - 48 items, 9 facts, 26 commands;
  - 324 exports, 7 hooks, 1 registration;
  - 22 failure-code strings;
  - 17 files that name Paseo;
  - 590 test titles;
  - 19 other files under `tests/`.
- **Other checks not run:**
  - `K/bin/check-framework.mjs` (41 `ok` lines), `check-server.mjs` (0 problems) and `openspec validate --strict`;
  - `session-handoff.mjs profile` for the five role rows;
  - `paseo provider models pi` for model availability.
- **Not inspected:**
  - Git history, so I did not confirm that `rule-mechanics.md` is unchanged since 2026-10-28, or the claimed base `main@9c653ade` and `origin/main`;
  - the roadmap review record (`roadmaps/action-framework-conversion/review.md`), the session trace and the improvement packets;
  - the owner's quoted words, which I took from the change's own records only.
- **Not read in full:** the five drafts and their mapping files, `K/framework.md` and the archived A6b design, which the plan says its procedure follows. Fit with the drafts' structure was checked only through the parser's catalogue keys.
- **Not read for privacy:** the content of the replay Pi session file. I confirmed only that it exists.
- **Not yet present:** `C/plan-review.md` and `C/evidence.md`, as expected at this point. Their later content is not reviewed.
- **Not tested:** the helper's runtime behaviour for the Execute escalation and the return to the planner. I checked only the skill text (Plan Review Stage 2, Change Execute steps 2 and 4).

## Round 2

### Preflight

- **Entry:** automatic, from Change Update in this planner session, after
  Round 1's dispositions.
- **Placement:** branch `change/account-for-mechanics-and-code`; base
  `9c653ade`; the reviewed first plan `e800c9d6` is preserved; the
  corrections are its one successor, `update: account-for-mechanics-and-code
  plan review round 1 corrections (RF1 to RF6)`; worktree clean before
  this record. This round's record is added to that successor, which
  nobody else has relied on. The handoff names its final commit.
- **Review baseline:** `e800c9d6`, reviewed in Round 1.
- **Changed paths since the baseline:** `bin/mechanics-inventory.mjs`,
  `design.md`, `proposal.md`, `sittings/s2-code-side.md`,
  `sittings/s4-join.md`, `sittings/f1-apply.md`, and this record.
  `tasks.md`, `confirmed-meaning.md`, `model-roles.yaml`, `.openspec.yaml`
  and the other four sitting files are unchanged.
- **Readiness:** `ready`. `isPlanningComplete: true`; strict validation
  passes; 17 tasks; one Evidence and Acceptance Plan with labels Automated
  Evidence 1 to 8 and Human Acceptance 1; one Documentation Plan and one
  Effect envelope; `skip_specs: true` with no delta; no accepted owner
  affected.
- **Practice archive:** `passed`; no paths; spec combination `passed`
  (on the successor, target `main`).
- **Count:** round 2 of the current count.
- **Coverage and rigor:** `bounded`; Verification, in this session. Every
  changed surface is known, protected meaning is unchanged, and no
  correction replaces the result or its framing.

### Stage 1 (in this session)

Each correction was read in the changed files, and the script was run
again in the scratch clone.

- **RF1:** the script counts an `X` row as needing a home only when it
  names no `K` and no `O` row. Design D3 and the three sitting files say
  the same. On filled files, an export row that names only `O1` is no
  longer counted as needing a home: the check then reports its leftover
  lines in `candidates.md` and `homes.md` as not needed.
- **RF2:** the collection's README now has "Where to look", the file
  table and the homes, and names the change folder's place before and
  after the archive. Its home words equal the vocabulary the check uses,
  because both come from one table in the script.
- **RF3:** the check and design D3 accept only a `K` or `P` row for
  `retired-with-code`. `s4-join.md` tells S4 what to do when the code
  under test has only an `X` row.
- **RF4:** Automated Evidence 2 and 6 name what the script proves and
  what the audit and Change Review prove. Planted again: `settled:` alone
  on a drop fails; `J1; settled: <locator>` passes; "I recommend" in the
  owner's sheet fails at `join` and is not checked at `final`.
- **RF5:** `--dry-run` gives 10 subcommands, and `--units` lists
  `actions`, `presentation`, `governance.confirm-frame` and
  `default-updater` with the six named ones. Every other count is as in
  design D3.
- **RF6:** design D5 and `s4-join.md` name `K/runtime.md` as evidence
  only. Design D6 gives the planner's own sample and what its judgment
  records, and Automated Evidence 6 expects that record.
- **One addition while rechecking (within RF4).** Design D6 now says who
  decides a drop that an earlier owner direction settles: the planner's
  judgment, which names the direction and its locator. Without it,
  `J<n>; settled: <locator>` had no author.
- **New defects:** none found.

### Acceptance preview

| Label | How it will be met | Limit |
|---|---|---|
| Automated Evidence 1: Every unit is accounted for | `--check final`, four sections; audit parts 1 and 2 | The script's lists are a floor; the audit samples six files and eight steps |
| Automated Evidence 2: Every row has a decided home | `--check final`, `homes` | The script proves the form; Change Review judges fit and each cited direction |
| Automated Evidence 3: Every fact has an observer, and observers are matched | `facts` and `homes` sections; audit part 4 | The audit samples one `FN` row in five |
| Automated Evidence 4: The held items are ready for A4b | `--check final`, `held`; Change Review's read | Adoption itself is A4b's |
| Automated Evidence 5: The replay of a real completion maps fully | audit part 5; `--check final`, `replay` | Rests on one Pi session file; without it, on the evidence record alone |
| Automated Evidence 6: The planner decided from balanced facts | audit part 8; the `join` tripwire; `decisions.md` | Balance is a judgment of the audit and of Change Review |
| Automated Evidence 7: Scope held and the front end works | `scope` section; `check-framework.mjs`; `check-server.mjs` | None |
| Automated Evidence 8: Each sitting is recorded and the plan is valid | `C/evidence.md`; strict validation | None |
| Human Acceptance 1: The owner accepts the inventory | The owner's read of `M/for-owner.md`, part 10 of the audit and the fix sitting's note, after Change Review | Not inferred from the owner's answers at the escalation |

### Result

**Stable.** No open finding. The plan's confirmed execution authority
covers it: the owner approved Change Execute after stable Plan Review on
2026-11-17 and did not say "plan only" (`C/confirmed-meaning.md`). Change
Execute is launched in a fresh session on the `worker` pair of the change
overlay, Opus 5.5 at medium.

## Execute escalation: planner judgments and owner's read (design D6)

### Preflight

- **Entry:** automatic. The helper returned Change Execute's packet to this
  planner session, with the note "Execute escalation: planner judgments and
  owner's read (design D6)", at `cf522758`. The escalation is recorded in
  `C/evidence.md` under the same heading.
- **Kind:** the planned stop of design D6, not a failure and not a safety
  escalation. Tasks 5.2 onward need the planner's judgments and the owner's
  answers, and Change Execute may supply neither. It is the first escalation
  of this change. This section is outside the round count and uses no
  correction cycle, because the plan is not corrected.
- **Placement:** branch `change/account-for-mechanics-and-code`; base
  `9c653ade`; tip `cf522758`; worktree clean. Governance frame unchanged:
  GOVERNED, target `account-for-mechanics-and-code`, entry
  `osgk-change-initiate`, roadmap `action-framework-conversion`.
- **`main` has moved** to `d2c3a6bc` (the `report-only-ci` change of roadmap
  `test-suite-standards`). It touched `.github/workflows/tests.yml`,
  `docs/testing.md`, the `repository-test-limits` specification, that
  roadmap's file and that change's archive. None is a write path of this
  change. The inventory reads its sources at `cda53e58`, as `M/README.md`
  says, so the cited lines of `docs/testing.md` are those of that commit.
- **Plan:** unchanged since `cda53e58`. `openspec validate --strict` passes.
  The CLI shows 10 of 17 tasks done (1.1 to 1.4, 2.1 to 2.3, 3.1, 4.1 and
  5.1).
- **Delivery so far** (from `C/evidence.md` and `M/progress.md`):
  - Sitting 0 collected the units. S1 to S5 each ran once on
    `claude-bridge/claude-opus-5-5` at high. Five of the seven launches are
    used.
  - The script's `--check join` exits 0 at `cf522758` in all seven
    sections, with 998 rows that need a home: 231 `M`, 43 `FN`, 247 `K`,
    57 `P`, 417 `T` and 3 `X`. 304 are marked `single` and 694 `open`.
  - S4 wrote 32 questions and 85 held candidates. S5 listed 60 audit items,
    28 material and 32 minor, and replayed one real completion in 39 rows.
- **Practice archive:** `whitespace-failed`, with one finding:
  `M/README.md:95: new blank line at EOF`. It is a defect in the script's
  output, not in the plan. Design D2's whitespace normalization covers it at
  task 7.1, and the practice archive must pass at task 7.4. It is recorded
  here as not passed at this commit, and it is not waived.

### What the planner read, and in what order

1. `M/README.md`, `M/progress.md`, `M/brief.md`, `M/audit.md` and
   `M/for-owner.md` in full, and `M/replay.md` to row RP20 with the audit's
   account of the rest.
2. Every open row of `M/candidates.md` with its row in the facts file: all
   138 `M`, 33 `FN`, 199 `K` and 57 `P` rows, and the 38 `T` rows whose code
   has both kept and dropped rows. The other open `T` rows follow their code
   rows by the rule in J29.
3. The sources, where a question needed them: `roadmap.md:36-46`, `:70-100`,
   `:570-590` and `:786-816`; `drafts/routing.md:486-536` and `:762-772`;
   `drafts/routing.mapping.md:316-331`; `drafts/sessions.md:42-46`,
   `:260-274`, `:445-451`, `:494-512`, `:617`, `:631-662`, `:686-700` and
   `:735-742`; `drafts/sessions.mapping.md:345` and `:916`;
   `drafts/complete.md:53-74`; `framework.md` at the Definitions of
   `openspec-archive-rehearsal`, `github-repository-policy`, `integrate`,
   `model-roles`, `openspec-preflight`, `target-creation-check`,
   `integrate-paths`, `project-context` and `worktree`;
   `schema/action-schema.md:210-222`, `:256-275` and `:376-392`;
   `docs/rule-mechanics.md:60-95`; `index.ts:14-20`; and the kit code named
   in J33.
4. `M/opinions.md` was not opened before the judgments below were written
   and committed. What it changed is recorded in "Opinions, read after the
   judgments".

### Planner judgments

Written by the planner (Claude Fable 5.2, medium) on 2026-11-17, from the
facts files, the brief, the audit, the replay and the sources. Paths are
those of `M/brief.md`. A table's "Decided by" cell is what `homes.md`
carries for the row. `OA<n>` is the owner's answer to question `Q<n>`.

**How to read a recommendation.** For a question that holds a drop, a gap
for the session design or a conflict (Q1 to Q18), the home in the table is
the planner's recommendation, and it stands only with the owner's answer
`OA<n>`. Where the owner answers otherwise, the answer decides the rows it
names and this judgment decides the rest. A row marked `settled:` is a drop
that an owner direction already decides; the owner is not asked again.

**Principles used for every question.**

1. **The design text decides before today's code.** Where a draft or
   `framework.md` names a command, a fact or a rule for a read, a write or a
   check, that is the home. Today's code is then that home's source.
2. **A drop is the home only when the design replaces the thing or gives it
   no subject.** Code that a kept command still needs is kept with that
   command, even when no passage states the check yet. The held item then
   carries the missing sentence for A4b.
3. **No new helper where a fact with an observer does the work.** A step
   that reads the branch, the commit, the default branch, where a write
   lands or whether a checkout is another repository reads a fact (`FN10`
   to `FN14`, `FN41`, `FN42`), and today's kit already observes each one.
   So the candidate helpers H18 (Checkout state) and H21 (Repository
   identity check) are not added. H22 (Publication policy reader) is not
   added either: the policy moves into the project configuration, which
   `command:project-context` reads (`docs/rule-mechanics.md`,
   `work.publish-deliberately`). H20 (Idea state) is not added: it is `h:H6`
   Target state, "a target's kind and lifecycle position".
4. **Two new H items are added:** H17 Chain reader, for reads of a target's
   records at a named commit, and H19 Link inventory, for the link reads and
   rewrites of the archive. Neither has a command, a fact or an H item
   today, and the replay shows the second done by hand (RP22).
5. **A row that holds a read and a write takes the home of the part that is
   a fixed procedure.** A record draft is `framework`. A read of the same
   action's own records in the working tree is not a lookup.

#### J1 · Q1 Binding and per-message delivery

**Decided: `drop`, settled by the owner's direction.** The owner is not
asked again.

- `roadmap.md:86-93` (owner, 2026-11-15): "**No per-message hook.** This
  replaces the 2026-10-28 'scope check on every message' above: the check
  stays as a static rule the agent applies. … No tool guard on writes. A
  one-line reminder from the label is held in reserve, used only if the
  long-session proof fails." This answers the brief's "Not known": the later
  direction replaces the earlier one, and says so.
- `roadmap.md:41-43` (owner, 2026-10-28) had already dropped "the
  session-integrity binding".
- `roadmap.md:808-809` gives the binding's failure codes one disposition,
  "retired with the binding, when A6a retires it". A6a did
  (`drafts/routing.md:768`).
- The per-message scope check is not lost. It is the rule `routing.focus`,
  "Check before acting" (`drafts/routing.md:500`).
- K19 and K78 (the within-turn reminder) are dropped as code. The reserve
  rule `routing.focus-reminder` is separate design text. If design D8 of A6a
  adopts it, the Pi adapter builds it new from the label.
- K24 (the loaded-rules warning) is part of the delivery, and goes with it.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| K6 to K26, K30, K31, K65, K78 | `drop` | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |

#### J2 · Q2 Frame confirmation

**Recommended to the owner: drop the confirmation's own machinery, keep the
target checks in `admission`, and keep the five recovery classes.**

- The label takes the frame's place at cutover, and "none of today's
  routing runs beside the actions" (`drafts/routing.md:720`, `:722`;
  `roadmap.md:86-93`). The confirmation's transport, its history of
  `osgk.action` entries, its argument and result contracts, its routes and
  its generated catalogue have no subject in v2: 40 rows.
- K53 to K56 check the target itself: a valid identity, readable and
  unchanged sources, and placement. `admission` "checks that the current
  frame admits the action and the write (the target …), reading the records"
  (`framework.md:2385`), so they go there with Q4's rows. Their halves about
  the entry have no subject in v2 and are not carried.
- K5, the recovery classes. The roadmap names them (`roadmap.md:810-811`),
  the accepted specification states them, and the replay shows `retry-safe`
  doing its work (RP6, RP7). The recommendation is to keep the five classes
  as what an `osgk` command returns with a refusal. That is wider than
  today, where only the extension's own failures carry a class (audit item
  A41), so the held text H-M76 must say it is new, and the owner's answer
  covers the widening. The alternative is to drop the classes with the
  extension.
- K41, K43, K44, K45 and K47 are behaviours of the replacement Bash tool on
  calls that make no confirmation. They are decided with the tool (J6, OA6).

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| K5 | `helper` | the recovery classes, returned by an `osgk` command that refuses; held H-M76 | J2, OA2 |
| K32 to K40, K42, K46, K48 to K52, K57, K58, K79 to K87, K91, K94, K95, K110, K111, K197 to K199, K237 to K241 | `drop` | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K41, K43 to K45, K47 | `drop` | with the replacement Bash tool (`drafts/routing.md:492`) | J2, OA6 |
| K53 to K56 | `helper` | `command:admission` (`framework.md:2385`); held H-M78 | J2, OA2 |

#### J3 · Q3 Footer

**Decided: `drop`, settled.** Decision M4 removed footers
(`drafts/execute.mapping.md:138`). The owner answered on 2026-11-16 that A6b
decides whether a reply line is kept (`drafts/routing.mapping.md:326`), and
A6b decided: "No written state line. The label is the session's name in the
harness's list. A written line is added only if A4b's live test shows the
agent loses track without one" (`drafts/sessions.mapping.md:916`). K92
renders and checks today's footer, which that decision does not keep. If
A4b's live test brings a line back, it is new rule text and not this code.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| K92 | `drop` | `drafts/routing.mapping.md:326`; `drafts/sessions.mapping.md:916` | J3; settled: `drafts/routing.mapping.md:326` |

#### J4 · Q4 Target qualification

**Recommended to the owner: keep K99 to K105 in `admission`; drop K98.**
`admission` still has to find the target: its markers in the checkout and
every worktree, an archive beside an active copy, an archive-only change,
and placement. Held item H-M78 carries the sentence, widened as audit item
A49 asks. K98 maps an authorized entry to a target kind, and v2 has no
entry, so nothing is left to map.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| K98 | `drop` | `drafts/routing.md:720` | J4, OA4 |
| K99 to K105 | `helper` | `command:admission` (`framework.md:2385`); held H-M78 | J4, OA4 |

#### J5 · Q5 Progress guidance

**Recommended to the owner: keep the text as a static rule; drop the hook.**
The text is three sentences (`index.ts:18`): "During longer tool work,
briefly update the user on meaningful progress and what comes next. Do not
narrate routine tool calls. These updates are informational and do not
return control." The design puts every rule in the instruction file and adds
nothing at run time (`roadmap.md:86-93`), so the hook goes (P2, P4 in J12).
Whether the rule is kept always-on is A4b's to prove with the rule set; the
held item H-M75 carries the text, corrected as audit item A40 asks. The
alternative is to drop the guidance.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| K4 | `rule` | a static rule of the instruction file; held H-M75 | J5, OA5 |

#### J6 · Q6 Pi extension load guards and the Bash bridge

**Recommended to the owner: keep the extension entry and the compatibility
checks; drop the replacement Bash tool.**

- A kit extension stays, because `label` needs "a command or tool that a kit
  extension registers" (`drafts/sessions.md:657`). K1 is its entry.
- K2, K3, K116 and K118 check the Pi version and the bundled source, and
  K117 reports Pi's saved trust. `bin/pi-compatibility-preflight.mjs` runs
  the same checks outside the extension today. They are kept as the Pi
  adapter's compatibility check, with held item H-M79 corrected as audit
  item A46 asks.
- K27 registers a tool named `bash` in place of Pi's own. It exists to carry
  the confirmation and the binding, which go (J1, J2). The audit is right
  that the brief understates what else it does (A35, A51, A56): K28 refuses
  a Bash call while another is running, K29 refuses when Pi's settings
  cannot be read, and K43 and K44 add failure details to an aborted or timed
  out call. The replay hit two of these (RP6, RP14). They guard the
  replacement tool's own single-call state, and with Pi's own Bash tool back
  there is nothing for them to guard. What is lost is the kit's own wording
  of those two failures, and the refusal of parallel Bash calls, which Pi's
  own tool allows.
- The alternative is to keep a kit Bash tool in the Pi adapter. That would
  be a hook on every tool call, which the owner's direction of 2026-11-15
  rules out ("No tool guard").

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| K1 | `helper` | the kit extension behind `session` `label` (`drafts/sessions.md:657`) | J6, OA6 |
| K2, K3, K116 to K118 | `helper` | the Pi adapter's compatibility check (`bin/pi-compatibility-preflight.mjs`); held H-M79 | J6, OA6 |
| K27 to K29 | `drop` | with the replacement Bash tool (`drafts/routing.md:492`) | J6, OA6 |

#### J7 · Q7 Guards of today's action runtime

**Recommended to the owner: keep 26 rows as runtime guards; four rows go
with the frame confirmation.** `runtime.md:3-5` says the one runtime is the
kit's existing action runtime, and no design passage states its guards. The
guards on paths, schemas, the fact registry, platform path forms, records
and templates apply to any action, so they are kept, with held item H-M80
as their text. Which guard code the runtime work reuses is its own decision.
K62 (the source identity that resets the working state), K67 and K68 (the
frame and confirmation-result contracts) and K97 (the context envelope) have
only the confirmation and the binding as their subject, and go with them.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| K59 to K61, K63, K64, K66, K69 to K77, K88 to K90, K93, K96, K106 to K109, K112, K113 | `runtime-guard` | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K62, K67, K68, K97 | `drop` | `drafts/routing.md:720`, `:722` | J7, OA2 |

#### J8 · Q8 Installer and updater

**Recommended to the owner: keep, as a kit helper outside the actions.** No
design passage names installation, and v2 still has to be installed and
upgraded. The 23 updater rows go to a helper `kit-update` (held item H-M81,
completed as audit item A47 asks), and the Pi diagnostic it runs goes with
the Pi adapter's compatibility check (H-M79). Whether this roadmap builds
the helper is not known; the home says only where the behaviour lives.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| K160, K200 to K219, K221, K223 | `helper` | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K220, K228, K231 | `helper` | the Pi adapter's compatibility check (`bin/pi-compatibility-preflight.mjs`); held H-M79 | J8, OA8 |

#### J9 · Q9 OpenSpec runtime selection and store

**Recommended to the owner: keep the pinned runtime and its store behind
`openspec-preflight`; drop the Bash hook.**

- `openspec-preflight` "resolves the exact runtime" (`framework.md:2556`),
  and `openspec-archive` runs "the kit's exact-version runtime entry"
  (`drafts/complete.md:268`). The audit is right that S4 missed both
  passages (A36). The store, its preparation, the descriptor checks, the
  Windows handling, `osgk runtime exec` and `bin/openspec-native.mjs` are
  that runtime, so eight rows are kept, with held item H-M82.
- K119 is the shell hook that makes a bare `openspec` typed in Bash reach
  the pinned runtime. It is installed by the replacement Bash tool's spawn
  hook (K45), which goes (J6). In v2 the commands call the pinned entry
  themselves. What is lost: an agent that types `openspec` by hand gets
  whatever is on `PATH`.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| K119 | `drop` | with the replacement Bash tool (`drafts/routing.md:492`) | J9, OA9 |
| K120 to K125, K196, K222 | `helper` | `command:openspec-preflight` (`framework.md:2556`), the exact-version runtime entry (`drafts/complete.md:268`); held H-M82 | J9, OA9 |

#### J10 · Q10 Line-ending tolerance

**Recommended to the owner: keep, in the practice archive.** The practice
archive is where the kit compares text, and it stops on mixed line endings
today (K247, T211, T225). Held item H-M83 adds the sentence, corrected as
audit item A48 asks: the practice archive blocks on mixed line endings and
reads CR LF as LF.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| K114 | `helper` | `command:openspec-archive-rehearsal` (`framework.md:2539`); held H-M83 | J10, OA10 |

#### J11 · Q11 Local residue

**Recommended to the owner: drop.** No kit code imports
`lib/local-residue.mjs` (`code-parts.md`, P32). `branch-cleanup` states its
own guards (`framework.md:2402`) and does not use this file. Its five tests
go with it.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| K115 | `drop` | no kit code imports it (`code-parts.md`, P32) | J11, OA11 |

#### J12 · Q12 Extension parts with a session-design gap

**Recommended to the owner: no part is returned to A6b.** Each part follows
the decision on its code.

- The binding, the delivery, the context hook, the lifecycle hooks and the
  loaded-rules check are dropped, settled as in J1. The design chose to have
  no per-request operation (`roadmap.md:86-93`), so `gap-a6b` would reopen
  what the owner closed.
- P2 and P4 follow J5: the text becomes a static rule and the hook goes.
- P6 follows J2: the recovery classes move into the `osgk` commands.
- P7, P8, P11, P19, P23, P24 and P26 are the confirmation's failure details,
  envelope and transport, and follow J2. Under Pi, `start` reads the
  caller's own reference from `PI_SESSION_ID` (`drafts/sessions.md:637`),
  so the envelope of P11 is not needed for it.
- P18, P20, P21, P22 and P25 are the replacement Bash tool, and follow J6.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| P2, P4 | `dropped` | the text moves to a static rule (K4); the hook goes | J12, OA5 |
| P6 | `osgk-command` | the recovery classes, returned by an `osgk` command that refuses (K5); held H-M76 | J12, OA2 |
| P7, P8, P11, P19, P23, P24, P26 | `dropped` | `drafts/routing.md:720`, `:722` | J12, OA2 |
| P9, P10, P12 to P17 | `dropped` | `roadmap.md:86-93`; `drafts/routing.md:768` | J12; settled: `roadmap.md:86` |
| P18, P20 to P22, P25 | `dropped` | with the replacement Bash tool (`drafts/routing.md:492`) | J12, OA6 |

#### J13 · Q13 Paseo host limit and other session-design gaps

**Recommended to the owner: no part is returned to A6b; all go behind the
session interface.** S4 searched for "Linux" and `PASEO_HOST` and found no
passage. The design states these in other words:

- K153 is the memory check before a start, not a host limit (audit item
  A43). `start` refuses "a host with too little free memory for one more
  session" (`drafts/sessions.md:502`), and the Paseo table marks it "proven
  by today's kit" (`:713`).
- The host limit of K162, K177 and K184 is the rule "A session on another
  host is a limit: report it with the packet, and never reach that host
  through other tools" (`drafts/sessions.md:274`). The adapter keeps the
  refusal, with held item H-M84 rewritten to cite it.
- Making a workspace (P35 to P38, P40) is layouts L1 and L5: "The workspace
  is made when the target gets its planner session", and the fallback
  workspace is "made as today" (`drafts/sessions.md:735-739`).
- P29 and P30 put the Paseo agent id into the invocation record. In v2 the
  session reference is read by the adapter and written to the record header
  and a commit trailer (`drafts/sessions.md:475`, `:710`).
- P39 is layout L6 (J15). P43 is the pair check of `start` (`:707`). P48 is
  the host limit. P54 follows J16.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| K153 | `helper` | `command:session` `start` (`drafts/sessions.md:502`, `:713`) | J13, OA13 |
| K162, K177, K184 | `helper` | `command:session`, the Paseo adapter (`drafts/sessions.md:274`, `:688`); held H-M84 | J13, OA13 |
| P29, P30 | `paseo-adapter` | the caller's own reference, read at `start` (`drafts/sessions.md:710`) and written to the record header and the commit trailer (`:475`) | J13, OA13 |
| P35 to P38, P40 | `paseo-adapter` | `start`, which makes or finds the workspace (layouts L1 and L5, `drafts/sessions.md:735-739`) | J13, OA13 |
| P39 | `paseo-adapter` | layout L6 (`drafts/sessions.md:740`), behind `command:branch-cleanup` | J13, OA15 |
| P43 | `paseo-adapter` | `start`, the pair check (`drafts/sessions.md:707`) | J13, OA13 |
| P48 | `paseo-adapter` | the adapter's own limit (`drafts/sessions.md:274`); held H-M84 | J13, OA13 |
| P54 | `paseo-adapter` | `wait` and `close` (`drafts/sessions.md:718-729`) | J13, OA16 |

#### J14 · Q14 Conflict: reading labels to find sessions

**Recommended to the owner: the design wins.** "No adapter's titles, names
or labels are ever read as the record" (`drafts/sessions.md:623`), and a
target's sessions are found "from the target's commits" (`:473`). The owner
gave this direction for A6b (`drafts/sessions.md:617`). Today's label code
becomes the source of `session` `find`, `return` and `label`, where a Paseo
label is a copy that lists candidates. What is lost: the label lookup as the
record, and the same-folder requirement of K168, since the planner session
works in the primary checkout (`drafts/sessions.md:717`).

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| K163, K168, K169, K175, K179 | `helper` | `command:session` `find`, `return` and `label` (`drafts/sessions.md:473`, `:623`, `:717`) | J14, OA14 |

#### J15 · Q15 Conflict: preserving Paseo workspaces

**Recommended to the owner: no real conflict; `branch-cleanup` keeps the
check, and the Paseo adapter supplies the list.** Layout L6 settles it: "A
workspace that a person made or keeps, with its worktree and its held
branch, is reported and preserved … `branch-cleanup` removes with Git only
a worktree that no workspace holds" (`drafts/sessions.md:740`). So K132
stays a guard of `branch-cleanup`, and its Paseo call (P39) sits in the
adapter. Under another harness the same guard asks that harness's adapter.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| K132 | `helper` | `command:branch-cleanup` (`framework.md:2402`), with the workspace list from the Paseo adapter (layout L6, `drafts/sessions.md:740`) | J15, OA15 |

#### J16 · Q16 Conflict: saved review state

**Recommended to the owner: the design wins.** "The interface keeps no list
or index of sessions" (`drafts/sessions.md:473`; owner, "No stored session
index", `:617`). The state files of K187 are such a store, and are dropped.
Waiting again (K188) is `session` `wait`, which finds the reviewer session
from its reference and the records. What is lost: a review wait that timed
out is resumed from the session reference, not from a saved file. Whether
that works for a review that outlives the ten-minute ceiling is proved when
the runtime builds the adapter.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| K187 | `drop` | `drafts/sessions.md:473` | J16, OA16 |
| K188 | `helper` | `command:session` `wait` (`drafts/sessions.md:718-720`) | J16, OA16 |

#### J17 · Q17 Class of the extension's entry, imports and project check

**Recommended to the owner: keep.** P1 and P5 are the imports and entry of
the kit extension that `label` needs (`drafts/sessions.md:657`). P3, the
project check, runs outside Pi in `bin/pi-compatibility-preflight.mjs`
today, and moves there.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| P1, P5 | `pi-adapter` | `label` (`drafts/sessions.md:657`) | J17, OA17 |
| P3 | `osgk-command` | `bin/pi-compatibility-preflight.mjs` (K228); held H-M79 | J17, OA17 |

#### J18 · Q18 Session-handoff checks and Paseo parts

**Recommended to the owner: keep; move behind `osgk session` and the Paseo
adapter.** "At cutover the session interface, `osgk session`, takes the
place of today's session helper. Its `start` replaces the helper's `start`"
(`drafts/sessions.mapping.md:345`), and "the runtime builds it from today's
helper" (`drafts/sessions.md:699`). A7's "until A6b designs them" is about
which code runs before cutover, not a drop.

- The checks of launcher, title, launch, source session, packet, placement
  and close go to `command:session`, with held item H-M85 for the checks the
  Definition does not state yet.
- K156 validates the pair against the live inventory, which `model-roles`
  states (`framework.md:2505`).
- K148 to K150, K226 and K227 make and check the worktree's workspace, which
  is `command:worktree` ("for a Paseo-bound session, provisions or reuses
  its workspace", `framework.md:2709`).
- Four parts are retired: P28 and P31 with the confirmation (J2), P32 with
  local residue (J11), and P56 and P57, which are fixed text that names
  Paseo and make no Paseo call.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| K144, K145, K151, K152, K157, K158, K164 to K167, K170 to K174, K176, K178, K180, K224, K225 | `helper` | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K148 to K150, K226, K227 | `helper` | `command:worktree` (`framework.md:2709`; layout L5, `drafts/sessions.md:739`) | J18, OA18 |
| K156 | `helper` | `command:model-roles` (`framework.md:2505`) | J18, OA18 |
| P27 | `paseo-adapter` | `start`, the caller's own reference (`drafts/sessions.md:710`) | J18, OA18 |
| P28, P31 | `retired` | `drafts/routing.md:720`, `:722` | J18, OA2 |
| P32 | `retired` | no kit code imports the file (K115) | J18, OA11 |
| P33, P34, P42, P45, P47 | `paseo-adapter` | `start` (`drafts/sessions.md:705-713`) | J18, OA18 |
| P41, P55 | `paseo-adapter` | the nine operations (`drafts/sessions.md:462`, `:694`) | J18, OA18 |
| P44, P50 | `paseo-adapter` | `label` and `find`; a Paseo label is a copy and never the record (`drafts/sessions.md:623`) | J18, OA14 |
| P46, P51 | `paseo-adapter` | `send` and `return` (`drafts/sessions.md:716-717`) | J18, OA18 |
| P49 | `paseo-adapter` | `close` (`drafts/sessions.md:728-729`) | J18, OA18 |
| P52, P53 | `paseo-adapter` | `start` and `wait` (`drafts/sessions.md:705-720`) | J18, OA18 |
| P56, P57 | `retired` | fixed text that names Paseo; it makes no Paseo call | J18, OA18 |

#### J19 · Q19 Steps: idea.intent, idea.research, research.execute, idea.propose-sequence

**Decided.** By the principles above. M12 is `not-mechanical`: the step
compares the entry it has just written with what the owner approved, and
names no lookup. M20 starts sessions and waits, which is `session`. M231
reads a field of a disposition entry by kind, which is `h:H9`.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| M1 | `fact` | FN2, FN3 | J19 |
| M2 | `fact` | FN1 | J19 |
| M3 | `design-command` | `command:openspec-show` (`framework.md:2573`) | J19 |
| M7, M9 | `design-command` | `command:follow-up` (`drafts/routing.md:648`) | J19 |
| M12 | `not-mechanical` | the step compares the entry it has just written with what the owner approved; no lookup is named | J19 |
| M16, M25 | `framework` | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`) | J19 |
| M20 | `design-command` | `command:session` (`drafts/sessions.md:462`), `start` and `wait` | J19 |
| M231 | `h-existing` | `h:H9` Ledger query (`docs/rule-mechanics.md:78`) | J19 |

#### J20 · Q20 Steps: change.propose and change.write

**Decided.** M30 is the overlap check of `h:H3`. M34 and M39 are writes that
the step declares (`Mutates`) and the route commits. M37 reads the proposal
and design "at their approval commit", which is H17.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| M29 | `design-command` | `command:openspec-show` (`framework.md:2573`) | J20 |
| M30 | `h-existing` | `h:H3` Concurrent-work overlap (`docs/rule-mechanics.md:81`) | J20 |
| M32 | `fact` | FN5 | J20 |
| M34, M39 | `framework` | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`) | J20 |
| M37 | `h-new` | H17 Chain reader (`helpers.md`) | J20 |
| M40 | `fact` | FN8 | J20 |

#### J21 · Q21 Steps: change.execute and the worker

**Decided.** M43 and M47 read the plan or the delivered state at a named
commit (H17). M46 reads one entry of the archived ledger by kind (`h:H9`).
M58 reads the packet that `session` `start` delivers.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| M43, M47 | `h-new` | H17 Chain reader (`helpers.md`) | J21 |
| M44 | `fact` | FN6, FN8 | J21 |
| M45, M56, M225 | `framework` | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`) | J21 |
| M46 | `h-existing` | `h:H9` Ledger query (`docs/rule-mechanics.md:78`) | J21 |
| M48, M223 | `fact` | FN8 | J21 |
| M50 | `design-command` | `command:follow-up` (`drafts/routing.md:648`) | J21 |
| M53 | `design-command` | `command:session` (`drafts/sessions.md:462`), `read` | J21 |
| M58 | `design-command` | `command:session` (`drafts/sessions.md:462`), `start`, which delivers the packet | J21 |
| M104 | `not-mechanical` | the fixture commits are the check's own work in a scratch copy, not a record of the change | J21 |

#### J22 · Q22 Steps: change.complete

**Decided.**

- The practice archive and the pre-integration check are commands of today's
  kit (`bin/openspec-archive-rehearsal.mjs`, `lib/integration-check.mjs`).
  The evidence is the code and its tests (K140 to K143, K242 to K247), not
  "proven in daily use", which the audit rightly calls unsourced (A52).
- `openspec-archive` stays a `design-command`. The command as defined rolls
  back on failure and writes the working tree only
  (`drafts/complete.md:268-271`), and no kit command does that. The audit is
  right that part of it exists: `bin/openspec-native.mjs archive` runs
  OpenSpec's archive through the pinned entry (A32). `helpers.md` is
  corrected to "in part".
- M65 and M71 are the link inventory, H19. It is done by hand today (RP22).
- M64 reads the difference from the delivery commit and the task counts,
  which are facts.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| M60 | `h-new` | H17 Chain reader (`helpers.md`) | J22 |
| M62, M110 | `framework` | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`) | J22 |
| M63, M67, M75 | `design-command` | `command:follow-up` (`drafts/routing.md:648`) | J22 |
| M64 | `fact` | FN8, and the fact added for audit item A22 | J22 |
| M65, M71 | `h-new` | H19 Link inventory (`helpers.md`) | J22 |
| M66 | `kit-command` | `command:openspec-archive-rehearsal` (`framework.md:2539`) and `command:integration-check` (`drafts/complete.md:242`) | J22 |
| M68, M70, M106 to M108 | `kit-command` | `command:openspec-archive-rehearsal` (`framework.md:2539`) | J22 |
| M69, M115, M116 | `design-command` | `command:openspec-archive` (`drafts/complete.md:259`) | J22 |
| M72, M113, M114 | `kit-command` | `command:integration-check` (`drafts/complete.md:242`) | J22 |
| M74 | `fact` | FN14 | J22 |
| M226 | `design-command` | `command:admission` (`framework.md:2385`); held H-K1 | J22 |
| M228 | `kit-command` | `command:integrate` (`framework.md:2471`) | J22 |

#### J23 · Q23 Steps: the review actions

**Decided.** M85 is the delivery diff against the baseline with the ledger
labels, which is `h:H12`. M92 and M94 read open lines and the round count
(`h:H9`). M100 derives an idea's state from its records (`h:H6`). M90 reads
what `reviewer-dispatch` freezes. Its saved state is decided in J16 and does
not change this row.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| M76, M80 | `h-new` | H17 Chain reader (`helpers.md`) | J23 |
| M77, M86, M95, M222 | `framework` | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`) | J23 |
| M78 | `fact` | FN1 | J23 |
| M85 | `h-existing` | `h:H12` Review preflight facts (`docs/rule-mechanics.md`) | J23 |
| M90 | `kit-command` | `command:reviewer-dispatch` (`framework.md:2641`) | J23 |
| M92, M94 | `h-existing` | `h:H9` Ledger query (`docs/rule-mechanics.md:78`) | J23 |
| M98 | `design-command` | `command:record-header` (`framework.md:55`) | J23 |
| M100 | `h-existing` | `h:H6` Target state (`docs/rule-mechanics.md`) | J23 |
| M102, M103, M224 | `design-command` | `command:execution-stop` (`drafts/review.md:384`) | J23 |

#### J24 · Q24 Steps: routing items and H-A1d-1

**Decided.** H-A1d-1 is answered by naming what carries each of its three
parts:

- **Writing a follow-up file for the `ideas` branch from a checkout on
  another branch** stays the helper item H-A1d-1 itself, to build, as the
  write side of `osgk follow-up` (M126, M159, M215, M216). The route's
  command commits what it wrote (`framework`, M219).
- **Follow-ups written and not yet committed** are a fact (`FN37`), observed
  by H-A1d-1 through `follow-up list` (J28).
- **Publishing the `ideas` branch** is `h:H14` Checkpoint publish and
  receive, under the publication policy of `FN30` (M218, and M221 in J25).

How the helper writes a file for a branch that is not checked out is not
designed here or anywhere. It is left to whoever builds the helper, and
`helpers.md` says so.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| M117 | `fact` | FN1 | J24 |
| M122, M124, M148 | `not-mechanical` | the text names no file, record or Git read or write | J24 |
| M123, M130, M145, M146, M152, M153, M157, M158 | `design-command` | `command:follow-up` (`drafts/routing.md:648`) | J24 |
| M125 | `fact` | FN42 | J24 |
| M126, M159, M215, M216 | `h-existing` | `h:H-A1d-1` (`drafts/routing.mapping.md:320`) | J24 |
| M127 | `fact` | FN9 | J24 |
| M131, M134, M138, M149, M151, M161 | `design-command` | `command:session-label` (`drafts/routing.md:685`) | J24 |
| M132, M219 | `framework` | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`) | J24 |
| M135, M137 | `fact` | FN10 | J24 |
| M136 | `kit-command` | `command:target-creation-check` (`framework.md:2692`) | J24 |
| M139 | `design-command` | `command:admission` (`framework.md:2385`) | J24 |
| M150 | `fact` | FN6 | J24 |
| M154 | `design-command` | `command:record-header` (`framework.md:55`) | J24 |
| M218 | `h-existing` | `h:H14` Checkpoint publish and receive (`docs/rule-mechanics.md`), under the policy of FN30 | J24 |
| M220 | `design-command` | `command:session` (`drafts/sessions.md:462`), the packet | J24 |

#### J25 · Q25 Steps: session items

**Decided.** The nine operations carry the session reads and writes. M171 is
the placement check where a write lands, which `command:worktree` makes.
M195, M197, M198 and M229 are `branch-cleanup`, including the fast-forward
of the local default branch.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| M170 | `fact` | FN8, FN22 | J25 |
| M171 | `kit-command` | `command:worktree` (`framework.md:2709`) | J25 |
| M172 | `fact` | FN41 | J25 |
| M173, M175, M177, M180, M185, M187, M196, M201 to M214 | `design-command` | `command:session` (`drafts/sessions.md:462`) | J25 |
| M184 | `fact` | FN29 | J25 |
| M186 | `fact` | FN10 | J25 |
| M188 | `design-command` | `command:admission` (`framework.md:2385`) | J25 |
| M192 | `fact` | FN8 | J25 |
| M195, M197, M198, M229 | `kit-command` | `command:branch-cleanup` (`framework.md:2402`) | J25 |
| M199 | `fact` | FN42 | J25 |
| M221 | `h-existing` | `h:H14` Checkpoint publish and receive (`docs/rule-mechanics.md`) | J25 |

#### J26 · Q26 Facts the design defines: which observer

**Decided.** Where today's code runs the very reading the fact names, the
observer exists: `git.changes` (O14 runs the same `git status` command) and
`plan.progress` (O24 reads `openspec instructions apply --json`). The
design's commands `git-changes` and `openspec-apply-instructions` are built
from them. O18 reads no spec list and no task status, and O23 reads no
evidence labels, so `project.inventory` and `plan.artifacts` keep the
design's unbuilt commands. `idea.summary` stays a fact, as `framework.md:2245`
defines it, read from the record field by the action command.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| FN1 | `observer-h` | the record field `idea` › intent.summary, read by the action command (`framework.md:2251`); held H-M65 | J26 |
| FN2 | `observer-h` | `command:project-context` (`framework.md:2607`) | J26 |
| FN6 | `observer-exists` | O14 | J26 |
| FN7 | `observer-h` | `command:plan-readiness` (`framework.md:2590`) | J26 |
| FN8 | `observer-exists` | O24 | J26 |

#### J27 · Q27 Git and session facts with several observers

**Decided.** One observer for each fact. The Git facts keep the reading
that today's runtime already exposes as a fact (O11, O13) or that matches
the design's sentence (O49 runs `git remote set-head origin --auto` when
`origin/HEAD` is unset, as `drafts/sessions.md:504` asks). The other
readings of the same fact call it. The session facts keep `session`,
because today's observers read labels or the envelope, which go (J2, J14).
FN13 is not a separate fact: `git.changes` gives it. For FN23, the replay
shows that finding a session's file from its Paseo agent id has no observer
today (A29); that is part of the adapter's `read`.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| FN10 | `observer-exists` | O11 | J27 |
| FN11 | `observer-exists` | O13 | J27 |
| FN12 | `observer-exists` | O49 | J27 |
| FN13 | `not-a-fact` | `fact:git.changes` gives it (FN6) | J27 |
| FN14 | `observer-exists` | O38 | J27 |
| FN18 | `observer-h` | `command:session`, through the adapter (`drafts/sessions.md:475`, `:710`) | J27 |
| FN20 | `observer-h` | `command:session` `find` (`drafts/sessions.md:573`) | J27 |
| FN22 | `observer-h` | `command:session` `find` and `wait` (`drafts/sessions.md:573`) | J27 |
| FN23 | `observer-h` | `command:session` `read` (`drafts/sessions.md:324`) | J27 |
| FN29 | `observer-exists` | O46 | J27 |
| FN40 | `observer-exists` | O36 | J27 |
| FN41 | `observer-exists` | O40 | J27 |
| FN42 | `observer-exists` | O50 | J27 |
| FN43 | `observer-exists` | O19 | J27 |

#### J28 · Q28 Admission, record and review facts

**Decided.** What `admission` checks is observed by `admission`. A count or
a search across ledger entries is `h:H9`, because that is where an agent
reading by hand goes wrong. A value that one entry holds and the step
already reads is not a fact (FN24, FN32). FN28: `execution-stop` observes
whether the execution is live, and its Definition does not say from what.
The design needs that sentence, and F1 adds a held item for it: the command
reads the change's worker sessions through `session` `find`. FN30: the
publication policy is read with the project configuration by
`project-context`, and F1 adds a held item that says so.

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| FN15, FN16 | `observer-h` | `command:admission` (`framework.md:2385`) | J28 |
| FN17 | `observer-h` | `command:admission` (`framework.md:2385`); held H-K1 | J28 |
| FN24 | `not-a-fact` | the Profile and Context are fields of the action card that the route's command renders; the pair comes from `command:model-roles` | J28 |
| FN25, FN27, FN38 | `observer-h` | `h:H9` Ledger query (`docs/rule-mechanics.md:78`) | J28 |
| FN26 | `observer-h` | `h:H12` Review preflight facts (`docs/rule-mechanics.md`) | J28 |
| FN28 | `observer-h` | `command:execution-stop` (`drafts/review.md:384`) | J28 |
| FN30 | `observer-h` | `command:project-context` (`framework.md:2607`) | J28 |
| FN31 | `observer-exists` | O39 | J28 |
| FN32 | `not-a-fact` | the result and its tree id are in the evidence and completion entries, which the step reads | J28 |
| FN37 | `observer-h` | `h:H-A1d-1` (`drafts/routing.mapping.md:320`) | J28 |
| FN39 | `observer-h` | `h:H6` Target state (`docs/rule-mechanics.md`) | J28 |

#### J29 · Q29 Tests of code with a drop candidate

**Decided by rule; each row follows its code.** The rule, in order:

1. Every `K` or `P` row the test's behaviour rests on is a drop: the test is
   `retired-with-code`, and the locator names those rows.
2. A kept row is carried by a command or rule that a draft defines: the test
   is `covered`, and the locator names it.
3. A kept row has only held text (a runtime guard, or the helpers of H-M75,
   H-M76, H-M79 and H-M81): the test is `gap`, kind `design`, until A4b adopts the
   held item.

For the 36 rows whose candidates name both kept and dropped rows, the
planner read the Behaviour cell and chose the rows the behaviour rests on.
The table shows them with those rows only. Where an owner answer changes
the home of a `K` or `P` row, the tests that name it follow by the same
rule. "Decided by" for every row of this table is J29 and the decision of
the rows its locator names.

| Rows | Home | Locator |
|---|---|---|
| T42, T82 | `covered` | `command:admission` (K55, K100, K102) |
| T44, T74 | `covered` | `command:admission` (K100 to K102, K104) |
| T61 | `covered` | `command:admission` (K100 to K102) |
| T73 | `covered` | `command:admission` (K100, K102) |
| T76 | `covered` | `command:admission` (K100, K101) |
| T83 | `covered` | `command:admission` (K53) |
| T86 | `covered` | `command:admission` (K104, K105) |
| T87 | `covered` | `command:admission` (K103, K105) |
| T139 | `covered` | `command:admission` (K99) |
| T159 | `covered` | `command:worktree`, held H-M79 (K117, K149, K226, K227) |
| T187 to T190 | `covered` | `command:openspec-archive-rehearsal` (K114) |
| T201 | `covered` | `command:openspec-archive-rehearsal`, `command:openspec-preflight` (K123, K124, K242) |
| T214 | `covered` | `command:openspec-archive-rehearsal`, `command:openspec-preflight` (K123, K124, K243 to K245) |
| T216 | `covered` | `command:openspec-archive-rehearsal`, `command:openspec-preflight` (K124, K242 to K245) |
| T217 | `covered` | `command:integration-check`, `command:openspec-archive-rehearsal`, `command:openspec-preflight` (K124, K142, K242) |
| T241 | `covered` | `command:openspec-preflight` (K121) |
| T242 | `covered` | `command:openspec-preflight` (K123, K124) |
| T243 | `covered` | `command:openspec-preflight` (K122) |
| T245 | `covered` | `command:openspec-preflight` (K124) |
| T246 | `covered` | `command:openspec-preflight` (K121 to K123) |
| T288 | `covered` | `command:openspec-preflight`, held H-M79 (K228, K230) |
| T19 | `gap` | `design`; K64, K69, kept as runtime guards (held H-M80) |
| T43 | `gap` | `design`; K60, K61, K76, K93 (held H-M80) |
| T45, T75 | `gap` | `design`; K60, K107 (held H-M80) |
| T55 | `gap` | `design`; K109 (held H-M80) |
| T56 | `gap` | `design`; K88 (held H-M80) |
| T60 | `gap` | `design`; K59, K109 (held H-M80) |
| T63 | `gap` | `design`; K60, K61, K63 (held H-M80) |
| T67 | `gap` | `design`; K70 to K75, kept as runtime guards (held H-M80) |
| T69 | `gap` | `design`; K60, K61, K76, K93, K109 (held H-M80) |
| T70, T90 | `gap` | `design`; K60, K61, kept as runtime guards (held H-M80) |
| T72 | `gap` | `design`; K69, kept as runtime guards (held H-M80) |
| T85 | `gap` | `design`; K76 (held H-M80) |
| T88 | `gap` | `design`; K72, K109, K112, kept as runtime guards (held H-M80) |
| T127 | `gap` | `design`; K200 to K221 (held H-M79, held H-M81) |
| T129 | `gap` | `design`; K60, K61, K112 (held H-M80) |
| T134 | `gap` | `design`; K93, kept as runtime guards (held H-M80) |
| T137 | `gap` | `design`; K112 (held H-M80) |
| T244 | `gap` | `design`; K113 (held H-M80) |
| T248 | `gap` | `design`; K206 (held H-M81) |
| T252 | `gap` | `design`; K1 |
| T256 | `gap` | `design`; K220 (held H-M79) |
| T257, T272 | `gap` | `design`; K201 (held H-M81) |
| T258 | `gap` | `design`; K205, K206 (held H-M81) |
| T259 | `gap` | `design`; K202, K204 (held H-M81) |
| T260 | `gap` | `design`; K200, K204, K217 (held H-M81) |
| T261 | `gap` | `design`; K201 to K203 (held H-M81) |
| T262 | `gap` | `design`; K216 (held H-M81) |
| T263, T268 | `gap` | `design`; K207, K213 (held H-M81) |
| T264 | `gap` | `design`; K60, K61, K207 to K209 (held H-M80, held H-M81) |
| T265 | `gap` | `design`; K207, K209 (held H-M81) |
| T266 | `gap` | `design`; K213 (held H-M81) |
| T267 | `gap` | `design`; K213, K214 (held H-M81) |
| T269 | `gap` | `design`; K200, K213, K219 (held H-M81) |
| T270 | `gap` | `design`; K213, K216 (held H-M81) |
| T271 | `gap` | `design`; K221 (held H-M81) |
| T277 | `gap` | `design`; K5 (held H-M76) |
| T283, T284 | `gap` | `design`; K1 to K4 (held H-M75, held H-M79) |
| T285 | `gap` | `design`; K1 to K4, K118 (held H-M75, held H-M79) |
| T286 | `gap` | `design`; K228 (held H-M79) |
| T287, T289 | `gap` | `design`; K228, K231 (held H-M79) |
| T290 | `gap` | `design`; K231 (held H-M79) |
| T291 | `gap` | `design`; K116, K228 (held H-M79) |
| T292 to T294 | `gap` | `design`; K117 (held H-M79) |
| T1 | `retired-with-code` | K48 to K52, K197, K198 |
| T2, T9, T36, T53 | `retired-with-code` | K6 to K47, K79 |
| T3, T7, T10 to T12, T14, T15, T20, T21, T23, T24, T26 to T32, T37, T39, T46, T47, T49, T50, T52, T62, T78 to T80, T91, T92, T274 to T276, T278 to T282 | `retired-with-code` | K6 to K47 |
| T4 | `retired-with-code` | K29 |
| T5 | `retired-with-code` | K27 to K29, K119 |
| T6 | `retired-with-code` | K35, K62 |
| T8 | `retired-with-code` | K32, K34, K43, K44 |
| T13 | `retired-with-code` | K237, K241 |
| T16, T273 | `retired-with-code` | K62 |
| T17, T59 | `retired-with-code` | K97 |
| T18 | `retired-with-code` | K27, K50, K52, K58, K91, K94 |
| T22 | `retired-with-code` | K22 |
| T25 | `retired-with-code` | K22, K58 |
| T33, T34, T77, T84 | `retired-with-code` | K58 |
| T35 | `retired-with-code` | K6 to K47, K79 to K87 |
| T38 | `retired-with-code` | K41 |
| T40, T41, T65 | `retired-with-code` | K6 to K47, K110 |
| T48 | `retired-with-code` | K6 to K47, K65 |
| T51 | `retired-with-code` | K52, K58 |
| T57 | `retired-with-code` | K95 |
| T58 | `retired-with-code` | K38, K84, K86, K87 |
| T64 | `retired-with-code` | K98 |
| T66 | `retired-with-code` | K48, K49 |
| T68 | `retired-with-code` | K51, K58 |
| T71 | `retired-with-code` | K6 to K47, K49 |
| T81 | `retired-with-code` | K78 |
| T89 | `retired-with-code` | K67 |
| T93 | `retired-with-code` | K110 |
| T94 | `retired-with-code` | K62, K110 |
| T95 | `retired-with-code` | K58, K92 |
| T96 | `retired-with-code` | K6 to K47, K97 |
| T133 | `retired-with-code` | K84 |
| T138 | `retired-with-code` | K237 to K241 |
| T191 to T195 | `retired-with-code` | K115 |

#### J30 · Q30 Tests of session and workspace code

**Decided by the rule of J29.** All of this code is kept behind
`command:session`, `command:worktree`, `command:model-roles` and
`command:reviewer-dispatch` (J13, J14, J16, J18), so the tests are
`covered` and are ported to the operations. T386 and T387 also touch the
saved state of K187, which is dropped (J16); their behaviour rests on the
kept rows. T255 tests the launchers `osgk` and `osgk.cmd` (K189), which no
draft names.

| Rows | Home | Locator |
|---|---|---|
| T145 | `covered` | `command:session` (K144) |
| T146 | `covered` | `command:session` (K145) |
| T147, T150, T151, T164 | `covered` | `command:worktree` (K149) |
| T148 | `covered` | `command:session`, `command:worktree` (K144, K149) |
| T154 | `covered` | `command:worktree` (K147, K226, K227) |
| T157 | `covered` | `command:worktree` (K148, K149) |
| T160 | `covered` | `command:worktree` (K149, K226, K227) |
| T161, T163 | `covered` | `command:worktree` (K150) |
| T162 | `covered` | `command:session`, `command:worktree` (K145, K150) |
| T301 | `covered` | `command:session` (K151, K152) |
| T302, T314, T317, T339, T354, T356, T362 to T370, T378, T394 | `covered` | `command:session` (K224, K225) |
| T304 | `covered` | `command:session` (K152, K165) |
| T305, T306, T310, T312, T316, T334, T336, T337, T343 to T351, T355, T357, T359 to T361, T372 to T374, T385, T387 to T390, T392 | `covered` | `command:session` (K152) |
| T308 | `covered` | `command:reviewer-dispatch`, `command:session` (K152, K181, K182, K186) |
| T309 | `covered` | `command:reviewer-dispatch`, `command:session` (K152, K186) |
| T311 | `covered` | `command:reviewer-dispatch`, `command:session` (K152, K182) |
| T313 | `covered` | `command:session` (K164, K165) |
| T318 | `covered` | `command:session` (K152, K165, K224, K225) |
| T320 | `covered` | `command:model-roles` (K156) |
| T321 | `covered` | `command:session` (K157) |
| T322 to T324 | `covered` | `command:session` (K158) |
| T328, T381 | `covered` | `command:session` (K162) |
| T333 | `covered` | `command:model-roles`, `command:session` (K159, K161, K162) |
| T335 | `covered` | `command:model-roles`, held H-M81 (K159, K160) |
| T338 | `covered` | `command:reviewer-dispatch`, `command:session` (K183 to K185) |
| T340 | `covered` | `command:session` (K153) |
| T341, T342 | `covered` | `command:session` (K153, K154) |
| T352 | `covered` | `command:session` (K177, K178) |
| T353 | `covered` | `command:session` (K152, K163, K169, K177, K179) |
| T358 | `covered` | `command:session` (K152, K224, K225) |
| T371 | `covered` | `command:session` (K166, K224, K225) |
| T375, T377, T379 | `covered` | `command:session` (K177, K180) |
| T376 | `covered` | `command:session` (K177, K179) |
| T380 | `covered` | `command:session` (K152, K177, K180) |
| T386, T393 | `covered` | `command:reviewer-dispatch`, `command:session` (K152, K185) |
| T391 | `covered` | `command:reviewer-dispatch`, `command:session` (K152, K182, K185) |
| T255 | `gap` | `design`; K189 |

#### J31 · Q31 Tests of documents and of OpenSpec itself

**Decided.**

| Rows | Home | Locator | Decided by |
|---|---|---|---|
| T54 | `gap` | `outside-conversion`: it checks this repository's `.editorconfig` and `.gitattributes` | J31 |
| T130, T142 to T144, T176 | `gap` | `design`: each checks the text of a kit standard or skill that the v2 instruction files replace, and no draft names a check of instruction text | J31 |
| T227 to T230 | `covered` | `command:openspec-archive` (`drafts/complete.md:259`), which relies on the OpenSpec archive behaviour these tests pin | J31 |

#### J32 · Q32 The state of H1 to H16

**Decided.** For `helpers.md` and, through A4b, `docs/rule-mechanics.md`:

| H item | State |
|---|---|
| H1 | Still listed. No row names it. |
| H2 | Covered by `command:plan-readiness` (`framework.md:2590`). |
| H3 | Still needed (M30). |
| H4, H7 | Renamed: merged into `osgk targets` (`docs/rule-mechanics.md:6-8`). The ideas part of H4 is `fact:idea.summary`. |
| H6 | Renamed with H4 and H7, and still needed: an idea's derived state (M100, FN39). |
| H5, H8, H10, H11 | Still listed. No row names them, and A4b decides whether to keep them. |
| H9 | Still needed (M46, M92, M94, M231, FN25, FN27, FN38, and the rows added for A5, A21 and A24). |
| H12 | Still needed (M85, FN26). |
| H13, H15 | Conditional, as `docs/rule-mechanics.md` says. No row names them. |
| H14 | Still needed (M218, M221). |
| H16 | Still needed. The replay used roadmap content protection by hand (RP19, RP26), and the practice archive has part of it (`--roadmap-file`, K242). |
| H-A1d-1 | Kept, with its three parts named in J24. |
| H17, H19 | Added (principle 4). |
| H18, H20, H21, H22 | Not added (principle 3). |

#### J33 · The rows marked `single`

**Accepted as a group, with three exceptions.**

The planner read the audit's part 6 (31 rows, two findings) and checked its
own sample against the sources. The sample was ranked by
`sha256("PLANNER-A1d-J-2026-11-17|" + row id)`, and the first rows of each
kind were taken.

| Kind | `single` rows | Checked here | Found |
|---|---|---|---|
| `M` | 93 | 12: M14, M23, M26, M33, M41, M49, M57, M88, M89, M147, M163, M200 | No wrong home. M14 and M89 also hold a read named by the step's `Against:` field, which the row's home does not carry. That is audit item A14. |
| `FN` | 10 | All 10: FN3, FN4, FN5, FN9, FN19, FN21, FN33 to FN36 | No wrong home. `code-observers.md` has no row that names a follow-up, a trailer, a sequence or a session label, and the kit code under `lib/` and `bin/` has no match for "trailer". |
| `K` | 48 | 10: K126, K133, K135, K139, K161, K193, K233, K235, K245, K247, each against its command's Definition in `framework.md` | No wrong home. K247's reason says the Definition states the behaviour; it states a whitespace policy and not mixed line endings. The home holds, with the sentence of H-M83 (J10). |
| `P` | 0 | None to check | |
| `T` | 150 | 12: T111, T123, T140, T168, T183, T211, T232, T247, T253, T319, T383, T401 | No wrong home. T211 is `covered` by the practice archive only with the sentence of H-M83, as K247. `.openspec-kit/distribution.txt` ships nothing under `scripts/` or `tests/`, which the four `outside-conversion` rows rest on. |
| `X` | 3 | All 3: X46, X122, X144, against the code | No wrong home. |

The error rate relied on: no wrong home in 47 rows checked here, and two
wrong marks in the audit's 31 (M109 and T116). Taken together that is 2 in
78, about 3%. Both errors are a second credible candidate that the row did
not weigh, not a wrong fact. That rate is low enough to accept every kind
as a group. Each `single` row takes the one candidate its line in
`candidates.md` gives, decided by J33.

The exceptions:

| Row | Home | Locator | Decided by |
|---|---|---|---|
| M109 | `design-command` | `command:admission` (`framework.md:2385`): the limits on an archived change are refusals of a write, and today's K103 already admits an archived change only for named work | J33, AU33 |
| T116 | `covered` | `command:integrate`, `command:branch-cleanup` and `command:session`; the mark becomes `open` | J33, AU34 |
| The review-step write rows (M14, M21, M36, M79, M89 and the others whose step has an `Against:` field) | `framework`, unchanged | The row's cell gains the `Against:` read (AU14) | J33, AU14 |

#### AU1 · A1 Fresh-context rule of `envelopeFor`

Accepted. F1 adds a `K` row for `index.ts:158-164`. Home: `drop`, with the
binding and the delivery it serves. Decided by: `J1; settled:
roadmap.md:86`.

#### AU2 · A2 Unprojected delivery marks the history uncertain

Accepted. F1 adds a `K` row for `index.ts:296`. Home: `drop`. Decided by:
`J1; settled: roadmap.md:86`.

#### AU3 · A3 Unreadable admission config file

Accepted. F1 corrects K153 to include the refusal of an unreadable or
unparseable file (`admission.mjs:39-40`). No new row; K153 keeps its home
(J13).

#### AU4 · A4 Rule references deduplicated

Accepted. F1 adds the clause to K76 (`governance-family.mjs:28`). No new
row; K76 keeps its home (J7).

#### AU5 · A5 Read of the earlier acceptance entry

Accepted. F1 adds an `M` row for `drafts/complete.md:30`. Home:
`h-existing`, `h:H9` Ledger query.

#### AU6 · A6 Routed owner questions

Accepted. F1 adds two `M` rows for `drafts/complete.md:35`. The read of the
routed blocker's options: home `fact`, FN38 (the open items routed to the
action). The write of `pre-integration check: waived` with the tree id:
home `framework`.

#### AU7 · A7 M62 leaves out the realized answer

Accepted. F1 corrects M62. Its home is unchanged (J22).

#### AU8 · A8 The spec comparison of `ready-to-archive`

Accepted. F1 adds two `M` rows for `drafts/complete.md:44-45`. The deltas
against the accepted specs and the scenario sets: home `kit-command`,
`command:openspec-archive-rehearsal`, whose Definition states that
comparison (`framework.md:2548`). The design's statement of spec impact and
the change's metadata: home `design-command`, `command:openspec-show`, which
reads one change's artifacts.

#### AU9 · A9 Incoming links and executable dependencies

Accepted. F1 adds an `M` row for `drafts/complete.md:48`. Home: `h-new`,
H19 Link inventory, whose line in `helpers.md` is widened to links into the
change folder and executable dependencies on its paths.

#### AU10 · A10 The drift read

Accepted. F1 adds an `M` row for `drafts/complete.md:50`. Home: `fact`, the
fact added for A23 and FN14.

#### AU11 · A11 M226 and an earlier run's effects

Accepted. F1 corrects M226 to include the read of the earlier run's effects
after a recorded stop (`drafts/complete.md:51`). Its home is unchanged
(J22).

#### AU12 · A12 Disposition lines of `correction-reach`

Accepted. F1 adds an `M` row for `drafts/review.md:218`, `:223`. Home:
`framework`: the line's fields are the disposition entry's template.

#### AU13 · A13 Budget and stop condition of each question

Accepted. F1 adds an `M` row for `framework.md:252`. Home: `framework`: the
budget and the stop condition are fields of the research plan entry, which
the action's own earlier step drafted.

#### AU14 · A14 `Against:` reads of the review steps

Accepted, as a correction of rows and not as new rows. F1 adds the
`Against:` read to the cell of every `M` row whose step has an `Against:`
field, and the change folder's name to M36. The homes stay `framework`:
`Against:` is the schema's field for the entry a review step reads, so the
record mechanics name the read.

#### AU15 · A15 Safety escalation mark of `plan-executable`

Accepted. F1 adds an `M` row for `drafts/execute.md:28`. Home: `framework`:
both are writes to the blocker entry and the evidence entry.

#### AU16 · A16 M69 drops two conditions

Accepted. F1 corrects M69. Its home is unchanged (J22).

#### AU17 · A17 M129 drops a condition

Accepted. F1 corrects M129.

#### AU18 · A18 M209 drops its status

Accepted. F1 corrects M209.

#### AU19 · A19 O16's locator

Accepted. F1 corrects the locator to `facts.mjs:205`.

#### AU20 · A20 The `K` column of seven `P` rows

Accepted. F1 corrects P1, P8, P9, P11, P14, P21 and P24 so that the column
lists the rows that carry the part's behaviour. P11 names the row added for
A1.

#### AU21 · A21 Fact: the earlier acceptance entry's results

Accepted. F1 adds an `FN` row. Home: `observer-h`, `h:H9` Ledger query.

#### AU22 · A22 Fact: the difference since the delivery commit is records only

Accepted. F1 adds an `FN` row. Home: `observer-exists`, O38 (`integrate.mjs`
reads the changed paths between two commits).

#### AU23 · A23 Fact: a spec path changed on the default branch

Accepted. F1 adds an `FN` row. Home: `observer-exists`, O38, for the same
reading between the practice archive's target and the default tip.

#### AU24 · A24 Fact: the recorded execution approval

Accepted. F1 adds an `FN` row. Home: `observer-h`, `h:H9` Ledger query: the
approval is in an entry header, found by kind.

#### AU25 · A25 Fact: the change exists only at its archive location

Accepted. F1 adds an `FN` row. Home: `observer-exists`, O17, which reads the
target's markers and archives.

#### AU26 · A26 Fact: the sequence's last item is not dropped

Accepted, as a note and not as a row. F1 adds to FN5 that this reading is
derived from it.

#### AU27 · A27 FN11's "Read by"

Accepted. F1 adds M64.

#### AU28 · A28 O38 and the ancestry test

Accepted. F1 adds the ancestry test of `integrate.mjs:128` to O38.

#### AU29 · A29 The cost record's session mapping

Accepted in part. No `M` row is added: the cost record was a task of that
one change, and no step of `change.complete` writes one. F1 adds to FN23
that finding a session's own file from its reference is part of `session`
`read`, and that for a Paseo agent no observer does it today. Home of FN23:
unchanged (J27).

#### AU30 · A30 Building the merged tree after the archive

Accepted. F1 adds an `M` row for `drafts/complete.md:70`. Home:
`kit-command`, `command:integration-check`, with a held item that says the
command builds the tree that integration will produce. Today the agent
builds it by hand and passes the commit in (RP35).

#### AU31 · A31 What the completion commit may contain

Accepted. F1 adds an `M` row. Home: `framework`: the route declares its
writes, and its command commits only those (`schema/action-schema.md:379`).

#### AU32 · A32 Today's archive through the pinned entry

Accepted. F1 corrects `helpers.md` (`command:openspec-archive`: "in part:
`bin/openspec-native.mjs archive`") and adds the `kit-command` candidate to
the lines of M69, M115 and M116. Their homes are unchanged (J22).

#### AU33 · A33 M109 is not `single`

Accepted. Home in J33.

#### AU34 · A34 T116 is not `single`

Accepted. Home in J33.

#### AU35 · A35 K28, K29 and K44 act on every Bash call

Accepted. F1 corrects the three lines of `candidates.md` to say so and to
name the Pi adapter row as a candidate. Their homes are those of J2 and J6,
with the owner's answer OA6.

#### AU36 · A36 Two passages name the exact-version runtime entry

Accepted. F1 adds both passages to the lines of K119 to K125, K196 and
K222. Homes in J9.

#### AU37 · A37 Places not searched

Accepted in part. F1 adds `drafts/routing.md:9` to K24's line and names the
place looked in for K1. The searches of the mapping files and of Pi's own
documentation are not rerun: every row concerned is a drop that the owner's
direction settles (J1), and a further search cannot change that.

#### AU38 · A38 Held step rewrites break schema checks 4 and 9

Accepted. In each of H-M1 to H-M64 that F1 keeps as `held`:

- the text names only the home this section decides for each row;
- `Ref:` names only ids that are in a catalogue; an H item is named in a
  note, "needs helper H<n>, to build", and not in `Ref:`;
- `Produces:` names the step's own `record › entry`;
- row ids appear only in the item's "Rows" line.

#### AU39 · A39 H-M23 and H-M58 are circular

Accepted. Both are withdrawn. The rows keep their homes (J22, J25), which
the commands' own Definitions already carry.

#### AU40 · A40 H-M75's target and text

Accepted. The target is `drafts/routing.md`, a new rule after
`routing.focus`, and the Statement quotes the three sentences of
`index.ts:18` (J5).

#### AU41 · A41 H-M76 widens the recovery classes

Accepted. The text says that the five classes are today the extension's
own, and that returning one with every `osgk` refusal is new in v2. It
stands only with the owner's answer OA2.

#### AU42 · A42 H-M77 does not carry its rows

Accepted. H-M77 is withdrawn. K32 and K33 are dropped and K53 to K56 go to
`admission` (J2), so H-M78 carries what is kept.

#### AU43 · A43 H-M84 turns the memory check into a host limit

Accepted. H-M84 is rewritten for K162, K177 and K184 only, citing
`drafts/sessions.md:274`. K153 needs no held text: `drafts/sessions.md:502`
states it (J13).

#### AU44 · A44 Planning notes in held texts

Accepted. F1 removes the notes from H-M65, H-M68, H-M74, H-M80 and H-M85,
and the cross-reference from H-M80.

#### AU45 · A45 H-M61 to H-M64 target held items

Accepted. Each becomes a note for A4b on the held item it names, with the
kind "a note on a held item", and H-M61 stops calling H items helpers. Its
text follows J24.

#### AU46 · A46 H-M79 has three cells

Accepted. F1 gives the row the five cells of the Pi table.

#### AU47 · A47 H-M81 lacks two fields

Accepted. F1 adds `Effects:` and `Kit source:`.

#### AU48 · A48 H-M83 understates

Accepted. Text in J10.

#### AU49 · A49 H-M78 names change markers only

Accepted. F1 adds roadmap and improvement markers, and the refusal of a
partial or unavailable source.

#### AU50 · A50 Kind of H-M14, H-M15 and H-M21

Accepted. The kind becomes "an addition to an information item".

#### AU51 · A51 The brief's Q6 leans toward drop

Accepted as a finding. `brief.md` is a record and is not edited. J6 weighs
K28, K29, K43 and K44 and the replay hits, and the owner's sheet is
corrected (AU56).

#### AU52 · A52 "Proven in daily use"

Accepted as a finding. No judgment rests on that phrase: J18 and J22 cite
the design passages and the code. F1 removes it from `for-owner.md`.

#### AU53 · A53 Predictions stated as facts

Accepted as a finding. The judgments do not rely on the four sentences. F1
corrects the one in `for-owner.md` (`:68`).

#### AU54 · A54 Thin evidence and bare locators

Accepted as a finding. The planner opened the passages behind the bare
locators (`drafts/sessions.md:617`, `:473`) and decided `h-new` and
`framework` rows from the sources (principles 3 to 5), not from the brief's
"new" and "none found".

#### AU55 · A55 Replay facts missing from Q2, Q27 and Q32

Accepted as a finding. J2, J27 and J32 use RP6, RP7, RP15, RP19 and RP26.

#### AU56 · A56 The sheet's premise for drop 6

Accepted. F1 corrects `for-owner.md:53`: the tool also refuses overlapping
calls and unreadable settings and adds details to a timed-out call. The
owner was asked with the corrected text.

#### AU57 · A57 Gaps and conflicts without a question

Accepted. F1 gives each of the five items its question, its options and
what is lost, as they were put to the owner in this section.

#### AU58 · A58 Drops without a question

Accepted. F1 states the question in each drop, and splits drop 12 into the
helper's checks and the host limit.

#### AU59 · A59 Terms not explained

Accepted. F1 explains each listed term at its first use, or replaces it
with plain words.

#### AU60 · A60 "Not known" cites Q28, and "M4" collides

Accepted. F1 removes the Q28 line from the sheet's part 3 and writes
"decision M4 of the execute draft".

### Opinions, read after the judgments

The judgments J1 to J33 and the dispositions AU1 to AU60 were written and
committed at `a33e2a78` before `M/opinions.md` was opened. The planner then
read it in full. **No opinion changes a judgment.** Where the sitting's
view and the judgment differ, the judgment stands, for these reasons:

| Q | The sitting's view | The judgment | Why the judgment stands |
|---|---|---|---|
| Q3 | Leave K92 to A6b's decision | Drop, settled | A6b has decided: "No written state line" (`drafts/sessions.mapping.md:916`) |
| Q7 | Runtime guard only for the path and platform guards; drop the rest | 26 rows kept as runtime guards | The schema, fact-registry, record and template guards apply to any action, and `runtime.md:3-5` keeps today's runtime. The narrower choice is put to the owner as the alternative |
| Q12 | `pi-adapter` for P11; `osgk-command` for the OpenSpec runtime parts | `dropped` | Under Pi, `start` reads the caller's reference from `PI_SESSION_ID` (`drafts/sessions.md:637`), and the commands call the pinned entry themselves (J9) |
| Q15 | `session`, with a gap for A6b | `branch-cleanup`, with the list from the Paseo adapter | Layout L6 already says who preserves what (`drafts/sessions.md:740`) |
| Q26 | `observer-h` for all five | `observer-exists` for `git.changes` and `plan.progress` | O14 and O24 run the very readings the facts name |
| Q27 | One observer through `session` and H21 | Today's observers for the Git facts; no H21 | The readings exist and are tested; a fact with an observer needs no new helper (principle 3) |
| Q28 | `not-a-fact` for FN16, FN25 and FN38 | `observer-h` | A command observes each one: `admission`, or the action command through `h:H9` |
| Q31 | `outside-conversion` for the document tests | `gap`, kind `design`, for five of the six | Kit standards and skills are shipped kit text, not this repository's own tooling |

The other views agree with the judgments, or the sitting gave no opinion
(Q19 to Q21, Q23 to Q25, Q29, Q30 and Q32). The audit found four of these
views restated as evidence in the brief (A51 to A53). None of the four is
relied on: J6, J8, J18, J22 and J28 give their own sources.

### The question put to the owner

Put to the owner on 2026-11-17, in place of parts 1 to 3 of
`M/for-owner.md` as S4 wrote them, because the audit found that sheet could
not be answered alone (A56 to A60). The counts are those of the sheet's part
1. Each item below is one question `Q<n>` of the brief, and the answer to it
is recorded as `OA<n>`.

**Settled by your earlier directions, and not asked again:**

- **Q1. The session binding and the instructions sent with each message.**
  Dropped. Your direction of 2026-11-15, "No per-message hook", says it
  replaces the scope check of 2026-10-28, which stays as a static rule the
  agent applies.
- **Q3. The footer on each reply.** Dropped. The execute draft removed
  footers, you left the question of a reply line to the session design on
  2026-11-16, and that design decided on no written state line unless A4b's
  live test shows one is needed.

**Asked, each with the planner's recommendation:**

- **Q2. Today's frame confirmation command.** Recommended: drop its own
  machinery, since the session label replaces the frame. Keep two things:
  its checks that the target exists and has not changed, which move into the
  new admission check; and the five recovery classes (`retry-safe`,
  `re-establish`, `new-session`, `owner-action`, `stop`), which every `osgk`
  command would return with a refusal. That is wider than today, where only
  the Pi extension's failures carry a class. Lost: the checks of mode, entry
  and provenance, which v2 does not have. Alternative: drop the recovery
  classes too.
- **Q4. How the target is found from the checkout.** Recommended: keep it,
  inside the admission check. Drop only the table that maps an entry to a
  target kind, because v2 has no entries.
- **Q5. The progress guidance.** Three sentences added to the prompt at each
  agent start, asking for brief progress updates during long tool work.
  Recommended: keep the sentences as a static rule in the instruction file,
  for A4b to prove with the rest, and drop the hook that injects them.
  Alternative: drop the guidance.
- **Q6. The kit's Pi extension.** Recommended: keep its entry and its checks
  of the Pi version and its own source, because the label still needs a kit
  extension. Drop the kit's replacement Bash tool. Lost with the tool: the
  refusal of two Bash calls at once, the refusal when Pi's settings cannot
  be read, and the kit's own wording of an aborted or timed-out call. The
  last completion that was replayed hit two of these. Pi's own Bash tool
  takes over. Alternative: keep a kit Bash tool, which would be a hook on
  every tool call.
- **Q7. The safety checks of today's action runtime.** Recommended: keep 26
  of the 30 as checks the v2 runtime must make (paths, schemas, the fact
  registry, platform path forms, records and templates). The other four
  serve only the frame confirmation and go with it. Alternative: keep only
  the path and platform checks.
- **Q8. The kit installer and updater.** Recommended: keep, as a kit helper
  outside the actions. The design does not mention installation, and v2
  still has to be installed. Whether this roadmap builds it is not known.
- **Q9. The pinned OpenSpec version.** Recommended: keep the private store
  and the pinned entry, behind the OpenSpec preflight command. Drop the Bash
  hook that sends a bare `openspec` to the pinned version; it goes with the
  Bash tool. Lost: an agent that types `openspec` by hand gets whatever is
  installed on the machine. The v2 commands call the pinned entry
  themselves.
- **Q10. Line endings.** Recommended: keep. The practice archive reads
  Windows line endings as Unix ones and stops on mixed ones.
- **Q11. Local residue.** Recommended: drop. It is one file that nothing
  uses, with its five tests.
- **Q12. Parts of the Pi extension that act on every model request or tool
  call.** Recommended: return none of them to the session design. They are
  the binding, the delivery and the Bash tool, which follow Q1, Q2, Q5 and
  Q6. Returning them would reopen "No per-message hook".
- **Q13. Paseo parts with no matching session operation.** Recommended:
  return none to the session design. The design already covers them in
  other words: `start` refuses when memory is short, a session on another
  host is a limit, and the layouts say when a workspace is made.
- **Q14. Finding sessions by Paseo label, or from commits.** Recommended:
  the design wins. Sessions are found from the target's commits, and a Paseo
  label only lists candidates. Lost: today's label lookup as the record.
- **Q15. Who protects Paseo workspaces at cleanup.** Recommended: the
  cleanup command keeps the check and the Paseo adapter supplies the list,
  as layout L6 of the session design says. There is no real conflict.
- **Q16. Saved review state.** Recommended: the design wins, and the saved
  state files go. Waiting again for a reviewer uses the session's
  reference. Lost: resuming a timed-out review wait from a saved file.
  Whether the new way works for a review that outlives its ten minutes is
  proved when the adapter is built.
- **Q17. The extension's entry, imports and project check.** Recommended:
  keep. The project check moves to the command that already runs it outside
  Pi.
- **Q18. Today's session helper and its Paseo parts.** Recommended: keep,
  behind `osgk session` and the Paseo adapter, as the session design says
  the adapter is built from today's helper. Two fixed texts that only name
  Paseo are retired.

**What the planner decided without you,** because none is a drop, a gap or a
conflict: the home of each step's read or write (Q19 to Q25), the observer
of each fact (Q26 to Q28), the tests (Q29 to Q31, which follow their code)
and the state of the helper list (Q32). Two new helpers are added: one that
reads a target's records at a named commit, and one that lists a change's
links for the archive. Four other proposed helpers are not added. The 60
audit items are accepted, two of them in part.

**Under these recommendations,** of the 247 checks and rules in today's
code, 117 are kept and 82 dropped; with the 48 that had one possible home,
165 are kept. Of the 57 extension and Paseo parts, 30 are kept and 27
dropped or retired. Of the 267 open test behaviours, 123 are covered, 58
are gaps (57 for the design) and 86 retire with their code.

**Not known:** the minimum Pi version for v2 (Q6); which runtime checks the
runtime work will reuse (Q7); whether this roadmap builds the installer
(Q8); whether a long review can be found again from the records (Q16); and
how the follow-up helper writes a file for a branch that is not checked out,
which is left to whoever builds it (J24).

### Owner's answers

The owner answered on 2026-11-17, in this planner session, to "The question
put to the owner" above. The whole reply, word for word:

> Appprve all

The reply answers every question asked, Q2 and Q4 to Q18, and accepts the
planner's recommendation for each. It adds no direction and changes none.
Q1 and Q3 were not asked: J1 and J3 decide them from the owner's earlier
directions, and the owner raised no objection to either.

#### OA2 · Q2 Frame confirmation

"Appprve all" (owner, 2026-11-17). Sorting: **no change**. The answer accepts the recommendation of J2, so every row of J2's table takes the home shown there.

#### OA4 · Q4 Target qualification

"Appprve all" (owner, 2026-11-17). Sorting: **no change**. The answer accepts the recommendation of J4, so every row of J4's table takes the home shown there.

#### OA5 · Q5 Progress guidance

"Appprve all" (owner, 2026-11-17). Sorting: **no change**. The answer accepts the recommendation of J5, so every row of J5's table takes the home shown there.

#### OA6 · Q6 Pi extension load guards and the Bash bridge

"Appprve all" (owner, 2026-11-17). Sorting: **no change**. The answer accepts the recommendation of J6, so every row of J6's table takes the home shown there.

#### OA7 · Q7 Guards of today's action runtime

"Appprve all" (owner, 2026-11-17). Sorting: **no change**. The answer accepts the recommendation of J7, so every row of J7's table takes the home shown there.

#### OA8 · Q8 Installer and updater

"Appprve all" (owner, 2026-11-17). Sorting: **no change**. The answer accepts the recommendation of J8, so every row of J8's table takes the home shown there.

#### OA9 · Q9 OpenSpec runtime selection and store

"Appprve all" (owner, 2026-11-17). Sorting: **no change**. The answer accepts the recommendation of J9, so every row of J9's table takes the home shown there.

#### OA10 · Q10 Line-ending tolerance

"Appprve all" (owner, 2026-11-17). Sorting: **no change**. The answer accepts the recommendation of J10, so every row of J10's table takes the home shown there.

#### OA11 · Q11 Local residue

"Appprve all" (owner, 2026-11-17). Sorting: **no change**. The answer accepts the recommendation of J11, so every row of J11's table takes the home shown there.

#### OA12 · Q12 Extension parts with a session-design gap

"Appprve all" (owner, 2026-11-17). Sorting: **no change**. The answer accepts the recommendation of J12, so every row of J12's table takes the home shown there.

#### OA13 · Q13 Paseo host limit and other session-design gaps

"Appprve all" (owner, 2026-11-17). Sorting: **no change**. The answer accepts the recommendation of J13, so every row of J13's table takes the home shown there.

#### OA14 · Q14 Conflict: reading labels to find sessions

"Appprve all" (owner, 2026-11-17). Sorting: **no change**. The answer accepts the recommendation of J14, so every row of J14's table takes the home shown there.

#### OA15 · Q15 Conflict: preserving Paseo workspaces

"Appprve all" (owner, 2026-11-17). Sorting: **no change**. The answer accepts the recommendation of J15, so every row of J15's table takes the home shown there.

#### OA16 · Q16 Conflict: saved review state

"Appprve all" (owner, 2026-11-17). Sorting: **no change**. The answer accepts the recommendation of J16, so every row of J16's table takes the home shown there.

#### OA17 · Q17 Class of the extension's entry, imports and project check

"Appprve all" (owner, 2026-11-17). Sorting: **no change**. The answer accepts the recommendation of J17, so every row of J17's table takes the home shown there.

#### OA18 · Q18 Session-handoff checks and Paseo parts

"Appprve all" (owner, 2026-11-17). Sorting: **no change**. The answer accepts the recommendation of J18, so every row of J18's table takes the home shown there.

### Result

- **Sorting:** 16 answers, all **no change**. No answer chooses another
  home, and none changes an outcome part, a boundary or the plan. There is
  no meaning change.
- **Result:** prerequisite supplied; plan unchanged and stable at
  `cda53e58`. The plan's artifacts are as Plan Review Round 2 left them:
  only `plan-review.md`, `evidence.md`, the task ticks and the inventory
  have changed since. `openspec validate --strict` passes.
- **What the section holds for task 5.2:** J1 to J32, one for each question
  of `M/brief.md`; J33 for the `single` rows; AU1 to AU60, one for each item
  of `M/audit.md`; and OA2 and OA4 to OA18, word for word, each sorted.
- **Not asked again:** the launch of the next Change Execute session rests
  on the execution authority the plan already has (the owner's approval of
  2026-11-17 to the confirmed meaning, which names this stop and the
  restart after it).
- **Next:** a fresh Change Execute session resumes at task 5.2. Two launches
  of the seven remain: F1, and one spare.
