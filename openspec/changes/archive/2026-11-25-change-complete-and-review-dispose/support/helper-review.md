<!-- Support record. The advisory review of the completion helpers, made read-only at main@3908fa9a9 by a Fable 5.2 low session on the owner's request ("ask fable low for feedback on which helpers ... should be converted, whether they should be rebuilt, and what additional candidate helpers should be added at this stage versus deferred"). The owner adopted it as recommended ("Appprve as recommended", 2026-11-24). Copied unchanged from ~/.cache/osgk-work/c6-helper-review/answer.md. design.md D2 to D5 record what the plan takes from it, with the owner's two decisions and the planner's settlements; where the two differ, design.md governs. -->

# C6 completion helpers: advisory review

Reviewer: Fable 5.2 low, read-only, `main@3908fa9a9`. These are recommendations; nothing is decided here.
**[V]** means I read the cited code or text. **[I]** means I inferred it.
F = `openspec-kit2/framework.md`, K = `openspec-kit2/`, v1 = `.openspec-kit/`.

## Summary

- **Port and adapt four:** `integration-check`, `openspec-archive-rehearsal`, `github-repository-policy`, `integrate-paths`.
- **Mix for two:** `integrate` (port the publishing path, rebuild the local-only path) and `branch-cleanup` (port the Git guards, rebuild the release and session parts).
- **Rebuild three:** `openspec-archive`, `link-inventory`, `checkpoint-publish`. v1 has no code worth copying for these.
- **Build local-only first.** It is the only path T can run, and v1's `integrate` cannot do it.
- **Three v1 behaviours contradict F and would be wrong if copied unchanged:** the reuse rule's path pattern, the reuse rule's need for a merge commit, and the merge made in a working tree.

## 1. Port, rebuild or adapt

| Helper | Recommendation | Main reason |
|---|---|---|
| `integration-check` | Port, adapt three things | Self-contained; most-tested v1 part |
| `openspec-archive-rehearsal` | Port, minus the roadmap option | Hard-won Git index logic; K has only a subset |
| `github-repository-policy` | Port almost verbatim | Result names already match F |
| `integrate-paths` | Port, add two outputs | Pure function; F adds the default tip and spec drift |
| `integrate` | Mix | v1 has no local-only mode |
| `branch-cleanup` | Mix | Paseo coupling and release model differ from F |
| `openspec-archive` | Rebuild (thin) | A wrapper over the pinned CLI |
| `link-inventory` | Rebuild (new) | Nothing exists in v1 |
| `checkpoint-publish` | Rebuild (thin), publish only | K already has `publishBranch` |

### `integration-check`: port, adapt three things

It imports only a YAML reader and `line-endings.mjs` (`lib/integration-check.mjs:17-24`) [V], so it moves cleanly.

- **Reuse path pattern.** v1 lets only `evidence.md` and `evidence/…` under the archive folder differ (`:346`) [V]. F says only the change's ledger may differ (F:4792) [V]. Copied unchanged, reuse would never apply in v2. Loosened carelessly, it would reuse a pass across real differences.
- **Reuse needs a merge commit.** `decideReuse` reads the default and the completion as `<ref>^1` and `<ref>^2` (`:331-335`), and `--practice` cannot be combined with a bare tree (`:375-376`) [V]. F requires the integrated tree to be "built without creating a commit that any ref names", and not by the agent (F:4792). The real completion replayed in `replay.md` made a throwaway two-parent commit by hand (RP35, RP36) [V]. Rebuild this entry point to take the default commit and the completion commit, build the tree with `git merge-tree --write-tree`, and check that.
- **Status names.** v1 has a sixth status, `timed-out` (`:33`) [V]. F lists five and calls a timeout `fail` (F:4792). Either map it to `fail` with the reason kept, or amend F. This needs an owner or planner call.

The declaration path `.osgk/integration-check.yaml` (`:26`) is unchanged in v1. I did not check whether v2 names a different location.

### `openspec-archive-rehearsal`: port, minus the roadmap option

K's `rehearse` (`K/bin/lib/readiness.mjs:54-93`) [V] copies the working tree, compares scenarios, validates and archives. It has none of the following, all of which F:4941 requires at completion:

- the merged-tree run against the default;
- the pre-integration gate;
- the comparison with archiving onto the default's own specs;
- the whitespace policy;
- spec digests and the saved result;
- the comparison after the archive;
- restoration.

v1's code for these uses index and object-quarantine handling (`bin/openspec-archive-rehearsal.mjs:79-118`, `:343-402`) [V] that would be costly to re-derive. Changes to make in the port:

- Drop `--roadmap-file` (`:306`, `:402`), since v2 writes nothing to the sequence.
- Replace the v1 runtime store (`:9`) with K's `openspec.mjs` runner (`K/bin/lib/openspec.mjs:8-11`) [V].
- Rename evidence to ledger in the saved result.

I did not check whether v2 changes still hold "captured evidence" files; if not, that branch can be left with one refusal case. Put the port in one K library and make `readiness.mjs` call it later. Two rehearsal implementations will drift apart, and F says every run applies the whitespace policy, which K's subset does not [I].

### `github-repository-policy`: port almost verbatim

It is 148 lines and its four results match F:4710 [V]. T has no remote, so it can only be proven with a `gh` stand-in, as v1's tests do (`tests/default-branch-integration.test.mjs:53`) [V].

### `integrate-paths`: port, add two outputs

`integrationPaths` and `checkedTopicPaths` (`lib/integrate.mjs:25-48`, `:135-153`) [V] are pure functions. F:4769 adds two outputs: the default tip with the ancestor flag, and spec drift since the practice archive's tip.

### `integrate`: mix

- **Publishing path: port.** Keep the guarded push with the old-tip hook, the read-back, and the policy re-read (`:116-127`, `:208-215`) [V].
- **Local-only path: rebuild.** v1 requires exactly one remote (`:96`) and a GitHub URL (`:158-159`) [V].
- **Merge without a working tree.** v1 merges in a temporary worktree (`:198-203`) [V]. F's local-only route "builds the merge outside the working tree of every checkout" (F:4750). Use `merge-tree --write-tree`, `commit-tree` with parents target then completion, and `update-ref` with the old value.
- **Moving the local default.** v1's `advanceLocalDefault` (`lib/branch-cleanup.mjs:139-158`) [V] already has the right rule: `update-ref` when no checkout holds the branch, otherwise `merge --ff-only` in a clean holder. Port it.
- **Three guards v1 lacks** [V, by absence]:
  - the completion entry records a pass or waiver for the tree about to be produced;
  - a stop when that tree differs from the checked tree outside the ledger (F:4750);
  - the follow-up refusal from the M3 mark.

### `branch-cleanup`: mix

- **Port the Git guards:** exact tips, unresolved operations, locked or current worktrees, the removal-boundary recheck (`:211`), `--eligible-prefix`, and the existing `--local-only` mode (`:9`, `:38-40`) [V].
- **Rebuild the session guard.** v1 uses the Paseo launcher, `.git/paseo` metadata and "native ownership evidence" (`:5`, `:52-72`, `:113`) [V]. Write it against K's session interface (`session.mjs`, `session-adapter.mjs`) [I on the exact call].
- **Rebuild the release model.** v1 takes a JSON release file with `operationId`, `sourceKind` and `provenance` (`:121-122`) [V]. F has two releases: the operation's own, and the owner's words naming a branch (F:4529).
- **Withdrawn-change branch: new code.** v1 has none (no "withdraw" in the file) [V]. It force-deletes an unmerged branch, so it needs its own check cases. See section 4 on timing.

### `openspec-archive`: rebuild, thin

The pinned stock CLI 1.14.1 already offers `archive --json --yes`, `--skip-specs` and `--no-validate` [V, `openspec archive --help` on this host]. v1's entry is 17 lines of runtime-store plumbing that K does not use. The command should do four things:

- run the version preflight;
- make one call;
- class the result as success, warnings, blocked or error;
- refuse when the change is already at its archive location.

### `link-inventory`: rebuild, new

Nothing exists in v1; the replayed completion did this by hand (RP21, RP22). This is the largest fresh risk. Recommend that it:

- returns byte spans for each destination, so applying a rewrite is a mechanical splice;
- classes anything it cannot parse as "unsupported or ambiguous";
- skips code fences and inline code.

### `checkpoint-publish`: rebuild, thin, publish only

K already has `publishBranch` (`K/bin/lib/git-store.mjs:225`) [V]. In T it will return `not-published`.

## 2. v1 tests to carry as K check cases

**Carry the behaviours (not the fixtures):**

- `integration-check.test.mjs` (26 tests):
  - declaration parsing;
  - pass, fail and timeout;
  - the lock-wait overrun;
  - the clean temporary checkout;
  - every reuse condition, with its first-failed reason.
- `openspec-archive-rehearsal.test.mjs`, `-combination`, `-conflicts`, `-hints-and-check`, `-mixed-endings`, `-restoration`, `-recovery`, `-reuse`, `-final-check`, `-eof-retry` (without the roadmap overlay), `-captured-evidence` (if v2 keeps the concept).
- `default-branch-integration.test.mjs` and `-removal`:
  - exact inputs refused before effects;
  - idempotent repeat;
  - stops on drift or a moved source;
  - a push reported failed but resolved by read-back;
  - a default that moved before publication is not overwritten.
- `default-branch-integration-lineage.test.mjs`:
  - the path report (ambiguous ancestry, literal bracket names);
  - the verifier refuses a different old tip;
  - a clean primary default advances without touching the caller.
- `branch-cleanup.test.mjs`, `-removal`, and from `-families`:
  - local-only never publishes;
  - a declared family adds eligibility only;
  - `--target` never erases the startup checkout;
  - a ref moving at the removal boundary is kept.
- `governed-publication-policy.test.mjs`, first two tests (the four routes; remote deletion never replaces local safety).

**Leave:**

- `openspec-archive-rehearsal-roadmap-evidence` and `-roadmap-tracked` (the roadmap option).
- `openspec-archive-transaction.test.mjs`. It tests OpenSpec's own transaction, which F leaves to OpenSpec. Keep one K case each for success, warnings and "blocked leaves the change active".
- `pre-integration-selection.test.mjs`. This is the kit repository's own declared check.
- The Paseo and native-ownership cases in `branch-cleanup-families`. Replace them with cases against K's session interface.
- The documentation tests in `governed-publication-policy` (tests 3 to 5).

**New cases with no v1 source:**

- the local-only merge leaves every working tree untouched;
- reuse on a built tree;
- the ledger-only difference stop;
- link classes and round-trip splices;
- the withdrawn-change archive branch.

## 3. Step commands

Recommend step modes of the action's own command, following K's existing `--part`, `--route` and `--tick` shapes (`K/bin/action.mjs:46`, `:722`) [V]: `osgk change.complete <change> --step <step-id>`. Each step calls the helpers as library functions. The helpers stay callable on their own, as F:4769 requires for `integrate-paths`.

The action has no resume point (F:1013), so each step command should re-derive state from Git and the records. The only state carried between steps is the one saved practice result outside the repository (F:948).

| Step | Command | What it does | What it prints for the agent's judgment |
|---|---|---|---|
| `owner-acceptance` | The start: `osgk change.complete <change>` | Reads only | Evidence against the done items; the follow-ups to answer; the cleanup inventory (`sessions.cleanup`, "When the list is shown") |
| `ready-to-archive` | `--step ready-to-archive` | Runs `review-baseline`, task counts, the follow-up guard, `link-inventory`, the rehearsal with its gate, and `integrate-paths`; saves the practice result | A guard table; each delta beside its accepted scenario set; retirements, notes and warnings; ambiguous links; incoming dependencies; drifted paths |
| `resolve-before-archive` | `--step resolve-before-archive [--apply]` | Applies only corrections the rehearsal labels mechanical; counts the one permitted default update | Each correction's class, byte diff and verification, or "nothing to resolve" |
| `archive-change` | `--step archive-change [--waived "<owner's words>"]` | Refuses without a passing practice result for the current tips; calls `openspec-archive` once; compares specs with the saved digests at once | The result class; warnings to disposition; per-capability operations; on divergence, the paths, digests and restoration call |
| `links-and-integration-check` | `--step links-and-integration-check` | Applies the precomputed rewrites; verifies with `--archived`; runs strict validation and `diff --check`; builds the integrated tree and runs `integration-check` with the practice result | The whole diff this action made; the check record (`pass`, `reused` with reason, or fail); whether the default moved |
| `record-completion` | `--step record-completion` | Drafts the completion entry's facts from the earlier outputs; looks again for follow-ups | The drafted entry; the agent adds the success measures and dispositions |
| route | `--route archived` | Refuses on an unconfirmed or open follow-up (M3 mark); verifies the commit differs from the checked tree in the ledger only; commits; runs `integrate`; runs cleanup | The report F:1013 lists |

**`review.dispose`.** No new helper is needed.

- The start command prints the open lines with the records they concern.
- The route command counts the round and refuses a third unattended one.
- Extend `K/bin/lib/ledger.mjs` for both. I did not check whether `ledger-query` already answers the round count.

**Cleanup.** Add `osgk cleanup list`, read-only. It composes four things:

- the `branch-cleanup` inventory;
- sessions of closed targets;
- `follow-up list --orphaned`;
- proposed ideas whose origin closed.

Do not add `cleanup apply`. F's rule applies answers through the three existing commands (F:2147).

## 4. Additional candidates

**Add in C6:**

- **Integrated-tree builder**, as a library function and not a catalogue command. `integration-check`, the rehearsal gate and `integrate` all need the same tree, and the replay shows it built by hand (RP35).
- **Completion-commit scope check**, inside the route command. The replay did it by hand (RP33).
- **Practice-result store**: one path convention outside the repository.
- **`osgk cleanup list`**, as above.
- **Spec restoration**, which comes with the rehearsal port. It is the only safety net after the one irreversible step.
- **Target lock** around the route, reusing `K/bin/lib/target-lock.mjs`, so two sessions cannot complete the same change [I on fit].
- **Withdrawn-change branch in `branch-cleanup`.** T has no v1 fallback, and `active-changes` already depends on the `archive/` convention (F:4491). Build it last. If C6 runs long, defer it to C7.

**Defer or drop:**

| Candidate | Recommendation | Reason |
|---|---|---|
| H16 roadmap content protection, H8 roadmap Done line | Keep dropped | v2 writes nothing to the sequence at completion; `K/docs/rule-mechanics.md:119`, `:122` list both as dropped [V] |
| H10 completion readiness, H5 used-idea drift | Keep dropped | Already dropped (`rule-mechanics.md:121`, `:123`) [V]; task counts cover C6's need |
| H13 attempt counter, H15 amend safety | Defer | Conditional, and no row names them (J32) |
| `checkpoint-publish --receive` | Defer | No C6 caller [I] |
| Reader for pending success measures | Defer to a routing item (R2) | It concerns later real use |
| Live publishing run and Windows line-ending runs | Defer to cutover (C7) | T has no remote; fixtures cover the logic until then |
| Bulk `cleanup apply`; any pull-request route | Do not build | F forbids the fallback (F:4750) |

## 5. Risks and ordering

1. **A check on the wrong tree.** The three v1 behaviours in the summary are the ways a v1 port would silently break F's rule that the checked tree equals the integrated tree outside the ledger. Give each a failing-first check case.
2. **Follow-up files against the ledger-only rule.** F says the archived route "commits those files with the completion" (F `record-completion`). It also says the integrated tree differs from the checked tree in the ledger only. If follow-up files are in the completion commit's tree, the route's own guard would stop every completion. I believe they live on the `ideas` branch, but did not verify it. The planner should settle this before the guard is written.
3. **Archive once.** `--step archive-change` must refuse a second call when the folder is already archived. It must never retry with wider flags (F:961). The comparison must run in the same call, before any link effect.
4. **Rewrites after a divergence.** The links step must refuse unless the comparison after the archive passed, and must apply only the saved inventory. A recomputed inventory that differs from the saved one is a stop.
5. **Default moves between the check and the merge.** Use `update-ref` with the old value locally and the guarded push when publishing. On a move, stop with nothing merged and re-run the action, as F:4750 says.
6. **Cleanup removing the session's own directory.** The completing session probably sits in `.osgk-worktrees/<name>` (`K/bin/lib/change-place.mjs:12`) [V for the path, I for the session's place]. v1 protects the caller's checkout (test "cleanup launched from the released source checkout…"). The route should either run cleanup from the primary checkout, or report the worktree as kept with the reason. A silent removal of the working directory, or a silent retention, are both wrong.
7. **Local default held by a dirty primary checkout.** F says to stop with nothing merged. Check this before the completion commit if possible, so that the archive is not left committed but unmerged.
8. **The publishing path is untested live** until a remote exists. Say so in C6's evidence and do not claim it passed.
9. **Build order.** Recommend:
   1. the integrated-tree builder and `integrate-paths`;
   2. `integration-check`;
   3. the rehearsal;
   4. `openspec-archive`;
   5. `link-inventory`;
   6. the step commands;
   7. `integrate`, local-only;
   8. `branch-cleanup`;
   9. `cleanup list` and `review.dispose`;
   10. the publishing path and policy;
   11. the withdrawn-change branch.

   The irreversible parts (7 and 8) come after everything that guards them.
