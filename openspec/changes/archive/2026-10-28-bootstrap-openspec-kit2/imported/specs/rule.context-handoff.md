# rule.context-handoff

## Purpose
Context comes from the repository.

### Requirement: Default context is repository plus packet
A receiving session SHALL get the repository at the checkpoint and a packet of route and references; no transcript.

### Requirement: Named exceptions only
A source-session reference is permitted only for approved-meaning → Initiate until meaning is written to the repository; planning-problem edges carry a committed finding reference; owner feedback may be passed verbatim.

### Requirement: Planning and execution contexts never cross
Execution never receives planning context; planning never receives execution context; fresh reviews start fresh.
