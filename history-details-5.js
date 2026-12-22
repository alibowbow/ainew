/* AI history detail pages, part 5: 2024 and December 2025 – September 2026 (history-2024-2026-12-22.js). Schema: history-detail.js. */
addHistoryDetails([
{
  id:'gemini-1-5-2024',
  title:'Gemini 1.5가 100만 토큰 컨텍스트를 열다',
  lead:'Google은 2024년 2월 15일 Gemini 1.5 Pro를 공개하며 표준 12.8만 토큰에 더해 일부 개발자에게 100만 토큰 컨텍스트를 열었습니다. 연구 단계에서는 1,000만 토큰까지 시험했다고 밝혔고, 긴 영상·오디오·코드 저장소를 한 번에 읽는 시연을 보였습니다.',
  facts:[['발표','Google · 2024년 2월 15일'],['구조','Mixture-of-Experts(MoE) 기반'],['컨텍스트','표준 12.8만 토큰 · 프리뷰 100만 토큰'],['연구 시험','최대 1,000만 토큰']],
  viz:{type:'bars',title:'한 번에 읽는 토큰 수',unit:'만 토큰',items:[['GPT-4 (2023.03)',3.2,'32K 버전'],['Claude 2.1 (2023.11)',20,'200K'],['Gemini 1.5 Pro 프리뷰 (2024.02)',100,'1M',true]],caption:'100만 토큰은 약 1시간 영상, 11시간 오디오, 70만 단어 분량이라고 Google은 설명했습니다.'},
  sections:[
    {h:'배경',p:['그전까지 긴 문서는 잘게 나눈 뒤 검색으로 필요한 부분만 넣는 방식(RAG)이 일반적이었습니다. 컨텍스트가 몇만 토큰에 머물렀기 때문입니다.']},
    {h:'무엇이 달라졌나',p:['Google은 긴 컨텍스트 안에 숨긴 문장을 찾는 시험(needle in a haystack)에서 높은 재현율을 보고했습니다. 영상 전체를 넣고 특정 장면을 묻거나, 문법서 한 권을 넣고 희소 언어를 번역하는 예시도 함께 공개했습니다.']},
    {h:'의미와 한계',p:['긴 컨텍스트는 이후 주요 모델의 기본 사양이 됐습니다. 다만 입력이 길수록 비용과 응답 시간이 늘고, 정보를 찾는 것과 여러 부분을 엮어 추론하는 것은 별개의 문제로 남았습니다.']}
  ],
  related:['gemini-2023','rag-2020','gemini-2-5-pro-2025'],
  sources:[['Google 블로그: Gemini 1.5','https://blog.google/technology/ai/google-gemini-next-generation-model-february-2024/']]
},
{
  id:'claude-3-2024',
  title:'Claude 3가 크기별 세 모델로 GPT-4급 경쟁에 들어서다',
  lead:'Anthropic은 2024년 3월 4일 Claude 3 제품군을 공개했습니다. 가장 큰 Opus, 균형형 Sonnet, 빠르고 저렴한 Haiku 세 모델로 나눴고, 모두 이미지 입력과 20만 토큰 컨텍스트를 지원했습니다.',
  facts:[['발표','Anthropic · 2024년 3월 4일'],['모델','Opus · Sonnet · Haiku'],['컨텍스트','20만 토큰'],['입력','텍스트 · 이미지']],
  viz:{type:'layers',title:'한 세대, 세 가지 크기',items:[['Haiku','가장 빠르고 저렴 · 대량 처리'],['Sonnet','성능과 속도의 균형 · 기업용 기본'],['Opus','가장 높은 지능 · 복잡한 분석']],caption:'아래에서 위로 갈수록 성능과 가격이 올라갑니다.'},
  sections:[
    {h:'배경',p:['2023년까지 GPT-4가 범용 성능의 기준이었고, 다른 회사들은 주로 한두 개의 모델로 경쟁했습니다.']},
    {h:'무엇이 달라졌나',p:['Anthropic은 Opus가 주요 평가에서 GPT-4를 앞선다고 발표했습니다. 같은 세대를 크기별로 나눠 사용자가 작업에 맞게 고르게 한 점도 특징이었습니다.']},
    {h:'의미',p:['이후 Claude 3.5 Sonnet(2024년 6월)으로 이어지며 Claude가 코딩 분야의 주요 선택지가 되는 출발점이 됐습니다. 세대를 여러 크기로 내는 방식은 업계 표준이 됐습니다.']}
  ],
  related:['gpt-4-2023','claude-computer-use-2024','claude-code-2025'],
  sources:[['Anthropic: Introducing the Claude 3 family','https://www.anthropic.com/news/claude-3-family']]
},
{
  id:'llama-3-2024',
  title:'Llama 3가 15조 토큰으로 학습한 공개 가중치 모델을 내놓다',
  lead:'Meta는 2024년 4월 18일 8B와 70B 크기의 Llama 3를 공개 가중치로 내놓았습니다. Llama 2보다 7배 많은 15조 토큰 이상으로 학습했고, 어휘 12.8만 개의 새 토크나이저를 썼습니다.',
  facts:[['발표','Meta · 2024년 4월 18일'],['크기','8B · 70B'],['학습 데이터','15조 토큰 이상'],['라이선스','Meta Llama 3 Community License']],
  viz:{type:'bars',title:'학습 토큰 수',unit:'조 토큰',items:[['Llama 2 (2023.07)',2,'2T'],['Llama 3 (2024.04)',15,'15T 이상',true]],caption:'모델 크기에 비해 훨씬 많은 데이터를 학습시켜 작은 모델의 성능을 끌어올렸습니다.'},
  sections:[
    {h:'배경',p:['기존 스케일링 연구는 모델 크기에 맞는 적정 데이터량이 있다고 봤습니다. Llama 3는 그보다 훨씬 많은 데이터를 학습해도 성능이 계속 오른다는 것을 보였습니다.']},
    {h:'무엇이 달라졌나',p:['8B 모델이 이전 세대의 훨씬 큰 공개 모델과 비슷하거나 앞서는 결과를 냈습니다. 개인 GPU에서도 돌릴 수 있는 크기여서 파인튜닝과 연구에 널리 쓰였습니다.']},
    {h:'한계',p:['처음 공개 당시 컨텍스트는 8천 토큰이었고 텍스트만 다뤘습니다. 라이선스도 OSI 오픈소스가 아닌 커스텀 조건입니다.']}
  ],
  related:['llama-2023','llama-3-1-405b-2024','llama-4-2025'],
  sources:[['Meta AI: Introducing Meta Llama 3','https://ai.meta.com/blog/meta-llama-3/']]
},
{
  id:'alphafold-3-2024',
  title:'AlphaFold 3가 단백질과 DNA·RNA·약물 분자의 결합까지 예측하다',
  lead:'Google DeepMind와 Isomorphic Labs는 2024년 5월 8일 Nature 논문과 함께 AlphaFold 3를 발표했습니다. 단백질 하나의 구조를 넘어 DNA·RNA·리간드·이온 등이 함께 이루는 복합체 구조를 예측합니다.',
  facts:[['발표','Google DeepMind · Isomorphic Labs · 2024년 5월 8일'],['게재','Nature'],['대상','단백질 · DNA · RNA · 리간드 · 이온 · 화학 수식'],['제공','비상업 연구용 AlphaFold Server']],
  viz:{type:'compare',title:'AlphaFold 2에서 3으로',before:{label:'AlphaFold 2 (2020)',points:['단백질 구조 예측','아미노산 서열 → 3차원 구조','단백질 하나에 초점']},after:{label:'AlphaFold 3 (2024)',points:['생체 분자 복합체 구조 예측','확산(diffusion) 기반 구조 생성','약물 분자와 단백질의 결합 예측']},caption:'구조 예측의 범위가 분자 사이의 상호작용으로 넓어졌습니다.'},
  sections:[
    {h:'배경',p:['AlphaFold 2는 단백질 구조 예측 문제를 사실상 풀었다는 평가를 받았습니다. 하지만 신약 개발에 필요한 것은 단백질이 다른 분자와 어떻게 결합하는지였습니다.']},
    {h:'무엇이 달라졌나',p:['AlphaFold 3는 원자 좌표를 직접 생성하는 확산 모듈을 써서 여러 종류의 분자를 한 모델로 다룹니다. 발표 측은 단백질-리간드 결합 예측에서 기존 도킹 방법보다 정확하다고 보고했습니다.']},
    {h:'한계',p:['처음에는 코드와 가중치가 공개되지 않아 비판을 받았고, 이후 학술 목적에 한해 공개됐습니다. 예측 구조는 실험 검증을 대체하지 않습니다.']}
  ],
  related:['alphafold-2-2020','nobel-ai-2024'],
  sources:[['Google 블로그: AlphaFold 3','https://blog.google/technology/ai/google-deepmind-isomorphic-alphafold-3-ai-model/']]
},
{
  id:'llama-3-1-405b-2024',
  title:'Llama 3.1 405B가 공개 가중치로 최상위 모델에 다가서다',
  lead:'Meta는 2024년 7월 23일 Llama 3.1을 공개하며 4,050억 파라미터 모델을 공개 가중치로 내놓았습니다. 컨텍스트를 12.8만 토큰으로 늘리고 8개 언어를 지원했으며, 라이선스에서 출력을 다른 모델 학습에 쓰는 것도 허용했습니다.',
  facts:[['발표','Meta · 2024년 7월 23일'],['크기','8B · 70B · 405B'],['컨텍스트','12.8만 토큰'],['학습','H100 GPU 1만 6천 개 이상']],
  viz:{type:'steps',title:'Llama 공개 가중치의 흐름',items:[['2023.02','LLaMA: 연구용 공개'],['2023.07','Llama 2: 상업적 사용 허용'],['2024.04','Llama 3: 15조 토큰 학습'],['2024.07','Llama 3.1: 405B · 128K'],['2025.04','Llama 4: MoE · 멀티모달']],caption:'Meta는 세대마다 공개 범위와 크기를 넓혀 왔습니다.'},
  sections:[
    {h:'배경',p:['그때까지 최상위 성능은 폐쇄형 API 모델의 영역이었고, 공개 모델은 한 단계 아래로 여겨졌습니다.']},
    {h:'무엇이 달라졌나',p:['Meta는 405B가 여러 평가에서 GPT-4o·Claude 3.5 Sonnet과 비슷한 수준이라고 발표했습니다. 큰 모델의 출력으로 작은 모델을 학습시키는 증류와 합성 데이터 생성에 쓸 수 있게 한 점도 중요했습니다.']},
    {h:'한계',p:['405B를 직접 돌리려면 대형 GPU 서버가 필요해, 대부분은 클라우드 호스팅으로 사용했습니다.']}
  ],
  related:['llama-3-2024','llama-4-2025','deepseek-v3-2024'],
  sources:[['Meta AI: Introducing Llama 3.1','https://ai.meta.com/blog/meta-llama-3-1/']]
},
{
  id:'eu-ai-act-2024',
  title:'EU AI 법이 발효되다',
  lead:'EU AI 법(AI Act)이 2024년 8월 1일 발효됐습니다. AI 시스템을 위험 수준에 따라 나누고, 수준이 높을수록 무거운 의무를 지우는 세계 첫 포괄적 AI 규제입니다. 조항은 발효 후 단계적으로 적용됩니다.',
  facts:[['발효','2024년 8월 1일'],['금지 조항 적용','발효 6개월 후'],['범용 AI 모델 규정','발효 12개월 후'],['대부분 조항','발효 24개월 후']],
  viz:{type:'layers',title:'위험 수준에 따른 4단계',items:[['최소 위험','스팸 필터 등 · 별도 의무 없음'],['제한적 위험','챗봇·생성 콘텐츠 · 투명성 의무'],['고위험','채용·교육·의료 등 · 적합성 평가와 관리 의무'],['허용 불가','사회적 점수 매기기 등 · 금지']],caption:'위로 갈수록 규제가 무거워집니다.'},
  sections:[
    {h:'배경',p:['생성형 AI가 빠르게 확산되자 각국이 규제 방식을 고민했고, EU는 제품 안전 규제처럼 위험 기반 접근을 택했습니다.']},
    {h:'범용 AI 모델',p:['범용 AI 모델 제공자에게는 기술 문서 작성, 저작권 정책, 학습 데이터 요약 공개 등이 요구됩니다. 체계적 위험이 있는 대형 모델은 평가와 사고 보고 의무가 추가됩니다.']},
    {h:'의미와 논쟁',p:['EU에서 서비스하는 해외 기업에도 적용돼 영향력이 큽니다. 혁신을 늦춘다는 비판과 실효성이 부족하다는 비판이 함께 나옵니다.']}
  ],
  related:['chatgpt-2022','stargate-2025'],
  sources:[['European Commission: AI Act enters into force','https://commission.europa.eu/news/ai-act-enters-force-2024-08-01_en']]
},
{
  id:'nobel-ai-2024',
  title:'노벨 물리학상과 화학상이 AI 연구에 돌아가다',
  lead:'2024년 노벨 물리학상은 인공 신경망 기계학습의 토대를 놓은 존 홉필드와 제프리 힌턴에게 돌아갔습니다. 화학상은 계산 기반 단백질 설계의 데이비드 베이커, 단백질 구조 예측(AlphaFold)의 데미스 허사비스·존 점퍼가 받았습니다.',
  facts:[['물리학상 발표','2024년 10월 8일 · 홉필드 · 힌턴'],['물리학상 공로','인공 신경망 기계학습을 가능하게 한 발견과 발명'],['화학상 발표','2024년 10월 9일 · 베이커 · 허사비스 · 점퍼'],['화학상 공로','계산 단백질 설계 · 단백질 구조 예측']],
  viz:{type:'steps',title:'수상으로 이어진 연구',items:[['1982','홉필드 네트워크: 연상 기억'],['1985','힌턴 등: 볼츠만 머신'],['2003','베이커: 새로운 단백질 설계'],['2020','AlphaFold 2: 구조 예측'],['2024','노벨 물리학상 · 화학상']],caption:'수십 년에 걸친 연구가 같은 해 두 분야에서 인정받았습니다.'},
  sections:[
    {h:'물리학상',p:['홉필드는 물리학의 에너지 개념으로 패턴을 저장하고 복원하는 네트워크를 만들었습니다. 힌턴은 이를 바탕으로 데이터의 특징을 스스로 학습하는 볼츠만 머신을 제안했습니다.']},
    {h:'화학상',p:['베이커는 자연에 없는 새 단백질을 계산으로 설계했습니다. 허사비스와 점퍼는 AlphaFold로 알려진 거의 모든 단백질의 구조를 예측했습니다.']},
    {h:'의미',p:['AI가 다른 과학의 도구이자 연구 대상으로 공식 인정받았습니다. 힌턴은 수상 직후에도 AI의 위험을 경고하는 목소리를 냈습니다.']}
  ],
  related:['backprop-1986','alphafold-2-2020','alphafold-3-2024'],
  sources:[['Nobel Prize: Physics 2024','https://www.nobelprize.org/prizes/physics/2024/summary/'],['Nobel Prize: Chemistry 2024','https://www.nobelprize.org/prizes/chemistry/2024/summary/']]
},
{
  id:'claude-computer-use-2024',
  title:'Claude가 화면을 보고 마우스와 키보드를 다루기 시작하다',
  lead:'Anthropic은 2024년 10월 22일 업그레이드한 Claude 3.5 Sonnet과 Claude 3.5 Haiku를 발표하며, 컴퓨터 사용(computer use) 기능을 공개 베타로 내놓았습니다. 모델이 화면 스크린샷을 보고 커서를 옮기고 클릭하고 글자를 입력합니다.',
  facts:[['발표','Anthropic · 2024년 10월 22일'],['모델','업그레이드된 Claude 3.5 Sonnet'],['제공','API 공개 베타'],['OSWorld (스크린샷만)','14.9% · 당시 다음 순위 7.8%']],
  viz:{type:'flow',title:'컴퓨터 사용의 반복 구조',steps:[['스크린샷','현재 화면을 이미지로 받음'],['판단','다음 행동을 결정'],['행동','커서 이동 · 클릭 · 입력'],['확인','새 스크린샷으로 결과 확인']],loop:true,caption:'사람이 화면을 보며 일하는 과정을 그대로 반복합니다.'},
  sections:[
    {h:'배경',p:['그전의 AI 에이전트는 각 서비스가 제공하는 API로만 작업할 수 있었습니다. API가 없는 프로그램은 다룰 수 없었습니다.']},
    {h:'무엇이 달라졌나',p:['화면을 보고 사람처럼 조작하므로 이론상 어떤 프로그램이든 다룰 수 있습니다. Anthropic은 OSWorld 평가에서 당시 다른 AI 시스템의 두 배 가까운 점수를 보고했습니다.']},
    {h:'한계',p:['발표 당시 스스로 "실험적이고 때때로 번거롭고 오류가 잦다"고 밝혔습니다. 사람의 성공률보다 크게 낮았고, 화면 속 지시문을 이용한 공격 위험도 지적됐습니다.']}
  ],
  related:['operator-2025','claude-3-2024','mcp-2024'],
  sources:[['Anthropic: Claude 3.5 models and computer use','https://www.anthropic.com/news/3-5-models-and-computer-use']]
},
{
  id:'mcp-2024',
  title:'MCP가 AI와 도구를 잇는 공개 표준으로 나오다',
  lead:'Anthropic은 2024년 11월 25일 Model Context Protocol(MCP)을 오픈소스로 공개했습니다. AI 앱(클라이언트)이 파일·데이터베이스·업무 도구(서버)에 연결되는 방식을 하나의 프로토콜로 정했습니다.',
  facts:[['발표','Anthropic · 2024년 11월 25일'],['형태','오픈소스 프로토콜 · SDK'],['구성','클라이언트 · 서버 · 도구 · 리소스 · 프롬프트'],['초기 연결','Google Drive · Slack · GitHub · Postgres 등']],
  viz:{type:'compare',title:'도구 연동 방식의 변화',before:{label:'MCP 이전',points:['AI 앱마다 도구별 연동을 따로 개발','M개 앱 × N개 도구만큼 작업','재사용이 어려움']},after:{label:'MCP 이후',points:['도구는 MCP 서버 하나만 만들면 됨','어느 MCP 클라이언트에서나 재사용','M + N개 작업으로 줄어듦']},caption:'USB처럼 하나의 규격으로 연결한다는 비유가 자주 쓰였습니다.'},
  sections:[
    {h:'배경',p:['에이전트가 실제 업무를 하려면 사내 데이터와 도구에 접근해야 하는데, 연동 방식이 제각각이라 매번 새로 만들어야 했습니다.']},
    {h:'확산',p:['MCP는 이후 여러 AI 회사와 IDE·업무 도구가 채택하면서 에이전트 연결의 사실상 표준이 됐습니다.']},
    {h:'한계',p:['외부 서버가 모델에게 도구 설명과 데이터를 넘기므로, 악성 서버나 프롬프트 주입에 대한 보안 관리가 중요한 과제로 남았습니다.']}
  ],
  related:['claude-computer-use-2024','claude-code-2025','react-2022'],
  sources:[['Anthropic: Introducing the Model Context Protocol','https://www.anthropic.com/news/model-context-protocol']]
},
{
  id:'deepseek-v3-2024',
  title:'DeepSeek-V3가 적은 학습 비용으로 최상위권에 오르다',
  lead:'DeepSeek은 2024년 12월 26일 전체 671B·토큰당 활성 37B의 MoE 모델 DeepSeek-V3를 공개 가중치로 내놓았습니다. 14.8조 토큰으로 학습했고, 전체 학습에 H800 GPU 278.8만 시간이 들었다고 밝혔습니다.',
  facts:[['공개','DeepSeek · 2024년 12월 26일'],['구조','MoE · 전체 671B · 활성 37B'],['학습','14.8조 토큰 · H800 278.8만 GPU 시간'],['기법','MLA 어텐션 · 보조 손실 없는 부하 분산 · FP8 학습 · 다중 토큰 예측']],
  viz:{type:'bars',title:'학습에 쓴 GPU 시간 (발표 기준)',unit:'만 GPU 시간',items:[['Llama 3.1 405B (H100)',3084,'모델 카드 기준'],['DeepSeek-V3 (H800)',278.8,'기술 보고서 기준',true]],lowerIsBetter:true,caption:'GPU 종류와 산정 범위가 달라 직접 비교에는 한계가 있습니다. DeepSeek의 수치는 최종 학습만 포함합니다.'},
  sections:[
    {h:'배경',p:['최상위 모델은 막대한 연산이 있어야 만들 수 있다는 인식이 강했고, 미국의 수출 규제로 중국 기업은 고성능 GPU 확보가 어려웠습니다.']},
    {h:'무엇이 달라졌나',p:['MoE로 토큰마다 일부 전문가만 계산하고, FP8 저정밀 학습과 통신 최적화로 비용을 크게 줄였습니다. 공개 평가에서 당시 최상위 폐쇄형 모델과 비슷한 결과를 냈습니다.']},
    {h:'의미와 한계',p:['한 달 뒤 이 모델을 바탕으로 한 DeepSeek-R1이 나오며 시장에 큰 충격을 줬습니다. 발표된 비용은 최종 학습 실행분이며, 연구·실험·데이터 비용은 포함하지 않습니다.']}
  ],
  related:['deepseek-r1-2025','llama-3-1-405b-2024','deepseek-v4-pro-2026'],
  sources:[['DeepSeek-V3 모델 카드','https://huggingface.co/deepseek-ai/DeepSeek-V3']]
},
{
  id:'gpt-5-2-2025',
  title:'GPT-5.2가 전문 지식 업무를 겨냥하다',
  lead:'OpenAI는 2025년 12월 11일 GPT-5.2를 내놓으며 전문 지식 업무를 핵심 목표로 내세웠습니다. 컨텍스트는 40만 토큰, API 표준 단가는 100만 토큰당 입력 $1.75·출력 $14입니다.',
  facts:[['출시','OpenAI · 2025년 12월 11일'],['컨텍스트','40만 토큰'],['API 단가','입력 $1.75 · 출력 $14 (100만 토큰)'],['별도 요금','배치 · 캐시 · 도구 사용']],
  viz:{type:'steps',title:'GPT-5 개정판의 흐름',items:[['2025.08.07','GPT-5'],['2025.11.13','GPT-5.1 (OpenRouter 등재일)'],['2025.12.11','GPT-5.2'],['2026.02.05','GPT-5.3-Codex'],['2026.03.05','GPT-5.4']],caption:'날짜는 이 사이트 카탈로그 기록 기준입니다.'},
  sections:[
    {h:'배경',p:['GPT-5 이후 경쟁은 수학·코딩 벤치마크 점수만으로는 구분이 어려워졌고, 실제 업무 결과물의 품질이 새 기준으로 떠올랐습니다.']},
    {h:'무엇이 달라졌나',p:['OpenAI는 GPT-5.2를 문서·분석·스프레드시트 같은 전문 업무를 처리하는 모델로 소개했습니다.']},
    {h:'의미',p:['이후 GPT-5.x 개정판이 1~2개월 간격으로 이어지는 출발점이 됐습니다.']}
  ],
  related:['gpt-5-2025','gpt-5-4-2026','claude-opus-4-5-2025'],
  sources:[['OpenAI: Introducing GPT-5.2','https://openai.com/index/introducing-gpt-5-2/']]
},
{
  id:'opus-4-6-codex-2026',
  title:'Claude Opus 4.6과 GPT-5.3-Codex가 같은 날 나오다',
  lead:'2026년 2월 5일 Anthropic은 Claude Opus 4.6을, OpenAI는 GPT-5.3-Codex를 공개했습니다. Opus 4.6은 100만 토큰 컨텍스트를 지원하고, GPT-5.3-Codex는 장기 실행형 코딩과 도구 사용을 위한 모델입니다.',
  facts:[['출시','2026년 2월 5일'],['Claude Opus 4.6','컨텍스트 100만 토큰 · 입력 $5 · 출력 $25'],['Opus 4.6 발표 수치','BigLaw 90.2 · MRCR v2 76.0 · HLE 53.0'],['GPT-5.3-Codex','장기 실행형 코딩 · 도구 사용']],
  viz:{type:'steps',title:'Claude Opus의 2026년',items:[['2026.02.05','Opus 4.6'],['2026.04.16','Opus 4.7'],['2026.05.28','Opus 4.8'],['2026.07.24','Opus 5'],['2026.09.22','Opus 5.5']],caption:'날짜는 이 사이트 카탈로그 기록 기준입니다.'},
  sections:[
    {h:'배경',p:['2025년 Claude Code와 Codex가 나오면서 코딩 에이전트는 두 회사 모두의 핵심 제품이 됐습니다.']},
    {h:'무엇이 달라졌나',p:['두 회사가 같은 날 코딩·장기 작업용 모델을 내놓으며 출시 경쟁이 주 단위로 좁아졌습니다. Opus 4.6은 법률 문서(BigLaw)와 장문 검색(MRCR v2) 수치를 함께 내세웠습니다.']},
    {h:'의미',p:['이후 Opus는 넉 달 안에 4.7·4.8을 거쳐 5세대로 넘어갔습니다. 회사들이 각자 고른 평가를 발표하므로 수치는 같은 조건에서 비교해야 합니다.']}
  ],
  related:['claude-code-2025','claude-opus-4-5-2025','claude-opus-5-2026'],
  sources:[['Anthropic: Claude Opus 4.6','https://www.anthropic.com/news/claude-opus-4-6']]
},
{
  id:'gpt-5-4-2026',
  title:'GPT-5.4로 GPT-5 개정판이 1~2개월 간격으로 이어지다',
  lead:'OpenAI는 2026년 3월 5일 전문 지식 작업과 코딩용 GPT-5.4를 내놓았습니다. 2025년 12월 GPT-5.2, 2026년 2월 GPT-5.3-Codex에 이은 개정이며, API 표준 단가는 입력 $2.5·출력 $15입니다.',
  facts:[['출시','OpenAI · 2026년 3월 5일'],['API 단가','입력 $2.5 · 출력 $15 (27.2만 입력 토큰 이하)'],['장문 단가','입력 2배 · 출력 1.5배'],['후속','GPT-5.5 (4월 23일) · GPT-5.6 (7월 9일)']],
  viz:{type:'bars',title:'GPT-5.x 출력 단가 (100만 토큰)',unit:'$',items:[['GPT-5.2 (2025.12)',14,''],['GPT-5.4 (2026.03)',15,'',true]],caption:'카탈로그에 기록된 표준 처리 단가입니다.'},
  sections:[
    {h:'배경',p:['2025년 하반기부터 주요 회사들은 큰 세대 교체 대신 짧은 간격의 개정판을 내기 시작했습니다.']},
    {h:'무엇이 달라졌나',p:['GPT-5.4는 긴 입력에 별도 단가를 매겨, 컨텍스트 길이에 따라 비용이 달라지는 구조를 분명히 했습니다.']},
    {h:'의미',p:['개정 주기가 짧아지면서 서비스 운영자는 모델 버전을 고정하기보다 정기적으로 평가하고 교체하는 체계가 필요해졌습니다.']}
  ],
  related:['gpt-5-2-2025','gpt-6-astra-2026','gpt-5-2025'],
  sources:[['OpenAI: Introducing GPT-5.4','https://openai.com/index/introducing-gpt-5-4/']]
},
{
  id:'claude-opus-5-2026',
  title:'Claude Opus 5가 5세대를 열다',
  lead:'Anthropic은 2026년 7월 24일 Claude Opus 5를 공개했습니다. 자사 Frontier-Bench에서 Opus 4.8의 두 배가 넘는 결과를 보고했고, 100만 토큰 컨텍스트와 입력 $5·출력 $25 단가는 이전 세대와 같게 유지했습니다.',
  facts:[['출시','Anthropic · 2026년 7월 24일'],['컨텍스트','100만 토큰'],['API 단가','입력 $5 · 출력 $25 (100만 토큰)'],['발표 수치','Frontier-Bench에서 Opus 4.8의 2배 이상']],
  viz:{type:'compare',title:'Opus 4.8에서 Opus 5로',before:{label:'Claude Opus 4.8 (2026.05)',points:['컴퓨터 사용·브라우저 에이전트 개선','4세대의 마지막 개정']},after:{label:'Claude Opus 5 (2026.07)',points:['Frontier-Bench 2배 이상','같은 단가 유지','100만 토큰 컨텍스트']},caption:'가격은 그대로 두고 세대를 올렸습니다.'},
  sections:[
    {h:'배경',p:['Opus는 2026년 상반기에만 4.6·4.7·4.8 세 번 개정되며 코딩·에이전트 작업 성능을 올려 왔습니다.']},
    {h:'무엇이 달라졌나',p:['Opus 5는 세대 번호를 올린 첫 모델로, 같은 가격에 더 높은 성능을 내세웠습니다.']},
    {h:'이후',p:['두 달 뒤 9월 22일 Opus 5.5가 나와 단가를 입력 $4·출력 $20으로 낮췄습니다. Frontier-Bench는 Anthropic이 발표한 평가라 독립 평가와 함께 봐야 합니다.']}
  ],
  related:['opus-4-6-codex-2026','claude-fable-5-2-2026','gpt-6-astra-2026'],
  sources:[['Anthropic: Claude Opus 5','https://www.anthropic.com/news/claude-opus-5'],['Claude Platform: Opus 5.5','https://platform.claude.com/docs/en/models/opus-5-5/overview']]
},
{
  id:'gemini-robotics-2-2026',
  title:'Gemini Robotics 2가 휴머노이드의 전신 제어로 넓어지다',
  lead:'Google DeepMind는 2026년 7월 30일 2세대 로봇 모델인 Gemini Robotics 2를 발표했습니다. 휴머노이드를 포함한 여러 로봇에 전신 지능(whole-body intelligence)을 제공하는 VLA로, 추론용 ER 2와 기기 내 실행용 On-Device 2를 함께 내놓았습니다.',
  facts:[['발표','Google DeepMind · 2026년 7월 30일'],['구성','Gemini Robotics 2 (VLA) · ER 2 (추론) · On-Device 2'],['시연 로봇','Apollo 휴머노이드 · Franka 양팔 등'],['제공','얼리 액세스 파트너 한정 · 공개 가중치·API 없음']],
  viz:{type:'layers',title:'세 모델의 역할',items:[['On-Device 2','로봇 기기에서 로컬 실행 · 200개 미만 예시로 새 과제 적응'],['Gemini Robotics 2','시각·언어를 보고 몸 전체의 행동을 출력하는 VLA'],['ER 2','공간 이해·계획·성공 판정을 맡는 추론 모델']],caption:'카탈로그에 기록된 각 모델의 설명을 정리했습니다.'},
  sections:[
    {h:'배경',p:['1세대 Gemini Robotics(2025년 3월)는 주로 로봇 팔의 조작 작업을 다뤘습니다.']},
    {h:'무엇이 달라졌나',p:['2세대는 손과 팔을 넘어 몸 전체를 쓰는 작업으로 범위를 넓혔고, 휴머노이드에서 과제별 성공률을 공개했습니다.']},
    {h:'한계',p:['제공이 얼리 액세스 파트너로 한정돼 외부에서 성능을 재현하기 어렵습니다.']}
  ],
  related:['genie-3-2025','shakey-1970','claude-opus-5-2026'],
  sources:[['Google DeepMind: Gemini Robotics 2','https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/'],['Gemini Robotics VLA 모델 페이지','https://deepmind.google/models/gemini-robotics/vla/']]
},
{
  id:'deepseek-v4-pro-2026',
  title:'DeepSeek-V4-Pro가 1.6조 파라미터 공개 모델을 정식 출시하다',
  lead:'DeepSeek은 2026년 8월 13일 V4 프리뷰 이후 DeepSeek-V4-Pro를 정식 출시했습니다. 전체 1.6T·활성 49B의 MoE 모델로 100만 토큰 컨텍스트를 지원하며 MIT 라이선스로 가중치를 공개했습니다.',
  facts:[['정식 출시','DeepSeek · 2026년 8월 13일'],['구조','전체 1.6T · 활성 49B'],['컨텍스트','100만 토큰'],['API 단가','비혼잡 시간 입력 $0.66 · 출력 $1.98 (혼잡 시간 2배)']],
  viz:{type:'bars',title:'출력 단가 비교 (100만 토큰, 카탈로그 기준)',unit:'$',items:[['GPT-6 Astra',50,'2026.09'],['Claude Opus 5',25,'2026.07'],['GPT-5.4',15,'2026.03'],['DeepSeek-V4-Pro',1.98,'2026.08 · 비혼잡 시간',true]],lowerIsBetter:true,caption:'각 모델의 표준 단가이며 출시 시점과 성능이 서로 다릅니다.'},
  sections:[
    {h:'배경',p:['DeepSeek은 V3·R1 이후 공개 가중치와 낮은 가격으로 최상위권과 경쟁해 왔습니다.']},
    {h:'무엇이 달라졌나',p:['V4-Pro는 1조 파라미터를 넘는 규모를 MIT 라이선스로 공개했습니다. 공식 변경 기록에는 Terminal-Bench·NL2Repo·CyberGym 결과가 하니스 정보와 함께 실렸습니다.']},
    {h:'의미와 한계',p:['폐쇄형 최상위 모델과의 단가 차이가 수십 배로 벌어져 가격 압박이 이어졌습니다. 다만 1.6T 모델은 직접 호스팅하기 어려워 대부분 API나 호스팅 업체를 거쳐 씁니다.']}
  ],
  related:['deepseek-v3-2024','deepseek-r1-2025','deepseek-1214-2026'],
  sources:[['DeepSeek: V4-Pro GA release','https://api-docs.deepseek.com/news/news260813/']]
},
{
  id:'gpt-6-astra-2026',
  title:'GPT-6 Astra가 6세대를 열다',
  lead:'OpenAI는 2026년 9월 3일 GPT-6 Astra를 제한된 기관부터 롤아웃했습니다. 컴퓨터 사용·에이전트 코딩·과학·전문 업무를 겨냥한 모델로, 이후 ChatGPT 유료 요금제와 OpenAI API·Azure·Amazon Bedrock으로 순차 확대됐습니다.',
  facts:[['출시','OpenAI · 2026년 9월 3일 (제한적 롤아웃)'],['컨텍스트','105만 토큰 · 최대 출력 12.8만 토큰'],['API 단가','입력 $10 · 출력 $50 (장문은 $20 · $75)'],['같은 세대','GPT-6 Sol · GPT-6 Luna (9월 22일)']],
  viz:{type:'layers',title:'GPT-6 세대의 구성',items:[['GPT-6 Luna','대량의 저비용 작업'],['GPT-6 Sol','복잡한 코딩·에이전트 작업'],['GPT-6 Astra','컴퓨터 사용·과학·전문 업무의 최상위 모델']],caption:'카탈로그에 기록된 각 모델의 설명입니다.'},
  sections:[
    {h:'배경',p:['GPT-5.x 개정판이 1~2개월 간격으로 이어진 뒤, OpenAI는 9월에 세대 번호를 6으로 올렸습니다.']},
    {h:'무엇이 달라졌나',p:['Astra는 제한된 기관부터 시작해 점차 넓히는 방식으로 출시됐습니다. 같은 달 Sol과 Luna가 나오며, 크기 대신 이름으로 성능·가격 등급을 나누는 구성이 됐습니다.']},
    {h:'이후',p:['GPT-6.1(9~10월), GPT-6.2(11월), GPT-6.3 Astra(12월)로 이어졌습니다.']}
  ],
  related:['gpt-5-4-2026','gpt-6-2-2026','gpt-6-3-astra-2026'],
  sources:[['OpenAI: GPT-6 Astra','https://openai.com/index/gpt-6-astra/']]
}
]);
