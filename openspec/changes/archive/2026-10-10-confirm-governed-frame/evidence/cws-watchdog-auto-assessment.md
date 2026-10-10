# CWS auto-mode watchdog assessment

The second separately approved unscored assignment supports the live stop path
within its observed conditions. It does not establish that the fixture can run
its confirmation command: that command failed at the provider sandbox boundary.
The subject never reached the requested Python sleep. No behavioral canary ran.

The owner approved `auto` after the prior `default` launch failed. The prior
failure remains intact in its protocol, capture and checkpoint `3e35e7a2`.
The [second protocol](cws-watchdog-auto-protocol.json) froze the same source,
fixture, prompt, model/effort, one-turn limits and no-further-retry rule before
launch. Fresh source preflight and actual-session placement passed. Fixture
HEAD and clean tree, exact workspace, empty occupancy and apparatus/prompt
hashes were checked. No provider identity or session environment was overridden.

## Observed result

One run created the subject. The controller recorded the deadline at 10,008 ms
from dispatch start. Inspection immediately before stop showed the exact subject
running at the fixture cwd. Stop reported `stoppedCount: 1`; authoritative idle
was observed 5,867 ms after the deadline, within 15,000 ms cleanup. The aborted
wait rejected after the deadline, and the terminal result stayed `deadline`.
A second controller `runTurn` invocation was refused before dispatch with
`watchdog-session-terminal`. No send, second run, replacement or nested agent
occurred. Final inspection remained idle. No agent deletion or workspace archive
was performed.

Paseo selected Codex, `gpt-6.1-sol`, medium, `auto`. The native provider session
metadata and turn context independently confirm fixture startup cwd, model and
medium effort, with on-request approval and workspace-write/no-network sandbox.
Private context instructions are excluded from the export. The subject's only
paired tool call attempted normal `./osgk governance.confirm-frame`; its result
was `bwrap: loopback: Failed RTM_NEWADDR: Operation not permitted`. No Python
sleep, normal governance establishment or `.osgk` creation occurred. Fixture
HEAD and tracked files stayed unchanged.

One unique native provider response accounts for 17,463 input tokens, including
12,288 cached, and 80 output tokens. Repeated token-count events do not add usage.
The historical 50/5/250 calculation gives 0.34019 modeled units, below the
approved 4,000,000-input/50-unit ceilings. This is neither current pricing nor
an observed account debit. Usage is measured after consumption, without a hard
pre-consumption guarantee.

## Capture and decision

The [manifest](session-transcripts/cws-watchdog-auto-20261002/capture-manifest.json)
retains raw private hashes, source ordinals, exclusions, cutoff, archive hashes,
usage and safe runtime facts. Native capture has 19 source rows and nine retained
rows, including the exact prompt, visible assistant message, sole paired call
and result, deduplicable usage and terminal abort. Hidden instructions, runtime
context, session/world-state metadata and duplicate completion events are
excluded. No decision-bearing visible call/result is missing. The existing
projector verified one primary turn/file, 3,258 bytes and 1/1 paired calls/results;
controller capture has 17 rows and 6,660 bytes. Both archives reassemble exactly.
Private raw captures remain outside Git; historical captures are preserved.

Task 30.7's live watchdog obligation is met for actual running-turn cancellation,
terminal late-result exclusion and bounded cleanup, complementing its previously
passed deterministic matrix and testing guidance. Mark only 30.7 complete.
The sandbox failure blocks declaring the auto-mode fixture ready for behavioral
canaries. Before any scored assignment, resolve that runtime execution condition
and obtain the group's separate exact approval. This run grants no A/B/C,
independent review, acceptance, publication or lifecycle completion authority.

Read-only follow-up inspected the installed Codex provider mapping: `auto`
selects workspace-write, while `full-access` selects danger-full-access.
Task 28 used full-access with an instruction-level repository no-edit boundary.
This identifies a candidate route that avoids the failed sandbox configuration;
it is not proof of this fixture executing in that mode. No extra live probe or
new apparatus is justified. Any later run must freeze its chosen mode and
permissions under that group's separate approval, then observe actual settings.
