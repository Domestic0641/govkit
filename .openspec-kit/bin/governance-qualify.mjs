#!/usr/bin/env node
import { resolve } from 'node:path';
import { loadManifest } from '../lib/governance-qualification/manifest.mjs';
import { observeProduction } from '../lib/governance-qualification/suppliers.mjs';
import { qualify, serializeReport, validateRequest } from '../lib/governance-qualification/report.mjs';

const args=parse(process.argv.slice(2)); const root=resolve(args.root??process.cwd());
const request={change:args.change,action:args.action,operation:args.operation,frameRef:args['frame-ref']};
const loaded=await loadManifest(root); const valid=!validateRequest(request,loaded.manifest);
const observations=valid?observeProduction(request.change,root):{preflight:{supplier:'osgk-preflight',command:'not invoked',status:1,value:null},status:{},apply:{}};
const report=await qualify({manifest:loaded.manifest,manifestSha256:loaded.sha256,request,observations});
process.stdout.write(serializeReport(report)); process.exitCode=report.summary.attentionRequired?1:0;
function parse(values){const out={};const allowed=new Set(['change','action','operation','frame-ref','root']);for(let i=0;i<values.length;i++){const token=values[i];const key=token.slice(2);if(!token.startsWith('--')||i+1>=values.length)throw new Error(`Expected --key value, received ${token}`);if(!allowed.has(key)||key in out)throw new Error(`Unsupported or duplicate input: ${token}`);out[key]=values[++i];}return out;}
