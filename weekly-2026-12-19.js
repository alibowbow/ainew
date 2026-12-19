/* Weekly update pack: 2026-12-17–2026-12-19, checked 2026-12-19 KST.
 * Wire into index.html right after applySourceReview20261218(...):
 *   <script src="weekly-2026-12-19.js?v=1"></script>
 *   applyWeekly20261219(MODELS, METRICS, BENCHMARK_ROWS, BENCHMARK_SNAPSHOTS);
 *
 * Every date, price, URL and score below comes from verified primary sources or
 * Artificial Analysis official articles/leaderboards checked on 2026-12-19 KST.
 * Unverified or blocked items stay documented in reviews/2026-12-19.md.
 */
const AA_RELEASE_20261219 = {
  checkedAt:'2026-12-19',
  snapshotDate:'2026-12-18',
  publishedAt:'2026-12-18',
  version:'v5.1',
  leaderboard:'https://artificialanalysis.ai/leaderboards/models',
  evaluation:'https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index',
  article:'https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1',
  cohort:'aa-v51-checked-20261219',
  // Top 10 models on Intelligence Index v5.1 in the publisher's order (ties kept).
  models:[
    ['claude-fable-5-2','Claude Fable 5.2','Max, Default Fallback',62],
    ['gpt-6-3-astra','GPT-6.3 Astra','Max',61],
    ['gemini-4-neon','Gemini 4 Neon','Xhigh',59],
    ['claude-opus-5-5','Claude Opus 5.5','Max, Default Fallback',55],
    ['gemini-4-carbon','Gemini 4 Carbon','High',55],
    ['gemini-helium','Gemini Helium','Xhigh',55],
    ['gpt-6-2-sol','GPT-6.2 Sol','Max',54],
    ['claude-sonnet-5-5','Claude Sonnet 5.5','Max, Default Fallback',52],
    ['gemini-4-hydrogen','Gemini 4 Hydrogen','Xhigh',50],
    ['gpt-6-1-terra','GPT-6.1 Terra','Max',47]
  ],
  openLeaders:[
    ['kimi-k3-1-pro','Kimi K3.1 Pro','',43,'상업적 사용 제한'],
    ['deepseek-v4-1-flash-1214','DeepSeek-V4.1-Flash-1214','Max',38,'']
  ]
};

const WEEKLY_20261219 = {
  checkedAt:'2026-12-19',
  src:{
    heliumBlog:'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/',
    heliumDocs:'https://docs.cloud.google.com/gemini/platform/models/gemini/helium?hl=ko',
    heliumAa:'https://artificialanalysis.ai/articles/gemini-helium',
    gptLiveBlog:'https://openai.com/ko-KR/index/introducing-gpt-live-1-2/',
    gptLiveDocs:'https://developers.openai.com/ko-KR/api/docs/models/gpt-live-1.2',
    gptLiveGuide:'https://developers.openai.com/api/docs/guides/live',
    skydive:'https://openai.com/index/meet-skydive/',
    skydiveCard:'https://deploymentsafety.openai.com/gpt-6-1-terra/skydive',
    aaV51:'https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1',
    aaLeaderboard:'https://artificialanalysis.ai/leaderboards/models',
    aaKoa:'https://artificialanalysis.ai/articles/salesforce-koa-decisions-preview',
    aaKoaModel:'https://artificialanalysis.ai/decision-models/koa-decisions',
    aaPerplexityCli:'https://artificialanalysis.ai/articles/perplexity-cli-ties-github-copilot-fusion-to-lead-the-coding-agent-index',
    aaMistral5:'https://artificialanalysis.ai/articles/mistral-5-flash-and-nano',
    mistralDocs:'https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview',
    museGlimmer15Blog:'https://research.meta.ai/blog/muse-glimmer-1-5',
    museGlimmer15Card:'https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B',
    museGlimmer15Collection:'https://huggingface.co/collections/meta-models/muse-glimmer-15',
    museGlimmer15Download:'https://dev.meta.ai/platform/models/download/muse-glimmer-1-5',
    museGlimmer15Eval:'https://research.meta.ai/static/muse-glimmer-1-5-evaluation-methodology',
    museGlimmer15Aa:'https://artificialanalysis.ai/articles/meta-muse-glimmer-1-5'
  }
};

function applyWeekly20261219(models, metrics, rows, snapshots) {
  const checkedAt = WEEKLY_20261219.checkedAt, src = WEEKLY_20261219.src;
  const rowKey = item => [item.modelId, item.benchmark, item.cohort, item.modelVariant || ''].join('|');
  function upsert(list, value, key) {
    const i = list.findIndex(item => key(item) === key(value));
    if (i < 0) list.push(value);
    else list[i] = Object.assign({}, list[i], value);
  }
  function model(value) {
    const v = Object.assign({
      current:true, checkedAt,
      date:value.releaseDate || value.previewDate || value.weightsDate || value.apiDate || value.announcementDate || '',
      scores:{}, recordType:'model', regionTags:[],
      apiPricing:{status:'unverified', checkedAt, source:value.source, note:'공식 고정 단가를 확인하지 못했습니다.'},
      benchmarkReview:{checkedAt, scope:'benchmark-only', source:value.source, aaStatus:'unconfirmed', note:'공식 조건과 수치가 모두 확인된 평가만 등록했습니다.'}
    }, value);
    upsert(models, v, x => x.id);
  }
  function patch(id, value) {
    const m = models.find(x => x.id === id);
    if (!m) return;
    const sources = [...new Set([...(m.sources || []), m.source, ...(value.sources || [])].filter(Boolean))];
    Object.assign(m, value, {sources, checkedAt});
  }
  function metric(key, name, description, direction='higher', domain) {
    metrics[key] = Object.assign({}, metrics[key] || {}, {key, name, description, direction, rankable:false}, domain ? {domain} : {});
  }
  function add(value) {
    upsert(rows, Object.assign({
      checkedAt, evaluationDate:null, snapshotDate:null, publishedAt:null,
      rankMode:'reference', sourceType:'independent-leaderboard',
      tools:'평가별 AA 허용 도구', reasoningBudget:'설정 이름 참조 · 세부 토큰 예산 미공개',
      comparisonNote:'동일 출처·버전·하니스 안에서만 비교합니다.'
    }, value), rowKey);
  }

  // 1. Gemini Helium (Google, 2026-12-18)
  model({
    id:'gemini-helium', name:'Gemini Helium', family:'Gemini', provider:'Google', region:'US', category:'reasoning',
    announcementDate:'2026-12-18', releaseDate:'2026-12-18', previewDate:null, apiDate:'2026-12-18', weightsDate:null,
    accessType:'api-only', access:'Gemini API · Google Cloud (gemini-helium)',
    license:'Google 상용 약관', params:'비공개', context:'1,048,576 tokens (입력·사고·출력 합산)',
    modality:'텍스트 · 멀티모달 → 텍스트',
    highlight:'Hydrogen과 같은 단가로 AA Intelligence Index v5.1에서 Claude Opus 5.5(max)와 동률(55점)을 기록한 고효율 Gemini 모델이다.',
    note:'Google 공식 블로그·Cloud 문서(2026-12-18): 모델 ID gemini-helium, 컨텍스트 1,048,576토큰. AA 분석 기준 추론 수준은 minimal·low·medium·high(기본)·xhigh 5종이며, 기본 수준에서 Hydrogen 최고 지능과 같은 수준이면서 출력 토큰을 40% 이상 줄인다고 Google은 설명한다. AA v5.1 작업당 비용은 xhigh $3.80, high $2.28(비교: Opus 5.5 max $11.99, Hydrogen xhigh $3.61).',
    source:src.heliumBlog, sources:[src.heliumBlog, src.heliumDocs, src.heliumAa],
    sourceStatus:'official', sourceLabel:'Google 공식 발표',
    apiPricing:{
      status:'verified', checkedAt, currency:'USD', unit:'100만 토큰', tier:'Gemini API (Google 공식 블로그)',
      rates:[{label:'입력', amount:1.5}, {label:'출력', amount:7.5}],
      source:src.heliumBlog,
      note:'Google 공식 블로그에서 입력 $1.50 / 출력 $7.50을 확인했습니다. AA 기사에는 캐시 입력 $0.075(95% 할인)가 표기되어 있으며 Google Cloud 요금표의 별도 확인이 필요합니다.'
    },
    benchmarkReview:{
      checkedAt, scope:'aa-article-and-official-blog', source:src.heliumAa, aaStatus:'verified',
      note:'AA v5.1 지능 지수(xhigh 55, high 50)와 공식 블로그 AutomationBench v1.5 52.0%를 등록했습니다.'
    }
  });

  // 2. GPT-Live-1.2 (OpenAI, 2026-12-18)
  model({
    id:'gpt-live-1-2', name:'GPT-Live-1.2', family:'GPT Live', provider:'OpenAI', region:'US', category:'voice',
    announcementDate:'2026-12-18', releaseDate:'2026-12-18', previewDate:null, apiDate:'2026-12-18', weightsDate:null,
    accessType:'api-only', access:'ChatGPT 음성 · OpenAI API (gpt-live-1.2)',
    license:'OpenAI 상용 약관', params:'비공개', context:'실시간 전이중 음성·영상 입력 세션',
    modality:'음성 · 영상(입력 전용) → 음성 · 도구 호출',
    highlight:'듣고 말하면서 실시간 카메라·화면 영상을 보고 백엔드 작업에 위임하는 OpenAI의 전이중 실시간 모델이다.',
    note:'OpenAI 공식 발표·문서(2026-12-18): API 모델 ID gpt-live-1.2. speech_eagerness로 발화 시점을 조절하며 백엔드 모델·도구 비용은 별도 과금된다. ChatGPT에 목소리 15종이 추가됐고 영국·인도·호주·아일랜드 영어, 이집트 아랍어, 표준 중국어, 스페인 스페인어, 튀르키예어 억양이 개선됐다. 고객사 Fin은 1.1 대비 음성 생성 환각이 1/10로 줄고 신뢰성이 약 20% 향상됐다고 밝혔다(독립 평가 아님).',
    source:src.gptLiveBlog, sources:[src.gptLiveBlog, src.gptLiveDocs, src.gptLiveGuide],
    sourceStatus:'official', sourceLabel:'OpenAI 공식 발표',
    apiPricing:{
      status:'verified', checkedAt, currency:'USD', unit:'분당', tier:'OpenAI API (gpt-live-1.2)',
      rates:[{label:'활성 음성 세션', amount:0.05}, {label:'영상 공유 중', amount:0.07}, {label:'대기', amount:0.02}],
      source:src.gptLiveDocs,
      note:'백엔드 모델과 도구 호출 비용은 별도 과금됩니다.'
    },
    benchmarkReview:{
      checkedAt, scope:'official-blog', source:src.gptLiveBlog, aaStatus:'unconfirmed',
      note:'공식 발표의 ProactiveVideoQA WEB+EGO 50.7%를 참고 수치로 등록했습니다.'
    }
  });

  // Desktop computer-use configuration. Keep its measurements separate from the base model.
  model({
    id:'chatgpt-skydive', name:'ChatGPT Skydive', family:'GPT-6.1 Terra', provider:'OpenAI', region:'US',
    category:'reasoning', recordType:'configuration', baseModelId:'gpt-6-1-terra',
    announcementDate:'2026-12-14', releaseDate:'2026-12-14', previewDate:null, apiDate:null, weightsDate:null,
    accessType:'custom-license', access:'ChatGPT 데스크톱 앱 · macOS / Windows',
    license:'OpenAI 서비스 약관', params:'비공개', context:'실시간 데스크톱 화면과 음성',
    modality:'컴퓨터 화면 · 음성 · 텍스트 → 마우스·키보드 행동 · 화면 주석',
    highlight:'스카이다이브는 GPT-6.1 Terra로 화면을 보며 음성이나 글로 지시한 작업을 수행하는 컴퓨터 사용 에이전트입니다.',
    note:'2026년 12월 14일 macOS에서 순차 출시했고 12월 18일 Windows 지원을 추가했습니다. ChatGPT와 Codex 사용량을 공유합니다. 별도 Skydive API 제공일은 확인되지 않았습니다.',
    source:src.skydive, sources:[src.skydive,src.skydiveCard], sourceStatus:'official', sourceLabel:'OpenAI · Meet Skydive',
    apiPricing:{status:'no-public-rate',checkedAt,source:src.skydive,note:'ChatGPT 요금제에 따른 사용 한도가 적용됩니다.'},
    benchmarkReview:{checkedAt,scope:'official-blog',source:src.skydive,aaStatus:'not-applicable',
      note:'OpenAI의 OSWorld 2.1 과제당 소요 시간은 Skydive 약 2분, 기존 GPT-6.1 Terra 방식 약 11분입니다. 성공률 수치는 확인되지 않아 제외했습니다. 아래 클릭 반응 속도는 별도 실험입니다.'}
  });
  metric('skydiveClickSpeed','Skydive · 클릭 반응 속도 배수','새 화면 정보를 보고 클릭하기까지의 상대 속도입니다. 기존 ChatGPT 컴퓨터 사용(GPT-6.1 Terra Fast)이 기준입니다.','higher','agent');
  for(const [tier,score] of [['Default',17],['Fastest',26]]){
    add({
      modelId:'chatgpt-skydive',modelVariant:tier,benchmark:'skydiveClickSpeed',score,unit:'×',
      cohort:'openai-skydive-click-20261214',cohortLabel:'OpenAI · Skydive 화면 인식 후 클릭 · 2026-12-14 발표',
      publishedAt:'2026-12-14',source:src.skydive,sourceType:'provider-reported',sourceLabel:'OpenAI · Meet Skydive',
      benchmarkVersion:'OpenAI 클릭 반응 실험 · 버전 미공개',harness:'Skydive '+tier+' / 기존 ChatGPT 컴퓨터 사용 GPT-6.1 Terra Fast',
      tools:'실시간 화면 입력 · 마우스 클릭',reasoningBudget:'추론 예산 미공개 · '+tier+'는 속도 설정',
      comparisonNote:'개발사 측정값입니다. OSWorld 2.1 과제 시간과 성공률은 별도 지표입니다.'
    });
  }

  // 2b. Muse Glimmer 1.5 (Meta, 2026-12-18, Apache-2.0 open weights)
  model({
    id:'muse-glimmer-1-5', name:'Muse Glimmer 1.5', family:'Muse', provider:'Meta', region:'US', category:'reasoning',
    announcementDate:'2026-12-18', releaseDate:'2026-12-18', previewDate:null, apiDate:null, weightsDate:'2026-12-18',
    accessType:'open-source-license', access:'Open weights · Meta 개발자 사이트 · Hugging Face (BF16 / INT4 / NVFP4 / GGUF / ExecuTorch)',
    license:'Apache-2.0', params:'약 29.6B (30B급 dense, 비전 인코더 포함)', context:'1M+ 토큰 (4비트 KV 캐시 양자화 시 32GB RAM)',
    modality:'텍스트 · 이미지 · 영상 → 텍스트',
    highlight:'32GB RAM 환경에서 100만 토큰 컨텍스트를 지원하는 Apache-2.0 30B급 멀티모달 오픈웨이트 추론 모델이다.',
    note:'Meta 공식 발표·Hugging Face 모델 카드(2026-12-18): 저장소 meta-models/Muse-Glimmer-1.5-30B, Apache-2.0 라이선스. BF16 원본과 INT4·NVFP4 양자화, GGUF·ExecuTorch 및 보조 drafter 저장소가 함께 제공된다. AA v5.1은 31점(Terminal-Bench 4.1 34.8%)이며, Meta 카드의 xhigh 점수(v5.0.2 34점 등)와는 지수 버전이 다르므로 분리해 비교한다.',
    source:src.museGlimmer15Blog,
    sources:[src.museGlimmer15Blog, src.museGlimmer15Card, src.museGlimmer15Collection, src.museGlimmer15Download, src.museGlimmer15Eval, src.museGlimmer15Aa],
    sourceStatus:'official', sourceLabel:'Meta 공식 발표',
    apiPricing:{
      status:'no-public-rate', checkedAt, source:src.museGlimmer15Blog,
      note:'Apache-2.0 오픈웨이트 모델로 직접 다운로드·실행할 수 있으며, 공식 고정 API 단가는 발표에서 확인되지 않았습니다.'
    },
    benchmarkReview:{
      checkedAt, scope:'aa-article-and-official-card', source:src.museGlimmer15Aa, aaStatus:'verified',
      note:'AA v5.1(31점)·Terminal-Bench 4.1(34.8%)과 Meta 모델 카드 xhigh 수치(v5.0.2 34점 등)를 별도 코호트로 등록했습니다.'
    }
  });

  // 3. Patch Koa Decisions (Preview) with AA article details (keep dates empty & source-check until Salesforce primary source is verified)
  patch('koa-decisions-preview', {
    note:'Artificial Analysis 기사(2026-12-17): Salesforce Agentforce Labs API 무료 프리뷰(요청 한도 있음), 컨텍스트 128k 토큰. Decision Index v2.1 81점 1위(AA-Paperclip 87, EvalSafe-O*NET-AA 94, HLE-MultiChoice 51 공동 1위, AA-Omniscience-Decision 69). Salesforce 1차 원문 미접근으로 발표·출시일은 비워 두었습니다.',
    sources:[src.aaKoa, src.aaKoaModel]
  });

  // 4. Patch Mistral 5 Flash/Nano official release-note pricing (docs.mistral.ai, 2026-12-17) and AA article reference
  patch('mistral-5-flash-preview', {
    sources:[src.mistralDocs, src.aaMistral5],
    apiPricing:{
      status:'verified', checkedAt, currency:'USD', unit:'100만 토큰', tier:'Mistral 공식 릴리스 노트 (Public Preview)',
      rates:[{label:'입력', amount:0.21}, {label:'출력', amount:0.6}, {label:'캐시 입력', amount:0.025}],
      source:src.mistralDocs,
      note:'Mistral 공식 릴리스 노트(2026-12-17 Public Preview) 확인 단가입니다.'
    }
  });
  patch('mistral-5-nano-preview', {
    sources:[src.mistralDocs, src.aaMistral5],
    apiPricing:{
      status:'verified', checkedAt, currency:'USD', unit:'100만 토큰', tier:'Mistral 공식 릴리스 노트 (Public Preview)',
      rates:[{label:'입력', amount:0.105}, {label:'출력', amount:0.3}, {label:'캐시 입력', amount:0.0125}],
      source:src.mistralDocs,
      note:'Mistral 공식 릴리스 노트(2026-12-17 Public Preview) 확인 단가입니다.'
    }
  });

  // 5. Metrics
  metric('aaIntelligenceV51', 'AA Intelligence Index v5.1',
    'CritPt v2를 FrontierPhysics(10%)로 교체하고 AutomationBench-AA 1.5(100개 비공개 과제×3회)와 GDP.pdf v1.1 에이전트 채점을 적용한 Artificial Analysis 9개 평가 가중 지수(2026-12-18 발표).',
    'higher', 'general');
  metric('proactiveVideoQa', 'ProactiveVideoQA · WEB+EGO',
    '실시간 영상 입력을 받으며 시의적절하게 응답하는 능력을 재는 평가. 제공사 발표 수치는 참고용으로만 표시합니다.',
    'higher', 'multimodal');
  metric('aaAutomationBench15', 'AutomationBench-AA 1.5',
    '100개 비공개 과제를 각 3회 실행해 평가하는 AA Intelligence Index v5.1 구성 자동화 평가.',
    'higher', 'agent');
  metric('gdpPdfV11', 'GDP.pdf v1.1 · All-pass',
    '원본 PDF를 에이전트가 직접 다루고 에이전트 평가자가 채점하는 AA Intelligence Index v5.1 구성 평가.',
    'higher', 'agent');
  metric('aaCodingAgentIndex', 'AA Coding Agent Index',
    'FrontierCode-AA 2.0, Terminal-Bench 4.1, SWE-Atlas-QnA-AA 기반의 Artificial Analysis 코딩 에이전트 종합 지수.',
    'higher', 'coding');

  // 6. AA Intelligence Index v5.1 snapshot rows (checked 2026-12-19)
  const v51Base = {
    benchmark:'aaIntelligenceV51', unit:'점', cohort:AA_RELEASE_20261219.cohort,
    cohortLabel:'Artificial Analysis v5.1 · 상위 대표 설정 · 2026-12-19 확인',
    benchmarkVersion:'Artificial Analysis Intelligence Index · v5.1',
    source:src.aaLeaderboard, sourceLabel:'Artificial Analysis 공식 리더보드',
    snapshotDate:'2026-12-18', publishedAt:'2026-12-18',
    sourceType:'independent-leaderboard', rankMode:'reference',
    harness:'Artificial Analysis 독립 9개 평가 구성',
    comparisonNote:'v5.0.2 대비 평균 약 3점 하락했습니다. v5.0.2 코호트와 직접 비교하지 않습니다.'
  };
  for (const [modelId, , variant, score] of AA_RELEASE_20261219.models) {
    if (!models.some(m => m.id === modelId)) throw new Error('Unknown AA v5.1 model: ' + modelId);
    add(Object.assign({}, v51Base, {modelId, modelVariant:variant, score}));
  }
  for (const [modelId, , variant, score, note] of AA_RELEASE_20261219.openLeaders) {
    if (!models.some(m => m.id === modelId)) continue;
    add(Object.assign({}, v51Base, {
      modelId, modelVariant:variant, score, source:src.aaV51,
      comparisonNote:'AA v5.1 발표 기사 기준 오픈 가중치 상위권' + (note ? ' · ' + note : '') + '.'
    }));
  }

  // Gemini Helium additional verified scores (high setting + sub-benchmarks from AA article & Google blog)
  add(Object.assign({}, v51Base, {modelId:'gemini-helium', modelVariant:'High (기본)', score:50, source:src.heliumAa, comparisonNote:'AA 기사: 작업당 비용 $2.28 (xhigh $3.80).'}));
  add({modelId:'gemini-helium', modelVariant:'공식 블로그 기준', benchmark:'aaAutomationBench15', score:52.0, unit:'%',
    cohort:'google-helium-blog-20261218', cohortLabel:'Google 공식 블로그 · Gemini Helium 발표',
    benchmarkVersion:'AutomationBench v1.5', source:src.heliumBlog, sourceLabel:'Google 공식 블로그',
    publishedAt:'2026-12-18', sourceType:'provider-reported', rankMode:'reference', harness:'Google 발표 표기', tools:'미기재'});
  add({modelId:'gemini-helium', modelVariant:'Xhigh', benchmark:'terminal41', score:62, unit:'%',
    cohort:'aa-helium-article-20261218', cohortLabel:'AA Gemini Helium 분석 기사 · 2026-12-18',
    benchmarkVersion:'Terminal-Bench 4.1', source:src.heliumAa, sourceLabel:'Artificial Analysis 기사',
    publishedAt:'2026-12-18', harness:'Artificial Analysis 독립 실행'});
  add({modelId:'gemini-helium', modelVariant:'Xhigh', benchmark:'terminalScience01', score:59, unit:'%',
    cohort:'aa-helium-article-20261218', cohortLabel:'AA Gemini Helium 분석 기사 · 2026-12-18',
    benchmarkVersion:'Terminal-Bench-Science', source:src.heliumAa, sourceLabel:'Artificial Analysis 기사',
    publishedAt:'2026-12-18', harness:'Artificial Analysis 독립 실행'});
  add({modelId:'gemini-helium', modelVariant:'Xhigh', benchmark:'aaBriefcase11', score:1753, unit:' Elo',
    cohort:'aa-helium-article-20261218', cohortLabel:'AA Gemini Helium 분석 기사 · 2026-12-18',
    benchmarkVersion:'AA-Briefcase', source:src.heliumAa, sourceLabel:'Artificial Analysis 기사',
    publishedAt:'2026-12-18', harness:'Artificial Analysis 독립 실행', comparisonNote:'프레젠테이션 부문 1884 Elo.'});
  add({modelId:'gemini-helium', modelVariant:'Xhigh', benchmark:'aaOmniscienceAccuracy', score:56, unit:'%',
    cohort:'aa-helium-article-20261218', cohortLabel:'AA Gemini Helium 분석 기사 · 2026-12-18',
    benchmarkVersion:'AA-Omniscience 정확도', source:src.heliumAa, sourceLabel:'Artificial Analysis 기사',
    publishedAt:'2026-12-18', harness:'Artificial Analysis 독립 실행', comparisonNote:'환각률 18%(비교: Opus 5.5 max 50%, Hydrogen xhigh 8%).'});

  // Changed eval leaders from AA v5.1 release article (2026-12-18)
  add({modelId:'gpt-6-3-astra', modelVariant:'Max', benchmark:'frontierPhysics', score:35.2, unit:'%',
    cohort:'aa-v51-article-20261218', cohortLabel:'AA v5.1 발표 기사 선두 기록',
    benchmarkVersion:'FrontierPhysics', source:src.aaV51, sourceLabel:'Artificial Analysis 기사',
    publishedAt:'2026-12-18', harness:'Artificial Analysis 독립 실행'});
  add({modelId:'gemini-4-neon', modelVariant:'Xhigh', benchmark:'aaAutomationBench15', score:89.3, unit:'%',
    cohort:'aa-v51-article-20261218', cohortLabel:'AA v5.1 발표 기사 선두 기록',
    benchmarkVersion:'AutomationBench-AA 1.5', source:src.aaV51, sourceLabel:'Artificial Analysis 기사',
    publishedAt:'2026-12-18', harness:'Artificial Analysis 독립 실행'});
  add({modelId:'kimi-k3-1-pro', modelVariant:'', benchmark:'gdpPdfV11', score:50.6, unit:'%',
    cohort:'aa-v51-article-20261218', cohortLabel:'AA v5.1 발표 기사 선두 기록',
    benchmarkVersion:'GDP.pdf v1.1 (all-pass)', source:src.aaV51, sourceLabel:'Artificial Analysis 기사',
    publishedAt:'2026-12-18', harness:'Artificial Analysis 독립 실행'});

  // Muse Glimmer 1.5 AA independent evaluation (v5.1) and Meta model card (xhigh, v5.0.2 & sub-evals)
  add(Object.assign({}, v51Base, {
    modelId:'muse-glimmer-1-5', modelVariant:'Xhigh', score:31,
    source:src.museGlimmer15Aa, sourceLabel:'Artificial Analysis 기사',
    comparisonNote:'AA v5.1 독립 평가 수치입니다. Meta 모델 카드의 v5.0.2(34점)와 직접 비교하지 않습니다.'
  }));
  add({modelId:'muse-glimmer-1-5', modelVariant:'Xhigh', benchmark:'terminal41', score:34.8, unit:'%',
    cohort:'aa-muse-glimmer-1-5-20261218', cohortLabel:'AA Muse Glimmer 1.5 분석 기사 · 2026-12-18',
    benchmarkVersion:'Terminal-Bench 4.1', source:src.museGlimmer15Aa, sourceLabel:'Artificial Analysis 기사',
    publishedAt:'2026-12-18', harness:'Artificial Analysis 독립 실행'});
  const glimmerCard = {
    modelId:'muse-glimmer-1-5', modelVariant:'Xhigh (모델 카드)',
    cohort:'meta-muse-glimmer-1-5-card-20261218', cohortLabel:'Meta 모델 카드 · Muse Glimmer 1.5 (xhigh)',
    source:src.museGlimmer15Card, sourceLabel:'Meta Hugging Face 모델 카드',
    publishedAt:'2026-12-18', sourceType:'provider-reported', rankMode:'reference',
    harness:'Meta 모델 카드 표기 (xhigh)', tools:'평가별 조건(모델 카드 참조)', reasoningBudget:'xhigh (모델 카드 기준)',
    comparisonNote:'제공사 모델 카드 xhigh 수치입니다. AA v5.1 독립 평가와 분리해 비교합니다.'
  };
  for (const [benchmark, score, unit, benchmarkVersion] of [
    ['aaIntelligenceV502', 34, '점', 'Artificial Analysis Intelligence Index v5.0.2'],
    ['aaBriefcase11', 1547, ' Elo', 'AA-Briefcase v1.1'],
    ['aaGdpPdf', 26.8, '%', 'GDP.pdf'],
    ['aaAutomationBench', 65.0, '%', 'AutomationBench'],
    ['terminalScience01', 18.1, '%', 'Terminal-Bench-Science 0.1'],
    ['frontierCodeAa20', 26.2, '%', 'FrontierCode-AA 2.0'],
    ['terminal41', 34.9, '%', 'Terminal-Bench 4.1'],
    ['hleDiamond', 24.7, '%', 'HLE-Diamond'],
    ['aaOmniscienceIndex', -5.9, '점', 'AA-Omniscience v1.1'],
    ['mmmuPro', 80, '%', 'MMMU Pro']
  ]) {
    add(Object.assign({}, glimmerCard, {benchmark, score, unit, benchmarkVersion}));
  }

  // GPT-Live-1.2 official blog score
  add({modelId:'gpt-live-1-2', modelVariant:'', benchmark:'proactiveVideoQa', score:50.7, unit:'%',
    cohort:'openai-gpt-live-1-2-20261218', cohortLabel:'OpenAI 공식 발표 · GPT-Live-1.2',
    benchmarkVersion:'ProactiveVideoQA WEB+EGO', source:src.gptLiveBlog, sourceLabel:'OpenAI 공식 발표',
    publishedAt:'2026-12-18', sourceType:'provider-reported', rankMode:'reference', harness:'OpenAI 발표 표기', tools:'실시간 영상 입력'});

  // Mistral 5 Flash/Nano AA Intelligence Index (2026-12-17 article)
  if (models.some(m => m.id === 'mistral-5-flash-preview')) {
    add({modelId:'mistral-5-flash-preview', modelVariant:'Max', benchmark:'aaCodingAgentIndex', score:43, unit:'점',
      cohort:'aa-mistral5-article-20261217', cohortLabel:'AA Mistral 5 분석 기사 · 2026-12-17',
      benchmarkVersion:'AA Coding Agent Index', source:src.aaMistral5, sourceLabel:'Artificial Analysis 기사',
      publishedAt:'2026-12-17', harness:'Artificial Analysis 독립 실행', comparisonNote:'AA Intelligence Index 40점, Cyber Index 65점.'});
  }
  if (models.some(m => m.id === 'mistral-5-nano-preview')) {
    add({modelId:'mistral-5-nano-preview', modelVariant:'Max', benchmark:'aaCodingAgentIndex', score:31, unit:'점',
      cohort:'aa-mistral5-article-20261217', cohortLabel:'AA Mistral 5 분석 기사 · 2026-12-17',
      benchmarkVersion:'AA Coding Agent Index', source:src.aaMistral5, sourceLabel:'Artificial Analysis 기사',
      publishedAt:'2026-12-17', harness:'Artificial Analysis 독립 실행', comparisonNote:'AA Intelligence Index 36점, Cyber Index 64점.'});
  }

  // Record Perplexity CLI tie #1 snapshot note when snapshots array is supplied
  if (Array.isArray(snapshots)) {
    upsert(snapshots, {
      id:'aa-coding-agent-perplexity-cli-20261217',
      date:'2026-12-17', checkedAt,
      title:'AA Coding Agent Index 공동 1위 — Perplexity CLI · GitHub Copilot Fusion',
      source:src.aaPerplexityCli,
      summary:'Perplexity CLI(Gemini 4 Carbon high + Claude Opus 5.5 max 리뷰)와 GitHub Copilot Fusion(max) 각 60점 공동 1위. 비교: Opus 5.5 max in Claude Code 58점, Gemini 4 Carbon high in Antigravity CLI 55점. Perplexity CLI 세부: FrontierCode-AA 2.0 46%, Terminal-Bench 4.1 68%, SWE-Atlas-QnA-AA 67%.'
    }, s => s.id);
  }
}
