const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'atlas.css'), 'utf8');
const context = vm.createContext({window:{}, location:{hash:'#/catalog'}, console});
const scripts = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)];
for (const [, attributes, content] of scripts) {
  const src = attributes.match(/src="([^"]+)"/);
  let code = src ? fs.readFileSync(path.join(root, src[1].split('?')[0]), 'utf8') : content;
  new vm.Script(code); // Check the entire script, including initialization.
  code = code.replace('shell();state.route=routeNow();bind();render();', '');
  vm.runInContext(code, context);
}
// 2026-12-17: weekly review, dated leaderboard packs and the rebuilt AA overview list.
// 2026-12-18: weekly review, AA boards that changed since 12-17 and the full Decision Index.
const CURRENT_PACKS=['applyWeekly20261217','applyAaEvals20261217','applyAaMedia20261217','applyLeaderboards20261217','applyRoboticsBench20261217','applyAaCurrent20261217',
  'applyWeekly20261218','applyAaUpdate20261218','applyCurrent20261218','applyAaReasoning20261219','applyWeekly20261219','applyWeekly20261221','applyWeekly20261222','applySourceReview20261218','applyPricing20261220','applyPricing20261222','applyPriceCorrections20261222','applyTaxonomy20261220','applyBenchRefresh20261222','applyCatalog20261221','applyProfiles20261222','applyWeekly20261223','applyVoice20261225','applyWeekly20261228','applyWeekly20261230','applyWeekly20261231','applyWeekly20270101','applyWeekly20270102','applyMenus20261222']
  .map(name=>name+'(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
// Dated packs hold ~10k rows. Historical replays below scan BENCHMARK_ROWS linearly, so the
// 2026-12-17/18 rows are lifted out before a replay and written back by CURRENT_PACKS afterwards.
const liftCurrentRows=()=>vm.runInContext('(()=>{const keep=BENCHMARK_ROWS.filter(r=>!(r.checkedAt>="2026-12-17"));BENCHMARK_ROWS.length=0;for(const r of keep)BENCHMARK_ROWS.push(r)})()',context);
const get = code => {
  if(code.startsWith('apply'))liftCurrentRows();
  // Older packs expect boards that the 2026-12-22 cleanup removed; CURRENT_PACKS removes them again.
  if(code.startsWith('apply'))vm.runInContext('Object.assign(METRICS,BENCH_RETIRED_METRICS)',context);
  const value=vm.runInContext(code, context);
  // Older weekly migrations are deliberately replayed below to prove that the
  // registry is order-safe. Reapply the current migration after the previous
  // weekly tip so a historical audit cannot overwrite newer verification data.
  if(code==='applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)'){
    vm.runInContext('applyWeekly20261019(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyWeekly20261023(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyWeekly20261026(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyWeekly20261031(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyWeekly20261102(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyWeekly20261109(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyHydrogen20261113()',context);
    vm.runInContext('applyWeekly20261116(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
  }
  if (code==='applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)' ||
      code==='applyWeekly20261031(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)') {
    vm.runInContext('applyModelReview20261118(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyNeon20261119(MODELS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyBenchmarkRefresh20261119(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
  }
  const currentCalls=new Set([
    'applyWeekly20261207(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',
    'applyWeekly20261214(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',
    'applyWeekly20261215(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',
    'applyAaCurrent20261215(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',
    ...CURRENT_PACKS
  ]);
  if (code.startsWith('apply') && !currentCalls.has(code)) {
    vm.runInContext('applyWeekly20261019(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyWeekly20261023(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyWeekly20261026(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyWeekly20261031(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyWeekly20261102(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyWeekly20261109(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyHydrogen20261113()',context);
    vm.runInContext('applyWeekly20261116(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyModelReview20261118(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyNeon20261119(MODELS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyBenchmarkRefresh20261119(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyWeekly20261123(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyWeekly20261130(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
  }
  if (code.startsWith('apply')) {
    vm.runInContext('applyWeekly20261204(MODELS,METRICS,BENCHMARK_ROWS)',context);
    vm.runInContext('applyWeekly20261207(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyDecisionCatalog(MODELS,METRICS,BENCHMARK_ROWS)',context);
    vm.runInContext('applyWeekly20261214(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyWeekly20261215(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    vm.runInContext('applyAaCurrent20261215(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)',context);
    for(const call of CURRENT_PACKS)vm.runInContext(call,context);
  }
  return value;
};
const models = get('MODELS'), allRows = get('BENCHMARK_ROWS'), metrics = get('METRICS');
// Historical assertions below count rows registered before 2026-12-17. The dated packs add
// ~10k leaderboard rows to the same models; they are checked separately at the end.
const legacyRows=()=>allRows.filter(r=>!(r.checkedAt>='2026-12-17'));
const rows=new Proxy(allRows,{get(target,prop){const list=legacyRows();const value=list[prop];return typeof value==='function'?value.bind(list):value}});
assert.equal(new Set(models.map(m=>m.id)).size, models.length, 'duplicate model IDs');
const keys=allRows.map(r=>[r.modelId,r.benchmark,r.cohort,r.modelVariant||''].join('|'));
assert.equal(new Set(keys).size,keys.length,'duplicate score records');
const knownIds=new Set([...models,...get('BENCH_ENTRIES')].map(m=>m.id));
for(const entry of get('BENCH_ENTRIES'))assert(!models.some(m=>m.id===entry.id),'leaderboard entry shadows a catalog model '+entry.id);
for(const row of allRows){
  assert(knownIds.has(row.modelId), 'unknown model '+row.modelId);
  assert(metrics[row.benchmark], 'unknown metric '+row.benchmark);
  assert(Number.isFinite(row.score), 'invalid score');
  assert(row.cohort && row.source && row.benchmarkVersion && row.harness && row.reasoningBudget && row.tools);
}
const before = JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
const beforeCurrentRows = JSON.stringify(allRows.filter(r=>r.checkedAt>='2026-12-17'));
get('applyWeekly20260907(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20260914(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20260921(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20260923(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20260928(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applySonnet20260929(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyLaunches20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyAaIndex20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(new Set(models.map(model=>model.id)).size,models.length,'historical replay duplicates models');
assert.equal(new Set(rows.map(row=>[row.modelId,row.benchmark,row.cohort,row.modelVariant||''].join('|'))).size,rows.length,'historical replay duplicates scores');
get('applyWeekly20260921(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20260923(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20260928(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applySonnet20260929(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyLaunches20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyAaIndex20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(new Set(models.map(model=>model.id)).size,models.length,'standalone replay duplicates models');
get('applyImageDesign20260927(MODELS,METRICS,BENCHMARK_ROWS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(new Set(rows.map(row=>[row.modelId,row.benchmark,row.cohort,row.modelVariant||''].join('|'))).size,rows.length,'image-design replay duplicates scores');
assert.equal(JSON.stringify(allRows.filter(r=>r.checkedAt>='2026-12-17')),beforeCurrentRows,'historical replays change the 2026-12-17/18 packs');
get('state.route="opensource"');
const openCount=get('catalogList().length');
assert(get('catalogList().every(isOpenModel)'));
get('state.route="catalog"');
assert.equal(get('catalogList().length'),models.length,'open filter leaks across routes');

// A category badge predicts the filtered total before the user changes categories.
function verifyCatalogCounts(route, region, access, query) {
  get(`Object.assign(state, ${JSON.stringify({route,catalogRegion:region,catalogAccess:access,catalogQuery:query,catalogCategory:'all',catalogPage:1})})`);
  // The toolbar shows all + groups; a group's types appear once that group is chosen.
  const read = () => [...get('catalogView()').matchAll(/data-catalog-category="([^"]+)"[^>]*>[^<]*<span class="number">(\d+)<\/span>/g)];
  const top = read();
  assert.equal(top.length, 1 + get('CATEGORY_GROUPS.length'));
  const badges = [...top];
  for (const [, key] of top.filter(([, key]) => key.startsWith('group:'))) {
    get(`state.catalogCategory=${JSON.stringify(key)}`);
    badges.push(...read().filter(([, k]) => !k.startsWith('group:') && k !== 'all'));
  }
  assert.equal(badges.length, Object.keys(get('CATEGORY_LABELS')).length + 1 + get('CATEGORY_GROUPS.length'));
  for (const [, category, badge] of badges) {
    get(`state.catalogCategory=${JSON.stringify(category)}`);
    const rendered = get('catalogView()');
    assert(rendered.includes(`<div class="banner-count"><b>${badge}</b>결과`), `${route} / ${region} / ${category}: category badge differs from results`);
    assert.equal([...rendered.matchAll(/class="model-card"/g)].length, Math.min(Number(badge), 24));
  }
}

verifyCatalogCounts('catalog', 'all', 'all', '');
verifyCatalogCounts('opensource', 'all', 'all', '');
verifyCatalogCounts('catalog', 'US', 'api-only', 'transcribe');
get('state.route="opensource";state.catalogCategory="music";state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery=""');
const openMusicCount = models.filter(m => m.category === 'music' && get(`isOpenModel(modelById(${JSON.stringify(m.id)}))`)).length;
const musicCount = models.filter(m => m.category === 'music').length;
assert(openMusicCount < musicCount);
assert(get('catalogView()').includes(`data-category="music">전체 음악 ${musicCount}개 보기`));
get('state.route="catalog";state.catalogCategory="music"');
assert.equal(get('catalogList().length'), musicCount);
get('state.catalogCategory="all"');

get('state.catalogRegion="Korea"');
assert.equal(get('catalogList().length'),13); // 2026-12-25: + Dia 1.6B, Supertonic 3; 2026-12-18: + Konan-Embedding-21
get('state.catalogRegion="China";state.catalogAccess="open"');
assert(get('catalogList().every(m=>m.region==="China"&&isOpenModel(m))'));
get('state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery="Muse Spark 1.3"');
assert.equal(get('catalogList()[0].id'),'muse-spark-1-3');
get('state.catalogQuery=""');
assert.equal(get('modelById("solar-pro-4").releaseDate'),null);
assert.equal(get('modelById("worldlabs-atlas").apiDate'),null);
assert.equal(get('isOpenModel(modelById("muse-spark-1-3"))'),false);
assert.equal(get('modelById("gemma-4-31b").releaseDate'),'2026-04-02');
assert.equal(get('modelById("gpt-6-3-astra").apiDate'),'2026-12-11');
assert.equal(get('modelById("kanana-2-o-1-3b").region'),'Korea');
assert.equal(get('modelById("hy4-flash").accessType'),'custom-license');
assert(get('modelById("ace-music-v1-flash").regionTags.includes("China open weights")'));
assert.equal(get('modelById("qwen-svg").releaseDate'),null);
assert.equal(rows.find(r=>r.modelId==='gpt-6-3-astra'&&r.cohort==='terminal41-official-20261212').score,71.72);
assert.equal(rows.find(r=>r.modelId==='gpt-6-3-astra'&&r.cohort==='openai-gpt63-launch-20261211'&&r.benchmark==='terminal41').score,67.3);
assert.equal(get('formatDate("")'),'날짜 미확인');
assert.equal(get('CATEGORY_LABELS["3d"]'),'3D 모델링');
get('state.route="catalog";state.catalogCategory="3d";state.catalogQuery="";state.catalogRegion="all";state.catalogAccess="all"');
assert(get('catalogList().length>=14'));
assert(get('catalogList().every(m=>m.category==="3d")'));
assert.equal(get('modelById("meshy-7").date'),'2026-08-10');
assert.equal(get('modelById("meshy-7").current'),false);
assert.equal(get('modelById("meshy-7-1").releaseDate'),'2026-09-10');
assert.equal(get('modelById("tripo-3-1").apiDate'),'2026-08-06');
assert.equal(get('modelById("trellis-2-4b").license'),'MIT');
assert.equal(get('modelById("hunyuan3d-2-1").accessType'),'open-weights');
assert.equal(get('modelById("deepseek-v4-1-flash").license'),'MIT');
assert.equal(get('modelById("deepseek-v4-1-flash").apiDate'),'2026-09-10');
assert(get('modelById("deepseek-v4-1-flash").regionTags.includes("China open weights")'));
assert.equal(get('isOpenModel(modelById("gpt-image-2-5-flare"))'),false);
assert.equal(get('modelById("gpt-live-1").category'),'voice');
// Generated media lives in the catalog's media group (no separate media page).
get('state.route="catalog";state.catalogCategory="group:media";state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery=""');
assert(get('catalogView().includes("3D 모델링")'));
assert(get('catalogList().every(m=>["image","video","voice","music","3d"].includes(m.category))'));
get('state.catalogCategory="all"');
// Current official AA scores render immediately, independently of remote image availability.
assert.equal(get('state.benchmarkViewMode'),'hub');
get('state.benchmarkViewMode="artificial-analysis"');
const aaHome=get('benchmarkView()');
assert(aaHome.includes('2026.10.01 확인'));
assert(aaHome.includes('aa-live-chart'));
assert(aaHome.includes('공식 8위 Gemini 4 Argon high 53점'));
assert(aaHome.includes('공식 11위 GPT-6.1 Sol max 52점'));
assert(aaHome.indexOf('intelligence-table')<aaHome.indexOf('aa-live-chart'));
assert(aaHome.includes('<details class="benchmark-archive"><summary>AA 공식 순위 발췌 · 7개 설정'));
assert.equal((aaHome.match(/id="aa-current-title"/g)||[]).length,1);
assert.equal((aaHome.match(/id="aa-official-current-title"/g)||[]).length,1);
assert(aaHome.includes('data-official-chart src="https://cdn.sanity.io/'));
assert(aaHome.includes('<img data-official-chart src="https://huggingface.co/inclusionAI/Ming-Image-0.1-Design/resolve/main/assets/uiux_leaderboard.webp"'));
assert(aaHome.includes('data-metric="aaImageUiuxDesign"'));
assert(aaHome.includes('2026.12.11'));
assert(aaHome.includes('2026.10.01'));
assert(aaHome.includes('Intelligence Index'));
assert(aaHome.includes('gemini-4-argon-google-top-three-labs'));
assert(!aaHome.includes('id="benchmarkMetric"'));
assert(!aaHome.includes('data:image/'));
get('state.benchmarkViewMode="registered"');
get('state.metric="arena";state.benchmarkCohort="arena-2026-09-13";state.benchmarkPage=1');
assert(get('benchmarkView().includes("Gemini 3.8 Flash")'));
assert(get('benchmarkView().includes("2026-09-13")'));
get('state.metric="mmmuPro";state.benchmarkCohort=""');
assert(get('benchmarkView().includes("공식 출처 확인 · 2026-12-28")'));
get('state.metric="mmluPro"');
assert(get('benchmarkView().includes("Solar Pro 4")'));
assert(!get('benchmarkView().includes("NaN")'));
assert(get('benchmarkView().includes("공식 출처 확인 · 2026-12-28")'));
get('state.metric="imageArena";state.benchmarkCohort="image-arena-2026-11-08";state.benchmarkPage=1');
assert(get('benchmarkView().includes("GPT‑Image‑2.6 Sunburst")'));
assert(get('benchmarkView().includes("1406 Elo")'));
get('state.metric="terminal21DeepSeek";state.benchmarkCohort=""');
assert(get('benchmarkView().includes("90.6%")'));
assert(get('benchmarkView().includes("DeepSeek Harness Minimal")'));
assert.equal(rows.filter(r=>r.cohort==='arena-2026-09-13').length,28);
assert.equal(rows.filter(r=>r.modelId==='deepseek-v4-1-flash'&&r.checkedAt!=='2026-12-17').length,24);
assert(allRows.some(r=>r.modelId==='deepseek-v4-1-flash'&&r.checkedAt==='2026-12-17'&&r.modelVariant.includes('지원 종료')),'AA keeps retired DeepSeek V4.1 Flash scores');
assert.equal(rows.filter(r=>r.benchmark==='sweVerifiedOpenHands').length,2);
assert(rows.filter(r=>r.benchmark==='sweVerifiedOpenHands').every(r=>r.harness.includes('OpenHands')));
assert(!rows.some(r=>r.benchmark==='swe'&&r.harness.includes('OpenHands')));
get('state.route="opensource";state.catalogPage=2');
assert(get('catalogView().includes("model-card")'));
assert.equal(get('benchmarkRank([{s:90},{s:90},{s:80}],1,"reported")'),1);
assert.equal(get('benchmarkRank([{s:90},{s:80}],1,"reference")'),'—');
// Static responsive contracts, not a substitute for viewport/device testing.
assert(/name="viewport"/.test(html));
assert(/@media/.test(css));
assert(/overflow-x\s*:\s*auto/.test(css));
console.log(JSON.stringify({models:models.length,scores:rows.length,openModels:openCount,syntax:'pass',duplicates:'pass',filters:'pass',pagination:'pass',benchmarkViews:'pass',idempotence:'pass',responsiveStatic:'pass',mobileVisual:'not tested'},null,2));

// All-source mode must expose every registered model without inventing a rank.
get('state.metric="gpqa";state.benchmarkCohort="all";state.benchmarkPage=1');
let gpqaHtml='';
for(let page=1;page<=Math.ceil(allRows.filter(r=>r.benchmark==='gpqa').length/12);page++){
  get('state.benchmarkPage='+page);gpqaHtml+=get('benchmarkView()');
}
for(const r of allRows.filter(r=>r.benchmark==='gpqa')) assert(gpqaHtml.includes('data-model="'+r.modelId+'"'),'hidden GPQA model '+r.modelId);
assert(gpqaHtml.includes('통합 순위 없이'));
assert(gpqaHtml.includes('점수 등록 '+new Set(allRows.map(r=>r.modelId).filter(id=>models.some(m=>m.id===id))).size+' / 전체 '+models.length+'개 모델'));
get('state.metric="arena";state.benchmarkCohort="all"');
let arenaHtml='';
for(let page=1;page<=Math.ceil(allRows.filter(r=>r.benchmark==='arena').length/12);page++){
  get('state.benchmarkPage='+page);arenaHtml+=get('benchmarkView()');
}
for(const r of allRows.filter(r=>r.benchmark==='arena')) assert(arenaHtml.includes('data-model="'+r.modelId+'"'));
// 2026-12-22: dead boards and empty legacy metrics are removed; probe the empty state with a temporary metric.
for(const key of ['aime2025','aaLiveCodeBench','terminalBenchHard','liveBench','roboChallengeTable30','liveCodeBench','terminal']) assert(!get('METRICS['+JSON.stringify(key)+']'),key+' should be removed');
assert.equal(get('Object.keys(METRICS).filter(k=>!BENCHMARK_ROWS.some(r=>r.benchmark===k)).length'),0);
get('METRICS.emptyProbe={key:"emptyProbe",name:"빈 보드",description:"",direction:"higher",domain:"coding",rankable:false}');
assert(get('benchMetricOptions(["emptyProbe"],"emptyProbe").includes("0개 모델 · 수치 미등록")'));
get('delete METRICS.emptyProbe');
const comparison=get('comparisonBenchmarks([modelById("gpt-6-astra"),modelById("deepseek-v4-1-flash"),modelById("meshy-7-1")])');
assert(comparison.includes('벤치마크 비교'));
assert(comparison.includes('90.6%'));
assert(comparison.includes('DeepSeek Harness Minimal'));
assert(comparison.includes('수치 미등록'));
assert(!comparison.includes('NaN'));
const unscored=models.find(m=>!allRows.some(r=>r.modelId===m.id));
assert(unscored,'at least one catalog model has no registered score');
assert(get('comparisonBenchmarks([modelById('+JSON.stringify(unscored.id)+')]).includes("아직 등록되지 않았습니다")'));
console.log('All-source coverage, pagination, empty states and benchmark comparison: pass');

// Weekly additions: no guessed dates, no open-world/open-source confusion.
assert.equal(models.length,808); // 2027-01-02: + 4 models (Apodex Flash 1.0, Arcee Neo-Flash-Base/Neo-Lite-Base, Microsoft TRELLIS.3); 2027-01-01: + 7 models (Grok 5, River-1-Base, Agnes 3.1 Flash/Pro, SkyCUA-27B, Relic-Y2K-20B Base/Pheno); 2026-12-31: + 6 models (Qwen-Image-3.5, Qwen-Audio-4-ASR, Xing4.1-Flash, LLaDA3.0-Air-Preview, Uni-Merge Qwen3.5 9B Embodied 9in1, Xiaomi-Robotics-2); 2026-12-30: + 17 models; 2026-12-28: + 8 models and 4 Gemma checkpoints; 2026-12-25: 69 speech models (GPT-SoVITS, open TTS/ASR weights, voice APIs); 2026-12-23: Kimi K3.2 Flash, SubQ Savant 1.5, Cascade-3, Dory2.0; 2026-12-22: the two Perplexity Decider v1.3 free-route records merged into their catalog entries; GPT-Ada preview and both Claude 5.6 models; 2026-12-21 catalog update: + 144
assert.equal(models.filter(m=>m.category==='robotics').length,72); // 2026-12-31: + Xiaomi-Robotics-2; 2026-12-30: + ETA-RL-27B, Hy4-Hypa
for (const id of ["mai-transcribe-2-5","medgemma-2-e4b","medgemma-2-26b-a4b","amazon-ergo-1-0","molmo-3-4b","molmo-3-8b","gemini-4-live","gemini-4-live-translate","cellgemma-e4b"]) assert(modelByIdTest(id), `Missing ${id}`);
function modelByIdTest(id) { return models.find(m => m.id === id); }
assert.equal(modelByIdTest("medgemma-2-e4b").weightsDate, "2026-12-03");
assert.equal(modelByIdTest("gemini-4-live").apiDate, '2026-12-02');
assert.equal(modelByIdTest("amazon-ergo-1-0").license, "Amazon Ergo Open-Weights License");
assert.equal(rows.filter(r=>r.checkedAt!=='2026-12-17').length,1243);
assert.equal(get('modelById("gpt-6-astra-law").recordType'),'configuration');
assert.equal(get('modelById("gpt-6-astra-law").releaseDate'),'2026-11-17');
assert.equal(get('modelById("gpt-6-astra-law").apiDate'),'2026-11-17');
for(const m of models.filter(m=>m.id.startsWith('happyoyster-'))){
  assert.equal(m.category,'world');assert.equal(m.apiDate,null);
  assert.equal(get('isOpenModel(modelById('+JSON.stringify(m.id)+'))'),false);
  assert.deepEqual([...m.regionTags],['China']);
}
assert.equal(rows.filter(r=>r.cohort.startsWith('gemma4-card-')).length,25);
assert.equal(rows.filter(r=>r.cohort.startsWith('matharena-')).length,24);
assert(rows.filter(r=>r.checkedAt==='2026-09-21').every(r=>r.evaluationDate===null && r.rankMode==='reference'));
get('state.route="catalog";state.catalogCategory="world";state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery="";state.catalogSort="latest"');
let worldMediaHtml='';
for(let page=1;page<=Math.ceil(models.filter(m=>m.category==='world').length/24);page++){
  get('state.catalogPage='+page);worldMediaHtml+=get('catalogView()');
}
assert(worldMediaHtml.includes('HappyOyster'));
get('state.catalogPage=1;state.catalogCategory="all"');
// One taxonomy and five menus: every category sits in exactly one group, and the
// open-weights and media views live inside the catalog instead of their own menus.
{
  const labels=Object.keys(get('CATEGORY_LABELS'));
  const grouped=get('CATEGORY_GROUPS.flatMap(g=>g[2])');
  assert.equal(JSON.stringify([...grouped].sort()),JSON.stringify([...labels].sort()));
  assert.equal(new Set(grouped).size,grouped.length);
  assert.equal(JSON.stringify(get('NAV_ROUTES')),JSON.stringify(['overview','catalog','finder','benchmarks','pricing','labs','trends','history','guide']));
  assert.equal(get('(()=>{location.hash="#/media";const r=routeNow();location.hash="#/catalog";return r})()'),'catalog');
  for(const [id,category] of [['wemm-video-9b','multimodal'],['pplx-decider-v1-3','decision'],['lfm3-d1-2b','decision'],['gemini-2-5-pro','reasoning'],['llama-4-scout','multimodal']])
    assert.equal(get(`modelById("${id}").category`),category,id);
  assert(models.filter(m=>m.category==='video').every(m=>!/→\s*텍스트\s*$/.test(m.modality||'')),'video understanding filed as video generation');
}
get('state.metric="arxivMath202608";state.benchmarkCohort="";state.benchmarkPage=1');
const mathHtml=get('benchmarkView()');
assert(mathHtml.includes('85.09 ± 6.54%'));
assert(mathHtml.includes('참고 수치 · 순위 제외'));
assert(mathHtml.indexOf('data-model="gpt-6-astra"')<mathHtml.indexOf('data-model="claude-fable-5-1"'));
assert(mathHtml.indexOf('data-model="claude-fable-5-1"')<mathHtml.indexOf('data-model="deepseek-v4-1-flash"'));
// Protect the user's score sorting, including lower-is-better metrics and cohorts.
for(const direction of ['higher','lower']){
  get('METRICS.arxivMath202608.direction='+JSON.stringify(direction));
  const rendered=get('benchmarkView()');
  const first=direction==='higher'?'gpt-6-astra':'deepseek-v4-1-flash';
  assert.equal(rendered.match(/class="bench-model" data-model="([^"]+)"/)[1],first);
}
get('delete METRICS.arxivMath202608.direction;state.metric="mmluPro";state.benchmarkCohort="gemma4-card-mmluPro"');
const cohortHtml=get('benchmarkView()');
assert(cohortHtml.indexOf('data-model="gemma-4-31b"')<cohortHtml.indexOf('data-model="gemma-4-e2b"'));
assert(get('comparisonBenchmarks([modelById("gemma-4-e2b")]).includes("60%")'));
console.log('Weekly additions, date separation, score ordering, world filters and Gemma coverage: pass');

// New launches, independently measured variants, and provider-reported evaluations.
for(const id of ['gpt-6-sol','gpt-6-luna','claude-opus-5-5','grok-4-7','mimo-v2-6-pro-rl','mimo-v2-6-flash-rl','mimo-v2-6-distill-qwen-9b']){
  assert(get('modelById('+JSON.stringify(id)+')'),'missing '+id);
}
assert.equal(get('modelById("claude-opus-5-5").releaseDate'),'2026-09-22');
assert.equal(get('modelById("gpt-6-sol").apiDate'),'2026-09-22');
for(const id of ['mimo-v2-6-pro-rl','mimo-v2-6-flash-rl','mimo-v2-6-distill-qwen-9b']){
  assert.equal(get('modelById('+JSON.stringify(id)+').apiDate'),null);
  assert.equal(get('modelById('+JSON.stringify(id)+').license'),'MIT');
  assert(get('isOpenModel(modelById('+JSON.stringify(id)+'))'));
  assert(get('modelById('+JSON.stringify(id)+').regionTags.includes("China open weights")'));
}
get('state.route="opensource";state.catalogRegion="all";state.catalogAccess="all";state.catalogCategory="all";state.catalogQuery=""');
assert(get('catalogList().some(m=>m.id==="mimo-v2-6-pro-rl")'));
assert(!get('catalogList().some(m=>m.id==="claude-opus-5-5")'));
get('state.route="catalog"');
assert.equal(get('catalogList().length'),models.length,'open filter leaks after new entries');
assert.equal(rows.filter(r=>r.benchmark==='aaIntelligence432').length,89);
assert(rows.filter(r=>r.benchmark==='aaIntelligence432').every(r=>r.unit==='점'&&r.sourceType==='independent-leaderboard'));
assert.equal(rows.find(r=>r.modelId==='claude-opus-5-5'&&r.benchmark==='aaIntelligence432'&&r.modelVariant==='max · default fallback').score,58);
const aaCurrent=rows.filter(r=>r.cohort==='aa-intelligence-20261001');
assert.equal(aaCurrent.length,7);
assert.deepEqual(Array.from(aaCurrent.sort((a,b)=>a.officialRank-b.officialRank),r=>r.officialRank),[1,3,5,7,8,11,19]);
assert(aaCurrent.every(r=>r.rankMode==='official'&&r.sourceType==='independent-leaderboard'&&r.evaluationDate===null));
assert.equal(aaCurrent.find(r=>r.modelId==='gemini-4-argon').score,53);
assert.equal(aaCurrent.find(r=>r.modelId==='gpt-6-1-sol').score,52);
assert.equal(rows.find(r=>r.modelId==='gpt-6-sol'&&r.benchmark==='deepSWE').score,68.8);
assert.equal(rows.find(r=>r.modelId==='mimo-v2-6-distill-qwen-9b'&&r.benchmark==='sweVerifiedMiMoDistill').score,61.1);
assert(!rows.some(r=>r.benchmark==='swe'&&r.modelId==='mimo-v2-6-distill-qwen-9b'));
get('state.benchmarkViewMode="registered";state.metric="aaIntelligence432";state.benchmarkPage=1;state.benchmarkCohort=""');
const freshBench=get('benchmarkView()');
assert(freshBench.includes('Claude Opus 5.5'));
assert(freshBench.includes('공식 전체 순위 · 등록 모델 발췌'));
assert(freshBench.includes('공식 순위'));
assert(freshBench.includes('Gemini 4 Argon'));
assert(freshBench.includes('GPT-6.1 Sol'));
assert(freshBench.indexOf('data-model="claude-opus-5-5"')<freshBench.indexOf('data-model="gpt-6-1-sol"'));
get('state.benchmarkCohort="aa-v432-checked-20261001"');
assert(get('benchmarkView()').includes('참고 수치 · 순위 제외'));
assert(get('benchmarkView()').includes('공개되지 않은 Sonnet Low 값은 제외'));
console.log('September 23 launches, provider separation, open-source filters and AA scoring: pass');

// The September 23 TTS launch is distinct from Gemini 3.8 Flash text and 3.8 Live.
for(const [id,apiId,languages] of [
  ['gemini-3-8-flash-tts','gemini-3.8-flash-tts','130'],
  ['gemini-3-8-flash-lite-tts','gemini-3.8-flash-lite-tts','101']
]){
  const m=models.find(x=>x.id===id);
  assert(m,'missing TTS model '+id);
  assert.equal(m.params,apiId);
  assert.equal(m.category,'voice');
  assert.equal(m.announcementDate,'2026-09-23');
  assert.equal(m.releaseDate,'2026-09-22');
  assert.equal(m.apiDate,'2026-09-22');
  assert.equal(m.previewDate,null);
  assert.equal(m.accessType,'api-only');
  assert(m.highlight.includes(languages));
  assert(!get('isOpenModel(modelById('+JSON.stringify(id)+'))'));
}
assert.equal(openCount,386); // 2027-01-02: + 2 open models (Arcee Neo-Flash-Base, Neo-Lite-Base); 2027-01-01: + 6 open models (River-1-Base, Agnes 3.1 Flash/Pro, SkyCUA-27B, Relic-Y2K-20B Base/Pheno); 2026-12-31: + 3 open models (Xing4.1-Flash, LLaDA3.0-Air-Preview, Uni-Merge Qwen3.5 9B Embodied 9in1); 2026-12-30: + 10 new open models and MAGI-2 weights; 2026-12-28: + 12 and GLM-5.4; 2026-12-25: + 43 open speech models; 2026-12-23: Cascade-3, Dory2.0; 2026-12-21: + 72 from the catalog update; 2026-12-22: Kimi K3.1 Pro weights confirmed
get('state.route="catalog";state.catalogCategory="voice";state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery=""');
assert(get('catalogList().some(m=>m.id==="gemini-3-8-flash-tts")'));
assert(get('catalogList().some(m=>m.id==="gemini-3-8-flash-lite-tts")'));
get('state.route="opensource";state.catalogCategory="all"');
assert(!get('catalogList().some(m=>m.id==="gemini-3-8-flash-tts")'));
get('state.route="catalog"');
assert.equal(get('catalogList().length'),models.length);
get('state.route="catalog";state.catalogCategory="voice";state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery="";state.catalogSort="latest"');
const voicePages=[1,2,3,4].map(page=>get('state.catalogPage='+page+';catalogView()')).join('');
get('state.catalogPage=1;state.catalogCategory="all"');
assert(voicePages.includes("Gemini 3.8 Flash TTS"));
for(const [key,score] of [['humeVoiceDesignOverall',71.4],['humeVoiceDesignAccent',60.8]]){
  const r=rows.find(x=>x.modelId==='gemini-3-8-flash-tts'&&x.benchmark===key);
  assert(r,'missing Hume metric '+key);
  assert.equal(r.score,score);
  assert.equal(r.unit,'점');
  assert.equal(r.sourceType,'provider-reported');
  assert.equal(r.evaluationDate,null);
  assert(r.source.includes('blog.google'));
  get('state.benchmarkViewMode="registered";state.metric='+JSON.stringify(key)+';state.benchmarkCohort=""');
  assert(get('benchmarkView().includes("Gemini 3.8 Flash TTS")'));
}
assert(!rows.some(x=>x.modelId==='gemini-3-8-flash-lite-tts'),'do not guess a Flash-Lite quality score');
console.log('Google TTS model IDs, voice routes, Hume score metadata and missing-score handling: pass');

// September 21–28 official launches, pricing and evaluation conditions.
for(const id of ['aikido-altar-1','qwen-image-2-1','lfm2-5-vl-3b','lfm2-5-vl-3b-dspark','gemini-3-8-live','mercury-2-5']){
  assert(get('modelById('+JSON.stringify(id)+')'),'missing weekly model '+id);
  const m=get('modelById('+JSON.stringify(id)+')');
  assert.equal(m.checkedAt,m.date>='2026-09-01'?'2026-10-01':'2026-09-28');
}
assert.equal(get('modelById("aikido-altar-1").recordType'),'derivative');
assert.equal(get('modelById("aikido-altar-1").apiDate'),null);
assert.equal(get('modelById("qwen-image-2-1").license'),'Qwen Research License Agreement');
assert(get('modelById("qwen-image-2-1").regionTags.includes("China open weights")'));
assert.equal(get('modelById("lfm2-5-vl-3b-dspark").recordType'),'configuration');
assert.equal(get('modelById("gemini-3-8-live").apiDate'),'2026-09-15');
assert.equal(get('modelById("gemini-3-8-live").updates[0].date'),'2026-09-24');
assert.equal(get('modelById("mercury-2-5").apiPricing.rates[0].amount'),0.20);
assert.equal(get('modelById("gemini-3-8-live").apiPricing.rates[5].amount'),1);
assert.equal(rows.find(r=>r.modelId==='qwen-image-2-1'&&r.benchmark==='aaImageOpenWeightsOverall').officialRank,1);
assert.equal(rows.find(r=>r.modelId==='aikido-altar-1'&&r.benchmark==='aikidoCveRecall').score,60.4);
assert.equal(rows.filter(r=>r.modelId==='lfm2-5-vl-3b-dspark').length,6);
assert.equal(rows.find(r=>r.modelId==='lfm2-5-vl-3b'&&r.benchmark==='mmmuPro').score,30.5);
assert.equal(get('BENCHMARK_SNAPSHOTS.filter(s=>s.id&&s.id.startsWith("review-2026-09-28-")).length'),11);
get('state.route="opensource";state.catalogCategory="all";state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery=""');
assert(get('catalogList().some(m=>m.id==="qwen-image-2-1")'));
assert(!get('catalogList().some(m=>m.id==="gemini-3-8-live")'));
get('state.route="catalog"');
assert.equal(get('catalogList().length'),models.length,'weekly open filter leaks into catalogue');
console.log('September 28 launches, lineage, prices, benchmark metadata and filter isolation: pass');

const priceStatuses=new Set(['verified','reference','provider-dependent','no-public-rate','unverified']);
const firstPartyHosts=new Set(['www.kimi.ai','mistral.ai','elevenlabs.io','deepgram.com','subq.ai','openai.com','developers.openai.com','developers.cloudflare.com','platform.claude.com','ai.google.dev','cloud.google.com','api-docs.deepseek.com','docs.x.ai','docs.meshy.ai','docs.z.ai','docs.mistral.ai','platform.minimaxi.com','www.upstage.ai','help.aliyun.com','ideogram.ai','particle.ai','fal.ai','blog.google','www.inceptionlabs.ai','microsoft.ai','learn.microsoft.com','dev.meta.ai','research.meta.ai','www.anthropic.com','www.minimax.io','platform.kimi.ai','huggingface.co','www.liquid.ai','tinker-docs.thinkingmachines.ai','docs.aws.amazon.com','docs.qwencloud.com','platform.stepfun.ai','platform.minimax.io','kling.ai','fish.audio','bfl.ai','openrouter.ai','gr.inc','higgsfield.ai','wiki.agnes-ai.com','docs.grok.com','spacexsi.com','platform.apodex.ai','docs.fish.audio']);
for(const m of models){
  const p=m.apiPricing;
  assert(p&&priceStatuses.has(p.status), 'missing price status: '+m.id);
  assert(['2026-09-24','2026-09-27','2026-09-28','2026-09-29','2026-10-01','2026-10-05','2026-10-12','2026-10-19','2026-10-23','2026-10-26','2026-10-31','2026-11-02','2026-11-09','2026-11-13','2026-11-16','2026-11-18','2026-11-19','2026-11-23','2026-11-30','2026-12-04','2026-12-07','2026-12-09','2026-12-14','2026-12-15','2026-12-17','2026-12-18','2026-12-19','2026-12-20','2026-12-21','2026-12-22','2026-12-23','2026-12-25','2026-12-28','2026-12-30','2026-12-31','2027-01-01','2027-01-02'].includes(p.checkedAt),'unexpected price check date: '+m.id);
  if(p.status==='verified'){
    assert(firstPartyHosts.has(new URL(p.source).hostname),'unofficial price source: '+m.id);
    assert(['USD','CNY','CREDITS'].includes(p.currency) && p.unit && p.rates.length,'incomplete price: '+m.id);
    assert(p.rates.every(r=>r.label && Number.isFinite(r.amount) && r.amount>=0)&&(p.rates.some(r=>r.amount>0)||m.decision?.free===true),'invalid price: '+m.id);
  } else if(p.status==='reference'){
    // Reference prices are labelled with where they came from and never pass as official.
    assert({'openrouter-first-party':'openrouter.ai','artificial-analysis':'artificialanalysis.ai'}[p.basis]===new URL(p.source).hostname,'reference price needs its source: '+m.id);
    assert(p.currency==='USD'&&p.unit&&p.rates.length&&p.rates.every(r=>r.label&&Number.isFinite(r.amount)&&r.amount>=0)&&p.rates.some(r=>r.amount>0)&&p.note,'invalid reference price: '+m.id);
  } else {
    assert(!p.rates && p.note,'unknown price must not invent rates: '+m.id);
    if(p.hostedFrom){
      assert(p.status==='provider-dependent'&&new URL(p.hostedFrom.source).hostname==='openrouter.ai'&&p.hostedFrom.rates.length&&p.hostedFrom.rates.every(r=>Number.isFinite(r.amount)&&r.amount>0),'invalid hosting price: '+m.id);
    }
  }
}
assert(models.filter(m=>m.apiPricing.status==='verified').length>=50);
// 2026-12-20 pricing pack: reference prices, cheapest hosts and status clean-up.
assert.equal(get('modelById("muse-spark-1-3").apiPricing.status'),'reference');
assert.equal(get('modelById("muse-spark-1-3").apiPricing.rates[1].amount'),4.25);
assert.equal(get('modelById("gpt-5").apiPricing.basis'),'artificial-analysis');
assert.equal(get('modelById("veo-3").apiPricing.status'),'verified');
assert.equal(new URL(get('modelById("veo-3").apiPricing.source')).hostname,'cloud.google.com');
assert.equal(get('modelById("flux-3-1-video").apiPricing.rates[0].amount'),0.12);
// Gemini API and OpenAI API price pages (reachable from 2026-12-20).
for(const [id,host] of [['gemini-live-1','ai.google.dev'],['lyria-4','ai.google.dev'],['gemini-4-live-translate','ai.google.dev'],['gpt-image-2-6-flare','developers.openai.com'],['openai-healthcare-config','developers.openai.com']]){
  assert.equal(get(`modelById("${id}").apiPricing.status`),'verified',id);
  assert.equal(new URL(get(`modelById("${id}").apiPricing.source`)).hostname,host,id);
}
assert.equal(get('modelById("lyria-4").apiPricing.rates[0].amount'),0.1);
assert.equal(get('modelById("gpt-live").apiPricing.rates[0].amount'),0.05);
assert.equal(get('modelById("gpt-6-cyber").apiPricing.rates[1].amount'),100);
assert.equal(get('modelById("gemma-4-31b").apiPricing.hostedFrom.rates[0].amount'),0.1);
assert(get('apiPriceSummary(modelById("gemma-4-31b"))').startsWith('호스팅 최저 입력 $0.1'));
assert(get('card(modelById("muse-spark-1-3"))').includes('참고 요금 · OpenRouter'));
assert(get('apiPriceDetails(modelById("gpt-5"))').includes('Artificial Analysis ↗'));
assert(!models.some(m=>m.apiPricing.status==='unverified'&&['open-weights','open-source-license'].includes(m.accessType)),'open-weight models are provider-dependent, not unverified');
assert(!models.some(m=>m.apiPricing.status==='unverified'&&(m.accessType==='research-only'||m.category==='robotics')),'research and robotics models without an API are no-public-rate');
assert.equal(get('modelById("gemini-3-8-flash-tts").apiPricing.rates[1].amount'),18); // 2027-01-01 인상 후
assert.equal(get('modelById("gemini-3-8-flash-lite-tts").apiPricing.rates[1].amount'),12); // 2027-01-01 인상 후
assert.equal(get('modelById("gpt-6-sol").apiPricing.rates[0].amount'),2);
assert.equal(get('modelById("glm53-flash").apiPricing.rates[0].amount'),0.15);
assert.equal(get('modelById("speech-2-8").apiPricing.currency'),'CNY');
assert.equal(get('modelById("meshy-7-1").apiPricing.currency'),'CREDITS');
assert.equal(get('modelById("gemma-4-31b").apiPricing.status'),'provider-dependent');
assert.equal(get('modelById("minimax-music-2-6").apiPricing.status'),'no-public-rate');
assert(get('apiPriceSummary(modelById("meshy-7-1")).includes("20 크레딧")'));
assert(get('apiPriceDetails(modelById("gpt-6-sol")).includes("공식 요금표")'));
assert(get('card(modelById("gpt-6-sol")).includes("API 요금")'));
assert(get('catalogView().includes("API 요금")'));
assert(!get('card(modelById("minimax-music-2-6"))').includes("API 요금"),'cards show a price box only for verified official rates');
assert(get('apiPriceDetails(modelById("minimax-music-2-6"))').length>0);
assert(css.includes('.model-price{') && css.includes('.pricing-rates{'));
const pricingBefore=JSON.stringify(models.map(m=>m.apiPricing));
get('applyApiPricing20260924(MODELS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyImageDesign20260927(MODELS,METRICS,BENCHMARK_ROWS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20260928(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applySonnet20260929(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyLaunches20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify(models.map(m=>m.apiPricing)),pricingBefore,'pricing and image update must be idempotent');
console.log('Pricing coverage, official sources, units, open-weights and price rendering: pass');

// The screenshot and the live independent global table are different cohorts.
const imageIds=['ming-image-0-1-design','ideogram-4-quality','ideogram-4','hunyuan-image-3-instruct',
  'flux-2-dev','flux-2-dev-flash','flux-2-dev-turbo','hidream-o1-image','ideogram-4-instant',
  'hunyuan-image-3','ideogram-4-fast-quality','z-image-turbo','cosmos3-super-text2image','ernie-image'];
for(const id of imageIds)assert(get('modelById('+JSON.stringify(id)+')'),'missing image model '+id);
assert.equal(rows.filter(r=>r.benchmark==='aaImageUiuxDesign').length,13);
assert.equal(rows.filter(r=>r.benchmark==='aaImageOpenWeightsOverall').length,15);
assert.equal(rows.filter(r=>r.benchmark==='aaImageEditOpenWeights').length,5);
assert(!rows.some(r=>r.modelId==='ming-image-0-1-design-layer'),'no invented layer score');
assert(!rows.some(r=>r.modelId==='cosmos3-super-text2image'&&r.benchmark==='aaImageUiuxDesign'),'truncated variant cannot be attributed');
assert.equal(get('modelById("ideogram-4").license'),'Ideogram 4 Non-Commercial Model Agreement');
assert.equal(get('modelById("ming-image-0-1-design").license'),'MIT');
assert.equal(get('modelById("ideogram-4").apiPricing.rates[0].amount'),0.06);
assert.equal(get('modelById("flux-2-dev-turbo").apiPricing.unit'),'메가픽셀');
assert.equal(get('modelById("hunyuan-image-3-instruct").releaseDate'),'2026-01-26');
assert.equal(get('modelById("ming-image-0-1-design").releaseDate'),null);
get('state.route="catalog";state.catalogCategory="image";state.catalogQuery="";state.catalogRegion="all";state.catalogAccess="all"');
assert(imageIds.every(id=>get('catalogList()').some(m=>m.id===id)));
get('state.route="opensource"');
assert(imageIds.every(id=>get('catalogList()').some(m=>m.id===id)));
get('state.route="catalog";state.catalogCategory="all"');
assert.equal(get('catalogList().length'),models.length,'image open filter leaks into catalogue');
get('state.benchmarkViewMode="registered";state.metric="aaImageUiuxDesign";state.benchmarkCohort="";state.benchmarkPage=1');
const designPage=get('benchmarkView()');
assert(designPage.includes('Ming-Image-0.1-Design'));
assert(designPage.includes('참고 수치 · 순위 제외'));
assert(designPage.indexOf('data-model="ming-image-0-1-design"')<designPage.indexOf('data-model="ideogram-4-quality"'));
get('state.metric="aaImageOpenWeightsOverall";state.benchmarkCohort="";state.benchmarkPage=1');
assert(get('benchmarkView()').includes('공식 순위'));
assert(!rows.some(r=>r.benchmark==='aaImageUiuxDesign'&&r.evaluationDate));
console.log('Image card, screenshot provenance, independent overall rank, pricing and filter isolation: pass');

// Sonnet 5.5: launch date, exact pricing, variants and source-separated benchmarks.
const sonnet=models.find(m=>m.id==='claude-sonnet-5-5');
assert.equal(sonnet.releaseDate,'2026-09-28');
assert.equal(sonnet.apiDate,'2026-09-28');
assert.equal(sonnet.checkedAt,'2026-10-12');
assert.equal(sonnet.context,'1M tokens');
assert.equal(sonnet.apiPricing.rates[0].amount,2);
assert.equal(sonnet.apiPricing.rates[1].amount,10);
assert.equal(sonnet.apiPricing.rates[2].amount,0.1);
assert(!get('isOpenModel(modelById("claude-sonnet-5-5"))'));
const sonnetRows=rows.filter(r=>r.modelId===sonnet.id);
assert.equal(sonnetRows.length,40);
assert(sonnetRows.every(r=>r.evaluationDate===null&&['reference','official'].includes(r.rankMode)));
assert.deepEqual(Array.from(sonnetRows.filter(r=>r.benchmark==='aaIntelligence432'&&r.cohort==='aa-v432-checked-20261001'),r=>r.score).sort((a,b)=>b-a),[56,52,47,41]);
assert.equal(sonnetRows.find(r=>r.benchmark==='frontierCode'&&r.modelVariant==='max').score,46.2);
assert.equal(sonnetRows.find(r=>r.benchmark==='frontierCode'&&r.modelVariant==='xhigh').score,52.1);
assert.equal(sonnetRows.find(r=>r.benchmark==='terminal4'&&r.sourceType==='provider-reported').score,70.6);
assert.equal(sonnetRows.find(r=>r.benchmark==='terminal4'&&r.sourceType==='independent-leaderboard').score,64);
assert.equal(sonnetRows.find(r=>r.benchmark==='swePro').score,81.3);
assert.equal(sonnetRows.find(r=>r.benchmark==='hle').score,56.9);
assert(!sonnetRows.some(r=>r.benchmark==='swe'),'do not conflate Pro with Verified');
assert.equal(metrics.aaOmniscienceHallucination.direction,'lower');
get('state.benchmarkViewMode="artificial-analysis"');
assert(get('benchmarkView().includes("Claude Sonnet 5.5")'));
assert(get('benchmarkView()').includes('aa-current-score">56</td>'));
get('state.benchmarkViewMode="registered";state.metric="frontierCode";state.benchmarkCohort="sonnet55-launch-20260928";state.benchmarkPage=1');
const sonnetFrontier=get('benchmarkView()');
assert(sonnetFrontier.indexOf('52.1%')<sonnetFrontier.indexOf('46.2%'));
const sonnetBefore=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
get('applySonnet20260929(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')}),sonnetBefore);
console.log('Sonnet 5.5 pricing, provider/AA separation, reasoning variants, sorting and idempotence: pass');

// Argon keeps its limited-preview date; the October 31 review records the October 13 GA separately.
const argon=models.find(m=>m.id==='gemini-4-argon');
const sol61=models.find(m=>m.id==='gpt-6-1-sol');
assert.equal(argon.previewDate,'2026-09-30');
assert.equal(argon.releaseDate,'2026-10-13');
assert.equal(argon.apiDate,'2026-10-13');
assert.equal(argon.apiPricing.status,'verified');
assert.equal(sol61.releaseDate,'2026-09-29');
assert.equal(sol61.apiDate,'2026-09-29');
assert.deepEqual(Array.from(sol61.apiPricing.rates,r=>r.amount),[2,10,0.1,2.5]);
assert(get('card(modelById("gpt-6-1-sol")).includes("입력 $2 · 출력 $10")'));
assert.equal(rows.filter(r=>r.modelId===argon.id).length,36);
assert.equal(rows.filter(r=>r.modelId===sol61.id).length,23);
assert(!rows.some(r=>r.modelId===sol61.id&&r.benchmark==='deepSWE'),'unsupported third-party score');
assert.equal(rows.find(r=>r.modelId===argon.id&&r.benchmark==='deepSWE').score,77.9);
assert.equal(rows.find(r=>r.modelId===sol61.id&&r.benchmark==='solHealthBenchProfessional').score,64.2);
assert(rows.filter(r=>[argon.id,sol61.id].includes(r.modelId)).every(r=>['provider-reported','independent-leaderboard'].includes(r.sourceType)&&['reference','official'].includes(r.rankMode)&&r.evaluationDate===null));
get('state.route="catalog";state.catalogCategory="all";state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery=""');
assert.equal(get('catalogList().length'),models.length);
get('state.route="opensource"');
assert(!get('catalogList().some(m=>m.id==="gemini-4-argon"||m.id==="gpt-6-1-sol")'));
get('state.route="catalog"');
assert.equal(get('catalogList().length'),models.length);
get('state.benchmarkViewMode="artificial-analysis"');
const launchPanel=get('benchmarkView()');
assert(launchPanel.includes('Gemini 4 Argon')&&launchPanel.includes('GPT-6.1 Sol'));
assert(launchPanel.includes('AA Intelligence Index'));
assert(launchPanel.includes('low <b>42</b>'));
assert(launchPanel.includes('max <b>52</b>'));
assert(launchPanel.includes('aa-current-score\">53</td>'));
assert(css.includes('.modal-head{position:sticky;top:0;'));
assert(html.includes('atlas.css?v=20261222.2'),'stylesheet URL must invalidate old cached CSS');
assert(html.includes('aa-index-2026-10-01.js?v=1'),'score data URL must invalidate old cached JS');
assert(html.includes('launches-2026-10-01.js?v=2'),'launch data URL must invalidate old cached JS');
assert.equal((html.match(/aria-label="(?:상세|비교) 창 닫기">닫기/g)||[]).length,2);
const launchesBefore=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
get('applyLaunches20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')}),launchesBefore);
console.log('Argon/Sol release status, pricing, official scores, close controls and idempotence: pass');

// October 1 audit: exact efforts, unavailable values and API/checkpoint lineage.
const auditedAA=rows.filter(r=>r.benchmark==='aaIntelligence432');
function effortScores(id){return Object.fromEntries(auditedAA.filter(r=>r.modelId===id).map(r=>[r.modelVariant.split(' · ')[0],r.score]));}
assert.deepEqual(effortScores('gpt-6-1-sol'),{high:50,low:42,max:52,medium:48,xhigh:51});
assert.deepEqual(effortScores('gpt-6-astra'),{high:51,low:46,max:53,medium:50,xhigh:52});
assert.deepEqual(effortScores('gpt-6-luna'),{high:33,low:22,max:38,medium:30,none:18,xhigh:35});
assert.equal(effortScores('gpt-6-sol').high,42);
assert.equal(effortScores('gpt-6-sol').none,29);
assert(!Object.hasOwn(effortScores('claude-sonnet-5-5'),'low'),'Sonnet Low is unpublished');
assert.equal(effortScores('gemini-4-argon').high,53);
assert.equal(effortScores('claude-fable-5-1').max,53,'do not mix old Index versions');
assert.equal(effortScores('muse-spark-1-3').max,48);
assert.equal(effortScores('deepseek-v4-1-flash').max,39);
assert.equal(effortScores('glm53').max,45);
assert.equal(effortScores('step-5-preview')['provider default'],44);
assert.equal(effortScores('ling-3-0-flash-fin')['provider default'],23);
assert.equal(effortScores('ling-3-0-flash-vl')['provider default'],25);
assert.equal(effortScores('k2-horizon-0-9b')['provider default'],3);
assert.equal(effortScores('k2-horizon-3-7b')['provider default'],16);
assert.equal(effortScores('k2-horizon-7b')['provider default'],21);
assert.equal(effortScores('k2-horizon-mova-36b-a4b')['provider default'],25);
assert.equal(effortScores('k2-horizon-375b-a23b')['provider default'],31);
assert.equal(effortScores('minicpm5-2b')['provider default'],12);
assert.equal(effortScores('jt-4-1-flash-236b-a21b').reasoning,34);
assert.equal(effortScores('deepseek-v4-pro').max,36);
assert.equal(effortScores('deepseek-v4-pro')['non-reasoning'],20);
assert.equal(models.find(m=>m.id==='jt-4-1-flash-236b-a21b').releaseDate,null);
assert.equal(models.find(m=>m.id==='jt-4-1-flash-236b-a21b').apiPricing.status,'unverified');
assert(auditedAA.every(r=>['2026-10-01','2026-10-05','2026-10-12','2026-10-19','2026-10-23','2026-10-31'].includes(r.checkedAt)&&r.evaluationDate===null&&r.benchmarkVersion.endsWith('v4.3.2')));
assert(!auditedAA.some(r=>r.modelId==='mimo-v2-6-pro-rl'||r.modelId==='mimo-v2-6-flash-rl'));
for(const tier of ['pro','flash']){
  const api=models.find(m=>m.id==='mimo-v2-6-'+tier+'-api');
  assert.equal(api.recordType,'configuration');
  assert.equal(api.baseModelId,'mimo-v2-6-'+tier+'-rl');
  assert.equal(api.releaseDate,null);
  assert(!get('isOpenModel(modelById('+JSON.stringify(api.id)+'))'));
}
assert.equal(rows.filter(r=>r.modelId==='mimo-v2-6-pro-rl').length,17);
assert.equal(rows.filter(r=>r.modelId==='mimo-v2-6-flash-rl').length,16);
assert.equal(rows.filter(r=>r.modelId==='mimo-v2-6-distill-qwen-9b').length,11);
assert.equal(metrics.museStreamingFinalWer.direction,'lower');
assert.equal(rows.find(r=>r.modelId==='muse-voice-transcribe'&&r.benchmark==='museStreamingFinalWer').score,3.1);
assert.equal(rows.find(r=>r.modelId==='gemini-3-8-live-extended-thinking'&&r.benchmark==='aaSpeechToSpeechQuality').score,82.6);
assert.equal(models.find(m=>m.id==='solar-mini-4').apiPricing.rates[0].amount,0.05); // applied rate since 2026-10-11
assert.deepEqual(Array.from(models.find(m=>m.id==='solar-pro-4').apiPricing.rates,r=>r.amount),[0.15,0.6,0.03]);
assert.equal(effortScores('solar-mini-4')['provider default'],24);
assert.equal(rows.find(r=>r.modelId==='solar-mini-4'&&r.benchmark==='aaIntelligenceQuoted432').score,24.1);
assert.equal(models.find(m=>m.id==='mercury-voice').category,'reasoning','Mercury Voice is a text LLM in a voice pipeline');
assert.equal(models.find(m=>m.id==='mercury-voice').releaseDate,'2026-09-29');
assert(models.filter(m=>m.date>='2026-09-01').every(m=>m.benchmarkReview&&['2026-10-01','2026-10-05','2026-10-12','2026-10-19','2026-10-23','2026-10-26','2026-10-31','2026-11-02','2026-11-09','2026-11-13','2026-11-16','2026-11-18','2026-11-19','2026-11-23','2026-11-30','2026-12-04','2026-12-07','2026-12-14','2026-12-15','2026-12-17','2026-12-18','2026-12-19','2026-12-21','2026-12-22','2026-12-23','2026-12-25','2026-12-28','2026-12-30','2026-12-31','2027-01-01','2027-01-02'].includes(m.benchmarkReview.checkedAt)));
assert.equal(models.find(m=>m.id==='gemini-3-8-flash-lite-tts').benchmarkReview.aaStatus,'not-applicable');
assert.equal(models.find(m=>m.id==='decision-model-preview').benchmarkReview.aaStatus,'unconfirmed');
get('state.benchmarkViewMode="artificial-analysis"');
const currentHome=get('benchmarkView()');
assert.equal((currentHome.match(/<tr(?: class="aa-highlight")?><th scope="row">/g)||[]).length,new Set(auditedAA.map(r=>r.modelId)).size);
assert(currentHome.includes('low <b>42</b>')&&currentHome.includes('medium <b>48</b>')&&currentHome.includes('max <b>52</b>'));
assert(currentHome.indexOf('aa-current-title')<currentHome.indexOf('aa-title'),'current scores precede the snapshot graph');
assert(!currentHome.includes('HealthBench Professional · 64.2%'),'different benchmarks stay in model details');
assert(html.includes('benchmarks-audit-2026-10-01.js?v=1'));
assert(get('benchmarkReviewDetails(modelById("claude-sonnet-5-5"))').includes('현재 미공개'));
const auditBefore=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
get('applyBenchmarkAudit20261001(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')}),auditBefore);
console.log('October 1 efforts, AA version, unavailable score, API lineage, specialist metrics and current view: pass');

// October 5: preserve unknown dates, API-only filters and transcription units.
for(const id of ['mai-transcribe-2-streaming','mai-voice-2-1','mai-voice-2-1-flash']){
 const m=models.find(x=>x.id===id);
 assert.equal(m.releaseDate,null);assert.equal(m.previewDate,'2026-10-01');assert.equal(m.apiDate,'2026-10-01');
 assert.equal(m.accessType,'api-only');assert.equal(m.apiPricing.checkedAt,'2026-10-05');
}
assert.equal(models.find(m=>m.id==='mai-voice-2-1').apiPricing.unit,'100만 문자');
assert.equal(models.find(m=>m.id==='mai-transcribe-2-streaming').apiPricing.rates[0].amount,0.54);
const ling=models.find(m=>m.id==='ling-3-1-flash'),mini=models.find(m=>m.id==='minimax-m3-1-flash-preview');
assert.equal(ling.releaseDate,null);assert.equal(ling.apiDate,'2026-09-30');assert.equal(ling.apiPricing.status,'provider-dependent');
assert.equal(mini.category,'reasoning');
assert(models.every(m=>get('CATEGORY_LABELS')[m.category]),'every model must have a visible category');
assert.equal(mini.releaseDate,null);assert.equal(mini.previewDate,null);assert.equal(mini.apiDate,null);
assert.equal(mini.apiPricing.status,'no-public-rate');
assert.equal(models.find(m=>m.id==='solar-mini-4').context,'512K tokens');
assert.equal(models.find(m=>m.id==='solar-mini-4').announcementDate,'2026-10-01');
const fresh=rows.filter(r=>r.checkedAt==='2026-10-05');
assert.equal(fresh.length,30);assert(fresh.every(r=>r.evaluationDate===null));
assert.equal(fresh.filter(r=>r.cohort==='aa-streaming-20261005').length,16);
assert.equal(fresh.find(r=>r.modelId==='mai-transcribe-2-streaming'&&r.benchmark==='aaStreamingFinalWer').score,2.5136);
assert.equal(fresh.find(r=>r.modelId==='mai-transcribe-2-streaming'&&r.benchmark==='aaStreamingFinalLatency').score,0.127569);
assert.equal(fresh.find(r=>r.modelId==='grok-4-7').score,42);
get('state.route="opensource";state.catalogCategory="all";state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery=""');
assert(!get('catalogList().some(m=>["ling-3-1-flash","minimax-m3-1-flash-preview","mai-voice-2-1"].includes(m.id))'));
get('state.route="catalog"');assert.equal(get('catalogList().length'),models.length);
get('state.benchmarkViewMode="registered";state.metric="aaStreamingFinalWer";state.benchmarkCohort="";state.benchmarkPage=1');
let streaming=get('benchmarkView()');
assert.equal(streaming.match(/class="bench-model" data-model="([^"]+)"/)[1],'mai-transcribe-2-streaming');
get('state.metric="aaStreamingFinalLatency"');
streaming=get('benchmarkView()');
assert.equal(streaming.match(/class="bench-model" data-model="([^"]+)"/)[1],'mai-transcribe-2-streaming');
get('state.metric="arena";state.benchmarkCohort="arena-2026-10-02"');
assert(get('benchmarkView()').includes('1525'));
assert(get('benchmarkView()').includes('2026-10-02'));
get('state.benchmarkViewMode="artificial-analysis"');
assert(get('benchmarkView()').includes('Ling 3.1 Flash'));
assert(get('benchmarkView()').includes('Muse Wonder Full'));
const weeklyBefore=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
get('applyWeekly20261005(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')}),weeklyBefore);
console.log('October 5 sources, dates, preview/API filters, speech units, ordering and idempotence: pass');

// October 12: preview/release separation, tiered prices and condition-specific evaluations.
const beam=models.find(m=>m.id==='reflection-beam');
const mistral4=models.find(m=>m.id==='mistral-large-4-preview');
const haiku55=models.find(m=>m.id==='claude-haiku-5-5');
assert.equal(beam.previewDate,'2026-10-05');assert.equal(beam.releaseDate,'2026-10-16');assert.equal(beam.apiDate,'2026-10-16');
assert.equal(beam.accessType,'open-source-license');assert.equal(beam.license,'Apache-2.0');assert.equal(get('isOpenModel(modelById("reflection-beam"))'),true);
assert.equal(mistral4.previewDate,'2026-10-06');assert.equal(mistral4.apiDate,'2026-10-06');assert.equal(mistral4.releaseDate,null);
assert.equal(mistral4.accessType,'api-only');assert.equal(get('isOpenModel(modelById("mistral-large-4-preview"))'),false);
assert.deepEqual(Array.from(mistral4.apiPricing.rates,r=>r.amount),[0.68,2.09,0.07]);
assert.equal(haiku55.releaseDate,'2026-10-07');assert.equal(haiku55.apiDate,'2026-10-07');assert.equal(haiku55.context,'1M tokens');
assert.deepEqual(Array.from(haiku55.apiPricing.rates.slice(0,4),r=>r.amount),[0.1,0.5,0.5,2.5]);
assert.equal(rows.find(r=>r.modelId===beam.id&&r.benchmark==='aime2026').score,97.8);
assert.equal(rows.find(r=>r.modelId===beam.id&&r.benchmark==='gpqa').score,90.5);
assert.equal(rows.find(r=>r.modelId===haiku55.id&&r.benchmark==='terminal4'&&r.sourceType==='provider-reported').score,39.2);
assert.equal(rows.find(r=>r.modelId===haiku55.id&&r.benchmark==='terminal4'&&r.sourceType==='independent-leaderboard').score,33);
assert.deepEqual(Array.from(rows.filter(r=>r.modelId===haiku55.id&&r.benchmark==='aaIntelligence432'),r=>r.score).sort((a,b)=>a-b),[29,34,38,41,43]);
assert.equal(rows.find(r=>r.modelId===mistral4.id&&r.benchmark==='aaCyberIndexV1').score,50);
assert.equal(rows.filter(r=>r.benchmark==='harveyLabAa11'&&r.cohort==='harvey-lab-aa-v11-20261008').length,9);
assert.equal(rows.filter(r=>r.benchmark==='arena'&&r.cohort==='arena-2026-10-08').length,13);
get('state.route="opensource";state.catalogCategory="all";state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery=""');
assert(get('catalogList().some(m=>m.id==="reflection-beam")'));
assert(!get('catalogList().some(m=>["mistral-large-4-preview","claude-haiku-5-5"].includes(m.id))'));
get('state.route="catalog"');assert.equal(get('catalogList().length'),models.length);
get('state.benchmarkViewMode="artificial-analysis"');
const weekly1210Home=get('benchmarkView()');
assert(weekly1210Home.includes('Claude Haiku 5.5')&&weekly1210Home.includes('Mistral Large 4 Preview'));
assert(weekly1210Home.includes('Muse Wonder Full')&&weekly1210Home.includes('Text Arena · 11월 11일'));
const weekly1210Before=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
get('applyWeekly20261012(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')}),weekly1210Before);
console.log('October 12 releases, tiered pricing, preview filters, provider/AA cohorts and idempotence: pass');

// October 19: official launches, prices, open-source routing and benchmark conditions.
for(const id of ['muse-wonder','muse-wonder-full','muse-spark-open','deepseek-v4-1-flash-1017','nemotron-3-5-bolt-74b-a9b','nemotron-3-5-super-vl-120b-a12b','jais-3-0-9b','jais-3-375b-a23b','meshy-t2-5','gpt-live-1-1','gpt-live-1-1-quip']){
  assert(get('modelById('+JSON.stringify(id)+')'),'missing October 19 model '+id);
}
assert.equal(get('modelById("muse-wonder").apiPricing.rates[1].amount'),4);
assert.equal(get('modelById("muse-wonder").apiPricing.rates[2].amount'),20);
assert.equal(get('modelById("deepseek-v4-1-flash-1017").license'),'MIT');
assert.equal(get('modelById("deepseek-v4-1-flash-1017").apiDate'),'2026-10-17');
assert.equal(get('modelById("muse-spark-open").license'),'Muse Model License');
assert.equal(get('modelById("nemotron-3-5-super-vl-120b-a12b").context'),'1M tokens');
assert.equal(get('modelById("jais-3-375b-a23b").license'),'Apache-2.0');
assert.equal(get('modelById("meshy-t2-5").category'),'3d');
assert.equal(get('modelById("gpt-live-1-1").apiDate'),'2026-11-19');
assert.equal(rows.find(r=>r.modelId==='muse-wonder-full'&&r.benchmark==='aaIntelligence432').score,56);
assert.equal(rows.find(r=>r.modelId==='deepseek-v4-1-flash-1017'&&r.benchmark==='terminal4').score,42.3);
assert.equal(rows.find(r=>r.modelId==='nemotron-3-5-super-vl-120b-a12b'&&r.benchmark==='aaIntelligence432').score,26.5);
assert.equal(rows.find(r=>r.modelId==='reflection-beam'&&r.benchmark==='aaCyberIndexV1').score,34);
assert.equal(rows.find(r=>r.modelId==='reflection-beam'&&r.benchmark==='aaCodingAgent15').score,28);
assert(rows.filter(r=>r.checkedAt==='2026-10-19').every(r=>r.evaluationDate===null&&r.harness&&r.reasoningBudget&&r.tools));
get('state.route="opensource";state.catalogCategory="all";state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery=""');
for(const id of ['muse-spark-open','deepseek-v4-1-flash-1017','nemotron-3-5-bolt-74b-a9b','jais-3-375b-a23b','reflection-beam']){
  assert(get('catalogList().some(m=>m.id==='+JSON.stringify(id)+')'),'open model absent from filter '+id);
}
assert(!get('catalogList().some(m=>m.id==="muse-wonder")'));
get('state.route="catalog"');assert.equal(get('catalogList().length'),models.length,'October open filter leaks into catalogue');
const weekly1910Before=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
get('applyWeekly20261019(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')}),weekly1910Before);
console.log('October 19 launches, pricing, open-source filters, benchmark metadata and idempotence: pass');

// October 23: MiniMax M3.1 Flash official launch, flat pricing and AA reference score.
const m31=models.find(m=>m.id==='minimax-m3-1-flash');
assert(m31,'missing MiniMax M3.1 Flash');
assert.equal(m31.releaseDate,'2026-10-19');assert.equal(m31.apiDate,'2026-10-19');assert.equal(m31.previewDate,null);
assert.equal(m31.accessType,'api-only');assert.equal(get('isOpenModel(modelById("minimax-m3-1-flash"))'),false);
assert.deepEqual(Array.from(m31.apiPricing.rates,r=>r.amount),[0.015,0.15,0.6]);
assert.equal(m31.apiPricing.checkedAt,'2026-10-23');
assert.equal(rows.filter(r=>r.modelId===m31.id).length,6);
assert.equal(rows.find(r=>r.modelId===m31.id&&r.benchmark==='aaIntelligence432').score,43);
assert.equal(rows.find(r=>r.modelId===m31.id&&r.benchmark==='deepSweV11').score,73.7);
assert(rows.filter(r=>r.checkedAt==='2026-10-23').every(r=>r.evaluationDate===null&&r.harness&&r.reasoningBudget&&r.tools));
get('state.route="opensource";state.catalogCategory="all";state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery=""');
assert(!get('catalogList().some(m=>m.id==="minimax-m3-1-flash")'));
get('state.route="catalog"');assert.equal(get('catalogList().length'),models.length);
const weekly2310Before=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
get('applyWeekly20261023(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')}),weekly2310Before);
console.log('October 23 MiniMax M3.1 Flash launch, pricing, AA reference score and idempotence: pass');

// October 26: Kimi hosted release vs future weights, Gemma-derived Nemotron open weights, and fresh benchmark audits.
const k31=models.find(m=>m.id==='kimi-k3-1-pro');
const boltE4=models.find(m=>m.id==='nemotron-3-5-bolt-e4b-4gb');
assert(k31&&boltE4,'missing October 26 models');
assert.equal(k31.releaseDate,'2026-10-23');assert.equal(k31.apiDate,'2026-10-23');assert.equal(k31.weightsDate,null);
assert.equal(k31.plannedWeightsDate,'2026-11-04');assert.equal(k31.accessType,'open-weights');assert.equal(get('isOpenModel(modelById("kimi-k3-1-pro"))'),true); // weights confirmed 2026-12-22
assert.deepEqual(Array.from(k31.apiPricing.rates,r=>r.amount),[2,10,2,0.2,4,20,4,0.2]);
assert.equal(boltE4.releaseDate,'2026-10-23');assert.equal(boltE4.apiDate,'2026-10-23');assert.equal(boltE4.weightsDate,'2026-10-23');
assert.equal(boltE4.accessType,'open-weights');assert.equal(boltE4.license,'OpenMDW-1.1 · Gemma 4 기반 Apache-2.0 조건');
assert.equal(get('isOpenModel(modelById("nemotron-3-5-bolt-e4b-4gb"))'),true);
assert.equal(rows.find(r=>r.modelId===k31.id&&r.benchmark==='terminal4').score,65.7);
assert.equal(rows.find(r=>r.modelId===k31.id&&r.benchmark==='mmmuPro').score,84.1);
assert.equal(rows.find(r=>r.modelId===k31.id&&r.benchmark==='sweMarathon').benchmarkVersion,'SWE-Marathon v1.1');
assert.equal(rows.filter(r=>r.modelId===k31.id).length,27);
assert.equal(rows.filter(r=>r.modelId===boltE4.id).length,20);
assert.deepEqual(Array.from(rows.filter(r=>r.modelId===boltE4.id&&r.benchmark==='multiChallenge'),r=>[r.modelVariant,r.score]),[
  ['BF16 · reasoning',53.1],['Q4_K_M · reasoning',55.6]
]);
assert(rows.filter(r=>r.checkedAt==='2026-10-26').every(r=>r.evaluationDate===null&&r.harness&&r.reasoningBudget&&r.tools));
assert.equal(get('BENCHMARK_SNAPSHOTS.filter(s=>s.id&&s.id.startsWith("review-2026-10-26-")).length'),8);
assert.equal(get('BENCHMARK_SNAPSHOTS.find(s=>s.id==="review-2026-10-26-arena").snapshotDate'),'2026-10-22');
get('state.route="opensource";state.catalogCategory="all";state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery=""');
assert(get('catalogList().some(m=>m.id==="nemotron-3-5-bolt-e4b-4gb")'));
assert(get('catalogList().some(m=>m.id==="kimi-k3-1-pro")'));
get('state.route="catalog"');assert.equal(get('catalogList().length'),models.length);
get('state.route="benchmarks";state.benchmarkViewMode="artificial-analysis"');
const october26DefaultBench=get('benchmarkView()');
assert(october26DefaultBench.includes('Inkling 2 · Terminal 4'));
assert(october26DefaultBench.includes('SOV Transcribe · WER'));
assert(october26DefaultBench.indexOf('Inkling 2 · Terminal 4')<october26DefaultBench.indexOf('LiveCodeBench v6'));
const weekly2610Before=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
get('applyWeekly20261026(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')}),weekly2610Before);
console.log('October 26 Kimi/Nemotron releases, access dates, benchmark cohorts, filters and idempotence: pass');

// October 31: GPT-6.1 Terra, Gemini 4 Carbon, Genie 4, Mistral Large 4 weights, LFM3, Argon GA and AA v5 separation.
const terra=models.find(m=>m.id==='gpt-6-1-terra');
const carbon=models.find(m=>m.id==='gemini-4-carbon');
const genie4=models.find(m=>m.id==='genie-4');
const ml4=models.find(m=>m.id==='mistral-large-4');
assert(terra&&carbon&&genie4&&ml4,'missing October 31 models');
assert.equal(terra.releaseDate,'2026-10-26');assert.equal(terra.apiDate,'2026-10-26');assert.equal(terra.accessType,'api-only');
assert.deepEqual(Array.from(terra.apiPricing.rates,r=>r.amount),[1,5,0.05,1.25,2.5]);
assert.equal(new URL(terra.apiPricing.source).hostname,'developers.openai.com');
assert(get('card(modelById("gpt-6-1-terra")).includes("입력 $1 · 출력 $5")'));
assert.equal(carbon.previewDate,'2026-10-28');assert.equal(carbon.releaseDate,'2026-11-10');assert.equal(carbon.apiDate,'2026-11-10');
assert.equal(carbon.apiPricing.status,'verified');
assert.equal(genie4.category,'world');assert.equal(genie4.releaseDate,null);assert.equal(genie4.previewDate,'2026-10-27');
assert.equal(ml4.weightsDate,'2026-10-29');assert.equal(ml4.accessType,'open-weights');assert(['unverified','reference'].includes(ml4.apiPricing.status)); // official rate still unconfirmed; 2026-12-20 adds a labelled reference price
assert.equal(get('isOpenModel(modelById("mistral-large-4"))'),true);
assert.equal(models.find(m=>m.id==='mistral-large-4-preview').current,false);
assert.equal(get('isOpenModel(modelById("mistral-large-4-preview"))'),false);
const lfm3=models.filter(m=>m.family==='LFM3');
assert.equal(lfm3.length,6);
assert(lfm3.every(m=>m.weightsDate==='2026-10-27'&&m.accessType==='open-weights'&&m.license==='LFM Open License v1.0'));
assert.equal(argon.availabilityUpdateDate,'2026-10-13');
// 2026-12-22: the launch price ended on November 30, so the standard rate is the current one.
assert.deepEqual(Array.from(argon.apiPricing.rates,r=>r.amount),[4,20,0.2]);
assert.deepEqual(Array.from(carbon.apiPricing.rates,r=>r.amount),[4,20,0.2]);
assert.deepEqual(Array.from(models.find(m=>m.id==='gpt-5-6').apiPricing.rates,r=>r.amount),[5,30,0.5,6.25,12.5]);
assert.equal(argon.apiPricing.standardRates,undefined);
const v5=rows.filter(r=>r.benchmark==='aaIntelligenceV5'&&r.cohort==='aa-v5-checked-20261031');
assert.equal(v5.length,7);
assert(v5.every(r=>r.benchmarkVersion.endsWith('v5.0')&&r.cohort==='aa-v5-checked-20261031'));
assert(!rows.some(r=>r.benchmark==='aaIntelligence432'&&r.benchmarkVersion.includes('v5')),'v5 scores leaked into v4.3.2');
assert.equal(v5.find(r=>r.modelId==='gemini-4-carbon').score,59);
assert.equal(rows.find(r=>r.modelId==='gpt-6-1-terra'&&r.benchmark==='terminal4').score,50.3);
assert.equal(rows.find(r=>r.modelId==='gpt-6-1-terra'&&r.benchmark==='aaIntelligence432').score,48);
assert.equal(rows.find(r=>r.modelId==='gemini-4-carbon'&&r.benchmark==='secBenchPro').score,88.2);
assert.equal(rows.filter(r=>r.modelId==='mistral-large-4').length,4);
assert(rows.filter(r=>r.checkedAt==='2026-10-31').every(r=>r.evaluationDate===null&&r.harness&&r.reasoningBudget&&r.tools));
assert.equal(get('BENCHMARK_SNAPSHOTS.filter(s=>s.id&&s.id.startsWith("review-2026-10-31-")).length'),9);
get('state.route="opensource";state.catalogCategory="all";state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery=""');
assert(get('catalogList().some(m=>m.id==="mistral-large-4")'));
assert(get('catalogList().some(m=>m.id==="lfm3-omni-2b")'));
assert(!get('catalogList().some(m=>["gpt-6-1-terra","gemini-4-carbon","genie-4"].includes(m.id))'));
get('state.route="catalog"');assert.equal(get('catalogList().length'),models.length);
get('state.route="benchmarks";state.benchmarkViewMode="artificial-analysis"');
const october31DefaultBench=get('benchmarkView()');
assert(october31DefaultBench.includes('Text Arena · 11월 11일'));
assert(october31DefaultBench.includes('GPT-6 Cyber · ExploitGym'));
assert(october31DefaultBench.indexOf('Terminal-Bench 4.1 · 11월 16일')<october31DefaultBench.indexOf('GPT-6 Cyber · ExploitGym'));
get('state.benchmarkViewMode="registered";state.metric="aaIntelligenceV5";state.benchmarkCohort="aa-v5-checked-20261031";state.benchmarkPage=1');
const v5View=get('benchmarkView()');
assert.equal(v5View.match(/class="bench-model" data-model="([^"]+)"/)[1],'gemini-4-carbon');
assert(!v5View.includes('NaN'));
get('state.benchmarkViewMode="artificial-analysis"');
const weekly3110Before=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
get('applyWeekly20261031(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')}),weekly3110Before);
console.log('October 31 Terra/Carbon/Genie/Mistral/LFM3 releases, Argon GA, AA v5 separation, filters and idempotence: pass');

// November 2: fill official-release gaps and advance the comparable leaderboard snapshot.
const rosalind=models.find(m=>m.id==='gpt-6-rosalind-research');
const particle=models.find(m=>m.id==='particle-1');
const transcribe=models.find(m=>m.id==='nemotron-3-5-transcribe-30b-a4b');
const samPart=models.find(m=>m.id==='sam3d-part');
const vector=models.find(m=>m.id==='ideogram-vector-1');
assert(rosalind&&particle&&transcribe&&samPart&&vector,'missing November 2 gap-fill models');
assert.equal(rosalind.recordType,'configuration');
assert.equal(rosalind.baseModelId,'gpt-6-astra');
assert.equal(rosalind.releaseDate,'2026-10-30');
assert.equal(rosalind.previewDate,'2026-10-30');
assert.equal(rosalind.apiDate,'2026-10-30');
assert.equal(particle.releaseDate,'2026-10-28');
assert.equal(particle.apiDate,'2026-10-28');
assert.equal(particle.weightsDate,null);
assert.deepEqual(Array.from(particle.apiPricing.rates,r=>r.amount),[0.3,0.006,1.2]);
assert.equal(transcribe.releaseDate,'2026-10-28');
assert.equal(transcribe.apiDate,'2026-10-28');
assert.equal(transcribe.weightsDate,'2026-10-28');
assert.equal(transcribe.license,'OpenMDW-1.1');
assert.equal(samPart.region,'China');
assert(samPart.regionTags.includes('China open weights'));
assert.equal(samPart.accessType,'open-weights');
assert.equal(samPart.license,'SAM License · 혼합 제3자 라이선스');
assert.equal(vector.releaseDate,null);
assert.equal(vector.apiDate,'2026-10-28');
assert.equal(vector.accessType,'api-only');
assert.equal(rows.find(r=>r.modelId==='particle-1'&&r.benchmark==='gpqa').score,90.4);
assert.equal(rows.find(r=>r.modelId==='particle-1'&&r.benchmark==='mmluStandard').score,86.08);
assert.equal(rows.find(r=>r.modelId==='particle-1'&&r.benchmark==='deepSWE').reasoningBudget,'max reasoning · 평균 출력 59,580 tokens');
assert.equal(rows.filter(r=>r.modelId===transcribe.id).length,7);
assert(rows.filter(r=>r.modelId===transcribe.id&&r.cohort!=='aa-wer22-20261119').every(r=>r.modelVariant.includes('BF16')&&r.evaluationDate==='2026-10-12'));
assert.equal(rows.find(r=>r.modelId==='gemini-4-carbon'&&r.cohort==='google-carbon-evals-20261028').score,65.2);
const arena1027=rows.filter(r=>r.cohort==='arena-2026-10-27');
assert.equal(arena1027.length,7);
assert.equal(arena1027.find(r=>r.modelId==='gemini-4-carbon').score,1528);
assert.equal(arena1027.find(r=>r.modelId==='gemini-4-carbon').status,'Preliminary');
assert.equal(get('BENCHMARK_SNAPSHOTS.filter(s=>s.id&&s.id.startsWith("review-2026-11-02-")).length'),8);
assert.equal(get('BENCHMARK_SNAPSHOTS.find(s=>s.id==="review-2026-11-02-arena").snapshotDate'),'2026-10-27');
get('state.route="opensource";state.catalogCategory="all";state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery=""');
assert(get('catalogList().some(m=>m.id==="sam3d-part")'));
assert(get('catalogList().some(m=>m.id==="nemotron-3-5-transcribe-30b-a4b")'));
assert(!get('catalogList().some(m=>["gpt-6-rosalind-research","particle-1","ideogram-vector-1"].includes(m.id))'));
get('state.catalogRegion="China";state.catalogAccess="open-weights"');
assert(get('catalogList().some(m=>m.id==="sam3d-part")'));
assert(get('catalogList().every(m=>m.region==="China"&&m.accessType==="open-weights")'));
get('state.route="catalog";state.catalogRegion="Korea";state.catalogAccess="all"');
assert.equal(get('catalogList().length'),13); // 2026-12-25: + Dia 1.6B, Supertonic 3; 2026-12-18: + Konan-Embedding-21
get('state.route="benchmarks";state.benchmarkViewMode="artificial-analysis"');
const november2DefaultBench=get('benchmarkView()');
assert(november2DefaultBench.includes('Text Arena · 11월 11일'));
assert(november2DefaultBench.includes('Fable 5.2 · AA v5.0.1'));
assert(november2DefaultBench.includes('SOV Transcribe · WER'));
assert(november2DefaultBench.indexOf('Terminal-Bench 4.1 · 11월 16일')<november2DefaultBench.indexOf('Inkling 2 · Terminal 4'));
get('state.benchmarkViewMode="registered";state.metric="arena";state.benchmarkCohort="arena-2026-10-27";state.benchmarkPage=1');
const arena1027View=get('benchmarkView()');
assert(arena1027View.includes('1528 Elo'));
assert(arena1027View.includes('4,403표'));
assert(!arena1027View.includes('NaN'));
const weekly0211Before=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
get('applyWeekly20261102(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')}),weekly0211Before);
console.log('November 2 Rosalind/Particle/Nemotron/SAM3D-Part/Vector releases, official snapshots, filters and idempotence: pass');

// November 9: launch-state discipline, regional tags, condition-specific scores and newest-first shortcuts.
for(const id of ['gpt-6-cyber','gpt-image-2-6-sunburst','gpt-image-2-6-flare','gemini-omni-1-2-flash','inkling-2-small','hy4','ripple-65b-preview','kanana-2-v-decide-3b-2611','cosmos-3-nano-transfer-auto','cosmos-3-sim-auto','cosmos-3-sim-transfer','cosmos-3-sim-bimanual','eleven-text-to-sound-v3','muse-specialized-2026-11-06','ampersand-v0-1','arete-27b']) assert(get('modelById('+JSON.stringify(id)+')'),'missing November 9 model '+id);
assert.equal(get('modelById("inkling-2-small").accessType'),'open-source-license');
assert.equal(get('modelById("inkling-2-small").weightsDate'),'2026-11-12');
assert.equal(get('modelById("hy4").accessType'),'api-only');
assert.deepEqual(Array.from(get('modelById("hy4").regionTags')),['China']);
assert.equal(get('modelById("kanana-2-v-decide-3b-2611").accessType'),'custom-license');
assert.deepEqual(Array.from(get('modelById("kanana-2-v-decide-3b-2611").regionTags')),['Korea open weights']);
assert.equal(get('modelById("ripple-65b-preview").releaseDate'),null);
assert.equal(get('modelById("ripple-65b-preview").previewDate'),'2026-11-04');
assert.equal(get('modelById("ampersand-v0-1").releaseDate'),null);
assert.equal(get('modelById("ampersand-v0-1").apiDate'),'2026-11-06');
assert.equal(rows.find(r=>r.modelId==='inkling-2-small'&&r.benchmark==='gpqa').score,93);
assert.equal(rows.find(r=>r.modelId==='inkling-2-small'&&r.benchmark==='mmmuPro').reasoningBudget,'effort 0.99 (xhigh) · max trajectory 1M');
assert.equal(rows.filter(r=>r.modelId==='inkling-2-small'&&r.benchmark==='terminal21Provider').length,2);
assert.equal(rows.filter(r=>r.cohort==='arena-2026-11-08').length,5);
assert.equal(rows.filter(r=>r.cohort==='image-arena-2026-11-08').length,2);
assert.equal(get('BENCHMARK_SNAPSHOTS.filter(s=>s.id&&s.id.startsWith("review-2026-11-09-")).length'),8);
get('state.route="opensource";state.catalogCategory="all";state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery=""');
assert(get('catalogList().some(m=>m.id==="ripple-65b-preview")'));
assert(get('catalogList().some(m=>m.id==="kanana-2-v-decide-3b-2611")'));
assert(get('catalogList().some(m=>m.id==="inkling-2-small")'));
assert(!get('catalogList().some(m=>m.id==="hy4")'));
get('state.route="catalog";state.catalogRegion="China";state.catalogAccess="all"');
assert(get('catalogList().some(m=>m.id==="hy4")'));
get('state.catalogRegion="Korea"');
assert(get('catalogList().some(m=>m.id==="kanana-2-v-decide-3b-2611")'));
get('state.route="benchmarks";state.benchmarkViewMode="artificial-analysis"');
const november9DefaultBench=get('benchmarkView()');
assert(november9DefaultBench.includes('Text Arena · 11월 11일'));
assert(november9DefaultBench.includes('Images 2.6 · Image Arena'));
assert(november9DefaultBench.indexOf('Terminal-Bench 4.1 · 11월 16일')<november9DefaultBench.indexOf('Inkling 2 · Terminal 4'));
get('state.benchmarkViewMode="registered";state.metric="gpqa";state.benchmarkCohort="tml-inkling2-20261105";state.benchmarkPage=1');
assert(get('/93(?:\\.0)?%/.test(benchmarkView())'));
get('applyWeekly20261109(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyModelReview20261118(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(new Set(models.map(m=>m.id)).size,models.length);
assert.equal(new Set(rows.map(r=>[r.modelId,r.benchmark,r.cohort,r.modelVariant||''].join('|'))).size,rows.length);
console.log('November 9 models, access states, regional tags, benchmark conditions, latest shortcuts and idempotence: pass');

// Latest AA snapshot and Gemini Hydrogen stay connected to their original sources.
assert.equal(get('AA_LATEST_20261113.length'),111);
assert.deepEqual(Array.from(rows.filter(r=>r.modelId==='gemini-4-hydrogen'&&r.cohort==='aa-v5-hydrogen-20261113'),r=>r.score).sort((a,b)=>b-a),[54,51,41,27]);
assert(get('aaLatest20261113()').includes('aa-configuration-table'));
assert.equal(get('modelById("gemini-4-hydrogen").releaseDate'),'2026-11-12');

// November 16: new launches, delayed weight milestones and benchmark-version separation.
for(const id of ['claude-fable-5-2','claude-mythos-5-2','muse-ember','scribe-v3','scribe-v3-live','zonos3-mini','sov-transcribe-1','minimax-h3-image','seedream-5-5','gemini-decision-1','qwen4-max-preview','ernie-5-5-flash-preview','longcat-2-5']) {
  assert(get('modelById('+JSON.stringify(id)+')'),'missing November 16 model '+id);
}
assert.equal(get('modelById("claude-mythos-5-2").recordType'),'configuration');
assert.equal(get('modelById("claude-mythos-5-2").baseModelId'),'claude-fable-5-2');
assert.deepEqual(Array.from(get('modelById("claude-fable-5-2").apiPricing.rates'),r=>r.amount),[8,40,16,80]);
assert.equal(get('modelById("qwen4-max-preview").releaseDate'),null);
assert.equal(get('modelById("qwen4-max-preview").previewDate'),'2026-11-11');
assert.equal(get('modelById("ernie-5-5-flash-preview").weightsDate'),null);
assert.equal(get('modelById("ernie-5-5-flash-preview").accessType'),'api-only');
assert.equal(get('modelById("minimax-h3-image").accessType'),'custom-license');
assert.deepEqual(Array.from(get('modelById("minimax-h3-image").regionTags')),['China open weights']);
assert.equal(get('modelById("sov-transcribe-1").baseModelId'),'gemma-4-26b-a4b');
assert.equal(get('modelById("sov-transcribe-1").license'),'Apache-2.0');
assert.equal(get('modelById("longcat-2-5").previewDate'),'2026-09-25');
assert.equal(get('modelById("longcat-2-5").releaseDate'),'2026-11-02');
assert.equal(get('modelById("longcat-2-5").apiDate'),'2026-11-02');
assert.equal(get('modelById("longcat-2-5").weightsDate'),'2026-11-12');
assert.deepEqual(Array.from(rows.filter(r=>r.modelId==='claude-fable-5-2'&&r.cohort==='aa-v501-fable52-20261113'),r=>[r.modelVariant,r.score]),[['high',62],['low',54],['max',65],['medium',56],['xhigh',62]]);
assert.equal(rows.find(r=>r.modelId==='muse-ember'&&r.benchmark==='terminal4').score,40.9);
assert.equal(rows.find(r=>r.modelId==='scribe-v3-live'&&r.benchmark==='fleursSemanticWerReduction').score,44);
assert.equal(rows.find(r=>r.modelId==='sov-transcribe-1'&&r.benchmark==='aaAsrEnglishWer').score,2.28);
assert.equal(rows.find(r=>r.modelId==='zonos3-mini'&&r.benchmark==='ztts2MacroWer').score,6.71);
assert.equal(rows.find(r=>r.modelId==='seedream-5-5'&&r.benchmark==='seedreamSevereTextCorruption').score,0.4);
assert.equal(rows.filter(r=>r.cohort==='terminal41-checked-20261116').length,3);
assert(rows.filter(r=>r.cohort==='terminal41-checked-20261116').every(r=>r.benchmarkVersion.includes('4.1')));
assert(!rows.filter(r=>r.cohort==='terminal41-checked-20261116').some(r=>r.benchmark==='terminal4'));
assert.equal(rows.filter(r=>r.cohort==='arena-2026-11-11').length,4);
assert.equal(get('BENCHMARK_SNAPSHOTS.filter(s=>s.id&&s.id.startsWith("review-2026-11-16-")).length'),8);
get('state.route="opensource";state.catalogCategory="all";state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery=""');
for(const id of ['zonos3-mini','sov-transcribe-1','minimax-h3-image','longcat-2-5']) assert(get('catalogList().some(m=>m.id==='+JSON.stringify(id)+')'),'open model absent '+id);
assert(!get('catalogList().some(m=>["qwen4-max-preview","ernie-5-5-flash-preview","muse-ember"].includes(m.id))'));
get('state.route="catalog";state.catalogRegion="China";state.catalogAccess="all"');
for(const id of ['minimax-h3-image','seedream-5-5','qwen4-max-preview','ernie-5-5-flash-preview','longcat-2-5']) assert(get('catalogList().some(m=>m.id==='+JSON.stringify(id)+')'));
get('state.route="benchmarks";state.benchmarkViewMode="artificial-analysis"');
const november16DefaultBench=get('benchmarkView()');
assert(november16DefaultBench.includes('Terminal-Bench 4.1 · 11월 16일'));
assert(november16DefaultBench.includes('Text Arena · 11월 11일'));
assert(november16DefaultBench.indexOf('Terminal-Bench 4.1 · 11월 16일')<november16DefaultBench.indexOf('Inkling 2 · Terminal 4'));
get('state.benchmarkViewMode="registered";state.metric="terminal41";state.benchmarkCohort="terminal41-checked-20261116";state.benchmarkPage=1');
assert(get('benchmarkView().includes("65.8%")'));
const weekly1611Before=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
get('applyWeekly20261116(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyModelReview20261118(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')}),weekly1611Before);
console.log('November 16 releases, delayed weights, regional/open filters, benchmark versions and idempotence: pass');

// November 18: the new snapshot is visible on both routes and AA-3D uses its own cohort.
const review = get('AA_RELEASE_20261117');
assert.equal(review.models.length,20);
assert.equal(get('modelById("gpt-6-2-astra").apiDate'),'2026-11-17');
assert.deepEqual(Array.from(get('modelById("gpt-6-2-sol").apiPricing.rates'),r=>r.amount),[2,10,0.1,2.5]);
assert.equal(get('modelById("qwen4-max").releaseDate'),'2026-11-16');
assert.equal(get('modelById("qwen4-max-preview").current'),false);
assert(get('isOpenModel(modelById("longcat-video-avatar-1-6"))'));
assert(get('isOpenModel(modelById("runway-praxis-1"))'));
assert(get('isOpenModel(modelById("hy4-flash"))'));
assert.equal(get('modelById("k-exaone-2-5").region'),'Korea');
assert.equal(rows.find(r=>r.modelId==='gpt-6-2-astra'&&r.cohort===review.intelligenceCohort).score,62);
assert.equal(rows.find(r=>r.modelId==='gpt-6-2-sol'&&r.cohort===review.intelligenceCohort).score,57);
get('state.benchmarkViewMode="registered";state.metric="aa3DElo";state.benchmarkCohort="aa-3d-20261117";state.benchmarkPage=1');
assert(get('benchmarkView().includes("1318 Elo")&&benchmarkView().includes("1259 Elo")'));
get('state.benchmarkViewMode="artificial-analysis"');
assert(get('benchmarkView().includes("Intelligence Index <small>v5.1.1</small>")'));
assert(get('benchmarkView().includes("AA-3D · GPT-6.2")'));
// 2026-12-17: AA marks GPT-6.2 Astra deprecated, so the current overview lists GPT-6.3 Astra instead.
assert(get('overview().includes("GPT-6.3 Astra")'));
const november18Before=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
get('applyModelReview20261118(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')}),november18Before);
console.log('November 18 releases, access changes, current Intelligence Index and AA-3D: pass');

// November 19: Neon uses the current overview and ranking while its effort scores retain provenance.
const neon = get('modelById("gemini-4-neon")');
assert.equal(neon.apiDate,'2026-11-18');
assert.deepEqual(Array.from(neon.apiPricing.rates, rate=>rate.amount),[3,15,0.15]);
const neonResults=rows.filter(row=>row.modelId===neon.id);
assert.deepEqual(Array.from(neonResults.filter(row=>row.benchmark==='aaIntelligenceV5'),row=>row.score).sort((a,b)=>b-a),[61,60,55,44]);
assert.equal(neonResults.find(row=>row.benchmark==='aaCodingAgent21').harness,'Antigravity CLI');
assert.equal(get('AA_CURRENT.models[0][0]'),'claude-opus-5-6');
assert.equal(get('AA_CURRENT.models[3][0]'),'gemini-4-neon');
assert.equal(get('AA_CURRENT.models.length'),20);
assert.equal(get('AA_CURRENT.version'),'v5.1.1');
assert.equal(get('AA_CURRENT.models[2][0]'),'gpt-6-3-astra');
const currentIndex=get('aaLatestModelReview()');
assert(currentIndex.includes('v5.1'));
assert(currentIndex.includes('GPT-6.3 Astra')&&currentIndex.includes('61'));
assert(currentIndex.indexOf('Claude Fable 5.2')<currentIndex.indexOf('GPT-6.3 Astra'));
assert(currentIndex.indexOf('GPT-6.3 Astra')<currentIndex.indexOf('Gemini 4 Neon'));
assert(currentIndex.includes('<colgroup><col class="intelligence-model"><col class="intelligence-effort"><col class="intelligence-score"></colgroup>'));
assert(!currentIndex.includes('aa-current-table'),'current table must not use archive column widths');
assert(!currentIndex.includes('GPT-6.2 Astra'),'AA lists GPT-6.2 Astra as deprecated on 2026-12-17');
assert(currentIndex.indexOf('Gemini 4 Neon')<currentIndex.indexOf('Gemini 4 Carbon'));
assert(get('overview()').includes('<h1>모델 개요</h1>'));
// The overview's 최근 출시 strip follows the catalog's newest-first order, so a
// new catalog entry shows up there without touching the overview code.
{
  const overviewHtml=get('overview()');
  const shown=[...overviewHtml.matchAll(/class="release-card" type="button" data-model="([^"]+)"/g)].map(m=>m[1]);
  const cutoff=[String(get('UPDATED_AT')).slice(0,10),get('kstToday()')].sort().pop();
  const expected=models.filter(m=>m.date&&m.date<=cutoff).sort((a,b)=>b.date.localeCompare(a.date)||a.name.localeCompare(b.name)).slice(0,8).map(m=>m.id);
  assert.equal(JSON.stringify(shown),JSON.stringify([...expected]),'overview releases must be the newest catalog entries');
  get('state.catalogCategory="all";state.catalogRegion="all";state.catalogAccess="all";state.catalogQuery="";state.catalogSort="latest"');
  assert.equal(JSON.stringify(get('catalogList().slice(0,8).map(m=>m.id)')),JSON.stringify(shown),'overview and catalog agree on the newest releases');
}
assert(get('overview()').includes('data-model="gemini-4-neon"'));
const november19Before=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
get('applyNeon20261119(MODELS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')}),november19Before);
console.log('November 19 Neon, score provenance and independent ranking columns: pass');

// Updated benchmarks are independently addressable and selected by default for their metric.
const refreshBoards = get('CURRENT_BENCHMARKS');
assert.equal(refreshBoards.length,14);
assert(refreshBoards.every(board=>rows.filter(row=>row.cohort===board.cohort).length===board.entries.length));
assert(get('benchmarkCurrentLinks().includes("code-arena-index-20261118")'));
assert(get('benchmarkCurrentLinks().includes("vals-science-20261221")')); // refreshed 2026-12-22
get('state.benchmarkViewMode="registered";state.metric="terminal41";state.benchmarkCohort="";state.benchmarkPage=1');
const terminalView=get('benchmarkView()');
assert(terminalView.includes('68.2%')&&terminalView.includes('Codex'));
assert(terminalView.includes('Terminal-Bench 4.1 · 공식 보드'));
assert.equal(rows.find(row=>row.cohort==='terminal41-aa-neon-20261118').rankMode,'reference');
get('state.metric="imageArena";state.benchmarkCohort=""');
assert(get('benchmarkView().includes("LMArena Text-to-Image Arena · 2026-12-16")'),'image arena opens on the newest board');
get('state.metric="imageArena";state.benchmarkCohort="image-arena-2026-11-16"');
assert(get('benchmarkView().includes("1410 Elo")'));
get('state.metric="aaWer22";state.benchmarkCohort=""');
const werCurrent=get('benchmarkView()');
assert(werCurrent.includes('낮을수록 좋음')&&werCurrent.indexOf('1.67%')<werCurrent.indexOf('1.87%'),'newest WER board sorts ascending');
get('state.metric="aaWer22";state.benchmarkCohort="aa-wer22-20261119"');
const werView=get('benchmarkView()');
assert(werView.includes('낮을수록 좋음'));
assert(werView.indexOf('1.9%')<werView.indexOf('3.4%'));
get('state.metric="valsIndex";state.benchmarkCohort=""');
assert(get('benchmarkView().includes("70.87%")'));
const beforeBenchRefresh=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
get('applyBenchmarkRefresh20261119(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')}),beforeBenchRefresh);
console.log('Current benchmark navigation, complete cohorts, source provenance and rank ordering: pass');

// November 23: model/API/weight milestones, license classes, regions and current cohorts.
for(const id of ['inkling-2-mini','tml-d24-varloop-research','mai-code-2','mai-code-2-flash','mai-image-2-7','mai-image-2-7-flash','mai-realtime-1','mai-cyber-2-flash','microsoft-decision-1-1','d1-2','d1-2-ultra','bison-1','groundhog-1','wemm-video-2b','wemm-video-4b','wemm-video-9b','wemm-video-35b-a3b','embeddinggemma-2'])assert(get('modelById('+JSON.stringify(id)+')'),'missing November 23 entry '+id);
assert.equal(get('modelById("hy4-flash").weightsDate'),'2026-11-20');
assert.equal(get('modelById("hy4-flash").accessType'),'custom-license');
assert.equal(get('modelById("mai-cyber-2-flash").apiDate'),null);
assert.equal(get('modelById("mai-code-2-flash").previewDate'),'2026-11-17');
assert.equal(get('modelById("embeddinggemma-2").releaseDate'),'2026-10-06');
assert.equal(get('modelById("wemm-video-35b-a3b").regionTags[0]'),'China open weights');
assert.equal(rows.find(row=>row.cohort==='terminal41-checked-20261123').reasoningBudget,'Xhigh · 3.2B total tokens');
assert.equal(rows.find(row=>row.cohort==='arena-2026-11-22').score,1539);
assert(rows.filter(row=>row.checkedAt==='2026-11-23').every(row=>row.harness&&row.tools&&row.reasoningBudget&&row.benchmarkVersion));
get('state.route="opensource";state.catalogCategory="all";state.catalogRegion="China";state.catalogAccess="all";state.catalogQuery=""');
assert(get('catalogList().some(m=>m.id==="wemm-video-9b")'));
assert(get('catalogList().some(m=>m.id==="hy4-flash")'));
get('state.route="catalog";state.catalogRegion="Korea"');
assert(get('catalogList().some(m=>m.region==="Korea")'));
const weekly2311Before=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
get('applyWeekly20261123(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')}),weekly2311Before);
console.log('November 23 models, milestones, licenses, regional filters, benchmark conditions and idempotence: pass');

// November 30: seven-day releases, regional/open classifications and fresh benchmark cohorts.
for(const id of ['glm-5-4','mimo-v2-6-flash-mopd','raon-1-mini','solar-mini-4-5-preview','solar-pro-4-contributor','openai-healthcare-config','nemotron-labs-image-30b-a3b','magi-2','amazon-transcribe-turbo','mellum2-1-instruct','ming-image-0-2-design','lingsante-3-1-air-vl','wemm-ecom-0-8b','wemm-ecom-2b','wemm-ecom-4b','wemm-ecom-9b','wemm-ecom-35b-a3b','sensenova-roborsi-27b','foxbrain-v2-1','ideogram-4-6'])assert(get('modelById('+JSON.stringify(id)+')'),'missing November 30 entry '+id);
assert.equal(get('modelById("solar-mini-4-5-preview").releaseDate'),null);
assert.equal(get('modelById("solar-mini-4-5-preview").previewDate'),'2026-11-24');
assert.equal(get('modelById("glm-5-4").apiDate'),'2026-12-02');
assert.equal(get('modelById("glm-5-4").weightsDate'),'2026-12-23');
assert.equal(get('modelById("raon-1-mini").accessType'),'open-source-license');
assert.equal(get('modelById("nemotron-labs-image-30b-a3b").accessType'),'custom-license');
assert.equal(get('modelById("openai-healthcare-config").recordType'),'configuration');
assert.equal(get('modelById("ideogram-4-6").releaseDate'),'2026-11-19');
assert.equal(rows.filter(row=>row.cohort==='terminal41-official-20261130').length,13);
assert.equal(rows.find(row=>row.cohort==='terminal41-official-20261130'&&row.modelId==='copilot-fusion').score,71.2);
assert.equal(rows.find(row=>row.modelId==='raon-1-mini'&&row.benchmark==='aime2026').score,96.7);
assert.equal(rows.find(row=>row.modelId==='mellum2-1-instruct'&&row.benchmark==='liveCodeBenchV6').score,53.7);
assert(rows.filter(row=>row.checkedAt==='2026-11-30').every(row=>row.harness&&row.tools&&row.reasoningBudget&&row.benchmarkVersion));
assert.equal(get('BENCHMARK_SNAPSHOTS.filter(s=>s.id&&s.id.startsWith("review-2026-11-30-")).length'),8);
get('state.route="opensource";state.catalogCategory="all";state.catalogRegion="China";state.catalogAccess="all";state.catalogQuery=""');
for(const id of ['mimo-v2-6-flash-mopd','ming-image-0-2-design','lingsante-3-1-air-vl','wemm-ecom-9b','sensenova-roborsi-27b'])assert(get('catalogList().some(m=>m.id==='+JSON.stringify(id)+')'));
assert(get('catalogList().some(m=>m.id==="glm-5-4")'));
get('state.route="catalog";state.catalogRegion="Korea";state.catalogAccess="all"');
for(const id of ['raon-1-mini','solar-mini-4-5-preview','solar-pro-4-contributor'])assert(get('catalogList().some(m=>m.id==='+JSON.stringify(id)+')'));
get('state.route="benchmarks";state.benchmarkViewMode="registered";state.metric="terminal41";state.benchmarkCohort="";state.benchmarkPage=1');
assert(get('benchmarkView().includes("68.2%")&&benchmarkView().includes("Codex")'));
const weekly3011Before=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
get('applyWeekly20261130(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')}),weekly3011Before);
console.log('November 30 releases, date states, regional/open filters, fresh benchmark cohorts and idempotence: pass');

// December 7: release milestones, regional/access labels and condition-separated current boards.
for(const id of ['qwen4-35b-a3b','minimax-m4','step-5','gpt-6-2-cyber','flux-3-1-image','mistral-crash-dynamics','dr-tulu2-4b','olmicro-275m-base','olmicro-2-7b-base','molmoweb2-4b','molmoweb2-27b','fish-audio-s3-pro','fish-transcribe-stream-2','fish-transcribe-2-pro','haru-122b-a10b-preview','seed-audio-1-5','solar-mini-4-5','motubrain2-base','motubrain2-nano-base','vidu-s3-avatar','vidu-s3-editing','vidu-s3-game'])assert(get('modelById('+JSON.stringify(id)+')'),'missing December 7 entry '+id);
assert.equal(get('modelById("qwen4-35b-a3b").releaseDate'),'2026-12-04');
assert.equal(get('modelById("qwen4-35b-a3b").apiDate'),'2026-12-04');
assert.equal(get('modelById("qwen4-35b-a3b").weightsDate'),'2026-12-04');
assert.equal(get('modelById("qwen4-35b-a3b").accessType'),'open-source-license');
assert.equal(get('modelById("minimax-m4").weightsDate'),null);
assert.equal(get('modelById("gpt-6-2-cyber").releaseDate'),'2026-12-21'); // previewed 12-01, launched 12-21
assert.equal(get('modelById("vidu-s3-game").weightsDate'),null);
assert.equal(get('modelById("haru-122b-a10b-preview").releaseDate'),null);
assert.equal(get('modelById("solar-mini-4-5-preview").current'),false);
assert.equal(get('modelById("solar-mini-4-5").regionTags[0]'),'Korea');
assert.equal(get('modelById("gemini-4-argon").routingDate'),'2026-12-15');
assert.equal(get('modelById("glm-5-4").apiDate'),'2026-12-02');
assert.equal(rows.filter(row=>row.cohort==='terminal41-official-20261205').length,15);
assert.equal(rows.find(row=>row.cohort==='terminal41-official-20261205'&&row.modelId==='glm-5-4').officialRank,31);
assert.equal(rows.find(row=>row.cohort==='terminal41-official-20261205'&&row.modelId==='amazon-ergo-1-0').officialRank,42);
assert.equal(rows.filter(row=>row.cohort==='arena-text-pareto-checked-20261207').length,6);
assert.equal(rows.find(row=>row.modelId==='qwen4-35b-a3b'&&row.cohort==='qwen4-provider-20261204'&&row.benchmark==='gpqa').score,86.9);
assert.equal(rows.find(row=>row.modelId==='step-5'&&row.cohort==='step5-provider-20261201'&&row.benchmark==='terminal41').score,44.4);
assert.equal(get('BENCHMARK_SNAPSHOTS.filter(s=>s.id&&s.id.startsWith("review-2026-12-07-")).length'),8);
// 2026-12-17 shortcuts lead with the full AA board; the December Terminal-Bench board stays listed.
assert.equal(get('CURRENT_BENCHMARKS_ACTIVE[0].cohort'),'aa-v511-20270101');
assert(get('CURRENT_BENCHMARKS_ACTIVE.some(b=>b.cohort==="terminal41-official-20261228")'));
assert(rows.filter(row=>row.checkedAt==='2026-12-07').every(row=>row.harness&&row.tools&&row.reasoningBudget&&row.benchmarkVersion));
get('state.route="opensource";state.catalogCategory="all";state.catalogRegion="China";state.catalogAccess="all";state.catalogQuery=""');
for(const id of ['qwen4-35b-a3b','motubrain2-base','motubrain2-nano-base'])assert(get('catalogList().some(m=>m.id==='+JSON.stringify(id)+')'));
assert(!get('catalogList().some(m=>m.id==="minimax-m4")'));
get('state.route="catalog";state.catalogRegion="Korea";state.catalogAccess="all"');
assert(get('catalogList().some(m=>m.id==="solar-mini-4-5")'));
get('state.route="benchmarks";state.benchmarkViewMode="registered";state.metric="terminal41";state.benchmarkCohort="";state.benchmarkPage=1');
const decemberTerminalHtml=get('benchmarkView()')+(get('state.benchmarkPage=2'),get('benchmarkView()'));
assert(decemberTerminalHtml.includes('68.2%')&&decemberTerminalHtml.includes('GPT-6.3 Astra'));
const weekly0712Before=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')});
get('applyWeekly20261207(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS')}),weekly0712Before);
console.log('December 7 releases, milestone dates, regional/open filters, current boards and idempotence: pass');

// December 15: Astra 6.3 detail fields, December 14 releases, refreshed official boards and AI history.
for(const id of ['gpt-6-3-astra','deepseek-v4-1-flash-1214','fish-audio-realtime1-mini-thinker','fish-audio-realtime1-mini-atd','minimax-m4-highspeed','suno-v6-1','suno-v6-1-wild','kling-4-5-preview','seed3d-3-0','sensenova-6-9-flash','inkling-2-mini-base','mai-code-2-1','nanbeige4-3-3b','dexter-1-0-8b','agnes-video-3-0-preview'])assert(get('modelById('+JSON.stringify(id)+')'),'missing December 15 entry '+id);
assert.equal(get('modelById("gpt-6-3-astra").context'),'1,050,000 · 최대 입력 922,000 · 최대 출력 128,000 · 지식 컷오프 2026-05-18');
assert.deepEqual(Array.from(get('modelById("gpt-6-3-astra").apiPricing.rates'),rate=>rate.amount),[8,0.4,10,40,16,0.8,60]);
assert.equal(get('modelById("gpt-6-3-astra").apiPricing.status'),'verified');
assert(get('modelById("gpt-6-3-astra").sources.length>=5'));
assert.equal(get('modelById("gpt-6-3-astra").benchmarkReview.aaStatus'),'verified');
assert.equal(get('modelById("deepseek-v4-1-flash-1214").license'),'MIT');
assert.equal(get('modelById("deepseek-v4-1-flash-1214").weightsDate'),'2026-12-14');
assert.equal(get('modelById("deepseek-v4-1-flash-1214").accessType'),'open-source-license');
assert.equal(get('modelById("fish-audio-realtime1-mini-thinker").accessType'),'custom-license');
assert.equal(get('modelById("fish-audio-realtime1-mini-thinker").params'),'35B total · 3B active (Qwen3.5-35B-A3B 기반)');
assert.equal(get('modelById("minimax-m4-highspeed").apiPricing.rates[0].amount'),1.6);
assert.equal(get('modelById("kling-4-5-preview").releaseDate'),null);
assert.equal(get('modelById("kling-4-5-preview").previewDate'),'2026-12-14');
assert.equal(get('modelById("mai-code-2-1").releaseDate'),null);
assert.equal(get('modelById("inkling-2-mini-base").license'),'Apache-2.0');
assert.equal(get('modelById("sensenova-6-9-flash").accessType'),'api-only');
assert.equal(get('modelById("suno-v6-1-wild").category'),'music');
assert.equal(get('modelById("seed3d-3-0").category'),'3d');
assert.equal(get('modelById("nanbeige4-3-3b").regionTags[0]'),'China open weights');
assert.equal(rows.filter(row=>row.cohort==='openai-gpt63-launch-20261211').length,35);
assert.equal(rows.find(row=>row.modelId==='claude-fable-5-2'&&row.cohort==='openai-gpt63-launch-20261211'&&row.benchmark==='valsCodeMigration11').score,85.8);
assert.equal(rows.find(row=>row.modelId==='gpt-6-3-astra'&&row.cohort==='openai-gpt63-launch-20261211'&&row.benchmark==='harveyLegalAa11').score,17.5);
assert.equal(rows.find(row=>row.modelId==='gemini-4-neon'&&row.cohort==='openai-gpt63-launch-20261211'&&row.benchmark==='juliusDeepFinance'),undefined);
assert.equal(rows.filter(row=>row.cohort==='terminal41-official-20261214').length,25);
assert.equal(rows.find(row=>row.cohort==='terminal41-official-20261214'&&row.modelId==='gpt-6-3-astra').officialRank,2);
assert.equal(rows.find(row=>row.cohort==='terminal41-official-20261214'&&row.modelId==='gpt-6-3-astra').score,68.2);
assert.equal(rows.find(row=>row.cohort==='terminal41-official-20261214'&&row.modelId==='copilot-fusion').officialRank,1);
assert.equal(rows.filter(row=>row.cohort==='code-arena-webdev-20261214').length,15);
assert.equal(rows.find(row=>row.cohort==='code-arena-webdev-20261214'&&row.modelId==='gpt-6-3-astra').uncertainty,22);
assert.equal(rows.find(row=>row.cohort==='code-arena-webdev-20261214'&&row.modelId==='mai-code-2-1').score,1726);
assert.equal(rows.filter(row=>row.cohort==='aa-v502-checked-20261215').length,20);
assert.equal(rows.find(row=>row.cohort==='aa-v502-checked-20261215'&&row.modelId==='gpt-6-3-astra').score,64);
assert.equal(rows.filter(row=>row.cohort==='aa-v502-astra-20261215').length,6);
assert.equal(rows.find(row=>row.cohort==='aa-v502-astra-20261215'&&row.modelVariant==='Persistent').score,63);
assert.equal(rows.filter(row=>row.cohort==='deepseek-v4-1-flash-1214-20261214').length,30);
assert.equal(rows.find(row=>row.cohort==='deepseek-v4-1-flash-1214-20261214'&&row.modelId==='deepseek-v4-1-flash-1214'&&row.benchmark==='terminal41').score,61.1);
assert.equal(rows.find(row=>row.cohort==='deepseek-v4-1-flash-1214-20261214'&&row.modelId==='deepseek-v4-1-flash-1214'&&row.benchmark==='osworld21').score,83.3);
assert.equal(rows.find(row=>row.benchmark==='aaS2Sv21'&&row.modelId==='fish-audio-realtime1-mini-thinker').officialRank,5);
assert.equal(get('BENCHMARK_SNAPSHOTS.filter(s=>s.id&&s.id.startsWith("review-2026-12-15-")).length'),7);
assert.equal(rows.find(row=>row.cohort==='terminal41-official-20261212'&&row.modelId==='gpt-6-3-astra').score,71.72);
const codingRows=get('finderEvidence(FINDER_TASKS.find(t=>t.id==="coding")).rows');
assert(codingRows.some(x=>x.m.id==='gpt-6-3-astra'&&x.r&&x.r.cohort==='terminal41-official-20261228'));
assert(codingRows.some(x=>x.m.id==='gpt-6-3-astra'&&x.r&&Math.abs(x.r.score-68.2)<0.001));
assert(codingRows.some(x=>x.m.id==='deepseek-v4-1-flash-1214'&&x.r?.score===57));
get('state.route="benchmarks";state.benchmarkViewMode="registered";state.metric="terminal41";state.benchmarkCohort="";state.benchmarkPage=1');
assert(get('benchmarkView()').includes('68.2%'));
assert(get('benchmarkView()').includes('Terminal-Bench 4.1 · 공식 보드'));
get('state.benchmarkViewMode="artificial-analysis"');
const homeAfter=get('benchmarkView()');
assert(homeAfter.includes('Intelligence Index v5.1'));
assert(homeAfter.indexOf('Claude Fable 5.2')<homeAfter.indexOf('GPT-6.3 Astra'));
assert(homeAfter.includes('AA Intelligence Index v5.1'));
assert(get('JSON.stringify(HISTORY.filter(h=>h.date&&h.date.startsWith("2026.")).map(h=>h.date))').includes('2026.12.11'));
assert(get('HISTORY.some(h=>h.title.includes("GPT-6.3 Astra"))'));
assert(get('HISTORY.some(h=>h.title.includes("DeepSeek"))'));
// 2025 milestones: at least 20 events, each with an official https source, kept in date order.
{
  const y25=get('HISTORY.filter(h=>String(h.date).startsWith("2025."))');
  assert(y25.length>=20,'2025 history is too thin: '+y25.length);
  assert(y25.every(h=>h.source.startsWith('https://')&&h.title&&h.text&&h.impact&&h.era&&h.tag));
  assert(y25.every((h,i,a)=>!i||a[i-1].date<=h.date),'2025 history must stay in date order');
  assert.equal(get('applyHistory2025(HISTORY),HISTORY.filter(h=>String(h.date).startsWith("2025.")).length'),y25.length,'applyHistory2025 must be idempotent');
}
const december15Before=JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS'),aa:get('AA_CURRENT.models')});
get('applyWeekly20261215(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
get('applyAaCurrent20261215(MODELS,METRICS,BENCHMARK_ROWS,BENCHMARK_SNAPSHOTS)');
assert.equal(JSON.stringify({models,rows,snapshots:get('BENCHMARK_SNAPSHOTS'),aa:get('AA_CURRENT.models')}),december15Before);
console.log('December 15 Astra details, December 14 releases, refreshed boards and AI history: pass');

// Live search keeps the focused input mounted and filters only after typing or composition settles.
const searchHandlers = new Map();
const historyCountNode = {textContent:''};
const historyResultsNode = {innerHTML:''};
const catalogCountNode = {innerHTML:''};
const catalogResultsNode = {innerHTML:''};
const catalogBadge = {textContent:''};
const catalogCategoryButton = {
  dataset:{catalogCategory:'all'},
  querySelector(selector) {
    assert.equal(selector, '.number');
    return catalogBadge;
  },
};
const historyTabBadge = {textContent:''};
const historyPeriodTab = {
  dataset:{historyPeriod:'all'},
  querySelector(selector) {
    assert.equal(selector, '.number');
    return historyTabBadge;
  },
};
const searchNodes = new Map([
  ['#historyCount',historyCountNode], ['#historyResults',historyResultsNode],
  ['#content .banner-count',catalogCountNode], ['#catalogResults',catalogResultsNode],
]);
let pendingSearch;
context.document = {
  addEventListener:(type,callback) => searchHandlers.set(type,callback),
  querySelector(selector) {
    assert(searchNodes.has(selector), 'live search unexpectedly redraws the page: '+selector);
    return searchNodes.get(selector);
  },
  querySelectorAll(selector) {
    if (selector === '#content [data-history-period]') return [historyPeriodTab];
    assert.equal(selector, '#content [data-catalog-category]');
    return [catalogCategoryButton];
  },
};
context.window.addEventListener = () => {};
context.setTimeout = callback => { pendingSearch = callback; return 1; };
context.clearTimeout = () => { pendingSearch = undefined; };
get('bind()');

get('Object.assign(state,{route:"catalog",catalogCategory:"all",catalogRegion:"all",catalogAccess:"all",catalogPage:2})');
const catalogInput = {id:'catalogSearch',value:'M',isConnected:true};
searchHandlers.get('input')({target:catalogInput});
const firstSearch = pendingSearch;
catalogInput.value = 'MAI Transcribe 2.5';
searchHandlers.get('input')({target:catalogInput});
assert.notEqual(pendingSearch, firstSearch);
assert.equal(catalogResultsNode.innerHTML, '');
pendingSearch();
assert(catalogResultsNode.innerHTML.includes('MAI Transcribe 2.5'));
assert.equal(Number(catalogBadge.textContent), get('catalogList().length'));
assert.equal(get('state.catalogPage'), 1);

get('Object.assign(state,{route:"history",historyQuery:"",historyPeriod:"all",historyEra:"all"})');
const historyInput = {id:'historySearch',value:'ㄷ',isConnected:true};
searchHandlers.get('compositionstart')({target:historyInput});
searchHandlers.get('input')({target:historyInput,isComposing:true});
assert.equal(pendingSearch, undefined);
assert.equal(get('state.historyQuery'), '');
historyInput.value = '딥러닝';
searchHandlers.get('compositionend')({target:historyInput});
pendingSearch();
assert.equal(get('state.historyQuery'), '딥러닝');
assert.equal(historyCountNode.textContent, get('historyList().length')+'개 사건');
assert(historyResultsNode.innerHTML.includes('hx-row'));
assert.equal(Number(historyTabBadge.textContent), get('historyList().length'), 'era tab counts follow the search');

const resultsBeforeNavigation = historyResultsNode.innerHTML;
historyInput.value = '';
searchHandlers.get('input')({target:historyInput});
historyInput.isConnected = false;
pendingSearch();
assert.equal(historyResultsNode.innerHTML, resultsBeforeNavigation, 'detached input must not refresh a new page');
console.log('Search typing, composition, counts and detached input handling: pass');

// December 17: full-board packs, the main benchmark hub and robotics.
const dec17=allRows.filter(r=>r.checkedAt==='2026-12-17');
assert(dec17.length>9000,'dated packs register the full boards');
const sourceTypes=new Set(['independent-leaderboard','provider-reported','paper-aggregate','provider-cited-independent','official-leaderboard']);
for(const r of dec17){
  assert(r.cohort&&r.benchmarkVersion&&r.harness&&r.tools&&r.reasoningBudget,'incomplete 2026-12-17 row: '+r.modelId+' '+r.benchmark);
  assert(/^https:\/\//.test(r.source),'source must be a URL: '+r.cohort);
  assert(sourceTypes.has(r.sourceType),'unknown source type: '+r.cohort+' '+r.sourceType);
  assert(['official','reported','reference'].includes(r.rankMode),'rank mode: '+r.cohort);
  assert(Number.isFinite(r.score),'score: '+r.cohort+' '+r.modelId);
  assert(metrics[r.benchmark],'metric missing: '+r.benchmark);
}
// AA's own rank order on the full Intelligence Index board: unique ranks, never a better rank for a lower score.
const aaFull=dec17.filter(r=>r.cohort==='aa-v502-full-20261217').sort((a,b)=>a.officialRank-b.officialRank);
assert(aaFull.length>=100);
assert.equal(new Set(aaFull.map(r=>r.officialRank)).size,aaFull.length);
assert(aaFull.every((r,i)=>i===0||aaFull[i-1].score>=r.score),'AA rank order follows the score');
// Paper aggregates are reference values and never ranked as an official board.
assert(dec17.filter(r=>r.sourceType==='paper-aggregate').every(r=>r.rankMode==='reference'));
for(const k of ['aaBlendedPrice','aaFirstAnswerToken','vectaraHallucination','aaWer22'])assert.equal(metrics[k].direction,'lower',k);
// Packs are order-safe: applying them again changes nothing.
const packsBefore=JSON.stringify({rows:get('BENCHMARK_ROWS'),entries:get('BENCH_ENTRIES')});
for(const call of CURRENT_PACKS)get(call);
assert.equal(JSON.stringify({rows:get('BENCHMARK_ROWS'),entries:get('BENCH_ENTRIES')}),packsBefore);
// Robotics: catalog category, research-only access label, finder evidence and benchmark domain.
assert.equal(models.filter(m=>m.category==='robotics').length,72); // 2026-12-31: + Xiaomi-Robotics-2; 2026-12-30: + ETA-RL-27B, Hy4-Hypa
assert.equal(get('accessKindLabel(modelById("pi-0-7"))'),get('ACCESS_KIND_LABELS["research-only"]'));
assert(!get('isOpenModel({accessType:"research-only",access:""})'));
const robotTask=get('finderEvidence(FINDER_TASKS.find(t=>t.id==="robotics")).rows');
assert(robotTask.length===72&&robotTask.some(x=>x.r&&x.r.cohort==='robolab120-20261217'));
for(const k of ['roboArena','roboChallengeTable30V2','roboLab120','liberoAvg','behaviorChallenge2026'])assert.equal(get('metricDomain('+JSON.stringify(k)+')'),'robotics',k);
// Hub: every curated card resolves, shows only its own cohort and one entry per model.
const hub=get('hubBoards()');
assert.equal(hub.length,get('MAIN_BENCHMARKS.length'),'every main benchmark resolves to a board');
for(const b of hub){
  assert(b.list.length>=3,'thin hub card: '+b.spec.metric);
  assert(b.list.every(x=>x.r.cohort===b.group.id&&x.r.benchmark===b.metric.key),'card mixes cohorts: '+b.spec.metric);
  assert.equal(new Set(b.list.map(x=>x.m.id)).size,b.list.length,'card repeats a model: '+b.spec.metric);
}
get('state.route="benchmarks";state.benchmarkViewMode="hub";state.benchDomain="all"');
const hubHtml=get('benchmarkView()');
for(const text of ['로보틱스','RoboArena','안전 · 보안','속도 · 비용','AA Intelligence Index v5.1','논문 집계'])assert(hubHtml.includes(text),'hub misses '+text);
get('state.benchDomain="robotics"');
const robotHub=get('benchmarkView()');
assert(robotHub.includes('RoboChallenge Table30 V2')&&!robotHub.includes('bench-domain-title-coding'));
get('state.benchDomain="all";state.benchmarkViewMode="registered";state.metric="roboArena";state.benchmarkCohort="";state.benchmarkPage=1');
assert(get('benchmarkView()').includes('RoboArena'));
console.log('December 17 packs, hub, robotics and order safety: pass');

// December 18: AA boards that changed since 12-17, the full Decision Index and eight new records.
const dec18=allRows.filter(r=>r.checkedAt==='2026-12-18');
assert(dec18.length>1200,'2026-12-18 packs register the changed boards');
for(const r of dec18){
  assert(r.cohort&&r.benchmarkVersion&&r.harness&&r.tools&&r.reasoningBudget,'incomplete 2026-12-18 row: '+r.modelId+' '+r.benchmark);
  assert(/^https:\/\//.test(r.source)&&sourceTypes.has(r.sourceType)&&Number.isFinite(r.score),'2026-12-18 row: '+r.cohort);
}
// A refreshed board is a new cohort next to the 12-17 one, never an overwrite.
for(const [key,old,fresh] of [['aaS2Sv21','aa-aaspeechtospeechindex-20261217','aa-aaspeechtospeechindex-20261218'],['aaBriefcase11','aa-aabriefcase-20261217','aa-aabriefcase-20261218'],['tauVoice20','aa-aas2stauvoice2-20261217','aa-aas2stauvoice2-20261218']]){
  assert(allRows.some(r=>r.benchmark===key&&r.cohort===old),'12-17 board kept: '+key);
  assert(allRows.some(r=>r.benchmark===key&&r.cohort===fresh),'12-18 board added: '+key);
}
// AA's own ranks on the official speech boards stay unique and follow the score.
for(const cohort of ['aa-aaspeechtospeechindex-20261218','aa-aas2stauvoice2-20261218','aa-aaspeechagentarena-20261218']){
  const b=dec18.filter(r=>r.cohort===cohort).sort((a,c)=>a.officialRank-c.officialRank);
  assert.equal(new Set(b.map(r=>r.officialRank)).size,b.length,cohort);
  assert(b.every((r,i)=>i===0||b[i-1].score>=r.score),'rank order: '+cohort);
}
// The full Decision Index: 39 contestants, Koa Decisions (Preview) on top, AA's rounded display.
const decision=dec18.filter(r=>r.cohort==='aa-aadecisionv21-20261218').sort((a,b)=>b.score-a.score);
assert.equal(decision.length,39);
assert.equal(decision[0].modelId,'koa-decisions-preview');
assert.equal(decision[0].scoreText,'81');
assert.equal(metrics.aaDecisionTaskMs.direction,'lower');
for(const k of ['aaPaperclip','evalsafeOnetAa','when2CallAa','aaOmniscienceDecision11','hleMultiChoice11','aaSymmetry11'])
  assert.equal(dec18.filter(r=>r.benchmark===k).length,39,k);
// New records: official card sources for the six releases, AA-listed records stay "source-check" without dates.
for(const id of ['telegram-tinyasr','dots-scribe','konan-embedding-21','caramel-2','loyal-6gb','amphionlive-voicecontrol-9b']){
  const m=get('modelById('+JSON.stringify(id)+')');
  assert(m&&m.sourceStatus==='official'&&/^https:\/\/huggingface\.co\//.test(m.source)&&m.weightsDate,id);
  assert(get('isOpenModel(modelById('+JSON.stringify(id)+'))'),id+' is open');
}
for(const id of ['inkling-interaction','koa-decisions-preview']){
  const m=get('modelById('+JSON.stringify(id)+')');
  assert(m.accessType==='source-check'&&m.sourceStatus==='independent'&&!m.releaseDate&&!m.announcementDate,id);
}
assert(allRows.some(r=>r.modelId==='inkling-interaction'&&r.cohort==='aa-aas2stauvoice2-20261218'&&r.officialRank===1&&r.modelVariant==='Inkling Interaction (Inkling 2)'));
// Provider card scores are reference values in their own cohorts; WER and DER read lower-is-better.
for(const r of dec18.filter(r=>r.sourceType==='provider-reported'))assert.equal(r.rankMode,'reference');
for(const k of ['fleursEnglishWer','commonVoice17EnglishWer','notsofarDer','notsofarTcpWer'])assert.equal(metrics[k].direction,'lower',k);
// Shortcuts and hub cards read the new boards.
const shortcuts=get('CURRENT_BENCHMARKS_ACTIVE');
assert.equal(shortcuts[0].cohort,'aa-v511-20270101');
assert.equal(JSON.stringify(shortcuts.slice(1,3).map(b=>b.cohort)),JSON.stringify(['aa-aadecisionv21-20261218','aa-aaspeechtospeechindex-20261218']));
const hub18=new Map(get('hubBoards()').map(b=>[b.spec.metric,b.group.id]));
assert.equal(hub18.get('aaDecisionV21'),'aa-aadecisionv21-20261218');
assert.equal(hub18.get('aaS2Sv21'),'aa-aaspeechtospeechindex-20261218');
assert.equal(hub18.get('aaBriefcase11'),'aa-aabriefcase-20261223');
get('state.route="benchmarks";state.benchmarkViewMode="registered";state.metric="aaDecisionV21";state.benchmarkCohort="";state.benchmarkPage=1');
assert(get('benchmarkView()').includes('Koa Decisions (Preview)'));
get('state.benchmarkViewMode="hub";state.benchDomain="all"');
console.log('December 18 packs, decision board and new records: pass');
// 2026-12-18 follow-up: first-party sources for Titanium and Muse 2, Nemotron Decision 8B, entrant merge.
{
  const titanium=models.find(m=>m.id==='gemini-titanium');
  assert.equal(titanium.accessType,'research-only');
  assert.equal(titanium.apiPricing.rates.map(r=>r.amount).join(','),'6,30');
  const liveRows=get('BENCHMARK_ROWS');
  assert.equal(liveRows.filter(r=>r.modelId==='gemini-titanium').map(r=>r.benchmark+':'+r.score).sort().join(','),'exploitBenchPlus:63.5,graySwanIpi2:0.3,secBenchPro:92.2,sreBenchOne:99.2');
  assert.equal(metrics.graySwanIpi2.direction,'lower');
  const nemotron=models.find(m=>m.id==='nvidia-nemotron-3-5-decision-8b');
  assert.equal(nemotron.category,'decision');
  assert.equal(nemotron.accessType,'open-weights');
  assert.equal(liveRows.find(r=>r.modelId===nemotron.id&&r.benchmark==='aaDecisionV21').score,66.39);
  for(const id of ['muse-image-2','muse-video-2'])assert.equal(models.find(m=>m.id===id).sourceStatus,'official',id);
  const merged=['e-muse-video-2','e-muse-image-2','e-nemotron-3-5-decision','e-rdt-1b','e-openvla-oft','e-muse-ember-1-1-max','e-gemini-3-flash-high','e-ideogram-4-6-high','e-muse-realtime-voice'];
  const entryIds=new Set(get('BENCH_ENTRIES').map(e=>e.id));
  for(const id of merged){
    assert(!entryIds.has(id),'entry still listed: '+id);
    assert(!liveRows.some(r=>r.modelId===id),'rows still on entry: '+id);
  }
  assert.equal(liveRows.find(r=>r.modelId==='muse-video-2'&&r.benchmark==='videoTextArena').score,1594.8);
  assert.equal(liveRows.find(r=>r.modelId==='muse-ember-1-1'&&r.benchmark==='aa3DElo').modelVariant,'Max');
  const museVoice=models.find(m=>m.id==='muse-realtime-voice');
  assert.equal(museVoice.category,'voice');
  assert.equal(museVoice.releaseDate,'2026-12-17');
  assert.equal(museVoice.sourceStatus,'official');
  assert.equal(liveRows.find(r=>r.modelId==='muse-realtime-voice'&&r.cohort==='aa-aaspeechtospeechindex-20261218').score,86.62);
  const keys=liveRows.map(r=>[r.modelId,r.benchmark,r.cohort,r.modelVariant||''].join('|'));
  assert.equal(new Set(keys).size,keys.length,'duplicate row keys');
  console.log('2026-12-18 follow-up review and entrant merge: pass');
}
// 2026-12-19: Gemini Helium, GPT-Live-1.2, Meta Muse Glimmer 1.5, AA v5.1 and Mistral official pricing.
{
  const dec19=allRows.filter(r=>r.checkedAt==='2026-12-19');
  assert(dec19.length>=25,'2026-12-19 pack registers AA v5.1 and model rows');
  for(const r of dec19){
    assert(r.cohort&&r.benchmarkVersion&&r.harness&&r.tools&&r.reasoningBudget,'incomplete 2026-12-19 row: '+r.modelId+' '+r.benchmark);
    assert(/^https:\/\//.test(r.source)&&sourceTypes.has(r.sourceType)&&Number.isFinite(r.score),'2026-12-19 row: '+r.cohort);
  }
  const helium=models.find(m=>m.id==='gemini-helium');
  assert.equal(helium.releaseDate,'2026-12-18');
  assert.equal(helium.apiPricing.status,'verified');
  assert.equal(helium.apiPricing.rates.map(r=>r.amount).join(','),'1.5,7.5,0.075'); // cached-input rate added by applyPricing20261222
  assert.equal(dec19.find(r=>r.modelId==='gemini-helium'&&r.benchmark==='aaIntelligenceV51'&&r.modelVariant==='Xhigh').score,55);
  const gptLive=models.find(m=>m.id==='gpt-live-1-2');
  assert.equal(gptLive.releaseDate,'2026-12-18');
  assert.equal(gptLive.apiPricing.rates.map(r=>r.amount).join(','),'0.05,0.07,0.02');
  const glimmer=models.find(m=>m.id==='muse-glimmer-1-5');
  assert.equal(glimmer.releaseDate,'2026-12-18');
  assert.equal(glimmer.accessType,'open-source-license');
  assert.equal(glimmer.license,'Apache-2.0');
  assert(get('isOpenModel(modelById("muse-glimmer-1-5"))'),'Muse Glimmer 1.5 is open');
  assert.equal(dec19.find(r=>r.modelId==='muse-glimmer-1-5'&&r.benchmark==='aaIntelligenceV51').score,31);
  assert.equal(dec19.find(r=>r.modelId==='muse-glimmer-1-5'&&r.benchmark==='aaIntelligenceV502').score,34);
  for(const [id,expected] of [['mistral-5-flash-preview','0.21,0.6,0.025'],['mistral-5-nano-preview','0.105,0.3,0.0125']]){
    const m=models.find(x=>x.id===id);
    assert.equal(m.apiPricing.status,'verified',id);
    assert.equal(m.apiPricing.rates.map(r=>r.amount).join(','),expected,id);
    assert.equal(new URL(m.apiPricing.source).hostname,'docs.mistral.ai',id);
  }
  assert(get('BENCHMARK_SNAPSHOTS.some(s=>s.id==="aa-coding-agent-perplexity-cli-20261217")'));
  const liveRows=get('BENCHMARK_ROWS');
  const keys=liveRows.map(r=>[r.modelId,r.benchmark,r.cohort,r.modelVariant||''].join('|'));
  assert.equal(new Set(keys).size,keys.length,'duplicate row keys after 2026-12-19');
  console.log('2026-12-19 pack (Helium, GPT-Live-1.2, Muse Glimmer 1.5, AA v5.1): pass');
}

// 2026-12-21: every AI history event opens a detail page with a diagram and long-form text.
{
  const history=get('HISTORY'), details=get('HISTORY_DETAILS');
  assert.equal(details.length,history.length,'every history event needs a detail page');
  const ids=new Set(details.map(d=>d.id));
  assert.equal(ids.size,details.length,'duplicate history detail ids');
  for(const event of history){
    const detail=details.find(d=>d.title===event.title);
    assert(detail,'missing detail: '+event.title);
    assert(/^[a-z0-9-]+$/.test(detail.id),detail.id);
    assert(detail.lead.length>=60&&detail.facts.length>=3&&detail.sections.length>=3,detail.id);
    assert(['flow','bars','compare','layers','steps'].includes(detail.viz.type),detail.id);
    assert(detail.related.length>=2&&detail.related.every(id=>ids.has(id)&&id!==detail.id),detail.id+' related');
    assert(detail.sources.every(([label,url])=>label&&/^https:\/\//.test(url)),detail.id+' sources');
    if(detail.viz.type==='bars')assert(detail.viz.items.every(item=>typeof item[1]==='number'),detail.id+' bars');
  }
  // The list links to each page and the page renders its diagram, sections and neighbours.
  get('state.route="history";state.historyQuery="";state.historyEra="all";state.historyPeriod="all";state.historyPage=1;location.hash="#/history"');
  assert(get('historyView()').includes('href="#/history/mcculloch-pitts-1943"'));
  for(const id of ['perceptron-1958','alexnet-2012',details[details.length-1].id]){
    get(`location.hash="#/history/${id}"`);
    assert.equal(get('routeNow()'),'history');
    const page=get('historyView()');
    assert(page.includes('class="hd"')&&page.includes('hv-card')&&page.includes('hd-chain')&&page.includes('hd-pager'),id);
  }
  get('location.hash="#/history/no-such-event"');
  assert(get('historyView()').includes('사건을 찾을 수 없습니다'));
  // Era tabs replace paging: each period shows all of its events at once, with an SVG ribbon above.
  get('location.hash="#/history"');
  const periods=get('HISTORY_PERIODS').map(p=>p[0]);
  assert.equal(periods.join(','),'all,origins,deep,generative,agentic,now');
  let total=0;
  for(const key of periods.slice(1)){
    get(`state.historyPeriod="${key}"`);
    const list=get('historyList()'), html=get('historyView()');
    assert(list.length>0,key);
    total+=list.length;
    assert.equal((html.match(/class="hx-row"/g)||[]).length,list.length,key+' shows every event without paging');
    assert(html.includes(`data-history-period="${key}" aria-pressed="true"`),key+' tab is pressed');
  }
  assert.equal(total,history.length,'periods cover every event exactly once');
  get('state.historyPeriod="all"');
  const all=get('historyView()');
  assert.equal((all.match(/class="hx-row"/g)||[]).length,history.length);
  assert(all.includes('hx-seg')&&all.includes('hx-era-head')&&all.includes('hx-fields'));
  // 2026-12-21 redesign: no bead ribbon and no field icons beside the dates.
  assert(!all.includes('class="rb')&&!all.includes('h-glyph')&&!all.includes('history-node'),'history list stays free of the ribbon and glyphs');
  assert(all.includes('class="hx-dot"')&&all.includes('class="hx-era-node"')&&all.includes('id="historyCount"'),'history list is a timeline with a visible count');
  assert(!all.includes('hx-hero')&&!all.includes('hx-aura'),'history list has no full-screen hero');
  assert(!all.includes('data-page="history:'),'history no longer pages');
  get('state.historyEra="reasoning"');
  assert(get('historyList()').every(e=>e.era==='reasoning'));
  get('state.historyEra="all"');
  get('location.hash="#/catalog"');
  console.log('History detail pages (94 events, diagrams, links) and era tabs: pass');
}

{
  // Flagship profiles: every profile resolves to a model and fills the fields the modal shows.
  const profiles=get('MODEL_PROFILES_20261222');
  for(const id of Object.keys(profiles)){
    const m=get(`MODELS.find(m=>m.id==="${id}")`);
    assert(m&&m.profile,id+' has a profile');
    assert(m.profile.summary&&m.profile.strengths.length>=2&&m.profile.limits&&m.profile.use,id+' profile is complete');
    assert(m.highlight.length>=15,id+' highlight tells the model apart');
  }
  const html=get('modelProfileHtml(MODELS.find(m=>m.id==="claude-opus-5-6"),esc)');
  for(const label of ['잘하는 일','달라진 점','주의할 점','어울리는 일'])assert(html.includes(label));
  assert.equal(get('modelProfileHtml({},esc)'),'');
  assert.equal(get('MODELS.find(m=>m.id==="kimi-k3-1-pro").accessType'),'open-weights');
  console.log('Flagship model profiles: pass');
}

{
  // December 23 announcement; API opened 2026-12-28, weights still unreleased.
  const kimi=models.find(m=>m.id==='kimi-k3-2-flash');
  assert.equal(kimi.apiDate,'2026-12-28');
  assert.equal(kimi.weightsDate,null);
  assert(!get('isOpenModel(modelById("kimi-k3-2-flash"))'));
  assert.equal(get('AA_CURRENT.models.find(x=>x[0]==="kimi-k3-2-flash")[3]'),44);
  const dec23=get('BENCHMARK_ROWS').filter(r=>r.checkedAt==='2026-12-23');
  assert(dec23.length>400&&dec23.every(r=>models.some(m=>m.id===r.modelId)),'every new score belongs to a catalog model');
  for(const id of ['kimi-k3-2-flash','subq-savant-1-5','nemotron-labs-cascade-3-30b-a3b','nemotron-labs-dory-2-0-4b','gpt-6-2-cyber'])assert(models.find(m=>m.id===id).profile.strengths.length>=2,id);
  assert(get('PRICE_CHANGES.some(c=>c.date==="2026-12-30"&&c.models[0]==="subq-savant-1-5")'));
  console.log('December 23 models and boards: pass');
}

// December 30: December 25–30 missed releases, official speech boards and the refreshed Arena snapshot.
{
  for(const id of ['minico-m1-1','sherryomni-1-0','eta-rl-27b','soulplay-27b','pingo-en-edge','uni-merge-qwen4-35b-a3b-general-10in1','mobius-1-flash','dt-ocr-1-0','magi-2-5','duo-1-2-distill','minicpm-o-5-5','llada3-0-live','seedworld-1-0-preview','qwen-audio-4-live','innospark3-3-27b-1230','hy4-hypa']){
    const m=models.find(x=>x.id===id);assert(m&&m.checkedAt==='2026-12-30',id);
  }
  {const m=models.find(x=>x.id==='qwen-audio-4-tts');assert(m&&m.releaseDate==='2026-12-30'&&m.checkedAt==='2026-12-31','qwen-audio-4-tts');
  }
  assert.equal(allRows.filter(r=>r.checkedAt==='2026-12-30').length,191);
  assert.equal(allRows.filter(r=>r.cohort==='aa-v511-20261230').length,106);
  assert.equal(allRows.find(r=>r.modelId==='kimi-k3-2-flash'&&r.benchmark==='aaIntelligenceV511'&&r.modelVariant==='Low'&&r.cohort==='aa-v511-20261230').score,28);
  assert.equal(allRows.find(r=>r.modelId==='qwen-audio-4-tts'&&r.benchmark==='aaTtsArena'&&r.cohort==='aa-aattsprovidervoice-20261230').officialRank,1);
  assert.equal(allRows.find(r=>r.modelId==='qwen-audio-4-tts'&&r.benchmark==='aaTtsCloneArena'&&r.cohort==='aa-aattscontrolledvoice-20261230').score,1274);
  assert.equal(allRows.filter(r=>r.cohort==='lmarenatext-20261228').length,15);
  assert.equal(get('CURRENT_BENCHMARKS_ACTIVE[0].cohort'),'aa-v511-20270101');
  assert.equal(get('modelById("magi-2").weightsDate'),'2026-12-28');
  assert.equal(get('modelById("kimi-k3-2-flash").apiDate'),'2026-12-28');
  assert.equal(get('modelById("telegram-tinyasr").license'),'Apache-2.0');
  assert.equal(get('modelById("magi-2-5").apiPricing.currency'),'CREDITS');
  assert(get('modelById("subq-savant-1-5").apiPricing.note.includes("2027-01-03")'));
  assert(!get('isOpenModel(modelById("duo-1-2-distill"))'));
  console.log('December 30 missed releases, official speech boards and refreshed Arena snapshot: pass');
}

// December 31: Qwen-Image-3.5, Qwen-Audio-4-ASR, Xing4.1-Flash, LLaDA3.0-Air-Preview, Uni-Merge Embodied 9in1 and Xiaomi-Robotics-2.
{
  for(const id of ['qwen-image-3-5','qwen-audio-4-asr','xing4-1-flash','llada3-0-air-preview','uni-merge-qwen3-5-9b-embodied-9in1','xiaomi-robotics-2']){
    const m=models.find(x=>x.id===id);assert(m&&m.checkedAt==='2026-12-31',id);
  }
  assert.equal(allRows.filter(r=>r.checkedAt==='2026-12-31').length,107);
  assert.equal(allRows.filter(r=>r.cohort==='aa-v511-20261231').length,107);
  assert.equal(allRows.find(r=>r.modelId==='xing4-1-flash'&&r.benchmark==='aaIntelligenceV511'&&r.cohort==='aa-v511-20261231').score,33);
  assert.equal(get('CURRENT_BENCHMARKS_ACTIVE[0].cohort'),'aa-v511-20270101');
  assert.equal(get('AA_CURRENT.checkedAt'),'2027-01-01');
  assert.equal(get('modelById("qwen-image-3-5").apiPricing.currency'),'CNY');
  assert.equal(get('modelById("qwen-image-3-5").apiPricing.rates[0].amount'),0.05);
  assert.equal(get('modelById("qwen-image-3-5").weightsDate'),null);
  assert.equal(get('modelById("qwen-audio-4-asr").apiModelId'),'qwen-audio-4-asr');
  assert.equal(get('modelById("qwen-audio-4-asr").apiPricing.rates[0].amount'),0.0002);
  assert.equal(get('modelById("qwen-audio-4-tts").apiPricing.status'),'verified');
  assert.equal(get('modelById("qwen-audio-4-tts").apiPricing.rates[0].amount'),1.4);
  assert.equal(get('modelById("xing4-1-flash").accessType'),'open-source-license');
  assert(get('modelById("xing4-1-flash").regionTags.includes("China open weights")'));
  assert.equal(get('modelById("xing4-1-flash").benchmarkReview.aaStatus'),'confirmed');
  assert.equal(get('modelById("llada3-0-air-preview").license'),'MIT');
  assert(get('isOpenModel(modelById("llada3-0-air-preview"))'));
  assert.equal(get('modelById("uni-merge-qwen3-5-9b-embodied-9in1").accessType'),'open-source-license');
  assert.equal(get('modelById("xiaomi-robotics-2").accessType'),'research-only');
  assert.equal(get('modelById("xiaomi-robotics-2").apiPricing.status'),'no-public-rate');
  assert(!get('isOpenModel(modelById("xiaomi-robotics-2"))'));
  assert.equal(get('modelById("xiaomi-robotics-2").weightsDate'),null);
  console.log('December 31 releases and refreshed AA snapshot: pass');
}

// January 1: Grok 5 beta, River-1-Base, Agnes 3.1 Flash/Pro, SkyCUA-27B and two Relic checkpoints.
{
  for(const id of ['grok-5','river-1-base','agnes-3-1-flash','agnes-3-1-pro','skycua-27b','relic-y2k-20b-base','relic-y2k-20b-pheno']){
    const m=models.find(x=>x.id===id);assert(m&&m.checkedAt==='2027-01-01',id);
  }
  assert.equal(allRows.filter(r=>r.checkedAt==='2027-01-01').length,111);
  assert.equal(allRows.filter(r=>r.cohort==='aa-v511-20270101').length,111);
  assert.equal(allRows.find(r=>r.modelId==='grok-5'&&r.benchmark==='aaIntelligenceV511'&&r.modelVariant==='Max'&&r.cohort==='aa-v511-20270101').score,60);
  assert.equal(allRows.find(r=>r.modelId==='grok-5'&&r.benchmark==='aaIntelligenceV511'&&r.modelVariant==='Low'&&r.cohort==='aa-v511-20270101').score,48);
  assert.equal(allRows.filter(r=>r.benchmark==='aaIntelligenceV511'&&r.cohort==='aa-v511-20261231').length,107);
  assert.equal(get('CURRENT_BENCHMARKS_ACTIVE[0].cohort'),'aa-v511-20270101');
  assert.equal(get('AA_CURRENT.checkedAt'),'2027-01-01');
  assert.equal(get('AA_CURRENT.newIds[0]'),'grok-5');
  assert.equal(get('modelById("grok-5").apiPricing.status'),'verified');
  assert.equal(get('modelById("grok-5").apiPricing.rates[0].amount'),1);
  assert.equal(get('modelById("grok-5").apiModelId'),'grok-5-beta');
  assert.equal(get('modelById("grok-5").previewDate'),'2026-12-31');
  assert.equal(get('modelById("grok-5").releaseDate'),null);
  assert.equal(get('modelById("grok-5").weightsDate'),null);
  assert.equal(get('modelById("grok-5").benchmarkReview.aaStatus'),'confirmed');
  assert(!get('isOpenModel(modelById("grok-5"))'));
  assert.equal(get('modelById("river-1-base").accessType'),'open-weights');
  assert.equal(get('modelById("river-1-base").weightsDate'),'2026-12-31');
  assert.equal(get('modelById("river-1-base").apiPricing.status'),'provider-dependent');
  assert.equal(get('isOpenModel(modelById("agnes-3-1-flash"))'),true);
  assert.equal(get('modelById("agnes-3-1-flash").accessType'),'open-source-license');
  assert.equal(get('modelById("agnes-3-1-flash").apiPricing.rates[0].amount'),0.0025);
  assert.equal(get('modelById("agnes-3-1-pro").accessType'),'open-weights');
  assert.equal(get('modelById("agnes-3-1-pro").license'),'Qwen Community License 1.0');
  assert.equal(get('modelById("agnes-3-1-pro").apiPricing.rates[0].amount'),0.003);
  assert.equal(get('modelById("skycua-27b").accessType'),'open-source-license');
  assert.equal(get('modelById("skycua-27b").apiPricing.status'),'no-public-rate');
  assert.equal(get('modelById("skycua-27b").regionTags.includes("China open weights")'),true);
  assert.equal(get('modelById("relic-y2k-20b-base").license'),'Apache-2.0');
  assert.equal(get('modelById("relic-y2k-20b-base").context'),'4,096 토큰 (장문맥 확장 전)');
  assert.equal(get('modelById("relic-y2k-20b-pheno").context'),'131,072 토큰');
  assert.equal(get('isOpenModel(modelById("relic-y2k-20b-pheno"))'),true);
  console.log('January 1 releases and refreshed AA snapshot: pass');
}

// January 2: Apodex Flash 1.0, Arcee Neo-Flash-Base/Neo-Lite-Base, Microsoft TRELLIS.3 and the 2027-01-01 price changes.
{
  for(const id of ['apodex-flash-1-0','neo-flash-base','neo-lite-base','trellis-3']){
    const m=models.find(x=>x.id===id);assert(m&&m.checkedAt==='2027-01-02',id);
  }
  assert.equal(allRows.filter(r=>r.checkedAt==='2027-01-02').length,0);
  assert.equal(get('CURRENT_BENCHMARKS_ACTIVE[0].cohort'),'aa-v511-20270101');
  assert.equal(get('AA_CURRENT.checkedAt'),'2027-01-01');
  assert.equal(get('modelById("apodex-flash-1-0").accessType'),'api-only');
  assert.equal(get('modelById("apodex-flash-1-0").apiModelId'),'apodex-flash-1.0');
  assert.equal(get('modelById("apodex-flash-1-0").releaseDate'),'2027-01-01');
  assert.equal(get('modelById("apodex-flash-1-0").weightsDate'),null);
  assert.equal(get('modelById("apodex-flash-1-0").apiPricing.status'),'verified');
  assert.deepEqual(Array.from(get('modelById("apodex-flash-1-0").apiPricing.rates'),r=>r.amount),[0.15,0.003,0.6]);
  assert(!get('isOpenModel(modelById("apodex-flash-1-0"))'));
  assert.equal(get('modelById("neo-flash-base").accessType'),'open-weights');
  assert.equal(get('modelById("neo-flash-base").license'),'OpenMDW-1.1');
  assert.equal(get('modelById("neo-flash-base").weightsDate'),'2027-01-01');
  assert.equal(get('modelById("neo-flash-base").apiPricing.status'),'provider-dependent');
  assert.equal(get('isOpenModel(modelById("neo-flash-base"))'),true);
  assert.equal(get('isOpenModel(modelById("neo-lite-base"))'),true);
  assert.equal(get('modelById("neo-lite-base").context'),'524,288 토큰 (512K)');
  assert.equal(get('modelById("trellis-3").accessType'),'research-only');
  assert.equal(get('modelById("trellis-3").weightsDate'),null);
  assert.equal(get('modelById("trellis-3").apiPricing.status'),'no-public-rate');
  assert.equal(get('modelById("trellis-3").category'),'3d');
  assert(!get('isOpenModel(modelById("trellis-3"))'));
  assert.deepEqual(Array.from(get('modelById("gemini-3-8-flash").apiPricing.rates'),r=>r.amount),[1.5,7.5,0.15]);
  assert.deepEqual(Array.from(get('modelById("gemini-3-8-flash-tts").apiPricing.rates'),r=>r.amount),[1,18]);
  assert.deepEqual(Array.from(get('modelById("gemini-3-8-flash-lite-tts").apiPricing.rates'),r=>r.amount),[1,12]);
  assert.equal(get('modelById("gemini-robotics-er-2").apiPricing.status'),'verified');
  assert.deepEqual(Array.from(get('modelById("gemini-robotics-er-2").apiPricing.rates'),r=>r.amount),[2,10,0.2]);
  assert(get('PRICE_CHANGES.some(c=>c.date==="2027-01-01"&&c.models[0]==="gemini-robotics-er-2")'));
  assert.equal(get('modelById("fish-transcribe-2-pro").apiPricing.rates[0].amount'),0.16);
  assert.equal(get('modelById("fish-transcribe-stream-2").apiPricing.rates[0].amount'),0.26);
  console.log('January 2 releases and 2027-01-01 price changes: pass');
}
