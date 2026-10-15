# Plan Review

## Round 1

- **Entry:** automatic, from Change Initiate in the same session
- **Baseline:** `526b3c5b` on `change/offer-direct-paseo-session-launch`, based on `8cff3d59` (= `origin/main`); worktree clean
- **Readiness:** `isPlanningComplete: true`; strict validation passes; the schema reports `proposal`, `design`, `specs/governed-work/spec.md` and `tasks` as present
- **Archive rehearsal:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change offer-direct-paseo-session-launch --target-ref origin/main --json` → `passed`, no paths
- **Coverage / rigor / mode:** `new` / Verification / context-integrated. This is a narrow, reversible, prose-only change that the owner's stated requirement supports directly.

### Stage 1

- **Minimum sufficiency:** the outcome baseline is the owner's requirement. The plan baseline is spec, standard and template, plus regeneration of `AGENTS.md`. Changing only `AGENTS.md` and the standard was rejected because the spec would still forbid the behavior. No helper code is added. Nothing in the plan lacks a reason.
- **Specs:** the REMOVED/ADDED delta replaces the only accepted owner of the old rule, `governed-work` › "Agents do not bypass the helper". A repository search finds the old rule only in the three target surfaces and `AGENTS.md`, so no other accepted owner is affected. There is no `skip_specs` marker, which is consistent with the behavior change.
- **Documentation Plan:** both prose targets carry exact replacement wording in `design.md`, and the tasks reference it. `AGENTS.md` is regenerated, not hand-edited.
- **Evidence:** cheap existing checks are used: the template-equals-block test, generator `--check`, strict validation and `git diff --check`. No new text-matching tests are added, which is correct for prose. Human Acceptance 1 stays pending until a real session is observed.
- **Recovery:** no real-system, costly or long runs are involved.

### Stage 2

No findings need disposition or correction. **Plan is stable.**

### Acceptance preview

- **Automated Evidence 1:** pending; runs in Execute task 2.1.
- **Human Acceptance 1:** pending; needs an owner-observed fresh session after delivery. It is not inferred.
