# Documentation

Use this standard to decide what future people or agents need to know, where
that knowledge belongs, and whether the finished writing is clear enough to
use.

## Decide whether the knowledge should last

Create or update enduring documentation when it helps someone:

- **use the project to achieve an outcome**, such as installing it, calling an
  API, running a migration, or completing a common workflow;
- **understand how the project works**, such as its functional components,
  public behavior, data flow, constraints, and important design decisions;
- **operate and support it**, such as deploying, monitoring, recovering, or
  troubleshooting it; or
- **change it safely**, such as preserving a non-obvious invariant, extension
  point, compatibility promise, or maintenance convention.

Examples:

- A person needs a short guide showing how to configure and run a local
  backfill successfully.
- An agent needs an architecture explanation showing which component owns job
  retries and which constraints a code change must preserve.
- Both need a troubleshooting page that connects a visible symptom to useful
  checks and a safe recovery action.

Do not create enduring documentation for line-by-line code mechanics,
generated or bulky local artifacts, or notes with no likely future reader.
Public code surfaces should explain how callers use them. Inline comments
should explain why non-obvious logic exists rather than narrating the code.

A decision, plan, or test result may still need a durable record without
becoming project documentation. Accepted requirements belong in OpenSpec
specifications, active work and evidence belong in the change, and
multi-change strategy belongs in a roadmap.

## Plan documentation for a change

Every governed change has one documentation plan. In a `spec-driven` change,
put it in `design.md`. If another schema has no design artifact, use one
existing planning artifact. Use one linked support file inside the change only
when the complete plan would make that artifact hard to use.

For each changed behavior, interface, workflow, decision, or removal, record:

| Field | Decision to record |
| --- | --- |
| Scope element | What is changing. A removal means a behavior, interface, workflow, or document will no longer exist. |
| Audience and lasting need | Who will need this knowledge later and what they need to accomplish or understand. |
| Owning document and location | The one document that will own the complete explanation. |
| Action | `ADD`, `UPDATE`, `MOVE`, `DELETE`, `SPLIT`, or `NONE` |
| References to update | Entry points, links, mirrors, or generated copies that must remain accurate. |
| Proof | The focused check or human observation that will establish the result. |

Use `NONE` only with a short reason why no enduring knowledge changes. Closely
related scope elements may share an entry when every field is the same. A
deferral records the reason, remaining risk, and follow-up owner.

Put every non-`NONE` action and its proof in the delivery task ledger. The plan
records why the task exists and which result it must produce; the task ledger
is the sequence execution follows. Keep review, acceptance, completion, and
archive out of that ledger. Do not turn the plan into a list of every file in
the repository.

## Route by owner

Make two separate decisions before choosing a path.

First, decide whether the knowledge belongs in enduring project documentation
or in a lifecycle record such as a specification, change, evidence file, or
roadmap.

Second, decide whether the target belongs to the project or to the reusable
kit:

- A **project using the kit** normally updates its own `README.md`, `docs/`,
  project instructions, or code-facing reference.
- **Kit development** changes the reusable workflows and rules in the kit's
  source repository. It is separate governed work, not ordinary project
  documentation.

The [documentation map](documentation-map.md) gives the default locations and
explains when a project needs its own local map.

> **A project using the kit leaves the installed kit unchanged.** Treat
> `.openspec-kit/` and `.agents/skills/` as read-only during ordinary project
> implementation, documentation, and cleanup.

Those paths may change only when the selected work explicitly develops the kit
in its source repository, or when a separately authorized installation or
upgrade copies an exact approved kit version into a project. If project work
reveals a needed kit correction, leave the installed files unchanged and
report that the reusable source must change first.

A documented location does not by itself grant permission to edit it.
Specifications, changes, evidence, and roadmaps retain their existing
lifecycle owners.

## Keep one owner for each shared instruction

Put the complete reusable rule in one document. At other locations, keep only
the local instruction a reader needs and link to the owner. Do not copy a full
rule merely to make every page feel self-contained.

When a shared instruction changes:

1. update its owning document;
2. find entry points, links, mirrors, and generated copies that depend on it;
3. remove obsolete or contradictory restatements; and
4. verify that any intentional synchronized copies still match.

For example, this standard owns the complete installed-kit permission rule. A
skill that selects editable files needs only the immediate guard—“leave
installed kit files unchanged”—and a link here.

## Write

Apply the [governance communication rules](../GOVERNANCE.md#clear-communication).

- Start with what the reader can accomplish or understand. Put internal
  procedure after the purpose.
- Name the actor, action, object, and next step directly.
- Use ordinary words. If a specialized term is necessary, define it at first
  use and give a concrete example.
- Avoid compressed policy phrases, newly coined compound adjectives, and long
  chains of abstract nouns.
- State a reusable instruction once. Refer to it instead of paraphrasing it in
  several places.
- Use headings that name a practical question or action.
- Give a concrete example when a reasonable reader could misinterpret a rule.
- Distinguish facts, assumptions, recommendations, decisions, rejected paths,
  and unresolved items.

Examples:

- Instead of “load context according to the context-bounded contract,” write
  “read the documentation plan, the document being changed, and pages that
  link to it; search more broadly only if ownership or links are unclear.”
- Instead of “route a reusable-kit correction outside the execution write
  set,” write “leave the installed kit files unchanged and report that the kit
  must be corrected in its source repository.”
- Instead of introducing a skill as “one bounded documentation sweep,” say
  what the owner can achieve: “bring one named documentation area and its
  links back in line with current project behavior.”

### Check the writing as a new reader

For every new or materially rewritten instruction, read the actual passage
without relying on its planning artifacts. Confirm that the intended reader
can answer:

1. What is this for?
2. Who needs to act?
3. What do they need to do?
4. What happens next?
5. Which unfamiliar term, if any, must be explained?

Also check that the passage does not repeat a rule owned elsewhere. Record the
passage checked, the intended reader, the result, and any limitation in review
evidence. Automated spelling or style tools may help find mechanical issues,
but they do not replace this reader judgment.

## Help readers find the owning document

Start with purpose, audience, entry point, and the next decision or action.
Place focused detail at the point of need and link to it from orientation.
Keep essential safety, approval, scope, and stop rules on the path where an
action begins.

The root `README.md` is the human front door, not the complete manual.
`AGENTS.md` is the agent front door and should contain only the routing,
constraints, and safety instructions needed before work begins. Do not assume
a person or agent will discover an unlinked file.

Split a file when it mixes audiences or responsibilities, not merely because
it crosses a line count. For kit-owned surfaces, 25 lines for the managed
`AGENTS.md` block, 200 lines for a README or shared standard, and 500 lines for
a skill or focused guide are prompts to review cohesion, not hard limits.

## Keep documentation current

Update documentation in the same change that alters the behavior, interface,
workflow, or convention it explains. Reconcile affected links and copies when
the owning document changes. When moving or deleting a document, search far
enough to update inbound links and remove contradictory guidance.

Summarize logs, screenshots, generated data, or bulky evidence instead of
committing sensitive or low-value artifacts.

Project-specific language, framework, docstring, API-reference, generator, and
formatting rules belong in project-owned guidance.
