# Improvement proposals

Active evidence-backed opportunities use exactly two date-free locations:
`features/<short-description>/` for new or improved capability and
`bugs/<short-description>/` for corrections to faulty behavior. Documentation
and usability observations follow that intent test. A slug is the
`<short-description>` path segment and is unique across both active
directories. Each packet contains `improvement.md`,
normally with evidence inline. Detailed evidence may use `evidence.md` when
separation improves readability; extended research, brainstorming, rationale,
architecture, phasing, or other support may live in an open-ended
`support-brief.md` or sanitized `references/`. A packet creates no roadmap or
change scope.

When an authorized roadmap or change adopts, transfers, rejects, resolves,
duplicates, or supersedes a packet, that workflow moves the intact folder to
`archive/YYYY-MM-DD-<short-description>/`, using the disposition date, and adds
`disposition.md`. Capture and disposition stop on source or destination
collisions. Deferred packets remain active.

The archived `2026-08-10-legacy-future-ideas-migration` packet preserves the
complete retired Future Ideas sources and maps every former entry to its dated
packet.
