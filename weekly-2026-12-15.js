/* Official-source review: 2026-12-14–2026-12-15, checked 2026-12-15 KST.
 * Dates stay separate milestones; unlike benchmark conditions never share a rank.
 * 2026-12-14 releases (DeepSeek 1214, Kling 4.5, MiniMax M4 Highspeed, Suno v6.1,
 * Fish Audio Realtime1-Mini, Seed3D 3.0, SenseNova 6.9 Flash) were published after the
 * December 14 review and are registered here with their first-party sources.
 */
function applyWeekly20261215(models, metrics, rows, snapshots) {
  const checkedAt='2026-12-15';
  const src={
    openai:'https://openai.com/index/introducing-gpt-6-3-astra/',
    openaiDocs:'https://developers.openai.com/api/docs/models/gpt-6.3-astra',
    openaiSafety:'https://deploymentsafety.openai.com/gpt-6-3-astra',
    openaiLaw:'https://openai.com/index/astra-law-6-2/',
    valsMigration:'https://www.vals.ai/benchmarks/code-migration-v1-1',
    terminal:'https://hub.harborframework.com/orgs/terminal-bench/datasets/terminal-bench?tab=leaderboard',
    arenaWeb:'https://arena.ai/leaderboard/code/webdev',
    aaAstra:'https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence',
    aaModel:'https://artificialanalysis.ai/models/gpt-6-3-astra',
    deepseek:'https://api-docs.deepseek.com/updates/',
    deepseekCard:'https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214',
    deepseekPricing:'https://api-docs.deepseek.com/quick_start/pricing/',
    fish:'https://fish.audio/blog/fish-audio-realtime1-mini/',
    fishLicense:'https://github.com/fishaudio/fish-realtime/blob/main/LICENSE',
    fishCard:'https://huggingface.co/fishaudio/realtime1-mini-thinker',
    fishAtd:'https://huggingface.co/fishaudio/realtime1-mini-atd',
    minimaxPricing:'https://platform.minimax.io/docs/pricing/overview',
    kling:'https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access',
    suno:'https://suno.com/blog/v6-1-and-v6-1-wild-crisper-vocals-more-control-and-bigger-exploration',
    seed3d:'https://seed.bytedance.com/zh/blog/%E7%BB%86%E8%8A%82%E6%9B%B4%E6%B8%85%E6%99%B0-%E7%94%9F%E6%88%90%E6%9B%B4%E5%8F%AF%E6%8E%A7-seed3d-3-0-%E6%AD%A3%E5%BC%8F%E5%8F%91%E5%B8%83',
    sensenova:'https://x.com/SenseTime_AI/status/2132476772667343016',
    sensenovaPortal:'https://platform.sensenova.ai/',
    inkling:'https://thinkingmachines.ai/news/inkling-2-mini-base/',
    inklingCard:'https://huggingface.co/thinkingmachines/Inkling-2-Mini-Base',
    mai:'https://x.com/MicrosoftAI/status/2131059553689280603',
    nanbeige:'https://huggingface.co/Nanbeige/Nanbeige4.3-3B',
    dexter:'https://huggingface.co/SteelmanLabs/Dexter-1-0.8B',
    agnes:'https://x.com/agnesai_sapiens/status/2130592658112340330'
  };
  function upsert(list,value,key){const old=list.find(item=>key(item)===key(value));if(old)Object.assign(old,value);else list.push(value);}
  function model(value){
    const v=Object.assign({current:true,checkedAt,date:value.releaseDate||value.previewDate||value.weightsDate||value.announcementDate||'',announcementDate:null,releaseDate:null,previewDate:null,apiDate:null,weightsDate:null,scores:{},sourceStatus:'official',recordType:'model',regionTags:[],accessType:'api-only',license:'제공사 서비스 약관',sources:[value.source],apiPricing:{status:'unverified',checkedAt,source:value.source,note:'공식 고정 단가를 확인하지 못했습니다.'},benchmarkReview:{checkedAt,scope:'benchmark-only',source:value.source,aaStatus:'unconfirmed',note:'공식 조건과 수치가 모두 확인된 평가만 등록했습니다.'}},value);
    const i=models.findIndex(x=>x.id===v.id);if(i<0)models.push(v);else models[i]=v;
  }
  function metric(key,name,description,direction='higher'){metrics[key]=Object.assign({},metrics[key]||{},{key,name,description,direction,rankable:false});}
  function add(value){
    const v=Object.assign({checkedAt,evaluationDate:null,snapshotDate:null,publishedAt:null,rankMode:'reference',sourceType:'provider-reported',tools:'도구 없음',reasoningBudget:'세부 추론 예산 미공개',comparisonNote:'동일 출처·버전·하니스 안에서만 비교합니다.'},value);
    const key=x=>[x.modelId,x.benchmark,x.cohort,x.modelVariant||''].join('|');
    const i=rows.findIndex(x=>key(x)===key(v));if(i<0)rows.push(v);else rows[i]=v;
  }
  function pricing(source,entries,note,tier='OpenAI Standard'){
    return {status:'verified',currency:'USD',unit:'100만 토큰',tier,checkedAt,source,rates:entries.map(([label,amount])=>({label,amount})),note};
  }

  /* ---------------------------------------------------------------- OpenAI GPT-6.3 Astra */
  model({
    id:'gpt-6-3-astra',name:'GPT-6.3 Astra',family:'GPT-6 Astra',provider:'OpenAI',region:'US',category:'reasoning',
    announcementDate:'2026-12-11',releaseDate:'2026-12-11',apiDate:'2026-12-11',
    access:'ChatGPT · Codex · OpenAI API · Google Cloud',accessType:'api-only',license:'OpenAI 서비스·API 약관',
    params:'gpt-6.3-astra · LOW / MEDIUM / HIGH / XHIGH / MAX · Persistent',
    context:'1,050,000 · 최대 입력 922,000 · 최대 출력 128,000 · 지식 컷오프 2026-05-18',
    modality:'텍스트 · 이미지 · 오디오 · 영상 → 텍스트 · 코드',
    highlight:'오디오·영상을 도구 없이 직접 읽고, 최대 24시간 작업하는 Persistent 모드를 더한 최신 Astra',
    source:src.openai,sourceLabel:'OpenAI GPT-6.3 Astra 공식 발표',
    sources:[src.openai,src.openaiDocs,src.openaiSafety,src.openaiLaw,src.valsMigration],
    apiPricing:pricing(src.openaiDocs,[
      ['입력',8],['캐시 입력',0.4],['캐시 쓰기 (30분)',10],['출력',40],
      ['장문 입력 (272K 초과)',16],['장문 캐시 입력 (272K 초과)',0.8],['장문 출력 (272K 초과)',60]
    ],'입력 272K 초과 요청은 전체 요청에 장문 단가가 적용됩니다. Batch는 Standard의 절반, Fast 모드는 두 배입니다.'),
    benchmarkReview:{
      checkedAt,scope:'benchmark-only',source:src.aaModel,aaStatus:'verified',
      note:'Artificial Analysis v5.0.2 리더보드 2위(64)와 설정별 점수, Terminal-Bench 4.1.1 공식 보드, Code Arena WebDev를 각각 다른 조건의 표로 등록했습니다.'
    },
    updates:[
      {date:'2026-12-14',note:'Terminal-Bench 4.1.1 공식 보드에 Codex max 68.2%(#2)로 등록',source:src.terminal},
      {date:'2026-12-14',note:'Code Arena WebDev 1,951 Elo(#2와 133점 차) 1위',source:src.arenaWeb},
      {date:'2026-12-15',note:'AA Intelligence Index v5.0.2 64점(#2), Max 과제당 $6.13',source:src.aaAstra}
    ],
    note:'12월 11일 ChatGPT·Codex·API 출시. 오디오·영상은 입력 전용이며 출력은 텍스트입니다. Persistent 모드는 Codex 설정과 Responses API에서 켭니다.'
  });

  /* ------------------------------------------------------- OpenAI launch table (9 benchmarks) */
  metric('valsCodeMigration11','Vals Code Migration v1.1','Vals AI가 공개한 언어 이전(code migration) 에이전트 평가.');
  metric('harveyLegalAa11','Harvey Legal Agent Benchmark-AA v1.1','Harvey와 AA가 만든 다단계 법률 과제 평가.');
  metric('juliusDeepFinance','Julius DeepFinance','Julius가 공개한 딜 분석(재무 모델링) 평가.');
  metric('dataScienceInternal','Data Science (internal)','OpenAI 내부 비즈니스 데이터 분석 평가.');
  metric('osworld21','OSWorld V2.1','실제 데스크톱 환경에서의 컴퓨터 조작 성공률.');
  metric('swesweep','SWE-sweep','소프트웨어 엔지니어링 수정 과제 묶음.');
  metric('thuResearchMath','THU-ResearchMath','칭화대가 만든 연구 수준 수학 65문항(비공개).');
  metric('aaS2Sv21','AA Speech-to-Speech v2.1','Artificial Analysis 음성 대 음성 종합 지수.');
  metric('bigBenchAudio','Big Bench Audio','AA 음성 대화 평가의 오디오 추론 항목.');
  metric('tauVoice20','τ-Voice 2.0','전화·도구 호출 중심 음성 에이전트 평가.');

  const launchCohort='openai-gpt63-launch-20261211';
  const launchLabel='OpenAI GPT-6.3 Astra 공식 출시 표';
  const launchModels=[['gpt-6-3-astra','medium effort'],['claude-opus-5-5','제공사 비교 열'],['claude-fable-5-2','제공사 비교 열'],['gemini-4-neon','제공사 비교 열']];
  const launchTable={
    valsIndex23:[['71.7','$15.94'],['68.6','$24.93'],['70.4','$17.93'],['69.8','$7.36']],
    aaIntelligence502:[['64.0','$6.13'],['59.1','$10.04'],['64.8','$26.54'],['61.5','$6.44']],
    terminal41:[['67.3','$4.40'],['65.8','$14.30'],['65.8','$49.98'],['61.2','$5.82']],
    frontierCodeAa20:[['48.4','$7.78'],['46.9','$13.46'],['48.8','$43.37'],['44.4','$8.65']],
    valsCodeMigration11:[['89.6','$46.77'],['80.5','$72.30'],['85.8','$68.68'],['75.8','$18.09']],
    terminalScience01:[['78.9','$10.28'],['63.3','$23.21'],['74.6','—'],['70.5','—']],
    harveyLegalAa11:[['17.5','$13.22'],['4.2','$17.93'],['7.2','$39.84'],['5.8','$7.57']],
    juliusDeepFinance:[['64.7','$5.99'],['54.8','$8.63'],['62.0','$37.77'],['—','—']],
    dataScienceInternal:[['51.0','$13.83'],['38.9','$15.74'],['43.5','$42.31'],['45.7','$5.24']]
  };
  const launchVersion={
    valsIndex23:'Vals Index v2.3',aaIntelligence502:'AA Intelligence Index v5.0.2',terminal41:'Terminal-Bench 4.1',
    frontierCodeAa20:'FrontierCode-AA 2.0',valsCodeMigration11:'Vals Code Migration v1.1',
    terminalScience01:'Terminal-Bench-Science 0.1',harveyLegalAa11:'Harvey Legal Agent Benchmark-AA v1.1',
    juliusDeepFinance:'Julius DeepFinance Deal analysis',dataScienceInternal:'Data Science (internal)'
  };
  const launchTools={
    valsIndex23:'전문 업무 agent',aaIntelligence502:'AA 공식 harness',terminal41:'터미널 agent',
    frontierCodeAa20:'코딩 agent',valsCodeMigration11:'코드 이전 agent',terminalScience01:'과학 터미널 agent',
    harveyLegalAa11:'법률 문서·검색 agent',juliusDeepFinance:'재무 분석',dataScienceInternal:'데이터 분석 agent'
  };
  for(const [benchmark,pairs] of Object.entries(launchTable)){
    pairs.forEach(([scoreText,cost],index)=>{
      const [modelId,modelVariant]=launchModels[index];
      if(scoreText==='—')return;
      add({
        modelId,modelVariant,benchmark,score:Number(scoreText),unit:benchmark==='aaIntelligence502'?' index':'%',
        cohort:launchCohort,cohortLabel:launchLabel,source:src.openai,sourceLabel:'OpenAI GPT-6.3 Astra 공식 출시',
        publishedAt:'2026-12-11',benchmarkVersion:launchVersion[benchmark],
        harness:index===0?'OpenAI launch harness':'OpenAI이 인용한 제공사·AA 평가',
        tools:launchTools[benchmark]+' · '+cost+'/task',
        reasoningBudget:index===0?(benchmark==='juliusDeepFinance'?'medium effort · 세부 예산 미공개':'medium effort · 절대 토큰 예산 미공개'):'비교 열 · 설정 미공개',
        comparisonNote:'OpenAI 출시 표의 비교 열입니다. 같은 표 안에서만 비교하고 다른 출처의 같은 이름 점수와 합치지 않습니다.'
      });
    });
  }

  /* --------------------------------------------------------- Terminal-Bench 4.1.1 (12-14) */
  const terminalCohort='terminal41-official-20261214';
  const terminalVersion='Terminal-Bench 4.1.1 · 66 tasks · revision 6 · 2026-12-14 게시';
  const terminalRows=[
    ['copilot-fusion','Max · Copilot Fusion',1,71.2,2.9,'GitHub Copilot · router','3.3B tokens · $2.0k'],
    ['gpt-6-3-astra','Max · Codex',2,68.2,2.1,'Codex','1.5B tokens · $1.7k'],
    ['claude-opus-5-5','Max · Claude Code',3,65.8,3.1,'Claude Code','8.0B tokens · $4.7k'],
    ['claude-fable-5-2','Max · Claude Code',3,65.8,2.8,'Claude Code','15.7B tokens · $16.5k'],
    ['gemini-4-carbon','High · Antigravity CLI',5,64.5,3.2,'Antigravity CLI','3.8B tokens · $1.4k'],
    ['claude-sonnet-5-5','Max · Claude Code',6,63.9,3.0,'Claude Code','19.4B tokens · $7.3k'],
    ['gpt-6-2-astra','Max · Codex',7,62.1,2.3,'Codex','1.1B tokens · $1.4k'],
    ['gpt-6-2-sol','Max · Codex',8,61.5,2.8,'Codex','1.1B tokens · $349.16'],
    ['gemini-4-neon','Xhigh · Antigravity CLI',9,61.2,2.8,'Antigravity CLI','3.2B tokens · $1.9k'],
    ['gpt-6-1-sol','Max · Codex',10,60.9,3.0,'Codex','1.5B tokens · $634.24'],
    ['gpt-6-astra','Max · Codex',11,60.3,2.8,'Codex','1.5B tokens · $3.3k'],
    ['kimi-k3-1-pro','Max · Claude Code',12,59.7,4.2,'Claude Code','3.2B tokens · $1.1k'],
    ['claude-fable-5-1','Xhigh · Claude Code',13,57.6,3.3,'Claude Code','2.3B tokens · $4.9k'],
    ['gemini-4-hydrogen','High · Antigravity CLI',14,56.4,3.0,'Antigravity CLI','3.6B tokens · $784.24'],
    ['gemini-4-argon','High · Antigravity CLI',15,55.5,2.8,'Antigravity CLI','2.8B tokens · $1.1k'],
    ['claude-opus-5','Xhigh · Claude Code',16,53.3,3.1,'Claude Code','6.9B tokens · $6.1k'],
    ['gpt-6-1-terra','Max · Codex',16,53.3,3.1,'Codex','8.5B tokens · $874.44'],
    ['gpt-6-sol','Max · Codex',18,50.3,3.2,'Codex','5.0B tokens · $1.5k'],
    ['muse-wonder','Xhigh · Muse Code',20,47.0,3.8,'Muse Code','5.5B tokens · $2.5k'],
    ['qwen4-max','Xhigh · mini-swe-agent',21,45.2,3.5,'mini-swe-agent','11.6B tokens · $1.3k'],
    ['glm-5-4','Max · Claude Code',23,44.2,3.4,'Claude Code','4.0B tokens · $1.5k'],
    ['claude-haiku-5-5','Max · Claude Code',25,40.0,3.6,'Claude Code','12.1B tokens · $952.47'],
    ['deepseek-v4-1-flash-1017','Max · Claude Code',27,38.5,3.8,'Claude Code','8.2B tokens · $184.89'],
    ['hy4','Max · Claude Code',29,37.9,3.5,'Claude Code','5.3B tokens · $347.60'],
    ['amazon-ergo-1-0','Max · mini-swe-agent',31,33.9,3.8,'mini-swe-agent','25.1B tokens · $1.7k']
  ];
  terminalRows.forEach(([modelId,modelVariant,rank,score,uncertainty,harness,cost])=>add({
    modelId,modelVariant,benchmark:'terminal41',score,uncertainty,officialRank:rank,unit:'%',rankMode:'official',
    cohort:terminalCohort,cohortLabel:'Terminal-Bench 4.1.1 공식 리더보드 · 2026-12-14',
    source:src.terminal,sourceLabel:'Terminal-Bench 공식 Harbor 리더보드',sourceType:'independent-leaderboard',
    snapshotDate:'2026-12-14',benchmarkVersion:terminalVersion,harness,tools:'격리 터미널 · '+cost,
    reasoningBudget:modelVariant+' · '+cost,
    comparisonNote:'공식 보드의 모델·하니스 조합을 그대로 옮겼습니다. 같은 모델이라도 하니스가 다르면 별도 행이며, 12월 12일 이전 보드 행과 합치지 않습니다.'
  }));

  /* --------------------------------------------------------- Code Arena WebDev (12-14) */
  const webdevCohort='code-arena-webdev-20261214';
  const webdevRows=[
    ['gpt-6-3-astra','Max',1,1951,22,'$9.40'],
    ['claude-opus-5-5','Max',2,1818,10,'$8.94'],
    ['claude-fable-5-2','xHigh',3,1817,13,'$12.17'],
    ['gpt-6-2-astra','Max',4,1774,11,'$5.45'],
    ['claude-sonnet-5-5','xHigh',5,1771,8,'$3.08'],
    ['gpt-6-astra','Max',6,1765,8,'$9.55'],
    ['gemini-4-carbon','High',7,1759,10,'$3.12'],
    ['gemini-4-neon','xHigh',8,1757,10,'$2.44'],
    ['gpt-6-2-sol','Max',9,1754,11,'$1.48'],
    ['gpt-6-1-sol','Max',10,1749,8,'$1.80'],
    ['claude-fable-5-1','Max',11,1743,7,'$11.62'],
    ['qwen4-max','xHigh',12,1741,13,'$1.64'],
    ['minimax-m4','default',13,1733,13,'$1.05'],
    ['mai-code-2-1','default',14,1726,25,'$0.34'],
    ['muse-wonder-full','Max',15,1722,15,'—']
  ];
  webdevRows.forEach(([modelId,modelVariant,rank,score,uncertainty,cost])=>add({
    modelId,modelVariant,benchmark:'webDevArena',score,uncertainty,officialRank:rank,unit:' Elo',rankMode:'official',
    cohort:webdevCohort,cohortLabel:'Code Arena · WebDev · 2026-12-14',
    source:src.arenaWeb,sourceLabel:'Arena 공식 Code WebDev 리더보드',sourceType:'independent-leaderboard',
    snapshotDate:'2026-12-14',benchmarkVersion:'Code Arena WebDev · 172 models · 누적 1,120,267표',
    harness:'블라인드 사용자 선호 투표',tools:'웹 개발 agent · 과제당 '+cost,
    reasoningBudget:modelVariant+' · 세부 토큰 예산 미공개',
    comparisonNote:'Arena가 표시한 순위·95% 신뢰구간·과제당 비용입니다. 12월 13일 부분 스냅샷과 누적 표본이 달라 별도 코호트로 둡니다.'
  }));

  /* --------------------------------------------------------------- DeepSeek 1214 (12-14) */
  const dsCohort='deepseek-v4-1-flash-1214-20261214';
  const dsLabel='DeepSeek-V4.1-Flash-1214 공식 모델 카드';
  const dsRows=[
    ['terminal41',[['deepseek-v4-1-flash-1214','Claude Code',61.1],['deepseek-v4-1-flash-1017','Claude Code',39.2],['minimax-m4','provider-cited',56.6],['kimi-k3-1-pro','provider-cited',68.2],['gpt-6-2-sol','provider-cited',61.5],['claude-opus-5-5','provider-cited',66.4]],'Terminal-Bench 4.1'],
    ['terminalScience01',[['deepseek-v4-1-flash-1214','Claude Code',46.5],['deepseek-v4-1-flash-1017','Claude Code',11.3],['minimax-m4','provider-cited',42.9],['kimi-k3-1-pro','provider-cited',38.1],['gpt-6-2-sol','provider-cited',67.1],['claude-opus-5-5','provider-cited',63.3]],'Terminal-Bench-Science 0.1'],
    ['swesweep',[['deepseek-v4-1-flash-1214','Claude Code',13.1],['deepseek-v4-1-flash-1017','Claude Code',4.9],['minimax-m4','provider-cited',3.9],['kimi-k3-1-pro','provider-cited',2.9],['gpt-6-2-sol','provider-cited',11.6],['claude-opus-5-5','provider-cited',10.1]],'SWE-sweep'],
    ['osworld21',[['deepseek-v4-1-flash-1214','오프라인 subset 82과제',83.3],['deepseek-v4-1-flash-1017','오프라인 subset 82과제',74.9],['minimax-m4','provider-cited',80.0],['kimi-k3-1-pro','provider-cited',79.6],['gpt-6-2-sol','provider-cited',75.5],['claude-opus-5-5','provider-cited',87.2]],'OSWorld V2.1'],
    ['thuResearchMath',[['deepseek-v4-1-flash-1214','Claude Code',65.7],['deepseek-v4-1-flash-1017','Claude Code',42.7],['minimax-m4','provider-cited',44.3],['kimi-k3-1-pro','provider-cited',53.9],['gpt-6-2-sol','provider-cited',86.2],['claude-opus-5-5','provider-cited',81.3]],'THU-ResearchMath']
  ];
  for(const [benchmark,list,version] of dsRows){
    for(const [modelId,modelVariant,score] of list){
      add({
        modelId,modelVariant,benchmark,score,unit:'%',cohort:dsCohort,cohortLabel:dsLabel,
        source:src.deepseekCard,sourceLabel:'DeepSeek 공식 모델 카드',publishedAt:'2026-12-14',
        benchmarkVersion:version,
        harness:modelId==='deepseek-v4-1-flash-1214'?'Claude Code harness':(modelVariant==='provider-cited'?'다른 제공사 공식 보고 인용':'Claude Code harness'),
        tools:benchmark==='osworld21'?'데스크톱 조작 · 오프라인 subset':'터미널·코드 agent',
        reasoningBudget:'공개 설정 · 세부 토큰 예산 미공개',
        comparisonNote:'DeepSeek 카드가 비교 열로 인용한 값입니다. DeepSeek 자체 수치와 다른 제공사 보고를 열 이름으로 구분했고, 공식 보드 행과 합치지 않습니다.'
      });
    }
  }

  /* --------------------------------------------------------------------- new models 12-14 */
  model({
    id:'deepseek-v4-1-flash-1214',name:'DeepSeek-V4.1-Flash-1214',family:'DeepSeek V4.1',provider:'DeepSeek',
    region:'China',regionTags:['China open weights'],category:'multimodal',
    announcementDate:'2026-12-14',releaseDate:'2026-12-14',apiDate:'2026-12-14',weightsDate:'2026-12-14',
    access:'Open weights · DeepSeek API · Web·App',accessType:'open-source-license',license:'MIT',
    params:'763B · sparse MoE',context:'1M tokens · 최대 출력 256K 이상 권장',
    modality:'텍스트 · 이미지 · 도구 → 텍스트 · 코드',
    highlight:'병렬 도구 호출과 장기 컴퓨터 제어로 실행 시간을 줄인 V4.1 Flash 12월 업데이트',
    source:src.deepseekCard,sourceLabel:'DeepSeek V4.1 Flash 1214 공식 모델 카드',
    sources:[src.deepseekCard,src.deepseek,src.deepseekPricing],
    apiPricing:pricing(src.deepseekPricing,[
      ['입력 · 오프피크',0.15],['출력 · 오프피크',0.6],
      ['입력 · 피크',0.3],['출력 · 피크',1.2],
      ['캐시 적중 · 오프피크',0.003],['캐시 적중 · 피크',0.006]
    ],'가격 변동 없이 `deepseek-flash` 별칭이 최신 버전을 가리킵니다. 피크는 월–금 01:00–04:00·06:00–10:00 UTC.','DeepSeek 피크/오프피크'),
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:src.deepseekCard,aaStatus:'unconfirmed',
      note:'DeepSeek 카드의 Claude Code 하니스 점수와 인용 비교 열을 별도 코호트로 등록했습니다. 공식 Terminal-Bench 보드에는 아직 1214 행이 없습니다.'},
    note:'12월 14일 웹·앱·API 동시 반영. NVIDIA와 Ascend 950DT에서 함께 학습했다고 밝혔습니다. HF 저장소 생성일(12-12)은 출시일이 아닙니다.'
  });
  model({
    id:'fish-audio-realtime1-mini-thinker',name:'Realtime1-Mini-Thinker',family:'Realtime1-Mini',provider:'Fish Audio',
    region:'US',category:'voice',announcementDate:'2026-12-14',releaseDate:'2026-12-14',weightsDate:'2026-12-14',
    access:'Open weights · Hugging Face · 자체 호스팅 full-duplex 파이프라인',accessType:'custom-license',
    license:'Fish Audio Community License v1.1',params:'35B total · 3B active (Qwen3.5-35B-A3B 기반)',
    context:'262K · 320ms 블록 스트리밍',modality:'음성 → 텍스트 · 도구 호출',
    highlight:'통화 음성을 전사 없이 직접 듣고 추론하는 full-duplex 음성 에이전트 두뇌',
    source:src.fish,sourceLabel:'Fish Audio 공식 발표',sources:[src.fish,src.fishCard,src.fishLicense],
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:src.fish,aaStatus:'verified',
      note:'AA Speech-to-Speech v2.1 12월 11일 보드의 프로덕션 엔드포인트 점수를 별도 코호트로 등록했습니다. 가중치 단독 점수가 아닙니다.'},
    note:'자체 호스팅에는 Realtime1-Mini-ATD와 스트리밍 TTS가 함께 필요합니다. 호스팅 API는 Live 3가 음성 출력을 맡습니다.'
  });
  model({
    id:'fish-audio-realtime1-mini-atd',name:'Realtime1-Mini-ATD',family:'Realtime1-Mini',provider:'Fish Audio',
    region:'US',category:'voice',announcementDate:'2026-12-14',releaseDate:'2026-12-14',weightsDate:'2026-12-14',
    access:'Open weights · Hugging Face',accessType:'custom-license',license:'Fish Audio Community License v1.1',
    params:'단일 스트림 턴 검출 모델',context:'320ms 주기 · VAD 미사용',modality:'음성 → 발화 종료 판단',
    highlight:'VAD 없이 320ms마다 발화 종료를 판단하는 스트리밍 턴 검출 모델',
    source:src.fish,sourceLabel:'Fish Audio 공식 발표',sources:[src.fish,src.fishAtd,src.fishLicense],
    note:'영어 실제 대화에서 end-of-turn F1 92.5%, 10개 언어 85.3–92.8%를 제공사가 보고했습니다.'
  });
  model({
    id:'minimax-m4-highspeed',name:'MiniMax-M4-Highspeed',family:'MiniMax M4',provider:'MiniMax',region:'China',category:'llm',
    announcementDate:'2026-12-14',releaseDate:'2026-12-14',apiDate:'2026-12-14',
    access:'MiniMax API (pay-as-you-go)',accessType:'api-only',license:'MiniMax API 약관',
    params:'2.74T total · 66B active',context:'M4와 동일 1M context · 초당 200+ 토큰(제공사 표기)',
    modality:'텍스트 → 텍스트',
    highlight:'같은 M4 성능을 2–3배 빠른 출력으로 제공하는 별도 과금 API 모델',
    source:src.minimaxPricing,sourceLabel:'MiniMax 공식 가격표',
    apiPricing:pricing(src.minimaxPricing,[['입력',1.6],['캐시 읽기',0.1],['출력',6.2]],'M4 표준($0.80/$3.10)의 두 배 단가입니다. 속도 수치는 제공사 표기입니다.','MiniMax pay-as-you-go'),
    note:'12월 3일 MiniMax-M4와 별도 SKU입니다. 가격표에 12월 14일 처음 등장했습니다.'
  });
  model({
    id:'suno-v6-1',name:'Suno v6.1',family:'Suno',provider:'Suno',region:'US',category:'music',
    announcementDate:'2026-12-14',releaseDate:'2026-12-14',access:'Suno 웹·앱 구독자',accessType:'custom-license',
    license:'Suno 서비스 약관',params:'Pro / Premier · 기본',context:'음악 생성 · 스템 분리 개선',
    modality:'텍스트 · 가사 · MIDI → 음악',
    highlight:'보컬 명료도와 대괄호 제작 지시 따르기를 높인 구독자용 음악 모델',
    source:src.suno,sourceLabel:'Suno 공식 발표',
    note:'v6 기반. 스템 간 누출이 줄었고, 듀엣에서 두 목소리 배분이 개선됐다고 밝혔습니다.'
  });
  model({
    id:'suno-v6-1-wild',name:'Suno v6.1-wild',family:'Suno',provider:'Suno',region:'US',category:'music',
    announcementDate:'2026-12-14',releaseDate:'2026-12-14',access:'Suno 웹·앱 구독자',accessType:'custom-license',
    license:'Suno 서비스 약관',params:'Pro / Premier · v6.1-wild',context:'음악 생성 · 멜로디 변주 확대',
    modality:'텍스트 · 가사 · MIDI → 음악',
    highlight:'예측 가능성을 줄이고 회차마다 멜로디 변주를 넓힌 v6.1 파생 모델',
    source:src.suno,sourceLabel:'Suno 공식 발표',
    note:'v6.1과 별도 안정 ID입니다. 실험적 장르에서 차이가 크다고 제공사가 설명했습니다.'
  });
  model({
    id:'kling-4-5-preview',name:'Kling 4.5 Preview',family:'Kling',provider:'Kuaishou Kling',region:'China',category:'video',
    announcementDate:'2026-12-14',previewDate:'2026-12-14',access:'Kling AI 웹 구독자 · 일부 기업·개발자 API · MCP/CLI',
    accessType:'custom-license',license:'Kling 서비스 약관',params:'공개 사양 참조',
    context:'한 번에 최대 45초 · 프롬프트 16,000 토큰 · Draft 480p / Final 1080p',
    modality:'텍스트 · 이미지 → 영상 · 사운드',
    highlight:'한 번의 생성으로 45초 서사 영상을 만드는 프리뷰 영상 모델',
    source:src.kling,sourceLabel:'Kling 공식 발표',
    apiPricing:{status:'verified',currency:'USD',unit:'생성 1초',tier:'Kling 웹·API',checkedAt,source:src.kling,
      rates:[{label:'480p Draft',amount:0.014},{label:'1080p',amount:0.072}],
      note:'제공사가 밝힌 시작 단가입니다. 1080p 제공 파트너 단가는 더 높습니다(Higgsfield $0.104/s, fal $0.197/s).'},
    note:'모바일 앱은 아직 열리지 않은 프리뷰입니다. 정식 버전은 별도 예정입니다.'
  });
  model({
    id:'seed3d-3-0',name:'Seed3D 3.0',family:'Seed3D',provider:'ByteDance Seed',region:'China',category:'3d',
    announcementDate:'2026-12-14',releaseDate:'2026-12-14',access:'Jimeng 웹 (Volcano Engine API 예정)',accessType:'custom-license',
    license:'ByteDance 제품 약관',params:'공개 사양 참조',context:'참조 이미지 1–6장 → 3D · 지오메트리 4K · 텍스처 8K',
    modality:'이미지 → 3D 에셋',
    highlight:'1–6장의 참조 이미지로 4K 지오메트리·8K 텍스처 3D 에셋을 만드는 모델',
    source:src.seed3d,sourceLabel:'ByteDance Seed 공식 발표',
    note:'5단계 디테일과 파트별 편집, 밀폐 표면을 지원합니다. 얼굴과 작은 텍스트는 아직 약하다고 밝혔습니다.'
  });
  model({
    id:'sensenova-6-9-flash',name:'SenseNova 6.9 Flash',family:'SenseNova',provider:'SenseTime',region:'China',category:'multimodal',
    announcementDate:'2026-12-14',releaseDate:'2026-12-14',apiDate:'2026-12-14',
    access:'SenseNova 플랫폼 API (프로모션 한정)',accessType:'api-only',license:'SenseTime 서비스 약관',
    params:'공개 사양 참조',context:'통합 이해·생성 · 3D · Code2Video',modality:'텍스트 · 이미지 → 텍스트 · 이미지 · 3D · 영상',
    highlight:'이해와 생성을 한 모델로 묶고 3D 제작·Code2Video를 붙인 SenseTime 모델',
    source:src.sensenova,sourceLabel:'SenseTime 공식 발표',sources:[src.sensenova,src.sensenovaPortal],
    note:'가중치 공개는 확인되지 않았습니다. 프로모션 토큰 할당은 상시 무료가 아니며, 제공사 벤치마크는 독립 평가가 아닙니다.'
  });
  model({
    id:'inkling-2-mini-base',name:'Inkling 2 Mini Base',family:'Inkling',provider:'Thinking Machines Lab',region:'US',category:'multimodal',
    announcementDate:'2026-12-11',releaseDate:'2026-12-11',weightsDate:'2026-12-11',
    access:'Open weights · Hugging Face · Tinker',accessType:'open-source-license',license:'Apache-2.0',
    params:'26.4B looped MoE · 3.4B active/token · 3회 통과 5.4B',context:'base checkpoint (SFT·RL 이전)',
    modality:'텍스트 · 이미지 → 다음 토큰',
    highlight:'Inkling 2 Mini의 post-training 이전 base 체크포인트',
    source:src.inkling,sourceLabel:'Thinking Machines 공식 발표',sources:[src.inkling,src.inklingCard],
    note:'대화형 어시스턴트가 아니라 원문 이어쓰기를 하는 연구용 모델입니다. 정렬·캐릭터 연구의 출발점으로 공개됐습니다.'
  });
  model({
    id:'mai-code-2-1',name:'MAI-Code-2.1',family:'MAI Code',provider:'Microsoft AI',region:'US',category:'reasoning',
    announcementDate:'2026-12-10',previewDate:'2026-12-10',access:'프리뷰 · Arena 평가 노출 (Copilot·Foundry 미출시)',
    accessType:'custom-license',license:'Microsoft 제품 약관',params:'공개 사양 참조',
    context:'coding agent · 공개 사양 미확인',modality:'텍스트 · 코드 → 코드',
    highlight:'프런티어 근접 성능을 1/10 가격에 겨냥한 Microsoft 코딩 모델 프리뷰',
    source:src.mai,sourceLabel:'Microsoft AI 공식 발표(X)',
    benchmarkReview:{checkedAt,scope:'benchmark-only',source:src.arenaWeb,aaStatus:'unconfirmed',
      note:'Code Arena WebDev 12-14 보드의 1,726 Elo만 등록했습니다. 제공사가 홍보한 벤치마크 수치는 독립 평가가 아니어서 넣지 않았습니다.'},
    note:'12월 10일 X로 예고됐고, 12월 11일 기준 GitHub Copilot·Microsoft Foundry에는 공개되지 않았습니다. Arena에는 코딩 모델로 참여해 있습니다.'
  });
  model({
    id:'nanbeige4-3-3b',name:'Nanbeige4.3-3B',family:'Nanbeige4.3',provider:'Nanbeige',region:'China',regionTags:['China open weights'],category:'llm',
    announcementDate:'2026-12-09',releaseDate:'2026-12-09',weightsDate:'2026-12-09',
    access:'Open weights · Hugging Face',accessType:'open-source-license',license:'Apache-2.0',
    params:'3B · Looped Transformer',context:'Nanbeige4.2-3B 기반',modality:'텍스트 → 텍스트',
    highlight:'on-policy distillation과 RL로 다듬은 3B 루프 트랜스포머',
    source:src.nanbeige,sourceLabel:'Nanbeige 공식 모델 카드'
  });
  model({
    id:'dexter-1-0-8b',name:'Dexter-1 0.8B',family:'Dexter',provider:'Steelman Labs',region:'US',category:'multimodal',
    announcementDate:'2026-12-10',releaseDate:'2026-12-10',weightsDate:'2026-12-10',
    access:'Open weights · Hugging Face',accessType:'open-source-license',license:'Apache-2.0',
    params:'0.8B · Vision-Language-Action',context:'Holo-3.1-0.8B 파인튜닝 · computer-use',
    modality:'화면 · 지시 → GUI 행동',
    highlight:'0.8B 크기로 컴퓨터 화면을 조작하는 VLA 체크포인트',
    source:src.dexter,sourceLabel:'Steelman Labs 공식 모델 카드'
  });
  model({
    id:'agnes-video-3-0-preview',name:'Agnes Video 3.0 Preview',family:'Agnes Video',provider:'Agnes AI',region:'US',category:'video',
    announcementDate:'2026-12-09',previewDate:'2026-12-09',access:'비공개 프리뷰',accessType:'custom-license',
    license:'Agnes AI 약관',params:'기반 구조 미공개',context:'텍스트 → 영상 · 사운드',
    modality:'텍스트 → 영상',
    highlight:'사운드를 함께 만드는 텍스트-영상 모델 프리뷰',
    source:src.agnes,sourceLabel:'Agnes AI 공식 발표(X)',
    note:'정식 출시(GA)가 아니며 기반 아키텍처가 공개되지 않았습니다.'
  });

  /* ------------------------------------------------------------- Fish Audio S2S snapshot */
  add({
    modelId:'fish-audio-realtime1-mini-thinker',modelVariant:'프로덕션 엔드포인트 (Live 3)',benchmark:'aaS2Sv21',score:84.9,unit:' index',
    officialRank:5,rankMode:'official',cohort:'fish-realtime1-aa-s2s-20261214',cohortLabel:'AA Speech-to-Speech v2.1 · 2026-12-11 보드',
    source:src.fish,sourceLabel:'Fish Audio 공식 발표(AA 점수 인용)',sourceType:'provider-cited-independent',
    snapshotDate:'2026-12-11',benchmarkVersion:'AA Speech-to-Speech v2.1 · 23개 시스템',
    harness:'AA 음성 대 음성 평가 · 프로덕션 엔드포인트',tools:'전화·도구 호출',
    reasoningBudget:'해당 없음',
    comparisonNote:'Fish Audio가 인용한 AA 점수입니다. 모델 가중치 단독이 아니라 Live 3 음성 출력까지 포함한 엔드포인트 점수입니다.'
  });
  add({
    modelId:'fish-audio-realtime1-mini-thinker',modelVariant:'프로덕션 엔드포인트 (Live 3)',benchmark:'bigBenchAudio',score:99.7,unit:'%',
    officialRank:1,rankMode:'official',cohort:'fish-realtime1-aa-s2s-20261214',cohortLabel:'AA Speech-to-Speech v2.1 · 2026-12-11 보드',
    source:src.fish,sourceLabel:'Fish Audio 공식 발표(AA 점수 인용)',sourceType:'provider-cited-independent',
    snapshotDate:'2026-12-11',benchmarkVersion:'Big Bench Audio',harness:'AA 음성 대 음성 평가',tools:'전화·도구 호출',
    reasoningBudget:'해당 없음',comparisonNote:'비교한 7개 플래그십 시스템 가운데 1위로 제공사가 보고했습니다.'
  });
  add({
    modelId:'fish-audio-realtime1-mini-thinker',modelVariant:'프로덕션 엔드포인트 (Live 3)',benchmark:'tauVoice20',score:80.7,unit:'%',
    officialRank:1,rankMode:'official',cohort:'fish-realtime1-aa-s2s-20261214',cohortLabel:'AA Speech-to-Speech v2.1 · 2026-12-11 보드',
    source:src.fish,sourceLabel:'Fish Audio 공식 발표(AA 점수 인용)',sourceType:'provider-cited-independent',
    snapshotDate:'2026-12-11',benchmarkVersion:'τ-Voice 2.0 · 텔레콤 하위 95.3',harness:'AA 음성 대 음성 평가',tools:'전화·도구 호출',
    reasoningBudget:'해당 없음',comparisonNote:'비교한 플래그십 시스템 가운데 1위. 텔레콤 하위 점수는 95.3입니다.'
  });

  /* ------------------------------------------------------------------ audit snapshots */
  const checks={
    terminal41:[src.terminal,'12월 14일 게시된 4.1.1 개정 보드를 확인했습니다. Copilot Fusion 71.2%(#1), GPT-6.3 Astra 68.2%(#2), Opus 5.5·Fable 5.2 65.8%(공동 #3)를 등록했고, 12월 12일 Mini-SWE-agent 행은 별도 코호트로 남겼습니다.'],
    webDevArena:[src.arenaWeb,'12월 14일 Code Arena WebDev 보드(172개 모델·누적 1,120,267표)를 확인했습니다. GPT-6.3 Astra Max 1,951 Elo(#1, 95% CI 1,929–1,973)를 포함한 상위 15개 등록 모델을 옮겼습니다.'],
    aaIntelligenceV502:[src.aaAstra,'AA Intelligence Index v5.0.2 리더보드에서 Claude Fable 5.2 65, GPT-6.3 Astra Max 64, Persistent 63 순서를 확인했습니다. 등록 모델 20개 대표 설정을 별도 지표로 등록했습니다.'],
    valsIndex23:[src.openai,'OpenAI GPT-6.3 Astra 출시 표의 Vals Index v2.3 비교 4열을 코호트로 등록했습니다. Vals가 별도 공개한 보드 행은 확인하지 못했습니다.'],
    harveyLegalAa11:[src.openai,'Harvey Legal Agent Benchmark-AA v1.1은 OpenAI 출시 표의 비교 열만 등록했습니다. Harvey·AA의 독립 리더보드 수치는 확인하지 못했습니다.'],
    osworld21:[src.deepseekCard,'DeepSeek-V4.1-Flash-1214의 OSWorld V2.1 83.3은 인터넷 없는 공식 오프라인 82과제 조건입니다. 다른 행의 표기와 조건이 다릅니다.'],
    aaS2Sv21:[src.fish,'Fish Audio가 인용한 AA Speech-to-Speech v2.1 12월 11일 보드를 등록했습니다. AA 원문에서 같은 행을 직접 확인하지는 못했습니다.']
  };
  for(const [key,[source,note]] of Object.entries(checks))upsert(snapshots,{
    id:'review-2026-12-15-'+key,key,name:(metrics[key]||{}).name||key,checkedAt,
    snapshotDate:key==='terminal41'?'2026-12-14':key==='webDevArena'?'2026-12-14':key==='aaIntelligenceV502'?'2026-12-14':key==='aaS2Sv21'?'2026-12-11':null,
    source,sourceLabel:'공식 1차 출처 확인',
    version:key==='terminal41'?terminalVersion:key==='webDevArena'?'Code Arena WebDev · 2026-12-14':key==='aaIntelligenceV502'?'Artificial Analysis Intelligence Index v5.0.2':'수시 확인 기록',
    note
  },item=>item.id);

  const latestBoards=[
    {key:'terminal41',cohort:terminalCohort,title:'Terminal-Bench 4.1.1',date:'2026-12-14',unit:'%',source:src.terminal,
      version:terminalVersion,harness:'모델별 CLI agent',tools:'격리 터미널',
      note:'12월 14일 4.1.1 보드. Copilot Fusion 71.2% #1, GPT-6.3 Astra 68.2% #2.',entries:terminalRows.map(([id,variant,rank,score,uncertainty,harness,cost])=>[id,variant,rank,score,uncertainty,harness,cost])},
    {key:'webDevArena',cohort:webdevCohort,title:'Code Arena · WebDev',date:'2026-12-14',unit:' Elo',source:src.arenaWeb,
      version:'Code Arena WebDev · 172 models · 1,120,267 votes',harness:'blind preference voting',tools:'웹 개발 agent',
      note:'GPT-6.3 Astra Max 1,951 Elo #1. 등록 모델 상위 15개.',entries:webdevRows.map(([id,variant,rank,score,uncertainty,cost])=>[id,variant,rank,score,uncertainty,cost])},
    {key:'aaIntelligenceV502',cohort:'aa-v502-checked-20261215',title:'AA Intelligence Index v5.0.2',date:'2026-12-15',checkedOnly:true,unit:'점',
      source:'https://artificialanalysis.ai/leaderboards/models',version:'Artificial Analysis Intelligence Index v5.0.2',
      harness:'AA 독립 9개 평가',tools:'평가별 AA 허용 도구',note:'Claude Fable 5.2 65, GPT-6.3 Astra 64, Persistent 63.',
      entries:[['claude-fable-5-2','Max, Default Fallback',null,65],['gpt-6-3-astra','Max',null,64],['gpt-6-3-astra','Persistent',null,63],['gemini-4-neon','Xhigh',null,62]]},
    {key:'valsIndex23',cohort:launchCohort,title:'Vals Index v2.3',date:'2026-12-11',unit:'%',mode:'reported',source:src.openai,
      version:'Vals Index v2.3',harness:'OpenAI 출시 표',tools:'전문 업무 agent',
      note:'GPT-6.3 Astra 71.7% 와 3개 비교 열.',entries:[['gpt-6-3-astra','medium effort',null,71.7],['claude-fable-5-2','제공사 비교 열',null,70.4],['gemini-4-neon','제공사 비교 열',null,69.8],['claude-opus-5-5','제공사 비교 열',null,68.6]]}
  ];
  if(typeof globalThis!=='undefined'){
    const previous=globalThis.CURRENT_BENCHMARKS_ACTIVE||(typeof CURRENT_BENCHMARKS!=='undefined'?CURRENT_BENCHMARKS:[]);
    const replaced=new Set(latestBoards.map(board=>board.key));
    globalThis.CURRENT_BENCHMARKS_ACTIVE=[...latestBoards,...previous.filter(board=>!replaced.has(board.key)).slice(0,8)];
  }
  models.sort((a,b)=>(b.date||'').localeCompare(a.date||'')||a.name.localeCompare(b.name));
  rows.sort((a,b)=>[a.modelId,a.benchmark,a.cohort,a.modelVariant||''].join('|').localeCompare([b.modelId,b.benchmark,b.cohort,b.modelVariant||''].join('|')));
}
