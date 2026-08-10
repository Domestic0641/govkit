# Report Governance Kit improvements safely

When project use reveals a likely Governance Kit problem or improvement, ask
the agent to use `osgk-improvement-capture`. The agent will inspect only the
minimum relevant evidence and determine whether the observation is Kit-owned,
project-owned, or still unresolved.

For supported Kit ownership, the result is a sanitized, copyable issue preview
using the [improvement report template](templates/improvement-report.md). It
omits credentials, personal data, private project identity, proprietary
content, and unrelated logs. If decisive evidence cannot be shared safely, the
preview states that limitation. Project-owned observations stay with the
project; unresolved observations stop with the minimum safe next
investigation.

Capture is read-only: it writes no file or issue, sends no telemetry, changes
no roadmap or OpenSpec scope, and performs no GitHub action. Submitting a
reviewed preview to `Domestic0641/openspec-governance-kit` always requires a
separate exact authorization for that destination and content.
