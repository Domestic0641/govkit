# Documentation standard

Given by the command when a plan's Documentation section is not "none": to
the planner when the section is written, to the worker of each task that
writes a document, and to both reviewers.

## What is documented

1. **Nothing that can be read from the code.** What the code does, its
   structure, its parameters and its behaviour are read from the code and
   are not written again.
2. **Only two things are documented:**
   - the policy and context that shaped or constrained the code: a
     requirement, a decision and the alternative it rejected, a limit set
     from outside, a reason that the code cannot show;
   - documentation for users: what a person needs in order to use the thing.
3. **One maintained source.** Each such statement lives in one place, and
   other places link to it. Before changing a statement, find every other
   place that makes it. A governing requirement or policy belongs in the
   capability's requirements.

## How it is written

4. **For its reader and their task.** Name the reader. Plain and complete,
   with the essentials first. No account of how the work was done in a
   document for users.
5. **True.** Each factual claim is checked against its source.

## Who does what

6. **Planning names each document** in the plan's Documentation section:
   the file, the reader, which of the two kinds it is and the point to
   make. It does not write the wording.
7. **The plan review checks the plan** for each document: the file, the
   reader and the point are right.
8. **The task writes the wording** and checks it against what was built.
   **The delivery review** reads it and confirms it makes the point and is
   true.
