// 14–20 December; check dates never substitute for unpublished run dates.
function applyWeekly20261221(models,metrics,rows,snapshots){
  const checkedAt='2026-12-21',scores=SCORES_20261221;
  const google='https://developers.google.com/health-ai-developer-foundations/embeddinggemma-biomed/model-card';
  const you='https://huggingface.co/tencent/Youtu-VL-A4B-Base';
  const we='https://huggingface.co/tencent/WeMM-Decision-27B';
  const bio='embeddinggemma-biomed',base='youtu-vl-2-32b-a4b-base';
  const hf='https://huggingface.co/meta-llama/';
  function register(m){
    const {id,date,source,license}=m;
    const osi=license==='Apache-2.0';
    const model={
      recordType:'model',current:true,checkedAt,scores:{},announcementDate:null,releaseDate:date,
      previewDate:null,apiDate:null,weightsDate:date,sourceStatus:'official',sources:[source],
      region:'US',regionTags:[],accessType:osi?'open-source-license':'open-weights',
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
  register({id:bio,name:'EmbeddingGemma for Biomedicine',provider:'Google DeepMind',family:'Gemma 4',
    date:'2026-12-17',category:'multimodal',params:'740M · 활성 440M(이미지·텍스트) / 270M(텍스트)',context:'8,192 tokens',
    modality:'임상 문서 · 의료 이미지 → 768차원 임베딩',license:'Health AI Developer Foundations Terms of Use (커스텀)',
    source:google,sources:[google,'https://gemma.ai/models/releases/','https://huggingface.co/google/embeddinggemma-biomed'],
    sourceLabel:'Google · HAI-DEF 모델 카드',highlight:'의료 이미지와 텍스트를 같은 공간에서 검색하는 임베딩 모델',
    note:'EmbeddingGemma 2 기반 통합 체크포인트입니다. 활성 크기별로 중복 집계하지 않습니다. 의료용 오디오 성능은 미평가입니다.'});
  register({id:base,name:'Youtu-VL 2.0 32B-A4B Base',provider:'Tencent',family:'Youtu-VL',region:'China',
    date:'2026-12-15',releaseDate:null,category:'multimodal',params:'32B · 활성 약 4B',context:'262,144 tokens',
    modality:'이미지 · 텍스트 → 텍스트',license:'Youtu-VL (커스텀)',source:you,sources:[you,you+'/commits/main'],
    sourceLabel:'Tencent · Youtu-VL-A4B-Base',highlight:'시각과 언어를 함께 학습한 MoE 기반 모델',
    note:'12월 15일은 가중치 최초 커밋일입니다. 별도 정식 출시일은 미확인입니다. 사전학습 체크포인트의 평가로 구분합니다.'});
  register({id:'wemm-decision-27b-1220',name:'WeMM-Decision-27B (1220)',provider:'Tencent',family:'WeMM',region:'China',
    date:'2026-12-20',category:'decision',params:'27B',context:'미확인',modality:'텍스트 · 이미지 → 선택지 점수',
    license:'Apache-2.0',source:we,sources:[we,we+'/commit/b0c2ca225823bd6f62ffc51e8e5ff6be5ced5f93'],
    sourceLabel:'Tencent · WeMM-Decision-1220',highlight:'한 번의 순전파로 선택지와 등급을 판정하는 멀티모달 모델',
    note:'12월 20일자 1220 가중치와 추론 패키지의 공개일입니다. Decision Index 실행법만 확인돼 점수는 비워 두었습니다.'});
  const llama=[
    ['llama-3-2-1b-instruct','1B'],['llama-3-2-3b-instruct','3B'],
    ['e-llama-3-2-instruct-11b-vision','11B',true],['e-llama-3-2-instruct-90b-vision','90B',true],
    ['e-llama-3-3-instruct-70b','70B']
  ];
  for(const [id,params,vision] of llama){
    const v=params==='70B'?'3.3':'3.2',name='Llama '+v+' '+params+(vision?' Vision':'')+' Instruct';
    register({id,name,params,provider:'Meta',family:'Llama',category:vision?'multimodal':'llm',
      date:v==='3.3'?'2024-12-06':'2024-09-25',license:'Llama '+v+' Community License (커스텀)',
      context:'128K',modality:vision?'이미지 · 텍스트 → 텍스트':'텍스트 → 텍스트',source:hf+name.replaceAll(' ','-'),
      sourceLabel:'Meta · '+name,highlight:'Llama '+v+(vision?' 이미지 이해':' 텍스트')+' 지시 학습 모델',
      note:'과거 계보 보완 · Meta 모델 카드의 공개일 기준입니다. 커뮤니티 라이선스의 사용 조건을 확인하세요.'});
  }
  for(const m of models){
    if(m.region==='Korea'&&!m.regionTags?.length)m.regionTags=['Korea'];
    if(m.region==='China'&&['open-source-license','open-weights'].includes(m.accessType))
      m.regionTags=[...new Set([...(m.regionTags||[]),'China open weights'])];
  }

  const board='https://artificialanalysis.ai/leaderboards/models';
  const raw='https://artificialanalysis.ai/evaluations/hle-diamond';
  const hle='AA · 공식 시스템 프롬프트 · 문항당 1회 · GPT-5.6 Luna (medium) 채점';
  const unknown='미공개';
  const boards=[];
  function aa(key,cohort,title,data,version,harness,tools,source=board){
    boards.push({key,cohort,label:title+' · AA · 2026-12-21 확인',version,source,sourceLabel:'Artificial Analysis',
      harness,tools,reasoningBudget:'모델별 설정 참조 · 토큰 예산 미공개',unit:key==='aaIntelligenceV51'?'점':'%',
      rankMode:'reference',comparisonNote:'AA 공개 설정별 수치입니다. 개별 실행일은 미공개입니다. 다른 버전과 합산하지 않습니다.',
      rows:data.map(([id,v,s])=>[id,v,null,s,null,null,s.toFixed(key.startsWith('hle')?1:2)])});
  }
  aa('aaIntelligenceV51','aa-v51-20261221','AA Intelligence Index v5.1',scores.index,
    'Artificial Analysis Intelligence Index v5.1','AA 자체 9개 평가 · 공식 지수 원값','세부 평가별 상이');
  aa('hleDiamondReasoning','aa-hlediamond-reasoning-20261221','HLE-Diamond · 추론',scores.reasoning,
    'HLE-Diamond · Reasoning (500) · pass@1',hle,'도구 없음',raw);
  aa('hleDiamond','aa-hlediamond-20261221','HLE-Diamond · 전체',scores.total,
    'HLE-Diamond · 전체 (1,000) · pass@1',hle,'도구 없음');
  aa('mmmuPro','aa-mmmupro-20261221','MMMU-Pro',scores.vision,
    'MMMU-Pro · 10지선다 · 1,730문항','AA · 정규식 추출 · 1회 · pass@1','도구 없음');
  for(const [key,part,cohort,title,count,scope] of [
    ['arena','arena','lmarenatext-20261217','Text Arena','9,505,901','상위 30개 설정'],
    ['arenaTextKorean','korean','lmarenatextkorean-20261217','Text Arena · 한국어','140,961','상위 20개 설정과 Solar Pro 4'],
    ['arenaTextCoding','coding','lmarenatextcoding-20261217','Text Arena · 코딩','2,033,012','상위 28개 설정과 Solar Pro 4']
  ]){
    boards.push({key,cohort,label:title+' · 2026-12-17',snapshotDate:'2026-12-17',
      version:title+' · style control',source:'https://arena.ai/leaderboard/text'+(key==='arena'?'':'/'+part),sourceLabel:'Arena · Text',
      harness:'블라인드 쌍대 선호 투표 · 스타일 보정',tools:unknown,reasoningBudget:'미공개',
      comparisonNote:scope+' · 2026-12-17 19:00 UTC 투표 마감 · 전체 '+count+'표.',unit:' Elo',
      rows:scores[part].map(([id,v,r,s,votes,lo,hi])=>[id,v,r,s,null,votes+'표 · 순위 범위 '+lo+'–'+hi,String(Math.round(s))])});
  }
  const terminal='terminal41-official-20261221';
  boards.push({key:'terminal41',cohort:terminal,label:'Terminal-Bench 4.1 · 공식 보드 · 2026-12-21 확인',
    version:'Terminal-Bench 4.1',source:'https://www.tbench.ai/?version=4.1',sourceLabel:'Terminal-Bench',
    harness:'행별 에이전트',tools:'격리 터미널',reasoningBudget:'행별 설정 · 토큰 한도 미공개',unit:'%',
    comparisonNote:'공식 보드 상위 39개 조합 · 95% 신뢰구간. 사용 토큰 수는 예산이 아닙니다. 모델 출시일은 평가일과 구분합니다.',
    rows:scores.terminal.map(([id,v,agent,r,s,ci,t,c])=>[id,v+' · '+agent,r,s,ci,t+' tokens · '+c,s.toFixed(1)])});

  const featured=boards.slice();
  const metricsNew=[];
  function card(key,slug,version,source,harness,data,budget=unknown,tools=unknown){
    boards.push({key,cohort:slug+'-20261221',label:version+' · 제공사 보고',version,source,sourceLabel:'공식 모델 카드',
      sourceType:'provider-reported',rankMode:'reference',harness,tools,reasoningBudget:budget,unit:'%',
      comparisonNote:'모델 카드에 공개된 조건만 기록했습니다. 다른 하니스와 비교 순위를 만들지 않습니다.',
      rows:data.map(([id,v,s])=>[id,v,null,s])});
  }
  for(const [key,label,a,b] of [['chexpertI2T','이미지 → 텍스트',44.02,3.85],['chexpertT2I','텍스트 → 이미지',47.44,4.70]]){
    const title='CheXpert · '+label+' · Recall@5';
    metricsNew.push([key,title,'Google HAI-DEF · 768차원 임베딩 검색 재현율','higher','vision']);
    card(key,key,title,google,'Google HAI-DEF · 768d',[[bio,'768d',a],['embeddinggemma-2','768d',b]],'해당 없음');
  }
  for(const [key,v,s] of [['mmluPro','MMLU-Pro · 5-shot',72.06],['liveCodeBenchV6','LiveCodeBench v6 · 3-shot',14.86],['mmmuPro','MMMU-Pro · 10지선다',43.64]])
    card(key,'youtu-base-'+key,v,you,'Tencent · Youtu-VL 2.0 Base · '+v,[[base,'Base',s]]);
  const meta=hf+'Llama-3.3-70B-Instruct';
  card('mmluPro','llama33-mmlu','MMLU-Pro · 5-shot CoT',meta,'Meta · macro_avg/acc',[[llama[4][0],'Instruct',68.9]]);
  card('gpqa','llama33-gpqa','GPQA Diamond · 0-shot CoT',meta,'Meta · accuracy',[[llama[4][0],'Instruct',50.5]]);
  for(const [mode,x,y] of [['Standard',33,45.2],['Vision',23.7,33.8]])
    card('mmmuPro','llama32-'+mode,'MMMU-Pro · '+mode+' · test',hf+'Llama-3.2-11B-Vision-Instruct',
      'Meta · 0-shot · accuracy'+(mode==='Standard'?' · 10지선다':''),[[llama[2][0],'Vision Instruct',x],[llama[3][0],'Vision Instruct',y]]);
  applyBenchPack({checkedAt,metrics:metricsNew,boards},models,metrics,rows,snapshots);
  const agents=new Map(scores.terminal.map(([id,v,agent])=>[id+'|'+v+' · '+agent,[v,agent]]));
  for(const r of rows){
    if(r.cohort===terminal){
      const [v,agent]=agents.get(r.modelId+'|'+r.modelVariant);
      r.harness=agent;
      r.reasoningBudget=v+' · 토큰 한도 미공개';
    }else if(r.checkedAt===checkedAt&&r.sourceType==='independent-leaderboard'&&r.modelVariant){
      r.reasoningBudget=r.modelVariant+' · 토큰 한도 미공개';
    }
  }
  for(const [key,source,note] of [
    ['mmluPro','https://huggingface.co/spaces/TIGER-Lab/MMLU-Pro','TIGER-Lab · 새 공통 순위 미확인. Tencent와 Meta의 평가 조건을 별도 보관합니다.'],
    ['gpqa','https://artificialanalysis.ai/evaluations/gpqa-diamond','AA GPQA Diamond · 신규 비교값 미확인. HLE-Diamond와 분리합니다.'],
    ['aime2026','https://huggingface.co/datasets/MathArena/aime_2026_outputs/commits/main','MathArena · 최신 확인 커밋 12월 15일. 기존 스냅샷 유지.'],
    ['liveCodeBench','https://livecodebench.github.io/leaderboard.html','기본 구간 2024-08-01~2025-05-01 · 454문제. 개발사별 v6 결과는 별도 기록합니다.'],
    ['swe','https://www.swebench.com/','SWE-bench Verified · 신규 공식 비교값 미확인. 다른 에이전트와 Verified 외 트랙은 합산하지 않습니다.']
  ]){
    const id='review-'+checkedAt+'-audit-'+key;
    if(!snapshots.some(s=>s.id===id))snapshots.push({id,key,name:metrics[key].name,checkedAt,source,note,snapshotDate:null});
  }
  const current=featured.map(b=>({key:b.key,cohort:b.cohort,title:b.label.split(' · 2026')[0],
    date:b.snapshotDate||checkedAt,checkedOnly:!b.snapshotDate,source:b.source,unit:b.unit}));
  const replace=new Set(['aaIntelligenceV502',...current.map(b=>b.key)]);
  const keep=globalThis.CURRENT_BENCHMARKS_ACTIVE.filter(b=>!replace.has(b.key));
  globalThis.CURRENT_BENCHMARKS_ACTIVE=[current[0],...keep.slice(0,2),...current.slice(1),...keep.slice(2)];
  const seen=new Set();
  const sample=scores.index.filter(([id])=>!seen.has(id)&&seen.add(id)).slice(0,20);
  Object.assign(AA_CURRENT,{version:'v5.1',checkedAt,leaderboard:board,article:AA_RELEASE_20261219.article,
    models:sample.map(([id,v,s])=>[id,models.find(m=>m.id===id).name,v,Math.round(s)]),newIds:['gemini-helium']});
}
