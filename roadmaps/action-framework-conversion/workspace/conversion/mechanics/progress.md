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
