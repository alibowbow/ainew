// 30–31 December 2026. Weight uploads use the repository creation date (UTC); check date is 2026-12-31.
function applyWeekly20261231(models,metrics,rows,snapshots){
  const checkedAt='2026-12-31',scores=SCORES_20261231;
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

  const qwenImageBlog='https://qwen.ai/blog/qwen-image-3.5';
  const qwenImageDoc='https://help.aliyun.com/en/model-studio/qwen-image-3-5';
  register({id:'qwen-image-3-5',name:'Qwen-Image-3.5',provider:'Alibaba / Qwen',family:'Qwen Image',region:'China',
    date:'2026-12-30',releaseDate:'2026-12-30',apiDate:'2026-12-30',weightsDate:null,category:'image',
    params:'비공개',context:'최대 참조 이미지 10장 · 2K 출력 · RGBA',
    modality:'텍스트 · 이미지 · 마스크 → 이미지 · 투명 RGBA',license:'Alibaba Cloud·Qwen 서비스 약관',
    source:qwenImageBlog,sources:[qwenImageBlog,qwenImageDoc,'https://docs.qwencloud.com/changelog/models','https://www.qwencloud.com/models/qwen-image-3.5'],
    sourceLabel:'Qwen · Qwen-Image-3.5 공식 블로그',
    accessType:'api-only',access:'QwenCloud · Alibaba Cloud Model Studio API (싱가포르·글로벌 등)',
    apiModelId:'qwen-image-3.5',
    apiPricing:{status:'verified',currency:'CNY',unit:'이미지 1장',checkedAt,source:qwenImageDoc,
      rates:[{label:'입력 이미지',amount:0.05},{label:'1K 출력',amount:0.08},{label:'2K 출력',amount:0.16}],
      note:'공식 문서의 중국(베이징)·글로벌 요금입니다. 싱가포르 국제 배포는 입력 0.058334위안, 1K 0.087501위안, 2K 0.175002위안입니다. 입력·출력 이미지를 각각 과금합니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:qwenImageBlog,aaStatus:'unconfirmed',note:'발표 글에는 독립 벤치마크 수치가 없습니다. 100회 이상 반복 편집의 픽셀 일관성은 제공사 주장입니다.'},
    highlight:'100회 넘는 반복 편집의 픽셀 일관성과 RGBA 투명 출력을 앞세운 Qwen 이미지 생성·편집 모델',
    note:'2026-12-30 공식 블로그와 QwenCloud 변경 기록. 최대 참조 이미지 10장, 마스크·영역 선택·브러시 주석, 수십 개 언어 텍스트 렌더링, 웹 검색을 쓰는 에이전트 모드를 지원합니다. 가중치는 공개되지 않았습니다(확인 시점 Hugging Face·ModelScope에 3.5 저장소 없음).'});

  const asrDoc='https://help.aliyun.com/zh/model-studio/qwen-audio-4-asr';
  register({id:'qwen-audio-4-asr',name:'Qwen-Audio-4-ASR',provider:'Alibaba / Qwen',family:'Qwen Audio',region:'China',
    date:'2026-12-30',releaseDate:'2026-12-30',apiDate:'2026-12-30',weightsDate:null,category:'voice',
    params:'비공개',context:'비실시간 짧은 녹음(5분 이내) · 실시간 변형 qwen-audio-4-asr-streaming',
    modality:'음성 → 텍스트 · 화자 분리 · 타임스탬프',license:'Alibaba Cloud·Qwen 서비스 약관',
    source:asrDoc,sources:[asrDoc,'https://docs.modelstudio.console.alibabacloud.com/en/model-studio/qwen-audio-4-asr','https://help.aliyun.com/zh/model-studio/asr-model','https://help.aliyun.com/zh/model-studio/model-pricing'],
    sourceLabel:'Alibaba Cloud Model Studio · qwen-audio-4-asr 공식 문서',
    accessType:'api-only',access:'Alibaba Cloud Model Studio·Qwen AI Platform API (베이징·싱가포르·프랑크푸르트)',
    apiModelId:'qwen-audio-4-asr',
    apiPricing:{status:'verified',currency:'CNY',unit:'오디오 1초',checkedAt,source:'https://help.aliyun.com/zh/model-studio/model-pricing',
      rates:[{label:'베이징',amount:0.0002},{label:'국제(싱가포르)·프랑크푸르트',amount:0.000219}],
      note:'중국 베이징은 초당 0.0002위안(90일 36,000초 무료), 싱가포르 국제·프랑크푸르트는 초당 0.000219위안입니다. 달러 표시 가격표는 국제 초당 $0.00003, 베이징 $0.000028입니다. 출력은 과금하지 않습니다. 실시간 변형 qwen-audio-4-asr-streaming은 베이징 초당 0.00025위안, 국제 초당 $0.000035입니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:asrDoc,aaStatus:'unconfirmed',note:'공식 문서에 별도 독립 평가 수치가 없습니다.'},
    highlight:'153개 언어와 화자 분리·타임스탬프를 지원하는 Qwen 음성 인식 모델',
    note:'2026-12-30 Model Studio 모델 출시 기록. 짧은 오디오 비실시간 인식용이며 실시간용 qwen-audio-4-asr-streaming도 함께 등록됐습니다. 다국어·중국어 방언·혼용, 화자 분리, 핫워드·문맥·업계 용어 적응을 지원합니다.'});

  const xing=hf('XingChen-AGI/Xing4.1-Flash');
  const xingAa='https://artificialanalysis.ai/models/xing4-1-flash';
  register({id:'xing4-1-flash',name:'Xing4.1-Flash',provider:'China Telecom AI',family:'Xing',region:'China',
    date:'2026-12-30',category:'reasoning',
    params:'285B total · 17B active',context:'1,048,576 토큰(1M) · 지식 컷오프 2026-06-01',
    modality:'텍스트 → 텍스트 · 추론(on/off) · 도구',license:'Apache-2.0',
    source:xing,sources:[xing,xing+'/commits/main',xingAa,'https://artificialanalysis.ai/changelog'],
    sourceLabel:'China Telecom AI · Xing4.1-Flash 모델 카드',
    highlight:'8,192개 Ascend 910C에서 학습한 285B-A17B 에이전틱 코딩 공개 모델',
    note:'HF 저장소 2026-12-30 07:27 UTC 생성. MLA·DSA·IndexShare, 1M 문맥, thinking on/off. 원본은 MindSpore 형식이며 PyTorch safetensors를 변환 제공합니다. Artificial Analysis Intelligence Index 33(AA 직접 실행·공개 API 없음). 카드의 Terminal-Bench 4.1 50 등은 AA 인용(†)과 자체 수치가 섞여 있어 수치를 옮기지 않았습니다.',
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:xingAa,aaStatus:'confirmed',note:'Artificial Analysis Intelligence Index v5.1.1 33점(2026-12-30 공개). 공개 API가 없어 AA가 직접 실행했습니다.'}});

  const llada=hf('inclusionAI/LLaDA3.0-Air-Preview');
  const lladaPage='https://www.inclusion-ai.org/LLaDA3.0/';
  register({id:'llada3-0-air-preview',name:'LLaDA3.0-Air-Preview',provider:'Inclusion AI',family:'LLaDA',region:'China',
    date:'2026-12-30',category:'multimodal',
    params:'124B total · 5.5B active (Ling-3.2-Air 기반)',context:'262,144 토큰 · YaRN 1M(멀티모달 정확도 미검증)',
    modality:'텍스트 · 이미지 → 텍스트 · 도구',license:'MIT',
    source:llada,sources:[llada,llada+'/commits/main',lladaPage],
    highlight:'블록 확산으로 토큰을 병렬 초안하고 한 번에 검증하는 124B-A5.5B 자기추측 비전언어 모델',
    note:'HF 저장소 2026-12-30 08:16 UTC 생성. 약 233GiB·24개 safetensors 샤드, 4개 BF16 GPU와 SGLang asahi/llada3_moe 브랜치 필요. 카드의 AIME 2026 93.33·GPQA Diamond 86.11·Terminal-Bench 2.1 73.03·SWE-bench Pro 51.98 등은 자체 측정이며 속도 향상(일반 3.27×, VLM 2.58×, 에이전트 스텝 2.44×)도 제공사 측정입니다. 호스팅 API 없음.',
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:llada,aaStatus:'unconfirmed',note:'모델 카드의 19개 벤치마크는 제공사 측정이며 독립 평가·AA 지수는 미확인입니다.'}});

  const uni=hf('inclusionAI/Uni-Merge-Qwen3.5-9B-Embodied-9in1');
  register({id:'uni-merge-qwen3-5-9b-embodied-9in1',name:'Uni-Merge-Qwen3.5-9B-Embodied-9in1',provider:'Inclusion AI',family:'Uni-Merge',region:'China',
    date:'2026-12-30',category:'multimodal',
    params:'9B급 (Qwen3.5-9B 기반 · 전문가 9개 병합)',context:'공개 카드 참조 · 공식 GGUF Q8_0/Q4_K_M 제공',
    modality:'텍스트 · 이미지 → 텍스트 (공간·신체 인지)',license:'Apache-2.0',
    source:uni,sources:[uni,uni+'/commits/main','https://github.com/inclusionAI/Uni-merge'],
    highlight:'Qwen3.5-9B 기반 멀티모달·공간 인지 전문가 9개를 재훈련 없이 합친 9B 오픈 모델',
    note:'HF 저장소 2026-12-30 06:45 UTC 생성. CalibFlow 병합(λ_gen=1.0·with-vision). 카드의 18개 벤치마크 평균 65.90→71.92%는 자체 측정이며, 병합 대상 inclusionAI/ZoomGain-9B는 라이선스 태그가 없어 상위 라이선스 확인이 필요합니다.'});

  const xiaomiBlog='https://robotics.xiaomi.com/xiaomi-robotics-2.html';
  register({id:'xiaomi-robotics-2',name:'Xiaomi-Robotics-2',provider:'Xiaomi Robotics',family:'Xiaomi Robotics',region:'China',
    date:'2026-12-30',weightsDate:null,category:'robotics',
    params:'비공개',context:'자연어 지시 · 로봇 관측 → 조작 행동',
    modality:'로봇 관측 · 언어 지시 → 조작 행동',license:'연구 공개 · 가중치·API 미공개(오픈소스·API 예정)',
    source:xiaomiBlog,sources:[xiaomiBlog,'https://github.com/XiaomiRobotics/Xiaomi-Robotics-2'],
    sourceLabel:'Xiaomi Robotics · Xiaomi-Robotics-2 기술 블로그',
    accessType:'research-only',access:'기술 블로그 공개 · 가중치·API 미공개(오픈소스·API 제공 예정)',
    apiPricing:{status:'no-public-rate',checkedAt,source:xiaomiBlog,note:'가중치와 API가 아직 공개되지 않았습니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:xiaomiBlog,aaStatus:'not-applicable',note:'개방 환경 48개 과제 평균 진행률 78.1%·성공률 54.2%(96회)는 제공사 실제 로봇 측정입니다. AA 독립 평가 대상이 아닙니다.'},
    highlight:'미세 조정 없이 200개 넘는 개방 환경 과제를 수행하는 샤오미의 범용 로봇 기반 모델',
    note:'2026-12-30 기술 블로그 공개. 공장 라인에서 두 대가 20시간 연속 상자 접기(3,294개), 가정에서 LLM 에이전트와 25분 넘게 빨래 적재·정리를 수행했다고 합니다. 6개 과제 미세 조정에서 Xiaomi-Robotics-1·π0.5와 비교했습니다. 가중치 오픈소스와 API 서비스는 추후 제공 예정입니다.'});

  // ----- Existing entry changed after the 2026-12-30 pack -----
  const tts=models.find(m=>m.id==='qwen-audio-4-tts');
  if(tts)Object.assign(tts,{checkedAt,
    sources:[...new Set([...(tts.sources||[]),'https://help.aliyun.com/zh/model-studio/qwen-audio-4-tts','https://platform.qianwenai.com/docs/models/qwen-audio-4-tts','https://help.aliyun.com/zh/model-studio/model-pricing'])],
    access:'Qwen AI Platform·Alibaba Cloud Model Studio API (베이징·싱가포르)',
    apiPricing:{status:'verified',currency:'CNY',unit:'입력 텍스트 1만 자',checkedAt,source:'https://help.aliyun.com/zh/model-studio/model-pricing',
      rates:[{label:'베이징',amount:1.4},{label:'국제(싱가포르)',amount:1.458348}],
      note:'출력은 과금하지 않습니다. 베이징은 90일 1만 자 무료, 싱가포르 국제는 $0.2/1만 자로도 표시됩니다. 한자·일본어 한자·한국어 한자는 2자, 그 밖의 문자는 1자로 셉니다.'},
    note:'2026-12-30 공개. 이제 Alibaba Cloud Model Studio 공식 문서와 가격표에 qwen-audio-4-tts가 등록됐습니다(입력 1.4위안/1만 자). Artificial Analysis Provider Voice·Controlled Voice 두 보드 1위(Elo 1370·1274)는 유지됩니다. 음색과 말투를 분리해 조합하고, 음색 복제·길이·강세·FineTag 제어를 지원합니다.'});
  if(tts&&tts.benchmarkReview)tts.benchmarkReview.checkedAt=checkedAt;

  // ----- Official benchmark refresh -----
  const board='https://artificialanalysis.ai/leaderboards/models';
  const boards=[],metricsNew=[];
  const aaPrev=rows.filter(r=>r.benchmark==='aaIntelligenceV511'&&r.cohort==='aa-v511-20261230')
    .map(r=>[r.modelId,r.modelVariant,r.officialRank,r.score,r.uncertainty,null,r.scoreText]);
  const aaRows=[...aaPrev,...scores.aaExtra];
  boards.push({key:'aaIntelligenceV511',cohort:'aa-v511-20261231',label:'AA Intelligence Index v5.1.1 · AA · 2026-12-31 확인',
    version:'Artificial Analysis Intelligence Index v5.1.1',source:board,sourceLabel:'Artificial Analysis',
    harness:'AA 자체 9개 평가 · 공식 지수 원값',tools:'세부 평가별 상이',reasoningBudget:'모델별 설정 참조 · 토큰 예산 미공개',
    unit:'점',rankMode:'reference',comparisonNote:'2026-12-30 확인 106행에 12-30 새로 공개된 Xing4.1-flash(33)를 더한 12-31 확인 스냅샷입니다. AA 변경 기록의 12-30 신규 평가는 Xing4.1-flash 한 건이며 개별 실행일은 미공개입니다.',
    rows:aaRows});

  applyBenchPack({checkedAt,metrics:metricsNew,entries:{},boards},models,metrics,rows,snapshots);

  // Current shortcuts and the AA overview snapshot.
  const active=globalThis.CURRENT_BENCHMARKS_ACTIVE;
  function remember(o){const i=active.findIndex(b=>b.key===o.key);if(i>=0)active[i]=o;else active.push(o);}
  remember({key:'aaIntelligenceV511',cohort:'aa-v511-20261231',title:'AA Intelligence Index v5.1.1 · AA',date:checkedAt,checkedOnly:true,source:board,unit:'점'});
  const seen=new Set(),sample=aaPrev.filter(([id])=>!seen.has(id)&&seen.add(id)).slice(0,20);
  const nameOf=id=>{const m=models.find(m=>m.id===id)||BENCH_ENTRIES.find(m=>m.id===id);return m?m.name:id};
  Object.assign(AA_CURRENT,{version:'v5.1.1',checkedAt,leaderboard:board,article:AA_RELEASE_20261219.article,
    models:sample.map(([id,v,rank,s])=>[id,nameOf(id),v,Math.round(s)]),newIds:['xing4-1-flash']});
}
