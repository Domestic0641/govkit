# rule.state-declaration — Declare state before mutation and at control return

Concern: authority. Spec: `specs/rule.state-declaration.md`. Replaces (kit sources at 03251620): workflow-rules.md (Declare the complete state before mutation; Handoff and final footer).

- Before mutating, emit the declaration as one bullet list in canonical order; omit only inapplicable fields.
- At control return, emit the footer; the reason is one of Complete | Approval required | Blocked.
- Declaration and footer report state; they grant nothing.
