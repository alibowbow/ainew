/* Workload-first browsing. Recommendations are evidence snapshots, not a universal rank. */
const FINDER_TASKS = [
  {id:'decision',name:'판정·라우팅',icon:'bulb',desc:'의도 분류 · 도구 선택',category:'decision'},
  {id:'writing',name:'글·대화',icon:'chat',desc:'작성 · 분석 · 응답',category:'llm'},
  {id:'coding',name:'코딩',icon:'layers',desc:'코드 수정 · 터미널 작업',category:'reasoning'},
  {id:'reasoning',name:'전문 추론',icon:'sparkle',desc:'과학 · 기술 · 복합 사고',category:'reasoning'},
  {id:'vision',name:'이미지 이해',icon:'image',desc:'문서 · 차트 · 화면 해석',category:'multimodal'},
  {id:'media',name:'콘텐츠 생성',icon:'play',desc:'이미지 · 영상 · 음성',category:'image'}
];
const FINDER_MEDIA = [
  ['image','이미지'],['video','영상'],['voice','음성'],['music','음악'],['3d','3D'],['world','시뮬레이션']
];
const FINDER_DECISIONS = [
  ['all','전체'],['routing','의도·도구 선택'],['vision','이미지 판정'],
  ['document','문서 분류·추출'],['media','음성·영상 판정']
];
const FINDER_DECISION_JUMPS = [
  ['d1-3-ultra','복합 판단','Liquid d1.3-ultra'],
  ['jev-1-14','빠른 라우팅','Jev 1.14'],
  ['gemini-decision-1','음성·영상 판정','Gemini Decision 1'],
  ['gpt-6-luna-decisions','긴 문맥에서 선택','GPT-6 Luna Decisions'],
  ['microsoft-decision-1-1','빠른 분류·점수화','Microsoft Decision 1.1']
];
const FINDER_BENCHMARKS = {
  writing:{metric:'arena',cohort:'arena-text-pareto-checked-20261207',name:'Text Arena · 비용 Pareto',note:'사람이 선호한 텍스트 응답과 비용을 본 표본이에요. 한국어 글쓰기만 따로 측정한 순위는 아닙니다.'},
  coding:{metric:'terminal41',cohort:'terminal41-official-20261205',name:'Terminal-Bench 4.1',note:'모델과 실행 환경을 함께 평가합니다. 점수 옆 설정에 다른 하니스가 쓰일 수 있습니다.'},
  reasoning:{metric:'valsScienceIndex',cohort:'vals-science-20261118',name:'Vals Science Index',note:'과학 문제 정확도 기준입니다. 분야별로 성능이 달라질 수 있습니다.'},
  vision:{metric:'mmmu',cohort:'qwen4-provider-20261204',name:'멀티모달 모델 카탈로그',note:'텍스트만 생성하는 모델과 구분해, 이미지·영상 등 입력 사양을 확인할 후보를 제시합니다.',unranked:true}
};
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
  return `<nav class="finder-tiles" aria-label="작업별 AI 모델 찾기">${FINDER_TASKS.map(t=>
    `<a href="#/finder?task=${t.id}" data-finder-task="${t.id}"${!compact&&finderHash().id===t.id?' aria-current="page"':''}>
     ${icon(t.icon)}<span><strong>${esc(t.name)}</strong><small>${esc(t.desc)}</small></span></a>`).join('')}</nav>`;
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
  const note=DECISION_DETAIL[d.endpoint?.split('/')[1]||'subq-snap-1-3'][1];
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
    <header class="finder-section-head"><div><h2>디시전 모델</h2>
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
    <div class="finder-table-wrap" role="region" aria-label="디시전 모델 비교" tabindex="0">
      <table class="finder-table"><caption>${n}개 중 ${shown.length}개 표시 · ${formatDate(DECISION_CHECKED)} 확인</caption>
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
function finderEvidence(task){
  const spec=FINDER_BENCHMARKS[task.id];
  const media=task.id==='media';
  if(spec&&!spec.unranked){
    const seen=new Set();
    const result=BENCHMARK_ROWS.filter(r=>r.benchmark===spec.metric&&r.cohort===spec.cohort)
      .sort((a,b)=>b.score-a.score).map(r=>({r,m:modelById(r.modelId)}))
      .filter(x=>x.m&&!seen.has(x.m.id)&&seen.add(x.m.id));
    return {rows:result.slice(0,8),title:spec.name,note:spec.note,category:task.category,metric:spec.metric,cohort:spec.cohort};
  }
  const category=media?state.finder.media:task.category;
  const rows=MODELS.filter(m=>m.category===category&&m.current!==false&&m.date)
    .sort((a,b)=>b.date.localeCompare(a.date)||a.name.localeCompare(b.name)).slice(0,8).map(m=>({m,r:null}));
  return {rows,title:media?'최근 공개 모델':spec.name,category,
    note:media?'이 목록은 최근 공개 순입니다. 이미지·영상·음성 가격 단위와 성능은 서로 비교하지 않습니다.':spec.note};
}
function finderGeneralView(task){
  const d=finderEvidence(task);
  return `<section class="overview-panel finder-workspace">
    <header class="finder-section-head"><div><h2>${esc(task.name)} <small>· ${esc(d.title)}</small></h2><p>${esc(d.note)}</p></div>
     <a class="source-link" href="#/catalog" data-route="catalog" data-category="${esc(d.category)}">전체 카탈로그 ↗</a></header>
    ${task.id==='media'?`<div class="finder-controls finder-single"><label>생성 유형<select id="finderMedia">${finderOptionList(FINDER_MEDIA,d.category)}</select></label></div>`:''}
    <div class="finder-table-wrap" role="region" aria-label="${esc(task.name)} 모델 비교" tabindex="0"><table class="finder-table finder-general">
     <caption>${d.rows.length}개 후보${d.metric?' · 동일 평가 스냅샷':' · 강점과 가격을 확인할 후보'}</caption>
     <thead><tr><th scope="col">모델</th><th scope="col">강점 · 입출력</th><th scope="col">${d.metric?'평가 점수':'공개 날짜'}</th><th scope="col">API 요금</th><th scope="col">비교·원문</th></tr></thead>
     <tbody>${d.rows.map(({m,r})=>`<tr>
       <th scope="row" data-label="모델"><button class="finder-name" type="button" data-model="${esc(m.id)}">${esc(m.name)}</button><small>${esc(m.provider)} · ${esc(accessKindLabel(m))}</small></th>
       <td class="finder-fit" data-label="강점">${esc(m.highlight)}<small>${esc(m.modality)}</small></td>
       <td class="finder-numeric" data-label="${d.metric?'평가':'공개 날짜'}">${r?esc(rowScore({r,s:r.score})):esc(formatDate(m.date))}${r?.modelVariant?`<small>${esc(r.modelVariant)}</small>`:''}</td>
       <td data-label="API 요금">${esc(apiPriceSummary(m))}</td><td class="finder-commands">${finderPin(m)} ${finderPortal(m)}</td></tr>`).join('')}</tbody></table></div>
    ${d.metric?`<button class="filter" type="button" data-route="benchmarks" data-metric="${d.metric}" data-cohort="${d.cohort}">평가 설정·출처 보기 ↗</button>`:''}
  </section>`;
}
function modelFinderView(){
  const task=finderHash();
  return `<section class="finder-head"><div><span class="eyebrow">MODEL ATLAS / PICKER</span>
   <h1>작업에 맞는 AI 모델</h1><p>할 일을 고르고, 강점·측정치·가격을 한 줄에서 비교하세요.</p></div>
   <div class="finder-meta"><b>${MODELS.length}</b>개 등록 · <b>${cCount('decision')}</b>개 판정 모델</div></section>
   ${finderTaskTiles()}${task.id==='decision'?finderDecisionView():finderGeneralView(task)}`;
}
function finderSetControl(target){
  const settings={finderFit:'fit',finderInput:'input',finderAccess:'access',finderSort:'sort',finderMedia:'media'};
  if(settings[target.id]){
    state.finder[settings[target.id]]=target.value;state.finder.all=false;render('#'+target.id);return true;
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
