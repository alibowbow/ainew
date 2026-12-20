/* Pricing pack: 2026-12-20 KST.
 * Fills prices that the catalogue was missing, without changing what "verified" means:
 *  - status 'verified' only from official price pages (Vertex AI pricing, bfl.ai/pricing).
 *  - status 'reference' (참고 요금): the developer's own endpoint on OpenRouter
 *    (openrouter.ai/api/v1/models/<id>/endpoints, the endpoint whose provider is
 *    the developer), or the Artificial Analysis model page "In / Out" list price
 *    for closed models. Shown with its source; not mixed into "verified".
 *  - open-weight models keep status 'provider-dependent' and gain hostedFrom:
 *    the lowest blended (3:1) OpenRouter hosting price on 2026-12-20.
 *  - status clean-up: open-weight models still marked 'unverified' become
 *    'provider-dependent'; research-only and robotics models with no public API
 *    become 'no-public-rate'. No rates are invented for any of them.
 * Skipped on purpose (sources disagree or describe another snapshot): Ling 3.1/3.2
 * Flash, o1-preview, Solar Mini 4.5 Preview, MiniMax M3.1 Flash Preview,
 * Claude Mythos 5.1 (listed without a live endpoint).
 * Wire into index.html after applySourceReview20261218(...):
 *   <script src="pricing-2026-12-20.js?v=1"></script>
 *   applyPricing20261220(MODELS);
 */
const PRICING_20261220={
  checkedAt:'2026-12-20',
  // Official price pages reachable from 2026-12-20 (cloud.google.com Vertex AI, bfl.ai,
  // ai.google.dev Gemini API, developers.openai.com).
  // model id: [source, tier, unit, [[label, USD], ...], note]
  official:{
    "gemini-3-8-flash-cyber":["https://cloud.google.com/vertex-ai/generative-ai/pricing","Vertex AI 표준 · Global","100만 토큰",[["입력",1.5],["출력",7.5],["캐시 입력",0.15]],"Vertex AI 표준 요금(Global)입니다. Non-global 리전은 10% 높습니다."],
    "gemini-transcribe-1":["https://cloud.google.com/vertex-ai/generative-ai/pricing","Vertex AI 표준","100만 토큰",[["오디오 입력",1.25],["텍스트 출력",7.5]],"오디오 1초는 25토큰으로 계산합니다. 공식 표기 혼합 단가는 1초당 약 $0.0032입니다."],
    "gemini-transcribe-live-1":["https://cloud.google.com/vertex-ai/generative-ai/pricing","Vertex AI 표준 · Live API","100만 토큰",[["오디오 입력",2.5],["텍스트 출력",15]],"확정된 토큰만 과금합니다. 오디오 1초는 25토큰이며 공식 표기 혼합 단가는 1초당 약 $0.0064입니다."],
    "gemini-decision-2":["https://cloud.google.com/vertex-ai/generative-ai/pricing","Vertex AI 표준 · Global (Preview)","100만 토큰",[["입력",0.1]],"입력 토큰(내용과 질문)만 과금하며 256K 토큰까지 단가가 같습니다."],
    "imagen-4":["https://cloud.google.com/vertex-ai/generative-ai/pricing","Vertex AI","이미지 1장",[["Imagen 4",0.04],["Ultra",0.06],["Fast",0.02]],"생성 이미지 1장 기준입니다."],
    "veo-3":["https://cloud.google.com/vertex-ai/generative-ai/pricing","Vertex AI","생성 1초",[["영상+오디오",0.4],["영상만",0.2]],"720p·1080p 기준입니다. Veo 3 Fast는 초당 $0.10부터입니다."],
    "lyria-2":["https://cloud.google.com/vertex-ai/generative-ai/pricing","Vertex AI","생성 1회",[["음악 생성",0.06]],"텍스트 프롬프트로 음악 클립 1개를 생성하는 요청 기준입니다."],
    "flux-3":["https://bfl.ai/pricing","BFL API","이미지 1장",[["1K",0.048],["2K",0.1],["4K",0.607]],"768×768은 $0.041, 1.5K는 $0.07입니다."],
    "flux-3-video":["https://bfl.ai/pricing","BFL API","생성 1초",[["HD",0.15],["FHD",0.24],["4K",0.41]],"Text/Image→Video 기준입니다. Video→Video는 HD 초당 $0.21부터입니다."],
    "flux-3-1-video":["https://bfl.ai/pricing","BFL API · Quality","생성 1초",[["HD",0.12],["FHD",0.22],["4K",0.41]],"정가 기준입니다(12월 23일까지 50% 할인 중). Fast는 HD 초당 $0.10, Reference→Video는 HD 초당 $0.13입니다."],
    // Gemini API pricing (ai.google.dev → aistudio.google.com/docs/pricing), paid tier.
    "gemini-live-1":["https://ai.google.dev/gemini-api/docs/pricing","Gemini API 유료 등급","100만 토큰",[["텍스트 입력",0.75],["오디오 입력",3],["이미지·영상 입력",1],["텍스트 출력",4.5],["오디오 출력",12]],"오디오 입력은 분당 약 $0.005로도 표기됩니다. 무료 등급도 있습니다."],
    "gemini-live-duplex-1":["https://ai.google.dev/gemini-api/docs/pricing","Gemini API 유료 등급","세션 1분",[["오디오 세션",0.09],["오디오+영상 세션",0.105]],"초 단위로 과금합니다. 사고(thinking) 토큰은 100만 토큰당 입력 $1.50, 출력 $7.50이 따로 붙습니다."],
    "gemini-4-live":["https://ai.google.dev/gemini-api/docs/pricing","Gemini API 유료 등급","100만 토큰",[["텍스트 입력",0.75],["오디오 입력",3],["이미지·영상 입력",1],["텍스트 출력",4.5],["오디오 출력",12]],"출력에는 사고 토큰이 포함됩니다. 오디오 입력은 분당 약 $0.005입니다."],
    "gemini-4-live-translate":["https://ai.google.dev/gemini-api/docs/pricing","Gemini API 유료 등급","100만 토큰",[["오디오 입력",3.5],["오디오 출력",21]],"실시간 음성 번역 기준입니다."],
    "gemini-3-8-live-extended-thinking":["https://ai.google.dev/gemini-api/docs/pricing","Gemini API 유료 등급","100만 토큰",[["텍스트 입력",0.75],["오디오 입력",3],["이미지·영상 입력",1],["텍스트 출력",4.5],["오디오 출력",12]],"Gemini 3.8 Live와 같은 요금표를 씁니다."],
    "gemini-3-flash":["https://ai.google.dev/gemini-api/docs/pricing","Gemini API 유료 등급 · Preview","100만 토큰",[["입력",0.5],["오디오 입력",1],["출력",3],["캐시 입력",0.05]],"공식 표에는 gemini-3-flash-preview(레거시 Flash)로 올라 있습니다. 출력에는 사고 토큰이 포함됩니다."],
    "lyria-4":["https://ai.google.dev/gemini-api/docs/pricing","Gemini API 유료 등급","곡 1개",[["전체 곡 생성",0.1]],"요청 단위 과금이며 편집 턴마다 따로 청구합니다. 무료 등급은 없습니다."],
    // OpenAI API pricing (platform.openai.com → developers.openai.com/api/docs/pricing), Standard.
    "gpt-image-2-6-sunburst":["https://developers.openai.com/api/docs/pricing","OpenAI API Standard","100만 토큰",[["이미지 입력",8],["이미지 출력",30],["캐시 이미지 입력",2],["텍스트 입력",5],["캐시 텍스트 입력",1.25]],"Batch는 절반 가격입니다."],
    "gpt-image-2-6-flare":["https://developers.openai.com/api/docs/pricing","OpenAI API Standard","100만 토큰",[["이미지 입력",8],["이미지 출력",30],["캐시 이미지 입력",2],["텍스트 입력",5],["캐시 텍스트 입력",1.25]],"Batch는 절반 가격입니다."],
    "gpt-live":["https://developers.openai.com/api/docs/pricing","OpenAI API · gpt-live-1.2","세션 1분",[["오디오",0.05],["오디오+영상",0.07],["대기",0.02]],"현재 스냅샷 gpt-live-1.2 기준이며 초 단위로 과금합니다. 백엔드 모델·도구 비용은 따로입니다."],
    "gpt-6-cyber":["https://developers.openai.com/api/docs/pricing","OpenAI API Standard · 짧은 컨텍스트","100만 토큰",[["입력",20],["출력",100],["캐시 입력",2]],"Daybreak Trusted Access 전용입니다. 긴 컨텍스트는 입력 $40, 출력 $150입니다."],
    "gpt-6-rosalind-research":["https://developers.openai.com/api/docs/pricing","OpenAI API Standard · 짧은 컨텍스트","100만 토큰",[["입력",10],["출력",50],["캐시 입력",1]],"API 모델 gpt-6-rosalind 기준입니다. 긴 컨텍스트는 입력 $20, 출력 $75이며 12월 31일까지 프로모션 가격입니다."],
    "openai-healthcare-config":["https://developers.openai.com/api/docs/pricing","OpenAI API Standard · 짧은 컨텍스트","100만 토큰",[["입력",8],["출력",40],["캐시 입력",0.4]],"gpt-6.3·gpt-6.2-astra-healthcare 공통 요금입니다. 긴 컨텍스트는 입력 $16, 출력 $60이며 12월 31일까지 프로모션 가격입니다."],
  },
  // model id: [OpenRouter id, developer endpoint, [[label, USD per 1M tokens], ...]]
  firstParty:{
    "ernie-5-5-flash-preview":["baidu/ernie-5.5-flash-preview","Baidu",[["입력",0.28],["출력",1.13],["캐시 입력",0.028]]],
    "nano-banana-3":["google/gemini-nano-banana-3","Google",[["입력",1.5],["출력",7.5],["이미지 출력",30.0]]],
    "gemini-omni-1-2-flash":["google/gemini-omni-1.2-flash","Google AI Studio",[["입력",1.5],["출력",9.0]]],
    "lfm3-1-7b":["liquid/lfm-3-1.7b","Liquid",[["입력",0.08],["출력",0.2],["캐시 입력",0.02]]],
    "muse-ember-1-1":["meta/muse-ember-1.1","Meta",[["입력",0.07],["출력",0.35],["캐시 입력",0.002]]],
    "muse-spark-1-1":["meta/muse-spark-1.1","Meta",[["입력",1.25],["출력",4.25],["캐시 입력",0.15]]],
    "muse-spark-1-2":["meta/muse-spark-1.2","Meta",[["입력",1.25],["출력",4.25],["캐시 입력",0.15]]],
    "muse-spark-1-3":["meta/muse-spark-1.3","Meta",[["입력",1.25],["출력",4.25],["캐시 입력",0.15]]],
    "mistral-large-4":["mistralai/mistral-large-4-0","Mistral",[["입력",0.7],["출력",2.1],["캐시 입력",0.07]]],
    "nex-ic":["nex-agi/nex-ic","Nex AGI",[["입력",0.6],["출력",2.4],["캐시 입력",0.012]]],
    "gpt-4o":["openai/gpt-4o","OpenAI",[["입력",2.5],["출력",10.0],["캐시 입력",1.25]]],
    "qwen38-2-4t":["qwen/qwen3.8-2.4t-a95b","Alibaba",[["입력",2.0],["출력",6.0],["캐시 입력",0.25]]],
    "qwen3-8-max-0902":["qwen/qwen3.8-max-0902","Alibaba",[["입력",2.0],["출력",6.0],["캐시 입력",0.25]]],
    "fugu-max":["sakana/fugu-max","Sakana AI",[["입력",2.0],["출력",6.0],["캐시 입력",0.25]]],
    "fugu-ultra-v2":["sakana/fugu-ultra-v2","Sakana AI",[["입력",5.0],["출력",30.0],["캐시 입력",0.5]]],
    "hy4":["tencent/hy4","Tencent",[["입력",0.417],["출력",1.2505],["캐시 입력",0.021]]],
    "hy4-flash":["tencent/hy4-flash","Tencent",[["입력",0.07],["출력",0.281],["캐시 입력",0.003]]],
    "solar-pro-4-contributor":["upstage/solar-pro-4-contributor","Upstage",[["입력",0.09],["출력",0.36],["캐시 입력",0.018]]],
    "mimo-v2-6-flash-api":["xiaomi/mimo-v2.6-flash","Xiaomi",[["입력",0.14],["출력",0.28],["캐시 입력",0.0028]]],
    "mimo-v2-6-pro-api":["xiaomi/mimo-v2.6-pro","Xiaomi",[["입력",0.435],["출력",0.87],["캐시 입력",0.0036]]],
  },
  // model id: [Artificial Analysis model slug, [[label, USD per 1M tokens], ...]]
  aa:{
    "gpt-5":["gpt-5",[["입력",1.25],["출력",10.0]]],
    "step-5-preview":["step-5-preview",[["입력",1.0],["출력",2.7]]],
    "grok-3":["grok-3",[["입력",3.0],["출력",15.0]]],
    "kimi-k2-6":["kimi-k2-6",[["입력",0.95],["출력",4.0]]],
    "gpt-6-astra-law":["astra-for-law-6-2",[["입력",8.0],["출력",40.0]]],
    "kimi-k2-7-code":["kimi-k2-7-code",[["입력",0.95],["출력",4.0]]],
  },
  // model id: [OpenRouter id, cheapest host, [[label, USD per 1M tokens], ...], hosts listed]
  hosted:{
    "deepseek-v3":["deepseek/deepseek-chat","DeepInfra",[["입력",0.256],["출력",0.712]],2],
    "gemma-4-26b-a4b":["google/gemma-4-26b-a4b-it","Darkbloom",[["입력",0.0329],["출력",0.1206]],16],
    "gemma-4-31b":["google/gemma-4-31b-it","OpenInference",[["입력",0.1],["출력",0.34]],20],
    "lingsante-3-1-air-vl":["inclusionai/lingsante-3.1-air-vl","DeepInfra",[["입력",0.12],["출력",0.36]],1],
    "llama-4-maverick":["meta-llama/llama-4-maverick","Parasail",[["입력",0.35],["출력",1.0]],1],
    "llama-4-scout":["meta-llama/llama-4-scout","DeepInfra",[["입력",0.08],["출력",0.24]],1],
    "muse-glimmer-1-5":["meta/muse-glimmer-1.5","DeepInfra",[["입력",0.3],["출력",1.2]],2],
    "muse-spark-open":["meta/muse-spark-open","Modal",[["입력",1.25],["출력",4.25]],5],
    "minimax-m3":["minimax/minimax-m3","DeepInfra",[["입력",0.224],["출력",0.88]],5],
    "kimi-k3":["moonshotai/kimi-k3","Wafer",[["입력",0.276],["출력",9.6]],20],
    "gpt-oss-120b":["openai/gpt-oss-120b","Near AI",[["입력",0.03],["출력",0.15]],16],
    "qwen38-27b":["qwen/qwen3.8-27b","Near AI",[["입력",0.04],["출력",1.35]],22],
    "ripple-65b-preview":["ricursiveai/ripple-65b-preview","Together",[["입력",0.2],["출력",0.6]],1],
    "inkling-2-small":["thinkingmachines/inkling-2-small","PrimeIntellect",[["입력",0.075],["출력",0.25]],10],
    "mimo-v2-6-flash-mopd":["xiaomi/mimo-v2.6-flash-mopd","Featherless",[["입력",0.5],["출력",1.0]],1],
  }
};

function applyPricing20261220(models){
  const P=PRICING_20261220, at=P.checkedAt;
  const rates=list=>list.map(([label,amount])=>({label,amount}));
  const openKind=m=>{
    const k=m.accessType||'';
    if(k==='open-weights'||k==='open-source-license')return true;
    if(k)return false;
    const a=String(m.access||'').toLowerCase();
    return a.indexOf('open weights')>-1||a.indexOf('open research')>-1||a.indexOf('open ')===0;
  };
  for(const m of models){
    const p=m.apiPricing||{};
    if(p.status==='verified')continue;
    const off=P.official[m.id], fp=P.firstParty[m.id], aa=P.aa[m.id], h=P.hosted[m.id];
    if(off){
      m.apiPricing={status:'verified',currency:'USD',unit:off[2],tier:off[1],rates:rates(off[3]),checkedAt:at,source:off[0],note:off[4]};
    } else if(fp){
      m.apiPricing={status:'reference',basis:'openrouter-first-party',currency:'USD',unit:'100만 토큰',
        tier:fp[1]+' 자체 API · OpenRouter 등재가',rates:rates(fp[2]),checkedAt:at,
        source:'https://openrouter.ai/'+fp[0],
        note:'OpenRouter에서 '+fp[1]+' 자체 엔드포인트에 매겨진 단가입니다. 개발사 공식 가격표를 직접 확인한 값은 아니므로 계약 전 공급자 페이지를 확인하세요.'};
    } else if(aa){
      m.apiPricing={status:'reference',basis:'artificial-analysis',currency:'USD',unit:'100만 토큰',
        tier:'Artificial Analysis 표기 정가',rates:rates(aa[1]),checkedAt:at,
        source:'https://artificialanalysis.ai/models/'+aa[0],
        note:'Artificial Analysis 모델 페이지의 입력·출력 단가입니다. 개발사 공식 가격표를 직접 확인한 값은 아니므로 계약 전 공급자 페이지를 확인하세요.'};
    } else if(h){
      m.apiPricing={status:'provider-dependent',checkedAt:at,source:p.source||m.source||'',
        note:'공개 가중치 모델이라 API 요금은 호스팅 공급자마다 다릅니다. 아래 최저가는 '+at+' OpenRouter 기준이며 공급자·양자화·컨텍스트 조건에 따라 달라집니다.',
        hostedFrom:{provider:h[1],hosts:h[3],currency:'USD',unit:'100만 토큰',rates:rates(h[2]),source:'https://openrouter.ai/'+h[0],checkedAt:at}};
    } else if(p.status==='unverified'&&openKind(m)){
      m.apiPricing={status:'provider-dependent',checkedAt:at,source:p.source||m.source||'',
        note:'공개 가중치 모델이라 API 요금은 직접 호스팅 비용이나 선택한 호스팅 공급자의 요금표를 따릅니다.'};
    } else if(p.status==='unverified'&&(m.accessType==='research-only'||m.category==='robotics')){
      m.apiPricing={status:'no-public-rate',checkedAt:at,source:p.source||m.source||'',
        note:m.category==='robotics'?'로봇 제품·연구용 정책 모델이라 토큰 단가형 공개 API가 없습니다. 도입 비용은 제조사에 문의해야 합니다.':'연구 공개 모델이라 공개 API와 사용 단가가 없습니다.'};
    }
  }
}
