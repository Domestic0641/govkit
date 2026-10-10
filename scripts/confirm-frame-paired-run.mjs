#!/usr/bin/env node
// The historical Codex protocol is inert. The corrected Pi protocol and collector
// must be independently frozen and qualified before any live dispatch.
import {readFile} from 'node:fs/promises';
export async function preflight(protocolPath) {
 if (!protocolPath) throw Error('Supply an explicit protocol JSON path; archived protocols remain read-only and grant no dispatch authority.');
 const protocol=JSON.parse(await readFile(protocolPath,'utf8'));
 return {status:'not-authorized-for-dispatch',protocol,reason:'Packet 05 collector qualification and packet 06 protocol/run authority remain pending.'};
}
export async function run() { throw Object.assign(new Error('historical-Codex-paired-run-retired; qualify the frozen Pi collector/protocol before dispatch'),{code:'paired-run-retired'}); }
if(process.argv[1]?.endsWith('confirm-frame-paired-run.mjs')) {
 if(process.argv[2]==='preflight') preflight(process.argv[3]).then(value=>console.log(JSON.stringify(value,null,2))).catch(error=>{console.error(error.message);process.exitCode=1;});
 else {console.error('paired-run-retired: no live dispatch is available from this historical runner');process.exitCode=1;}
}
