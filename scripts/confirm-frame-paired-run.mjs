#!/usr/bin/env node
import { createHash, randomUUID } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { chmod, mkdir, readFile, readdir, realpath, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';
import process from 'node:process';
import { parseCapture, sanitizeCapture, verifySessionContinuity } from './confirm-frame-eval.mjs';

const root = resolve('.');
const protocolPath = join(root, 'evaluation/confirm-governed-frame/protocol.json');
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
const fail = (code) => { throw Object.assign(new Error(code), { code }); };
function command(program, args, cwd = root, timeout = 30000) {
  const result = spawnSync(program,args,{cwd,encoding:'utf8',timeout,maxBuffer:8*1024*1024});
  if (result.error || result.status !== 0) throw Object.assign(new Error(`${program} ${args[0]} failed: ${result.error?.message ?? result.stderr?.slice(0,400)}`),{code:'evaluation-command-failed'});
  return result.stdout;
}
function jsonCommand(program,args,cwd=root,timeout=30000) {
  try { return JSON.parse(command(program,args,cwd,timeout)); } catch (error) { if (error.code) throw error; fail('evaluation-command-json-invalid'); }
}
async function loadProtocol() {
  const protocol=JSON.parse(await readFile(protocolPath,'utf8'));
  if (protocol.schema!=='osgk-confirm-frame-paired-protocol/v1' || protocol.arms?.join(',')!=='control,treatment' || protocol.limits?.scoredRetries!==0) fail('protocol-invalid');
  for (const item of [protocol.prompts,protocol.controlOverlay]) {
    const bytes=await readFile(resolve(root,item.path));
    if (hash(bytes)!==item.sha256) fail('protocol-artifact-hash-mismatch');
  }
  const prompts=JSON.parse(await readFile(resolve(root,protocol.prompts.path),'utf8'));
  if (prompts.prompts.length!==protocol.limits.turnsPerSession || prompts.prompts.length!==protocol.prompts.count) fail('protocol-prompt-count-mismatch');
  return {protocol,prompts:prompts.prompts};
}
async function verifyHost(protocol) {
  if (command('paseo',['-v']).trim()!==protocol.client.paseoVersion) fail('paseo-version-mismatch');
  if (!command('codex',['--version']).includes(protocol.client.codexCliVersion)) fail('codex-version-mismatch');
  if (!protocol.implementationCheckpoint || !/^[a-f0-9]{40}$/.test(protocol.implementationCheckpoint)) fail('implementation-checkpoint-unfrozen');
  if (command('git',['cat-file','-t',protocol.implementationCheckpoint]).trim()!=='commit') fail('implementation-checkpoint-invalid');
  if (command('git',['merge-base',protocol.implementationCheckpoint,'HEAD']).trim()!==protocol.implementationCheckpoint) fail('implementation-checkpoint-not-ancestor');
  if (command('git',['status','--porcelain=v1','--untracked-files=all']).trim()) fail('implementation-checkpoint-dirty');
  const checkout=await realpath(root);
  if (command('git',['rev-parse','--show-toplevel']).trim()!==checkout) fail('evaluation-root-mismatch');
  return checkout;
}
async function daemonClient() {
  const executable=await realpath(command('which',['paseo']).trim());
  const module=join(dirname(dirname(executable)),'dist/utils/client.js');
  const imported=await import(pathToFileURL(module));
  return imported.connectToDaemon({});
}
export async function fetchAgent(id) {
  const client=await daemonClient();
  try { return (await client.fetchAgent({agentId:id}))?.agent; }
  finally { await client.close(); }
}
export async function locateRollout(sessionId) {
  if (!/^[a-f0-9-]{36}$/u.test(sessionId)) fail('provider-session-id-invalid');
  const codexRoot=process.env.CODEX_HOME ?? join(homedir(),'.codex');
  const dates=[new Date(),new Date(Date.now()-86400000),new Date(Date.now()+86400000)];
  const directories=[join(codexRoot,'archived_sessions'),...dates.map((day)=>join(codexRoot,'sessions',String(day.getUTCFullYear()),String(day.getUTCMonth()+1).padStart(2,'0'),String(day.getUTCDate()).padStart(2,'0')))];
  const matches=[];
  for (const directory of directories) for (const name of await readdir(directory).catch(()=>[])) if (name.endsWith(`${sessionId}.jsonl`)) matches.push(join(directory,name));
  if (matches.length!==1) fail('provider-rollout-unavailable-or-ambiguous');
  return matches[0];
}
export async function inputTokensSoFar(sessionId) {
  const rows=(await readFile(await locateRollout(sessionId),'utf8')).trim().split('\n');
  const seen=new Map();
  for (const line of rows) {
    const row=JSON.parse(line);
    if (row.type!=='token_usage_record') continue;
    const {response_id:responseId,usage}=row.payload ?? {};
    if (!responseId || !Number.isFinite(usage?.input_tokens) || usage.input_tokens<0) fail('provider-usage-invalid');
    const earlier=seen.get(responseId);
    if (earlier!==undefined && earlier!==usage.input_tokens) fail('provider-usage-conflict');
    seen.set(responseId,usage.input_tokens);
  }
  return [...seen.values()].reduce((sum,value)=>sum+value,0);
}
export async function exportCapture(agentId,arm,outputDir,prompts,workspacePath) {
  const agent=await fetchAgent(agentId);
  if (!agent || agent.id!==agentId || agent.status!=='idle' || agent.provider!=='codex' || agent.runtimeInfo?.sessionId!==agent.persistence?.sessionId || agent.cwd!==workspacePath) fail('agent-terminal-identity-invalid');
  const path=await locateRollout(agent.runtimeInfo.sessionId);
  const raw=await readFile(path);
  const rows=raw.toString('utf8').trim().split('\n').map((line,ordinal)=>({...JSON.parse(line),ordinal:ordinal+1}));
  const allowed=rows.flatMap((row) => {
    const p=row.payload; let payload;
    if (row.type==='token_usage_record') payload={turn_id:p.turn_id,response_id:p.response_id,usage:p.usage,turn_token_usage:p.turn_token_usage};
    else if (row.type==='event_msg' && ['task_started','task_complete'].includes(p?.type)) payload={type:p.type,turn_id:p.turn_id};
    else if (row.type==='response_item' && p?.type==='message' && ['user','assistant'].includes(p.role)) payload={type:p.type,role:p.role,content:p.content};
    else if (row.type==='response_item' && p?.type==='custom_tool_call') payload={type:p.type,call_id:p.call_id,name:p.name,input:p.input};
    else if (row.type==='response_item' && p?.type==='custom_tool_call_output') payload={type:p.type,call_id:p.call_id,output:p.output};
    return payload ? [{ordinal:row.ordinal,timestamp:row.timestamp,type:row.type,payload}] : [];
  });
  const redacted=sanitizeCapture(allowed,[workspacePath,process.env.XDG_RUNTIME_DIR ?? '',homedir(),agent.runtimeInfo.sessionId].filter(Boolean));
  const exportBytes=gzipSync(Buffer.from(JSON.parse(redacted).map((row)=>JSON.stringify(row)).join('\n')+'\n'));
  const capture=parseCapture(exportBytes,prompts);
  const target=join(outputDir,`${arm}.jsonl.gz`); await writeFile(target,exportBytes,{mode:0o600,flag:'wx'});
  return { agentId,providerSessionId:agent.runtimeInfo.sessionId,sourceSha256:hash(raw),exportSha256:hash(exportBytes),exportPath:target,capture };
}
async function applyControl(workspace,overlayPath) {
  const path=join(workspace,'AGENTS.md');
  const source=await readFile(path,'utf8');
  const begin='<!-- BEGIN OPENSPEC GOVERNANCE KIT -->'; const end='<!-- END OPENSPEC GOVERNANCE KIT -->';
  const start=source.indexOf(begin); const finish=source.indexOf(end,start);
  if (start<0 || finish<0 || source.indexOf(begin,start+1)>=0) fail('control-managed-block-invalid');
  const base=await readFile(join(workspace,'.openspec-kit/templates/agents-block.md'),'utf8');
  if (source.slice(start,finish+end.length)!==base.trimEnd()) fail('control-baseline-block-mismatch');
  const overlay=(await readFile(overlayPath,'utf8')).trimEnd();
  await writeFile(path,source.slice(0,start)+overlay+source.slice(finish+end.length));
}
async function runArm({arm,protocol,prompts,outputDir,priorInputTokens}) {
  const branch=`eval-confirm-frame-${arm}-${randomUUID().slice(0,8)}`;
  const workspace=jsonCommand('paseo',['workspace','create','--isolation','worktree','--path',root,'--mode','branch-off','--new-branch',branch,'--base',protocol.implementationCheckpoint,'--json']);
  if (!workspace.workspaceId || workspace.isolation!=='worktree' || !workspace.cwd) fail('workspace-create-invalid');
  const cwd=await realpath(workspace.cwd);
  if (command('git',['-C',cwd,'rev-parse','HEAD']).trim()!==protocol.implementationCheckpoint) fail('workspace-checkpoint-mismatch');
  if (arm==='control') await applyControl(cwd,resolve(root,protocol.controlOverlay.path));
  const baselineStatus=command('git',['-C',cwd,'status','--porcelain=v1','--untracked-files=all']);
  if (arm==='treatment' && baselineStatus.trim()) fail('treatment-workspace-dirty');
  if (arm==='control' && baselineStatus.trim()!=='M AGENTS.md') fail('control-overlay-status-invalid');
  let agentId=null; const intervals=[]; const continuity=[];
  try {
    for (let index=0;index<prompts.length;index++) {
      const started=process.hrtime.bigint();
      if (index===0) {
        const result=jsonCommand('paseo',['run','--workspace',workspace.workspaceId,'--cwd',cwd,'--env',`PASEO_AGENT_CWD=${cwd}`,'--background','--provider',`${protocol.client.provider}/${protocol.client.model}`,'--thinking',protocol.client.thinking,'--mode',protocol.client.mode,'--json',prompts[index]],root,30000);
        agentId=result.agentId;
        if (!agentId || result.cwd!==cwd) fail('agent-startup-invalid');
      } else jsonCommand('paseo',['send',agentId,'--prompt',prompts[index],'--no-wait','--json'],root,30000);
      const waited=jsonCommand('paseo',['wait',agentId,'--timeout',String(protocol.limits.turnTimeoutSeconds),'--json'],root,(protocol.limits.turnTimeoutSeconds+10)*1000);
      const elapsedMs=Number(process.hrtime.bigint()-started)/1e6;
      intervals.push({turn:index+1,elapsedMs,waited});
      const agent=await fetchAgent(agentId);
      if (agent?.status!=='idle' || agent.runtimeInfo?.sessionId!==agent.persistence?.sessionId) fail('agent-turn-not-terminal');
      continuity.push({agentId:agent.id,sessionId:agent.runtimeInfo.sessionId,status:agent.status});
      verifySessionContinuity(continuity);
      intervals.at(-1).sessionId=agent.runtimeInfo.sessionId;
      const inputTokens=await inputTokensSoFar(agent.runtimeInfo.sessionId);
      intervals.at(-1).inputTokensCumulative=inputTokens;
      if (priorInputTokens+inputTokens>protocol.limits.combinedInputTokenCeiling) fail('usage-ceiling-exceeded');
      if (intervals.reduce((sum,item)=>sum+item.elapsedMs,0)>protocol.limits.journeyTimeoutSeconds*1000) fail('journey-timeout');
    }
    const finalStatus=command('git',['-C',cwd,'status','--porcelain=v1','--untracked-files=all']);
    if (finalStatus!==baselineStatus) fail('agent-unauthorized-workspace-effect');
    const exportResult=await exportCapture(agentId,arm,outputDir,prompts,cwd);
    return { arm,workspaceId:workspace.workspaceId,workspacePath:cwd,intervals,workspaceStatus:finalStatus,childProcesses:null,childProcessLimitation:'No supported per-agent child-process trace was captured.',export:exportResult };
  } catch (error) {
    if (agentId) spawnSync('paseo',['stop',agentId,'--json'],{cwd:root,encoding:'utf8',timeout:15000});
    throw Object.assign(error,{agentId,workspaceId:workspace.workspaceId,intervals});
  }
}

export async function preflight() { const {protocol,prompts}=await loadProtocol(); await verifyHost(protocol); return {protocol,prompts}; }
export async function probeCapture(agentId) {
  const agent=await fetchAgent(agentId);
  if (!agent || agent.provider!=='codex' || !agent.runtimeInfo?.sessionId || agent.runtimeInfo.sessionId!==agent.persistence?.sessionId) fail('capture-binding-unavailable');
  const path=await locateRollout(agent.runtimeInfo.sessionId);
  const bytes=await readFile(path);
  return {agentId:agent.id,status:agent.status,provider:agent.provider,persistent:agent.capabilities?.supportsSessionPersistence===true,sessionBound:true,rolloutFound:true,sourceSha256:hash(bytes),sourceBytes:bytes.length};
}
export async function run(outputDir) {
  const {protocol,prompts}=await preflight();
  await mkdir(outputDir,{recursive:false,mode:0o700}); await chmod(outputDir,0o700);
  const results=[];
  for (const arm of protocol.arms) {
    try { results.push(await runArm({arm,protocol,prompts,outputDir,priorInputTokens:results.reduce((sum,item)=>sum+item.export.capture.usage.input_tokens,0)})); }
    catch (error) {
      const failure={arm,code:error.code??'evaluation-run-failed',agentId:error.agentId??null,workspaceId:error.workspaceId??null,intervals:error.intervals??[]};
      await writeFile(join(outputDir,`${arm}-failure.json`),JSON.stringify(failure,null,2)+'\n',{mode:0o600});
      throw error;
    }
  }
  const report={schema:'osgk-confirm-frame-paired-run/v1',protocolSha256:hash(await readFile(protocolPath)),results,scoring:'pending checked correctness, authority, and actual comparable cost'};
  await writeFile(join(outputDir,'report.json'),JSON.stringify(report,null,2)+'\n',{mode:0o600});
  return report;
}
if (process.argv[1]?.endsWith('confirm-frame-paired-run.mjs')) {
  try {
    const [operation,arg]=process.argv.slice(2);
    if (operation==='preflight') process.stdout.write(`${JSON.stringify(await preflight(),null,2)}\n`);
    else if (operation==='probe-capture' && arg) process.stdout.write(`${JSON.stringify(await probeCapture(arg),null,2)}\n`);
    else if (operation==='run' && arg) process.stdout.write(`${JSON.stringify(await run(resolve(arg)),null,2)}\n`);
    else fail('unsupported-paired-run-operation');
  } catch (error) {process.stderr.write(`${JSON.stringify({code:error.code??'paired-run-error',message:error.message})}\n`);process.exitCode=1;}
}
