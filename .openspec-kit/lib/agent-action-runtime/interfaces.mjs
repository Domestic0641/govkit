import {readFile} from 'node:fs/promises';
import {mkdirSync,writeFileSync,lstatSync} from 'node:fs';
import {join,isAbsolute} from 'node:path';
import {randomUUID} from 'node:crypto';
import {targetKindForEntry} from './targets.mjs';
import {commandFailure} from '../../config/agent-actions/governance/command.mjs';
// Private, call-lifetime transport. It records attempts, never accepted state.
let confirmationAttempt = null;
export async function beginConfirmationAttempt(root) {
  const directory = process.env.OSGK_PI_CONFIRMATION_TRANSPORT;
  if (!directory) {
    if (process.env.OSGK_PI_ACTION_CONTEXT) throw Object.assign(new Error('osgk-confirmation-transport-required'), {code:'osgk-confirmation-transport-required'});
    return; // Truly unbound manual CLI remains supported.
  }
  const {nativeContext} = await import('./session.mjs');
  const native = await nativeContext(root);
  if (!isAbsolute(directory) || !native.verified || native.origin === 'pre-model'
    || !lstatSync(directory).isDirectory() || lstatSync(directory).isSymbolicLink()) {
    throw Object.assign(new Error('osgk-confirmation-transport-unqualified'), {
      code: 'osgk-confirmation-transport-unqualified',
      ...(native.checkoutMismatch ? {fix: native.reason} : {})
    });
  }
  const {loadAction,actionSourceIdentity} = await import('./action.mjs');
  const sourceIdentity = await actionSourceIdentity(root,await loadAction(root));
  const id = randomUUID();
  const path = join(directory,id);
  mkdirSync(path,{mode:0o700});
  writeFileSync(join(path,'attempt.json'),JSON.stringify({schema:'osgk-confirmation-attempt/v1',
    id,sessionId:native.sessionId,toolCallId:native.toolCallId,worktree:root,sourceIdentity}),{flag:'wx',mode:0o600});
  // Admission is complete before canonical action dispatch. Failure above serves nothing.
  confirmationAttempt = path;
}
function completeConfirmationAttempt(transport) {
  if (!confirmationAttempt) return;
  const raw = JSON.stringify(transport);
  if (Buffer.byteLength(raw) > 256 * 1024) throw Error('osgk-confirmation-transport-too-large');
  writeFileSync(join(confirmationAttempt,'result.json'),raw,{flag:'wx',mode:0o600});
}
export function finiteRegistry(entries,label) {
  const registry=new Map(entries.map(entry=>[entry.id,entry]));if(registry.size!==entries.length||[...registry.keys()].some(id=>typeof id!=='string'||!id))throw Error(label+'-identity-invalid');return registry;
}
export const frameActionContract=Object.freeze({id:'governance.confirm-frame',inputSchema:'osgk-working-state-input/v1',resultSchema:'osgk-working-confirmation-result/v2'});
export const actionRegistry=finiteRegistry([frameActionContract],'action');
export const TARGET_REFUSALS = new Set([
  'archived-target-requires-owning-route',
  'frame-target-invalid',
  'target-entry-incompatible',
  'establishment-entry-invalid',
  'foreign-target-worktree',
]);
// Finite parser refusal only. Never use this marker for semantic/serving failures.
export function establishmentInputError(code, option = null, value = null) {
  const modes = 'governed, operate, direct, read-only';
  option = typeof option === 'string' ? option.split('=')[0].slice(0, 80) : null;
  const safeValue = ['--mode', '--entry'].includes(option) && typeof value === 'string'
    ? ` (${JSON.stringify(value.slice(0, 80))}${value.length > 80 ? '…' : ''})` : '';
  const detail = option ? `: ${option}${safeValue}` : '';
  const fix = `Correct the rejected input${option ? ' for ' + option : ''}. Accepted modes: ${modes} (case-insensitive). Example only, not permission: ./osgk governance.confirm-frame establish --mode "read-only". See ./osgk governance.confirm-frame establish --help. Only a result positively proving pre-serving input rejection permits a corrected submission with sufficient current permission; do not replay uncertain effects or consume a question again. Narrow diagnostic inspection may continue while dependent work stays stopped.`;
  return Object.assign(new Error(code + detail), {code, fix, inputRejectedBeforeServing: true});
}
function actionSyntaxError(code) {
  const fix = 'Correct the rejected operation or option. See ./osgk governance.confirm-frame --help for supported operations and ./osgk governance.confirm-frame establish --help for establishment options. Only a result positively proving pre-serving input rejection permits a corrected submission with sufficient current permission; do not replay uncertain effects.';
  return Object.assign(new Error(code), {code, fix, inputRejectedBeforeServing: true});
}
export async function dispatchAction(argv,registry,handlers,root=process.cwd()) {
  const [id,...supplied]=argv;
  if(!registry.has(id))throw Object.assign(new Error('unknown-agent-action'),{code:'unknown-agent-action'});
  if(id === 'governance.confirm-frame') await beginConfirmationAttempt(root);
  const args=!supplied.length||supplied[0]==='--json'?['retrieve',...supplied]:supplied;
  const {loadAction}=await import('./action.mjs');const {action}=await loadAction(root,id);
  const operations=action.command.operations,op=args[0];
  if(['help','--help'].includes(op))return {renderedAgent:`Usage: ./osgk ${id} [operation] [options]\nOperations: ${Object.keys(operations).join(', ')}\nInspection: ./osgk actions catalog --json\n`};
  if(!Object.hasOwn(operations,op))throw actionSyntaxError(['reset','snapshot','verify-snapshot','decide'].includes(op)?'obsolete-confirm-frame-operation':'unsupported-agent-action-operation');
  if(args.includes('--help'))return {renderedAgent:`Usage: ./osgk ${id} ${op}${operations[op].options.map(x=>` [${x} <value>]`).join('')} [--json]\n${op === 'establish' ? 'Accepted modes: governed, operate, direct, read-only (case-insensitive). GOVERNED requires --target, --entry and --provenance; other modes reject frame flags.\n' : ''}`};
  const seen=new Set();
  for(let i=1;i<args.length;i++) {
    const flag=args[i];if(seen.has(flag))throw op==='establish' ? establishmentInputError('establishment-option-duplicate',flag) : actionSyntaxError('duplicate-agent-action-option');seen.add(flag);
    if(flag==='--json')continue;
    if(!operations[op].options.includes(flag))throw op==='establish' ? establishmentInputError('establishment-option-unknown', flag) : actionSyntaxError('unknown-or-invalid-agent-action-option');
    if(!args[i+1]||args[i+1].startsWith('--'))throw op==='establish' ? establishmentInputError('establishment-option-value-required',flag) : actionSyntaxError('unknown-or-invalid-agent-action-option');
    i++;
  }
  if(!handlers.has(id))throw Error('agent-action-handler-missing');return handlers.get(id)(args);
}
export async function readStructuredInput({args,name,stdin=process.stdin,readFile:reader=readFile,onConsumed=null}) {
  const index=args.indexOf(name);let raw,source;
  if(index>=0&&args[index+1]&&args[index+1]!=='-'){source=args[index+1];raw=await reader(source,'utf8');}
  else {source='stdin';raw='';for await(const chunk of stdin)raw+=chunk;}
  if(!raw.trim())throw Object.assign(new Error('missing-'+name.slice(2)),{code:'missing-'+name.slice(2)});
  if(onConsumed)await onConsumed({source,raw});
  let value;try{value=JSON.parse(raw);}catch{throw Object.assign(new Error('invalid-'+name.slice(2)+'-json'),{code:'invalid-'+name.slice(2)+'-json'});}return {source,raw,value};
}
export function renderAgentCliResult(value) {return value.renderedAgent??(value.rendered?value.rendered+'\n':JSON.stringify(value,null,2)+'\n');}
export function writeAgentCliSuccess(value,stream=process.stdout) {
  if(value.kind&&process.env.OSGK_PI_ACTION_CONTEXT) {
    const transport={schema:'osgk-action-transport/v1',invocation:value.invocation??null,...(value.invocation?{}:{result:Object.fromEntries(Object.entries(value).filter(([k])=>!['renderedAgent','presentation','invocation'].includes(k)))}),presentation:value.presentation,renderedAgent:renderAgentCliResult(value)};
    completeConfirmationAttempt(transport);
    stream.write(JSON.stringify(transport)+'\n');
  }
  else {completeConfirmationAttempt({schema:'osgk-action-transport/v1',inspectionOnly:true,semanticServing:false});stream.write(renderAgentCliResult(value));}
}
export function writeCliSuccess(value,stream=process.stdout) {
  if(value.kind&&process.env.OSGK_PI_ACTION_CONTEXT)return writeAgentCliSuccess(value,stream);
  completeConfirmationAttempt({schema:'osgk-action-transport/v1',inspectionOnly:true,semanticServing:false});
  stream.write(JSON.stringify(value,null,2)+'\n');
}
export function writeCliFailure(error,stream=process.stderr){stream.write(JSON.stringify(commandFailure(error))+'\n');}
export async function writeActionCliFailure(error,root,id,stream=process.stderr) {
  const failure=error.failure??commandFailure(error);
  if(error.invocation&&process.env.OSGK_PI_ACTION_CONTEXT) {
    const transport={schema:'osgk-action-transport/v1',invocation:error.invocation,failure,renderedAgent:JSON.stringify(failure,null,2)+'\n'};
    completeConfirmationAttempt(transport);stream.write(JSON.stringify(transport)+'\n');
  }
  else {
    // A parser refusal has no invocation to carry its native correlation.
    // Preserve that distinction without recording a semantic result or effect.
    if (confirmationAttempt && error.inputRejectedBeforeServing === true && !error.invocation && !error.effects) {
      const {nativeContext} = await import('./session.mjs');
      const native = await nativeContext(root);
      if (native.verified && native.toolCallId) {
        const {loadAction, actionSourceIdentity} = await import('./action.mjs');
        const sourceIdentity = await actionSourceIdentity(root, await loadAction(root, id));
        const transport={schema:'osgk-action-transport/v1',inputRejectedBeforeServing:true,invocation:null,
          native:{sessionId:native.sessionId,toolCallId:native.toolCallId},worktree:native.cwd,sourceIdentity,failure};
        completeConfirmationAttempt(transport);stream.write(JSON.stringify(transport)+'\n');
        return;
      }
    }
    stream.write(JSON.stringify(failure)+'\n');
  }
}

export function verifiedInputRejection(transport, context, sourceIdentity) {
  return transport?.schema === 'osgk-action-transport/v1'
    && transport.inputRejectedBeforeServing === true && transport.invocation === null
    && Object.keys(transport).every(key => ['schema','inputRejectedBeforeServing','invocation','native','worktree','sourceIdentity','failure'].includes(key))
    && typeof transport.native?.sessionId === 'string' && typeof transport.native?.toolCallId === 'string'
    && transport.native.sessionId === context?.sessionId && transport.native.toolCallId === context?.toolCallId
    && Object.keys(transport.native).length === 2 && transport.worktree === context?.cwd
    && transport.sourceIdentity === sourceIdentity && /^[a-f0-9]{64}$/u.test(sourceIdentity)
    && transport.failure?.status === 'error' && ['code','diagnostic','knownOutcome','fix'].every(key => typeof transport.failure[key] === 'string')
    && Array.isArray(transport.failure.effects) && transport.failure.effects.length === 0;
}

// Typed argv only: never interpret shell syntax or maintain a second state schema.
export function frameInputFromArgs(args) {
  const allowed = new Set(['--mode', '--target', '--entry', '--provenance', '--roadmap']);
  const values = new Map();
  const refuse = (code, option, value = null) => { throw establishmentInputError(code, option, value); };
  for (let i = 1; i < args.length; i++) {
    const option = args[i];
    if (option === '--json') continue;
    if (!allowed.has(option)) refuse('establishment-option-unknown', option.slice(0, 80));
    if (values.has(option)) refuse('establishment-option-duplicate', option);
    const value = args[++i];
    if (typeof value !== 'string' || !value.trim() || value.startsWith('--')) refuse('establishment-option-value-required', option);
    values.set(option, value);
  }
  if (!values.has('--mode')) refuse('establishment-mode-required', '--mode');
  const mode = values.get('--mode').toLowerCase();
  if (!['governed', 'operate', 'direct', 'read-only'].includes(mode)) refuse('establishment-mode-invalid', '--mode', values.get('--mode'));
  let input = {workingMode: mode};
  if (mode !== 'governed') {
    if ([...values.keys()].some(option => option !== '--mode')) refuse('establishment-frame-arguments-forbidden', [...values.keys()].find(option => option !== '--mode'));
  } else {
    for (const option of ['--target', '--entry', '--provenance']) {
      if (!values.has(option)) refuse('establishment-governed-argument-required', option);
    }
    input.frame = {
      target: {kind: (() => { try { return targetKindForEntry(values.get('--entry')); } catch (error) { if (error.code !== 'establishment-entry-invalid') throw error; throw establishmentInputError(error.code, '--entry', values.get('--entry')); } })(), identity: values.get('--target'),
        ...(values.has('--roadmap') ? {roadmap: values.get('--roadmap')} : {})},
      authority: {authorizedEntry: values.get('--entry'), provenance: [values.get('--provenance')]},
    };
  }
  if (Buffer.byteLength(JSON.stringify(input)) > 64 * 1024) refuse('action-entry-too-large');
  return input;
}
