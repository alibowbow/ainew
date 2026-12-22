// The four menus added on 2026-12-22 (가격 · 기업 · 트렌드 · 가이드): every view renders, every link inside them
// resolves, and the numbers they compute agree with the registry.
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const test=require('node:test');
const assert=require('node:assert/strict');

const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const context=vm.createContext({window:{},location:{hash:'#/overview'},console,URLSearchParams});
for(const [,attributes,content] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)){
  const file=attributes.match(/src="([^"?]+)/)?.[1];
  vm.runInContext((file?fs.readFileSync(path.join(root,file),'utf8'):content).replace('shell();state.route=routeNow();bind();render();',''),context);
}
const get=code=>vm.runInContext(code,context);
const json=code=>JSON.parse(get(`JSON.stringify(${code})`));
const page=hash=>get(`(()=>{location.hash=${JSON.stringify(hash)};state.route=routeNow();return view()})()`);
const clean=(markup,label)=>assert(markup.length>400&&!/undefined|NaN|\[object |Infinity/.test(markup.replace(/<svg[\s\S]*?<\/svg>/g,'')),label+' renders cleanly');
const models=json('MODELS.map(m=>({id:m.id,date:m.date,provider:m.provider,name:m.name,lab:labOf(m).id}))');
const ids=new Set(models.map(m=>m.id));
const labs=json('LAB_PROFILES'), articles=json('GUIDE_ARTICLES'), terms=json('GUIDE_TERMS');
const historyIds=id=>!get(`historyDetailView(${JSON.stringify(id)})`).includes('찾을 수 없');
// A link inside a new page must open something that exists.
function checkLink(href){
  const [route,sub='']=href.replace(/^#\//,'').split('?')[0].split('/').map(decodeURIComponent);
  assert(json('ROUTES').some(([id])=>id===route),'route '+href);
  if(route==='labs'&&sub)assert(labs.some(l=>l.id===sub),'lab '+href);
  if(route==='guide'&&sub&&sub!=='glossary')assert(articles.some(a=>a.id===sub),'article '+href);
  if(route==='pricing'&&sub)assert(json('PRICING_TABS').some(([k])=>k===sub),'tab '+href);
  if(route==='trends'&&sub)assert(json('TREND_TABS').some(([k])=>k===sub),'tab '+href);
  if(route==='history'&&sub)assert(historyIds(sub),'event '+href);
  const term=href.match(/\?term=(.+)$/);
  if(term)assert(terms.some(t=>t[0]===term[1]),'term '+href);
}
function checkPage(hash){
  const markup=page(hash);
  clean(markup,hash);
  for(const [,href] of markup.matchAll(/href="(#\/[^"]*)"/g))checkLink(href.replace(/&amp;/g,'&'));
  for(const [,id] of markup.matchAll(/data-model="([^"]*)"/g))assert(ids.has(id.replace(/&amp;/g,'&')),hash+' → '+id);
  for(const [,url] of markup.matchAll(/href="(http[^"]*)"/g))assert(/^https:\/\//.test(url),url);
  return markup;
}

test('nine menus: every nav route has a label and a view',()=>{
  assert.deepEqual(json('NAV_ROUTES'),['overview','catalog','finder','benchmarks','pricing','labs','trends','history','guide']);
  for(const id of json('NAV_ROUTES')){assert(get(`ROUTE_SHORT[${JSON.stringify(id)}]`));clean(page('#/'+id),id)}
  const overview=page('#/overview');
  for(const id of ['pricing','labs','trends','guide'])assert(overview.includes(`href="#/${id}"`),'overview links '+id);
});

test('pricing: tabs render and money keeps its currency',()=>{
  for(const [tab] of json('PRICING_TABS'))checkPage('#/pricing'+(tab?'/'+tab:''));
  const rows=json('pricingRows().map(r=>({id:r.model.id,input:r.input,output:r.output,cached:r.cached,currency:r.currency,basis:r.basis,source:r.source}))');
  assert(rows.length>150);
  for(const row of rows){
    assert(Number.isFinite(row.input)&&row.input>=0&&Number.isFinite(row.output)&&['USD','CNY'].includes(row.currency),row.id);
    assert(['official','reference','hosted'].includes(row.basis)&&/^https:\/\//.test(row.source),row.id);
  }
  // Google raised Gemini 4 Carbon and Argon after the launch price ended on 2026-11-30.
  const carbon=rows.find(r=>r.id==='gemini-4-carbon');
  assert.deepEqual([carbon.input,carbon.output,carbon.cached],[4,20,.2]);
  assert.equal(get("pricingCost({input:4,output:20,cached:.2},{input:1000000,output:100000,calls:1,cache:50})"),4.1);
  assert.equal(get("pricingMoney(3,'CNY')"),'¥3.00');
});

test('labs: one company per spelling, sourced profiles, counts from the registry',()=>{
  checkPage('#/labs');
  assert.equal(new Set(labs.map(l=>l.id)).size,labs.length);
  for(const lab of labs){
    const own=models.filter(m=>m.lab===lab.id);
    assert(own.length,lab.id+' has models');
    const markup=checkPage('#/labs/'+lab.id);
    assert(markup.includes(`<dt>등록 모델</dt><dd>${own.length}개</dd>`),lab.id+' count');
    assert(lab.lead&&lab.about.length&&lab.lines.length&&lab.links.length&&lab.path.length>=3,lab.id);
    for(const [i,[name]] of lab.lines.entries())assert(get(`labLineModels(labGroups().find(l=>l.id==='${lab.id}'),${i}).length`)>0,lab.id+' line '+name);
    for(const [date,,source] of lab.path){
      if(!source.startsWith('model:')){assert(/^https:\/\//.test(source),lab.id+' '+date);continue}
      const model=own.find(m=>m.id===source.slice(6));
      assert(model,lab.id+' '+source);
      assert(model.date.replace(/-/g,'.').startsWith(date),lab.id+' '+source+' '+model.date);
    }
    const dates=lab.path.map(([date])=>date.slice(0,4));
    assert.deepEqual(dates,dates.slice().sort(),lab.id+' path order');
  }
  assert.equal(get("labOf({provider:'Google DeepMind'}).id"),get("labOf({provider:'Google'}).id"));
  assert.equal(json('labGroups().map(l=>l.models.length)').reduce((a,b)=>a+b,0),models.length);
  assert(page('#/labs/no-such-lab').includes('찾을 수 없'));
});

test('labs: region filter and search',()=>{
  const korea=get("(()=>{labsState.region='Korea';const v=labsResultsView();labsState.region='all';return v})()");
  assert(korea.includes('업스테이지')&&!korea.includes('>OpenAI<'));
  const search=get("(()=>{labsState.q='kimi';const v=labsResultsView();labsState.q='';return v})()");
  assert(search.includes('Moonshot AI')&&!search.includes('>Anthropic<'));
  assert(get("(()=>{labsState.q='zzzz';const v=labsResultsView();labsState.q='';return v})()").includes('맞는 회사가 없습니다'));
});

test('trends: tabs render and a closed product is never counted as open',()=>{
  for(const [tab] of json('TREND_TABS'))checkPage('#/trends'+(tab?'/'+tab:''));
  const kind=id=>get(`trendOpenKind(modelById(${JSON.stringify(id)}))`);
  assert.equal(kind('muse-wonder-full'),'closed');
  assert.equal(kind('mistral-5-flash-preview'),'weights');
  assert.equal(kind('gpt-6-3-astra'),'closed');
  assert.equal(get("trendContext('1.05M tokens · 출력 128K')"),1050000);
});

test('guide: articles, live blocks and glossary stay linked',()=>{
  checkPage('#/guide');checkPage('#/guide/glossary');
  assert.equal(new Set(articles.map(a=>a.id)).size,articles.length);
  assert.equal(new Set(terms.map(t=>t[0])).size,terms.length);
  assert(articles.some(a=>a.id==='api-pricing'),'가격 links here');
  for(const article of articles){
    const markup=checkPage('#/guide/'+article.id);
    assert(article.sections.length>=3&&article.sources.length&&article.more.length&&article.terms.length,article.id);
    for(const id of article.terms)assert(terms.some(t=>t[0]===id),article.id+' term '+id);
    if(article.live)assert(markup.includes('guide-live'),article.id+' live block');
  }
  const groups=json('TERM_GROUPS').map(([key])=>key);
  for(const [id,name,original,group,text,article] of terms)assert(name&&original&&groups.includes(group)&&text.length>10&&articles.some(a=>a.id===article),id);
  assert(page('#/guide/no-such-article').includes('찾을 수 없'));
});
