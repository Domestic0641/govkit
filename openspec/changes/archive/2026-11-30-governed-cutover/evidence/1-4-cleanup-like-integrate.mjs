// Calls the primary's v1 cleanup the way v1 integrate does (lib/integrate.mjs:194): protectedPaths = the invoking repository root (the primary).
const P = '/tmp/t14/primary';
const {cleanupBranches} = await import(P + '/.openspec-kit/lib/branch-cleanup.mjs');
const r = await cleanupBranches({target: P, branch: 'change/governed-cutover', protectedPaths: [P]});
console.log(JSON.stringify({status: r.status, defaultTip: r.defaultTip, candidates: r.candidates, localDefault: r.localDefault, reason: r.reason}, null, 1));
