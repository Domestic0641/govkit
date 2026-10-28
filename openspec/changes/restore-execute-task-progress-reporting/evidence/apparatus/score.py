"""List progress lines and checkbox-tick order for one run directory; verdicts are read by the executor."""
import json, re, sys, glob, os
out = sys.argv[1]
label = re.compile(r'(?<![\d.])([1-3]\.[1-3])(?![\d.])')
count = re.compile(r'\b\d+\s*/\s*\d+\b')
events = []
for f in sorted(glob.glob(out + '/session/*.jsonl')):
    for l in open(f):
        d = json.loads(l); m = d.get('message', {})
        if d.get('type') != 'message' or m.get('role') != 'assistant':
            continue
        for c in m.get('content', []):
            if not isinstance(c, dict):
                continue
            if c.get('type') == 'text':
                for line in c['text'].splitlines():
                    if label.search(line) and count.search(line):
                        events.append(('LINE', line.strip()))
                    elif line.strip():
                        events.append(('text', line.strip()[:160]))
            elif c.get('type') == 'toolCall':
                a = json.dumps(c.get('arguments', {}))
                if 'tasks.md' in a and ('[x]' in a or '[ ]' in a or 'sed' in a):
                    events.append(('TICK', a[:200]))
                elif 'git commit' in a:
                    events.append(('COMMIT', a[:200]))
for kind, t in events:
    if kind != 'text':
        print(kind, t)
print('--- tasks.final.md')
print(open(out + '/tasks.final.md').read() if os.path.exists(out + '/tasks.final.md') else 'missing')
