/* Shared loader for dated leaderboard packs (first used 2026-12-17).
 * A pack carries metric definitions, leaderboard boards (one cohort each) and the
 * entrants that are not catalog models. Entrants live in BENCH_ENTRIES: modelById()
 * resolves them, so a score row keeps a name, provider and source, while the catalog,
 * counts, finder and release charts keep listing only catalog models.
 */
const BENCH_ENTRIES=[];
const BENCH_ENTRY_REGIONS={
  'OpenAI':'US','Anthropic':'US','Google':'US','Google DeepMind':'US','Meta':'US','Microsoft':'US','NVIDIA':'US','Amazon':'US','Apple':'US','xAI':'US','SpaceXAI':'US','IBM':'US','Cohere':'Global','AI21 Labs':'Global','Nous Research':'US','Prime Intellect':'US','Deep Cogito':'US','Perplexity':'US','Reka AI':'US','ServiceNow':'US','Arcee AI':'US','Allen Institute for AI':'US','Ai2':'US','Liquid AI':'US','Thinking Machines':'US','Reflection':'US','Physical Intelligence':'US','Figure':'US','Skild AI':'US','1X':'US','Dyna Robotics':'US','Toyota Research Institute':'US','Stanford':'US','Berkeley':'US','Cartesia':'US','ElevenLabs':'US','Hume AI':'US','Deepgram':'US','AssemblyAI':'US','Rev':'US','Speechmatics':'Europe','Gladia':'Europe','Zoom':'US','Phonic':'US','OpenBMB':'China','Suno':'US','Udio':'US','Runway':'US','Luma Labs':'US','Pika':'US','Midjourney':'US','Ideogram':'US','Recraft':'US','Leonardo.Ai':'US','Adobe':'US','Black Forest Labs':'Europe',
  'Mistral':'Europe','Swiss AI Initiative':'Europe','Aleph Alpha':'Europe','Multiverse Computing':'Europe','Stability AI':'Europe','Synthesia':'Europe',
  'Alibaba':'China','Qwen':'China','DeepSeek':'China','Kimi':'China','Moonshot AI':'China','Zhipu':'China','Z.ai':'China','MiniMax':'China','ByteDance':'China','ByteDance Seed':'China','Tencent':'China','Baidu':'China','Xiaomi':'China','StepFun':'China','InclusionAI':'China','Ant Group':'China','China Mobile':'China','LongCat':'China','Meituan':'China','Kuaishou':'China','KwaiKAT':'China','Kling':'China','Vidu':'China','ShengShu':'China','PixVerse':'China','Hailuo':'China','SenseTime':'China','Shanghai AI Lab':'China','Shanghai Innovation Institute':'China','Nanbeige':'China','Joy Future Academy':'China','AI9Stars':'China','Horizon Robotics':'China','Dexmal':'China','GigaAI':'China','X Square Robot':'China','RobotEra':'China','Robotera':'China','AgiBot':'China','Galbot':'China','Unitree':'China','Spirit AI':'China','Noematrix':'China','MagicLab':'China','DeepCybo':'China','Xiaomi Robotics':'China','IIGroup, Tsinghua':'China','Tsinghua':'China','Peking University':'China','HKUST(GZ) & OLA':'China','Mureka':'China',
  'LG AI Research':'Korea','SK Telecom':'Korea','Korea Telecom':'Korea','KT':'Korea','Naver':'Korea','Kakao':'Korea','Upstage':'Korea','Motif Technologies':'Korea','Trillion Labs':'Korea','KRAFTON':'Korea','Samsung':'Korea',
  'Sarvam':'Global','TII UAE':'Global','Institute of Foundation Models':'Global','KDDI Research':'Global'
};
function benchEntryRegion(provider){
  if(!provider)return 'Global';
  if(BENCH_ENTRY_REGIONS[provider])return BENCH_ENTRY_REGIONS[provider];
  const hit=Object.keys(BENCH_ENTRY_REGIONS).find(name=>name.length>3&&String(provider).includes(name));
  return hit?BENCH_ENTRY_REGIONS[hit]:'Global';
}
function benchEntry(value){
  const boards=value.boards||[];
  const v=Object.assign({
    recordType:'benchmark-entry',current:false,checkedAt:'',date:value.releaseDate||'',
    announcementDate:null,releaseDate:null,previewDate:null,apiDate:null,weightsDate:null,
    region:benchEntryRegion(value.provider),regionTags:[],category:'llm',
    access:'리더보드 참가 항목 · 카탈로그 미등록',accessType:value.openWeights?'open-weights':'source-check',
    license:value.openWeights?'오픈 웨이트(라이선스는 출처에서 확인)':'출처에서 확인',
    params:'출처에서 확인',context:'—',modality:'리더보드 출처 참조',scores:{},
    sourceLabel:'리더보드 출처',sources:[value.source].filter(Boolean)
  },value);
  if(!v.highlight)v.highlight=(boards.length?boards.join(' · '):'벤치마크')+' 참가 항목';
  if(!v.note)v.note='모델 카탈로그에 등록되지 않은 리더보드 참가 항목입니다. 표시 정보는 리더보드 출처 기준입니다.';
  const i=BENCH_ENTRIES.findIndex(x=>x.id===v.id);
  if(i<0)BENCH_ENTRIES.push(v);
  else BENCH_ENTRIES[i]=Object.assign({},BENCH_ENTRIES[i],v,{boards:[...new Set([...(BENCH_ENTRIES[i].boards||[]),...boards])]});
}
function benchRowKey(x){return [x.modelId,x.benchmark,x.cohort,x.modelVariant||''].join('|')}
function benchRowWriter(rows){
  const index=new Map(rows.map((row,i)=>[benchRowKey(row),i]));
  return value=>{const key=benchRowKey(value);if(index.has(key))rows[index.get(key)]=value;else{index.set(key,rows.length);rows.push(value)}};
}
function benchMetric(metrics,[key,name,description,direction,domain]){
  const old=metrics[key]||{};
  metrics[key]=Object.assign({},old,{key,name:old.name&&!name?old.name:name||key,description:description||old.description||'',direction:direction||old.direction||'higher',domain:domain||old.domain,rankable:false});
}
/* Pack layout (all arrays may drop trailing nulls):
 *   configs: [[modelId, variant], …]   shared (model, setting) pairs
 *   entries: {id: [name, provider, category, openWeights 0|1, releaseDate]}
 *   board row: [configIndex, rank|null, score, uncertainty|null, note|null, scoreText|null]
 *          or: [modelId, variant, rank|null, score, uncertainty|null, note|null, scoreText|null]
 * An entry's board list and source are taken from the boards it appears on.
 */
function benchPackRow(pack,row){
  if(typeof row[0]!=='number')return row;
  const [modelId,variant]=pack.configs[row[0]];
  return [modelId,variant,...row.slice(1)];
}
function applyBenchPack(pack,models,metrics,rows,snapshots){
  const checkedAt=pack.checkedAt;
  for(const metric of pack.metrics||[])benchMetric(metrics,metric);
  const entryIds=new Set(Object.keys(pack.entries||{}));
  const entryBoards=new Map();
  const write=benchRowWriter(rows);
  for(const b of pack.boards||[]){
    const boardName=(metrics[b.key]||{}).name||b.key;
    for(const raw of b.rows){
      const [modelId,variant,rank,score,uncertainty,note,scoreText]=benchPackRow(pack,raw);
      if(entryIds.has(modelId)){
        if(!entryBoards.has(modelId))entryBoards.set(modelId,{boards:[],source:b.source});
        const seen=entryBoards.get(modelId);if(!seen.boards.includes(boardName))seen.boards.push(boardName);
      }
      const row={
        modelId,modelVariant:variant||'',benchmark:b.key,score,uncertainty:uncertainty==null?null:uncertainty,
        officialRank:rank==null?null:rank,unit:b.unit,rankMode:b.rankMode||(rank==null?'reported':'official'),
        cohort:b.cohort,cohortLabel:b.label,source:b.source,sourceLabel:b.sourceLabel||'공식 리더보드',
        sourceType:b.sourceType||'independent-leaderboard',snapshotDate:b.snapshotDate||null,publishedAt:b.publishedAt||null,
        evaluationDate:null,checkedAt,benchmarkVersion:b.version,harness:b.harness,tools:b.tools,
        reasoningBudget:b.reasoningBudget||'해당 없음',
        comparisonNote:note?b.comparisonNote+' '+note:b.comparisonNote
      };
      if(scoreText!=null)row.scoreText=scoreText;
      write(row);
    }
    const snapshot={
      id:'review-'+checkedAt+'-'+b.cohort,key:b.key,name:boardName,checkedAt,
      snapshotDate:b.snapshotDate||null,source:b.source,sourceLabel:b.sourceLabel||'공식 리더보드',
      version:b.version,note:b.auditNote||(b.label+' · '+b.rows.length+'개 행을 출처 그대로 옮겼습니다.')
    };
    const i=snapshots.findIndex(s=>s.id===snapshot.id);
    if(i<0)snapshots.push(snapshot);else snapshots[i]=snapshot;
  }
  for(const [id,value] of Object.entries(pack.entries||{})){
    const seen=entryBoards.get(id)||{boards:[],source:''};
    const v=Array.isArray(value)?{name:value[0],provider:value[1],category:value[2]||'llm',openWeights:!!value[3],releaseDate:value[4]||null}:Object.assign({},value);
    if(v.releaseDate)v.date=v.releaseDate;
    benchEntry(Object.assign({id,checkedAt,boards:seen.boards,source:v.source||seen.source},v));
  }
}
