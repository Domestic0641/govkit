# Messy and variant upgrades

- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Repositories may contain unknown or historical Kit versions, former Roadmap
Kit state, damaged or partial installations, locally divergent wrapper skills,
or project-specific OpenSpec and roadmap conflicts. A safe route would help
assess and migrate recurring cases without overwriting project-owned work.

## Current understanding and evidence

The accepted product supports clean installation and valid recognized-current
upgrade only. A completed migration of a repository from retired Roadmap Kit
state to a recognized current Governance Kit installation now supplies one
substantial variant-upgrade case. The migration required a target-owned
OpenSpec change because supported setup correctly rejected the predecessor
state and could not decide project-specific ownership or content conflicts.

The successful route was to inventory and reconcile the target into a proven
clean-install-eligible checkpoint, test that checkpoint in a disposable clone,
and then let the released repository-root installer create the recognized
installation and provenance. The migration did not fabricate installed state
or teach the normal installer to overwrite ambiguous content. Detailed,
sanitized evidence and limitations are preserved in [evidence.md](evidence.md).

One complex migration does not establish a complete taxonomy. General
archaeology and automatic ownership inference would still substantially enlarge
security, privacy, merge, and recovery risk.

## Recommendation and likely value

Start with a small read-only assessment capability in the incoming
repository-root `osgk` CLI, composed by a Governance Kit agent skill. Reuse the
existing source qualification, target classifier, distribution manifest,
installed-state identities, generated-surface knowledge, and install/upgrade
assessment. Emit structured and human-readable evidence covering:

- the observed unsupported or damaged state and applicable provenance;
- managed-file drift, missing paths, collisions, and unresolved ownership;
- candidate dispositions and recovery prerequisites without applying them;
- the exact condition needed to re-enter clean installation or recognized
  upgrade; and
- disposable-clone verification of a project-prepared checkpoint against the
  real installer assessment.

The skill should interpret this evidence, guide target-specific investigation
and approvals, and route repository changes through a project-owned OpenSpec
change. The first version should not automatically reconcile project content,
repair missing provenance, synthesize install records, or provide a universal
migration language. The existing installer remains the only component that
performs the final supported installation or upgrade.

After repeated cases establish narrow classes, consider typed repair adapters
such as restoration of managed files when trustworthy installed provenance is
intact. Missing or contradictory provenance should remain a manual governed
migration until evidence supports a safer bounded route.

## Related proposals and roadmap fit

This is a post-launch migration outcome, separate from the current installation
and recognized-current upgrade contracts. The Dagster case strengthens this
active proposal but does not create roadmap scope or make variant repair part
of the accepted setup contract.

## Boundaries and source

Do not infer read, write, recovery, compatibility, remote, or disclosure
authority from an unsupported state or this proposal. See the preserved
[catalog](../../archive/2026-08-10-legacy-future-ideas-migration/references/future-ideas.md#messy-and-variant-governance-kit-upgrades).
Assessment output is advisory evidence. Any target mutation remains owned by
that project's qualified workflow and exact approval; installation or upgrade
remains separately gated by the supported incoming-source command.
