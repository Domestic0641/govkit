import {createRequire} from 'node:module';
const historySchema=createRequire(import.meta.url)('../../config/agent-actions/schemas/action-history-context.schema.json');
import { validateActionInvocation, validateWorkingState, validatePublicSchemaValue } from './contracts.mjs';
import { CONTEXT_LIMIT } from './session.mjs';

// Context only. Pi owns ordering, branch selection, persistence and lifetime.
export function projectHistory(entries, { sessionId, worktree, resultCallIds, deliveryIds = [], sourceIdentity, ancestorIds = null, forceFreshContext = false } = {}) {
  const empty = reason => ({ schema: 'osgk-action-history-context/v1', available: false, reason, determination: null, instructionSourceChanged: false, sourceChangeReset: null, priorDeterminationRef: null });
  if (!Array.isArray(entries) || !Array.isArray(resultCallIds)) return empty('Native branch history unavailable.');
  let determination = null, instructionSourceChanged = false, sourceChangeReset = null, priorDeterminationRef = null, priorAnchor = -1;
  const invocations = new Set(), calls = new Set(), ids = new Set();
  try {
    for (const entry of entries) {
      if (!entry || typeof entry.id !== 'string' || ids.has(entry.id)) return empty('Ambiguous native entry order.');
      ids.add(entry.id);
      if (ancestorIds) {
        const anchor=ancestorIds.indexOf(entry.id);
        if (anchor<0 || anchor<=priorAnchor) return empty('Missing or unordered current-branch anchor.');
        priorAnchor=anchor;
      }
      const record = validateActionInvocation(entry.data);
      if (invocations.has(record.invocationId) || calls.has(record.native.deliveryId ?? record.native.toolCallId)) return empty('Duplicate native invocation or call identity.');
      invocations.add(record.invocationId); calls.add(record.native.deliveryId ?? record.native.toolCallId);
      if (record.native.sessionId !== sessionId || record.worktree !== worktree) return empty('Cross-session/worktree history excluded.');
      if (record.family !== 'governance.confirm-frame') continue;
      if (record.native.origin === 'pre-model' ? !deliveryIds.includes(record.native.deliveryId) : !resultCallIds.includes(record.native.toolCallId)) return empty('Invocation has no visible native terminal result or pre-model delivery.');
      // A later absence or uncertainty retires the explanation even if its
      // source has since changed again; it cannot revive a determination.
      if (record.result.kind === 'error' || record.result.kind === 'incomplete'
        || (record.result.status === 'observed' && record.result.state === null)) sourceChangeReset = null;
      if (record.sourceIdentity !== sourceIdentity) {
        determination = null; priorDeterminationRef = null;
        if (record.result.determination != null) sourceChangeReset = { from: record.sourceIdentity, to: sourceIdentity };
        if (record.result.kind === 'instructions-served') instructionSourceChanged = true;
        continue;
      }
      if (record.result.kind === 'instructions-served') instructionSourceChanged = false;
      if (record.result.kind === 'error' || record.result.kind === 'incomplete') return empty('Later invocation is uncertain; establish fresh.');
      if (record.result.status === 'observed' && record.result.state === null) { determination = null; priorDeterminationRef = null; instructionSourceChanged = false; sourceChangeReset = null; }
      if (record.result.determination !== null) {
        validateWorkingState(record.result.determination);
        determination = forceFreshContext ? null : record.result.determination;
        priorDeterminationRef = forceFreshContext ? null : { entryId: entry.id, invocationId: record.invocationId };
        instructionSourceChanged = false;
        sourceChangeReset = null;
      }
    }
    const projection = { schema: 'osgk-action-history-context/v1', available: true, reason: forceFreshContext ? 'Fresh native session/branch determination required.' : null, determination, instructionSourceChanged, sourceChangeReset, priorDeterminationRef };
    if (Buffer.byteLength(JSON.stringify(projection)) > CONTEXT_LIMIT) return empty('Relevant projection exceeds 64 KiB; no truncated reuse.');
    return validatePublicSchemaValue(projection,historySchema);
  } catch { return empty('Malformed native history; establish fresh.'); }
}

// Keep the latest determination and served result, plus every
// later uncertainty. Older served instructions do not attest agent compliance.
export function relevantNativeEntries(entries, resultCallIds, deliveryIds = []) {
  const last=entries.findLastIndex(entry=>entry.data?.family==='governance.confirm-frame' && entry.data?.result?.determination);
  const tail=entries.slice(Math.max(0,last));
  const keep=new Set(tail.length?(last>=0?[0,tail.length-1]:[tail.length-1]):[]);
  const instructions=tail.findLastIndex(entry=>entry.data?.family==='governance.confirm-frame' && entry.data?.result?.kind==='instructions-served');
  if(instructions>=0)keep.add(instructions);
  const seen=new Map();
  for(const [index,entry] of tail.entries()) {
    try { validateActionInvocation(entry.data); } catch {keep.add(index);}
    const record=entry.data;
    if ((record?.native?.origin === 'pre-model' ? !deliveryIds.includes(record.native.deliveryId) : !resultCallIds.includes(record?.native?.toolCallId)) || ['error','incomplete'].includes(record?.result?.kind)) keep.add(index);
    const identity=record?.invocationId;
    if(seen.has(identity)){keep.add(seen.get(identity));keep.add(index);}
    seen.set(identity,index);
  }
  return tail.filter((_entry,index)=>keep.has(index));
}
