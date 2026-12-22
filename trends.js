/* 트렌드 menu (added 2026-12-22): #/trends, #/trends/performance, #/trends/openness.
 * Charts drawn from the registry itself: release dates, access type, context length, prices and the
 * Artificial Analysis runs taken on one day under one harness. No number on this page is typed in by hand. */
const TREND_TABS = [['', '출시'], ['performance', '성능 · 가격'], ['openness', '개방 · 사양']];
// The last AA index version that still covers models back to 2025 (100 models, checked 2026-12-17).
// v5.1 replaced it on 12-18 with a shorter list, so the two are never mixed on one line.
const TREND_INDEX = {key: 'aaIntelligenceV502', label: 'v5.0.2', asOf: '2026-12-17'};
// Single-harness AA cohorts: every score in a line comes from the same run on the same day.
const TREND_EXAMS = [
  {key: 'gpqa', cohort: 'aa-gpqa-20261217', label: 'GPQA Diamond', slot: 1, about: '대학원 수준 과학 객관식'},
  {key: 'hle', cohort: 'aa-hle-20261217', label: 'HLE', slot: 2, about: '전문가가 낸 최고 난도 문제'},
  {key: 'terminal4', cohort: 'aa-terminalbench40-20261217', label: 'Terminal-Bench 4.0', slot: 3, about: '터미널에서 끝까지 해내는 작업'},
  {key: 'critPt', cohort: 'aa-critpt-20261217', label: 'CritPt', slot: 7, about: '연구 수준 물리 문제'}
];
// The index covers few models released before late July, so its lines start in August.
const TREND_START = '2026-08-03';
const TREND_REGIONS = [['US', '미국', 1], ['China', '중국', 2], ['etc', '그 외', 3]];

const trendMonth = date => /^\d{4}-\d{2}/.test(date || '') ? date.slice(0, 7) : '';
function trendMonths(count, last){
  const [year, month] = last.split('-').map(Number), out = [];
  for (let i = count - 1; i >= 0; i--) { const at = new Date(Date.UTC(year, month - 1 - i, 1)); out.push(at.toISOString().slice(0, 7)); }
  return out;
}
function trendQuarter(month){ return month.slice(0, 4) + '-' + Math.ceil(Number(month.slice(5, 7)) / 3); }
const trendQuarterLabel = quarter => "'" + quarter.slice(2, 4) + ' ' + quarter.slice(5) + '분기';
const trendMonthLabel = month => Number(month.slice(5)) + '월';
const trendLatest = () => MODELS.map(model => trendMonth(model.date)).filter(Boolean).sort().pop();
// Can the weights be downloaded? "custom-license" and "research-only" cover both released weights under the
// maker's own terms and closed products, so those are read from the access text.
function trendOpenKind(model){
  if (model.accessType === 'open-source-license') return 'source';
  if (model.accessType === 'open-weights') return 'weights';
  const access = String(model.access || '');
  return ['custom-license', 'research-only'].includes(model.accessType) && /^open weights|공개 가중치 ·|weights ·/i.test(access) && !/no public weights|가중치 없음|예정/i.test(access) ? 'weights' : 'closed';
}
const trendIsOpen = model => trendOpenKind(model) !== 'closed';
const trendIsText = model => ['llm', 'reasoning', 'multimodal'].includes(model.category);
const trendRegion = model => model.region === 'US' ? 'US' : model.region === 'China' ? 'China' : 'etc';

/* ---------- 출시 ---------- */
function trendReleaseView(){
  const last = trendLatest(), months = trendMonths(18, last), today = kstToday();
  const groups = CATEGORY_GROUPS.map(([, label, categories], i) => ({label, slot: [1, 2, 3][i], values: months.map(month => MODELS.filter(model => trendMonth(model.date) === month && categories.includes(model.category)).length)}));
  const since = days => new Date(Date.parse(today + 'T00:00:00Z') - days * 864e5).toISOString().slice(0, 10);
  const recent = MODELS.filter(model => model.date && model.date.length === 10 && model.date > since(30) && model.date <= today);
  const quarter = MODELS.filter(model => model.date && model.date.length === 10 && model.date > since(90) && model.date <= today);
  const year = last.slice(0, 4), thisYear = MODELS.filter(model => String(model.date || '').startsWith(year));
  const count = (list, read) => { const out = new Map(); for (const item of list) out.set(read(item), (out.get(read(item)) || 0) + 1); return [...out].sort((a, b) => b[1] - a[1]); };
  const [topCategory, topCount] = count(recent, model => model.category)[0] || ['reasoning', 0];
  const makers = count(quarter, model => labOf(model).id).slice(0, 12).map(([id, value]) => ({lab: labById(id), value}));
  const categories = CATEGORY_GROUPS.flatMap(([, , list]) => list), regions = [['US', '미국'], ['China', '중국'], ['Europe', '유럽'], ['Korea', '한국'], ['UAE', 'UAE'], ['Global', '기타']];
  const heat = regions.map(([region]) => categories.map(category => thisYear.filter(model => model.region === region && model.category === category).length));
  return pgStats([
      {label: '최근 30일 출시', value: recent.length, unit: '개', sub: '하루 평균 ' + cxNumber(recent.length / 30, 1) + '개'},
      {label: year + '년 출시', value: thisYear.length, unit: '개', sub: '등록 모델의 ' + Math.round(thisYear.length / MODELS.length * 100) + '%'},
      {label: '최근 가장 붐빈 분야', value: CATEGORY_LABELS[topCategory], sub: '30일 동안 ' + topCount + '개'},
      {label: '최근 90일 개발사', value: count(quarter, model => labOf(model).id).length, unit: '곳', sub: '새 모델을 낸 회사 · 기관'}
    ])
    + '<div class="pg-section">' + chartFigure({title: '월별 출시', subtitle: '최근 18개월 · 등록 모델 기준', legend: groups,
      bodyHtml: chartColumns({categories: months.map((month, i) => i === 0 || month.endsWith('-01') ? month.slice(2).replace('-', '.') : trendMonthLabel(month)), tipTitles: months.map(month => month.replace('-', '.')), series: groups, unit: '개', capLabels: 'all', labelEvery: 1, current: months.length - 1, height: 240}),
      caption: '2026년 9월부터 매주 정기 조사를 하면서 수집 범위가 넓어졌습니다. 그 전 달은 주요 모델 위주라 실제 출시보다 적게 잡힙니다. 일부 모델은 공식 발표일 대신 OpenRouter 등재일을 씁니다. 마지막 달은 아직 진행 중입니다.',
      table: {caption: '월별 출시 모델 수', columns: ['월'].concat(groups.map(group => group.label), '합계'), rows: months.map((month, i) => [month.replace('-', '.')].concat(groups.map(group => group.values[i]), groups.reduce((sum, group) => sum + group.values[i], 0)))}}) + '</div>'
    + '<div class="pg-section">' + chartFigure({title: '지역과 분야', subtitle: year + '년 출시 모델', bodyHtml: chartHeat({rows: regions.map(([, label]) => label), cols: categories.map(category => CATEGORY_LABELS[category] || category), values: heat, unit: '개', corner: '', valueLabel: '모델', ariaLabel: '지역과 분야별 출시 모델 수'}),
      caption: '‘기타’는 일본 · 캐나다 등 나머지 지역과 본사 위치를 확인하지 못한 곳입니다.'}) + '</div>'
    + '<div class="pg-section">' + chartFigure({title: '많이 내놓은 곳', subtitle: '최근 90일', className: 'tr-makers', bodyHtml: chartBars({dense: true, unit: '개', valueLabel: '새 모델', items: makers.map(({lab, value}) => ({label: lab.name, value, href: lab.profile ? pageLink('labs', lab.id) : '#/catalog?q=' + encodeURIComponent(lab.name)}))}), caption: '연구 모델과 소형 변형도 하나씩 셉니다.'}) + '</div>';
}

/* ---------- 성능 · 가격 ---------- */
function trendIndexModels(){
  const best = new Map();
  for (const row of BENCHMARK_ROWS) if (row.benchmark === TREND_INDEX.key && !(best.get(row.modelId) >= row.score)) best.set(row.modelId, row.score);
  return [...best].map(([id, score]) => ({model: modelById(id), score})).filter(item => item.model && /^\d{4}-\d{2}-\d{2}$/.test(item.model.date || '')).sort((a, b) => a.model.date.localeCompare(b.model.date));
}
// Weekly checkpoints (Mondays) from `from` to `to`.
function trendWeeks(from, to){
  const out = [];
  for (let at = Date.parse(from + 'T00:00:00Z'); at <= Date.parse(to + 'T00:00:00Z'); at += 7 * 864e5) out.push(new Date(at).toISOString().slice(0, 10));
  if (out[out.length - 1] !== to) out.push(to);
  return out;
}
// Running best (max) or cheapest (min) of `read` at each checkpoint; null until the first model qualifies.
function trendRunning(items, checkpoints, read, pick){
  return checkpoints.map(day => { const pool = items.filter(item => item.model.date <= day).map(read); return pool.length ? pool.reduce((a, b) => pick(a, b)) : null; });
}
function trendRecords(items, read, better){
  let best = null;
  return items.filter(item => { const value = read(item); if (best !== null && !better(value, best)) return false; best = value; return true; });
}
function trendPerformanceView(){
  const items = trendIndexModels(), weeks = trendWeeks(TREND_START, TREND_INDEX.asOf), dot = day => day.slice(2).replace(/-/g, '.');
  const byRegion = key => items.filter(item => trendRegion(item.model) === key);
  const frontier = TREND_REGIONS.map(([key, label, slot]) => ({key, label, slot, line: true, values: trendRunning(byRegion(key), weeks, item => item.score, Math.max)}));
  const records = Object.fromEntries(TREND_REGIONS.map(([key]) => [key, trendRecords(byRegion(key), item => item.score, (a, b) => a > b)]));
  const chinaBest = records.China[records.China.length - 1], usFirst = records.US.find(item => item.score >= chinaBest.score);
  const lag = Math.round((Date.parse(chinaBest.model.date) - Date.parse(usFirst.model.date)) / 864e5);
  const priced = items.map(item => ({model: item.model, score: item.score, row: pricingTokens(item.model)})).filter(item => item.row && item.row.currency === 'USD' && item.row.input > 0).map(item => Object.assign(item, {blend: pricingBlend(item.row)}));
  const floors = [[50, 7], [40, 1], [30, 3]].map(([floor, slot]) => {
    const pool = priced.filter(item => item.score >= floor);
    return {floor, slot, line: true, label: floor + '점 이상', values: trendRunning(pool, weeks, item => item.blend, Math.min), records: trendRecords(pool, item => item.blend, (a, b) => a < b)};
  });
  const forty = floors[1].records, first = forty.filter(item => item.model.date <= TREND_START).pop() || forty[0], cheapest = forty[forty.length - 1], monthDay = date => Number(date.slice(5, 7)) + '월 ' + Number(date.slice(8, 10)) + '일';
  const exams = TREND_EXAMS.map(exam => {
    const best = new Map();
    for (const row of BENCHMARK_ROWS) if (row.benchmark === exam.key && row.cohort === exam.cohort && !(best.get(row.modelId) >= row.score)) best.set(row.modelId, row.score);
    const list = [...best].map(([id, score]) => ({model: modelById(id), score})).filter(item => item.model && /^\d{4}-\d{2}-\d{2}$/.test(item.model.date || '')).sort((a, b) => a.model.date.localeCompare(b.model.date));
    return Object.assign({line: true, list, records: trendRecords(list, item => item.score, (a, b) => a > b)}, exam);
  });
  const months = trendMonths(24, '2026-12'), monthEnd = month => month + '-31';
  const hle = exams[1].records;
  const recordRows = (list, value) => list.map(item => [item.model.date.replace(/-/g, '.'), item.model.name, value(item)]);
  return pgStats([
      {label: '미국과 중국의 시차', value: lag, unit: '일', sub: cxNumber(chinaBest.score, 0) + '점을 미국은 ' + monthDay(usFirst.model.date) + ', 중국은 ' + monthDay(chinaBest.model.date) + '에 처음 넘음'},
      {label: '40점 이상 최저 단가', value: pricingMoney(cheapest.blend, 'USD'), sub: '8월 초에는 ' + pricingMoney(first.blend, 'USD') + ' · 입출력 혼합, 100만 토큰'},
      {label: 'HLE 최고 정답률', value: cxNumber(hle[hle.length - 1].score, 0), unit: '%', sub: hle[hle.length - 1].model.name + ' · AA 측정'}
    ])
    + '<div class="pg-section">' + chartFigure({title: '지역별 최고 점수', subtitle: 'AA 지수 ' + TREND_INDEX.label + ' · 그 주까지 나온 모델 중 최고점', legend: frontier,
      bodyHtml: chartLine({x: weeks.map(dot), series: frontier, step: true, unit: '점', height: 280, xEvery: 4, ariaLabel: '지역별 AA 지수 최고점 추이. 좌우 화살표 키로 값을 읽을 수 있습니다.'}),
      caption: '모두 ' + TREND_INDEX.asOf + '에 같은 버전으로 잰 점수를 출시일에 놓았습니다. 7월 이전 모델은 이 지수에 거의 없어 8월부터 그립니다. 12월 18일에 나온 v5.1은 대상 모델이 적어 섞지 않았으므로 그 뒤 출시된 모델은 빠져 있습니다.',
      table: {caption: '최고점을 새로 쓴 모델', columns: ['출시', '모델', '점수', '지역'], rows: TREND_REGIONS.flatMap(([key, label]) => records[key].filter(item => item.model.date >= '2026-07-01').map(item => [item.model.date.replace(/-/g, '.'), item.model.name, cxNumber(item.score, 1), label])).sort((a, b) => a[0].localeCompare(b[0]))}}) + '</div>'
    + '<div class="pg-section pg-grid is-2 tr-pair">'
    + chartFigure({title: '같은 성능, 내려가는 가격', subtitle: '점수 문턱을 넘는 모델 중 가장 싼 단가 · 100만 토큰 USD', legend: floors,
      bodyHtml: chartLine({x: weeks.map(dot), series: floors, step: true, log: true, ticks: [0.1, 0.3, 1, 3, 10, 30], prefix: '$', height: 240, xEvery: 5, endLabels: false, ariaLabel: '점수 문턱별 최저 단가 추이. 좌우 화살표 키로 값을 읽을 수 있습니다.'}),
      caption: '세로축은 로그 눈금입니다. 단가는 입력 3 : 출력 1로 섞은 현재 등록 요금이며, 출시 뒤 값이 바뀐 모델은 바뀐 값으로 계산합니다.',
      table: {caption: '최저가를 새로 쓴 모델', columns: ['출시', '모델', '단가'], rows: floors.flatMap(floor => recordRows(floor.records, item => pricingMoney(item.blend, 'USD')).map(row => [row[0], row[1] + ' (' + floor.floor + '점 이상)', row[2]]))}})
    + chartFigure({title: '시험별 최고 정답률', subtitle: '그 달까지 나온 모델 중 최고', legend: exams,
      bodyHtml: chartLine({x: months.map(month => month.slice(2).replace('-', '.')), series: exams.map(exam => ({label: exam.label, slot: exam.slot, values: trendRunning(exam.list, months.map(monthEnd), item => item.score, Math.max)})), step: true, unit: '%', max: 100, height: 240, xEvery: 5, endLabels: false, ariaLabel: '시험별 최고 정답률 추이. 좌우 화살표 키로 값을 읽을 수 있습니다.'}),
      caption: exams.map(exam => exam.label + ': ' + exam.about).join(' · ') + '. 모두 Artificial Analysis가 12월 17일까지 직접 돌린 결과이며, 옛 모델은 일부만 다시 측정돼 2025년 구간은 계단이 성깁니다.',
      table: {caption: '최고 정답률을 새로 쓴 모델', columns: ['출시', '모델', '정답률'], rows: exams.flatMap(exam => recordRows(exam.records, item => cxNumber(item.score, 1) + '%').map(row => [row[0], row[1] + ' (' + exam.label + ')', row[2]]))}})
    + '</div>';
}

/* ---------- 개방 · 사양 ---------- */
// Context length in tokens, or null. Skips figures the text ties to output, training or embeddings.
function trendContext(text){
  for (const part of String(text || '').split(/\s*[·(]\s*/)) {
    if (/출력|학습|train|차원|\bdim|MRL|GB|VRAM|sample|초당|serving/i.test(part)) continue;
    const hit = part.match(/(\d[\d,]*(?:\.\d+)?)\s*(M|K)?(?![\d.])/);
    if (!hit) continue;
    const value = parseFloat(hit[1].replace(/,/g, '')) * (hit[2] === 'M' ? 1e6 : hit[2] === 'K' ? 1e3 : 1);
    if (value >= 1000) return value;
  }
  return null;
}
function trendOpennessView(){
  const last = trendLatest(), quarters = [...new Set(trendMonths(24, last).map(trendQuarter))];
  const dated = MODELS.filter(model => trendMonth(model.date) && model.accessType !== 'source-check');
  const inQuarter = quarter => dated.filter(model => trendQuarter(trendMonth(model.date)) === quarter);
  const kinds = [['오픈소스 라이선스', 1, 'source'], ['가중치 공개 · 별도 조건', 4, 'weights'], ['API · 서비스 전용', 0, 'closed']];
  const quarterSeries = kinds.map(([label, slot, kind]) => ({label, slot, values: quarters.map(quarter => inQuarter(quarter).filter(model => trendOpenKind(model) === kind).length)}));
  const share = list => list.length ? Math.round(list.filter(trendIsOpen).length / list.length * 100) : 0;
  const yearList = dated.filter(model => model.date.startsWith(last.slice(0, 4)));
  const groups = (entries, test) => entries.map(([key, label]) => ({label, list: yearList.filter(model => test(model, key))})).filter(item => item.list.length >= 5).sort((a, b) => share(b.list) - share(a.list));
  const bars = list => chartBars({dense: true, unit: '%', max: 100, items: list.map(item => ({label: item.label, sub: item.list.length + '개 중 ' + item.list.filter(trendIsOpen).length + '개', value: share(item.list), display: String(share(item.list))}))});
  const byRegion = groups([['US', '미국'], ['China', '중국'], ['Europe', '유럽'], ['Korea', '한국'], ['UAE', 'UAE']], (model, key) => model.region === key);
  const byCategory = groups(Object.entries(CATEGORY_LABELS), (model, key) => model.category === key);
  const items = trendIndexModels(), weeks = trendWeeks(TREND_START, TREND_INDEX.asOf);
  const race = [['API · 서비스 전용', 0, item => !trendIsOpen(item.model)], ['가중치 공개', 1, item => trendIsOpen(item.model)]].map(([label, slot, test]) => ({label, slot, line: true, list: items.filter(test)})).map(series => Object.assign(series, {values: trendRunning(series.list, weeks, item => item.score, Math.max)}));
  const openBest = trendRecords(race[1].list, item => item.score, (a, b) => a > b).pop(), closedBest = trendRecords(race[0].list, item => item.score, (a, b) => a > b).pop();
  const sizes = [['20만 미만', 0, value => value < 200000], ['20만 ~ 100만 미만', 5, value => value >= 200000 && value < 1000000], ['100만 이상', 7, value => value >= 1000000]];
  const text = dated.filter(trendIsText).map(model => ({model, context: trendContext(model.context)})).filter(item => item.context);
  const contextQuarters = quarters.filter(quarter => text.some(item => trendQuarter(trendMonth(item.model.date)) === quarter));
  const contextSeries = sizes.map(([label, slot, test]) => ({label, slot, values: contextQuarters.map(quarter => text.filter(item => trendQuarter(trendMonth(item.model.date)) === quarter && test(item.context)).length)}));
  const recentText = text.filter(item => trendQuarter(trendMonth(item.model.date)) === quarters[quarters.length - 1]);
  const columns = (series, list) => chartColumns({categories: list.map(trendQuarterLabel), series, unit: '개', capLabels: 'all', labelEvery: 1, current: list.length - 1, height: 220});
  const table = (caption, series, list) => ({caption, columns: ['분기'].concat(series.map(item => item.label)), rows: list.map((quarter, i) => [quarter.replace('-', '년 ') + '분기'].concat(series.map(item => item.values[i])))});
  return pgStats([
      {label: last.slice(0, 4) + '년 가중치 공개 비율', value: share(yearList), unit: '%', sub: yearList.length + '개 중 ' + yearList.filter(trendIsOpen).length + '개'},
      {label: '공개 모델 최고점', value: cxNumber(openBest.score, 0), unit: '점', sub: openBest.model.name + ' · 전용 모델 최고 ' + cxNumber(closedBest.score, 0) + '점'},
      {label: '문맥 100만 토큰 이상', value: Math.round(recentText.filter(item => item.context >= 1e6).length / Math.max(1, recentText.length) * 100), unit: '%', sub: '이번 분기 언어 모델 중 문맥 길이를 밝힌 ' + recentText.length + '개 기준'}
    ])
    + '<div class="pg-section">' + chartFigure({title: '가중치를 공개하고 있나', subtitle: '분기별 출시 모델', legend: quarterSeries, bodyHtml: columns(quarterSeries, quarters),
      caption: '오픈소스 라이선스는 Apache 2.0 · MIT처럼 용도를 가리지 않는 조건입니다. ‘별도 조건’은 가중치를 내려받을 수 있지만 상업 이용 · 매출 · 용도에 제한이 붙거나 제작사 고유의 약관을 따릅니다.', table: table('분기별 공개 방식', quarterSeries, quarters)}) + '</div>'
    + '<div class="pg-section pg-grid is-2 tr-pair">'
    + chartFigure({title: '지역별 공개 비율', subtitle: last.slice(0, 4) + '년 출시 · 5개 이상인 지역', bodyHtml: bars(byRegion)})
    + chartFigure({title: '공개 모델은 얼마나 따라왔나', subtitle: 'AA 지수 ' + TREND_INDEX.label + ' · 그 주까지 최고점', legend: race,
      bodyHtml: chartLine({x: weeks.map(day => day.slice(2).replace(/-/g, '.')), series: race, step: true, unit: '점', height: 220, xEvery: 5, ariaLabel: '공개 모델과 전용 모델의 AA 지수 최고점 추이. 좌우 화살표 키로 값을 읽을 수 있습니다.'}),
      caption: '별도 조건이 붙은 공개 모델도 포함합니다. ' + TREND_INDEX.asOf + '에 같은 버전으로 잰 점수입니다.',
      table: {caption: '최고점을 새로 쓴 모델', columns: ['출시', '모델', '점수'], rows: race.flatMap(series => trendRecords(series.list, item => item.score, (a, b) => a > b).map(item => [item.model.date.replace(/-/g, '.'), item.model.name + ' (' + series.label + ')', cxNumber(item.score, 1)]))}})
    + chartFigure({title: '분야별 공개 비율', subtitle: last.slice(0, 4) + '년 출시', bodyHtml: bars(byCategory)})
    + chartFigure({title: '한 번에 읽는 길이', subtitle: '언어 모델의 최대 문맥 · 토큰', legend: contextSeries, bodyHtml: columns(contextSeries, contextQuarters), caption: '문맥 길이를 숫자로 밝힌 LLM · 추론 · 멀티모달 모델만 셉니다.', table: table('분기별 문맥 길이', contextSeries, contextQuarters)})
    + '</div>';
}

function trendsView(sub){
  const tab = TREND_TABS.some(([key]) => key === sub) ? sub : '';
  const body = {performance: trendPerformanceView, openness: trendOpennessView}[tab] || trendReleaseView;
  return '<div class="pg" data-tone="rose">'
    + pgHead({title: '트렌드', metaHtml: ['등록 모델 <b>' + MODELS.length + '</b>개로 집계', '업데이트할 때마다 다시 계산'] })
    + '<div class="pg-controls">' + pgSeg({label: '트렌드 보기', active: tab, items: TREND_TABS.map(([key, label]) => ({key, label, href: pageLink('trends', key)}))}) + '</div>'
    + body() + '</div>';
}
registerPage({id: 'trends', view: trendsView, title: sub => { const tab = TREND_TABS.find(([key]) => key && key === sub); return tab ? '트렌드 · ' + tab[1] : ''; }});
