# Change Review findings

## External Stage 1 receipt

The owner manually supplied the Executive Summary and complete External Governed
Work Packet, then confirmed local Stage 2. This is human review entry; the
external advisor performed read-only Stage 1 at exact delivery checkpoint
`012aa19a495de2b833acd6771f0936f43bda18dc` in
`Domestic0641/openspec-governance-kit`. No Issue locator was supplied, so no
Issue-body/comment retrieval or closure applies. Advisor model and identity
are unavailable. This was not an internally isolated reviewer run.

The packet compared the six delivery paths against stable reviewed plan
`3b833e43d3ae2108915f65c239ec69e0b744c270`, preserving original base
`4d04d88a2291ddfd5a68d9c8fa5b2339336ce967`. It found no blocking production
or plan defect. Its inspection-based Verify composition found seven completed
tasks, one ADDED requirement with seven scenarios, and coherent public-API
composition, native delegation, documentation and evidence. Reported Linux
results were not independently rerun by the advisor. Local qualification and
Stage 2 proof judgments are in evidence.md.

## CR-01 — Windows deterministic fixture portability

Source: external Stage 1 packet, tests/agent-action-runtime.test.mjs:1176–1193
at the exact delivery checkpoint. Local inspection confirms that
withShellSettings first executes unconfigured native Bash, reads `$BASH`, then
uses that value as the target of distinct executable symlinks. Its Windows
EPERM/EACCES skip happens only during symlink creation. The native Windows
observation returned `/usr/bin/bash`, which is not necessarily a usable native
Windows filesystem target. Discovery can also fail before the skip.

Confidence is high in the source-level platform assumption, but conditional in
an actual Windows failure: no execution of these added cases on Windows is
claimed. This affects test portability, not production forwarding or the
separate Windows native-session result. The reported Linux tests remain valid.

Stage 2 disposition: **defer; response class no change**. This is optional
assurance, not a current blocker. The reviewed plan requires focused SDK proof
plus separate qualified native Windows real use, not a Windows deterministic
symlink matrix. Both evidence streams exist within their stated conditions.
No current required Windows automated check is reported failing. Do not promote
these fixture cases to established cross-platform coverage or their conditional
skip to a guarantee that every Windows host can run the test file.

Preserved surfaces: all seven scenarios, the public SettingsManager trust and
precedence contract, native absence/invalid-path behavior, bounded settings-error
refusal, guard/correlation/output/cancellation/cleanup, Linux evidence, Windows
native evidence and the delivered documentation. No protected plan, task,
requirement, architecture, dependency, permission, recovery or acceptance
meaning changes. No roadmap change; this is a standalone correction.

Revisit only if these deterministic cases become a required Windows automated
check or reproduce a concrete Windows fixture failure. The smallest candidate
repair is an early Windows skip before unconfigured discovery, with its POSIX
scope stated in docs/testing.md. If Windows deterministic coverage is actually
necessary, qualify a bounded native Windows executable target instead of using
Bash's internal `/usr/bin/...` path. Do not add a discovery framework. Any repair
requires exact Execute authority, repeats affected fixture checks, and preserves
unchanged native evidence; it does not justify another live model test. A change
to supported behavior or evidence strategy requires Change Update → Plan Review
→ Execute → Change Review. No repair is authorized or initiated here.

## Windows evidence and dispatch limits

Stage 2 accepts the packet's bounded source-and-observation interpretation, not
universal parent-manager parity or direct parent-process PATH measurement.
The original owner approval was recovered from the exact execution session:
one fresh normal Paseo/Pi test, existing model/reasoning and temporary setup,
followed by restoration. It did not impose a numerical Bash-call or authored-turn
limit. The first test prompt imposed exactly one call on that turn; the executor
then requested ordinary output in the same prepared session. The two-turn,
two-call result is preserved, not rewritten as one call. No exceeded owner limit
was established; no waiver or retrospective permission is claimed.

The retained receipt corroborates native session identity, both actual tool
results, configured marker and OpenSpec output. Other retained receipts support
controlled launch input and exact restoration. These are inspected historical
receipts, not a new Windows run or fresh measurement of the idle session.
The restored idle session remains unqualified for further calls. No provider,
model, host setting, trust, session or workspace effect occurred in this review.

## Stage 2 result

No material production-code defect, protected-plan contradiction or unresolved
proof blocker was established. CR-01 is deferred with no change. The external
no-remediation recommendation is accepted within its evidence limits.
Change Review is stable for the delivered checkpoint; Human Acceptance 1–2
remains pending. No completion, archive, publication or host reuse is authorized.
