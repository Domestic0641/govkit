## Context

The accepted installer already provides one incoming-source Toolkit Sync
helper, allowlisted classification, canonical private/public plans, exact
OpenSpec admission, generated integration, contained Git, installed state, and
real Finance proof. Its apply route accepts only `clean-install`; every current,
older, partial, damaged, or varied kit state stops for an unavailable upgrade.

This change keeps one source-driven engine and adds a staged assessment that
can understand target-specific Governance Kit, wrapper-skill, OpenSpec, and
roadmap variations. It must promise a complete migration plan or explicit
`no-safe-plan`, not successful migration of every unknown state. It also fixes
the shared setup path: local targets need no hosted remote, direct mutation of
the exact clean current branch is normal, linked worktrees are optional, and
the three supported owner pathways need exact commands.

No real target access is authorized during planning. The complete unexecuted
`strengthen-project-exploration` plan overlaps workflow inventory and must
requalify after this change executes first.

## Goals / Non-Goals

**Goals:**

- Extend the existing helper and authority-owning Toolkit Sync skill.
- Separate metadata inventory, content inspection, write-plan approval, and
  apply authority.
- Account structurally for every non-Git entry and approved search result while
  making semantic uncertainty explicit to reviewer and owner.
- Produce exact candidate evidence and plan-or-no-safe-plan outcomes.
- Protect private inspection/execution packets throughout their lifecycle.
- Support safe GitHub-identified and local-only targets without remote edits.
- Use direct clean-current-branch mutation normally and optional worktree
  isolation only when separately selected and approved.
- Provide exact, fail-closed commands and separate shell, helper, fresh-reader,
  and Human Acceptance evidence.

**Non-Goals:**

- Hosted repository creation, remote mutation, templates, release selection,
  a generic merge engine, or a fixed legacy compatibility matrix.
- Guaranteed migration of every unknown, damaged, or locally varied state.
- Unapproved target reads/writes, global package mutation, product authority,
  destructive recovery, push, or publication.

## Decisions

### Extend Toolkit Sync through explicit operation modes

Keep `.openspec-kit/bin/toolkit-sync.mjs` as the deterministic engine and
`.agents/skills/osgk-toolkit-sync/SKILL.md` as the authority boundary. Use
`install-assess`, `install-apply`, `upgrade-inventory`, `upgrade-plan`, and
`upgrade-apply`. The skill obtains approvals and performs only approved search
and reads; the helper inventories metadata, validates manifests and structural
closure, constructs plans, replays writes, and proves mechanical preservation.
Old ambiguous command forms are removed, not silently reinterpreted.

### Keep source trust hosted and make target identity a tagged union

The source remains the exact canonical GitHub repository. Target public
identity is `{kind:"github", identity:"owner/repository"}` or
`{kind:"local-only"}`. Private execution also binds root, common Git directory,
commit/tree, current checkout/branch, status, remote snapshot, and topology.
Remote changes invalidate assessment; Toolkit Sync never edits remotes.

### Make direct current-branch mutation normal and worktree isolation optional

Assessment records either:

- `direct-current-branch`: exact clean checkout, private current ref, baseline,
  planned staging/checkpoint, and non-destructive failure ledger; or
- `linked-worktree`: separately approved absent path/private ref, common Git
  directory, original checkout plus every existing checkout/worktree,
  registrations/refs, and sole proposed topology effects.

Direct apply replays the baseline, mutates and stages only exact paths, commits
only the approved result, and never auto-resets or cleans on failure. Optional
worktree apply preserves every existing checkout. Finance's retained install
worktree is evidence to inventory, not a generic default; execution will choose
its actual topology only after fresh qualification and approval.

### Use five privacy, review, and authority gates

1. `upgrade-inventory` reads callback-neutral Git facts and metadata for every
   non-Git entry. An excluded subtree may collapse to an explicit root only
   with reason; uncertain relevance blocks apply.
2. The owner approves exact traversal/no-follow, search, case/locale,
   encoding/binary, exclusion, candidate-content, output, and stop semantics.
3. `upgrade-plan` binds a complete search-result index and exactly one
   candidate, collapsed-root, or explicit exclusion record for every inventory
   entry, then emits a provisional plan or `no-safe-plan` without writes.
4. After disclosure and exact owner approval of its agent/tool identity and
   private read scope, a separate fresh selected-agent session runs named
   `migration-plan-review/v1` read-only over the complete private packet. It
   records packet identity, reviewer/tool identity, `reviewed`,
   `reviewed-with-limitations`, or `not-safe`, findings, limitations, and UTC
   completion. The helper binds that result into the execution identity; stale,
   absent, unsafe, or unresolved review cannot become apply-ready.
5. The owner approves every disposition, byte/effect, topology, validation,
   checkpoint, failure, and recovery fact before `upgrade-apply`.

Narrow or withheld inspection yields visible uncertainty and cannot become an
apply-ready plan.

### Separate structural closure from reviewed semantic adequacy

A candidate is a file or rule appearing kit-created, kit-managed,
OpenSpec-generated, copied from an earlier wrapper, or conflicting with
incoming behavior. Each candidate records observed evidence, likely owner,
affected behavior, uncertainty, and proposed disposition. The helper proves
exhaustive inventory/search indexes, required candidate-or-exclusion records,
and exactly one complete disposition. Independent review and the owner decide
whether relevance explanations and limitations are semantically adequate.
Uncertainty stays `unresolved` and produces `no-safe-plan` when unsafe. Total
accounting covers every inventory entry, so semantic exclusion is an explicit
reviewed record rather than a hidden filter.

Only the accepted managed `AGENTS.md` block has built-in composition. Other
merges use exact approved result bytes or remain unresolved.

### Give private packets an owned lifecycle

Use one protocol: the skill sends versioned length-bounded UTF-8 JSON through
stdin. With `umask 077`, it atomically creates an identity-bound `0700` root and
exclusive no-follow `0600` result file, opens the file, and passes only its
descriptor. The helper schema-validates input, writes the versioned response to
that descriptor, flushes/closes, emits a redacted allowlisted status envelope
on stdout, and uses stable redacted stderr codes. The skill owns the root,
descriptor lifecycle, predeclared retain/cleanup choice, signal/partial-write
handling, and no-follow identity/type/owner checks. Partial or failed responses
are never consumed. Retained locations are disclosed only through the private
owner-facing channel. Private roots, refs, contents, hashes, bytes, and plans
never enter argv, public output/evidence, terminal errors, logs, source, or
target. Tests exercise every normal and failure transition.

### Version only the compatibility states this change consumes

| Observed input | Allowed handling |
| --- | --- |
| Valid installed state v1 | Use as truthful predecessor; assess upgrade; emit v2 on success. |
| Valid unapplied installation plan v1 | Replay only under v1 rules, or discard through fresh assessment before v2; never reinterpret silently. |
| Malformed v1 state/plan | Classify damaged; omit fabricated predecessor identity; require assessment. |
| Valid v2 plan/state | Validate and replay under v2 rules. |
| Unsupported future version | Fail closed without writes. |

Every failure retains its versioned ledger and requires exact reassessment or
recovery. This is a narrow schema transition, not a legacy-version matrix.

### Keep public evidence portable

Execution and public payloads retain distinct canonical identities. Public
plans exclude roots, raw remotes, private observations, content hashes,
temporary paths, exact bytes, and arbitrary branch/ref names. They expose only
safe identity and topology markers unless the owner explicitly authorizes a
particular ref disclosure. Tests include sensitive-looking ref names.

### Reuse accepted payload, runtime, generation, and Git containment

Upgrade reuses distribution-manifest payload derivation, canonical managed
block composition, exact incoming runtime preflight, isolated supported
OpenSpec update, upstream-generated workflow preservation, dynamic canonical
`osgk-*` projection, callback-neutral Git, exact index/diff proof, and
installed-state-last. Installed success becomes valid only after the governing
skill verifies that the exact state blob is in the approved checkpoint at
target `HEAD`; every later consumer rechecks that invariant. Checkpoint failure
leaves an invalid dirty state plus exact ledger, never fabricated success.
Partial failure offers only retain-and-inspect or later approved recovery.

### Make quickstart commands exact, safe, and honestly tested

Add `.openspec-kit/docs/getting-started.md` for three command-first pathways
and `.openspec-kit/docs/toolkit-upgrade.md` for complete staged assessment,
candidate, approval, apply, failure, and recovery detail. The new-project shell
block uses an absent target and command-scoped identity, for example:

```sh
test ! -e "$TARGET_ROOT"
mkdir -- "$TARGET_ROOT"
git -C "$TARGET_ROOT" init --initial-branch=main
printf '%s\n' '# My project' >"$TARGET_ROOT/README.md"
git -C "$TARGET_ROOT" add -- README.md
git -C "$TARGET_ROOT" -c user.name='Project Owner' \
  -c user.email='owner@example.invalid' commit -m 'Initial commit'
```

It never runs `git remote add`. Runnable shell setup blocks are extracted and
executed directly. Disposable helper integrations separately prove assessment
and approved apply. Fresh-reader and Human Acceptance evidence cover prompts,
approval gates, expected results, and usability so automation does not pretend
to exercise an interactive authority decision.

### Sequence source and four real-use cases without hidden authority

Execution completes source implementation and disposable evidence, then
creates an immutable source-ready checkpoint. Only afterward may it request
separate authority to create/install a genuine local repository, access and
upgrade Finance, or inspect `finance-tracker` and `dagster-etl`. Each varied
target receives its own inventory, inspection request, candidate records, and
safe plan or `no-safe-plan`; apply occurs only for an exact safe plan. One later
governed action per successfully upgraded target requires separate product
authority. Public source evidence links results without private paths/content.

## Documentation Plan

### Publish the command-first entry point

- **Scope:** local creation/install, existing clean install, and upgrade.
- **Audience:** project owners starting or refreshing the kit.
- **Location/action:** ADD `.openspec-kit/docs/getting-started.md`.
- **Links:** `README.md`, `.openspec-kit/README.md`, `docs/README.md`,
  `.openspec-kit/docs/toolkit-installation.md`, and the upgrade guide.
- **Proof:** extracted shell blocks, helper integrations, fresh-reader packet,
  and Human Acceptance observation.

### Publish the complete upgrade guide

- **Scope:** inventory, inspection semantics, candidate records, plan versus
  no-safe-plan, private packets, topology, approval, replay, failure/recovery,
  and compatibility limits.
- **Audience:** owners and agents assessing varied existing repositories.
- **Location/action:** ADD `.openspec-kit/docs/toolkit-upgrade.md`.
- **Links:** quickstart, kit README, installation guide, and docs index.
- **Proof:** link/command checks plus isolated fresh-reader review of both
  guides and their entry passages.

### Correct installation guidance and source routing

- **Scope:** local-only identity, direct default, optional worktree, remote
  non-requirement, privacy, and source/target separation.
- **Locations/action:** MODIFY `.openspec-kit/docs/toolkit-installation.md`,
  `.openspec-kit/README.md`, `README.md`, and `docs/README.md`.
- **Proof:** link checks, exact-command tests, and fresh-reader review.

Generated OpenSpec integration documentation and project product documentation
remain unchanged unless implementation discovers a separately qualified need.

## Risks / Trade-offs

- **Semantic relevance cannot be mechanically complete.** Structural closure,
  independent review, limitations, and `no-safe-plan` prevent false certainty.
- **Direct mutation has broader immediate effects than isolation.** Clean
  baselines, replay, scoped staging, checkpoint proof, retained ledgers, and no
  destructive recovery constrain it; owners may select worktree isolation.
- **Broad metadata and approved search can expose structure/content.** Staged
  approval, exact semantics, private packet lifecycle, and redaction constrain
  disclosure.
- **Schema v2 can strand older artifacts.** The explicit five-row handling
  table and fail-closed future versions make each route reviewable.
- **Real repositories may yield no safe plan.** That is a valid demonstrated
  outcome, not a failed compatibility promise.

## Migration Plan

1. Requalify accepted installer/runtime/distribution contracts and overlap.
2. Implement local-only identity, v2 compatibility, public privacy, and direct
   or optional-worktree topology in the shared helper.
3. Implement exhaustive inventory, approved inspection indexes, candidate
   closure, dispositions, private packets, plan/no-safe-plan, replay, apply,
   installed-state-last, failure, and recovery.
4. Publish/test quickstart, installation correction, and exact upgrade guide.
5. Complete disposable source proof and freeze an immutable source checkpoint.
6. Under separate authority, run the genuine local install, Finance upgrade,
   and target-specific `finance-tracker` and `dagster-etl` assessments/applies.
7. Link public evidence, run review, and request Human Acceptance. Rollback or
   retry of a real target always requires new exact authority.
