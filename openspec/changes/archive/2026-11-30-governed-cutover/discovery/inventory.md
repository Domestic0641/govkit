# Discovery inventory for change governed-cutover

Facts only, read at `change/governed-cutover@206cf7970` (worktree
`/home/ubuntu/.paseo/worktrees/2zzjpg1o/governed-cutover`). Paths are
repository-relative. "suggestion" marks the only non-fact columns, each with a
one-line reason. "v1 refs" counts grep matches for `.openspec-kit`,
`osgk-(change|plan|roadmap|improvement|same|manage)`, `./osgk`, `osgk.cmd`,
`.pi/extensions/osgk` unless a section says otherwise. Counts are mine
and approximate to the grep used.

Discrepancies with the task text: `tests/` holds 92 tracked files, not 83
(63 `*.test.mjs`, 29 others; see B4). `improvements/bugs/` holds 1 active
packet and `improvements/features/` 8 (9 total).

---

## A. v1's installable payload

`.openspec-kit/distribution.txt` (4 lines): `.openspec-kit/`,
`.agents/skills/osgk-*/`, `osgk`, `osgk.cmd`, `.pi/extensions/osgk.ts`.
(The task text also lists the `AGENTS.md` rule block; the file does not name
it. The block is written by the installer from `.openspec-kit/templates/agents-block.md`.)

### A1. Payload groups

| Group | Contents (count) | What it does | v2 counterpart |
|---|---|---|---|
| `.openspec-kit/` | README.md, distribution.txt, 8 subfolders | the kit folder | `openspec-kit2/` (README.md, install-manifest.txt, framework.md, runtime.md) |
| `.agents/skills/osgk-*/` | 10 skills: osgk-change-complete, -execute, -initiate, -review, -update, osgk-improvement-capture, osgk-manage-documentation, osgk-plan-review, osgk-roadmap-develop, osgk-same-context-rewrite (each a `SKILL.md`; change-review 479 lines, change-complete 760) | the v1 workflows an agent reads | none by folder. v2 has 13 actions in `openspec-kit2/framework.md` rendered as cards by `bin/render.mjs`; no `.agents/skills` folder under `openspec-kit2/` |
| `osgk` (4 lines) | sh wrapper: `exec node "$script_dir/.openspec-kit/bin/osgk.mjs"` (`osgk:4`) | command entry | `WRAPPER` in `openspec-kit2/bin/install.mjs:16-19` (execs `.openspec-kit2/bin/osgk.mjs`) |
| `osgk.cmd` | Windows wrapper | command entry on Windows | none found (install.mjs writes only `osgk` sh) |
| `.pi/extensions/osgk.ts` (1 line) | `export { default } from "../../.openspec-kit/pi/package/extensions/index.ts"` | loads the Pi extension | `EXTENSION` in `install.mjs:21` writes `.pi/extensions/osgk-session.js` (different file name) re-exporting `pi/session-store.js`; `GUARD` (`install.mjs:23`, test sessions only) re-exports `pi/test-guard.js` |
| AGENTS.md block | `.openspec-kit/templates/agents-block.md`; managed by `osgk-updater` | rule block between `BEGIN/END OPENSPEC GOVERNANCE KIT` | `openspec-kit2/bin/agents-block.mjs` (`BEGIN` at line 12: `BEGIN OSGK STATIC RULES`), rendered from `framework.md` |

### A2. `.openspec-kit/bin/` (18 commands)

| Command | Lines | What it does | v2 counterpart |
|---|---|---|---|
| `osgk.mjs` | 39 | dispatcher behind `./osgk`: routes branch-cleanup, integrate-paths, integrate, integration-check, target-creation-check, runtime, governance.confirm-frame, actions/presentation; anything else goes to the updater | `openspec-kit2/bin/osgk.mjs` (command table; spawns `bin/<script>`) |
| `osgk-updater.mjs` | 869 | install, upgrade and variant upgrade of the kit into a project (release bundle, preparation worktree, OpenSpec init/update) | `openspec-kit2/bin/install.mjs` only (copy of manifest paths; "provisional until `kit-update` is built", `install.mjs:5`, `docs/test-environment.md:258`). No upgrade command found |
| `osgk-upgrade.mjs` | 3 | compatibility entry for installs that predate `osgk upgrade`; imports `osgk.mjs` | none |
| `session-handoff.mjs` | 193 | `profile`, `start` (lifecycle, `--work`), `return`, `mark-planner`, `close-source` via Paseo | `openspec-kit2/bin/session.mjs` (`start, send, return, wait, close, branch, read, find`), `session-label.mjs`, `lib/session-ops.mjs`, `lib/session-adapter.mjs`, `lib/adapters.mjs` |
| `paseo-workspace.mjs` | 119 | creates the change worktree and Paseo workspace for a change, with checkpoint | `openspec-kit2/bin/worktree.mjs` ("create, verify or print a change's worktree") |
| `governance-confirm-frame.mjs` | 7 | `./osgk governance.confirm-frame establish` | none found (v2 has no frame command; `project-context.mjs` is the nearest by name) |
| `agent-action-tools.mjs` | 45 | `./osgk actions catalog|facts`, `./osgk presentation render-footer` | none (cards come from `bin/render.mjs`, `framework.md`) |
| `generate-agent-action-catalog.mjs` | 239 | generates `docs/action-families/*.md` and `docs/generated/*` from `config/agent-actions` | none |
| `integrate.mjs` | 26 | `./osgk integrate`, `./osgk integrate-paths` | `bin/integrate.mjs`, `bin/integrate-paths.mjs`, `lib/integrate.mjs`, `lib/integrate-paths.mjs`, `lib/publish.mjs` |
| `integration-check.mjs` | 67 | `./osgk integration-check run` | `bin/integration-check.mjs`, `lib/integration-check.mjs` |
| `branch-cleanup.mjs` | 12 | `./osgk branch-cleanup` | `bin/branch-cleanup.mjs`, `bin/cleanup.mjs`, `lib/branch-cleanup.mjs` |
| `github-repository-policy.mjs` | 25 | reads GitHub repository policy | `bin/github-repository-policy.mjs` ("ported", header line 1) |
| `target-creation-check.mjs` | 23 | `./osgk target-creation-check` (duplicate-name check before creating a target) | `bin/target-creation-check.mjs` |
| `openspec-archive-rehearsal.mjs` | 594 | rehearses archive on a throwaway tree | `bin/openspec-archive-rehearsal.mjs`, `lib/rehearsal.mjs` (header: "without `--roadmap-file`") |
| `openspec-preflight.mjs` | 420 | OpenSpec runtime/command preflight | `bin/openspec-preflight.mjs` |
| `openspec-native.mjs` | 17 | runs the project's pinned OpenSpec runtime (`resolveRuntime`/`runRuntime`) | `bin/lib/openspec.mjs` (the runner) |
| `openspec-runtime.mjs` | 29 | `./osgk runtime prepare|...` | none found (no `runtime prepare` in `openspec-kit2/bin`) |
| `pi-compatibility-preflight.mjs` | 134 | checks Pi version/trust compatibility | none found |

### A3. Other `.openspec-kit/` folders

| Folder | Contents | What it does | v2 counterpart |
|---|---|---|---|
| `lib/` | `agent-action-runtime/` (16 files: action, confirmation, contracts, facts, governance-family, interfaces, paths, records, render, routes, safe-files, session, targets, template, working-session, yaml), `governance-qualification/suppliers.mjs`, `openspec-runtime/` (index, prepare, windows-store, bash-init.sh), `session-handoff/` (admission, deferred-return, index, launch, paseo, profiles, review, snapshot), plus branch-cleanup, github-repository-policy, governed-workspace, integrate, integration-check, line-endings, local-residue, pi-bundled-source, pi-trust, pi-version, target-creation-check | implementation behind the commands | `openspec-kit2/bin/lib/` (about 55 modules; no lib for runtime prepare, pi-trust, pi-version, governance-qualification, agent-action-runtime) |
| `standards/` | 18 md: architecture-and-design, change-boundaries, coding, documentation-map, documentation, external-advisory, governed-routing, harness-workspaces, improvement-proposals, isolated-agent-profiles, operations-and-handoffs, planning-and-exploration, recovery, research-and-decisions, review-and-response, roadmaps, testing-and-evidence, workflow-rules | rule text the skills link to | `openspec-kit2/framework.md` (rules, actions); `docs/principles.md`, `docs/rule-mechanics.md` are design notes (non-normative) |
| `docs/` | 12 md (agent-action-runtime, documentation-management, experiment-readiness, getting-started, governance-confirmation, governed-git-lineage, improvement-proposals, install-or-upgrade, openspec-integration, pi-integration-agent, pre-integration-check, plus `action-families/` (README, effects.review, facts.review, governance.confirm-frame/), `generated/` (agent-action-effects.md, agent-action-facts.md, governance-actions.html), `templates/` (external-governed-work-packet, improvement-evidence, improvement-proposal, improvement-support-brief) | installed-user guides and generated catalogues | `openspec-kit2/docs/` (16 design notes, e.g. kit-map, harness-adapters, cutover-adapter); none is an installed-user guide |
| `config/` | `model-roles.yaml`, `session-admission.yaml`, `openspec-compatibility.json`, `agent-actions/` (effects.yaml, facts.yaml, governance/, schemas/), `openspec-generation/openspec/config.json` (10 workflows: propose, explore, new, continue, apply, update, ff, sync, archive, verify), `openspec-runtimes/1.8.0`, `1.14.1` | settings and pinned runtimes | `openspec-kit2/config/model-roles.yaml`, `session-admission.yaml`; others none |
| `templates/` | agent-instruction.md, agents-block.md, evidence-and-acceptance-plan.md, roadmap.md | text templates | `openspec-kit2/templates/` (change, change-ledger, idea, idea-ledger, research, follow-ups, examples); `bin/agents-block.mjs` replaces agents-block.md |
| `pi/` | `package/` (LICENSE, README.md, `extensions/index.ts`) | the Pi extension | `openspec-kit2/pi/session-store.js`, `pi/test-guard.js` |

`openspec-kit2/` folders with no v1 counterpart: `schema/action-schema.md`,
`trace/` (conversion trace), `vendor/` (marked, mermaid for the read-only front
end `bin/framework-server.mjs`), `reference/`, `docs/`.
`openspec-kit2/install-manifest.txt` lists the paths `install.mjs` copies
(framework.md, templates/, pi/session-store.js, bin/osgk.mjs, bin/lib/, about 40
bin scripts, config/ ...).

---

## B. Maintainer content in this repository

### B1. The 29 capabilities in `openspec/specs/`

"req" = `### Requirement` headings. "kit paths" = matches of `.openspec-kit`;
"skills" = matches of `osgk-(change|plan|roadmap|improvement|same|manage)`.
Fates are suggestions only.

| Capability | req | kit paths | skills | Requires (one line) | Suggested fate and reason |
|---|---|---|---|---|---|
| agent-action-runtime | 165 | 2 | 7 | per-turn frame confirmation with private session action results | retire: describes v1 confirm-frame runtime that v2 lacks |
| change-completion | 74 | 1 | 1 | guarded sync, archive, roadmap transition, final checkpoint | rewrite for v2: behaviour continues in v2 `change.complete` |
| change-execution | 83 | 0 | 1 | uninterrupted implementation, evidence, checkpoint | rewrite for v2: same behaviour owned by v2 execute action |
| change-initiation | 135 | 0 | 0 | authorized outcome becomes an apply-ready plan | rewrite for v2: v2 has `idea`/`change.propose` actions |
| change-review | 100 | 0 | 0 | independent verification, findings, acceptance readiness | rewrite for v2: v2 has `review.*` actions |
| change-update | 48 | 0 | 0 | bounded corrections to an existing plan | rewrite for v2: v2 has correction route |
| default-branch-integration | 19 | 0 | 0 | integrate approved work to default branch, remove residue | keep: v2 ported integrate and cleanup |
| distribution-boundary | 11 | 1 | 12 | boundary between distributable kit and maintenance content | rewrite for v2: payload becomes `.openspec-kit/` + manifest |
| documentation-management | 54 | 8 | 0 | documentation planning, ownership, placement | rewrite for v2: skill osgk-manage-documentation is v1 |
| evidence-driven-exploration | 25 | 0 | 0 | proportional exploration and evidence contract | keep: not tied to a v1 path |
| experiment-readiness | 22 | 0 | 0 | trustworthy experiments or honest technical failure | keep: not tied to a v1 path |
| governance-action-qualification | 57 | 0 | 0 | read-only deterministic qualification facts | retire: facts catalogue is v1 `agent-action-runtime` |
| governed-review | 153 | 0 | 0 | shared review, reviewer isolation, finding disposition | rewrite for v2: review actions replace it |
| governed-work | 443 | 7 | 19 | authority, routing, evidence, checkpoint for governed work | rewrite for v2: largest spec, names v1 skills most |
| improvement-reporting | 62 | 0 | 1 | privacy-bounded improvement proposals at `improvements/...` (17 path hits) | retire or rewrite: `improvements/` folders are closed by this change |
| line-ending-tolerance | 3 | 0 | 0 | tools behave the same with LF or CRLF | keep: applies to v2 tools |
| live-behaviour-checks | 13 | 0 | 0 | when live agent checks are needed | keep: not tied to a v1 path |
| openspec-runtime-integration | 76 | 1 | 0 | accepted OpenSpec runtime, preflight, generated skills | rewrite for v2: generated skills remain, v2 runner is `lib/openspec.mjs` |
| plan-review | 109 | 0 | 0 | independent review of an apply-ready plan | rewrite for v2: v2 `review.planning` |
| private-release-acquisition | 5 | 0 | 0 | credential-safe private release acquisition | keep: release path is maintainer tooling |
| project-integration-check | 12 | 0 | 0 | project-declared check before integration | keep: v2 ported `integration-check` |
| project-runtime-selection | 6 | 0 | 0 | select a qualified OpenSpec package per project pin | keep: v2 runner keeps the pin |
| release-readiness | 15 | 0 | 0 | immutable green evidence for the first release | keep: maintainer rule, release path unchanged |
| repository-test-limits | 12 | 0 | 0 | size/time limits for this repository's tests (13 matches for v1 paths or `./osgk`) | keep: describes repo tooling `osgk-test` |
| roadmap-development | 90 | 1 | 0 | evidence-led roadmap development (9 `roadmaps/` hits) | retire: v2 replaces roadmaps with ideas |
| same-context-rewrite | 8 | 0 | 0 | same-context rewrite operation | rewrite for v2: skill osgk-same-context-rewrite is v1 |
| test-suite-contract | 7 | 0 | 0 | limits a project declares for tests | keep: not tied to a v1 path |
| toolkit-installation | 27 | 0 | 0 | safe approval-bound install of one release | rewrite for v2: v2 `install.mjs` is a copy-in |
| toolkit-upgrade | 19 | 0 | 1 | safe upgrade from a recognized install | rewrite for v2: no v2 upgrade command found |

Other counts: the 13 matches shown for repository-test-limits came from the
`./osgk` pattern (`osgk-test`); recounting with `.openspec-kit` only gives 0.

### B2. Root and `docs/` documents

| File | Lines | What it describes | v1 refs |
|---|---|---|---|
| `README.md` | 140 | the kit as a product: what it does, install, workflows | 15 |
| `AGENTS.md` | 224 | project-owned intro (lines 1-46: orientation, test-run budget, publication policy "balanced"); managed block `BEGIN` at line 47 | 19 (whole file); project-owned part names `openspec-kit2/` (line 21), `roadmaps/` (line 24), `.openspec-kit/` payload (line 29), `.agents/skills/osgk-*/` (line 29) |
| `docs/README.md` | 92 | documentation index | 29 |
| `docs/documentation-map.md` | 49 | placement map for the source repository | 6 |
| `docs/release-readiness.md` | 83 | how to prepare an OSGK release | 4 |
| `docs/testing.md` | 721 | test rules, groups, proportional maintenance, test-run budget (heading at "Test-run budget (interim guardrails)") | 23 |
| `docs/toolkit-setup.md` | 104 | setup and recovery | 9 |

### B3. Scripts and root files

| File | Lines | What it does | Depends on v1 paths? |
|---|---|---|---|
| `scripts/confirm-frame-eval.mjs` | 141 | evaluates confirm-frame behaviour | no refs (but names a v1 command by purpose) |
| `scripts/confirm-frame-paired-run.mjs` | 14 | paired run of the eval | no refs |
| `scripts/confirm-frame-review-projection.mjs` | 98 | projects review data for the eval | yes, 9 refs |
| `scripts/host-test-lock.mjs` | 112 | one test run at a time per host | no refs |
| `scripts/live-check-setup.mjs` | 199 | sets up live agent checks | yes, 7 refs |
| `scripts/osgk-release-bundle.mjs` | 241 | builds the release bundle from the payload | yes, 22 refs (reads `distribution.txt`) |
| `scripts/pre-integration-check.mjs` | 107 | this repository's integration check (`.osgk/integration-check.yaml` runs it) | 2 refs; `SKIP_PREFIXES` at line 25 includes `openspec-kit2/` |
| `scripts/project-sanitized-session-turns.py` | 148 | sanitizes session turns for evidence | no refs |
| `scripts/release.mjs` | 218 | release command behind `osgk-release` | 1 ref |
| `scripts/replay-completion-stops.mjs` | 112 | replays completion stops | yes, 4 refs |
| `scripts/test-inventory.mjs` | 163 | checks size of every `tests/*.test.mjs` | no refs |
| `scripts/test-rules.mjs` | 292 | runs tiers under the test rules | 2 refs |
| `scripts/test-timing-reporter.mjs` | 10 | test reporter | no refs |
| `osgk-test` | 13 | runs `scripts/test-rules.mjs` with `./tests/support/git-isolation.mjs` preload; `--integration` | 1 ref (the usage text names `./osgk-test`); no `.openspec-kit` path |
| `osgk-release` / `osgk-release.cmd` | 4 / 2 | wrappers for `scripts/release.mjs` | no |
| `package.json` | 14 | private package; dev dependency `@earendil-works/pi-coding-agent` 0.84.4 | no |
| `.github/workflows/tests.yml` | about 45 | report-only tests on pushes to main; installs OpenSpec 1.14.1, runs `./osgk runtime prepare --approve` (line 32), `./osgk-test`, `./osgk-test --integration` | yes: `./osgk runtime prepare` (v1 command, no v2 counterpart found) |
| `.osgk/integration-check.yaml` | 3 | declares `node scripts/pre-integration-check.mjs`, timeout 600 | no |

### B4. `tests/` (92 tracked files)

63 `*.test.mjs` (12,947 lines in total), 18 other `guidance-evaluation-*`
files (17 fixtures and `guidance-evaluation-harness.mjs`), `pty-interaction.mjs`,
10 files in `tests/support/`. Grouping is by file name and imports; "v1 refs" is
`.openspec-kit/` or `./osgk` matches in the file.

**Group 1: v1 payload (52 test files).** Everything in the 63 except group 2.
- `agent-action-runtime*.test.mjs` (13): `agent-action-runtime`, `-bash-interruption`, `-bash-settings`, `-bash-turns`, `-bash`, `-compaction`, `-confirmation`, `-failures`, `-history`, `-overflow`, `-platform`, `-routing`, `-targets` (13-24 refs each)
- `openspec-archive-rehearsal*.test.mjs` (13): `openspec-archive-rehearsal`, `-captured-evidence`, `-combination`, `-conflicts`, `-eof-retry`, `-final-check`, `-hints-and-check`, `-mixed-endings`, `-recovery`, `-restoration`, `-reuse`, `-roadmap-evidence`, `-roadmap-tracked` (2-3 refs each)
- `pi-*` (5): `pi-extension` (20 refs), `-delivery` (7), `-recovery` (4), `-restoration` (1), `pi-trust` (1)
- `branch-cleanup*` (3): `branch-cleanup`, `-families`, `-removal`; `default-branch-integration*` (3): `default-branch-integration`, `-lineage`, `-removal`
- `session-handoff` (1; 76 refs)
- 14 single files: `distribution-boundary`, `documentation-target-review` (15 refs), `frame-cli-mode`, `governance-fact-catalog` (10), `governed-publication-policy` (reads `.openspec-kit/` docs), `governed-workspace`, `integration-check`, `line-endings`, `local-residue`, `openspec-archive-transaction`, `openspec-preflight`, `openspec-runtime`, `osgk-updater` (91 refs), `target-creation-check`
- Note: v2 ported integrate, integration-check, branch-cleanup, target-creation-check and openspec-preflight code; these tests target v1's copies in `.openspec-kit/`.

**Group 2: the repository's own tooling (11 test files).** `confirm-frame-eval`,
`guidance-evaluation-harness`, `host-test-lock`, `test-rules`, `osgk-release-bundle`
(7 kit refs; reads the payload), `pre-integration-selection` (names
`openspec-kit2/` at line 47), `roadmap-organization`, `improvement-organization`,
`git-isolation`, `openspec-feature-policy`, `external-advisory-publication`
(git hooks and remotes, no kit path).

**Group 3: other.** 29 non-test files: the 18 `guidance-evaluation-*` files (17 fixtures plus
`guidance-evaluation-harness.mjs`), `pty-interaction.mjs`, and the 10 helpers in
`tests/support/` (branch-cleanup-fixture, default-branch-fixture,
git-isolation, git-template, native-fixture, pi-extension-fixture,
rehearsal-declared-fixture, rehearsal-fixture, rehearsal-roadmap-fixture,
temp-dir). `tests/support/pi-extension-fixture.mjs` serves group 1.

Not done: exact per-file assignment of the 63 test files was made by name and
by import/path grep, not by reading each file; treat group sizes as approximate.
`openspec-kit2/` has no `*.test.*` file; its checks are `bin/check-*.mjs`
(`check-all.mjs`, `check-all-portable.txt`).

### B5. `.agents/skills/openspec-*` (10)

Ten skills: openspec-apply-change, -archive-change, -continue-change, -explore,
-ff-change, -new-change, -propose, -sync-specs, -update-change, -verify-change.
- Generator: OpenSpec itself (`generatedBy: "1.14.1"`, `author: openspec` in
  `openspec-explore/SKILL.md`). The kit's input is
  `.openspec-kit/config/openspec-generation/openspec/config.json` (profile
  `custom`, delivery `skills`, the 10 workflows above) and the runtime pinned in
  `.openspec-kit/config/openspec-runtimes/1.14.1`. They are not in
  `distribution.txt`.
- v2 use: `openspec-kit2/docs/kit-map.md:20` lists them as "Upstream OpenSpec
  skills ... owned upstream; kit skills c...". `openspec-kit2/bin/lib/openspec.mjs:32`
  wraps `openspec-apply-instructions` (an OpenSpec CLI call, not a skill). No
  v2 file reads `.agents/skills/openspec-*/SKILL.md`. `openspec-kit2/framework.md`
  and `docs/framework-history.md` mention the names.

---

## C. The rename

### C1. Hard-coded `openspec-kit2` / `.openspec-kit2`

Inside `openspec-kit2/` (grep `openspec-kit2`, counting lines, not files):

| Folder | Files | Hits | Notes |
|---|---|---|---|
| root (`README.md`, `framework.md`) | 2 | 42 | README lines 1, 89, 108, 113, 136, 373, 378; framework.md about 35 lines, mostly "Built by change ... as `openspec-kit2/bin/...`" prose (4505-5423) |
| `bin/` | 7 | 19 | check-records, check-server, check-session, install, test-env, trace, lib/kit |
| `reference/` | 1 | 17 | `framework-before-m3.md` |
| `trace/` | 8 | 21 | README.md (13), lib/known-answers, lib/reading, lib/split, table/actions, always-on, facts, rules (1 each) |
| `docs/` | 1 | 3 | `test-environment.md` |
| `vendor/` | 1 | 1 | `README.md:6` |

Outside `openspec-kit2/` (files naming `openspec-kit2`): `openspec/changes/**`
491 files (nearly all archived), `roadmaps/action-framework-conversion` 57,
`roadmaps/action-framework` 7, `improvements/archive` 2, and:
`AGENTS.md:21`, `.gitattributes:4` (`openspec-kit2/vendor/** -text`),
`docs/README.md:45`, `docs/documentation-map.md:20`,
`scripts/pre-integration-check.mjs:25` (`SKIP_PREFIXES`),
`tests/pre-integration-selection.test.mjs:47`.

`.openspec-kit2` (with the dot) in installed-kit code: `openspec-kit2/bin/install.mjs:2,5,14`
(`export const DIR = '.openspec-kit2'`), `bin/check-session.mjs:436,438,511,516`;
archived changes mention it in 5 files.

### C2. Key places

| Place | Line | Fact |
|---|---|---|
| `openspec-kit2/bin/install.mjs` | 14 | `export const DIR = '.openspec-kit2';` drives every installed path |
| same | 16-19 | `WRAPPER`: sh script `exec node "$here/${DIR}/bin/osgk.mjs" "$@"` |
| same | 21 | `EXTENSION`: `export {default} from '../../${DIR}/pi/session-store.js';` written to `.pi/extensions/osgk-session.js` (line 42) |
| same | 23 | `GUARD`: re-exports `${DIR}/pi/test-guard.js`; written by `test-env build` only |
| same | 40 | writes `osgk` and sets mode 0755 |
| `openspec-kit2/install-manifest.txt` | whole | lists paths to copy; names no `openspec-kit2` string (relative to the kit folder) |
| `openspec-kit2/bin/lib/kit.mjs` | 12-15 | `kitRoot` finds a folder holding `.openspec-kit` (v1 name) beside, in the parent, or in an ancestor |
| `openspec-kit2/bin/check-session.mjs` | 436, 438, 511, 516 | tests compare `.openspec-kit2/` paths in an installed copy; also builds a fake v1 project at 451-467 |
| `openspec-kit2/bin/check-server.mjs` | 86, 89 | reads `.openspec-kit/distribution.txt` and fails if it names `openspec-kit2` or `framework-server` |
| `openspec-kit2/bin/check-framework.mjs` | 376 | reads `install-manifest.txt` and `../.openspec-kit/distribution.txt` |
| `openspec-kit2/bin/test-env.mjs` | 70 | reads `.openspec-kit/distribution.txt` (to copy the kit into a test project); line 27 names `openspec-kit2/docs`, `roadmaps/action-framework` |
| `openspec-kit2/bin/lib/rehearsal.mjs` | 113 | `path.startsWith('.openspec-kit/docs/generated/')` returns 'generated' |
| `openspec-kit2/bin/check-records.mjs` | 374, 808, 816 | reads `roadmaps/action-framework/roadmap.md`; checks "Built by change" text naming `openspec-kit2/bin/...` |
| Pi extension line | v1 `.pi/extensions/osgk.ts:1` | `export { default } from "../../.openspec-kit/pi/package/extensions/index.ts";` (v2 equivalent is the installer-written `osgk-session.js`; its target is `${DIR}/pi/session-store.js`) |

### C3. How `install.mjs` recognises v1

`openspec-kit2/bin/install.mjs:29`:
`if (existsSync(join(root, '.openspec-kit'))) throw refuse(\`${root} has .openspec-kit/: the v1 kit is installed; remove it first\`);`
Line 4 (header) says it "Refuses a folder that has .openspec-kit/ (v1) or is not
the root of a Git checkout." Recognition is only the existence of
`.openspec-kit/`. After the rename `.openspec-kit/` would be v2's own folder, so
this test would refuse a v2 install over itself (fact, from the line).

---

## D. The strategy conversion

### D1. What a v2 idea carries (`openspec-kit2/framework.md`, `openspec-kit2/templates/`)

Common header fields in every entry template (lines 2-13 of
`templates/idea/intent.md` and `sequence.md`): `version, kind, record, idea,
action, route, date, session, source, purpose, authority, base, summary`.

| Record | Template | Required sections (headings) |
|---|---|---|
| intent (`kind: intent`) | `templates/idea/intent.md` (45 lines) | Objective; Boundaries; Definition of done (numbered, must-have or nice-to-have, "observed by: owner / check / lifecycle"); Measures of success (confirmed at completion or in real use); Open questions (now or deferred, with reopen condition); Evidence at hand; Owner answers; Self-check |
| sequence (`kind: sequence`) | `templates/idea/sequence.md` (49 lines) | Roadmap objective; Evidence and constraints; Simpler alternative considered; Items (per item `### <n>. <name>` with `result`, `scope`, `real-use-scenario`, `depends-on`, `key-research-findings`, `decisions`, `open-questions`, optional `dropped`); Decisions and rejected paths; Revision triggers; Owner approval; Self-check |
| ledger: review | `templates/idea-ledger/review.md` (38) | Coverage and rigor; Isolation; Lines; Limitations |
| ledger: review disposition | `idea-ledger/review-disposition.md` (37) | Round; Lines; Route; Limitations |
| ledger: blocker | `idea-ledger/blocker.md` (29) | What stopped; What was tried; Best explanation; What would unblock it |
| ledger: disposition | `idea-ledger/disposition.md` (45) | Why; How far it got; Trace; Other open items |
| ledger: sequencing decision | `idea-ledger/sequencing-decision.md` (26) | Why; Revisit; Self-check |
| research: plan | `research/plan.md` (23) | Execution direction; Questions |
| research: report | `research/report.md` (24) | Answers; Supersedes |
| follow-up | `follow-ups/follow-up.md` (41) | (outside the idea) |

Item status is not written: `framework.md:538` "An item's status is never
written: it is derived from the records (not started when no change names it;
underway when a change's origin entry names it and the change has no completion
entry; delivered when that change has a completion entry)".

**When work is a sequence** (exact text, `framework.md:469`, action
`develop-objective`'s sequencing step): "Decide, from the approved objective and
the research, whether the work is one change or a sequence of changes. For a
single change, record that decision and why as a sequencing decision in the idea
ledger and go to change.propose, where the owner sees it. For a sequence,
develop with the owner the evidence-led sequence that reaches one tangible
multi-change objective, have it approved, and write it as the sequence entry.
Nothing here starts implementation." Also `framework.md:514`: "`idea` › sequence
... · when: the work is a sequence". And `framework.md:3507`: "Sequence entry.
Written only when the work is a sequence (a conditional record; a single change
leaves a sequencing decision in the ledger instead)."

**Parked, conditional, spanning several changes:**
- Parked: `framework.md:334`: "There is no park and no resumption (owner,
  2026-10-27): the pursue now route and the left for now route (owner,
  2026-11-15) each commit the written intent and any supplied report, and left
  for now ends there and writes no state; an idea with an intent and no change
  naming it is not started on". Route list at line 312: "left for now → left at
  its intent". So an idea can be left at its intent; "parked" as a status does not exist.
- Conditional: only as the "conditional record" label for the sequence entry
  (`framework.md:3507`, `498`); open questions can be marked "deferred (reopen
  when: <condition>)" (`templates/idea/intent.md`, Open questions). No conditional item status found.
- Spanning several changes: yes, via the sequence entry; "a change's origin entry
  names" the item (`framework.md:538`). One idea with a sequence may replace several ideas or changes
  with a common purpose (`framework.md:234`). An item may be dropped with a
  `dropped:` line (`templates/idea/sequence.md`).

### D2. `roadmaps/action-framework/`

| File | Bytes |
|---|---|
| `roadmap.md` | 173,517 (2,880 lines) |
| `review.md` | 141,622 |
| `owner-direction.md` | 29,134 |
| `procedures-outline.md` | 22,761 |
| `evidence-review-2026-11-30.md` | 16,515 |
| `placement-decision.md` | 8,079 |
| `weight-assessment.md` | 5,794 |
| `review-history/2026-10-28-initial-roadmap-review.md` | 4,482 |
| `b1-design-inputs.md` | 3,127 |
| `review-history/README.md` | 480 |

10 files.

`roadmap.md` top-level (`##`) sections:

| Line | Section | Suggested v2 home (suggestion, one-line reason) |
|---|---|---|
| 1 | title | history only: label |
| 3 | Objective and audience | intent: Objective |
| 16 | Source direction | research: owner direction as supplied evidence |
| 241 | Principles | intent: Boundaries; the rest history only |
| 340 | The cutover line | sequence: Items (the "after cutover" part) and Revision triggers |
| 759 | Current sequence (2026-11-21) | sequence: Items |
| 2874 | Completion | intent: Definition of done / Measures of success |

Items (`###`), 35 in total. Status is the first line of each item.

| Line | Item | Status in the file | Suggested home (suggestion, reason) |
|---|---|---|---|
| 420 | L. Live-test rules and tooling | Proposed; starts after C7b and owner's go | sequence item: not started |
| 509 | O1. Mechanical command and card ergonomics | Proposed; after L | sequence item: not started |
| 607 | O2. Outcome-driven planning and single-action execution | Proposed; after O1 | sequence item: not started |
| 687 | O3. Choosing the model and reasoning level | Proposed; "parked until O1 and O2 report" | sequence item (v2 has no park; use `depends-on`) |
| 730 | H. Move projects that use v1 onto v2 | Proposed; after C7b | sequence item: not started |
| 749 | V. The first v2 release | Proposed; after H | sequence item: not started |
| 877 | B1. Hand-rendered card run | Done, archived change | history only: delivered, change completion entry |
| 903 | B1b. Card efficiency | Done | history only |
| 935 | B3. Git and Pi spike | Done | history only |
| 966 | C1. Renderer, parser, invariant checker | Done | history only |
| 1003 | P. Where ideas and changes live in Git | Done | history only (decision lives in `placement-decision.md`) |
| 1057 | W1. Weight design | Done | history only |
| 1128 | W2. Renderer, parser, checker for lighter design | Done | history only |
| 1172 | C2. Ledger layer | Done | history only |
| 1232 | C3a. The v2 session | Done | history only |
| 1280 | C3b. Planning action commands | Done | history only |
| 1355 | Sa. Session interface and Paseo adapter | Done | history only |
| 1432 | W3. Card delivery | Done | history only |
| 1525 | M1. Slim the rules | Done | history only |
| 1606 | M2. Trial of outcome cards | Done | history only |
| 1730 | M3. Rewrite and adopt | Done | history only |
| 1898 | Sb. Routes that start sessions | Done | history only |
| 1947 | C4. `change.write` and `review.planning` | Done | history only |
| 2016 | E. Two experiments | Merged into C4 and C5 | history only |
| 2027 | C5. Execute and delivery | Done | history only |
| 2137 | C6. `change.complete`, `review.dispose` | Done | history only |
| 2222 | R2. Routing adapter | (no status; split into R2a, R2b) | history only |
| 2230 | R2a. Routing adapter, related ideas | Done | history only |
| 2275 | R2b. Every pass-off proven live | Done | history only |
| 2344 | C9. Front end stays read-only | Done | history only |
| 2372 | K1. Carry v1's changes | Done | history only |
| 2436 | C7a. Cutover proof | Done | history only |
| 2549 | K2. Integrate on a non-GitHub origin | Done | history only |
| 2616 | K3. Fix v2's gaps | Done | history only |
| 2771 | C7b. Governed cutover: one clean break | Proposed; planned as `governed-cutover` | the change itself; ledger entry for the sequence's first item |

Other record-like places inside `roadmap.md`: the "Needed before cutover" list (line 342), "Dropped with the
owner-configured models roadmap" (388), "After cutover, on this roadmap" (405),
"Not yet assigned after cutover" (714), "Suggested models (owner, 2026-11-21)"
(803). Suggestion for these: research or intent Boundaries, since they are
notes with no item of their own.

Other files (suggestion): `owner-direction.md` (29 KB) research (supplied
evidence); `placement-decision.md` history only (adopted by change
`adopt-placement-decision`); `procedures-outline.md`, `weight-assessment.md`,
`b1-design-inputs.md`, `evidence-review-2026-11-30.md` research; `review.md`
and `review-history/` history only (v2 `idea-ledger` has review entries, but
the content is v1-era prose).

### D3. Roadmaps and improvements to close or convert

`roadmaps/` holds: `action-framework`, `action-framework-conversion`,
`owner-configured-models-toward-automated-lifecycle-handoffs`,
`test-suite-standards`, `archive/` (7 dated collections), plus
`improvements/README.md`.

**`roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/`** (17 files)
- `roadmap.md` 26,657 B; `review.md` 984 B
- `references/2026-10-28-pre-action-framework-roadmap.md` 41,536 B
- `review-history/` 13 files: 2026-10-16 initial-review (4,347), context-provenance-transitions-revision-review (20,746), item-1-completion-reconciliation-review (4,620), one-approval-revision-review (2,014), proportional-review-routing-revision-review (8,263); 2026-10-20 pre-recovery-reconciliation-review (14,649); 2026-10-21 isolation-guard-reconciliation-review (4,031), pre-isolation-guard-reconciliation-review (9,684); 2026-10-23 persona-contexts-isolated-review (2,975), persona-contexts-revision-review (5,447), pre-session-memory-revision-review (5,590); 2026-10-28 action-framework-revision-review (3,610); 2026-10-30 item-1-host-wide-layers-reconciliation-review (4,052)

**`roadmaps/test-suite-standards/`** (2 files): `roadmap.md` 31,468 B; `review.md` 19,437 B

**`roadmaps/action-framework-conversion/`** (201 files, 12 MB): `roadmap.md` 54,825 B; `review.md` 50,605 B;
`conversion-process.md` 11,393 B; `evidence/` 4 files (`2026-11-09-s2-model-comparison.md`, a folder of
the same name, `2026-11-15-simplest-design-review.md`); `review-history/` 3 files (README, `2026-10-28-a4a-proof-correction.md`,
`2026-10-28-initial-roadmap-review.md`); `workspace/` 191 files: `README.md`, `STATUS.md`, `HANDOFF.md`, `drafts.md`,
`bin/` (4), `docs/` (14), `history/` (38), `conversion/` (131 in 14 subfolders: adoption, change, change-initiate,
complete, drift, execute, frame, mechanics, planning, propagation, research, review, routing, sessions).
Named by `AGENTS.md:24`, `docs/documentation-map.md:21`, `openspec-kit2/README.md:101,369`,
`openspec-kit2/docs/roadmap-as-idea.md:5,126`.

**Active improvement packets** (9 packets, 13 files):
- `improvements/bugs/persist-isolated-review-results/`: improvement.md (4,892), evidence.md (1,931)
- `improvements/features/add-bounded-cheap-classifier/`: improvement.md (15,508), support-brief.md (19,347)
- `.../area-based-test-selection/`: improvement.md (5,729)
- `.../cross-platform-line-endings/`: improvement.md (9,993)
- `.../domain-packs/`: improvement.md (9,090)
- `.../guard-bulk-rewrite-commands/`: improvement.md (4,752)
- `.../live-check-design-lessons/`: improvement.md (19,087), evidence.md (9,091)
- `.../optimize-harness-context-compaction/`: improvement.md (15,498), support-brief.md (18,837)
- `.../title-close-and-resume-job-workers/`: improvement.md (6,343)

Also `improvements/README.md` and `improvements/archive/` (about 95 dated folders).

### D4. Links into `roadmaps/` or `improvements/` from outside them

Counts are lines or files from `git grep` of `roadmaps/` or `improvements/`;
archived changes and `openspec-kit2/trace`, `framework.md`, `reference` are
summarised, the rest listed. Not done: a markdown-link-only filter; hits include
prose and code paths.

Summary: `openspec/changes/**` 664 files mention either folder (about 205 name
`roadmaps/action-framework-conversion`, 31 name `roadmaps/test-suite-standards`,
13 name the owner-configured-models roadmap). Each of the 9 active improvement
packets is named by archived changes or by `roadmaps/action-framework-conversion`
files (`optimize-harness-context-compaction`, `title-close-and-resume-job-workers`,
also in `openspec-kit2/framework.md` and `openspec-kit2/reference/*`).

Listed (non-archive, outside the roadmap/improvement folders):

| Path:line | Target |
|---|---|
| `AGENTS.md:24` | `roadmaps/action-framework-conversion/workspace/` |
| `docs/README.md:43` | `roadmaps/archive/2026-08-11-openspec-governance-kit-v1/...` |
| `docs/documentation-map.md:21` | `roadmaps/<roadmap>/workspace/`, `roadmaps/action-framework-conversion/workspace/` |
| `docs/testing.md:62` | `roadmaps/test-suite-standards/roadmap.md` |
| `openspec-kit2/README.md:101, 369` | `.../action-framework-conversion/workspace/history/adopted-drafts/`, `workspace/README.md` |
| `openspec-kit2/docs/roadmap-as-idea.md:5, 126` | `../../roadmaps/action-framework-conversion/workspace/docs/planning-lead.md` |
| `openspec-kit2/docs/principles.md:115`, `docs/placement-model.md:3`, `docs/artifacts.md` | `roadmaps/action-framework/placement-decision.md` and roadmap item M3 |
| `openspec-kit2/schema/action-schema.md:439, 817` | `roadmaps/action-framework/placement-decision.md`, `owner-direction.md` |
| `openspec-kit2/bin/check-records.mjs:374` | reads `roadmaps/action-framework/roadmap.md` at run time |
| `openspec-kit2/bin/test-env.mjs:27` | `roadmaps/action-framework` as a copied folder |
| `openspec-kit2/bin/lib/kit.mjs` (comment) | `roadmaps/<roadmap>/workspace/` |
| `scripts/pre-integration-check.mjs:25` | `SKIP_PREFIXES` includes `roadmaps/`, `improvements/` |
| `tests/pre-integration-selection.test.mjs` (7 lines) | the same prefixes |
| `tests/agent-action-runtime-targets.test.mjs` (8), `-history.test.mjs` (3), `roadmap-organization.test.mjs`, `target-creation-check.test.mjs`, `default-branch-integration-removal.test.mjs`, `openspec-archive-rehearsal-roadmap-evidence.test.mjs` (5), `-roadmap-tracked.test.mjs` (2), `tests/support/{rehearsal-roadmap,native,default-branch}-fixture.mjs` | `roadmaps/`, `improvements/` paths (many as fixture names; `roadmap-organization` reads `roadmaps/archive/2026-08-11-openspec-governance-kit-v1`) |
| `.openspec-kit/lib/agent-action-runtime/targets.mjs:84-90, 204` | catalogue directories `improvements/features`, `improvements/bugs`, `roadmaps/archive`, `improvements/archive` |
| `.openspec-kit/lib/agent-action-runtime/template.mjs:51-52` | bug and feature group filters |
| `.openspec-kit/lib/target-creation-check.mjs:86` | directories checked for duplicate target names |
| `.openspec-kit/lib/integrate.mjs`, `.openspec-kit/bin/openspec-archive-rehearsal.mjs` (2) | roadmap paths in archive rehearsal |
| `.openspec-kit/standards/roadmaps.md` (7), `improvement-proposals.md` (4), `documentation-map.md` (4, lines 56-58) | folder rules |
| `.openspec-kit/docs/improvement-proposals.md:53,55,104`, `.openspec-kit/templates/roadmap.md` | folder rules and template |
| `.agents/skills/osgk-roadmap-develop/SKILL.md` (2), `osgk-change-complete/SKILL.md` (2) | roadmap paths |
| `openspec/specs/improvement-reporting/spec.md` (17), `roadmap-development/spec.md` (6, lines 626, 763, 1086), `distribution-boundary/spec.md` (1) | folder rules |

---

## E. Self-hosting facts

### E1. How v2 resolves the kit folder and its inputs

- `osgk` wrapper (`install.mjs:16-19`): `here` is the wrapper's directory;
  execs `node "$here/${DIR}/bin/osgk.mjs"`, with `DIR = '.openspec-kit2'` (line 14).
- Pi extension (`install.mjs:21`): `export {default} from '../../${DIR}/pi/session-store.js';`,
  written to `.pi/extensions/osgk-session.js` (line 42). Test guard: line 23.
- `openspec-kit2/bin/osgk.mjs:12`: `const KIT = join(dirname(fileURLToPath(import.meta.url)), '..');`
  The kit folder is the parent of `bin/`, relative to the script, whatever its
  name. Commands run `join(KIT, 'bin', script)` (lines 60, 74).
- `openspec-kit2/bin/lib/kit.mjs:9-16` `kitRoot(root, argv)`: first `--kit <path>`; then `OSGK_KIT`; then the first
  of `../openspec-governance-kit` or the parent folder that contains `.openspec-kit`
  (v1 name); then the first ancestor of `root` with `.openspec-kit`; else the
  sibling default. This is for commands that read another kit repository
  (the conversion workspace), not for the wrapper.
- Rule block: `openspec-kit2/bin/agents-block.mjs:18-22` `KIT` is the script's
  parent; `block()` is rendered from `load(kit)` of `framework.md` through
  `renderStatic`; markers `BEGIN OSGK STATIC RULES` (line 12). `agents-block check|write [--file] [--kit]`.
- Cards: `bin/render.mjs:12-14` `root` = parent of `bin/`; default
  `frameworkPath = join(root, 'framework.md')`; templates from `templates/`.
  `lib/framework.mjs:431` `load(root)` reads `root/framework.md`.
- Model roles: `bin/lib/model-roles.mjs:51` kit layer
  `join(kit, 'config', 'model-roles.yaml')` (required); then host file
  (`$XDG_CONFIG_HOME/osgk/model-roles.yaml`, line 23, or `~/.config/osgk/model-roles.yaml`,
  line 24); project `.osgk/model-roles.yaml`; change
  `openspec/changes/<name>/model-roles.yaml` at `change/<name>` (read with `git show`).
- Session admission: `openspec-kit2/config/session-admission.yaml` (8 lines).
- In short: v2 commands resolve the kit by the script's own location; only the
  installer, the wrapper, the extension line, and `kit.mjs`'s `.openspec-kit`
  search carry the folder name.

### E2. v1 session helper: working folder of a started session

`.openspec-kit/bin/session-handoff.mjs:13-15` usage: `start --entry
osgk-change-initiate --target <name> ... (from any checkout; launches in the
change worktree, or the default workspace when none exists)`; `start --work
--task-file <f> ... [--workspace <path of an existing registered workspace>]`.
Line 223 of `lib/session-handoff/paseo.mjs`: "Run from the change worktree on
its change/<name> branch with a checkpoint, or use --workspace for a work
session elsewhere."

- Review and executor (lifecycle entries): `lib/session-handoff/paseo.mjs:421`
  `placed ??= work && options.workspace ? await placeNamed() : nonChange ? await placeDefault() : await place();`
  `place()` (lines 332-347): `trees.filter(tree => tree.branch === branch)`; it
  needs exactly one registered worktree on the branch at the same checkpoint
  (`targets.length !== 1 || targets[0].checkpoint !== checkpoint` returns
  `packet-checkpoint-or-worktree-mismatch`); workspace must have
  `workspace.title === branch` and `isolation === 'worktree'` (line 346,
  else `workspace-identity-mismatch`); returns `cwd: targets[0].cwd`. The
  launch is `launchSession({... workspaceId: workspace.workspaceId, cwd: workspace.cwd ...})`
  (lines 446-447). So review and executor sessions start in the change's
  worktree; `--workspace` is not read on this route (`options.workspace` only
  matters when `work` is true).
- Work session (`--work`) with `--workspace`: `placeNamed()` (lines 317-331)
  matches the given path by realpath against `paseo workspace ls --json`;
  `cwd: want` (line 329). Any registered Paseo workspace is accepted, so the
  main checkout works only if it is registered; errors `workspace-not-registered` (line 325), `workspace-ambiguous` (326).
  Without `--workspace`, a work session uses `place()` (the change worktree). Work sessions
  skip the checkpoint identity check: `identityExempt: Boolean(nonChange || (work && options.workspace))` (line 301).
- Roadmap and improvement entries (`nonChange`): `placeDefault()` (lines 349-362):
  "The primary checkout's workspace, for a roadmap or improvement session; the caller's own worktree
  is never used"; returns `cwd: primary.repositoryRoot`, requires `workspace.isolation === 'local'` (line 361).
  Initiate with `--target <name>` binds the change's fresh worktree or the default workspace (comments at 268-286).
- Whether `/home/ubuntu/Dev/openspec-governance-kit` is registered as a Paseo
  workspace: not checked (no `paseo` command run, per the rules).

### E3. v1 commands that Change Review and Change Complete run from the checkout

Everything below runs through `./osgk` (wrapper `osgk:4`, which execs
`.openspec-kit/bin/osgk.mjs` from the wrapper's own folder) or
`node .openspec-kit/bin/...`; each would fail with "module not found" in a
checkout where `.openspec-kit/` was removed (fact from the wrapper path).

`.agents/skills/osgk-change-complete/SKILL.md`:
- `./osgk governance.confirm-frame establish` (line 406)
- `node .openspec-kit/bin/openspec-archive-rehearsal.mjs` (line 241; 4 mentions)
- `node .openspec-kit/bin/openspec-native.mjs` (line 346)
- `./osgk integration-check run` (469)
- `./osgk integrate-paths --tip <C> --base <B> --expected-default <T> --json` (507)
- `./osgk integrate --branch change/<name> --tip <C> --base <B> ...` (517)
- `node .openspec-kit/bin/generate-agent-action-catalog.mjs` (562)
- Also links to `.openspec-kit/standards/*` (operations-and-handoffs: `osgk integrate`, `integrate-paths`, `branch-cleanup`, `target-creation-check`).

`.agents/skills/osgk-change-review/SKILL.md` (479 lines): no `./osgk` or
`node .openspec-kit/bin/` command text found by grep; it links to
`.openspec-kit/standards/` files (lines 11, 88, 98, 113-176: governed-routing,
external-advisory, review-and-response, planning-and-exploration,
isolated-agent-profiles, change-boundaries, roadmaps, architecture-and-design,
documentation, testing-and-evidence). `review-and-response.md` names
`session-handoff.mjs start --kind` for an isolated reviewer. The review route
starts the reviewer through `session-handoff.mjs` (E2) and the Pi extension
(`.pi/extensions/osgk.ts:1`) loads `.openspec-kit/pi/package/extensions/index.ts`.

Also read from the checkout at run time (config, not commands):
`.openspec-kit/config/model-roles.yaml` and `session-admission.yaml`
(via `lib/session-handoff/profiles.mjs`), `.openspec-kit/config/openspec-runtimes/`,
`.openspec-kit/config/openspec-compatibility.json`, `.openspec-kit/distribution.txt`.
The `AGENTS.md` managed block links to `.openspec-kit/standards/workflow-rules.md`
and to the `.agents/skills/osgk-*` files.

Not done: the commands that v1 skills run inside Plan Review, Execute and
Initiate; not asked for.
