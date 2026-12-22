/* 가이드 menu (added 2026-12-22): #/guide (articles), #/guide/glossary, #/guide/<article id>.
 * Texts live in guide-articles.js and guide-terms.js. GUIDE_LIVE blocks read the registry at render time,
 * so an article never carries a stale count or price. */
const guideState = {topic: 'all', group: 'all', q: ''};
const guideTopicName = key => (GUIDE_TOPICS.find(([topic]) => topic === key) || ['', ''])[1];
const guideTerm = id => GUIDE_TERMS.find(term => term[0] === id);

/* ---------- Blocks computed from the registry ---------- */
const GUIDE_LIVE = {
  // One request priced three ways with the live rates of one model that publishes a cache rate.
  priceShape(){
    const rows = pricingRows().filter(row => row.currency === 'USD' && row.input > 0 && row.output > 0);
    const ratios = rows.map(row => row.output / row.input).sort((a, b) => a - b), median = ratios[Math.floor(ratios.length / 2)];
    const row = rows.find(item => item.model.id === 'claude-opus-5-6' && item.cached > 0);
    const note = '달러 단가가 있는 ' + rows.length + '개 모델에서 출력 단가는 입력의 ' + cxNumber(median, 1) + '배(중앙값)입니다.';
    if (!row) return '<div class="hd-callout"><b>지금 가격표에서는</b>' + esc(note) + '</div>';
    const cost = (fresh, cached) => (fresh * row.input + cached * row.cached + 1000 * row.output) / 1e6;
    const plain = cost(50000, 0), items = [['그대로 보내기', '입력 5만 + 출력 1천 토큰', plain], ['배치로 맡기기', '전체 절반 요금', plain / 2], ['캐시 쓰기', '입력 4만 5천 토큰이 캐시에 있을 때', cost(5000, 45000)]];
    return chartFigure({title: '같은 요청, 다른 요금', subtitle: row.model.name + ' 단가 · 1천 번 요청', bodyHtml: chartBars({items: items.map(([label, sub, value], i) => ({label, sub, value, display: '$' + Math.round(value * 1000), muted: i === 0}))}),
      caption: '캐시를 처음 저장하는 비용은 뺀 값입니다. ' + note});
  },
  openShare(){
    const last = trendLatest(), list = MODELS.filter(model => trendMonth(model.date).startsWith(last.slice(0, 4)) && model.accessType !== 'source-check');
    const count = kind => list.filter(model => trendOpenKind(model) === kind).length;
    return chartFigure({title: last.slice(0, 4) + '년에 나온 모델의 공개 방식', subtitle: '등록 모델 ' + list.length + '개', bodyHtml: chartSegments({unit: '개', parts: [{label: '자유 라이선스', value: count('source'), slot: 1}, {label: '가중치 공개 · 조건부', value: count('weights'), slot: 4}, {label: 'API · 서비스 전용', value: count('closed'), slot: 0}]})});
  },
  contextSizes(){
    const year = trendLatest().slice(0, 4), sizes = MODELS.filter(model => trendIsText(model) && String(model.date || '').startsWith(year)).map(model => trendContext(model.context)).filter(Boolean);
    const bands = [['20만 미만', '책 한 권 안팎까지', value => value < 200000], ['20만 ~ 100만 미만', '긴 보고서 여러 편', value => value >= 200000 && value < 1e6], ['100만 이상', '큰 코드 저장소', value => value >= 1e6]];
    return chartFigure({title: '요즘 언어 모델의 문맥 길이', subtitle: year + '년 출시 · 길이를 밝힌 ' + sizes.length + '개', bodyHtml: chartBars({unit: '개', items: bands.map(([label, sub, test]) => ({label: label + ' 토큰', sub, value: sizes.filter(test).length}))})});
  },
  moeShare(){
    const size = text => { const hit = String(text || '').match(/([\d.]+)\s*(T|B)\s*(?:\([^)]*\)\s*)?total[^\d]*([\d.]+)\s*B active/); return hit ? {total: hit[1] * (hit[2] === 'T' ? 1000 : 1), active: Number(hit[3])} : null; };
    const items = ['deepseek-v4-pro', 'glm-5-3-flash', 'solar-open-2', 'qwen3-235b-a22b', 'amazon-ergo-1-0', 'gemma-4-26b-a4b'].map(modelById).filter(Boolean).map(model => ({model, size: size(model.params)})).filter(item => item.size).sort((a, b) => b.size.total - a.size.total);
    const name = value => value >= 1000 ? cxNumber(value / 1000, 2) + 'T' : cxNumber(value, 1) + 'B';
    if (items.length < 2) return '';
    const max = items[0].size.total;
    return chartFigure({title: '전체 크기와 실제로 쓰는 크기', subtitle: '매개변수 수', legend: [{label: '활성', slot: 1}, {label: '나머지', slot: 0}],
      bodyHtml: chartBars({max, items: items.map(({model, size: item}) => ({label: model.name, sub: '활성 ' + name(item.active) + ' · ' + cxNumber(item.active / item.total * 100, 1) + '%', value: item.total, display: name(item.total), model: model.id, parts: [{slot: 1, value: item.active, label: '활성'}, {slot: 0, value: item.total - item.active, label: '나머지'}]}))})});
  },
  memoryTable(){
    const gb = (billions, bits) => { const value = billions * bits / 8; return value < 10 ? cxNumber(value, 1) : cxNumber(value, 0); };
    const rows = [[4, '휴대전화 · 노트북'], [8, '일반 노트북'], [27, '그래픽카드 24GB 안팎'], [70, '통합 메모리 64GB 이상'], [235, '서버 또는 GPU 여러 장'], [1000, '전문 서버']];
    return '<div class="pg-table-wrap"><table class="pg-table"><caption>매개변수 수와 비트 수에 따른 가중치 용량</caption><thead><tr><th scope="col">매개변수</th><th scope="col" class="is-end">4비트</th><th scope="col" class="is-end">8비트</th><th scope="col" class="is-end">16비트</th><th scope="col">4비트로 돌릴 때</th></tr></thead><tbody>'
      + rows.map(([size, where]) => '<tr><th scope="row">' + (size >= 1000 ? size / 1000 + 'T' : size + 'B') + '</th>' + [4, 8, 16].map(bits => '<td class="is-end">' + esc(gb(size, bits)) + 'GB</td>').join('') + '<td>' + esc(where) + '</td></tr>').join('')
      + '</tbody></table></div><p class="pg-note">가중치만 계산한 값입니다. 실제로는 KV 캐시와 실행 프로그램 몫이 더 필요합니다.</p>';
  }
};

/* ---------- #/guide ---------- */
const GUIDE_TABS = [['', '읽을거리'], ['glossary', '용어 사전']];
function guideSearchText(article){
  return [article.title, article.lead, guideTopicName(article.topic), article.sections.map(section => section[0] + ' ' + section[1].join(' ')).join(' '), article.terms.map(id => (guideTerm(id) || []).slice(1, 3).join(' ')).join(' ')].join(' ').toLowerCase();
}
function guideCard(article){
  return '<a class="pg-card guide-card" href="' + pageLink('guide', article.id) + '"><span class="pg-card-eyebrow">' + esc(guideTopicName(article.topic)) + '</span><span class="pg-card-title">' + esc(article.title) + '</span><span class="pg-card-text">' + esc(article.lead) + '</span></a>';
}
function guideArticlesView(){
  const query = guideState.q.trim().toLowerCase();
  const list = GUIDE_ARTICLES.filter(article => (guideState.topic === 'all' || article.topic === guideState.topic) && (!query || guideSearchText(article).includes(query)));
  const terms = query ? GUIDE_TERMS.filter(term => (term[1] + ' ' + term[2]).toLowerCase().includes(query)).slice(0, 6) : [];
  if (!list.length && !terms.length) return pgEmpty('맞는 글이 없습니다', '다른 말로 찾거나 주제를 전체로 바꿔 보세요.');
  return (terms.length ? '<div class="guide-hits"><span>용어</span>' + terms.map(term => '<a href="' + pageLink('guide', 'glossary') + '?term=' + esc(term[0]) + '">' + esc(term[1]) + '</a>').join('') + '</div>' : '')
    + (list.length ? '<div class="pg-grid is-3">' + list.map(guideCard).join('') + '</div>' : '');
}
function guideTermView(term){
  const [id, name, original, , text, articleId] = term, article = GUIDE_ARTICLES.find(item => item.id === articleId);
  return '<div class="guide-term" id="term-' + esc(id) + '" tabindex="-1"><dt>' + esc(name) + (original !== name ? '<small lang="en">' + esc(original) + '</small>' : '') + '</dt><dd>' + esc(text)
    + (article ? '<a href="' + pageLink('guide', article.id) + '">' + esc(article.title) + PG_CHEVRON + '</a>' : '') + '</dd></div>';
}
function guideTermsView(){
  const query = guideState.q.trim().toLowerCase();
  const list = GUIDE_TERMS.filter(term => (guideState.group === 'all' || term[3] === guideState.group) && (!query || [term[0], term[1], term[2], term[4]].join(' ').toLowerCase().includes(query)));
  if (!list.length) return pgEmpty('맞는 용어가 없습니다', '영어 이름이나 짧은 말로 찾아보세요.');
  return TERM_GROUPS.map(([key, label]) => {
    const terms = list.filter(term => term[3] === key).sort((a, b) => a[1].localeCompare(b[1], 'ko'));
    return terms.length ? pgSection({title: label, metaHtml: terms.length + '개', bodyHtml: '<dl class="guide-terms">' + terms.map(guideTermView).join('') + '</dl>'}) : '';
  }).join('');
}
function guideIndexView(tab){
  const glossary = tab === 'glossary';
  const filters = glossary
    ? pgChips({label: '용어 묶음', attr: 'data-guide-group', active: guideState.group, items: [{key: 'all', label: '전체'}].concat(TERM_GROUPS.map(([key, label]) => ({key, label})))})
    : pgChips({label: '글 주제', attr: 'data-guide-topic', active: guideState.topic, items: [{key: 'all', label: '전체'}].concat(GUIDE_TOPICS.map(([key, label]) => ({key, label})))});
  return '<div class="pg" data-tone="' + (glossary ? 'amber' : 'violet') + '">'
    + pgHead({title: glossary ? '용어 사전' : 'AI 가이드', metaHtml: [glossary ? '용어 <b>' + GUIDE_TERMS.length + '</b>개' : '글 <b>' + GUIDE_ARTICLES.length + '</b>편'], search: {id: 'guideSearch', value: guideState.q, placeholder: glossary ? '용어 검색' : '글 · 용어 검색', label: '가이드 검색'}})
    + '<div class="pg-controls">' + pgSeg({label: '가이드 보기', active: tab, items: GUIDE_TABS.map(([key, label]) => ({key, label, href: pageLink('guide', key)}))}) + filters + '</div>'
    + '<div id="guideResults" aria-live="polite">' + (glossary ? guideTermsView() : guideArticlesView()) + '</div></div>';
}
function guidePaint(){
  const root = typeof document === 'undefined' ? null : document.getElementById('guideResults');
  if (root) root.innerHTML = routeSub() === 'glossary' ? guideTermsView() : guideArticlesView();
}

/* ---------- #/guide/<id> ---------- */
function guideDetailView(id){
  const at = GUIDE_ARTICLES.findIndex(article => article.id === id);
  if (at < 0) return '<section class="hd hd-missing"><a class="hd-back" href="#/guide">' + HX_BACK + 'AI 가이드</a><h1>글을 찾을 수 없습니다.</h1><p>주소가 바뀌었거나 없는 글이에요. 목록에서 다시 골라 주세요.</p></section>';
  const article = GUIDE_ARTICLES[at], previous = GUIDE_ARTICLES[at - 1], next = GUIDE_ARTICLES[at + 1];
  const live = article.live ? GUIDE_LIVE[article.live]() : '';
  const sections = article.sections.map(([title, paragraphs, list], i) => '<section class="hd-section"><h2><small>' + String(i + 1).padStart(2, '0') + '</small>' + esc(title) + '</h2>'
    + paragraphs.map(text => '<p>' + esc(text) + '</p>').join('') + (list ? '<ul>' + list.map(text => '<li>' + esc(text) + '</li>').join('') + '</ul>' : '') + '</section>' + (live && article.liveAt === i ? '<div class="guide-live">' + live + '</div>' : '')).join('');
  const terms = article.terms.map(guideTerm).filter(Boolean);
  const pager = (item, label, name) => item ? '<a class="hd-pager-link ' + name + '" href="' + pageLink('guide', item.id) + '"><small>' + label + '</small><b>' + esc(item.title) + '</b>' + HX_ARROW + '</a>' : '<span></span>';
  return '<article class="hd guide" data-tone="violet"><header class="hd-hero"><a class="hd-back" href="#/guide">' + HX_BACK + 'AI 가이드</a>'
    + '<p class="hd-eyebrow"><span>' + esc(guideTopicName(article.topic)) + '</span></p><h1>' + esc(article.title) + '</h1><p class="hd-lead">' + esc(article.lead) + '</p></header>'
    + '<div class="hd-grid"><div class="hd-main">' + historyVizView(article.viz) + sections + '</div><aside class="hd-aside">'
    + '<section class="hd-box"><h2>이어서 해 보기</h2><ul class="hd-list">' + article.more.map(([label, href]) => '<li><a href="' + esc(href) + '"><span><b>' + esc(label) + '</b></span>' + PG_CHEVRON + '</a></li>').join('') + '</ul></section>'
    + '<section class="hd-box"><h2>이 글의 용어</h2><dl class="guide-words">' + terms.map(term => '<div><dt><a href="' + pageLink('guide', 'glossary') + '?term=' + esc(term[0]) + '">' + esc(term[1]) + '</a></dt><dd>' + esc(term[4]) + '</dd></div>').join('') + '</dl></section>'
    + '<section class="hd-box"><h2>출처</h2><ul class="hd-list">' + article.sources.map(([label, url]) => '<li><a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"><span><b>' + esc(label) + '</b></span><i aria-hidden="true">↗</i></a></li>').join('') + '</ul></section>'
    + '</aside></div><nav class="hd-pager" aria-label="다른 글">' + pager(previous, '이전 글', 'is-prev') + pager(next, '다음 글', 'is-next') + '</nav></article>';
}
registerPage({id: 'guide',
  view: sub => sub && sub !== 'glossary' ? guideDetailView(sub) : guideIndexView(sub),
  title(sub){
    if (sub === 'glossary') return '용어 사전';
    const article = GUIDE_ARTICLES.find(item => item.id === sub);
    return article ? article.title : '';
  },
  // "#/guide/glossary?term=moe" opens the glossary at that term.
  after(sub){
    if (sub !== 'glossary' || !location.hash.includes('?term=')) return;
    const id = new URLSearchParams(location.hash.split('?')[1]).get('term');
    let term = document.getElementById('term-' + id);
    if (!term && guideTerm(id)) { Object.assign(guideState, {q: '', group: 'all'}); document.querySelector('#guideSearch').value = ''; guideMark('[data-guide-group]', 'all'); guidePaint(); term = document.getElementById('term-' + id); }
    if (!term) return;
    requestAnimationFrame(() => { term.classList.add('is-target'); term.scrollIntoView({block: 'center'}); term.focus({preventScroll: true}); });
  },
  click(event){
    const topic = event.target.closest('[data-guide-topic]'), group = event.target.closest('[data-guide-group]');
    if (!topic && !group) return false;
    if (topic) { guideState.topic = topic.dataset.guideTopic; guideMark('[data-guide-topic]', guideState.topic); }
    else { guideState.group = group.dataset.guideGroup; guideMark('[data-guide-group]', guideState.group); }
    guidePaint(); pgReveal('#guideResults');
    return true;
  },
  search: {input: '#guideSearch', update(value){ guideState.q = value; guidePaint(); }}
});
function guideMark(selector, value){
  for (const button of document.querySelectorAll(selector)) {
    const on = Object.values(button.dataset).includes(value);
    button.classList.toggle('is-on', on); button.setAttribute('aria-pressed', String(on));
  }
}
