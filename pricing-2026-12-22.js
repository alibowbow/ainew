/* API price check, 2026-12-22 KST.
 * - Gemini 4 Carbon and Argon: the introductory rate ended on 2026-11-30, so the standing rate replaces it.
 * - Cached-input rates that the official Gemini table lists for Helium and Hydrogen.
 * - PRICE_CHANGES: rate changes the providers have already dated, with the page that says so.
 * - PRICE_EQUIVALENTS: per-image / per-second / per-hour figures the provider itself derives from token rates. */
const PRICE_CHECK_20261222 = '2026-12-22';
const GEMINI_PRICE_PAGE = 'https://ai.google.dev/gemini-api/docs/pricing';
const OPENAI_PRICE_PAGE = 'https://developers.openai.com/api/docs/pricing';
function applyPricing20261222(models){
  const byId = id => models.find(model => model.id === id);
  const carbon = byId('gemini-4-carbon');
  if (carbon) carbon.apiPricing = {status: 'verified', currency: 'USD', unit: '100만 토큰', tier: 'Gemini API 유료 Standard', checkedAt: PRICE_CHECK_20261222, source: GEMINI_PRICE_PAGE,
    rates: [{label: '입력', amount: 4}, {label: '출력', amount: 20}, {label: '캐시 입력', amount: 0.2}],
    note: '입력 $2 · 출력 $10였던 도입가는 11월 30일에 끝났습니다. Batch와 Flex는 절반 요금입니다.'};
  const argon = byId('gemini-4-argon');
  if (argon) argon.apiPricing = {status: 'verified', currency: 'USD', unit: '100만 토큰', tier: '도입가 종료 후 요금', checkedAt: '2026-10-31', source: GEMINI_PRICE_PAGE,
    rates: [{label: '입력', amount: 4}, {label: '출력', amount: 20}],
    note: '공식 가격 페이지가 12월 1일부터 적용한다고 예고한 요금입니다. 도입가는 입력 $2 · 출력 $10였습니다. 12월 22일 가격표 목록에서는 Argon을 찾지 못했습니다.'};
  for (const id of ['gemini-helium', 'gemini-4-hydrogen']) {
    const model = byId(id), pricing = model && model.apiPricing;
    if (!pricing || !pricing.rates || pricing.rates.some(rate => rate.label === '캐시 입력')) continue;
    model.apiPricing = Object.assign({}, pricing, {tier: 'Gemini API 유료 Standard', checkedAt: PRICE_CHECK_20261222, source: GEMINI_PRICE_PAGE,
      rates: pricing.rates.concat({label: '캐시 입력', amount: 0.075}), note: '사고 토큰은 출력 요금에 포함됩니다. Batch와 Flex는 절반 요금입니다.'});
  }
}
const PRICE_CHANGES = [
  {date: '2026-12-01', models: ['gemini-4-carbon', 'gemini-4-argon'], title: 'Gemini 4 Carbon · Argon 도입가 종료', from: '입력 $2 · 출력 $10', to: '입력 $4 · 출력 $20', source: GEMINI_PRICE_PAGE, checkedAt: PRICE_CHECK_20261222},
  {date: '2026-12-31', approx: '이후', models: ['openai-healthcare-config', 'gpt-6-rosalind-research', 'gpt-6-astra-law'], title: 'OpenAI 의료 · 법률 · 생명과학 모델 프로모션', from: '프로모션 요금', to: '최소 12월 31일까지 유지, 이후 요금 미발표', source: OPENAI_PRICE_PAGE, checkedAt: PRICE_CHECK_20261222},
  {date: '2027-01-01', models: ['gemini-3-8-flash'], title: 'Gemini 3.8 Flash 표준 요금 인상', from: '입력 $0.75 · 출력 $3.75', to: '입력 $1.50 · 출력 $7.50', source: GEMINI_PRICE_PAGE, checkedAt: PRICE_CHECK_20261222},
  {date: '2027-01-01', models: ['gemini-3-8-flash-tts', 'gemini-3-8-flash-lite-tts'], title: 'Gemini 3.8 Flash TTS · Flash-Lite TTS 인상', from: '음성 출력 $9 · $6', to: '음성 출력 $18 · $12', source: GEMINI_PRICE_PAGE, checkedAt: PRICE_CHECK_20261222},
  {date: '2027-01-01', models: ['fish-transcribe-2-pro', 'fish-transcribe-stream-2'], title: 'Fish Audio 음성 인식 프로모션 종료', from: '시간당 $0.06 · 실시간 $0.12', to: '시간당 $0.16 · 실시간 $0.26'},
  {date: '2027-01-12', models: ['gemini-4-carbon', 'gemini-4-neon', 'gemini-4-hydrogen'], title: 'Gemini 4 캐시 쓰기 과금 시작', from: '캐시 쓰기 추가 요금 없음', to: '기본 입력 요금의 1.25배, 읽기 95% 할인은 유지', source: GEMINI_PRICE_PAGE, checkedAt: PRICE_CHECK_20261222},
  {date: '2027-03-01', models: ['gpt-6-2-astra', 'gpt-6-2-sol'], title: 'GPT-6.2 Astra · Sol Ultrafast 프로모션 종료', from: '표준 요금의 3배', to: '표준 요금의 6배', source: OPENAI_PRICE_PAGE, checkedAt: PRICE_CHECK_20261222}
];
const PRICE_EQUIVALENTS = [
  {id: 'nano-banana-3', kind: 'image', source: GEMINI_PRICE_PAGE, rates: [{label: '1K', amount: 0.0336}, {label: '2K', amount: 0.0504}, {label: '4K', amount: 0.113}, {label: '8K', amount: 0.3402}]},
  {id: 'gemini-omni-1-2-flash', kind: 'video', source: GEMINI_PRICE_PAGE, rates: [{label: '360p', amount: 0.023}, {label: '720p', amount: 0.07}, {label: '1080p', amount: 0.104}, {label: '4K', amount: 0.209}]},
  {id: 'gemini-transcribe-1', kind: 'stt', source: GEMINI_PRICE_PAGE, rates: [{label: '파일 전사', amount: 0.19}]},
  {id: 'gemini-transcribe-live-1', kind: 'stt', source: GEMINI_PRICE_PAGE, rates: [{label: '실시간 전사', amount: 0.38}]}
];
