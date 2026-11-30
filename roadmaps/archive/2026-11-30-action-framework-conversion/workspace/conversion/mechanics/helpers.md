# Helpers

Sitting S4, 2026-11-17. One line for each command the design defines (`command:`), each H item (`h:`) and each `osgk` subcommand of today's kit (`subcommand:`), as `units.md` lists them, then the new H items this sitting's candidates name (H17 to H22), then the table "Facts and observers". "Rows" are the rows of `candidates.md` whose candidates name the unit. A4b uses this file to update `openspec-kit2/docs/rule-mechanics.md`. Work session F1, 2026-11-17, applied the decisions in `decisions.md`: each line now ends with its "Decided use", the rows whose decided home in `homes.md` uses it, and each H item gives its decided state (J32).

## Commands the design defines

- `command:admission` (`framework.md:2385`). Reads the records and the target's state to check that the current label admits the action and the write; writes nothing. Today's kit: not built. Rows: M139, M162, M188, M224 to M226, M231, FN14 to FN17, K98 to K105, T42, T44, T61, T64, T73, T74, T76, T82, T86 to T88, T139. Decided use: M109, M139, M162, M188, M226, FN15 to FN17, K53 to K56, K99 to K105 (`homes.md`).
- `command:branch-cleanup` (`framework.md:2402`). Reads Git (worktrees, tips, merged state) and the GitHub policy; removes merged branches and worktrees and fast-forwards the local default. Today's kit: `lib/branch-cleanup.mjs`, `subcommand:branch-cleanup`. Rows: M198, M228, M229, FN13, FN40, K115, K128 to K132, K191, P39, T97 to T101, T103 to T109, T114, T116, T119, T122, T191 to T195. Decided use: M195, M197, M198, M229, K128 to K132, K191, P39 (`homes.md`).
- `command:change.write` (`framework.md:481`). The action that writes the plan (an action, listed because it is a command unit). Today's kit: not built. Rows: none. Decided use: none; no decided home uses it.
- `command:git-changes` (`framework.md:2437`). Reads `git status --porcelain=v1 --untracked-files=all` in the change's worktree; writes nothing. Today's kit: not built. Rows: FN6, FN13. Decided use: FN6, through observer O14, which runs the same reading and from which the command is built (J26); FN13 is given by `git.changes` (J27).
- `command:github-repository-policy` (`framework.md:2454`). Reads a GitHub repository's effective integration policy through `gh api`; writes nothing. Today's kit: `lib/github-repository-policy.mjs`. Rows: K133, K134, K236, T109, T125, T140, T141. Decided use: K133, K134, K236 (`homes.md`).
- `command:integrate` (`framework.md:2471`). Reads the accepted completion tip and the default; writes a verified no-fast-forward merge and its publication. Today's kit: `lib/integrate.mjs`, `subcommand:integrate`. Rows: M228, M229, K136 to K139, K193, T114 to T126. Decided use: M228, K136 to K139, K193 (`homes.md`).
- `command:integrate-paths` (`framework.md:2488`). Reads the paths integration checks between the planning base, the completion tip and the default; writes nothing. Today's kit: `lib/integrate.mjs#integrationPaths`, `subcommand:integrate-paths`. Rows: K135, K192, T114, T117, T118, T121, T124. Decided use: K135, K192 (`homes.md`).
- `command:model-roles` (`framework.md:2505`). Reads the kit, host, project and change role layers; returns the model and reasoning pair for a profile. Today's kit: `lib/session-handoff/profiles.mjs`, `config/model-roles.yaml`. Rows: M180, FN24, K159, K161, T325 to T327, T329 to T333, T335. Decided use: FN24, K156, K159, K161 (`homes.md`).
- `command:openspec-apply-instructions` (`framework.md:2522`). Reads `openspec instructions apply --change <name> --json` for `plan.progress`; writes nothing. Today's kit: not built. Rows: M223, FN8. Decided use: FN8, through observer O24, which runs the same reading and from which the command is built (J26).
- `command:openspec-archive-rehearsal` (`framework.md:2539`). Reads the change and the specs; rehearses the archive in a temporary copy and compares the result; never mutates the change. Today's kit: `bin/openspec-archive-rehearsal.mjs`. Rows: M64 to M66, M68 to M72, M74, M106 to M108, M227, FN43, K114, K242 to K247, T187 to T190, T196 to T226. Decided use: M66, M68, M70, M106 to M108, M227, M235, K114, K242 to K247 (`homes.md`).
- `command:openspec-preflight` (`framework.md:2556`). Reads the pinned OpenSpec contract and runs `doctor --json` against the exact runtime; writes nothing. Today's kit: `bin/openspec-preflight.mjs`. Rows: FN43, K119 to K125, K196, K222, K229, K230, K232 to K235, T5, T201, T214, T216, T217, T231 to T243, T245, T246, T288. Decided use: K120 to K125, K196, K222, K229, K230, K232 to K235 (`homes.md`).
- `command:openspec-show` (`framework.md:2573`). Reads one spec or one change's artifacts through OpenSpec for `project.spec-text`; writes nothing. Today's kit: not built. Rows: M1 to M3, M29, M37, M64 to M66, FN4. Decided use: M3, M29, M236, FN4 (`homes.md`).
- `command:plan-readiness` (`framework.md:2590`). Reads the plan's artifacts and evidence labels for `plan.artifacts`; records ready or the exact failure. Today's kit: not built. Rows: FN7. Decided use: FN7 (`homes.md`).
- `command:project-context` (`framework.md:2607`). Reads OpenSpec's list of changes and specs and the project configuration for `project.inventory` and `project.context`; writes nothing. Today's kit: not built. Rows: FN2, FN3. Decided use: FN2, FN3, FN30 (`homes.md`).
- `command:record-header` (`framework.md:55`). Writes the `key: value` header of every record entry. Today's kit: not built. Rows: M98, M132, M154. Decided use: M98, M154 (`homes.md`).
- `command:reviewer-dispatch` (`framework.md:2641`). Starts one read-only reviewer session with a frozen packet, waits, collects one result and compares the repository snapshot. Today's kit: `lib/session-handoff/review.mjs`. Rows: M90, K155, K181 to K183, K185 to K188, T303, T307 to T309, T311, T315, T319, T338, T382 to T384, T386, T387, T391, T393. Decided use: M90, K155, K181 to K183, K185, K186 (`homes.md`).
- `command:sequence-status` (`framework.md:2658`). Reads the sequence entries on the `ideas` branch and the changes behind them for `sequence.item-status`; writes nothing. Today's kit: not built. Rows: FN5. Decided use: FN5 (`homes.md`).
- `command:session-launch` (`framework.md:2675`). Starts the target action's session after a route's commit, with its profile, model pair and packet. Today's kit: `lib/session-handoff/launch.mjs`. Rows: none. Decided use: none; no decided home uses it.
- `command:target-creation-check` (`framework.md:2692`). Reads GitHub (branches, pull requests, the default branch's files) for a duplicate before a new target is created; writes nothing. Today's kit: `lib/target-creation-check.mjs`, `subcommand:target-creation-check`. Rows: M136, K98 to K105, K126, K127, K195, T395 to T402. Decided use: M136, K126, K127, K195 (`homes.md`).
- `command:worktree` (`framework.md:2709`). Reads Git placement; verifies the process is in the change's registered worktree before a change-relative write. Today's kit: `lib/governed-workspace.mjs`. Rows: FN41, K146, K147, T149, T152 to T156, T240. Decided use: M171, K146 to K150, K226, K227 (`homes.md`).
- `command:execution-stop` (`drafts/review.md:384`). Ends the worker sessions of a live execution and records the stop on the review disposition entry. Today's kit: not built. Rows: M102, M103, M224, FN28. Decided use: M102, M103, M224, FN28 (`homes.md`).
- `command:integration-check` (`drafts/complete.md:242`). Reads the project's declared pre-integration check; runs it in a clean checkout; returns one result record. Today's kit: `lib/integration-check.mjs`, `subcommand:integration-check`. Rows: M64 to M66, M68, M71, M72, M113, M114, FN31, K140 to K143, K194, T178 to T186, T208, T217. Decided use: M66, M72, M113, M114, M242, K140 to K143, K194 (`homes.md`).
- `command:openspec-archive` (`drafts/complete.md:259`). Writes the archive: merges the deltas into the accepted specs and moves the change folder. Today's kit: in part: `bin/openspec-native.mjs archive` (audit item A32). Rows: M69, M70, M115, M116, T227 to T230. Decided use: M69, M115, M116 (`homes.md`).
- `command:follow-up` (`drafts/routing.md:648`). Reads and writes follow-up files on the `ideas` branch through `add`, `list`, `point`, `done` and `drop`. Today's kit: not built. Rows: M4, M7, M9, M13, M50, M63, M67, M75, M117, M118, M120 to M124, M126 to M130, M144 to M146, M152 to M154, M156 to M159, M187, M188, M198, M215, M220, FN9, FN33 to FN37. Decided use: M4, M7, M9, M13, M50, M63, M67, M75, M118, M120, M121, M123, M128 to M130, M144 to M146, M152, M153, M156 to M158, FN9, FN33 to FN36 (`homes.md`).
- `command:session-label` (`drafts/routing.md:685`). Reads and writes the session's one label (`show`, `set`, `clear`). Today's kit: not built. Rows: M131, M134, M147 to M149, M151, M160, M161, M167, FN21, K32 to K58, K79 to K87, K91, K94, K95, K110, K111, K197 to K199, K237 to K241, T1 to T16, T18 to T42, T46 to T53, T57, T58, T62, T64 to T68, T70 to T72, T77 to T84, T87, T88, T90 to T96, T133, T134, T138, T273 to T282. Decided use: M131, M134, M138, M147, M149, M151, M160, M161, M167, FN21 (`homes.md`).
- `command:session` (`drafts/sessions.md:462`). Starts, messages, waits for, reads, finds, labels and closes sessions through a harness adapter (nine operations). Today's kit: not built. Rows: M53, M58, M154, M169, M173 to M178, M180, M183 to M185, M187, M189 to M191, M196 to M198, M201 to M214, M220, FN10 to FN12, FN18 to FN20, FN22, FN23, FN28, FN29, K132, K144, K145, K148 to K154, K156 to K158, K162 to K180, K184, K187, K188, K224 to K227, T97 to T101, T103, T104, T107 to T109, T114, T116, T119, T122, T145 to T148, T150, T151, T154, T157, T159 to T164, T301, T302, T304 to T306, T308 to T314, T316 to T318, T320 to T324, T328, T333, T334, T336 to T381, T385 to T394. Decided use: M20, M53, M58, M169, M173 to M178, M180, M183, M185, M187, M189 to M191, M196, M201 to M214, M220, FN18 to FN20, FN22, FN23, K144, K145, K151 to K154, K157, K158, K162 to K180, K184, K188, K224, K225 (`homes.md`).

## H items

- `h:H1` (`docs/rule-mechanics.md`). Authorization summary: renders Scope, Mutation surfaces, Excluded authority and Sequence from the route about to be taken. Today's kit: not built. Rows: none. State (J32): Still listed. No row names it. Decided use: none; no decided home uses it.
- `h:H2` (`docs/rule-mechanics.md`). Plan readiness check: required sections, evidence labels, effect envelope, delta applicability; writes nothing. Today's kit: not built. Rows: none. State (J32): Covered by `command:plan-readiness` (`framework.md:2590`). Decided use: none; no decided home uses it.
- `h:H3` (`docs/rule-mechanics.md`). Concurrent-work overlap: this action's write set against paths changed on other active branches. Today's kit: not built. Rows: M30. State (J32): Still needed (M30). Decided use: M30 (`homes.md`).
- `h:H4` (`docs/rule-mechanics.md`). Target inventory: title and summary of every active idea, roadmap item and change. Today's kit: in part: `subcommand:actions` (`osgk actions facts --fact target.catalog`, `lib/agent-action-runtime/targets.mjs#targetCatalog`). Rows: M30, M78. State (J32): Renamed: merged into `osgk targets` (`docs/rule-mechanics.md:6-8`). The ideas part of H4 is `fact:idea.summary`. Decided use: none; no decided home uses it.
- `h:H5` (`docs/rule-mechanics.md`). Used-idea drift check: was an absorbed idea or packet changed since the planning base. Today's kit: not built. Rows: none. State (J32): Still listed. No row names it, and A4b decides whether to keep it. Decided use: none; no decided home uses it.
- `h:H6` (`docs/rule-mechanics.md`). Target state: a target's kind and lifecycle position. Today's kit: in part: `lib/agent-action-runtime/targets.mjs#selectedTargetEvidence`. Rows: M136 to M139. State (J32): Renamed with H4 and H7, and still needed: an idea's derived state (M100, FN39). Decided use: M100, FN39 (`homes.md`).
- `h:H7` (`docs/rule-mechanics.md`). Strategy reader: the remote default sha and the roadmap at it. Today's kit: not built. Rows: none. State (J32): Renamed: merged into `osgk targets` (`docs/rule-mechanics.md:6-8`). Decided use: none; no decided home uses it.
- `h:H8` (`docs/rule-mechanics.md`). Roadmap Done line: writes only the origin item's Done line. Today's kit: not built. Rows: none. State (J32): Still listed. No row names it, and A4b decides whether to keep it. Decided use: none; no decided home uses it.
- `h:H9` (`docs/rule-mechanics.md`). Ledger query: ledger entries by label or kind, review rounds so far, next finding number. Today's kit: not built. Rows: M1, M12, M20, M32, M37, M40, M43 to M47, M50, M60, M64, M76, M85, M92, M94, M170, M187, M192, M226, M228, M230, M231, FN25, FN27, FN38. State (J32): Still needed (M46, M92, M94, M231, FN25, FN27, FN38, and the rows added for audit items A5, A21 and A24). Decided use: M46, M92, M94, M230 to M232, FN25, FN27, FN38, FN44, FN47 (`homes.md`).
- `h:H10` (`docs/rule-mechanics.md`). Completion readiness: every planned label has exactly one terminal result. Today's kit: not built. Rows: none. State (J32): Still listed. No row names it, and A4b decides whether to keep it. Decided use: none; no decided home uses it.
- `h:H11` (`docs/rule-mechanics.md`). Experiment run record: setup and generation identities, exactly-once terminal state. Today's kit: not built. Rows: none. State (J32): Still listed. No row names it, and A4b decides whether to keep it. Decided use: none; no decided home uses it.
- `h:H12` (`docs/rule-mechanics.md`). Review preflight facts: Git facts and ledger labels for the review baseline. Today's kit: not built. Rows: M76, M77, M85, M86, M223, FN26. State (J32): Still needed (M85, FN26). Decided use: M85, FN26 (`homes.md`).
- `h:H13` (`docs/rule-mechanics.md`). Attempt counter: retry count and cumulative limits for paid runs. Today's kit: not built. Rows: none. State (J32): Conditional, as `docs/rule-mechanics.md` says. No row names it. Decided use: none; no decided home uses it.
- `h:H14` (`docs/rule-mechanics.md`). Checkpoint publish and receive: push a topic checkpoint and verify; fetch and verify containment. Today's kit: in part: `lib/integrate.mjs#guardedPush` publishes the default only. Rows: M218, M221. State (J32): Still needed (M218, M221). Decided use: M218, M221 (`homes.md`).
- `h:H15` (`docs/rule-mechanics.md`). Amend safety: was this commit relied on. Today's kit: not built. Rows: none. State (J32): Conditional, as `docs/rule-mechanics.md` says. No row names it. Decided use: none; no decided home uses it.
- `h:H16` (`docs/rule-mechanics.md`). Roadmap content protection: prospective merge-tree check over roadmap paths. Today's kit: in part: `bin/openspec-archive-rehearsal.mjs` takes `--roadmap-file` (K242). Rows: none. State (J32): Still needed. The replay used roadmap content protection by hand (RP19, RP26), and the practice archive has part of it (`--roadmap-file`, K242). Decided use: none; no decided home uses it.
- `h:H-A1d-1` (`drafts/routing.mapping.md:320`). How follow-up files written on the `ideas` branch are named, committed from another checkout, found while uncommitted and published. Today's kit: not built. Rows: M126, M159, M215 to M219, FN37. State (J32): Kept, with its three parts named in J24. How it writes a file for a branch that is not checked out is not designed here or anywhere; whoever builds it decides. Decided use: M126, M159, M215 to M217, FN37 (`homes.md`).

## Subcommands of today's kit

- `subcommand:branch-cleanup`. Today's kit: `bin/branch-cleanup.mjs` through `bin/osgk.mjs`. Design: `command:branch-cleanup`. Rows: M198, M228, M229; its K rows: K191. Decided use: M195, M197, M198, M229, K128 to K132, K191, P39 (`homes.md`).
- `subcommand:integrate-paths`. Today's kit: `bin/integrate.mjs#runIntegrationPathsCli`. Design: `command:integrate-paths`. Rows: its K rows: K192. Decided use: K135, K192 (`homes.md`).
- `subcommand:integration-check`. Today's kit: `bin/integration-check.mjs`. Design: `command:integration-check`. Rows: M64 to M66, M68, M71, M72, M113, M114; its K rows: K194. Decided use: M66, M72, M113, M114, M242, K140 to K143, K194 (`homes.md`).
- `subcommand:integrate`. Today's kit: `bin/integrate.mjs#runIntegrationCli`. Design: `command:integrate`. Rows: M228, M229; its K rows: K193. Decided use: M228, K136 to K139, K193 (`homes.md`).
- `subcommand:target-creation-check`. Today's kit: `bin/target-creation-check.mjs`. Design: `command:target-creation-check`. Rows: M136; its K rows: K195. Decided use: M136, K126, K127, K195 (`homes.md`).
- `subcommand:runtime`. Today's kit: `bin/openspec-runtime.mjs` (`osgk runtime prepare`, `exec`). Design: no design command by this name; candidates name `command:openspec-preflight` and held item "OpenSpec runtime store". Rows: its K rows: K196. Decided use: K120 to K125, K196, K222, K229, K230, K232 to K235 (`homes.md`).
- `subcommand:actions`. Today's kit: `bin/agent-action-tools.mjs` (`osgk actions facts`, `catalog`). Design: no design command; H4 (`docs/rule-mechanics.md:73`) extends its `target.catalog`. Rows: its K rows: K197. Decided use: none; no decided home uses it.
- `subcommand:presentation`. Today's kit: `bin/agent-action-tools.mjs` (presentation of a confirmation). Design: no design command; it serves the confirmation (Q2). Rows: its K rows: K198. Decided use: none; no decided home uses it.
- `subcommand:governance.confirm-frame`. Today's kit: `bin/governance-confirm-frame.mjs`, `config/agent-actions/governance/command.mjs`. Design: `command:session-label` takes its place at cutover (`drafts/routing.md:720`). Rows: its K rows: K83. Decided use: M131, M134, M138, M147, M149, M151, M160, M161, M167, FN21 (`homes.md`).
- `subcommand:default-updater`. Today's kit: `bin/osgk-updater.mjs`, `bin/osgk-upgrade.mjs`. Design: no design command; held item "Kit updater" (Q8). Rows: K160, K200 to K221, K223, K228, K231; its K rows: K200. Decided use: K160, K200 to K219, K221, K223 (`homes.md`).

## New H items

- **H17 · Chain reader** (added, J32). Reads a target's records at a named commit: intent, research, proposal, design, specs, tasks, drafts and ledger entries, with the commit each was read at. Today's kit: not built. Rows: M12, M16, M43, M60, M76, M80, M92. State (J32): Added (principle 4). Decided use: M37, M43, M47, M60, M76, M80 (`homes.md`).
- **H18 · Checkout state** (not added, J32). Reads from Git the current checkout, branch, commit, default branch and its tip, and whether the checkout is clean. Today's kit: not built. Rows: M34, M64, M74, M95, M107, M110, M113, M114, M125, M126, M135, M137, M150, M152, M159, M161, M171, M172, M186, M195, M199, M216, M218, M221, M222. State (J32): Not added (principle 3): the reads are facts with observers. Decided use: none; no decided home uses it.
- **H19 · Link inventory** (added, J32). Reads every Markdown link in a change folder, records each link's class, and computes the rewrites for the archived location; also reads the links into the change folder from the rest of the repository and the executable dependencies on its paths (audit item A9). Today's kit: not built. Rows: M65, M71, M237. State (J32): Added (principle 4). Decided use: M65, M71, M237 (`homes.md`).
- **H20 · Idea state** (not added, J32). Derives an idea's state from its committed records; writes nothing. Today's kit: not built. Rows: M100, FN39. State (J32): Not added (principle 3): it is `h:H6` Target state. Decided use: none; no decided home uses it.
- **H21 · Repository identity check** (not added, J32). Verifies from Git that a checkout on this host is a named repository. Today's kit: not built. Rows: M125, M199, FN42. State (J32): Not added (principle 3): the read is a fact with an observer. Decided use: none; no decided home uses it.
- **H22 · Publication policy reader** (not added, J32). Reads the repository's publication policy for a branch. Today's kit: not built. Rows: M218, FN30. State (J32): Not added (principle 3): `command:project-context` reads the publication policy with the project configuration. Decided use: none; no decided home uses it.

## Facts and observers

Each `FN` row with the `O` rows that can supply it. Mark: `several` when more than one `O` row can, `none` when none can.

| Fact | O rows | Mark |
|---|---|---|
| FN1 | — | none |
| FN2 | O18 | one |
| FN3 | — | none |
| FN4 | — | none |
| FN5 | — | none |
| FN6 | O14, O40, O39, O64 | several |
| FN7 | O23 | one |
| FN8 | O24 | one |
| FN9 | — | none |
| FN10 | O11, O7, O40, O60, O69 | several |
| FN11 | O13, O40, O60, O69 | several |
| FN12 | O49, O38, O65, O35 | several |
| FN13 | O14, O40, O36, O39 | several |
| FN14 | O38, O65, O36 | several |
| FN15 | O17, O18, O12, O28, O8 | several |
| FN16 | — | none |
| FN17 | O17 | one |
| FN18 | O1, O25, O48 | several |
| FN19 | — | none |
| FN20 | O51 | one |
| FN21 | — | none |
| FN22 | O45, O51, O57 | several |
| FN23 | O57, O48 | several |
| FN24 | O46 | one |
| FN25 | O58 | one |
| FN26 | O69, O56 | several |
| FN27 | — | none |
| FN28 | — | none |
| FN29 | O46 | one |
| FN30 | O37 | one |
| FN31 | O39 | one |
| FN32 | O39 | one |
| FN33 | — | none |
| FN34 | — | none |
| FN35 | — | none |
| FN36 | — | none |
| FN37 | — | none |
| FN38 | — | none |
| FN39 | — | none |
| FN40 | O36, O40, O41, O45 | several |
| FN41 | O40, O9, O10, O70 | several |
| FN42 | O9, O10, O40, O50 | several |
| FN43 | O19, O59, O34, O73 | several |

`O` rows that supply no listed fact:

| O row | What it reads |
|---|---|
| O2 | The ids of the user-message entries on the active branch |
| O3 | The Frame Decision Rules and Working mode guidance sections of the rules template, and the session's loaded system prompt |
| O4 | Pi's global and project settings, the project's trust, and the configured `shellPath` |
| O5 | The private confirmation transport: the attempt directory, `attempt.json` and `result.json` written by the confirmation command during this Bash call |
| O6 | The identity of the current action source files |
| O15 | Whether the native Pi context verified, and its session and tool-call ids |
| O16 | Repository, worktree, native session id and tool-call id together |
| O20 | The preflight's Doctor result |
| O21 | The schema name from preflight, status and apply, and its source |
| O22 | The change name and root reported by status and apply |
| O26 | The session's `osgk.action` and `osgk.cgf-delivery` entries, as passed in by the caller |
| O27 | The kit's action sources: `command.mjs`, `facts.yaml`, `effects.yaml`, schemas, child declarations, procedures, rule sections, the 15 runtime modules and `index … |
| O29 | A file's content at HEAD |
| O30 | The JSON output of a supplier command, and the kit's `.openspec-kit/config/openspec-compatibility.json` contract revision |
| O31 | Pi's saved project trust: `trust.json` and `settings.json` (`defaultProjectTrust`) in `PI_CODING_AGENT_DIR`, else `~/.pi/agent`; the real path of the folder ask … |
| O32 | The bundled entry `.pi/extensions/osgk.ts` (exact text, no links on its path); `.openspec-kit/install-state.json` checked through the updater's `recognizeCurren … |
| O33 | The Git top level of a directory, as a real path |
| O42 | `.openspec-kit/config/session-admission.yaml`; `OSGK_SESSION_COST_MIB`, `OSGK_SESSION_RESERVE_MIB`, `OSGK_SESSION_PRESSURE_LIMIT`; `MemAvailable` in `/proc/memi … |
| O43 | Every file, folder and link of the reviewed worktree except `.git` and `.pi/git/`, with digests and modes; HEAD; the worktree's Git `HEAD`, `index` and `config` … |
| O44 | Paseo's provider inventory, and the model inventory of one provider with each model's thinking options |
| O47 | Whether a host model-roles file exists; the incoming kit defaults |
| O52 | Paseo's project list and workspace list |
| O53 | `MemAvailable` in `/proc/meminfo` |
| O54 | Paseo's configuration `~/.paseo/config.json` (providers `pi` and `pi-reviewer`); whether the bridge entry file exists |
| O55 | The "## Stage 1 — inspect and challenge" section of `.openspec-kit/standards/review-and-response.md` in a checkout |
| O61 | `PATH` and `PATHEXT` in the environment, and whether each candidate file exists or is executable |
| O62 | At the base commit: the installed state file, the installed compatibility config, and whether each incoming managed path exists; local and remote branch names; … |
| O63 | Each managed file's bytes, type and mode, and the managed block of `AGENTS.md`, from the working tree or from a committed tree |
| O66 | The `gh` version; the selected release's tag and draft, prerelease and immutable flags; its verification results |
| O67 | The archive's listing and verbose listing; the extracted `release-manifest.json`; the archive and manifest digests |
| O68 | For a first install: the target's top-level entries, the tool directories to depth 3, root Markdown files, the skill roots, and `openspec doctor --json`; for ev … |
| O71 | The `pi` version; the bundled source identity |
| O72 | Global and project Pi `settings.json`, the expected clone directories, the global `extensions/` directory, and `trust.json` |
| O74 | Every file under the working tree's `openspec/specs/`, and a saved rehearsal JSON |
| O75 | The working tree's `openspec/` (except other changes) and the one change; the roadmap file; `HEAD`, the target ref and their trees; blobs of conflicting files a … |
| O76 | `openspec/` at a source commit; the output directory and its parents |
| O77 | The action source, facts and effects catalogs; the procedures and rule files for link rewriting; the AGENTS template and `AGENTS.md`; under `--check`, the curre … |
