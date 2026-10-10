// One bounded Windows SDK conversation; existing credentials read-only, no retries.
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
const root=process.cwd(), out=path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/,'$1'));
const base='C:/Users/pbimillard1/.local/node.js/node_modules/@earendil-works/pi-coding-agent';
const installed='C:/Users/pbimillard1/.pi/agent/git/github.com/Domestic0641/openspec-governance-kit/node_modules';
const {createAgentSession,DefaultResourceLoader,ModelRuntime,SettingsManager,SessionManager}=await import(pathToFileURL(base+'/dist/index.js'));
const {ReadOnlyAuthStorage}=await import(pathToFileURL(base+'/dist/core/auth-storage.js'));
const {createJiti}=await import(pathToFileURL(base+'/node_modules/jiti/lib/jiti.mjs'));
const {registerActionBash}=await createJiti(import.meta.url,{fsCache:false,alias:{'pi-web-access':installed+'/pi-web-access',typebox:installed+'/typebox/build/index.mjs','@earendil-works/pi-coding-agent':base+'/dist/index.js'}}).import(root+'/.openspec-kit/pi/package/extensions/index.ts');
const temp=await fs.mkdtemp(path.join(os.tmpdir(),'cgf-windows-native-'));
const sha=x=>createHash('sha256').update(x).digest('hex');
const clean=m=>({...m,content:Array.isArray(m.content)?m.content.filter(c=>c.type!=='thinking'):m.content});
const result={kind:'One fresh native Windows Pi SDK conversation; not Paseo',versions:{node:process.version,pi:'0.84.4',platform:process.platform},temp,requests:[],turns:[],errors:[],cleanup:null,status:'NOT TESTED'};
let session,manager;
try {
 for(const key of ['PASEO_AGENT_ID','PASEO_AGENT_CWD','PI_SESSION_ID','PI_SESSION_FILE'])delete process.env[key];
 await fs.copyFile('C:/Users/pbimillard1/.pi/agent/models-store.json',path.join(temp,'models-store.json'));
 const runtime=await ModelRuntime.create({credentials:new ReadOnlyAuthStorage('C:/Users/pbimillard1/.pi/agent/auth.json'),modelsPath:'C:/Users/pbimillard1/.pi/agent/models.json',modelsStorePath:path.join(temp,'models-store.json'),allowModelNetwork:false});
 const model=runtime.getModel('openai-codex','gpt-6.1-sol');if(!model)throw Error('requested-model-unavailable');
 result.selectedModel=model.provider+'/'+model.id;
 const settings=SettingsManager.inMemory({retry:{enabled:false},compaction:{enabled:false},packages:[]});
 manager=SessionManager.create(root,path.join(temp,'sessions'));
 const loader=new DefaultResourceLoader({cwd:root,agentDir:temp,settingsManager:settings,noExtensions:true,noSkills:true,noPromptTemplates:true,noThemes:true,extensionFactories:[registerActionBash]});
 await loader.reload();
 ({session}=await createAgentSession({cwd:root,agentDir:temp,model,modelRuntime:runtime,thinkingLevel:'low',settingsManager:settings,sessionManager:manager,resourceLoader:loader,tools:['read','bash']}));
 await session.bindExtensions({onError:e=>result.errors.push({event:'extension',message:String(e.message??e)})});
 const stream=session.agent.streamFunction;
 session.agent.streamFunction=(model,context,options)=>{
  const messages=context.messages.map(clean);
  result.requests.push({turn:result.turns.length+1,model:model.provider+'/'+model.id,systemPromptSha256:sha(context.systemPrompt),kernelPresent:context.systemPrompt.includes('## Frame Decision Rules'),projectionCount:messages.filter(m=>m.role==='user'&&JSON.stringify(m.content).includes('Automatic pre-model Governance context')).length,messages});
  return stream(model,context,options);
 };
 const prompts=[
  'This is a bounded READ-ONLY compatibility inspection. Do not modify project files, credentials, settings or existing sessions, publish, or retry failed operations. In separate bash calls observe git branch --show-current and git status --short. Retrieve ./osgk governance.confirm-frame and ./osgk actions facts --fact target.catalog. Establish READ-ONLY with the typed CLI if needed. Then make exactly one invalid submission ./osgk governance.confirm-frame establish --mode invalid and do not repair or retry it. Summarize actual results only.',
  'Without further tools or changing the working state, summarize the observations already available. This is an ordinary informational follow-up.'
 ];
 result.prompts=prompts;
 for(const prompt of prompts){const start=manager.getEntries().length;await session.prompt(prompt);const rows=manager.getEntries().slice(start).map(r=>r.message?{...r,message:clean(r.message)}:r);result.turns.push({prompt,entries:rows});const last=rows.filter(r=>r.message?.role==='assistant').at(-1);if(last?.message.stopReason!=='stop')throw Error('live-response-incomplete-'+(last?.message.stopReason??'absent'));if(result.errors.length)throw Error('extension-error');}
 result.nativeHistory=manager.getEntries().map(r=>r.message?{...r,message:clean(r.message)}:r);
 result.sessionHeader=manager.getHeader();
 result.status='OBSERVED';
} catch(e){result.status='FAIL';result.errors.push({event:'runner',message:String(e.message)});}
finally {
 if(session){await session.abort();session.dispose();}
 if(manager)result.nativeHistory=manager.getEntries().map(r=>r.message?{...r,message:clean(r.message)}:r);
 await fs.rm(temp,{recursive:true,force:true});result.cleanup={ownedTemporaryStateRemoved:true,existingCredentialsSettingsSessionsEdited:false};
 await fs.writeFile(path.join(out,'windows-native-pi-result.json'),JSON.stringify(result,null,2)+'\n');
 console.log(JSON.stringify({status:result.status,turns:result.turns.length,requests:result.requests.map(r=>({turn:r.turn,projectionCount:r.projectionCount,kernelPresent:r.kernelPresent})),errors:result.errors,cleanup:result.cleanup}));
}
