# Capabilities

Applies: pasted
Summary: Tests for where a requirement goes and when to create, split or combine capabilities: stage or concern, a real requirement, one question each, filed by its THEN, said once, changes together, short enough to read, one meaning per word, move rarely and whole.

Shared by `planning`, which decides capabilities and shapes requirements, and the review of an intent.

Apply the tests in order. They hold for any project that uses the kit; each
example is from an imagined one.

0. **Stage or concern.** A capability is either one stage of what the
   project does, or a concern that holds across its stages. A requirement
   goes to its stage unless it holds at every stage. *"Keep a log" holds
   everywhere: a concern. "Run the build before release" is one stage.*
1. **Is it a requirement.** Would the owner want to approve it before it
   changes, and can someone see whether it holds? A value a project sets is
   a setting; advice on judging is guidance; how the project is built is
   design.
   *The retry limit is a setting; "prefer small commits" is guidance.*
2. **One question per capability.** The purpose answers one question the
   owner would ask. If it needs "and" to join two, it is two capabilities.
   *"How are orders paid and shipped?" is payment and shipping.*
3. **File it under what its THEN is about,** not the step where it happens.
   *A check that runs at checkout but states what the receipt shows goes
   with receipts.*
4. **Say it once.** Before adding a scenario, search every capability for
   the same WHEN. Another capability may name it, never restate it.
   *Refund rules stated under both payment and support will drift apart.*
5. **What changes together stays together.** *Two requirements that every
   tax change edits belong in one capability.*
6. **Short enough to read whole.** Past about ten live requirements, look
   for a seam with tests 2 and 5. Below three, ask whether it is a real
   question of its own. Size alone never decides. *Twelve requirements in
   two clusters: split. A lone one: ask if it belongs next door.*
7. **One meaning per word.** If two groups of requirements in a capability
   share no nouns, there is a seam. *Half speak of "accounts", half of
   "invoices", none of both.*
8. **Move rarely, move whole.** Text, scenarios and plan mark stay
   unchanged, both purposes are updated, and a "Moved to" stub is left.
   A boundary the owner has set is not re-opened by these tests. *"Refund
   window" moves from billing to support whole, leaving "Moved to support".*
