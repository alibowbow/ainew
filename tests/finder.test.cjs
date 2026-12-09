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
  assert.equal(run('finderDecisions().length'),31);
  assert.equal(run('BENCHMARK_ROWS.filter(r=>r.benchmark==="aaDecisionV21").length'),15);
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
  assert.equal(run('finderDecisions()[0].id'),'subq-snap-1-3');
  assert.equal(run('finderDecisions({sort:"latency"})[0].id'),'jev-1-13');
  assert.equal(run('finderEstimate(.042,1000,10000)'),'$0.42');
  assert(run('finderDecisionView().includes("OpenRouter 카탈로그")'));
  assert.match(run('finderDecisionRow(modelById("subq-snap-1-3"),1000,10000)'), /<span >—<\/span>/);
});
test('task routes render without fabricating comparable scores',()=>{
  for(const id of ['decision','writing','coding','reasoning','vision','media']){
    run('location.hash="#/finder?task='+id+'"');
    assert.equal(run('finderHash().id'),id);
    assert(run('modelFinderView().includes("작업에 맞는 AI 모델")'));
    if(id!=='decision')assert(run('finderEvidence(finderHash()).rows.length>0'));
  }
  assert(run('finderEvidence(FINDER_TASKS.find(t=>t.id==="vision")).rows.every(x=>!x.r)'));
  assert(run('overview().includes("작업에 맞는 모델 찾기")'));
  assert(run('benchmarkView().includes("Decision Index v2.1")'));
});
