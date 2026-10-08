import {createHash} from 'node:crypto';
import {validateActionInvocation} from './contracts.mjs';

export const CGF_MESSAGE = 'osgk.cgf';
export const CGF_DELIVERY = 'osgk.cgf-delivery';
export const CGF_FAILURE = 'osgk.cgf-failed';
export const CGF_CONSUMPTION = 'osgk.cgf-question-consumed';
export const QUESTION_MARKER = 'Governance clarification:';
const digest = text => createHash('sha256').update(text).digest('hex');

// Native entries are read-only evidence. No remembered question or expiry clock.
export function pendingQuestion(branch, {sessionId, worktree, sourceIdentity, forceFreshContext}, deliveredAnswerId) {
  if (forceFreshContext || !Array.isArray(branch) || branch.length > 4096) return null;
  const ids = branch.map(entry => entry.id);
  if (ids.some(id => typeof id !== 'string' || !id) || new Set(ids).size !== ids.length) return null;
  // Queued answers are already persisted. Resolve their exact predecessor,
  // while retaining the full branch below for consumption and terminal checks.
  let predecessor = branch;
  if (deliveredAnswerId !== undefined) {
    const answerIndex = branch.findIndex(entry => entry.id === deliveredAnswerId);
    if (answerIndex < 0 || branch[answerIndex].type !== 'message' || branch[answerIndex].message?.role !== 'user'
      || branch.slice(answerIndex + 1).some(entry => entry.type === 'message')) return null;
    predecessor = branch.slice(0, answerIndex);
  }
  const lastMessageIndex = predecessor.findLastIndex(entry => entry.type === 'message');
  const question = branch[lastMessageIndex];
  const message = question?.message;
  if (message?.role !== 'assistant' || message.stopReason !== 'stop' || !Array.isArray(message.content)
    || message.content.some(part => part.type !== 'text' || typeof part.text !== 'string')) return null;
  const text = message.content.map(part => part.text).join('\n');
  if (typeof text !== 'string' || Buffer.byteLength(text) > 4096) return null;
  const markers = text.split('\n').filter(line => line.startsWith(QUESTION_MARKER));
  if (markers.length !== 1 || markers[0] !== text.trimEnd().split('\n').at(-1) || /^(?:```|~~~)/mu.test(text) || !/^Governance clarification: .+\?$/u.test(markers[0])) return null;
  const questionDigest = digest(text);
  const consumed = branch.some(entry => entry.type === 'custom' && entry.customType === CGF_CONSUMPTION
    && entry.data?.sessionId === sessionId && entry.data?.questionId === question.id);
  if (consumed) return null;
  // A native result after the question closes it, even if no owner reply exists.
  if (branch.slice(lastMessageIndex + 1).some(entry => entry.type === 'custom' && entry.customType === 'osgk.action')) return null;
  const lastOwnerIndex = branch.slice(0, lastMessageIndex).findLastIndex(entry => entry.type === 'message' && entry.message?.role === 'user');
  const preparation = branch.slice(0, lastMessageIndex).findLast(entry => entry.type === 'custom' && entry.customType === 'osgk.action');
  if (!preparation) return null;
  let record;
  try { record = validateActionInvocation(preparation.data); } catch { return null; }
  if (record.native.sessionId !== sessionId || record.worktree !== worktree || record.sourceIdentity !== sourceIdentity
    || record.family !== 'governance.confirm-frame' || record.result.kind !== 'instructions-served'
    || record.result.determination || record.result.status !== 'observed') return null;
  const deliveries = nativeDeliveries(branch.slice(0, lastMessageIndex));
  const visible = record.native.origin === 'pre-model' ? deliveries.includes(record.native.deliveryId)
    : branch.slice(0, lastMessageIndex).some(entry => entry.type === 'message' && entry.message?.role === 'toolResult'
      && entry.message.toolCallId === record.native.toolCallId);
  if (!visible || branch.slice(branch.indexOf(preparation)).some(entry => entry.customType === CGF_FAILURE)) return null;
  const deliveryIndex = branch.findLastIndex(entry => record.native.origin === 'pre-model'
    ? entry.type === 'custom' && entry.customType === CGF_DELIVERY && entry.data?.invocationId === record.invocationId
    : entry.type === 'message' && entry.message?.role === 'toolResult' && entry.message.toolCallId === record.native.toolCallId);
  if (deliveryIndex <= lastOwnerIndex) {
    const renewalIndex = branch.findLastIndex(entry => entry.type === 'custom' && entry.customType === CGF_CONSUMPTION
      && entry.data?.preparationId === preparation.id && entry.data?.sourceIdentity === sourceIdentity
      && entry.data?.sessionId === sessionId && entry.data?.worktree === worktree);
    const renewedMessages = branch.slice(renewalIndex + 1, lastMessageIndex + 1).filter(entry => entry.type === 'message');
    if (renewalIndex < 0 || renewedMessages.length !== 2 || renewedMessages[0].message?.role !== 'user' || renewedMessages[1].id !== question.id) return null;
  }
  return {schema:'osgk-cgf-question-consumption/v1',sessionId,worktree,sourceIdentity,questionId:question.id,questionDigest,preparationId:preparation.id};
}

export function nativeDeliveries(branch) {
  const receipts = branch.filter(entry => entry.type === 'custom' && entry.customType === CGF_DELIVERY);
  const counts = new Map();
  for (const entry of receipts) counts.set(entry.data?.deliveryId, (counts.get(entry.data?.deliveryId) ?? 0) + 1);
  const fields = ['schema','scope','providerAcceptance','durability','deliveryId','invocationId','preparationId','sessionId','worktree','sourceIdentity','outputSha256','bodyBytes','bodySha256'];
  return receipts.filter(entry => {
    const data = entry.data;
    if (!data || data.schema !== 'osgk-cgf-delivery/v1' || data.scope !== 'model-bound-context-projection' || data.providerAcceptance !== 'not-observed' || data.durability !== 'unknown' || Object.keys(data).length !== fields.length
      || fields.some(key => !Object.hasOwn(data,key)) || counts.get(data.deliveryId) !== 1
      || ['deliveryId','invocationId','preparationId','sessionId','worktree'].some(key => typeof data[key] !== 'string' || !data[key])
      || ['sourceIdentity','outputSha256','bodySha256'].some(key => !/^[a-f0-9]{64}$/u.test(data[key]))
      || !Number.isSafeInteger(data.bodyBytes) || data.bodyBytes < 1 || data.bodyBytes > 64*1024) return false;
    const preceding = branch.slice(0, branch.indexOf(entry)).filter(candidate => candidate.type === 'custom' && candidate.customType === 'osgk.action'
      && candidate.id === data.preparationId && candidate.data?.invocationId === data.invocationId);
    if (preceding.length !== 1) return false;
    try {
      const record = validateActionInvocation(preceding[0].data);
      return record.native.origin === 'pre-model' && record.native.deliveryId === data.deliveryId
        && record.native.sessionId === data.sessionId && record.worktree === data.worktree
        && record.sourceIdentity === data.sourceIdentity && record.output.sha256 === data.outputSha256;
    } catch { return false; }
  }).map(entry => entry.data.deliveryId);
}
