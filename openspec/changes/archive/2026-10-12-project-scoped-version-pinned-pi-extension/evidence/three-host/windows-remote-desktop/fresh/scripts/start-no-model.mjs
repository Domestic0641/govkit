import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
const root='C:/Users/pbimillard1/Dev/temp/osgk-task-7-3-ee006c39/fresh';
const cli=process.env.USERPROFILE.replaceAll('\\','/')+'/AppData/Local/Programs/Paseo/resources/app.asar/node_modules/@getpaseo/cli/dist/utils/client.js';
const {connectToDaemon}=await import(pathToFileURL(cli));
const client=await connectToDaemon({target:{kind:'instance',home:process.env.USERPROFILE.replaceAll('\\','/')+'/.paseo'}});
try {
 const agent=await client.createAgent({provider:'pi',cwd:root+'/project',title:'Disposable remote-desktop fresh-session qualification (no model)',model:'openai-codex/gpt-6.1-sol',thinkingOptionId:'low',env:{PI_CODING_AGENT_DIR:root+'/agent',PI_OFFLINE:'1',PI_SKIP_VERSION_CHECK:'1'},labels:{'osgk-test':'remote-desktop-fresh-7.3'}});
 fs.writeFileSync(root+'/captures/agent-created.json',JSON.stringify(agent,(k,v)=>k==='env'?undefined:v,2)+'\n');
 fs.writeFileSync(root+'/agent-id',agent.id);
 console.log(JSON.stringify({id:agent.id,status:agent.status,cwd:agent.cwd,noPromptSent:true}));
} finally {await client.close();}
