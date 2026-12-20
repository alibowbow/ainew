/* Taxonomy pack: 2026-12-20 KST.
 * One rule set for the 11 categories (3 groups), applied to records that broke it:
 *  언어 · 추론
 *   - llm: general text models without a reasoning focus (base, small/on-device,
 *     translation, text embeddings).
 *   - reasoning (추론 · 에이전트): frontier general models with a reasoning/thinking
 *     mode or an agentic-coding focus, even when they also take images.
 *   - multimodal: models whose point is understanding images, video or audio
 *     (VLMs, omni, video understanding, multimodal embeddings).
 *   - decision (판정 · 라우팅): models that score choices, classify or route instead
 *     of writing free text.
 *  생성 미디어: image, video, voice (TTS, speech recognition, voice agents), music, 3d.
 *  피지컬 AI: world (world models, simulation), robotics.
 * Wire into index.html after applyPricing20261220(MODELS):
 *   <script src="taxonomy-2026-12-20.js?v=1"></script>
 *   applyTaxonomy20261220(MODELS);
 */
const TAXONOMY_20261220=[
  // Video understanding (output is text), not video generation.
  ['wemm-video-2b','multimodal','영상 이해 모델(출력: 텍스트)'],
  ['wemm-video-4b','multimodal','영상 이해 모델(출력: 텍스트)'],
  ['wemm-video-9b','multimodal','영상 이해 모델(출력: 텍스트)'],
  ['wemm-video-35b-a3b','multimodal','영상 이해 모델(출력: 텍스트)'],
  // Scorers and routers belong with the other decision models.
  ['pplx-decider-v1-3','decision','선택지 채점 · v1.2와 같은 분류'],
  ['pplx-decider-flash-v1-3','decision','선택지 채점 · v1.2와 같은 분류'],
  ['lfm3-d1-2b','decision','출력이 결정(판정)'],
  ['lfm3-d1-omni-2b','decision','출력이 결정(판정)'],
  ['mercury-router-preview','decision','모델 라우팅'],
  // Reasoning/thinking or agentic-coding releases filed as plain LLMs.
  ['gemini-2-5-pro','reasoning','thinking 모델'],
  ['claude-3-7-sonnet','reasoning','extended thinking'],
  ['claude-opus-4','reasoning','하이브리드 추론 · 에이전트 코딩'],
  ['grok-3','reasoning','Think 추론 모드'],
  ['solar-mini-4-5-preview','reasoning','정식판 Solar Mini 4.5와 같은 분류'],
  // Frontier series kept together: Gemini 3.x and Muse flagships are reasoning models.
  ['gemini-3-pro','reasoning','Gemini 3.1 Pro와 같은 분류'],
  ['gemini-3-flash','reasoning','Gemini 3.7/3.8 Flash와 같은 분류'],
  ['muse-spark','reasoning','멀티모달 추론 플래그십 · Muse 계열과 같은 분류'],
  ['muse-wonder','reasoning','Muse Wonder Full과 같은 분류'],
  // Llama 4 is natively multimodal; Scout follows Maverick.
  ['llama-4-scout','multimodal','Llama 4 Maverick과 같은 분류']
];
function applyTaxonomy20261220(models){
  for(const [id,category] of TAXONOMY_20261220){
    const model=models.find(m=>m.id===id);
    if(model)model.category=category;
  }
  return models;
}
