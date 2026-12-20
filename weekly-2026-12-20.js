/* Weekly update pack: 2026-12-13–2026-12-20, checked 2026-12-20 KST.
 * Wire into index.html right after applyWeekly20261219(...), before applySourceReview20261218(...):
 *   <script src="weekly-2026-12-20.js?v=1"></script>
 *   applyWeekly20261220(MODELS, METRICS, BENCHMARK_ROWS, BENCHMARK_SNAPSHOTS);
 *
 * Only primary-source verified models, URLs, prices and benchmark scores are added here.
 * Unverified candidates (Seedance 2.6, Nex-IC, Sage2, Jev 1.16, etc.) remain in reviews/2026-12-20.md.
 */
const WEEKLY_20261220 = {
  checkedAt:'2026-12-20',
  src:{
    intellect4Blog:'https://www.primeintellect.ai/blog/intellect-4',
    intellect4Or:'https://openrouter.ai/prime-intellect/intellect-4',
    raven1Blog:'https://www.langchain.com/blog/raven-1-evaluating-agent-trajectories',
    guardian1Blog:'https://www.perplexity.ai/hub/blog/perplexity-guardian-1-decider-for-cybersecurity',
    guardian1Or:'https://openrouter.ai/perplexity/guardian-1-decider',
    flitoCard:'https://huggingface.co/apple/FLiTo',
    flitoPage:'https://apple-aiml-research.github.io/ml-flito/',
    flitoRepo:'https://github.com/apple-aiml-research/ml-flito',
    flitoCommits:'https://huggingface.co/apple/FLiTo/commits/main',
    cascade3Card:'https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B',
    mistralNews:'https://mistral.ai/news/mistral-5/',
    tinkerAaArticle:'https://artificialanalysis.ai/articles/tinkerbench-aa',
    tinkerAaBoard:'https://artificialanalysis.ai/evaluations/tinkerbench-aa',
    tinkerAaMethod:'https://artificialanalysis.ai/methodology/intelligence-benchmarking#tinkerbench-aa',
    tinkerTml:'https://thinkingmachines.ai/news/tinkerbench',
    optimaAa:'https://artificialanalysis.ai/articles/optima-cli',
    conjectures:'https://www.anthropic.com/conjectures'
  },
  tinkerBenchAaRows:[
    ['gpt-6-3-astra','Max',30.5,1],
    ['claude-fable-5-2','Max, Default Fallback',27.2,2],
    ['claude-sonnet-5-5','Max, Default Fallback',24.5,3],
    ['claude-opus-5-5','Max, Default Fallback',23.8,4],
    ['gemini-4-neon','Xhigh',23.4,5],
    ['gemini-4-carbon','High',19.8,6],
    ['minimax-m4','Max',18.3,7],
    ['muse-wonder-full','Max',18.0,8],
    ['gpt-6-2-sol','Max',16.8,9],
    ['muse-wonder','Max',16.8,10],
    ['kimi-k3-1-pro','',13.4,11],
    ['deepseek-v4-1-flash-1214','Max',12.2,12],
    ['grok-4-7','Xhigh',11.6,13],
    ['inkling-2-small','',11.2,14]
  ]
};

function applyWeekly20261220(models, metrics, rows, snapshots) {
  const checkedAt = WEEKLY_20261220.checkedAt, src = WEEKLY_20261220.src;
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
  function appendSources(id, extra) {
    const m = models.find(x => x.id === id);
    if (!m) return;
    m.sources = [...new Set([...(m.sources || []), m.source, ...extra].filter(Boolean))];
  }
  function metricIfMissing(key, name, description, direction='higher', domain) {
    if (metrics[key]) return;
    metrics[key] = Object.assign({key, name, description, direction, rankable:false}, domain ? {domain} : {});
  }
  function add(value) {
    upsert(rows, Object.assign({
      checkedAt, evaluationDate:null, snapshotDate:null, publishedAt:null,
      rankMode:'reference', sourceType:'independent-leaderboard',
      tools:'평가별 허용 도구', reasoningBudget:'설정 이름 참조 · 세부 토큰 예산 미공개',
      comparisonNote:'동일 출처·버전·하니스 안에서만 비교합니다.'
    }, value), rowKey);
  }

  // 1. Prime Intellect INTELLECT-4 (2026-12-18)
  model({
    id:'intellect-4', name:'INTELLECT-4', family:'INTELLECT', provider:'Prime Intellect', region:'US', category:'reasoning',
    announcementDate:'2026-12-18', releaseDate:'2026-12-18', previewDate:null, apiDate:'2026-12-18', weightsDate:null,
    accessType:'api-only', access:'OpenRouter API (prime-intellect/intellect-4 · :free) · Hugging Face 가중치 라이선스 별도 확인 필요',
    license:'미확인 (공식 블로그 본문 미표기)', params:'284B total · 13B active (MoE, DeepSeek-V4-Flash 기반 후훈련)',
    context:'1M 토큰 (OpenRouter 표기 1.05M)', modality:'텍스트 → 텍스트',
    highlight:'DeepSeek-V4-Flash 기반으로 후훈련한 284B/13B MoE 재귀 언어 모델(RLM)로 장시간 에이전트 작업을 겨냥했다.',
    note:'Prime Intellect 공식 블로그(2026-12-18): 1M 토큰 컨텍스트. 발표 측 평가 표는 비교 모델마다 다른 실행 환경을 사용했고 발표 점수와 자체 평가 점수 중 높은 값을 보고했다고 명시한다. 연결된 Hugging Face 모델 카드의 라이선스는 자동화 제한으로 아직 확인하지 못해 api-only로 두고 가중치 공개 여부는 추후 재확인한다.',
    source:src.intellect4Blog, sources:[src.intellect4Blog, src.intellect4Or],
    sourceStatus:'official', sourceLabel:'Prime Intellect 공식 블로그',
    apiPricing:{
      status:'verified', checkedAt, currency:'USD', unit:'100만 토큰', tier:'OpenRouter 표준 (무료판 :free 별도)',
      rates:[{label:'입력', amount:0.1}, {label:'출력', amount:0.4}],
      source:src.intellect4Or,
      note:'OpenRouter 2026-12-20 확인 기준 입력 $0.10 / 출력 $0.40입니다. 무료판(prime-intellect/intellect-4:free)은 $0/$0으로 별도 표시됩니다.'
    },
    benchmarkReview:{
      checkedAt, scope:'official-blog', source:src.intellect4Blog, aaStatus:'unconfirmed',
      note:'공식 블로그의 발표 측 평가 수치(DeepSWE 1.1, Terminal-Bench 2.1, AutomationBench v1.0.6)를 참고 코호트로 등록했습니다.'
    }
  });

  // 2. LangChain raven-1 (2026-12-16)
  model({
    id:'raven-1', name:'raven-1', family:'raven', provider:'LangChain', region:'US', category:'decision',
    announcementDate:'2026-12-16', releaseDate:'2026-12-16', previewDate:null, apiDate:'2026-12-16', weightsDate:null,
    accessType:'api-only', access:'LangSmith Online Evaluators · OpenRouter (langchain/raven-1:free) · Vercel AI Gateway',
    license:'LangChain 서비스 약관 (OpenRouter 무료판 제공)', params:'비공개',
    context:'수백만 토큰 실행 궤적 지원', modality:'텍스트 · 도구 호출 실행 궤적 → 평가 응답 · 근거 위치',
    highlight:'AI 에이전트의 전체 대화·도구 호출 실행 궤적을 분석해 여러 평가 질문에 한 번에 답하고 근거 위치를 제시하는 평가 모델이다.',
    note:'LangChain 공식 블로그(2026-12-16): LangSmith Online Evaluators, OpenRouter(무료판 :free), Vercel AI Gateway로 제공된다.',
    source:src.raven1Blog, sources:[src.raven1Blog],
    sourceStatus:'official', sourceLabel:'LangChain 공식 블로그',
    apiPricing:{
      status:'no-public-rate', checkedAt, source:src.raven1Blog,
      note:'OpenRouter 목록에 무료판(langchain/raven-1:free, $0/$0)이 표시되지만 정식 유료 API 단가는 공식 블로그에서 확인되지 않았습니다.'
    },
    benchmarkReview:{
      checkedAt, scope:'announcement-only', source:src.raven1Blog, aaStatus:'unconfirmed',
      note:'공식 블로그에서 독립 리더보드 비교 수치는 확인되지 않았습니다.'
    }
  });

  // 3. Perplexity Guardian 1 Decider (2026-12-16)
  model({
    id:'guardian-1-decider', name:'Perplexity Guardian 1 Decider', family:'Guardian', provider:'Perplexity', region:'US', category:'decision',
    announcementDate:'2026-12-16', releaseDate:'2026-12-16', previewDate:null, apiDate:'2026-12-16', weightsDate:null,
    accessType:'api-only', access:'OpenRouter (perplexity/guardian-1-decider)',
    license:'Perplexity 상용 약관', params:'비공개', context:'미공개',
    modality:'텍스트 · 에이전트 활동 로그 → 보안 탐지 · 의사결정 판정',
    highlight:'보안 탐지와 AI 에이전트 모니터링에 특화된 Perplexity의 의사결정 모델이다.',
    note:'Perplexity 공식 블로그 목록(2026-12-16) 소개 문구와 OpenRouter 최신 모델 목록으로 확인했습니다. 블로그 본문 열기가 자동화 제한으로 보류돼 세부 사양·평가 수치는 추후 재확인합니다.',
    source:src.guardian1Blog, sources:[src.guardian1Blog, src.guardian1Or],
    sourceStatus:'official', sourceLabel:'Perplexity 공식 블로그',
    apiPricing:{
      status:'verified', checkedAt, currency:'USD', unit:'100만 토큰', tier:'OpenRouter 표기 (2026-12-20 확인)',
      rates:[{label:'입력', amount:0.02}, {label:'출력', amount:0}],
      source:src.guardian1Or,
      note:'OpenRouter 2026-12-20 표기 기준 입력 $0.02 / 출력 $0입니다. 블로그 본문 기준 세부 과금 조건은 추가 확인이 필요합니다.'
    },
    benchmarkReview:{
      checkedAt, scope:'listing-only', source:src.guardian1Blog, aaStatus:'unconfirmed',
      note:'공식 블로그 본문 접근 보류로 평가 수치는 미등록 상태입니다.'
    }
  });

  // 4. Apple FLiTo (HF checkpoint commit Dec 15; year not printed on commit list)
  model({
    id:'apple-flito', name:'FLiTo', family:'FLiTo', provider:'Apple', region:'US', category:'3d',
    announcementDate:'2026-12-15', releaseDate:'2026-12-15', previewDate:null, apiDate:null, weightsDate:'2026-12-15',
    accessType:'custom-license', access:'Hugging Face 체크포인트 (apple/FLiTo) · Apple ML Research 코드',
    license:'Apple Machine Learning Research Model License (apple-amlr; 기본 배경 제거기 BRIA RMBG-2.0 비상업적)',
    params:'비공개', context:'단일 이미지 입력', modality:'단일 이미지 → 3D Gaussian · 메시',
    highlight:'단일 이미지에서 3D Gaussian과 메시를 1단계로 빠르게 생성하는 Apple 연구 모델이다(B200 0.2초, M5 Max 3.2초).',
    note:'Hugging Face 커밋 기록상 체크포인트 출시 커밋은 12월 15일(12월 17일 커밋은 H100 실행 시간 추가). 커밋 목록에 연도가 표기되지 않았고 카드의 논문 링크는 자리표시자(XXXX.XXXXX) 상태입니다. 런타임에 내려받는 기본 배경 제거기(BRIA RMBG-2.0)는 비상업적 라이선스가 적용됩니다.',
    source:src.flitoCard, sources:[src.flitoCard, src.flitoPage, src.flitoRepo, src.flitoCommits],
    sourceStatus:'official', sourceLabel:'Apple Hugging Face 모델 카드',
    apiPricing:{
      status:'no-public-rate', checkedAt, source:src.flitoCard,
      note:'로컬 실행용 3D 모델 체크포인트로 공식 API 단가가 없습니다.'
    },
    benchmarkReview:{
      checkedAt, scope:'model-card-speed-only', source:src.flitoCard, aaStatus:'not-applicable',
      note:'모델 카드의 실행 속도(B200 0.2초, M5 Max 3.2초)만 메모에 기록했습니다.'
    }
  });

  // 5. NVIDIA Nemotron-Labs-Cascade-3-30B-A3B (date omitted because model card prints no release date)
  model({
    id:'nemotron-labs-cascade-3-30b-a3b', name:'Nemotron-Labs-Cascade-3-30B-A3B', family:'Nemotron', provider:'NVIDIA', region:'US', category:'reasoning',
    announcementDate:null, releaseDate:null, previewDate:null, apiDate:null, weightsDate:null,
    accessType:'open-weights', access:'Open weights · Hugging Face (nvidia/Nemotron-Labs-Cascade-3-30B-A3B)',
    license:'OpenMDW License Agreement 1.1',
    params:'31.6B total · 약 3B active (MoE)', context:'1,048,576 tokens',
    modality:'텍스트 → 텍스트 · 에이전트 코딩',
    highlight:'1M 토큰 컨텍스트를 지원하는 OpenMDW 1.1 기반의 30B급(활성 ~3B) 에이전트 코딩 MoE 오픈웨이트 모델이다.',
    note:'Hugging Face 모델 카드에 정확한 출시일이 명시되지 않아 날짜 필드는 비워 두었습니다(2026-12-20 인기 목록에서 확인). 모델 카드 보고 수치만 별도 코호트로 등록했습니다.',
    source:src.cascade3Card, sources:[src.cascade3Card],
    sourceStatus:'official', sourceLabel:'NVIDIA Hugging Face 모델 카드',
    apiPricing:{
      status:'no-public-rate', checkedAt, source:src.cascade3Card,
      note:'OpenMDW 1.1 오픈웨이트 모델로 공식 API 단가가 확인되지 않았습니다.'
    },
    benchmarkReview:{
      checkedAt, scope:'official-card', source:src.cascade3Card, aaStatus:'unconfirmed',
      note:'NVIDIA 모델 카드 보고 수치(SWE Verified 75.7, SWE Pro V1 59.4, Terminal Bench 2.1 85.3, AIME26 93.8, GPQA-Diamond 84.8)를 참고 코호트로 등록했습니다.'
    }
  });

  // 6. Append Mistral 5 official launch blog URL without altering verified docs.mistral.ai pricing
  appendSources('mistral-5-flash-preview', [src.mistralNews]);
  appendSources('mistral-5-nano-preview', [src.mistralNews]);

  // 7. Metrics
  metricIfMissing('tinkerBenchAa', 'TinkerBench-AA',
    'AI 에이전트가 소형 모델을 골라 실제 과제에 맞게 파인튜닝하는 능력을 품질·비용 Pareto Lift Score로 재는 Artificial Analysis × Thinking Machines 평가(2026-12-18 공개).',
    'higher', 'agent');
  metricIfMissing('deepSwe11', 'DeepSWE 1.1',
    '소프트웨어 엔지니어링 과제 해결률. 출처·실행 환경별 코호트를 분리해 참고 표시합니다.',
    'higher', 'coding');
  metricIfMissing('terminalBench21', 'Terminal-Bench 2.1',
    '터미널 에이전트 과제 수행률. 모델 카드·공식 블로그 보고 수치는 독립 실행과 분리합니다.',
    'higher', 'coding');
  metricIfMissing('automationBench106', 'AutomationBench v1.0.6',
    '업무 자동화 평가 v1.0.6 점수. v1.5 코호트와 직접 비교하지 않습니다.',
    'higher', 'agent');
  metricIfMissing('sweVerifiedCard', 'SWE-bench Verified (카드)',
    '모델 카드에 보고된 SWE-bench Verified 점수. 하니스 차이를 고려해 참고 코호트로 표시합니다.',
    'higher', 'coding');
  metricIfMissing('sweProV1', 'SWE Pro V1',
    '모델 카드에 보고된 SWE Pro V1 점수.',
    'higher', 'coding');
  metricIfMissing('aime26', 'AIME26',
    'AIME 2026 수학 경시 평가 점수.',
    'higher', 'reasoning');

  // 8. TinkerBench-AA leaderboard (all 14 models, 2026-12-18 article)
  for (const [modelId, modelVariant, score, officialRank] of WEEKLY_20261220.tinkerBenchAaRows) {
    if (!models.some(m => m.id === modelId)) throw new Error('Unknown TinkerBench-AA model: ' + modelId);
    add({
      modelId, modelVariant, officialRank,
      benchmark:'tinkerBenchAa', score, unit:'점',
      cohort:'aa-tinkerbench-20261218',
      cohortLabel:'TinkerBench-AA · 전체 14개 설정 · 2026-12-18 발표',
      benchmarkVersion:'TinkerBench-AA (Pareto Lift Score)',
      source:src.tinkerAaBoard, sourceLabel:'Artificial Analysis · TinkerBench-AA',
      publishedAt:'2026-12-18', snapshotDate:'2026-12-20',
      sourceType:'independent-leaderboard', rankMode:'official',
      harness:'Artificial Analysis 독립 실행 (공개 10 + 비공개 10 과제)',
      comparisonNote:'품질과 추론 비용 개선의 Pareto Lift Score 평균입니다.'
    });
  }

  // 9. INTELLECT-4 official blog scores (provider-reported)
  for (const [benchmark, score, benchmarkVersion] of [
    ['deepSwe11', 58.0, 'DeepSWE 1.1'],
    ['terminalBench21', 81.0, 'Terminal-Bench 2.1'],
    ['automationBench106', 74.5, 'AutomationBench v1.0.6']
  ]) {
    add({
      modelId:'intellect-4', modelVariant:'공식 블로그 보고',
      benchmark, score, unit:'%',
      cohort:'prime-intellect-intellect-4-20261218',
      cohortLabel:'Prime Intellect 공식 블로그 · INTELLECT-4',
      benchmarkVersion, source:src.intellect4Blog, sourceLabel:'Prime Intellect 공식 블로그',
      publishedAt:'2026-12-18', sourceType:'provider-reported', rankMode:'reference',
      harness:'발표 측 평가(비교 모델별 환경 상이 · 최고값 보고)',
      comparisonNote:'독립 리더보드와 직접 비교하지 않습니다.'
    });
  }

  // 10. NVIDIA Nemotron-Labs-Cascade-3-30B-A3B model card scores (provider-reported)
  for (const [benchmark, score, benchmarkVersion] of [
    ['sweVerifiedCard', 75.7, 'SWE Verified'],
    ['sweProV1', 59.4, 'SWE Pro V1'],
    ['terminalBench21', 85.3, 'Terminal Bench 2.1'],
    ['aime26', 93.8, 'AIME26'],
    ['gpqa', 84.8, 'GPQA-Diamond']
  ]) {
    add({
      modelId:'nemotron-labs-cascade-3-30b-a3b', modelVariant:'모델 카드 보고',
      benchmark, score, unit:'%',
      cohort:'nvidia-cascade3-card-20261220',
      cohortLabel:'NVIDIA Hugging Face 모델 카드 · Cascade-3',
      benchmarkVersion, source:src.cascade3Card, sourceLabel:'NVIDIA Hugging Face 모델 카드',
      sourceType:'provider-reported', rankMode:'reference',
      harness:'NVIDIA 모델 카드 표기',
      comparisonNote:'정확한 출시일 미표기. 독립 실행과 직접 비교하지 않습니다.'
    });
  }

  // 11. Non-model notable announcements snapshot notes
  if (Array.isArray(snapshots)) {
    upsert(snapshots, {
      id:'aa-optima-cli-20261217',
      date:'2026-12-17', checkedAt,
      title:'Optima CLI (도구 발표 · 모델 아님)',
      source:src.optimaAa,
      summary:'Artificial Analysis가 터미널·코딩 에이전트(Claude Code, Codex, Cursor, Gemini CLI, GitHub Copilot, OpenCode, Windsurf)용 로컬 평가 CLI를 공개했다. 라이선스와 가격은 기사에서 미명시.'
    }, s => s.id);
    upsert(snapshots, {
      id:'anthropic-claude-conjectures-20261217',
      date:'2026-12-17', checkedAt,
      title:'Claude Conjectures (연구·도구 발표 · 모델 아님)',
      source:src.conjectures,
      summary:'Anthropic이 Claude 에이전트의 생물학적 추정 카탈로그와 단백질 구조 비교 도구 VIA-align을 공개했다. 신규 AI 모델 출시는 아니다.'
    }, s => s.id);
  }
}
