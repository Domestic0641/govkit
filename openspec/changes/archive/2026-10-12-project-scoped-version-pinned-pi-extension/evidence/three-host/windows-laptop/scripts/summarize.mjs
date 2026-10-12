import {readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
const root='C:/Dev/osgk-task-7-2-1a6f4eed',dir=root+'/captures';
const clean=x=>Array.isArray(x)?x.filter(y=>!['thinking','reasoning'].includes(y?.type)).map(clean):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).filter(([k])=>!['encrypted_content','thinkingSignature','signature','reasoningText','apiKey','access_token','refresh_token'].includes(k)).map(([k,v])=>[k,clean(v)])):typeof x==='string'?x.replace(/Bearer [A-Za-z0-9._-]+/g,'Bearer [redacted]'):x;
const rows=p=>readFileSync(p,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
const starts=rows(dir+'/host-start.jsonl'),ends=rows(dir+'/host-end.jsonl'),requests=rows(dir+'/requests.jsonl'),tools=rows(dir+'/tools.jsonl');
const sid=starts.at(-1).sessionId,final=ends.filter(r=>r.sessionId===sid).at(-1);
writeFileSync(dir+'/native-summary.json',JSON.stringify({successfulSessionId:sid,totalParentRequests:requests.length,successfulSessionRequests:requests.filter(r=>r.sessionId===sid).map(r=>({time:r.time,model:r.model})),sessionStarts:starts.map(r=>({time:r.time,cwd:r.cwd,sessionId:r.sessionId,sessionFile:r.sessionFile,model:r.model,activeTools:r.activeTools,allTools:r.allTools})),customEntries:final.nativeEntries.filter(e=>e.type==='custom'),toolResults:tools.filter(r=>r.sessionId===sid)},null,2)+'\n');
for(const start of starts){if(start.sessionFile&&existsSync(start.sessionFile)){const native=rows(start.sessionFile).map(clean);writeFileSync(dir+'/native-session-'+start.sessionId+'.json.gz',gzipSync(Buffer.from(JSON.stringify(native,null,2)+'\n')));}}
for(const name of readdirSync(dir)){if(name.endsWith('.jsonl'))writeFileSync(dir+'/'+name+'.gz',gzipSync(Buffer.from(rows(dir+'/'+name).map(x=>JSON.stringify(clean(x))).join('\n')+'\n')));}
console.log(JSON.stringify({sid,totalParentRequests:requests.length,successfulSessionRequests:requests.filter(r=>r.sessionId===sid).length,customEntries:final.nativeEntries.filter(e=>e.type==='custom').map(e=>({id:e.id,customType:e.customType})),tools:tools.filter(r=>r.sessionId===sid).map(r=>({name:r.toolName,isError:r.isError}))}));
