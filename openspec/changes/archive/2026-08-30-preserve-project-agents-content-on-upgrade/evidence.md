# Delivery Evidence

## Automated Evidence 1: Project-owned edits no longer invalidate recognized-current upgrade

**Result: passed.** `node --test tests/toolkit-sync.test.mjs` passed 11/11.
The v1 and v2 fixtures commit project-owned content before and after the marked
block, retain noncanonical whitespace and an end marker at EOF without a final
newline, complete assessment and approved apply, verify the resulting
checkpoint, and repeat as `already-current`. Prefix and suffix comparisons are
byte-exact. A target commit made after assessment causes `plan-drift` before
writes, proving that project ownership does not weaken replay binding.

## Automated Evidence 2: Managed and ambiguous states remain fail-closed

**Result: passed.** The focused sync suite rejects changed block bytes;
missing, duplicate, reversed, and malformed markers; v1 authoritative-evidence
loss; another managed-file change; dirty targets; generated integration drift;
and assessment-to-apply `AGENTS.md` changes. The structural marker cases report
`managed-block-ambiguous`, changed canonical content reports
`managed-block-drift`, other managed content reports `managed-surface-drift`,
and replay changes report `plan-drift`. No refusal case creates a successful
checkpoint.

## Automated Evidence 3: Existing setup and release behavior remains coherent

**Result: passed.** The following final commands passed:

- `node --test tests/osgk-bootstrap.test.mjs`: 11/11, including the ordinary
  repository-root upgrade, one exact approval, one checkpoint, unchanged
  remote configuration, and approval-free repeat.
- `node --test tests/toolkit-documentation.test.mjs`: 4/4.
- `./osgk-test`: 150/150 fast tests in 18.5 seconds.
- `./osgk-test --integration`: 41/41 integration tests in 115.2 seconds.
- `openspec validate preserve-project-agents-content-on-upgrade --strict
  --json`: one selected change passed with no issues under OpenSpec 1.8.0.
- `git diff --check`: passed.

`openspec show preserve-project-agents-content-on-upgrade --json
--deltas-only` reported one `MODIFIED` requirement with seven scenarios.
Direct comparison with the accepted `toolkit-upgrade` requirement confirmed
that all four accepted scenarios remain and the delta adds only the three
reviewed project-content, managed-block, and other-managed-surface cases.

## Automated Evidence 4: The real blocked workflow succeeds safely

**Result: passed within the reviewed local conditions.** A disposable local
clone used Dagster ETL checkpoint
`6474bdf252fc08c1f1f2e9ed5d2e6d5d604b3133`. Its committed installed state is
v2 and records canonical Toolkit source commit
`8d08d86de1621c889a338c041158efc67a01a239`, the exact `v1.2.0` tag. The
recognized predecessor checkpoint was `528579bd66d5c4795ddf9046511cc6a34c8fd81e`.

The corrected repository-root command classified the clone as `upgrade`,
disclosed the exact plan, accepted one typed `approve`, and created verified
checkpoint `68ec518cb533677fa503af1f2eda92c11d6bb2a1` directly on parent `6474bdf`.
The clone was clean afterward. The 2,249-byte project-owned prefix retained
SHA-256 `9fc26c4cab7ff40011cbd7576d573439c7bcdf600094638369749091bd4e90b3`;
the one-byte suffix retained SHA-256
`01ba4719c80b6fe911b091a7c05124b64eeece964e09c058ef8f9805daca546b`.

A repeat invocation returned `already-current`, displayed no approval prompt,
and left refs, `HEAD`, and worktree identity unchanged. The original Dagster
checkout was not used as the mutation target. Its three pre-existing modified
paths retained status hash
`f6a9c53a7eacad53270c5363df9dad9956e290a445414226b3802f064a22cef8`,
and its local remote configuration retained hash
`a7158a5e5d95abd0a66062763a5d8ea28992160fb28ef994fb6551f8453f0c99`.
No fetch, push, publication, or remote contact occurred.

The disposable source commit contained the corrected sync engine on top of the
current local canonical history. This proves the implementation against the
observed repository shape; it does not claim a published release or authorize
an upgrade of the original checkout.

## Documentation writing evaluation

**Result: passed in context; independent reading not dispatched.** The revised
audience is a maintainer or operator deciding what an upgrade owns. Reading
the two passages in their actual setup flow yields one consistent answer: the
complete file identifies the historical checkpoint, only the marked block
remains managed afterward, surrounding bytes are preserved, and post-approval
changes stop replay. The short guide provides the action boundary and the
detailed guide owns the complete explanation. No link, authority, safety,
recovery, or routing ambiguity remained after the in-context reread. The
conditional Fresh Reader trigger did not apply because this is a narrow
restatement of already reviewed ownership and replay meaning, not a new route
or materially ambiguous instruction.

## Human Acceptance 1: Owner confirms the corrected ownership boundary

**Result: passed.** After independent Change Review and bounded correction, the
owner directed: “Commit and release the current kit.” This explicitly accepts
the reviewed delivery for completion and release: upgrade owns only the marked
block, preserves project instructions, and retains the other provenance and
drift protections. Acceptance applies to reviewed checkpoint `cc9b065` and does
not waive completion or release validation.

## Change Review Stage 1 at `bd11064`

**Result: correction required.** One owner-selected isolated reviewer inspected
the complete first delivery using `gpt-5.6-sol` with medium reasoning. Actual
runtime identity was unavailable. Review Finding 1 identified an extra-end-
marker shape accepted by the boundary helper. Review Finding 2 identified that
the recorded end-marker-at-EOF obligation lacked an exact fixture. Stage 2
accepted both as bounded implementation-only corrections under the original
execution authority. The full dispositions and return packet are in
`findings.md`; Human Acceptance remains pending.

### Bounded correction result

**Result: passed.** Change Execute tightened the shared boundary
routine to require exactly one occurrence of each marker in begin-before-end
order. Focused coverage now includes the previously accepted stray-end-prefix
shape and explicit v1 and v2 upgrades whose end marker is the final byte of the
file. `node --test tests/toolkit-sync.test.mjs` passed 11/11, strict selected-
change validation passed, and `git diff --check` passed. The prior fast,
integration, bootstrap, documentation, and disposable Dagster observations
remain reliable because the correction narrows malformed-marker acceptance and
adds missing fixture coverage without changing their inputs or claims.

## Limitations and overlap

The real-project check observed one local Dagster checkpoint and one local
runtime; synthetic fixtures remain the deterministic contract for v1/v2 and
malformed variants. During final validation, separate uncommitted edits appeared
only under
`openspec/changes/shadow-qualify-plan-review-preflight-report/`. They do not
touch this change's implementation, tests, documentation, accepted requirement,
or evidence claims and are excluded from this delivery checkpoint.

## Completion and archive

**Result: passed.** Exact-version preflight confirmed OpenSpec `1.8.0` and a
healthy CLI. All 16 tasks were complete, strict selected-change validation
passed, and the accepted delta modified only `toolkit-upgrade` without removing
or renaming capabilities. On 2026-08-30, the owner acceptance above authorized
completion. The one permitted archive command completed successfully as
`2026-08-30-preserve-project-agents-content-on-upgrade`, merged the seven
delta scenarios into the canonical specification, and reported
`specsUpdated: true`. Fresh strict validation of all specifications and active
changes passed after the archive; unrelated shadow-change edits remained
excluded.
