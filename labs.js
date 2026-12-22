/* 기업 menu (added 2026-12-22): #/labs and #/labs/<id>.
 * One company, one entry: the registry keeps each model's provider exactly as its source writes it, and
 * LAB_ALIASES folds those spellings together. Profiles (labs-profiles.js) carry only facts with a source;
 * model counts, timelines and scores are computed from the registry. */
const LAB_ALIASES = [
  ['google', 'Google', /^google\b/i], ['openai', 'OpenAI', /^openai$/i], ['anthropic', 'Anthropic', /^anthropic$/i],
  ['meta', 'Meta', /^meta\b/i], ['nvidia', 'NVIDIA', /^nvidia\b/i], ['microsoft', 'Microsoft', /^(microsoft\b|github$)/i],
  ['amazon', 'Amazon', /^(amazon\b|aws$)/i], ['xai', 'xAI', /^(xai|spacexai)$/i], ['ai2', 'Ai2', /^ai2$/i],
  ['alibaba', 'Alibaba', /^(alibaba\b|qwen$)/i], ['tencent', 'Tencent', /^(tencent\b|hunyuan$)/i],
  ['moonshot', 'Moonshot AI', /^(moonshot ai|kimi)$/i], ['zai', 'Z.ai', /^(z\.ai|glm)$/i], ['ant', 'Ant Group', /(^ant group|inclusionai|robbyant)/i],
  ['baidu', 'Baidu', /^baidu\b/i], ['bytedance', 'ByteDance', /^bytedance\b/i], ['xiaomi', 'Xiaomi', /^xiaomi\b/i], ['meituan', 'Meituan', /^meituan\b/i],
  ['shengshu', 'ShengShu', /shengshu/i], ['ifm', 'IFM · MBZUAI', /^(ifm|institute of foundation models)$/i],
  ['bfl', 'Black Forest Labs', /black forest labs/i], ['mistral', 'Mistral AI', /^mistral/i], ['stability', 'Stability AI', /^stability ai$/i],
  ['inception', 'Inception', /^inception\b/i], ['salesforce', 'Salesforce', /^salesforce\b/i], ['baseten', 'Baseten', /baseten/i], ['huggingface', 'Hugging Face', /^hugging face\b/i],
  ['meshy', 'Meshy', /^meshy\b/i], ['sii', 'Nex AGI · SII', /^(nex agi|shanghai innovation)/i], ['openvla', 'OpenVLA 연구팀', /^openvla\b/i], ['vast', 'VAST AI Research', /^vast ai/i]
];
function labSlug(name){ return String(name).toLowerCase().replace(/[^a-z0-9가-힣]+/g, '-').replace(/^-|-$/g, ''); }
const LAB_CACHE = new Map();
function labOf(model){
  const provider = model && model.provider || '미확인';
  if (!LAB_CACHE.has(provider)) {
    const alias = LAB_ALIASES.find(([, , test]) => test.test(provider));
    LAB_CACHE.set(provider, alias ? {id: alias[0], name: alias[1]} : {id: labSlug(provider), name: provider});
  }
  return LAB_CACHE.get(provider);
}
function labById(id){
  const profile = typeof LAB_PROFILES === 'undefined' ? null : LAB_PROFILES.find(lab => lab.id === id) || null;
  const alias = LAB_ALIASES.find(([key]) => key === id);
  const model = profile || alias ? null : MODELS.find(item => labOf(item).id === id);
  return {id, name: profile ? profile.name : alias ? alias[1] : model ? labOf(model).name : id, profile};
}

/* ---------- Computed facts per company ---------- */
const LAB_REGIONS = [['US', '미국'], ['China', '중국'], ['Europe', '유럽'], ['Korea', '한국'], ['etc', '그 외']];
const labRegionKey = region => LAB_REGIONS.some(([key]) => key === region) ? region : 'etc';
const labRegionName = region => ({US: '미국', China: '중국', Europe: '유럽', Korea: '한국', UAE: 'UAE', Global: '기타'})[region] || region;
let labGroupsCache = null;
// Every company in the registry: {id, name, models (newest first), region, latest, score, groups}.
function labGroups(){
  if (labGroupsCache && labGroupsCache.size === MODELS.length) return labGroupsCache.list;
  const map = new Map(), scores = aaIndexScores();
  for (const model of MODELS) {
    const {id} = labOf(model);
    if (!map.has(id)) map.set(id, []);
    map.get(id).push(model);
  }
  const list = [...map].map(([id, models]) => {
    const lab = labById(id), sorted = models.slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    const scored = sorted.filter(model => scores.has(model.id)).sort((a, b) => scores.get(b.id) - scores.get(a.id));
    return Object.assign(lab, {models: sorted, region: lab.profile ? lab.profile.region : sorted[0].region, latest: sorted.find(model => model.date) || null,
      best: scored[0] || null, score: scored[0] ? scores.get(scored[0].id) : null,
      groups: CATEGORY_GROUPS.map(([key, label, categories], i) => ({key, label, slot: [1, 2, 3][i], value: models.filter(model => categories.includes(model.category)).length}))});
  });
  labGroupsCache = {size: MODELS.length, list};
  return list;
}

/* ---------- #/labs ---------- */
const labsState = {region: 'all', sort: 'score', q: '', all: false};
const LAB_OTHERS_SHOWN = 30;
const LAB_SORTS = [['score', '성능 순'], ['latest', '최근 출시 순'], ['count', '모델 많은 순']];
function labsMatch(lab, query){
  const profile = lab.profile || {};
  return !query || [lab.name, lab.id, profile.note, profile.hq, profile.lead, (profile.lines || []).map(line => line[0]).join(' '), lab.models.map(model => model.provider + ' ' + model.name).join(' ')].join(' ').toLowerCase().includes(query);
}
function labsSorted(list){
  const by = {score: lab => lab.score === null ? -1 : lab.score, count: lab => lab.models.length, latest: lab => lab.latest ? lab.latest.date : ''}[labsState.sort];
  return list.slice().sort((a, b) => (by(b) > by(a) ? 1 : by(b) < by(a) ? -1 : 0) || b.models.length - a.models.length || a.name.localeCompare(b.name));
}
function labMix(lab){
  const total = lab.models.length;
  return '<span class="lab-mix" aria-hidden="true">' + lab.groups.filter(group => group.value).map(group => '<i data-s="' + group.slot + '" style="flex:' + group.value + ' 1 0"></i>').join('') + '</span>'
    + '<span class="sr-only">' + esc(lab.groups.filter(group => group.value).map(group => group.label + ' ' + Math.round(group.value / total * 100) + '%').join(', ')) + '</span>';
}
function labCard(lab){
  const profile = lab.profile;
  return '<a class="pg-card lab-card" href="' + pageLink('labs', lab.id) + '"><span class="lab-card-top"><span class="pg-card-title">' + esc(lab.name) + '</span><span class="pg-tag">' + esc(profile.hq.split(' · ')[0]) + '</span></span>'
    + '<span class="pg-card-text">' + esc(profile.lead) + '</span>' + labMix(lab)
    + '<span class="lab-card-facts"><span><small>모델</small><b>' + lab.models.length + '</b></span><span><small>AA 지수 최고</small><b>' + (lab.score === null ? '—' : esc(cxNumber(lab.score, 0))) + '</b></span><span><small>최근 출시</small><b>' + esc(lab.latest ? shortDate(lab.latest.date) : '—') + '</b></span></span></a>';
}
function labsResultsView(){
  const query = labsState.q.trim().toLowerCase();
  const pool = labGroups().filter(lab => (labsState.region === 'all' || labRegionKey(lab.region) === labsState.region) && labsMatch(lab, query));
  const featured = labsSorted(pool.filter(lab => lab.profile)), others = pool.filter(lab => !lab.profile).sort((a, b) => b.models.length - a.models.length || a.name.localeCompare(b.name));
  const shown = labsState.all || query || others.length <= LAB_OTHERS_SHOWN + 6 ? others : others.slice(0, LAB_OTHERS_SHOWN);
  if (!pool.length) return pgEmpty('맞는 회사가 없습니다', '이름의 일부만 적거나 지역을 전체로 바꿔 보세요.');
  return (featured.length ? '<ul class="lab-legend cx-legend" aria-hidden="true">' + CATEGORY_GROUPS.map(([, label], i) => '<li><i class="cx-key" data-s="' + (i + 1) + '"></i>' + esc(label) + '</li>').join('') + '</ul><div class="pg-grid is-3 lab-grid">' + featured.map(labCard).join('') + '</div>' : '')
    + (others.length ? pgSection({title: '그 밖의 개발사', metaHtml: others.length + '곳', bodyHtml: '<ul class="lab-others">' + shown.map(lab => {
        const one = lab.models.length === 1 ? lab.models[0] : null;
        return '<li>' + (one ? '<button type="button" data-model="' + esc(one.id) + '">' : '<a href="#/catalog?q=' + encodeURIComponent(lab.models[0].provider) + '">')
          + '<b>' + esc(lab.name) + '</b><small>' + esc(one ? one.name : '모델 ' + lab.models.length + '개') + '</small>' + (one ? '</button>' : '</a>') + '</li>';
      }).join('') + '</ul>' + (shown.length < others.length ? '<div class="pg-more"><button type="button" data-labs-others>나머지 ' + (others.length - shown.length) + '곳 더 보기</button></div>' : '')}) : '');
}
function labsIndexView(){
  const groups = labGroups(), profiled = groups.filter(lab => lab.profile);
  const count = key => groups.filter(lab => key === 'all' || labRegionKey(lab.region) === key).length;
  return '<div class="pg" data-tone="blue">'
    + pgHead({title: 'AI 기업', metaHtml: ['개발사 <b>' + groups.length + '</b>곳', '소개 <b>' + profiled.length + '</b>곳'], search: {id: 'labsSearch', value: labsState.q, placeholder: '회사 · 모델 검색', label: '기업 검색'}})
    + '<div class="pg-controls">' + pgSeg({label: '지역', attr: 'data-labs-region', active: labsState.region, items: [{key: 'all', label: '전체', count: count('all')}].concat(LAB_REGIONS.map(([key, label]) => ({key, label, count: count(key)})))})
    + pgSelect({id: 'labsSort', label: '정렬', value: labsState.sort, options: LAB_SORTS}) + '</div>'
    + '<div id="labsResults" aria-live="polite">' + labsResultsView() + '</div></div>';
}
function labsPaint(){
  const root = typeof document === 'undefined' ? null : document.getElementById('labsResults');
  if (root) root.innerHTML = labsResultsView();
}

/* ---------- #/labs/<id> ---------- */
function labPathView(profile){
  return '<section class="hd-section lab-path"><h2>걸어온 길</h2><ol>' + profile.path.map(([date, text, source]) => {
    const model = String(source || '').startsWith('model:') ? modelById(source.slice(6)) : null;
    const inner = '<time>' + esc(date) + '</time><b>' + esc(text) + '</b>';
    return '<li>' + (model ? '<button type="button" data-model="' + esc(model.id) + '">' + inner + PG_CHEVRON + '</button>'
      : '<a href="' + esc(source) + '" target="_blank" rel="noopener noreferrer">' + inner + '<i aria-hidden="true">↗</i></a>') + '</li>';
  }).join('') + '</ol></section>';
}
// Models of one product line; -1 is the whole list.
function labLineModels(lab, line){
  if (line < 0) return lab.models;
  // Whole-word starts only, so "Olmo" does not pick up Molmo.
  const words = new RegExp('(^|[^a-z0-9])(' + lab.profile.lines[line][2].split('|').map(word => word.replace(/[.*+?^${}()[\]\\]/g, '\\$&')).join('|') + ')', 'i');
  return lab.models.filter(model => words.test(model.name));
}
function labListView(lab, line, all){
  const models = labLineModels(lab, line), shown = all ? models : models.slice(0, LAB_MODELS_SHOWN);
  return pgChips({label: '제품군', attr: 'data-labs-line', active: String(line), items: [{key: '-1', label: '전체', count: lab.models.length}].concat(lab.profile.lines.map(([name], i) => ({key: String(i), label: name, count: labLineModels(lab, i).length})))})
    + labModelRows(shown, aaIndexScores())
    + (shown.length < models.length ? '<div class="pg-more"><button type="button" data-labs-more="' + line + '">나머지 ' + (models.length - shown.length) + '개 더 보기</button></div>' : '');
}
function labModelRows(models, scores){
  return '<ul class="lab-models">' + models.map(model => {
    const price = typeof pricingTokens === 'function' ? pricingTokens(model) : null;
    return '<li><button type="button" data-model="' + esc(model.id) + '"><time>' + esc(model.date || '날짜 미공개') + '</time><span><b>' + esc(model.name) + '</b><small>' + esc((CATEGORY_LABELS[model.category] || model.category) + (trendIsOpen(model) ? ' · 가중치 공개' : '')) + '</small></span>'
      + '<span class="lab-model-num">' + (scores.has(model.id) ? '<small>AA</small>' + esc(cxNumber(scores.get(model.id), 0)) : '') + '</span>'
      + '<span class="lab-model-num is-price">' + (price && price.input !== null && price.input !== undefined ? esc(pricingMoney(price.input, price.currency) + (price.output ? ' / ' + pricingMoney(price.output, price.currency) : '')) : '') + '</span></button></li>';
  }).join('') + '</ul>';
}
const LAB_MODELS_SHOWN = 12;
function labDetailView(id){
  const lab = labGroups().find(item => item.id === id);
  if (!lab || !lab.profile) return '<section class="hd hd-missing"><a class="hd-back" href="#/labs">' + HX_BACK + 'AI 기업</a><h1>회사를 찾을 수 없습니다.</h1><p>소개 글이 없는 회사이거나 주소가 바뀌었어요. 목록에서 다시 골라 주세요.</p></section>';
  const profile = lab.profile, months = trendMonths(12, trendLatest());
  const open = lab.models.filter(trendIsOpen).length;
  const priced = lab.models.map(model => pricingTokens(model)).filter(row => row && row.currency === 'USD' && row.input > 0).map(row => row.input).sort((a, b) => a - b);
  const series = lab.groups.filter(group => group.value).map(group => ({label: group.label, slot: group.slot, values: months.map(month => lab.models.filter(model => trendMonth(model.date) === month && (CATEGORY_GROUPS.find(([key]) => key === group.key) || [])[2].includes(model.category)).length)}));
  const released = series.some(item => item.values.some(Boolean));
  const facts = [[profile.start[0], profile.start[1]], ['본사', profile.hq], ['등록 모델', lab.models.length + '개'], ['가중치 공개', open + '개 (' + Math.round(open / lab.models.length * 100) + '%)']]
    .concat(lab.score === null ? [] : [['AA 지수 최고', cxNumber(lab.score, 0) + '점 · ' + lab.best.name]])
    .concat(priced.length ? [['입력 단가', priced[0] === priced[priced.length - 1] ? pricingMoney(priced[0], 'USD') : pricingMoney(priced[0], 'USD') + ' ~ ' + pricingMoney(priced[priced.length - 1], 'USD')]] : []);
  const near = labsNear(lab);
  return '<article class="hd lab" data-tone="blue"><header class="hd-hero">'
    + '<a class="hd-back" href="#/labs">' + HX_BACK + 'AI 기업</a>'
    + '<p class="hd-eyebrow"><span>' + esc(labRegionName(profile.region)) + '</span><span>' + esc(profile.start.join(' ')) + '</span></p>'
    + '<h1>' + esc(profile.name) + (profile.note ? ' <small>' + esc(profile.note) + '</small>' : '') + '</h1><p class="hd-lead">' + esc(profile.lead) + '</p></header>'
    + '<div class="hd-grid"><div class="hd-main">'
    + '<section class="hd-section"><h2>어떤 곳인가요</h2>' + profile.about.map(text => '<p>' + esc(text) + '</p>').join('') + '</section>'
    + '<section class="hd-section lab-lines"><h2>주요 제품군</h2><ul>' + profile.lines.map(([name, text], i) => '<li><button type="button" data-labs-line="' + i + '"><b>' + esc(name) + '</b><span>' + esc(text) + '</span><small>' + labLineModels(lab, i).length + '개</small></button></li>').join('') + '</ul></section>'
    + labPathView(profile)
    + (released ? chartFigure({title: '월별 출시', subtitle: '최근 12개월 · 등록 모델 기준', legend: series.length > 1 ? series : null, bodyHtml: chartColumns({categories: months.map(month => Number(month.slice(5)) + '월'), tipTitles: months.map(month => month.replace('-', '.')), series, unit: '개', capLabels: 'all', labelEvery: 1, current: months.length - 1, height: 150}),
        table: {caption: '월별 출시 모델 수', columns: ['월'].concat(series.map(item => item.label)), rows: months.map((month, i) => [month.replace('-', '.')].concat(series.map(item => item.values[i])))}}) : '')
    + '<section class="hd-section lab-list"><h2 id="lab-models" tabindex="-1">등록된 모델</h2><div id="labModels">' + labListView(lab, -1, false) + '</div>'
    + '<p class="pg-note">AA는 Artificial Analysis 지수 v' + esc(String(AA_CURRENT.version).replace(/^v/i, '')) + ', 가격은 100만 토큰당 입력 / 출력입니다.</p></section>'
    + '</div><aside class="hd-aside">'
    + '<section class="hd-box"><h2>한눈에</h2><dl>' + facts.map(([label, value]) => '<div><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>').join('') + '</dl></section>'
    + '<section class="hd-box"><h2>공식 링크</h2><ul class="hd-list">' + profile.links.map(([label, url]) => '<li><a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"><span><b>' + esc(label) + '</b></span><i aria-hidden="true">↗</i></a></li>').join('') + '</ul></section>'
    + (near.length ? '<section class="hd-box"><h2>함께 볼 회사</h2><ul class="hd-list">' + near.map(item => '<li><a href="' + pageLink('labs', item.id) + '"><span><b>' + esc(item.name) + '</b></span>' + PG_CHEVRON + '</a></li>').join('') + '</ul></section>' : '')
    + '</aside></div></article>';
}
// Companies with the most similar category mix, own region first on ties.
function labsNear(lab){
  const mix = item => item.groups.map(group => group.value / item.models.length), own = mix(lab);
  return labGroups().filter(item => item.profile && item.id !== lab.id)
    .map(item => ({item, gap: mix(item).reduce((sum, value, i) => sum + Math.abs(value - own[i]), 0) + (labRegionKey(item.region) === labRegionKey(lab.region) ? 0 : 0.35)}))
    .sort((a, b) => a.gap - b.gap).slice(0, 4).map(entry => entry.item);
}
registerPage({id: 'labs',
  view: sub => sub ? labDetailView(sub) : labsIndexView(),
  title: sub => { const profile = LAB_PROFILES.find(lab => lab.id === sub); return profile ? profile.name : ''; },
  click(event){
    const region = event.target.closest('[data-labs-region]'), more = event.target.closest('[data-labs-more]');
    if (region) {
      labsState.region = region.dataset.labsRegion;
      for (const button of document.querySelectorAll('[data-labs-region]')) { const on = button === region; button.classList.toggle('is-on', on); button.setAttribute('aria-pressed', String(on)); }
      labsPaint(); pgReveal('#labsResults');
      return true;
    }
    if (event.target.closest('[data-labs-others]')) {
      labsState.all = true; labsPaint();
      const next = document.querySelectorAll('.lab-others a, .lab-others button')[LAB_OTHERS_SHOWN];
      if (next) next.focus({preventScroll: true});
      return true;
    }
    const line = event.target.closest('[data-labs-line]'), lab = (line || more) && labGroups().find(item => item.id === routeSub());
    if (line && lab) {
      document.getElementById('labModels').innerHTML = labListView(lab, Number(line.dataset.labsLine), false);
      if (line.closest('.lab-lines')) { const title = document.getElementById('lab-models'); title.scrollIntoView({block: 'start'}); title.focus({preventScroll: true}); }
      else document.querySelector('#labModels [data-labs-line="' + line.dataset.labsLine + '"]').focus({preventScroll: true});
      return true;
    }
    if (more && lab) {
      document.getElementById('labModels').innerHTML = labListView(lab, Number(more.dataset.labsMore), true);
      const next = document.querySelectorAll('.lab-models button')[LAB_MODELS_SHOWN];
      if (next) next.focus({preventScroll: true});
      return true;
    }
    return false;
  },
  change(event){
    if (event.target.id !== 'labsSort') return false;
    labsState.sort = event.target.value; labsPaint();
    return true;
  },
  search: {input: '#labsSearch', update(value){ labsState.q = value; labsPaint(); }}
});
