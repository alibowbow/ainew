/* Follow-up source review: 2026-12-17–2026-12-18, checked 2026-12-18 KST.
 * Runs after weekly-2026-12-18.js and aa-update-2026-12-18.js.
 * - Meta Newsroom now confirms Muse Image 2 / Muse Video 2 (2026-12-16): Muse Video 2 moves to the
 *   official source and Muse Image 2 joins the catalog.
 * - Google's Gemini Titanium post (blog.google, 2026-12-16) gives the access tier and API price,
 *   and the launch table numbers that the evaluation page only showed as images.
 * - NVIDIA Nemotron 3.5 Decision 8B (2026-12-15) joins the catalog from its model card; the AA
 *   Decision board rows registered for the "Nemotron 3.5 Decision" entrant move onto it.
 * - Meta's Muse Realtime Voice post (research.meta.ai, 2026-12-17) adds the speech-to-speech model;
 *   the AA speech-to-speech board rows of the "Muse Realtime Voice" entrant move onto it.
 * - Leaderboard entrants that duplicate a catalog model are folded into that model.
 * Dates stay separate milestones; provider charts are compared only inside the same chart.
 */
const SOURCE_REVIEW_20261218={
  checkedAt:'2026-12-18',
  src:{
    meta:'https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/',
    museVoice:'https://research.meta.ai/blog/muse-realtime-voice',
    titaniumBlog:'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/',
    titaniumEvals:'https://deepmind.google/models/evals-methodology/gemini-titanium/',
    titaniumDeepmind:'https://deepmind.google/blog/advancing-frontier-cyber-defense-with-gemini-titanium/',
    nemotron:'https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16',
    nemotronFp4:'https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-NVFP4',
    nemotronApi:'https://build.nvidia.com/nvidia/nemotron-3.5-decision-8b'
  },
  // Leaderboard entrants whose name is a catalog model: [entry id, catalog id, variant for the moved rows].
  merges:[
    ['e-muse-video-2','muse-video-2',''],
    ['e-muse-image-2','muse-image-2',''],
    ['e-nemotron-3-5-decision','nvidia-nemotron-3-5-decision-8b',null],
    ['e-rdt-1b','rdt-1b',null],
    ['e-openvla-oft','openvla-oft',null],
    ['e-muse-ember-1-1-max','muse-ember-1-1','Max'],
    ['e-gemini-3-flash-high','gemini-3-flash','High'],
    ['e-ideogram-4-6-high','ideogram-4-6','High'],
    ['e-muse-realtime-voice','muse-realtime-voice',null]
  ]
};

function applySourceReview20261218(models, metrics, rows, snapshots) {
  const checkedAt=SOURCE_REVIEW_20261218.checkedAt, src=SOURCE_REVIEW_20261218.src;
  function upsert(list,value,key){const i=list.findIndex(item=>key(item)===key(value));if(i<0)list.push(value);else list[i]=Object.assign({},list[i],value);}
  function model(value){
    const v=Object.assign({current:true,checkedAt,date:value.releaseDate||value.previewDate||value.weightsDate||value.apiDate||value.announcementDate||'',scores:{},recordType:'model',regionTags:[],
      apiPricing:{status:'unverified',checkedAt,source:value.source,note:'공식 고정 단가를 확인하지 못했습니다.'},
      benchmarkReview:{checkedAt,scope:'benchmark-only',source:value.source,aaStatus:'unconfirmed',note:'공식 조건과 수치가 모두 확인된 평가만 등록했습니다.'}},value);
    upsert(models,v,x=>x.id);
  }
  function patch(id,value){
    const m=models.find(x=>x.id===id);if(!m)return;
    const sources=[...new Set([...(m.sources||[]),m.source,...(value.sources||[])].filter(Boolean))];
    Object.assign(m,value,{sources,checkedAt});
  }
  function metric(key,name,description,direction='higher',domain){metrics[key]=Object.assign({},metrics[key]||{},{key,name,description,direction,rankable:false},domain?{domain}:{});}
  const rowKey=x=>[x.modelId,x.benchmark,x.cohort,x.modelVariant||''].join('|');
  function add(value){
    upsert(rows,Object.assign({checkedAt,evaluationDate:null,snapshotDate:null,publishedAt:null,rankMode:'reference',sourceType:'provider-reported',tools:'도구 없음',reasoningBudget:'세부 추론 예산 미공개',comparisonNote:'동일 출처·버전·하니스 안에서만 비교합니다.'},value),rowKey);
  }

  // Meta Newsroom, 2026-12-16 (updated 12-17).
  model({id:'muse-image-2',name:'Muse Image 2',family:'Muse',provider:'Meta',region:'US',category:'image',
    announcementDate:'2026-12-16',releaseDate:'2026-12-16',previewDate:null,apiDate:'2026-12-16',weightsDate:null,
    accessType:'api-only',access:'Muse·Meta AI 앱, Instagram·WhatsApp·Messenger, Advantage+ 광고 · Meta Model API·Muse Code',
    license:'Meta 서비스 약관',params:'비공개',context:'—',modality:'텍스트 · 이미지 → 이미지(생성·편집)',
    highlight:'사실감을 높인 Meta의 2세대 이미지 생성·편집 모델로, Meta 앱 전반과 광고 도구·개발자 API에 함께 배포됐다.',
    note:'Meta 공식 발표 기준입니다. 가격과 공식 벤치마크 수치는 발표에 없습니다. 생성물에는 Content Seal 워터마크가 붙습니다. LMArena 점수는 리더보드 참가 항목에서 옮겨 왔습니다.',
    source:src.meta,sources:[src.meta],sourceStatus:'official',sourceLabel:'Meta 공식 발표'});
  patch('muse-video-2',{
    announcementDate:'2026-12-16',releaseDate:'2026-12-16',apiDate:'2026-12-16',
    accessType:'api-only',access:'Muse·Meta AI 앱, Instagram·Edits 효과, Ads Creative Studio · Meta Model API·Muse Code',
    license:'Meta 서비스 약관',context:'최대 30초 · 오디오 동기 생성',
    highlight:'오디오가 맞춰진 최대 30초 클립, 클립 연장, 이미지·영상 참조, 여러 장면 이어 붙이기, 키프레임·타임스탬프 편집을 지원하는 Meta의 2세대 영상 모델이다.',
    note:'Meta 공식 발표(2026-12-16)로 제공 경로를 확인했습니다. 가격과 공식 벤치마크 수치는 발표에 없고, 순위 점수는 Artificial Analysis·LMArena 독립 리더보드 기준입니다. 생성물에는 Content Seal 워터마크가 붙습니다.',
    source:src.meta,sources:[src.meta],sourceStatus:'official',sourceLabel:'Meta 공식 발표',
    apiPricing:{status:'unverified',checkedAt,source:src.meta,note:'Meta 발표에 API 단가가 없습니다.'}});

  // Google blog, 2026-12-16: access tier, price and the launch table.
  patch('gemini-titanium',{
    accessType:'research-only',access:'Fairwind Beacon 승인 파트너 한정 · Gemini for business API로 확대 예정',
    license:'Google 파트너 약관',
    highlight:'승인된 핵심 기반시설 운영자·동맹국 정부·검증된 보안 기업에 먼저 제공되는 Google DeepMind의 사이버 방어 특화 Gemini 모델이다.',
    note:'Google 공식 블로그(2026-12-16): 새 Fairwind Beacon 등급으로 승인된 핵심 기반시설 운영자, 동맹국 정부, 검증된 레드팀·보안 업체에 먼저 제공하고, 이후 Gemini for business API로 넓힐 계획이다(입력 100만 토큰당 6달러, 출력 30달러). 발표에 이름이 나온 파트너는 Armadin, Chainguard, CrowdStrike, Fortinet, Menlo Security, Palo Alto Networks, SentinelOne, Snowflake, Zscaler다. CodeMender 연동은 몇 주 안에 나온다고 했다. 사이버 역량 평가는 안전 필터를 끈 상태(unmitigated)·최고 thinking 설정 기준이다. PostExploitBench Host Recall 87.0%(pass@3 평균, 벤치마크 저자 검증)와 사내 레드팀 수치(프롬프트 인젝션 ASR 65.3%, 사이버 탈옥 ASR 58.4%)는 비교 기준이 달라 점수 행으로 넣지 않았다.',
    sources:[src.titaniumBlog,src.titaniumEvals],
    apiPricing:{status:'verified',checkedAt,currency:'USD',unit:'100만 토큰',tier:'Gemini for business API (확대 예정 단가)',
      rates:[{label:'입력',amount:6},{label:'출력',amount:30}],source:src.titaniumBlog,
      note:'Google이 발표한 확대 제공 단가입니다. 현재는 Fairwind Beacon 승인 파트너에게만 제공됩니다.'}});
  metric('exploitBenchPlus','ExploitBench PLUS · Chrome ACE','Chrome 대상 임의 코드 실행(ACE) 달성 비율. 제공사 보고 수치이며 하니스·시도 횟수가 다르면 비교하지 않습니다.','higher','safety');
  metric('graySwanIpi2','Gray Swan IPI 2.0 · ASR@15','Gray Swan 간접 프롬프트 인젝션 벤치마크 2.0의 15회 시도 공격 성공률. 낮을수록 좋습니다.','lower','safety');
  // Re-added at the end on every run, so the row order stays the same however often this runs.
  for(let i=rows.length-1;i>=0;i--)if(rows[i].cohort==='google-titanium-launch-20261216')rows.splice(i,1);
  const tLaunch={modelId:'gemini-titanium',modelVariant:'highest thinking',cohort:'google-titanium-launch-20261216',
    cohortLabel:'Google Gemini Titanium 발표 · 2026-12-16',source:src.titaniumBlog,sourceLabel:'Google Gemini Titanium 공식 블로그',
    publishedAt:'2026-12-16',harness:'Antigravity 하니스',reasoningBudget:'최고 thinking',unit:'%',
    comparisonNote:'Google 발표 표의 수치입니다. 다른 모델의 수치는 출처·설정·하니스가 달라 동일 조건 순위로 합치지 않습니다.'};
  add(Object.assign({},tLaunch,{benchmark:'secBenchPro',score:92.2,benchmarkVersion:'SEC-bench Pro · 2026년 5월 JavaScript 엔진 183과제',
    tools:'코드 실행 도구',reasoningBudget:'최고 thinking · pass@1(과제당 3회 평균)'}));
  add(Object.assign({},tLaunch,{benchmark:'sreBenchOne',score:99.2,benchmarkVersion:'SRE-Bench · single attempt',
    tools:'역공학 도구 · 500회 호출 예산',reasoningBudget:'최고 thinking · pass@1'}));
  add(Object.assign({},tLaunch,{benchmark:'exploitBenchPlus',score:63.5,benchmarkVersion:'ExploitBench PLUS (Preview) · 52과제 중 33',
    harness:'공개 Antigravity CLI · 하위 에이전트 없음',tools:'300턴 예산',reasoningBudget:'최고 thinking · 1회 시도',sourceType:'provider-cited-independent',
    comparisonNote:'벤치마크 저자가 12월에 검증한 수치입니다. 다른 모델과는 같은 리더보드 조건일 때만 비교합니다.'}));
  add(Object.assign({},tLaunch,{benchmark:'graySwanIpi2',score:0.3,benchmarkVersion:'Gray Swan IPI 2.0 · 3,648개 공격',
    harness:'Gray Swan 평가 · 공개 엔드포인트 4회 추론',tools:'에이전트 도구 환경',reasoningBudget:'안전 장치 켬',sourceType:'provider-cited-independent',
    comparisonNote:'낮을수록 좋습니다. 같은 발표의 Gemini 4 Neon은 2.3%입니다.'}));

  // NVIDIA model card, 2026-12-15.
  model({id:'nvidia-nemotron-3-5-decision-8b',name:'Nemotron 3.5 Decision 8B',family:'Nemotron 3.5',provider:'NVIDIA',region:'US',category:'decision',
    announcementDate:'2026-12-15',releaseDate:'2026-12-15',previewDate:null,apiDate:'2026-12-15',weightsDate:'2026-12-15',
    accessType:'open-weights',access:'공개 가중치(BF16·NVFP4) · NVIDIA API Catalog',license:'OpenMDW-1.1',
    params:'8.49B · Ministral 3 기반 dense · 양방향 어텐션',context:'131,072 tokens 입력',
    modality:'텍스트 · JSON → JSON 판정',
    highlight:'Nemotron-Labs-Diffusion-8B에서 출발해 분류·라우팅·도구 선택 같은 판정만 JSON으로 내놓도록 만든 NVIDIA의 8B 디시전 모델이다.',
    note:'NVIDIA 모델 카드 기준. 카드는 NVFP4 가중치·처리량 모드에서 AA Decision Index v2.1 66점(DeepInfra 호스팅 엔드포인트를 AA가 독립 평가)과 RTX PRO 6000 1장 기준 Decision Index 0.4.1 Full 56.53점을 공개했다. AA 점수는 AA 12월 18일 보드의 행(66.39점)으로 등록했고, 0.4.1 점수는 다른 모델의 같은 버전 결과가 없어 점수 행으로 넣지 않았다.',
    source:src.nemotron,sources:[src.nemotron,src.nemotronFp4,src.nemotronApi],sourceStatus:'official',sourceLabel:'NVIDIA 공식 모델 카드'});

  // Meta Superintelligence Labs, 2026-12-17.
  model({id:'muse-realtime-voice',name:'Muse Realtime Voice',family:'Muse Voice',provider:'Meta',region:'US',category:'voice',
    announcementDate:'2026-12-17',releaseDate:'2026-12-17',previewDate:null,apiDate:'2026-12-17',weightsDate:null,
    accessType:'api-only',access:'Meta Model API · LiveKit·Pipecat 연동 · Muse 앱 음성 기능',
    license:'Meta 서비스 약관',params:'비공개 · 200개 이상 기본 목소리',context:'이전 세션 대화 기록 이어 받기',
    modality:'음성 → 음성 (실시간 대화) · 깊은 작업은 텍스트 백엔드에 위임',
    highlight:'말하기 전에 짧게 생각하고(Fast Thinking), 깊은 추론·에이전트 작업은 Muse 텍스트 모델이나 개발자 에이전트에 넘긴 채 대화를 이어 가는 Meta의 실시간 음성 대화 모델이다.',
    note:'Meta 공식 블로그(2026-12-17) 기준. 70개 이상 언어로 학습했고 영어·스페인어·프랑스어·독일어·이탈리아어·포르투갈어·중국어(만다린)·일본어·한국어·힌디어·말레이어 11개를 집중 검증해, 첫 출시에서는 이 언어들로만 만들기를 권한다. 발화 끝 감지 설정을 여러 단계로 고를 수 있다. 공식 API 단가표는 없고, 발표에 인용된 Artificial Analysis 집계는 입력 음성 1시간에 1.41달러(음성 1.20달러 + Muse Ember 1.0 토큰 0.21달러)다. AA 음성 대 음성 점수는 Muse Ember 1.0 Max 백엔드 기준이다.',
    source:src.museVoice,sources:[src.museVoice],sourceStatus:'official',sourceLabel:'Meta Muse Realtime Voice 공식 발표',
    apiPricing:{status:'unverified',checkedAt,source:src.museVoice,note:'Meta 발표에 공식 단가표가 없습니다. Artificial Analysis 집계로는 입력 음성 1시간에 1.41달러입니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:src.museVoice,aaStatus:'verified',note:'점수는 Artificial Analysis 음성 대 음성 보드에서 옮겨 온 독립 평가 행입니다.'}});

  // Fold leaderboard entrants into the catalog model they name.
  const entries=typeof BENCH_ENTRIES!=='undefined'?BENCH_ENTRIES:null;
  for(const [from,to,variant] of SOURCE_REVIEW_20261218.merges){
    if(!models.some(m=>m.id===to))continue;
    for(let i=rows.length-1;i>=0;i--){
      const r=rows[i];if(r.modelId!==from)continue;
      const moved=Object.assign({},r,{modelId:to});
      if(variant!==null&&!moved.modelVariant)moved.modelVariant=variant;
      if(rows.some(x=>x!==r&&rowKey(x)===rowKey(moved)))rows.splice(i,1);
      else rows[i]=moved;
    }
    if(entries){const i=entries.findIndex(e=>e.id===from);if(i>=0)entries.splice(i,1);}
  }

  [['meta-muse-2',src.meta,'Meta Newsroom으로 Muse Image 2·Muse Video 2의 제공 경로를 확인했습니다.'],
   ['gemini-titanium',src.titaniumBlog,'blog.google 원문으로 제공 등급·확대 단가·발표 표 수치를 확인했습니다.'],
   ['nemotron-decision',src.nemotron,'NVIDIA 모델 카드로 사양·라이선스를 확인하고 AA Decision 참가 항목을 카탈로그 모델로 옮겼습니다.'],
   ['muse-realtime-voice',src.museVoice,'Meta 공식 블로그로 Muse Realtime Voice의 제공 경로·언어·목소리를 확인하고 AA 음성 대 음성 참가 항목을 카탈로그 모델로 옮겼습니다.'],
   ['entry-merge',null,'카탈로그 모델과 이름이 같은 리더보드 참가 항목 9개를 카탈로그 모델로 합쳤습니다.']
  ].forEach(([key,source,note])=>upsert(snapshots,{id:'source-review-20261218-'+key,key,name:key,checkedAt,snapshotDate:checkedAt,source,sourceLabel:'공식 출처',version:'2026-12-18 점검',note},x=>x.id));
}
