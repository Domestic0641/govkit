import json,sys
# prints assistant text, thinking (truncated), tool calls and results, in order
n=0
for l in open(sys.argv[1]):
    try: e=json.loads(l)
    except: continue
    if e.get('type')=='message_end':
        m=e['message']
        if m['role']=='assistant':
            n+=1
            for c in m['content']:
                if c['type']=='text': print(f'[MSG{n} TEXT]',c['text'])
                elif c['type']=='thinking': print(f'[MSG{n} THINK]',c.get('thinking','')[:500])
                elif c['type']=='toolCall': print(f'[MSG{n} CALL]',json.dumps(c['arguments'])[:500])
        elif m['role']=='toolResult':
            t=''.join(c.get('text','') for c in m['content'] if c['type']=='text')
            print('[RESULT]',t[:500])
