## Why

The ordinary main Pi agent can remain silent through sustained governed tool
work, leaving the owner unable to distinguish healthy progress from a stalled
turn. An owner-reported runtime trial established that one short system-prompt
instruction can elicit restrained progress updates without narrating routine
tool calls or returning control.

## What Changes

- Extend the installed OSGK Pi package so a compatible ordinary main agent
  receives concise guidance to report meaningful progress and what comes next
  during longer tool work.
- Keep interim updates informational: they neither request input nor return
  control, and the agent does not narrate routine tool calls.
- Keep the adaptation out of shared Governance and Codex guidance, project-
  local Pi prompt files, and the fixed isolated Stage 1 and Fresh Reader
  profiles.
- Verify the exact supported Pi prompt-extension hook before implementation,
  then prove the narrow injection boundary and exercise one bounded real Pi
  main-agent journey.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `openspec-runtime-integration`: Require the compatible installed OSGK Pi
  package to give only the ordinary main agent proportional progress-update
  guidance during sustained tool work while preserving isolated-role and
  cross-harness boundaries.

## Impact

- Primary implementation surface: `.openspec-kit/pi/package/extensions/index.ts`.
- Expected focused verification: `tests/pi-isolated-review.test.mjs`, installed
  package inventory/projection checks, and one real compatible Pi main-agent
  observation.
- Durable user guidance may update `.openspec-kit/pi/package/README.md` only if
  the behavior or troubleshooting boundary must be explained; shared
  `AGENTS.md`, Governance, and direct Codex behavior remain unchanged.
- The adopted advisory source is
  [`improvements/archive/2026-09-02-pi-progress-visibility/improvement.md`](../../../../improvements/archive/2026-09-02-pi-progress-visibility/improvement.md).

## Evidence and Acceptance Plan

### Automated Evidence 1: Main-agent-only prompt adaptation

A focused extension test will show that the exact compatible ordinary Pi
entry path appends the approved behavioral essence through the supported Pi
hook, while incompatible project state still fails closed and the fixed Stage
1 and Fresh Reader system prompts remain unchanged.

### Automated Evidence 2: Package and accepted-contract coherence

The existing focused Pi/package, distribution, link, and strict OpenSpec
checks will pass with the modified capability delta, package source, tests,
and any required package documentation aligned. No generic progress state,
timer, counter, polling mechanism, or shared-harness prompt surface will be
introduced.

### Human Acceptance 1: Sustained ordinary Pi work remains visibly active

After focused automated checks pass, an owner will run one bounded task from
the ordinary compatible Pi entry point with enough heterogeneous tool work to
make an interim update useful. The observed journey should contain at least
one concise meaningful progress-and-next-step update, no routine per-tool
narration, and one normal final control return. This single qualitative run
establishes that the injection is active and the desired behavior is
achievable under its recorded conditions; it does not prove universal model,
host, task, or frequency compliance.
