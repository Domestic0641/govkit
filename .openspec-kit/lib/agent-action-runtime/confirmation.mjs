import {createHash} from 'node:crypto';
import {validateActionInvocation} from './contracts.mjs';

export const CGF_MESSAGE = 'osgk.cgf';
export const CGF_CONSUMPTION = 'osgk.cgf-question-consumed';
export const QUESTION_MARKER = 'Governance clarification:';
const digest = text => createHash('sha256').update(text).digest('hex');

// Native entries are read-only evidence. No remembered question or expiry clock.
export function pendingQuestion(branch, {sessionId, worktree, sourceIdentity, forceFreshContext}) {
  if (forceFreshContext || !Array.isArray(branch) || branch.length > 4096) return null;
  const ids = branch.map(entry => entry.id);
  if (ids.some(id => typeof id !== 'string' || !id) || new Set(ids).size !== ids.length) return null;
  const lastMessageIndex = branch.findLastIndex(entry => entry.type === 'message');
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
    || record.result.determination || !['observed','prepared'].includes(record.result.status)) return null;
  const visible = record.native.origin === 'pre-model'
    ? branch.slice(0, lastMessageIndex).some(entry => entry.type === 'custom_message'
      && entry.customType === CGF_MESSAGE && entry.details?.deliveryId === record.native.deliveryId
      && entry.details?.invocationId === record.invocationId && entry.details?.osgk?.historyRecorded === true)
    : branch.slice(0, lastMessageIndex).some(entry => entry.type === 'message' && entry.message?.role === 'toolResult'
      && entry.message.toolCallId === record.native.toolCallId);
  if (!visible) return null;
  const latestContext = branch.slice(0, lastMessageIndex).findLast(entry => entry.type === 'custom_message' && entry.customType === CGF_MESSAGE);
  if (latestContext && branch.indexOf(latestContext) > branch.indexOf(preparation)
    && (latestContext.details?.invocationId !== record.invocationId || latestContext.details?.osgk?.historyRecorded !== true)) return null;
  const deliveryIndex = branch.findLastIndex(entry => record.native.origin === 'pre-model'
    ? entry.type === 'custom_message' && entry.customType === CGF_MESSAGE && entry.details?.invocationId === record.invocationId
    : entry.type === 'message' && entry.message?.role === 'toolResult' && entry.message.toolCallId === record.native.toolCallId);
  if (deliveryIndex <= lastOwnerIndex) {
    const renewalIndex = branch.findLastIndex(entry => entry.type === 'custom' && entry.customType === CGF_CONSUMPTION
      && entry.data?.preparationId === preparation.id && entry.data?.sourceIdentity === sourceIdentity
      && entry.data?.sessionId === sessionId && entry.data?.worktree === worktree);
    const renewedMessages = branch.slice(renewalIndex + 1).filter(entry => entry.type === 'message');
    if (renewalIndex < 0 || renewedMessages.length !== 2 || renewedMessages[0].message?.role !== 'user' || renewedMessages[1].id !== question.id) return null;
  }
  return {schema:'osgk-cgf-question-consumption/v1',sessionId,worktree,sourceIdentity,questionId:question.id,questionDigest,preparationId:preparation.id};
}

export function nativeDeliveries(branch) {
  const messages = branch.filter(entry => entry.type === 'custom_message' && entry.customType === CGF_MESSAGE);
  const counts = new Map();
  for (const entry of messages) counts.set(entry.details?.deliveryId, (counts.get(entry.details?.deliveryId) ?? 0) + 1);
  return messages.filter(entry => {
    const {deliveryId, invocationId} = entry.details ?? {};
    if (entry.details?.osgk?.historyRecorded !== true || typeof deliveryId !== 'string' || counts.get(deliveryId) !== 1) return false;
    const preceding = branch.slice(0, branch.indexOf(entry)).filter(candidate => candidate.type === 'custom' && candidate.customType === 'osgk.action'
      && candidate.data?.invocationId === invocationId && candidate.data?.native?.origin === 'pre-model' && candidate.data?.native?.deliveryId === deliveryId);
    return preceding.length === 1;
  }).map(entry => entry.details.deliveryId);
}
