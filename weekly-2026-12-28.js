// 21–27 December. Weight uploads use the repository commit date (UTC).
function applyWeekly20261228(models,metrics,rows,snapshots){
  const checkedAt='2026-12-28',scores=SCORES_20261228;
  const hf=path=>'https://huggingface.co/'+path;
  const ling=hf('inclusionAI/Ling-3.3-flash'),hy=hf('tencent/Hy4.1-flash');
  const neut=hf('FermionResearch/Neutrino-2'),zai=hf('zai-org/GLM-5.4');
  const glm=models.find(m=>m.id==='glm-5-4');
  Object.assign(glm,{checkedAt,weightsDate:'2026-12-23',accessType:'open-weights',
    access:'Open weights · Z.ai Chat · Coding Plan · ZCode · Z.ai API · 커스텀 라이선스',
    license:'GLM-5.4 License (커스텀)',regionTags:['China','China open weights'],
    sources:[...new Set([...glm.sources,zai,zai+'/blob/main/LICENSE',zai+'/commits/main'])],
    note:'제품 출시는 11월 23일, Z.ai API 제공은 12월 2일, 가중치 공개는 12월 23일입니다. 서비스 제공 시 별도 라이선스 조건을 확인하세요.'});
  glm.benchmarkReview.checkedAt=checkedAt;
  function register(m){
    const {id,date,source,license}=m;
    const osi=license==='MIT';
    const model={
      recordType:'model',current:true,checkedAt,scores:{},announcementDate:null,releaseDate:null,
      previewDate:null,apiDate:null,weightsDate:date,sourceStatus:'official',sources:[source,source+'/commits/main'],
      region:'Global',regionTags:m.region==='China'?['China','China open weights']:[],context:'미확인',params:'미확인',
      sourceLabel:m.provider+' · 공식 모델 카드',note:'표시일은 가중치 공개일입니다. 별도 정식 출시일과 API 제공일은 미확인입니다.',accessType:osi?'open-source-license':'open-weights',
      access:osi?'Open weights · OSI 오픈소스 라이선스':'Open weights · 커스텀 라이선스',
      apiPricing:{status:'provider-dependent',checkedAt,source,note:'공개 가중치의 호스팅 비용은 공급자별로 다릅니다.'},
      benchmarkReview:{checkedAt,scope:'benchmark-only',source,aaStatus:'unconfirmed',note:'모델 카드에서 수치와 조건이 확인된 평가만 별도 수록합니다.'},
      ...m
    };
    // Promote leaderboard-only IDs in place so past results stay attached.
    const entry=BENCH_ENTRIES.findIndex(x=>x.id===id);
    if(entry>=0)BENCH_ENTRIES.splice(entry,1);
    const i=models.findIndex(x=>x.id===id);
    if(i<0)models.push(model);else models[i]=model;
  }

  register({id:'ling-3-3-flash',name:'Ling 3.3 Flash',provider:'inclusionAI',family:'Ling',region:'China',
    date:'2026-12-24',category:'multimodal',params:'560B · 활성 25B',context:'1M tokens',
    modality:'텍스트 · 이미지 · 영상 → 텍스트',license:'MIT',source:ling,
    highlight:'긴 문맥을 처리하는 멀티모달 과학 추론 및 코딩 모델'});
  register({id:'hy4-1-flash',name:'Hy4.1-flash',provider:'Tencent',family:'Hy',region:'China',
    date:'2026-12-24',category:'multimodal',params:'220B · 활성 12B',context:'1,048,576 tokens',
    modality:'텍스트 · 이미지 → 텍스트',license:'Tencent HY License (커스텀)',source:hy,
    highlight:'화면을 이해하고 컴퓨터 작업을 수행하는 멀티모달 추론 에이전트 모델',
    note:'가중치 공개일 기준입니다. INT4는 같은 모델의 양자화판입니다. Base 평가 수치는 제외했습니다.'});
  register({id:'neutrino-2',name:'Neutrino-2',provider:'Fermion Research',family:'Neutrino',
    date:'2026-12-23',category:'reasoning',params:'26.4B',context:'131,072 tokens',
    modality:'텍스트 → 텍스트',license:'Fermion Community License 1.1 (커스텀)',source:neut,
    highlight:'Inkling 2 Mini를 약 4.8GB로 압축한 로컬 추론 모델'});
  register({id:'actionmesh-v2',name:'ActionMesh V2',provider:'Meta',family:'ActionMesh',region:'US',
    date:'2026-12-21',category:'3d',modality:'영상 · 메시 또는 3D 가우시안 → 4D 애니메이션',
    license:'FAIR Noncommercial Research License (커스텀)',source:hf('facebook/ActionMeshV2'),
    highlight:'영상 속 움직임을 3D 물체에 적용하는 비상업 연구용 모델'});
  register({id:'iris-360-dev',name:'Iris-360 Dev',provider:'Sperid Labs',family:'Iris',
    date:'2026-12-21',category:'image',params:'9B',modality:'텍스트 · 사진 → 360° 파노라마',
    license:'Iris-360 Dev Noncommercial Open Weights (커스텀)',source:hf('speridlabs/iris-360'),
    highlight:'텍스트나 사진으로 360도 파노라마를 만드는 비상업용 모델'});
  register({id:'robotdlss-distilled',name:'RobotDLSS Distilled (L/M/S)',provider:'Ai2',family:'RobotDLSS',region:'US',
    date:'2026-12-25',category:'world',modality:'시뮬레이션 프레임 · 참조 사진 → 영상',
    license:'DINOv3 License (커스텀)',source:hf('allenai/RobotDLSS'),
    highlight:'로봇 시뮬레이션을 한 단계로 렌더링하는 증류 모델 세 가지',
    note:'12월 25일에 추가된 L·M·S 체크포인트를 묶었습니다. 원본 모델 출시일과 구분합니다.'});
  register({id:'longtail-tts',name:'LongTail-TTS',provider:'Sakana AI',family:'LongTail-TTS',
    date:'2026-12-23',category:'voice',params:'1.7B',modality:'일본어 텍스트 → 음성',
    license:'LongTail-TTS-NC (커스텀)',source:hf('SakanaAI/longtail-tts'),
    highlight:'드문 한자 읽기를 개선한 Qwen3-TTS 기반 일본어 음성 합성 모델'});
  register({id:'neutts-mini-1',name:'NeuTTS Mini 1',provider:'Neuphonic',family:'NeuTTS',region:'Europe',
    date:'2026-12-22',releaseDate:'2026-12-22',weightsDate:null,category:'voice',params:'백본 37M',
    modality:'텍스트 → 음성',license:'NeuTTS Open License 1.1 (커스텀)',source:hf('neuphonic/neutts-mini-1'),
    sources:[hf('neuphonic/neutts-mini-1'),'https://www.neuphonic.com/blog/introducing-neutts-mini-1'],
    note:'발표일 기준입니다. 음성 인코더에는 별도로 Apache-2.0이 적용됩니다.',
    highlight:'기기 안에서 9개 언어의 음성을 스트리밍하는 경량 모델'});

  for(const [id,size,date,post] of [
    ['gemma-3-1b','1B','2025-03-12','https://blog.google/technology/developers/gemma-3/'],
    ['e-gemma-3-270m','270M','2025-08-14','https://developers.googleblog.com/en/introducing-gemma-3-270m/'],
    ['gemma-3n-e2b','E2B','2025-06-26'],['gemma-3n-e4b','E4B','2025-06-26']
  ]){
    const mobile=size.startsWith('E'),family=mobile?'Gemma 3n':'Gemma 3';
    const source=hf('google/gemma-'+(mobile?'3n-'+size:'3-'+size.toLowerCase())+'-it');
    register({id,name:family+' '+size+' IT',provider:'Google DeepMind',family,region:'US',date,releaseDate:date,
      current:false,weightsDate:null,category:mobile?'multimodal':'llm',params:mobile?'유효 크기 '+size:size,
      modality:mobile?'텍스트 · 이미지 · 음성 · 영상 → 텍스트':'텍스트 → 텍스트',license:'Gemma Terms of Use (커스텀)',
      source,sources:[source,post||'https://developers.googleblog.com/en/introducing-gemma-3n-developer-guide/',
        ...(mobile?['https://developers.googleblog.com/en/introducing-gemma-3n/']:[])],
      highlight:mobile?'기기 내 멀티모달 처리를 위한 '+size+' 지시 튜닝 모델':'텍스트 작업을 위한 '+size+' 경량 지시 튜닝 모델',
      note:mobile?'Gemma 3n 계열 프리뷰는 2025년 5월 20일입니다. 개별 체크포인트는 6월 26일 정식 공개 기준입니다.':'표시일은 2025년 정식 출시일입니다.'});
  }

  const board='https://artificialanalysis.ai/leaderboards/models';
  const raw='https://artificialanalysis.ai/evaluations/hle-diamond';
  const hle='AA · 공식 시스템 프롬프트 · 문항당 1회 · GPT-5.6 Luna (medium) 채점';
  const unknown='미공개';
  const boards=[];
  function aa(key,cohort,title,data,version,harness,tools,source=board){
    boards.push({key,cohort,label:title+' · AA · 2026-12-28 확인',version,source,sourceLabel:'Artificial Analysis',
      harness,tools,reasoningBudget:'모델별 설정 참조 · 토큰 예산 미공개',unit:key==='aaIntelligenceV511'?'점':'%',
      rankMode:'reference',comparisonNote:'AA 공개 설정별 수치입니다. 개별 실행일은 미공개입니다. 다른 버전과 합산하지 않습니다.',
      rows:data.map(([id,v,s])=>[id,v,null,s,null,null,s.toFixed(key.startsWith('hle')?1:2)])});
  }
  aa('aaIntelligenceV511','aa-v511-20261228','AA Intelligence Index v5.1.1',scores.index,
    'Artificial Analysis Intelligence Index v5.1.1','AA 자체 9개 평가 · 공식 지수 원값','세부 평가별 상이');
  aa('hleDiamondReasoning','aa-hlediamond-reasoning-20261228','HLE-Diamond · 추론',scores.reasoning,
    'HLE-Diamond · Reasoning (500) · pass@1',hle,'도구 없음',raw);
  aa('hleDiamond','aa-hlediamond-20261228','HLE-Diamond · 전체',scores.total,
    'HLE-Diamond · 전체 (1,000) · pass@1',hle,'도구 없음');
  aa('mmmuPro','aa-mmmupro-20261228','MMMU-Pro',scores.vision,
    'MMMU-Pro · 10지선다 · 1,730문항','AA · 정규식 추출 · 1회 · pass@1','도구 없음');
  for(const [key,part,cohort,title,count,scope] of [
    ['arena','arena','lmarenatext-20261224','Text Arena','9,587,327','상위 30위 및 추가 모델'],
    ['arenaTextKorean','korean','lmarenatextkorean-20261224','Text Arena · 한국어','142,274','상위 20위 및 추가 모델'],
    ['arenaTextCoding','coding','lmarenatextcoding-20261224','Text Arena · 코딩','2,048,106','상위 28위 및 추가 모델']
  ]){
    boards.push({key,cohort,label:title+' · 2026-12-24',snapshotDate:'2026-12-24',
      version:title+' · style control',source:'https://arena.ai/leaderboard/text'+(key==='arena'?'':'/'+part),sourceLabel:'Arena · Text',
      harness:'블라인드 쌍대 선호 투표 · 스타일 보정',tools:unknown,reasoningBudget:'미공개',
      comparisonNote:scope+' · 2026-12-24 22:00 UTC 투표 마감 · 전체 '+count+'표.',unit:' Elo',
      rows:scores[part].map(([id,v,r,s,votes,lo,hi])=>[id,v,r,s,null,votes+'표 · 순위 범위 '+lo+'–'+hi,String(Math.round(s))])});
  }
  const terminal='terminal41-official-20261228';
  boards.push({key:'terminal41',cohort:terminal,label:'Terminal-Bench 4.1 · 공식 보드 · 2026-12-28 확인',
    version:'Terminal-Bench 4.1',source:'https://www.tbench.ai/?version=4.1',sourceLabel:'Terminal-Bench',
    harness:'행별 에이전트',tools:'격리 터미널',reasoningBudget:'행별 설정 · 토큰 한도 미공개',unit:'%',
    comparisonNote:'공식 보드 상위 41개 조합 · 95% 신뢰구간. 사용 토큰 수는 예산이 아닙니다. 모델 출시일은 평가일과 구분합니다.',
    rows:scores.terminal.map(([id,v,agent,r,s,ci,t,c])=>[id,v+' · '+agent,r,s,ci,t+' tokens · '+c,s.toFixed(1)])});

  const featured=boards.slice();
  const metricsNew=[
    ['aaIntelligenceV511','AA Intelligence Index v5.1.1','AA의 9개 평가 공식 지수 · v5.1과 구분','higher','general'],
    ['robotDlssFps','RobotDLSS · 렌더링 속도','NVIDIA L40S 1장 · 512×512 · 카메라 1대','higher','world']
  ];
  function card(key,slug,version,source,harness,data,budget=unknown,tools=unknown){
    boards.push({key,cohort:slug+'-20261228',label:version+' · 제공사 보고',version,source,sourceLabel:'공식 모델 카드',
      sourceType:'provider-reported',rankMode:'reference',harness,tools,reasoningBudget:budget,unit:'%',
      comparisonNote:'모델 카드에 공개된 조건만 기록했습니다. 다른 하니스와 비교 순위를 만들지 않습니다.',
      rows:data.map(([id,v,s])=>[id,v,null,s])});
  }

  card('osworld21','hy41-osworld','OSWorld 2.1 · 작업 성공률',hy,'Tencent · 세부 하니스 미공개',[['hy4-1-flash','',74.9]]);
  card('terminalScience01','ling33-science','Terminal-Bench-Science 0.1',ling,'inclusionAI · 세부 하니스 미공개',[['ling-3-3-flash','',39]]);
  for(const [key,version,a,b] of [['mmluPro','MMLU-Pro · 2,000 prompts',82.20,84.05],['gpqa','GPQA Diamond · 396 prompts',78.79,85.61]])
    card(key,'fermion-'+key,version,neut,'Fermion · 원본 및 압축판 동일 평가',[['neutrino-2','',a],['inkling-2-mini','',b]],'생각 토큰 30,000');
  metricsNew.push(['deepRsi11','DeepRSI v1.1','AA · 13개 과제의 연구 에이전트 평가 (Elo)','higher','coding']);
  boards.push({key:'deepRsi11',cohort:'aa-deeprsi11-20261228',label:'DeepRSI v1.1 · AA · 2026-12-28 확인',
    version:'DeepRSI v1.1',source:'https://artificialanalysis.ai/evaluations/deeprsi',sourceLabel:'Artificial Analysis',
    harness:'Stirrup · 13개 과제 · 각 1회',tools:'Stirrup 에이전트 환경',reasoningBudget:'48시간 또는 3,500턴 중 먼저 도달한 한도',
    unit:' Elo',rankMode:'reference',comparisonNote:'모델별 추론 설정은 행별 표기. 다른 평가와 합산하지 않습니다.',
    rows:scores.deep.map(([id,v,s])=>[id,v,null,s])});
  featured.push(boards[boards.length-1]);
  aa('terminal41','aa-terminal41-20261228','Terminal-Bench 4.1 · mini-swe-agent',scores.aaTerminal,
    'Terminal-Bench 4.1 · 66개 과제 · pass@1 × 3','AA · mini-swe-agent','격리 터미널','https://artificialanalysis.ai/evaluations/terminalbench-4-1');
  boards.push({key:'terminal41',cohort:'aa-terminal41-ling-20261228',label:'Terminal-Bench 4.1 · AA 모델 페이지 · Ling 3.3 Flash',
    version:'Terminal-Bench 4.1 · 66개 과제 · pass@1 × 3',source:'https://artificialanalysis.ai/models/ling-3-3-flash',
    sourceLabel:'Artificial Analysis',harness:'AA · mini-swe-agent',tools:'격리 터미널',reasoningBudget:unknown,
    unit:'%',rankMode:'reference',comparisonNote:'AA 모델 페이지의 공개 정밀도를 유지합니다.',rows:[['ling-3-3-flash','',null,61.1]]});
  boards.push({key:'robotDlssFps',cohort:'robotdlss-l40s-20261228',label:'RobotDLSS Distilled · L40S',
    version:'RobotDLSS Distilled · 512×512',source:hf('allenai/RobotDLSS'),sourceLabel:'Ai2 · 모델 카드',
    sourceType:'provider-reported',harness:'카메라 1대 · 512×512',tools:'NVIDIA L40S 1장',reasoningBudget:'해당 없음',
    unit:' FPS',rankMode:'reference',comparisonNote:'증류판의 크기별 처리량입니다.',
    rows:[['L',44],['M',69],['S',131]].map(([v,s])=>['robotdlss-distilled',v,null,s])});
  applyBenchPack({checkedAt,metrics:metricsNew,boards},models,metrics,rows,snapshots);
  const agents=new Map(scores.terminal.map(([id,v,agent])=>[id+'|'+v+' · '+agent,[v,agent]]));
  for(const r of rows){
    if(r.cohort===terminal){
      const [v,agent]=agents.get(r.modelId+'|'+r.modelVariant);
      r.harness=agent;
      r.reasoningBudget=v+' · 토큰 한도 미공개';
    }else if(r.benchmark!=='deepRsi11'&&r.checkedAt===checkedAt&&r.sourceType==='independent-leaderboard'&&r.modelVariant){
      r.reasoningBudget=r.modelVariant+' · 토큰 한도 미공개';
    }
  }
  for(const [key,source,note] of [
    ['mmluPro','https://huggingface.co/spaces/TIGER-Lab/MMLU-Pro','TIGER-Lab · 새 공통 순위 미확인. Fermion 등 제공사별 평가 조건을 별도 보관합니다.'],
    ['gpqa','https://artificialanalysis.ai/evaluations/gpqa-diamond','AA GPQA Diamond · 신규 비교값 미확인. HLE-Diamond와 분리합니다.'],
    ['aime2026','https://huggingface.co/datasets/MathArena/aime_2026_outputs/commits/main','MathArena · 12월 23일 0af8156 · started_at 필드 추가. 점수 변경 미확인.'],
    ['liveCodeBenchV6','https://livecodebench.github.io/leaderboard.html','기본 구간 2024-08-01~2025-05-01 · 454문제. 개발사별 v6 결과는 별도 기록합니다.'],
    ['swe','https://www.swebench.com/','SWE-bench Verified · 신규 공식 비교값 미확인. 다른 에이전트와 Verified 외 트랙은 합산하지 않습니다.']
  ]){
    const id='review-'+checkedAt+'-audit-'+key;
    if(!snapshots.some(s=>s.id===id))snapshots.push({id,key,name:metrics[key].name,checkedAt,source,note,snapshotDate:null});
  }
  const current=featured.map(b=>({key:b.key,cohort:b.cohort,title:b.label.split(' · 2026')[0],
    date:b.snapshotDate||checkedAt,checkedOnly:!b.snapshotDate,source:b.source,unit:b.unit}));
  const replace=new Set(['aaIntelligenceV502','aaIntelligenceV51',...current.map(b=>b.key)]);
  const keep=globalThis.CURRENT_BENCHMARKS_ACTIVE.filter(b=>!replace.has(b.key));
  globalThis.CURRENT_BENCHMARKS_ACTIVE=[current[0],...keep.slice(0,2),...current.slice(1),...keep.slice(2)];
  const seen=new Set();
  const sample=scores.index.filter(([id])=>!seen.has(id)&&seen.add(id)).slice(0,20);
  Object.assign(AA_CURRENT,{version:'v5.1.1',checkedAt,leaderboard:board,article:AA_RELEASE_20261219.article,
    models:sample.map(([id,v,s])=>[id,models.find(m=>m.id===id).name,v,Math.round(s)]),newIds:['ling-3-3-flash']});
}
