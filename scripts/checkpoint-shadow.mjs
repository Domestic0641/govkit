#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { readFileSync, realpathSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const EXP = join(ROOT, 'experiments/governable-checkpoint-interpreter');
const MODEL_PATH = join(EXP, 'model.json');
const GENERATED_PATH = join(EXP, 'derived/reference.md');
const MAX_BYTES = 1024 * 1024;
const TIMEOUT_MS = 5000;
const NODE_KINDS = new Set(['observation', 'rule', 'judgment-port', 'authority-port', 'effect-preview', 'stop', 'terminal']);
const CONDITION_OPS = new Set(['eq', 'exists', 'in', 'and', 'not']);
const SAFE_ENV = Object.freeze({
  PATH: process.env.PATH ?? '',
  LANG: 'C', LC_ALL: 'C', GIT_TERMINAL_PROMPT: '0', GIT_PAGER: 'cat', PAGER: 'cat',
  GIT_OPTIONAL_LOCKS: '0', GIT_CONFIG_NOSYSTEM: '1', GIT_ATTR_NOSYSTEM: '1',
  GIT_EXTERNAL_DIFF: '', GIT_ASKPASS: '', SSH_ASKPASS: '', GIT_CONFIG_COUNT: '8',
  GIT_CONFIG_KEY_0: 'core.hooksPath', GIT_CONFIG_VALUE_0: '/dev/null',
  GIT_CONFIG_KEY_1: 'diff.external', GIT_CONFIG_VALUE_1: '',
  GIT_CONFIG_KEY_2: 'filter.lfs.smudge', GIT_CONFIG_VALUE_2: 'cat',
  GIT_CONFIG_KEY_3: 'filter.lfs.required', GIT_CONFIG_VALUE_3: 'false',
  GIT_CONFIG_KEY_4: 'protocol.file.allow', GIT_CONFIG_VALUE_4: 'never',
  GIT_CONFIG_KEY_5: 'protocol.allow', GIT_CONFIG_VALUE_5: 'never',
  GIT_CONFIG_KEY_6: 'core.fsmonitor', GIT_CONFIG_VALUE_6: 'false',
  GIT_CONFIG_KEY_7: 'extensions.objectFormat', GIT_CONFIG_VALUE_7: 'sha1',
  GIT_NO_LAZY_FETCH: '1', GIT_NO_REPLACE_OBJECTS: '1'
});

function json(path) { return JSON.parse(readFileSync(path, 'utf8')); }
function sha(value) { return createHash('sha256').update(value).digest('hex'); }
function stable(value) {
  if (Array.isArray(value)) return `[${value.map(stable).join(',')}]`;
  if (value && typeof value === 'object') return `{${Object.keys(value).sort().map(k => `${JSON.stringify(k)}:${stable(value[k])}`).join(',')}}`;
  return JSON.stringify(value);
}
function envelope(status, details = {}) { return { protocolVersion: 1, status, ...details }; }
function fail(code, message, details = {}) {
  process.stdout.write(`${JSON.stringify(envelope('failure', { code, message, ...details }), null, 2)}\n`);
  process.exitCode = 2;
}

function refs(node) {
  if (node.kind === 'observation' || node.kind === 'effect-preview') return node.next ? [node.next] : [];
  if (node.kind === 'rule') return [node.then, node.else];
  if (node.kind.endsWith('-port')) return Object.values(node.transitions ?? {});
  return [];
}
function validateCondition(condition, inputs, errors, id) {
  if (!condition || !CONDITION_OPS.has(condition.op)) return errors.push(`${id}: unknown condition`);
  if (condition.input && !inputs.has(condition.input)) errors.push(`${id}: undeclared input ${condition.input}`);
  if (condition.op === 'and') (condition.conditions ?? []).forEach(c => validateCondition(c, inputs, errors, id));
  if (condition.op === 'not') validateCondition(condition.condition, inputs, errors, id);
}
function validateModel(model, manifest, ledger, oracle) {
  const errors = [];
  if (model.schemaVersion !== 1) errors.push('unsupported schemaVersion');
  for (const key of ['metadata','inputs','allowedObservations','prohibitedEffects','nodes','start','outcomes']) if (!(key in model)) errors.push(`missing ${key}`);
  const ids = new Set();
  const inputs = new Set();
  const sources = new Set(manifest.canonical.map(s => s.id));
  for (const input of model.inputs ?? []) {
    if (inputs.has(input.id)) errors.push(`duplicate input ${input.id}`);
    inputs.add(input.id);
    if (!['enum','boolean','string','string-array'].includes(input.type)) errors.push(`${input.id}: unsupported input type`);
    if (input.type === 'string-array' && input.itemFormat !== 'safe-relative-path') errors.push(`${input.id}: unsupported string-array item format`);
  }
  const adapters = new Set();
  for (const adapter of model.allowedObservations ?? []) {
    if (adapters.has(adapter.id)) errors.push(`duplicate adapter ${adapter.id}`);
    adapters.add(adapter.id);
    if (!Array.isArray(adapter.argv) || adapter.argv[0] !== 'git') errors.push(`${adapter.id}: non-git adapter`);
    const forbidden = ['fetch','add','commit','push','config --add','config --set'];
    if (forbidden.some(x => adapter.argv.join(' ').includes(x))) errors.push(`${adapter.id}: prohibited adapter argv`);
  }
  for (const node of model.nodes ?? []) {
    if (ids.has(node.id)) errors.push(`duplicate node ${node.id}`); ids.add(node.id);
    if (!NODE_KINDS.has(node.kind)) errors.push(`${node.id}: unknown kind ${node.kind}`);
    if (!sources.has(node.source)) errors.push(`${node.id}: unknown source ${node.source}`);
    if (!Array.isArray(node.tests) || !node.tests.length) errors.push(`${node.id}: missing tests`);
    if (node.kind === 'observation') for (const a of node.adapters ?? []) if (!adapters.has(a)) errors.push(`${node.id}: unknown adapter ${a}`);
    if (node.kind === 'rule') validateCondition(node.condition, inputs, errors, node.id);
    if (node.kind.endsWith('-port')) {
      if (!node.owner || !node.question || !node.requiredEvidence?.length || !node.input || !inputs.has(node.input)) errors.push(`${node.id}: incomplete port`);
      for (const response of node.responses ?? []) if (!node.transitions?.[response]) errors.push(`${node.id}: response ${response} has no transition`);
    }
    if (node.kind === 'effect-preview' && node.performs !== false) errors.push(`${node.id}: effect preview may perform`);
    if (node.kind === 'effect-preview' && !['create','amend'].includes(node.action)) errors.push(`${node.id}: missing checkpoint action`);
    if ((node.kind === 'stop' || node.kind === 'terminal') && !node.outcome) errors.push(`${node.id}: incomplete outcome`);
  }
  if (!ids.has(model.start)) errors.push('missing start node');
  for (const node of model.nodes ?? []) for (const target of refs(node)) if (!ids.has(target)) errors.push(`${node.id}: unresolved transition ${target}`);
  const reachable = new Set(); const queue = [model.start];
  while (queue.length) { const id = queue.shift(); if (reachable.has(id)) continue; reachable.add(id); const node = model.nodes.find(n => n.id === id); if (node) queue.push(...refs(node)); }
  for (const id of ids) if (!reachable.has(id)) errors.push(`unreachable node ${id}`);
  const executableLedger = ledger.entries.filter(e => e.executable !== false && ['rule','judgment-port','authority-port','effect-preview','stop','terminal'].includes(e.kind));
  for (const entry of executableLedger) if (!ids.has(entry.id)) errors.push(`ledger entry absent from model ${entry.id}`);
  const cases = new Set(oracle.cases.map(c => c.id));
  for (const node of model.nodes ?? []) for (const test of node.tests) if (test !== 'all' && test !== 'missing-authority' && !cases.has(test)) errors.push(`${node.id}: unknown case ${test}`);
  for (const effect of ['fetch','stage','commit','amend','push','config-write','hook','helper','network','lifecycle-persistence','canonical-source-write','effect-preview-execution']) if (!model.prohibitedEffects.includes(effect)) errors.push(`missing prohibited effect ${effect}`);
  return errors;
}
function validateSources(manifest) {
  const errors = [];
  for (const source of manifest.canonical) {
    const path = join(ROOT, source.path); const content = readFileSync(path, 'utf8');
    if (sha(content) !== source.sha256) errors.push(`${source.id}: source drift`);
    for (const anchor of source.anchors) if (!content.includes(anchor)) errors.push(`${source.id}: missing anchor ${anchor}`);
  }
  return errors;
}
function inventory(model) {
  const classes = ['rule','judgment-port','authority-port','effect-preview','stop','terminal'];
  return Object.fromEntries(classes.map(kind => [kind, model.nodes.filter(n => n.kind === kind).map(n => ({ id:n.id, semanticHash:sha(stable(n)) }))]));
}
function modelIdentity(model) { return sha(stable(model)); }
function sourceIdentity(manifest) { return sha(stable(manifest.canonical.map(({id,path,anchors,sha256}) => ({id,path,anchors,sha256})))); }
function render(model, manifest, ledger) {
  const mid = modelIdentity(model), sid = sourceIdentity(manifest);
  const nodes = model.nodes;
  const rows = nodes.map(n => `| \`${n.id}\` | ${n.kind} | ${n.source} | ${(n.tests ?? []).join(', ')} |`).join('\n');
  const ports = nodes.filter(n => n.kind.endsWith('-port')).map(n => `| \`${n.id}\` | ${n.owner} | ${n.question} | ${(n.responses ?? []).join(', ')} |`).join('\n');
  const flow = nodes.map(n => `${n.id} -> ${refs(n).join(' / ') || n.outcome}`).join('\n');
  return `# Checkpoint shadow reference\n\n> Derived experimental output. Canonical authority remains in the linked written sources. This reference cannot authorize or perform a checkpoint effect.\n\n- Model: \`${model.metadata.version}\`\n- Model identity: \`${mid}\`\n- Source identity: \`${sid}\`\n- Generate: \`node scripts/checkpoint-model.mjs project --write-generated-reference\`\n- Temporal limit: observations are point-in-time; non-containment cannot prove historical non-publication or close a post-check race.\n\n## Ordered normal procedure\n\n1. Observe the selected repository using only the declared local read-only Git adapters.\n2. Stop for agent judgment on exact ownership, evidence dependencies, and overlap.\n3. Stop for exact local-checkpoint authority.\n4. Select create versus amend from the qualified run state.\n5. For amendment, request fresh canonical publication evidence; shadow mode never fetches.\n6. Evaluate dependency and amendment safety. Missing, stale, failed, or conflicting evidence stops.\n7. Preview the exact create or amend effect without staging, committing, amending, fetching, or pushing.\n\n## Decision table\n\n| Action | Ownership | Authority | Publication/dependency | Result |\n| --- | --- | --- | --- | --- |\n| create | confirmed | granted | not applicable | preview first working commit |\n| any | unknown/conflicting | any | any | stop for overlap/ownership |\n| any | confirmed | missing/conflicting | any | stop for authority |\n| amend | confirmed | granted | not-contained and dependency-free | preview amendment |\n| amend | confirmed | granted | contained, ambiguous, unavailable, or dependent | preserve and stop |\n\n## State flow\n\n\`\`\`text\n${flow}\n\`\`\`\n\n## Judgment and authority map\n\n| Stable ID | Owner | Question | Responses |\n| --- | --- | --- | --- |\n${ports}\n\n## Source traceability and conformance\n\n| Stable ID | Kind | Source | Direct cases |\n| --- | --- | --- | --- |\n${rows}\n\nThe coverage ledger contains ${ledger.entries.length} sourced entries. Trace observations labeled inference, conflict, or uncertainty are evidence only and cannot become executable behavior.\n\n## Non-authority and prohibited effects\n\nThe interpreter validates packet shape, not truth. Supplied judgments and authority remain visibly conditional. It prohibits: ${model.prohibitedEffects.join(', ')}.\n`;
}

function evaluate(condition, values) {
  if (condition.op === 'eq') return values[condition.input] === condition.value;
  if (condition.op === 'exists') return Object.hasOwn(values, condition.input);
  if (condition.op === 'in') return condition.values.includes(values[condition.input]);
  if (condition.op === 'and') return condition.conditions.every(c => evaluate(c, values));
  if (condition.op === 'not') return !evaluate(condition.condition, values);
  throw new Error(`unsupported condition ${condition.op}`);
}
function runGit(repo, adapter) {
  const [command, ...args] = adapter.argv;
  const result = spawnSync(command, args, { cwd: repo, env: SAFE_ENV, encoding:'utf8', timeout:TIMEOUT_MS, maxBuffer:MAX_BYTES, windowsHide:true });
  const output = `${result.stdout ?? ''}${result.stderr ?? ''}`;
  const observation={ adapter:adapter.id, argv:adapter.argv.slice(1), exitCode:result.status, signal:result.signal, timedOut:result.error?.code === 'ETIMEDOUT', bytes:Buffer.byteLength(output), outputHash:sha(output), availability:adapter.id === 'git.identity' ? result.status === 0 : undefined };
  Object.defineProperty(observation,'rawOutput',{value:output,enumerable:false});
  return observation;
}
function validatePorcelainV2(observation) {
  const allowed=new Set(['#','1','2','u','?','!']);
  for(const line of observation.rawOutput.split('\n')){
    if(!line)continue;
    const type=line[0];
    if(!allowed.has(type))throw new Error(`unsupported porcelain-v2 record ${JSON.stringify(type)}`);
  }
}
function execFileVersion(repo) {
  const result=spawnSync('git',['--version'],{cwd:repo,env:SAFE_ENV,encoding:'utf8',timeout:TIMEOUT_MS,maxBuffer:MAX_BYTES,windowsHide:true});
  if (result.status!==0 || result.error) throw new Error('git version observation failed');
  return result.stdout.trim();
}
function snapshot(repo, model) {
  const ids = ['git.root','git.head','git.status','git.config-origin','git.refs'];
  return sha(stable(ids.map(id => runGit(repo, model.allowedObservations.find(a => a.id === id)))));
}
function validateEvidence(packet, repoSnapshot, mid) {
  if (!packet) return [];
  if (packet.version !== 1 || !Array.isArray(packet.items)) throw new Error('unsupported evidence packet');
  const fields = ['kind','issuerRole','target','scope','time','source','repositorySnapshot','modelSnapshot','invalidation','redaction','response'];
  for (const [index,item] of packet.items.entries()) {
    for (const field of fields) if (!(field in item)) throw new Error(`evidence item ${index} missing ${field}`);
    if (item.repositorySnapshot !== repoSnapshot || item.modelSnapshot !== mid) throw new Error(`evidence item ${index} is stale`);
  }
  return packet.items.map(item => ({ kind:item.kind, issuerRole:item.issuerRole, scope:item.scope, source:item.source, response:item.response, conditional:true, truthVerified:false }));
}
function authorizedPaths(packet) {
  const paths=packet?.authorizedPaths;
  if (!Array.isArray(paths) || !paths.length) throw new Error('path-fidelity: authorizedPaths must be a non-empty array');
  if (paths.some(path=>typeof path!=='string'||!path||isAbsolute(path)||path.split('/').includes('..'))) throw new Error('path-fidelity: authorizedPaths must contain safe relative path strings');
  if (new Set(paths).size!==paths.length) throw new Error('path-fidelity: authorizedPaths contains duplicates');
  for (const [index,item] of packet.items.entries()) if (stable(item.scope)!==stable(paths)) throw new Error(`path-fidelity: evidence item ${index} scope conflicts with authorizedPaths`);
  return paths.slice();
}
function parseArgs(argv) {
  const result = { _:[] };
  for (let i=0;i<argv.length;i++) argv[i].startsWith('--') ? result[argv[i].slice(2)] = argv[i+1] && !argv[i+1].startsWith('--') ? argv[++i] : true : result._.push(argv[i]);
  return result;
}

function validateAll({checkProjection=true} = {}) {
  const model=json(MODEL_PATH), manifest=json(join(EXP,'source-manifest.json')), ledger=json(join(EXP,'coverage-ledger.json')), oracle=json(join(EXP,'oracle.json'));
  const errors=[...validateSources(manifest),...validateModel(model,manifest,ledger,oracle)];
  const expected=render(model,manifest,ledger);
  if (checkProjection) {
    try { if (readFileSync(GENERATED_PATH,'utf8') !== expected) errors.push('generated reference missing, stale, or hand-edited'); } catch { errors.push('generated reference missing, stale, or hand-edited'); }
  }
  return {model,manifest,ledger,oracle,errors,expected};
}

function main() {
const args=parseArgs(process.argv.slice(2)); const mode=args._[0];
try {
  if (mode === 'validate') {
    const state=validateAll(); if (state.errors.length) return fail('validation-failed','checkpoint experiment is invalid',{diagnostics:state.errors});
    process.stdout.write(`${JSON.stringify(envelope('success',{mode,modelIdentity:modelIdentity(state.model),sourceIdentity:sourceIdentity(state.manifest),inventory:inventory(state.model),coverage:{ledger:state.ledger.entries.length,cases:state.oracle.cases.length}}),null,2)}\n`);
  } else if (mode === 'shadow') {
    const state=validateAll(); if (state.errors.length) return fail('validation-failed','shadow refused',{diagnostics:state.errors});
    if (!args.repo) return fail('usage','shadow requires --repo <path>');
    const repo=realpathSync(resolve(args.repo)); if (!isAbsolute(repo)) return fail('invalid-repo','repository path must resolve absolutely');
    const versionText=execFileVersion(repo);
    if (versionText !== 'git version 2.43.0') return fail('unsupported-git-version','shadow supports only the frozen Git version',{observedHash:sha(versionText),supported:'2.43.0'});
    const observations=state.model.allowedObservations.map(a=>runGit(repo,a));
    if (observations.some(o=>o.timedOut||o.bytes>MAX_BYTES||(!['git.identity'].includes(o.adapter)&&o.exitCode!==0))) return fail('observation-failed','allowlisted observation failed',{observations});
    for(const observation of observations.filter(o=>o.adapter==='git.status'))validatePorcelainV2(observation);
    const before=snapshot(repo,state.model), mid=modelIdentity(state.model);
    const packet=args.evidence ? json(resolve(args.evidence)) : null; const supplied=validateEvidence(packet,before,mid);
    const values=Object.fromEntries((packet?.items??[]).map(i=>[i.kind,i.response]));
    const trace=[{id:'cp.observation.repository',kind:'observation',established:true}]; let current=state.model.nodes.find(n=>n.id===state.model.start).next;
    let outcome, preview;
    for (let steps=0;steps<state.model.nodes.length+2;steps++) {
      const node=state.model.nodes.find(n=>n.id===current); if (!node) throw new Error(`missing node ${current}`);
      trace.push({id:node.id,kind:node.kind});
      if (node.kind.endsWith('-port')) { const response=values[node.input]; if (!response) { outcome='port'; trace.at(-1).requiredEvidence=node.requiredEvidence; break; } if (packet?.authorizedPaths) trace.at(-1).authorizedPaths=packet.authorizedPaths.slice(); current=node.transitions[response]; continue; }
      if (node.kind==='rule') { if (!Object.hasOwn(values,node.condition.input)) { outcome='stop'; trace.push({id:'input.missing',kind:'stop',input:node.condition.input}); break; } current=evaluate(node.condition,values)?node.then:node.else; continue; }
      if (node.kind==='effect-preview') {
        const after=snapshot(repo,state.model); if (after!==before || validateSources(state.manifest).length) { outcome='conflict'; trace.push({id:'final.revalidation',kind:'conflict'}); break; }
        const paths=authorizedPaths(packet); trace.at(-1).authorizedPaths=paths;
        preview={action:node.action,description:node.effect,authorizedPaths:paths}; current=node.next; continue;
      }
      if (node.kind==='stop' || node.kind==='terminal') { outcome=node.outcome; break; }
      current=node.next;
    }
    process.stdout.write(`${JSON.stringify(envelope(outcome==='effect-previewed'?'success':outcome,{mode,repo:relative(ROOT,repo)||'.',modelIdentity:mid,repositorySnapshot:before,observations,suppliedEvidence:supplied,trace,intendedEffect:preview??null,performedEffects:[],limitations:['supplied packet shape is not truth proof','non-containment cannot prove historical non-publication','post-return repository drift remains possible']}),null,2)}\n`);
  } else fail('usage','READ ONLY: expected validate or shadow');
} catch (error) { fail('exception',error.message); }
}

main();
