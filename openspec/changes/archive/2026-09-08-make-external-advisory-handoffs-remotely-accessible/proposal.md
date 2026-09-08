## Why

An outbound external-advisory handoff can currently name a local commit that the external agent cannot inspect. The workflow should make that checkpoint remotely accessible before returning the assignment, while distinguishing outbound assignment creation from inbound continuation when the requested direction is unclear.

## What Changes

- Make a safe, verified non-force push of the referenced checkpoint part of producing a governed-agent-first outbound external-advisory handoff.
- Stop before returning the handoff when the publishing remote or ref is ambiguous, the update would be unsafe, authentication fails, or the exact remote checkpoint cannot be verified.
- Require the final response after successful publication to contain only the canonical handoff, while allowing transient progress updates only when higher-priority runtime instructions require them.
- Require the agent to ask whether the owner intends an outbound handoff or inbound packet continuation only when the request does not establish that direction.
- Preserve the external agent's read-only role and all existing lifecycle, mutation, acceptance, and publication boundaries except for the newly authorized outbound checkpoint push.
- Update the canonical Operations procedure, affected owner guidance and thin consumers, and focused contract tests without introducing a publication service or storing the handoff prompt.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Require remote accessibility for the exact checkpoint in an outbound external-advisory handoff and direction confirmation only when outbound versus inbound intent is unclear.

## Impact

- Canonical behavior owner: `.openspec-kit/standards/operations-and-handoffs.md`.
- Direct consumers: the Governance presentation exception, owner-facing external-advisory guidance, and the five eligible `osgk-*` workflow skills only where their thin references or authority boundaries must acknowledge the automatic push.
- Verification: extend `tests/external-governed-work.test.mjs` and use the closest existing Git-publication contract checks; do not create a new harness.
- Git effect after implementation: outbound handoff production may update one qualified remote branch by non-force push. It does not force-push, merge, open a pull request, push inbound work, publish prompt text, or grant the external agent new authority.

## Confirmed Outcome and Scope

- **Standalone objective:** Every governed-agent-first external-advisory assignment references an exact commit the external agent can fetch, and ambiguous direction is resolved before the wrong packet type is produced.
- **Confirmation source:** The owner approved the protected-planning preview on 2026-09-08 with “Approve.”
- **Authorized sequence:** Create and checkpoint this complete standalone plan, then hand it automatically to Plan Review. Planning approval grants no implementation or immediate push authority.
- **Boundaries and non-goals:** Preserve both existing entry routes, the five eligible workflows, read-only external work, packet incorporation rules, lifecycle gates, ordinary checkpoint policy, and unrelated publication rules. Do not add a helper service, prompt store, force-push path, merge, pull request, inbound publication, or roadmap effect.
- **Roadmap relationship:** The active CLI-experiment roadmap names external advisory as an existing method rather than a roadmap item. This change is therefore standalone and leaves roadmap state and sequencing unchanged; implementation must recheck overlap with the active writing-workflow change.

## Evidence and Acceptance Plan

### Automated Evidence 1: Outbound checkpoint publication contract

Extend the focused external-governed-work contract test and the closest safe representative Git tests to show the exact publishing-selector precedence, the absent-selector stop without a sole-`origin` fallback, qualified destination resolution, committed-reachability inspection, non-force rejection, exact remote-ref verification before an outbound handoff, and fail-before-handoff results for ambiguity, unintended ancestry, failed push, and verification mismatch. Use temporary local and bare repositories where they exercise real Git behavior without an external effect; configure an allowed publishing selector before the successful path, and preserve authentication and external credential failures as explicit limitations where safe automation cannot reproduce them faithfully.

### Automated Evidence 2: Direction and authority boundaries

Use focused contract assertions to show that unclear requests require an outbound-versus-inbound confirmation, clear requests do not, and the existing external-agent read-only and no-lifecycle-authority boundaries remain intact.

### Automated Evidence 3: Distributed guidance consistency

Run the relevant documentation, distribution, and release-bundle checks to show that canonical and distributed surfaces agree and no unrelated publication behavior changed.

### Human Acceptance 1: External agent can inspect the handed-off checkpoint

After independent delivery review, the owner performs or observes one representative outbound handoff. The expected result is that the agent resolves a configured publishing destination, publishes and verifies the exact referenced commit, and then returns a final response containing only the canonical assignment; higher-priority-required transient progress updates do not invalidate the final-response envelope. The external agent can inspect that commit without another manual push. The owner also confirms that an intentionally unclear request asks for direction while an explicit outbound request does not.
