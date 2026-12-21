/* AI history detail pages: #/history/<id>.
 * HISTORY (inline in index.html) keeps the short card for each event. Detail files
 * (history-details-*.js) call addHistoryDetails([...]) with the long-form page for an
 * event, matched by its exact title. Every page has: a lead, key facts, one diagram
 * (flow | bars | compare | layers | steps), 3–5 sections, related events and sources.
 *
 * Detail schema:
 *  {id:'perceptron', title:'<exact HISTORY title>', lead:'...',
 *   facts:[['label','value'],...],
 *   viz:{type:'flow', title:'...', steps:[['label','sub'],...], loop:false, caption:'...'}
 *     | {type:'bars', title, unit:'%', items:[['label',value,'sub',highlight?],...], lowerIsBetter:false, caption}
 *     | {type:'compare', title, before:{label, points:[...]}, after:{label, points:[...]}, caption}
 *     | {type:'layers', title, items:[['label','sub'],...], caption}   // drawn bottom → top
 *     | {type:'steps', title, items:[['date','label'],...], caption}    // a short chronology
 *   sections:[{h:'배경', p:['...','...']}, ...],
 *   related:['other-id',...], sources:[['label','https://...'],...]}
 */
const HISTORY_DETAILS = [];
function addHistoryDetails(list){
  for (const detail of list) {
    const at = HISTORY_DETAILS.findIndex(d => d.id === detail.id);
    if (at > -1) HISTORY_DETAILS[at] = detail; else HISTORY_DETAILS.push(detail);
  }
  return HISTORY_DETAILS;
}
function historyDetailFor(event){
  return HISTORY_DETAILS.find(d => d.title === event.title) || null;
}
function historyId(event){
  const detail = historyDetailFor(event);
  return detail ? detail.id : 'event-' + HISTORY.indexOf(event);
}
function historyDetailId(){
  const hash = (typeof location !== 'undefined' && location.hash) || '';
  const match = hash.match(/^#\/?history\/([^?#]+)/);
  return match ? decodeURIComponent(match[1]) : '';
}
function historyEventById(id){
  return HISTORY.find(event => historyId(event) === id) || null;
}
const HISTORY_ERA_NAMES = {foundations:'기초 · 기호 AI', architectures:'아키텍처', 'deep-learning':'딥러닝', 'foundation-models':'언어 · 생성 미디어', reasoning:'추론 · 탐색', agents:'에이전트 · 로봇', science:'과학 AI'};
// Thin line icons in the system style: a chevron and a magnifier, nothing decorative.
const HX_CHEVRON = '<svg class="hx-chev" viewBox="0 0 8 14" aria-hidden="true" focusable="false"><path d="M1.2 1.2 6.8 7l-5.6 5.8"/></svg>';
const HX_BACK = '<svg class="hx-chev" viewBox="0 0 8 14" aria-hidden="true" focusable="false"><path d="M6.8 1.2 1.2 7l5.6 5.8"/></svg>';
const HX_SEARCH = '<svg class="hx-search-i" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><circle cx="7" cy="7" r="5.2"/><path d="m11 11 3.6 3.6"/></svg>';

/* ---------- Detail page diagrams: neutral tones, one emphasis ---------- */
function historyVizView(viz){
  if (!viz) return '';
  const head = '<h2 class="hv-title">' + esc(viz.title || '한눈에 보기') + '</h2>';
  const caption = viz.caption ? '<p class="hv-caption">' + esc(viz.caption) + '</p>' : '';
  let body = '';
  if (viz.type === 'flow') {
    body = '<ol class="hv-flow' + (viz.steps.length > 4 ? ' is-long' : '') + '">' + viz.steps.map(([label, sub], i) =>
      '<li><small>' + String(i + 1).padStart(2, '0') + '</small><b>' + esc(label) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</li>').join('') + '</ol>'
      + (viz.loop ? '<p class="hv-note">↻ 마지막 단계의 결과가 다시 처음으로 돌아갑니다</p>' : '');
  } else if (viz.type === 'bars') {
    const max = viz.max || Math.max(...viz.items.map(item => Number(item[1]) || 0)) || 1;
    body = '<div class="hv-bars">' + viz.items.map(([label, value, sub, hi]) =>
      '<div class="hv-bar' + (hi ? ' is-hi' : '') + '"><span class="hv-bar-label"><b>' + esc(label) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>'
      + '<span class="hv-bar-value">' + esc(String(value)) + (viz.unit ? '<small>' + esc(viz.unit) + '</small>' : '') + '</span>'
      + '<span class="hv-bar-track"><i style="width:' + Math.max(1.5, Math.min(100, (Number(value) / max) * 100)).toFixed(1) + '%"></i></span></div>').join('') + '</div>'
      + (viz.lowerIsBetter ? '<p class="hv-note">낮을수록 좋음</p>' : '');
  } else if (viz.type === 'compare') {
    const side = (part, cls) => '<div class="hv-side ' + cls + '"><h3>' + esc(part.label) + '</h3><ul>' + part.points.map(point => '<li>' + esc(point) + '</li>').join('') + '</ul></div>';
    body = '<div class="hv-compare">' + side(viz.before, 'is-before') + side(viz.after, 'is-after') + '</div>';
  } else if (viz.type === 'layers') {
    body = '<ol class="hv-layers">' + viz.items.slice().reverse().map(([label, sub]) =>
      '<li><b>' + esc(label) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</li>').join('') + '</ol>';
  } else if (viz.type === 'steps') {
    body = '<ol class="hv-steps">' + viz.items.map(([date, label]) =>
      '<li><time>' + esc(date) + '</time><span>' + esc(label) + '</span></li>').join('') + '</ol>';
  }
  return '<section class="hv-card hv-' + esc(viz.type) + '-card">' + head + body + caption + '</section>';
}

const HX_ARROW = '<svg class="hx-arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h9.5M8.5 3.5 13 8l-4.5 4.5"/></svg>';

function historyLink(item){
  return '#/history/' + encodeURIComponent(historyId(item));
}
// "1997.05.11" → year + the rest, so the year can be set large.
function historyYearView(date, cls){
  const match = String(date).match(/^(\d{4})(.*)$/);
  return '<span class="' + cls + '"><b>' + esc(match ? match[1] : date) + '</b>' + (match && match[2] ? '<small>' + esc(match[2]) + '</small>' : '') + '</span>';
}
// Soft light behind a hero, tinted by the era (or the whole spectrum on the index).
function historyAuraView(){
  return '<div class="hx-aura" aria-hidden="true"><i></i><i></i><i></i><i></i></div>';
}

// Five neighbouring events as a row of small cards; the open one carries the era colour.
function historyChainView(event){
  const index = HISTORY.indexOf(event);
  const from = Math.max(0, Math.min(index - 2, HISTORY.length - 5));
  return '<nav class="hd-chain" aria-label="앞뒤 사건">' + HISTORY.slice(from, from + 5).map(item => {
    const here = item === event;
    return '<a href="' + historyLink(item) + '" data-period="' + historyPeriodOf(item) + '"' + (here ? ' class="is-here" aria-current="page"' : '') + '><time>' + esc(item.date) + '</time><span>' + esc(item.title) + '</span></a>';
  }).join('') + '</nav>';
}

function historyDetailView(id){
  const event = historyEventById(id);
  if (!event) return '<section class="hd hd-missing"><a class="hd-back" href="#/history">' + HX_BACK + 'AI 역사</a><h1>사건을 찾을 수 없습니다.</h1><p>주소가 바뀌었거나 없는 사건이에요. AI 역사에서 다시 골라 주세요.</p></section>';
  const detail = historyDetailFor(event) || {lead:event.text, facts:[], sections:[], related:[], sources:[]};
  const index = HISTORY.indexOf(event), prev = HISTORY[index - 1], next = HISTORY[index + 1];
  const period = historyPeriodOf(event);
  const periodName = (HISTORY_PERIODS.find(([key]) => key === period) || [])[2] || '';
  const field = HISTORY_ERA_NAMES[event.era] || '';
  const facts = [['날짜', event.date], ['분야', field], ...detail.facts];
  const sources = [[event.sourceLabel, event.source], ...(detail.sources || []).filter(([, url]) => url !== event.source)];
  const related = (detail.related || []).map(historyEventById).filter(Boolean);
  const year = (String(event.date).match(/^\d{4}/) || [''])[0];
  const pager = (item, label, cls) => item
    ? '<a class="hd-pager-link ' + cls + '" href="' + historyLink(item) + '" data-period="' + historyPeriodOf(item) + '"><small>' + label + '</small><b>' + esc(item.title) + '</b><time>' + esc(item.date) + '</time>' + HX_ARROW + '</a>'
    : '<span></span>';
  return '<article class="hd" data-period="' + period + '">'
    + '<header class="hd-hero">' + historyAuraView() + (year ? '<span class="hd-year" aria-hidden="true">' + esc(year) + '</span>' : '')
    + '<a class="hd-back" href="#/history">' + HX_BACK + 'AI 역사</a>'
    + '<p class="hd-eyebrow"><span>' + esc(event.date) + '</span>' + [...new Set([periodName, field].filter(Boolean))].map(text => '<span>' + esc(text) + '</span>').join('') + '</p>'
    + '<h1>' + esc(event.title) + '</h1><p class="hd-lead">' + esc(detail.lead || event.text) + '</p>'
    + '<p class="hd-impact"><span>의미 · 한계</span>' + esc(event.impact) + '</p></header>'
    + historyChainView(event)
    + '<div class="hd-grid"><div class="hd-main">' + historyVizView(detail.viz)
    + (detail.sections || []).map((section, i) => '<section class="hd-section"><h2><small>' + String(i + 1).padStart(2, '0') + '</small>' + esc(section.h) + '</h2>' + section.p.map(text => '<p>' + esc(text) + '</p>').join('') + '</section>').join('')
    + '</div><aside class="hd-aside">'
    + '<section class="hd-box"><h2>핵심 정보</h2><dl>' + facts.map(([label, value]) => '<div><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>').join('') + '</dl></section>'
    + (related.length ? '<section class="hd-box"><h2>함께 보면 좋은 사건</h2><ul class="hd-list">' + related.map(item => '<li><a href="' + historyLink(item) + '" data-period="' + historyPeriodOf(item) + '"><span><time>' + esc(item.date) + '</time><b>' + esc(item.title) + '</b></span>' + HX_CHEVRON + '</a></li>').join('') + '</ul></section>' : '')
    + '<section class="hd-box"><h2>출처</h2><ul class="hd-list">' + sources.map(([label, url]) => '<li><a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"><span><b>' + esc(label) + '</b></span><i aria-hidden="true">↗</i></a></li>').join('') + '</ul></section>'
    + '</aside></div>'
    + '<nav class="hd-pager" aria-label="이전·다음 사건">' + pager(prev, '이전 사건', 'is-prev') + pager(next, '다음 사건', 'is-next') + '</nav></article>';
}

// After render: on narrow screens, scroll each sideways row so its current item sits in the middle
// (the event in the chain, the era tab and the field chip).
function centerHistoryActive(){
  if (typeof document === 'undefined') return;
  for (const here of document.querySelectorAll('.hd-chain .is-here, .hx-seg .is-on, .hx-fields .is-on')) {
    const row = here.parentNode;
    if (row.scrollWidth > row.clientWidth + 1) row.scrollLeft = here.offsetLeft - row.offsetLeft - (row.clientWidth - here.offsetWidth) / 2;
  }
}

/* ---------- History index: a compact header, sticky era tabs and a timeline ---------- */
const HISTORY_PERIODS = [
  ['all', '전체', ''],
  ['origins', '~1999', '태동'],
  ['deep', '2000–2019', '딥러닝'],
  ['generative', '2020–2023', '생성 AI'],
  ['agentic', '2024–2025', '추론과 에이전트'],
  ['now', '2026', '지금']
];
const HISTORY_PERIOD_BLURBS = {
  origins: '계산하는 뉴런이라는 발상에서 체스 챔피언을 이긴 탐색까지. AI가 이름과 방법을 얻은 시기입니다.',
  deep: '데이터와 GPU를 만난 신경망이 다시 깨어나고, Transformer가 다음 시대의 뼈대를 놓았습니다.',
  generative: '규모를 키운 모델이 글·그림·소리를 만들기 시작했고, ChatGPT가 대중을 만났습니다.',
  agentic: '모델이 오래 생각하고 도구를 쓰며 스스로 작업을 끝내기 시작했습니다.',
  now: '업무·코딩·브라우저 작업을 끝까지 해내는 능력으로 모델을 견주는 지금입니다.'
};
function historyPeriodOf(event){
  const year = parseInt(event.date, 10);
  return year < 2000 ? 'origins' : year < 2020 ? 'deep' : year < 2024 ? 'generative' : year < 2026 ? 'agentic' : 'now';
}
function historyPeriodCounts(){
  const counts = {all: 0};
  const query = state.historyQuery.trim().toLowerCase();
  for (const event of HISTORY) {
    if (state.historyEra !== 'all' && event.era !== state.historyEra) continue;
    if (query && ![event.title, event.text, event.impact, event.tag, event.date].join(' ').toLowerCase().includes(query)) continue;
    counts.all++;
    const key = historyPeriodOf(event);
    counts[key] = (counts[key] || 0) + 1;
  }
  return counts;
}
function historyTabsView(){
  const counts = historyPeriodCounts();
  return '<div class="hx-seg" role="group" aria-label="시대">' + HISTORY_PERIODS.map(([key, range, name]) =>
    '<button type="button" class="hx-seg-btn' + (state.historyPeriod === key ? ' is-on' : '') + '" data-history-period="' + key + '" aria-pressed="' + (state.historyPeriod === key) + '"' + (key !== 'all' ? ' data-period="' + key + '"' : '') + (name ? ' title="' + esc(name) + '"' : '') + '>'
    + (key !== 'all' ? '<i aria-hidden="true"></i>' : '') + esc(range) + '<span class="number">' + (counts[key] || 0) + '</span></button>').join('') + '</div>';
}
function historyFieldsView(){
  return '<div class="hx-fields" role="group" aria-label="분야">'
    + [['all', '모든 분야'], ...Object.entries(HISTORY_ERA_NAMES)].map(([era, name]) =>
      '<button type="button" class="hx-field' + (state.historyEra === era ? ' is-on' : '') + '" data-history-era="' + era + '" aria-pressed="' + (state.historyEra === era) + '">' + esc(name) + '</button>').join('') + '</div>';
}
// One stop on the timeline: date and tag on the left, a dot on the rail, the event on the right.
function historyRowView(e){
  return '<li class="hx-row"><a class="hx-link" href="' + historyLink(e) + '">'
    + '<span class="hx-when">' + historyYearView(e.date, 'hx-date') + '<span class="hx-meta">' + esc(e.tag) + '</span></span>'
    + '<span class="hx-dot" aria-hidden="true"></span>'
    + '<span class="hx-card"><b class="hx-title">' + esc(e.title) + '</b><span class="hx-text">' + esc(e.text) + '</span>'
    + '<span class="hx-impact"><em>의미 · 한계</em> ' + esc(e.impact) + '</span>' + HX_CHEVRON + '</span></a></li>';
}
// No paging: each era is a stretch of the timeline, opened by a numbered node on the rail.
function historyResultsView(list){
  if (!list.length) return '<div class="hx-empty"><b>찾는 사건이 없어요</b><span>다른 검색어나 분야를 골라 보세요.</span></div>';
  return HISTORY_PERIODS.slice(1)
    .map(([key, range, name], i) => ({key, range, name, i, items: list.filter(e => historyPeriodOf(e) === key)}))
    .filter(g => g.items.length && (state.historyPeriod === 'all' || g.key === state.historyPeriod))
    .map(g => '<section class="hx-era" data-period="' + g.key + '" id="era-' + g.key + '"><header class="hx-era-head">'
      + '<span class="hx-era-range">' + esc(g.range) + '</span><span class="hx-era-node" aria-hidden="true">' + String(g.i + 1).padStart(2, '0') + '</span>'
      + '<div class="hx-era-copy"><h2>' + esc(g.name) + '<small>' + g.items.length + '개 사건</small></h2><p>' + esc(HISTORY_PERIOD_BLURBS[g.key]) + '</p></div></header>'
      + '<ol class="hx-list">' + g.items.map(historyRowView).join('') + '</ol></section>').join('');
}
function historyListView(){
  const list = historyList();
  const first = parseInt(HISTORY[0].date, 10), last = parseInt(HISTORY[HISTORY.length - 1].date, 10);
  return '<div class="hx"><header class="hx-head"><div class="hx-head-copy"><h1>AI 역사</h1>'
    + '<p class="hx-head-meta"><span class="hx-range">' + first + '–' + last + '</span><span id="historyCount" aria-live="polite">' + list.length + '개 사건</span></p></div>'
    + '<label class="hx-search">' + HX_SEARCH + '<input id="historySearch" type="search" value="' + esc(state.historyQuery) + '" placeholder="사건 · 기술 · 연도 검색" aria-label="AI 역사 검색"></label></header>'
    + '<div class="hx-controls">' + historyTabsView() + '</div>'
    + historyFieldsView()
    + '<div id="historyResults">' + historyResultsView(list) + '</div></div>';
}
// After a tab or field is picked, bring the first event up under the sticky tabs.
function revealHistoryResults(){
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const results = document.getElementById('historyResults'), bar = document.querySelector('.hx-controls');
  if (!results || !bar) return;
  const offset = bar.getBoundingClientRect().bottom + 12, top = results.getBoundingClientRect().top;
  if (top < offset) window.scrollTo({top: window.scrollY + top - offset, behavior: 'auto'});
}
// Live search: refresh the era counts along with the results.
function refreshHistoryChrome(){
  const counts = historyPeriodCounts();
  for (const tab of $$('#content [data-history-period]')) {
    const number = $('.number', tab);
    if (number) number.textContent = counts[tab.dataset.historyPeriod] || 0;
  }
}
