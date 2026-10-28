# Disposition

- **Date:** 2026-10-15
- **Authority:** Owner direction in the 2026-10-15 improvement-proposal audit, confirmed through Roadmap Develop
- **Result:** Adopted
- **Destination:** [CLI Agent Actions roadmap](../../../roadmaps/archive/2026-10-28-cli-agent-actions/roadmap.md#evaluation-capability--native-session-reader-and-behaviour-evidence), evaluation capability delivered within Item 2
- **Source:** [`improvement.md`](improvement.md)

The packet was moved intact from `improvements/features/standardize-agent-session-evidence-and-review/`. The roadmap adopts a short behaviour-evidence procedure for its optimization loop. The packet and its support brief remain advisory; the roadmap owns strategy.

## Kept

- Use cheaper evidence first; observe real agents only when their behaviour decides the question.
- Before observing, name the behaviour by its specification requirement and scenario and use the scenario's expected result; record an unspecified behaviour as a gap instead of inventing the expectation. No answer key in the observed agent's context and no coaching.
- No retries because a result was unwelcome; keep failed and invalid observations.
- Raw records stay local; publish sanitized plain-text excerpts a reviewer can open with ordinary repository tools, recording source session, cutoff and removals. This carries forward the CGF lesson that gzip-only evidence could not be retrieved by an external reviewer.
- Mechanical facts stay separate from semantic judgment; the governing workflow reviews first and an independent challenge against the same excerpts is optional.
- Observe again after a correction only when actual behaviour still decides the question.

## Rejected

- A semantic scoring service or automatic scoring against specifications.
- A transcript database, mandatory full capture or capture of hidden reasoning.
- A fixed number of trials or observations for every change.

## Deferred

Reconsider only when a decision needs it, through Roadmap Develop:

- a compressed archive with byte-identical turn projections and full integrity manifests;
- a library of behavioural canaries;
- detailed session-topology rules for persistent, independent and subagent observations; and
- modelled monetary cost beyond recorded usage.
