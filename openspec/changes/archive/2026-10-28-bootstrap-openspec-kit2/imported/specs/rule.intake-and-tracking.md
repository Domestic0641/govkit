# rule.intake-and-tracking

## Purpose
Every started matter is a tracked record.

### Requirement: A matter exists from its start
When the owner starts a change, improvement or roadmap item, a persistent intake record SHALL exist before any session work and SHALL survive the session.

### Requirement: The record follows the matter
Status SHALL move started → promoted (artifact exists) → closed (reason), with pointers to the owning artifact and sessions; the record is never authority.

### Requirement: Dashboard rows derive from records
Any owner view of matters SHALL derive from intake records, dispositions and repository artifacts, never from a second store.
