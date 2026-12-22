/* Dated availability/price snapshot from OpenRouter; independently measured AA v2.1 values.
 * A provider, model name and route are not interchangeable measurement setups. */
const DECISION_CHECKED = '2026-12-09';
const DECISION_CATALOG = 'https://openrouter.ai/models?fmt=cards&output_modalities=decisions';
const DECISION_BENCH = 'https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index';
const DECISION_RAW = [
 {
  "name": "Jev 1.13",
  "provider": "TypeSafe",
  "endpoint": "typesafe/jev-1.13",
  "inputs": [
   "text",
   "image"
  ],
  "context": "262.1K",
  "input": 0.042,
  "free": false
 },
 {
  "name": "Jev 1.14",
  "provider": "TypeSafe",
  "endpoint": "typesafe/jev-1.14",
  "inputs": [
   "text",
   "image"
  ],
  "context": "262.1K",
  "input": 0.042,
  "free": false
 },
 {
  "name": "d1-ultra",
  "provider": "Liquid AI",
  "endpoint": "liquid/d1-ultra",
  "inputs": [
   "text",
   "image"
  ],
  "context": "32.8K",
  "input": 0.042,
  "free": false
 },
 {
  "name": "Decider V1.3",
  "provider": "Perplexity",
  "endpoint": "perplexity/pplx-decider-v1.3:free",
  "inputs": [
   "text",
   "image"
  ],
  "context": "262.1K",
  "input": 0,
  "free": true
 },
 {
  "name": "Decider V1.2",
  "provider": "Perplexity",
  "endpoint": "perplexity/pplx-decider-v1.2",
  "inputs": [
   "text",
   "image"
  ],
  "context": "262.1K",
  "input": 0.02,
  "free": false
 },
 {
  "name": "Gemini Decision 1",
  "provider": "Google",
  "endpoint": "google/gemini-decision-1",
  "inputs": [
   "text",
   "image",
   "audio",
   "video",
   "file"
  ],
  "context": "262.1K",
  "input": 0.1,
  "free": false
 },
 {
  "name": "GPT-6 Luna Decisions",
  "provider": "OpenAI",
  "endpoint": "openai/gpt-6-luna-decisions",
  "inputs": [
   "text",
   "image"
  ],
  "context": "1.1M",
  "input": 0.1,
  "free": false
 },
 {
  "name": "d1.2",
  "provider": "Liquid AI",
  "endpoint": "liquid/d1.2",
  "inputs": [
   "text",
   "image"
  ],
  "context": "65.5K",
  "input": 0.02,
  "free": false
 },
 {
  "name": "d1.3-ultra",
  "provider": "Liquid AI",
  "endpoint": "liquid/d1.3-ultra",
  "inputs": [
   "text",
   "image"
  ],
  "context": "65.5K",
  "input": 0.042,
  "free": false
 },
 {
  "name": "Microsoft-Decision-1.1",
  "provider": "Microsoft",
  "endpoint": "microsoft/microsoft-decision-1.1",
  "inputs": [
   "text",
   "image"
  ],
  "context": "32.8K",
  "input": 0.042,
  "free": false
 },
 {
  "name": "Microsoft-Decision-1",
  "provider": "Microsoft",
  "endpoint": "microsoft/microsoft-decision-1",
  "inputs": [
   "text"
  ],
  "context": "32.8K",
  "input": 0.042,
  "free": false
 },
 {
  "name": "Decider Flash V1.2",
  "provider": "Perplexity",
  "endpoint": "perplexity/pplx-decider-flash-v1.2",
  "inputs": [
   "text",
   "image"
  ],
  "context": "262.1K",
  "input": 0.01,
  "free": false
 },
 {
  "name": "d1.2-ultra",
  "provider": "Liquid AI",
  "endpoint": "liquid/d1.2-ultra",
  "inputs": [
   "text",
   "image"
  ],
  "context": "65.5K",
  "input": 0.042,
  "free": false
 },
 {
  "name": "Clef Flash",
  "provider": "Cloudflare",
  "endpoint": "cloudflare/clef-flash",
  "inputs": [
   "text",
   "image"
  ],
  "context": "24.6K",
  "input": 0.019,
  "free": false
 },
 {
  "name": "Span-02",
  "provider": "Respan",
  "endpoint": "respan/span-02",
  "inputs": [
   "text",
   "image"
  ],
  "context": "131.1K",
  "input": 0.01,
  "free": false
 },
 {
  "name": "Elephant 1",
  "provider": "Baseten",
  "endpoint": "baseten/elephant-1",
  "inputs": [
   "text",
   "image"
  ],
  "context": "16.4K",
  "input": 0.035,
  "free": false
 },
 {
  "name": "Decider Flash V1.3",
  "provider": "Perplexity",
  "endpoint": "perplexity/pplx-decider-flash-v1.3:free",
  "inputs": [
   "text",
   "image"
  ],
  "context": "262.1K",
  "input": 0,
  "free": true
 },
 {
  "name": "Drex Max",
  "provider": "Nace.AI",
  "endpoint": "nace-ai/drex-max",
  "inputs": [
   "text",
   "image"
  ],
  "context": "262.1K",
  "input": 0.06,
  "free": false
 },
 {
  "name": "Clef",
  "provider": "Cloudflare",
  "endpoint": "cloudflare/clef",
  "inputs": [
   "text",
   "image"
  ],
  "context": "65.5K",
  "input": 0.192,
  "free": false
 },
 {
  "name": "Bison 1",
  "provider": "Baseten",
  "endpoint": "baseten/bison-1",
  "inputs": [
   "text",
   "image"
  ],
  "context": "135.2K",
  "input": 0.1,
  "free": false
 },
 {
  "name": "Mammoth 1",
  "provider": "Baseten",
  "endpoint": "baseten/mammoth-1",
  "inputs": [
   "text",
   "image"
  ],
  "context": "16.4K",
  "input": 0.1,
  "free": false
 },
 {
  "name": "Clairic",
  "provider": "Cloudflare",
  "endpoint": "cloudflare/clairic",
  "inputs": [
   "text",
   "image"
  ],
  "context": "65.5K",
  "input": 0.1,
  "free": false
 },
 {
  "name": "Drex v2.0",
  "provider": "Nace.AI",
  "endpoint": "nace-ai/drex-v2.0",
  "inputs": [
   "text"
  ],
  "context": "131.1K",
  "input": 0.06,
  "free": false
 },
 {
  "name": "HeyGen Decision 1",
  "provider": "HeyGen",
  "endpoint": "heygen/heygen-decision-1",
  "inputs": [
   "text",
   "image",
   "video",
   "audio"
  ],
  "context": "262.1K",
  "input": 0.14,
  "free": false
 },
 {
  "name": "Span-01 Lite",
  "provider": "Respan",
  "endpoint": "respan/span-01-lite",
  "inputs": [
   "text"
  ],
  "context": null,
  "input": 0,
  "free": true
 },
 {
  "name": "Clef Omni",
  "provider": "Cloudflare",
  "endpoint": "cloudflare/clef-omni",
  "inputs": [
   "text",
   "image",
   "audio",
   "video"
  ],
  "context": "65.5K",
  "input": 0.15,
  "free": false
 },
 {
  "name": "Groundhog 1",
  "provider": "Baseten",
  "endpoint": "baseten/groundhog-1",
  "inputs": [
   "text",
   "image"
  ],
  "context": "16.4K",
  "input": 0.035,
  "free": false
 },
 {
  "name": "Drex Max Finance",
  "provider": "Nace.AI",
  "endpoint": "nace-ai/drex-max-finance",
  "inputs": [
   "text",
   "image"
  ],
  "context": "262.1K",
  "input": 0.06,
  "free": false
 },
 {
  "name": "Joey 1",
  "provider": "Baseten",
  "endpoint": "baseten/joey-1",
  "inputs": [
   "text",
   "image"
  ],
  "context": "16.4K",
  "input": 0.01,
  "free": false
 },
 {
  "name": "Classify-1",
  "provider": "ScaleDown",
  "endpoint": "scaledown/classify-1",
  "inputs": [
   "text",
   "image",
   "file"
  ],
  "context": "1M",
  "input": 0.04,
  "free": false
 },
 {
  "name": "SubQ Snap 1.3",
  "provider": "Subquadratic",
  "endpoint": null,
  "inputs": [
   "text"
  ],
  "context": "384K",
  "input": 0.04,
  "free": false,
  "source": "https://artificialanalysis.ai/es/articles/snap-1-3-scores-77-on-the-decision-index-v2-1",
  "pricedBy": "AA 공개 단가"
 }
];
const DECISION_MEASURES = {
 "jev-1.14": [
  66,
  92,
  null,
  "jev-1-14"
 ],
 "jev-1.13": [
  66,
  92,
  null,
  "jev-1-13"
 ],
 "gemini-decision-1": [
  66,
  211,
  null,
  "gemini-decision-1"
 ],
 "gpt-6-luna-decisions": [
  60,
  206,
  null,
  "gpt-6-luna-decisions"
 ],
 "microsoft-decision-1.1": [
  68,
  123,
  null,
  "microsoft-decision-1-1"
 ],
 "microsoft-decision-1": [
  62,
  274,
  null,
  "microsoft-decision-1"
 ],
 "d1.3-ultra": [
  76,
  191,
  null,
  "d1-3-ultra"
 ],
 "d1.2": [
  69,
  150,
  null,
  "d1-2"
 ],
 "d1-ultra": [
  71,
  301,
  null,
  "d1-ultra"
 ],
 "bison-1": [
  76,
  154,
  null,
  "bison-31b"
 ],
 "pplx-decider-v1.3:free": [
  70,
  289,
  null,
  "pplx-decider-v1-3"
 ],
 "pplx-decider-flash-v1.3:free": [
  64,
  178,
  null,
  "pplx-decider-flash-v1-3"
 ],
 "clef": [
  60,
  354,
  null,
  "clef"
 ],
 "clef-omni": [
  58,
  192,
  null,
  "clef-omni"
 ],
 "subq-snap-1-3": [
  77,
  138,
  null,
  "subq-snap-1-3"
 ]
};

const DECISION_DETAIL = {
  'jev-1.13':['Jev','짧은 의도 분류와 서비스 라우팅','routing'],
  'jev-1.14':['Jev','낮은 측정 지연의 의도 분류·도구 선택 후보','routing'],
  'd1-ultra':['Liquid d1','텍스트·이미지 판정의 이전 Ultra 기준선','routing,vision'],
  'd1.2':['Liquid d1','텍스트·이미지 분류의 저비용 후보','routing,vision'],
  'd1.2-ultra':['Liquid d1','복합 분류·이미지 판정의 이전 Ultra','routing,vision'],
  'd1.3-ultra':['Liquid d1','복합 문맥·화면에서 정해진 행동이나 답 선택','routing,vision,document'],
  'gemini-decision-1':['Gemini Decision','음성·영상·파일까지 받는 멀티모달 판정','routing,vision,media,document'],
  'gpt-6-luna-decisions':['GPT Decisions','장문 상태에서 후보 선택 · 자유 응답 Luna와 별도','routing,vision'],
  'microsoft-decision-1':['Microsoft Decision','텍스트 의도 라벨링·점수화의 이전 버전','routing'],
  'microsoft-decision-1.1':['Microsoft Decision','빠른 분류·리뷰 점수화 · 라우트별 입력 사양 확인','routing,vision'],
  'pplx-decider-v1.3:free':['Perplexity Decider','문서·이미지 판정의 무료 라우트 · 정책 한도 적용','routing,vision,document'],
  'pplx-decider-flash-v1.3:free':['Perplexity Decider','짧은 분류를 시험할 수 있는 무료 Flash 라우트','routing,vision'],
  'pplx-decider-v1.2':['Perplexity Decider','긴 문맥의 문서 분류·리뷰에 쓰는 이전 버전','routing,vision,document'],
  'pplx-decider-flash-v1.2':['Perplexity Decider','짧은 대량 분류용 4B Flash · 저단가','routing,vision'],
  'clef':['Cloudflare Clef','정해진 선택지의 확률을 반환하는 공개 27B 모델','routing,vision'],
  'clef-flash':['Cloudflare Clef','낮은 단가의 공개 9B 분류 모델','routing,vision'],
  'clef-omni':['Cloudflare Clef','음성·영상 상태의 QA 및 태깅 후보','media,vision'],
  'span-02':['Respan Span','긴 상태를 받아 구조화 판정을 하는 저비용 후보','routing,vision'],
  'span-01-lite':['Respan Span','텍스트에서 지정한 행동의 존재 여부를 점수화','routing'],
  'elephant-1':['Base Labs Decision','작은 9B 계열의 선택·등급 판정','routing,vision'],
  'bison-1':['Base Labs Decision','공개 가중치 31B · 독립 판단 점수와 자체 배포를 함께 검토','routing,vision'],
  'mammoth-1':['Base Labs Decision','고정된 선택지와 등급을 처리하는 27B 계열','routing,vision'],
  'groundhog-1':['Base Labs Decision','낮은 활성 파라미터 수의 공개 MoE 후보','routing,vision'],
  'joey-1':['Base Labs Decision','고빈도 라벨링에 적합한 소형 2B 후보','routing,vision'],
  'clairic':['Cloudflare Clairic','문서에서 스키마에 맞는 값을 추출하고 구조화','document,vision'],
  'drex-max':['Nace.AI Drex','이미지가 섞인 구조화 판정 · AA의 v1.1 결과와 동일시하지 않음','routing,vision,document'],
  'drex-v2.0':['Nace.AI Drex','텍스트 구조화 선택 · 35B MoE 계열','routing'],
  'drex-max-finance':['Nace.AI Drex','영수증·명세서 등 금융 문서 판정 후보','document,vision'],
  'heygen-decision-1':['HeyGen Decision','음성·영상이 포함된 콘텐츠 검토 후보','media,vision'],
  'classify-1':['ScaleDown Classify','긴 텍스트 또는 파일을 고정 스키마로 분류','document,vision,routing'],
  'subq-snap-1-3':['SubQ Snap','AA 종합 판단 점수와 문항 표현 변경 일관성이 강점','routing'],
};
const DECISION_NATIVE = {
  'microsoft-decision-1.1':'https://commandline.microsoft.com/microsoft-decision-model-ga/',
  'microsoft-decision-1':'https://commandline.microsoft.com/microsoft-decision-1-model-foundry/',
  'bison-1':'https://labs.baseten.co/articles/bison-1-and-groundhog-1-frontier-american-backbone-decision-models',
  'groundhog-1':'https://labs.baseten.co/articles/bison-1-and-groundhog-1-frontier-american-backbone-decision-models',
  'clef':'https://developers.cloudflare.com/workers-ai/models/clef/',
  'clef-flash':'https://developers.cloudflare.com/workers-ai/models/clef-flash/',
  'clef-omni':'https://developers.cloudflare.com/workers-ai/models/clef-omni/',
  'd1.3-ultra':'https://vercel.com/ai-gateway/models/liquid/d1.3-ultra',
};
// The free OpenRouter routes are the same open-weight models the catalog already lists.
const DECISION_IDS = {'pplx-decider-v1.3:free':'pplx-decider-v1-3','pplx-decider-flash-v1.3:free':'pplx-decider-flash-v1-3','microsoft-decision-1.1':'microsoft-decision-1-1','d1.2':'d1-2','d1.2-ultra':'d1-2-ultra','d1.3-ultra':'d1-3-ultra'};
const DECISION_INPUT = {text:'텍스트',image:'이미지',audio:'음성',video:'영상',file:'파일'};
const DECISION_COHORT = 'aa-decision-v21-20261209';

function applyDecisionCatalog(models, metrics, rows) {
  for(const [key,name,direction,description] of [
    ['aaDecisionV21','AA Decision Index v2.1','higher','문서 판정·추출, 도구 호출, 지식·추론, 일관성의 독립 평가. 공개 반올림 점수.'],
    ['aaDecisionTaskMs','AA Decision v2.1 · 작업 지연','lower','AA가 측정한 작업당 지연. API 왕복이나 실제 앱 지연을 보장하지 않습니다.']
  ]) metrics[key]={key,name,direction,description,rankable:false};

  for(const d of DECISION_RAW){
    const alias=d.endpoint?.split('/')[1] || 'subq-snap-1-3';
    const id=DECISION_IDS[alias] || alias.replace(/[^a-z0-9-]+/g,'-');
    const source=d.endpoint?'https://openrouter.ai/'+d.endpoint:d.source;
    const [family,highlight,fit]=DECISION_DETAIL[alias];
    const suite=DECISION_MEASURES[alias];
    const aaSource=suite?'https://artificialanalysis.ai/decision-models/'+suite[3]:null;
    const decision={...d,source,fit:fit.split(','),score:suite?.[0]??null,latency:suite?.[1]??null,aaSource};
    const old=models.find(m=>m.id===id);
    const note=d.free?'무료 라우트에는 별도 요청 한도가 있으며 제공 상태가 바뀔 수 있습니다.':d.endpoint?'OpenRouter로 확인한 입력 범위입니다. 직접 제공 API나 평가에 쓰인 설정은 다를 수 있습니다.':'평가기관이 인용한 단가입니다. 이 목록에서 직접 API 경로는 확인하지 않았습니다.';
    const license=alias==='clef'||alias==='clef-flash'?'Apache-2.0':'제공처 약관 · 공개 가중치 여부는 원문 참조';
    const updated={
      id,name:d.name,family,provider:d.provider,category:'decision',checkedAt:DECISION_CHECKED,current:true,
      region:'Global',regionTags:[],date:'',announcementDate:null,releaseDate:null,previewDate:null,apiDate:null,weightsDate:null,
      sourceStatus:'official',recordType:'model',scores:{},params:'제공처 문서 참조',
      modality:d.inputs.map(i=>DECISION_INPUT[i]).join(' · ')+' → 구조화 판정',
      context:d.context??'공개 사양 미확인',highlight,source,sourceLabel:d.endpoint?'OpenRouter 모델 상세':'Artificial Analysis 공개 분석',
      access:d.endpoint?'OpenRouter Decisions API':'평가 공개 · 직접 API 경로 미등록',
      accessType:alias==='clef'||alias==='clef-flash'?'open-source-license':d.endpoint?'api-only':'custom-license',
      license, note, apiPricing:d.endpoint?{status:'verified',checkedAt:DECISION_CHECKED,currency:'USD',
        unit:'100만 토큰',tier:d.endpoint?'OpenRouter'+(d.free?' 무료 라우트':' 일반 요금'):d.pricedBy,
        rates:[{label:'입력',amount:d.input},...(d.endpoint?[{label:'출력',amount:0}]:[])],source,note}:{status:"unverified",checkedAt:DECISION_CHECKED,source,note}
    };
    const sources=[...new Set([...(old?.sources||[]),old?.source,source,DECISION_NATIVE[alias],aaSource].filter(Boolean))];
    if(old?.decisionSnapshotRecord)Object.assign(old,updated,{decision,sources});
    else if(old)Object.assign(old,{category:'decision',decision,sources});
    else models.push({...updated,decision,sources,decisionSnapshotRecord:true});
    if(!suite)continue;
    for(const [benchmark,score,unit] of [['aaDecisionV21',decision.score,'점'],['aaDecisionTaskMs',decision.latency,' ms']]){
      if(score===null)continue;
      const row={modelId:id,benchmark,score,unit,cohort:DECISION_COHORT,
        cohortLabel:'AA Decision Index v2.1 · 12월 9일 확인',checkedAt:DECISION_CHECKED,evaluationDate:null,
        benchmarkVersion:'Decision Index v2.1',harness:'Artificial Analysis 공개 평가',tools:'평가별 조건은 원문 참조',
        reasoningBudget:'AA 공개 모델 설정',source:aaSource,sourceLabel:'AA 모델별 결과',
        sourceType:'independent-leaderboard',rankMode:'reference',
        comparisonNote:'AA 평가 설정 기준. 가격·컨텍스트를 표시한 OpenRouter 경로와 동일 조건이라고 가정하지 않습니다.'};
      const idx=rows.findIndex(x=>x.modelId===id&&x.benchmark===benchmark&&x.cohort===DECISION_COHORT);
      if(idx<0)rows.push(row);else rows[idx]=row;
    }
  }
  for(const m of models)if(m.id==='kanana-2-v-decide-3b-2611'||m.id==='decision-model-preview')m.category='decision';
}
