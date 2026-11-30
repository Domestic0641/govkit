# Kit changes since each ledger and catalogue was read

Collected by `openspec/changes/adopt-remaining-drafts/bin/adopt.mjs units`. Each hunk is one `@@` block of `git diff -U0 <from> <to>`: for a ledger, over its source files from the commit it was read at to this change's base; for a catalogue segment, over the kit's rule, skill and specification paths (seg3 adds the tests and the launcher). Never edited by hand.

## planning (64424a6f to 03d40b79; applies to the planning ledger)

| Hunk | File | Lines | First changed line |
|---|---|---|---|
| HK-planning-1 | `.agents/skills/osgk-change-initiate/SKILL.md` | -266,2 +266,3 | -the scaffold, or continue after the handoff; a launch follows [Owner-approved session launch](../../../.opens |
| HK-planning-2 | `.agents/skills/osgk-change-initiate/SKILL.md` | -335 +336 | - including its `always-ask` launch-statement yes when no explicit pair applies. |
| HK-planning-3 | `.agents/skills/osgk-roadmap-develop/SKILL.md` | -47 +47 | -remain local. |
| HK-planning-4 | `.agents/skills/osgk-roadmap-develop/SKILL.md` | -175,0 +176,2 | +Run cleanup and publication only through |
| HK-planning-5 | `.agents/skills/osgk-roadmap-develop/SKILL.md` | -206,0 +209,9 | +0. From the checkout where the session started, run `./osgk branch-cleanup |
| HK-planning-6 | `.agents/skills/osgk-roadmap-develop/SKILL.md` | -255,0 +267 | + Include the step 0 candidate list and release request. |
| HK-planning-7 | `.agents/skills/osgk-roadmap-develop/SKILL.md` | -290,0 +303,6 | +When entry is review-only, run Authoring step 0's inventory. If it lists |
| HK-planning-8 | `.agents/skills/osgk-roadmap-develop/SKILL.md` | -328,0 +347,48 | +## Publish and clean up |
| HK-planning-9 | `.agents/skills/osgk-roadmap-develop/SKILL.md` | -348 +414,4 | -blocker. Recommend one next governed action without starting it. End with the |
| HK-planning-10 | `openspec/specs/roadmap-development/spec.md` | -1495,0 +1496,52 | +### Requirement: Roadmap entry inventory is a numbered step with exact release |

## frame (64424a6f to 03d40b79; applies to the frame ledger)

| Hunk | File | Lines | First changed line |
|---|---|---|---|
| HK-frame-1 | `.openspec-kit/bin/integration-check.mjs` | -6 +6 | -export const INTEGRATION_CHECK_USAGE = 'Usage: ./osgk integration-check run [--ref <commit>] [--declaration-f |
| HK-frame-2 | `.openspec-kit/bin/integration-check.mjs` | -9 +9 | - const options = {ref: undefined, declarationFrom: undefined, json: false}; |
| HK-frame-3 | `.openspec-kit/bin/integration-check.mjs` | -13 +13 | - else if (arg === '--ref' \|\| arg === '--declaration-from') { |
| HK-frame-4 | `.openspec-kit/bin/integration-check.mjs` | -16 +16,3 | - if (arg === '--ref') options.ref = value; else options.declarationFrom = value; |
| HK-frame-5 | `.openspec-kit/bin/integration-check.mjs` | -20,0 +23 | + if (options.practice !== undefined && options.ref === undefined) throw new Error('practice-requires-ref'); |
| HK-frame-6 | `.openspec-kit/bin/integration-check.mjs` | -29 +32,2 | - process.stdout.write(`pre-integration check: ${record.status}\n`); |
| HK-frame-7 | `.openspec-kit/bin/integration-check.mjs` | -35,0 +40 | + if (record.reuse && !record.reuse.applied) process.stdout.write(`reuse: not applied (${record.reuse.reason} |
| HK-frame-8 | `.openspec-kit/bin/integration-check.mjs` | -47 +52 | - const record = await runCheck({root, ref: options.ref, declarationFrom: options.declarationFrom}); |
| HK-frame-9 | `.openspec-kit/bin/openspec-archive-rehearsal.mjs` | -473 +473,8 | - output.integrationCheck = { status, treeId, targetCommit, runs }; |
| HK-frame-10 | `.openspec-kit/bin/openspec-archive-rehearsal.mjs` | -495,0 +503,3 | +With --run-integration-check the result's integrationCheck also carries change and |
| HK-frame-11 | `.openspec-kit/bin/paseo-workspace.mjs` | -7 +7 | - inspectPaseoComparison, inspectPaseoCreationState, provisionWorkspace, renderManualCommand, resolvePaseoLau |
| HK-frame-12 | `.openspec-kit/bin/paseo-workspace.mjs` | -15 +15,4 | -const branch = value('--branch') ?? (change ? `change/${change}` : null); |
| HK-frame-13 | `.openspec-kit/bin/paseo-workspace.mjs` | -20 +23 | -const launcher = verifySession ? { executable: null, source: 'not-consulted', invocation: null } : resolvePas |
| HK-frame-14 | `.openspec-kit/bin/paseo-workspace.mjs` | -32 +35,2 | - if (!change \|\| !branch \|\| !checkpoint) throw new Error('Usage: paseo-workspace.mjs --change <name> --checkp |
| HK-frame-15 | `.openspec-kit/bin/paseo-workspace.mjs` | -48 +52 | - creationState = inspectPaseoCreationState({ repositoryRoot: repository, change, branch, checkpoint }); |
| HK-frame-16 | `.openspec-kit/bin/paseo-workspace.mjs` | -82 +86 | - const freshCreationState = inspectPaseoCreationState({ repositoryRoot: repository, change, branch, checkp |
| HK-frame-17 | `.openspec-kit/bin/session-handoff.mjs` | -6,0 +7,2 | +import { startProblems } from '../lib/session-handoff/paseo.mjs'; |
| HK-frame-18 | `.openspec-kit/bin/session-handoff.mjs` | -9,4 +11,5 | - + ' \| start --kind plan\|change --coverage new\|effectively-new (a bounded round is reviewed in the presiding |
| HK-frame-19 | `.openspec-kit/bin/session-handoff.mjs` | -14,3 +17,6 | - + ' \| mark-planner' |
| HK-frame-20 | `.openspec-kit/bin/session-handoff.mjs` | -19,3 +25,5 | - '--baseline': 'baseline', '--feedback-file': 'feedbackFile', '--choice': 'choice', '--approval-source': 'ap |
| HK-frame-21 | `.openspec-kit/bin/session-handoff.mjs` | -30,0 +39,50 | +const quote = value => (/^[\w@%+=:,./-]+$/.test(value) ? value : `'${value.replaceAll("'", "'\\''")}'`); |
| HK-frame-22 | `.openspec-kit/bin/session-handoff.mjs` | -31,0 +90,2 | + // --help/-h count only where a flag could stand, not as the value of the option before it. |
| HK-frame-23 | `.openspec-kit/bin/session-handoff.mjs` | -33 +92,0 | - const flags = {}; |
| HK-frame-24 | `.openspec-kit/bin/session-handoff.mjs` | -35 +94 | - const labelOf = (flagImplementation, kind, entry, work) => flagImplementation ?? (kind ? 'paseo-review' : e |
| HK-frame-25 | `.openspec-kit/bin/session-handoff.mjs` | -40,9 +99 | - // Parse leniently: keep the first problem so the coverage refusal can still come first. |
| HK-frame-26 | `.openspec-kit/bin/session-handoff.mjs` | -50,3 +101,34 | - if (operation === 'start' && implementation === 'paseo-review') { |
| HK-frame-27 | `.openspec-kit/bin/session-handoff.mjs` | -54,3 +136,5 | - if (problem) { |
| HK-frame-28 | `.openspec-kit/bin/session-handoff.mjs` | -57,0 +142 | + if (problems.length) return await refuse(problems); |
| HK-frame-29 | `.openspec-kit/bin/session-handoff.mjs` | -63 +148,10 | - if (flags.packetFile) packet = await readFile(flags.packetFile, 'utf8'); |
| HK-frame-30 | `.openspec-kit/bin/session-handoff.mjs` | -65,2 +159,3 | - const derived = implementation === 'manual' ? {} : deriveTarget(cwd); |
| HK-frame-31 | `.openspec-kit/bin/session-handoff.mjs` | -70,3 +165,2 | - if (flags.approvalSource \|\| flags.ownerWords \|\| flags.handoff) { |
| HK-frame-32 | `.openspec-kit/bin/session-handoff.mjs` | -74 +168,9 | - return await sessionHandoff(operation, { ...request, ...derived, ...fields, implementation, packet }); |
| HK-frame-33 | `.openspec-kit/standards/harness-workspaces.md` | -154,0 +155,4 | +A non-governed caller may pass `--branch-prefix <segment>` to provision |
| HK-frame-34 | `.openspec-kit/standards/harness-workspaces.md` | -300 +304 | -\| `always-ask` \| State the local launch and pair, then obtain yes; record `--approval-source launch-statement |
| HK-frame-35 | `.openspec-kit/standards/harness-workspaces.md` | -305 +309,27 | -launch. An explicit owner-named pair counts as approval and bypasses this |
| HK-frame-36 | `.openspec-kit/standards/harness-workspaces.md` | -355,3 +385,3 | -workspace. When the helper cannot start a needed session, an approved |
| HK-frame-37 | `.openspec-kit/standards/harness-workspaces.md` | -370,7 +400,2 | -helper's non-change form (step 4). Its approval is an explicit owner request |
| HK-frame-38 | `.openspec-kit/standards/harness-workspaces.md` | -414,11 +439,3 | -1. Identify approval: an explicit lifecycle-session request; Initiate's |
| HK-frame-39 | `.openspec-kit/standards/harness-workspaces.md` | -442,2 +459,2 | - [--model <model> --thinking <level>] --approval-source <source> \ |
| HK-frame-40 | `.openspec-kit/standards/harness-workspaces.md` | -449,7 +466,19 | - Once `start` has returned, never run it again for the same work; if its output cannot be read, inspect it |
| HK-frame-41 | `.openspec-kit/standards/harness-workspaces.md` | -470,2 +498,0 | - The manual handoff is the same packet. |
| HK-frame-42 | `.openspec-kit/standards/harness-workspaces.md` | -478,2 +505 | - [--model <model> --thinking <level>] --approval-source <owner-request\|offer-yes\|launch-statement-yes> \ |
| HK-frame-43 | `.openspec-kit/standards/harness-workspaces.md` | -482,3 +508,10 | - Use `owner-request` or `offer-yes` under `ask-on-escalation`; under |
| HK-frame-44 | `.openspec-kit/standards/harness-workspaces.md` | -492 +525 | - --entry osgk-improvement-capture\|osgk-roadmap-develop --target <name> … |
| HK-frame-45 | `.openspec-kit/standards/harness-workspaces.md` | -500,3 +533,2 | - in place of the change (`for <improvement\|roadmap> <name>` instead of |
| HK-frame-46 | `.openspec-kit/standards/harness-workspaces.md` | -505 +537 | - Launch approval: <approval source> ("<owner words>") at <handoff>, for change <name> (submit `--target <na |
| HK-frame-47 | `.openspec-kit/standards/harness-workspaces.md` | -583 +615,2 | -memory admission and keeps the planner's model pair. This is the only |
| HK-frame-48 | `.openspec-kit/standards/harness-workspaces.md` | -587 +620 | -returns. `always-ask` returns only with `launch-statement-yes`. An owner-named |
| HK-frame-49 | `.openspec-kit/standards/harness-workspaces.md` | -593 +626,2 | -`planner-busy` (no waiting), `planner-wrong-worktree`, |
| HK-frame-50 | `.openspec-kit/standards/harness-workspaces.md` | -612,0 +647,46 | +#### Work sessions |
| HK-frame-51 | `.openspec-kit/standards/harness-workspaces.md` | -621,2 +701,2 | - --model <model> --thinking <level> --approval-source <source> \ |
| HK-frame-52 | `.openspec-kit/standards/harness-workspaces.md` | -628,27 +708,10 | -establishes its own frame), the task under *Owner-approved task*, and the |
| HK-frame-53 | `.openspec-kit/standards/harness-workspaces.md` | -657,2 +720,2 | -`mark-planner` and read-only `profile`; a non-change `start` takes `--target <name>`. `manual` returns the co |
| HK-frame-54 | `.openspec-kit/standards/harness-workspaces.md` | -661,2 +724,2 | -deletes it; `mark-planner` labels only the calling agent. `manual` reports |
| HK-frame-55 | `.openspec-kit/standards/harness-workspaces.md` | -667,0 +731,8 | +### Helper limits |
| HK-frame-56 | `.openspec-kit/standards/isolated-agent-profiles.md` | -123 +123 | -waits within ten minutes, collects one final |
| HK-frame-57 | `.openspec-kit/standards/isolated-agent-profiles.md` | -126 +126 | -collection; reject mutations, unlocated, empty or oversized output, timeout or |
| HK-frame-58 | `.openspec-kit/standards/isolated-agent-profiles.md` | -158 +158 | -If local dispatch cannot honor the selected pair or any containment check, |
| HK-frame-59 | `.openspec-kit/standards/operations-and-handoffs.md` | -334 +334,2 | - --expected-default <T> --path <file> [--path <file> ...] --json |
| HK-frame-60 | `.openspec-kit/standards/operations-and-handoffs.md` | -336,0 +338,3 | + The optional `--eligible-prefix` is passed only to post-publication branch |
| HK-frame-61 | `.openspec-kit/standards/operations-and-handoffs.md` | -417,0 +422,4 | + A caller may add branch families for one run with repeatable |
| HK-frame-62 | `.openspec-kit/standards/operations-and-handoffs.md` | -478 +486,6 | - caller-qualified `--expected-default T`. That command owns merge/push/read-back |
| HK-frame-63 | `.openspec-kit/standards/operations-and-handoffs.md` | -484,2 +497,4 | -4. Required-PR, incompatible or unresolved policy stops publication; retain R |
| HK-frame-64 | `.openspec-kit/templates/agents-block.md` | -6 +6 | -During tool follow-ups for the same message, continue under the qualified current mode/frame reminder without |
| HK-frame-65 | `.openspec-kit/templates/agents-block.md` | -12 +12 | -- Start or message another agent session through [`session-handoff.mjs`](.openspec-kit/standards/harness-work |
| HK-frame-66 | `openspec/specs/governed-review/spec.md` | -679,2 +679,2 | -- **WHEN** the reviewer does not finish before the provisional ten-minute ceiling |
| HK-frame-67 | `openspec/specs/governed-review/spec.md` | -2047 +2047 | -end or cleanup SHALL admit no partial result and route to the external reviewer. |
| HK-frame-68 | `openspec/specs/governed-review/spec.md` | -2061,2 +2061,6 | -- **WHEN** the reviewer does not finish before the provisional ten-minute ceiling |
| HK-frame-69 | `openspec/specs/governed-review/spec.md` | -2157 +2161 | -The single supported session-handoff helper SHALL start exactly one new `pi-reviewer` session in the change w |
| HK-frame-70 | `openspec/specs/governed-review/spec.md` | -2290 +2294 | -- **THEN** the helper adopts that session, starts no second reviewer, and continues within the same ten-minut |
| HK-frame-71 | `openspec/specs/governed-review/spec.md` | -2423 +2427,4 | -it needs a Bash time limit of at least 660 seconds. |
| HK-frame-72 | `openspec/specs/governed-review/spec.md` | -2427,0 +2435,43 | +#### Scenario: Review start returns pending |
| HK-frame-73 | `openspec/specs/governed-work/spec.md` | -6243 +6243,5 | -Launch approval SHALL come from one owner source: an explicit request for a new session for identified lifecy |
| HK-frame-74 | `openspec/specs/governed-work/spec.md` | -6246,2 +6250,6 | -- **WHEN** the owner asks the agent to start or open a new session for identified change-lifecycle work on a |
| HK-frame-75 | `openspec/specs/governed-work/spec.md` | -6251 +6259 | -- **THEN** that approval also covers provisioning, and the producing session launches the Initiate continuati |
| HK-frame-76 | `openspec/specs/governed-work/spec.md` | -6272 +6280,5 | -The approval source, the requested provider, model and reasoning, the selection source, role and tier, and th |
| HK-frame-77 | `openspec/specs/governed-work/spec.md` | -6314,2 +6326,2 | -### Requirement: The Paseo implementation exposes only start, close-source and mark-planner |
| HK-frame-78 | `openspec/specs/governed-work/spec.md` | -6324,0 +6337,4 | +#### Scenario: Return is requested without Paseo |
| HK-frame-79 | `openspec/specs/governed-work/spec.md` | -6348 +6364,5 | -The Paseo implementation SHALL be supported only on Linux against the local Paseo host; it SHALL pass no remo |
| HK-frame-80 | `openspec/specs/governed-work/spec.md` | -6353,0 +6374,4 | +#### Scenario: Requested session within the limits |
| HK-frame-81 | `openspec/specs/governed-work/spec.md` | -6376 +6400 | -When more than one project or more than one workspace matches, OSGK SHALL create nothing, report the exact re |
| HK-frame-82 | `openspec/specs/governed-work/spec.md` | -6379 +6403 | -- **WHEN** more than one project matches the primary checkout or more than one workspace matches the target c |
| HK-frame-83 | `openspec/specs/governed-work/spec.md` | -6405 +6429 | -Within a lifecycle stage, the owner MAY have the agent start a session for the same change to continue or spl |
| HK-frame-84 | `openspec/specs/governed-work/spec.md` | -6408,2 +6432,2 | -- **WHEN** the owner approves the exact task text for a new session on the same change |
| HK-frame-85 | `openspec/specs/governed-work/spec.md` | -6411,6 +6435,3 | -#### Scenario: Work launch without task text |
| HK-frame-86 | `openspec/specs/governed-work/spec.md` | -6418,3 +6439,3 | -#### Scenario: Helper launch fits |
| HK-frame-87 | `openspec/specs/governed-work/spec.md` | -6422,13 +6443,3 | -#### Scenario: No helper launch fits |
| HK-frame-88 | `openspec/specs/governed-work/spec.md` | -6522,11 +6532,0 | -### Requirement: Work launches and unmapped workflows need an owner-named pair |
| HK-frame-89 | `openspec/specs/governed-work/spec.md` | -6541 +6541,9 | -Before a profile launch the source SHALL state route, role, tier, pair, workflow and reason. Under `always-as |
| HK-frame-90 | `openspec/specs/governed-work/spec.md` | -6553 +6561 | -- **THEN** the helper permits that launch without a separate `launch-statement-yes`, and still refuses a high |
| HK-frame-91 | `openspec/specs/governed-work/spec.md` | -6557 +6565,5 | -- **THEN** the agent states the launch and the helper starts it without a question |
| HK-frame-92 | `openspec/specs/governed-work/spec.md` | -6610 +6622 | -The session title SHALL be built by the helper as `#<n> <workflow> [<marker>]`, where `<workflow>` is the ent |
| HK-frame-93 | `openspec/specs/governed-work/spec.md` | -6613,2 +6625,2 | -- **WHEN** the caller's handoff text exceeds 200 characters |
| HK-frame-94 | `openspec/specs/governed-work/spec.md` | -6632 +6644 | -Allowed corrections SHALL be limited to shortening the title, which guards against a future Paseo limit chang |
| HK-frame-95 | `openspec/specs/governed-work/spec.md` | -6639 +6651 | -After start failure, timeout or unparseable output, the helper SHALL list sessions, including archived ones, |
| HK-frame-96 | `openspec/specs/governed-work/spec.md` | -7011 +7023 | -The helper SHALL label each lifecycle session it launches with `osgk-change=<change>` and a role: `osgk-role= |
| HK-frame-97 | `openspec/specs/governed-work/spec.md` | -7106 +7118 | -With owner approval, the helper SHALL launch an `osgk-improvement-capture` or `osgk-roadmap-develop` session |
| HK-frame-98 | `openspec/specs/governed-work/spec.md` | -7114 +7126,9 | -- **THEN** it runs this project's own helper from this project's primary checkout, the session lands in this |
| HK-frame-99 | `openspec/specs/governed-work/spec.md` | -7121,2 +7141,2 | -- **WHEN** the primary checkout is detached, `origin/HEAD` does not resolve, or the primary checkout is not o |
| HK-frame-100 | `openspec/specs/governed-work/spec.md` | -7129 +7149 | -- **THEN** the packet names the approval source, owner words, handoff point, target, entry, branch and commit |
| HK-frame-101 | `openspec/specs/governed-work/spec.md` | -7139,11 +7158,0 | -### Requirement: Direct launches name the workspace and verify the cwd |
| HK-frame-102 | `openspec/specs/governed-work/spec.md` | -7151 +7160 | -A Roadmap Develop or Improvement Capture launch SHALL be approved only by an explicit owner request for that |
| HK-frame-103 | `openspec/specs/governed-work/spec.md` | -7155 +7164 | -- **THEN** that request is the approval source, recorded with the owner's words, and no plan confirmation or |
| HK-frame-104 | `openspec/specs/governed-work/spec.md` | -7192,0 +7202,244 | +### Requirement: Paseo provisioning accepts a caller branch prefix |

## change (64424a6f to 03d40b79; applies to the change ledger)

| Hunk | File | Lines | First changed line |
|---|---|---|---|
| HK-change-1 | `.agents/skills/osgk-change-initiate/SKILL.md` | -266,2 +266,3 | -the scaffold, or continue after the handoff; a launch follows [Owner-approved session launch](../../../.opens |
| HK-change-2 | `.agents/skills/osgk-change-initiate/SKILL.md` | -335 +336 | - including its `always-ask` launch-statement yes when no explicit pair applies. |
| HK-change-3 | `.openspec-kit/standards/testing-and-evidence.md` | -88,43 +88,69 | -Apply this rule when proposing, adding, running, maintaining, or removing tests |
| HK-change-4 | `.openspec-kit/standards/testing-and-evidence.md` | -134,2 +160,3 | -This subsection owns the pre-integration check rules. The three workflows that |
| HK-change-5 | `.openspec-kit/standards/testing-and-evidence.md` | -184,9 +211,13 | - computes the exact tree integration will produce and reruns the check there. |
| HK-change-6 | `.openspec-kit/standards/testing-and-evidence.md` | -209,7 +240,15 | -**Rerun.** The pre-archive result is not reused. At the pre-integration step |
| HK-change-7 | `.openspec-kit/standards/testing-and-evidence.md` | -232 +271 | -fresh passing result to the archived `evidence.md`, and checkpoints; Change |
| HK-change-8 | `.openspec-kit/standards/testing-and-evidence.md` | -239,2 +278,2 | -**No declaration.** Nothing about integration changes. Execute and Complete each |

## review (9fd9aedd to 03d40b79; applies to the review ledger)

| Hunk | File | Lines | First changed line |
|---|---|---|---|
| HK-review-1 | `.agents/skills/osgk-change-review/SKILL.md` | -60 +60 | - correction and its fresh check result. |
| HK-review-2 | `.agents/skills/osgk-change-review/SKILL.md` | -65,3 +65,3 | -Then confirm the recorded check matches the correction: it must be a `pass` |
| HK-review-3 | `.agents/skills/osgk-change-review/SKILL.md` | -75 +75 | -- a **no-defect finding** when the conditions and the tree match hold; that |
| HK-review-4 | `.agents/skills/osgk-change-review/SKILL.md` | -277 +277 | - owner-requested review pass `--owner-request "<their words>"`. `start` blocks until it finishes (a review |
| HK-review-5 | `.agents/skills/osgk-change-review/SKILL.md` | -364,11 +363,0 | -9. Confirm the pre-integration record. `evidence.md` must record a `pass` |
| HK-review-6 | `.agents/skills/osgk-plan-review/SKILL.md` | -283 +283 | - `start` blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 6 |
| HK-review-7 | `.openspec-kit/standards/review-and-response.md` | -323 +323 | - [--approval-source launch-statement-yes --owner-words <yes>] \ |
| HK-review-8 | `.openspec-kit/standards/review-and-response.md` | -327 +327 | -Once `start` has returned, never run it again for the same work, except once after `handoff-authority-or-iden |
| HK-review-9 | `.openspec-kit/standards/review-and-response.md` | -329 +329 | -`start` blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 |
| HK-review-10 | `.openspec-kit/standards/review-and-response.md` | -352 +352 | -unlocated, empty or oversized output, timeout, cleanup failure or repository |
| HK-review-11 | `.openspec-kit/standards/review-and-response.md` | -357 +357,4 | -the ten-minute ceiling, then stops/archives; never resume it or send follow-up work. |
| HK-review-12 | `openspec/specs/agent-action-runtime/spec.md` | -22 +22 | -- **THEN** the context hook emits no additional preparation, action/receipt or complete work body, but suppli |
| HK-review-13 | `openspec/specs/agent-action-runtime/spec.md` | -26 +26 | -- **THEN** none causes another automatic preparation or complete procedure projection, each later request rec |
| HK-review-14 | `openspec/specs/agent-action-runtime/spec.md` | -30 +30 | -- **THEN** it supersedes obsolete contextual state and reminder immediately without claiming reusable history |
| HK-review-15 | `openspec/specs/agent-action-runtime/spec.md` | -45,2 +45,2 | -- **WHEN** later work lacks qualified essential kernel, current state, restrictions, reminder evidence or app |
| HK-review-16 | `openspec/specs/agent-action-runtime/spec.md` | -50 +50 | -- **THEN** stale reliance refuses or requires qualified reconstruction; source correlation remains independen |
| HK-review-17 | `openspec/specs/agent-action-runtime/spec.md` | -54 +54 | -- **THEN** the agent continues that work with its original frame and source-bound reminder/notice snapshot, w |
| HK-review-18 | `openspec/specs/agent-action-runtime/spec.md` | -66,2 +66,2 | -- **WHEN** the qualified Pi integration renders a within-turn reminder for an established state or the pendin |
| HK-review-19 | `openspec/specs/agent-action-runtime/spec.md` | -992,45 +991,0 | -### Requirement: Later requests in a turn receive at most one compact qualified reminder |
| HK-review-20 | `openspec/specs/agent-action-runtime/spec.md` | -1044,2 +999,2 | -- **WHEN** later work lacks qualified essential kernel, current state, restrictions, reminder evidence or app |
| HK-review-21 | `openspec/specs/agent-action-runtime/spec.md` | -2309 +2264 | -- **THEN** the request receives exactly one compact qualified mode/frame reminder for that state, with no fai |
| HK-review-22 | `openspec/specs/agent-action-runtime/spec.md` | -2313 +2268 | -- **THEN** no reminder is shown as qualified and affected work stops as it does for any other missing current |
| HK-review-23 | `openspec/specs/agent-action-runtime/spec.md` | -2317 +2272 | -- **THEN** no reminder is shown as qualified and the existing failure and recovery behavior applies |
| HK-review-24 | `openspec/specs/agent-action-runtime/spec.md` | -2325 +2280 | -- **THEN** it receives one ordinary Continue preparation for that state, and later requests in the turn recei |
| HK-review-25 | `openspec/specs/agent-action-runtime/spec.md` | -2346 +2301,3 | -Unattributed or unexpected edits SHALL require qualification. |
| HK-review-26 | `openspec/specs/agent-action-runtime/spec.md` | -2352 +2309 | -- **AND** edited reminder/policy bytes are not rendered as the original instructions |
| HK-review-27 | `openspec/specs/agent-action-runtime/spec.md` | -2357 +2314 | -- **THEN** guidance requires stopping dependent work and qualifying the change |
| HK-review-28 | `openspec/specs/agent-action-runtime/spec.md` | -2371,2 +2328 | -entry, and SHALL NOT invalidate the earlier qualified working state or its |
| HK-review-29 | `openspec/specs/agent-action-runtime/spec.md` | -2377 +2333 | -- **THEN** no `osgk.cgf-failed` or `osgk.action` entry is recorded for the refusal and the next owner message |
| HK-review-30 | `openspec/specs/agent-action-runtime/spec.md` | -2497,0 +2454,24 | +### Requirement: Later requests in a turn receive no injected Governance reminder |
| HK-review-31 | `openspec/specs/change-review/spec.md` | -1695,18 +1694,0 | -### Requirement: Review verifies the recorded pre-integration check result |
| HK-review-32 | `openspec/specs/change-review/spec.md` | -1714 +1696 | -Change Review SHALL accept an archived change under the same conditions as Change Execute's archived-correcti |
| HK-review-33 | `openspec/specs/change-review/spec.md` | -1717 +1699 | -- **WHEN** the correction changes implementation files and records a passing check on a matching tree |
| HK-review-34 | `openspec/specs/change-review/spec.md` | -1730 +1712 | -- **THEN** it confirms Execute recorded a passing check whose tree matches the correction apart from the arch |
| HK-review-35 | `openspec/specs/governed-review/spec.md` | -679,2 +679,2 | -- **WHEN** the reviewer does not finish before the provisional ten-minute ceiling |
| HK-review-36 | `openspec/specs/governed-review/spec.md` | -2047 +2047 | -end or cleanup SHALL admit no partial result and route to the external reviewer. |
| HK-review-37 | `openspec/specs/governed-review/spec.md` | -2061,2 +2061,6 | -- **WHEN** the reviewer does not finish before the provisional ten-minute ceiling |
| HK-review-38 | `openspec/specs/governed-review/spec.md` | -2157 +2161 | -The single supported session-handoff helper SHALL start exactly one new `pi-reviewer` session in the change w |
| HK-review-39 | `openspec/specs/governed-review/spec.md` | -2290 +2294 | -- **THEN** the helper adopts that session, starts no second reviewer, and continues within the same ten-minut |
| HK-review-40 | `openspec/specs/governed-review/spec.md` | -2423 +2427,4 | -it needs a Bash time limit of at least 660 seconds. |
| HK-review-41 | `openspec/specs/governed-review/spec.md` | -2427,0 +2435,43 | +#### Scenario: Review start returns pending |

## execute (d4fadebb to 03d40b79; applies to the execute ledger)

| Hunk | File | Lines | First changed line |
|---|---|---|---|
| HK-execute-1 | `.agents/skills/osgk-change-execute/SKILL.md` | -28,7 +28,8 | -task, post two lines in the conversation: |
| HK-execute-2 | `.agents/skills/osgk-change-execute/SKILL.md` | -37,3 +38,3 | - the same label, title and refreshed counts as text in your next response, |
| HK-execute-3 | `.agents/skills/osgk-change-execute/SKILL.md` | -41,2 +42,2 | -Take counts from the `progress` field of the latest Apply instructions. Add |
| HK-execute-4 | `.agents/skills/osgk-change-execute/SKILL.md` | -45,2 +46 | -▶ 2.3 Add the export flag — 7/15 done · 8 remaining |
| HK-execute-5 | `.agents/skills/osgk-change-execute/SKILL.md` | -48 +48 | -✓ 2.3 Add the export flag — 8/15 done · 7 remaining |
| HK-execute-6 | `.agents/skills/osgk-change-execute/SKILL.md` | -99,4 +99,6 | -- Append the correction and a fresh `./osgk integration-check run --ref |
| HK-execute-7 | `.agents/skills/osgk-change-execute/SKILL.md` | -235,2 +237,8 | - correct it, rerun the declared check on the staged correction, record the |
| HK-execute-8 | `.agents/skills/osgk-change-execute/SKILL.md` | -428,8 +436,7 | - changes staged, run `./osgk integration-check run` and record its full result |
| HK-execute-9 | `.agents/skills/osgk-change-execute/SKILL.md` | -446 +453 | - ([Change Review](../osgk-change-review/SKILL.md#preflight)). `start` blocks until it finishes (a review wa |
| HK-execute-10 | `.openspec-kit/standards/testing-and-evidence.md` | -88,43 +88,69 | -Apply this rule when proposing, adding, running, maintaining, or removing tests |
| HK-execute-11 | `.openspec-kit/standards/testing-and-evidence.md` | -134,2 +160,3 | -This subsection owns the pre-integration check rules. The three workflows that |
| HK-execute-12 | `.openspec-kit/standards/testing-and-evidence.md` | -184,9 +211,13 | - computes the exact tree integration will produce and reruns the check there. |
| HK-execute-13 | `.openspec-kit/standards/testing-and-evidence.md` | -209,7 +240,15 | -**Rerun.** The pre-archive result is not reused. At the pre-integration step |
| HK-execute-14 | `.openspec-kit/standards/testing-and-evidence.md` | -232 +271 | -fresh passing result to the archived `evidence.md`, and checkpoints; Change |
| HK-execute-15 | `.openspec-kit/standards/testing-and-evidence.md` | -239,2 +278,2 | -**No declaration.** Nothing about integration changes. Execute and Complete each |
| HK-execute-16 | `openspec/specs/agent-action-runtime/spec.md` | -22 +22 | -- **THEN** the context hook emits no additional preparation, action/receipt or complete work body, but suppli |
| HK-execute-17 | `openspec/specs/agent-action-runtime/spec.md` | -26 +26 | -- **THEN** none causes another automatic preparation or complete procedure projection, each later request rec |
| HK-execute-18 | `openspec/specs/agent-action-runtime/spec.md` | -30 +30 | -- **THEN** it supersedes obsolete contextual state and reminder immediately without claiming reusable history |
| HK-execute-19 | `openspec/specs/agent-action-runtime/spec.md` | -45,2 +45,2 | -- **WHEN** later work lacks qualified essential kernel, current state, restrictions, reminder evidence or app |
| HK-execute-20 | `openspec/specs/agent-action-runtime/spec.md` | -50 +50 | -- **THEN** stale reliance refuses or requires qualified reconstruction; source correlation remains independen |
| HK-execute-21 | `openspec/specs/agent-action-runtime/spec.md` | -54 +54 | -- **THEN** the agent continues that work with its original frame and source-bound reminder/notice snapshot, w |
| HK-execute-22 | `openspec/specs/agent-action-runtime/spec.md` | -66,2 +66,2 | -- **WHEN** the qualified Pi integration renders a within-turn reminder for an established state or the pendin |
| HK-execute-23 | `openspec/specs/agent-action-runtime/spec.md` | -992,45 +991,0 | -### Requirement: Later requests in a turn receive at most one compact qualified reminder |
| HK-execute-24 | `openspec/specs/agent-action-runtime/spec.md` | -1044,2 +999,2 | -- **WHEN** later work lacks qualified essential kernel, current state, restrictions, reminder evidence or app |
| HK-execute-25 | `openspec/specs/agent-action-runtime/spec.md` | -2309 +2264 | -- **THEN** the request receives exactly one compact qualified mode/frame reminder for that state, with no fai |
| HK-execute-26 | `openspec/specs/agent-action-runtime/spec.md` | -2313 +2268 | -- **THEN** no reminder is shown as qualified and affected work stops as it does for any other missing current |
| HK-execute-27 | `openspec/specs/agent-action-runtime/spec.md` | -2317 +2272 | -- **THEN** no reminder is shown as qualified and the existing failure and recovery behavior applies |
| HK-execute-28 | `openspec/specs/agent-action-runtime/spec.md` | -2325 +2280 | -- **THEN** it receives one ordinary Continue preparation for that state, and later requests in the turn recei |
| HK-execute-29 | `openspec/specs/agent-action-runtime/spec.md` | -2346 +2301,3 | -Unattributed or unexpected edits SHALL require qualification. |
| HK-execute-30 | `openspec/specs/agent-action-runtime/spec.md` | -2352 +2309 | -- **AND** edited reminder/policy bytes are not rendered as the original instructions |
| HK-execute-31 | `openspec/specs/agent-action-runtime/spec.md` | -2357 +2314 | -- **THEN** guidance requires stopping dependent work and qualifying the change |
| HK-execute-32 | `openspec/specs/agent-action-runtime/spec.md` | -2371,2 +2328 | -entry, and SHALL NOT invalidate the earlier qualified working state or its |
| HK-execute-33 | `openspec/specs/agent-action-runtime/spec.md` | -2377 +2333 | -- **THEN** no `osgk.cgf-failed` or `osgk.action` entry is recorded for the refusal and the next owner message |
| HK-execute-34 | `openspec/specs/agent-action-runtime/spec.md` | -2497,0 +2454,24 | +### Requirement: Later requests in a turn receive no injected Governance reminder |
| HK-execute-35 | `openspec/specs/change-execution/spec.md` | -1340,18 +1339,0 | -### Requirement: Execution runs the declared pre-integration check before its checkpoint |
| HK-execute-36 | `openspec/specs/change-execution/spec.md` | -1359 +1341 | -Change Execute SHALL accept an archived change only under Change Complete's resumption conditions plus a `pre |
| HK-execute-37 | `openspec/specs/change-execution/spec.md` | -1374,2 +1356,2 | -- **WHEN** the staged correction passes the declared check |
| HK-execute-38 | `openspec/specs/change-execution/spec.md` | -1389 +1371 | -When Change Complete returns an active change because the pre-archive check failed, Change Execute SHALL trea |
| HK-execute-39 | `openspec/specs/change-execution/spec.md` | -1393 +1375,5 | -- **THEN** Execute reads that record, corrects the defect, records the new check result and checkpoints, and |
| HK-execute-40 | `openspec/specs/change-execution/spec.md` | -1397,0 +1384,11 | +### Requirement: Execution runs targeted tests before its checkpoint |

## complete (d359e0e3 to 03d40b79; applies to the complete ledger)

| Hunk | File | Lines | First changed line |
|---|---|---|---|
| HK-complete-1 | `.agents/skills/osgk-change-complete/SKILL.md` | -315 +315,4 | - passing rehearsal JSON outside the repository for the step 7 comparison. After that comparison passes, app |
| HK-complete-2 | `.agents/skills/osgk-change-complete/SKILL.md` | -447,6 +450,14 | - 5's result is never reused. Always rerun the check on **I**: wrap it in a |
| HK-complete-3 | `.agents/skills/osgk-change-complete/SKILL.md` | -464 +475 | - Step 12 integrates only a tree whose pre-integration runs all passed or are covered by a recorded waiver. |
| HK-complete-4 | `openspec/specs/change-completion/spec.md` | -1272 +1272 | -After its default-branch currency rechecks and before choosing the integration route, Change Complete SHALL r |
| HK-complete-5 | `openspec/specs/change-completion/spec.md` | -1275,2 +1275,6 | -- **WHEN** the declared check passes on the prospective integrated tree |
| HK-complete-6 | `openspec/specs/change-completion/spec.md` | -1283 +1287 | -Complete SHALL run the declaration found in `T` (using `--declaration-from T`) and, when `C` holds a differen |
| HK-complete-7 | `openspec/specs/change-completion/spec.md` | -1291 +1295 | -- **THEN** Complete runs both and both must pass |
| HK-complete-8 | `openspec/specs/change-completion/spec.md` | -1324 +1328 | -After the practice archive passes and before the real archive, Change Complete SHALL run the practice archive |
| HK-complete-9 | `openspec/specs/change-completion/spec.md` | -1328 +1332 | -- **THEN** the helper reports the tree id, the `T` commit id, the declaration digests and `pass`, and Complet |
| HK-complete-10 | `openspec/specs/change-completion/spec.md` | -1386 +1390 | -The result of the check at the pre-integration step SHALL stand on its own. A pre-archive pass or waiver SHAL |
| HK-complete-11 | `openspec/specs/change-completion/spec.md` | -1413,0 +1418,11 | +### Requirement: A reused result is recorded as reused |

## seg1 (2a15af7a to 137ebaa3; applies to routing)

| Hunk | File | Lines | First changed line |
|---|---|---|---|
| HK-seg1-1 | `.agents/skills/osgk-change-complete/SKILL.md` | -315 +315,4 | - passing rehearsal JSON outside the repository for the step 7 comparison. After that comparison passes, app |
| HK-seg1-2 | `.agents/skills/osgk-change-complete/SKILL.md` | -447,6 +450,14 | - 5's result is never reused. Always rerun the check on **I**: wrap it in a |
| HK-seg1-3 | `.agents/skills/osgk-change-complete/SKILL.md` | -464 +475 | - Step 12 integrates only a tree whose pre-integration runs all passed or are covered by a recorded waiver. |
| HK-seg1-4 | `.agents/skills/osgk-change-execute/SKILL.md` | -446 +446 | - ([Change Review](../osgk-change-review/SKILL.md#preflight)). `start` blocks until it finishes (a review wa |
| HK-seg1-5 | `.agents/skills/osgk-change-review/SKILL.md` | -277 +277 | - owner-requested review pass `--owner-request "<their words>"`. `start` blocks until it finishes (a review |
| HK-seg1-6 | `.agents/skills/osgk-plan-review/SKILL.md` | -283 +283 | - `start` blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 6 |
| HK-seg1-7 | `.openspec-kit/bin/integration-check.mjs` | -6 +6 | -export const INTEGRATION_CHECK_USAGE = 'Usage: ./osgk integration-check run [--ref <commit>] [--declaration-f |
| HK-seg1-8 | `.openspec-kit/bin/integration-check.mjs` | -9 +9 | - const options = {ref: undefined, declarationFrom: undefined, json: false}; |
| HK-seg1-9 | `.openspec-kit/bin/integration-check.mjs` | -13 +13 | - else if (arg === '--ref' \|\| arg === '--declaration-from') { |
| HK-seg1-10 | `.openspec-kit/bin/integration-check.mjs` | -16 +16,3 | - if (arg === '--ref') options.ref = value; else options.declarationFrom = value; |
| HK-seg1-11 | `.openspec-kit/bin/integration-check.mjs` | -20,0 +23 | + if (options.practice !== undefined && options.ref === undefined) throw new Error('practice-requires-ref'); |
| HK-seg1-12 | `.openspec-kit/bin/integration-check.mjs` | -29 +32,2 | - process.stdout.write(`pre-integration check: ${record.status}\n`); |
| HK-seg1-13 | `.openspec-kit/bin/integration-check.mjs` | -35,0 +40 | + if (record.reuse && !record.reuse.applied) process.stdout.write(`reuse: not applied (${record.reuse.reason} |
| HK-seg1-14 | `.openspec-kit/bin/integration-check.mjs` | -47 +52 | - const record = await runCheck({root, ref: options.ref, declarationFrom: options.declarationFrom}); |
| HK-seg1-15 | `.openspec-kit/bin/openspec-archive-rehearsal.mjs` | -473 +473,8 | - output.integrationCheck = { status, treeId, targetCommit, runs }; |
| HK-seg1-16 | `.openspec-kit/bin/openspec-archive-rehearsal.mjs` | -495,0 +503,3 | +With --run-integration-check the result's integrationCheck also carries change and |
| HK-seg1-17 | `.openspec-kit/bin/session-handoff.mjs` | -18,0 +19 | + + ' \| review-poll --session <id> (after a pending review start; waits up to 600 s per call)' |
| HK-seg1-18 | `.openspec-kit/bin/session-handoff.mjs` | -20 +21,2 | - + '. start blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least |
| HK-seg1-19 | `.openspec-kit/bin/session-handoff.mjs` | -25 +27 | - '--escalation-approval': 'escalationApproval', '--fresh-planner': 'freshPlanner', '--target': 'target', '-- |
| HK-seg1-20 | `.openspec-kit/bin/session-handoff.mjs` | -79,0 +82 | + if (codes.has('session-required')) parts.push('--session', '"<id>"'); |
| HK-seg1-21 | `.openspec-kit/bin/session-handoff.mjs` | -91 +94 | - const labelOf = (flagImplementation, kind, entry, work) => flagImplementation ?? (kind ? 'paseo-review' : e |
| HK-seg1-22 | `.openspec-kit/bin/session-handoff.mjs` | -132,0 +136,6 | + if (operation === 'review-poll') { |
| HK-seg1-23 | `.openspec-kit/bin/session-handoff.mjs` | -152 +161 | - const fields = Object.fromEntries(['coverage', 'round', 'ownerDecision', 'ownerRequest', 'reviewKind', 'e |
| HK-seg1-24 | `.openspec-kit/docs/generated/governance-actions.html` | -106 +106 | - &quot;sourceIdentity&quot;: &quot;9c19b75b0df5c0d1594080e83f73c7141763eb614816a274b6883cc7035e7064&quot;, |
| HK-seg1-25 | `.openspec-kit/docs/generated/governance-actions.html` | -173 +173 | - &quot;sourceIdentity&quot;: &quot;9c19b75b0df5c0d1594080e83f73c7141763eb614816a274b6883cc7035e7064&quot;, |
| HK-seg1-26 | `.openspec-kit/docs/generated/governance-actions.html` | -291 +291 | - &quot;sourceIdentity&quot;: &quot;9c19b75b0df5c0d1594080e83f73c7141763eb614816a274b6883cc7035e7064&quot;, |
| HK-seg1-27 | `.openspec-kit/docs/generated/governance-actions.html` | -340 +340 | - &quot;sourceIdentity&quot;: &quot;9c19b75b0df5c0d1594080e83f73c7141763eb614816a274b6883cc7035e7064&quot;, |
| HK-seg1-28 | `.openspec-kit/docs/pre-integration-check.md` | -18,0 +19 | +reuse-practice-pass: true |
| HK-seg1-29 | `.openspec-kit/docs/pre-integration-check.md` | -24,0 +26,4 | +- `reuse-practice-pass` is optional: `true` (the default) or `false`. Set it to |
| HK-seg1-30 | `.openspec-kit/docs/pre-integration-check.md` | -27 +32 | -or an out-of-range `timeout` makes the declaration invalid, and the helper |
| HK-seg1-31 | `.openspec-kit/docs/pre-integration-check.md` | -38,0 +44 | +\| `reused` \| A matching earlier pass stood for this tree; nothing ran. The record names `reusedFrom` and the |
| HK-seg1-32 | `.openspec-kit/docs/pre-integration-check.md` | -43,2 +49,4 | -The helper exits `0` for `pass` and `none-declared`, and non-zero otherwise. |
| HK-seg1-33 | `.openspec-kit/docs/pre-integration-check.md` | -56,2 +64,4 | - that one too, and reports the checked tree id, `T`'s commit id and each |
| HK-seg1-34 | `.openspec-kit/docs/pre-integration-check.md` | -59,3 +69,14 | - recomputes the exact tree integration will produce and always reruns the |
| HK-seg1-35 | `.openspec-kit/lib/integration-check.mjs` | -16,0 +17 | +import {mkdtempSync, readFileSync, rmSync} from 'node:fs'; |
| HK-seg1-36 | `.openspec-kit/lib/integration-check.mjs` | -28,2 +29,2 | -const DECLARATION_KEYS = ['version', 'command', 'timeout']; |
| HK-seg1-37 | `.openspec-kit/lib/integration-check.mjs` | -102 +103,3 | - return {ok: true, declaration: {version: 1, command: [...root.command], timeoutSeconds}}; |
| HK-seg1-38 | `.openspec-kit/lib/integration-check.mjs` | -127,0 +131,2 | + ...(fields.reusedFrom ? {reusedFrom: fields.reusedFrom} : {}), |
| HK-seg1-39 | `.openspec-kit/lib/integration-check.mjs` | -230,0 +236,84 | +function escapeRegExp(text) { |
| HK-seg1-40 | `.openspec-kit/lib/integration-check.mjs` | -244 +333,3 | - * removal. |
| HK-seg1-41 | `.openspec-kit/lib/integration-check.mjs` | -246 +337 | -export async function runCheck({root, ref, declarationFrom, tree, env = process.env, storeEnv} = {}) { |
| HK-seg1-42 | `.openspec-kit/lib/integration-check.mjs` | -247,0 +339 | + if (practice !== undefined && (ref === undefined \|\| tree !== undefined)) throw new Error('practice-requires |
| HK-seg1-43 | `.openspec-kit/lib/integration-check.mjs` | -266,0 +359,8 | + if (practice !== undefined) { |
| HK-seg1-44 | `.openspec-kit/lib/session-handoff/index.mjs` | -1 +1 | -const OPERATIONS = new Set(['profile', 'start', 'wait', 'collect', 'end', 'detach', 'close-source', 'mark-pla |
| HK-seg1-45 | `.openspec-kit/lib/session-handoff/index.mjs` | -10 +10 | - ...(['launched', 'completed', 'returned'].includes(status) && reason !== 'review-collected-with-warnings' |
| HK-seg1-46 | `.openspec-kit/lib/session-handoff/index.mjs` | -38,0 +39,3 | + if (implementation === 'paseo-review' && operation === 'review-poll') { |
| HK-seg1-47 | `.openspec-kit/lib/session-handoff/review.mjs` | -3 +3 | -import { mkdtemp, writeFile, rm } from 'node:fs/promises'; |
| HK-seg1-48 | `.openspec-kit/lib/session-handoff/review.mjs` | -5 +5 | -import { join } from 'node:path'; |
| HK-seg1-49 | `.openspec-kit/lib/session-handoff/review.mjs` | -19 +19,9 | -const CEILING_SECONDS = 600; const MAX_RESULT = 256 * 1024; |
| HK-seg1-50 | `.openspec-kit/lib/session-handoff/review.mjs` | -111 +119,91 | -/** One fresh pi-reviewer session: check, start, deliver, wait, collect, end, post-check. */ |
| HK-seg1-51 | `.openspec-kit/lib/session-handoff/review.mjs` | -136,0 +235,2 | + const now = options.now ?? Date.now; |
| HK-seg1-52 | `.openspec-kit/lib/session-handoff/review.mjs` | -142 +242 | - let diffDirectory = null; |
| HK-seg1-53 | `.openspec-kit/lib/session-handoff/review.mjs` | -146,3 +246 | - const result = (status, reason, details = {}) => handoffResult('paseo-review', status, reason, packet, |
| HK-seg1-54 | `.openspec-kit/lib/session-handoff/review.mjs` | -169 +267 | - { encoding: 'utf8', env, timeout, maxBuffer: 4 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] })); |
| HK-seg1-55 | `.openspec-kit/lib/session-handoff/review.mjs` | -172,0 +271 | + await sweepAbandoned(stateRoot, now()); |
| HK-seg1-56 | `.openspec-kit/lib/session-handoff/review.mjs` | -174,14 +273,2 | - let id; let workspace; let before; let deadline; |
| HK-seg1-57 | `.openspec-kit/lib/session-handoff/review.mjs` | -198 +285,3 | - diffDirectory = await mkdtemp(join(tmpdir(), 'osgk-review-diff-')); |
| HK-seg1-58 | `.openspec-kit/lib/session-handoff/review.mjs` | -213 +302,2 | - deadline = Date.now() + CEILING_SECONDS * 1000; |
| HK-seg1-59 | `.openspec-kit/lib/session-handoff/review.mjs` | -215,2 +305,2 | - if (Date.now() >= deadline) throw new Error('review-timeout'); |
| HK-seg1-60 | `.openspec-kit/lib/session-handoff/review.mjs` | -234,10 +324,8 | - try { const wait = remaining(); await run(['wait', id, '--timeout', String(wait), '--json'], wait * 1000) |
| HK-seg1-61 | `.openspec-kit/lib/session-handoff/review.mjs` | -248 +336,37 | - if (diffDirectory) await rm(diffDirectory, { recursive: true, force: true }); |
| HK-seg1-62 | `.openspec-kit/lib/session-handoff/review.mjs` | -249,0 +374,2 | + await discardState(stateRoot, state); |
| HK-seg1-63 | `.openspec-kit/pi/package/extensions/index.ts` | -67 +67 | - "osgk-native-timeout": {recovery: "owner-action", fix: "No confirmation attempt was discovered; the command |
| HK-seg1-64 | `.openspec-kit/standards/isolated-agent-profiles.md` | -123 +123 | -waits within ten minutes, collects one final |
| HK-seg1-65 | `.openspec-kit/standards/isolated-agent-profiles.md` | -126 +126 | -collection; reject mutations, unlocated, empty or oversized output, timeout or |
| HK-seg1-66 | `.openspec-kit/standards/isolated-agent-profiles.md` | -158 +158 | -If local dispatch cannot honor the selected pair or any containment check, |
| HK-seg1-67 | `.openspec-kit/standards/review-and-response.md` | -329 +329 | -`start` blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 |
| HK-seg1-68 | `.openspec-kit/standards/review-and-response.md` | -352 +352 | -unlocated, empty or oversized output, timeout, cleanup failure or repository |
| HK-seg1-69 | `.openspec-kit/standards/review-and-response.md` | -357 +357,4 | -the ten-minute ceiling, then stops/archives; never resume it or send follow-up work. |
| HK-seg1-70 | `.openspec-kit/standards/testing-and-evidence.md` | -184,2 +184,3 | - computes the exact tree integration will produce and reruns the check there. |
| HK-seg1-71 | `.openspec-kit/standards/testing-and-evidence.md` | -209,7 +210,15 | -**Rerun.** The pre-archive result is not reused. At the pre-integration step |
| HK-seg1-72 | `openspec/specs/change-completion/spec.md` | -1272 +1272 | -After its default-branch currency rechecks and before choosing the integration route, Change Complete SHALL r |
| HK-seg1-73 | `openspec/specs/change-completion/spec.md` | -1275,2 +1275,6 | -- **WHEN** the declared check passes on the prospective integrated tree |
| HK-seg1-74 | `openspec/specs/change-completion/spec.md` | -1283 +1287 | -Complete SHALL run the declaration found in `T` (using `--declaration-from T`) and, when `C` holds a differen |
| HK-seg1-75 | `openspec/specs/change-completion/spec.md` | -1291 +1295 | -- **THEN** Complete runs both and both must pass |
| HK-seg1-76 | `openspec/specs/change-completion/spec.md` | -1324 +1328 | -After the practice archive passes and before the real archive, Change Complete SHALL run the practice archive |
| HK-seg1-77 | `openspec/specs/change-completion/spec.md` | -1328 +1332 | -- **THEN** the helper reports the tree id, the `T` commit id, the declaration digests and `pass`, and Complet |
| HK-seg1-78 | `openspec/specs/change-completion/spec.md` | -1386 +1390 | -The result of the check at the pre-integration step SHALL stand on its own. A pre-archive pass or waiver SHAL |
| HK-seg1-79 | `openspec/specs/change-completion/spec.md` | -1413,0 +1418,11 | +### Requirement: A reused result is recorded as reused |
| HK-seg1-80 | `openspec/specs/governed-review/spec.md` | -679,2 +679,2 | -- **WHEN** the reviewer does not finish before the provisional ten-minute ceiling |
| HK-seg1-81 | `openspec/specs/governed-review/spec.md` | -2047 +2047 | -end or cleanup SHALL admit no partial result and route to the external reviewer. |
| HK-seg1-82 | `openspec/specs/governed-review/spec.md` | -2061,2 +2061,6 | -- **WHEN** the reviewer does not finish before the provisional ten-minute ceiling |
| HK-seg1-83 | `openspec/specs/governed-review/spec.md` | -2157 +2161 | -The single supported session-handoff helper SHALL start exactly one new `pi-reviewer` session in the change w |
| HK-seg1-84 | `openspec/specs/governed-review/spec.md` | -2290 +2294 | -- **THEN** the helper adopts that session, starts no second reviewer, and continues within the same ten-minut |
| HK-seg1-85 | `openspec/specs/governed-review/spec.md` | -2423 +2427,4 | -it needs a Bash time limit of at least 660 seconds. |
| HK-seg1-86 | `openspec/specs/governed-review/spec.md` | -2427,0 +2435,43 | +#### Scenario: Review start returns pending |
| HK-seg1-87 | `openspec/specs/project-integration-check/spec.md` | -9 +9 | -A project MAY declare its pre-integration check in the tracked file `.osgk/integration-check.yaml`. The file |
| HK-seg1-88 | `openspec/specs/project-integration-check/spec.md` | -13 +13 | -- **THEN** the declaration is valid with the default timeout of 900 seconds |
| HK-seg1-89 | `openspec/specs/project-integration-check/spec.md` | -18,0 +19,4 | +#### Scenario: Project opts out of reuse |
| HK-seg1-90 | `openspec/specs/project-integration-check/spec.md` | -20 +24 | -Any key other than `version`, `command` and `timeout`, a missing or wrong `version`, an empty `command` or a |
| HK-seg1-91 | `openspec/specs/project-integration-check/spec.md` | -29,0 +34,4 | +#### Scenario: Non-boolean opt-out |
| HK-seg1-92 | `openspec/specs/project-integration-check/spec.md` | -50 +58 | -The helper SHALL print one record stating `status` (`pass`, `fail`, `none-declared` or `invalid-declaration`) |
| HK-seg1-93 | `openspec/specs/project-integration-check/spec.md` | -59,0 +68,8 | +#### Scenario: Reused record |
| HK-seg1-94 | `openspec/specs/project-integration-check/spec.md` | -101,0 +118,35 | +### Requirement: The helper reuses a matching practice pass |
| HK-seg1-95 | `openspec/specs/repository-test-limits/spec.md` | -0,0 +1,153 | +# repository-test-limits Specification |

## seg2 (137ebaa3 to 9c653ade; applies to routing, sessions)

| Hunk | File | Lines | First changed line |
|---|---|---|---|
| HK-seg2-1 | `.openspec-kit/lib/session-handoff/paseo.mjs` | -2 +2 | -import { existsSync } from 'node:fs'; |
| HK-seg2-2 | `.openspec-kit/lib/session-handoff/paseo.mjs` | -6 +6 | -import { join } from 'node:path'; |
| HK-seg2-3 | `.openspec-kit/lib/session-handoff/paseo.mjs` | -29,0 +30,2 | +/** The planner registration of a work identity. The id is in the key because Paseo replaces a label with the |
| HK-seg2-4 | `.openspec-kit/lib/session-handoff/paseo.mjs` | -83,0 +86,15 | +/** The real path of a directory's Git common directory; null when it is not readable as a checkout. `--git-c |
| HK-seg2-5 | `.openspec-kit/lib/session-handoff/paseo.mjs` | -101,0 +119,9 | +/** Every live planner registered for this work id (either label style, an agent with both counted once) whos |
| HK-seg2-6 | `.openspec-kit/lib/session-handoff/paseo.mjs` | -105,2 +131,5 | -/** Send the packet to the one idle `pi` planner carrying these labels in this worktree; otherwise `{ fallbac |
| HK-seg2-7 | `.openspec-kit/lib/session-handoff/paseo.mjs` | -108 +137 | - try { planners = await findLabelledAgents(run, labels); } |
| HK-seg2-8 | `.openspec-kit/lib/session-handoff/paseo.mjs` | -114 +143 | - if (!await sameDirectory(planner.cwd, cwd)) return { fallback: 'planner-wrong-worktree' }; |
| HK-seg2-9 | `.openspec-kit/lib/session-handoff/paseo.mjs` | -321 +350 | - const outcome = await deliverToPlanner({ run, labels: roleLabels(change, 'planner'), cwd: placed.cwd, app |
| HK-seg2-10 | `.openspec-kit/lib/session-handoff/paseo.mjs` | -327,0 +357,14 | + /** Make sure a planner is registered for this work id before the worker launches: keep an existing one, el |
| HK-seg2-11 | `.openspec-kit/lib/session-handoff/paseo.mjs` | -376,0 +420,4 | + if (work && options.workId && options.role !== 'planner') { |
| HK-seg2-12 | `.openspec-kit/lib/session-handoff/paseo.mjs` | -466,3 +513 | - // One osgk-role label cannot hold two roles, and work and change sessions stay disjoint. |
| HK-seg2-13 | `.openspec-kit/lib/session-handoff/paseo.mjs` | -504 +549 | - const outcome = await deliverToPlanner({ run, labels: workLabels(workId, 'planner'), cwd, approval, |
| HK-seg2-14 | `.openspec-kit/standards/harness-workspaces.md` | -626 +626,2 | -`planner-busy` (no waiting), `planner-wrong-worktree`, |
| HK-seg2-15 | `.openspec-kit/standards/harness-workspaces.md` | -651,4 +652,25 | -`osgk-change`, so change routes and `close-source` never see it. The planner |
| HK-seg2-16 | `.openspec-kit/standards/harness-workspaces.md` | -656,3 +678,8 | -The helper composes a work-return packet around the file text and delivers it |
| HK-seg2-17 | `.openspec-kit/standards/harness-workspaces.md` | -662,3 +689,3 | -both find no planner can each start one. Consumer contract: the planner must end its turn after |
| HK-seg2-18 | `.openspec-kit/standards/testing-and-evidence.md` | -88,43 +88,69 | -Apply this rule when proposing, adding, running, maintaining, or removing tests |
| HK-seg2-19 | `openspec/specs/governed-work/spec.md` | -7367 +7367 | -Only `close-source` and `return` SHALL address a session the helper did not start: `close-source` the one exe |
| HK-seg2-20 | `openspec/specs/governed-work/spec.md` | -7371 +7371 | -- **THEN** the only existing session it may send to is the one live agent labelled `osgk-work=<id>` and `osgk |
| HK-seg2-21 | `openspec/specs/governed-work/spec.md` | -7374 +7374 | -A work session started with `--work-id <id>` SHALL carry `osgk-work=<id>` and `osgk-role=<role>` (`--role`, o |
| HK-seg2-22 | `openspec/specs/governed-work/spec.md` | -7379,0 +7380,16 | +#### Scenario: Launcher becomes the planner |
| HK-seg2-23 | `openspec/specs/governed-work/spec.md` | -7382 +7398 | -- **THEN** it labels that agent `osgk-work=job-1` and `osgk-role=planner` |
| HK-seg2-24 | `openspec/specs/governed-work/spec.md` | -7386 +7402 | -- **THEN** it refuses with `mark-planner-role-conflict` and labels nothing |
| HK-seg2-25 | `openspec/specs/governed-work/spec.md` | -7389 +7405 | -- **WHEN** a lifecycle or review start passes `--work-id` |
| HK-seg2-26 | `openspec/specs/governed-work/spec.md` | -7393 +7409 | -The helper SHALL provide `return --work-id <id> --packet-file <f> [--approval "<owner words>"]`, which compos |
| HK-seg2-27 | `openspec/specs/governed-work/spec.md` | -7396 +7412 | -- **WHEN** exactly one live, idle `pi` agent labelled `osgk-work=<id>` and `osgk-role=planner` runs in the cu |
| HK-seg2-28 | `openspec/specs/governed-work/spec.md` | -7398,0 +7415,8 | +#### Scenario: Planner in a sibling worktree |
| HK-seg2-29 | `openspec/specs/governed-work/spec.md` | -7400 +7424 | -- **WHEN** no live labelled planner for the identity exists and `--approval` is given |
| HK-seg2-30 | `openspec/specs/governed-work/spec.md` | -7404 +7428 | -- **WHEN** no live labelled planner exists and no `--approval` is given |
| HK-seg2-31 | `openspec/specs/governed-work/spec.md` | -7408 +7432 | -- **WHEN** the planner is ambiguous, busy, in another worktree or under another provider, or the lookup fails |
| HK-seg2-32 | `openspec/specs/governed-work/spec.md` | -7421 +7445 | -- **THEN** the change return route behaves exactly as before, and work-labelled sessions are never considered |
| HK-seg2-33 | `openspec/specs/repository-test-limits/spec.md` | -153,0 +154,27 | +### Requirement: Test runs on one host do not overlap |
| HK-seg2-34 | `openspec/specs/test-suite-contract/spec.md` | -0,0 +1,81 | +# test-suite-contract Specification |

## seg3 (9c653ade to 03d40b79; applies to routing, sessions, mechanics)

| Hunk | File | Lines | First changed line |
|---|---|---|---|
| HK-seg3-1 | `.agents/skills/osgk-change-execute/SKILL.md` | -99,4 +99,6 | -- Append the correction and a fresh `./osgk integration-check run --ref |
| HK-seg3-2 | `.agents/skills/osgk-change-execute/SKILL.md` | -235,2 +237,8 | - correct it, rerun the declared check on the staged correction, record the |
| HK-seg3-3 | `.agents/skills/osgk-change-execute/SKILL.md` | -428,8 +436,7 | - changes staged, run `./osgk integration-check run` and record its full result |
| HK-seg3-4 | `.agents/skills/osgk-change-review/SKILL.md` | -60 +60 | - correction and its fresh check result. |
| HK-seg3-5 | `.agents/skills/osgk-change-review/SKILL.md` | -65,3 +65,3 | -Then confirm the recorded check matches the correction: it must be a `pass` |
| HK-seg3-6 | `.agents/skills/osgk-change-review/SKILL.md` | -75 +75 | -- a **no-defect finding** when the conditions and the tree match hold; that |
| HK-seg3-7 | `.agents/skills/osgk-change-review/SKILL.md` | -364,11 +363,0 | -9. Confirm the pre-integration record. `evidence.md` must record a `pass` |
| HK-seg3-8 | `.openspec-kit/docs/pre-integration-check.md` | -56,2 +55,0 | -- **Change Execute** stages the delivery, runs the check, and records the |
| HK-seg3-9 | `.openspec-kit/docs/pre-integration-check.md` | -83,3 +81,2 | -- **Change Review** confirms Execute recorded a `pass` (or `none-declared`) |
| HK-seg3-10 | `.openspec-kit/docs/pre-integration-check.md` | -111,2 +108,3 | -changes implementation files only and appends the correction and a fresh |
| HK-seg3-11 | `.openspec-kit/docs/pre-integration-check.md` | -119,2 +117,2 | -A project without `.osgk/integration-check.yaml` behaves as before. Execute and |
| HK-seg3-12 | `.openspec-kit/standards/testing-and-evidence.md` | -160,2 +160,3 | -This subsection owns the pre-integration check rules. The three workflows that |
| HK-seg3-13 | `.openspec-kit/standards/testing-and-evidence.md` | -214,6 +215,9 | -**Which workflow runs it.** Change Execute runs it on its staged delivery before |
| HK-seg3-14 | `.openspec-kit/standards/testing-and-evidence.md` | -267 +271 | -fresh passing result to the archived `evidence.md`, and checkpoints; Change |
| HK-seg3-15 | `.openspec-kit/standards/testing-and-evidence.md` | -274,2 +278,2 | -**No declaration.** Nothing about integration changes. Execute and Complete each |
| HK-seg3-16 | `openspec/specs/change-execution/spec.md` | -1340,18 +1339,0 | -### Requirement: Execution runs the declared pre-integration check before its checkpoint |
| HK-seg3-17 | `openspec/specs/change-execution/spec.md` | -1359 +1341 | -Change Execute SHALL accept an archived change only under Change Complete's resumption conditions plus a `pre |
| HK-seg3-18 | `openspec/specs/change-execution/spec.md` | -1374,2 +1356,2 | -- **WHEN** the staged correction passes the declared check |
| HK-seg3-19 | `openspec/specs/change-execution/spec.md` | -1389 +1371 | -When Change Complete returns an active change because the pre-archive check failed, Change Execute SHALL trea |
| HK-seg3-20 | `openspec/specs/change-execution/spec.md` | -1393 +1375,5 | -- **THEN** Execute reads that record, corrects the defect, records the new check result and checkpoints, and |
| HK-seg3-21 | `openspec/specs/change-execution/spec.md` | -1397,0 +1384,11 | +### Requirement: Execution runs targeted tests before its checkpoint |
| HK-seg3-22 | `openspec/specs/change-review/spec.md` | -1695,18 +1694,0 | -### Requirement: Review verifies the recorded pre-integration check result |
| HK-seg3-23 | `openspec/specs/change-review/spec.md` | -1714 +1696 | -Change Review SHALL accept an archived change under the same conditions as Change Execute's archived-correcti |
| HK-seg3-24 | `openspec/specs/change-review/spec.md` | -1717 +1699 | -- **WHEN** the correction changes implementation files and records a passing check on a matching tree |
| HK-seg3-25 | `openspec/specs/change-review/spec.md` | -1730 +1712 | -- **THEN** it confirms Execute recorded a passing check whose tree matches the correction apart from the arch |
| HK-seg3-26 | `openspec/specs/project-integration-check/spec.md` | -95 +95 | -When the checked tree has no `.osgk/integration-check.yaml`, the helper SHALL report `none-declared`, exit 0 |
| HK-seg3-27 | `openspec/specs/project-integration-check/spec.md` | -152,0 +153,11 | +### Requirement: Change Complete is the only lifecycle workflow that runs the declared check |
| HK-seg3-28 | `openspec/specs/repository-test-limits/spec.md` | -180,0 +181,15 | +### Requirement: CI reports the change lane on main |
