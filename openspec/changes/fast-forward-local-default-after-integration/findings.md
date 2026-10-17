# Findings

## P4-1: Live-check flags prevent required Governance session binding

### Stage 2 assessment and approved correction

The original run stopped for trust; its sole rerun stopped because the fixed
`--no-extensions` flag prevented native Governance binding. Source inspection
of `.openspec-kit/lib/agent-action-runtime/session.mjs` confirms that trust
alone cannot provide the missing native envelope. Both runs are invalid
harness observations, not behavioral failures.

The owner authorized up to three more retries, then approved the exact
recommendation: remove `--no-extensions`, retain the same model, prompt,
scratch-only boundary and pass conditions, and apply Change Update → Plan
Review → automatic Execute continuation. This supersedes only the original
retry cap and extension-disabled method. No real remote publication, new host,
installation or trust-file write is authorized.

Correction class: bounded proof-protocol correction within this change.
Baseline remains one scratch Git fixture and one live retention check. The
smallest faithful repair enables the existing project extension; no production
code or extra proof machinery is needed. No roadmap meaning changes.

### Correction packet and checkpoint

Source base: 9ceab2826549b3ed29474a141c347450bf5adba9. Change Update edits only
design Decision 5 and task 3.2, with this qualified incoming review record.
Evidence from automated checks and production delivery is preserved. Invalid
transcripts remain immutable. Only the disabled-extension claim and retry cap
are superseded. Specification behavior, acceptance conditions, authority and
external-effect boundaries are unchanged; skip_specs remains absent.

The record text was rewritten to separate diagnosis, exact owner approval,
preserved meaning and downstream action. Design prose was rewritten to make
the new claim limit explicit; task wording retains its exact design reference.
All three targets are reconciled; no ambiguity remains.

Use one local update successor, preserving relied-upon delivery and evidence
commits. The updated plan returns to bounded context-integrated Plan Review
before Execute resumes under the owner's explicit continuation approval.
