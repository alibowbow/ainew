/* Carry 2026-12-10 – 12-21 releases into the other menus, checked 2026-12-22 KST.
 * - Finder · 판정·라우팅: decision models released after the 12-09 snapshot. Scores and task
 *   latency are AA Decision Index v2.1 (2026-12-18 board, rounded like the 12-09 snapshot);
 *   input price, context and inputs are the OpenRouter listing read 2026-12-22.
 * - History: three December milestones, with detail pages. Facts are the catalog's own
 *   records and their official sources.
 * Wire into index.html after history-details-5.js and the last catalog pack:
 *   <script src="menus-2026-12-22.js?v=1"></script>
 *   applyMenus20261222(MODELS, HISTORY);
 */
const MENUS_20261222_CHECKED = '2026-12-22';
const MENUS_20261222_DECISIONS = {
  'gemini-decision-2': {name: 'Gemini Decision 2', provider: 'Google', endpoint: 'google/gemini-decision-2',
    inputs: ['text', 'image', 'audio', 'video', 'file'], context: '262.1K', input: 0.1, free: false,
    fit: ['routing', 'vision', 'media', 'document'], score: 79, latency: 123,
    note: '음성 · 영상 · 파일까지 받는 판정 · Gemini Decision 1보다 AA 점수 13점 높음'},
  'nvidia-nemotron-3-5-decision-8b': {name: 'Nemotron 3.5 Decision 8B', provider: 'NVIDIA', endpoint: 'nvidia/nemotron-3.5-decision-8b',
    inputs: ['text'], context: '131.1K', input: 0.042, free: false,
    fit: ['routing'], score: 66, latency: 98,
    note: '가중치를 공개한 8B · 짧은 지연의 텍스트 분류 · OpenRouter에 무료 라우트도 있음'},
  'clef-2': {name: 'Clef 2', provider: 'Cloudflare', endpoint: 'cloudflare/clef-2',
    inputs: ['text', 'image'], context: '65.5K', input: 0.24, free: false,
    fit: ['routing', 'vision'], score: null, latency: null,
    note: '이미지 최대 32장 · 한 번에 질문 64개를 판정 · Workers AI에서도 제공'},
  'koa-decisions-preview': {name: 'Koa Decisions (Preview)', provider: 'Salesforce', endpoint: null,
    inputs: ['text', 'image', 'audio'], context: '128K', input: 0, free: true,
    fit: ['routing', 'vision', 'media'], score: 81, latency: 251,
    note: 'AA 판단 점수 1위 · Agentforce Labs API 무료 프리뷰(요청 한도 있음, AA 기사 기준)'}
};
const MENUS_20261222_AA = 'https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index';

const HISTORY_20261222_LATE = [
 {date: '2026.12.16', era: 'agents', tag: 'CYBER DEFENSE', color: '#69a7ff',
  title: 'Gemini Titanium이 사이버 방어 전용 모델로 나오다',
  text: 'Google DeepMind가 취약점 발견부터 모의 침투까지 다루는 사이버 방어 모델 Gemini Titanium을 승인된 보안 파트너에게 먼저 공개했습니다.',
  impact: '공격에도 쓰일 수 있는 능력은 일반 API보다 심사를 거친 곳에 먼저 여는 방식이 대형 연구소의 기본 공개 방식으로 굳어졌습니다.',
  source: 'https://deepmind.google/blog/advancing-frontier-cyber-defense-with-gemini-titanium/', sourceLabel: 'Google DeepMind / Gemini Titanium'},
 {date: '2026.12.21', era: 'foundation-models', tag: 'MODEL FAMILY', color: '#c8f23c',
  title: 'Claude Opus 5.6 · Sonnet 5.6이 같은 값에 성능을 끌어올리다',
  text: 'Anthropic이 Claude Opus 5.6과 Sonnet 5.6을 내놓았습니다. 이전 세대와 같은 가격에 100만 토큰 컨텍스트를 지원하고, Sonnet 5.6은 무료 플랜의 기본 모델이 됐습니다.',
  impact: 'AA 지수에서 Opus 5.6이 상위 모델 Fable 5.2를 넘어서, 가격대가 낮은 모델이 한 세대 만에 윗급을 따라잡는 흐름이 이어졌습니다.',
  source: 'https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6', sourceLabel: 'Anthropic / Claude Opus 5.6 · Sonnet 5.6'},
 {date: '2026.12.21', era: 'science', tag: 'INVITE ONLY', color: '#ff725d',
  title: 'GPT-Ada가 칩 설계에 맞춘 초청제 모델로 나오다',
  text: 'OpenAI가 Voyager 프로그램과 함께 칩 설계와 소프트웨어 최적화에 강한 GPT-Ada를 공개했습니다. 일반 API 없이 초청받은 조직만 씁니다.',
  impact: '범용 모델 하나로 모든 일을 맡기던 흐름에서, 산업별 고난도 작업에 맞춘 모델을 골라 제공하는 방식이 늘고 있습니다.',
  source: 'https://openai.com/index/voyager/', sourceLabel: 'OpenAI / Voyager · GPT-Ada'}
];

const HISTORY_DETAILS_20261222_LATE = [
{
  id: 'gemini-titanium-2026',
  title: 'Gemini Titanium이 사이버 방어 전용 모델로 나오다',
  lead: 'Google DeepMind는 2026년 12월 16일 사이버 방어용 모델 Gemini Titanium을 발표했습니다. 취약점 발견, 패치, 모의 침투를 다루며, Fairwind Beacon 프로그램의 승인 파트너에게 먼저 제공하고 이후 Gemini for business API로 넓힐 계획입니다.',
  facts: [['개발', 'Google DeepMind'], ['발표', '2026년 12월 16일'], ['제공', 'Fairwind Beacon 승인 파트너 한정 · Gemini for business API로 확대 예정'], ['요금', '100만 토큰당 입력 $6 · 출력 $30'], ['입출력', '텍스트 · 코드 · 바이너리 → 텍스트 · 코드']],
  viz: {type: 'bars', title: '공개된 보안 평가', unit: '%', items: [['SRE-Bench (1회 시도)', 99.2, 'Google 측정'], ['SEC-Bench Pro', 92.2, 'Google 측정', true], ['ExploitBench PLUS · Chrome ACE', 63.5, '외부 평가 · Google 인용']], caption: '모두 Google 발표에 실린 값이며 하니스는 Antigravity입니다. 프롬프트 주입 공격 성공률(Gray Swan IPI 2.0)은 0.3%로 공개됐습니다.'},
  sections: [
    {h: '배경', p: ['코딩 모델이 좋아지면서 같은 능력이 취약점을 찾고 공격 코드를 쓰는 데도 쓰일 수 있다는 우려가 커졌습니다. 대형 연구소들은 보안 특화 능력을 일반 API에 바로 열기보다 심사를 거친 기관에 먼저 제공하는 방식을 택해 왔습니다.']},
    {h: '무엇을 했나', p: ['Gemini Titanium은 소스 코드와 바이너리를 읽고 취약점을 찾아 고치는 작업, 그리고 허가받은 범위 안의 모의 침투를 겨냥했습니다. 이름이 공개된 첫 파트너는 Armadin, Chainguard, CrowdStrike, Fortinet, Menlo Security, Palo Alto Networks, SentinelOne, Snowflake, Zscaler입니다.']},
    {h: '한계와 논쟁', p: ['공개된 점수 대부분은 Google이 자체 하니스로 측정한 값이고, 승인 파트너만 쓸 수 있어 외부에서 같은 조건으로 다시 재기 어렵습니다. 방어용으로 만든 능력이 공격에 쓰이지 않도록 누구에게 언제 넓힐지는 앞으로의 숙제로 남았습니다.']}
  ],
  related: ['gemini-4-neon-2026', 'chatgpt-skydive-2026', 'agent-evals-2026'],
  sources: [['Google DeepMind: Gemini Titanium', 'https://deepmind.google/blog/advancing-frontier-cyber-defense-with-gemini-titanium/'], ['평가 방법', 'https://deepmind.google/models/evals-methodology/gemini-titanium/'], ['Google 블로그', 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/']]
},
{
  id: 'claude-5-6-2026',
  title: 'Claude Opus 5.6 · Sonnet 5.6이 같은 값에 성능을 끌어올리다',
  lead: 'Anthropic은 2026년 12월 21일 Claude Opus 5.6과 Sonnet 5.6을 Claude 앱과 API에 출시했습니다. 두 모델 모두 100만 토큰 컨텍스트와 최대 12만 8천 토큰 출력을 지원하고, 가격은 5.5 세대와 같습니다. Sonnet 5.6은 무료 플랜의 기본 모델이 됐습니다.',
  facts: [['개발', 'Anthropic'], ['출시', '2026년 12월 21일 · Claude 앱 · API'], ['컨텍스트', '100만 토큰 · 최대 출력 12.8만 토큰'], ['요금 (100만 토큰)', 'Opus 5.6 $4 / $20 · Sonnet 5.6 $2 / $10'], ['지식 기준', '2026년 10월']],
  viz: {type: 'bars', title: 'AA Intelligence Index v5.1 (최고 설정)', unit: '점', items: [['Claude Sonnet 5.5', 52, '2026.09'], ['Claude Opus 5.5', 55, '2026.09'], ['Claude Sonnet 5.6', 59, '2026.12'], ['Claude Fable 5.2', 62, '2026.11 · 상위 모델'], ['Claude Opus 5.6', 65, '2026.12', true]], caption: 'Artificial Analysis가 같은 9개 평가로 잰 공식 지수입니다. 가격은 Opus 5.6이 Fable 5.2의 절반입니다.'},
  sections: [
    {h: '배경', p: ['Anthropic은 크기별로 Haiku, Sonnet, Opus를 두고 그 위에 Fable을 둡니다. 2026년 9월 Opus 5.5와 Sonnet 5.5, 11월 Fable 5.2가 나온 뒤 석 달 만의 주력 모델 교체입니다.']},
    {h: '무엇이 달라졌나', p: ['Anthropic은 코딩, 시각 이해, 3D 제작이 크게 좋아졌다고 밝혔습니다. 자체 측정에서 Terminal-Bench 4.1은 Opus 5.6 73%, Sonnet 5.6 67.9%였고, Cognition의 FrontierCode 2.0에서는 각각 57.6%와 52.1%를 기록했습니다.', '독립 평가인 AA Intelligence Index v5.1에서는 Opus 5.6이 65점으로 상위 모델 Fable 5.2(62점)를 넘었습니다.']},
    {h: '의미와 한계', p: ['같은 가격에 성능이 오르면서 비싼 상위 모델을 써야 할 이유가 줄었습니다. 다만 Terminal-Bench와 FrontierCode 수치는 Anthropic이 정한 하니스와 설정에서 잰 값이라, 다른 회사 모델과 견줄 때는 독립 순위를 함께 봐야 합니다.']}
  ],
  related: ['claude-opus-5-2026', 'gpt-6-3-astra-2026', 'agent-evals-2026'],
  sources: [['Anthropic: Claude Opus 5.6 · Sonnet 5.6', 'https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6'], ['Artificial Analysis Intelligence Index', 'https://artificialanalysis.ai/']]
},
{
  id: 'gpt-ada-2026',
  title: 'GPT-Ada가 칩 설계에 맞춘 초청제 모델로 나오다',
  lead: 'OpenAI는 2026년 12월 21일 산업 협력 프로그램 Voyager와 함께 GPT-Ada를 발표했습니다. 칩 설계와 소프트웨어 최적화에서 GPT-6.3 Astra를 넘어섰다고 밝혔고, 일반 API 없이 OpenAI에 따로 문의해 초청받은 조직만 쓸 수 있습니다.',
  facts: [['개발', 'OpenAI'], ['발표', '2026년 12월 21일 · OpenAI Voyager'], ['제공', '초청제 · 공개 API와 요금 없음'], ['입출력', '텍스트 · 이미지 · 오디오 → 텍스트'], ['GPQA Diamond', '96.97% · OpenAI 측정']],
  viz: {type: 'bars', title: 'GDPx v1.0 전체 점수', unit: '%', items: [['Claude Opus 5.5', 11.9, ''], ['Claude Fable 5.2', 16.4, ''], ['GPT-6.2 Astra', 19.3, ''], ['GPT-6.3 Astra', 29.3, ''], ['GPT-Ada', 33.6, 'Codex 하니스', true]], caption: '실제 업무 산출물을 평가하는 GDPx 공개 순위(2026-12-21) 값입니다. 칩 설계 부문 점수는 OpenAI가 따로 발표했습니다(GPT-Ada 37.1점 · Claude Fable 5.2 15.6점).'},
  sections: [
    {h: '배경', p: ['2026년 들어 주요 연구소는 범용 주력 모델과 별도로 법률, 의료, 보안처럼 분야를 좁힌 모델이나 구성을 내놓기 시작했습니다. OpenAI도 11월 Astra for Law와 의료용 구성을 공개했습니다.']},
    {h: '무엇을 했나', p: ['GPT-Ada는 반도체 설계와 성능 최적화처럼 검증이 까다로운 공학 작업을 겨냥했습니다. OpenAI는 Voyager를 통해 참여 기업과 함께 실제 업무에 적용하며, 별도 안전 문서도 공개했습니다.']},
    {h: '한계와 논쟁', p: ['초청받은 조직만 쓸 수 있어 외부에서 직접 성능을 확인하기 어렵습니다. 칩 설계 점수는 OpenAI 자체 측정이고 하니스도 공개되지 않았습니다. 공개 순위인 GDPx에서는 1위였지만 GPT-6.3 Astra와의 차이는 4.3점입니다.']}
  ],
  related: ['gpt-6-3-astra-2026', 'claude-5-6-2026', 'agent-evals-2026'],
  sources: [['OpenAI: Voyager', 'https://openai.com/index/voyager/'], ['GPT-Ada 안전 문서', 'https://deploymentsafety.openai.com/gpt-ada'], ['OpenAI: GPT-Ada 물리 연구', 'https://openai.com/index/gpt-ada-physics/']]
}
];
if (typeof addHistoryDetails === 'function') addHistoryDetails(HISTORY_DETAILS_20261222_LATE);

// Benchmark-only entries that are a preview or a setting of a catalog model: their rows move to the
// catalog model as a variant, so they show on its page. Different products (Command A+, Ideogram 4.0
// Fast on Fal) and unclear versions (Qwen 3.8 Max without a date) stay separate.
const MENUS_20261222_ENTRY_MERGE = [
  ['e-gemini-3-1-pro-preview', 'gemini-3-1-pro', 'Preview'],
  ['e-gemini-3-1-pro-preview-high', 'gemini-3-1-pro', 'Preview · High'],
  ['e-gemini-3-1-pro-preview-low', 'gemini-3-1-pro', 'Preview · Low'],
  ['e-gemini-2-5-pro-dec-2025', 'gemini-2-5-pro', '2025-12 버전'],
  ['e-magi-2-preview', 'magi-2', 'Preview'],
  ['e-cosmos3-super-text2image-agentic', 'cosmos3-super-text2image', 'agentic'],
  ['e-molmobot', 'ai2-molmobot', 'π₀'],
  ['e-wall-wm-2-0-preview', 'x-square-wall-wm-2-0', 'Preview']
];
function menusMergeEntries(models, rows){
  const key = r => [r.modelId, r.benchmark, r.cohort, r.modelVariant || ''].join('|');
  for (const [from, to, label] of MENUS_20261222_ENTRY_MERGE) {
    if (!models.some(m => m.id === to)) continue;
    const taken = new Set(rows.filter(r => r.modelId === to).map(key));
    for (const r of rows) {
      if (r.modelId !== from) continue;
      const moved = Object.assign({}, r, {modelId: to, modelVariant: r.modelVariant ? label + ' · ' + r.modelVariant : label});
      if (taken.has(key(moved))) continue;
      taken.add(key(moved));
      Object.assign(r, {modelId: to, modelVariant: moved.modelVariant});
    }
    if (typeof BENCH_ENTRIES !== 'undefined' && !rows.some(r => r.modelId === from)) {
      const at = BENCH_ENTRIES.findIndex(e => e.id === from);
      if (at > -1) BENCH_ENTRIES.splice(at, 1);
    }
  }
}
function applyMenus20261222(models, history, rows){
  if (Array.isArray(rows)) menusMergeEntries(models, rows);
  for (const [id, d] of Object.entries(MENUS_20261222_DECISIONS)) {
    const model = models.find(m => m.id === id);
    if (!model) continue;
    const source = d.endpoint ? 'https://openrouter.ai/' + d.endpoint : MENUS_20261222_AA;
    model.decision = Object.assign({}, d, {source, aaSource: d.score === null ? null : MENUS_20261222_AA, checkedAt: MENUS_20261222_CHECKED});
  }
  if (!Array.isArray(history)) return;
  for (const event of HISTORY_20261222_LATE) {
    if (history.some(h => h.date === event.date && h.title === event.title)) continue;
    const at = history.findLastIndex(h => /^\d{4}\.\d{2}\.\d{2}$/.test(h.date) && h.date <= event.date);
    history.splice(at + 1, 0, Object.assign({checkedAt: MENUS_20261222_CHECKED}, event));
  }
}
