// 1 January 2027 releases and the price changes that took effect on 2027-01-01, checked 2027-01-02 (KST).
// Weight uploads use the repository creation date (UTC); provider dates are kept as the source states them.
function applyWeekly20270102(models,metrics,rows,snapshots){
  const checkedAt='2027-01-02';
  const hf=path=>'https://huggingface.co/'+path;

  function register(m){
    const {id,date,source,license}=m;
    const osi=/^(MIT|Apache-2\.0)$/.test(license);
    const isOpen=osi||m.accessType==='open-weights';
    const model={
      recordType:'model',current:true,checkedAt,scores:{},announcementDate:null,releaseDate:null,
      previewDate:null,apiDate:null,weightsDate:date,sourceStatus:'official',sources:[source,source+'/commits/main'],
      region:'Global',regionTags:m.region==='China'?(isOpen?['China','China open weights']:['China']):[],
      context:'미확인',params:'미확인',sourceLabel:m.provider+' · 공식 모델 카드',
      note:'표시일은 공개·가중치 반영일입니다. 별도 정식 출시일과 API 제공일은 미확인입니다.',
      accessType:osi?'open-source-license':'open-weights',
      access:osi?'Open weights · OSI 오픈소스 라이선스':'Open weights · 커스텀 라이선스',
      apiPricing:{status:'provider-dependent',checkedAt,source,note:'공개 가중치의 호스팅 비용은 공급자별로 다릅니다.'},
      benchmarkReview:{checkedAt,scope:'benchmark-only',source,aaStatus:'unconfirmed',note:'모델 카드에서 수치와 조건이 확인된 평가만 별도 수록합니다.'},
      ...m
    };
    const entry=BENCH_ENTRIES.findIndex(x=>x.id===id);
    if(entry>=0)BENCH_ENTRIES.splice(entry,1);
    const i=models.findIndex(x=>x.id===id);
    if(i<0)models.push(model);else models[i]=model;
  }

  // ----- Apodex Flash 1.0 (API-only, 2027-01-01) -----
  const apodexFlash='https://www.apodex.com/flash';
  const apodexDocs='https://platform.apodex.ai/docs/models';
  const apodexPricing='https://platform.apodex.ai/docs/pricing';
  const apodexPr='https://www.prnewswire.com/news-releases/introducing-apodex-flash-1-0--the-first-foundation-model-of-2027--born-in-silicon-valley-and-built-for-scientific-discovery-302977212.html';
  register({id:'apodex-flash-1-0',name:'Apodex Flash 1.0',provider:'Apodex',family:'Apodex Flash',region:'US',
    date:'2027-01-01',announcementDate:'2027-01-01',releaseDate:'2027-01-01',apiDate:'2027-01-01',weightsDate:null,previewDate:null,category:'reasoning',
    params:'MoE 약 200B total · 약 7B active/토큰',
    context:'1,048,576 토큰 · 최대 출력 262,144(스트리밍) · 32,768(비스트리밍)',
    modality:'텍스트 → 텍스트 · 추론(reasoning_content) · 도구 호출',
    license:'Apodex 서비스 이용약관',
    source:apodexFlash,sources:[apodexFlash,apodexDocs,apodexPricing,apodexPr],
    sourceLabel:'Apodex · Apodex Flash 1.0 공식 발표·API 문서',
    accessType:'api-only',access:'Apodex API · 지원 지역 · OpenAI·Anthropic 호환 엔드포인트',
    apiModelId:'apodex-flash-1.0',
    apiPricing:{status:'verified',currency:'USD',unit:'100만 토큰',checkedAt,source:apodexPricing,
      rates:[{label:'입력',amount:0.15},{label:'캐시 입력',amount:0.003},{label:'출력',amount:0.6}],
      note:'1M 문맥 전체에 1× 균일 요금으로 200K 초과 장문맥 할증이 없습니다. 피크 시간 할증 없이 하루 종일 같은 요금이며 DeepSeek V4.1 Flash의 2026-12-29 공개 비첨두 요금과 같은 수준이라고 Apodex가 밝혔습니다. web_search 등 독립 도구 엔드포인트는 별도 과금입니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:apodexFlash,aaStatus:'unconfirmed',
      note:'공개 수치는 RL 전(SFT 후) 판의 Artificial Analysis 잠정 평가로 Apodex가 인용한 값입니다: AA Intelligence Index 31, FrontierPhysics 4.00%, Terminal-Bench 4.1 43.00%, Terminal-Bench-Science 0.1 24.00%, AutomationBench 74.00%, FrontierCode 2.0 27.00%. 현재 API는 RL까지 마친 판을 제공하고 AA 재평가는 진행 중이라고 밝혔습니다. AA 리더보드·변경 기록에는 아직 등재되지 않았습니다.'},
    highlight:'200B MoE로 1M 문맥을 제공하며 입력 $0.15인 과학 발견용 API 모델',
    note:'2027-01-01(PR Newswire 03:01 ET) 공개와 함께 Apodex API에서 제공됩니다. 생명과학·물리·지구과학·수학의 수백만 개 실행 가능한 연구 환경으로 사전학습·중간학습·사후학습을 했다고 밝혔습니다. OpenAI 호환 /v1/chat/completions·Responses와 Anthropic /v1/messages를 지원하고, 비스트리밍 요청은 출력이 32,768토큰으로 제한됩니다. 구 모델 apodex-1.1 요청은 apodex-flash-1.0으로 자동 매핑됩니다. 가중치는 공개하지 않았으며 기술 보고서는 2027년 1월 공개 예정입니다.'});

  // ----- Arcee Neo-Flash-Base · Neo-Lite-Base (open weights, 2027-01-01) -----
  const neoBlog='https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base';
  const neoFlash=hf('arcee-ai/Neo-Flash-Base');
  const neoLite=hf('arcee-ai/Neo-Lite-Base');
  register({id:'neo-flash-base',name:'Neo-Flash-Base',provider:'Arcee AI',family:'Arcee Neo',region:'US',
    date:'2027-01-01',announcementDate:'2027-01-01',releaseDate:'2027-01-01',weightsDate:'2027-01-01',apiDate:null,previewDate:null,category:'llm',
    params:'426B total sparse MoE · 7.04B active/토큰(1회 통과) · 루핑 포함 13.19B weight activations/토큰 · 48층(2 dense + 46 MoE, 유효 깊이 96층) · 라우티드 전문가 576개(top-4) + 공유 1개 · 어휘 200,004',
    context:'524,288 토큰 (512K)',
    modality:'텍스트 → 텍스트 (사전학습 베이스 체크포인트 · 지시 튜닝 없음)',
    license:'OpenMDW-1.1',
    source:neoFlash,sources:[neoFlash,neoFlash+'/commits/main',neoLite,neoBlog],
    sourceLabel:'Arcee AI · Neo-Flash-Base 공식 발표·모델 카드',
    accessType:'open-weights',access:'Open weights · OpenMDW-1.1 · BF16 852GB · Prepacked EP4 340GB',
    apiPricing:{status:'provider-dependent',checkedAt,source:neoFlash,note:'공개 가중치의 호스팅 비용은 공급자별로 다릅니다. Arcee의 호스팅 API 가격은 확인되지 않았습니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:neoBlog,aaStatus:'unconfirmed',
      note:'자체 사전학습 평가만 있습니다: Uncheatable Eval(10월 코드 세트) 코드 손실(bpb)에서 Pareto frontier, 자체 코드 평가 세트에서 Trinity Large 대비 +5.16점(학습 연산 약 24% 적음), 69과제 베이스 평가에서 루핑으로 2.0~4.7점 상승(스케일 래더 5개 크기). 독립 평가·Artificial Analysis 지수는 확인되지 않았습니다.'},
    highlight:'중간 24층을 3번 반복해 유효 깊이 96층으로 키운 426B 초희소 MoE 베이스 모델',
    note:'2027-01-01 Arcee AI 공식 발표·Hugging Face 저장소(02:23 UTC 생성) 공개. 18T 토큰을 약 19일간 2,016개 NVIDIA GB300으로 학습했고(15T는 64K, 3T는 512K 중간학습), 마지막 7.5T 토큰(10.5T 시점부터)에 루핑을 켰습니다. 40%가 코드이며 전문가 부하 균형에 Aleph Alpha의 EQB를 썼습니다. 추정 학습 연산 1.04×10^24 FLOPs, 슬라이딩 윈도 512토큰 7층 + 전역 1층(NoPE·Scalable-Softmax) 구조입니다. trust_remote_code와 커스텀 vLLM 이미지(vllm/vllm-openai:afmoe2)가 필요하며 post-trained Neo와 기술 보고서는 추후 공개 예정입니다.'});

  register({id:'neo-lite-base',name:'Neo-Lite-Base',provider:'Arcee AI',family:'Arcee Neo',region:'US',
    date:'2027-01-01',announcementDate:'2027-01-01',releaseDate:'2027-01-01',weightsDate:'2027-01-01',apiDate:null,previewDate:null,category:'llm',
    params:'206B total sparse MoE · 4.07B active/토큰 · 40층(4 dense + 36 MoE) · 라우티드 전문가 512개(top-4) + 공유 1개 · 어휘 200,004',
    context:'524,288 토큰 (512K)',
    modality:'텍스트 → 텍스트 (사전학습 베이스 체크포인트 · 지시 튜닝 없음)',
    license:'OpenMDW-1.1',
    source:neoLite,sources:[neoLite,neoLite+'/commits/main',neoFlash,neoBlog],
    sourceLabel:'Arcee AI · Neo-Lite-Base 공식 발표·모델 카드',
    accessType:'open-weights',access:'Open weights · OpenMDW-1.1 · BF16 413GB · Prepacked EP4 215GB',
    apiPricing:{status:'provider-dependent',checkedAt,source:neoLite,note:'공개 가중치의 호스팅 비용은 공급자별로 다릅니다. Arcee의 호스팅 API 가격은 확인되지 않았습니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:neoBlog,aaStatus:'unconfirmed',
      note:'자체 사전학습 평가만 있습니다: Uncheatable Eval(10월 코드 세트) 코드 손실이 Trinity Large보다 낮고, 스케일 래더에서 루핑으로 69과제 베이스 평가가 2.0~4.7점 상승. 독립 평가·Artificial Analysis 지수는 확인되지 않았습니다.'},
    highlight:'65T 토큰을 학습해 공개 오픈웨이트 모델 중 최대 토큰 예산을 내세운 206B 초희소 MoE 베이스',
    note:'2027-01-01 Arcee AI 공식 발표·Hugging Face 저장소(02:23 UTC 생성) 공개. Arcee는 65T 토큰이 알려진 공개 오픈웨이트 언어 모델 학습 토큰 예산 중 가장 크다고 주장합니다(Trinity Large의 약 4배). 128× 전문가 희소도, 자사 SMEBU 부하 균형 기법, 합성 데이터로 코퍼스를 확장했습니다. 슬라이딩 윈도 128토큰 7층 + 전역 1층 구조이며 Prepacked EP4는 라우티드 전문가를 MXFP8로 담습니다. 내부용으로 먼저 학습하던 모델이며 post-trained Neo는 추후 공개 예정입니다.'});

  // ----- Microsoft TRELLIS.3 (research release, paper 2026-12-30) -----
  const trellisPage='https://microsoft.github.io/TRELLIS.3/';
  const trellisRepo='https://github.com/microsoft/TRELLIS.3';
  const trellisPaper='https://arxiv.org/abs/2612.49085';
  register({id:'trellis-3',name:'TRELLIS.3',provider:'Microsoft',family:'TRELLIS',region:'US',
    date:'2026-12-30',announcementDate:'2026-12-30',releaseDate:'2026-12-30',weightsDate:null,apiDate:null,previewDate:null,category:'3d',
    params:'3.88B sparse Transformer · VAE 없는 3D 플로 매칭(명시적 표면 변위장)',
    context:'참조 이미지 최대 8장 · 복셀 해상도 최대 2048³',
    modality:'이미지(최대 8장)·텍스트 → 3D 형상(전체 생성·국부 편집·정제·파츠 분해·외삽)',
    license:'MIT (추론 코드) · 사전학습 가중치는 승인 후 공개 예정',
    source:trellisPage,sources:[trellisPage,trellisPaper,trellisRepo],
    sourceLabel:'Microsoft · TRELLIS.3 프로젝트 페이지·논문·저장소',
    accessType:'research-only',access:'연구 공개 · 추론 코드 MIT · 사전학습 가중치 미공개(승인 대상)',
    apiPricing:{status:'no-public-rate',checkedAt,source:trellisPage,note:'공개 가중치와 API가 아직 없습니다. 저장소의 예시는 별도 체크포인트가 있어야 실행됩니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:trellisPage,aaStatus:'not-applicable',note:'논문은 이미지→3D 생성 품질에서 SOTA를 주장합니다. Artificial Analysis 일반 지능 평가 대상이 아닙니다.'},
    highlight:'에이전트가 작업을 이어 붙이도록 3D 생성을 하나의 조건부 형상 생성으로 통일한 Microsoft 모델',
    note:'arXiv:2612.49085(2026-12-30 18:43 UTC 제출), GitHub microsoft/TRELLIS.3(2026-12-30 최초 커밋)와 프로젝트 페이지 공개. 2027-01-02 확인 시 저장소는 형상 생성 추론 코드만 제공하며 "사전학습 가중치 공개는 승인 대상"이라고 밝혀 가중치는 아직 받을 수 없습니다. 전체 형상 생성·국부 편집·정제·파츠 분해·외삽을 "지정 영역 안의 형상 생성" 하나로 통일했고, 원본 영역 밖은 다시 인코딩하지 않고 유지합니다. 보조 모델로 Qwen3-VL-2B·DINOv3·RMBG-2.0을 쓰며 학습 코드는 미공개입니다.'});

  // ----- 2027-01-01에 시행된 요금 변경: 현재 요금 갱신 -----
  const geminiPricing='https://ai.google.dev/gemini-api/docs/pricing';
  const gflash=models.find(m=>m.id==='gemini-3-8-flash');
  if(gflash){Object.assign(gflash,{checkedAt,
    apiPricing:{status:'verified',currency:'USD',unit:'100만 토큰',tier:'표준 API (2027-01-01 인상 적용 후)',checkedAt,source:geminiPricing,
      rates:[{label:'입력',amount:1.5},{label:'출력',amount:7.5},{label:'캐시 입력',amount:0.15}],
      note:'2027-01-01부터 표준 요금이 두 배로 인상됐습니다(2026-12-31까지 입력 $0.75·출력 $3.75·캐시 입력 $0.075, 캐시 보관 $0.50/100만 토큰·시간). 캐시 보관은 $1.00/100만 토큰·시간이고 Batch·Flex는 절반, 검색 그라운딩은 별도입니다.'}});}
  const gtts=models.find(m=>m.id==='gemini-3-8-flash-tts');
  if(gtts){Object.assign(gtts,{checkedAt,
    apiPricing:{status:'verified',currency:'USD',unit:'100만 토큰',tier:'표준 API (2027-01-01 인상 적용 후)',checkedAt,source:geminiPricing,
      rates:[{label:'텍스트 입력',amount:1},{label:'음성 출력',amount:18}],
      note:'2027-01-01부터 인상됐습니다(2026-12-31까지 텍스트 입력 $0.50·음성 출력 $9.00). 음성 출력은 10초당 $0.0045, 음성 토큰은 초당 25개 기준이며 Batch·Flex는 절반입니다.'}});}
  const glite=models.find(m=>m.id==='gemini-3-8-flash-lite-tts');
  if(glite){Object.assign(glite,{checkedAt,
    apiPricing:{status:'verified',currency:'USD',unit:'100만 토큰',tier:'표준 API (2027-01-01 인상 적용 후)',checkedAt,source:geminiPricing,
      rates:[{label:'텍스트 입력',amount:1},{label:'음성 출력',amount:12}],
      note:'2027-01-01부터 인상됐습니다(2026-12-31까지 텍스트 입력 $0.50·음성 출력 $6.00). 음성 출력은 10초당 $0.003, 음성 토큰은 초당 25개 기준이며 Batch·Flex는 절반입니다.'}});}
  const ger=models.find(m=>m.id==='gemini-robotics-er-2');
  if(ger){Object.assign(ger,{checkedAt,
    apiPricing:{status:'verified',currency:'USD',unit:'100만 토큰',tier:'Gemini API 유료 Standard (gemini-robotics-er-2-preview)',checkedAt,source:geminiPricing,
      rates:[{label:'입력 (텍스트·이미지·영상·오디오)',amount:2},{label:'출력',amount:10},{label:'캐시 입력',amount:0.2}],
      note:'공식 가격표에 Robotics ER 2와 ER 2 Streaming이 함께 올라 있습니다. 2026-12-31까지 도입가(입력 $1·출력 $5·캐시 $0.10)였고 2027-01-01부터 이 요금이 적용됩니다. 배치·Flex는 절반이고 캐시 보관은 $1.00/100만 토큰·시간입니다. 스트리밍 엔드포인트(gemini-robotics-er-2-streaming-preview)도 같은 단가입니다.'}});}
  const fishPro=models.find(m=>m.id==='fish-transcribe-2-pro');
  if(fishPro){Object.assign(fishPro,{checkedAt,
    apiPricing:{status:'verified',currency:'USD',unit:'audio hour',checkedAt,source:'https://docs.fish.audio/developer-guide/models-pricing/models/transcribe-2',
      rates:[{label:'정가 (2027-01-01 00:00 PT 프로모션 종료)',amount:0.16}],
      note:'2026-12-31까지 프로모션 $0.06이었고 2027-01-01 00:00 PT부터 정가 $0.16이 적용됩니다. 초 단위 과금이며 diarization과 key terms가 포함됩니다. 은퇴한 transcribe-1 요청도 transcribe-2-pro로 청구됩니다.'}});}
  const fishStream=models.find(m=>m.id==='fish-transcribe-stream-2');
  if(fishStream){Object.assign(fishStream,{checkedAt,
    apiPricing:{status:'verified',currency:'USD',unit:'session hour',checkedAt,source:'https://docs.fish.audio/developer-guide/models-pricing/models/transcribe-2',
      rates:[{label:'정가 (2027-01-01 00:00 PT 프로모션 종료)',amount:0.26}],
      note:'2026-12-31까지 프로모션 $0.12였고 2027-01-01 00:00 PT부터 정가 $0.26이 적용됩니다. 세션은 연결 시간과 오디오 길이 중 긴 쪽을 초 단위로 올림해 과금합니다.'}});}

  // Record the Gemini Robotics ER 2 paid rates that took effect on 2027-01-01.
  if(!PRICE_CHANGES.some(c=>c.date==='2027-01-01'&&c.models&&c.models[0]==='gemini-robotics-er-2')){
    PRICE_CHANGES.push({date:'2027-01-01',models:['gemini-robotics-er-2'],title:'Gemini Robotics ER 2 도입가 종료',from:'입력 $1 · 출력 $5',to:'입력 $2 · 출력 $10',source:geminiPricing,checkedAt});
    PRICE_CHANGES.sort((a,b)=>a.date.localeCompare(b.date));
  }

  // ----- Official benchmark refresh: no new Artificial Analysis rows on 2027-01-01/02 -----
  // The latest AA snapshot stays aa-v511-20270101 (111 rows); applyBenchPack is called with no boards.
  applyBenchPack({checkedAt,metrics:[],entries:{},boards:[]},models,metrics,rows,snapshots);
}
