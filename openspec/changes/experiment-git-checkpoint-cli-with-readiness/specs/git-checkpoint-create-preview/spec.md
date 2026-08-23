## Purpose

Provide a small read-only preview of an already-qualified exact-path Git
checkpoint creation without granting authority or changing repository state.

## ADDED Requirements

### Requirement: The preview accepts only an already-qualified create request

The command SHALL accept one versioned request for creating a new checkpoint.
The request SHALL identify the repository, expected `HEAD` or unborn state,
lifecycle-prefixed message, exact ordered owned paths, evidence dependencies,
validation result, and any caller-owned fact that Git cannot establish.

The command SHALL NOT accept amend, repair, publication, push, merge, rollback,
retention, acceptance, or lifecycle-routing requests. It SHALL NOT decide path
ownership, authority, protected meaning, evidence sufficiency, or whether a
checkpoint should be created.

#### Scenario: A qualified create request is supplied
- **WHEN** the caller supplies every required field using the supported version and closed vocabulary
- **THEN** the command may inspect the repository and determine whether a create preview is mechanically available

#### Scenario: An unsupported action is requested
- **WHEN** the request asks for amendment, mutation, publication, recovery, or a governance decision
- **THEN** the command returns a bounded failure before favorable Git observation and performs no requested action

### Requirement: The preview preserves exact paths and staged state

The command SHALL preserve each supplied owned path as an exact ordered string.
It SHALL compare the supplied paths with the complete staged path set and SHALL
expose every unrelated, missing, duplicate, substituted, normalized, additional,
or consequentially reordered path.

Only an exact match under the expected repository snapshot MAY produce a
preview. The preview SHALL repeat the exact paths and describe the intended
create effect and prohibited effects.

#### Scenario: Supplied and staged paths match exactly
- **WHEN** the supported request and complete staged state contain the same exact ordered owned paths under the expected snapshot
- **THEN** the result preserves those strings and may describe the intended create checkpoint

#### Scenario: Another staged path exists
- **WHEN** the repository contains a staged path that is not in the supplied owned-path list
- **THEN** the command returns a conflict naming the bounded mismatch and exposes no create preview

### Requirement: Every invocation returns one snapshot-bound result

The command SHALL return exactly one of `preview`, `conflict`, `unresolved`, or
`failure`. A `preview` SHALL identify the observed snapshot and every fact that
invalidates it. `Conflict` SHALL report an observed contradiction or drift.
`Unresolved` SHALL report an allowed caller-owned fact that remains unknown.
`Failure` SHALL report malformed input, unsupported state, unavailable required
identity, unsafe observation, or command failure.

The command SHALL repeat consequential observations before returning a preview.
It SHALL NOT silently repair the repository, infer a missing governance fact,
or turn an earlier result into permission for a later mutation.

#### Scenario: Consequential state drifts during inspection
- **WHEN** repeated observation no longer matches the request or the command's earlier snapshot
- **THEN** the command returns `conflict` and no create preview

#### Scenario: A caller-owned fact is explicitly unknown
- **WHEN** the supported request marks an allowed non-Git fact unknown and that fact is required for a safe preview
- **THEN** the command returns `unresolved` without inventing or observing a replacement answer

### Requirement: Repository inspection is read-only and contained

The command SHALL inspect Git through a fixed code-owned operation set and a
contained environment. It SHALL reject repository configuration or topology
that can invoke callbacks, fetch missing objects, consult replacements or
alternates, run maintenance, execute hooks, or otherwise make observation
unsafe or dependent on an external effect.

Every invocation SHALL preserve the worktree, index, refs, configuration,
hooks, objects, and observable external-effect proxies. It SHALL NOT run a
shell command, caller-selected Git operation, Git writer, network request, or
credential prompt.

#### Scenario: Repository configuration can invoke a callback
- **WHEN** inspection finds a hook, include, filter, text conversion, external diff, filesystem monitor, lazy-object source, or similar callback-capable state
- **THEN** the command stops before that callback can run and returns no preview

#### Scenario: A normal contained repository is inspected
- **WHEN** a supported repository is observed for a qualified create request
- **THEN** the invocation leaves every protected repository and external-effect identity unchanged

### Requirement: Output distinguishes observation from caller-supplied facts

The result SHALL label Git observations, caller-supplied unverified facts,
limitations, safe diagnostics, and the command's non-authority boundary. It
SHALL keep diagnostics bounded and SHALL NOT expose credentials, private paths,
unrelated environment details, personal data, or unnecessary model content.

#### Scenario: Git cannot establish a governance fact
- **WHEN** the request includes a supported caller-owned fact such as approval or evidence sufficiency
- **THEN** the result identifies that fact as supplied and unverified rather than as a Git observation

#### Scenario: A precise error would disclose protected information
- **WHEN** a more detailed diagnostic would violate the declared privacy or containment boundary
- **THEN** the command reports a bounded unresolved cause without weakening that boundary
