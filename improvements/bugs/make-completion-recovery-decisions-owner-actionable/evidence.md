# Evidence: completion recovery decisions are not owner-actionable

## Evidence Item 1: Internal Git-state notation obscured the owner decision

- **Source:** Direct owner observation immediately after completing roadmap
  Items 5C and 7 on 2026-09-09.
- **Observed wording:** “The one remaining decision is authorization to resolve
  those two conflicts by preserving the already integrated Item 5C behavior
  and the reviewed Item 7 completion result, then validate, create M, record
  it, and perform safe local cleanup.”
- **Owner response:** This language was not useful, especially the letter codes
  for different Git states.
- **Relevant repository evidence:** Item 7 completion used exact accepted,
  completion, target, and merge identities in its specifications, completion
  workflow, archive evidence, and Git history. Those identities supported
  correct conflict retention and merge-parent verification, but the quoted
  request exposed the internal notation as the primary owner explanation.
- **Assessment:** Supported within this observed recovery. The message named
  the intended technical operations but did not plainly say that two files
  could not be merged automatically, that the proposed resolution would keep
  both completed changes, and that the agent would then rerun checks and clean
  up. The owner had to interpret internal notation before approving an
  otherwise ordinary practical choice.
- **Limitation:** One observation does not show that exact identifiers are
  never useful to owners or that every recovery request has the same defect.
  The evidence supports changing presentation priority while retaining exact
  technical details.
- **Regression example:** Prefer “Two files could not be merged automatically.
  May I combine them by keeping both completed changes, rerun validation, and
  finish cleanup?” Put exact commit identities and parent order in supporting
  details when they remain relevant.
