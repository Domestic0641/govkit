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
