# FB3 (owner feedback, 2026-11-10): the paragraphs of three steps no longer
# look like the step's parts. In `owner-acceptance`, `ready-to-archive` and
# `links-and-integration-check` each paragraph loses its list marker and stays
# its own line, opening with its bold lead; every line of the step's text but
# the last (the header line included) ends with a backslash, Markdown's hard
# line break, so the drafts viewer and Markdown previews keep the lines apart.
# The parts (`Options`, `Ref`, `Blocked if` and the rest) stay list items.
# No other character changes; any mismatch stops the run.
# Usage: python3 -I 1-drafts.py <repository root>
import sys
P = sys.argv[1] + '/roadmaps/action-framework-conversion/workspace/drafts/complete.md'
s = open(P, encoding='utf-8').read()
assert '\\\n' not in s, 'a line already ends with a backslash'
lines = s.split('\n')
total = 0
for header, leads in [("1. judge `owner-acceptance` ·", 11), ("2. observe `ready-to-archive` ·", 9),
                      ("5. act `links-and-integration-check` ·", 4)]:
    h = [i for i, l in enumerate(lines) if l.startswith(header)]
    assert len(h) == 1, (header, len(h))
    i = j = h[0] + 1
    while lines[j].startswith('   ') and not lines[j].startswith('   - ') or lines[j].startswith('   - **'):
        j += 1
    assert lines[j].startswith('   - ') and not lines[j].startswith('   - **'), (header, 'no part after the text')
    marked = [k for k in range(i, j) if lines[k].startswith('   - **')]
    assert len(marked) == leads, (header, len(marked))
    assert all(k in marked for k in range(j - leads, j)), (header, 'leads not consecutive at the end')
    for k in marked:
        lines[k] = '   ' + lines[k][5:]
    for k in range(h[0], j - 1):
        assert not lines[k].endswith(' '), (header, k)
        lines[k] += '\\'
    total += leads
assert total == 24, total
open(P, 'w', encoding='utf-8').write('\n'.join(lines))
print('fb3-1-drafts: done')
