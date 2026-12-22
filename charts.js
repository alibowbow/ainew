/* Chart kit (added 2026-12-21). Plain functions that return HTML strings; no library, no build.
 *
 * House rules, so every chart on the site reads the same way:
 *  - One axis per chart. Two measures of different scale get two charts.
 *  - Colour follows the entity, never its rank: a series keeps its slot (1–8) under every filter.
 *    Slot 0 is the neutral grey for "기타" or context. Slots are the validated order in atlas.css
 *    (--s1 … --s8); a ninth series folds into slot 0. A scatter plot carries at most three slots.
 *  - Two or more series get a legend; one series is named by the title.
 *  - Every value is reachable without hover: direct labels where they fit, and "표로 보기" under
 *    each chart. Tooltips appear on hover and on keyboard focus.
 *  - Text stays in text colours; only marks wear a series colour.
 *
 *   chartFigure({title, subtitle, legend, bodyHtml, caption, table})   the frame around any chart
 *   chartColumns({categories, series, unit, …})       columns over an ordered axis, stacked for 2+ series
 *   chartBars({items, unit, …})                        ranked horizontal bars (optionally split in parts)
 *   chartLine({x, series, unit, …})                    lines over an ordered axis, crosshair tooltip
 *   chartScatter({points, xLabel, yLabel, …})          dots on two axes (≤ 3 slots)
 *   chartSegments({parts, unit})                       one whole split into ≤ 6 parts
 *   chartHeat({rows, cols, values, unit})              a grid of magnitudes in one hue
 *   chartSpark(values)                                 a word-sized trend for cards and table rows
 */
function cxNumber(value, digits){
  if (value === null || value === undefined || Number.isNaN(Number(value))) return '—';
  const number = Number(value);
  const places = digits === undefined ? (Math.abs(number) >= 100 || Number.isInteger(number) ? 0 : Math.abs(number) >= 10 ? 1 : 2) : digits;
  return number.toLocaleString('en-US', {minimumFractionDigits: 0, maximumFractionDigits: places});
}
// Round ticks from 0 (or from a floor) up to a clean maximum.
function cxTicks(min, max, count){
  const span = Math.max(max - min, 1e-9), rough = span / (count || 4), power = Math.pow(10, Math.floor(Math.log10(rough)));
  const step = [1, 2, 2.5, 5, 10].map(m => m * power).find(s => s >= rough) || rough;
  const from = Math.floor(min / step) * step, ticks = [];
  for (let value = from; value < max + step * 0.999; value += step) ticks.push(Number(value.toFixed(10)));
  return {min: from, max: ticks[ticks.length - 1], ticks};
}
function cxTip(data){
  return " data-tip='" + esc(JSON.stringify(data)) + "'";
}
// 1–8 = the fixed series order, 0 = neutral grey, 'a' (or nothing) = the brand accent for a single series.
function cxSlot(slot){
  if (slot === undefined || slot === null || slot === 'a') return 'a';
  const n = Number(slot);
  return n >= 1 && n <= 8 ? n : 0;
}
function cxLegend(series){
  if (!series || series.length < 2) return '';
  return '<ul class="cx-legend">' + series.map(item => '<li><i class="cx-key' + (item.line ? ' is-line' : '') + '" data-s="' + cxSlot(item.slot) + '" aria-hidden="true"></i>' + esc(item.label) + '</li>').join('') + '</ul>';
}
// The table twin of a chart. table: {caption, columns: ['월', '언어'], rows: [['2026.01', 12], …]}
function cxTable(table){
  if (!table) return '';
  return '<details class="cx-data"><summary>표로 보기</summary><div class="cx-data-scroll" tabindex="0" role="region" aria-label="' + esc(table.caption || '차트 데이터') + '"><table>'
    + (table.caption ? '<caption>' + esc(table.caption) + '</caption>' : '')
    + '<thead><tr>' + table.columns.map(column => '<th scope="col">' + esc(column) + '</th>').join('') + '</tr></thead><tbody>'
    + table.rows.map(row => '<tr>' + row.map((cell, i) => i === 0 ? '<th scope="row">' + esc(cell) + '</th>' : '<td>' + esc(cell === null || cell === undefined ? '—' : cell) + '</td>').join('') + '</tr>').join('')
    + '</tbody></table></div></details>';
}
function chartFigure(options){
  return '<figure class="cx' + (options.className ? ' ' + esc(options.className) : '') + '">'
    + '<figcaption class="cx-head"><b class="cx-title">' + esc(options.title) + '</b>' + (options.subtitle ? '<span class="cx-sub">' + esc(options.subtitle) + '</span>' : '') + '</figcaption>'
    + cxLegend(options.legend) + options.bodyHtml
    + (options.caption ? '<p class="cx-caption">' + esc(options.caption) + '</p>' : '')
    + cxTable(options.table) + '</figure>';
}
const cxAt = (scale, tick) => (((scale.at ? scale.at(tick) : tick) - scale.min) / (scale.max - scale.min || 1) * 100).toFixed(2);
function cxAxisY(scale, unit){
  return '<div class="cx-yaxis" aria-hidden="true">' + scale.ticks.map(tick => '<span style="bottom:' + cxAt(scale, tick) + '%">' + esc((scale.prefix || '') + cxNumber(tick)) + '</span>').join('')
    + (unit ? '<em>' + esc(unit) + '</em>' : '') + '</div>';
}
function cxGrid(scale){
  return '<div class="cx-grid" aria-hidden="true">' + scale.ticks.map(tick => '<i style="bottom:' + cxAt(scale, tick) + '%"></i>').join('') + '</div>';
}

/* Columns over an ordered axis (months, years, sizes). Two or more series stack bottom → top.
 *   chartColumns({categories: ['1월', …], series: [{label: '언어 · 추론', slot: 1, values: [3, …]}], unit: '개',
 *                 tipTitles: ['2026.01', …], capLabels: 'all' | 'ends' | 'none', labelEvery: 1, current: 11, height: 200}) */
function chartColumns(options){
  const categories = options.categories, series = options.series, unit = options.unit || '';
  const totals = categories.map((_, i) => series.reduce((sum, item) => sum + (Number(item.values[i]) || 0), 0));
  const scale = cxTicks(0, Math.max(1, ...totals), 4);
  const peak = totals.indexOf(Math.max(...totals)), last = categories.length - 1;
  const caps = options.capLabels || (categories.length <= 14 ? 'all' : 'ends');
  const every = options.labelEvery || (categories.length > 18 ? Math.ceil(categories.length / 9) : 1);
  const columns = categories.map((category, i) => {
    const rows = series.filter(item => Number(item.values[i]) > 0).map(item => [cxSlot(item.slot), item.label, cxNumber(item.values[i]) + unit]);
    const tip = {t: (options.tipTitles && options.tipTitles[i]) || category, r: series.length > 1 ? rows : [[cxSlot(series[0].slot), series[0].label, cxNumber(totals[i]) + unit]]};
    if (series.length > 1) tip.f = '합계 ' + cxNumber(totals[i]) + unit;
    const cap = caps === 'all' || (caps === 'ends' && (i === peak || i === last));
    return '<li class="cx-col' + (options.current === i ? ' is-current' : '') + '" tabindex="0"' + cxTip(tip) + '>'
      + '<span class="cx-col-cap">' + (cap ? esc(cxNumber(totals[i])) : '') + '</span>'
      + '<span class="cx-col-stack" style="height:' + (totals[i] / scale.max * 100).toFixed(2) + '%">'
      + series.map(item => Number(item.values[i]) > 0 ? '<i data-s="' + cxSlot(item.slot) + '" style="flex:' + Number(item.values[i]) + ' 1 0"></i>' : '').join('') + '</span></li>';
  }).join('');
  return '<div class="cx-cols" style="--cx-h:' + (options.height || 200) + 'px;--n:' + categories.length + '">' + cxAxisY(scale, unit)
    + '<div class="cx-plot">' + cxGrid(scale) + '<ol class="cx-col-list">' + columns + '</ol></div>'
    + '<ol class="cx-col-x" aria-hidden="true">' + categories.map((category, i) => '<li>' + (i % every === 0 || i === last ? esc(category) : '') + '</li>').join('') + '</ol></div>';
}

/* Ranked horizontal bars: one row per item, largest first (the caller sorts).
 *   chartBars({items: [{label, sub, value, display, slot, href, model, parts: [{slot, value, label}]}], unit: '개', max})
 * `href` makes the row a link, `model` opens that model's sheet. `parts` splits the bar (needs a legend). */
function chartBars(options){
  const unit = options.unit || '', max = options.max || Math.max(1e-9, ...options.items.map(item => Number(item.value) || 0));
  return '<ol class="cx-bars' + (options.dense ? ' is-dense' : '') + '">' + options.items.map(item => {
    const value = Number(item.value) || 0, width = Math.max(0, Math.min(100, value / max * 100));
    const display = item.display !== undefined ? item.display : cxNumber(value);
    const tip = {t: item.label, r: item.parts ? item.parts.filter(part => part.value > 0).map(part => [cxSlot(part.slot), part.label, cxNumber(part.value) + unit]) : [[cxSlot(item.slot), options.valueLabel || item.sub || '값', display + unit]]};
    if (item.parts) tip.f = '합계 ' + display + unit; else if (item.foot) tip.f = item.foot;
    const fill = item.parts
      ? '<span class="cx-bar-stack" style="width:' + width.toFixed(2) + '%">' + item.parts.map(part => part.value > 0 ? '<i data-s="' + cxSlot(part.slot) + '" style="flex:' + Number(part.value) + ' 1 0"></i>' : '').join('') + '</span>'
      : '<i data-s="' + cxSlot(item.slot) + '" style="width:' + width.toFixed(2) + '%"></i>';
    const body = '<span class="cx-bar-label"><b>' + esc(item.label) + '</b>' + (item.sub ? '<small>' + esc(item.sub) + '</small>' : '') + '</span>'
      + '<span class="cx-bar-track">' + fill + '</span><span class="cx-bar-value">' + esc(display) + (unit ? '<small>' + esc(unit) + '</small>' : '') + '</span>';
    const inner = item.href ? '<a class="cx-bar-row" href="' + esc(item.href) + '"' + cxTip(tip) + '>' + body + '</a>'
      : item.model ? '<button type="button" class="cx-bar-row" data-model="' + esc(item.model) + '"' + cxTip(tip) + '>' + body + '</button>'
      : '<span class="cx-bar-row" tabindex="0"' + cxTip(tip) + '>' + body + '</span>';
    return '<li class="cx-bar' + (item.muted ? ' is-muted' : '') + '">' + inner + '</li>';
  }).join('') + '</ol>';
}

/* Lines over an ordered axis. A crosshair reads every series at the pointer; ← → move it from the keyboard.
 *   chartLine({x: ['2025.01', …], series: [{label, slot, values: [n | null, …]}], unit: '점', zero: true,
 *              step: false, xEvery: 3, height: 240, ariaLabel, log: true, ticks: [0.1, 1, 10], prefix: '$'})
 * `log` needs explicit `ticks`; every value must be above zero. */
function chartLine(options){
  const x = options.x, series = options.series, unit = options.unit || '', n = x.length;
  const values = series.flatMap(item => item.values).filter(value => value !== null && value !== undefined && !Number.isNaN(Number(value))).map(Number);
  const low = options.zero === false ? Math.min(...values) : 0;
  const fy = options.log ? Math.log10 : value => value;
  const scale = options.ticks ? {min: fy(options.ticks[0]), max: fy(options.ticks[options.ticks.length - 1]), ticks: options.ticks, at: fy, prefix: options.prefix}
    : Object.assign(cxTicks(options.min !== undefined ? options.min : low, options.max !== undefined ? options.max : Math.max(low + 1e-9, ...values), 4), {prefix: options.prefix});
  const span = scale.max - scale.min || 1;
  const px = i => n > 1 ? i / (n - 1) * 100 : 50, py = value => 100 - (fy(Number(value)) - scale.min) / span * 100;
  const has = value => value !== null && value !== undefined && !Number.isNaN(Number(value));
  const paths = series.map(item => {
    let d = '', open = false, lastY = 0;
    item.values.forEach((value, i) => {
      if (!has(value)) { open = false; return; }
      const X = px(i).toFixed(2), Y = py(value).toFixed(2);
      d += open ? (options.step ? 'H' + X + 'V' + Y : 'L' + X + ' ' + Y) : 'M' + X + ' ' + Y;
      open = true; lastY = Y;
    });
    return '<path class="cx-stroke" data-s="' + cxSlot(item.slot) + '" d="' + d + '" vector-effect="non-scaling-stroke"/>';
  }).join('');
  const ends = series.map(item => {
    let at = -1;
    item.values.forEach((value, i) => { if (has(value)) at = i; });
    return at < 0 ? null : {item, at, x: px(at), y: py(item.values[at]), value: item.values[at]};
  }).filter(Boolean);
  const sorted = ends.slice().sort((a, b) => a.y - b.y);
  const apart = sorted.every((end, i) => i === 0 || end.y - sorted[i - 1].y >= 9);
  const dots = ends.map(end => '<i class="cx-dot" data-s="' + cxSlot(end.item.slot) + '" style="left:' + end.x.toFixed(2) + '%;top:' + end.y.toFixed(2) + '%" aria-hidden="true"></i>').join('');
  const endLabels = options.endLabels === false || !apart ? '' : '<div class="cx-ends" aria-hidden="true">' + ends.map(end =>
    '<span style="top:' + end.y.toFixed(2) + '%"><b>' + esc((options.prefix || '') + cxNumber(end.value)) + '</b>' + (series.length > 1 ? esc(end.item.label) : '') + '</span>').join('')
    + '<i><b>00.0</b>' + (series.length > 1 ? esc(series.map(item => item.label).sort((a, b) => b.length - a.length)[0]) : '') + '</i></div>'; // the <i> only reserves the column's width
  const every = options.xEvery || Math.max(1, Math.ceil(n / 7));
  const xAxis = '<div class="cx-xaxis" aria-hidden="true">' + x.map((label, i) => (i % every === 0 || i === n - 1) && !(i !== n - 1 && n - 1 - i < every * 0.6)
    ? '<span class="' + (i === 0 ? 'is-first' : i === n - 1 ? 'is-last' : '') + '" style="left:' + px(i).toFixed(2) + '%">' + esc(label) + '</span>' : '').join('') + '</div>';
  const data = {x, u: unit, p: options.prefix || '', s: series.map(item => ({l: item.label, s: cxSlot(item.slot), v: item.values.map(value => has(value) ? Number(value) : null)}))};
  return '<div class="cx-line' + (endLabels ? ' has-ends' : '') + '" style="--cx-h:' + (options.height || 240) + 'px">' + cxAxisY(scale, unit)
    + '<div class="cx-plot" tabindex="0" role="img" aria-label="' + esc(options.ariaLabel || '선 그래프. 좌우 화살표 키로 값을 읽을 수 있습니다.') + '" data-cx-line=\'' + esc(JSON.stringify(data)) + '\'>'
    + cxGrid(scale) + '<svg class="cx-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">' + paths + '</svg>' + dots + '<i class="cx-cross" aria-hidden="true"></i></div>'
    + endLabels + xAxis + '</div>';
}

/* Dots on two axes. Any two dots can sit side by side, so use at most three slots (plus 0 for context).
 *   chartScatter({points: [{x, y, label, sub, slot, model, href, name: true}], xLabel, yLabel, xUnit, yUnit,
 *                 xLog: true, xTicks: [0.1, 1, 10], height: 360})
 * `name: true` asks for the label beside the dot; a label that would run into another one is left out. */
function cxPlaceNames(points, px, py, height){
  // Rough text boxes on a 900px-wide plot: enough to keep names apart at any width names are shown.
  const width = 900, taken = [], places = new Map();
  const spots = points.map(point => ({x: px(Number(point.x)) / 100 * width, y: py(Number(point.y)) / 100 * height}));
  points.forEach((point, i) => {
    if (!point.name) return;
    const w = String(point.label).length * 6.4 + 6, {x, y} = spots[i];
    const options = {right: [x + 9, y - 7], left: [x - 9 - w, y - 7], top: [x - w / 2, y - 23], bottom: [x - w / 2, y + 9]};
    for (const [side, [left, top]] of Object.entries(options)) {
      const box = [left, top, left + w, top + 14];
      const hits = other => box[0] < other[2] && box[2] > other[0] && box[1] < other[3] && box[3] > other[1];
      if (box[0] < 0 || box[2] > width || box[1] < -16 || taken.some(hits) || spots.some((spot, j) => j !== i && hits([spot.x - 5, spot.y - 5, spot.x + 5, spot.y + 5]))) continue;
      taken.push(box); places.set(point, side); return;
    }
  });
  return places;
}
function chartScatter(options){
  const points = options.points.filter(point => point.x !== null && point.y !== null && Number(point.x) > (options.xLog ? 0 : -Infinity));
  const xs = points.map(point => Number(point.x)), ys = points.map(point => Number(point.y));
  const fx = options.xLog ? Math.log10 : value => value;
  let xScale;
  if (options.xLog) {
    const lo = Math.floor(Math.log10(Math.min(...xs))), hi = Math.ceil(Math.log10(Math.max(...xs)));
    const ticks = options.xTicks || Array.from({length: hi - lo + 1}, (_, i) => Math.pow(10, lo + i));
    xScale = {min: Math.log10(ticks[0]), max: Math.log10(ticks[ticks.length - 1]), ticks};
  } else {
    xScale = options.xTicks ? {min: options.xTicks[0], max: options.xTicks[options.xTicks.length - 1], ticks: options.xTicks} : cxTicks(options.xZero === false ? Math.min(...xs) : 0, Math.max(...xs), 5);
  }
  const yScale = options.yTicks ? {min: options.yTicks[0], max: options.yTicks[options.yTicks.length - 1], ticks: options.yTicks} : cxTicks(options.yZero === false ? Math.min(...ys) : 0, Math.max(...ys), 4);
  const xSpan = xScale.max - xScale.min || 1, ySpan = yScale.max - yScale.min || 1;
  const px = value => (fx(value) - xScale.min) / xSpan * 100, py = value => 100 - (value - yScale.min) / ySpan * 100;
  const xu = options.xUnit || '', yu = options.yUnit || '';
  const places = cxPlaceNames(points, px, py, options.height || 340);
  const dots = points.map(point => {
    const place = places.get(point), tip = {t: point.label, r: [[cxSlot(point.slot), options.yLabel || 'y', cxNumber(point.y) + yu], [null, options.xLabel || 'x', (options.xPrefix || '') + cxNumber(point.x) + xu]]};
    if (point.sub) tip.f = point.sub;
    const attrs = ' class="cx-pt' + (place ? ' has-name' : '') + '" data-s="' + cxSlot(point.slot) + '" style="left:' + px(Number(point.x)).toFixed(2) + '%;top:' + py(Number(point.y)).toFixed(2) + '%"' + cxTip(tip)
      + ' aria-label="' + esc(point.label + ' · ' + (options.yLabel || 'y') + ' ' + cxNumber(point.y) + yu + ' · ' + (options.xLabel || 'x') + ' ' + (options.xPrefix || '') + cxNumber(point.x) + xu) + '"';
    const name = place ? '<span class="cx-pt-name is-' + place + '" aria-hidden="true">' + esc(point.label) + '</span>' : '';
    return point.href ? '<a href="' + esc(point.href) + '"' + attrs + '>' + name + '</a>'
      : point.model ? '<button type="button" data-model="' + esc(point.model) + '"' + attrs + '>' + name + '</button>'
      : '<span tabindex="0"' + attrs + '>' + name + '</span>';
  }).join('');
  const xAxis = '<div class="cx-xaxis" aria-hidden="true">' + xScale.ticks.map((tick, i) => '<span class="' + (i === 0 ? 'is-first' : i === xScale.ticks.length - 1 ? 'is-last' : '') + '" style="left:' + px(tick).toFixed(2) + '%">'
    + esc((options.xPrefix || '') + cxNumber(tick)) + '</span>').join('') + '</div>';
  const vGrid = '<div class="cx-vgrid" aria-hidden="true">' + xScale.ticks.map(tick => '<i style="left:' + px(tick).toFixed(2) + '%"></i>').join('') + '</div>';
  return '<div class="cx-scatter" style="--cx-h:' + (options.height || 340) + 'px">' + cxAxisY(yScale, options.yLabel ? '' : yu)
    + '<div class="cx-plot">' + cxGrid(yScale) + vGrid + dots + '</div>' + xAxis
    + '<p class="cx-axis-names" aria-hidden="true"><span>↑ ' + esc((options.yLabel || '') + (yu ? ' (' + yu + ')' : '')) + '</span><span>' + esc((options.xLabel || '') + (xu ? ' (' + xu.trim() + ')' : '')) + (options.xLog ? ' · 로그 눈금' : '') + ' →</span></p></div>';
}

/* One whole split into at most six parts, read at a glance. Shares print inside blocks that are wide enough.
 *   chartSegments({parts: [{label, value, slot}], unit: '개'}) */
function chartSegments(options){
  const parts = options.parts.filter(part => Number(part.value) > 0), unit = options.unit || '';
  const total = parts.reduce((sum, part) => sum + Number(part.value), 0) || 1;
  const share = part => Math.round(Number(part.value) / total * 100);
  return '<div class="cx-segs"><div class="cx-seg-bar" role="img" aria-label="' + esc(parts.map(part => part.label + ' ' + cxNumber(part.value) + unit + ' (' + share(part) + '%)').join(', ')) + '">'
    + parts.map(part => '<span data-s="' + cxSlot(part.slot) + '" style="flex:' + Number(part.value) + ' 1 0" tabindex="0"' + cxTip({t: part.label, r: [[cxSlot(part.slot), '비중 ' + share(part) + '%', cxNumber(part.value) + unit]]}) + '>'
      + (share(part) >= 9 ? '<b>' + share(part) + '%</b>' : '') + '</span>').join('') + '</div>'
    + '<ul class="cx-legend">' + parts.map(part => '<li><i class="cx-key" data-s="' + cxSlot(part.slot) + '" aria-hidden="true"></i>' + esc(part.label) + '<b>' + esc(cxNumber(part.value)) + esc(unit) + '</b></li>').join('') + '</ul></div>';
}

/* A grid of magnitudes in one hue: darker is more. Every cell prints its number, so nothing hides behind hover.
 *   chartHeat({rows: ['미국', …], cols: ['LLM', …], values: [[12, 3, …], …], unit: '개', corner: '지역 \\ 분야'}) */
function chartHeat(options){
  const max = Math.max(1, ...options.values.flat().map(value => Number(value) || 0)), unit = options.unit || '';
  return '<div class="cx-heat-scroll" tabindex="0" role="region" aria-label="' + esc(options.ariaLabel || '히트맵 표 · 가로 스크롤 가능') + '"><table class="cx-heat"><thead><tr><th scope="col">' + esc(options.corner || '') + '</th>'
    + options.cols.map(col => '<th scope="col">' + esc(col) + '</th>').join('') + '</tr></thead><tbody>'
    + options.rows.map((row, r) => '<tr><th scope="row">' + esc(row) + '</th>' + options.cols.map((col, c) => {
      const value = Number(options.values[r][c]) || 0, level = value ? Math.round(12 + value / max * 78) : 0;
      return '<td' + (value ? ' class="' + (level > 45 ? 'is-deep' : '') + '" style="--heat:' + level + '%"' + cxTip({t: row + ' · ' + col, r: [['a', options.valueLabel || '값', cxNumber(value) + unit]]}) : ' class="is-zero"') + '>' + (value ? esc(cxNumber(value)) : '·') + '</td>';
    }).join('') + '</tr>').join('') + '</tbody></table></div>';
}

// A word-sized column trend. The numbers themselves belong in the text next to it.
function chartSpark(values, label){
  const max = Math.max(1, ...values.map(value => Number(value) || 0));
  return '<span class="cx-spark" role="img" aria-label="' + esc(label || '추이') + '">' + values.map((value, i) =>
    '<i' + (i === values.length - 1 ? ' class="is-last"' : '') + ' style="height:' + Math.max(6, (Number(value) || 0) / max * 100).toFixed(1) + '%"></i>').join('') + '</span>';
}

/* ---------- Hover and focus layer (browser only) ---------- */
const CHART_TIP = {node: null, plot: null, index: -1};
function chartTipHide(){
  if (CHART_TIP.node) CHART_TIP.node.hidden = true;
  if (CHART_TIP.plot) { CHART_TIP.plot.classList.remove('is-live'); CHART_TIP.plot = null; }
  CHART_TIP.index = -1;
}
function chartTipShow(data, x, y){
  if (!CHART_TIP.node) {
    CHART_TIP.node = document.createElement('div');
    CHART_TIP.node.className = 'cx-tip';
    CHART_TIP.node.setAttribute('aria-hidden', 'true');
    document.body.appendChild(CHART_TIP.node);
  }
  const node = CHART_TIP.node;
  node.textContent = '';
  const line = (className, text) => { const p = document.createElement('p'); p.className = className; p.textContent = text; node.appendChild(p); return p; };
  if (data.t) line('cx-tip-title', data.t);
  for (const row of data.r || []) {
    const p = line('cx-tip-row', '');
    if (row[0] !== null && row[0] !== undefined) { const key = document.createElement('i'); key.dataset.s = String(row[0]); p.appendChild(key); }
    const value = document.createElement('b'); value.textContent = row[2];
    const name = document.createElement('span'); name.textContent = row[1];
    p.append(value, name);
  }
  if (data.f) line('cx-tip-foot', data.f);
  node.hidden = false;
  const width = node.offsetWidth, height = node.offsetHeight;
  let left = x + 14, top = y - height - 12;
  if (left + width > window.innerWidth - 8) left = x - width - 14;
  if (left < 8) left = 8;
  if (top < 8) top = y + 18;
  node.style.left = left + 'px';
  node.style.top = top + 'px';
}
function chartLineAt(plot, index, y){
  let data;
  try { data = JSON.parse(plot.dataset.cxLine); } catch (error) { return; }
  const n = data.x.length, i = Math.max(0, Math.min(n - 1, index));
  const rect = plot.getBoundingClientRect(), ratio = n > 1 ? i / (n - 1) : 0.5;
  if (CHART_TIP.plot && CHART_TIP.plot !== plot) CHART_TIP.plot.classList.remove('is-live');
  CHART_TIP.plot = plot; CHART_TIP.index = i;
  plot.classList.add('is-live');
  const cross = plot.querySelector('.cx-cross');
  if (cross) cross.style.left = (ratio * 100).toFixed(2) + '%';
  const rows = data.s.filter(series => series.v[i] !== null).map(series => [series.s, series.l, (data.p || '') + cxNumber(series.v[i]) + (data.u || '')]);
  chartTipShow({t: data.x[i], r: rows.length ? rows : [[null, '값 없음', '—']]}, rect.left + ratio * rect.width, y === undefined ? rect.top + rect.height * 0.3 : y);
}
function chartTipFromEvent(event){
  const target = event.target && event.target.closest ? event.target : null;
  if (!target) return chartTipHide();
  const plot = target.closest('.cx-plot[data-cx-line]');
  if (plot) {
    const rect = plot.getBoundingClientRect(), n = JSON.parse(plot.dataset.cxLine).x.length;
    return chartLineAt(plot, Math.round((event.clientX - rect.left) / Math.max(1, rect.width) * (n - 1)), event.clientY);
  }
  const mark = target.closest('[data-tip]');
  if (!mark) return chartTipHide();
  if (CHART_TIP.plot) { CHART_TIP.plot.classList.remove('is-live'); CHART_TIP.plot = null; }
  try { chartTipShow(JSON.parse(mark.dataset.tip), event.clientX, event.clientY); } catch (error) { chartTipHide(); }
}
function chartsBind(){
  if (typeof document === 'undefined' || chartsBind.done) return;
  chartsBind.done = true;
  document.addEventListener('pointermove', chartTipFromEvent);
  document.addEventListener('pointerdown', chartTipFromEvent);
  document.addEventListener('pointerleave', chartTipHide);
  window.addEventListener('scroll', chartTipHide, {passive: true});
  window.addEventListener('hashchange', chartTipHide);
  document.addEventListener('focusin', event => {
    const target = event.target;
    if (!target || !target.matches) return;
    if (target.matches('.cx-plot[data-cx-line]')) { chartLineAt(target, JSON.parse(target.dataset.cxLine).x.length - 1); return; }
    if (target.matches('[data-tip]') && target.matches(':focus-visible')) {
      const rect = target.getBoundingClientRect();
      try { chartTipShow(JSON.parse(target.dataset.tip), rect.left + rect.width / 2, rect.top); } catch (error) { chartTipHide(); }
    }
  });
  document.addEventListener('focusout', event => { if (event.target && event.target.matches && event.target.matches('[data-tip], .cx-plot[data-cx-line]')) chartTipHide(); });
  document.addEventListener('keydown', event => {
    const plot = event.target && event.target.matches && event.target.matches('.cx-plot[data-cx-line]') ? event.target : null;
    if (!plot) return;
    const n = JSON.parse(plot.dataset.cxLine).x.length, at = CHART_TIP.plot === plot && CHART_TIP.index > -1 ? CHART_TIP.index : n - 1;
    const next = {ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: n - 1}[event.key];
    if (next === undefined) { if (event.key === 'Escape') chartTipHide(); return; }
    event.preventDefault();
    chartLineAt(plot, next);
  });
}
