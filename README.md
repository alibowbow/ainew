# Model Atlas

Model Atlas is a zero-build static catalog for AI history, models, modalities, and benchmark snapshots.

## Scope

- Global AI history from the Dartmouth proposal/workshop through deep learning, AlphaGo, Transformer, foundation models, reasoning, and agents
- Source-linked model releases, previews, and research announcements, with separate availability milestones
- 3D asset/model generation across text-to-3D, image-to-3D, reconstruction, PBR, and controllable 3D workflows
- API pricing: a token price table with a usage calculator, price against performance, media prices and dated price changes; currencies are never converted
- AI companies: 38 sourced profiles with product lines, milestones, monthly releases and every registered model, plus the remaining developers
- Trends computed from the registry: releases, best scores and falling prices over time, open-weights share and context length
- A guide of 16 short articles with diagrams and paper or vendor sources, and a searchable glossary of 77 terms
- Search, year/family filters, release sorting, model detail modal, and pinned comparison
- A main-benchmark hub (55 curated boards in 11 domains) over 13,000 condition-specific scores: full Artificial Analysis LLM and media boards, LMArena, SWE-bench, τ-bench, MathArena, LiveBench, GAIA, Vectara and 21 robotics leaderboards
- Robotics foundation models (VLA, world-action and robot foundation models) as a catalog category, a model-picker task and a benchmark domain
- Region filters for global, China, Korea, US, and Europe
- Explicit distinction between open-source licenses, open weights, custom licenses, and entries requiring model-card verification
- Responsive sticky top navigation, touch-sized controls, focus-visible styles, keyboard shortcuts, modal focus trapping, and light/dark theme persistence

## Design

- The compact masthead uses the same navigation on every route. Narrow layouts place navigation on a second row.
- Nine menus: 개요 · 카탈로그 · 추천 · 벤치마크 · 가격 · 기업 · 트렌드 · 역사 · 가이드. The last-added four register themselves through `pages.js`; `charts.js` draws their charts and `pages.css` holds their styles.
- The overview puts model search, recent releases and the Intelligence Index first. Category links and the monthly release chart follow.
- Model details and theme changes progressively enhance with the View Transitions API.
- `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast` and forced colors are respected. Pretendard Variable loads from jsDelivr and falls back to system fonts offline.

## Run

Open index.html directly in a browser. No npm, build step, server, or environment variables are required.

## Keyboard

- ⌘ K / Ctrl K or /: focus search
- Esc: close the model dialog

## Selected model sources

- [Artificial Analysis models leaderboard](https://artificialanalysis.ai/leaderboards/models)
- [LMArena leaderboard dataset](https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset)
- [SWE-bench leaderboard data](https://github.com/SWE-bench/swe-bench.github.io)
- [RoboChallenge leaderboard](https://robochallenge.ai/leaderboard)
- [NVIDIA RoboLab-120 leaderboard](https://research.nvidia.com/labs/srl/projects/robolab/leaderboard.html)
- [RoboDojo leaderboard](https://robodojo-benchmark.com/leaderboard)
- [Ai2 MolmoSpaces leaderboard](https://molmospaces.allen.ai/leaderboard)
- [BEHAVIOR Challenge 2026 leaderboard](https://huggingface.co/spaces/behavior-1k/2026-challenge-leaderboard)
- [Ai2 vla-evaluation-harness](https://github.com/allenai/vla-evaluation-harness)
- [Mistral 5 Flash Preview model card](https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview)
- [Google DeepMind Lyria 4 model card](https://deepmind.google/models/model-cards/lyria-4/)
- [Google DeepMind Gemini Live 1 model card](https://deepmind.google/models/model-cards/gemini-live-1/)
- [Perplexity Hydra 1 Flash model card](https://huggingface.co/perplexity-ai/hydra-1-flash)
- [IBM Granite Switch 4.2 Preview](https://huggingface.co/ibm-granite/granite-switch-4.2-preview)
- [General Reasoning Relic](https://gr.inc/releases/relic)
- [Physical Intelligence openpi](https://github.com/Physical-Intelligence/openpi)
- [OpenAI GPT-6.3 Astra announcement](https://openai.com/index/introducing-gpt-6-3-astra/)
- [OpenAI GPT-6.3 Astra model and pricing page](https://developers.openai.com/api/docs/models/gpt-6.3-astra)
- [OpenAI GPT-6.3 Astra system card](https://deploymentsafety.openai.com/gpt-6-3-astra)
- [Artificial Analysis Intelligence Index v5.0.2](https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index)
- [Artificial Analysis GPT-6.3 Astra analysis](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)
- [Code Arena WebDev leaderboard](https://arena.ai/leaderboard/code/webdev)
- [Vals Code Migration v1.1](https://www.vals.ai/benchmarks/code-migration-v1-1)
- [DeepSeek-V4.1-Flash-1214 model card](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)
- [DeepSeek official change log](https://api-docs.deepseek.com/updates/)
- [Fish Audio Realtime1-Mini](https://fish.audio/blog/fish-audio-realtime1-mini/)
- [MiniMax pricing overview](https://platform.minimax.io/docs/pricing/overview)
- [Kling 4.5 Preview](https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access)
- [Suno v6.1 and v6.1-wild](https://suno.com/blog/v6-1-and-v6-1-wild-crisper-vocals-more-control-and-bigger-exploration)
- [ByteDance Seed3D 3.0](https://seed.bytedance.com/zh/blog/%E7%BB%86%E8%8A%82%E6%9B%B4%E6%B8%85%E6%99%B0-%E7%94%9F%E6%88%90%E6%9B%B4%E5%8F%AF%E6%8E%A7-seed3d-3-0-%E6%AD%A3%E5%BC%8F%E5%8F%91%E5%B8%83)
- [SenseTime SenseNova 6.9 Flash](https://x.com/SenseTime_AI/status/2132476772667343016)
- [Thinking Machines Inkling 2 Mini Base](https://thinkingmachines.ai/news/inkling-2-mini-base/)
- [Nanbeige4.3-3B model card](https://huggingface.co/Nanbeige/Nanbeige4.3-3B)
- [Steelman Labs Dexter-1 0.8B](https://huggingface.co/SteelmanLabs/Dexter-1-0.8B)
- [Agnes Video 3.0 Preview](https://x.com/agnesai_sapiens/status/2130592658112340330)
- [Microsoft AI MAI Code 2.1 preview](https://x.com/MicrosoftAI/status/2131059553689280603)
- [Qwen3.8 official repository](https://github.com/QwenLM/Qwen3.8)
- [DeepSeek V4 model card](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro)
- [DeepSeek official change log](https://api-docs.deepseek.com/updates/)
- [DeepSeek V4.1 Flash official model card](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash)
- [GLM-5.3 developer docs](https://docs.z.ai/guides/llm/glm-5.3)
- [GLM-5.3-Flash model card](https://huggingface.co/zai-org/GLM-5.3-Flash)
- [Kimi K3 model card](https://huggingface.co/moonshotai/Kimi-K3)
- [MiniMax-M3 model card](https://huggingface.co/MiniMaxAI/MiniMax-M3)
- [MiniMax-M2.5 model card](https://huggingface.co/MiniMaxAI/MiniMax-M2.5)
- [Tencent Hunyuan Hy3 research page](https://hunyuan.tencent.com/research/hy3)
- [Meshy 7 official announcement](https://www.meshy.ai/blog/meshy-7-image-to-3d-geometry-alignment)
- [Meshy 7.1 official announcement](https://www.meshy.ai/blog/meshy-7-1-launch)
- [Tripo 3.1 official release article](https://www.tripo3d.ai/research/the-teapot-test-from-showing-to-making)
- [OpenAI GPT Image 2.5 announcement](https://openai.com/index/introducing-chatgpt-images-2-5/)
- [OpenAI GPT-Live-1 API announcement](https://openai.com/index/introducing-gpt-live-1-in-the-api/)
- [OpenAI GPT-6 Sol / Luna API change log](https://developers.openai.com/api/docs/changelog)
- [Claude Opus 5.5 model overview](https://platform.claude.com/docs/en/models/opus-5-5/overview)
- [Grok 4.7 official announcement](https://x.ai/news/grok-4-7)
- [MiMo-V2.6-Pro-RL official model card](https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Pro-RL)
- [MiMo-V2.6-Flash-RL official model card](https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Flash-RL)
- [MiMo-V2.6-Distill-Qwen-9B official model card](https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Distill-Qwen-9B)
- [Eleven Music v2.5 official announcement](https://elevenlabs.io/blog/music-v2-5-model)
- [Sakana Fugu Max / Ultra v2 official announcement](https://sakana.ai/fugu-max-release/)
- [Microsoft TRELLIS.2 official repository](https://github.com/microsoft/TRELLIS.2)
- [Meta SAM 3D Objects official repository](https://github.com/facebookresearch/sam-3d-objects)
- [Stability AI Stable Fast 3D](https://stability.ai/news-updates/introducing-stable-fast-3d)
- [Meta Muse Wonder official model card](https://research.meta.ai/static/muse-wonder-model-card)
- [Meta Muse Spark Open official model card](https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B)
- [DeepSeek V4.1 Flash 1017 official model card](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017)
- [NVIDIA Nemotron 3.5 Bolt official model card](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-BF16)
- [NVIDIA Nemotron 3.5 Super VL official model card](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16)
- [Jais 3 official release](https://ifm.ai/blog/jais3/)
- [MiniMax M3.1 Flash official announcement](https://www.minimax.io/blog/minimax-m31f)
- [Kimi K3.1 Pro official technical blog](https://www.kimi.ai/blog/kimi-k3-1-pro)
- [Kimi API official model and pricing page](https://platform.kimi.ai/)
- [NVIDIA Nemotron 3.5 Bolt E4B 4GB official model card](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-4GB)
- [OpenAI GPT-6.1 Terra announcement](https://openai.com/index/introducing-gpt-6-1-terra/)
- [OpenAI GPT-6.1 Terra model and pricing](https://developers.openai.com/api/docs/models/gpt-6.1-terra)
- [Google Gemini 4 Carbon announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/)
- [Google DeepMind Genie 4 announcement](https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/)
- [Gemini API pricing (Gemini 4 Argon GA)](https://ai.google.dev/gemini-api/docs/pricing)
- [Mistral Large 4 open-weight release](https://mistral.ai/news/mistral-large-4-oss/)
- [Liquid AI LFM3 release](https://huggingface.co/blog/LiquidAI/lfm3)
- [Artificial Analysis Intelligence Index v5](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5)
- [OpenAI GPT-6 Rosalind Research release notes](https://help.openai.com/en/articles/9624314-model-release-notes)
- [OpenAI GPT-Rosalind-6 system card](https://deploymentsafety.openai.com/gpt-rosalind-6)
- [Particle-1 official launch](https://particle.ai/blog/introducing-particle-1)
- [NVIDIA Nemotron 3.5 Transcribe official model card](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Transcribe-30B-A4B-FP8)
- [SAM3D-Part official code and weights](https://github.com/Jiahao620/sam3d-part)
- [Ideogram Vector official model and API pricing](https://ideogram.ai/models/vector/)
- [Text Arena official October 27 snapshot](https://arena.ai/leaderboard/chat/text)
- [OpenAI GPT-6 Cyber announcement](https://openai.com/index/gpt-6-cyber/)
- [OpenAI Images 2.6 announcement](https://openai.com/index/introducing-chatgpt-images-2-6/)
- [Google Gemini Omni 1.2 Flash announcement](https://blog.google/innovation-and-ai/technology/developers-tools/build-with-gemini-omni-1-2-flash/)
- [Thinking Machines Inkling 2 Small model card](https://thinkingmachines.ai/models/inkling-2-small/)
- [Tencent Hunyuan Hy4 announcement](https://hunyuan.tencent.com/blog/hy4)
- [Ricursive Ripple-65B Preview announcement](https://www.ricursive.com/blog/ripple-65b-preview)
- [Kakao Kanana-2-v-decide-3b-2611 model card](https://huggingface.co/kakaocorp/kanana-2-v-decide-3b-2611)
- [NVIDIA Cosmos 3 official announcement](https://huggingface.co/blog/nvidia/cosmos-3-world-foundation-models)
- [Text Arena official November 8 snapshot](https://arena.ai/leaderboard/chat/text)
- [Anthropic Claude Fable 5.2 / Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2)
- [Meta Muse Ember](https://research.meta.ai/blog/muse-ember)
- [Salesforce SOV-Transcribe-1](https://huggingface.co/salesforce-sovereign-intelligence/SOV-Transcribe-1)
- [Zyphra ZONOS3-Mini](https://huggingface.co/Zyphra/ZONOS3-Mini)
- [MiniMax H3-Image](https://www.minimax.io/blog/minimax-h3-image)
- [Google Gemini Decisions API](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/)
- [Terminal-Bench 4.1 official leaderboard](https://www.tbench.ai/)
- [Text Arena official November 11 snapshot](https://arena.ai/leaderboard/chat/text)
- [Thinking Machines Inkling 2 Mini announcement](https://thinkingmachines.ai/news/inkling-2-mini/)
- [Microsoft MAI Code 2 announcement](https://microsoft.ai/news/introducing-mai-code-2/)
- [Microsoft MAI Image 2.7 announcement](https://microsoft.ai/news/introducing-mai-image-2-7/)
- [Liquid AI d1.2 announcement](https://www.liquid.ai/blog/d1-2)
- [Tencent WeMM-Video paper and weights](https://huggingface.co/papers/2611.26409)
- [EmbeddingGemma 2 technical report](https://blog.google/innovation-and-ai/technology/developers-tools/embeddinggemma-2-technical-report/)
- [Terminal-Bench 4.1 official Harbor leaderboard](https://hub.harborframework.com/orgs/terminal-bench/datasets/terminal-bench?tab=leaderboard)
- [Text Arena official November 22 snapshot](https://arena.ai/leaderboard/chat/text)

Benchmark scores are condition-specific snapshots. Check the linked source for evaluation details.

## Data verification

Run `node --test tests/*.test.cjs` for syntax, data integrity, filter regression, and benchmark-view checks.

Benchmark refresh and cleanup: [2026-12-22](reviews/2026-12-22-benchmarks.md) (`bench-refresh-2026-12-22.js`). AI history additions: [2026-12-22](reviews/2026-12-22-history.md) (2024 and Dec 2025 – Sep 2026, 94 events). Catalog mass update: [2026-12-21](reviews/2026-12-21-catalog.md) (`catalog-2026-12-21.js`). The [December 22 review](reviews/2026-12-22.md) covers GPT-Ada and Claude Opus and Sonnet 5.6. See the [December 21 survey](reviews/2026-12-21.md) for the preceding weekly update. Weekly data updates run before UI initialization and preserve publication and evaluation dates separately from verification dates. Latest-evaluation shortcuts preserve score ordering and condition-specific cohorts. World models remain distinct from mesh-producing 3D models and are available in the media filter.

Image-design review: [2026-09-27](reviews/2026-09-27-image-design.md). The benchmark home also embeds the provider-published UI/UX Design open-weight snapshot using an external `<img>` and links to its registered scores. These are separate from Artificial Analysis's current overall text-to-image leaderboard and from the September 22 Intelligence chart.

## Main benchmarks

The benchmark tab opens on **주요 벤치마크**, a hub of 55 curated boards grouped into 11 domains. The domains are general intelligence, coding, agents and work, math, science and knowledge, multimodal understanding, image/video/music generation, speech, robotics, safety and security, speed and cost, and 3D/decision/other. A strip at the top shows each domain's leader, and the domain chips jump to one area.

- Each card ranks inside a single cohort: one source, one version and one harness. Card scores are not compared across cards.
- A card shows each model's best configuration only. Configurations the source marks as deprecated are kept off the card but stay in the full ranking. Official ranks keep the source's own numbers, so gaps can appear.
- Cards label their ranking kind: 공식 순위 (the board's own order), 독립 평가 (an independent run ordered by score), 발표 표 (a provider table), 논문 집계 (paper-reported values aggregated by a third party) and 참고 수치 (unranked).
- 전체 순위 on a card opens the registered view for that metric and cohort. The registered view's evaluation picker is grouped by the same domains, with main boards starred.

Leaderboard entrants that are not catalog models live in `BENCH_ENTRIES` (`bench-packs.js`). They appear in rankings and open a short leaderboard-sourced detail, but are not counted as catalog or open models.

Dated packs (`aa-evals-*.js`, `aa-media-*.js`, `leaderboards-*.js`, `robotics-*.js`) use the compact layout documented in `bench-packs.js` and are idempotent. Re-applying a pack replaces its rows by `(modelId, benchmark, cohort, variant)`.

## Default benchmark view

The overview shows 20 representative models from the December 22 Artificial Analysis Intelligence Index v5.1 extract. Displayed integer ties share a position. The model picker separates the AA HLE-Diamond reasoning and full sets, Anthropic’s HLE-Diamond runs, GPQA Diamond and GDPx. In the coding picker, select the official Terminal-Bench 4.1 board or a vendor evaluation. The December 21 detailed score tables remain available in the source selector. See the [December 22 review](reviews/2026-12-22.md) for sources and evaluation settings.

The Artificial Analysis GPT-6.3 Astra release article's Intelligence Index v5.0.2 chart (score and cost-per-task Pareto) is embedded as a publication snapshot. The score table works independently of remote image availability.

Source: https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence

On future benchmark reviews, update the chart source, image, edition, publication date and verification date together. Retain the complete publisher chart, its error fallback, and a link to the article.

Responsive verification: `tests/weekly-responsive.html` renders the overview, catalog, benchmark, reasoning and coding routes in 320/390/768/1280px frames.

## Model picker

Open [작업에 맞는 AI 모델](https://alibowbow.github.io/ainew/#/finder). It groups candidates by work: structured decisions, text, coding, scientific reasoning, visual understanding, media generation, and robotics. Evidence boards are Text Arena (2026-12-15), Terminal-Bench 4.1.1, Artificial Analysis GPQA Diamond and NVIDIA RoboLab-120. The default All Models tab exposes the entire registry; each task tab derives its full candidate list from catalog data. Search, filter by provider or access, and load 24 entries at a time. Media offers image, video, voice/transcription, music, 3D, and simulation filters. A task uses a single clearly labeled benchmark snapshot when one is registered; candidates missing that evaluation are still visible without a score. Price sorting uses comparable USD input-token rates only.

The decision view's dated registry separates OpenRouter endpoint capabilities and price from independent Artificial Analysis Decision Index v2.1 performance and latency. Missing scores stay blank. The workload calculator estimates text input cost in USD using the displayed OpenRouter rate; it is not a quote for media or a guarantee of free capacity. Select a model for its sources or pin up to four to compare. The upstream model list is linked for the latest availability; the local comparison is a checked snapshot.

Refresh decision model metadata in `decisions-2026-12-09.js` or a new dated snapshot: match exact model/API versions, label modality and price per route, preserve missing values, and do not assign a score from a differently named checkpoint without evidence. Run `node --test tests/*.test.cjs`.
