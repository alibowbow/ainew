/* New models and scores checked 2026-12-23 KST: Kimi K3.2 Flash, SubQ Savant 1.5,
 * Nemotron-Labs Cascade-3 and Dory2.0, the GPT-6.2 Cyber launch and Meta's Muse Ember 1.1 post.
 * AA_20261223 holds the models Artificial Analysis shows by default: [modelId, setting, score],
 * and for the coding index [modelId, agent, setting, score] with the best agent per setting.
 * Wire into index.html after applyProfiles20261222(...):
 *   applyWeekly20261223(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS);
 *   applyHistory20261223(HISTORY);
 */
const AA_20261223={
  inbox:[["gpt-6-3-astra","Max",60],["claude-opus-5-6","Max, Default Fallback",53.3],["gemini-4-neon","Xhigh",40],["claude-sonnet-5-6","Max, Default Fallback",33.3],["claude-fable-5-2","Max, Default Fallback",26.7],["gemini-helium","Xhigh",26.7],["gpt-6-2-sol","Max",26.7],["gpt-6-1-terra","Max",26.7],["claude-opus-5-5","Max, Default Fallback",20],["gemini-4-hydrogen","Xhigh",20],["claude-sonnet-5-5","Max, Default Fallback",13.3],["kimi-k3-1-pro","Max",6.7],["minimax-m4","Max",6.7],["qwen4-max","",6.7],["glm-5-4","Max",6.7],["mistral-5-flash-preview","Max",6.7],["claude-haiku-5-5","Max",6.7],["grok-4-7","Xhigh",6.7],["hy4","",6.7],["deepseek-v4-1-flash-1214","Max",0],["muse-ember-1-1","Max",0],["amazon-ergo-1-0","",0],["inkling-2-small","",0],["gpt-6-luna","Max",0],["qwen4-35b-a3b","Xhigh",0],["solar-mini-4-5","",0],["nemotron-3-5-super-vl-120b-a12b","",0]],
  tinker:[["gpt-6-3-astra","Max",30.5],["claude-fable-5-2","Max, Default Fallback",27.2],["claude-sonnet-5-5","Max, Default Fallback",24.5],["claude-opus-5-5","Max, Default Fallback",23.8],["gemini-4-neon","Xhigh",23.4],["gemini-4-carbon","High",19.8],["minimax-m4","Max",18.3],["muse-wonder-full","Max",18],["gpt-6-2-sol","Max",16.8],["muse-wonder","Max",16.8],["kimi-k3-1-pro","Max",13.4],["deepseek-v4-1-flash-1214","Max",12.2],["grok-4-7","Xhigh",11.6],["inkling-2-small","",11.2]],
  vials2:[["gemini-4-neon","Xhigh",71.1],["gpt-6-3-astra","Max",70.1],["claude-fable-5-2","Max, Default Fallback",69.2],["claude-sonnet-5-6","Max, Default Fallback",69.2],["claude-opus-5-6","Max, Default Fallback",67.8],["gpt-6-2-astra","Max",67.8],["gemini-4-carbon","High",66.4],["gpt-6-2-sol","Max",64.9],["gemini-4-hydrogen","Xhigh",64.9],["claude-opus-5-5","Max, Default Fallback",64.5],["gpt-6-1-terra","Max",63],["claude-sonnet-5-5","Max, Default Fallback",62.1],["muse-wonder","Max",58.3],["claude-haiku-5-5","Max",50.7],["muse-ember","Max",49.8],["minimax-m4","Max",47.9],["kimi-k3-1-pro","Max",44.5],["inkling-2-small","",42.2],["glm53-flash","Max",39.8],["grok-4-7","Xhigh",38.9],["deepseek-v4-1-flash-1017","Max",37.9],["glm-5-4","Max",35.5],["qwen4-max","",31.8],["minimax-m3-1-flash","",30.3],["gpt-6-luna","Max",27],["mistral-large-4","High",21.8],["step-5","",8.5]],
  briefcase:[["claude-fable-5-2","Max, Default Fallback",1778],["claude-opus-5-6","Max, Default Fallback",1757],["gemini-helium","Xhigh",1751],["gpt-6-3-astra","Max",1748],["kimi-k3-2-flash","Max",1747],["claude-sonnet-5-6","Max, Default Fallback",1731],["muse-wonder-full","Max",1729],["gemini-4-neon","Xhigh",1691],["qwen4-max","",1676],["mistral-5-flash-preview","Max",1673],["kimi-k3-1-pro","Max",1662],["muse-wonder","Max",1659],["glm-5-4","Max",1652],["deepseek-v4-1-flash-1214","Max",1632],["grok-4-7","Xhigh",1629],["amazon-ergo-1-0","",1627],["minimax-m4","Max",1623],["gemini-4-carbon","High",1611],["gpt-6-2-sol","Max",1607],["subq-savant-1-5","Max",1605],["muse-ember-1-1","Max",1568],["claude-haiku-5-5","Max",1567],["muse-glimmer-1-5","Xhigh",1543],["inkling-2-small","",1527],["qwen4-35b-a3b","Xhigh",1489],["hy4","",1441],["gpt-6-1-terra","Max",1396],["gpt-6-luna","Max",1334],["solar-mini-4-5","",1320],["k2-horizon-375b-a23b","",1288],["nemotron-3-5-super-vl-120b-a12b","",999],["reflection-beam","",976]],
  gdp:[["kimi-k3-1-pro","Max",50.6],["muse-wonder-full","Max",50],["kimi-k3-2-flash","Max",49],["mistral-5-flash-preview","Max",47.8],["gpt-6-3-astra","Max",47.6],["muse-wonder","Max",46.2],["grok-4-7","Xhigh",45.2],["gpt-6-2-sol","Max",44.8],["muse-glimmer-1-5","Xhigh",44.4],["claude-fable-5-2","Max, Default Fallback",43.6],["muse-ember-1-1","Max",43],["glm-5-4","Max",42.8],["gpt-6-1-terra","Max",42.6],["claude-opus-5-6","Max, Default Fallback",42],["gemini-4-carbon","High",41.2],["gemini-4-neon","Xhigh",41],["hy4","",40],["gpt-6-luna","Max",39.4],["claude-sonnet-5-6","Max, Default Fallback",39.2],["deepseek-v4-1-flash-1214","Max",38.8],["gemini-helium","Xhigh",37.4],["subq-savant-1-5","Max",37.2],["claude-haiku-5-5","Max",35.8],["minimax-m4","Max",35.6],["inkling-2-small","",35],["qwen4-max","",35],["qwen4-35b-a3b","Xhigh",31.4],["amazon-ergo-1-0","",24.6],["solar-mini-4-5","",24.4],["reflection-beam","",23.4],["k2-horizon-375b-a23b","",19.4],["nemotron-3-5-super-vl-120b-a12b","",15.6]],
  terminal:[["claude-opus-5-6","Max, Default Fallback",73.2],["kimi-k3-1-pro","Max",68.2],["gpt-6-3-astra","Max",66.2],["gemini-4-carbon","High",66.2],["gemini-4-neon","Xhigh",65.2],["claude-sonnet-5-6","Max, Default Fallback",62.6],["claude-fable-5-2","Max, Default Fallback",61.6],["gemini-helium","Xhigh",61.6],["gpt-6-2-sol","Max",60.1],["kimi-k3-2-flash","Max",57.1],["gpt-6-1-terra","Max",56.6],["minimax-m4","Max",56.1],["muse-wonder-full","Max",55.6],["muse-ember-1-1","Max",54],["muse-wonder","Max",53.5],["deepseek-v4-1-flash-1214","Max",53],["amazon-ergo-1-0","",49],["qwen4-max","",47.5],["glm-5-4","Max",46.5],["subq-savant-1-5","Max",46],["mistral-5-flash-preview","Max",44.4],["hy4","",37.9],["muse-glimmer-1-5","Xhigh",34.8],["claude-haiku-5-5","Max",33.3],["grok-4-7","Xhigh",24.2],["qwen4-35b-a3b","Xhigh",21.2],["inkling-2-small","",13.6],["gpt-6-luna","Max",12.6],["solar-mini-4-5","",11.6],["reflection-beam","",3],["k2-horizon-375b-a23b","",1.5],["nemotron-3-5-super-vl-120b-a12b","",0]],
  frontierCode:[["claude-opus-5-6","Max, Default Fallback",50.9],["claude-sonnet-5-6","Max, Default Fallback",48.9],["claude-fable-5-2","Max, Default Fallback",48.8],["gpt-6-3-astra","Max",48.4],["gemini-4-neon","Xhigh",44.4],["gpt-6-2-sol","Max",44.4],["gpt-6-1-terra","Max",42.1],["gemini-4-carbon","High",40.6],["gemini-helium","Xhigh",40.2],["muse-wonder-full","Max",37.8],["claude-haiku-5-5","Max",34.9],["minimax-m4","Max",32.9],["subq-savant-1-5","Max",31.9],["hy4","",31.2],["kimi-k3-2-flash","Max",30.3],["muse-ember-1-1","Max",29.7],["grok-4-7","Xhigh",28.9],["amazon-ergo-1-0","",28.8],["deepseek-v4-1-flash-1214","Max",28.4],["glm-5-4","Max",28.2],["muse-wonder","Max",27.9],["qwen4-max","",26.5],["muse-glimmer-1-5","Xhigh",26.2],["kimi-k3-1-pro","Max",25.5],["inkling-2-small","",25.4],["gpt-6-luna","Max",25.2],["mistral-5-flash-preview","Max",24.9],["solar-mini-4-5","",16.8],["qwen4-35b-a3b","Xhigh",16.1],["k2-horizon-375b-a23b","",11.6],["nemotron-3-5-super-vl-120b-a12b","",6.1],["reflection-beam","",5.1]],
  science:[["gpt-6-3-astra","Max",82.9],["claude-opus-5-6","Max, Default Fallback",77.6],["claude-fable-5-2","Max, Default Fallback",73.3],["claude-sonnet-5-6","Max, Default Fallback",70.5],["gemini-4-neon","Xhigh",70],["gpt-6-2-sol","Max",67.6],["gemini-4-carbon","High",64.8],["gemini-helium","Xhigh",59],["gpt-6-1-terra","Max",57.6],["minimax-m4","Max",43.3],["muse-wonder-full","Max",37.1],["kimi-k3-1-pro","Max",34.3],["kimi-k3-2-flash","Max",33.3],["subq-savant-1-5","Max",32.9],["deepseek-v4-1-flash-1214","Max",30.5],["muse-ember-1-1","Max",27.1],["muse-wonder","Max",25.7],["glm-5-4","Max",24.8],["qwen4-max","",23.3],["mistral-5-flash-preview","Max",22.9],["claude-haiku-5-5","Max",20],["amazon-ergo-1-0","",19.5],["muse-glimmer-1-5","Xhigh",18.1],["hy4","",12.9],["grok-4-7","Xhigh",11.4],["gpt-6-luna","Max",8.6],["inkling-2-small","",5.7],["qwen4-35b-a3b","Xhigh",5.2],["solar-mini-4-5","",3.3],["reflection-beam","",0.5],["k2-horizon-375b-a23b","",0],["nemotron-3-5-super-vl-120b-a12b","",0]],
  physics:[["gpt-6-3-astra","Max",35.2],["claude-opus-5-6","Max, Default Fallback",34.4],["claude-fable-5-2","Max, Default Fallback",32.9],["claude-sonnet-5-6","Max, Default Fallback",26],["gemini-4-neon","Xhigh",24.6],["gpt-6-2-sol","Max",21.8],["gemini-helium","Xhigh",20.1],["muse-wonder-full","Max",15.7],["gpt-6-1-terra","Max",15.1],["gemini-4-carbon","High",12.7],["kimi-k3-2-flash","Max",10.4],["muse-wonder","Max",10.3],["muse-ember-1-1","Max",7],["claude-haiku-5-5","Max",5.9],["grok-4-7","Xhigh",5.7],["kimi-k3-1-pro","Max",5],["minimax-m4","Max",4.6],["hy4","",4.6],["gpt-6-luna","Max",3.1],["deepseek-v4-1-flash-1214","Max",3.1],["subq-savant-1-5","Max",3],["inkling-2-small","",2.5],["qwen4-max","",2.5],["glm-5-4","Max",2.2],["mistral-5-flash-preview","Max",2.1],["qwen4-35b-a3b","Xhigh",2],["muse-glimmer-1-5","Xhigh",1.5],["amazon-ergo-1-0","",1.4],["reflection-beam","",0.4],["solar-mini-4-5","",0],["nemotron-3-5-super-vl-120b-a12b","",0]],
  automation:[["claude-opus-5-6","Max, Default Fallback",91.8],["gemini-4-neon","Xhigh",89.3],["gemini-helium","Xhigh",85.2],["claude-sonnet-5-6","Max, Default Fallback",83.4],["gpt-6-3-astra","Max",82.4],["claude-fable-5-2","Max, Default Fallback",81.3],["mistral-5-flash-preview","Max",79.3],["gemini-4-carbon","High",77.5],["subq-savant-1-5","Max",76.1],["deepseek-v4-1-flash-1214","Max",75.8],["kimi-k3-2-flash","Max",75.7],["qwen4-max","",73.6],["kimi-k3-1-pro","Max",73.2],["minimax-m4","Max",71.4],["amazon-ergo-1-0","",70.1],["hy4","",69],["gpt-6-2-sol","Max",68.9],["grok-4-7","Xhigh",68.7],["solar-mini-4-5","",68.3],["muse-wonder-full","Max",66.8],["gpt-6-1-terra","Max",64],["muse-ember-1-1","Max",61.4],["glm-5-4","Max",57.6],["muse-wonder","Max",56],["muse-glimmer-1-5","Xhigh",54.7],["qwen4-35b-a3b","Xhigh",49.1],["gpt-6-luna","Max",45.9],["claude-haiku-5-5","Max",45.9],["reflection-beam","",43.5],["inkling-2-small","",42.5],["k2-horizon-375b-a23b","",26.5],["nemotron-3-5-super-vl-120b-a12b","",12]],
  mlcr:[["claude-opus-5-6","Max, Default Fallback",58.9],["claude-sonnet-5-6","Max, Default Fallback",47.8],["claude-fable-5-2","Max, Default Fallback",43.9],["gpt-6-3-astra","Max",41.1],["kimi-k3-1-pro","Max",38.3],["gpt-6-2-sol","Max",37.2],["gemini-helium","Xhigh",35.6],["claude-haiku-5-5","Max",35],["minimax-m4","Max",33.9],["hy4","",32.8],["deepseek-v4-1-flash-1214","Max",32.2],["gemini-4-neon","Xhigh",31.7],["mistral-5-flash-preview","Max",30.6],["gpt-6-1-terra","Max",30.6],["amazon-ergo-1-0","",30.6],["gpt-6-luna","Max",26.1],["kimi-k3-2-flash","Max",25.6],["muse-glimmer-1-5","Xhigh",23.3],["muse-ember-1-1","Max",22.8],["muse-wonder-full","Max",22.2],["muse-wonder","Max",22.2],["inkling-2-small","",20.6],["glm-5-4","Max",20.6],["grok-4-7","Xhigh",20],["gemini-4-carbon","High",19.4],["qwen4-max","",19.4],["subq-savant-1-5","Max",18.9],["solar-mini-4-5","",18.3],["reflection-beam","",17.8],["nemotron-3-5-super-vl-120b-a12b","",13.3],["k2-horizon-375b-a23b","",12.2],["qwen4-35b-a3b","Xhigh",5.6]],
  omni:[["claude-fable-5-2","Max, Default Fallback",79.1],["claude-opus-5-6","Max, Default Fallback",76.2],["claude-sonnet-5-6","Max, Default Fallback",71.6],["gpt-6-3-astra","Max",65.4],["gpt-6-2-sol","Max",61.6],["gemini-4-neon","Xhigh",60.5],["gemini-4-carbon","High",58.3],["gemini-helium","Xhigh",55.9],["hy4","",50],["kimi-k3-1-pro","Max",48.9],["gpt-6-1-terra","Max",47.6],["qwen4-max","",43.7],["grok-4-7","Xhigh",42.7],["minimax-m4","Max",41],["muse-wonder-full","Max",41],["subq-savant-1-5","Max",39.8],["gpt-6-luna","Max",39.6],["deepseek-v4-1-flash-1214","Max",38.8],["muse-wonder","Max",38],["mistral-5-flash-preview","Max",36.7],["kimi-k3-2-flash","Max",35.8],["claude-haiku-5-5","Max",34.7],["amazon-ergo-1-0","",34],["inkling-2-small","",33.8],["reflection-beam","",30.7],["glm-5-4","Max",26],["muse-ember-1-1","Max",25],["nemotron-3-5-super-vl-120b-a12b","",21.2],["muse-glimmer-1-5","Xhigh",20.9],["solar-mini-4-5","",20.9],["qwen4-35b-a3b","Xhigh",18.9],["k2-horizon-375b-a23b","",18.6]],
  coding:[["claude-opus-5-6","Claude Code","Max, Default Fallback",59.8],["claude-opus-5-6","Claude Code","Xhigh, Default Fallback",59.7],["gemini-4-neon","Antigravity CLI","Xhigh",58.8],["claude-opus-5-6","Claude Code","High, Default Fallback",58.7],["claude-fable-5-2","Claude Code","Xhigh, Default Fallback",58.5],["claude-fable-5-2","Claude Code","High, Default Fallback",58.2],["claude-opus-5-5","Claude Code","Max, Default Fallback",58.2],["claude-opus-5-6","Claude Code","Medium, Default Fallback",57.6],["claude-opus-5-6","Claude Code","Low, Default Fallback",57.5],["claude-sonnet-5-6","Claude Code","Max, Default Fallback",57.3],["claude-sonnet-5-6","Claude Code","Xhigh, Default Fallback",57.2],["claude-sonnet-5-5","Claude Code","Max, Default Fallback",56.3],["claude-fable-5-2","Claude Code","Max, Default Fallback",55.7],["gemini-4-carbon","Antigravity CLI","High",55.5],["gpt-6-3-astra","Codex","Max",55.3],["gemini-4-neon","Antigravity CLI","High",55.2],["muse-wonder-full","Muse Code","Max",54.5],["gpt-6-3-astra","Codex","Xhigh",53.6],["claude-sonnet-5-6","Claude Code","High, Default Fallback",53.6],["gpt-6-3-astra","Codex","High",53.6],["mai-code-2-1","GitHub Copilot","Max",53.5],["gpt-6-2-astra","Codex","Max",53.5],["gpt-6-2-astra","Codex","Xhigh",53.1],["gpt-6-astra","Codex","Max",53.1],["claude-fable-5-2","Claude Code","Medium, Default Fallback",53],["claude-fable-5-1","Claude Code","Max, Default Fallback",52.5],["gemini-4-hydrogen","Antigravity CLI","Xhigh",52.3],["gpt-6-2-astra","Codex","High",52.3],["gpt-6-1-sol","Codex","Max",52.2],["subq-savant-1-5","Claude Code","Max",51.3],["gemini-4-hydrogen","Antigravity CLI","High",50.4],["claude-sonnet-5-6","Claude Code","Medium, Default Fallback",50.2],["gemini-helium","Antigravity CLI","Xhigh",50.1],["gpt-6-3-astra","Codex","Medium",50],["gpt-6-2-sol","Codex","Xhigh",49.8],["gpt-6-2-astra","Codex","Medium",49.1],["deepseek-v4-1-flash-1214","DSH","Max",49],["kimi-k3-1-pro","Kimi Code CLI","Max",48.6],["gpt-6-1-terra","Codex","Max",48.6],["gpt-6-2-sol","Codex","Max",48.6],["claude-sonnet-5-6","Claude Code","Low, Default Fallback",48.5],["claude-fable-5-2","Claude Code","Low, Default Fallback",48],["gpt-6-2-sol","Codex","High",47.5],["gemini-helium","Antigravity CLI","High",46.9],["claude-opus-5-5","Claude Code","Medium, Default Fallback",46.8],["deepseek-v4-1-flash-1214","DSH","High",46.5],["muse-ember-1-1","Muse Code","Max",45.9],["gemini-4-argon","Antigravity CLI","High",45.5],["gpt-6-2-sol","Codex","Medium",45.4],["muse-wonder","Muse Code","Max",44.5],["mistral-5-flash-preview","Mistral Vibe","Max",43.1],["grok-4-7","Grok Build","Xhigh",41.6],["mistral-large-4","Mistral Vibe","High",40.6],["glm53","OpenCode","Max",40.1],["muse-ember","Muse Code","Max",39.7],["kimi-k3-1-pro","Kimi Code CLI","High",39.1],["mai-code-2","GitHub Copilot","",39],["glm53-flash","Claude Code","Max",38.9],["gpt-6-2-sol","Codex","Low",37.2],["deepseek-v4-1-flash-1017","DSH","Max",36.8],["muse-spark-1-3","Muse Code","Max",36.8],["muse-glimmer-1-5","Muse Code","Xhigh",35.8],["step-5-preview","Claude Code","",35.8],["gpt-6-2-astra","Codex","Low",35.6],["ernie-5-5-flash-preview","Claude Code","",34.4],["gpt-6-3-astra","Codex","Low",34.4],["gemini-helium","Antigravity CLI","Medium",33.8],["mistral-5-nano-preview","Mistral Vibe","Max",31.3],["mistral-large-4","Mistral Vibe","Medium",29.6],["claude-haiku-5-5","Claude Code","Max",29.6],["claude-sonnet-5-5","Claude Code","Medium, Default Fallback",29.5],["gpt-6-luna","Codex","Max",25.9],["reflection-beam","Mirror","",15.5],["gemini-helium","Antigravity CLI","Low",13.8]]
};
function applyWeekly20261223(models,metrics,rows,snapshots){
  const checkedAt='2026-12-23';
  const kimi='kimi-k3-2-flash',subq='subq-savant-1-5',cascade='nemotron-labs-cascade-3-30b-a3b',dory='nemotron-labs-dory-2-0-4b',cyber='gpt-6-2-cyber';
  const site='https://artificialanalysis.ai/';
  const kimiBlog='https://www.kimi.ai/blog/kimi-k3-2-flash',kimiAa=site+'articles/kimi-k3-2-flash';
  const subqSite='https://subq.ai/',subqPrice='https://subq.ai/pricing',subqRoute='https://openrouter.ai/subquadratic/subq-savant-1.5',subqAa=site+'articles/subq-savant-1-5';
  const cascadeCard='https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B',cascadePage='https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/';
  const doryCard='https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16',doryPage='https://research.nvidia.com/labs/nemotron/dory2.0/';
  const cyberPost='https://openai.com/index/introducing-gpt-6-2-cyber',cyberDocs='https://developers.openai.com/api/docs/models/gpt-6.2-cyber';
  const emberPost='https://research.meta.ai/blog/muse-ember-1-1';
  const million='100만 토큰';
  function register(m){
    const record={recordType:'model',current:true,checkedAt,announcementDate:m.date,releaseDate:m.date,previewDate:null,apiDate:null,
      weightsDate:null,sourceStatus:'official',category:'reasoning',region:'US',regionTags:[],params:'비공개',scores:{},...m};
    const i=models.findIndex(x=>x.id===m.id);
    if(i<0)models.push(record);else models[i]=record;
  }
  const profile=(summary,strengths,change,limits,use)=>({checkedAt,summary,strengths,change,limits,use});
  const review=(source,aaStatus,note)=>({checkedAt,scope:'benchmark-only',source,aaStatus,note});

  register({id:kimi,name:'Kimi K3.2 Flash',provider:'Moonshot AI',family:'Kimi K3.2',region:'China',regionTags:['China','China planned open weights'],
    date:'2026-12-22',context:'1M 토큰',modality:'텍스트 · 이미지 · 영상 → 텍스트 · 코드',
    accessType:'custom-license',access:'Kimi.ai · Kimi 앱 · Kimi Work · Kimi Code · API와 가중치는 공개 예정',license:'Kimi 서비스 약관 · 가중치 라이선스는 공개 때 발표',
    highlight:'속도와 비용에 맞춘 Kimi의 첫 Flash 모델 · Pro 아래에서 대량 작업 담당',
    aliases:['키미 K3.2 플래시','키미 플래시','Kimi Flash','kimi-k3.2-flash'],
    source:kimiBlog,sourceLabel:'Moonshot AI · Kimi K3.2 Flash 기술 블로그',sources:[kimiBlog,kimiAa,site+'models/kimi-k3-2-flash'],
    apiPricing:{status:'verified',tier:'Kimi API 발표 요금 · API 공개 예정',unit:million,currency:'USD',checkedAt,source:kimiBlog,
      rates:[{label:'입력',amount:.3},{label:'출력',amount:1.2},{label:'캐시 적중',amount:.006}],
      note:'Moonshot이 미리 발표한 단가입니다. API는 앞으로 몇 주 안에 열릴 예정이며 아직 날짜가 없습니다.'},
    benchmarkReview:review(kimiAa,'confirmed','Artificial Analysis 독립 평가만 등록했습니다. Moonshot 블로그의 자체 평가 그림은 수치를 글로 확인할 수 없어 옮기지 않았습니다.'),
    note:'제품에는 12월 22일부터 순차 적용됐습니다. API와 가중치는 몇 주 안에 공개한다고 밝혔고, 매개변수 수는 공개하지 않았습니다.',
    profile:profile('Moonshot AI가 매일 쓰는 일을 빠르고 싸게 처리하려고 만든 첫 번째 소형 Kimi입니다.',
      ['Artificial Analysis 지능 지수(v5.1) 43점으로 상위 모델 Kimi K3.1 Pro와 같습니다.','보고서·표·발표 자료를 만드는 AA-Briefcase에서 1,747 Elo로 GPT-6.3 Astra(1,748)와 비슷합니다.','1M 토큰 문맥에 이미지와 영상 입력을 지원합니다.'],
      '큰 모델만 내던 Kimi K3 계열에 처음 추가된 Flash 등급입니다. 발표 단가는 K3.1 Pro보다 입력이 약 7분의 1, 출력이 약 8분의 1입니다.',
      'Max 설정에서 생각이 길어집니다. AA 평가에서 과제당 출력이 27만 7천 토큰으로 K3.1 Pro의 3.4배였습니다. Moonshot은 평소에 Low나 High를 권하고, 답이 장황하거나 맡긴 범위 밖의 파일을 살피는 일이 있다고 알렸습니다. 어려운 작업은 K3.1 Pro가 더 강합니다.',
      '문서 처리·정보 추출·분류, 브라우저 자동화, K3.1 Pro가 지휘하는 코딩의 하위 작업')});

  register({id:subq,name:'SubQ Savant 1.5',provider:'Subquadratic',family:'SubQ Savant',region:'Global',date:'2026-12-21',apiDate:'2026-12-21',
    context:'4,194,304 토큰 · 최대 출력 32,768 토큰',modality:'텍스트 · 이미지 · 파일 → 텍스트',
    accessType:'api-only',access:'Subquadratic API · OpenRouter',license:'Subquadratic 서비스 약관',apiModelId:'subq-savant-1.5',
    highlight:'419만 토큰을 한 번에 읽고 큰 코드베이스를 추적하는 저가 추론 모델',aliases:['서브큐 사반트','SubQ Savant','Savant 1.5'],
    source:subqSite,sourceLabel:'Subquadratic 공식 사이트',sources:[subqSite,subqPrice,subqRoute,subqAa,site+'models/subq-savant-1-5'],
    apiPricing:{status:'verified',tier:'Subquadratic API 정가',unit:million,currency:'USD',checkedAt,source:subqPrice,
      rates:[{label:'입력',amount:.1},{label:'출력',amount:.5},{label:'캐시 입력',amount:.01}],
      note:'12월 27일까지는 50% 할인되어 입력 $0.05, 출력 $0.25, 캐시 입력 $0.005입니다. 입력이 길어져도 단가는 같습니다.'},
    benchmarkReview:review(subqAa,'confirmed','Artificial Analysis 독립 평가만 등록했습니다.'),
    note:'출시일은 Artificial Analysis와 OpenRouter 등재일 기준입니다.',
    profile:profile('아주 긴 자료와 큰 코드베이스를 통째로 읽고 답하도록 만든 Subquadratic의 추론 모델입니다.',
      ['코드베이스를 읽고 질문에 답하는 SWE-Atlas-QnA-AA에서 74%로 1위입니다(Claude Code 사용, Artificial Analysis).','AA 코딩 에이전트 지수에서 과제당 $0.49로 51점을 냈습니다.','한 번에 약 419만 토큰을 넣을 수 있습니다.'],
      '판정 전용 모델 SubQ Snap 1.3과 달리 여러 단계로 추론하고 도구를 씁니다.',
      'AA 지능 지수는 37점으로 최상위권과 차이가 큽니다. 지식 평가(AA-Omniscience)의 환각률이 64%로 높아, 사실 확인은 자료를 함께 넣고 맡기는 편이 안전합니다.',
      '큰 저장소 구조 파악, 대량 문서 질의응답, 비용을 아껴야 하는 코딩 에이전트')});

  const open={accessType:'open-weights',access:'Open weights · Hugging Face',license:'OpenMDW License 1.1',modality:'텍스트 → 텍스트',provider:'NVIDIA'};
  const selfHost=source=>({status:'no-public-rate',checkedAt,source,note:'내려받아 직접 실행하는 공개 가중치 모델입니다. 확인한 유료 API 단가는 없습니다.'});
  register({...open,id:cascade,name:'Nemotron-Labs Cascade-3 30B A3B',family:'Nemotron-Labs',date:'2026-12-18',weightsDate:'2026-12-18',
    params:'31.6B · 활성 3B (MoE)',context:'1,048,576 토큰(모델 설정 한도)',baseModelId:'nemotron-3-nano-30b-a3b',
    highlight:'GPU 한 장으로 돌릴 수 있는 에이전트 코딩 특화 공개 모델',aliases:['네모트론 캐스케이드 3','Nemotron Cascade 3','Cascade-3'],
    source:cascadeCard,sourceLabel:'NVIDIA · Hugging Face 모델 카드',sources:[cascadeCard,cascadePage],apiPricing:selfHost(cascadeCard),
    benchmarkReview:review(cascadeCard,'unconfirmed','NVIDIA가 모델 카드에 공개한 값을 등록했습니다. 비교 모델 점수는 각 회사 보고서 인용입니다.'),
    note:'날짜는 Hugging Face 저장소 생성일(2026-12-18) 기준입니다.',
    profile:profile('NVIDIA 연구팀이 Nemotron 3 Nano 30B를 코딩 에이전트용으로 다시 훈련한 공개 모델입니다.',
      ['저장소의 실제 버그를 고치는 SWE-bench Verified에서 75.7%를 기록했습니다(NVIDIA 측정).','매번 3B만 활성화하는 구조라 크기에 비해 실행 부담이 작고, 안내된 실행 예시도 GPU 한 장입니다.','보안 과제 CyberGym 74.5%, 저장소를 처음부터 만드는 NL2Repo 55.6%도 공개했습니다.'],
      'Cascade-2와 기반 모델은 같고, 소프트웨어 개발·터미널·보안·3D 제작 환경과 과제를 약 100만 개로 늘려 훈련했습니다.',
      '어려운 터미널 작업은 약합니다. Terminal-Bench 4.1은 18.5%로 Qwen4 35B A3B(21.2%)보다 낮고, 도구 없는 HLE는 15.4%입니다. 자세한 기술 보고서는 아직 나오지 않았습니다.',
      '사내 서버에서 돌리는 코딩 에이전트, 코딩 모델 연구')});
  register({...open,id:dory,name:'Nemotron-Labs Dory2.0 4B',family:'Nemotron-Labs',date:'2026-12-22',weightsDate:'2026-12-22',
    params:'4B · 반복 1~4회',context:'256K 토큰',highlight:'같은 층을 최대 4번 되풀이해 정확도를 올리는 4B 공개 모델',
    aliases:['도리 2.0','Dory 2.0','Nemotron Dory'],source:doryCard,sourceLabel:'NVIDIA · Hugging Face 모델 카드',sources:[doryCard,doryPage],apiPricing:selfHost(doryCard),
    benchmarkReview:review(doryCard,'unconfirmed','NVIDIA가 같은 하니스로 한 번씩 측정한 값입니다. 반복 1회와 4회를 나눠 등록했습니다.'),
    note:'BF16, NVFP4, GGUF 형식으로 공개됐습니다. 지원 언어는 영어입니다.',
    profile:profile('필요할 때만 더 깊이 생각하도록, 요청마다 계산 반복 횟수를 고르는 NVIDIA의 작은 언어 모델입니다.',
      ['반복을 1회에서 4회로 늘리면 AIME 2025가 74.8%에서 94.6%로, SWE-bench Verified가 47.1%에서 65.5%로 오릅니다(NVIDIA 측정).','4회 반복은 1회보다 출력 토큰을 44% 적게 써서, 늘어난 계산량을 일부 만회합니다.'],
      'Dory1.0의 후속입니다. 문맥이 길어져도 메모리가 늘지 않는 GDP 층을 섞고, 깊게 생각한 결과를 얕은 설정에 가르치는 훈련을 더했습니다.',
      '영어 전용입니다. 지식 평가인 GPQA와 HLE는 Qwen3.6 35B보다 낮습니다. vLLM 정식판에 아직 포함되지 않아 별도 버전을 설치해야 합니다.',
      '노트북·소형 GPU에서 돌리는 수학·코딩 보조, 반복 구조 모델 연구')});

  const target=models.find(m=>m.id===cyber);
  if(target)Object.assign(target,{checkedAt,date:'2026-12-21',releaseDate:'2026-12-21',apiDate:'2026-12-21',apiModelId:'gpt-6.2-cyber',
    access:'Daybreak Red 승인 조직 · OpenAI API · Amazon Bedrock',license:'OpenAI 서비스 약관 · 별도 승인 필요',
    context:'1,050,000 토큰 · 최대 출력 128,000 토큰',modality:'텍스트 → 텍스트',
    highlight:'소스 코드 없이도 취약점을 찾아 고치고 검증하는 승인제 보안 모델',
    source:cyberPost,sourceLabel:'OpenAI · GPT-6.2 Cyber 출시',sources:[cyberPost,cyberDocs,'https://openai.com/index/openai-aws-reinvent-2026/'],
    apiPricing:{status:'verified',tier:'OpenAI API Standard · 입력 272K 이하',unit:million,currency:'USD',checkedAt,source:cyberDocs,
      rates:[{label:'입력',amount:40},{label:'출력',amount:200},{label:'캐시 입력',amount:2},{label:'30분 캐시 쓰기',amount:50}],
      note:'입력이 272K 토큰을 넘으면 입력 $80, 출력 $300, 캐시 입력 $4입니다. 승인받은 조직만 호출할 수 있습니다.'},
    benchmarkReview:review(cyberPost,'unconfirmed','OpenAI가 발표한 보안 평가입니다.'),
    note:'12월 1일 예고 후 12월 21일 출시됐습니다. Daybreak Red 가입과 GPT-6.2 Cyber 승인이 모두 필요합니다.',
    profile:profile('승인받은 보안 연구자가 취약점을 찾고, 고치고, 그 수정까지 검증하도록 만든 OpenAI의 보안 전용 모델입니다.',
      ['크롬의 알려진 취약점으로 코드를 실행하는 ExploitBench Plus에서 82.7%로 Gemini Titanium(63.5%)을 앞섰습니다(OpenAI 발표).','소스 코드가 없는 실행 파일과 펌웨어를 분석하고 직접 고칠 수 있습니다.','보호 기능을 켠 환경에서도 ExploitGym 성공률이 78.3%에서 75.4%로 조금만 내려갔습니다.'],
      '같은 조건 변화에서 GPT-6 Cyber는 13.7%p 떨어졌습니다. 입력과 출력 단가는 GPT-6 Cyber의 두 배입니다.',
      '심사를 통과한 조직만 쓸 수 있고, 공개된 성능은 OpenAI 측정이 대부분입니다. 승인된 이용자의 고위험 활동도 감시하고 차단합니다.',
      '허가받은 모의 침투, 펌웨어·바이너리 점검, 보안 패치 검증')});
  const ember=models.find(m=>m.id==='muse-ember-1-1');
  if(ember){
    Object.assign(ember,{checkedAt,announcementDate:'2026-12-08',sourceStatus:'official',source:emberPost,sourceLabel:'Meta · Muse Ember 1.1 발표',
      sources:[...new Set([emberPost,...(ember.sources||[])])],
      note:'Meta 공식 발표와 Artificial Analysis 평가를 함께 확인했습니다.'});
    if(ember.profile)ember.profile={...ember.profile,checkedAt,
      change:'Muse Ember 1.0보다 입력·출력 단가가 30%, 캐시 입력은 50% 내렸고 긴 문맥 추가 요금이 없어졌습니다. Meta는 과제당 비용이 약 절반이 됐다고 밝혔습니다.'};
  }

  const boards=[],D=AA_20261223;
  const aaBase={sourceLabel:'Artificial Analysis',unit:'%',rankMode:'reference',tools:'평가별 AA 허용 도구',reasoningBudget:'행별 설정 · 토큰 한도 미공개',
    harness:'Artificial Analysis 독립 실행 · 같은 프롬프트와 채점',comparisonNote:'12월 23일 AA 페이지에 기본으로 표시된 모델의 값입니다. 모든 설정을 담은 이전 표는 출처 목록에서 볼 수 있습니다.'};
  function aaBoard(key,cohort,title,list,extra={}){
    const digits=extra.unit===' Elo'?0:1;
    boards.push({...aaBase,key,cohort:cohort+'-20261223',label:title+' · AA · 2026-12-23 확인',version:title,...extra,
      rows:list.map(([id,v,s])=>[id,v,null,s,null,null,s.toFixed(digits)])});
  }
  const kimiPage=site+'models/kimi-k3-2-flash';
  for(const [key,cohort,title,list,extra] of [
    ['aaBriefcase11','aa-aabriefcase','AA-Briefcase v1.1 (Elo)',D.briefcase,{unit:' Elo'}],
    ['aaGdpPdf','aa-gdppdf','GDP.pdf',D.gdp],['terminal41','aa-terminalbench41','Terminal-Bench 4.1',D.terminal],
    ['frontierCodeAa20','aa-frontiercode20','FrontierCode-AA 2.0',D.frontierCode],
    ['terminalScience01','aa-terminalbenchscience','Terminal-Bench-Science 0.1',D.science],['frontierPhysics','aa-frontierphysics','FrontierPhysics',D.physics],
    ['aaAutomationBench','aa-automationbench','AutomationBench-AA',D.automation],['aaMlcr','aa-mlcr','MLCR-AA (Medical Long Context Reasoning)',D.mlcr],
    ['aaOmniscienceAccuracy','aa-omniscienceaccuracy','AA-Omniscience v1.1 Accuracy',D.omni]
  ])aaBoard(key,cohort,title,list,{source:kimiPage,...extra});
  aaBoard('aaInboxBench','aa-inboxbench','AA-InboxBench · pass^3',D.inbox,{source:site+'evaluations/aa-inboxbench',tools:'메일 · 메신저 · 음성 메시지 · 코드 실행',
    harness:'Stirrup · 15개 상황 × 3회',reasoningBudget:'상황마다 10분 · 행별 설정',comparisonNote:'한 상황을 세 번 모두 통과해야 성공입니다. 한 번이라도 중대한 실수를 하면 그 회차는 실패입니다.'});
  aaBoard('tinkerBenchAa','aa-tinkerbench','TinkerBench-AA · Pareto Lift Score',D.tinker,{source:site+'evaluations/tinkerbench-aa',unit:'점',tools:'Tinker 학습 API · 과제마다 $250',
    harness:'Thinking Machines · 공개 10개 + 비공개 10개 과제',comparisonNote:'작은 모델을 직접 미세 조정해 품질과 실행 비용을 얼마나 개선했는지 잽니다. 0은 개선 없음입니다.'});
  aaBoard('vialsAaV2','aa-vials-v2','VIALS-AA v2 · pass^3',D.vials2,{source:site+'evaluations/vials-aa',tools:'코드 실행 · 이미지 확대',
    harness:'Stirrup · 공개 161개 + 비공개 50개 과제 × 3회',comparisonNote:'비공개 과제 50개가 추가돼 이전 VIALS-AA(161개) 점수와 바로 비교할 수 없습니다.'});
  boards.push({...aaBase,key:'aaCodingAgent21',cohort:'aa-coding-agent21-20261223',label:'AA Coding Agent Index v2.1 · 2026-12-23 확인',version:'AA Coding Agent Index v2.1',
    source:site+'agents/coding-agents',unit:'점',harness:'행별 코딩 에이전트',tools:'각 에이전트 기본 도구',
    comparisonNote:'FrontierCode-AA 2.0, Terminal-Bench 4.1, SWE-Atlas-QnA-AA의 평균입니다. 모델과 설정마다 점수가 가장 높은 에이전트 하나만 옮겼고, 여러 모델을 섞은 구성은 뺐습니다.',
    rows:D.coding.map(([id,agent,v,s])=>[id,[agent,v].filter(Boolean).join(' · '),null,s,null,null,s.toFixed(1)])});
  // Additions to boards that already exist: same source page, same method, values unchanged for the other models.
  const v51=site+'evaluations/artificial-analysis-intelligence-index';
  const extend=(key,cohort,list,digits)=>{
    const base=rows.find(r=>r.cohort===cohort&&r.benchmark===key);if(!base)return;
    const write=benchRowWriter(rows);
    for(const [modelId,modelVariant,score,source] of list)write({...base,modelId,modelVariant,score,checkedAt,uncertainty:null,officialRank:null,publishedAt:null,
      source:source||base.source,sourceLabel:'Artificial Analysis',reasoningBudget:(modelVariant||'강도 미공개')+' · 행별 설정 · 토큰 한도 미공개',scoreText:score.toFixed(digits)});
  };
  extend('aaIntelligenceV51','aa-v51-20261222',[[kimi,'Max',43,kimiAa],[subq,'Max',37,subqAa],['muse-ember-1-1','Xhigh',35,site+'changelog'],['muse-ember-1-1','High',34,site+'changelog'],
    ['claude-opus-5-6','High, Default Fallback',61,site+'changelog'],['claude-opus-5-6','Medium, Default Fallback',59,site+'changelog'],
    ['claude-sonnet-5-6','High, Default Fallback',54,site+'changelog'],['claude-sonnet-5-6','Medium, Default Fallback',49,site+'changelog'],['claude-sonnet-5-6','Low, Default Fallback',46,site+'changelog']],0);
  extend('hleDiamond','aa-hlediamond-20261222',[[kimi,'Max',39.3,kimiPage],[subq,'Max',30.6,site+'models/subq-savant-1-5']],1);
  extend('mmmuPro','aa-mmmupro-20261221',[[kimi,'Max',82.77,kimiPage]],2);

  const provider={sourceType:'provider-reported',rankMode:'reference',unit:'%'};
  const openai={...provider,publishedAt:'2026-12-21',source:cyberPost,sourceLabel:'OpenAI · GPT-6.2 Cyber 출시',tools:'격리된 보안 평가 환경',reasoningBudget:'Max · 토큰 한도 미공개',
    comparisonNote:'OpenAI가 출시 글에서 발표한 값입니다. 다른 회사가 직접 잰 값과 조건이 다를 수 있습니다.'};
  boards.push({...openai,key:'exploitBenchPlus',cohort:'openai-gpt62-cyber-plus-20261221',label:'ExploitBench Plus · OpenAI · 2026-12-21',version:'ExploitBench Plus · Chrome 임의 코드 실행',harness:'세부 하니스 미공개',
      rows:[[cyber,'Daybreak Red',null,82.7],['claude-mythos-5-2','OpenAI 인용',null,36.5]]},
    {...openai,key:'cyberExploitGym',cohort:'openai-gpt62-cyber-gym-20261221',label:'ExploitGym · OpenAI · 2026-12-21',version:'ExploitGym · Standard / Hardened',harness:'OpenAI 제공사 보안 평가',
      rows:[[cyber,'Daybreak Red · Standard',null,78.3],[cyber,'Daybreak Red · Hardened',null,75.4]]},
    {...openai,key:'cyberRemoteExploit',cohort:'openai-gpt62-cyber-remote-20261221',label:'RemoteExploitBench · OpenAI · 2026-12-21',version:'RemoteExploitBench · 완료율',harness:'OpenAI 제공사 보안 평가',
      rows:[[cyber,'Daybreak Red',null,100],['gpt-6-3-astra','Max',null,0,null,'GPT-6.3 Astra는 이런 공격 작업을 거부하도록 설계됐습니다.']]});
  const nvidia={...provider,sourceLabel:'NVIDIA · Hugging Face 모델 카드'};
  const cascadeRows=[['swe','SWE-bench Verified',75.7],['swePro','SWE-bench Pro V1',59.4],['deepSweV11','DeepSWE v1.1',55.4,61.8],['frontierCodeAa20','FrontierCode-AA 2.0',15.7,16.1],
    ['terminal41','Terminal-Bench 4.1',18.5,21.2],['nl2RepoBench','NL2Repo',55.6,51.7],['cyberGym','CyberGym',74.5],['aime2026','AIME 2026',93.8],['gpqa','GPQA Diamond',84.8],['hle','HLE · 도구 없음',15.4]];
  for(const [key,title,own,qwen] of cascadeRows)boards.push({...nvidia,key,cohort:'nvidia-cascade-3-'+key+'-20261218',label:title+' · Cascade-3 모델 카드',version:title,source:cascadeCard,
    harness:/^SWE/.test(title)?'mini-swe-agent 2.1.0':key==='terminal41'?'mini-swe-agent 2.4.6 · Claude Code 2.1.332':'세부 하니스 미공개',tools:'세부 도구 미공개',
    reasoningBudget:'temperature 1.0 · top_p 0.95',comparisonNote:'NVIDIA 모델 카드의 값입니다. 비교 모델은 각 회사 보고서를 인용한 값이라 조건이 다를 수 있습니다.',
    rows:[[cascade,'',null,own],...(qwen?[['qwen4-35b-a3b','NVIDIA 카드 인용',null,qwen]]:[])]});
  for(const [key,title,one,four] of [['swe','SWE-bench Verified',47.1,65.5],['aime2026','AIME 2026',72.8,93.4],['gpqa','GPQA',65.7,75.6],['hle','HLE',8.5,15.8]])
    boards.push({...nvidia,key,cohort:'nvidia-dory2-'+key+'-20261222',label:title+' · Dory2.0 모델 카드',version:title,source:doryCard,harness:'NeMo Gym · NeMo Evaluator SDK · 1회 실행',tools:'세부 도구 미공개',
      reasoningBudget:'반복 횟수는 행별 표시',comparisonNote:'NVIDIA가 같은 하니스로 잰 값입니다. 반복 횟수를 늘리면 계산량도 늘어납니다.',
      rows:[[dory,'반복 4회',null,four],[dory,'반복 1회',null,one]]});
  applyBenchPack({checkedAt,metrics:[
    ['aaInboxBench','AA-InboxBench','바쁜 하루의 메일과 메신저를 10분 안에 처리하는 비서 업무 평가. 세 번 모두 통과한 비율','higher','agent'],
    ['tinkerBenchAa','TinkerBench-AA','AI 에이전트가 작은 모델을 직접 미세 조정해 개선하는 능력','higher','agent'],
    ['vialsAaV2','VIALS-AA v2','젤 사진·계통수 같은 생명과학 자료를 읽고 결론을 내는 평가','higher','vision']],boards},models,metrics,rows,snapshots);
  for(const r of rows)if(r.cohort==='aa-coding-agent21-20261223')r.harness=r.modelVariant.split(' · ')[0];

  globalThis.CURRENT_BENCHMARKS_ACTIVE=globalThis.CURRENT_BENCHMARKS_ACTIVE.map(b=>b.key==='aaCodingAgent21'
    ?{...b,cohort:'aa-coding-agent21-20261223',date:checkedAt,checkedOnly:true,source:site+'agents/coding-agents'}:b);
  const list=AA_CURRENT.models.filter(x=>x[0]!==kimi&&x[0]!==subq);
  // Ties on the published integer keep AA's order: K3.1 Pro, K3.2 Flash, MiniMax-M4 … V4.1 Flash, SubQ Savant, GLM-5.4.
  const after=(id,row)=>{const at=list.findIndex(x=>x[0]===id);if(at>-1)list.splice(at+1,0,row)};
  after('kimi-k3-1-pro',[kimi,'Kimi K3.2 Flash','Max',43]);
  after('deepseek-v4-1-flash-1214',[subq,'SubQ Savant 1.5','Max',37]);
  Object.assign(AA_CURRENT,{checkedAt,leaderboard:v51,models:list.slice(0,20),newIds:['claude-opus-5-6','claude-sonnet-5-6',kimi,subq]});
}

PRICE_CHANGES.push({date:'2026-12-28',models:['subq-savant-1-5'],title:'SubQ Savant 1.5 50% 할인 종료',from:'입력 $0.05 · 출력 $0.25',to:'입력 $0.10 · 출력 $0.50',source:'https://subq.ai/pricing',checkedAt:'2026-12-23'});
PRICE_CHANGES.sort((a,b)=>a.date.localeCompare(b.date));

const HISTORY_20261223=[
 {date:'2026.12.21',era:'agents',tag:'CYBER DEFENSE',color:'#69a7ff',title:'GPT-6.2 Cyber가 소스 코드 없이 취약점을 고치다',
  text:'OpenAI가 승인받은 보안 조직에 GPT-6.2 Cyber를 열었습니다. 실행 파일과 펌웨어만 보고도 취약점을 찾고, 고치고, 다시 검증합니다.',
  impact:'닷새 전 나온 Gemini Titanium에 이어, 보안 능력을 심사받은 조직에 먼저 여는 경쟁이 본격화됐습니다.',
  source:'https://openai.com/index/introducing-gpt-6-2-cyber',sourceLabel:'OpenAI / GPT-6.2 Cyber'},
 {date:'2026.12.22',era:'foundation-models',tag:'SMALL & FAST',color:'#c8f23c',title:'Kimi K3.2 Flash가 상위 모델과 같은 점수를 내다',
  text:'Moonshot AI가 속도와 비용에 맞춘 첫 Flash 모델을 내놓았습니다. 독립 지수에서 상위 모델 Kimi K3.1 Pro와 같은 43점을 받았습니다.',
  impact:'큰 모델이 계획하고 작은 모델이 나눠 실행하는 구성을 Moonshot이 직접 권하면서, 단가가 낮은 모델의 역할이 커지고 있습니다.',
  source:'https://www.kimi.ai/blog/kimi-k3-2-flash',sourceLabel:'Moonshot AI / Kimi K3.2 Flash'}
];
const HISTORY_DETAILS_20261223=[
{
  id:'gpt-6-2-cyber-2026',title:'GPT-6.2 Cyber가 소스 코드 없이 취약점을 고치다',
  lead:'OpenAI는 2026년 12월 21일 보안 전용 모델 GPT-6.2 Cyber를 출시했습니다. Daybreak Red 승인을 받은 조직이 OpenAI API와 Amazon Bedrock에서 쓸 수 있습니다. 소스 코드가 없는 실행 파일을 분석하고 직접 고치는 능력을 앞세웠습니다.',
  facts:[['개발','OpenAI'],['출시','2026년 12월 21일'],['제공','Daybreak Red 승인 조직 · API · Amazon Bedrock'],['요금 (100만 토큰)','입력 $40 · 출력 $200'],['컨텍스트','105만 토큰']],
  viz:{type:'bars',title:'ExploitBench Plus 성공률',unit:'%',items:[['Claude Mythos 5.2',36.5,''],['Gemini Titanium',63.5,'2026.12.16'],['GPT-6.2 Cyber',82.7,'2026.12.21',true]],caption:'크롬의 알려진 취약점으로 임의 코드를 실행하는 데 성공한 비율입니다. OpenAI가 출시 글에서 발표했습니다.'},
  sections:[
    {h:'배경',p:['11월 5일 GPT-6 Cyber가 승인된 보안 조직에 제한 공개됐습니다. 12월 1일 AWS 행사에서 후속 모델이 예고됐고, 16일에는 Google이 Gemini Titanium을 공개했습니다.']},
    {h:'무엇이 달라졌나',p:['OpenAI는 이 모델이 위협 상황과 목표만 듣고도 취약점을 찾고 수정까지 만든다고 설명합니다. 보호 기능을 켠 ExploitGym 환경에서 성공률은 78.3%에서 75.4%로 2.9%p 내려갔고, GPT-6 Cyber는 같은 변화에서 13.7%p 떨어졌습니다.','함께 GPT-6.3 Astra도 거부를 줄인 설정으로 Daybreak Red 고객에게 열었습니다.']},
    {h:'한계와 논쟁',p:['성능 수치는 대부분 OpenAI가 직접 쟀고, 승인받은 조직만 확인할 수 있습니다. OpenAI는 계정 보안과 감시를 강화하고 승인된 이용자의 고위험 활동도 차단한다고 밝혔습니다. 암호 해독을 막는 장치가 정당한 수학 연구를 방해할 수 있다는 점도 인정했습니다.']}
  ],
  related:['gemini-titanium-2026','gpt-6-3-astra-2026','agent-evals-2026'],
  sources:[['OpenAI: GPT-6.2 Cyber','https://openai.com/index/introducing-gpt-6-2-cyber'],['OpenAI API 문서','https://developers.openai.com/api/docs/models/gpt-6.2-cyber']]
},
{
  id:'kimi-k3-2-flash-2026',title:'Kimi K3.2 Flash가 상위 모델과 같은 점수를 내다',
  lead:'Moonshot AI는 2026년 12월 22일 Kimi K3.2 Flash를 공개했습니다. 속도와 비용에 맞춘 첫 Kimi이며, 100만 토큰 문맥과 이미지·영상 입력을 지원합니다. API와 가중치는 몇 주 안에 공개할 예정입니다.',
  facts:[['개발','Moonshot AI'],['출시','2026년 12월 22일 · Kimi 앱 · Kimi Work · Kimi Code'],['컨텍스트','100만 토큰'],['발표 요금 (100만 토큰)','입력 $0.30 · 출력 $1.20 · 캐시 $0.006'],['가중치','공개 예정 · 날짜 미정']],
  viz:{type:'bars',title:'AA Intelligence Index v5.1',unit:'점',items:[['DeepSeek V4.1 Flash 1214',38,'max'],['MiniMax-M4',43,'max'],['Kimi K3.1 Pro',43,'max'],['Kimi K3.2 Flash',43,'max',true]],caption:'Artificial Analysis가 같은 9개 평가로 잰 공식 지수입니다.'},
  sections:[
    {h:'배경',p:['Moonshot AI는 7월 Kimi K3, 10월 Kimi K3.1 Pro처럼 큰 모델을 내놓아 왔습니다. 더 빠르고 싼 모델을 원하는 이용자가 많아 Flash 등급을 새로 만들었다고 밝혔습니다.']},
    {h:'무엇이 달라졌나',p:['Artificial Analysis 평가에서 종합 점수는 K3.1 Pro와 같았습니다. 문서 업무 평가 AA-Briefcase는 1,747 Elo로 GPT-6.3 Astra와 비슷했고, FrontierCode-AA 2.0도 25%에서 30%로 올랐습니다.','Moonshot은 K3.1 Pro가 계획과 검토를 맡고 Flash 여러 개가 코드 탐색, 수정, 테스트를 나눠 하는 구성을 권합니다.']},
    {h:'의미와 한계',p:['단가는 낮지만 말이 많습니다. 최고 설정에서 과제당 27만 7천 토큰을 써 K3.1 Pro의 3.4배였으므로, 실제 비용 차이는 단가 차이보다 작습니다. Moonshot도 어려운 작업은 K3.1 Pro가 낫고, 다른 최상위 모델과도 차이가 남아 있다고 적었습니다.']}
  ],
  related:['claude-5-6-2026','agent-evals-2026'],
  sources:[['Moonshot AI: Kimi K3.2 Flash','https://www.kimi.ai/blog/kimi-k3-2-flash'],['Artificial Analysis','https://artificialanalysis.ai/articles/kimi-k3-2-flash']]
}
];
if(typeof addHistoryDetails==='function')addHistoryDetails(HISTORY_DETAILS_20261223);
function applyHistory20261223(history){
  for(const event of HISTORY_20261223){
    if(history.some(h=>h.date===event.date&&h.title===event.title))continue;
    const at=history.findLastIndex(h=>/^\d{4}\.\d{2}\.\d{2}$/.test(h.date)&&h.date<=event.date);
    history.splice(at+1,0,{checkedAt:'2026-12-23',...event});
  }
}
