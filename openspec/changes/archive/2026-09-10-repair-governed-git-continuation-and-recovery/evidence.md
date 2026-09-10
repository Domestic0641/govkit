# Execution evidence

## Automated Evidence 1: Publication and continuation preserve identity without avoidable pushes

`tests/governed-git-lineage.test.mjs` creates disposable repositories and proves
first publication of an exact same-named ref without upstream tracking,
divergence refusal, local reliance without a remote update, and successive
coherent correction and acceptance batches that preserve every predecessor.
It does not prove the behavior of a real hosting provider or authorize a push.

## Automated Evidence 2: Archive and completion leave a coherent durable result

The focused lineage fixture proves a no-fast-forward merge's parent order and
that message finalization preserves its tree and parents. Static workflow checks
cover retiring-path dependency and incoming-link inspection plus recovery-tip
reconciliation. These checks do not execute an archive against this active
change or claim that a future completion run has succeeded.

## Automated Evidence 3: Reconciliation and composition claims match their proof

The composition fixture creates two distinct observable tips, verifies both
contents in a detached composition worktree, verifies both canonical refs remain
fixed, and separately retains dirty cleanup refusal. The duplicate-name check
identifies the four reviewed temporary duplicates in the pre-archive delta;
Completion alone owns their post-synchronization removal and final 14-title
inventory check after delivery proves the result derived from the actual source.

## Automated Evidence 4: First-plan defects stop before reviewer dispatch and recover internally

`tests/first-plan-readiness.test.mjs` exercises missing, duplicate, misplaced,
unreadable, shorthand-label, composite-task, and owner-acceptance-in-the-
delivery-ledger observations. It distinguishes preparing an acceptance packet
during execution from requesting or recording acceptance, and proves the
documented ordering of presiding reconciliation before rigor and dispatch. The
first focused inventory case correctly exposed the stale 12-title declaration
and its two omitted titles, but its multiline end anchor removed only each
duplicate heading and `WHEN` line. The passing title and paragraph assertions
therefore did not prove complete-block normalization. Review Finding 4
supersedes that proof claim. The corrected fixture identifies complete scenario
blocks through their `WHEN` and `THEN` clauses, removes the second block by its
exact position, verifies exactly one complete first occurrence remains for each
reviewed title, compares all non-scenario requirement text byte for byte, and
rejects wording unique to a removed later block. It confirms the 14-title
inventory and the two omissions within this exact delta fixture.

## Rewrite reconciliation

The revised Operations standard, planning standard, four lifecycle consumers,
and governed-Git guide were rewritten for maintainers and owners. Practical
publication and recovery consequences lead the owner guide; exact refs,
checkpoint letters, and Git predicates remain where they are required for safe
operations. No protected meaning, authority, exception, or stop was changed by
the editorial pass.

## Validation

Initial reviewed delivery checkpoint:
`3e329b6180697e99daf3312c2d0cb0ee0b125442`. The bounded correction checkpoint
is `c1602a05ec3ec695e6ff902731bf20fb7ef60ce3`.

The focused command was:

`node --test tests/first-plan-readiness.test.mjs tests/plan-obligation-contracts.test.mjs tests/governed-git-lineage.test.mjs`

It ran 23 tests and all 23 passed. The lineage fixture observed exact-ref first
publication and divergence refusal, local reliance without publication,
successive immutable correction batches, fixed-ref composition, dirty cleanup
refusal, and merge-message amendment with unchanged tree and parents. The
readiness fixtures observed rejection of misplaced sections, composite tasks,
and acceptance collection in the delivery ledger while allowing acceptance-
packet preparation.

OpenSpec admission reported `@fission-ai/openspec@1.8.0`. The validation
commands were:

`node .openspec-kit/bin/openspec-preflight.mjs --change repair-governed-git-continuation-and-recovery`

`openspec validate repair-governed-git-continuation-and-recovery --strict`

`git diff --check`

All three passed. The complete repository command was:

`node --test tests/*.test.mjs`

The first run executed 217 tests: 216 passed and one failed because the linked
worktree did not expose the repository's installed `node_modules` to
`tests/pi-isolated-review.test.mjs`. The suite was rerun with an exact temporary
worktree symlink to `/home/ubuntu/Dev/openspec-governance-kit/node_modules`,
removed automatically after the command. That run executed 235 tests: all 235
passed. The difference in discovered test count comes from the Pi module loading
successfully in the second run; no dependency or repository file was changed by
the environment preparation.

The approved exact-inventory correction reran the focused command after adding
the derived-result case. It executed 24 tests and all 24 passed. OpenSpec 1.8.0
preflight, strict validation, and `git diff --check` also passed. The complete
repository suite then ran with the same temporary worktree `node_modules`
symlink and removed it automatically; all 236 tests passed. The additional test
was the first inventory case described under Automated Evidence 4; Review
Finding 4 supersedes its complete-block proof claim.

The Item 5C scope and proof correction ran 31 affected tests covering the
repaired specification-result fixture, governed Git behavior, planning
obligations, documentation links, and planning-artifact readability; all 31
passed. OpenSpec 1.8.0 preflight, strict validation, and `git diff --check`
passed. The complete repository suite ran with the same temporary worktree
`node_modules` symlink, removed it automatically, and passed all 236 tests. The
fixture now removes each later complete scenario block by its exact position,
retains each complete first block, preserves all non-scenario requirement text,
and rejects wording unique to a removed later block.

## Human Acceptance 1: Routine continuation is understandable and needs no artificial approval

Presented in Change Review. On 2026-09-10, the owner responded “HA pass and
complete,” explicitly accepting the four prompts below as clear and acceptable.
This acceptance covers understandability only; it does not grant publication,
integration, cleanup, or other Completion effects beyond the separately
requested completion route.

1. **Publication:** The fixture kept a local checkpoint unpublished until a
   remote consumer was named and refused a destination when the remote mapping
   was ambiguous. Prompt: “Does this make the choice clear: keep this work on
   this machine for now, or publish this exact branch because another machine,
   pull request, or downstream consumer needs it?” Expected observation: the
   owner can identify when publication is needed and that ambiguity stops the
   operation. Safe alternatives: keep the checkpoint local or explicitly name
   and qualify the remote destination; no push is inferred.
2. **Correction:** The fixture preserved each relied checkpoint and created a
   linked successor for each later coherent correction batch. Prompt: “If an
   earlier checkpoint has already been used, is it clear that it stays fixed
   and the correction becomes a linked new checkpoint?” Expected observation:
   the owner can identify preservation and continuation without an exceptional
   override. Safe alternative: stop before mutation when successor scope or
   ancestry is ambiguous.
3. **Acceptance continuation:** The fixture permits a later coherent batch for
   an explicit acceptance record while preserving every predecessor. Prompt:
   “Is it clear that recording a later acceptance result continues the same
   governed lineage without rewriting the checkpoint you reviewed?” Expected
   observation: the owner can distinguish explicit acceptance from checkpoint
   mutation. Safe alternative: leave acceptance pending and do not enter
   Change Complete.
4. **Recovery:** The fixture and Completion guards require necessary recovery
   ancestry in the completion result and retain intentionally excluded work as
   named recovery state. Prompt: “When recovery work exists, is the choice
   clear between including the needed commits before integration and retaining
   the branch with its exact unfinished state?” Expected observation: the owner
   can identify the consequence of each choice. Safe alternative: stop before
   integration or cleanup while the recovery relationship is unresolved.

Change Review presents these prompts and records the owner's explicit result.
Execution does not present them, infer comprehension, or record acceptance.

## Completion result

OpenSpec 1.8.0 archived the change transactionally as
`2026-09-10-repair-governed-git-continuation-and-recovery`, synchronized five
capabilities, and reported five added and four modified requirements with no
removals or renames. The active change path is absent and the complete change
record is present at this archived location.

The reviewed post-synchronization normalization removed only the later complete
blocks for the four named duplicate Plan Review scenarios. The accepted
requirement retains the reviewed first blocks, every non-scenario paragraph,
and exactly 14 unique scenario titles. The two executable fixtures and one
archived disposition link that referenced the retiring active path now resolve
to this dated archive. Focused post-archive tests passed 19 of 19; strict
validation passed for all 21 accepted specifications. Validator length notices
remain informational and pre-existing in kind. `git diff --check` passes after
removing four archive-generated trailing blank lines.

The complete post-archive repository suite passed all 236 tests using the same
temporary worktree `node_modules` symlink, which was removed automatically.

This standalone change has no roadmap effect and no remote publication was
required. The completion checkpoint is the `complete:` commit carrying this
record; its exact identity, integration result, and local cleanup result are
recorded in the final Git handoff and merge message.
