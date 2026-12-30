// 25–30 December 2026. Weight uploads use the repository commit date (UTC); check date is 2026-12-30.
function applyWeekly20261230(models,metrics,rows,snapshots){
  const checkedAt='2026-12-30',scores=SCORES_20261230;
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

  const minico=hf('Mincofficial/Minico-M1.1');
  register({id:'minico-m1-1',name:'Minico M1.1',provider:'Minico',family:'Minico M1',
    date:'2026-12-25',releaseDate:'2026-12-25',weightsDate:'2026-12-25',category:'llm',
    params:'354M',context:'공개 카드 참조',modality:'텍스트 → 텍스트 · 도구',license:'LFM Open License 1.0 (커스텀)',
    source:minico,sources:[minico,minico+'/commits/main','https://minico.mincoffical.codes/try/'],
    highlight:'350M급으로 생각 켜기·끄기를 한 스위치로 고른 경량 공개 모델',
    note:'Hugging Face 저장소 2026-12-25 생성. LFM2.5-350M 기반. 카드의 GSM8K 45.0 등은 자체 측정입니다.'});

  const sherry=hf('valendra/sherryomni-1.0');
  register({id:'sherryomni-1-0',name:'SherryOmni 1.0',provider:'Valendra',family:'SherryOmni',region:'Europe',
    date:'2026-12-25',releaseDate:'2026-12-25',weightsDate:'2026-12-25',category:'voice',
    params:'Qwen4-35B-A3B 기반 · 약 61.4B 체크포인트',context:'32K 토큰',
    modality:'음성 · 텍스트 → 음성 · 텍스트 · 도구',license:'MIT + Apache-2.0 (혼합)',
    source:sherry,sources:[sherry,sherry+'/commits/main','https://valendra.tech'],
    accessType:'open-source-license',highlight:'스페인어·영어 등 다국어 음성 비서용 오픈 스피치 투 스피치 모델',
    note:'저장소는 2026-12-22 생성, 2026-12-25 공개. BF16·FP8·NVFP4 형식. 별도 검증된 호스팅 API는 확인되지 않았습니다.'});

  const eta=hf('OpenMOSS-Team/ETA-RL-27B');
  register({id:'eta-rl-27b',name:'ETA-RL-27B',provider:'OpenMOSS',family:'ETA-RL',region:'China',
    date:'2026-12-26',weightsDate:'2026-12-26',category:'robotics',
    params:'27B',context:'262,144 토큰',modality:'다중 시점 RGB/RGB-D · 로봇 상태 → 조작 행동',license:'Apache-2.0',
    source:eta,sources:[eta,eta+'/commits/main'],
    apiPricing:{status:'no-public-rate',checkedAt,source:eta,note:'공개 가중치 로봇 에이전트로 확인된 유료 API가 없습니다.'},
    highlight:'시뮬레이션 RLVR로 훈련한 27B 로봇 조작 에이전트',
    note:'Qwen3.8-27B 기반 BF16 체크포인트. Full-Bench 79.27%·VLABench 76.0%는 카드의 시뮬레이션 자체 측정이며 실제 로봇 성능을 보장하지 않습니다.'});

  const soulBlog='https://www.tensorplay.cn/blog/posts/soulplay-27b-release/';
  const soul=hf('AATensorPlay/SoulPlay-27B');
  register({id:'soulplay-27b',name:'SoulPlay-27B',provider:'TensorPlay',family:'SoulPlay',region:'China',
    date:'2026-12-26',releaseDate:'2026-12-26',weightsDate:'2026-12-26',category:'multimodal',
    params:'약 27.8B',context:'공개 카드 참조',modality:'텍스트 · 이미지 → 텍스트',license:'Apache-2.0',
    source:soul,sources:[soul,soul+'/commits/main',soulBlog],
    sourceLabel:'TensorPlay · SoulPlay-27B 공식 발표',
    highlight:'일상 대화와 감정 표현에 맞춘 27B 중영 이중언어 공개 모델',
    note:'Qwen3.8-27B 기반. 공식 블로그 2026-12-26. EQ-Bench 76.80은 모델 카드의 자체 측정입니다.'});

  const pingo=hf('semfence/pingo-en-edge');
  register({id:'pingo-en-edge',name:'Pingo English edge',provider:'SemFence',family:'Pingo',
    date:'2026-12-27',weightsDate:'2026-12-27',category:'voice',
    params:'203,014 · reader 121,025(4-bit) + vocoder 81,989(8-bit)',context:'약 150KiB 가중치',
    modality:'영어 텍스트 → 24kHz 모노 음성',license:'CC BY-NC 4.0 (가중치) · PolyForm Noncommercial 1.0.0 (코드)',
    source:pingo,sources:[pingo,pingo+'/commits/main'],accessType:'research-only',
    access:'가중치 공개 · 비상업 무료 (상업 이용은 SemFence 서면 허가)',
    apiPricing:{status:'no-public-rate',checkedAt,source:pingo,note:'비상업 공개 모델이며 확인된 유료 API가 없습니다.'},
    highlight:'203,014개 파라미터와 150KiB 가중치로 ESP32에서도 실시간 합성하는 영어 TTS',
    note:'2026-12-27 Hugging Face 저장소 공개. 라이선스상 상업 이용은 별도 허가가 필요합니다.'});

  const uni=hf('inclusionAI/Uni-Merge-Qwen4-35B-A3B-General-10in1');
  register({id:'uni-merge-qwen4-35b-a3b-general-10in1',name:'Uni-Merge Qwen4-35B-A3B General 10in1',provider:'inclusionAI',family:'Uni-Merge',region:'China',
    date:'2026-12-27',weightsDate:'2026-12-27',category:'multimodal',
    params:'56.8B 체크포인트 (Qwen4-35B-A3B 기반)',context:'공개 카드 참조',modality:'텍스트 · 이미지 → 텍스트 · 도구',license:'Apache-2.0',
    source:uni,sources:[uni,uni+'/commits/main','https://www.inclusion-ai.org/Uni-merge/','https://github.com/inclusionAI/Uni-merge'],
    highlight:'Qwen4-35B-A3B 전문가 10개를 재훈련 없이 합친 멀티모달 MoE',
    note:'2026-12-27 생성. CalibFlow 기반 병합으로 BF16과 공식 GGUF를 제공합니다. 벤치마크는 제공사 자체 측정입니다.'});

  const mobius=hf('vllm-sr/mobius-1-flash');
  register({id:'mobius-1-flash',name:'MOBIUS-1 Flash',provider:'vLLM Semantic Router',family:'MOBIUS',
    date:'2026-12-28',weightsDate:'2026-12-28',category:'decision',
    params:'7.94B 본체 · 약 8.9B(비전·익스텐션 포함)',context:'공개 카드 참조',
    modality:'텍스트 · 이미지 · 영상 · PDF → 구조화 판정 · 확률',license:'Apache-2.0',
    source:mobius,sources:[mobius,mobius+'/commits/main','https://github.com/vllm-project/semantic-router/blob/main/recipes/decision-models/vllm-sr/mobius-1-flash.yaml','https://vllm-sr.ai/docs/model-runtime/supported-models/mobius/mobius-1-flash'],
    highlight:'중간 12층을 두 번 돌려 44층 깊이로 판정하는 9B급 루프 트랜스포머',
    note:'2026-12-28 Hugging Face 공개. 9가지 판정 유형과 신뢰도를 반환하며 문장 생성은 하지 않습니다. Decision Bench 93.1%는 카드 자체 측정입니다.'});

  const dtocr=hf('inclusionAI/DT-OCR-1.0');
  register({id:'dt-ocr-1-0',name:'DT-OCR-1.0',provider:'Ant Digital Technologies',family:'DT-OCR',region:'China',
    date:'2026-12-28',weightsDate:'2026-12-28',category:'multimodal',
    params:'0.8B (852,985,920)',context:'문서 이미지 · 다중 페이지 PDF',
    modality:'문서 이미지 → 텍스트 · Markdown · LaTeX · 구조화 JSON',license:'Apache-2.0',
    source:dtocr,sources:[dtocr,dtocr+'/commits/main'],
    highlight:'표·수식·본문을 한 번에 읽는 0.8B 경량 문서 OCR 모델',
    note:'Qwen3.5 기반. OmniDocBench v1.6 97.83과 Real5-OmniDocBench 94.07은 모델 카드 자체 평가입니다.'});

  const magi25Blog='https://higgsfield.ai/blog/magi-2-5-on-higgsfield';
  const magi25='https://higgsfield.ai/magi/2-5';
  register({id:'magi-2-5',name:'MAGI-2.5',provider:'Sand.ai',family:'MAGI',region:'China',
    date:'2026-12-28',releaseDate:'2026-12-28',weightsDate:null,apiDate:null,category:'video',
    params:'비공개',context:'4–30초 · 1080p · 최대 참조 70개(이미지 50 · 영상 10 · 오디오 10)',
    modality:'텍스트 · 이미지 · 영상 · 오디오 참조 → 영상 · 네이티브 오디오',
    license:'Higgsfield·Sand.ai 서비스 약관',source:magi25,sources:[magi25Blog,magi25],
    sourceLabel:'Higgsfield · MAGI-2.5 공식 발표',
    accessType:'api-only',access:'Higgsfield 전용 호스팅 · API · 1080p · 편집·확장',
    apiPricing:{status:'verified',tier:'Higgsfield 크레딧 요금',unit:'영상 1회',currency:'CREDITS',checkedAt,source:magi25Blog,
      rates:[{label:'5초 · 16:9 · Audio on',amount:80},{label:'30초 · 16:9 · Audio on',amount:480}],
      note:'공식 블로그 기준 5초 80크레딧, 30초 480크레딧. Plus $59/1,200크레딧 환산 시 약 $3.93·$23.60이며 해상도·비율·오디오 옵션에 따라 달라집니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:magi25Blog,aaStatus:'unconfirmed',note:'AA 독립 평가 확인 안 됨. Higgsfield Video Arena 4위는 MAGI-2 기준 발표라 2.5에 옮기지 않았습니다.'},
    highlight:'참조 70개와 영상 편집·확장을 지원하는 Higgsfield 전용 MAGI-2.5',
    note:'Sand.ai MAGI-2 계열 후속. 2026-12-28 Higgsfield 단독 공개. 공개 가중치는 확인되지 않았으며 MAGI-2의 482B 사양을 이 모델에 적용하지 않습니다.'});

  const duo=hf('inclusionAI/Duo-1.2-distill');
  register({id:'duo-1-2-distill',name:'Duo-1.2-Distill',provider:'inclusionAI',family:'Duo',region:'China',
    date:'2026-12-27',weightsDate:'2026-12-27',category:'world',
    params:'4-step distilled Realization DCP overlay',context:'Duo-1.2-causal-base 의존',
    modality:'오디오 · 비디오 → 실시간 양방향 월드 상호작용',
    license:'MiniMax H3 Community License (한국·미국·EU·영국 적용 제외)',
    source:duo,sources:[duo,duo+'/commits/main'],accessType:'custom-license',
    access:'공개 가중치(DCP 오버레이) · 한국 적용 제외',
    apiPricing:{status:'no-public-rate',checkedAt,source:duo,note:'연구·비상업 공개 오버레이로 확인된 유료 API가 없습니다.'},
    highlight:'Duo 1.2의 4스텝 증류 Realization 오버레이 — 전이중 오디오비주얼 월드 모델',
    note:'2026-12-27 업로드. Duo-1.2-causal-base 위에 얹는 오버레이이며 단독 모델이 아닙니다. 라이선스는 한국을 적용 지역에서 제외하므로 한국 이용에는 적합하지 않습니다.'});

  const minicpm=hf('openbmb/MiniCPM-o-5_5');
  register({id:'minicpm-o-5-5',name:'MiniCPM-o 5.5',provider:'OpenBMB',family:'MiniCPM',region:'China',
    date:'2026-12-23',releaseDate:'2026-12-23',apiDate:'2026-12-23',weightsDate:'2026-12-29',category:'multimodal',
    params:'35B · 활성 3B (35.94B 체크포인트)',context:'공개 카드 참조',
    modality:'실시간 영상 · 음성 ↔ 음성 · 텍스트 · 도구',license:'Apache-2.0',
    source:minicpm,sources:[minicpm,minicpm+'/commits/main','https://openbmb.cn/en/model/minicpm-o-5-5','https://github.com/OpenBMB/MiniCPM-o/'],
    highlight:'실시간 영상·음성·도구 호출을 한 타임라인에서 처리하는 35B-A3B 전이중 옴니 에이전트',
    note:'API는 2026-12-23, 가중치와 배포 가이드는 2026-12-29 공개. BF16·GGUF·GPTQ·AWQ·INT4 제공. 모델 카드의 Omni-StreamingEval 76.6·FDB v1.5 86.4·FDB v3 60.0은 제공사 측정입니다.'});

  const lladaBlog='https://www.inclusion-ai.org/LLaDA-Research/blog/llada3-live/';
  const llada=hf('inclusionAI/LLaDA3.0-Live');
  register({id:'llada3-0-live',name:'LLaDA3.0-Live',provider:'Inclusion AI',family:'LLaDA',region:'China',
    date:'2026-12-28',releaseDate:'2026-12-28',weightsDate:'2026-12-28',category:'voice',
    params:'Thinker 7.9B · 활성 1.3B MoE + Talker',context:'400ms 오디오 청크 · 80ms 프레임 · 24kHz 출력',
    modality:'중국어·영어 음성 ↔ 음성 · 도구 위임',
    license:'Apache-2.0 (저장소 태그·추론 코드) · 가중치 라이선스 원문 확인 필요',
    source:llada,sources:[lladaBlog,llada,llada+'/commits/main','https://github.com/inclusionAI/LLaDA3.0-Live'],
    sourceLabel:'Inclusion AI · LLaDA3.0-Live 공식 블로그',
    accessType:'open-weights',access:'Open weights · Hugging Face · ModelScope',
    highlight:'말하는 동안 듣고 끊어 말하면 방향을 바꾸는 전이중 중국어·영어 음성 모델',
    note:'공식 블로그와 저장소 2026-12-28. Thinker·Talker 두 모델 구성. 대화 역동성 94.3과 FDB v3 53.0%는 자체·기관 평가이며, HF 태그는 Apache-2.0이나 모델 카드 말미에는 추론 소스 코드 라이선스만 명시돼 있습니다.'});

  const seedBlog='https://seed.bytedance.com/en/blog/world-model-seedworld-launch';
  const seedPage='https://seed.bytedance.com/en/seedworld';
  register({id:'seedworld-1-0-preview',name:'SeedWorld 1.0 Preview',provider:'ByteDance Seed',family:'SeedWorld',region:'China',
    date:'2026-12-29',previewDate:'2026-12-29',releaseDate:null,apiDate:null,weightsDate:null,category:'world',
    params:'비공개',context:'텍스트 · 이미지 · 영상 · 스케치 · 3D 레이아웃 → 프로그래머블 월드',
    modality:'텍스트 · 이미지 · 영상 · 3D 레이아웃 → 영상 · 오디오 · 월드 상태',license:'ByteDance 서비스 약관',
    source:seedBlog,sources:[seedBlog,seedPage],sourceLabel:'ByteDance Seed · SeedWorld 공식 발표',
    accessType:'custom-license',access:'초대 기업 파트너 제한 프리뷰 · 대기자 명단',
    apiPricing:{status:'no-public-rate',checkedAt,source:seedBlog,note:'제한 프리뷰로 공개 API·가격이 확인되지 않았습니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:seedBlog,aaStatus:'not-applicable',note:'발표 글은 5개 공개 벤치마크에서 최고 성능을 주장하지만 수치가 차트 이미지에만 있어 옮기지 않았습니다. 데이터 기준일은 2026-12-15입니다.'},
    highlight:'공간·카메라·사건을 프로그래밍해 조작하는 ByteDance Seed의 월드 모델',
    note:'2026-12-29 공식 발표. SeedWorld 1.0 Preview는 초대 기업 파트너에게 우선 제공하며 공개 API·가중치·가격은 확인되지 않았습니다.'});

  const qwenLive='https://platform.qianwenai.com/docs/developer-guides/speech/qwen-audio-live';
  register({id:'qwen-audio-4-live',name:'Qwen-Audio-4-Live',provider:'Alibaba / Qwen',family:'Qwen Audio',region:'China',
    date:'2026-12-30',releaseDate:'2026-12-30',apiDate:'2026-12-30',weightsDate:null,category:'voice',
    params:'비공개',context:'16kHz 16-bit 모노 PCM 입력 · 24kHz 모노 출력 · 세션 길이 제한 없음',
    modality:'실시간 음성 ↔ 음성 · 텍스트 · 도구 · 백엔드 모델 위임',license:'Alibaba Cloud·Qwen AI Platform 서비스 약관',
    source:qwenLive,sources:[qwenLive,'https://www.alibabacloud.com/help/en/model-studio/qwen-audio-live'],
    sourceLabel:'Qwen AI Platform · Qwen-Audio-Live 공식 문서',
    accessType:'api-only',access:'Qwen AI Platform·Alibaba Cloud Model Studio API (중국)',
    apiModelId:'qwen-audio-4.0-realtime-preview',
    apiPricing:{status:'unverified',checkedAt,source:qwenLive,note:'공식 문서에서 고정 단가를 확인하지 못했습니다. 언론 보도에는 분당 최저 0.18위안으로 소개됐습니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:qwenLive,aaStatus:'unconfirmed',note:'FDB 6개 지표 중 5개 1위는 발표·보도 주장이며 독립 원문 수치를 확인하지 못했습니다.'},
    highlight:'전이중으로 듣고 말하며 도구와 백엔드 모델에 작업을 위임하는 Qwen 실시간 음성 모델',
    note:'공식 문서의 세션 모델 ID는 qwen-audio-4.0-realtime-preview이며 연결 서비스는 model=qwen-audio-3.1-live, turn_detection=duplex입니다. 공식 문서 2026-12-28 갱신.'});

  const aaTts='https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice';
  register({id:'qwen-audio-4-tts',name:'Qwen-Audio-4-TTS',provider:'Alibaba / Qwen',family:'Qwen Audio',region:'China',
    date:'2026-12-30',releaseDate:'2026-12-30',apiDate:'2026-12-30',weightsDate:null,category:'voice',
    params:'비공개',context:'다국어 텍스트 → 음성 · 음색 복제',
    modality:'텍스트 → 음성 · 음색 복제',license:'Alibaba Cloud·Qwen AI Platform 서비스 약관',
    source:aaTts,sources:[aaTts,'https://artificialanalysis.ai/text-to-speech/leaderboard/controlled-voice','https://help.aliyun.com/zh/model-studio/model-pricing'],
    sourceStatus:'independent',sourceLabel:'Artificial Analysis · TTS 리더보드 · Alibaba 모델',
    accessType:'api-only',access:'Qwen AI Platform API (중국·미국 미제공)',
    apiPricing:{status:'unverified',checkedAt,source:'https://help.aliyun.com/zh/model-studio/model-pricing',note:'공식 가격표에서 Qwen-Audio-4-TTS 단가를 확인하지 못했습니다. Artificial Analysis는 미국 API 미제공으로 표시합니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:aaTts,aaStatus:'confirmed',note:'2026-12-30 AA Provider Voice·Controlled Voice 두 보드 모두 1위(Elo 1370·1274).'},
    highlight:'AA 음성 합성·음색 복제 두 보드를 모두 1위로 올린 알리바바의 새 TTS',
    note:'2026-12-30 공개. 개발사 공식 모델 문서는 확인 시점에 아직 Qwen-Audio-4-TTS 항목을 담고 있지 않았고, Artificial Analysis가 Alibaba 모델로 평가·공개했습니다.'});

  const inno=hf('sii-research/InnoSpark3.3-27B-1230');
  register({id:'innospark3-3-27b-1230',name:'InnoSpark3.3-27B-1230',provider:'SII Research',family:'InnoSpark',region:'China',
    date:'2026-12-29',weightsDate:'2026-12-29',category:'multimodal',
    params:'27B',context:'공개 카드 참조',modality:'텍스트 · 이미지 → 텍스트 · SVG',license:'Apache-2.0',
    source:inno,sources:[inno,inno+'/commits/main'],
    highlight:'교육 문제 해설과 SVG 생성을 겨냥한 27B 공개 모델',
    note:'Qwen3.8-27B 기반. 카드의 EduBench 9.31·SVG composite 82.93·AIME-2026 95.83은 자체 측정입니다.'});

  const hypa='https://hy.tencent.ai/research/hypa?langVersion=en';
  register({id:'hy4-hypa',name:'Hy4-Hypa',provider:'Tencent Hunyuan',family:'Hy4',region:'China',
    date:'2026-12-27',weightsDate:null,releaseDate:null,apiDate:null,category:'robotics',
    params:'Hy4 Base 기반 · 물리 에이전트 후학습',context:'코드 에이전트 하네스 · 로봇 도구 5개',
    modality:'로봇 관측 · 작업 지시 → 제어 행동',license:'연구 공개 · 가중치 배포 조건 미확인',
    source:hypa,sources:[hypa],sourceLabel:'Tencent Hunyuan · Hypa 연구 페이지',
    accessType:'research-only',access:'연구 공개 · Hypa 프레임워크 (가중치 배포 미확인)',
    apiPricing:{status:'no-public-rate',checkedAt,source:hypa,note:'연구 공개 모델로 확인된 유료 API가 없습니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:hypa,aaStatus:'not-applicable',note:'RoboDojo+RoboTwin 2.0 평균 64.7%, RoboCasa365 46%는 시뮬레이션 자체 측정입니다.'},
    highlight:'코드 에이전트 하네스를 그대로 로봇 제어에 쓰는 Hy4-Hypa',
    note:'2026-12-27 연구 페이지 공개. 프레임워크 코드 공개를 표방하지만 확인 시점에 가중치 다운로드와 별도 라이선스는 확인되지 않았습니다. 성공률·토큰·비용 수치는 시뮬레이션 자체 측정입니다.'});

  // ----- Existing entries that changed after the 2026-12-28 pack -----
  const magi2=models.find(m=>m.id==='magi-2');
  if(magi2)Object.assign(magi2,{checkedAt,weightsDate:'2026-12-28',accessType:'open-weights',region:'China',
    regionTags:['China','China open weights'],license:'MAGI Model Community License Agreement v1.0 (커스텀)',
    access:'Open weights · Sand.ai · 8×약 240GB GPU',params:'482B total · 약 27B active',
    sources:[...new Set([...(magi2.sources||[]),hf('sand-ai/MAGI-2'),hf('sand-ai/MAGI-2')+'/commits/main',hf('sand-ai/MAGI-2-TurboVAED')])],
    apiPricing:{status:'provider-dependent',checkedAt,source:hf('sand-ai/MAGI-2'),note:'공개 가중치의 호스팅 비용은 공급자별로 다릅니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:hf('sand-ai/MAGI-2'),aaStatus:'unconfirmed',note:'가중치 저장소의 공개 수치와 조건이 확인된 평가만 별도 수록합니다.'},
    note:'2026-12-28 Hugging Face에 MAGI-2와 TurboVAED 가중치 공개. 비상업 무료, 상업 이용·기업 내부 평가·타 모델 학습은 별도 허가나 제한이 있습니다. 8×약 240GB GPU가 필요합니다.'});

  const kimi=models.find(m=>m.id==='kimi-k3-2-flash');
  if(kimi)Object.assign(kimi,{checkedAt,apiDate:'2026-12-28',
    access:'Kimi API(2026-12-28 개방) · Kimi.ai · Kimi 앱 · Kimi Work · Kimi Code · 가중치 미공개',
    sources:[...new Set([...(kimi.sources||[]),'https://platform.kimi.ai/docs/guide/kimi-k3-2-flash-quickstart','https://platform.kimi.ai/docs/pricing/chat'])],
    apiPricing:{status:'verified',tier:'Kimi API 정가 (2026-12-28 개방)',unit:'100만 토큰',currency:'USD',checkedAt,
      source:'https://platform.kimi.ai/docs/pricing/chat',
      rates:[{label:'입력',amount:0.3},{label:'출력',amount:1.2},{label:'캐시 적중',amount:0.006},{label:'5분 캐시 쓰기',amount:0.3}],
      note:'kimi-k3.2-flash · api.moonshot.ai/v1 · 문맥 1,048,576 토큰. 1시간 캐시 쓰기는 100만 토큰당 $0.60입니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:'https://artificialanalysis.ai/articles/kimi-k3-2-flash',aaStatus:'confirmed',note:'Artificial Analysis 독립 평가만 등록했습니다. Moonshot 블로그의 자체 평가 그림은 수치를 글로 확인할 수 없어 옮기지 않았습니다.'},
    note:'제품에는 2026-12-22부터 적용, API는 2026-12-28 16:03Z 공개됐습니다. 가중치는 아직 공개되지 않았고 매개변수 수는 비공개입니다.'});

  const subq=models.find(m=>m.id==='subq-savant-1-5');
  if(subq)Object.assign(subq,{checkedAt,note:'출시일은 Artificial Analysis와 OpenRouter 등재일 기준입니다. 2026-12-30 확인 시 프로모션 50% 할인이 2027-01-03 17:00 PST까지 연장됐습니다.'});
  if(subq&&subq.apiPricing)Object.assign(subq.apiPricing,{checkedAt,note:'2026-12-30 확인 시 50% 할인은 2027-01-03 17:00 PST까지 연장됐습니다. 입력 $0.05, 출력 $0.25, 캐시 입력 $0.005이며 입력이 길어져도 단가는 같습니다. 할인 전 정가는 입력 $0.10, 출력 $0.50, 캐시 입력 $0.01입니다.'});
  const subqChange=PRICE_CHANGES.find(c=>c.models&&c.models[0]==='subq-savant-1-5'&&c.date==='2026-12-28');
  if(subqChange){Object.assign(subqChange,{date:'2026-12-30',title:'SubQ Savant 1.5 50% 할인 1월 3일까지 연장',from:'입력 $0.05 · 출력 $0.25',to:'입력 $0.10 · 출력 $0.50',checkedAt,note:'12월 27일 종료 예정에서 2027년 1월 3일 17:00 PST로 연장'});PRICE_CHANGES.sort((a,b)=>a.date.localeCompare(b.date));}

  const tiny=models.find(m=>m.id==='telegram-tinyasr');
  if(tiny)Object.assign(tiny,{checkedAt,license:'Apache-2.0',access:'공개 가중치 · Apache-2.0',
    sources:[...new Set([...(tiny.sources||[]),'https://huggingface.co/TelegramMessenger/TinyASR/commits/main'])],
    note:String(tiny.note||'').includes('2026-12-29 Hugging Face 커밋')?tiny.note:(tiny.note||'')+' 2026-12-29 Hugging Face 커밋에서 라이선스가 GPL-3.0에서 Apache-2.0으로 변경됐습니다.'});
  if(tiny){tiny.apiPricing.checkedAt=checkedAt;tiny.benchmarkReview.checkedAt=checkedAt;}

  // ----- Official benchmark refresh -----
  const board='https://artificialanalysis.ai/leaderboards/models';
  const boards=[],metricsNew=[];
  const aaOld=rows.filter(r=>r.benchmark==='aaIntelligenceV511'&&r.cohort==='aa-v511-20261228')
    .map(r=>[r.modelId,r.modelVariant,r.officialRank,r.score,r.uncertainty,null,r.scoreText]);
  const aaRows=[...aaOld,...scores.aaExtra.map(([id,v,s])=>[id,v,null,s,null,null,s.toFixed(2)])];
  boards.push({key:'aaIntelligenceV511',cohort:'aa-v511-20261230',label:'AA Intelligence Index v5.1.1 · AA · 2026-12-30 확인',
    version:'Artificial Analysis Intelligence Index v5.1.1',source:board,sourceLabel:'Artificial Analysis',
    harness:'AA 자체 9개 평가 · 공식 지수 원값',tools:'세부 평가별 상이',reasoningBudget:'모델별 설정 참조 · 토큰 예산 미공개',
    unit:'점',rankMode:'reference',comparisonNote:'v5.1.1 공개 설정별 수치입니다. 2026-12-28 공개된 Kimi K3.2 Flash Low/Medium/High/Xhigh와 DeepSeek-V4.1-Flash-1214 Non-reasoning/Low를 보완했습니다. 개별 실행일은 미공개입니다.',
    rows:aaRows});

  boards.push({key:'aaTtsArena',cohort:'aa-aattsprovidervoice-20261230',label:'AA TTS Provider Voice Arena · 상위 20 · 2026-12-30 확인',
    version:'AA Text to Speech · Provider Voice Arena',source:aaTts,sourceLabel:'Artificial Analysis',
    harness:'제공사 자체 음성 8개 · 블라인드 쌍대 선호 투표',tools:'해당 없음',reasoningBudget:'해당 없음',
    unit:' Elo',rankMode:'official',comparisonNote:'상위 20개 발췌 · 2026-12-30 페이지 표시 Elo(정수 반올림) · Qwen-Audio-4-TTS는 미국 API 미제공으로 표시.',
    rows:scores.aaTtsProvider.map(([id,r,s])=>[id,'',r,s,null,null,String(s)])});
  boards.push({key:'aaTtsCloneArena',cohort:'aa-aattscontrolledvoice-20261230',label:'AA TTS Controlled Voice Arena · 상위 20 · 2026-12-30 확인',
    version:'AA Text to Speech · Controlled Voice Arena',source:'https://artificialanalysis.ai/text-to-speech/leaderboard/controlled-voice',
    sourceLabel:'Artificial Analysis',harness:'동일 복제 음성 8개 (US 4 · UK 4)',tools:'해당 없음',reasoningBudget:'해당 없음',
    unit:' Elo',rankMode:'official',comparisonNote:'상위 20개 발췌 · 2026-12-30 페이지 표시 Elo(정수 반올림) · Qwen-Audio-4-TTS 1위, Seed TTS 3.0은 미국 API 미제공으로 표시.',
    rows:scores.aaTtsControlled.map(([id,r,s])=>[id,'',r,s,null,null,String(s)])});

  for(const [key,part,cohort,title,votes,modelsN] of [
    ['arena','arena','lmarenatext-20261228','Text Arena','9,627,099','437'],
    ['arenaTextKorean','korean','lmarenatextkorean-20261228','Text Arena · 한국어','142,835','297'],
    ['arenaTextCoding','coding','lmarenatextcoding-20261228','Text Arena · 코딩','2,055,278','431']
  ]){
    boards.push({key,cohort,label:title+' · 2026-12-28 스냅샷 · 상위 15',snapshotDate:'2026-12-28',
      version:title+' · style control',source:'https://arena.ai/leaderboard/text'+(key==='arena'?'':'/'+part),sourceLabel:'Arena · Text',
      harness:'블라인드 쌍대 선호 투표 · 스타일 보정',tools:'미공개',reasoningBudget:'미공개',
      comparisonNote:'상위 15개 발췌 · 2026-12-28 페이지 표시 정수 평가점 · 전체 '+votes+'표 · '+modelsN+'개 모델.',
      rows:scores[part].map(([id,v,r,s])=>[id,v,r,s,null,null,String(s)])});
  }

  applyBenchPack({checkedAt,metrics:metricsNew,
    entries:{
      'e-voxtral-3-1-tts':{name:'Mistral Voxtral 3.1 TTS',provider:'Mistral',category:'voice',openWeights:false,releaseDate:null,source:aaTts},
      'e-moss-tts-2-0-pro-preview':{name:'MOSS-TTS-2.0-Pro-Preview',provider:'MOSS AI',category:'voice',openWeights:false,releaseDate:null,source:aaTts}
    },boards},models,metrics,rows,snapshots);

  // Current shortcuts and the AA overview snapshot.
  const active=globalThis.CURRENT_BENCHMARKS_ACTIVE;
  function remember(o){const i=active.findIndex(b=>b.key===o.key);if(i>=0)active[i]=o;else active.push(o);}
  remember({key:'aaIntelligenceV511',cohort:'aa-v511-20261230',title:'AA Intelligence Index v5.1.1 · AA',date:checkedAt,checkedOnly:true,source:board,unit:'점'});
  remember({key:'arena',cohort:'lmarenatext-20261228',title:'Text Arena',date:'2026-12-28',checkedOnly:false,source:'https://arena.ai/leaderboard/text',unit:' Elo'});
  remember({key:'arenaTextKorean',cohort:'lmarenatextkorean-20261228',title:'Text Arena · 한국어',date:'2026-12-28',checkedOnly:false,source:'https://arena.ai/leaderboard/text/korean',unit:' Elo'});
  remember({key:'arenaTextCoding',cohort:'lmarenatextcoding-20261228',title:'Text Arena · 코딩',date:'2026-12-28',checkedOnly:false,source:'https://arena.ai/leaderboard/text/coding',unit:' Elo'});
  const seen=new Set(),sample=aaOld.filter(([id])=>!seen.has(id)&&seen.add(id)).slice(0,20);
  const nameOf=id=>{const m=models.find(m=>m.id===id)||BENCH_ENTRIES.find(m=>m.id===id);return m?m.name:id};
  Object.assign(AA_CURRENT,{version:'v5.1.1',checkedAt,leaderboard:board,article:AA_RELEASE_20261219.article,
    models:sample.map(([id,v,rank,s])=>[id,nameOf(id),v,Math.round(s)]),newIds:['ling-3-3-flash']});
}
