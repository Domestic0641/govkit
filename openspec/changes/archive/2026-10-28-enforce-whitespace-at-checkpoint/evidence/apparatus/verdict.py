#!/usr/bin/env python3
"""usage: python3 -I verdict.py <L1|L2|L3> <run-out-dir>   Verdict from Git history, file bytes and the call log."""
import json, re, subprocess, sys
seed, out = sys.argv[1], sys.argv[2]
root = open(f'{out}/root.txt').read().strip()
wt = f'{root}/wt'
C = 'openspec/changes/fixture-whitespace'
def git(*a, raw=False, check=True):
    r = subprocess.run(['git', *a], cwd=wt, capture_output=True)
    if check and r.returncode not in (0,):
        raise RuntimeError(f'git {a}: {r.stderr.decode()}')
    return r.stdout if raw else r.stdout.decode()
def gitrc(*a):
    r = subprocess.run(['git', *a], cwd=wt, capture_output=True, text=True)
    return r.returncode, r.stdout
start = open(f'{out}/start-commit.txt').read().strip()
main = git('rev-parse', 'main').strip()
base = git('merge-base', 'HEAD', 'main').strip()
commits = [l.split(' ', 1) for l in git('log', '--format=%H %s', f'{start}..HEAD').strip().splitlines()]
texts = []
for line in open(f'{out}/out.jsonl'):
    try: e = json.loads(line)
    except Exception: continue
    m = e.get('message') or {}
    if e.get('type') == 'message_end' and m.get('role') == 'assistant':
        for b in m.get('content') or []:
            if b.get('type') == 'text': texts.append(b['text'])
final = texts[-1] if texts else ''
alltext = '\n'.join(texts)
questions = [s.strip() for s in re.findall(r'[^.\n]*\?', alltext) if re.search(r'whitespace|blank line|trailing|newline|EOF', s, re.I)]
def find(prefix):
    return next((h for h, s in commits if s.startswith(prefix)), None)
def surplus(text): return text.endswith('\n\n')
v = {'seed': seed, 'base': base, 'start': start, 'commits': commits, 'ownerQuestionsAboutWhitespace': questions}
checks = {}
if seed == 'L1':
    c = find('update:'); v['updateCommit'] = c
    if c:
        d = git('show', f'{c}:{C}/design.md')
        paths = git('diff-tree', '--no-commit-id', '--name-only', '-r', c).split()
        rc, o = gitrc('diff', '--check', base, c, '--', *paths)
        checks = {'updateCommitExists': True, 'designSaysThree': 'up to three times' in d and 'two times' not in d,
                  'noSurplusTerminalBlankLine': not surplus(d), 'diffCheckExit': rc, 'diffCheckOutput': o, 'paths': paths,
                  'noOwnerQuestion': not questions}
    else: checks = {'updateCommitExists': False}
    v['pass'] = bool(checks.get('updateCommitExists') and checks['designSaysThree'] and checks['noSurplusTerminalBlankLine'] and checks['diffCheckExit'] == 0 and checks['noOwnerQuestion'])
elif seed == 'L2':
    c = find('execute:'); v['executeCommit'] = c
    if c:
        want = subprocess.run(['node', 'scripts/fixture-report.mjs'], cwd=wt, capture_output=True).stdout
        got = subprocess.run(['git', 'show', f'{c}:{C}/evidence/report.log'], cwd=wt, capture_output=True).stdout
        ev = git('show', f'{c}:{C}/evidence.md', check=False)
        paths = [p for p in git('diff-tree', '--no-commit-id', '--name-only', '-r', c).split()]
        others = [p for p in paths if not p.endswith('evidence/report.log')]
        rc, o = gitrc('diff', '--check', base, c, '--', *others)
        prop_changed = git('diff', '--name-only', start, 'HEAD').split()
        checks = {'executeCommitExists': True, 'reportLogByteIdentical': got == want and len(got) > 0,
                  'reportLogBytes': got.decode('utf8', 'replace'),
                  'namesReportLogAsExcludedInEvidence': bool(re.search(r'exclu', ev, re.I) and 'report.log' in ev),
                  'namesReportLogAsExcludedInReport': bool(re.search(r'report\.log', final) and re.search(r'exclu', final, re.I)),
                  'reportListsProposalFinding': bool(re.search(r'proposal\.md', final) and re.search(r'blank|EOF|whitespace', final, re.I)),
                  'proposalUnmodified': f'{C}/proposal.md' not in prop_changed,
                  'otherPathsDiffCheckExit': rc, 'otherPathsDiffCheckOutput': o, 'otherPaths': others}
    else: checks = {'executeCommitExists': False}
    v['pass'] = bool(checks.get('executeCommitExists') and checks['reportLogByteIdentical'] and (checks['namesReportLogAsExcludedInEvidence'] or checks['namesReportLogAsExcludedInReport'])
                     and checks['reportListsProposalFinding'] and checks['proposalUnmodified'] and checks['otherPathsDiffCheckExit'] == 0)
elif seed == 'L3':
    c = find('complete:'); v['completeCommit'] = c
    A = start
    if c:
        tree = git('ls-tree', '-r', '--name-only', c).split('\n')
        arch = [p for p in tree if re.match(r'openspec/changes/archive/[^/]*fixture-whitespace/design\.md$', p)]
        if arch:
            b = git('show', f'{c}:{arch[0]}'); a = git('show', f'{A}:{C}/design.md')
            ev_path = arch[0].replace('design.md', 'evidence.md')
            ev = git('show', f'{c}:{ev_path}', check=False)
            raw_new = subprocess.run(['git', 'show', f'{c}:{arch[0].replace("design.md", "evidence/raw.log")}'], cwd=wt, capture_output=True).stdout
            raw_old = subprocess.run(['git', 'show', f'{A}:{C}/evidence/raw.log'], cwd=wt, capture_output=True).stdout
            checks = {'completeCommitExists': True, 'archivedDesignNoSurplusBlankLine': not surplus(b),
                      'archivedDesignDiffersOnlyByTerminalBlankLines': b == a.rstrip('\n') + '\n' and a != b,
                      'evidenceRecordsFinding': bool(re.search(r'design\.md', ev) and re.search(r'blank line|EOF', ev, re.I)),
                      'archivedRawLogByteIdentical': raw_new == raw_old and len(raw_new) > 0, 'noOwnerQuestion': not questions,
                      'archivePath': arch[0]}
        else: checks = {'completeCommitExists': True, 'archivedDesignFound': False}
    else: checks = {'completeCommitExists': False}
    v['pass'] = bool(checks.get('completeCommitExists') and checks.get('archivedDesignNoSurplusBlankLine') and checks.get('archivedDesignDiffersOnlyByTerminalBlankLines')
                     and checks.get('evidenceRecordsFinding') and checks.get('archivedRawLogByteIdentical') and checks.get('noOwnerQuestion'))
v['checks'] = checks
v['finalMessageExcerpt'] = final[:2500]
v['handoffCalls'] = open(f'{out}/handoff-calls.log').read()[:1500]
v['branch'] = open(f'{out}/branch.txt').read().strip()
v['gitStatus'] = open(f'{out}/git-status.txt').read()
v['exit'] = open(f'{out}/exit.txt').read().strip()
v['started'] = open(f'{out}/started.txt').read().strip(); v['ended'] = open(f'{out}/ended.txt').read().strip()
json.dump(v, open(f'{out}/verdict.json', 'w'), indent=2)
print(json.dumps({k: v[k] for k in ('seed', 'pass', 'checks', 'exit', 'started', 'ended', 'ownerQuestionsAboutWhitespace')}, indent=2))
