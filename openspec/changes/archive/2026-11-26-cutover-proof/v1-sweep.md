# The final v1 sweep (D23)

- **Range:** K1's base `26f6c0f43` (`26f6c0f43`, exclusive) to the sweep commit `2f48d44b5` (`2f48d44b5b7fca538af97d213ee112f031640484`, the `main` commit merged at 3a956b81f; inclusive).
- **v1 paths:** `.agents/skills/osgk-*/`, `.openspec-kit/`, `openspec/specs/` and `AGENTS.md`.
- **Command:** `git log --oneline 26f6c0f43..2f48d44b5 -- '.agents/skills/osgk-*' .openspec-kit openspec/specs AGENTS.md`
- **Result:** one commit. K1's own commits touch no v1 path (`git diff 26f6c0f43 1a21e2d38 -- .openspec-kit .agents` is empty), and the merge `2f48d44b5` changes none.

| Commit | Subject | v1 paths changed | Disposition |
| --- | --- | --- | --- |
| `7a1ef967b` | direct: regenerate governance-actions.html catalog (stale sourceIdentity values) | `.openspec-kit/docs/generated/governance-actions.html` (4 `sourceIdentity` values, 4 lines changed) | **Not carried.** Reason: it is a DIRECT regeneration of a generated v1 catalog whose `sourceIdentity` hash was stale, so v1's own catalog check failed at `26f6c0f43` and blocked K1's pre-integration check. Behaviour of v1 is unchanged: no skill, standard, helper, spec or `AGENTS.md` text moved. v2 has no counterpart to carry (K holds no copy of that catalog, and no v2 requirement reads it). K1 records it as the repair of `main` in `openspec/changes/archive/2026-11-26-carry-v1-changes/evidence.md` (practice archive at target `7a1ef967b`). |

**Entries needing a carry:** none. No follow-up to K1 is needed, and 7.1 is not repeated.
