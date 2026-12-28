/* Workload-first browsing. Recommendations are evidence snapshots, not a universal rank. */
const FINDER_TASKS = [
  // Use-case picks only. Browsing every model is the catalog's job, so there is no "all" task.
  {id:'writing',name:'글·대화',icon:'chat',desc:'작성 · 분석 · 응답',category:'llm'},
  {id:'coding',name:'코딩',icon:'layers',desc:'코드 수정 · 터미널 작업',category:'reasoning'},
  {id:'reasoning',name:'전문 추론',icon:'sparkle',desc:'과학 · 기술 · 복합 사고',category:'reasoning'},
  {id:'vision',name:'이미지 이해',icon:'image',desc:'문서 · 차트 · 화면 해석',category:'multimodal'},
  {id:'decision',name:'판정·라우팅',icon:'bulb',desc:'의도 분류 · 도구 선택',category:'decision'},
  {id:'media',name:'미디어·생성',icon:'play',desc:'이미지 · 영상 · 음성 외',category:'image'},
  {id:'robotics',name:'로보틱스',icon:'robot',desc:'로봇 조작 정책 · VLA',category:'robotics'}
];
const FINDER_MEDIA = [
  ['all','모든 유형'],['image','이미지'],['video','영상'],['voice','음성·전사'],['music','음악'],['3d','3D'],['world','시뮬레이션']
];
const FINDER_DECISIONS = [
  ['all','전체'],['routing','의도·도구 선택'],['vision','이미지 판정'],
  ['document','문서 분류·추출'],['media','음성·영상 판정']
];
const FINDER_DECISION_JUMPS = [
  ['d1-3-ultra','복합 판단','Liquid d1.3-ultra'],
  ['jev-1-14','빠른 라우팅','Jev 1.14'],
  ['gemini-decision-2','음성·영상 판정','Gemini Decision 2'],
  ['gpt-6-luna-decisions','긴 문맥에서 선택','GPT-6 Luna Decisions'],
  ['microsoft-decision-1-1','빠른 분류·점수화','Microsoft Decision 1.1']
];
const FINDER_BENCHMARKS = {
  writing:{metric:'arena',name:'Text Arena',note:'사람이 블라인드로 고른 대화 응답 선호도(스타일 보정)예요. 한국어만 본 순위는 벤치마크의 ‘Text Arena · 한국어’에서 볼 수 있어요.'},
  coding:{metric:'terminal41',name:'Terminal-Bench 4.1',note:'모델과 실행 환경(하니스)을 함께 평가합니다. 점수 옆 설정의 하니스가 다르면 직접 비교하지 않습니다.'},
  vision:{metric:'mmmuPro',name:'MMMU-Pro · AA',note:'시각 이해 1,730문항 · 도구 없이 10지선다 1회 · 표시된 모델 설정 기준입니다.'},
  robotics:{metric:'roboLab120',cohort:'robolab120-20261217',name:'NVIDIA RoboLab-120',note:'Isaac Sim 시뮬레이션의 120개 언어 지시 조작 과제 성공률이에요. 실제 로봇 성능과는 다를 수 있습니다.'}
};
// Switching the source must also switch the cohort. Never fill a blank cell
// with a provider run when an independent leaderboard is selected.
const FINDER_ALTERNATIVES={
  reasoning:[
    {metric:'gpqa',cohort:'fermion-gpqa-20261228',name:'GPQA Diamond · Fermion',note:'396개 프롬프트 · 생각 토큰 30,000개 · 압축판과 원본만 비교합니다.'},
    {metric:'mmluPro',cohort:'fermion-mmluPro-20261228',name:'MMLU-Pro · Fermion',note:'2,000개 프롬프트 · 생각 토큰 30,000개 · 압축판과 원본만 비교합니다.'},
    {metric:'gpqa',cohort:'openai-ada-gpqa-20261221',name:'GPQA Diamond · OpenAI',note:'OpenAI의 GPT-Ada 시스템 카드에 실린 무도구 과학 평가입니다.'},
    {metric:'hleDiamond',cohort:'anthropic-56-hleDiamond-20261221',name:'HLE 전체 · Anthropic 무도구',note:'Anthropic 자체 평가 1,000문항 · Opus 5.5 채점 · 문항당 980K 토큰입니다.'},
    {metric:'hleDiamondTools',cohort:'anthropic-56-hleDiamondTools-20261221',name:'HLE 전체 · Anthropic 도구 사용',note:'Anthropic 자체 평가 1,000문항 · Opus 5.5 채점 · 웹 검색과 코드 실행을 허용합니다.'}
  ],
  coding:[
    {metric:'terminal41',cohort:'aa-terminal41-20261228',name:'Terminal-Bench 4.1 · AA',note:'mini-swe-agent · 66과제 · 과제당 3회 pass@1 평균입니다.'},
    {metric:'deepRsi11',cohort:'aa-deeprsi11-20261228',name:'DeepRSI v1.1 · AA',note:'Stirrup · 13개 연구 과제 · 각 1회 · 최대 48시간 또는 3,500턴입니다.'},
    {metric:'terminal41',cohort:'anthropic-56-terminal41-20261221',name:'Terminal-Bench 4.1 · Anthropic',note:'Claude Code --bare · 오프라인 66과제 · 과제당 10회 · Max 설정입니다.'},
    {metric:'frontierCode20',cohort:'anthropic-56-frontierCode20-20261221',name:'FrontierCode 2.0 Main',note:'Anthropic 발표 · 132과제를 각 5회 평가한 모델별 최고 설정입니다.'}
  ]
};
function finderCompareControl(task,f){
  const extra=FINDER_ALTERNATIVES[task.id];
  if(!extra)return '';
  const reasoning=task.id==='reasoning';
  const standard=reasoning?REASONING_BOARDS.map(b=>[b.metric,b.title+(b.publisher?'':' · AA')]):
    [['terminal41','Terminal-Bench 4.1 · 공식']];
  const options=standard.concat(extra.map(b=>[b.cohort,b.name]));
  const value=(reasoning?f.reasoningMetric:f.codingMetric)||standard[0][0];
  return `<label>비교 평가<select id="${reasoning?'finderReasoningMetric':'finderCodingMetric'}">${finderOptionList(options,value)}</select></label>`;
}
function finderHash(){
  const [,q='']=location.hash.split('?');
  const key=new URLSearchParams(q).get('task');
  return FINDER_TASKS.find(t=>t.id===key)||FINDER_TASKS[0];
}
function finderOpen(task){
  const hash='#/finder?task='+task;
  if(location.hash===hash)render();else location.hash=hash;
}
function finderTaskTiles(compact=false){
  return `<nav class="finder-tiles${compact?'':' finder-tiles-expanded'}" aria-label="작업별 AI 모델 찾기">${FINDER_TASKS.map(t=>
    `<a href="#/finder?task=${t.id}" data-finder-task="${t.id}"${!compact&&finderHash().id===t.id?' aria-current="page"':''}>
     ${icon(t.icon)}<span><strong>${esc(t.name)}${compact?'':` <span class="finder-count">${finderTaskCount(t)}</span>`}</strong><small>${esc(t.desc)}</small></span></a>`).join('')}</nav>`;
}
function finderOverview(){
  return `<section class="overview-panel finder-home" aria-labelledby="finder-home-title">
    <div class="overview-panel-head"><h2 id="finder-home-title">작업에 맞는 모델 찾기</h2>
    <a href="#/finder" data-route="finder">비교 도구 ${icon('arrow')}</a></div>
    ${finderTaskTiles(true)}
  </section>`;
}
function finderDecisions({fit='all',input='all',sort='quality',access='all'}={}){
  const rows=MODELS.filter(m=>m.category==='decision' && m.decision)
    .filter(m=>fit==='all'||m.decision.fit.includes(fit))
    .filter(m=>input==='all'||m.decision.inputs.includes(input))
    .filter(m=>access==='all'||(access==='free'?m.decision.free:isOpenModel(m)));
  const score=m=>m.decision.score??-1;
  const speed=m=>m.decision.latency??Infinity;
  return rows.sort((a,b)=>{
    if(sort==='price' && a.decision.input!==b.decision.input)return a.decision.input-b.decision.input;
    if(sort==='latency' && speed(a)!==speed(b))return speed(a)-speed(b);
    return score(b)-score(a)||a.name.localeCompare(b.name);
  });
}
function finderPortal(m){
  const u=m.decision?.source||m.source;
  return typeof u==='string'&&u.startsWith('https://')?`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">출처 ↗</a>`:'';
}
function finderMoney(n){return '$'+new Intl.NumberFormat('en-US',{maximumFractionDigits:5}).format(n)}
function finderEstimate(unitRate,tokens,calls){
  return Number.isFinite(unitRate)?finderMoney(unitRate*tokens*calls/1000000):'—';
}
function finderPin(m){
  const pinned=state.pins.includes(m.id);
  return `<button type="button" class="finder-pin" data-pin="${esc(m.id)}" aria-pressed="${pinned}" aria-label="${esc(m.name)} 비교 ${pinned?'해제':'고정'}">${icon(pinned?'check':'plus')}<span>비교</span></button>`;
}
function finderDecisionRow(m,tokens,calls){
  const d=m.decision;
  const score=d.score??'—';
  const note=d.note||DECISION_DETAIL[d.endpoint?.split('/')[1]||'subq-snap-1-3'][1];
  return `<tr><th scope="row" data-label="모델"><button type="button" class="finder-name" data-model="${esc(m.id)}">${esc(m.name)}</button>
       <small>${esc(m.provider)} · ${esc(d.context||'컨텍스트 미확인')}${d.endpoint?' · OpenRouter':' · AA'}</small></th>
     <td class="finder-fit" data-label="강점">${esc(note)}<small>${d.inputs.map(i=>DECISION_INPUT[i]).join(' · ')}</small></td>
     <td class="finder-numeric" data-label="AA 판단"><span>${score}</span>${d.aaSource?` <a href="${esc(d.aaSource)}" target="_blank" rel="noopener noreferrer" class="finder-aa" aria-label="${esc(m.name)} 벤치마크 원문">↗</a>`:''}</td>
     <td class="finder-numeric" data-label="AA 지연">${d.latency!==null?d.latency+' ms':'—'}</td>
     <td class="finder-numeric" data-label="입력 / 100만">${d.free?'무료*':finderMoney(d.input)}</td>
     <td class="finder-numeric finder-total" data-label="내 작업 비용"><span ${d.endpoint?`data-unit-rate="${d.input}"`:''}>${d.endpoint?finderEstimate(d.input,tokens,calls):'—'}</span></td>
     <td class="finder-commands">${finderPin(m)} ${finderPortal(m)}</td></tr>`;
}
function finderOptionList(options,selected){
  return options.map(([key,name])=>`<option value="${esc(key)}"${selected===key?' selected':''}>${esc(name)}</option>`).join('');
}
function finderDecisionView(){
  const f=state.finder;
  const result=finderDecisions(f);
  const n=result.length;
  const shown=f.all?result:result.slice(0,8);
  return `<section class="overview-panel finder-workspace">
    <header class="finder-section-head"><div><h2>판정·라우팅 모델</h2>
    <p>정해진 선택지나 점수를 반환해요. 계획 수립·실행은 별도 엔진의 역할입니다.</p></div>
    <a class="source-link" href="#/catalog" data-route="catalog" data-category="decision">카탈로그 ↗</a></header>
    <details class="finder-pick-details"><summary>용도별 대표 모델 5개 보기</summary><div class="finder-picks" aria-label="용도별 대표 모델">
      ${FINDER_DECISION_JUMPS.map(([id,fit,name])=>`<button type="button" data-model="${id}"><small>${esc(fit)}</small><strong>${esc(name)}</strong></button>`).join('')}
    </div></details>
    <div class="finder-controls">
      <label>할 일<select id="finderFit">${finderOptionList(FINDER_DECISIONS,f.fit)}</select></label>
      <label>필요한 입력<select id="finderInput">${finderOptionList([['all','모든 입력'],...Object.entries(DECISION_INPUT)],f.input)}</select></label>
      <label>접근 방식<select id="finderAccess">${finderOptionList([['all','전체'],['free','무료 라우트'],['open','공개 가중치']],f.access)}</select></label>
      <label>정렬<select id="finderSort">${finderOptionList([['quality','AA 점수 높은 순'],['latency','AA 지연 짧은 순'],['price','입력 단가 낮은 순']],f.sort)}</select></label>
    </div>
    <div class="finder-budget" aria-label="예상 비용 계산">
      <span><strong>예상 비용</strong><small>텍스트 · OpenRouter USD</small></span>
      <label>1회 입력 토큰<input id="finderTokens" type="number" inputmode="numeric" min="1" max="1000000" step="1" value="${f.tokens}"></label>
      <label>호출 횟수<input id="finderCalls" type="number" inputmode="numeric" min="1" max="10000000" step="1" value="${f.calls}"></label>
    </div>
    <div class="finder-table-wrap" role="region" aria-label="판정·라우팅 모델 비교" tabindex="0">
      <table class="finder-table"><caption>${n}개 중 ${shown.length}개 표시 · ${formatDate(result.reduce((at,m)=>(m.decision.checkedAt||'')>at?m.decision.checkedAt:at,DECISION_CHECKED))} 확인</caption>
        <thead><tr><th scope="col">모델</th><th scope="col">주로 쓸 곳 · 입력</th><th scope="col">AA 점수</th><th scope="col">AA 지연</th><th scope="col">입력 / 100만</th><th scope="col">내 작업 비용</th><th scope="col">비교·원문</th></tr></thead>
        <tbody>${shown.map(m=>finderDecisionRow(m,f.tokens,f.calls)).join('')}</tbody>
      </table>
      ${!n?'<p class="empty">이 조합으로 확인된 모델이 없어요. 입력이나 접근 방식 조건을 풀어보세요.</p>':''}
    </div>
    ${n>8?`<button type="button" class="filter" id="finderMore" data-finder-more>${f.all?'처음 8개만 보기':n+'개 모두 보기'}</button>`:''}
    <p class="finder-footnote">점수·지연: <a href="${DECISION_BENCH}" target="_blank" rel="noopener noreferrer">Artificial Analysis Decision Index v2.1</a>의 공개 반올림 점수·작업 지연. 실제 기기 속도와 다르며 —는 미확인입니다.
    사양·단가: <a href="${DECISION_CATALOG}" target="_blank" rel="noopener noreferrer">OpenRouter 카탈로그</a> 기준(경로 미확인 Snap은 AA 인용 단가). 입력량 추정에는 미디어 변환·재시도 비용이 포함되지 않습니다. 무료*는 요청 한도가 별도로 적용됩니다.</p>
  </section>`;
}
const FINDER_PAGE_SIZE=24;
const FINDER_LANGUAGE=new Set(['llm','reasoning','multimodal']);
const FINDER_GENERATIVE=new Set(FINDER_MEDIA.map(([id])=>id).filter(id=>id!=='all'));
const FINDER_ACCESS=[
  ['all','전체'],['open','공개 모델'],['api-only','API 전용'],['custom-license','커스텀/제품 라이선스'],['priced','공식 요금 확인']
];
const finderSearchKey=value=>String(value||'').normalize('NFKC').toLowerCase();
const finderSearchCompact=value=>finderSearchKey(value).replace(/[^\p{L}\p{N}]+/gu,'');
function finderModelMatches(m,task,measured){
  if(task==='all')return true;
  if(task==='decision')return m.category==='decision'&&Boolean(m.decision);
  if(task==='media')return FINDER_GENERATIVE.has(m.category);
  if(task==='robotics')return m.category==='robotics';
  if(measured?.has(m.id))return true;
  if(!FINDER_LANGUAGE.has(m.category))return false;
  const mode=m.modality||'';
  const [input,output]=mode.split(/→|↔|->/);
  // Exclude embeddings, classifiers and domain-specific predictors from general text jobs.
  if(output&&!/텍스트|text|코드|code|행동|산출물|에이전트/i.test(output))return false;
  if(task==='writing')return /텍스트|text|언어|language/i.test(output||input);
  if(task==='vision')return /이미지|image|vision|영상|video|컴퓨터 화면/i.test(input);
  const info=[mode,m.id,m.highlight,(m.tags||[]).join(' ')].join(' ');
  if(task==='coding')return /코드|코딩|프로그래밍|개발 에이전트|소프트웨어|터미널|coding|coder|swe[- ]bench|code\b|programming|terminal/i.test(info);
  return task==='reasoning'&&(m.category==='reasoning'||/추론|reasoning|thinking|수학|math\b|과학|science/i.test(info));
}
function finderCandidates(task,scores){
  // Other reasoning evaluations establish eligibility only, never a substitute score.
  let measured=scores;
  if(task.id==='reasoning'){
    measured=new Set(scores.keys());
    const metrics=new Set(Object.keys(METRICS).filter(key=>metricDomain(key)==='reasoning'));
    for(const row of BENCHMARK_ROWS)if(metrics.has(row.benchmark))measured.add(row.modelId);
  }
  return MODELS.filter(m=>finderModelMatches(m,task.id,measured));
}
function finderTaskCount(task){
  return finderCandidates(task,finderEvidenceMap(task)).length;
}
function finderBenchmark(task,settings){
  const selection=task.id==='reasoning'?settings?.reasoningMetric:settings?.codingMetric;
  const extra=FINDER_ALTERNATIVES[task.id]?.find(b=>b.cohort===selection);
  if(extra)return extra;
  if(task.id!=='reasoning'){
    const spec=FINDER_BENCHMARKS[task.id];
    if(!spec||spec.cohort||spec.unranked)return spec;
    const active=globalThis.CURRENT_BENCHMARKS_ACTIVE.find(b=>b.key===spec.metric);
    if(!active)return null;
    return {...spec,cohort:active.cohort,name:spec.name+' · '+formatDate(active.date)+(active.checkedOnly?' 확인':'')};
  }
  const spec=REASONING_BOARDS.find(b=>b.metric===settings?.reasoningMetric)||REASONING_BOARDS[0];
  const board=hubBoard(spec);
  if(!board)return null;
  return {metric:spec.metric,name:spec.title,cohort:board.group.id,
    note:`${spec.what} · ${spec.publisher||'Artificial Analysis'} · ${formatDate(board.group.date)} 확인.`};
}
function finderEvidenceMap(task,spec=finderBenchmark(task,finderGeneralSettings(task))){
  const match=new Map();
  if(spec&&!spec.unranked) for(const row of BENCHMARK_ROWS){
    if(task.id==='reasoning'&&/지원 종료/.test(row.modelVariant||''))continue;
    if(row.benchmark===spec.metric&&row.cohort===spec.cohort&&(!match.has(row.modelId)||match.get(row.modelId).score<row.score)){
      match.set(row.modelId,row);
    }
  }
  return match;
}
function finderGeneralSettings(task){
  const panes=state.finder.panes||(state.finder.panes=Object.create(null));
  const spec=FINDER_BENCHMARKS[task.id];
  const sort=spec&&!spec.unranked&&task.id!=='vision'?'evidence':'latest';
  return panes[task.id]||(panes[task.id]={query:'',provider:'all',access:'all',media:'all',sort,limit:FINDER_PAGE_SIZE});
}
function finderTokenPrice(m){
  const p=m.apiPricing;
  if(p?.status!=='verified'||p.currency!=='USD'||!(/^(100만 토큰|1M (?:input )?tokens)$/i.test(p.unit)))return Infinity;
  const input=p.rates.find(r=>/^(입력|input)(?:\s*(?:정가|·\s*cache miss))?$/i.test(r.label)&&Number.isFinite(r.amount));
  return input?input.amount:Infinity;
}
function finderEvidence(task,settings=finderGeneralSettings(task)){
  const spec=finderBenchmark(task,settings);
  const ranked=Boolean(spec&&!spec.unranked);
  const scores=finderEvidenceMap(task,spec);
  const base=finderCandidates(task,scores).filter(m=>task.id!=='media'||settings.media==='all'||m.category===settings.media);
  const providers=[...new Set(base.map(m=>m.provider).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
  const query=finderSearchKey(settings.query).trim().split(/\s+/).filter(Boolean);
  const date=m=>m.date||'';
  const rows=base.filter(m=>{
    if(settings.provider!=='all'&&m.provider!==settings.provider)return false;
    if(settings.access==='priced'&&m.apiPricing?.status!=='verified')return false;
    if(settings.access!=='priced'&&!accessMatches(m,settings.access))return false;
    if(!query.length)return true;
    const hay=finderSearchKey([m.name,m.id,...(m.aliases||[]),m.family,m.provider,m.modality,m.highlight,CATEGORY_LABELS[m.category]].join(' '));
    const modelKey=finderSearchCompact(m.name)+':'+finderSearchCompact(m.id);
    return query.every(token=>hay.includes(token)||(finderSearchCompact(token)&&modelKey.includes(finderSearchCompact(token))));
  }).map(m=>({m,r:scores.get(m.id)||null})).sort((a,b)=>{
    if(settings.sort==='evidence'&&(a.r||b.r)){
      if(!a.r)return 1;
      if(!b.r)return -1;
      if(b.r.score!==a.r.score)return b.r.score-a.r.score;
    }
    if(settings.sort==='price'){
      const aa=finderTokenPrice(a.m), bb=finderTokenPrice(b.m);
      if(aa!==bb)return aa-bb;
    }
    if(settings.sort==='name')return a.m.name.localeCompare(b.m.name);
    return date(b.m).localeCompare(date(a.m))||a.m.name.localeCompare(b.m.name);
  });
  return {rows,providers,total:base.length,category:task.id==='media'?settings.media:task.category,
    note: ranked?spec.note+' 이 평가에 없는 모델도 포함합니다.':task.id==='vision'?'이미지나 영상 입력을 지원하는 이해 모델을 모았어요. 이미지 생성과 판정·라우팅 모델은 별도 탭에 있습니다.':task.id==='media'?'이미지·영상·음성·음악·3D·시뮬레이션을 유형별로 찾아보세요. 서로 다른 요금 단위는 비교하지 않습니다.':task.id==='robotics'?'로봇 조작 정책(VLA)과 로봇 행동을 내는 월드 모델을 모았어요. 실제 로봇과 시뮬레이션 점수는 조건이 달라 벤치마크 탭에서 따로 봅니다.':'전체 카탈로그를 바로 검색하고, 작업 탭에서 후보를 좁힐 수 있어요.',
    metric:ranked?spec.metric:null, title:ranked?spec.name:null, cohort:ranked?spec.cohort:null};
}
function finderPublication(m){
  if(!m.date)return '';
  const label=m.date===m.previewDate?'프리뷰':m.date===m.releaseDate?'출시':m.date===m.apiDate?'API':m.date===m.weightsDate?'가중치 공개':m.date===m.announcementDate?'발표':'공개';
  return `<small><time datetime="${esc(m.date)}">${esc(formatDate(m.date))}</time> · ${label}</small>`;
}
function finderReasoningHighlights(d){
  const top=d.rows.filter(x=>x.r).sort((a,b)=>b.r.score-a.r.score||a.m.name.localeCompare(b.m.name)).slice(0,5);
  if(!top.length)return '<p class="finder-footnote">현재 조건에서 이 평가에 등록된 현행 설정이 없습니다. 다른 평가를 선택해 보세요.</p>';
  return `<p class="finder-result-summary">${esc(d.title)} · 상위 모델 <small>모델별 최고 점수 설정 · 지원 종료 제외</small>
    <button type="button" class="text-link" data-route="benchmarks" data-metric="${esc(d.metric)}" data-cohort="${esc(d.cohort)}">전체 설정 보기 ↗</button></p>
    <div class="finder-picks" aria-label="선택한 평가의 상위 모델">${top.map(({m,r})=>
      `<button type="button" data-model="${esc(m.id)}"><strong>${esc(m.name)} · ${esc(rowScore({r,s:r.score}))}</strong><small>${esc(r.modelVariant||m.provider)}</small></button>`
    ).join('')}</div>`;
}
function finderGeneralResults(task,d,f){
  const shown=d.rows.slice(0,f.limit);
  return `${task.id==='reasoning'&&shown.length?finderReasoningHighlights(d):''}
    <p class="finder-result-summary" role="status">${d.rows.length}개 결과 · ${shown.length}개 표시 <small>(이 목록 ${d.total}개)</small></p>
    ${shown.length?`<div class="finder-table-wrap" role="region" aria-label="${esc(task.name)} 모델 비교" tabindex="0"><table class="finder-table finder-general">
     <thead><tr><th scope="col">모델</th><th scope="col">강점 · 입출력</th><th scope="col">${d.metric?'평가 점수':'공개 날짜'}</th><th scope="col">API 요금</th><th scope="col">비교·원문</th></tr></thead>
     <tbody>${shown.map(({m,r})=>`<tr>
       <th scope="row" data-label="모델"><button class="finder-name" type="button" data-model="${esc(m.id)}">${esc(m.name)}</button>${task.id==='reasoning'?finderPublication(m):''}<small>${esc(m.provider)} · ${esc(CATEGORY_LABELS[m.category]||m.category)} · ${esc(accessKindLabel(m))}</small></th>
       <td class="finder-fit" data-label="강점">${esc(m.highlight)}<small>${esc(m.modality)}</small></td>
       <td class="finder-numeric" data-label="${d.metric?'평가':'공개 날짜'}">${d.metric?(r?esc(rowScore({r,s:r.score})):'—'):(m.date?esc(formatDate(m.date)):'—')}${r?.modelVariant?`<small>${esc(r.modelVariant)}</small>`:''}</td>
       <td data-label="API 요금">${esc(apiPriceSummary(m))}</td><td class="finder-commands">${finderPin(m)} ${finderPortal(m)}</td></tr>`).join('')}</tbody></table></div>`:
     '<p class="empty">조건에 맞는 모델이 없어요. 검색어나 필터를 바꿔보세요.</p>'}
    ${shown.length<d.rows.length?`<button class="filter" type="button" id="finderGeneralMore" data-finder-general-more>모델 ${Math.min(FINDER_PAGE_SIZE,d.rows.length-shown.length)}개 더 보기</button>`:''}`;
}
function finderGeneralView(task){
  const f=finderGeneralSettings(task);
  const d=finderEvidence(task,f);
  const sort=[...(d.metric?[['evidence','이 평가 점수 우선']]:[]),['latest','최근 공개 순'],['name','모델 이름순'],...(task.id==='media'?[]:[['price','USD 입력 단가 낮은 순']])];
  return `<section class="overview-panel finder-workspace">
    <header class="finder-section-head"><div><h2>${esc(task.name)}${d.metric?` <small>· ${esc(d.title)}</small>`:''}</h2><p>${esc(d.note)}</p></div>
     <a class="source-link" href="#/catalog" data-route="catalog" data-category="${esc(task.id==='media'?'group:media':d.category)}">카탈로그에서 ${esc(categoryLabel(task.id==='media'?'group:media':d.category))} 전체 보기 →</a></header>
    <div class="finder-controls finder-general-controls">
      <label>모델 검색<input id="finderQuery" type="search" autocomplete="off" placeholder="모델명·제공사·기능" value="${esc(f.query)}"></label>
      ${finderCompareControl(task,f)}
      ${task.id==='media'?`<label>미디어 유형<select id="finderMedia">${finderOptionList(FINDER_MEDIA,f.media)}</select></label>`:''}
      <label>제공사<select id="finderProvider">${finderOptionList([['all','모든 제공사'],...d.providers.map(p=>[p,p])],f.provider)}</select></label>
      <label>접근 방식<select id="finderGeneralAccess">${finderOptionList(FINDER_ACCESS,f.access)}</select></label>
      <label>정렬<select id="finderGeneralSort">${finderOptionList(sort,f.sort)}</select></label>
    </div>
    <div id="finderGeneralResults">${finderGeneralResults(task,d,f)}</div>
    ${d.metric?`<button class="filter" type="button" data-route="benchmarks" data-metric="${d.metric}" data-cohort="${d.cohort}">평가 설정·출처 보기 ↗</button> <span class="finder-footnote">—는 이 평가의 점수가 없음을 뜻합니다.</span>`:''}
    ${f.sort==='price'?'<p class="finder-footnote">미화 / 입력 100만 토큰의 기본 단가만 비교합니다. 그 외 단위·조건은 뒤에 표시합니다.</p>':''}
  </section>`;
}
function finderUpdateQuery(target){
  if(target.id!=='finderQuery')return;
  const task=finderHash();
  const f=finderGeneralSettings(task);
  f.query=target.value;
  f.limit=FINDER_PAGE_SIZE;
  const results=document.getElementById('finderGeneralResults');
  if(results)results.innerHTML=finderGeneralResults(task,finderEvidence(task,f),f);
}
function finderMoreGeneral(){
  const task=finderHash();
  const f=finderGeneralSettings(task);
  const previous=f.limit;
  f.limit+=FINDER_PAGE_SIZE;
  const results=document.getElementById('finderGeneralResults');
  if(!results)return;
  results.innerHTML=finderGeneralResults(task,finderEvidence(task,f),f);
  results.querySelectorAll('.finder-name')[previous]?.focus({preventScroll:true});
}
function modelFinderView(){
  const task=finderHash();
  return `<section class="finder-head"><div><span class="eyebrow">MODEL ATLAS / PICKER</span>
   <h1>작업에 맞는 AI 모델</h1><p>할 일을 고르고, 강점·측정치·가격을 한 줄에서 비교하세요.</p></div>
   <div class="finder-meta"><span>카탈로그 ${MODELS.length}개 중 용도별로 추린 후보예요.</span></div></section>
   ${finderTaskTiles()}${task.id==='decision'?finderDecisionView():finderGeneralView(task)}`;
}
function finderSetControl(target){
  const settings={finderFit:'fit',finderInput:'input',finderAccess:'access',finderSort:'sort'};
  if(settings[target.id]){
    state.finder[settings[target.id]]=target.value;state.finder.all=false;render('#'+target.id);return true;
  }
  const general={finderMedia:'media',finderProvider:'provider',finderGeneralAccess:'access',finderGeneralSort:'sort',finderReasoningMetric:'reasoningMetric',finderCodingMetric:'codingMetric'};
  if(general[target.id]){
    const f=finderGeneralSettings(finderHash());
    f[general[target.id]]=target.value;
    if(target.id==='finderMedia')f.provider='all';
    f.limit=FINDER_PAGE_SIZE;
    render('#'+target.id);return true;
  }
  return false;
}
function finderUpdateCost(target){
  const key=target.id==='finderTokens'?'tokens':target.id==='finderCalls'?'calls':null;
  if(!key)return;
  if(target.validity.valid&&target.value!=='')state.finder[key]=Number(target.value);
  const valid=['finderTokens','finderCalls'].every(id=>{const field=document.getElementById(id);return field?.value!==''&&field?.validity.valid;});
  document.querySelectorAll('.finder-total [data-unit-rate]').forEach(el=>{
    el.textContent=valid?finderEstimate(Number(el.dataset.unitRate),state.finder.tokens,state.finder.calls):'—';
  });
}
