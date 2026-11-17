# Progress

Work session S1 (design side) of change `account-for-mechanics-and-code`, roadmap item A1d. Branch `change/account-for-mechanics-and-code`, from commit `b0b11c52`. Commits: `S1 steps` (`steps.md`), `S1 facts` (`facts-needed.md`) and `S1 done` (this file).

## What was read

Read in full:

- `M/units.md` (the 63 steps, 48 items, 9 facts, 26 commands and the H items it lists).
- The five drafts: `drafts/review.md`, `drafts/execute.md`, `drafts/complete.md`, `drafts/routing.md` and `drafts/sessions.md`.
- `openspec-kit2/docs/rule-mechanics.md` and `openspec-kit2/schema/action-schema.md`.
- `openspec/changes/account-for-mechanics-and-code/bin/mechanics-inventory.mjs`, `proposal.md`, `M/README.md` and the roadmap.

Read in part:

- `openspec-kit2/framework.md`: lines 1–545, 556–676 and 694–870 (the preamble and every action card), 2243–2384 (the facts) and the command definitions from 2385 that the steps name (`admission`, `integrate`, `openspec-archive-rehearsal`, `openspec-show`, `plan-readiness` and others). The rules between the cards and the facts (about 870–2242) were read only where a search for a fact or a policy led there (for example 1821 and 1845).
- `openspec/changes/account-for-mechanics-and-code/design.md`: lines 300–484.
- The mapping files, at their held items only: `routing.mapping.md` 174–330 and 395; `sessions.mapping.md` 13, 1000–1030 and 1095–1110; `execute.mapping.md` 3, 11 and 66–73; `complete.mapping.md` 65–75; `review.mapping.md` 122–133.

Not read: the kit's code and tests, which are S2's and S3's.

## Row counts

`steps.md`: 231 rows, `M1` to `M231`.

| Kind of first unit | Rows |
|---|---|
| `step:` | 98 |
| `item:` | 124 |
| `h:H-A1d-1` | 6 |
| `none` (a held item that changes a route, a route command or an action's Context) | 3 |

Every one of the 63 `step:` units and 48 `item:` units of `units.md` is named by at least one row. Rows sourced from a mapping file's held text: M50 and M215 to M231.

`facts-needed.md`: 43 rows, `FN1` to `FN43`. FN1 to FN9 are the nine defined facts. FN10 to FN43 are facts the design does not define that the text relies on. Every fact a step's `Ref` names is one of the nine defined facts.

`--check facts` at the `S1 facts` commit: `steps: ok`, `facts: ok`, `scope: ok`. The `code` and `tests` sections fail on missing files, as expected until S2 and S3 run.

## Not established

- Where the design says whether a change is being executed when `execution-stop` runs (FN28). `drafts/review.md` 384–400 does not say what it reads.
- Which unit reads an idea's derived state (FN39). `drafts/review.md` 340–383 says it is derived but names no reader.
- Where the `launch-approval` setting and the publication policy are kept and how they are read (FN29, FN30). The drafts and the mapping lines read name them but not their source or observer.
- How the clean-worktree condition is observed outside `git.changes` and `branch-cleanup` (FN13).
- The command units (`command:`) and the H items other than H-A1d-1 have no row of their own in `steps.md`. Rows name them in the "Named in the text" column where their text names them. `--check facts` does not require them in `steps.md`.
- The rules of `framework.md` between the action cards and the facts (about lines 870–2242) were not read in full, so a fixed-procedure read or write stated only there may have no row.
- `units.md` quirks, recorded in `steps.md`: the Where of `step:change.propose/single-change-or-sequence` (framework.md:343, not 419), `item:routing/information/follow-ups` (routing.md:13, not 544), and line 0 for `item:sessions/commands/Pi` and `item:sessions/commands/Paseo`.

# S2: the code side

Work session S2 (code side) of change `account-for-mechanics-and-code`, roadmap item A1d. Branch `change/account-for-mechanics-and-code`, from commit `5a17a16ea`. Commits: `S2 extension`, `S2 lib`, `S2 bin`, `S2 parts` and `S2 done` (this note and one locator fix in `code-observers.md`). Files written: `code-behaviours.md`, `code-exports.md`, `code-observers.md`, `code-parts.md` and this note.

## What was read

Read in full:

- `.openspec-kit/pi/package/extensions/index.ts` and `.pi/extensions/osgk.ts`.
- `.openspec-kit/config/agent-actions/governance/command.mjs`.
- All 16 files of `.openspec-kit/lib/agent-action-runtime/`.
- The other `lib/` files: `governance-qualification/suppliers.mjs`, `line-endings.mjs`, `local-residue.mjs`, `pi-version.mjs`, `pi-trust.mjs`, `pi-bundled-source.mjs`, `openspec-runtime/` (`bash-init.sh`, `index.mjs`, `prepare.mjs`, `windows-store.mjs`), `target-creation-check.mjs`, `branch-cleanup.mjs`, `github-repository-policy.mjs`, `integrate.mjs`, `integration-check.mjs`, `governed-workspace.mjs`, and the seven files of `session-handoff/`.
- In `bin/`: `osgk.mjs`, `agent-action-tools.mjs`, `osgk-upgrade.mjs`, `openspec-native.mjs`, `governance-confirm-frame.mjs`, `branch-cleanup.mjs`, `integrate.mjs`, `integration-check.mjs`, `github-repository-policy.mjs`, `target-creation-check.mjs`, `openspec-runtime.mjs`, `session-handoff.mjs`, `paseo-workspace.mjs`, `pi-compatibility-preflight.mjs`, `openspec-preflight.mjs` and `generate-agent-action-catalog.mjs`.
- `osgk` and `osgk.cmd`.

Read in part:

- `bin/osgk-updater.mjs` (869 lines): read range by range for each row. Lines 333-550 and 626-869 were read in full; a few short stretches elsewhere were not read line by line.
- `bin/openspec-archive-rehearsal.mjs` (594 lines): the exported functions, the status paths, the help text (`:498-546`) and the command handling were read. Some lines inside `rehearse` (`:287-496`) were read only for their calls and results.
- The kit's text, only at the lines that `git grep` found for each code, command or function. These are `.openspec-kit/standards/`, `.agents/skills/osgk-*` and `openspec/specs/`, each read only at its requirement headings.
- Tests: only `git grep` for names and codes. No test file was read in full and no test was run.

The read-only inputs were also read. These are `facts.yaml`, `effects.yaml`, `session-admission.yaml`, `model-roles.yaml` and `.openspec-kit/pi/package/README.md`. The change's `design.md`, `confirmed-meaning.md`, roadmap item A1d, `units.md` and the check script were read as well.

Not read: the v2 design text and the drafts, `scripts/`, and Pi's or Paseo's own source.

## Row counts

| File | Rows | Range |
|---|---|---|
| `code-behaviours.md` | 247 | K1-K247 |
| `code-observers.md` | 77 | O1-O77 |
| `code-exports.md` | 386 | X1-X386 |
| `code-parts.md` | 57 | P1-P57 |

The behaviour rows by section:

| Section | Rows |
|---|---|
| Pi extension | K1-K47 |
| Confirmation command | K48-K58 |
| `lib/agent-action-runtime/` | K59-K112 |
| Other `lib/` files | K113-K150 |
| `lib/session-handoff/` | K151-K188 |
| `bin/`, `osgk` and `osgk.cmd` | K189-K247 |

Units named in `code-behaviours.md`:

| Unit kind | In `units.md` | Notes |
|---|---|---|
| `hook:` | 7 | Named 9 times, because two hooks share rows |
| `register:` | 1 | |
| `code:` | 22 | |
| `subcommand:` | 10 | |

The observer rows: O9-O24 are the 16 `fact-today:` facts. O1-O8 cover the extension and the command, O25-O58 `lib/`, and O59-O77 `bin/`.

`code-exports.md` has one row for each of the 62 `file:` units and each of the 324 `export:` units.

`code-parts.md`:

- P1-P26 are the extension parts. Together they cover lines 1-699 of `index.ts`, with every line in exactly one part.
- P27-P57 are the Paseo parts, in the 17 files that name Paseo.

`--check facts` after `S2 parts`:

| Section | Result |
|---|---|
| `steps` | ok |
| `facts` | ok |
| `code` | ok |
| `scope` | ok |
| `tests` | fails: `tests.md` is missing, and it belongs to S3 |

## Corrections made during S2

In `S2 parts`, some `index.ts` locators written in `S2 extension` were wrong and have been replaced with the lines in the file:

- `code-behaviours.md`: K1, K15, K17, K19, K21, K22, K24 and K27-K47 (except K32, K33, K35 and K41).
- `code-observers.md`: O4, O5 and O6.

`S2 parts` also replaced every "(pass 3)" and "Paseo part (pass 4)" placeholder with row ids. `S2 done` added the missing locator to O7.

## Not established

- **Recovery classes.** None of the codes in `bin/` or `lib/` outside the extension has a recovery class in the code. The extension's table (`index.ts:49-69`) maps only its own codes.
- **Tests.** Coverage was found by `git grep` for literal names and codes. When a test exercises a behaviour without naming the string, the row says "none found". No test was run.
  - No test drives `./osgk runtime prepare` or `runtime exec` at the command line.
  - No test names the `openspec-native.mjs` or `osgk-upgrade.mjs` entry points.
- **Stated in the kit's text.** The search was by literal string. Text that states a rule in other words may exist where the row says "not found".
- **Pi.** How Pi behaves behind the interfaces the extension uses was not established. Pi's source was not read. This covers:
  - `appendEntry` visibility and disk durability;
  - `SettingsManager` errors;
  - `createBashTool` and the `spawnHook` contract;
  - the `isError` and thrown-error forms named in the comment at `index.ts:104`.
- **Paseo.** What each `paseo` command does was taken from how the kit calls it and parses its output. Paseo itself was not checked. Specific gaps:
  - `lib/session-handoff/` runs the launcher's executable without the `cmd.exe` form that `branch-cleanup` and `paseo-workspace` use for a Windows `.cmd` launcher. It was not established whether any path reaches this on Windows. Most session-handoff operations refuse off Linux.
- **Callers outside the kit.** The following have no kit caller, and their use by installed projects or by `scripts/` was not established:
  - `osgk-upgrade.mjs`;
  - `deliveredFactAudit` and `renderReview` captures, which are used only from `scripts/confirm-frame-review-projection.mjs`;
  - `rehearse`, `rehearseFromRef`, `compareSynced` and `checkTree`, also imported by `scripts/replay-completion-stops.mjs`;
  - the uncalled lib exports listed in the rows.
- **Updater stretches.** A few short stretches of `bin/osgk-updater.mjs` were not read line by line. A rule held only there may have no row of its own.
- **Code with no tests found.** Several failure codes have no test, according to the Tests cells:
  - the updater's `staged-path-mismatch`, `branch-collision`, `remote-topology-ambiguous` and others listed in K201-K219;
  - the generator's `audit-*` and `projection-link-origin-ambiguous` codes;
  - five uncertain reasons of the Pi diagnostic.

# S3: the tests

Work session S3 (tests) of change `account-for-mechanics-and-code`, roadmap item A1d. Branch `change/account-for-mechanics-and-code`, from commit `43bed5a87`. Commit: `S3 tests` (`tests.md`).

## What was read

Read in full or nearly in full (bodies, in chunks):

- The files with fewer than five titles, as required: every such file in `units-tests.md`.
- `branch-cleanup*`, `confirm-frame-eval`, `default-branch-integration-removal`, `distribution-boundary`, `documentation-target-review`, `external-advisory-publication`, `frame-cli-mode`, `git-isolation`, `governance-fact-catalog`, `governed-publication-policy`, `governed-workspace`, `guidance-evaluation-harness`, `host-test-lock`, `improvement-organization`, `integration-check`, `line-endings`, `local-residue`, `openspec-archive-transaction`, `openspec-feature-policy`, `openspec-preflight`, `openspec-runtime`, `osgk-release-bundle`, `osgk-updater`, the four `pi-extension*` files, `pi-trust`, `pre-integration-selection`, `roadmap-organization`, `session-handoff` (all 2899 lines, in chunks), `target-creation-check` and `test-rules`.
- Support files: `native-fixture.mjs` and `pi-extension-fixture.mjs` in full; the other seven at their header comments and exports.

Read in part:

- `agent-action-runtime-targets` (lines 24-425), `agent-action-runtime` (from line 23), `default-branch-integration` (10-96) and the rehearsal files (generally from line 14, after the shared imports).
- Many reads were cut at a fixed line width or by the tool's output limit, so the ends of some long assertion lines were not seen. Rows that depend on such a line say so.

Also read: `M/README.md`, `units.md` (for the ids), `units-tests.md`, `docs/testing.md` at the lines cited, and the `T` checks of `bin/mechanics-inventory.mjs`.

Not read: the 19 other files under `tests/` beyond their imports and the lines cited; `.openspec-kit/standards/external-advisory.md`; Pi's or Paseo's own source. No test was run.

## Row counts

`tests.md`: 417 rows, `T1` to `T417`, for all 63 test files: 346 rows for `integration` files and 71 for `fast` files. `session-handoff.test.mjs` has the most, T301-T394 (94 rows). Below the table are the Support files table (9 `support:` ids) and the list of the 19 other files under `tests/`.

Every title of `units-tests.md` is quoted in a row of its file (checked by script). The row counts of a file add up to more than its title count in `units-tests.md` in two cases:

- A title that tests two behaviours is in two rows: `agent-action-runtime-history` (T46, T47), `default-branch-integration-removal` (T121, T122) and `session-handoff` (T345, T346).
- A title made in a loop is counted once per value (as the header of `tests.md` says): `default-branch-integration-lineage` T117, `openspec-archive-rehearsal-combination` T198, `-conflicts` T202, `-recovery` T213, `osgk-updater` T267 and `session-handoff` T301.

`--check facts` at the end of S3: `steps: ok`, `facts: ok`, `code: ok`, `tests: ok`, `scope: ok` (exit 0).

## Not established

Each item is also in the Notes of its row.

- **Which code holds the behaviour.**
  - T5: which runtime module refuses the invalid OpenSpec contract.
  - T17: `piTrustCoverage` is inferred from messages, not from imports.
  - T64: which target export raises the incompatible-entry refusal.
  - T131, T132: which kit standard or code holds the transfer predicates; the test imports no kit module.
  - T158: which kit code the handoff push and fetch case stands for; not found at `governed-workspace.test.mjs:276-309`.
- **Parts of a title with no assertion in the body.**
  - T149: the title says "ambiguous", but there is no ambiguous case at lines 68-77.
  - T299: `actionsHistory` is read (`roadmap-organization.test.mjs:56`) but no assertion uses it.
  - T319: "a bad baseline refuses before Paseo" is not in the body (`session-handoff.test.mjs:520-534`).
  - T387: "removes its diff" and "stops growing late" are not asserted (`session-handoff.test.mjs:2749-2783`).
  - T378, T394: that no Paseo command ran is not asserted.
  - T402: the title says "root" front door, but the test runs `.openspec-kit/bin/osgk.mjs`; "without credential or Git effects" is asserted only as no "private-token" text.
- **Lines cut off when read.** T90, T98, T122 (the reason a dirty active source is kept) and T272.
- **Other facts.**
  - T134: whether `nestInstructionHeadings` is idempotent was not traced.
  - T231: the retirement case checks only the fixture's own `.openspec.yaml` (`openspec-feature-policy.test.mjs:63-67`).
  - T240: `createPaseoFixture` (`:600`) and `invokePaseo` (`:644`) are defined but not called.
  - T246: `digest` is imported but not called in the bodies read.
  - T267: the generated titles "install generated setup scope: …" are not in `units-tests.md`, which lists 33 titles; the file has 34 `test(` declarations.
  - T281: `.openspec-kit/config/agent-actions/facts.yaml` has no `file:` id, so it is named in prose.
  - T288: "no package-list operation" is shown only by the single call recorded.
  - T291: `pi-extension.test.mjs:197` ends with a "Native-session fixture…" comment followed by no test.
  - T303: `RESIDUE_ALLOWLIST` is not imported; the `.pi/git/runtime` case stands for residue (`session-handoff.test.mjs:91-93`).
  - T316 and T351: only the refusals are exercised.
- **Other files under `tests/`.** Fourteen of the 19 are named by no other current file (`git grep`): seven only in archived change evidence, six nowhere, and `guidance-evaluation-c01.mjs` only by itself. Whether the `guidance-evaluation-harness.mjs` command line reads them as arguments was not traced.

# S4: the join

Work session S4, Claude Opus 5.5 high, 2026-11-17. The join was done in one sitting. S4 wrote `candidates.md`, `helpers.md`, `brief.md`, `opinions.md`, `for-owner.md` and `../../drafts/mechanics.mapping.md`, and decided nothing.

## Counts

| Kind | Rows | single | open |
|---|---|---|---|
| `M` | 231 | 93 | 138 |
| `FN` | 43 | 10 | 33 |
| `K` | 247 | 48 | 199 |
| `P` | 57 | 0 | 57 |
| `T` | 417 | 150 | 267 |
| `X` (naming no `K` or `O` row) | 3 | 3 | 0 |
| Total | 998 | 304 | 694 |

- Questions in `brief.md`: 32 (Q1 to Q32). Q1 to Q18 contain a drop, a session-design gap or a conflict, and `for-owner.md` presents them.
- Held candidates in `../../drafts/mechanics.mapping.md`: 85 (H-M1 to H-M85). There are 34 gap rows for the session design. The new H items are H17 to H22 (`helpers.md`).
- `--check join` exits 0.

## Mistakes found in the facts files

These files were not edited.

- `facts-needed.md`: the Fact column of FN10 to FN43 ends in a stray `` `undefined` `` (for example FN15, "Target existence, archive conflicts and entry compatibility, `undefined`"). The cause was not traced.
- `code-observers.md`, O46: the row does not name the launch-approval setting that `profiles.mjs` reads at line 62, which defaults to `always-ask` at line 76. FN29 cites the code lines directly.

## Rewrite coverage

| target | sitting S4 | simplified or kept | passages changed | reason if kept |
|---|---|---|---|---|
| `../../drafts/mechanics.mapping.md` | S4 | simplified | The origin paragraph was split into a purpose paragraph, a three-item list of the item ranges, and a note on the schema shape. The 13 step items now give their text step by step as a list instead of one line joined with "·". The ten fact items (H-M65 to H-M74) were rewritten by hand as single sentences in the target's own field. | Item targets, identifiers, row lists and quoted design text were kept as they are, because A4b needs the exact locators. |
| `brief.md` | S4 | simplified | The opening sentence now leads with what the file is. The shared introduction to the step questions became a list of the seven homes. Each question's options are a numbered list, with For, Against and What follows on separate lines. | Quoted passages and locators were kept word for word, as evidence. |
| `for-owner.md`, parts 1 to 3 | S4 | simplified | The opening now leads with the question numbers. The three kinds of item (drop, gap, conflict) are defined as a list before they are used. Every item is in plain words, with what would be lost and the case for and against. | Q numbers and the five recovery-class names were kept, so that the owner can find them in the brief. |

## Not established

- **Q1:** whether the owner's 2026-11-15 direction ("No per-message hook") replaces the per-message scope check of 2026-10-28 (`roadmap.md:41-43`).
- **FN28:** where the execution-stop fact comes from (S1).
- **`T` rows:** the "covered" candidates were derived from the helper candidates of the `K` and `P` rows that each test's code carries. They were not checked test by test against the helper's Definition.
- **`M` rows:**
  - the candidates were classed from each row's Unit, Reads or writes, and Named in the text, and hand-checked on samples, not on every row;
  - several `M` rows may share one step, and the planner may keep different homes for them.
- **Held-item ids:** the id `H-R1` names three different held items. They are in `drafts/review.mapping.md:122` (the round count of `review.correction-routing`), `drafts/routing.mapping.md:176` (action `idea.intent`) and `drafts/execute.mapping.md:59`. Where S4 cites H-R1, it gives the file.

## S5 handoff

Work session S5 (Claude Opus 5.5 high, 2026-11-17) audited the inventory. It fixed nothing and chose no homes.

- **Seed:** `S5-A1d-2026-11-17`. `audit.md` explains how every sample was drawn from it.
- **Mechanical check:** `--check join` at `4a92f5d5` passed every section, with 998 rows that need a home.
- **`audit.md`, part 10:** 60 items, 28 material and 32 minor. By kind:
  - missing row 13;
  - wrong row 9;
  - fact 6;
  - observer 1;
  - replay gap 3;
  - missed candidate 5;
  - held item 13;
  - balance 5;
  - owner sheet 5;
  - scope 0.
- **`replay.md`:** tool calls 1 to 51 of the 2026-11-09 Change Complete run of `draft-execute-workflow` give 39 rows.
  - 28 rows are carried.
  - 11 rows hold a `GAP`, in six gaps.
  - Two failure codes were hit: `osgk-native-bash-overlap-unsupported` and `osgk-native-timeout`.
  - The `GAP` rows are left open on purpose, because S5 chooses no homes. So `--check replay` reports them as open gaps.
- **Opinions:** part 8 was written before `opinions.md` was read. Opinions do appear outside it (A52, A53).
- **Plain language:** part 10 was re-read for plain wording, and its counts were checked against the table by a throwaway script.

# F1: the decisions applied

Work session F1 (Claude Opus 5.5 high, 2026-11-17) applied the planner's judgments (J1 to J33), the audit dispositions (AU1 to AU60) and the owner's answers (OA2, OA4 to OA18) in `decisions.md` to the inventory. It decided nothing itself. Commits: `F1 homes` (`0a66fb2a`), `F1 held items` (`42ef42b3`), `F1 owner sheet` (`25e4064c`) and `F1 done`.

## Counts

- **Rows that need a home:** 1017. The audit added 19 to S4's 998: M232 to M243, FN44 to FN48, K248 and K249.
- **Homes:** every row has one in `homes.md`, with the decision that settles it in "Decided by".
- **Held items:** 88 in all, of which 85 are held and 3 are withdrawn (H-M23 and H-M58 by AU39, H-M77 by AU42). H-M86, H-M87 and H-M88 are new, because a decided home needs their text (AU30, J28).
- **`--check final`:** every section passed at `25e4064c`, before this note.

## Where each decision was applied

Row counts are the `homes.md` rows whose "Decided by" cell names the id.

- **J1 (Q1):** 80 rows dropped, settled by `roadmap.md:86`; also K248 and K249 (AU1, AU2).
- **J2 (Q2):** 125 rows. Held H-M76 (the recovery classes, new in v2) and H-M78 (target checks in `admission`); H-M77 withdrawn (AU42).
- **J3 (Q3):** 2 rows dropped, settled.
- **J4 (Q4):** 19 rows; held H-M78, widened by AU49.
- **J5 (Q5):** 4 rows; held H-M75, a new rule after `routing.focus` (AU40).
- **J6 (Q6):** 71 rows; held H-M79, the Pi table row (AU46).
- **J7 (Q7):** 58 rows; held H-M80.
- **J8 (Q8):** 52 rows; held H-M79 and H-M81, the helper `kit-update` (AU47).
- **J9 (Q9):** 19 rows; held H-M82.
- **J10 (Q10):** 5 rows; held H-M83 (AU48).
- **J11 (Q11):** 6 rows dropped.
- **J12 (Q12):** 23 rows; held H-M76. Its table cells name OA2, OA5 and OA6, so no row cites OA12.
- **J13 (Q13):** 29 rows; held H-M84, for K162, K177 and K184 only (AU43).
- **J14 to J17 (Q14 to Q17):** 7, 1, 2 and 3 rows; J17 also in H-M79.
- **J18 (Q18):** 131 rows; held H-M85.
- **J19 to J25 (the steps):** 10, 7, 13, 24, 16, 34 and 34 rows; the step items H-M1 to H-M64 that each names in its "Decided by" line.
- **J26 to J28 (the facts):** 5, 14 and 14 rows; held H-M65, H-M70, and H-M67, H-M68, H-M72 to H-M74, H-M87, H-M88.
- **J29 to J31 (the tests):** 163, 94 and 10 rows.
- **J32 (the helper list):** `helpers.md`, the state of each H item: H17 and H19 added; H18, H20, H21 and H22 not added. Each line now gives its decided use.
- **J33 (the `single` rows):** 322 rows, including M109 (AU33) and T116 (AU34).
- **OA2, OA4 to OA18:** each accepts its J. The rows cite them as their J's table does: OA2 138, OA4 19, OA5 6, OA6 83, OA7 46, OA8 52, OA9 19, OA10 5, OA11 7, OA13 27, OA14 9, OA15 2, OA16 3, OA17 3, OA18 126.
- **`for-owner.md`:** parts 1 to 3 rewritten to the questions as put to the owner; part 4 gives J1 to J33; part 5 gives the reply word for word, with OA2 and OA4 to OA18.
- **`STATUS.md`:** the section "Mechanics and code accounted for (2026-11, roadmap item A1d)", after the A6b section.

## Audit fixes

- **New rows:** M232 (AU5), M233 and M234 (AU6), M235 and M236 (AU8), M237 (AU9), M238 (AU10), M239 (AU12), M240 (AU13), M241 (AU15), M242 (AU30), M243 (AU31), FN44 to FN48 (AU21 to AU25), K248 (AU1), K249 (AU2).
- **Rows corrected, homes unchanged:** K153 (AU3), K76 (AU4), M62 (AU7), the `Against:` reads of the review steps and M36 (AU14), M69 (AU16), M129 (AU17), M209 (AU18), M226 (AU11).
- **Facts and observers:** O16's locator (AU19), FN5's note (AU26), FN11's "Read by" (AU27), O38's ancestry test (AU28), FN23's note (AU29).
- **`code-parts.md`:** the `K` column of P1, P8, P9, P11, P14, P21 and P24 (AU20).
- **`candidates.md`:** K28, K29 and K44 (AU35); K119 to K125, K196 and K222 (AU36); K24 and K1 (AU37).
- **`helpers.md`:** `command:openspec-archive` "in part" (AU32); H19 widened (AU9).
- **`replay.md`:** the `GAP` cells resolved to the rows that now carry them.
- **Held items:** AU38 (H-M1 to H-M64: `Ref:` names only catalogue ids, H items in a note for A4b), AU39, AU40 to AU49 as above, AU50 (the kind of H-M14, H-M15 and H-M21).
- **`for-owner.md`:** AU52, AU53, AU56 to AU60.
- **Findings with nothing to fix in F1's files:** AU51, AU54, AU55.

## Rewrite coverage

| target | sitting F1 | simplified or kept | passages changed | reason if kept |
|---|---|---|---|---|
| `../../drafts/mechanics.mapping.md` | F1 | simplified | The header now says what the file holds and how to read "Decided by". Planning notes were removed from the held texts (AU44). Each rewritten text names one target field, the Statement or the Definition, found in the draft, in place of "the Statement (rules) or Definition (information and facts)". | Quoted Statements, catalogue ids and locators were kept, because A4b adopts them as written. |
| `for-owner.md` | F1 | simplified | Parts 1 to 3 now state each question as it was put to the owner, with its options and what is lost. Terms are explained at first use. "Proven in daily use" and the prediction were removed. Parts 4 and 5 are short lists with their ids. | The owner's reply is kept word for word. |
| `../../STATUS.md`, the A1d section | F1 | simplified | Written for a reader new to the change: what it did, where the results are, the counts in a table and the sittings. | Commit names and ids were kept, as in the other sections. |
| `helpers.md` | F1 | kept | Each line gained its decided use and, for H items, its state. | The existing wording is S4's and the audit found no fault in it. |
| `../../drafts/mechanics.mapping.md` | F2 | simplified | 11 passages: the header line naming F2; the seven withdrawn items H-M3, H-M4, H-M5, H-M16, H-M22, H-M40 and H-M46, each now one "Withdrawn:" line in H-M23's form; H-M72 and H-M73, rewritten as notes for A4b in J35's words; "Still open", now one line saying nothing is open. | — |
| `for-owner.md` | F2 | simplified | 12 passages: the opening line; the test counts in J34's words; the held count; a lead line in part 2 saying it restates the questions; the sentence on what each question lists; "Lost under the recommendation: nothing" on Q4, Q8, Q10, Q11 and Q17; a paragraph in part 4 on J34 to J38; "Still open", now J37's point for acceptance. | — |
| `../../STATUS.md`, the A1d section | F2 | simplified | 7 passages: the held count; the `decisions.md` and `for-owner.md` lines (J38); the test row (J34); the F2 sitting row; "Still open", now J37's point; "Next". | The other sitting rows were left for the orchestrator. |

## Undecided

Undecided: none.

## Still open

Nothing is open. F1 listed nine points about held text here. J35 and J36 settled them, and F2 applied them ("F2: the second part applied", below).

# F2: the second part applied

Work session F2 (Claude Opus 5.5 high, 2026-11-17) applied the planner's judgments J34 to J38, the second part of `decisions.md`, written after Change Review round 1. It decided nothing itself. Commit: `F2 fixes`.

## What F2 found

- **F1's "Undecided":** none. F1's "Still open" list (nine points about held text) is what J35 and J36 settle.
- **`--check final` at `1aaf2939`, before any edit:** every section passed (exit 0). There was no failure to fix.

## Where each judgment was applied

- **J34 (the test counts):** `for-owner.md`, "What was counted", the sentence on test behaviours, in J34's words. `../../STATUS.md`, the A1d count table, the test row: "223 covered, 108 gaps (57 `design`, 51 `outside-conversion`), 86 retired with their code". The split was checked against `homes.md` (57 `design`, 51 `outside-conversion`, 223 `covered`, 86 `retired-with-code`). No home changed.
- **J35 (an H item in `Ref:`):** `../../drafts/mechanics.mapping.md`:
  - H-M72: kind "a note for A4b", on steps `review.planning/read-plan` and `review.delivery/read-delivery`, with J35's text; no text for `Ref:`. Decided by: J28, J35.
  - H-M73: kind "a note for A4b", on step `review.dispose/correction-reach`, with J35's text; no text for `Ref:`. Decided by: J28, J35.
  - Every other held item from H-M65 on was checked for an H item in `Ref:`. None names one, so no other item changed. H-M74 names H6 in a Definition sentence, not in `Ref:`, and is unchanged.
  - Both items stay `held`. FN25 and FN27 keep their homes and their `homes.md` lines.
- **J36 (seven held items that add no text):** `../../drafts/mechanics.mapping.md`: H-M3, H-M4, H-M5, H-M16, H-M22, H-M40 and H-M46 are `withdrawn`, each with a "Withdrawn:" line in H-M23's form, its rows, and its earlier judgments with J36 in "Decided by" (AU38 removed). `homes.md`: the citation "text: held H-M<n>" of those seven was removed from the locators of M22, M23, M24, M27, M29, M32, M34, M35, M102, M103, M113, M114, M160, M161, M168 and M224; the rest of each locator, the home and the decision are unchanged. The "Still open" sections now say that nothing is open: `../../drafts/mechanics.mapping.md`, `for-owner.md` (its list of held-text points removed) and F1's section of this file.
- **J37 (the cost record in the replay):** `facts-needed.md`, FN23's "Observed by, as written": the mapping is `session` `read`, which the Paseo adapter's `read` must do for a Paseo agent; `GAP resolved: FN23` in `replay.md` covers only RP12, RP13 and RP15; RP10, RP16 and RP17 have no home, because v2 defines no cost record. `for-owner.md`, "Still open": the point for the owner at acceptance. `../../STATUS.md`, the A1d section, "Still open": the same point. `replay.md` is unchanged.
- **J38 (what the owner was asked):** `for-owner.md`: part 2 opens by saying it restates the questions for a later reader and that the text the owner answered is in `decisions.md`, second part; the sentence that each question "lists its options and what would be lost" now says where a loss is given, and Q4, Q8, Q10, Q11 and Q17 say "Lost under the recommendation: nothing"; part 4 gains a paragraph on J34 to J38. `../../STATUS.md`, the A1d section: the `for-owner.md` line no longer says "as put to the owner", and the `decisions.md` line names its second part. The copying into `decisions.md` is the orchestrator's and was already done (`27eb2f7a`).

## Other changes that follow

- **Held count:** 88 items, of which 78 are held and 10 withdrawn (H-M3, H-M4, H-M5, H-M16, H-M22, H-M23, H-M40, H-M46, H-M58 and H-M77). `for-owner.md` and the A1d section of `../../STATUS.md` give these counts.
- **`../../STATUS.md`, the A1d section:** the F2 row of the sitting table names the model and the work, with its state left for the orchestrator to complete. "Next" names the correction round's checks, then Change Review again.
- **`helpers.md`:** unchanged. No home changed, and it names none of the withdrawn items.
- **`--check final` after the edits:** every section passed (exit 0).

## Undecided

Undecided: none.
