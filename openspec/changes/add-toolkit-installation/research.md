## Current installation evidence

### OpenSpec runtime

Read-only checks on 2026-08-06 established:

- npm `latest` and the current official release are OpenSpec 1.8.0;
- the package requires Node.js 20.19.0 or newer;
- the package tarball is served from
  `https://registry.npmjs.org/@fission-ai/openspec/-/openspec-1.8.0.tgz`
  with the reviewed npm integrity value recorded by the implementation lock;
- `openspec init` provides the upstream interactive supported-tool selector,
  while `--tools all` or comma-separated tool IDs provide the noninteractive
  replay path;
- the exported pinned `InitCommand` returns selected IDs internally but the CLI
  exposes no stable machine-readable result, so a version-bound adapter must
  wrap the real selection method, capture its exact return in memory, and fail
  closed if the 1.8.0 export or method contract changes;
- OpenSpec defines repository skill and command locations, shared roots, and
  one global-only target. Some tools also require user configuration for
  discovery. OSGK can reuse the full visual selector, but its contained install
  must reject a selected tool unless repository-local discovery and private-
  runtime routing are proved without an unapproved global effect;
- OpenSpec 1.8.0 owns an `.openspec-target` marker and generates the allowlisted
  `openspec-*` skill names defined by its package for selected tools;
- initialization and update contain legacy cleanup and migration behavior, so
  the implementation must run them only in an owned projection and copy exact
  approved bytes itself rather than give either command target-write access;
- generated workflows contain bare `openspec` invocations, while root
  `AGENTS.md` is not a portable interceptor for every tool. OSGK must therefore
  compose recognized generated command tokens to the private launcher, bind
  before/after hashes, and reject any remaining or ambiguous invocation; and
- telemetry and update checks are enabled behavior unless the launcher sets
  the documented environment controls. Package inspection also shows OpenSpec
  may use user-home configuration, so the launcher must redirect its child
  home and configuration paths; and
- a fresh source clone has only tracked runtime metadata. Exact staged output
  therefore depends on a separately approved ignored runtime preparation and
  owned temporary projection before target assessment can remain repository-
  write-free.

Primary sources:

- [OpenSpec installation guide](https://github.com/Fission-AI/OpenSpec/blob/main/docs/installation.md)
- [OpenSpec CLI reference](https://github.com/Fission-AI/OpenSpec/blob/main/docs/cli.md)
- [OpenSpec supported tools and locations](https://github.com/Fission-AI/OpenSpec/blob/main/docs/supported-tools.md)
- [OpenSpec 1.8.0 release](https://github.com/Fission-AI/OpenSpec/releases/tag/v1.8.0)
- [OpenSpec package](https://www.npmjs.com/package/@fission-ai/openspec/v/1.8.0)
- [Codex skill discovery](https://learn.chatgpt.com/docs/build-skills)
- [Codex `AGENTS.md` loading](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

The locally available repository CLI remains OpenSpec 1.6.0 and is the
governing source-worktree validator until implementation changes it. This plan
therefore requires both repository-native validation and a read-only 1.8.0
validation pass, with telemetry and update checks disabled.

Lock URLs, explicit npm configuration, and a scrubbed child environment can
bound configured origins and credential use. They do not, by themselves,
prove every process-level destination after DNS, proxying, or redirects. The
implementation must use available egress observation/enforcement where
present and otherwise narrow evidence to configured, lock-declared, and
actually observed facts.

### Canonical repository identity

The source repository's sanitized canonical identity is
`Domestic0641/openspec-governance-kit`; its configured fetch and push remote is
the corresponding credential-free GitHub HTTPS URL. Assessment must accept
only supported transport forms that reduce to that identity. Raw remotes are
neither plan provenance nor safe durable output.

The same parser must sanitize the private target. Source trust and target
disclosure use different policy: the source is fixed to the canonical kit,
while the target owner confirms that sanitized `Domestic0641/finance` may
enter durable provenance. Literal GitHub `git@` SSH user syntax is supported;
password/userinfo, token, query, fragment, alias, port, local-path, and
multiple-identity ambiguity are rejected before output.

## Qualified real target

The owner selected the private GitHub repository `Domestic0641/finance`. Its
local clone path is execution-private and is not durable plan provenance.

Read-only qualification on 2026-08-06 observed:

- branch `main` at commit
  `45a7cca9c465b22f9cb423b652f9b215d9759edf`;
- local `main` synchronized with `origin/main` and a clean Git status;
- 70 tracked files under three top-level project paths;
- real finance project material and Python tooling rather than a purpose-built
  installation fixture; and
- no `.openspec-kit/`, `.agents/`, `.codex/`, `.roadmap-kit/`, `openspec/`,
  `AGENTS.md`, `CLAUDE.md`, `.github/`, root `package.json`, or root
  `README.md` collision.

Qualification read Git identity/status, tracked path names, and those exact
allowlisted collision paths. It did not read finance records or other product
contents. The commit and clean status must be rechecked before target planning
and again immediately before apply.

Qualification did not prove that target or user Git hooks, signing, filters,
attributes, filesystem monitors, or maintenance callbacks are inert. Target
assessment must inspect only applicable Git metadata/attribute controls,
select a callback-free procedure, and reject a transforming rule before
staging. No product-content read is required for that check.

This target proves installation into a genuine clean project and preservation
of tracked present paths outside the exact operation set. It cannot prove
preservation of pre-existing CI, root instructions, OpenSpec state, product
package metadata, or pre-existing custom skills because those surfaces are
absent.

## Historical classifier evidence

The owner-authorized 2026-07-29 inspection remains evidence for deterministic
recognizers and false-positive guards. It was limited to Git identity/status
and governance-bearing entry points. Product files and repository data were
not read.

### Recognized former adopter

`finance-tracker` exposed Roadmap Kit 0.2.0 manifest and lock data,
managed-file hashes, legacy lifecycle and upgrade skills, standards, roadmap
scripts/templates, root and local instructions, and OpenSpec state. It is a
direct `recognized-legacy` canary and the later upgrade item's separate legacy
acceptance target.

### Runtime-bearing legacy adopters

The inspected `dagster-etl` state combined Roadmap Kit runtime and metadata
with legacy skills, standards, roadmaps, scripts, schemas, CI, and active
OpenSpec work. Its transient `.roadmap-kit/.tmp` fixture content proves that
caches and nested/generated fixtures cannot be classifier evidence.

### Legacy without the old runtime root

The former `openspec-roadmap-kit` source state and
`meeting-recording-coverter` contained exact old instruction language,
lifecycle skills, standards, roadmaps/scripts/templates, and OpenSpec state
without a `.roadmap-kit/` root. They prove legacy recognition cannot depend on
one directory name and must use defined correlated predicates.

### Distinct maintenance state

`openspec-roadmap-kit-maintenance` contained its maintenance marker,
maintenance-specific skills and instructions, and accepted maintenance
capabilities. It proves a `.roadmap-kit/` path is not one undifferentiated
former-adopter class; the installer must refuse it without claiming it is an
upgrade-ready consumer.

### Generic governance false-positive

`meta-agent` contained project-specific instructions, a differently defined
`roadmap-develop` skill, roadmaps, and OpenSpec state. It proves generic
instructions, a shared skill name, `roadmaps/`, or `openspec/` cannot establish
kit ownership by name alone.

## Classifier contract derived from the evidence

Direct high-specificity predicates may establish identity alone:

- a complete valid current install-state schema with matching current managed
  identity;
- exact current managed block and delivered-skill identity relationships;
- an old manifest naming `openspec-roadmap-kit`;
- an old lock or inventory whose managed paths identify the legacy lifecycle;
  or
- the distinct old maintenance marker.

Generic surfaces require one defined correlation rule spanning at least two
distinct predicate categories. The data contract supplies exact normalized
values or hashes, path allowlists, and reason codes. Implementation logic may
not invent a “sufficient” threshold outside that file.

The classifier excludes `.git/`, dependencies, caches,
`.roadmap-kit/.tmp/`, nested fixtures, generated evidence, ignored transient
content, and product data. Every unknown or conflicting combination fails to
`ambiguous`; partial recognized identity fails to `damaged-or-partial`.

Only a clean target with no blocking match or collision can be
`clean-install`. The selected finance commit is the real clean observation;
historical repositories remain read-only canaries and cannot substitute for
the installed lifecycle proof.

## Plan identity and provenance constraints

The prior plan used “canonical SHA-256” without defining its bytes and proposed
committing raw repository and target identity. The corrected contract uses RFC
8785 canonical JSON for two unhashed payloads and adds their identities only in
a later envelope. The execution identity binds the normalized local target root
but is never committed. The independently allowlisted public payload excludes
local roots, raw remotes, credentials, temporary paths, command output, digest
fields, and other private execution data. NFC/path/case ambiguity is rejected
rather than left to platform behavior.

Installed provenance names only canonical repository identities and commits,
`publicPlanId`, reviewed runtime and registry origins, payload roots, skill
sets, normalized selected OpenSpec tool IDs, deduplicated repository skill
roots, managed-block identity, upstream initialization result, validation, and
timestamp. This is sufficient for later upgrade assessment and additive tool
configuration without turning provenance into an ownership database.

## Future upgrade inspection boundary

The historical repositories show why filename fingerprints cannot authorize a
migration. Wrapper skills, agent instructions, OpenSpec state, scripts,
documentation, CI, package commands, and legacy runtime material can reference
or modify one another outside any fixed path allowlist. The future upgrade must
therefore inventory path/type/size/status metadata for the full repository
without opening contents, present the proposed search and inspection boundary,
and obtain explicit read approval. Only then may it search regular text for
relevant relationships, inspect every plausible affected or candidate surface,
and follow references that expand that set. Binary, generated, dependency,
cache, data, tracked, untracked, and relevant ignored surfaces remain visible
in the inventory rather than disappearing from the assessment.

Agent judgment then proposes a per-path preserve, proven-kit replacement,
merge, migration/rename, leave, or owner-decision disposition. A path name,
old marker, or textual match is evidence, not ownership. Ordinary product or
sensitive data contents are opened only when the approved read scope makes
that inspection necessary.
The complete affected set, proposed writes, preservation claims, uncertainty,
and unresolved decisions require owner approval before upgrade mutation.

## Remaining implementation-time checks

- Reconfirm OpenSpec 1.8.0 and its package integrity are still current primary
  evidence before creating the lock. A changed current release requires Change
  Update, not an implementation-time silent version swap.
- Run staged upstream initialization and record every generated path before
  target approval. Capture exact interactive IDs through the version-bound
  adapter, bind `core`/`both`, reject global-only or unproved discovery targets,
  replay noninteractively only in a projection, compose every recognized bare
  CLI token to the private launcher, project `osgk-*` skills, deduplicate shared
  roots, and reject unexpected cleanup, selection, composition, custom-skill,
  or target drift.
- From the valid installed finance state, exercise one additive selector rerun
  from the exact trusted installed source and a clean target, adds a collision-
  free repository-local agent destination, and preserves prior integrations
  and pinned versions.
- From a fresh-clone simulation, prove the preliminary preparation stop occurs
  before npm/network/write, then prove the exact approved ignored and temporary
  effects. Record configured and observed network boundaries separately.
- Recheck the exact finance commit, tree, clean status, allowlisted collision
  paths, sanitized durable identity, and Git controls applicable to planned
  paths. Any drift, credential-bearing identity, callback, or transforming
  attribute creates a stop or new plan identity.
- Do not begin the genuine finance lifecycle until the owner independently
  selects an outcome and the installed Initiate and Execute gates qualify its
  planning and implementation authority.
- Keep all historical canary reads within their previously authorized
  governance-only scope; unavailable canaries become recorded limitations, not
  passing evidence.
