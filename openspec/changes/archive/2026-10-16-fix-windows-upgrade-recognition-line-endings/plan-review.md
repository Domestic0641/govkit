# Plan Review

## Round 1 — Preflight

- **Entry provenance:** automatic, from Change Initiate in the same session.
- **Baseline:** `change/fix-windows-upgrade-recognition-line-endings` at
  `10e859f4`, based on `main` at `4aa43e9e`, in Paseo workspace
  `wks_cb6c6c31c860640c`. The worktree was clean.
- **Plan readiness:** `openspec status` reports `isPlanningComplete: true`
  with proposal, design and tasks done and specs `skipped`. Strict
  validation passes.
- **Archive rehearsal:** `passed` against `main`. The synchronized-specs and
  prospective-integration whitespace checks both returned status 0, with no
  findings, paths or preserved-evidence proofs.
- **Coverage:** `new`.
- **Rigor:** Verification. The fix is narrow and reversible, and the cause is
  directly supported: it was reproduced on Linux and matches the observed
  Windows failure. The one credible alternative (`core.autocrlf=false`) is
  recorded and rejected with a reason. Stage 1 therefore stays
  context-integrated.

## Stage 1 — inspection

- **Outcome and baselines:** the outcome matches the owner-confirmed meaning.
  The smallest alternative was considered and rejected for a concrete reason:
  filters and attributes would still alter checked-out bytes. Excluded wider
  line-ending work stays in the advisory improvement packet. No unjustified
  complexity was retained.
- **Spec classification:** `skip_specs: true` is correct. The accepted
  `toolkit-upgrade` requirements already require matching "at the exact
  committed base". No delta exists.
- **Design fidelity:** reader parity with `noFollowFile` is specified for
  missing, symlink, tree, non-tree-parent and oversized entries, and for the
  `win32` executable-bit rule. The `AGENTS.md` absent case keeps the `ENOENT`
  reason. The examined but unchanged preparation worktree is justified.
- **Local check:** under `containedGitEnv`, a worktree of a fixture with
  `.git/info/attributes` `* text eol=crlf` checked out `p\r\nb\r\n`, while
  `git cat-file blob` returned `p\nb\n`. This confirms both the fixture method
  and the reader's premise.
- **Proof:** one case is added to the existing `osgk-updater` group. It must
  fail before the fix. There is no new group or apparatus and no guide
  update. The Windows actions are limited to the four focused files approved
  by the owner, and the task includes stop and poll rules.
- **Recovery:** the Windows rerun is cheap and repeatable within the approved
  actions. The connection-failure stops follow the host instructions.
- **Nonblocking note N1:** a symlinked or non-blob `AGENTS.md` at the base
  is a pre-existing unsupported shape. Under the committed reader it yields a
  drift result rather than new handling. No plan change is needed.

## Stage 2 — disposition

- No finding requires correction. N1 is recorded as nonblocking.
- **Acceptance preview:**
  - Automated Evidence 1: checkout-conversion regression case, failing before
    the fix and passing after it.
  - Automated Evidence 2: the Linux suites and focused files, strict
    validation and `git diff --check`.
  - Automated Evidence 3: the four focused files passing on `rdp`.
  - Human Acceptance 1: the owner confirms the release blocker is removed.
    This is not inferred.
- **Result:** the plan is stable. Change Execute needs separate owner
  authority.
