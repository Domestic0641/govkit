## ADDED Requirements

### Requirement: Completion takes authority only from owner words, approvals and policy
Change Complete SHALL take its authority and restrictions only from quoted owner words, recorded approvals and repository policy. Other launch-packet text SHALL neither grant nor restrict.

#### Scenario: Packet text conflicts with publication policy
- **WHEN** a launch packet contains a sender's sentence restricting publication that is not part of the quoted owner words or a recorded approval, and repository policy is `balanced`
- **THEN** Change Complete follows the `balanced` policy and does not ask the owner for a publication exception because of that sentence

### Requirement: Completion corrects its own invocation errors
A failure caused by Completion's own invocation (wrong ref, argument or path) SHALL NOT be a judged stop. Change Complete SHALL correct it under the shared Recover proportionately rule when the cause is known and the correction stays within existing scope and authority, and SHALL record both results. An invocation failure that recovery does not resolve SHALL be a judged stop.

#### Scenario: Own invocation error is corrected
- **WHEN** after the real archive a final-tree check fails because Completion passed a tree object where the completion commit was required, and the rerun with the completion commit passes
- **THEN** Change Complete records both results in evidence and continues without a recovery checkpoint, judged-stop report or owner grant

#### Scenario: Invocation correction does not resolve the failure
- **WHEN** a corrected invocation fails again or returns a substantive result
- **THEN** Change Complete follows the judged-stop procedure for that result

## MODIFIED Requirements

### Requirement: Completion resolves mechanical problems and reports judged stops
Change Complete SHALL resolve a problem itself only when a script verifies it
as mechanical or when it is Completion's own invocation error that recovery
resolves. Every other problem SHALL be a judged stop with a judgment of
protected-meaning impact and a recommendation. A default-branch judged stop
SHALL offer exactly: keep the default branch's version, keep the change's
version, or route to Change Execute. A stop after the real archive SHALL first
commit a recovery checkpoint.

#### Scenario: Whitespace-only problem is fixed
- **WHEN** a completion check fails only on trailing whitespace, blank lines at end of file or a missing final newline, and the content is otherwise identical
- **THEN** Change Complete normalizes the whitespace, verifies that the whitespace-insensitive difference is empty and the whitespace check is clean, records it, and continues

#### Scenario: Generated output conflicts
- **WHEN** the only conflict with **T** is in a generated documentation path
- **THEN** Change Complete merges **T**, regenerates the output with its generator, requires the generator check to pass, records the merge as an **A..C** effect, and continues

#### Scenario: Conflict needs semantic judgment
- **WHEN** a conflict or failure involves an accepted spec, design, skill or code path that is not whitespace-only, or any unclassified path
- **THEN** Change Complete makes no merge or edit for it, commits a recovery checkpoint if already archived, and stops with the paths, the differences, its judgment of protected-meaning impact and seriousness, the three fixed choices and one recommended choice

#### Scenario: Owner approves a judged-stop recommendation
- **WHEN** Completion judges that a recommended resolution does not affect protected meaning, meaning the project's approved capabilities and functions, and the owner approves it
- **THEN** Change Complete applies exactly that resolution under the owner's recorded grant, which is not a review pass and leaves **A** and Human Acceptance unchanged, verifies it, and continues without re-entering Change Execute or Change Review

#### Scenario: Resolution needs a serious protected-meaning change
- **WHEN** the only acceptable resolution affects protected meaning: accepted requirements, behavior, design, policies or workflow rules that define the approved capabilities and functions
- **THEN** Change Complete stops and routes the correction to the existing Execute, Update and Review owners
