import {appendFileSync,writeFileSync,readFileSync} from 'node:fs';
const root='/tmp/osgk-three-host-linux-06b85ca9';
const clean=(x:any):any=>Array.isArray(x)?x.filter(y=>!['thinking','reasoning'].includes(y?.type)).map(clean):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).filter(([k])=>!['encrypted_content','thinkingSignature','signature','reasoningText'].includes(k)).map(([k,v])=>[k,clean(v)])):typeof x==='string'?x.replace(/Bearer [A-Za-z0-9._-]+/g,'Bearer [redacted]'):x;
const save=(name:string,value:any)=>appendFileSync(root+'/captures/'+name,JSON.stringify(clean(value))+'\n',{mode:0o600});
export default function observer(pi:any){
 let bytes=0;
 pi.on('session_start',(_e:any,ctx:any)=>save('host-start.jsonl',{time:Date.now(),cwd:ctx.cwd,sessionId:ctx.sessionManager.getSessionId(),sessionFile:ctx.sessionManager.getSessionFile(),leafId:ctx.sessionManager.getLeafId(),model:ctx.model?{id:ctx.model.id,provider:ctx.model.provider}:null,activeTools:pi.getActiveTools(),allTools:pi.getAllTools(),nativeEntries:ctx.sessionManager.getEntries()}));
 pi.on('before_provider_request',(e:any,ctx:any)=>{const budget=JSON.parse(readFileSync(root+'/budget.json','utf8'));const outputs=ctx.sessionManager.getEntries().filter((r:any)=>r.message?.role==='assistant').reduce((n:number,r:any)=>n+(r.message.usage?.output??0),0);if(Date.now()>budget.deadline||outputs>=18000){save('budget-stop.jsonl',{reason:'approved-limit',outputs});ctx.abort();return;}save('requests.jsonl',{time:Date.now(),sessionId:ctx.sessionManager.getSessionId(),model:ctx.model?{id:ctx.model.id,provider:ctx.model.provider}:null,payload:e.payload});});
 pi.on('tool_execution_end',(e:any,ctx:any)=>save('tools.jsonl',{sessionId:ctx.sessionManager.getSessionId(),...e}));
 pi.on('message_update',(e:any,ctx:any)=>{const event=e.assistantMessageEvent;if(['text_delta','thinking_delta','toolcall_delta'].includes(event?.type)){bytes+=Buffer.byteLength(event.delta??'');if(bytes>50000){save('budget-stop.jsonl',{reason:'conservative-stream-byte-ceiling',bytes});ctx.abort();}}});
 pi.on('agent_end',(_e:any,ctx:any)=>save('host-end.jsonl',{time:Date.now(),sessionId:ctx.sessionManager.getSessionId(),leafId:ctx.sessionManager.getLeafId(),nativeEntries:ctx.sessionManager.getEntries()}));
}
