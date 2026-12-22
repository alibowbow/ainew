// 21 December announcements, verified on 22 December in Korea.
function applyWeekly20261222(models,metrics,rows,snapshots){
  const checkedAt='2026-12-22', date='2026-12-21';
  const voyager='https://openai.com/index/voyager/';
  const adaCard='https://deploymentsafety.openai.com/gpt-ada';
  const release='https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6';
  const card='https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card';
  const api='https://platform.claude.com/docs/en/';
  const aa='https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index';
  const hle='https://artificialanalysis.ai/evaluations/hle-diamond';
  const gdp='https://gdpx.semianalysis.com/';
  const ada='gpt-ada',opus='claude-opus-5-6',sonnet='claude-sonnet-5-6';
  function register(m){
    const record={recordType:'model',current:true,checkedAt,date,announcementDate:date,
      releaseDate:null,previewDate:null,apiDate:null,weightsDate:null,sourceStatus:'official',
      category:'reasoning',region:'US',regionTags:[],params:'비공개',scores:{},...m};
    const i=models.findIndex(x=>x.id===m.id);
    if(i<0)models.push(record);else models[i]=record;
  }
  register({id:ada,name:'GPT-Ada',provider:'OpenAI',family:'GPT-Ada',previewDate:date,
    context:'미공개',modality:'텍스트 · 이미지 · 오디오 → 텍스트',
    accessType:'research-only',access:'OpenAI Voyager 초청제',license:'OpenAI 기업 프리뷰 약관',
    preview:'선정된 기업·연구기관 대상입니다. Codex, OpenAI API 및 파트너 플랫폼을 통한 제공 계획이 발표됐습니다. 일반 API 개시일은 미정입니다.',
    highlight:'Voyager 한정 프리뷰 · 칩 설계, 소프트웨어 최적화와 물리학 연구',
    aliases:['GPT Ada','GPT에이다','GPT 에이다','지피티 에이다','보이저'],
    source:voyager,sourceLabel:'OpenAI · Voyager',sources:[voyager,adaCard,'https://openai.com/index/gpt-ada-physics/'],
    apiPricing:{status:'no-public-rate',checkedAt,source:voyager,note:'Voyager 참여 기관을 위한 공개 토큰 단가는 확인되지 않았습니다.'},
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:gdp,aaStatus:'unconfirmed',
      note:'GDPx 전체 11개 분야와 칩 설계 부문을 구분합니다. GPQA Diamond는 OpenAI가 도구 없이 측정한 결과입니다.'}});
  for(const [id,line,input,highlight] of [
    [opus,'Opus',4,'장시간 에이전트 코딩, 대규모 리팩터링과 도면·화면 분석'],
    [sonnet,'Sonnet',2,'버그 수정과 반복적인 도구 호출, 대량 문서·데이터 분석']
  ]){
    const source=api+'models/'+id.slice(7)+'/overview';
    const label=line==='Opus'?'오퍼스':'소넷';
    register({id,name:'Claude '+line+' 5.6',provider:'Anthropic',family:'Claude 5.6',releaseDate:date,apiDate:date,
      modality:'텍스트 · 이미지 → 텍스트',context:'1M 토큰 · 최대 출력 128K 토큰',
      aliases:[label+' 5.6','클로드 '+label+' 5.6',line+' 5.6','Claude 5.6'],
      accessType:'api-only',access:line==='Opus'?'Claude 유료 플랜 · Claude API':'Claude 무료 기본 모델 · 유료 플랜 · Claude API',
      license:'Anthropic 독점 서비스 약관',highlight,apiModelId:id,
      source:release,sourceLabel:'Anthropic · Claude Opus 5.6 및 Sonnet 5.6 출시',sources:[release,source,api+'release-notes/overview',card],
      apiPricing:{status:'verified',tier:'Claude API 기본 요금',unit:'100만 토큰',currency:'USD',checkedAt,source,
        rates:[{label:'입력',amount:input},{label:'출력',amount:input*5},{label:'캐시 읽기',amount:input/20},
          {label:'5분 캐시 쓰기',amount:input*1.25},{label:'1시간 캐시 쓰기',amount:input*2}],
        note:'적응형 추론이 항상 켜져 있으며 기본 강도는 medium입니다. Batch API는 입력·출력 요금을 50% 할인합니다.'},
      benchmarkReview:{checkedAt,scope:'benchmark-only',source:card,aaStatus:'verified',
        note:'AA 지능 지수는 기본 폴백을 허용한 독립 평가입니다. Anthropic의 HLE-Diamond 전체 1,000문항은 Opus 5.5가 채점하므로 AA 결과와 별도로 표시합니다.'}});
  }

  // AA chart extracts. Columns are model, setting, v5.1 integer, HLE full, HLE reasoning.
  // A missing chart value stays null. Sonnet index values are AA runs quoted in §8.3.
  const sample=[
    ["claude-opus-5-6","Max, Default Fallback",65,75.9,82.2],
    ["claude-opus-5-6","Xhigh, Default Fallback",62,null,null],
    ["claude-fable-5-2","Max, Default Fallback",62,80.2,85.6],
    ["gpt-6-3-astra","Max",61,73.9,86.6],
    ["gemini-4-neon","Xhigh",59,71.3,82.2],
    ["claude-sonnet-5-6","Max, Default Fallback",59,null,null],
    ["claude-sonnet-5-6","Xhigh, Default Fallback",57,null,null],
    ["claude-opus-5-5","Max, Default Fallback",55,67.9,78],
    ["gemini-4-carbon","High",55,69.1,79.6],
    ["gemini-helium","Xhigh",55,64.7,76.8],
    ["gpt-6-2-sol","Max",54,64,78.6],
    ["claude-sonnet-5-5","Max, Default Fallback",52,53.3,68],
    ["gpt-6-1-terra","Max",47,47.3,65.4],
    ["muse-wonder-full","Max",46,48.5,61.2],
    ["kimi-k3-1-pro","",43,37.3,44.8],
    ["minimax-m4","Max",43,43.7,52.2],
    ["muse-wonder","Max",40,39,50.4],
    ["qwen4-max","",39,44.9,52.4],
    ["deepseek-v4-1-flash-1214","Max",38,33.1,43.8],
    ["glm-5-4","Max",37,36.9,49.4],
    ["muse-ember-1-1","Max",37,29,41.8],
    ["mistral-5-flash-preview","Max",37,32.7,47.4],
    ["amazon-ergo-1-0","",35,20.5,26.8],
    ["claude-haiku-5-5","Max, Default Fallback",34,29.6,44.8],
    ["grok-4-7","Xhigh",34,23.2,31],
    ["hy4","",32,32.7,42.8],
    ["muse-glimmer-1-5","Xhigh",31,24.7,37.8],
    ["inkling-2-small","",28,28.7,38.4],
    ["gpt-6-luna","Max",24,22.2,31],
    ["qwen4-35b-a3b","Xhigh",24,11.1,16.2],
    ["solar-mini-4-5","",23,16.4,21.2],
    ["reflection-beam","",15,12.8,17.8],
    ["nemotron-3-5-super-vl-120b-a12b","",13,8.8,12.2],
    ["claude-fable-5-2","Xhigh, Default Fallback",null,75.8,null],
    ["gpt-6-3-astra","Persistent",null,74.6,88],
    ["k2-horizon-375b-a23b","",null,10.2,14]
  ];
  const boards=[], additions=[];
  function aaBoard(key,cohort,title,column,version,source){
    const index=column===2;
    const comparisonNote=index?'AA가 측정한 v5.1 공개 정수입니다. Sonnet 5.6은 Anthropic 시스템 카드 8.3절의 AA 측정값입니다. 이전 상세 설정은 출처 목록에서 볼 수 있습니다.':
      'Artificial Analysis가 도구 없이 문항당 한 번씩 평가했습니다. Anthropic 자체 평가 및 다른 문항 구성과 분리합니다.';
    boards.push({key,cohort,label:title+' · AA · 2026-12-22 확인',version,source,sourceLabel:'Artificial Analysis',
      unit:index?'점':'%',rankMode:'reference',comparisonNote,
      harness:index?'AA · 9개 평가 공식 지수':'AA · HLE 공식 프롬프트 · GPT-5.6 Luna (medium) 채점',
      tools:index?'세부 평가별 상이':'도구 없음',reasoningBudget:'행별 설정 · 토큰 한도 미공개',
      rows:sample.filter(x=>x[column]!=null).map(x=>[x[0],x[1],null,x[column],null,null,x[column].toFixed(index?0:1)])});
  }
  aaBoard('aaIntelligenceV51','aa-v51-20261222','AA Intelligence Index v5.1',2,'Artificial Analysis Intelligence Index v5.1',aa);
  aaBoard('hleDiamondReasoning','aa-hlediamond-reasoning-20261222','HLE-Diamond · 추론',4,'HLE-Diamond · 추론 500문항 · pass@1',hle);
  aaBoard('hleDiamond','aa-hlediamond-20261222','HLE-Diamond · 전체',3,'HLE-Diamond · 전체 1,000문항 · pass@1',hle);
  const active=boards.slice();

  // GDPx lists official positions even when the default view skips intervening models.
  const gdpx=[
    [ada,'Codex · Persistent',1,33.6],['gpt-6-3-astra','Codex · Persistent',2,29.3],
    ['gpt-6-2-astra','Codex · Max',3,19.3],['claude-fable-5-2','',4,16.4],
    ['claude-opus-5-5','Claude Code',5,11.9],['gpt-6-2-sol','Codex · Max',6,11.5],
    ['gemini-4-neon','Antigravity · Xhigh',8,10.1],['muse-wonder-full','',10,9.0],
    ['claude-sonnet-5-5','',14,8.2],['qwen4-max','Claude Code · Xhigh',15,7.4],
    ['deepseek-v4-1-flash-1214','Claude Code · Max',18,6.5],['kimi-k3-1-pro','Kimi Code · Max',19,6.3],
    ['gpt-6-luna','',23,5.1]
  ];
  additions.push(['gdpx','GDPx v1.0 · 전체','11개 분야에 같은 가중치를 적용한 전문 업무 평가','higher','reasoning'],
    ['gdpxChip','GDPx · 칩 설계','OpenAI가 발표한 칩 설계 부문 점수','higher','reasoning']);
  boards.push({key:'gdpx',cohort:'gdpx-20261221',label:'GDPx v1.0 · 전체 · SemiAnalysis',source:gdp,sourceLabel:'SemiAnalysis · GDPx',
    snapshotDate:date,version:'GDPx v1.0 · 11개 분야 · 206개 과제',unit:'%',harness:'모델별 상이',tools:'과제별 도구',
    reasoningBudget:'기본 8시간 · 일부 과제 단축',comparisonNote:'공식 표 발췌 · 과제당 3회 평균, 분야별 동일 가중치. 순위는 전체 모델 기준입니다.',
    rows:gdpx.map(([id,v,rank,s])=>[id,v,rank,s,null,null,s.toFixed(1)])});
  const provider={publishedAt:date,sourceType:'provider-reported',rankMode:'reference',unit:'%'};
  boards.push({...provider,key:'gdpxChip',cohort:'openai-gdpx-chip-20261221',label:'GDPx · 칩 설계 · OpenAI',
    source:voyager,sourceLabel:'OpenAI · Voyager',version:'GDPx · Chip Design',unit:'점',
    harness:'세부 하니스 미공개',tools:'세부 도구 미공개',reasoningBudget:'행별 설정 · 토큰 한도 미공개',
    comparisonNote:'OpenAI 발표의 칩 설계 부문입니다. 11개 분야의 평균과 구분합니다.',
    rows:[[ada,'Persistent',null,37.1],['claude-fable-5-2','Max',null,15.6]]});
  boards.push({...provider,key:'gpqa',cohort:'openai-ada-gpqa-20261221',label:'GPQA Diamond · OpenAI · GPT-Ada 시스템 카드',
    source:adaCard,sourceLabel:'OpenAI · GPT-Ada 표 2',version:'GPQA Diamond · 198문항 · accuracy',
    harness:'OpenAI · 4지선다 · 제품 안전장치 미적용',tools:'도구 없음',reasoningBudget:'GPT-Ada는 시험한 추론 강도 중 최고값 · 세부 한도 미공개',
    comparisonNote:'OpenAI 시스템 카드 표 2의 비교값입니다. AA 독립 평가와 분리합니다.',
    rows:[['gpt-5',85.7],['gpt-5-5',93.6],['gpt-6-astra',96],['gpt-6-1-terra',93.6],['gpt-6-2-sol',96],
      ['gpt-6-2-astra',97],['gpt-6-3-astra',96.6],[ada,96.97]].map(([id,s])=>[id,'OpenAI · 무도구',null,s,null,null,s.toFixed(id===ada?2:1)])});

  // System card §8. Scores follow the listed Claude order. Earlier runs are only
  // included where the paper supplies comparable conditions or a common rerun.
  const claudes=[opus,sonnet,'claude-opus-5-5','claude-sonnet-5-5','claude-fable-5-2'];
  const offline='오프라인 터미널 · 고정 웹 자료', shell='Claude Code --bare · 기본 폴백 허용 · 1M 문맥 압축';
  function reported(key,title,section,values,harness,tools,options={}){
    const {name,domain,effort='Max',budget='토큰 한도 미공개',unit='%',note='',errors=[],slug=key}=options;
    if(name)additions.push([key,name,title,'higher',domain]);
    boards.push({...provider,key,cohort:'anthropic-56-'+slug+'-20261221',label:title+' · Claude 5.6 시스템 카드',
      version:title,source:card,sourceLabel:'Anthropic · §'+section,harness,tools,unit,reasoningBudget:budget,
      comparisonNote:(note?note+' ':'')+'시스템 카드에 공개된 설정별 참고값입니다. 다른 실행 환경과 합산하지 않습니다.',
      rows:values.map((s,i)=>[claudes[i],Array.isArray(effort)?effort[i]:effort,null,s,errors[i],null,s.toFixed(unit==='%'?1:0)])});
  }
  reported('frontierCode20','FrontierCode 2.0 Main','8.4',[57.6,52.1,47.3,42.2,50.2],
    'Cognition · 132과제 · mean@5','인터넷 연결 컨테이너',{effort:['Xhigh','Xhigh','Max','Max','Xhigh'],note:'각 모델의 최고 점수 설정입니다. 5.6 두 모델은 폴백 없이 실행했습니다.'});
  reported('terminal41','Terminal-Bench 4.1 · Anthropic','8.5',[73,67.9],shell+' · 66과제 × 10회',offline,
    {errors:[1.7,1.8],note:'±는 시행별 표준오차입니다. 폴백이 발생한 시행 비율은 Opus 13.5%, Sonnet 6.2%입니다.'});
  reported('terminalScience01','Terminal-Bench-Science 0.1','8.6',[79.3,74.9],shell+' · 70과제 × 10회',offline,
    {errors:[4,4.4],note:'±는 과제 단위로 집계한 표준오차입니다.'});
  reported('cursorBench41','CursorBench 4.1','8.7',[63.9,58.9],'Cursor 운영 에이전트 · 폴백 시행 제외','Cursor 에이전트 도구',
    {name:'CursorBench 4.1',domain:'coding'});
  const judge='Anthropic · Opus 5.5 채점 · 자동 추론 · 폴백 허용 · 문맥 압축 없음';
  reported('hleDiamond','HLE-Diamond · 전체 1,000문항 · 무도구','8.11.1',[78.5,69.3],judge,'도구 없음',
    {budget:'문항당 980K · 출력 최대 512K · 요청당 최대 128K',note:'AA의 무도구 평가와 채점 모델이 다릅니다.'});
  reported('hleDiamondTools','HLE-Diamond · 전체 1,000문항 · 도구 사용','8.11.1',[90.2,84.3],judge,'웹 검색·조회, 도구 호출, 코드 실행',
    {name:'HLE-Diamond · 도구 사용',domain:'reasoning',budget:'문항당 980K',note:'HLE 관련 정답 출처를 차단하고 정답 기록을 검토했습니다.'});
  for(const tools of [false,true]){
    const mode=tools?'도구 사용':'무도구';
    const math='ArXivMath · 2026-11 · '+mode;
    reported(tools?'arxivMathNovTools':'mathArenaArxiv202611',math,'8.8',tools?[96.4,93.9]:[92.9,86.7],
      'Anthropic · 49문항 × 4회 · 안전 분류기 미적용',tools?'오프라인 코드 실행':'도구 없음',
      {name:tools?math:null,domain:'reasoning',note:'제품 사용 환경과 차이가 있습니다.'});
    const cad='BenchCAD 2.1 · '+mode;
    reported(tools?'benchCad21Tools':'benchCad21',cad,'8.13.2',tools?[91.4,82,65.3,60.9,83.5]:[89.5,64.5,49,46.8,75.4],
      'Anthropic · Core 100문항 · 공식 부분점수 채점',tools?'셸, 파일 편집, 이미지 확대':'도구 없음 · 렌더링 결과 피드백',
      {name:cad,domain:'vision',budget:tools?'회차·총 토큰 제한 없음':'최대 60회 · 출력 500K'});
  }
  for(const strict of [false,true]){
    reported(strict?'osWorld21Binary':'osWorld21Partial','OSWorld 2.1 · offline · '+(strict?'strict':'partial'),'8.13.3',
      strict?[57.6,56.1,54.1,48.8,56.3]:[89.9,89.1,87.2,84,89.6],
      'Ubuntu · 1080p · 82과제 × 5회 · pass@1 · 폴백 없음','오프라인 화면, 마우스, 키보드',
      {budget:'최대 500턴',note:'수정된 채점기로 다시 평가했습니다. 82문항 중 최소 22문항에서 채점 코드 또는 정답의 학습 데이터 유입이 보고됐습니다.'});
  }
  reported('roboDojoSimSuccess','RoboDojo Sim · Anthropic','8.13.4',[82.2,59.6,39.4,37.6,64.9],
    'Anthropic 자체 하니스 · 41과제 × 10개 배치','카메라 입력 · 로봇 제어 도구',{note:'공식 42과제 시뮬레이션과 분리합니다.'});
  reported('harveyLab20','Harvey LAB 2.0','8.14.2',[2219,2109],'Harvey AI · 100과제 · 쌍대 선호','고정 웹 자료',
    {name:'Harvey LAB 2.0 · Elo',domain:'agent',unit:' Elo',errors:[22,23]});
  reported('gdpvalAa21','GDPval-AA v2.1','8.14.3',[1766,1801],'AA · 220과제 · 44직종','세부 도구 미공개',{unit:' Elo'});
  reported('aaBriefcase11','AA-Briefcase v1.1','8.14.4',[1758,1733],'AA · 루브릭과 쌍대 평가','세부 도구 미공개',{unit:' Elo'});
  reported('zapierAutomation15','AutomationBench 1.5 · pass^5','8.14.5',[63,50],'Zapier · 비공개 100과제 × 5회 · 폴백 없음',
    '업무 자동화 도구',{name:'AutomationBench 1.5 · Zapier',domain:'agent',note:'한 과제를 다섯 번 모두 성공한 경우만 통과합니다.'});
  for(const adjusted of [false,true]){
    reported(adjusted?'healthBenchProfessional':'healthProRaw','HealthBench Professional · '+(adjusted?'길이 보정':'원점수'),
      '8.15.2',adjusted?[73.9,73.6]:[76.7,76.1],'AA · 525문항 × 4회 · 루브릭 채점','세부 도구 미공개',
      {name:adjusted?null:'HealthBench Professional · 원점수',domain:'agent'});
  }
  applyBenchPack({checkedAt,metrics:additions,boards},models,metrics,rows,snapshots);
  // Only this pack's own cohorts: later packs checked the same day must not be rewritten on a replay.
  const own=new Set(boards.map(b=>b.cohort));

  const byGdp=new Map(gdpx.map(([id,v])=>[id,v.split(' · ')]));
  for(const r of rows){
    if(r.checkedAt!==checkedAt||!own.has(r.cohort))continue;
    if(r.cohort==='gdpx-20261221'){
      const [harness,effort]=byGdp.get(r.modelId);
      r.harness=harness||'세부 하니스 미공개';
      r.reasoningBudget=(effort||'강도 미공개')+' · '+r.reasoningBudget;
    }else if(r.cohort==='aa-v51-20261222'&&r.modelId===sonnet){
      r.source=card;
      r.sourceLabel='AA 독립 평가 · Anthropic §8.3 인용';
      r.publishedAt=date;
      r.reasoningBudget=r.modelVariant+' · 토큰 한도 미공개';
    }else if(r.modelVariant&&r.benchmark!=='gpqa'){
      r.reasoningBudget=r.modelVariant+' · '+r.reasoningBudget;
    }
  }
  const updated=new Map(active.map(b=>[b.key,{key:b.key,cohort:b.cohort,title:b.label.split(' · AA')[0],
    date:checkedAt,checkedOnly:true,source:b.source,unit:b.unit}]));
  globalThis.CURRENT_BENCHMARKS_ACTIVE=globalThis.CURRENT_BENCHMARKS_ACTIVE.map(b=>updated.get(b.key)||b);
  const seen=new Set();
  const best=sample.filter(([id,,score])=>score!=null&&!seen.has(id)&&seen.add(id)).slice(0,20);
  Object.assign(AA_CURRENT,{version:'v5.1',checkedAt,leaderboard:aa,newIds:[opus,sonnet],
    models:best.map(([id,v,s])=>[id,models.find(m=>m.id===id).name,v,s])});
}
