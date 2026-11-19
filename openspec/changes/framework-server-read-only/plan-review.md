# Plan Review: framework-server-read-only

## Round 1 (automatic entry from Change Initiate)

- **Entry provenance:** automatic, from Change Initiate at `2596ce47f`.
- **Preflight:** branch `change/framework-server-read-only`, base
  `f9c466b70`, worktree clean. Complete-plan readiness passed
  (`isPlanningComplete: true`, strict validation valid, `skip_specs: true`
  with no deltas). Archive rehearsal against `main`: `passed`, whitespace
  `passed`.
- **Coverage / rigor:** `new` / Focused. Isolated Stage 1 through the
  session-handoff helper: session `b6655d58-7b80-4c04-90d1-a80a667369c0`,
  `claude-bridge/claude-opus-5-5` medium (requested and observed), result
  validated with no problems, post-check completed.

### Stage 2 dispositions

All six findings are accepted. Each stays inside the confirmed meaning (no
change to outcome, boundaries, files excluded by the owner, or effect
envelope beyond one `.gitattributes` line that vendoring needs). Correction
class: bounded, applied in this session as a Change Update.

| Finding | Disposition | Correction |
| --- | --- | --- |
| 1. Install path ships `bin/lib/` | Accepted | Module moves to `bin/server/`; D5 check 4 also checks `install-manifest.txt` |
| 2. Vendored bytes vs whitespace and eol | Accepted | `.gitattributes` `-text`; per-file sha256; findings recorded, not edited |
| 3. Runtime proofs rest on static checks | Accepted | CSP header on `/` and `/kit`, asserted by check 2; pure `workerEdgeLines` tested against drawn node ids |
| 4. `framework.md:24` stale line | Accepted | Recorded as a follow-up in design and evidence; `framework.md` untouched |
| 5. HEAD inconsistency | Accepted | GET and HEAD allowed in proposal and D1; HEAD check added |
| 6. `*RO` renderers could be deleted | Accepted | D2 names them as kept; section comment renamed |

No roadmap impact. Reviewer limitations (no npm or browser access) are
covered by tasks 1.1, 4.2 and 4.3.

## Round 2 (bounded, context-integrated)

- **Coverage / rigor:** `bounded` / Verification, in this session.
- **Result:** each correction is present in proposal, design and tasks;
  no stale `bin/lib/worker-edges` reference; strict validation valid.
  No new finding.
- **Acceptance preview:** Automated Evidence: D5 checks 1 to 4,
  `check-framework` and the other `check-*` scripts against the base, the
  sha256 comparison, strict validation. Human Acceptance: the owner reads
  the served page after restarting the served copy (command in
  `evidence.md`).

**Plan stable.** Execution is authorized by the owner's launch approval
(proposal "Confirmed meaning": execution automatic after a stable Plan
Review).
