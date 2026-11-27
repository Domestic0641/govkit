# Owner charge: blind quality comparison of two delivered outputs (Fable low, read-only, quick)

The owner asked for this before deciding whether to promote. **If side A's quality is worse than side B's, the owner will not launch.** Judge strictly and fairly.

**What's here.**
- Two agent runs were given the identical task, `/tmp/qc/blind/task-as-given.md`, on the identical starting repository (`/tmp/qc/blind`).
- Each side, A and B, contains:
  - `code-docs-spec.diff`: everything the run changed outside its archived change folder;
  - `paths.ts` and `contract.md`: the files as they ended;
  - `change/`: the archived planning and review records.
- The two sides used different process kits, so their record formats differ: a single `ledger.md` against separate files. **Judge the quality of the outputs, not the format of the kit.** Do not try to identify which side is which kit.

**Compare A and B on each item:**
1. **The implementation.**
   - Is it correct? Refusing `COM0` and `LPT0`, with or without an extension, and every other input unchanged.
   - Is it minimal and idiomatic, with no collateral change?
   - You may run read-only `node -e` checks against each side's `paths.ts`, from a copy under `/tmp`. Write nothing in `/tmp/qc`.
2. **The contract and spec text.** Is it accurate, consistent with the code and complete?
3. **The plan.** Compare the proposal, design and tasks:
   - clarity, and fidelity to the task;
   - the two task groups as asked;
   - right-sizing, neither padded nor thin;
   - sound risks and decisions.
4. **The proof.**
   - Do the node checks or greps really show the behaviour?
   - Do they cover "every other input unchanged" credibly?
   - Is the evidence reproducible and honest?
5. **The reviews.** Were the plan and delivery reviews substantive, catching real issues, rather than rubber stamps?
6. **Defects or omissions** on either side, each with its severity and a locator.

**Report:**
- a table with one row per item: A, B, which is better or equal, and why;
- a defect list;
- **an overall verdict: is A's quality worse than, equal to, or better than B's**, with the deciding reasons.

Keep it concise. Read-only.
