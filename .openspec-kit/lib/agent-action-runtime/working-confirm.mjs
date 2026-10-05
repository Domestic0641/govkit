import { profileFor, classifyResult, renderFamilyAction } from './governance-family.mjs';
import { observeFrameFacts, observationValue } from './facts.mjs';
import { validateWorkingStateInput, validateWorkingResult } from './contracts.mjs';
import { nativeContext } from './session.mjs';
import { projectHistory } from './working-session.mjs';
import { qualifyTarget, classifyPlacement, selectedTargetEvidenceFromCatalog, selectedTargetEvidence } from './targets.mjs';
import { resolveRoute } from './routes.mjs';
import { renderFacts } from './template.mjs';
import { loadAction, serveAction } from './action.mjs';

const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
function fail(code, detail) { throw Object.assign(new Error(code),{code,detail}); }
function stateLabel(result, route) {
  const state = result.state;
  const frame = state?.frame;
  const heading = result.status === 'established' ? 'Current governance determination validated.' : result.status === 'prepared' ? 'Prior determination retained as context; no new determination submitted.' : '';
  return `${heading?heading+'\n':''}${state?`Working mode: ${state.workingMode.toUpperCase()}`:'No applicable prior determination is available.'}${frame?`\nTarget: ${frame.target.kind} / ${frame.target.identity}\nAuthorized entry: ${frame.authority.authorizedEntry??'none — discussion/inspection only'}\nAuthority evidence: ${frame.authority.provenance.join('\n')}\n${route?`Selected entry skill: ${route.path}\n`:''}`:''}`;
}
export async function runWorking(args, root, input) {
  const operation = args[0]??'retrieve';
  const preparing = operation === 'establish' && !args.includes('--state');
  const loaded = await loadAction(root);
  if (!['retrieve','establish'].includes(operation)) fail('unsupported-confirm-frame-operation');
  const native = await nativeContext(root);
  return serveAction({root,loaded,operation,native,renderFailure:async error=>
    `Diagnostic: ${error.code??error.message}. Known outcome: no determination.\n${await renderFamilyAction(root,loaded.action,'failure-unchanged')}`,
    resolveResult:async ({sourceIdentity,recording}) => {
    const definition = loaded.action;
    const baseIds = definition.operations.retrieve.facts;
    const facts = await observeFrameFacts(root,process.env,{},baseIds);
    for (const id of ['repository.identity','worktree.identity','git.branch']) if (facts.find(f=>f.definition===id)?.failureResult) fail('required-fact-unavailable',id);
    const worktree = observationValue(facts,'worktree.identity');
    const projection = native.verified && native.history ? projectHistory(native.history.entries,{sessionId:native.sessionId,worktree,resultCallIds:native.history.resultCallIds,ancestorIds:native.ancestors,sourceIdentity,forceFreshContext:native.forceFreshContext}) : projectHistory(null);
    let state = projection.determination;
    let placement, route, determination = null;
    let selectedFacts = facts;
    if (operation==='establish' && !preparing) {
      determination=validateWorkingStateInput(await input('--state'));
      selectedFacts=await observeFrameFacts(root,process.env,{},[...baseIds,'target.catalog']);
      const preparation=projection.preparation;
      if (preparation && preparation.sourceIdentity!==sourceIdentity) fail('working-source-context-changed');
      if (preparation) {
        const { createHash } = await import('node:crypto');
        for (const fact of preparation.facts) {
          const current=selectedFacts.find(f=>f.definition===fact.definition);
          if (!current || fact.sha256 !== createHash('sha256').update(JSON.stringify(current.value)).digest('hex')) fail('preparation-facts-changed');
        }
      }
      if (determination.workingMode==='governed') {
        const catalog=observationValue(selectedFacts,'target.catalog');
        if (!catalog) fail('target-catalog-unavailable');
        const qualification=qualifyTarget(determination.frame.target,catalog,determination.frame.authority.authorizedEntry);
        const fresh=await selectedTargetEvidence(root,determination.frame.target);
        if (!same(selectedTargetEvidenceFromCatalog(determination.frame.target,catalog),fresh)) fail('selected-target-source-changed');
        if (determination.frame.authority.authorizedEntry!==null) route=await resolveRoute(root,determination.frame.authority.authorizedEntry);
        placement=classifyPlacement(determination.frame.target,catalog,observationValue(facts,'git.branch'),qualification);
      }
      const fresh=await observeFrameFacts(root,process.env,{},baseIds);
      for (const id of ['repository.identity','worktree.identity','git.branch']) if (!same(observationValue(facts,id),observationValue(fresh,id)) || fresh.find(f=>f.definition===id)?.failureResult) fail('current-facts-changed');
      state=determination;
    } else {
      const selected=profileFor(definition,preparing?null:state);
      selectedFacts=await observeFrameFacts(root,process.env,{},selected.facts);
      if (preparing || !state) if (!observationValue(selectedFacts,'target.catalog')) fail('target-catalog-unavailable');
    }
    const result=validateWorkingResult({
      schema:'osgk-working-confirmation-result/v2',status:determination?'established':preparing?'prepared':'observed',
      kind:determination?'determination-validated':'instructions-served',state,determination,candidateMode:state?.workingMode??null,
      semanticApplicability:determination?'agent-determination':'not-recorded',effects:[],
      historyRecorded:recording.historyRecorded,historyReason:recording.reason,historyDurability:recording.durability,
      ...(placement?{placement}:{})
    });
    const routeName=classifyResult(result),action=definition.routes[routeName].action,variant=definition.routes[routeName].variant;
    const warning=placement?.status==='mismatch'?`current branch ${placement.currentBranch??'detached'}, required ${placement.requiredBranch}`:placement?.status==='unknown-default'?'default branch placement is unknown':'';
    const body=await renderFamilyAction(root,definition,routeName,warning?{placement:warning}:{});
    const selected=profileFor(definition,preparing?null:state);
    const visible=selectedFacts.filter(f=>definition.actions[action].visibleFacts.includes(f.definition));
    const presentations=Object.fromEntries(loaded.catalog.facts.map(({id,label,presenter,limitation,source,freshness})=>[id,{label,presenter,limitation,source,freshness}]));
    const renderedAgent=`${stateLabel(result,route)}\n\n${body}${visible.length?`\n## Facts\n\n${selected.factPurpose}\n\n${renderFacts(visible,[],presentations)}`:''}\nHistory context: ${projection.available?'available':projection.reason}. Recording: ${recording.historyRecorded}; ${recording.reason}\n`;
    return {result,renderedAgent,action,variant,facts:selectedFacts,inputs:determination?{determination}:{},priorDeterminationRef:projection.priorDeterminationRef};
  }});
}
