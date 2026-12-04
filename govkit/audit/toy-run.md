# The toy run (step 7i)

One agent (Opus 5.5, low) in Paseo took a toy change, a shell script to add and list notes, from purpose to a pushed merge on 2026-12-04, with the planner answering as the owner at three stops. About 22 kit commands; three routes refused for a draft mistake. Usage as Paseo reported it: 15,913 tokens out, 1,304,368 cached. Below is the agent's own account, asked for afterwards and not edited.

Here is what I saw in this session, most costly first in each list. I changed nothing and ran no kit commands for this answer.

## 1. Refusals from `./kit`
- **`completion` route, "draft-invalid":** I was recording your acceptance. I had left out `## Not accepted` because the template says "Left out when accepted". The message listed the exact sections required, which was enough to go on. The cost was one extra command after your yes.
- **`purpose` route, "draft-invalid":** My `## Approved text` held the approved Purpose text, including its own `## Purpose` heading, which the checker read as an extra section. The message listed the sections, which was enough, but I had to guess how to quote a heading inside the text: I changed it to `Purpose:`.
- **`purpose` route, "authority-set":** I had put your words in `authority:` in the draft. The message told me exactly what to do ("leave authority empty: the command writes it"), so this one was enough.

## 2. Unclear, contradictory or guessed
- **The ledger template says "`authority` holds the owner's words"**, but the command refuses a filled authority line. These contradict each other.
- **The completion template says the Not accepted section is "Left out when accepted"**, but the checker requires it. These contradict each other too.
- **"The text as shown to the owner"** (Approved text) clashes with the strict section check whenever the shown text has headings.
- **Planning says the first question "is always: which repository surfaces relate"**, while the research rule says "a question already answered is cited, not asked again". I guessed the citation wins and left the research drafts empty. Nothing confirmed or refused that.
- **A question's `status: answered by report <n>`** needs a number that doesn't exist until the route commits. I wrote "answered by report (this session)", and that text now shows in the research list.
- **The evidence template says "task: <the task's number>"** (one task), but there was one draft for two tasks. I wrote `1, 2`.
- **The testing standard says to "Read the project's testing guide"** and says "The project keeps a time target". Neither exists here, and nothing says what to do when they are missing.
- **The Tests and Documentation standards live outside the repository** (`/home/ubuntu/Dev/osgk-minimal/...`), which conflicts with "Read from the repository".
- **Execute says "Passes … nothing else from this context"**, which has no meaning when the tasks are done right there and nothing is handed on.

## 3. Work without value on a change this small
- **Purpose research:** a question and report for a repository of three files.
- **Two reviews in the same context:** the plan review and delivery review each restated the plan with seven or five sections and produced no findings.
- **Re-typing approved text into every ledger entry:** the purpose, items, meaning and completion entries each copy what is already in the record.
- **Sections that say "none":** for example "Why not fewer items" for a single item, and "Moved, dropped or closed".
- **Two owner stops before planning** (purpose, then items and meaning). They could be one stop when the capability is new and has one item.

## 4. What the kit should have done or checked for me
- **Check drafts when starting an action**, not when routing, so mistakes surface before the owner is asked rather than after.
- **Pre-fill header fields** (`summary`, `approved`, `outcome`) and the Approved text from the record. I filled every one by hand with scripts.
- **Run the project's tests**, not just the `sh -n` check from `govkit.yaml`. Only I ran `sh test_notes.sh`.
- **Check that tests leave no temporary files behind**, which the testing standard asks for. I checked it by hand.
- **Detect a piped call.** I once ran `./govkit start execute … | sed`, which went against AGENTS.md. It printed nothing, and nothing stopped it.

## 5. Drafts I left unfilled
- **The planning research question and report:** I left them as templates. `govkit open` moved them into the worktree, the route committed neither, and they were presumably discarded when the worktree was removed. Nothing warned me. I filled every other draft, and the route committed each one.

## Command count
About 22 `./kit` commands: `status`, `next`, `help`, five `start` calls plus one repeat, `open`, and nine `route` calls, of which three were refused. Plus the one piped `start` mentioned above.
