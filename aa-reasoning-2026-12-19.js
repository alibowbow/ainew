/* AA's default partition chart plus Persistent from its reasoning highlights. */
const AA_REASONING_20261219={
  checkedAt:'2026-12-19',
  metrics:[['hleDiamondReasoning','HLE-Diamond · 추론','추론 500문항의 정답률입니다. 지식 500문항을 포함한 전체 평가는 별도로 봅니다.','higher','reasoning']],
  boards:[{
    key:'hleDiamondReasoning',cohort:'aa-hlediamond-reasoning-20261219',
    label:'HLE-Diamond · 추론 500문항 · AA · 2026-12-19 확인 · 발췌',
    version:'HLE-Diamond · Reasoning (500) · pass@1',unit:'%',
    source:'https://artificialanalysis.ai/evaluations/hle-diamond',sourceLabel:'Artificial Analysis · Score by Partition / Reasoning',
    harness:'Artificial Analysis · HLE 공식 시스템 프롬프트 · 문항당 1회 · GPT-5.6 Luna (medium) 공식 채점 프롬프트',
    tools:'도구 없음',reasoningBudget:'행별 설정 참조 · 토큰 예산 미공개',
    comparisonNote:'AA가 공개한 추론 부문 기본 차트와 상단 요약에서 확인한 설정입니다. 전체 점수와 분리하며 숫자는 등록 설정 내 점수순입니다.',
    auditNote:'기본 차트 31개 설정과 추론 부문 요약의 GPT-6.3 Astra Persistent를 수록했습니다. 평가 실행일은 미기재입니다.',
    rows:[
      ["gpt-6-3-astra","Persistent",null,88,null,null,"88.0"],
      ["claude-fable-5-2","Max, Default Fallback",null,85.6,null,null,"85.6"],
      ["gpt-6-3-astra","Max",null,86.6,null,null,"86.6"],
      ["gemini-4-neon","Xhigh",null,82.2,null,null,"82.2"],
      ["claude-opus-5-5","Max, Default Fallback",null,78,null,null,"78.0"],
      ["gemini-4-carbon","High",null,79.6,null,null,"79.6"],
      ["gpt-6-2-sol","Max",null,78.6,null,null,"78.6"],
      ["claude-sonnet-5-5","Max, Default Fallback",null,68,null,null,"68.0"],
      ["gemini-4-hydrogen","Xhigh",null,68.8,null,null,"68.8"],
      ["gpt-6-1-terra","Max",null,65.4,null,null,"65.4"],
      ["muse-wonder-full","Max",null,61.2,null,null,"61.2"],
      ["kimi-k3-1-pro","",null,44.8,null,null,"44.8"],
      ["minimax-m4","Max",null,52.2,null,null,"52.2"],
      ["muse-wonder","Max",null,50.4,null,null,"50.4"],
      ["qwen4-max","",null,52.4,null,null,"52.4"],
      ["deepseek-v4-1-flash-1214","Max",null,43.8,null,null,"43.8"],
      ["glm-5-4","Max",null,49.4,null,null,"49.4"],
      ["muse-ember-1-1","Max",null,41.8,null,null,"41.8"],
      ["mistral-5-flash-preview","Max",null,47.4,null,null,"47.4"],
      ["amazon-ergo-1-0","",null,26.8,null,null,"26.8"],
      ["claude-haiku-5-5","Max",null,44.8,null,null,"44.8"],
      ["grok-4-7","Xhigh",null,31,null,null,"31.0"],
      ["hy4","",null,42.8,null,null,"42.8"],
      ["inkling-2-small","",null,38.4,null,null,"38.4"],
      ["gpt-6-luna","Max",null,31,null,null,"31.0"],
      ["qwen4-35b-a3b","Xhigh",null,16.2,null,null,"16.2"],
      ["solar-mini-4-5","",null,21.2,null,null,"21.2"],
      ["reflection-beam","",null,17.8,null,null,"17.8"],
      ["nemotron-3-5-super-vl-120b-a12b","",null,12.2,null,null,"12.2"],
      ["gpt-6-2-astra","Max · AA 지원 종료 표시",null,84.8,null,null,"84.8"],
      ["ling-3-2-flash","",null,24.4,null,null,"24.4"],
      ["k2-horizon-375b-a23b","",null,14,null,null,"14.0"]
    ]
  }]
};
function applyAaReasoning20261219(models,metrics,rows,snapshots){
  applyBenchPack(AA_REASONING_20261219,models,metrics,rows,snapshots);
}
