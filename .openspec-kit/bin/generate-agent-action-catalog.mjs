#!/usr/bin/env node
import { readFile, writeFile, mkdir, lstat } from 'node:fs/promises';
import { resolve, posix } from 'node:path';
import process from 'node:process';
import { parseReadableYaml } from '../lib/agent-action-runtime/yaml.mjs';
import {loadAction,actionSourceIdentity} from '../lib/agent-action-runtime/action.mjs';
import {familyCatalog,renderAction} from '../lib/agent-action-runtime/governance-family.mjs';
import {renderConfirmationInstructions} from '../config/agent-actions/governance/command.mjs';
import {validateWorkingStateInput} from '../lib/agent-action-runtime/contracts.mjs';
import { renderFacts, instructionSection } from '../lib/agent-action-runtime/template.mjs';
import { factExecutionTrace } from '../lib/agent-action-runtime/facts.mjs';

export function render(catalog) {
  const ownerRows = catalog.facts.map((fact) => `| \`${fact.id}\` | ${fact.label} | \`${fact.presenter}\` | ${fact.valueContract} | ${fact.source} | ${fact.freshness}; ${fact.applicability} | ${fact.failure} | ${fact.limitation} |`).join('\n');
  const sections = catalog.facts.map((fact) => { const trace = factExecutionTrace(fact); return `### \`${fact.id}\`\n\n- Label: ${fact.label}\n- Presenter: \`${fact.presenter}\`\n- Value contract: ${fact.valueContract}\n- Supplier: \`${fact.supplier}\`\n- Implementation: \`${trace.implementation}\`\n- Collector: \`${trace.collector}\`\n- Selector: \`${trace.selector}\`\n- Projector: \`${trace.projector}\`\n- Validator: \`${trace.validator}\`\n- Provenance: \`${trace.provenance}\`\n- Source: ${fact.source}\n- Freshness: \`${trace.freshness}\`\n- Failure: \`${trace.failure}\`\n- Applicability: \`${trace.applicability}\`\n- Limitation: ${fact.limitation}`; }).join('\n\n');
  return `<!-- Generated from .openspec-kit/config/agent-actions/facts.yaml; do not edit. -->\n# Agent-action fact catalog\n\nThis catalog supplies observations, not authority or readiness. Actions request facts; the shared engine reuses one invocation observation map with explicit consequential rechecks. Confirmation selects instructions using optional native session context. Establish and Continue show branch only; Pure actions facts retrieves the target catalog on demand. GOVERNED submission independently qualifies current targets. Lifecycle diagnostics remain with their workflow owners.\n\n## Owner view\n\nUse this table to understand what the agent can observe. A fact can inform qualification, but its value cannot decide authority or readiness.\n\n| Fact | Label | Presenter | What it tells the agent | How obtained | When refreshed and included | If unavailable | What it cannot decide |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n${ownerRows}\n\n## Available base facts\n\nThe catalog makes these facts available. Each procedure declares its selection; availability does not require every supplier to run:\n\n${catalog.baseSelection.map((fact) => `- \`${fact}\``).join('\n')}\n\n## Maintainer details\n\nThe fields below connect each owner-visible fact to its implementation and validation contract.\n\n${sections}\n`;
}

const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const block=value=>'<pre>'+escape(typeof value==='string'?value:JSON.stringify(value,null,2))+'</pre>';
export function renderEffects(effects) {
  return '<!-- Generated from effects.yaml; do not edit. -->\n# Agent-action effect catalog\n\nEffects change session or external state. Reads are observations or inspection IO.\n\n'+effects.map(effect=>`## ${effect.id}\n\n${effect.meaning}\n\nOwner: ${effect.owner}\n\nWhen available: ${effect.applicability}\n\nEvidence: ${effect.evidence}\n`).join('\n');
}
export function deliveredFactAudit(loaded, invocation) {
  const action = loaded.action.actions[invocation.action];
  if (!action) throw Error('audit-action-unavailable');
  const presentations = Object.fromEntries(loaded.catalog.facts.map(fact => [fact.id, fact]));
  const delivered = action.facts.map(id => {
    const observation = invocation.facts.find(fact => fact.definition === id);
    if (!observation) throw Error('audit-fact-unavailable:'+id);
    const retained = observation.capture !== 'digest-only' || observation.value !== null;
    const rendered = retained ? renderFacts([observation], [], presentations) : 'Full value was not retained inline in this bounded native record. Inspect original captured stdout; no reconstructed value is claimed.';
    const value = observation.value;
    return { id, purpose: presentations[id].limitation, source: presentations[id].source,
      selection: id === 'target.catalog' ? 'Unarchived Changes/Bugs/Features/Roadmaps; short improvement/placement legend; confirmed default or one preferred observed local/detached/unknown location, with other copies in audit. Full source paths/titles and archive conflicts are audit-only.' : 'Declared action fact; complete fact-owned rendering.',
      rendered, characters: rendered.length, utf8Bytes: Buffer.byteLength(rendered),
      ...(id === 'target.catalog' && retained ? { counts: { collected: value.candidates.length,
        delivered: value.candidates.filter(row => row.status !== 'archived').length,
        archiveOnlyOmitted: value.candidates.filter(row => row.status === 'archived').length,
        conflicts: value.candidates.filter(row => row.conflict).length } } : {}) };
  });
  return { action: action.id, delivered, collectedButNotDelivered: invocation.facts.filter(fact => !action.facts.includes(fact.definition)).map(fact => fact.definition) };
}
function auditHtml(audit) {
  return audit.delivered.map(fact => '<h4>'+escape(fact.id)+'</h4>'+block({purpose:fact.purpose,source:fact.source,selection:fact.selection,characters:fact.characters,utf8Bytes:fact.utf8Bytes,counts:fact.counts})+block(fact.rendered)).join('') + '<p>Collected but not delivered: '+escape(audit.collectedButNotDelivered.join(', ') || 'none')+'</p>';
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
  content+='<h2>Facts delivered to the agent</h2><p>Exact fact-owned rendering is shown separately from sample instruction previews. This view cannot infer owner comprehension or agent compliance.</p>';
  if (!capture) content+='<p>No actual repository capture supplied. The previews below use illustrative data, not repository-scale collector output.</p>';
  for (const call of capture?.calls ?? []) if (call.invocationRecord?.action && !call.error) content+='<h3>'+escape(capture.kind ?? 'Non-model SDK fixture')+' — '+escape(call.toolCallId)+'</h3>'+auditHtml(deliveredFactAudit(loaded,call.invocationRecord))+'<details><summary>Collected structured evidence, including omitted rows</summary>'+block(call.invocationRecord.facts)+'</details>';
  content+='<h2>Actions</h2>';
  for(const [id,action] of Object.entries(catalog.actions)) {
    const preview=await markdownPreview(root,loaded.action.actions[id],action.procedure,loaded);
    content+='<section id="'+escape(id)+'"><h3>'+escape(id)+'</h3><p>Complete CLI instruction preview — synthetic values; actual Pi recording is separate</p>'+block(preview)+'<p>Requested observations</p>'+ (action.facts.length?'<ul>'+action.facts.map(id=>'<li>'+escape(id)+'</li>').join('')+'</ul>':'<p>No additional visible observations.</p>')+'<p>Rules</p><ul>'+action.rules.map(rule=>'<li>'+escape(rule.path+'#'+rule.anchor)+' ('+escape(rule.delivery)+')</li>').join('')+'</ul>';
    const observed=(capture?.calls??[]).filter(c=>c.invocationRecord?.action===id);
    content+='<details><summary>Advanced source, parameters, suppliers and captures</summary>'+block({declaration:action.declaration,procedure:action.procedure,inputs:action.inputs??{},sourceIdentity,facts:loaded.catalog.facts.filter(f=>action.facts.includes(f.id))})+observed.map(call=>'<details><summary>Non-model SDK fixture '+escape(call.toolCallId)+'</summary>'+block(call.stdout||call.error)+block(call.structuredResult)+'</details>').join('')+'</details></section>';
  }
  content+='<h2>Effects</h2>';
  for(const effect of catalog.effects) {
    const latest=(capture?.calls??[]).findLast(c=>c.structuredResult?.effects?.some(e=>e.id===effect.id));
    content+='<h3>'+escape(effect.id)+'</h3><p>'+escape(effect.meaning)+'</p>'+block(latest?{kind:'latest non-model SDK fixture; not live proof',outcome:latest.structuredResult.effects.find(e=>e.id===effect.id)}:'No observed write result in this source-only view.')+'<details><summary>Capability and evidence contract</summary>'+block(effect)+'</details>';
  }
  content+='<details><summary>Machine contracts and source identity</summary>'+block({sourceIdentity,...catalog})+'</details>';
  return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Governance actions</title><style>body{font:16px/1.5 system-ui;max-width:1000px;margin:2rem auto;padding:1rem;color:#172b45}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f3f5f8;padding:1rem}section{border-top:1px solid #ccd}summary{cursor:pointer}details{margin:1rem 0}</style>'+content+'</html>\n';
}
const projectionHome='.openspec-kit/docs/action-families/';
const note='<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->\n';
const actionName=id=>id.slice('governance.'.length);
const actionPage=id=>actionName(id)+'.review.md';
const factList=ids=>ids.length?ids.map(id=>'`'+id+'`').join(', '):'None requested by this action.';

// Rebase source-relative links for the documentation review file, while preserving
// instruction text. Included canonical sections retain their own link origins.
export async function rebaseInstructionLinks(root,action,output,rendered) {
  const links=new Map();
  for(const path of [action.procedure,...action.rules.filter(r=>r.delivery==='include').map(r=>r.path)]) {
    const source=await readFile(resolve(root,path),'utf8');
    for(const match of source.matchAll(/\]\(([^)]+)\)/g)) {
      const href=match[1];if(href.startsWith('#')||/^[a-z]+:/i.test(href))continue;
      const [file,...anchor]=href.split('#');
      const target=posix.normalize(posix.join(posix.dirname(path),file))+(anchor.length?'#'+anchor.join('#'):'');
      if(links.has(href)&&links.get(href)!==target)throw Error('projection-link-origin-ambiguous:'+href);
      links.set(href,target);
      if (target.startsWith('AGENTS.md#')) links.set(target,target); // Runtime AGENTS links are root-relative.
    }
  }
  for(const rule of action.rules.filter(r=>r.delivery==='reference')) {
    const target=rule.path === '.openspec-kit/standards/governed-routing.md' ? 'AGENTS.md#'+rule.anchor : rule.path+'#'+rule.anchor;
    links.set(target,target);
    links.set(posix.relative(posix.dirname(action.procedure),rule.path)+'#'+rule.anchor,target);
  }
  return rendered.replace(/\]\(([^)]+)\)/g,(match,href)=>{
    if(!links.has(href))return match;
    const [file,...anchor]=links.get(href).split('#');
    return ']('+posix.relative(posix.dirname(output),file)+(anchor.length?'#'+anchor.join('#'):'')+')';
  });
}

async function markdownPreview(root,action,output,loaded) {
  const continuing=action.id==='governance.continue-frame',validated=action.id==='governance.after-validation';
  const mode=continuing||validated?'governed':null; // Representative state; the generic action serves all four modes.
  const state=mode?validateWorkingStateInput(mode==='governed'?{workingMode:mode,frame:{target:{kind:'change',identity:'example-change'},authority:{authorizedEntry:'osgk-change-execute',provenance:['SAMPLE owner direction: execute example-change; illustrative only, not actual authorization.']}}}:{workingMode:mode}):null;
  const body=await renderAction(root,action,action.inputs?{placement:'SAMPLE: matched; current and required branch change/example-change. This is not a current placement check.'}:{});
  const samples={branch:'change/example-change',path:'/SAMPLE/worktree',scalar:'SAMPLE runtime value',multiline:'SAMPLE runtime value',table:[],fields:{sample:'Runtime supplies these fields.'},binding:{sample:'Runtime supplies this binding.'},'git-porcelain':[],
    'target-catalog':{candidates:[{kind:'change',identity:'example-change',status:'active',onDefaultBranch:true,path:'openspec/changes/example-change/.openspec.yaml',source:'SAMPLE worktree'}],defaultBranch:'main',defaultWorktree:'/SAMPLE/worktree',coverage:{complete:true,limitation:'SAMPLE catalog for the preview; no real target scan performed.',sources:[]}}};
  const presentations=Object.fromEntries(loaded.catalog.facts.map(f=>[f.id,f]));
  const visible=action.facts.map(id=>({definition:id,value:samples[presentations[id].presenter],failureResult:null}));
  const rendered=renderConfirmationInstructions({state,entry:state?.frame&&validated?{path:'.agents/skills/osgk-change-execute/SKILL.md'}:null,body,visible,presentations,
    action:action.id,validated:validated,
    prior:{available:continuing,reason:'SAMPLE: no usable prior history.'},
    recording:{historyRecorded:'unknown',reason:'SAMPLE: native append pending; actual result supplied by the Pi adapter.'}});
  return rebaseInstructionLinks(root,action,output,rendered);
}

export async function renderMarkdownProjections(root,loaded) {
  const {command,actions}=loaded.action,outputs={};
  const familyHome=projectionHome+loaded.action.id+'/';
  const overview=familyHome+'README.md',commandPath=familyHome+'command.review.md',journeyPath=familyHome+'agent-journey.review.md';
  outputs[projectionHome+'README.md']=note+`# Action-family review documentation\n\nReview the framework and each supported family here; runtime configuration and procedures remain in their source folders.\n\n- [${loaded.action.id}](${loaded.action.id}/README.md): command, routing, actions, instruction journey and schema relationships.\n- [Available facts](facts.review.md) and [write effects](effects.review.md): shared catalogs.\n\n## Keeping the pages current\n\nThe agent regenerates these pages after source edits with \`node .openspec-kit/bin/generate-agent-action-catalog.mjs\`. Run the same command with \`--check\` to report missing/stale outputs without writing. The existing fact-catalog tests exercise this check. No background watcher updates files. Generated pages are not edited manually; they are derived from command/action/procedure/rule/catalog sources.\n\nThe machine catalog reads sources on demand with \`./osgk actions catalog --json\`. Candidate-specific captured output remains in its change evidence folder and retains its source checkpoint; it is not automatically updated into new live proof.\n`;
  outputs[overview]=note+`# Command and action management\n\n[All families](../README.md)\n\nThe command reads mechanical observations and selects an action. The action supplies its procedure, requested facts and canonical rules. The immediate result describes what was served or validated. Pi separately reports any session-history write.\n\n## Read in this order\n\n1. [Agent journey](agent-journey.review.md): when instructions arrive and what the agent receives.\n2. [Command](command.review.md): operations, observations, routes, checks, failures and possible writes.\n3. The action pages below: instructions, facts, rules and editable sources.\n4. [Available facts](../facts.review.md) and [write effects](../effects.review.md).\n\nAutomatic delivery or submission → observations/checks → route → Command result → Selected action → Agent instructions (procedure + requested facts + rules). Pi updates recording status in Command result.\n\n## Action pages\n\n| Action | Selected when |\n| --- | --- |\n${Object.values(actions).map(action=>`| [${actionName(action.id)}](${actionPage(action.id)}) | ${command.routes.filter(r=>r.action===action.id).map(r=>r.description).join(' ')} |`).join('\n')}\n\n## Management and evidence\n\nThese Markdown pages are current-source projections in the dedicated family documentation folder, with formatted instruction previews. They contain no observed live-agent outcomes. The HTML [source view](../../generated/governance-actions.html) offers expandable detail. Change-local captured views remain evidence for their exact candidate, not the reusable management home. The machine catalog is read from current sources using \`./osgk actions catalog --json\`; \`--action <id>\` selects one action.\n\nTo change instructions edit the linked procedure, to change action facts/rules edit its YAML, and to change routing edit [command.mjs](../../../config/agent-actions/governance/command.mjs). Then run \`node .openspec-kit/bin/generate-agent-action-catalog.mjs\`; \`--check\` detects stale projections. Generation is explicit, not a background watcher.\n\nThe command’s finite route destinations define family membership. The loader validates each action ID and fixed declaration path; file presence alone does not enroll an action. No separate family index is maintained.\n\n## Advanced machine contracts\n\n| Contract | Scope |\n| --- | --- |\n| [Working-state input](../../../config/agent-actions/schemas/working-state-input.schema.json) | Agent submission: mode and, for GOVERNED, a frame. |\n| [Governed frame](../../../config/agent-actions/schemas/governed-frame.schema.json) | Target and authority evidence inside GOVERNED state. |\n| [Working state](../../../config/agent-actions/schemas/working-state.schema.json) | Validated input with version identifiers added. |\n| [Working-confirmation result](../../../config/agent-actions/schemas/working-confirmation-result.schema.json) | Immediate governance semantic result and recording information. |\n| [Action invocation](../../../config/agent-actions/schemas/action-invocation.schema.json) | Shared call record, with current governance/effect-specific checks. |\n| [Invocation result](../../../config/agent-actions/schemas/action-invocation-result.schema.json) | Generic instructions, typed failure or governance result. |\n| [History context](../../../config/agent-actions/schemas/action-history-context.schema.json) | Current governance determination selected from Pi history. |\n\nSchemas describe shape; runtime code also checks field relationships, identities and bounds. History and records grant no authority.\n`;
  outputs[commandPath]=note+`# Command: ${command.id}\n\n${command.purpose}\n\n[Overview](README.md) · [Agent journey](agent-journey.review.md) · [Executable definition](../../../config/agent-actions/governance/command.mjs)\n\n## Operations\n\n| Form | What happens |\n| --- | --- |\n| \`./osgk governance.confirm-frame\` | Default retrieve: serve establishment or a continuation action from current mechanical context. |\n| \`./osgk governance.confirm-frame establish\` | Refuse missing mode; use typed submission or pure target facts. |\n| \`./osgk governance.confirm-frame establish --mode "governed" --target "example-change" --entry "osgk-change-execute" --provenance 'Owner requested Execute on example-change.'\` | Construct the strict state from typed arguments; validate it and serve the matching after-validation action. |\n\nThe command does not interpret the user's message. The agent does that using the selected instructions. In particular, a continuation action tells the agent to notice changed direction or revocation and establish again when required.\n\n## Command observations — before action selection\n\n${command.observations.map(id=>'- `'+id+'`').join('\n')}\n\nThese are command-level observations, not an action's internal fact list. Repository/worktree identity protect location and history consistency; branch supplies current placement evidence. A GOVERNED submission collects and rechecks named local target evidence (\`target.selected\`), without an unrelated catalog. Selected actions can request additional facts, collected only when missing from this invocation.\n\n## Pi session context\n\nThe host supplies session and tool-call identity, conversation branch/ancestry and selected prior action records with visible tool results. The command validates these before reusing a prior determination. The records live in Pi session history; there is no separate governance ledger. Native conversation branch is distinct from Git branch.\n\nNew/fork/tree/unverified contexts establish fresh. Matching resume/reload permits history validation, rather than guaranteeing reuse. Source/session/worktree mismatch, missing terminal results or uncertain history prevents reuse. History supplies context, never permission.\n\n## Routes — same entries used by execution\n\n| Route ID | Condition | Selected action |\n| --- | --- | --- |\n${command.routes.map(r=>`| \`${r.id}\` | ${r.description} | [${actionName(r.action)}](${actionPage(r.action)}) |`).join('\n')}\n\n## Mechanical checks\n\n${command.guards.map(g=>'- **'+g.id+':** '+g.description).join('\n')}\n\nBefore accepting a submitted determination, the command checks repository/worktree/branch again and compares selected-target evidence for GOVERNED. A recheck records its reason and before/after digests/times. A relevant change refuses validation; it does not silently replace the original observation. This is a deliberate submission check, distinct from ordinary fact reuse.\n\n## Failures\n\nA failed command returns a code, diagnostic, known outcome, fix and effect information. It selects no recovery action.\n\n| Code | Next step |\n| --- | --- |\n${Object.entries(command.failures).map(([id,fix])=>`| \`${id}\` | ${fix} |`).join('\n')}\n\n## Possible write\n\n${[...new Set(Object.values(command.operations).flatMap(op=>op.effects))].map(id=>'- `'+id+'` — see [effect meaning and actual outcome](../effects.review.md).').join('\n')}\n\nSource/fact/history reads are observations. Catalog/projection inspection writes no session history. Successful validation does not prove that recording succeeded or that the agent completed its work.\n`;
  for(const action of Object.values(actions)) {
    const path=familyHome+actionPage(action.id);
    const preview=await markdownPreview(root,action,path,loaded);
    outputs[path]=note+`# Action: ${actionName(action.id)}\n\n[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)\n\n## When delivered\n\n${command.routes.filter(r=>r.action===action.id).map(r=>'- '+r.description+' Route: `'+r.id+'`.').join('\n')}\n\n## What this action requests\n\n- **Facts shown to the agent:** ${factList(action.facts)}\n- **Command observations:** separate; see [command observations](command.review.md#command-observations--before-action-selection).\n${Object.entries(action.inputs??{}).map(([id,input])=>'- **Parameter `'+id+'`:** '+input.provenance+'. The procedure token `{{'+id+'}}` is replaced with this command-produced string before delivery; it is not a fact ID or an agent judgment field. Missing/undeclared parameters refuse loading/rendering.').join('\n')}\n\nEvery action fact is delivered to the agent. Command observations precede selection and remain separate.\n\n## Rules\n\n${action.rules.map(r=>`- [${r.anchor.replaceAll('-',' ')}](${posix.relative(posix.dirname(path),r.path)}#${r.anchor}) — ${r.delivery==='include'?'section body included in instructions':'reference link delivered without its body'}.`).join('\n')}\n\n## Instruction preview — formatted Markdown\n\nThe following is the full CLI instruction output assembled by the same formatter the command uses: Command result (mode/frame and recording status), Selected action, then Agent instructions with requested facts and rules. All state/fact/placement values are illustrative samples; no collectors or native append run. Pi subsequently updates the result section with its actual append outcome. Links are rebased for this review file.\n\n${preview}\n## Editable sources\n\n- [Action YAML](${posix.relative(posix.dirname(path),action.declaration)}): requested facts, rules and parameter declarations.\n- [Procedure Markdown](${posix.relative(posix.dirname(path),action.procedure)}): instructions.\n\nEdit sources, then regenerate. Routing code changes only when intentionally changing selection.\n`;
  }
  const steps=[
    {title:'1. Governance instructions arrive automatically',route:'fresh',invoke:null,situation:'A new user turn asks for work on an example change. No usable prior determination exists.',observes:'The command reads repository/worktree/branch and checks the Pi session context. There is no reusable determination. Establish requests branch only; native GOVERNED submission independently qualifies current target evidence.',next:'The agent reads the instructions, determines mode/target/entry from actual owner direction, and resolves any necessary question. It does not start dependent work while confirmation is unfinished.'},
    {title:'2. The agent submits its determination',route:'validated-governed',invoke:`./osgk governance.confirm-frame establish --mode "governed" --target "example-change" --entry "osgk-change-execute" --provenance 'Owner requested Execute on example-change.'`,situation:'The agent has resolved that the owner authorized GOVERNED Execute on example-change. The sample arguments illustrate its submission; they are not actual permission.',observes:'The command checks input structure, current source identity, target/entry compatibility and placement. It compares selected-target evidence and checks repository/worktree/branch again before accepting the submission.',next:'The agent follows the selected workflow’s independent admission and action-scope checks. It continues existing workflow progress rather than restarting the recorded entry.'},
    {title:'3. Continuation instructions arrive automatically',route:'continue-governed',invoke:null,situation:'The owner sends another related message. Matching usable Pi history contains the earlier GOVERNED determination.',observes:'The command reads its location observations and qualifies matching session/worktree/conversation-branch/source history and visible terminal results. It can reuse the determination as context. It does not interpret the new message.',next:'The agent checks the latest owner message for stops, restrictions, changed mode/target/entry or unclear authority. If unchanged, it continues the actual workflow; if changed, it obeys the stop/limit and establishes the new determination.'},
  ];
  let journey=note+`# Agent instruction journey\n\n[Overview](README.md) · [Command routes](command.review.md)\n\nThis is a realistic source-derived walkthrough, not a live-agent transcript. Every stage shows automatic delivery or an actual submission → observations → selected route → assembled procedure/facts/rules → received instructions → next agent step. Automatic pre-model context is not a model-issued tool call. Example values are explicitly hypothetical; the actual runtime uses the same output formatter. All four modes use the same continuation and post-validation [action pages](README.md#action-pages); the displayed mode determines which AGENTS obligations apply.\n\n## Scenario\n\nAn owner wants an agent to Execute an already reviewed change called example-change. The worktree is on change/example-change. First we start with no usable confirmation history, then submit a resolved determination, then continue on a later turn. This example does not grant permission or prove that an agent actually followed the instructions.\n\nManaged AGENTS directs the agent to follow current Governance instructions supplied before answers or dependent work. The qualified Pi integration assembles Establish or the matching continuation before the first model request for each human message. A clarification answer is ordinary new human input, interpreted with its preceding question; no marker or consumption bypass is required. Fresh automatic context supplies Establish; healthy unchanged continuation requires no retrieval or re-establishment. Clear complete authorized states may submit directly; uncertainty requires owner clarification or pure on-demand target evidence.\n\n`;
  for(const step of steps) {
    const route=command.routes.find(r=>r.id===step.route);if(!route)throw Error('journey-route-missing:'+step.route);
    const action=actions[route.action];
    journey+=`## ${step.title}\n\n${step.situation}\n\n`;
    journey+=step.invoke ? `### Agent submits\n\n\`\`\`sh\n${step.invoke}\n\`\`\`\n\n` : `### Integration delivers before the model request\n\nThe qualified Pi before_agent_start/context hooks assemble and project these instructions. No agent-issued retrieval occurs. Native custom-entry and delivery receipts remain separate from semantic validation, provider acceptance and disk durability.\n\n`;
    journey+=`### Command observes and checks\n\n${step.observes}\n\nCommand-owned observations: ${factList(command.observations)}. These precede action selection and are not internal action facts.\n\n### Command routes\n\n**Condition:** ${route.description}\n\n**Selected route:** \`${route.id}\` → **action:** [${actionName(action.id)}](${actionPage(action.id)}). The projection reads the same route entry that execution uses.\n\n### Instructions are assembled\n\n| Ingredient | Source / delivery |\n| --- | --- |\n| Mode/frame summary | ${step.route==='fresh'?'No usable prior determination; the command reports this rather than inventing a frame.':'Current validated or reused state; the command supplies this before action text.'} |\n| Procedure | [${posix.basename(action.procedure)}](${posix.relative(posix.dirname(journeyPath),action.procedure)}) |\n| Facts shown | ${factList(action.facts)} Collected through the shared catalog only if missing. |\n${action.rules.map(rule=>`| Rule: ${rule.anchor.replaceAll('-',' ')} | [Canonical section](${posix.relative(posix.dirname(journeyPath),rule.path)}#${rule.anchor}); ${rule.delivery==='include'?'body inserted':'link delivered, body not inserted'}. |`).join('\n')}\n\n`;
    if(action.inputs?.placement)journey+='The command also supplies its placement-check string. The renderer replaces `{{placement}}` before delivery; the agent never fills this placeholder itself.\n\n';
    journey+=`### What the agent receives\n\nThe selected instruction body is below, using the shared formatter with sample frame/facts and hypothetical recording status. For automatic stages this illustrates pre-model delivery, not a real tool call. On the Pi path the adapter subsequently adds the actual append outcome; this source preview cannot claim a performed write.\n\n<details>\n<summary>Read the complete rendered instructions for this step</summary>\n\n${await markdownPreview(root,action,journeyPath,loaded)}\n</details>\n\n### What the agent does next\n\n${step.next}\n\n`;
  }
  journey+=`## Manual fallback\n\nIf current automatic context is absent, the agent runs and awaits \`./osgk governance.confirm-frame\` from the repository root before dependent work. An ordinary answer uses its conversational context; unresolved meaning still blocks dependent work. This fallback is not the ordinary automatic path.\n\n## When the path changes\n\nClear authorized changed direction can submit directly. Uncertain mode, target, entry, permission or applicability uses direct owner clarification and, where needed, pure target facts. Mode/target switches require the approvals specified by the shared procedure, including its READ-ONLY and same-target entry-only exceptions. New/fork/tree/mismatched or unusable history selects establishment instead of continuation. Failed input/checks return a diagnostic and fix, not a recovery action; dependent work stops. Proven pre-serving CLI input rejection permits only a corrected sufficiently authorized submission; partial or uncertain outcomes require narrow diagnosis without replay. Related discussion does not itself change the target or mode.\n\n## Auditing real received output\n\nThese examples show source-derived automatic delivery and typed CLI submission, not an actual model's behavior. Candidate evidence separately contains a captured SDK journey showing full stdout and post-append status. That non-model evidence proves mechanical serving within its conditions, not authentic permission or actual ordinary Pi/Paseo compliance. Owner comprehension and live qualification remain separate gates.\n`;
  journey+=`## Delivered input and internal continuation — candidate source preview

Ordinary before_agent_start preparation is bound once to finalized native user input at context. Direct queued steering/follow-up may bypass that hook; context recognizes new active-branch native user IDs even after previous delivery retirement. Distinct identical inputs and ordered batches retain every restriction. Queue acceptance is not delivery, permission or retrospective control of in-flight tools. Native Pi follow-up does not establish Paseo-facing availability.

Internal tool/model cycles do not prepare or project another Governance body. For example, the agent may read a file, inspect Git status and read a workflow instruction: all later requests use the loaded kernel, actual conversation/tool results and necessary workflow instructions, with no second dynamic CGF body. Missing/stale essential context blocks effects or uses existing qualified manual recovery. An assistant response or receipt proves neither completed assessment nor permission.

If the agent asks “Which change should I execute?”, it returns the applicable footer. The owner's answer is a new eligible input; ordinary assessment links it to that question, uses the supplied decision without repetition and retains unchanged state without submission or validates an authorized changed state. No terminal marker or new question-consumption record is created.

Delivered steering gets its own initial preparation/projection, including identical-text occurrences and ordered batches. Undelivered or canceled queue entries get none. Tool results are not owner inputs. Failed first projection is distinct from healthy later no-projection. Only positively qualified actual visible manual results supersede failure guidance; lost/stale output and recording uncertainty remain conservative.

### Ordinary clarification — illustrative response

Which change should I execute?

---

- **Working mode:** GOVERNED
- **Target:** change / example-change
- **Authorized entry:** osgk-change-execute
- **Authority evidence:** SAMPLE: previously approved example work; new target unresolved.
- **Current workflow / gate:** Execute / target clarification pending.
- **Branch:** change/example-change
- **Checkpoint / commit:** SAMPLE only; no actual mutation or checkpoint.
- **Next recommended action:** Identify the intended change.

**Control returned because:** Approval required — the new target is unresolved.

The owner's “Continue example-change” reply is ordinary new input. Its actual authority and prior question determine applicability; this sample grants no effects.

This walkthrough has no observed occurrence, assembly, receipt or request-inclusion counts. Those are distinct later proof obligations, not inferred from this preview. Changed-render owner review precedes fixtures; live correctness and comparison each require separate authorization. Injection remains suspended.
`;
  journey+=`
## Generated stable rules

The managed [AGENTS block](../../../../AGENTS.md#frame-decision-rules) and distributed [template](../../../templates/agents-block.md#frame-decision-rules) contain stable rules and working mode guidance generated from one [canonical governed-routing source](../../../standards/governed-routing.md#working-mode-guidance). Edit the canonical source, then regenerate this catalog and both managed copies. Do not edit generated rules separately.

The three action views serve procedures and **reference-only rules**. Hosted projects load AGENTS at session initialization and ordinarily keep Governance policy stable during work. Actions refer to that policy instead of repeating it; actual required loaded policy and continuing context must be qualified; no routine reread or new receipt store is introduced. Kit self-development changes need explicit development-time snapshot checks or a fresh test session where necessary, not extra hosted-project machinery. References grant no assessment or effect permission. See the [runtime trial contract](../../agent-action-runtime.md#generated-stable-rules) for the stable-policy baseline, development-time mitigation and independent authority safeguards.

Count the complete request, not just injected text. The predecessor fourteen-request/six-entry 6R-to-14R illustration applied only to shared Frame Decision Rules. Expanded R includes common and all four mode branches; old entries did not each contain every branch. Recompute whole-request exposure rather than claiming that earlier illustration measures the expanded placement. Reference-only action sizes do not establish that the effective host request contains the required policy. Counts are source text, not measured tokens, cache behavior, billing or savings. Actual host observations, full effective parity and all five trial cases remain gated; missing or stale essential context blocks dependent work; source text and cache counters alone do not prove loading. Injection stays suspended; no activation follows generation.
`;
  outputs[journeyPath]=journey;
  outputs[projectionHome+'facts.review.md']=note+`# Available facts\n\n[Overview](README.md) · [Catalog source](../../config/agent-actions/facts.yaml)\n\nA fact ID names reusable collection code. The command selects routing/safety observations; the action selects additional observations. A value already collected in the invocation is reused. Catalog availability does not cause collection.\n\n| Fact | Meaning | Source | Limit |\n| --- | --- | --- | --- |\n${loaded.catalog.facts.map(f=>`| \`${f.id}\` | ${f.label}: ${f.valueContract} | ${f.source} | ${f.limitation} |`).join('\n')}\n\n[Supplier and provenance details](../generated/agent-action-facts.md) are available separately. Facts are evidence, not permission.\n`;
  outputs[projectionHome+'effects.review.md']=note+`# Write effects\n\n[Overview](README.md) · [Catalog source](../../config/agent-actions/effects.yaml)\n\nReads are observations. Effects can change session or external state.\n\n${loaded.effects.map(e=>`## ${e.id}\n\n${e.meaning}\n\nAvailable when: ${e.applicability}\n\nEvidence: ${e.evidence}\n`).join('\n')}\n## Capability versus actual outcome\n\nAn operation's allowed effect does not say a write happened. Each actual native result separately reports attempted yes/no, performed/failed/unavailable/uncertain, a reason and known/unknown durability. Entry visibility does not independently establish disk persistence. A later append failure does not invalidate semantic validation or authorize replay.\n\nThis source projection contains no latest live result. Inspection itself has no session write effect.\n`;
  return outputs;
}

// Existing generation owns both distributed template and source-worktree entry.
// Only the two stable policy sections are generated; the template keeps its maintained entry duties.
export async function managedEntryOutputs(root) {
  const templatePath = '.openspec-kit/templates/agents-block.md';
  const begin = '<!-- BEGIN OPENSPEC GOVERNANCE KIT -->';
  const end = '<!-- END OPENSPEC GOVERNANCE KIT -->';
  const split = text => {
    if (text.split(begin).length !== 2 || text.split(end).length !== 2
      || text.indexOf(end) < text.indexOf(begin)) throw Error('managed-block-ambiguous');
    const start = text.indexOf(begin), stop = text.indexOf(end) + end.length;
    return {prefix: text.slice(0, start), block: text.slice(start, stop), suffix: text.slice(stop)};
  };
  for (const path of [templatePath, 'AGENTS.md', '.openspec-kit/standards/governed-routing.md']) {
    const info = await lstat(resolve(root, path));
    if (!info.isFile() || info.isSymbolicLink() || info.size > 1024 * 1024) throw Error('managed-entry-source-invalid');
  }
  const source = await readFile(resolve(root, '.openspec-kit/standards/governed-routing.md'), 'utf8');
  const rules = [
    instructionSection(source, 'frame-decision-rules', true),
    instructionSection(source, 'working-mode-guidance', true),
  ].join('\n\n').replaceAll('](../../.agents/', '](.agents/')
    .replaceAll('](../../AGENTS.md#', '](#');
  const template = split(await readFile(resolve(root, templatePath), 'utf8'));
  if (template.prefix.trim() || template.suffix.trim()) throw Error('managed-template-outside-block');
  const notice = '<!-- Generated Frame Decision Rules from governed-routing.md; edit canonical source, then regenerate. -->';
  let entry = template.block.slice(0, -end.length).trimEnd();
  // The generated sections are last, so canonical heading levels/anchors survive.
  if (entry.includes(notice)) {
    if (entry.split(notice).length !== 2) throw Error('managed-rules-ambiguous');
    entry = entry.slice(0, entry.indexOf(notice)).trimEnd();
  } else if (/^## Frame Decision Rules$/mu.test(entry)) throw Error('managed-rules-unowned');
  const block = `${entry}\n\n${notice}\n${rules}\n${end}`;
  const agents = split(await readFile(resolve(root, 'AGENTS.md'), 'utf8'));
  const rootEntry = agents.block.slice(0, -end.length).split(notice)[0].trimEnd();
  if (rootEntry !== entry || agents.block.split(notice).length > 2) throw Error('managed-entry-drift');
  return {
    [templatePath]: block + '\n',
    'AGENTS.md': agents.prefix + block + agents.suffix,
  };
}

async function main() {
  const root=process.cwd(),loaded=await loadAction(root);
  const outputs={
    ...await managedEntryOutputs(root),
    '.openspec-kit/docs/generated/agent-action-facts.md':render(loaded.catalog),
    '.openspec-kit/docs/generated/agent-action-effects.md':renderEffects(loaded.effects),
    '.openspec-kit/docs/generated/governance-actions.html':await renderReview(root,loaded),
    ...await renderMarkdownProjections(root,loaded),
  };
  for(const [path,expected] of Object.entries(outputs))if(process.argv.includes('--check')) {
    // A checkout's CRLF policy does not constitute generated content drift.
    // Compare complete text, ignoring only CRLF versus LF, without rewriting it.
    const actual=await readFile(resolve(root,path),'utf8').catch(()=> '');
    if(actual.replaceAll('\r\n','\n')!==expected.replaceAll('\r\n','\n')){process.stderr.write(path+' drift\n');process.exitCode=1;}
  }else {await mkdir(resolve(root,posix.dirname(path)),{recursive:true});await writeFile(resolve(root,path),expected);}
}
if(process.argv[1]?.endsWith('generate-agent-action-catalog.mjs'))await main();
