import {validateActionInvocation} from './contracts.mjs';

export const CGF_MESSAGE = 'osgk.cgf';
export const CGF_DELIVERY = 'osgk.cgf-delivery';
export const CGF_FAILURE = 'osgk.cgf-failed';
// Historical question-consumption entries remain untouched in native history.
// Current replies use ordinary delivered-input qualification, with no parser bypass.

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
