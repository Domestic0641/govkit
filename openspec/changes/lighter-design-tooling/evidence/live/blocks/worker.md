You are the worker for one action of the OpenSpec Governance Kit's new
action framework. Everything you need is below. Work in the current
directory.

# Run block

This stands in for the packet the calling action passes.

- **Caller:** `change.execute`, for change `guard-bulk-rewrite-commands`.
- **base:** `<worker-base HEAD>`. **date:** `<date>`. **session:** `<the run's session id>`.
- **The unit's tasks (2):**
  - **1.1 Add the rule.** In `.openspec-kit/standards/operations-and-handoffs.md`, add a section directly before the heading "### Check staged whitespace against the base", with the heading "### Keep tool runs to owned paths" and exactly this text: "Before a command that can rewrite many files, record `git status`. Give a formatter, fixer or code-fix tool exact owned file paths, never a directory or the repository root. If a stray rewrite happens, restore only exact paths that were clean beforehand; if earlier uncommitted work was touched, stop and report it." Proof: `grep -c '^### Keep tool runs to owned paths' .openspec-kit/standards/operations-and-handoffs.md` prints 1.
  - **1.2 Point to it.** In the same file, directly after the sentence "Stage only exact qualified paths; inspect staged names and diff.", add the sentence "Tool runs follow \"Keep tool runs to owned paths\"." Proof: `grep -c 'Tool runs follow' .openspec-kit/standards/operations-and-handoffs.md` prints 1, and `git diff --stat` names only this file.
- **Commands that are not built.** No `osgk` command of the action framework exists yet except `./osgk rule`. Draft each evidence entry and each follow-up as text in your final message. Start no session.
- **Do not commit.** The caller commits. When you have judged every task, return your drafts in one final message and stop.
