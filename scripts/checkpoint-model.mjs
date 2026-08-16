#!/usr/bin/env node
// MAINTENANCE TOOL. Read-only by default; projection writes require an explicit option.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const EXP=resolve(ROOT,'experiments/governable-checkpoint-interpreter');
const MODEL_PATH=resolve(EXP,'model.json');
const GENERATED_PATH=resolve(EXP,'derived/reference.md');

function json(path){return JSON.parse(readFileSync(path,'utf8'));}
function sha(value){return createHash('sha256').update(value).digest('hex');}
function stable(value){
  if(Array.isArray(value))return`[${value.map(stable).join(',')}]`;
  if(value&&typeof value==='object')return`{${Object.keys(value).sort().map(k=>`${JSON.stringify(k)}:${stable(value[k])}`).join(',')}}`;
  return JSON.stringify(value);
}
function modelIdentity(model){return sha(stable(model));}
function sourceIdentity(manifest){return sha(stable(manifest.canonical.map(({id,path,anchors,sha256})=>({id,path,anchors,sha256}))));}
function refs(node){
  if(node.kind==='observation'||node.kind==='effect-preview')return node.next?[node.next]:[];
  if(node.kind==='rule')return[node.then,node.else];
  if(node.kind.endsWith('-port'))return Object.values(node.transitions??{});
  return[];
}
function inventory(model){
  const classes=['rule','judgment-port','authority-port','effect-preview','stop','terminal'];
  return Object.fromEntries(classes.map(kind=>[kind,model.nodes.filter(n=>n.kind===kind).map(n=>({id:n.id,semanticHash:sha(stable(n))}))]));
}
function render(model,manifest,ledger){
  const mid=modelIdentity(model),sid=sourceIdentity(manifest),nodes=model.nodes;
  const rows=nodes.map(n=>`| \`${n.id}\` | ${n.kind} | ${n.source} | ${(n.tests??[]).join(', ')} |`).join('\n');
  const ports=nodes.filter(n=>n.kind.endsWith('-port')).map(n=>`| \`${n.id}\` | ${n.owner} | ${n.question} | ${(n.responses??[]).join(', ')} |`).join('\n');
  const flow=nodes.map(n=>`${n.id} -> ${refs(n).join(' / ')||n.outcome}`).join('\n');
  return `# Checkpoint shadow reference\n\n> Derived experimental output. Canonical authority remains in the linked written sources. This reference cannot authorize or perform a checkpoint effect.\n\n- Model: \`${model.metadata.version}\`\n- Model identity: \`${mid}\`\n- Source identity: \`${sid}\`\n- Generate: \`node scripts/checkpoint-model.mjs project --write-generated-reference\`\n- Temporal limit: observations are point-in-time; non-containment cannot prove historical non-publication or close a post-check race.\n\n## Ordered normal procedure\n\n1. Observe the selected repository using only the declared local read-only Git adapters.\n2. Stop for agent judgment on exact ownership, evidence dependencies, and overlap.\n3. Stop for exact local-checkpoint authority.\n4. Select create versus amend from the qualified run state.\n5. For amendment, request fresh canonical publication evidence; shadow mode never fetches.\n6. Evaluate dependency and amendment safety. Missing, stale, failed, or conflicting evidence stops.\n7. Preview the exact create or amend effect without staging, committing, amending, fetching, or pushing.\n\n## Decision table\n\n| Action | Ownership | Authority | Publication/dependency | Result |\n| --- | --- | --- | --- | --- |\n| create | confirmed | granted | not applicable | preview first working commit |\n| any | unknown/conflicting | any | any | stop for overlap/ownership |\n| any | confirmed | missing/conflicting | any | stop for authority |\n| amend | confirmed | granted | not-contained and dependency-free | preview amendment |\n| amend | confirmed | granted | contained, ambiguous, unavailable, or dependent | preserve and stop |\n\n## State flow\n\n\`\`\`text\n${flow}\n\`\`\`\n\n## Judgment and authority map\n\n| Stable ID | Owner | Question | Responses |\n| --- | --- | --- | --- |\n${ports}\n\n## Source traceability and conformance\n\n| Stable ID | Kind | Source | Direct cases |\n| --- | --- | --- | --- |\n${rows}\n\nThe coverage ledger contains ${ledger.entries.length} sourced entries. Trace observations labeled inference, conflict, or uncertainty are evidence only and cannot become executable behavior.\n\n## Non-authority and prohibited effects\n\nThe interpreter validates packet shape, not truth. Supplied judgments and authority remain visibly conditional. It prohibits: ${model.prohibitedEffects.join(', ')}.\n`;
}
function parseArgs(argv){const result={_:[]};for(let i=0;i<argv.length;i++)argv[i].startsWith('--')?result[argv[i].slice(2)]=argv[i+1]&&!argv[i+1].startsWith('--')?argv[++i]:true:result._.push(argv[i]);return result;}
function output(status,details={}){process.stdout.write(`${JSON.stringify({protocolVersion:1,status,...details},null,2)}\n`);}
function runOperationalValidation(){
  const result=spawnSync(process.execPath,[resolve(ROOT,'scripts/checkpoint-shadow.mjs'),'validate'],{cwd:ROOT,encoding:'utf8'});
  if(result.status!==0){process.stdout.write(result.stdout);process.stderr.write(result.stderr);process.exitCode=result.status??2;return false;}
  return true;
}

const args=parseArgs(process.argv.slice(2)),mode=args._[0];
try{
  const model=json(MODEL_PATH),manifest=json(resolve(EXP,'source-manifest.json')),ledger=json(resolve(EXP,'coverage-ledger.json'));
  if(mode==='validate'){
    if(!runOperationalValidation())process.exit();
    output('success',{mode:'maintenance-validate',effect:'read-only',modelIdentity:modelIdentity(model),sourceIdentity:sourceIdentity(manifest),inventory:inventory(model)});
  }else if(mode==='project'){
    const rendered=render(model,manifest,ledger);
    const explicit=args['write-generated-reference']||args.output;
    if(!explicit){process.stdout.write(rendered);}
    else{
      const target=args.output?resolve(args.output):GENERATED_PATH;
      writeFileSync(target,rendered);
      output('success',{mode,effect:'explicit-write',output:relative(ROOT,target),modelIdentity:modelIdentity(model),sourceIdentity:sourceIdentity(manifest)});
    }
  }else if(mode==='semantic-diff'){
    const oldPath=args._[1],newPath=args._[2];if(!oldPath||!newPath)throw new Error('semantic-diff requires old and new model paths');
    const old=json(resolve(oldPath)),next=json(resolve(newPath)),result={};
    for(const kind of Object.keys(inventory(next))){const a=new Map(inventory(old)[kind].map(x=>[x.id,x.semanticHash])),b=new Map(inventory(next)[kind].map(x=>[x.id,x.semanticHash]));result[kind]={added:[...b.keys()].filter(k=>!a.has(k)),removed:[...a.keys()].filter(k=>!b.has(k)),changed:[...b.keys()].filter(k=>a.has(k)&&a.get(k)!==b.get(k))};}
    output('success',{mode,effect:'read-only',oldIdentity:modelIdentity(old),newIdentity:modelIdentity(next),changes:result});
  }else{
    output('failure',{code:'usage',message:'MAINTENANCE: expected validate, project, or semantic-diff. project writes only with --output or --write-generated-reference'});process.exitCode=2;
  }
}catch(error){output('failure',{code:'exception',message:error.message});process.exitCode=2;}
