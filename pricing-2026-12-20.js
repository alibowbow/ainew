/* Pricing pack: 2026-12-20 KST.
 * Fills prices that the catalogue was missing, without changing what "verified" means:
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
 * Claude Mythos 5.1 (listed without a live endpoint), Lyria 4 (listed at $0).
 * Wire into index.html after applySourceReview20261218(...):
 *   <script src="pricing-2026-12-20.js?v=1"></script>
 *   applyPricing20261220(MODELS);
 */
const PRICING_20261220={
  checkedAt:'2026-12-20',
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
    const fp=P.firstParty[m.id], aa=P.aa[m.id], h=P.hosted[m.id];
    if(fp){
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
