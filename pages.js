/* Extra menus (added 2026-12-21): page registry and shared page kit.
 *
 * A page module registers itself with registerPage({...}). index.html reads the registry for the
 * router (view and document title), the post-render hook and the delegated events, so a new menu
 * needs no app code beyond its entry in ROUTES / NAV_ROUTES.
 *
 *   registerPage({
 *     id: 'labs',                      // route id: #/labs and #/labs/<sub>
 *     view(sub) => html,               // sub = decoded path after the route id ('' on the index)
 *     title(sub) => string,            // optional document title for a sub-page ('' = menu label)
 *     after(sub),                      // optional: runs after each render of this page
 *     click(event) => true if handled, // optional delegated handlers for the page's own controls
 *     change(event) => true if handled,
 *     input(event) => true if handled,
 *     search: {input: '#labsSearch', update(value)}   // optional live search, see pageSearchEvent
 *   })
 *
 * Markup conventions for a page
 *   <div class="pg" data-tone="blue"> … </div>          index pages (pg-* classes below)
 *   <article class="hd" data-tone="blue"> … </article>  long-form detail pages reuse the history
 *                                                       detail layout (hd-hero, hd-grid, hd-box …)
 * Text passed to a helper is escaped by the helper. Arguments named *Html are inserted as is.
 */
const ATLAS_PAGES = [];
function registerPage(page){
  const at = ATLAS_PAGES.findIndex(p => p.id === page.id);
  if (at > -1) ATLAS_PAGES[at] = page; else ATLAS_PAGES.push(page);
  return page;
}
function atlasPage(id){
  return ATLAS_PAGES.find(p => p.id === id) || null;
}
// "#/labs/openai?tab=models" → "openai"; "#/labs" → "".
function routeSub(){
  const hash = (typeof location !== 'undefined' && location.hash) || '';
  const path = hash.replace(/^#\/?/, '').split('?')[0];
  const at = path.indexOf('/');
  if (at < 0) return '';
  const rest = path.slice(at + 1);
  try { return decodeURIComponent(rest); } catch (error) { return rest; }
}
function pageLink(id, sub){
  return '#/' + id + (sub ? '/' + encodeURIComponent(sub) : '');
}

/* ---------- Kit: small HTML builders ---------- */
const PG_SEARCH_ICON = '<svg class="pg-search-i" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><circle cx="7" cy="7" r="5.2"/><path d="m11 11 3.6 3.6"/></svg>';
const PG_CHEVRON = '<svg class="pg-chev" viewBox="0 0 8 14" aria-hidden="true" focusable="false"><path d="M1.2 1.2 6.8 7l-5.6 5.8"/></svg>';
const PG_ARROW = '<svg class="pg-arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h9.5M8.5 3.5 13 8l-4.5 4.5"/></svg>';

// One-line page header: title, small facts, and an optional search box on the right.
//   pgHead({title: 'API 가격', metaHtml: ['<b>166</b>개 모델', '확인 2026.12.20'],
//           search: {id: 'pricingSearch', value: '', placeholder: '모델 · 제공사 검색', label: 'API 가격 검색'}})
function pgHead(options){
  const meta = (options.metaHtml || []).filter(Boolean).map(html => '<span>' + html + '</span>').join('');
  const search = options.search
    ? '<label class="pg-search">' + PG_SEARCH_ICON + '<input id="' + esc(options.search.id) + '" type="search" autocomplete="off" value="' + esc(options.search.value || '')
      + '" placeholder="' + esc(options.search.placeholder || '검색') + '" aria-label="' + esc(options.search.label || options.search.placeholder || '검색') + '"></label>'
    : '';
  return '<header class="pg-head"><div class="pg-head-copy"><h1>' + esc(options.title) + '</h1>'
    + (meta ? '<p class="pg-head-meta">' + meta + '</p>' : '') + '</div>' + search + (options.asideHtml || '') + '</header>';
}
// Pill tabs (one choice). items: [{key, label, count, href}]. With `href` a tab is a link to its own
// route; without it, a button carrying `attr`, which the page's click handler reads.
//   pgSeg({label: '보기', attr: 'data-guide-topic', items: [{key: 'all', label: '전체', count: 12}], active: 'all'})
function pgSeg(options){
  return '<div class="pg-seg" role="group" aria-label="' + esc(options.label) + '">' + options.items.map(item => {
    const on = item.key === options.active, name = 'pg-seg-btn' + (on ? ' is-on' : '');
    const inner = esc(item.label) + (item.count === undefined ? '' : '<span class="number">' + esc(item.count) + '</span>');
    return item.href
      ? '<a class="' + name + '" href="' + esc(item.href) + '"' + (on ? ' aria-current="page"' : '') + '>' + inner + '</a>'
      : '<button type="button" class="' + name + '" ' + options.attr + '="' + esc(item.key) + '" aria-pressed="' + on + '">' + inner + '</button>';
  }).join('') + '</div>';
}
// Quiet text chips for a secondary filter. Same options as pgSeg.
function pgChips(options){
  return '<div class="pg-chips" role="group" aria-label="' + esc(options.label) + '">' + options.items.map(item => {
    const on = item.key === options.active;
    return '<button type="button" class="pg-chip' + (on ? ' is-on' : '') + '" ' + options.attr + '="' + esc(item.key) + '" aria-pressed="' + on + '">'
      + esc(item.label) + (item.count === undefined ? '' : '<span class="number">' + esc(item.count) + '</span>') + '</button>';
  }).join('') + '</div>';
}
// A titled block. metaHtml sits beside the title; linkHtml is pushed to the right.
function pgSection(options){
  const id = options.id ? ' id="' + esc(options.id) + '"' : '';
  return '<section class="pg-section' + (options.className ? ' ' + esc(options.className) : '') + '"' + (options.id ? ' aria-labelledby="' + esc(options.id) + '"' : '') + '>'
    + '<header class="pg-section-head"><h2' + id + '>' + esc(options.title) + '</h2>'
    + (options.metaHtml ? '<span class="pg-section-meta">' + options.metaHtml + '</span>' : '')
    + (options.linkHtml || '') + '</header>'
    + (options.leadHtml ? '<p class="pg-section-lead">' + options.leadHtml + '</p>' : '')
    + options.bodyHtml + '</section>';
}
// Headline numbers. items: [{label, value, sub}] (value and sub are text).
function pgStats(items){
  return '<dl class="pg-stats">' + items.map(item => '<div class="pg-stat"><dt>' + esc(item.label) + '</dt><dd>' + esc(item.value)
    + (item.unit ? '<small>' + esc(item.unit) + '</small>' : '') + '</dd>' + (item.sub ? '<p>' + esc(item.sub) + '</p>' : '') + '</div>').join('') + '</dl>';
}
function pgEmpty(title, text){
  return '<div class="pg-empty"><b>' + esc(title) + '</b><span>' + esc(text || '') + '</span></div>';
}
// A labelled <select>. options: [[value, label], …]
function pgSelect(options){
  return '<label class="pg-select"><span>' + esc(options.label) + '</span><select id="' + esc(options.id) + '">' + options.options.map(([value, label]) =>
    '<option value="' + esc(value) + '"' + (String(value) === String(options.value) ? ' selected' : '') + '>' + esc(label) + '</option>').join('') + '</select></label>';
}
// Table header with sort buttons. columns: [{key, label, sortable, align: 'end'}]; sort: {key, dir: 'asc' | 'desc'}.
function pgSortHead(columns, sort, attr){
  return '<thead><tr>' + columns.map(column => {
    const active = sort && sort.key === column.key;
    const aria = column.sortable ? ' aria-sort="' + (active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none') + '"' : '';
    const label = column.sortable
      ? '<button type="button" class="pg-sort' + (active ? ' is-on' : '') + '" ' + attr + '="' + esc(column.key) + '">' + esc(column.label)
        + '<i aria-hidden="true">' + (active ? (sort.dir === 'asc' ? '↑' : '↓') : '↕') + '</i></button>'
      : esc(column.label);
    return '<th scope="col"' + aria + (column.align === 'end' ? ' class="is-end"' : '') + '>' + label + '</th>';
  }).join('') + '</tr></thead>';
}
// External source link that opens in a new tab.
function pgSource(label, url){
  return '<a class="pg-source" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + '<i aria-hidden="true">↗</i></a>';
}

/* ---------- Shared readings of the registry ---------- */
// Best Artificial Analysis Intelligence Index score per model, current version only: id → score.
function aaIndexScores(){
  const scores = new Map(), put = (id, score) => { if (!scores.has(id) || scores.get(id) < score) scores.set(id, Number(score)); };
  const key = 'aaIntelligence' + String(AA_CURRENT.version).toUpperCase().replace(/[^V0-9]/g, '');
  for (const row of BENCHMARK_ROWS) if (row.benchmark === key) put(row.modelId, row.score);
  for (const [id, , , score] of AA_CURRENT.models) if (!scores.has(id)) put(id, score);
  return scores;
}

/* ---------- Kit: live search ----------
 * The input keeps its focus and IME state; only the page's results repaint. Hangul is composed
 * from several keystrokes, so input events during composition are ignored and the value is read
 * when composition ends. */
const pageSearchComposing = typeof WeakSet === 'undefined' ? null : new WeakSet();
let pageSearchTimer;
function pageSearchEvent(event){
  const page = typeof state === 'undefined' ? null : atlasPage(state.route);
  const input = event && event.target;
  if (!page || !page.search || !input || !input.matches || !input.matches(page.search.input)) return false;
  if (event.type === 'compositionstart') { pageSearchComposing.add(input); clearTimeout(pageSearchTimer); return true; }
  if (event.type === 'compositionend') pageSearchComposing.delete(input);
  else if (event.isComposing || pageSearchComposing.has(input)) return true;
  clearTimeout(pageSearchTimer);
  pageSearchTimer = setTimeout(() => { if (input.isConnected) page.search.update(input.value); }, 200);
  return true;
}

// After render: on narrow screens, bring the selected tab or chip of each sideways row into view.
function pgCenterActive(){
  if (typeof document === 'undefined') return;
  for (const here of document.querySelectorAll('.pg-seg .is-on, .pg-chips .is-on')) {
    const row = here.parentNode;
    if (row.scrollWidth > row.clientWidth + 1) row.scrollLeft = here.offsetLeft - row.offsetLeft - (row.clientWidth - here.offsetWidth) / 2;
  }
}
// After a tab or filter is picked deep in the page, bring the results back up under the sticky bar.
function pgReveal(selector){
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const results = document.querySelector(selector), bar = document.querySelector('.pg-controls');
  if (!results) return;
  const offset = (bar ? bar.getBoundingClientRect().bottom : 60) + 12, top = results.getBoundingClientRect().top;
  if (top < offset) window.scrollTo({top: window.scrollY + top - offset, behavior: 'auto'});
}
