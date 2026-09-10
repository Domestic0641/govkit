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
Completion alone owns their post-synchronization removal and final 12-title
inventory check.

## Automated Evidence 4: First-plan defects stop before reviewer dispatch and recover internally

`tests/first-plan-readiness.test.mjs` exercises missing, duplicate, misplaced,
unreadable, shorthand-label, composite-task, and owner-acceptance-in-the-
delivery-ledger observations. It distinguishes preparing an acceptance packet
during execution from requesting or recording acceptance, and proves the
documented ordering of presiding reconciliation before rigor and dispatch. It
is bounded evidence of these observed cases, not universal proof of agent
compliance.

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

## Completion

`openspec archive repair-governed-git-continuation-and-recovery --json --yes`
succeeded on 2026-09-10. The transaction synchronized five added capabilities
and four modified requirements, moved this active change to
`openspec/changes/archive/2026-09-10-repair-governed-git-continuation-and-recovery/`,
and reported no warning. The incoming archived-improvement link now targets the
archived proposal. Integration and cleanup results will be recorded in the
terminal completion checkpoint.

### Completion blocker: final scenario-inventory conflict

The planned post-synchronization normalization removed exactly the four named
later duplicate blocks and preserved the reviewed first occurrences and all
intervening normative text. `tests/governed-git-lineage.test.mjs` and
`openspec validate --specs --strict` pass on the resulting accepted
specification. It contains 14 scenarios in the affected requirement: the four
retained repeated-name scenarios, two non-duplicate preflight scenarios, and
eight additional reviewed scenarios.

The design's stated 12-title inventory omitted the two non-duplicate scenarios
`Preflight fails before reviewer selection` and `Isolated reviewer exposes a
missed eligibility defect`. Removing them would change accepted Plan Review
behavior and exceeds this Completion-owned mechanical normalization. Completion
therefore stops before creating the completion checkpoint, integration, or
cleanup. The archived change and accepted-spec synchronization remain intact;
the owner must choose whether the correct final inventory is 14 titles or
whether a reviewed plan correction should remove or otherwise change the two
omitted scenarios.
