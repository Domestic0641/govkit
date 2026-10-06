#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import process from 'node:process';
import { parseReadableYaml } from '../lib/agent-action-runtime/yaml.mjs';
import {loadAction,actionSourceIdentity} from '../lib/agent-action-runtime/action.mjs';
import {familyCatalog,renderAction} from '../lib/agent-action-runtime/governance-family.mjs';
import { factExecutionTrace } from '../lib/agent-action-runtime/facts.mjs';

export function render(catalog) {
  const ownerRows = catalog.facts.map((fact) => `| \`${fact.id}\` | ${fact.label} | \`${fact.presenter}\` | ${fact.valueContract} | ${fact.source} | ${fact.freshness}; ${fact.applicability} | ${fact.failure} | ${fact.limitation} |`).join('\n');
  const sections = catalog.facts.map((fact) => { const trace = factExecutionTrace(fact); return `### \`${fact.id}\`\n\n- Label: ${fact.label}\n- Presenter: \`${fact.presenter}\`\n- Value contract: ${fact.valueContract}\n- Supplier: \`${fact.supplier}\`\n- Implementation: \`${trace.implementation}\`\n- Collector: \`${trace.collector}\`\n- Selector: \`${trace.selector}\`\n- Projector: \`${trace.projector}\`\n- Validator: \`${trace.validator}\`\n- Provenance: \`${trace.provenance}\`\n- Source: ${fact.source}\n- Freshness: \`${trace.freshness}\`\n- Failure: \`${trace.failure}\`\n- Applicability: \`${trace.applicability}\`\n- Limitation: ${fact.limitation}`; }).join('\n\n');
  return `<!-- Generated from .openspec-kit/config/agent-actions/facts.yaml; do not edit. -->\n# Agent-action fact catalog\n\nThis catalog supplies observations, not authority or readiness. Actions request facts; the shared engine reuses one invocation observation map with explicit consequential rechecks. Confirmation selects instructions using optional native session context. Fresh acquisition and preparation add the target catalog; continuation uses only its declared facts. Lifecycle diagnostics remain with their workflow owners.\n\n## Owner view\n\nUse this table to understand what the agent can observe. A fact can inform qualification, but its value cannot decide authority or readiness.\n\n| Fact | Label | Presenter | What it tells the agent | How obtained | When refreshed and included | If unavailable | What it cannot decide |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n${ownerRows}\n\n## Available base facts\n\nThe catalog makes these facts available. Each procedure declares its selection; availability does not require every supplier to run:\n\n${catalog.baseSelection.map((fact) => `- \`${fact}\``).join('\n')}\n\n## Maintainer details\n\nThe fields below connect each owner-visible fact to its implementation and validation contract.\n\n${sections}\n`;
}

const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const block=value=>'<pre>'+escape(typeof value==='string'?value:JSON.stringify(value,null,2))+'</pre>';
export function renderEffects(effects) {
  return '<!-- Generated from effects.yaml; do not edit. -->\n# Agent-action effect catalog\n\nEffects change session or external state. Reads are observations or inspection IO.\n\n'+effects.map(effect=>`## ${effect.id}\n\n${effect.meaning}\n\nOwner: ${effect.owner}\n\nWhen available: ${effect.applicability}\n\nEvidence: ${effect.evidence}\n`).join('\n');
}
export async function renderReview(root,loaded,capture=null) {
  const catalog=await familyCatalog(root,loaded.action,null,loaded.catalog,loaded.effects);
  const sourceIdentity=await actionSourceIdentity(root,loaded);
  const command=catalog.command;
  let content='<h1>Governance actions</h1><p>Reads are observations. Effects change session state. History is context; authority stays with the user and workflows.</p>';
  content+='<h2>Command</h2><p><strong>'+escape(catalog.family)+'</strong>: '+escape(command.purpose)+'</p><ul>'+Object.entries(command.operations).map(([name,definition])=>'<li>'+escape(name)+(definition.options.length?' — '+escape(definition.options.join(', ')):'')+'</li>').join('')+'</ul>';
  content+='<details><summary>Failure diagnostics and mechanical guards</summary>'+block({guards:command.guards,failures:command.failures})+'</details>';
  content+='<h2>Routing</h2>';
  for(const route of command.routes)content+='<p>'+escape(route.description)+' → <a href="#'+escape(route.action)+'">'+escape(route.action)+'</a></p><details><summary>Route evidence and implementation</summary>'+block({...route,source:command.path,capturedCalls:(capture?.calls??[]).filter(c=>c.invocationRecord?.route?.id===route.id).map(c=>({toolCallId:c.toolCallId,kind:'non-model SDK fixture',result:c.structuredResult}))})+'</details>';
  content+='<h2>Actions</h2>';
  for(const [id,action] of Object.entries(catalog.actions)) {
    const preview=await renderAction(root,loaded.action.actions[id],action.inputs?{placement:'Synthetic placement preview; not a current location qualification.'}:{});
    content+='<section id="'+escape(id)+'"><h3>'+escape(id)+'</h3><p>Procedure — synthetic source renderer preview</p>'+block(preview)+'<p>Requested observations</p>'+ (action.facts.visible.length?'<ul>'+action.facts.visible.map(id=>'<li>'+escape(id)+'</li>').join('')+'</ul>':'<p>No additional visible observations.</p>')+'<p>Rules</p><ul>'+action.rules.map(rule=>'<li>'+escape(rule.path+'#'+rule.anchor)+' ('+escape(rule.delivery)+')</li>').join('')+'</ul>';
    const observed=(capture?.calls??[]).filter(c=>c.invocationRecord?.action===id);
    content+='<details><summary>Advanced source, parameters, suppliers and captures</summary>'+block({declaration:action.declaration,procedure:action.procedure,inputs:action.inputs??{},internalObservations:action.facts.internal,sourceIdentity,facts:loaded.catalog.facts.filter(f=>[...action.facts.visible,...action.facts.internal].includes(f.id))})+observed.map(call=>'<details><summary>Non-model SDK fixture '+escape(call.toolCallId)+'</summary>'+block(call.stdout||call.error)+block(call.structuredResult)+'</details>').join('')+'</details></section>';
  }
  content+='<h2>Effects</h2>';
  for(const effect of catalog.effects) {
    const latest=(capture?.calls??[]).findLast(c=>c.structuredResult?.effects?.some(e=>e.id===effect.id));
    content+='<h3>'+escape(effect.id)+'</h3><p>'+escape(effect.meaning)+'</p>'+block(latest?{kind:'latest non-model SDK fixture; not live proof',outcome:latest.structuredResult.effects.find(e=>e.id===effect.id)}:'No observed write result in this source-only view.')+'<details><summary>Capability and evidence contract</summary>'+block(effect)+'</details>';
  }
  content+='<details><summary>Machine contracts and source identity</summary>'+block({sourceIdentity,...catalog})+'</details>';
  return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Governance actions</title><style>body{font:16px/1.5 system-ui;max-width:1000px;margin:2rem auto;padding:1rem;color:#172b45}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f3f5f8;padding:1rem}section{border-top:1px solid #ccd}summary{cursor:pointer}details{margin:1rem 0}</style>'+content+'</html>\n';
}
async function main() {
  const root=process.cwd(),loaded=await loadAction(root);
  const outputs={
    '.openspec-kit/docs/generated/agent-action-facts.md':render(loaded.catalog),
    '.openspec-kit/docs/generated/agent-action-effects.md':renderEffects(loaded.effects),
    '.openspec-kit/docs/generated/governance-actions.html':await renderReview(root,loaded),
  };
  for(const [path,expected] of Object.entries(outputs))if(process.argv.includes('--check')) {
    if(await readFile(resolve(root,path),'utf8').catch(()=> '')!==expected){process.stderr.write(path+' drift\n');process.exitCode=1;}
  }else await writeFile(resolve(root,path),expected);
}
if(process.argv[1]?.endsWith('generate-agent-action-catalog.mjs'))await main();
