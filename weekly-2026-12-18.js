/* Official-source review: 2026-12-16–2026-12-18, checked 2026-12-18 KST.
 * - Six open releases read directly from their Hugging Face model cards (TinyASR, dots.scribe,
 *   Konan-Embedding-21, Caramel-2, Loyal 6GB, AmphionLive-VoiceControl-9B).
 * - Two releases that Artificial Analysis lists while the provider pages are out of reach here
 *   (Inkling Interaction, Koa Decisions Preview) are registered as independent records.
 * - Provider model-card scores stay in their own cohorts as reference values.
 * - The "최신 평가" shortcuts gain the boards first registered on 2026-12-18.
 * Dates stay separate milestones; nothing here is estimated.
 */
const WEEKLY_20261218={
checkedAt:'2026-12-18',
models:[
{id:'telegram-tinyasr',name:'TinyASR',family:'TinyASR',provider:'Telegram',region:'Global',category:'voice',announcementDate:'2026-12-17',releaseDate:'2026-12-17',previewDate:null,apiDate:null,weightsDate:'2026-12-17',accessType:'open-source-license',access:'공개 가중치 · OSI 라이선스',license:'GPL-3.0',params:'언어팩당 약 30~38MiB(INT4) · 파라미터 수 미기재',context:'—',modality:'음성(스트리밍) → 텍스트',highlight:'언어팩당 약 30~38MiB로 75개 언어를 기기 안에서 받아쓰는 초경량 스트리밍 음성 인식 모델 묶음이다.',note:'Hugging Face TelegramMessenger 조직에 2026-12-17 03:48Z 공개. INT4 언어팩과 float32 체크포인트, 78개 언어 식별 tinylid(약 4MiB)를 함께 제공한다. 라이브러리 코드는 모델 카드가 링크한 GitHub 저장소(Rust·C API·WASM). 모델 카드에 파라미터 수는 없고 파일 크기만 적혀 있다.',source:'https://huggingface.co/TelegramMessenger/TinyASR',sources:['https://huggingface.co/TelegramMessenger/TinyASR','https://github.com/dkaraush/tinyasr'],sourceStatus:'official',sourceLabel:'Telegram 공식 모델 카드'},
{id:'dots-scribe',name:'dots.scribe',family:'dots.scribe',provider:'dots studio',region:'Global',category:'voice',announcementDate:'2026-12-17',releaseDate:'2026-12-17',previewDate:null,apiDate:null,weightsDate:'2026-12-17',accessType:'open-source-license',access:'공개 가중치 · OSI 라이선스',license:'Apache-2.0',params:'약 31.7B(safetensors 합계) · Qwen3-Omni-30B-A3B 기반',context:'65,536 tokens(설정값) · vLLM 런처 기본 40,960',modality:'음성(16kHz 모노) → 화자 · 시간 · 텍스트 JSON',highlight:'여러 사람이 겹쳐 말하는 회의 음성에서 누가·언제·무엇을 말했는지 한 번에 뽑는 화자 분리형 음성 인식 모델이다.',note:'Hugging Face 2026-12-17 08:28Z 공개(BF16·FP8 동시). Qwen3-Omni-30B-A3B-Instruct를 미세조정한 파생 모델로 중국어·영어·광둥어·코드 스위칭을 지원한다. 기술 보고서는 아직 공개되지 않았다.',source:'https://huggingface.co/dots-studio/dots.scribe',sources:['https://huggingface.co/dots-studio/dots.scribe','https://huggingface.co/dots-studio/dots.scribe-fp8','https://github.com/studio-dots-ai/dots.scribe'],sourceStatus:'official',sourceLabel:'dots studio 공식 모델 카드'},
{id:'konan-embedding-21',name:'Konan-Embedding-21',family:'Konan Embedding',provider:'Konan Technology',region:'Korea',category:'multimodal',announcementDate:'2026-12-17',releaseDate:'2026-12-17',previewDate:null,apiDate:null,weightsDate:'2026-12-17',accessType:'open-source-license',access:'공개 가중치 · OSI 라이선스',license:'Apache-2.0(저장소에 OpenMDW-1.1 라이선스 파일 동봉)',params:'1.55B(언어 모델 1.14B + 비전 인코더 0.41B)',context:'32,768 tokens · 2048차원(1024/512 절단 가능)',modality:'텍스트 · 문서 페이지 이미지 → 임베딩 벡터',highlight:'한국어 문서·페이지 이미지 검색을 강화한 코난테크놀로지의 1.55B 멀티모달 임베딩 모델이다.',note:'Hugging Face 2026-12-17 03:46Z(한국시간 12:46) 공개. nvidia/Nemotron-3.5-Embed-1B-BF16을 미세조정했고 구조·토크나이저·프롬프트는 같다. 모델 카드 점수는 제공사가 MTEB 공개 분할로 직접 잰 값이다. 라이선스 표기는 Apache-2.0이지만 OpenMDW-1.1·NOTICE 파일이 함께 있어 원문 확인을 권한다.',source:'https://huggingface.co/konantech/Konan-Embedding-21',sources:['https://huggingface.co/konantech/Konan-Embedding-21'],sourceStatus:'official',sourceLabel:'Konan Technology 공식 모델 카드'},
{id:'caramel-2',name:'Caramel-2',family:'Caramel',provider:'naklecha',region:'Global',category:'voice',announcementDate:'2026-12-16',releaseDate:'2026-12-16',previewDate:null,apiDate:null,weightsDate:'2026-12-16',accessType:'open-source-license',access:'공개 가중치 · OSI 라이선스',license:'Apache-2.0',params:'1.1B',context:'—',modality:'텍스트 → 음성(48kHz)',highlight:'웃음·머뭇거림·말 더듬기까지 사람처럼 읽어 주는 1.1B 음성 합성 모델로, Apple Silicon 맥에서 오프라인으로 돈다.',note:'Hugging Face naklecha/caramel-2에 2026-12-16 01:37Z 공개(GitHub 저장소 동시). 영어 남녀 목소리 2종, Python 스트리밍(M3 Pro에서 첫 소리 약 0.2초, 모델 카드 기준). Cloudy(cloudy.so) 위에서 만들었다고 밝혔고, 다른 음성 모델과의 비교는 아직 하지 않았다고 적었다. 정량 벤치마크는 없다.',source:'https://huggingface.co/naklecha/caramel-2',sources:['https://huggingface.co/naklecha/caramel-2','https://github.com/naklecha/caramel-2'],sourceStatus:'official',sourceLabel:'naklecha 공식 모델 카드'},
{id:'loyal-6gb',name:'Loyal 6GB',family:'Loyal',provider:'LoyalAI',region:'Global',category:'llm',announcementDate:'2026-12-16',releaseDate:'2026-12-16',previewDate:null,apiDate:null,weightsDate:'2026-12-16',accessType:'open-source-license',access:'공개 가중치 · OSI 라이선스',license:'Apache-2.0',params:'26.90B · 3진(-1·0·+1) 가중치 · 파일 6.16GB',context:'262K tokens',modality:'텍스트 → 텍스트(사고 · 도구 호출)',highlight:'Qwen3.8-27B를 3진 가중치 모델로 바꿔 6.16GB 한 파일로 노트북에서 돌리는 개인 비서용 모델이다.',note:'Hugging Face 2026-12-16 02:51Z 공개. Qwen/Qwen3.8-27B 기반 파생 모델이며 모델 카드는 "첫 체크포인트"라고 밝힌다. 회전 기저로 저장돼 지정된 llama.cpp 커밋과 패치가 필요하다. τ²·τ³-bench 값은 도메인 구성이 카드에 없어 등록하지 않았다.',source:'https://huggingface.co/LoyalAI/loyal-6gb',sources:['https://huggingface.co/LoyalAI/loyal-6gb'],sourceStatus:'official',sourceLabel:'LoyalAI 공식 모델 카드'},
{id:'amphionlive-voicecontrol-9b',name:'AmphionLive-VoiceControl-9B',family:'AmphionLive',provider:'Amphion Team',region:'Global',category:'voice',announcementDate:'2026-12-16',releaseDate:'2026-12-16',previewDate:null,apiDate:null,weightsDate:'2026-12-16',accessType:'open-source-license',access:'공개 가중치 · OSI 라이선스',license:'Apache-2.0',params:'약 9B(safetensors 8.95B) · MiMo-V2.6-Distill-Qwen-9B 백본',context:'—',modality:'스트리밍 음성 → 화면 텍스트 · 도구 호출',highlight:'말을 들으면서 데스크톱 도구 호출을 바로 내보내는 음성 제어 전용 9B 모델이다. 음성 합성은 하지 않는다.',note:'Hugging Face 2026-12-16 14:28Z 공개(FP8·MLX 4bit 변형 동시). AmphionLive-1.0-9B와 같은 백본·스트리밍 음성 인코더(80ms 입력 주기)를 쓴다. 모델 카드는 부정문 합성 테스트 5건 중 4건에서 원치 않는 닫기 명령이 나왔다며 부작용 있는 동작은 확인 후 실행하라고 권한다.',source:'https://huggingface.co/AmphionLive/AmphionLive-VoiceControl-9B',sources:['https://huggingface.co/AmphionLive/AmphionLive-VoiceControl-9B','https://github.com/AmphionTeam/AmphionLive'],sourceStatus:'official',sourceLabel:'Amphion 공식 모델 카드'},
{id:'inkling-interaction',name:'Inkling Interaction',family:'Inkling',provider:'Thinking Machines Lab',region:'US',category:'voice',announcementDate:null,releaseDate:null,previewDate:null,apiDate:null,weightsDate:null,accessType:'source-check',access:'제공 경로 원문 미확인 · AA 등록 기준',license:'출처에서 확인',params:'410B(AA 표기)',context:'311K tokens(AA 표기)',modality:'음성 대화 → 음성 · 텍스트(AA 음성 대화 보드 기준)',highlight:'AA 음성 대화(Speech-to-Speech) 보드에 새로 오른 Thinking Machines의 실시간 상호작용 모델로, τ-Voice 2.0 1위(Inkling 2 설정)를 기록했다.',note:'Artificial Analysis가 2026-12-17 모델 목록에 추가했다. 파라미터·컨텍스트는 AA 표기이며, thinkingmachines.ai 원문은 이 환경에서 열지 못해 발표일·제공 범위·가격은 비워 두었다. AA는 "Inkling Interaction"과 "Inkling Interaction (Inkling 2)" 두 설정을 따로 싣는다.',source:'https://artificialanalysis.ai/models/inkling-interaction',sources:['https://artificialanalysis.ai/models/inkling-interaction','https://artificialanalysis.ai/speech-to-speech'],sourceStatus:'independent',sourceLabel:'Artificial Analysis 모델 페이지'},
{id:'koa-decisions-preview',name:'Koa Decisions (Preview)',family:'Koa',provider:'Salesforce',region:'US',category:'decision',announcementDate:null,releaseDate:null,previewDate:null,apiDate:null,weightsDate:null,accessType:'source-check',access:'Agentforce Labs API 프리뷰(AA 분석 글 기준)',license:'독점(AA 표기)',params:'비공개',context:'128K tokens(AA 표기)',modality:'텍스트 · 이미지 · 음성 → 구조화 판정',highlight:'AA Decision Index v2.1에 81점으로 1위 데뷔한 Salesforce Agentforce의 첫 디시전 모델이다.',note:'Artificial Analysis 분석 글(2026-12-17 게재) 기준: Agentforce Labs API로 프리뷰 제공, 프리뷰 기간 무료(요청 한도 있음), AA-Paperclip 87·EvalSafe-O*NET-AA 94, 작업당 251ms. Salesforce 원문은 이 환경에서 확인하지 못해 발표일은 비워 두었다.',source:'https://artificialanalysis.ai/articles/salesforce-koa-decisions-preview',sources:['https://artificialanalysis.ai/articles/salesforce-koa-decisions-preview','https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index'],sourceStatus:'independent',sourceLabel:'Artificial Analysis 분석 글',apiPricing:{status:'unverified',checkedAt:'2026-12-18',source:'https://artificialanalysis.ai/articles/salesforce-koa-decisions-preview',note:'AA 분석 글은 프리뷰 기간 무료(요청 한도 있음)라고만 적었습니다. 정식 단가는 공개되지 않았습니다.'}}
],
metrics:[
['ifEval','IFEval','검증 가능한 형식 지시(글자 수·형식 등)를 지키는 비율. 제공사 발표 값입니다.','higher','general'],
['bfclV4','BFCL v4','Berkeley Function Calling Leaderboard v4 · 도구 호출과 메모리. 제공사 발표 값입니다.','higher','agent'],
['fleursEnglishWer','FLEURS 영어 WER','FLEURS 영어 음성 인식 단어 오류율. 낮을수록 좋습니다.','lower','speech'],
['commonVoice17EnglishWer','Common Voice 17 영어 WER','Common Voice 17 영어 음성 인식 단어 오류율. 낮을수록 좋습니다.','lower','speech'],
['notsofarDer','CHiME-8 NOTSOFAR-1 · DER','회의 음성 화자 분리 오류율(DER@0.25s). 낮을수록 좋습니다.','lower','speech'],
['notsofarTcpWer','CHiME-8 NOTSOFAR-1 · tcpWER','화자·시간까지 맞춰 본 단어 오류율(tcpWER@5s). 낮을수록 좋습니다.','lower','speech'],
['koEmbeddingLeaderboardV2','ko-embedding-leaderboard v2','한국어 텍스트 검색 7개 과제 평균(nDCG). 제공사 측정 값입니다.','higher','other'],
['koVidoreV2','KoViDoRe v2','한국어 문서 페이지 이미지 검색(nDCG@10×100).','higher','other'],
['vidoreV3Image','ViDoRe V3 · 이미지','문서 페이지 이미지 검색 공개 8개 데이터셋 평균(nDCG@10×100).','higher','other']
],
rows:[
['loyal-6gb','',  'ifEval',91.8,'%','loyal6gb-card-20261216','https://huggingface.co/LoyalAI/loyal-6gb','2026-12-16','IFEval','모델 카드 자체 표 · 비교 대상 Qwen3.8-27B(16비트) 91.3'],
['loyal-6gb','',  'ifBench',75.9,'%','loyal6gb-card-20261216','https://huggingface.co/LoyalAI/loyal-6gb','2026-12-16','IFBench','모델 카드 자체 표'],
['loyal-6gb','',  'bfclV3',76.2,'%','loyal6gb-card-20261216','https://huggingface.co/LoyalAI/loyal-6gb','2026-12-16','BFCL v3','모델 카드 자체 표'],
['loyal-6gb','',  'bfclV4',75.0,'%','loyal6gb-card-20261216','https://huggingface.co/LoyalAI/loyal-6gb','2026-12-16','BFCL v4','모델 카드 자체 표'],
['telegram-tinyasr','영어 팩 31.9MiB','fleursEnglishWer',7.8,'%','tinyasr-card-20261217','https://huggingface.co/TelegramMessenger/TinyASR','2026-12-17','FLEURS 영어 · WER','모델 카드 표(INT4 언어팩) · 같은 표의 비교 대상은 MLKit·Apple Speech'],
['telegram-tinyasr','영어 팩 31.9MiB','commonVoice17EnglishWer',13.5,'%','tinyasr-card-20261217','https://huggingface.co/TelegramMessenger/TinyASR','2026-12-17','Common Voice 17 영어 · WER','모델 카드 표(INT4 언어팩)'],
['dots-scribe','BF16','notsofarDer',5.43,'%','dotsscribe-card-20261217','https://huggingface.co/dots-studio/dots.scribe','2026-12-17','CHiME-8 NOTSOFAR-1 · DER@0.25s','블라인드 단일 채널 160세션 · 슬라이딩 윈도·외부 화자 분리기 없이 end-to-end'],
['dots-scribe','BF16','notsofarTcpWer',23.25,'%','dotsscribe-card-20261217','https://huggingface.co/dots-studio/dots.scribe','2026-12-17','CHiME-8 NOTSOFAR-1 · tcpWER@5s','블라인드 단일 채널 160세션'],
['konan-embedding-21','','koEmbeddingLeaderboardV2',85.19,'점','konanembed21-card-20261217','https://huggingface.co/konantech/Konan-Embedding-21','2026-12-17','ko-embedding-leaderboard v2 · 7개 과제 평균','제공사 측정 · 기반 모델 83.36'],
['konan-embedding-21','','koVidoreV2',58.7,'점','konanembed21-card-20261217','https://huggingface.co/konantech/Konan-Embedding-21','2026-12-17','KoViDoRe v2 · nDCG@10×100','제공사 측정 · 기반 모델 49.98'],
['konan-embedding-21','','vidoreV3Image',59.62,'점','konanembed21-card-20261217','https://huggingface.co/konantech/Konan-Embedding-21','2026-12-17','ViDoRe V3 이미지 트랙 · nDCG@10×100','제공사 측정 · 기반 모델 58.00']
]
};

function applyWeekly20261218(models, metrics, rows, snapshots) {
  const checkedAt=WEEKLY_20261218.checkedAt;
  function upsert(list,value,key){const i=list.findIndex(item=>key(item)===key(value));if(i<0)list.push(value);else list[i]=Object.assign({},list[i],value);}
  for(const value of WEEKLY_20261218.models){
    const v=Object.assign({current:true,checkedAt,date:value.releaseDate||value.previewDate||value.weightsDate||value.apiDate||value.announcementDate||'',scores:{},recordType:'model',regionTags:[],
      apiPricing:{status:'unverified',checkedAt,source:value.source,note:'공식 고정 단가를 확인하지 못했습니다.'},
      benchmarkReview:{checkedAt,scope:'benchmark-only',source:value.source,aaStatus:'unconfirmed',note:'공식 조건과 수치가 모두 확인된 평가만 등록했습니다.'}},value);
    upsert(models,v,x=>x.id);
  }
  for(const [key,name,description,direction,domain] of WEEKLY_20261218.metrics)
    metrics[key]=Object.assign({},metrics[key]||{},{key,name,description,direction,domain,rankable:false});
  const rowKey=x=>[x.modelId,x.benchmark,x.cohort,x.modelVariant||''].join('|');
  for(const [modelId,modelVariant,benchmark,score,unit,cohort,source,publishedAt,benchmarkVersion,note] of WEEKLY_20261218.rows){
    const m=models.find(x=>x.id===modelId);
    upsert(rows,{modelId,modelVariant,benchmark,score,unit,cohort,cohortLabel:(m?m.name:modelId)+' 모델 카드 · 제공사 자체 평가',
      source,sourceLabel:(m?m.sourceLabel:'제공사 공식 모델 카드'),sourceType:'provider-reported',rankMode:'reference',
      publishedAt,snapshotDate:null,evaluationDate:null,checkedAt,benchmarkVersion,harness:note,tools:'모델 카드 기재 조건',
      reasoningBudget:'모델 카드 기본 설정',comparisonNote:'제공사가 직접 고른 조건의 값입니다. 같은 모델 카드 안의 비교로만 봅니다.'},rowKey);
  }
  const checks={
    hfReleases:['https://huggingface.co/konantech/Konan-Embedding-21','TinyASR·dots.scribe·Konan-Embedding-21(12-17)과 Caramel-2·Loyal 6GB·AmphionLive-VoiceControl-9B(12-16)를 Hugging Face 공식 모델 카드에서 직접 확인해 등록했습니다.'],
    aaListed:['https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index','Inkling Interaction·Koa Decisions (Preview)는 제공사 원문을 이 환경에서 열지 못해 Artificial Analysis 등록 기준의 독립 출처 레코드로 올렸습니다.']
  };
  for(const [key,[source,note]] of Object.entries(checks))upsert(snapshots,{id:'weekly-20261218-'+key,key,name:key,checkedAt,snapshotDate:checkedAt,source,sourceLabel:'공식 출처',version:'2026-12-18 점검',note},x=>x.id);
}

/* "최신 평가" shortcuts: boards first registered on 2026-12-18 go right after the AA Intelligence
 * Index; the rest of the list keeps its order. Each entry is read from registered rows. */
function applyCurrent20261218(models, metrics, rows, snapshots) {
  const added=[
    ['aaDecisionV21','aa-aadecisionv21-20261218','AA Decision Index v2.1'],
    ['aaS2Sv21','aa-aaspeechtospeechindex-20261218','AA Speech-to-Speech v2.1']
  ].map(([key,cohort,title])=>{
    const r=rows.find(x=>x.benchmark===key&&x.cohort===cohort);
    return r&&{key,cohort,title,date:r.snapshotDate||r.publishedAt||r.checkedAt,source:r.source,unit:r.unit};
  }).filter(Boolean);
  if(typeof globalThis==='undefined'||!added.length)return;
  const previous=globalThis.CURRENT_BENCHMARKS_ACTIVE||(typeof CURRENT_BENCHMARKS!=='undefined'?CURRENT_BENCHMARKS:[]);
  const keys=new Set(added.map(b=>b.key));
  const rest=previous.filter(b=>!keys.has(b.key));
  globalThis.CURRENT_BENCHMARKS_ACTIVE=[...rest.slice(0,1),...added,...rest.slice(1)];
}
