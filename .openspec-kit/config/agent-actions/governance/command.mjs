import {loadAction, serveAction} from '../../../lib/agent-action-runtime/action.mjs';
import {renderAction} from '../../../lib/agent-action-runtime/governance-family.mjs';
import {createObservationContext, observationValue} from '../../../lib/agent-action-runtime/facts.mjs';
import {validateWorkingStateInput, validateWorkingResult} from '../../../lib/agent-action-runtime/contracts.mjs';
import {nativeContext} from '../../../lib/agent-action-runtime/session.mjs';
import {projectHistory} from '../../../lib/agent-action-runtime/working-session.mjs';
import {qualifyTarget, classifyPlacement, selectedTargetEvidenceFromCatalog, selectedTargetEvidence} from '../../../lib/agent-action-runtime/targets.mjs';
import {resolveRoute} from '../../../lib/agent-action-runtime/routes.mjs';
import {renderFacts} from '../../../lib/agent-action-runtime/template.mjs';
import {createHash} from 'node:crypto';
import {renderConfirmationHeader, renderActionDelivery} from '../../../lib/agent-action-runtime/render.mjs';

const modes = ['governed', 'operate', 'direct', 'read-only'];
const baseFacts = ['repository.identity', 'worktree.identity', 'git.branch'];
const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const fail = code => { throw Object.assign(new Error(code), {code}); };
const route = (id, description, match, action) => ({id, description, match, action});

// These same ordered entries select instructions and supply the owner projection.
export const command = Object.freeze({
  id: 'governance.confirm-frame',
  purpose: 'Select confirmation instructions from current observations and optional native context.',
  operations: {
    retrieve: {options: [], effects: ['native-action-entry-append']},
    establish: {options: ['--state'], effects: ['native-action-entry-append']},
  },
  observations: baseFacts,
  guards: [
    {id:'sources', description:'Safe current family, procedure, rule, schema and command sources are required.'},
    {id:'binding', description:'Verified native session/worktree/ancestry and visible terminal results are required only for history reuse.'},
    {id:'input', description:'Submission requires strict complete mode and non-null compatible GOVERNED entry.'},
    {id:'current', description:'Known preparation, source identity, selected target and consequential current-fact checks must agree.'},
  ],
  routes: [
    route('prepared', 'Establishment requested without a submitted state.', c => c.status === 'prepared', 'governance.establish-frame'),
    ...modes.map(mode => route('validated-'+mode, 'Submitted '+mode.toUpperCase()+' determination passed current checks.', c => c.status === 'established' && c.state.workingMode === mode, 'governance.after-validation-'+mode)),
    route('fresh', 'No reusable current determination; establish fresh.', c => c.status === 'observed' && c.state === null, 'governance.establish-frame'),
    ...modes.map(mode => route('continue-'+mode, 'Reusable '+mode.toUpperCase()+' determination is available as context.', c => c.status === 'observed' && c.state?.workingMode === mode, 'governance.continue-'+mode)),
  ],
  failures: {
    'working-source-context-changed':'Run ./osgk governance.confirm-frame establish again before submitting changed sources.',
    'preparation-facts-changed':'Run ./osgk governance.confirm-frame establish again using current facts.',
    'current-facts-changed':'Stop dependent work; retrieve current confirmation before a new submission.',
    'selected-target-source-changed':'Retrieve current target evidence before submitting again.',
    'target-entry-incompatible':'Resolve the compatible target and authorized workflow with the owner.',
    'required-fact-unavailable':'Resolve the reported repository/worktree/branch observation before dependent work.',
    'establishment-schema-invalid':'Submit only the complete semantic mode/frame fields shown by establishment instructions, with a non-null governed entry.',
    'obsolete-confirm-frame-operation':'Use retrieve or establish; old operations and compatibility are retired.',
    'unsupported-agent-action-operation':'Use ./osgk governance.confirm-frame --help; inspection is ./osgk actions catalog --json and formatting is ./osgk presentation render-footer.',
  },
});
export function selectRoute(context) {
  const selected = command.routes.find(item => item.match(context));
  if (!selected) fail('unsupported-confirmation-result');
  return selected;
}
export function commandFailure(error) {
  const code=error.code??'internal-error';
  return {status:'error',code,diagnostic:error.message??code,knownOutcome:'No new semantic determination was validated or successfully served.',fix:error.fix??command.failures[code]??'Report the failure and stop dependent work. Do not retry blindly, replay effects or loosen file protections.',effects:error.effects??[]};
}
export function confirmationPresentation({state,body,visible,presentations,recording,action,validated=false,placement}) {
  const summary=state?renderConfirmationHeader({result:{state}}):'- **Working mode:** not established';
  const checks=validated?'\nDetermination semantically validated; session recording is separate.':'';
  const location=placement?`\nPlacement check: ${placement.status}; current branch ${placement.currentBranch??'detached'}, expected ${placement.requiredBranch??'workflow-qualified'}. Checkout admission belongs to the receiving workflow.`:'';
  return {commandResult:summary+checks+location,action,instructions:body+(visible.length?`\n## Facts\n\n${renderFacts(visible,[],presentations)}`:''),recording:{historyRecorded:recording.historyRecorded,reason:recording.reason}};
}
export function renderConfirmationInstructions(options) {return renderActionDelivery(confirmationPresentation(options));}

export async function runConfirmFrame(args, root, input, options={}) {
  const operation=args[0]??'retrieve';
  const preparing=operation==='establish'&&!args.includes('--state');
  const loaded=options.loaded??await loadAction(root);
  const native=options.native??await nativeContext(root,options.env);
  const observations=createObservationContext(root,{...options,definitions:new Map(loaded.catalog.facts.map(f=>[f.id,f])),native});
  return serveAction({root,loaded,operation,native,initialSourceIdentity:options.sourceIdentity,resolveResult:async({sourceIdentity,recording,effects})=>{
    const core=await observations.ensure(command.observations);
    for(const id of ['repository.identity','worktree.identity','git.branch'])if(core.find(f=>f.definition===id)?.failureResult)fail('required-fact-unavailable');
    const prior=native.verified&&native.history?projectHistory(native.history.entries,{sessionId:native.sessionId,worktree:observationValue(core,'worktree.identity'),resultCallIds:native.history.resultCallIds,deliveryIds:native.history.deliveryIds??[],ancestorIds:native.ancestors,sourceIdentity,forceFreshContext:native.forceFreshContext}):projectHistory(null);
    let state=prior.determination,determination=null,placement,entry;
    if(operation==='establish'&&!preparing) {
      try { determination=validateWorkingStateInput(await input('--state')); }
      catch(error) {
        if(['judgment-schema-invalid','invalid-state-json'].includes(error.code)) {
          error.code='establishment-schema-invalid';error.message=error.code;
        }
        throw error;
      }
      // A preparation catalog needs rechecking; otherwise only a governed submission needs it.
      if(determination.workingMode==='governed'||prior.preparation?.facts.some(f=>f.definition==='target.catalog'))await observations.ensure(['target.catalog']);
      if(prior.preparation) {
        if(prior.preparation.sourceIdentity!==sourceIdentity)fail('working-source-context-changed');
        await observations.ensure(prior.preparation.facts.map(f=>f.definition));
        for(const fact of prior.preparation.facts)if(hash(observations.get(fact.definition)?.value)!==fact.sha256)fail('preparation-facts-changed');
      }
      if(determination.workingMode==='governed') {
        const catalog=observations.get('target.catalog')?.value;
        const qualification=qualifyTarget(determination.frame.target,catalog,determination.frame.authority.authorizedEntry);
        const before=selectedTargetEvidenceFromCatalog(determination.frame.target,catalog);
        const after=await selectedTargetEvidence(root,determination.frame.target);
        observations.rechecks.push({definition:'target.catalog',reason:'Selected target sources must remain stable before semantic validation.',before:hash(before),after:hash(after),beforeObservedAt:observations.get('target.catalog').observedAt,afterObservedAt:new Date().toISOString()});
        if(hash(before)!==hash(after))throw Object.assign(new Error('selected-target-source-changed'),{code:'selected-target-source-changed',rechecks:[...observations.rechecks]});
        entry=await resolveRoute(root,determination.frame.authority.authorizedEntry);
        placement=classifyPlacement(determination.frame.target,catalog,observations.get('git.branch').value,qualification);
      }
      await observations.recheck(['repository.identity','worktree.identity','git.branch'],'Current location must remain stable before semantic validation.');
      state=determination;
    }
    const status=determination?'established':preparing?'prepared':'observed';
    const selected=selectRoute({status,state});
    const action=loaded.action.actions[selected.action];
    await observations.ensure(action.facts);
    const result=validateWorkingResult({schema:'osgk-working-confirmation-result/v2',status,kind:determination?'determination-validated':'instructions-served',state,determination,candidateMode:state?.workingMode??null,semanticApplicability:determination?'agent-determination':'not-recorded',effects,historyRecorded:recording.historyRecorded,historyReason:recording.reason,historyDurability:recording.durability,...(placement?{placement}:{})});
    const body=await renderAction(root,action);
    const visible=observations.values().filter(f=>action.facts.includes(f.definition));
    const presentations=Object.fromEntries(loaded.catalog.facts.map(f=>[f.id,f]));
    const presentation=confirmationPresentation({state,body,visible,presentations,recording,action:selected.action,validated:!!determination,placement});
    const renderedAgent=renderActionDelivery(presentation);
    return {result,renderedAgent,presentation,action:selected.action,route:{id:selected.id,action:selected.action,observations:observations.values().map(f=>f.definition)},rechecks:observations.rechecks,facts:observations.values(),inputs:determination?{determination}:{},priorDeterminationRef:prior.priorDeterminationRef};
  },renderFailure:error=>JSON.stringify(commandFailure(error),null,2)+'\n'});
}
