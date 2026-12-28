/* Main benchmark hub — a curated, domain-grouped entry point to the score registry.
 * Every card reads BENCHMARK_ROWS through the same metric/cohort keys as the detailed
 * view, so a card never shows a number that the registry does not hold. Cards only
 * rank inside one cohort (same source, version and harness).
 */
const BENCH_DOMAINS=[
  {id:'general',name:'종합 지능',icon:'sparkle',desc:'여러 평가를 묶은 종합 지수와 사람 선호 투표'},
  {id:'coding',name:'코딩',icon:'code',desc:'코드 수정 · 터미널 작업 · 웹 개발'},
  {id:'agent',name:'에이전트 · 업무',icon:'bulb',desc:'도구 사용 · 전문 업무 · 에이전트 작업'},
  {id:'reasoning',name:'수학 · 과학 · 지식',icon:'bars',desc:'경시 수학 · 대학원 과학 · 전문 지식'},
  {id:'vision',name:'멀티모달 이해',icon:'layers',desc:'이미지 · 문서 · 화면 해석'},
  {id:'generation',name:'이미지 · 영상 · 음악 생성',icon:'image',desc:'블라인드 선호 투표로 본 생성 품질'},
  {id:'speech',name:'음성',icon:'wave',desc:'음성 인식 · 음성 합성 · 음성 대화'},
  {id:'robotics',name:'로보틱스',icon:'robot',desc:'실제 로봇 · 시뮬레이션에서 조작 정책 성공률'},
  {id:'safety',name:'안전 · 보안',icon:'check',desc:'유해 요청 대응 · 사이버 보안 · 환각'},
  {id:'efficiency',name:'속도 · 비용',icon:'clock',desc:'같은 측정 조건의 출력 속도 · 지연 · 가격'},
  {id:'other',name:'3D · 디시전 · 기타',icon:'cube',desc:'3D 생성 · 판정 모델 · 특수 도메인'}
];

// Shared by the reasoning picker, the benchmark hub and the detailed evaluation.
const REASONING_BOARDS=[
  {metric:'hleDiamondReasoning',title:'HLE-Diamond · 추론',what:'추론 500문항 · 도구 없음 · AA 공개 설정 발췌',source:'https://artificialanalysis.ai/evaluations/hle-diamond'},
  {metric:'hleDiamond',title:'HLE-Diamond · 전체',what:'추론 500문항과 지식 500문항을 합친 AA 전체 평가',source:'https://artificialanalysis.ai/leaderboards/models'},
  {metric:'gpqa',title:'GPQA Diamond',what:'대학원 과학 198문항 · 이 평가에 빠진 최신 모델은 HLE-Diamond에서 확인하세요.',source:'https://artificialanalysis.ai/evaluations/gpqa-diamond'},
  {metric:'gdpx',title:'GDPx v1.0 · 전체',publisher:'SemiAnalysis',what:'11개 분야의 전문 업무 206개 · 과제당 3회 평가 · 공식 표 발췌',source:'https://gdpx.semianalysis.com/'}
];
/* Curated cards. `cohort` pins a snapshot; without it the newest official cohort with
 * at least three models is chosen. Later dated scripts may push more entries. */
const MAIN_BENCHMARKS=[
  {domain:'general',metric:'aaIntelligenceV511',title:'AA Intelligence Index v5.1.1',what:'Artificial Analysis가 9개 평가로 발표한 공식 지수'},
  {domain:'general',metric:'arena',title:'Text Arena',what:'사람이 블라인드로 고른 대화 응답 선호도(스타일 보정)'},
  {domain:'general',metric:'arenaTextKorean',title:'Text Arena · 한국어',what:'한국어 질문만 모은 블라인드 선호도(스타일 보정)'},
  {domain:'general',metric:'valsIndex',cohort:'vals-index-22-20261118',title:'Vals Index 2.2',what:'금융·법률·의료 등 전문 업무 과제 종합'},
  {domain:'coding',metric:'terminal41',title:'Terminal-Bench 4.1',what:'격리된 터미널에서 실제 작업을 끝내는 비율(모델 + 에이전트 하니스)'},
  {domain:'coding',metric:'deepRsi11',title:'DeepRSI v1.1',what:'연구 에이전트 13개 과제 · Stirrup · 과제당 최대 48시간 또는 3,500턴'},
  {domain:'coding',metric:'frontierCode20',cohort:'anthropic-56-frontierCode20-20261221',title:'FrontierCode 2.0 Main',what:'실제 코드 변경 132건 · 모델별 최고 설정 · Anthropic 발표'},
  {domain:'coding',metric:'swe',cohort:'swebenchverified-20260226',title:'SWE-bench Verified',what:'실제 GitHub 이슈를 고치는 비율 · 공식 리더보드(2026.02 갱신이 마지막)'},
  {domain:'coding',metric:'webDevArena',title:'Code Arena · WebDev',what:'웹 앱을 만들어 사람이 블라인드로 비교한 선호도'},
  {domain:'coding',metric:'arenaTextCoding',title:'Text Arena · 코딩 질문',what:'코딩 관련 질문만 모은 블라인드 선호도'},
  {domain:'coding',metric:'aaCodingAgent21',title:'AA Coding Agent Index',what:'코딩 에이전트 제품을 같은 과제로 평가한 지수'},
  {domain:'agent',metric:'aaBriefcase11',title:'AA-Briefcase v1.1',what:'문서·데이터가 얽힌 장기 지식 업무의 Elo'},
  {domain:'agent',metric:'gdpvalAa21',title:'GDPval-AA v2.1',what:'220개 실무 산출물 과제를 AA가 독립 평가한 Elo'},
  {domain:'agent',metric:'aaAutomationBench',title:'AutomationBench-AA',what:'업무 자동화 워크플로를 끝까지 수행한 점수'},
  {domain:'agent',metric:'tauBankingKnowledge',title:'τ-bench · 은행 상담',what:'정책 문서를 찾아 고객 요청을 처리하는 통과율(Sierra)'},
  {domain:'agent',metric:'agentArena',title:'Agent Arena',what:'에이전트 작업 결과의 사람 블라인드 선호(IPS 점수)'},
  {domain:'agent',metric:'gaia',title:'GAIA',what:'웹 검색·파일·도구로 푸는 범용 비서 과제 · 제출 에이전트 시스템 순위'},
  ...REASONING_BOARDS.map(spec=>({domain:'reasoning',...spec})),
  {domain:'reasoning',metric:'hle',title:'Humanity’s Last Exam',what:'여러 분야 전문가가 낸 최고 난도 문제 · AA 실행'},
  {domain:'reasoning',metric:'aime2026',title:'AIME 2026',what:'MathArena가 공개한 30문항 경시 수학 결과(참고 수치)'},
  {domain:'reasoning',metric:'aaOmniscienceIndex',title:'AA-Omniscience',what:'지식 정확도에서 환각을 감점한 지수'},
  {domain:'reasoning',metric:'valsScienceIndex',title:'Vals Science Index',what:'과학 분야 문제 정확도 종합'},
  {domain:'vision',metric:'mmmuPro',title:'MMMU-Pro',what:'도표·그림이 섞인 대학 수준 문제 · AA 실행'},
  {domain:'vision',metric:'visionArena',title:'Vision Arena',what:'이미지를 보고 답한 응답의 블라인드 선호도'},
  {domain:'vision',metric:'documentArena',title:'Document Arena',what:'문서를 읽고 답한 응답의 블라인드 선호도'},
  {domain:'generation',metric:'aaImageT2I21',title:'AA Image Arena · 텍스트→이미지',what:'Artificial Analysis 블라인드 선호 Elo'},
  {domain:'generation',metric:'imageArena',title:'LMArena · 텍스트→이미지',what:'LMArena 블라인드 선호 점수'},
  {domain:'generation',metric:'imageEditArena',title:'LMArena · 이미지 편집',what:'지시대로 이미지를 고친 결과의 선호도'},
  {domain:'generation',metric:'aaVideoT2V21',title:'AA Video Arena · 텍스트→영상',what:'오디오가 있는 텍스트→영상의 블라인드 선호 Elo'},
  {domain:'generation',metric:'videoTextArena',title:'LMArena · 텍스트→영상',what:'LMArena 블라인드 선호 점수'},
  {domain:'generation',metric:'aaMusicVocal11',title:'AA Music Arena · 보컬곡',what:'보컬이 있는 곡 생성의 블라인드 선호 Elo'},
  {domain:'speech',metric:'aaTtsArena',title:'AA Speech Arena · 음성 합성',what:'제공사 기본 목소리로 만든 음성의 블라인드 선호 Elo'},
  {domain:'speech',metric:'aaWer22',title:'AA-WER v2.2 · 음성 인식',what:'3개 데이터셋의 비스트리밍 단어 오류율'},
  {domain:'speech',metric:'aaS2Sv21',title:'AA Speech-to-Speech v2.1',what:'음성으로 묻고 음성으로 답하는 모델의 종합 지수'},
  {domain:'robotics',metric:'roboArena',title:'RoboArena',what:'여러 대학이 실제 DROID 로봇에서 두 정책을 이중맹검 비교'},
  {domain:'robotics',metric:'roboChallengeTable30V2',title:'RoboChallenge Table30 V2',what:'4종 실제 로봇의 30개 탁상 과제를 원격 실행한 성공률'},
  {domain:'robotics',metric:'roboChallengeZero',title:'RoboChallenge ZERO',what:'범용 VLM이 추가 학습 없이 실제 로봇을 조작한 점수'},
  {domain:'robotics',metric:'roboLab120',title:'NVIDIA RoboLab-120',what:'Isaac Sim에서 언어 지시 120개 조작 과제'},
  {domain:'robotics',metric:'behaviorChallenge2026',title:'BEHAVIOR Challenge 2026',what:'집 규모 장면에서 양팔 모바일 로봇의 장기 가사 과제'},
  {domain:'robotics',metric:'roboDojoSim',title:'RoboDojo-Sim',what:'일반화·정밀·장기·기억을 나눠 본 42개 시뮬 과제'},
  {domain:'robotics',metric:'molmoSpacesCombined',title:'MolmoSpaces',what:'Ai2 시뮬레이터의 4개 조작 과제 평균 성공률'},
  {domain:'robotics',metric:'roboTwin2',title:'RoboTwin 2.0',what:'양팔 로봇 50개 과제 · 깨끗한/무작위 환경 평균'},
  {domain:'robotics',metric:'mind2actE2E',title:'Mind2Act World',what:'기억·추론과 정밀 실행을 나눠 본 30개 시뮬 과제'},
  {domain:'robotics',metric:'liberoAvg',cohort:'liberoavg-20261213',title:'LIBERO',what:'4개 스위트 평균 성공률 · 논문 보고치를 vla-eval이 집계'},
  {domain:'robotics',metric:'aaRoboticsSim',title:'AA-Robotics-Sim',what:'LLM이 시뮬레이션 휴머노이드를 조종해 과제를 끝낸 점수'},
  {domain:'safety',metric:'aaSafetyIndex',title:'AA 안전성 지수',what:'유해 요청 거절과 과잉 거절을 함께 본 종합 지수'},
  {domain:'safety',metric:'aaCyberIndexV1',title:'AA Cyber Index',what:'취약점 탐지·익스플로잇 등 사이버 과제 복합 지수'},
  {domain:'safety',metric:'vectaraHallucination',title:'Vectara 환각률',what:'문서 요약에서 원문에 없는 내용을 지어낸 비율'},
  {domain:'efficiency',metric:'aaOutputSpeed',title:'AA 출력 속도',what:'대표 엔드포인트의 초당 출력 토큰 수 중앙값'},
  {domain:'efficiency',metric:'aaFirstAnswerToken',title:'AA 첫 답변까지 시간',what:'요청부터 첫 답변 토큰까지(추론 시간 포함, 초)'},
  {domain:'efficiency',metric:'aaBlendedPrice',title:'AA 혼합 가격',what:'입력 3 : 출력 1 기준 100만 토큰당 가격(USD)'},
  {domain:'other',metric:'aa3DElo',title:'AA-3D',what:'브라우저에서 실행되는 3D 장면 생성 선호도'},
  {domain:'other',metric:'aaDecisionV21',title:'AA Decision Index v2.1',what:'라우팅·분류·판정 모델의 정확도 지수'}
];

const METRIC_DOMAIN_RULES=[
  ['robotics',/robo|libero|simpler|calvin|behavior|manipul|molmospace|mind2act|dojo|embodied|vla\b|real-robot|table30/],
  ['speech',/wer\b|wer[ ·_]|asr|tts|speech|voice|s2s|audio|fleurs|diariz|pronunc|transcri|streaming|earnings|stt\b/],
  ['safety',/safety|cyber|cve|exploit|sec-?bench|aikido|cwe|fortress|jailbreak|adversarial|hallucinat/],
  ['efficiency',/speed|latency|price|cost|throughput|first.?answer|ttf/],
  ['other',/(^|[^a-z0-9])3d|aa3d|detailrich|decision|calibration/],
  ['vision',/mmmu|chart|vision|zerobench|babyvision|vl[ a-z]|ocr|mathvista|video-?mme|screenspot/],
  ['generation',/image|video|music|song|q3o|uiux|design/],
  ['coding',/swe|code|coding|terminal|cursor|program|repo|webdev|livecode|frontiercode|deepswe|nl2repo|aider|marathon|msbench/],
  ['reasoning',/aime|math|gpqa|science|\bhle|humanity|frontiermath|arxiv|broken|lean|olympiad|mmlu|omniscience|simpleqa/],
  ['agent',/osworld|browse|tau|τ|mcp|automation|agent|toolathlon|gdp|briefcase|jobbench|search|bfcl|tool|when2call|wandr|apex|personal|memory|legal|finance|harvey|julius|health/],
  ['general',/intelligence|arena|vals|ifbench|lcr|mrcr|long|ruler|multichallenge|graphwalks|rolemrc|arabic|index/]
];
function metricDomain(key){
  const pinned=MAIN_BENCHMARKS.find(b=>b.metric===key);
  if(pinned)return pinned.domain;
  const m=METRICS[key]||{};
  if(m.domain&&BENCH_DOMAINS.some(d=>d.id===m.domain))return m.domain;
  const text=(key+' '+(m.name||'')+' '+(m.domain||'')).toLowerCase();
  for(const [domain,re] of METRIC_DOMAIN_RULES)if(re.test(text))return domain;
  return 'other';
}
function benchDomainName(id){const d=BENCH_DOMAINS.find(x=>x.id===id);return d?d.name:id}

/* One pass over the registry: which models each metric covers, which metrics have a
 * snapshot, and how many catalog models carry any score. Replaces per-metric scans
 * (metrics × rows) that made every benchmark render quadratic. */
function benchStats(){
  const byMetric=new Map(),snaps=new Set(),catalog=new Set(MODELS.map(m=>m.id)),scored=new Set();
  for(const r of BENCHMARK_ROWS){
    let set=byMetric.get(r.benchmark);
    if(!set)byMetric.set(r.benchmark,set=new Set());
    set.add(r.modelId);
    if(catalog.has(r.modelId))scored.add(r.modelId);
  }
  for(const s of BENCHMARK_SNAPSHOTS)snaps.add(s.key);
  return {byMetric,snaps,scoredCatalog:scored.size,count:k=>{const s=byMetric.get(k);return s?s.size:0}};
}

function hubCohorts(metric){
  const map=new Map();
  for(const x of rows(metric)){
    const id=x.r.cohort;
    if(!map.has(id))map.set(id,{id,label:x.r.cohortLabel||id,mode:x.r.rankMode,sourceType:x.r.sourceType,date:x.r.snapshotDate||x.r.publishedAt||x.r.checkedAt||'',source:x.r.source,version:x.r.benchmarkVersion,items:[]});
    map.get(id).items.push(x);
  }
  return [...map.values()];
}
function hubBoard(spec){
  const metric=METRICS[spec.metric];
  if(!metric)return null;
  const cohorts=hubCohorts(metric).filter(c=>!spec.source||c.source===spec.source);
  if(!cohorts.length)return null;
  const active=globalThis.CURRENT_BENCHMARKS_ACTIVE?.find(b=>b.key===spec.metric);
  const preferred=spec.cohort||active?.cohort;
  let group=cohorts.find(c=>c.id===preferred&&c.items.length>=3);
  if(!group){
    const ranked=cohorts.filter(c=>c.items.length>=3).sort((a,b)=>Number(b.mode==='official')-Number(a.mode==='official')||b.date.localeCompare(a.date)||b.items.length-a.items.length);
    group=ranked[0]||cohorts.sort((a,b)=>b.items.length-a.items.length||b.date.localeCompare(a.date))[0];
  }
  if(!group)return null;
  const lower=metric.direction==='lower';
  const sorted=group.items.slice().sort((a,b)=>(group.mode==='official'&&a.r.officialRank&&b.r.officialRank?a.r.officialRank-b.r.officialRank:0)||(lower?a.s-b.s:b.s-a.s)||a.m.name.localeCompare(b.m.name));
  // A leaderboard can list one model several times (effort levels, harnesses). The card
  // keeps each model's best entry; the full ranking keeps every row.
  // Configurations AA marks as deprecated stay in the full ranking but not on the card.
  const retired=x=>/지원 종료/.test(x.r.modelVariant||'');
  const live=sorted.filter(x=>!retired(x));
  const pool=live.length>=3?live:sorted;
  const seen=new Set(),list=pool.filter(x=>!seen.has(x.m.id)&&seen.add(x.m.id));
  return {spec,metric,group,list,models:new Set(sorted.map(x=>x.m.id)).size,retiredHidden:sorted.length-pool.length,deduped:pool.length>list.length};
}
function hubBar(board,x){
  const scores=board.list.slice(0,5).map(y=>y.s);
  const percent=board.list.every(y=>(y.r.unit==='%'||y.r.unit===' %')&&y.s<=100)&&board.metric.direction!=='lower';
  if(percent)return Math.max(2,Math.min(100,x.s));
  const max=Math.max(...scores),min=Math.min(...scores);
  if(max===min)return 100;
  const t=board.metric.direction==='lower'?(max-x.s)/(max-min):(x.s-min)/(max-min);
  return Math.round(28+72*t);
}
function hubRank(board,x,i){
  if(board.group.mode==='official'&&x.r.officialRank)return x.r.officialRank;
  if(board.group.mode==='reference')return '·';
  return i+1;
}
function hubScore(x){
  const unit=x.r.unit||'';
  const v=x.r.scoreText||x.s;
  return esc(String(v))+(unit.trim()?'<small>'+esc(unit.trim()==='index'?'':unit.trim())+'</small>':'');
}
/* What kind of ranking a card shows: the board's own order, an independent run ranked by
 * score, a provider's table, or reference values that are not ranked. */
function hubKind(group){
  if(group.sourceType==='paper-aggregate')return ['reference','논문 집계'];
  if(group.mode==='official')return ['official','공식 순위'];
  if(group.mode==='reported')return group.sourceType==='provider-reported'?['reported','발표 표']:['reported','독립 평가'];
  return ['reference','참고 수치'];
}
function hubCard(board){
  const {spec,metric,group,list}=board;
  const [kindClass,kindLabel]=hubKind(group);
  const top=list.slice(0,5);
  return `<article class="bench-card" data-domain="${esc(spec.domain)}">
  <header class="bench-card-head"><h3>${esc(spec.title||metric.name)}</h3><span class="bench-kind ${kindClass}">${kindLabel}</span></header>
  <p class="bench-card-what">${esc(spec.what||metric.description||'')}</p>
  <ol class="bench-card-list">${top.map((x,i)=>`<li><span class="bench-pos">${esc(hubRank(board,x,i))}</span><button type="button" class="bench-card-model" data-model="${esc(x.m.id)}"><b>${esc(x.m.name)}</b><small>${esc(x.r.modelVariant||x.m.provider)}</small></button><span class="bench-card-bar" aria-hidden="true"><i style="--score-width:${hubBar(board,x)}%"></i></span><span class="bench-card-score">${hubScore(x)}</span></li>`).join('')}</ol>
  <footer class="bench-card-foot"><span>${esc(formatDate(group.date))} · ${board.models}개 모델${metric.direction==='lower'?' · 낮을수록 좋음':''}${board.deduped?' · 모델별 최고 설정':''}${board.retiredHidden?' · 지원 종료 '+board.retiredHidden+'개 제외':''}</span><button type="button" class="text-link" data-metric="${esc(metric.key)}" data-cohort="${esc(group.id)}">${group.mode==='official'?'전체 순위':'설정별 점수'}</button></footer>
</article>`;
}
function hubBoards(){
  const seen=new Set();
  return MAIN_BENCHMARKS.map(spec=>{
    const key=spec.metric+'|'+(spec.cohort||'');
    if(seen.has(key))return null;
    seen.add(key);
    return hubBoard(spec);
  }).filter(Boolean);
}
function benchHubView(){
  const boards=hubBoards();
  const active=state.benchDomain||'all';
  const byDomain=new Map(BENCH_DOMAINS.map(d=>[d.id,[]]));
  for(const b of boards)(byDomain.get(b.spec.domain)||byDomain.get('other')).push(b);
  const stats=benchStats();
  const metricsByDomain=new Map(BENCH_DOMAINS.map(d=>[d.id,0]));
  const scored=Object.keys(METRICS).filter(k=>stats.byMetric.has(k));
  for(const k of scored){const d=metricDomain(k);metricsByDomain.set(d,(metricsByDomain.get(d)||0)+1)}
  const leaders=BENCH_DOMAINS.map(d=>{const b=(byDomain.get(d.id)||[])[0];if(!b||!b.list.length)return '';const x=b.list[0];
    return `<li><button type="button" data-bench-domain="${esc(d.id)}"><span class="bench-leader-domain">${icon(d.icon)}${esc(d.name)}</span><span class="bench-leader-board">${esc(b.spec.title||b.metric.name)}</span><b>${esc(x.m.name)}</b><span class="bench-leader-score">${hubScore(x)}</span></button></li>`}).join('');
  const chips=[['all','전체',boards.length],...BENCH_DOMAINS.map(d=>[d.id,d.name,(byDomain.get(d.id)||[]).length])]
    .filter(([id,,n])=>id==='all'||n>0)
    .map(([id,label,n])=>`<button type="button" class="filter${active===id?' active':''}" data-bench-domain="${esc(id)}" aria-pressed="${active===id}">${id==='all'?'':icon(BENCH_DOMAINS.find(d=>d.id===id).icon)}${esc(label)}<span class="number">${n}</span></button>`).join('');
  const sections=BENCH_DOMAINS.filter(d=>(active==='all'||active===d.id)&&(byDomain.get(d.id)||[]).length).map(d=>{
    const list=byDomain.get(d.id);
    const more=metricsByDomain.get(d.id)||0;
    return `<section class="bench-domain" id="bench-domain-${esc(d.id)}" aria-labelledby="bench-domain-title-${esc(d.id)}">
  <div class="bench-domain-head"><div><h2 id="bench-domain-title-${esc(d.id)}">${icon(d.icon)}${esc(d.name)}</h2><p>${esc(d.desc)}</p></div><button type="button" class="text-link" data-bench-all="${esc(d.id)}">이 분야 평가 ${more}개 모두</button></div>
  <div class="bench-grid">${list.map(hubCard).join('')}</div>
</section>`}).join('');
  const rowsTotal=BENCHMARK_ROWS.length;
  return `<header class="history-title"><h1>벤치마크</h1><span class="count">주요 평가 ${boards.length}개 · 전체 ${scored.length}개 평가 · ${rowsTotal.toLocaleString('ko-KR')}개 점수</span></header>${benchmarkTabs()}
<section class="bench-leaders" aria-labelledby="bench-leaders-title"><h2 id="bench-leaders-title">분야별 1위 한눈에</h2><ul>${leaders}</ul></section>
<nav class="filter-row bench-domain-nav" aria-label="벤치마크 분야">${chips}</nav>
${sections||'<div class="empty">이 분야에 등록된 주요 평가가 없습니다.</div>'}
<p class="bench-note bench-hub-note">카드마다 한 출처·버전·하니스 안의 순위만 보여줍니다. 한 모델이 여러 설정으로 올라 있으면 카드에는 가장 좋은 설정 하나만 보이고, 출처가 지원 종료로 표시한 설정은 카드에서 뺍니다. ‘전체 순위’에는 모두 나옵니다. 공식 순위 카드의 숫자는 출처의 원래 순위라 중간 번호가 비어 보일 수 있습니다. 서로 다른 카드의 점수는 직접 비교하지 않습니다.</p>`;
}
/* Grouped <option> list for the detailed view's metric picker. */
function benchMetricOptions(options,current,stats){
  stats=stats||benchStats();
  const groups=new Map(BENCH_DOMAINS.map(d=>[d.id,[]]));
  for(const k of options)(groups.get(metricDomain(k))||groups.get('other')).push(k);
  const label=k=>{const n=stats.count(k);return esc(METRICS[k].name)+' · '+n+'개 모델'+(n?'':' · 수치 미등록')};
  const main=new Set(MAIN_BENCHMARKS.map(b=>b.metric));
  return BENCH_DOMAINS.filter(d=>groups.get(d.id).length).map(d=>{
    const keys=groups.get(d.id).sort((a,b)=>Number(main.has(b))-Number(main.has(a))||stats.count(b)-stats.count(a)||METRICS[a].name.localeCompare(METRICS[b].name));
    return `<optgroup label="${esc(d.name)}">${keys.map(k=>`<option value="${esc(k)}" ${k===current?'selected':''}>${main.has(k)?'★ ':''}${label(k)}</option>`).join('')}</optgroup>`;
  }).join('');
}
