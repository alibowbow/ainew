# 2026-12-22 벤치마크 갱신과 정리

갱신 여부는 보드 483개 전체를 대상으로 봤습니다. 각 보드의 마지막 평가일, 수록된 모델 중 가장 최근 모델, 그리고 원본 출처의 현재 상태를 함께 확인했습니다. 코드는 `bench-refresh-2026-12-22.js`에 있습니다.

## 삭제한 보드

| 보드 | 이유 |
| --- | --- |
| AIME 2025 · AA (`aime2025`) | AA가 평가 중단(deprecated)으로 표시. 가장 최근 모델이 2026-01 |
| LiveCodeBench · AA (`aaLiveCodeBench`) | AA가 평가 중단으로 표시. 가장 최근 모델이 2026-01 |
| Terminal-Bench Hard (`terminalBenchHard`) | AA가 평가 중단으로 표시. 가장 최근 모델이 2026-07. 후속은 Terminal-Bench 4.1 |
| τ²-bench telecom의 AA 결과 | AA가 평가 중단으로 표시. 가장 최근 모델이 2026-07. 제공사 공개 수치 9개는 유지 |
| LiveBench (`liveBench`) | 공식 사이트의 마지막 릴리스가 2026-06-25이고 이후 갱신 없음 |
| RoboChallenge Table30 v1 (`roboChallengeTable30`) | V2로 대체됨. 가장 최근 모델이 2025-04 |
| 빈 레거시 지표 5개 (`aime`, `liveCodeBench`, `mmmu`, `osworld21Meta`, `terminal`) | 점수가 하나도 없음 |

삭제한 보드에만 있던 참가 항목도 함께 지웠습니다.

## 새 데이터로 갱신한 보드

| 보드 | 이전 | 이번 | 출처 |
| --- | --- | --- | --- |
| Code Arena / WebDev | 2026-12-15 | 2026-12-18 | [LMArena 데이터셋](https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset) |
| Agent Arena | 2026-12-15 | 2026-12-18 | 위와 같음 |
| AA Image Arena · 오픈 웨이트 전체 | 2026-09-27 | 2026-12-22 (24개 행) | [AA](https://artificialanalysis.ai/image/leaderboard/text-to-image/open-weights) |
| AA Image Arena · 오픈 웨이트 편집 | 2026-09-28 | 2026-12-22 (9개 행) | [AA](https://artificialanalysis.ai/image/leaderboard/editing/open-weights) |
| Vals Index | 2.2 · 2026-11-18 | 2.3 · 2026-12-21 (39개 행) | [Vals](https://www.vals.ai/benchmarks/vals_index) |
| Vals Science Index | 2026-11-18 | 2026-12-21 (35개 행) | [Vals](https://www.vals.ai/benchmarks/science_index) |

## 원본이 바뀌지 않아 그대로 둔 보드

- Vectara 환각률: 원본 마지막 갱신일 2026-11-30
- Vision Arena·Search Arena·Document Arena: LMArena 데이터셋의 최신 게시일이 각각 11-25, 11-19, 11-30
- RBench: 원본 표와 같음

## 유지한 보드

AA가 11~12월에 평가 중단으로 표시했지만 2026년 11월 모델까지 들어 있는 보드는 마지막 스냅샷으로 남겼습니다. 대상은 GDPval-AA, AA-LCR, SciCode, HLE, CritPt, FrontierCode 1.1, Terminal-Bench 2.1·4.0입니다.

Vals Index 2.2는 2026-12-09에 2.3이 공개되며 대체돼 마지막 스냅샷으로 남겼고, 주요 평가 목록에서는 2.3으로 바꿨습니다. Mercury 3(Inception)는 리더보드 참가 항목으로 추가했습니다.

## 확인하지 못한 보드

Code Arena Index는 arena.ai가 자동 요청을 403으로 막아 갱신 여부를 확인하지 못했습니다.
