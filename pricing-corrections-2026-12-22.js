/* Price corrections: 2026-12-22 KST, on top of pricing-2026-12-22.js.
 * Replaces launch and promotional prices whose end date has passed with the rate
 * charged now, and keeps the expired rate only as history in the note.
 * A row is applied only while the model still carries the older price
 * (checkedAt before this pack), so a newer pack is never overwritten.
 * Wire into index.html after applyPricing20261222(MODELS).
 */
const PRICE_CORRECTIONS_20261222={
  checkedAt:'2026-12-22',
  // model id: fields that replace the matching apiPricing fields
  updates:{
    'gemini-4-argon':{tier:'표준 API · Global',source:'https://cloud.google.com/vertex-ai/generative-ai/pricing',
      rates:[['입력',4],['출력',20],['캐시 입력',0.2]],
      note:'12월 1일부터 적용된 표준 요금입니다. 11월 30일까지는 도입가로 입력 $2, 출력 $10이었습니다. Gemini API에서는 지원 중단(deprecated)으로 표시된 모델입니다. 12월 15일부터 기존 프로젝트의 요청이 Gemini 4 Carbon으로 자동 연결되고 Carbon 요금이 적용됩니다. 새 프로젝트에서는 호출할 수 없습니다.'},
    'gpt-5-6':{tier:'표준 API · 입력 272K 이하',source:'https://developers.openai.com/api/docs/models/gpt-5.6-sol',
      rates:[['입력',5],['출력',30],['캐시 입력',0.5],['캐시 쓰기 · 30분',6.25],['캐시 쓰기 · 12시간',12.5]],
      note:'판촉 가격(입력 $4, 출력 $20)이 끝난 뒤의 표준 요금입니다. 입력이 272K 토큰을 넘으면 요청 전체에 입력 2배, 출력 1.5배 단가가 적용됩니다.'},
    'solar-pro-4':{tier:'표준 API · 현재 적용가',source:'https://www.upstage.ai/pricing/api',
      rates:[['입력',0.15],['출력',0.6],['캐시 입력',0.03]],
      note:'10월 20일부터 종료일 없이 적용 중인 단가입니다. 공식 가격표의 정가는 입력 $0.30, 출력 $1.20, 캐시 입력 $0.06입니다. 온프레미스 계약 요금은 별도입니다.'},
    'solar-mini-4':{tier:'표준 API · 현재 적용가',source:'https://www.upstage.ai/pricing/api',
      rates:[['입력',0.05],['출력',0.2],['캐시 입력',0.005]],
      note:'10월 11일부터 종료일 없이 적용 중인 단가입니다. 공식 가격표의 정가는 입력 $0.10, 출력 $0.40입니다. 2026년 12월 30일(한국 시간) 서비스가 종료됩니다.'},
    // The discount steps below have fixed dates, so the undated list price stays as the headline.
    'solar-mini-4-5':{tier:'표준 API · 할인 전',source:'https://www.upstage.ai/pricing/api',
      rates:[['입력 정가',0.1],['출력 정가',0.4],['캐시 입력 정가',0.01]],
      note:'UTC 2027년 1월 6일까지는 70% 할인으로 입력 $0.03, 출력 $0.12, 캐시 입력 $0.003입니다. 1월 7일부터는 입력 $0.08, 출력 $0.32, 캐시 입력 $0.008이 적용됩니다.'},
    'deepseek-v4-1-flash-1017':{
      note:'피크는 월~금 01:00~04:00, 06:00~10:00 UTC이며 중국 공휴일은 제외됩니다. 공식 API의 Flash는 현재 1214 버전이 제공하고 단가는 같습니다. Search/Fetch API는 성공한 요청 1,000회당 $0.75입니다.'},
    // Wording only: the gateway's free period is over, and no new rate was confirmed.
    'ling-3-1-flash':{checkedAt:'2026-10-05',
      note:'Vercel AI Gateway의 무료 제공 기간은 2026년 10월 13일에 끝났습니다. 제공사 표준 단가는 확인하지 못했습니다.'}
  }
};

function applyPriceCorrections20261222(models){
  const P=PRICE_CORRECTIONS_20261222;
  for(const m of models){
    const u=P.updates[m.id], p=m.apiPricing;
    if(!u||!p||p.checkedAt>=P.checkedAt)continue;
    const next={...p,checkedAt:P.checkedAt,...u};
    if(u.rates)next.rates=u.rates.map(([label,amount])=>({label,amount}));
    delete next.standardRates;
    m.apiPricing=next;
  }
}
PRICE_CHANGES.push({date:'2027-01-07',models:['solar-mini-4-5'],title:'Solar Mini 4.5 할인율 축소',from:'입력 $0.03 · 출력 $0.12',to:'입력 $0.08 · 출력 $0.32',source:'https://www.upstage.ai/pricing/api',checkedAt:'2026-12-22'});
PRICE_CHANGES.sort((a,b)=>a.date.localeCompare(b.date));
