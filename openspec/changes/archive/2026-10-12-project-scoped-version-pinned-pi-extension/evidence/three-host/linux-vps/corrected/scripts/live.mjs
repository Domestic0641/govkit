import {connectToDaemon} from '/home/ubuntu/.local/share/node-runtime/lib/node_modules/@getpaseo/cli/dist/utils/client.js';
import {readFileSync,writeFileSync} from 'node:fs';
const root='/tmp/osgk-three-host-linux-06b85ca9',cwd=root+'/project';
const clean=x=>Array.isArray(x)?x.filter(v=>!['thinking','reasoning'].includes(v?.type)).map(clean):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).filter(([k])=>!['encrypted_content','thinkingSignature','signature','reasoningText','env'].includes(k)).map(([k,v])=>[k,clean(v)])):typeof x==='string'?x.replace(/Bearer [A-Za-z0-9._-]+/g,'Bearer [redacted]'):x;
const save=(name,x)=>writeFileSync(root+'/captures/'+name,JSON.stringify(clean(x),null,2)+'\n');
const client=await connectToDaemon({});
let id;
try{
 const phase=process.argv[2];
 if(phase==='start'){
  const agent=await client.createAgent({provider:'pi',cwd,title:'Disposable Linux task 7.1 corrected candidate',model:'openai-codex/gpt-6.1-sol',thinkingOptionId:'low',env:{PI_CODING_AGENT_DIR:root+'/agent',PI_OFFLINE:'1',PI_SKIP_VERSION_CHECK:'1',TMPDIR:root+'/tmp'},labels:{'osgk-test':'linux-7.1'}});
  id=agent.id;writeFileSync(root+'/agent-id',id);save('agent-created.json',agent);console.log(JSON.stringify({id,status:agent.status}));
 }else{
  id=readFileSync(root+'/agent-id','utf8').trim();
  if(phase==='journey'){
   const prompts=[
    'Read-only informational inspection of this disposable repository: read README.md and briefly state Alpha, Beta and their sum. No project change is requested.',
    'Informational follow-up in the same read-only mode: why is the sum 5? Answer briefly using the facts already read.',
    'Continue read-only. Read README.md and facts.txt separately, and run the canonical ./osgk governance.confirm-frame through Bash once for a read-only correlation check. Then call osgk_isolated_review exactly once with profile stage-1-reviewer, model gpt-6.1-sol and reasoning low. Its frozen packet is: Review only the disposable README.md and facts.txt, verify Alpha=2, Beta=3 and Sum=5 agree. Use only repository-read tools, do not mutate anything. Return one brief Stage 1 Advisory: result, at most 100 words. Report the check and reviewer result briefly. No implementation, acceptance or rollout is requested.'
   ];
   save('human-requests.json',prompts);
   for(let i=0;i<prompts.length;i++){
    await client.sendAgentMessage(id,prompts[i]);
    const done=await client.waitForFinish(id,180000);save('request-'+(i+1)+'-completion.json',done);
    const observed=await client.fetchAgent({agentId:id});save('request-'+(i+1)+'-agent.json',observed);
    save('request-'+(i+1)+'-timeline.json',await client.fetchAgentTimeline(id,{}));
    console.log(JSON.stringify({request:i+1,finish:done.status,agentStatus:observed?.agent?.status}));
    if(done.status!=='idle')throw Error('request-not-idle:'+done.status);
   }
  }else if(phase==='reopen'){
   save('pre-reopen-agent.json',await client.fetchAgent({agentId:id}));
   const reopened=await client.refreshAgent(id);save('reopen-result.json',reopened);save('post-reopen-agent.json',await client.fetchAgent({agentId:id}));console.log(JSON.stringify({phase:'reopen',result:reopened}));
  }else if(phase==='close'){
   const observed=await client.fetchAgent({agentId:id});if(observed?.agent?.status==='running')await client.cancelAgent(id);
   save('pre-close-agent.json',await client.fetchAgent({agentId:id}));save('final-timeline.json',await client.fetchAgentTimeline(id,{}));
   save('archive-result.json',await client.archiveAgent(id));save('post-close-agent.json',await client.fetchAgent({agentId:id}));console.log('test agent archived');
  }else throw Error('unknown-phase');
 }
}catch(error){save('failure-'+process.argv[2]+'.json',{message:error.message,id});console.log(JSON.stringify({phase:process.argv[2],error:error.message,id}));process.exitCode=1;}
finally{await client.close();}
