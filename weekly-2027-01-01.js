// 31 December 2026 releases, checked 2027-01-01 (KST). Weight uploads use the repository creation date (UTC).
function applyWeekly20270101(models,metrics,rows,snapshots){
  const checkedAt='2027-01-01',scores=SCORES_20270101;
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

  const grokNews='https://spacexsi.com/news/grok-5';
  const grokModelDoc='https://docs.grok.com/developers/models/grok-5-beta';
  const grokGuide='https://docs.grok.com/developers/grok-5-beta';
  const grokPricing='https://docs.grok.com/developers/pricing';
  const grokAa='https://artificialanalysis.ai/articles/grok-5';
  register({id:'grok-5',name:'Grok 5',provider:'SpaceXAI',family:'Grok 5',region:'US',
    date:'2026-12-31',announcementDate:'2026-12-31',previewDate:'2026-12-31',releaseDate:null,apiDate:'2026-12-31',weightsDate:null,category:'reasoning',
    params:'1.8T 루프 트랜스포머 · 100T 토큰 학습',context:'576,000 토큰(입출력 합산) · 기본 최대 출력 128,000(추론·도구 호출 포함)',
    modality:'텍스트 · 이미지 → 텍스트 · 추론(low/medium/high/max, 기본 medium) · 도구',license:'SpaceXAI 이용약관',
    source:grokNews,sources:[grokNews,grokModelDoc,grokGuide,grokPricing,grokAa,'https://artificialanalysis.ai/models/grok-5'],
    sourceLabel:'SpaceX Super Intelligence · Introducing Grok 5',
    accessType:'api-only',access:'Grok 5 Beta · 신청제 베타 · API는 베타 기간 선정된 엔터프라이즈 팀만',
    apiModelId:'grok-5-beta',
    apiPricing:{status:'verified',currency:'USD',unit:'100만 토큰',checkedAt,source:grokPricing,
      rates:[{label:'입력 (<256k, 베타가)',amount:1},{label:'캐시 입력 (<256k, 베타가)',amount:0.1},{label:'출력 (<256k, 베타가)',amount:3},
        {label:'입력 (≥256k, 베타가)',amount:2},{label:'캐시 입력 (≥256k, 베타가)',amount:0.2},{label:'출력 (≥256k, 베타가)',amount:6}],
      note:'베타 기간 목록가(입력 $2, 캐시 입력 $0.20, 출력 $6 · 256k 토큰 이상 입력 $4, 캐시 $0.40, 출력 $12)에서 50% 할인된 가격입니다. 프롬프트가 256k 토큰 이상이면 요청 전체 토큰에 장문맥 요율이 적용됩니다. 공식 발표는 베타 종료 후 1M 장문맥을 표준가의 3배로 제공한다고 밝혔습니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:grokAa,aaStatus:'confirmed',
      note:'Artificial Analysis Intelligence Index v5.1.1 Low 48·Medium 57·High 60·Max 60(2026-12-31). AA-Briefcase Elo 1822로 1위, Terminal-Bench 4.1 68%·Terminal-Bench-Science 79%(max). 발표 글의 CodeBench 4.1 67.5%·TeslaBench 85.3% 등은 제공사 측정입니다.'},
    highlight:'1.8T 루프 트랜스포머로 AA Intelligence Index 60을 기록한 SpaceXAI의 베타 프런티어 모델',
    note:'2026-12-31 SpaceX Super Intelligence(SpaceXSI) 공식 발표, 기업 문서 2026-12-31 갱신. Grok 5 베타는 220,000개 NVIDIA GPU에서 11일간 새 C++ 스택으로 학습했고 GB300 NVL72 랙을 겨냥해 설계했으며, 새 추론 엔진은 Grok 4.7 대비 GPU당 5배 토큰을 처리한다고 주장합니다. API 모델명은 grok-5-beta이며 Responses API·함수 호출·웹 검색·X 검색·코드 실행을 지원합니다. 공식 문서의 문맥은 576,000토큰,Artificial Analysis 모델 페이지는 500K로 표시합니다. 모델 카드는 아직 공개 전("upcoming")입니다.'});

  const riverBlog='https://river.ai/river-1-base';
  const river=hf('riverai-org/River-1-Base');
  register({id:'river-1-base',name:'River-1-Base',provider:'River AI',family:'River',region:'US',
    date:'2026-12-31',announcementDate:'2026-12-31',releaseDate:'2026-12-31',weightsDate:'2026-12-31',apiDate:null,category:'llm',
    params:'2.66T total · 52.8B active (50.4× 희소도 · 62층 · 라우티드 전문가 1,536개 top-16 + 공유 2개 · Engram 234.98B)',
    context:'1,048,576 토큰(네이티브 1M)',
    modality:'텍스트 → 텍스트 (사전학습 베이스 체크포인트)',
    license:'River Open Model License (커스텀 · 파생 모델명에 River 포함 조건)',
    source:river,sources:[river,river+'/commits/main',riverBlog,river+'/blob/main/LICENSE'],
    sourceLabel:'River AI · River-1-Base 공식 발표·모델 카드',
    highlight:'50.4배 희소도 2.66T MoE를 2,304개 GB300에서 57.3% MFU로 학습한 미국발 오픈 베이스 모델',
    note:'2026-12-31 공식 발표, Hugging Face 저장소는 같은 날 02:52 UTC 생성. 15.42T 토큰·4.88×10^24 FLOPs, 57.3% MFU(피크 57.7%), 24시간 롤링 goodput 97.7%, 약 1.38M GB300 GPU시간(약 $7.5M). 4명 팀이 약 60일간 Rust·CUDA 학습 스택을 직접 만들어 완주했다고 밝혔습니다. BF16 254샤드 4.96 TiB이며 NVFP4·MXFP8 저정밀 평가 계약을 포함합니다. 채팅·지시 튜닝이 없는 베이스 체크포인트입니다.',
    apiPricing:{status:'provider-dependent',checkedAt,source:river,note:'공개 가중치의 호스팅 비용은 공급자별로 다릅니다. River는 후속 학습 협업용 River API를 언급했지만 공개 가격표는 확인되지 않았습니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:riverBlog,aaStatus:'unconfirmed',note:'독립 평가·Artificial Analysis 지수는 확인되지 않았습니다. 발표의 비교는 River 자체 평가 세트의 held-out 손실 기준이며 순위·점수로 옮기지 않았습니다.'}});

  const agnesFlash=hf('Agnes-AI/Agnes-3.1-Flash');
  const agnesFlashDoc='https://wiki.agnes-ai.com/en/docs/agnes-31-flash';
  const agnesPricing='https://wiki.agnes-ai.com/en/docs/pricing';
  register({id:'agnes-3-1-flash',name:'Agnes 3.1 Flash',provider:'Agnes AI',family:'Agnes 3.1',region:'US',
    date:'2026-12-31',announcementDate:'2026-12-31',releaseDate:'2026-12-31',weightsDate:'2026-12-31',apiDate:null,category:'multimodal',
    params:'언어 모델 ~42B total · 4.4B active + 20B n-gram 임베딩(호스트 메모리) + 0.9B MTP + 0.45B 비전 인코더',
    context:'1,048,576 토큰 · 최대 출력 65,536',
    modality:'텍스트 · 이미지 · 영상 → 텍스트 · 도구 · 추론(none/low/high/xhigh)',
    license:'Apache-2.0',
    source:agnesFlash,sources:[agnesFlash,agnesFlash+'/commits/main',agnesFlashDoc,agnesPricing],
    sourceLabel:'Agnes AI · Agnes 3.1 Flash 모델 카드·공식 문서',
    access:'Open weights · Hugging Face (Apache-2.0 · 37샤드 127.2GB) · Agnes API 제한 롤아웃(agnes-3.1-flash)',
    apiModelId:'agnes-3.1-flash',
    apiPricing:{status:'verified',currency:'USD',unit:'100만 토큰',checkedAt,source:agnesPricing,
      rates:[{label:'캐시 입력',amount:0.0025},{label:'입력',amount:0.05},{label:'출력',amount:0.2}],
      note:'Agnes AI 국제 사이트 목록가입니다. 적격 기본(default) 사용자는 Angel User Trial로 캐시 입력·입력·출력이 현재 모두 $0이고, Agent Plan 사용자는 목록가로 과금됩니다. 캐시 요율은 입력가의 5%입니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:agnesFlash,aaStatus:'unconfirmed',
      note:'모델 카드의 2026-12-31 평가 스냅샷(자체 하네스 · xhigh · thinking on): DeepSWE 1.1 73.45, Terminal-Bench 4.1 27.87, HLE-Diamond 23.80, GPQA-Diamond 85.86, MMMU-Pro 74.05, AA-Omniscience v1.1 정확도 39.33(비환각 28.02). 비교군 점수는 AA 공개값 인용입니다. AA 독립 평가는 아직 확인되지 않았습니다.'},
    highlight:'42B급 MoE와 1M 문맥으로 에이전트 코딩을 겨냥한 Agnes AI의 Apache-2.0 공개 모델',
    note:'Hugging Face 저장소 2026-12-31 09:49 UTC 생성. 48층, 라우티드 전문가 256개(top-8) + 상시 공유 전문가 1개, 3×Gated DeltaNet + 1×sparse attention 하이브리드, 4-스트림 hyper-connections, 16~27층 가중치 공유 순환 블록, MTP 1층, 27층 ViT. BF16 37샤드(127.2GB, 약 118.5GiB)로 KV 캐시 전 GPU 메모리 약 84GB, n-gram 표는 호스트 메모리 약 41GB가 필요합니다. vLLM 0.36 nightly 라인의 빌트인 구현과 함께 vLLM 플러그인을 제공합니다.'});

  const agnesPro=hf('Agnes-AI/Agnes-3.1-Pro');
  const agnesProDoc='https://wiki.agnes-ai.com/en/docs/agnes-31-pro';
  register({id:'agnes-3-1-pro',name:'Agnes 3.1 Pro',provider:'Agnes AI',family:'Agnes 3.1',region:'US',
    date:'2026-12-31',announcementDate:'2026-12-31',releaseDate:'2026-12-31',weightsDate:'2026-12-31',apiDate:null,category:'multimodal',
    params:'언어 모델 ~147B total · 8.3B active + 51B n-gram 임베딩(호스트 메모리) + 0.45B 비전 인코더 · 총 ~198B',
    context:'1,000,000 토큰(YaRN ×4, 262,144 기준) · 최대 출력 65,536',
    modality:'텍스트 · 이미지 · 영상 → 텍스트 · 도구 · 추론(low/medium/xhigh)',
    license:'Qwen Community License 1.0',
    source:agnesPro,sources:[agnesPro,agnesPro+'/commits/main',agnesPro+'/blob/main/LICENSE',agnesProDoc,agnesPricing],
    sourceLabel:'Agnes AI · Agnes 3.1 Pro 모델 카드·공식 문서',
    access:'Open weights · Hugging Face (Qwen Community License 1.0 · 139샤드 396GB) · Agnes API 제한 롤아웃(agnes-3.1-pro)',
    apiModelId:'agnes-3.1-pro',
    apiPricing:{status:'verified',currency:'USD',unit:'100만 토큰',checkedAt,source:agnesPricing,
      rates:[{label:'캐시 입력',amount:0.003},{label:'입력',amount:0.15},{label:'출력',amount:0.6}],
      note:'Agnes AI 국제 사이트 목록가이며 Pro는 Angel User Trial(무료 체험) 대상이 아닙니다. 캐시 요율은 입력가의 2%입니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:agnesPro,aaStatus:'unconfirmed',
      note:'모델 카드의 자체 내부 평가: DeepSWE 1.1 79.6, OfficeQA Pro v2 64.44, GPQA-Diamond 94.42, τ³-Banking 54.2, AA-Omniscience v1.1 정확도 52.3(비환각 50.4), HLE-Diamond 40.7, Terminal-Bench 4.1 50.8. 비교군 점수는 각 제공사 발표·공개 리더보드 인용입니다. AA 독립 평가는 아직 확인되지 않았습니다.'},
    highlight:'3D 모델링과 장기 코딩을 겨냥한 ~198B 멀티모달 MoE, Agnes 3.1 계열 최상위 공개 모델',
    note:'Hugging Face 저장소 2026-12-31 09:50 UTC 생성. 텍스트 디코더 56층의 looped-depth 설계(중간 층을 반복 적용하고 체크포인트에 접음), 라우티드 전문가 512개(top-10) + 공유 1개, 27층 비전 인코더, 20M 항목 n-gram 표(51B). BF16 139샤드 396GB로 KV 캐시 전 GPU 메모리 약 345GB(8×80GB TP8 또는 4×180GB TP4), n-gram 표 호스트 메모리 약 100GB가 필요합니다. Qwen Community License 1.0은 MaaS·AI 업무 보조 사업자가 상업 이용 시 Qwen 별도 라이선스를 받도록 하며, 월 1억 MAU 또는 월 매출 2,000만 달러를 넘는 상업 제품은 모델명 표시 의무가 있습니다.'});

  const skycua=hf('Accio-Lab/SkyCUA-27B');
  const skycuaRepo='https://github.com/Accio-org/SkyCUA';
  const skycuaPaper='https://arxiv.org/abs/2612.48821';
  register({id:'skycua-27b',name:'SkyCUA-27B',provider:'Accio-Lab',family:'SkyCUA',region:'China',
    date:'2026-12-31',weightsDate:'2026-12-31',releaseDate:'2026-12-31',category:'multimodal',
    params:'27B (Qwen3.8-27B 백본 + fast policy·action heads·LoRA)',
    context:'Qwen3.8-27B 백본 · 빠른 1회성 행동 + 느린 추론 이중 경로',
    modality:'화면 스크린샷 · 지시 → GUI 행동(클릭·좌표 액션) · 추론',
    license:'Apache-2.0',
    source:skycua,sources:[skycua,skycua+'/commits/main',skycuaRepo,skycuaPaper],
    sourceLabel:'Accio-Lab · SkyCUA-27B 모델 카드·논문',
    apiPricing:{status:'no-public-rate',checkedAt,source:skycua,note:'공개 가중치 GUI 에이전트로 확인된 호스팅 API가 없습니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:skycua,aaStatus:'not-applicable',note:'논문·저장소 자체 측정: OSWorld-50 65.62%(같은 백본 네이티브 57.62%, 4.04× 빠름), WebArena-282 62.77%, ScaleWoB-162 84.57%, WebGames-22 54.55%(네이티브 63.64%보다 낮음). AA 독립 평가 대상이 아닙니다.'},
    highlight:'한 번의 순전파로 클릭을 예측하고 어려운 단계만 느린 추론으로 넘기는 실시간 컴퓨터 사용 에이전트',
    note:'arXiv:2612.48821(2026-12-30, 상하이자오퉁대 Accio 팀·알리바바 등) 공개, GitHub Accio-org/SkyCUA와 Hugging Face 저장소 2026-12-31. fast policy가 화면 토큰에서 클릭을 한 번에 예측하고, 어려운 단계는 같은 백본의 느린 추론이 짧은 계획을 남깁니다. 저장소 라이선스는 Apache-2.0이며 Qwen3.8-27B 백본 라이선스는 별도 파일로 제공됩니다. 논문에는 SkyCUA-9B(UI-Venus-2-9B 기반)도 있으나 확인 시점에 Hugging Face에서 접근되지 않아(401) 27B만 등록했습니다.'});

  const relicBase=hf('GeneralReasoning/Relic-Y2K-20B-Base');
  register({id:'relic-y2k-20b-base',name:'Relic-Y2K-20B-Base',provider:'General Reasoning',family:'Relic',region:'Global',
    date:'2026-12-31',weightsDate:'2026-12-31',category:'llm',
    params:'20B dense (50층)',context:'4,096 토큰 (장문맥 확장 전)',
    modality:'텍스트 → 텍스트 (사전학습 베이스 · 2000년 이전 문헌만 학습)',
    license:'Apache-2.0',
    source:relicBase,sources:[relicBase,relicBase+'/commits/main','https://gr.inc/releases/relic'],
    sourceLabel:'General Reasoning · Relic-Y2K-20B-Base 모델 카드',
    highlight:'2000년 이전 텍스트 1T 토큰만으로 사전학습한 Relic 계열 20B 베이스 체크포인트',
    note:'Hugging Face 저장소 2026-12-31 21:29 UTC 생성(2027-01-01 06:29 KST). 지식 컷오프 1999-12-31, 최종 스텝 235,300, bfloat16, 어휘 131,072. 50층 중 다섯 층마다 전역 어텐션, 나머지는 1,024토큰 슬라이딩 윈도. Qwen3 계열 구조에 로컬·전역 어텐션 일정이 달라 번들된 modeling_relic.py(trust_remote_code)나 SGLang·vLLM 패키지로 불러야 합니다. 오염 방지 필터·분류기·수동 감사로 1999년 이후 지식을 걸러냈다고 밝혔습니다.',
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:relicBase,aaStatus:'unconfirmed',note:'자체 평가: MMLU 52.2, ARC-Challenge 53.8, GSM8K 49.7, SVAMP 66.6, MATH-500 18.0, MBPP-Y2K(Perl 5.005) 10.3, HumanEval-Y2K 3.1, CRUXEval-O(Python 1.5) 18.2. AA 독립 평가는 미확인입니다.'}});

  const relicPheno=hf('GeneralReasoning/Relic-Y2K-20B-Pheno');
  register({id:'relic-y2k-20b-pheno',name:'Relic-Y2K-20B-Pheno',provider:'General Reasoning',family:'Relic',region:'Global',
    date:'2026-12-31',weightsDate:'2026-12-31',category:'llm',
    params:'20B dense (50층)',context:'131,072 토큰',
    modality:'텍스트 → 텍스트 (중간학습 완료 베이스 · 지식 컷오프 1999)',
    license:'Apache-2.0',
    source:relicPheno,sources:[relicPheno,relicPheno+'/commits/main',relicBase,'https://gr.inc/releases/relic'],
    sourceLabel:'General Reasoning · Relic-Y2K-20B-Pheno 모델 카드',
    highlight:'Relic-Y2K-20B-Base를 28.2B 토큰 중간학습으로 131K 문맥까지 키운 파인튜닝 출발점',
    note:'Hugging Face 저장소 2026-12-31 21:29 UTC 생성. Base에 28.2B 토큰(에이전틱 추적 6.2B · 사전학습 재생 7.6B · 나머지 새 고품질 문헌)을 더하고 문맥을 4,096→36,864→69,632→131,072로 늘렸습니다. 에이전틱 추적은 현대 모델이 1999년 이전 문제를 풀게 한 뒤 시대착오·2000년 이후 지식을 걸러낸 것이어서 Pheno는 Base와 달리 "vintage" 모델로 분류되지 않습니다. Relic-Y2K-20B-Chat의 토대 체크포인트이며 Markdown 서식 사용을 허용했습니다.',
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:relicPheno,aaStatus:'unconfirmed',note:'자체 평가: MMLU 54.6, ARC-Challenge 55.4, GSM8K 57.1, SVAMP 70.5, MATH-500 21.2, MBPP-Y2K(Perl 5.005) 20.1, HumanEval-Y2K 9.4, CRUXEval-O(Python 1.5) 21.0. AA 독립 평가는 미확인입니다.'}});

  // ----- Official benchmark refresh -----
  const board='https://artificialanalysis.ai/leaderboards/models';
  const boards=[],metricsNew=[];
  const aaPrev=rows.filter(r=>r.benchmark==='aaIntelligenceV511'&&r.cohort==='aa-v511-20261231')
    .map(r=>[r.modelId,r.modelVariant,r.officialRank,r.score,r.uncertainty,null,r.scoreText]);
  const aaRows=[...aaPrev,...scores.aaExtra];
  boards.push({key:'aaIntelligenceV511',cohort:'aa-v511-20270101',label:'AA Intelligence Index v5.1.1 · AA · 2027-01-01 확인',
    version:'Artificial Analysis Intelligence Index v5.1.1',source:board,sourceLabel:'Artificial Analysis',
    harness:'AA 자체 9개 평가 · 공식 지수 원값',tools:'세부 평가별 상이',reasoningBudget:'모델별 설정 참조 · 토큰 예산 미공개',
    unit:'점',rankMode:'reference',comparisonNote:'2026-12-31 확인 107행에 2026-12-31 공개된 Grok 5(Low·Medium·High·Max) 4개 설정을 더한 2027-01-01 확인 스냅샷입니다. AA 변경 기록의 2026-12-31 신규 평가는 Grok 5 네 설정이며 개별 실행일은 미공개입니다.',
    rows:aaRows});

  applyBenchPack({checkedAt,metrics:metricsNew,entries:{},boards},models,metrics,rows,snapshots);

  // Current shortcuts and the AA overview snapshot.
  const active=globalThis.CURRENT_BENCHMARKS_ACTIVE;
  function remember(o){const i=active.findIndex(b=>b.key===o.key);if(i>=0)active[i]=o;else active.push(o);}
  remember({key:'aaIntelligenceV511',cohort:'aa-v511-20270101',title:'AA Intelligence Index v5.1.1 · AA',date:checkedAt,checkedOnly:true,source:board,unit:'점'});
  const seen=new Set(),sample=aaPrev.filter(([id])=>!seen.has(id)&&seen.add(id)).slice(0,20);
  const nameOf=id=>{const m=models.find(m=>m.id===id)||BENCH_ENTRIES.find(m=>m.id===id);return m?m.name:id};
  Object.assign(AA_CURRENT,{version:'v5.1.1',checkedAt,leaderboard:board,article:AA_RELEASE_20261219.article,
    models:sample.map(([id,v,rank,s])=>[id,nameOf(id),v,Math.round(s)]),newIds:['grok-5']});
}
