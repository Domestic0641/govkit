import {ModelRuntime,ProjectTrustStore} from '/home/ubuntu/.local/share/node-runtime/lib/node_modules/@earendil-works/pi-coding-agent/dist/index.js';
import {writeFile} from 'node:fs/promises';
const root='/tmp/osgk-three-host-linux-06b85ca9';
new ProjectTrustStore(root+'/agent').set(root+'/project',true);
const runtime=await ModelRuntime.create({authPath:root+'/agent/auth.json',modelsStorePath:root+'/agent/models-store.json',allowModelNetwork:false});
const selected=runtime.getModel('openai-codex','gpt-6.1-sol');
const result={selectedProvider:'openai-codex',selectedModel:'gpt-6.1-sol',reasoning:'low',available:Boolean(selected),models:runtime.getModels('openai-codex').map(m=>({id:m.id,reasoning:m.reasoning,contextWindow:m.contextWindow,maxTokens:m.maxTokens})),model:selected?{id:selected.id,provider:selected.provider,api:selected.api,reasoning:selected.reasoning,contextWindow:selected.contextWindow,maxTokens:selected.maxTokens}:null};
await writeFile(root+'/captures/model-availability.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({available:result.available,model:result.model,providerModels:result.models.length}));
