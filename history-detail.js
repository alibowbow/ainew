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

function historyVizView(viz){
  if (!viz) return '';
  const head = '<div class="hv-head"><h2>' + esc(viz.title || '한눈에 보기') + '</h2></div>';
  const caption = viz.caption ? '<p class="hv-caption">' + esc(viz.caption) + '</p>' : '';
  let body = '';
  if (viz.type === 'flow') {
    body = '<ol class="hv-flow' + (viz.loop ? ' is-loop' : '') + '">' + viz.steps.map(([label, sub], i) =>
      '<li style="--i:' + i + '"><b>' + esc(label) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</li>').join('') + '</ol>'
      + (viz.loop ? '<p class="hv-loop">↺ 마지막 단계의 결과가 다시 처음으로 돌아갑니다</p>' : '');
  } else if (viz.type === 'bars') {
    const max = viz.max || Math.max(...viz.items.map(item => Number(item[1]) || 0)) || 1;
    body = '<div class="hv-bars">' + viz.items.map(([label, value, sub, hi]) =>
      '<div class="hv-bar' + (hi ? ' is-hi' : '') + '"><span class="hv-bar-label">' + esc(label) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>'
      + '<span class="hv-bar-track"><i style="width:' + Math.max(2, Math.min(100, (Number(value) / max) * 100)).toFixed(1) + '%"></i></span>'
      + '<b>' + esc(String(value)) + (viz.unit ? '<small>' + esc(viz.unit) + '</small>' : '') + '</b></div>').join('') + '</div>'
      + (viz.lowerIsBetter ? '<p class="hv-loop">낮을수록 좋음</p>' : '');
  } else if (viz.type === 'compare') {
    const side = (part, cls) => '<div class="hv-side ' + cls + '"><h3>' + esc(part.label) + '</h3><ul>' + part.points.map(point => '<li>' + esc(point) + '</li>').join('') + '</ul></div>';
    body = '<div class="hv-compare">' + side(viz.before, 'is-before') + '<span class="hv-arrow" aria-hidden="true">→</span>' + side(viz.after, 'is-after') + '</div>';
  } else if (viz.type === 'layers') {
    body = '<ol class="hv-layers">' + viz.items.slice().reverse().map(([label, sub]) =>
      '<li><b>' + esc(label) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</li>').join('') + '</ol>';
  } else if (viz.type === 'steps') {
    body = '<ol class="hv-steps">' + viz.items.map(([date, label]) =>
      '<li><time>' + esc(date) + '</time><span>' + esc(label) + '</span></li>').join('') + '</ol>';
  }
  return '<section class="hv-card hv-' + esc(viz.type) + '-card">' + head + body + caption + '</section>';
}

function historyChainView(event){
  const index = HISTORY.indexOf(event);
  const from = Math.max(0, Math.min(index - 2, HISTORY.length - 5));
  const chain = HISTORY.slice(from, from + 5);
  return '<nav class="hd-chain" aria-label="앞뒤 사건">' + chain.map(item => {
    const here = item === event;
    return '<a href="#/history/' + encodeURIComponent(historyId(item)) + '" class="' + (here ? 'is-here' : '') + '"' + (here ? ' aria-current="page"' : '') + ' data-era="' + esc(item.era) + '"><i aria-hidden="true"></i><time>' + esc(item.date) + '</time><span>' + esc(item.title) + '</span></a>';
  }).join('') + '</nav>';
}

function historyDetailView(id){
  const event = historyEventById(id);
  if (!event) return '<section class="panel"><div class="empty"><b>사건을 찾을 수 없습니다.</b><br><a class="source-link" href="#/history">AI 역사로 돌아가기</a></div></section>';
  const detail = historyDetailFor(event) || {lead:event.text, facts:[], sections:[{h:'의미 · 한계', p:[event.impact]}], related:[], sources:[]};
  const index = HISTORY.indexOf(event), prev = HISTORY[index - 1], next = HISTORY[index + 1];
  const facts = [['날짜', event.date], ['분야', HISTORY_ERA_NAMES[event.era] || event.era], ...detail.facts];
  const sources = [[event.sourceLabel, event.source], ...(detail.sources || []).filter(([, url]) => url !== event.source)];
  const related = (detail.related || []).map(historyEventById).filter(Boolean);
  const pager = (item, label) => item ? '<a class="hd-pager-link" href="#/history/' + encodeURIComponent(historyId(item)) + '"><small>' + label + ' · ' + esc(item.date) + '</small><b>' + esc(item.title) + '</b></a>' : '<span></span>';
  return '<article class="hd" data-era="' + esc(event.era) + '">'
    + '<header class="hd-hero">' + historyGlyph(event.era, 'hd-glyph') + '<svg class="hd-dots" aria-hidden="true"><defs><pattern id="hd-dot" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1"/></pattern></defs><rect width="100%" height="100%" fill="url(#hd-dot)"/></svg><a class="hd-back" href="#/history">← AI 역사</a>'
    + '<div class="hd-kicker"><time>' + esc(event.date) + '</time><span class="type">' + esc(event.tag) + '</span><span>' + esc(HISTORY_ERA_NAMES[event.era] || '') + '</span></div>'
    + '<h1>' + esc(event.title) + '</h1><p class="hd-lead">' + esc(detail.lead || event.text) + '</p>'
    + '<p class="hd-impact"><b>의미 · 한계</b>' + esc(event.impact) + '</p>'
    + '<div class="hd-map"><span>전체 흐름 속 위치</span>' + historyRibbon({compact: true, current: event}) + '</div></header>'
    + historyChainView(event)
    + '<div class="hd-grid"><div class="hd-main">' + historyVizView(detail.viz)
    + (detail.sections || []).map(section => '<section class="hd-section"><h2>' + esc(section.h) + '</h2>' + section.p.map(text => '<p>' + esc(text) + '</p>').join('') + '</section>').join('')
    + '</div><aside class="hd-aside"><section class="hd-box"><h2>핵심 정보</h2><dl>' + facts.map(([label, value]) => '<div><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>').join('') + '</dl></section>'
    + (related.length ? '<section class="hd-box"><h2>함께 보면 좋은 사건</h2><ul class="hd-related">' + related.map(item => '<li><a href="#/history/' + encodeURIComponent(historyId(item)) + '" data-era="' + esc(item.era) + '"><time>' + esc(item.date) + '</time><span>' + esc(item.title) + '</span></a></li>').join('') + '</ul></section>' : '')
    + '<section class="hd-box"><h2>출처</h2><ul class="hd-sources">' + sources.map(([label, url]) => '<li><a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + ' ↗</a></li>').join('') + '</ul></section></aside></div>'
    + '<nav class="hd-pager" aria-label="이전·다음 사건">' + pager(prev, '이전') + pager(next, '다음') + '</nav></article>';
}

// After render: keep the current event centred in the chain on narrow screens.
function centerHistoryChain(){
  if (typeof document === 'undefined') return;
  const here = document.querySelector('.hd-chain .is-here');
  if (!here) return;
  const chain = here.parentNode;
  if (chain.scrollWidth > chain.clientWidth + 1) chain.scrollLeft = here.offsetLeft - (chain.clientWidth - here.offsetWidth) / 2;
}

/* ---------- History list: era tabs, SVG timeline ribbon, field glyphs ---------- */
// Era tabs. Weighted by how much happened, not by calendar length.
const HISTORY_PERIODS = [
  ['all', '전체', ''],
  ['origins', '~1999', '태동'],
  ['deep', '2000–2019', '딥러닝'],
  ['generative', '2020–2023', '생성 AI'],
  ['agentic', '2024–2025', '추론 · 에이전트'],
  ['now', '2026', '현재']
];
function historyPeriodOf(event){
  const year = parseInt(event.date, 10);
  return year < 2000 ? 'origins' : year < 2020 ? 'deep' : year < 2024 ? 'generative' : year < 2026 ? 'agentic' : 'now';
}
// One line-icon per field (24×24, stroke = currentColor).
const HISTORY_GLYPHS = {
  foundations:'<circle cx="12" cy="5" r="2.2"/><circle cx="5.5" cy="18" r="2.2"/><circle cx="18.5" cy="18" r="2.2"/><path d="M10.9 7 6.6 15.9M13.1 7l4.3 8.9M7.7 18h8.6"/>',
  architectures:'<path d="m12 3.5 8.5 4.2L12 12 3.5 7.7z"/><path d="m3.5 12 8.5 4.3 8.5-4.3"/><path d="m3.5 16.3 8.5 4.2 8.5-4.2"/>',
  'deep-learning':'<circle cx="5" cy="6" r="1.8"/><circle cx="5" cy="12" r="1.8"/><circle cx="5" cy="18" r="1.8"/><circle cx="19" cy="9" r="1.8"/><circle cx="19" cy="15" r="1.8"/><path d="M6.8 6.3 17.2 8.7M6.7 7.1l10.6 6.8M6.8 11.6l10.4-2.2M6.8 12.4l10.4 2.2M6.7 16.9l10.6-6.8M6.8 17.7l10.4-2.4"/>',
  'foundation-models':'<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A1.5 1.5 0 0 1 4 14.5z"/><path d="m12 6.8.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>',
  reasoning:'<circle cx="5.5" cy="12" r="2.2"/><circle cx="18.5" cy="5.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/><path d="M7.7 12H11c1.5 0 2-1 3-3l1.9-2.4M11 12c1.5 0 2 1 3 3l1.9 2.4"/>',
  agents:'<rect x="4.5" y="8" width="15" height="11" rx="3.2"/><path d="M12 4.6V8M9.4 13.2v.1M14.6 13.2v.1M9.5 16.2h5"/><circle cx="12" cy="3.6" r="1.1"/>',
  science:'<circle cx="12" cy="12" r="1.7"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/>'
};
function historyGlyph(era, cls){
  return '<svg class="' + (cls || 'h-glyph') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (HISTORY_GLYPHS[era] || HISTORY_GLYPHS.foundations) + '</svg>';
}

// The whole history as one SVG ribbon: a band per era, a bead per event.
// opts.visible: Set of events that pass the filters (others fade); opts.current: the open event;
// opts.compact: the slim version for detail pages.
function historyRibbon(opts){
  opts = opts || {};
  const W = 1000, H = opts.compact ? 58 : 62, pad = 2, gap = 8;
  const periods = HISTORY_PERIODS.slice(1).map(([key, range, name]) => ({key, range, name, events: HISTORY.filter(e => historyPeriodOf(e) === key)}));
  const total = periods.reduce((sum, p) => sum + p.events.length + 5, 0);
  const usable = W - pad * 2 - gap * (periods.length - 1);
  const mid = opts.compact ? 21 : 26, amp = opts.compact ? 6 : 8;
  let x = pad, out = '';
  for (const p of periods) {
    const w = usable * (p.events.length + 5) / total;
    const on = !opts.compact && state.historyPeriod === p.key;
    const dim = !opts.compact && state.historyPeriod !== 'all' && !on;
    const n = p.events.length;
    // Beads strung on a smooth wave: order within the era, not a time scale.
    const pts = p.events.map((event, i) => [x + 16 + (w - 32) * (n === 1 ? 0.5 : i / (n - 1)), mid - amp * Math.sin(i * 0.85 + p.key.length)]);
    let d = pts.length ? 'M' + (x + 8).toFixed(1) + ' ' + mid + ' L' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1) : '';
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2;
      d += ' C' + mx.toFixed(1) + ' ' + y0.toFixed(1) + ' ' + mx.toFixed(1) + ' ' + y1.toFixed(1) + ' ' + x1.toFixed(1) + ' ' + y1.toFixed(1);
    }
    if (pts.length) d += ' L' + (x + w - 8).toFixed(1) + ' ' + mid;
    out += '<g class="rb-period' + (on ? ' is-on' : '') + (dim ? ' is-dim' : '') + '"' + (opts.compact ? '' : ' data-history-period="' + p.key + '"') + '>'
      + '<rect class="rb-band" x="' + x.toFixed(1) + '" y="2" width="' + w.toFixed(1) + '" height="' + (H - 4) + '" rx="10"/>'
      + '<path class="rb-thread" d="' + d + '"/>'
      + '<text class="rb-range" x="' + (x + 10).toFixed(1) + '" y="' + (H - (opts.compact ? 6 : 9)) + '">' + esc(p.range) + '</text>';
    p.events.forEach((event, i) => {
      const [cx, cy] = pts[i];
      const faded = opts.visible && !opts.visible.has(event);
      const here = opts.current === event;
      out += '<a class="rb-link" href="#/history/' + encodeURIComponent(historyId(event)) + '" data-era="' + esc(event.era) + '">'
        + '<title>' + esc(event.date + ' · ' + event.title) + '</title>'
        + (here ? '<circle class="rb-ring" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="9.5"/>' : '')
        + '<circle class="rb-dot' + (faded ? ' is-faded' : '') + (here ? ' is-here' : '') + '" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + (here ? 6 : 4.4) + '"/></a>';
    });
    out += '</g>';
    x += w + gap;
  }
  return '<svg class="rb' + (opts.compact ? ' rb-compact' : '') + '" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid meet" role="group" aria-label="AI 역사 전체 흐름: 시대별 사건 ' + HISTORY.length + '개">' + out + '</svg>';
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
  return '<div class="hist-tabs" role="group" aria-label="시대">' + HISTORY_PERIODS.map(([key, range, name]) =>
    '<button type="button" class="hist-tab' + (state.historyPeriod === key ? ' active' : '') + '" data-history-period="' + key + '" aria-pressed="' + (state.historyPeriod === key) + '">'
    + '<b>' + esc(range) + '</b>' + (name ? '<small>' + esc(name) + '</small>' : '') + '<span class="number">' + (counts[key] || 0) + '</span></button>').join('') + '</div>';
}
function historyMapView(list){
  const visible = new Set(list);
  const eras = Object.keys(HISTORY_ERA_NAMES);
  return historyRibbon({visible})
    + '<div class="hist-legend" role="group" aria-label="분야">'
    + '<button type="button" class="hist-chip' + (state.historyEra === 'all' ? ' active' : '') + '" data-history-era="all">모든 분야</button>'
    + eras.map(era => '<button type="button" class="hist-chip' + (state.historyEra === era ? ' active' : '') + '" data-history-era="' + era + '" data-era="' + era + '">' + historyGlyph(era) + esc(HISTORY_ERA_NAMES[era]) + '</button>').join('') + '</div>';
}
function historyCardView(e){
  return '<article class="history-event" data-era="' + esc(e.era) + '"><span class="history-node" aria-hidden="true">' + historyGlyph(e.era) + '</span>'
    + '<div class="history-meta"><time class="history-date">' + esc(e.date) + '</time><span class="type">' + esc(e.tag) + '</span></div>'
    + '<div class="history-copy"><h3><a class="history-link" href="#/history/' + encodeURIComponent(historyId(e)) + '">' + esc(e.title) + '</a></h3>'
    + '<p class="history-summary">' + esc(e.text) + '</p><div class="history-foot"><p class="history-impact"><b>의미 · 한계</b> ' + esc(e.impact) + '</p>'
    + '<span class="history-more" aria-hidden="true">자세히 →</span><a class="history-source" href="' + esc(e.source) + '" target="_blank" rel="noopener noreferrer" title="' + esc(e.sourceLabel) + '" aria-label="원문: ' + esc(e.sourceLabel) + '">원문 ↗</a></div></div></article>';
}
// No paging: an era shows all of its events; "전체" groups them under era headings.
function historyResultsView(list){
  if (!list.length) return '<div class="empty">조건에 맞는 사건이 없습니다.</div>';
  const groups = state.historyPeriod === 'all'
    ? HISTORY_PERIODS.slice(1).map(([key, range, name]) => ({key, range, name, items: list.filter(e => historyPeriodOf(e) === key)})).filter(g => g.items.length)
    : [{key: state.historyPeriod, items: list}];
  return groups.map(g => (g.range ? '<h2 class="hist-era-head" id="era-' + g.key + '"><b>' + esc(g.range) + '</b><span>' + esc(g.name) + '</span><small>' + g.items.length + '개 사건</small><i class="hist-era-rule" aria-hidden="true"></i></h2>' : '')
    + '<div class="history-track">' + g.items.map(historyCardView).join('') + '</div>').join('');
}
function historyListView(){
  const list = historyList();
  return '<header class="history-title hist-head"><div><h1>AI 역사</h1><span class="count" id="historyCount">' + list.length + ' 사건</span></div>'
    + '</header>'
    + '<section class="hist-toolbar">' + historyTabsView() + '<input id="historySearch" type="search" value="' + esc(state.historyQuery) + '" placeholder="사건 · 기술 · 연도 검색" aria-label="AI 역사 검색"></section>'
    + '<section class="hist-map" id="historyMap">' + historyMapView(list) + '</section>'
    + '<section id="historyResults">' + historyResultsView(list) + '</section>';
}
// Live search: refresh the tab counts and the ribbon along with the results.
function refreshHistoryChrome(list){
  const map = $('#historyMap');
  if (map) map.innerHTML = historyMapView(list);
  const counts = historyPeriodCounts();
  for (const tab of $$('#content [data-history-period]')) {
    const number = $('.number', tab);
    if (number) number.textContent = counts[tab.dataset.historyPeriod] || 0;
  }
}
