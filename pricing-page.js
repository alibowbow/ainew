/* 가격 menu (added 2026-12-22): #/pricing, #/pricing/value, #/pricing/media, #/pricing/changes.
 * Every number is read from MODELS[].apiPricing at render time, so a weekly pricing pack updates this page
 * too. Currencies are never converted: CNY rows keep ¥ and stay out of cost rankings. */
const PRICING_TABS = [['', '토큰 요금'], ['value', '가격 대비 성능'], ['media', '이미지 · 음성 · 영상'], ['changes', '요금 변화']];
const PRICING_PRESETS = {
  chat: {label: '챗봇 상담', input: 1500, output: 400, calls: 30000, cache: 0},
  docs: {label: '긴 문서 요약', input: 40000, output: 1200, calls: 2000, cache: 0},
  agent: {label: '코딩 에이전트', input: 60000, output: 1500, calls: 5000, cache: 90},
  label: {label: '짧은 글 분류', input: 600, output: 20, calls: 500000, cache: 0}
};
const PRICING_GROUPS = [['all', '생성 모델'], ['official', '공식 요금'], ['reference', '참고 요금'], ['hosted', '공개 가중치 호스팅'], ['decision', '판정 모델']];
const PRICING = {preset: 'chat', usage: Object.assign({}, PRICING_PRESETS.chat), group: 'all', query: '', sort: {key: 'score', dir: 'desc'}, all: false};
const PRICING_PAGE_SIZE = 25;

/* ---------- Reading rates ----------
 * Rate labels are free text. Each reading names the condition it is based on, so a peak, regional or
 * short-context rate never passes for an unconditional one. */
const PRICING_LABELS = [
  // [input label, output label, cached label, condition]
  ['입력', '출력', /^캐시 (입력|읽기)$/, ''],
  ['입력 정가', '출력 정가', /^캐시 입력/, '할인 전 정가'],
  ['입력 · 피크', '출력 · 피크', /^캐시 적중 · 피크$/, '피크 시간 · 오프피크는 절반'],
  ['입력 · cache miss', '출력', /^입력 · cache hit$/, ''],
  ['입력 · Singapore', '출력 · Singapore', /^캐시 적중 · Singapore$/, '싱가포르 리전'],
  ['입력 ≤100K', '출력 ≤100K', /^캐시 읽기 ≤100K$/, '입력 10만 토큰 이하'],
  ['Pro 입력', 'Pro 출력', /^Pro 캐시 적중$/, 'Pro 등급'],
  ['Global 입력', '출력', /^캐시 입력$/, 'Global 엔드포인트']
];
const PRICING_TEXT_CATEGORIES = ['llm', 'reasoning', 'multimodal', 'decision'];
function pricingTokens(model){
  const pricing = model && model.apiPricing;
  if (!pricing || !PRICING_TEXT_CATEGORIES.includes(model.category)) return null;
  const hosted = pricing.status === 'provider-dependent' ? pricing.hostedFrom : null;
  const shown = hosted || (pricing.status === 'verified' || pricing.status === 'reference' ? pricing : null);
  if (!shown || !shown.rates || !/^100만 (입력 )?토큰/.test(shown.unit)) return null;
  const rate = label => { const hit = shown.rates.find(item => typeof label === 'string' ? item.label === label : label.test(item.label)); return hit ? Number(hit.amount) : null; };
  const set = PRICING_LABELS.find(([input]) => rate(input) !== null);
  if (!set) return null;
  const output = rate(set[1]);
  if (output === null && model.category !== 'decision') return null;
  return {
    model, input: rate(set[0]), output: output || 0, cached: rate(set[2]), currency: shown.currency,
    basis: hosted ? 'hosted' : pricing.status === 'verified' ? 'official' : 'reference',
    condition: hosted ? hosted.provider + ' 최저가' : set[3],
    checkedAt: shown.checkedAt || pricing.checkedAt, source: shown.source || pricing.source
  };
}
function pricingRows(){
  const scores = aaIndexScores();
  return MODELS.map(pricingTokens).filter(Boolean).map(row => Object.assign(row, {score: scores.has(row.model.id) ? scores.get(row.model.id) : null}));
}
function pricingCost(row, usage){
  const share = Math.min(100, Math.max(0, Number(usage.cache) || 0)) / 100, cached = row.cached === null ? row.input : row.cached;
  const perCall = usage.input * ((1 - share) * row.input + share * cached) + usage.output * row.output;
  return perCall * usage.calls / 1e6;
}
// AA's convention: three input tokens for every output token.
function pricingBlend(row){ return (row.input * 3 + row.output) / 4; }
function pricingMoney(value, currency){
  if (value === null || value === undefined) return '—';
  const sign = currency === 'CNY' ? '¥' : '$', number = Number(value);
  if (number === 0) return '무료';
  if (number >= 100) return sign + Math.round(number).toLocaleString('en-US');
  if (number >= 1) return sign + number.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const text = String(Number(number.toPrecision(3)));
  return sign + (text.length < 4 ? number.toFixed(2) : text);
}

/* ---------- 토큰 요금 ---------- */
const PRICING_COLUMNS = [
  {key: 'name', label: '모델', sortable: true}, {key: 'score', label: 'AA 지수', sortable: true, align: 'end'},
  {key: 'input', label: '입력', sortable: true, align: 'end'}, {key: 'output', label: '출력', sortable: true, align: 'end'},
  {key: 'cached', label: '캐시 입력', sortable: true, align: 'end'}, {key: 'cost', label: '월 비용', sortable: true, align: 'end'}, {key: 'basis', label: '기준'}
];
function pricingInGroup(row, group){
  if (group === 'decision') return row.model.category === 'decision';
  if (row.model.category === 'decision') return false;
  return group === 'all' || row.basis === group;
}
function pricingFiltered(){
  const query = PRICING.query.trim().toLowerCase(), {key, dir} = PRICING.sort, sign = dir === 'asc' ? 1 : -1;
  const read = row => key === 'name' ? row.model.name.toLowerCase() : key === 'cost' ? pricingCost(row, PRICING.usage) : row[key];
  return pricingRows()
    .filter(row => pricingInGroup(row, PRICING.group) && (!query || (row.model.name + ' ' + row.model.provider + ' ' + row.model.family).toLowerCase().includes(query)))
    .sort((a, b) => {
      // CNY never competes with USD, and a missing value always sorts last.
      if (['input', 'output', 'cached', 'cost'].includes(key) && a.currency !== b.currency) return a.currency === 'USD' ? -1 : 1;
      const x = read(a), y = read(b);
      if (x === null || y === null) return x === y ? String(b.model.date || '').localeCompare(String(a.model.date || '')) : x === null ? 1 : -1;
      return (typeof x === 'string' ? x.localeCompare(y, 'ko') : x - y) * sign || String(b.model.date || '').localeCompare(String(a.model.date || ''));
    });
}
const PRICING_BASIS = {official: '공식', reference: '참고', hosted: '호스팅'};
function pricingTableView(){
  const rows = pricingFiltered();
  if (!rows.length) return pgEmpty('조건에 맞는 요금이 없습니다', '검색어를 줄이거나 다른 분류를 골라 보세요.');
  const shown = PRICING.all || PRICING.query ? rows : rows.slice(0, PRICING_PAGE_SIZE);
  return '<div class="pg-table-wrap pr-table-wrap" tabindex="0" role="region" aria-label="API 토큰 요금표"><table class="pg-table pr-table"><caption>모델별 100만 토큰 요금과 입력한 사용량 기준 월 예상 비용</caption>'
    + pgSortHead(PRICING_COLUMNS, PRICING.sort, 'data-pricing-sort') + '<tbody>'
    + shown.map(row => '<tr><th scope="row"><button type="button" class="pr-name" data-model="' + esc(row.model.id) + '">' + esc(row.model.name) + '</button><small>' + esc(row.model.provider) + (row.condition ? ' · ' + esc(row.condition) : '') + '</small></th>'
      + '<td class="is-end pr-score">' + (row.score === null ? '<span class="pr-none">—</span>' : esc(cxNumber(row.score, 0))) + '</td>'
      + '<td class="is-end">' + esc(pricingMoney(row.input, row.currency)) + '</td>'
      + '<td class="is-end">' + (row.model.category === 'decision' && !row.output ? '<span class="pr-none">과금 없음</span>' : esc(pricingMoney(row.output, row.currency))) + '</td>'
      + '<td class="is-end pr-cached">' + (row.cached === null ? '<span class="pr-none">—</span>' : esc(pricingMoney(row.cached, row.currency))) + '</td>'
      + '<td class="is-end pr-cost"><b>' + esc(pricingMoney(pricingCost(row, PRICING.usage), row.currency)) + '</b></td>'
      + '<td class="pr-basis"><a class="pg-tag' + (row.basis === 'official' ? ' is-tone' : '') + '" href="' + esc(row.source) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(row.model.name + ' 요금 출처 · ' + PRICING_BASIS[row.basis] + ' · ' + row.checkedAt + ' 확인') + '" title="' + esc(row.checkedAt) + ' 확인">' + PRICING_BASIS[row.basis] + ' ↗</a></td></tr>').join('')
    + '</tbody></table></div>'
    + (shown.length < rows.length ? '<div class="pg-more"><button type="button" data-pricing-all>' + rows.length + '개 모두 보기</button></div>' : '');
}
function pricingUsageView(){
  const usage = PRICING.usage, field = (key, label, step) => '<label><span>' + label + '</span><input type="number" min="0" step="' + step + '" inputmode="numeric" data-pricing-usage="' + key + '" value="' + esc(usage[key]) + '"></label>';
  return '<section class="pg-panel pr-usage" aria-labelledby="pricing-usage-title"><div class="pr-usage-head"><h2 id="pricing-usage-title">내 사용량으로 계산</h2>'
    + pgChips({label: '사용 예시', attr: 'data-pricing-preset', items: Object.entries(PRICING_PRESETS).map(([key, preset]) => ({key, label: preset.label})), active: PRICING.preset}) + '</div>'
    + '<div class="pr-usage-fields">' + field('input', '요청당 입력 토큰', 100) + field('output', '요청당 출력 토큰', 50) + field('calls', '월 요청 수', 1000) + field('cache', '캐시 적중률 %', 10) + '</div>'
    + '<p class="pg-note">같은 글도 모델마다 토큰 수가 다릅니다. 추론 모델은 화면에 보이지 않는 사고 토큰도 출력으로 청구합니다. <a href="#/guide/api-pricing">요금 구조 읽기</a></p></section>';
}
function pricingTokensView(){
  const rows = pricingRows();
  return pricingUsageView()
    + '<div class="pr-filter">' + pgChips({label: '요금 분류', attr: 'data-pricing-group', active: PRICING.group,
      items: PRICING_GROUPS.map(([key, label]) => ({key, label, count: rows.filter(row => pricingInGroup(row, key)).length}))}) + '</div>'
    + '<div id="pricingResults">' + pricingTableView() + '</div>'
    + '<p class="pg-note"><b>읽는 법</b> · 단위는 100만 토큰입니다. AA 지수는 Artificial Analysis Intelligence Index ' + esc(AA_CURRENT.version) + '의 최고 설정 점수입니다. ‘참고’는 Artificial Analysis나 OpenRouter에 표기된 값, ‘호스팅’은 공개 가중치 모델의 OpenRouter 최저가입니다. 위안화 요금은 환산하지 않습니다.</p>';
}

/* ---------- 가격 대비 성능 ---------- */
// Models that nothing beats on both price and score.
function pricingFrontier(rows){
  let best = -Infinity;
  return rows.slice().sort((a, b) => a.blend - b.blend || b.score - a.score).filter(row => { if (row.score <= best) return false; best = row.score; return true; });
}
function pricingValueView(){
  const rows = pricingRows().filter(row => row.score !== null && row.currency === 'USD' && row.input > 0 && row.model.category !== 'decision').map(row => Object.assign(row, {blend: pricingBlend(row)}));
  const frontier = pricingFrontier(rows), onFrontier = new Set(frontier.map(row => row.model.id));
  const region = row => row.model.region === 'US' ? 1 : row.model.region === 'China' ? 2 : 3;
  const bands = [60, 50, 40, 30, 20].map(floor => {
    const pool = rows.filter(row => row.score >= floor).sort((a, b) => a.blend - b.blend);
    return pool.length ? {floor, row: pool[0], count: pool.length} : null;
  }).filter(Boolean);
  const top = rows.slice().sort((a, b) => b.score - a.score)[0];
  const chart = chartFigure({
    title: '요금과 AA 지수', subtitle: '입력 3 : 출력 1로 섞은 100만 토큰 단가 · 왼쪽 위일수록 유리합니다',
    legend: [{label: '미국', slot: 1}, {label: '중국', slot: 2}, {label: '그 외', slot: 3}],
    bodyHtml: chartScatter({points: rows.map(row => ({x: row.blend, y: row.score, label: row.model.name, sub: PRICING_BASIS[row.basis] + ' 요금 · 입력 ' + pricingMoney(row.input, 'USD') + ' · 출력 ' + pricingMoney(row.output, 'USD'), slot: region(row), model: row.model.id, name: onFrontier.has(row.model.id)})),
      xLabel: '혼합 단가', yLabel: 'AA 지수', xPrefix: '$', xLog: true, xTicks: [0.1, 0.3, 1, 3, 10, 20], height: 400}),
    caption: '이름이 붙은 모델(표에서는 ✓)은 더 싸면서 점수도 높은 모델이 없는 조합입니다. 점수는 Artificial Analysis ' + AA_CURRENT.version + '의 최고 설정 기준이고, 최고 설정은 사고 토큰을 많이 써서 실제 청구액이 단가 차이보다 더 벌어질 수 있습니다.',
    table: {caption: '혼합 단가와 AA 지수', columns: ['모델', '혼합 단가 (USD)', 'AA 지수', '요금 기준', '효율 조합'], rows: rows.slice().sort((a, b) => b.score - a.score).map(row => [row.model.name, pricingMoney(row.blend, 'USD'), cxNumber(row.score, 0), PRICING_BASIS[row.basis], onFrontier.has(row.model.id) ? '✓' : ''])}
  });
  return pgSection({id: 'pricing-bands', title: '점수대별 최저가', metaHtml: 'AA 지수 ' + esc(AA_CURRENT.version) + ' · ' + rows.length + '개 모델',
      bodyHtml: '<ol class="pr-bands">' + bands.map(band => '<li><button type="button" class="pg-card" data-model="' + esc(band.row.model.id) + '"><span class="pr-band-floor"><b class="pg-num">' + band.floor + '</b>점 이상</span>'
        + '<b class="pg-card-title">' + esc(band.row.model.name) + '</b><span class="pg-card-text">혼합 ' + esc(pricingMoney(band.row.blend, 'USD')) + ' · ' + esc(cxNumber(band.row.score, 0)) + '점</span>'
        + '<span class="pg-card-foot">' + (band.row.model.id === top.model.id ? '최고 점수 모델' : '<span>최고점 모델의 <b>' + esc(pricingShare(band.row.blend / top.blend)) + '</b> 가격</span>') + '</span></button></li>').join('') + '</ol>'})
    + '<div class="pg-section">' + chart + '</div>';
}
function pricingShare(ratio){
  return ratio >= 0.1 ? Math.round(ratio * 100) + '%' : Number((ratio * 100).toPrecision(2)) + '%';
}

/* ---------- 이미지 · 음성 · 영상 ----------
 * One block per billing unit. `scale` turns a list price into the block's unit only where the page itself
 * states the arithmetic (per 1,000 images → per image). */
const PRICING_MEDIA = [
  {kind: 'image', title: '이미지', unit: '한 장', note: 'MP 단위 요금은 1메가픽셀(1024 × 1024 안팎) 한 장으로 보았습니다.', units: {'이미지 1장': 1, '이미지': 1, '1MP 이미지': 1, '메가픽셀': 1, '1,000 images': 0.001, 'SVG 1장': 1}},
  {kind: 'video', title: '영상', unit: '1초', note: '해상도와 소리 포함 여부에 따라 요금이 달라집니다.', units: {'생성 1초': 1, '초': 1}},
  {kind: 'stt', title: '음성 인식', unit: '음성 1시간', note: 'Gemini는 토큰 요금을 구글이 직접 환산해 둔 시간당 값입니다.', units: {'오디오 시간': 1, 'audio hour': 1, 'session hour': 1, '음성 1시간': 1}},
  {kind: 'tts', title: '음성 합성', unit: '100만 자', note: 'Fish Audio는 글자 수가 아닌 UTF-8 바이트로 셉니다. 한글은 한 글자가 3바이트입니다.', units: {'100만 문자': 1, '100만 UTF-8 bytes': 1}},
  {kind: 'live', title: '실시간 음성 대화', unit: '1분', note: '연결을 유지한 시간만큼 청구합니다.', units: {'분': 1, '세션 1분': 1, '분당': 1}},
  {kind: 'music', title: '음악', unit: '한 곡', note: '', units: {'곡': 1, '곡 1개': 1, '생성 1회': 1}}
];
function pricingMediaItems(block){
  const items = [];
  for (const model of MODELS) {
    const pricing = model.apiPricing;
    if (!pricing || pricing.status !== 'verified' || pricing.currency !== 'USD' || !(pricing.unit in block.units)) continue;
    for (const rate of pricing.rates) items.push({model, label: rate.label, value: rate.amount * block.units[pricing.unit], source: pricing.source});
  }
  for (const entry of PRICE_EQUIVALENTS.filter(entry => entry.kind === block.kind)) {
    const model = modelById(entry.id);
    if (model) for (const rate of entry.rates) items.push({model, label: rate.label, value: rate.amount, source: entry.source});
  }
  // Standby time is a side rate: it never leads a model's row.
  return items.filter(item => item.value > 0).sort((a, b) => (a.label === '대기') - (b.label === '대기') || a.value - b.value);
}
// One bar per model at its cheapest option; every option stays in the tooltip and the table twin.
function pricingMediaFigure(block, items){
  const models = [...new Set(items.map(item => item.model))].map(model => ({model, options: items.filter(item => item.model === model)}));
  return chartFigure({title: block.title, subtitle: block.unit + '당 USD · 모델별 가장 싼 옵션', caption: block.note,
    bodyHtml: chartBars({dense: true, valueLabel: block.unit + '당', items: models.map(({model, options}) => ({label: model.name, sub: options[0].label + (options.length > 1 ? ' · 옵션 ' + options.length + '개' : ''), value: options[0].value, display: pricingMoney(options[0].value, 'USD'), model: model.id,
      foot: options.slice(1).map(option => option.label + ' ' + pricingMoney(option.value, 'USD')).join(' · ')}))}),
    table: {caption: block.title + ' 옵션별 요금 (' + block.unit + '당 USD)', columns: ['모델', '옵션', '요금'], rows: models.flatMap(({model, options}) => options.map(option => [model.name, option.label, pricingMoney(option.value, 'USD')]))}});
}
function pricingMediaView(){
  const other = MODELS.filter(model => model.apiPricing && model.apiPricing.status === 'verified' && ['CNY', 'CREDITS'].includes(model.apiPricing.currency) && !/토큰/.test(model.apiPricing.unit));
  // Voice, image and video models billed per token have no per-unit figure to chart: list their rates as published, newest first.
  const tokens = MODELS.filter(model => model.apiPricing && ['verified', 'reference'].includes(model.apiPricing.status) && !PRICING_TEXT_CATEGORIES.includes(model.category) && /토큰/.test(model.apiPricing.unit || '') && (model.apiPricing.rates || []).length)
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  const priceList = models => '<ul class="pg-list pg-panel">' + models.map(model => '<li><button type="button" data-model="' + esc(model.id) + '"><span><b>' + esc(model.name) + '</b><small>'
      + esc(model.apiPricing.rates.map(rate => rate.label + ' ' + priceAmount(model.apiPricing, rate.amount)).join(' · ') + ' / ' + model.apiPricing.unit) + '</small></span>' + PG_CHEVRON + '</button></li>').join('') + '</ul>';
  return '<div class="pg-grid is-2 pr-media">' + PRICING_MEDIA.map(block => {
    const items = pricingMediaItems(block);
    return items.length ? pricingMediaFigure(block, items) : '';
  }).join('') + '</div>'
    + (tokens.length ? pgSection({id: 'pricing-media-tokens', title: '토큰 단가 미디어 모델', metaHtml: tokens.length + '개 · 음성 · 이미지 · 영상', bodyHtml: priceList(tokens)}) : '')
    + pgSection({id: 'pricing-other', title: '다른 화폐 · 크레딧', metaHtml: '환산하지 않은 공식 요금', bodyHtml: priceList(other)});
}

/* ---------- 요금 변화 ---------- */
const PRICING_LINES = [
  ['OpenAI 플래그십', ['gpt-4o', 'gpt-4-1', 'gpt-5', 'gpt-5-2', 'gpt-5-4', 'gpt-5-5', 'gpt-5-6', 'gpt-6-astra', 'gpt-6-2-astra', 'gpt-6-3-astra']],
  ['Claude Opus', ['claude-opus-4', 'claude-opus-4-5', 'claude-opus-4-6', 'claude-opus-4-7', 'claude-opus-4-8', 'claude-opus-5', 'claude-opus-5-5', 'claude-opus-5-6']],
  ['Gemini Pro급', ['gemini-2-5-pro', 'gemini-3-1-pro', 'gemini-4-argon', 'gemini-4-carbon', 'gemini-4-neon', 'gemini-titanium']]
];
function pricingChangesView(){
  const today = kstToday(), list = PRICE_CHANGES.slice().sort((a, b) => a.date.localeCompare(b.date));
  const upcoming = list.filter(change => change.date >= today), past = list.filter(change => change.date < today).reverse();
  const item = change => {
    const models = change.models.map(modelById).filter(Boolean), pricing = models[0] && models[0].apiPricing || {};
    return '<li class="pr-change"><time datetime="' + esc(change.date) + '">' + esc(change.date.replace(/-/g, '.')) + (change.approx ? '<small>' + esc(change.approx) + '</small>' : '') + '</time><div><b>' + esc(change.title) + '</b>'
      + '<p><span>' + esc(change.from) + '</span>' + PG_ARROW + '<strong>' + esc(change.to) + '</strong></p>'
      + '<p class="pr-change-foot">' + models.map(model => '<button type="button" class="pg-tag" data-model="' + esc(model.id) + '">' + esc(model.name) + '</button>').join('') + pgSource('공식 요금표 · ' + shortDate(change.checkedAt || pricing.checkedAt), change.source || pricing.source) + '</p></div></li>';
  };
  const lines = PRICING_LINES.map(([title, ids]) => {
    const rows = ids.map(modelById).map(pricingTokens).filter(row => row && row.currency === 'USD');
    const short = row => row.model.name.replace(/^(GPT-|Claude Opus |Gemini )/, '').replace(/ (Astra|Sol|Pro)$/, '').replace(/^4 /, '');
    return chartFigure({title, subtitle: '100만 출력 토큰',
      bodyHtml: chartColumns({categories: rows.map(short), tipTitles: rows.map(row => row.model.name + ' · ' + shortDate(row.model.date)), series: [{label: '출력 요금 (USD)', values: rows.map(row => row.output)}], capLabels: 'all', labelEvery: 1, current: rows.length - 1, height: 180}),
      table: {caption: title + ' 세대별 요금 (USD, 100만 토큰)', columns: ['모델', '출시', '입력', '출력'], rows: rows.map(row => [row.model.name, shortDate(row.model.date), pricingMoney(row.input, 'USD'), pricingMoney(row.output, 'USD')])}});
  }).join('');
  return pgSection({id: 'pricing-upcoming', title: '예정된 변경', metaHtml: upcoming.length + '건', bodyHtml: upcoming.length ? '<ol class="pr-changes pg-panel">' + upcoming.map(item).join('') + '</ol>' : pgEmpty('예정된 요금 변경이 없습니다', '제공사가 날짜를 밝힌 변경만 올립니다.')})
    + (past.length ? pgSection({id: 'pricing-past', title: '최근 바뀐 요금', bodyHtml: '<ol class="pr-changes pg-panel">' + past.map(item).join('') + '</ol>'}) : '')
    + pgSection({id: 'pricing-lines', title: '세대별 출력 요금', leadHtml: '같은 계열의 새 모델이 나올 때 값이 어떻게 달라졌는지 봅니다. 막대는 각 모델의 현재 등록 요금이며, 출시 당시 요금과 다를 수 있습니다.', bodyHtml: '<div class="pr-lines">' + lines + '</div>'});
}

/* ---------- Page ---------- */
// Every model with any published price: tokens, images, audio or video.
function pricingPriced(){
  return MODELS.filter(model => model.apiPricing && (model.apiPricing.status === 'verified' || model.apiPricing.status === 'reference' || model.apiPricing.hostedFrom));
}
function pricingView(sub){
  const tab = PRICING_TABS.some(([key]) => key === sub) ? sub : '', rows = pricingRows();
  const priced = pricingPriced();
  const latest = priced.map(model => model.apiPricing.checkedAt || '').sort().pop();
  const body = {value: pricingValueView, media: pricingMediaView, changes: pricingChangesView}[tab] || pricingTokensView;
  return '<div class="pg" data-tone="teal">'
    + pgHead({title: 'API 가격', metaHtml: ['<b>' + priced.length + '</b>개 모델', '최근 확인 ' + esc(shortDate(latest))],
      search: tab ? null : {id: 'pricingSearch', value: PRICING.query, placeholder: '모델 · 제공사', label: 'API 요금표 검색'}})
    + '<div class="pg-controls">' + pgSeg({label: '가격 보기', active: tab, items: PRICING_TABS.map(([key, label]) => ({key, label, href: pageLink('pricing', key)}))}) + '</div>'
    + body(rows) + '</div>';
}
function pricingRepaint(){
  const node = document.querySelector('#pricingResults');
  if (node) node.innerHTML = pricingTableView();
}
registerPage({
  id: 'pricing',
  view: pricingView,
  title: sub => { const tab = PRICING_TABS.find(([key]) => key && key === sub); return tab ? 'API 가격 · ' + tab[1] : ''; },
  click(event){
    const pick = name => event.target.closest('[' + name + ']');
    const sort = pick('data-pricing-sort');
    if (sort) {
      const key = sort.dataset.pricingSort, same = PRICING.sort.key === key;
      PRICING.sort = {key, dir: same ? (PRICING.sort.dir === 'asc' ? 'desc' : 'asc') : key === 'score' ? 'desc' : 'asc'};
      pricingRepaint();
      const next = document.querySelector('[data-pricing-sort="' + key + '"]');
      if (next) next.focus();
      return true;
    }
    const preset = pick('data-pricing-preset');
    if (preset) {
      PRICING.preset = preset.dataset.pricingPreset;
      Object.assign(PRICING.usage, PRICING_PRESETS[PRICING.preset]);
      render('[data-pricing-preset="' + PRICING.preset + '"]');
      return true;
    }
    const group = pick('data-pricing-group');
    if (group) { PRICING.group = group.dataset.pricingGroup; PRICING.all = false; render('[data-pricing-group="' + PRICING.group + '"]'); return true; }
    if (pick('data-pricing-all')) { PRICING.all = true; pricingRepaint(); return true; }
    return false;
  },
  input(event){
    const field = event.target.closest && event.target.closest('[data-pricing-usage]');
    if (!field) return false;
    const key = field.dataset.pricingUsage, value = Math.max(0, Number(field.value) || 0);
    PRICING.usage[key] = key === 'cache' ? Math.min(100, value) : value;
    PRICING.preset = '';
    for (const chip of document.querySelectorAll('[data-pricing-preset]')) { chip.classList.remove('is-on'); chip.setAttribute('aria-pressed', 'false'); }
    pricingRepaint();
    return true;
  },
  search: {input: '#pricingSearch', update(value){ PRICING.query = value; pricingRepaint(); }}
});
