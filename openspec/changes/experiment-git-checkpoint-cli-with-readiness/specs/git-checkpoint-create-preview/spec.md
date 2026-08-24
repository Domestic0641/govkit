## Purpose

Provide a small read-only preview of an already-qualified exact-path Git
checkpoint creation without granting authority or changing repository state.

## ADDED Requirements

### Requirement: The preview accepts only an already-qualified create request

The command SHALL accept one JSON object with version
`git-checkpoint-create-preview.request.v1`, action `create`, and no unknown
keys. Its required fields SHALL be: string `version`; string `action`; nonempty
string `repository`; object `expectedHead` as either `{kind:"commit",oid}` with
a 40- or 64-character lowercase hexadecimal OID or `{kind:"unborn"}`; string-or-
null `expectedRef`; lifecycle-prefixed string `message`; nonempty unique-string
array `ownedPaths`; unique-string array `evidenceDependencies`; object
`validation` as `{state:"passed",summary:string}`; and object `callerFacts`
whose values are `known` or `unknown`.
Every object, including each nested object, SHALL reject unknown keys. The
message SHALL begin with exactly one of `roadmap: `, `initiate: `, `update: `,
`execute: `, `review: `, or `complete: ` and SHALL have a nonempty subject.

The UTF-8 request SHALL be no larger than 65,536 bytes. Each string SHALL be no
larger than 4,096 UTF-8 bytes; the request SHALL contain at most 256 paths, 128
dependencies, and 128 caller facts. The command SHALL reject a wrong version,
wrong field type, unknown key, non-closed value, or exceeded limit before
favorable Git observation.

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

#### Scenario: The wire contract is not exact
- **WHEN** a request has an unknown key, wrong type, unsupported version or value, or exceeds a byte or count limit
- **THEN** the command returns `failure` with an `input` diagnostic and performs no favorable Git observation

### Requirement: The preview preserves exact paths and staged state

The command SHALL encode each supplied owned-path JSON string as its exact UTF-8
byte sequence. It SHALL reject NUL, invalid Unicode scalar data, absolute paths,
empty components, `.` or `..` components, and any path that cannot exactly
match Git's NUL-delimited path bytes. It SHALL perform no Unicode, separator,
case, or path normalization.

The command SHALL compare supplied and staged paths by byte-exact set equality,
not staging order. It SHALL reject duplicate supplied paths and expose every
unrelated, missing, substituted, normalized, or additional staged path. The
result SHALL preserve the caller's exact supplied order.

Only an exact match under the expected repository snapshot MAY produce a
preview. The preview SHALL repeat the exact paths and describe the intended
create effect and prohibited effects.

#### Scenario: Supplied and staged paths match exactly
- **WHEN** the supported request and complete staged state contain the same byte-exact owned-path set under the expected snapshot
- **THEN** the result preserves those strings and may describe the intended create checkpoint

#### Scenario: Another staged path exists
- **WHEN** the repository contains a staged path that is not in the supplied owned-path list
- **THEN** the command returns a conflict naming the bounded mismatch and exposes no create preview

#### Scenario: Caller order differs from Git enumeration
- **WHEN** the supplied and staged byte-exact sets are equal but Git enumerates them in a different order
- **THEN** ordering alone is not a conflict and the result repeats the caller's original order

#### Scenario: A path would require normalization
- **WHEN** a supplied path contains NUL, an invalid scalar, a prohibited component, or bytes that do not exactly match Git output
- **THEN** the command returns `failure` without normalizing or substituting the path

### Requirement: Every invocation returns one snapshot-bound result

The command SHALL return exactly one of `preview`, `conflict`, `unresolved`, or
`failure`. A `preview` SHALL identify the observed snapshot and every fact that
invalidates it. `Conflict` SHALL report an observed contradiction or drift.
`Unresolved` SHALL report an allowed caller-owned fact that remains unknown.
`Failure` SHALL report malformed input, unsupported state, unavailable required
identity, unsafe observation, or command failure.

The snapshot SHALL be a canonical digest over two matching observation rounds:
HEAD OID or unborn identity, symbolic ref or detached identity, index-file
identity, byte-exact staged path set and raw staged-diff identity, and relevant
porcelain-v2 status. Unsafe configuration or topology SHALL take precedence as
`failure`; request mismatch or observation drift SHALL be `conflict`; a
required unknown caller fact SHALL be `unresolved`; only the remaining exact
state MAY be `preview`.

The command SHALL repeat consequential observations before returning a preview.
It SHALL NOT silently repair the repository, infer a missing governance fact,
or turn an earlier result into permission for a later mutation.
Any repository change after the final observation SHALL invalidate the preview;
the command SHALL state that limitation and SHALL NOT claim to close the race
between preview and a later mutation.

#### Scenario: Consequential state drifts during inspection
- **WHEN** repeated observation no longer matches the request or the command's earlier snapshot
- **THEN** the command returns `conflict` and no create preview

#### Scenario: A caller-owned fact is explicitly unknown
- **WHEN** the supported request marks an allowed non-Git fact unknown and that fact is required for a safe preview
- **THEN** the command returns `unresolved` without inventing or observing a replacement answer

#### Scenario: State changes after preview
- **WHEN** the repository changes after the final repeated observation
- **THEN** the earlier preview is no longer valid and grants no permission or atomicity to a later mutation

### Requirement: Repository inspection is read-only and contained

Before invoking Git, the command SHALL directly resolve repository metadata and
parse local configuration bytes. It SHALL reject includes, conditional
includes, callback-capable keys, promisor or lazy retrieval, alternates,
replacements, grafts, shallow history, submodules, linked-worktree ambiguity,
and unsupported extensions.

After that check, the complete code-owned Git operation set SHALL be
`symbolic-ref -q HEAD`, `rev-parse --verify HEAD`, `ls-files --stage -z`,
`diff --cached --raw -z --no-ext-diff --no-textconv`, and
`status --porcelain=v2 -z --untracked-files=no`, with literal pathspec handling
where applicable. The contained child environment SHALL fix locale and config
homes; disable system config, system attributes, optional locks, prompts, and
replacement objects; require literal pathspecs; and clear inherited Git
repository, object, SSH, and askpass controls.

The command SHALL reject repository configuration or topology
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

#### Scenario: Local configuration has not been safely checked
- **WHEN** the command cannot directly parse and qualify the local configuration before a later Git operation
- **THEN** it returns `failure` and invokes no later Git operation

### Requirement: Output distinguishes observation from caller-supplied facts

The result SHALL use version `git-checkpoint-create-preview.result.v1`, contain
no unknown fields, and be no larger than 131,072 UTF-8 bytes. Its exact fields
SHALL be: string `version`; closed `result`; array-of-string `requestPaths` in
caller order; `snapshot`, either null or an object of string `head`, `ref`,
`index`, `stagedSet`, `stagedDiff`, and `status` identities; `observations` as
an array of string-name/string-value objects; `callerFacts` as the request's
closed value object; array-of-string `limitations`; object-array `diagnostics`;
and string `authority` with exact value `none`.
`requestPaths` and `observations` SHALL each have at most 256 entries,
`callerFacts` at most 128 entries, and `limitations` at most 32 entries. Result
strings SHALL be at most 4,096 UTF-8 bytes. Diagnostics SHALL contain at most
eight entries whose messages are at most 256 UTF-8 bytes and
use only `input`, `unsupported`, `unsafe-config`, `unsafe-topology`,
`snapshot-drift`, `path-mismatch`, `unknown-fact`, or `git-failure`.

Exit status 0 SHALL map only to `preview`, 10 to `conflict`, 11 to `unresolved`,
and 12 to `failure`. Standard output SHALL contain exactly the result object.
Standard error SHALL be empty except for a launcher failure of at most 256
UTF-8 bytes when JSON cannot be emitted. The command SHALL NOT expose
credentials, private paths, unrelated environment details, personal data, or
unnecessary model content.

#### Scenario: Git cannot establish a governance fact
- **WHEN** the request includes a supported caller-owned fact such as approval or evidence sufficiency
- **THEN** the result identifies that fact as supplied and unverified rather than as a Git observation

#### Scenario: A precise error would disclose protected information
- **WHEN** a more detailed diagnostic would violate the declared privacy or containment boundary
- **THEN** the command reports a bounded unresolved cause without weakening that boundary

#### Scenario: A result is emitted
- **WHEN** the command reaches any defined terminal class
- **THEN** its result version, fields, diagnostic bounds, stdout behavior, and exit status match the frozen contract
