/* Artificial Analysis Intelligence Index v5.0.2 review.
 * Leaderboard scores refreshed 2026-12-14, checked 2026-12-15 KST.
 * One representative configuration per model, in the publisher's order; scores are the
 * rounded values Artificial Analysis itself prints (65 / 64 / 63 …), never recomputed here.
 */
const AA_RELEASE_20261215 = {
  checkedAt:'2026-12-15',
  snapshotDate:'2026-12-14',
  publishedAt:'2026-12-11',
  version:'v5.0.2',
  leaderboard:'https://artificialanalysis.ai/leaderboards/models',
  evaluation:'https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index',
  article:'https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence',
  modelPage:'https://artificialanalysis.ai/models/gpt-6-3-astra',
  chart:'https://cdn.sanity.io/images/6vfeftx9/articles/ca901d24b285ac9a68a3210cf61e85e252254d40-905x1000.png?w=1200&auto=format',
  cohort:'aa-v502-checked-20261215',
  astraCohort:'aa-v502-astra-20261215',
  // Model-level best configuration. Ties keep the publisher's order.
  models:[
    ['claude-fable-5-2','Claude Fable 5.2','Max, Default Fallback',65],
    ['gpt-6-3-astra','GPT-6.3 Astra','Max',64],
    ['gpt-6-2-astra','GPT-6.2 Astra','Xhigh',62],
    ['gemini-4-neon','Gemini 4 Neon','Xhigh',62],
    ['gemini-4-carbon','Gemini 4 Carbon','High',60],
    ['claude-opus-5-5','Claude Opus 5.5','Max, Default Fallback',59],
    ['gpt-6-astra','GPT-6 Astra','Max',57],
    ['gpt-6-2-sol','GPT-6.2 Sol','Max',57],
    ['claude-sonnet-5-5','Claude Sonnet 5.5','Max, Default Fallback',55],
    ['gpt-6-1-sol','GPT-6.1 Sol','Max',55],
    ['gemini-4-hydrogen','Gemini 4 Hydrogen','Xhigh',54],
    ['gemini-4-argon','Gemini 4 Argon','High',51],
    ['gpt-6-1-terra','GPT-6.1 Terra','Max',51],
    ['claude-fable-5-1','Claude Fable 5.1','Max',50],
    ['muse-wonder-full','Muse Wonder Full','Max',50],
    ['kimi-k3-1-pro','Kimi K3.1 Pro','',47],
    ['minimax-m4','MiniMax M4','',47],
    ['claude-opus-5','Claude Opus 5','Max',44],
    ['gpt-6-sol','GPT-6 Sol','Max',44],
    ['muse-wonder','Muse Wonder','Max',44]
  ],
  // GPT-6.3 Astra settings reported by Artificial Analysis.
  astraSettings:[
    ['Max',64,'AA 허용 도구 · $6.13/task'],
    ['Persistent',63,'AA 허용 도구 · Max 대비 약 3배 비용'],
    ['Xhigh',62,'세부 비용 미공개'],
    ['High',61,'세부 비용 미공개'],
    ['Medium',57,'세부 비용 미공개'],
    ['Low',43,'세부 비용 미공개']
  ]
};

function applyAaCurrent20261215(models, metrics, rows, snapshots) {
  const aa = AA_RELEASE_20261215;
  const checkedAt = aa.checkedAt;
  const rowKey = item => [item.modelId,item.benchmark,item.cohort,item.modelVariant || ''].join('|');
  function upsert(list, value, key) {
    const index = list.findIndex(item => key(item) === key(value));
    if (index === -1) list.push(value);
    else list[index] = value;
  }

  metrics.aaIntelligenceV502 = {
    key:'aaIntelligenceV502', name:'AA Intelligence Index v5.0.2', direction:'higher', rankable:false,
    description:'AA-Briefcase v1.1, AutomationBench-AA, Terminal-Bench 4.1, FrontierCode-AA 2.0, AA-Omniscience v1.1, GDP.pdf, HLE-Diamond, CritPt v2(hard), Terminal-Bench-Science 0.1의 4개 범주 가중 합성 지수.'
  };

  const source = {
    benchmark:'aaIntelligenceV502', unit:'점', cohort:aa.cohort,
    cohortLabel:'Artificial Analysis v5.0.2 · 모델별 대표 설정 · 2026-12-15 확인',
    benchmarkVersion:'Artificial Analysis Intelligence Index · v5.0.2',
    source:aa.leaderboard, sourceLabel:'Artificial Analysis 공식 리더보드',
    checkedAt, snapshotDate:aa.snapshotDate, evaluationDate:null, publishedAt:null,
    sourceType:'independent-leaderboard', rankMode:'reference',
    harness:'Artificial Analysis 독립 9개 평가 구성', tools:'평가별 AA 허용 도구',
    comparisonNote:'공개 리더보드의 모델별 대표 설정을 게시 순서대로 발췌했습니다. 표시값은 AA가 반올림해 공개한 점수이며 제공사 발표 코호트와 섞지 않습니다.'
  };
  for (const [modelId, name, variant, score] of aa.models) {
    if (!models.some(m => m.id === modelId)) throw new Error('Unknown AA v5.0.2 model: ' + modelId);
    upsert(rows, Object.assign({}, source, {
      modelId, modelVariant:variant, score,
      reasoningBudget:(variant || '별도 설정 미기재') + ' · 세부 토큰 예산 미공개'
    }), rowKey);
  }

  const astraSource = {
    benchmark:'aaIntelligenceV502', unit:'점', cohort:aa.astraCohort,
    cohortLabel:'AA v5.0.2 · GPT-6.3 Astra 설정별 · 2026-12-11 발표',
    benchmarkVersion:'Artificial Analysis Intelligence Index · v5.0.2',
    source:aa.article, sourceLabel:'Artificial Analysis GPT-6.3 Astra 분석', methodologySource:aa.evaluation,
    checkedAt, snapshotDate:aa.snapshotDate, evaluationDate:null, publishedAt:aa.publishedAt,
    sourceType:'independent-leaderboard', rankMode:'reported',
    harness:'Artificial Analysis 독립 9개 평가', comparisonNote:'Persistent는 effort 수준이 아니라 과제별 시간 한도를 쓰는 별도 추론 모드입니다. 설정이 달라 같은 모델의 다른 행과 순위를 합치지 않습니다.'
  };
  for (const [variant, score, tools] of aa.astraSettings) {
    upsert(rows, Object.assign({}, astraSource, {
      modelId:'gpt-6-3-astra', modelVariant:variant, score, tools,
      reasoningBudget:variant === 'Persistent' ? 'Persistent · 과제별 deadline(최대 24시간)' : variant + ' · 세부 토큰 예산 미공개'
    }), rowKey);
  }

  upsert(snapshots, {
    id:'aa-v502-current-20261215', key:'aaIntelligenceV502',
    name:'Artificial Analysis Intelligence Index v5.0.2',
    version:'Artificial Analysis Intelligence Index v5.0.2',
    checkedAt, snapshotDate:aa.snapshotDate, source:aa.leaderboard,
    sourceLabel:'Artificial Analysis 공식 리더보드',
    note:'2026-12-14 갱신된 공개 리더보드에서 등록 모델 20개의 대표 설정과 GPT-6.3 Astra의 설정별 점수를 확인했습니다. Fusion·agent 시스템 행은 모델 순위와 섞지 않았습니다.'
  }, item => item.id);

  // The overview and the benchmark home read this pointer; it now carries the v5.0.2 list.
  if (typeof AA_CURRENT !== 'undefined') {
    AA_CURRENT.version = aa.version;
    AA_CURRENT.checkedAt = aa.checkedAt;
    AA_CURRENT.leaderboard = aa.leaderboard;
    AA_CURRENT.models = aa.models;
    AA_CURRENT.newIds = ['gpt-6-3-astra'];
    AA_CURRENT.article = aa.article;
  }
}
