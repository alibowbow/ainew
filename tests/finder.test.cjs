const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root,'index.html'),'utf8');
const cx = vm.createContext({window:{}, location:{hash:'#/finder'}, URLSearchParams});
for (const [, attrs, content] of source.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)){
  const file=attrs.match(/src="([^"]+)"/)?.[1]?.split('?')[0];
  vm.runInContext((file?fs.readFileSync(path.join(root,file),'utf8'):content)
    .replace('shell();state.route=routeNow();bind();render();',''), cx);
}
const run=code=>vm.runInContext(code,cx);
test('decision registry: versions, reported data, API vs benchmark provenance',()=>{
  assert.equal(run('DECISION_RAW.length'),31);
  assert.equal(run('finderDecisions().length'),35); // 2026-12-22: Gemini Decision 2, Nemotron 3.5 Decision 8B, Clef 2, Koa Decisions
  assert.equal(run('modelById("gemini-decision-2").decision.score'),79);
  assert.equal(run('modelById("clef-2").decision.endpoint'),'cloudflare/clef-2');
  assert.equal(run('BENCHMARK_ROWS.filter(r=>r.benchmark==="aaDecisionV21").length'),55); // 2026-12-18: +39 rows from the full AA Decision Index board
  assert.equal(run('modelById("gpt-6-luna-decisions").decision.endpoint'),'openai/gpt-6-luna-decisions');
  assert.equal(run('modelById("d1-3-ultra").decision.score'),76);
  assert.equal(run('modelById("microsoft-decision-1-1").decision.latency'),123);
  assert.equal(run('modelById("clef-flash").decision.score'),null);
  assert.equal(run('modelById("d1-3-ultra").releaseDate'),null);
  assert(run('modelById("kanana-2-v-decide-3b-2611").category==="decision"'));
  const before=run('JSON.stringify([MODELS,BENCHMARK_ROWS])');
  run('applyDecisionCatalog(MODELS,METRICS,BENCHMARK_ROWS)');
  assert.equal(run('JSON.stringify([MODELS,BENCHMARK_ROWS])'),before);
});
test('decision filter, sort, missing values and cost',()=>{
  assert(run('finderDecisions({input:"audio"}).every(m=>m.decision.inputs.includes("audio"))'));
  assert(run('finderDecisions({access:"free",sort:"price"}).every(m=>m.decision.free)'));
  assert(run('finderDecisions({access:"open"}).some(m=>m.id==="clef-flash")'));
  assert.equal(run('finderDecisions()[0].id'),'koa-decisions-preview');
  assert.match(run('finderDecisionRow(modelById("koa-decisions-preview"),1000,10000)'), /Agentforce Labs/);
  assert.equal(run('finderDecisions({sort:"latency"})[0].id'),'jev-1-13');
  assert.equal(run('finderEstimate(.042,1000,10000)'),'$0.42');
  assert(run('finderDecisionView().includes("OpenRouter 카탈로그")'));
  assert.match(run('finderDecisionRow(modelById("subq-snap-1-3"),1000,10000)'), /<span >—<\/span>/);
});
test('Skydive is discoverable as a ChatGPT configuration and keeps separate click measurements',()=>{
  const result=run(`(()=>{
    const saved={...state},hash=location.hash;
    try {
      const id='chatgpt-skydive',m=modelById(id);
      const queries=['Skydive','스카이다이브'].map(q=>{
        Object.assign(state,{route:'catalog',catalogCategory:'image',catalogRegion:'Korea',catalogAccess:'open',catalogPage:4});
        location.hash='#/catalog?q='+encodeURIComponent(q);
        readCatalogLink();
        state.historyQuery=q;
        return catalogPageHasModel()&&historyList().some(e=>e.source===m.source)&&['reasoning','vision'].every(key=>{
          const task=FINDER_TASKS.find(t=>t.id===key);
          return finderEvidence(task,{...finderGeneralSettings(task),query:q}).rows.some(x=>x.m.id===id&&!x.r);
        });
        function catalogPageHasModel(){return state.catalogPage===1&&catalogList().some(x=>x.id===id)}
      });
      state.route='opensource';
      const hidden=!catalogList().some(x=>x.id===id);
      Object.assign(state,{metric:'skydiveClickSpeed',benchmarkViewMode:'registered',benchmarkCohort:'',benchmarkPage:1});
      const page=benchmarkView();
      return {queries,hidden,base:modelById(m.baseModelId).name,rows:BENCHMARK_ROWS.filter(r=>r.modelId===id),
        view:page.includes('17×')&&page.includes('26×')&&page.includes('순위 제외')};
    }finally{Object.assign(state,saved);location.hash=hash}
  })()`);
  assert(result.queries.every(Boolean)&&result.hidden&&result.view);
  assert.equal(result.base,'GPT-6.1 Terra');
  assert.equal(result.rows.length,2);
  assert(result.rows.every(r=>r.benchmark==='skydiveClickSpeed'&&r.rankMode==='reference'&&r.evaluationDate===null));
  assert(run('modelById("chatgpt-skydive").apiDate===null&&modelById("chatgpt-skydive").recordType==="configuration"'));
});
test('task routes render without fabricating comparable scores',()=>{
  for(const id of ['decision','writing','coding','reasoning','vision','media']){
    run('location.hash="#/finder?task='+id+'"');
    assert.equal(run('finderHash().id'),id);
    assert(run('modelFinderView().includes("작업에 맞는 AI 모델")'));
    if(id!=='decision')assert(run('finderEvidence(finderHash()).rows.length>0'));
  }
  assert(run('finderEvidence(FINDER_TASKS.find(t=>t.id==="vision")).rows.some(x=>x.r?.cohort==="aa-mmmupro-20261228")'));
  assert(run('overview().includes("작업에 맞는 모델 찾기")'));
  assert(run('benchmarkView().includes("Decision Index v2.1")'));
});

test('finder lists use cases only, links to the catalog, and exposes unbenchmarked models on every general task',()=>{
  run('location.hash="#/finder"');
  // Browsing every model is the catalog's job: no "all" task, the first use case opens.
  assert.equal(run('FINDER_TASKS.some(t=>t.id==="all")'),false);
  assert.equal(run('finderHash().id'),'writing');
  assert(run('modelFinderView().includes("카탈로그에서 LLM 전체 보기")'));
  assert.equal(run('modelFinderView().match(/data-finder-general-more/g).length'),1);
  for(const id of ['writing','coding','reasoning','vision','media']){
    const task='FINDER_TASKS.find(t=>t.id==="'+id+'")';
    assert(run('finderEvidence('+task+').rows.length>=50'),id);
    assert(run('finderEvidence('+task+').rows.some(x=>!x.r)'),id);
  }
  assert(run('finderEvidence(FINDER_TASKS.find(t=>t.id==="vision")).rows.some(x=>x.m.id==="gemini-4-neon")'));
  assert(run('finderEvidence(FINDER_TASKS.find(t=>t.id==="coding")).rows.some(x=>x.m.id==="gpt-6-2-sol")'));
  assert(run('finderEvidence(FINDER_TASKS.find(t=>t.id==="writing")).rows.every(x=>x.m.id!=="embeddinggemma-2")'));
  assert(run('finderEvidence(FINDER_TASKS.find(t=>t.id==="vision")).rows.every(x=>x.m.category!=="image")'));
});
test('reasoning opens newest first, including models outside the selected cohort',()=>{
  run('location.hash="#/finder?task=reasoning"');
  const d=run('finderEvidence(finderHash())');
  const html=run('modelFinderView()');
  assert.match(html, /value="latest" selected>최근 공개 순/);
  assert.equal(d.total,run('finderTaskCount(finderHash())'));
  assert.equal(new Set(d.rows.map(x=>x.m.id)).size,d.total);
  assert(d.rows.every(({m},i)=>!i||(d.rows[i-1].m.date||'')>=(m.date||'')));
  for(const id of ['mistral-5-flash-preview','deepseek-v4-1-flash-1214','gpt-6-3-astra','qwen4-35b-a3b']){
    assert(d.rows.some(x=>x.m.id===id),id);
  }
  assert(d.rows.every(({r})=>!r||(r.benchmark===d.metric&&r.cohort===d.cohort)));
  const ranked=run('finderEvidence(finderHash(),{...finderGeneralSettings(finderHash()),sort:"evidence"}).rows');
  assert(ranked[0].r);
  assert(ranked.every(({r},i)=>!i||!r||ranked[i-1].r?.score>=r.score));
  const open=run('finderEvidence(finderHash(),{...finderGeneralSettings(finderHash()),access:"open"}).rows');
  assert(open.length>0);
  assert.deepEqual(Array.from(open,x=>x.m.id),Array.from(run('finderEvidence(finderHash()).rows.filter(x=>isOpenModel(x.m))'),x=>x.m.id));
});
test('reasoning separates the AA partition, full test and GPQA and follows the active filters',()=>{
  run('location.hash="#/finder?task=reasoning"');
  const html=run('modelFinderView()');
  const highlights=html.split('aria-label="선택한 평가의 상위 모델"')[1].split('</div>')[0];
  for(const name of ['GPT-6.3 Astra','Claude Fable 5.2','Gemini 4 Neon'])assert(highlights.includes(name));
  assert(!highlights.includes('지원 종료'));
  const pane=metric=>run(`finderEvidence(finderHash(),{...finderGeneralSettings(finderHash()),reasoningMetric:"${metric}",sort:"evidence"})`);
  const reasoning=pane('hleDiamondReasoning'),full=pane('hleDiamond'),science=pane('gpqa');
  for(const d of [reasoning,full,science]){
    assert(d.rows.every(x=>!x.r||(x.r.cohort===d.cohort&&x.r.benchmark===d.metric&&!x.r.modelVariant.includes('지원 종료'))));
    assert.equal(d.total,reasoning.total);
  }
  assert.equal(reasoning.metric,run('finderEvidence(finderHash()).metric'));
  assert.equal(reasoning.metric,run('hubBoards().find(b=>b.spec.domain==="reasoning").metric.key'));
  assert(!science.rows.find(x=>x.m.id==='gpt-6-astra').r);
  const filtered=run('finderReasoningHighlights(finderEvidence(finderHash(),{...finderGeneralSettings(finderHash()),query:"gemini"}))');
  assert(filtered.includes('Gemini 4 Neon')&&!filtered.includes('Claude Fable'));
});
test('AA reasoning snapshot preserves settings, source and verification date across replays',()=>{
  const snapshot=()=>run('BENCHMARK_ROWS.filter(r=>r.cohort==="aa-hlediamond-reasoning-20261219")');
  const before=snapshot();
  run('applyAaReasoning20261219(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
  assert.deepEqual(snapshot(),before);
  assert.equal(before.length,32);
  assert(before.every(r=>r.tools==='도구 없음'&&r.evaluationDate===null&&r.checkedAt==='2026-12-19'&&r.source==='https://artificialanalysis.ai/evaluations/hle-diamond'));
  for(const [id,variant,score] of [['gpt-6-3-astra','Persistent',88],['gpt-6-3-astra','Max',86.6],['claude-fable-5-2','Max, Default Fallback',85.6],['gemini-4-neon','Xhigh',82.2]]){
    assert.equal(before.find(x=>x.modelId===id&&x.modelVariant===variant).score,score);
  }
  const page=run('state.metric="hleDiamondReasoning";state.benchmarkCohort="";state.benchmarkPage=1;registeredBenchmarkView()');
  assert(page.includes('aa-hlediamond-reasoning-20261219')&&page.includes('88.0%')&&page.includes('82.2%'));
  assert(page.includes('GPQA Diamond')&&!page.includes('96.26%'));
});
test('a new reasoning preview with no benchmark is immediately visible on page one',()=>{
  const html=run(`(()=>{
    const model={...modelById('gpt-6-3-astra'),id:'test-new-preview',category:'reasoning',
      name:'Test preview',date:'2099-01-01',previewDate:'2099-01-01',releaseDate:null};
    MODELS.push(model);
    try{return finderGeneralView(FINDER_TASKS.find(t=>t.id==='reasoning'))}
    finally{MODELS.pop()}
  })()`);
  const first=html.split('<tbody>')[1].split('</tr>')[0];
  assert.match(first,/data-model="test-new-preview"/);
  assert.match(first,/2099.01.01<\/time> · 프리뷰/);
  assert.match(first,/data-label="평가">—<\/td>/);
});
test('general finder: uncapped media types, search, provider and access filters remain independent',()=>{
  const media='FINDER_TASKS.find(t=>t.id==="media")';
  assert.equal(run('finderEvidence('+media+',{...finderGeneralSettings('+media+'),media:"music"}).rows.length'),run('cCount("music")'));
  for(const cat of ['music','image','video','voice','3d','world']){
    const expr='finderEvidence('+media+',{...finderGeneralSettings('+media+'),media:"'+cat+'"})';
    assert(run(expr+'.rows.length>=10'),cat);
    assert(run(expr+'.rows.every(x=>x.m.category==="'+cat+'")'),cat);
  }
  const all='FINDER_TASKS[0]';
  const filter=(extra)=>'finderEvidence('+all+',{...finderGeneralSettings('+all+'),'+extra+'}).rows';
  assert.equal(run(filter('query:"GPT6.2 sol"')+'[0].m.id'),'gpt-6-2-sol');
  assert(run(filter('provider:"OpenAI",access:"priced"')+'.every(x=>x.m.provider==="OpenAI"&&x.m.apiPricing?.status==="verified")'));
  assert(run(filter('access:"open"')+'.some(x=>isOpenModel(x.m))'));
  assert.equal(run(filter('query:"__never matches 97zz__"')+'.length'),0);
  assert.equal(run('finderTokenPrice({apiPricing:{status:"verified",currency:"USD",unit:"1MP 이미지",rates:[{label:"입력",amount:.01}]}})'),Infinity);
  assert.equal(run('finderTokenPrice({apiPricing:{status:"verified",currency:"USD",unit:"100만 토큰",rates:[{label:"입력",amount:.01}]}})'),.01);
});

test('2026-12-28 main cards, registered view and finder follow the same snapshots',()=>{
  const boards=run('hubBoards()');
  for(const [task,metric,id,expected,checked] of [
    ['writing','arena','gemini-helium',1496,'2026-12-30'],
    ['coding','terminal41','gemini-helium',60.6,'2026-12-28'],
    ['reasoning','hleDiamondReasoning','gemini-helium',76.8,'2026-12-28'],
    ['reasoning','hleDiamond','gemini-helium',64.7,'2026-12-28']
  ]){
    const card=boards.find(b=>b.spec.metric===metric);
    const pane=run(`finderEvidence(FINDER_TASKS.find(t=>t.id==='${task}'),{query:'',provider:'all',access:'all',sort:'latest',reasoningMetric:'${metric}'})`);
    assert.equal(pane.cohort,card.group.id);
    const match=pane.rows.find(x=>x.m.id===id).r;
    assert.equal(match.checkedAt,checked);
    assert.equal(Number(match.scoreText),expected);
    const html=run(`state.metric='${metric}';state.benchmarkCohort='';registeredBenchmarkView()`);
    assert(html.includes('value="'+pane.cohort+'" selected'));
  }
  assert.equal(boards[0].group.id,'aa-v511-20270101');
  assert.equal(run('AA_CURRENT.models[6][0]'),'gemini-helium');
  assert.equal(run('modelById("chatgpt-skydive").recordType'),'configuration');
  assert.equal(run('BENCHMARK_ROWS.filter(r=>r.modelId==="chatgpt-skydive"&&r.benchmark.startsWith("hle")).length'),0);
});
test('weekly records preserve license, dates, board boundaries and row identity',()=>{
  const result=run(`(()=>{
    const rows=BENCHMARK_ROWS.filter(r=>r.checkedAt==='2026-12-21');
    const china=MODELS.filter(m=>m.region==='China'&&m.date>='2026-12-14'&&isOpenModel(m));
    return {rows,china};
  })()`);
  assert.equal(result.rows.length,545);
  assert(result.rows.every(r=>r.evaluationDate===null&&r.benchmarkVersion&&r.harness&&r.reasoningBudget&&r.tools));
  assert(result.rows.every(r=>r.officialRank===null||r.benchmark.startsWith('arena')||r.benchmark==='terminal41'));
  assert(result.china.every(m=>m.regionTags.includes('China open weights')));
  assert(run('modelById("konan-embedding-21").regionTags.includes("Korea")'));
  assert.equal(run('modelById("youtu-vl-2-32b-a4b-base").releaseDate'),null);
  assert.equal(run('modelById("embeddinggemma-biomed").accessType'),'open-weights');
  assert.equal(run('modelById("wemm-decision-27b-1220").accessType'),'open-source-license');
  assert.equal(result.rows.find(r=>r.benchmark==='terminal41'&&r.modelId==='gemini-helium').harness,'Antigravity CLI');
  assert.equal(result.rows.find(r=>r.benchmark==='mmmuPro'&&r.modelId==='muse-glimmer-1-5').score,80.29);
  assert.equal(result.rows.find(r=>r.benchmark==='arenaTextKorean'&&r.modelId==='solar-pro-4').officialRank,118);
});

test('December 22 releases are searchable, correctly priced and replay-safe',()=>{
  const ids=['gpt-ada','claude-opus-5-6','claude-sonnet-5-6'];
  const [ada,opus,sonnet]=ids.map(id=>run('modelById("'+id+'")'));
  assert.equal(ada.previewDate,'2026-12-21');
  assert.equal(ada.releaseDate,null);
  assert.equal(ada.apiDate,null);
  assert.equal(ada.accessType,'research-only');
  assert.equal(ada.apiPricing.status,'no-public-rate');
  for(const [m,price] of [[opus,4],[sonnet,2]]){
    assert.equal(m.apiModelId,m.id);
    assert.equal(m.releaseDate,'2026-12-21');
    assert.equal(m.apiDate,m.releaseDate);
    assert.equal(m.previewDate,null);
    assert.equal(m.apiPricing.source,'https://platform.claude.com/docs/en/models/'+m.id.slice(7)+'/overview');
    assert.deepEqual(Array.from(m.apiPricing.rates,r=>r.amount),[price,price*5,price/20,price*1.25,price*2]);
    assert.equal(run('finderTokenPrice(modelById("'+m.id+'"))'),price);
  }
  for(const [i,q] of ['gpt ada','오퍼스 5.6','claude-sonnet-5-6'].entries()){
    const found=run(`(()=>{ const saved={...state}; try{
      Object.assign(state,{catalogQuery:'${q}',route:'catalog',catalogRegion:'all',catalogCategory:'all',catalogAccess:'all'});
      const ids=catalogList().map(m=>m.id);
      state.route='opensource';
      return [ids,catalogList().length];
    }finally{Object.assign(state,saved)}})()`);
    assert.deepEqual(Array.from(found[0]),[ids[i]]);
    assert.equal(found[1],0);
  }
  const snapshot='JSON.stringify([MODELS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS,CURRENT_BENCHMARKS_ACTIVE,AA_CURRENT])';
  const before=run(snapshot);
  run('applyWeekly20261222(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
  run('applyProfiles20261222(MODELS)'); // same order as index.html: profiles are written last
  run('applyWeekly20261223(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
  run('applyWeekly20261228(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
  run('applyWeekly20261230(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
  run('applyWeekly20261231(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
  run('applyWeekly20270101(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
  run('applyWeekly20270102(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
  assert.equal(run(snapshot)===before,true);
});
test('December 22 provider runs never fill blank independent scores',()=>{
  const score=(task,pick,id)=>run(`finderEvidence(FINDER_TASKS.find(t=>t.id==='${task}'),{
    ...finderGeneralSettings(FINDER_TASKS.find(t=>t.id==='${task}')), ${task}Metric:'${pick}'
  }).rows.find(x=>x.m.id==='${id}').r?.score`);
  const o='claude-opus-5-6',s='claude-sonnet-5-6',a='gpt-ada';
  assert.equal(score('reasoning','hleDiamondReasoning',o),82.2);
  assert.equal(score('reasoning','hleDiamondReasoning',s),71.6);
  assert.equal(score('reasoning','hleDiamond',o),75.9);
  assert.equal(score('reasoning','anthropic-56-hleDiamond-20261221',o),78.5);
  assert.equal(score('reasoning','anthropic-56-hleDiamondTools-20261221',s),84.3);
  assert.equal(score('reasoning','gdpx',a),33.6);
  assert.equal(score('reasoning','openai-ada-gpqa-20261221',a),96.97);
  assert.equal(score('coding','terminal41',o),70.3);
  assert.equal(score('coding','anthropic-56-terminal41-20261221',o),73);
  assert.equal(score('coding','anthropic-56-frontierCode20-20261221',s),52.1);
  assert.equal(run('indexPosition(59)'),4);
  assert.equal(run('AA_CURRENT.models.find(x=>x[0]==="claude-sonnet-5-6")[3]'),59);
  assert.equal(run('BENCHMARK_ROWS.find(r=>r.modelId==="gpt-ada"&&r.benchmark==="gdpxChip").score'),37.1);
  assert(run('BENCHMARK_ROWS.filter(r=>r.checkedAt==="2026-12-22").every(r=>r.evaluationDate===null&&r.harness&&r.tools&&r.reasoningBudget&&r.benchmarkVersion)'));
});

test('December 28 open weights, current boards and separate evaluation settings',()=>{
  const rows=run('BENCHMARK_ROWS.filter(r=>r.checkedAt==="2026-12-28")');
  assert.equal(rows.length,596);
  assert.equal(new Set(rows.map(r=>[r.modelId,r.modelVariant,r.benchmark,r.cohort].join('|'))).size,rows.length);
  assert(rows.every(r=>r.evaluationDate===null&&r.benchmarkVersion&&r.tools&&r.harness&&r.reasoningBudget&&r.source.startsWith('https://')));
  const glm=run('modelById("glm-5-4")');
  assert.deepEqual([glm.releaseDate,glm.apiDate,glm.weightsDate],['2026-11-23','2026-12-02','2026-12-23']);
  for(const id of ['glm-5-4','ling-3-3-flash','hy4-1-flash']){
    const m=run('modelById("'+id+'")');
    assert(m.regionTags.includes('China open weights'));
    assert.equal(m.accessType,id==='ling-3-3-flash'?'open-source-license':'open-weights');
  }
  assert.equal(run('modelById("ling-3-3-flash").releaseDate'),null);
  assert(run('modelById("solar-pro-4").regionTags.includes("Korea")'));
  assert.equal(rows.filter(r=>r.modelId==='solar-pro-4'&&r.benchmark.startsWith('arena')).length,3);
  assert.equal(run('BENCH_ENTRIES.some(m=>m.id==="e-gemma-3-270m")'),false);
  assert.equal(run('AA_CURRENT.version'),'v5.1.1');
  for(const [task,cohort,id,value] of [
    ['reasoning','fermion-gpqa-20261228','neutrino-2',78.79],
    ['coding','aa-terminal41-20261228','claude-opus-5-6',73.74],
    ['coding','aa-deeprsi11-20261228','claude-opus-5-6',1987]
  ]){
    const pane=run(`finderEvidence(FINDER_TASKS.find(t=>t.id==='${task}'),{query:'',provider:'all',access:'all',sort:'latest',${task}Metric:'${cohort}'})`);
    assert.equal(pane.rows.find(x=>x.m.id===id).r.score,value);
    assert(pane.rows.every(x=>!x.r||x.r.cohort===cohort));
  }
});
