# Automated Evidence 4: each SR NEW string lands once in its final target (multi-line blocks by
# their first line); the residue greps return their expected counts. Run from the repository root:
#   python3 -I openspec/changes/adopt-planning-frame-change-drafts/evidence/ae4.py
import re, subprocess, sys
CH = 'openspec/changes/adopt-planning-frame-change-drafts/'
SR = open(CH + 'drafts/settled-realization.md', encoding='utf-8').read().split('\n')
def first(heading, n=0):
    i = next(k for k, l in enumerate(SR) if l.startswith(heading)); found = -1
    while i < len(SR):
        m = re.match(r'^(\s*)(`{3,})\s*$', SR[i])
        if m:
            j = i + 1
            while not re.match(r'^\s*' + m.group(2) + r'\s*$', SR[j]): j += 1
            found += 1
            if found == n: return SR[i + 1].strip()
            i = j
        i += 1
W = 'roadmaps/action-framework-conversion/workspace/'; H = W + 'history/adopted-drafts/'
FW = 'openspec-kit2/framework.md'; SC = 'openspec-kit2/schema/action-schema.md'
IR = 'openspec-kit2/docs/infrastructure-requirements.md'
def text(p): return open(p, encoding='utf-8').read()
rows = []
def want(path, s, n=1, label=''): rows.append((path, s, n, label))
# Draft edits (SR §4.2 to §8.3): once in the moved draft and once in framework.md.
drafts = [
 ('frame', 'An owner decision or permission that remains is not a blocker: the action stops for it only at a step whose `Stop` permits it;'),
 ('frame', 'Which steps may stop for it: only a step whose `Stop` permits (schema §4, A4a, 2026-11;'),
 ('frame', 'An owner decision, permission or direction needed at a step whose `Stop` does not permit a stop is recorded as an open line too, and leaves by this route.'),
 ('frame', 'Schema §4, where a step may stop (A4a, 2026-11).'),
 ('change', 'unless an open item routed to it is an owner question for that stop; then the stop asks it (schema §4).'),
 ('change', 'the approval stop is not re-asked when unchanged (owner, AU2), except for an owner question routed to it (schema §4; A4a, 2026-11);'),
 ('frame', 'it is distinct from an owner decision or permission that remains, which is not a blocker (below), and a blocker'),
 ('frame', 'a lone remaining owner decision is not the blocked route: it is asked at a step whose `Stop` permits it, or recorded as an open line (schema §4; A4a, 2026-11).'),
 ('rules', '(`blocked` to `review.dispose`; a worker returns the blocker to its caller with its result)'),
 ('frame', first('### 5.1')),
 ('frame', "Each proof's result is one terminal result: passed; delegated, naming the accepted source and its result;"),
 ('planning', first('### 5.3')),
 ('planning', "none for stable local evidence), each source's date or version, applicability and limitation, what each source influenced"),
 ('planning', 'and labels each observation exploratory or confirmatory: confirmatory only when its claim, conditions and criteria were frozen before the result was known.'),
 ('planning', 'The Context field names `idea-ledger` only because the parser reads one record in a contingency;'),
 ('planning', '    - writes `idea-ledger`: sequencing decision entry (single change, and why; on a correction that left the sequence with one item,'),
 ('planning', '    - writes `idea`: on a correction that left the sequence with one item, the artifact rewritten without the sequence it carried (write: update);'),
 ('planning', "A4a (2026-11): the replacement is that route's own write on `idea`,"),
]
# SR §13.3 and §13.4 replaced these in framework.md; the frozen drafts keep them.
superseded = {s for f, s in drafts if f == 'frame' and any(s in o or o in s for o in [first('### 13.3', k) for k in (0, 2, 4)] + [first('### 13.4', k) for k in (0, 2)])}
for f, s in drafts: want(H + f + '.md', s); want(FW, s, 0 if s in superseded else 1, 'SR §13 OLD' if s in superseded else '')
want(FW, 'The preamble topics below are stated once for every action and never per action. Each carries Status, Summary, Statement and Kit source.', label='SR §9 intro')
want(FW, "the target document's own form", 0, 'SR §2'); want(H + 'change.md', "the target document's own form", 0, 'SR §2')
# Schema (SR §3, §4.1, §4.4, §6, §8.1).
for s in [first('### 3.1'), 'A record that a terminal route may leave unwritten carries a `when:` part (§5).', first('### 3.2'),
          first('### 4.1'), 'unless an open item routed to it is an owner question for that stop (§4, where a step may stop).',
          '### review (owner, 2026-10-26; a field on steps earlier that day, a step type since the evening)\n',
          '### 3a. Findings and the review entry (owner, 2026-10-26)\n', '**Route commands (owner, 2026-10-26).**',
          '## 6b. Corrections re-enter as findings (owner, 2026-10-26)\n', '**Intent (owner, 2026-10-26).**',
          '**Statement style (owner, 2026-10-26).**', first('### 6.2'),
          'A contingency that names two records names the same entry and property on each, and both declare it.',
          first('### 6.4'), '- Where a step may stop: settled 2026-11-02', '- Two-record contingencies:',
          "- A conditional record's earlier version:", 'So is the removal of an earlier version of a conditional record when the route leaves its condition unmet:',
          "Removing an earlier version of a conditional record whose condition did not hold on this run is the route's own write, not the record (§5)."]:
    want(SC, s)
want(SC, 'draft wording', 0)
# Distillations (SR §1).
P, F = W + 'conversion/planning/distillation.md', W + 'conversion/frame/distillation.md'
want(P, "which the action's `review-sequence` step then reviews"); want(P, "is reviewed by the action's `review-sequence` step before the sequence is treated as stable")
want(F, 'after the six judgment steps leave no open line'); want(F, "the proposal's and design's share of that artifact check is `solution-follows`'s")
want(F, "review-chain`'s", 0); want(F, '`review-plan` leave', 0)
# Mapping lines, history README, pointers (SR §10).
for n, f in enumerate(['planning', 'frame', 'rules', 'change']): want(H + f + '.mapping.md', first('### 10.1', n))
want(H + 'README.md', '# Adopted drafts')
want(W + 'README.md', '| `drafts/`, `drafts.md` | The drafts not yet adopted into `framework.md` and their mapping files (none since A4a), and the 2026-10-19 reference drafts. |')
want(W + 'README.md', '| `history/adopted-drafts/` | The planning, frame, change and rules drafts and their mapping files, as A4a adopted them into `framework.md`. |')
want('openspec-kit2/README.md', '- `/drafts` shows any conversion drafts not yet adopted, from')
for s in ['preamble `open-items` in `framework.md`)', '`framework.md`); planning writes', 'preamble `record-header` in `framework.md`)']: want(IR, s)
# Records (SR §11).
HO, ST = W + 'HANDOFF.md', W + 'STATUS.md'
want(HO, 'Since A4a (2026-11) it holds the adopted rules, Facts, Commands, profiles and preamble')
want(HO, "- **Rules:** `framework.md`'s Rules, adopted from `drafts/rules.md` (now `history/adopted-drafts/`) by A4a;")
want(HO, 'Adopted into `framework.md` by A4a (2026-11). The files named below are now in `history/adopted-drafts/`, each with its mapping file:')
want(HO, 'Numbered for reference; 43 items.'); want(HO, first('### 11.2a'))
want(ST, '## Adoption into framework.md (2026-11, roadmap item A4a)')
# Change Review round 1 corrections (SR §12): NEW once, replaced OLD 0; the frozen copies keep the adopted wording.
for n in (3, 5): want(FW, first('### 12.1', n), label='SR §12.1')
want(FW, first('### 12.1', 1), 0, 'SR §12.1, replaced by §13.5')
for s in ['Otherwise stop only when a required decision or permission is missing (a stop)', 'approval required (one named owner permission']:
    want(FW, s, 0, 'SR §12.1 OLD'); want(H + 'rules.md', s, 1, 'SR §12.1 frozen')
want(SC, first('### 12.2'), label='SR §12.2'); want(SC, 'governed path; it is not a stop', label='SR §12.2')
want(SC, 'stops there, asks, and continues with the answer. A step whose own', label='SR §12.2')
want(FW, first('### 12.3', 1), label='SR §12.3'); want(FW, first('### 12.3', 0) + '\n', 0, 'SR §12.3 OLD')
want(H + 'planning.md', first('### 12.3', 0) + '\n', 1, 'SR §12.3 frozen')
want(H + 'README.md', first('### 12.4'), label='SR §12.4')
# The owner's blocker correction (SR §13): NEW once, replaced OLD 0; the frozen drafts keep the adopted wording.
want(SC, first('### 13.1'), label='SR §13.1'); want(SC, first('### 13.2', 1), label='SR §13.2'); want(SC, first('### 13.2', 0), 0, 'SR §13.2 OLD')
# §13.5's OLD is §12.1's post-adoption text, so only §13.3 and §13.4 have a frozen copy to keep.
for h, ks, fr in [('### 13.3', (0, 2, 4), 'frame'), ('### 13.4', (0, 2), 'frame'), ('### 13.5', (0,), None)]:
    for k in ks:
        sr = 'SR §' + h[4:]; want(FW, first(h, k + 1), label=sr); want(FW, first(h, k), 0, sr + ' OLD')
        if fr: want(H + fr + '.md', first(h, k), 1, sr + ' frozen')
for path in (SC, FW):
    for s in ('records the need as an', 'recorded as an open line', 'becomes an open line'): want(path, s, 0, 'SR §13 open-line')
want(ST, 'the need is a blocker that `review.dispose` routes to the earliest', label='SR §13.6'); want(ST, 'the need is an open line that', 0, 'SR §13.6 OLD')
want(H + 'README.md', first('### 13.6'), label='SR §13.6')
fails = 0
for p, s, n, label in rows:
    c = text(p).count(s); ok = c == n; fails += not ok
    print(f"{'ok ' if ok else 'BAD'} {c}/{n} {p} :: {(label + ' ') if label else ''}{s.strip()[:70].rstrip()}")
# HANDOFF §c marks: each once on its own item's line.
marks = {'14': 'Shared-rule part done 2026-11 (A4a)', '23': 'Schema wording done 2026-11 (A4a); the parser stays with C1.',
         '24': 'Schema wording and invariant done 2026-11 (A4a)', '26': '*Done 2026-11 (A4a).*', '27': '*Done 2026-11 (A4a).*',
         '42': '*Done 2026-11 (A4a): schema §4 and §6, `blocked-route`, `findings-route` and `owner.continue-or-stop`; at any other step the need is a blocker (owner, 2026-11-03).*'}
lines = text(HO).split('\n')
for k, m in marks.items():
    on = [l for l in lines if l.startswith(k + '. ')]; ok = len(on) == 1 and on[0].endswith(m) or (len(on) == 1 and m in on[0])
    fails += not ok; print(f"{'ok ' if ok else 'BAD'} HANDOFF item {k} mark")
i42 = next(i for i, l in enumerate(lines) if l.startswith('42. ')); ok = lines[i42 + 1].startswith('43. '); fails += not ok
print(f"{'ok ' if ok else 'BAD'} HANDOFF item 43 follows item 42")
# Residue greps (proposal, Automated Evidence 4).
def grep_c(pattern, path, extra=()):
    r = subprocess.run(['grep', '-c', *extra, pattern, path], capture_output=True, text=True); return int(r.stdout.strip() or 0)
def surviving(path, group):
    out, g = [], None
    for l in text(path).split('\n'):
        if l.startswith('#### '): g = l
        if l.startswith('**Surviving statement.**') and g and re.match(r'#### ' + group + r' ', g): out.append(l)
    return out
for g in ['G17', 'G21']:
    c = sum('review.sequence' in l for l in surviving(P, g)); fails += c != 0; print(f"{'ok ' if c == 0 else 'BAD'} {c}/0 {g} surviving statement names review.sequence")
r = subprocess.run(['grep', '-n', r"A4a's\|for A4a", FW, SC], capture_output=True, text=True)
fails += bool(r.stdout); print(f"{'ok ' if not r.stdout else 'BAD'} grep -n \"A4a's|for A4a\" framework.md schema: {r.stdout.strip() or 'nothing'}")
c = grep_c(r'an action without a route asks the owner\|is a stop in the action, not the blocked route\|distinct from a stop, where one named', FW)
fails += c != 0; print(f"{'ok ' if c == 0 else 'BAD'} {c}/0 old stop wording in framework.md")
c = grep_c(r'drafts/change.md\|drafts/frame.md', IR); fails += c != 0; print(f"{'ok ' if c == 0 else 'BAD'} {c}/0 draft pointers in infrastructure-requirements.md")
bt = [(SC, 1)] + [(p, 0) for p in [FW, P, F, HO, ST, W + 'README.md', 'openspec-kit2/README.md', IR]] + \
     [(H + f, 0) for f in sorted(__import__('os').listdir(H))]
for p, n in bt:
    c = grep_c('\\\\`', p); fails += c != n; print(f"{'ok ' if c == n else 'BAD'} {c}/{n} escaped backticks in {p}")
print(f"\n{len(rows) + len(marks) + 1 + 2 + 3 + len(bt)} checks; {fails} failed")
sys.exit(1 if fails else 0)
