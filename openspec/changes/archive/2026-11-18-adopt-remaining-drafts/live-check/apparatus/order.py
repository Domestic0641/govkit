import json,sys
# prints, in event order: assistant messages with their tool calls, and tool execution start/end
n=0
for l in open(sys.argv[1]):
    try: e=json.loads(l)
    except: continue
    t=e.get('type')
    if t=='message_end' and e['message']['role']=='assistant':
        n+=1; m=e['message']
        calls=[(c['name'],json.dumps(c['arguments'])[:110]) for c in m['content'] if c['type']=='toolCall']
        txt=' '.join(c['text'] for c in m['content'] if c['type']=='text')[:160].replace('\n',' ')
        print(f'MSG{n} [{m.get("model")}/{m.get("thinkingLevel")}] text="{txt}" calls={len(calls)}')
        for c in calls: print('   call',c)
    elif t in('tool_execution_start','tool_execution_end'):
        a=e.get('args') or {}
        print('  ',t.replace('tool_execution_',''),e.get('toolName'),e.get('toolCallId','')[-6:],json.dumps(a)[:80] if t.endswith('start') else ('ERR' if e.get('isError') else 'ok'))
