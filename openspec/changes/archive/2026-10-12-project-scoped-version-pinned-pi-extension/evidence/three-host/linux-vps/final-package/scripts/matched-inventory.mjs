import {readFileSync} from 'node:fs';
const root='/tmp/osgk-three-host-linux-06b85ca9';
const config=JSON.parse(readFileSync('/home/ubuntu/.paseo/config.json','utf8'));
Object.assign(process.env,config.agents.providers.pi.env,{PI_CODING_AGENT_DIR:root+'/agent',PI_OFFLINE:'1',PI_SKIP_VERSION_CHECK:'1',TMPDIR:root+'/tmp',PASEO_AGENT_ID:readFileSync(root+'/agent-id','utf8').trim(),PASEO_AGENT_CWD:root+'/project'});
await import('./inventory.mjs');
