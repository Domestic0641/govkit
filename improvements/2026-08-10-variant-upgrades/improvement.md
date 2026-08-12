# Messy and variant upgrades

- **Date:** 2026-08-10
- **Type:** capability
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Repositories may contain unknown or historical Kit versions, former Roadmap
Kit state, damaged or partial installations, locally divergent wrapper skills,
or project-specific OpenSpec and roadmap conflicts. A safe route would help
assess and migrate recurring cases without overwriting project-owned work.

## Current understanding and evidence

The accepted product supports clean installation and valid recognized-current
upgrade only. `finance-tracker` and `dagster-etl` are possible future evidence
targets after fresh owner selection, not current acceptance dependencies.
General archaeology and ownership inference would substantially enlarge
security, privacy, merge, and recovery risk.

## Recommendation and likely value

After recognized-current upgrade is accepted, gather real unsupported
repositories with materially similar needs. Compare bounded adapters, manual
migration guidance, and a separate migration framework; begin with the
smallest repeated class that can preserve project-owned work and recover
safely.

## Related proposals and roadmap fit

This is a post-launch migration outcome, separate from the current installation
and recognized-current upgrade contracts.

## Boundaries and source

Do not infer read, write, recovery, compatibility, remote, or disclosure
authority from an unsupported state or this proposal. See the preserved
[catalog](../archive/2026-08-10-legacy-future-ideas-migration/references/future-ideas.md#messy-and-variant-governance-kit-upgrades).
