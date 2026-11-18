import json,sys
# usage: show.py file.jsonl [maxchars]
mx=int(sys.argv[2]) if len(sys.argv)>2 else 2000
for l in open(sys.argv[1]):
    try: e=json.loads(l)
    except: continue
    if e.get('type')=='message_end':
        m=e['message']
        if m['role']=='assistant':
            u=m.get('usage',{})
            for c in m['content']:
                if c['type']=='text': print('TEXT:',c['text'][:mx])
                elif c['type']=='toolCall': print('TOOL:',c['name'],json.dumps(c['arguments'])[:400])
                elif c['type']=='thinking': print('THINK:',c.get('thinking','')[:300])
            print('  [model=%s thinking=%s in=%s cacheRead=%s cacheWrite=%s]'%(m.get('model'),m.get('thinkingLevel'),u.get('input'),u.get('cacheRead'),u.get('cacheWrite')))
        elif m['role']=='toolResult':
            t=''.join(c.get('text','') for c in m['content'] if c['type']=='text')
            print('RESULT:',t[:300].replace('\n','\\n'))
