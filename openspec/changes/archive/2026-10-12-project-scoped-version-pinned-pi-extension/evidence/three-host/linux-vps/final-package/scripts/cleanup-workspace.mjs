import {connectToDaemon} from '/home/ubuntu/.local/share/node-runtime/lib/node_modules/@getpaseo/cli/dist/utils/client.js';
import {readFileSync,writeFileSync} from 'node:fs';
const root='/tmp/osgk-three-host-linux-06b85ca9';
const agent=JSON.parse(readFileSync(root+'/captures/agent-created.json','utf8'));
const client=await connectToDaemon({});
try{const listing=await client.fetchWorkspaces({});const raw=JSON.stringify(listing);const id=agent.workspaceId;if(!raw.includes(root+'/project')||!raw.includes(id))throw Error('test-workspace-identity-unavailable');const result=await client.archiveWorkspace(id);writeFileSync(root+'/captures/workspace-cleanup.json',JSON.stringify({workspaceId:id,sourceProject:root+'/project',result,onlyTestWorkspace:true},null,2)+'\n');console.log('test workspace archived');}finally{await client.close();}
