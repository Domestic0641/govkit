# FB2 (owner feedback, 2026-11-10): paragraphs with lead phrases in
# drafts/complete.md. Layout only: each new paragraph is a bullet that opens
# with a bold lead phrase; a lead the text already had is only made bold. No
# other character changes. Every anchor must occur exactly once, in order, at
# a sentence or clause boundary; any mismatch stops the run.
# Usage: python3 -I 1-drafts.py <repository root>
import sys
P = sys.argv[1] + '/roadmaps/action-framework-conversion/workspace/drafts/complete.md'
s = open(P, encoding='utf-8').read()
lines = s.split('\n')

def block(header):
    """Index range of a step's text lines (after its header, before its first part)."""
    h = [i for i, l in enumerate(lines) if l.startswith(header)]
    assert len(h) == 1, (header, len(h))
    i = j = h[0] + 1
    while lines[j].startswith('   ') and not lines[j].startswith('   - '):
        j += 1
    return i, j

def paragraphs(header, opening, paras):
    """opening: text kept as a plain first line (or None); paras: (lead, anchor, existing)."""
    i, j = block(header)
    old = ' '.join(l[3:] for l in lines[i:j])
    starts = []
    for lead, anchor, existing in paras:
        assert old.count(anchor) == 1, (header, anchor, old.count(anchor))
        k = old.index(anchor)
        assert k == 0 or (old[k - 1] == ' ' and old[k - 2] in '.;:'), (header, anchor)
        assert not starts or k > starts[-1], (header, anchor)
        starts.append(k)
    if opening is None:
        assert starts[0] == 0, header
        new = []
    else:
        assert old[:starts[0]].rstrip() == opening, header
        new = ['   ' + opening]
    for n, (lead, anchor, existing) in enumerate(paras):
        text = old[starts[n]:starts[n + 1] if n + 1 < len(starts) else len(old)].rstrip()
        if existing:
            assert text.startswith(lead + ': '), (header, lead)
            new.append('   - **' + lead + ':** ' + text[len(lead) + 2:])
        else:
            new.append('   - **' + lead + ':** ' + text)
    lines[i:j] = new

paragraphs("1. judge `owner-acceptance` ·",
  "Present the delivery review's evidence per done item; the owner observes the items marked for them; the done items are the intent's.", [
  ("What to read", "Read the delivery review's entry at the delivery commit", False),
  ("The review as it stands", "Give the review's result as it stands", False),
  ("Presenting the items", "Present the remaining items together", False),
  ("One result per item", "Each done item gets one result", False),
  ("Earlier acceptance", "Keep the results an earlier acceptance entry records", False),
  ("The owner's answer", "Acceptance is the owner's answer here", False),
  ("Last item of a sequence", "When the change is the last item of its sequence", False),
  ("Derived statuses", "Derived statuses are read only through", False),
  ("Evidence, not the answer", "The accepted delivery is evidence for the owner's answer", False),
  ("Routed owner questions", "An owner question that a blocker of this action raised", False),
  ("The acceptance entry", "The acceptance entry names in `of`", False)])

paragraphs("2. observe `ready-to-archive` ·", None, [
  ("The review and the tasks", "The review and the tasks: ", True),
  ("The specs", "The specs: ", True),
  ("Retirement and notes", "a capability is retired only for a planned", False),
  ("The links", "The links: ", True),
  ("Rewrites to record", "for each repository-local relative path record", False),
  ("Incoming links", "Inspect the incoming links", False),
  ("The practice archive", "The practice archive: ", True),
  ("Drift", "Drift: ", True),
  ("After a recorded stop", "For an archived change admitted under a recorded stop", False)])

paragraphs("5. act `links-and-integration-check` ·", None, [
  ("The link rewrites", "Only after `archive-change`'s passing comparison", False),
  ("Formatting and validation", "apply the formatting corrections the helper proves", False),
  ("A moved default branch", "If the default branch moved", False),
  ("The pre-integration check", "Then run `integration-check` on the tree", False),
  ("Already archived", "For an archived change, as `recovery.archived-change` requires.", False)])

s = '\n'.join(lines)

def rule(old, new):
    global s
    assert s.count(old) == 1, (old[:60], s.count(old))
    s = s.replace(old, new)

rule("""**Statement:**
Before the archive, resolve a problem without the owner only when a script proves it mechanical, recording the class, the exact differences and the verification: trim only""",
"""**Statement:**
**Mechanical only.** Before the archive, resolve a problem without the owner only when a script proves it mechanical, recording the class, the exact differences and the verification:

- trim only""")
rule("""and rerun the practice archive; when the practice archive reports a merge conflict""",
"""and rerun the practice archive;
- when the practice archive reports a merge conflict""")
rule("""

The classifier only classifies;""", """

**The classifier.** The classifier only classifies;""")
rule("""**Statement:**
On a divergence, record""", """**Statement:**
**Restore in the same run.** On a divergence, record""")
rule("""

A divergence is never called a formatting failure.""", """

**Not a formatting failure.** A divergence is never called a formatting failure.""")
rule("""**Statement:**
For an archived change: never archive again or unarchive; apply only what remains of the citing step's work, or the exact resolution the owner granted at the acceptance stop, and only it, recorded with the owner's words, which is not a review pass, leaves the delivery commit unchanged and does not reopen acceptance unless the owner asks; never implement the correction of a failed check here, which is change.execute's, reviewed by review.delivery; never edit acceptance or review records.""",
"""**Statement:**
**Only what remains.** For an archived change:

- never archive again or unarchive;
- apply only what remains of the citing step's work, or the exact resolution the owner granted at the acceptance stop, and only it, recorded with the owner's words, which is not a review pass, leaves the delivery commit unchanged and does not reopen acceptance unless the owner asks;
- never implement the correction of a failed check here, which is change.execute's, reviewed by review.delivery;
- never edit acceptance or review records.""")
open(P, 'w', encoding='utf-8').write(s)
print('fb2-1-drafts: done')
