#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { complete, parseCandidateYaml, prepare } from '../lib/governance-tasks/plan-review-preflight.mjs';

const args=parse(process.argv.slice(2));
if(args.command==='prepare') {
  const mutationHandoff=parseCandidateYaml(await readFile(resolve(args.handoff),'utf8'));
  const packet=await prepare({change:args.change,reviewEntryProvenance:args['review-entry-provenance'],mutationHandoff},{root:resolve(args.root??process.cwd())});
  process.stdout.write(`${JSON.stringify(packet,null,2)}\n`);
} else if(args.command==='complete') {
  const packet=parseCandidateYaml(await readFile(resolve(args.packet),'utf8'));
  const result=parseCandidateYaml(await readFile(resolve(args.result),'utf8'));
  process.stdout.write(`${JSON.stringify(complete(packet,result),null,2)}\n`);
} else throw new Error('command must be prepare or complete');

function parse(values){const out={};const allowed=new Set(['change','review-entry-provenance','handoff','root','packet','result']);if(!values.length)throw new Error('Expected prepare or complete');out.command=values[0];for(let i=1;i<values.length;i++){const token=values[i],key=token.slice(2);if(!token.startsWith('--')||i+1>=values.length||!allowed.has(key)||key in out)throw new Error(`Unsupported, duplicate, or incomplete input: ${token}`);out[key]=values[++i];}return out;}
