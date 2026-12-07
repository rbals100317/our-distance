# 우리 사이의 거리 — 스토리라인 및 트리거 (DEMO 0.4)

> **스포일러 포함.** 아래 수치와 플래그는 창작 게임의 분기를 위한 규칙이며, 실제 사람의 감정이나 관계를 판단하는 지표가 아닙니다.

## 스토리 개요

| 구간 | 중심 사건 | 목적 |
|---|---|---|
| DAY 1–2 | 첫 DM, 레이싱 또는 다음 날 학교 | 편안한 친구 관계 시작 |
| DAY 5–14 | 자동차 이야기, 점심, 공부 | 일상과 공통 관심사 형성 |
| DAY 17–35 | 하굣길, 카페, 음악, 늦은 DM, 작은 도움 | 관계가 특별해지는 조짐 |
| DAY 38–63 | 우산, 주말 약속, 공원, 학교 행사 | 설렘과 소중한 기억 |
| DAY 67–81 | 취소된 약속, 사과 또는 거리, 기차역 | 갈등을 대하는 방식 |
| DAY 96–100 | 마지막 약속 및 옥상 대화 | 결말 확정 |

## 전체 장면과 분기

### 프롤로그 · 평범했던 어느 날

| Day | 장면 ID | 장소/형식 | 다음 장면 |
|---:|---|---|---|
| 1 | `prologue` | 저녁, 방 안 ✉ DM | `race` / `nextday` |

### Chapter 1 · 익숙함

| Day | 장면 ID | 장소/형식 | 다음 장면 |
|---:|---|---|---|
| 1 | `race` | 온라인 레이싱 | `raceB` / `carPhoto` |
| 1 | `raceB` | 온라인 레이싱 | `carPhoto` |
| 2 | `nextday` | 아침, 학교 복도 | `carPhoto` |
| 5 | `carPhoto` | 저녁, 방 안 ✉ DM | `school` |
| 8 | `school` | 점심시간, 교실 | `library` |
| 12 | `library` | 방과 후, 조용한 교실 | `studyBreak` |
| 14 | `studyBreak` | 방과 후, 교실 | `walk` |

### Chapter 2 · 사소한 특별함

| Day | 장면 ID | 장소/형식 | 다음 장면 |
|---:|---|---|---|
| 17 | `walk` | 방과 후, 골목길 | `cafe` / `musicChat` |
| 17 | `cafe` | 골목의 작은 카페 | `musicChat` |
| 22 | `musicChat` | 저녁, 메시지 ✉ DM | `dmNight` |
| 26 | `dmNight` | 늦은 밤, 방 안 ✉ DM | `afterSchool` |
| 33 | `afterSchool` | 학교 복도, 저녁 | `vending` |
| 35 | `vending` | 학교, 복도 끝 자판기 | `rain` |

### Chapter 3 · 이름 없는 감정

| Day | 장면 ID | 장소/형식 | 다음 장면 |
|---:|---|---|---|
| 38 | `rain` | 방과 후, 비 오는 거리 | `rainB` / `rainFollow` |
| 38 | `rainB` | 빗속의 거리 | `rainFollow` |
| 39 | `rainFollow` | 다음 날 저녁, 메시지 ✉ DM | `weekend` |
| 50 | `weekend` | 주말, 공원 | `weekendPhoto` |
| 53 | `weekendPhoto` | 주말 이후, 공원 | `thought` |
| 57 | `thought` | 저녁, 메시지 ✉ DM | `festivalPrep` |
| 61 | `festivalPrep` | 행사 준비, 교실 | `festivalDay` |
| 63 | `festivalDay` | 학교 행사, 복도 | `conflict` |

### Chapter 4 · 어긋난 타이밍

| Day | 장면 ID | 장소/형식 | 다음 장면 |
|---:|---|---|---|
| 67 | `conflict` | 저녁, 메시지 ✉ DM | `repair` / `space` / `hurt` |
| 68 | `repair` | 다음 날, 학교 복도 | `timeApart` |
| 70 | `space` | 늦은 밤, 방 안 ✉ DM | `timeApart` |
| 70 | `hurt` | 비어 있는 교실 | `timeApart` |
| 76 | `timeApart` | 저녁, 골목길 | `quiet` |
| 81 | `quiet` | 하교 시간, 기차역 | `lastDM` |

### Chapter 5 · 한 걸음

| Day | 장면 ID | 장소/형식 | 다음 장면 |
|---:|---|---|---|
| 96 | `lastDM` | 저녁, 마지막 주의 메시지 ✉ DM | `final` |
| 100 | `final` | 옥상, 해 질 무렵 | `resolve` |
| 100 | `resolve` | 옥상, 해 질 무렵 | 엔딩 판정 |

## 시스템 규칙

- 관계 수치 5개: 호감(affection), 신뢰(trust), 친밀(comfort), 설렘(spark), 피로(strain). 모두 0으로 시작하며 음수는 0으로 보정됩니다.
- 플래그는 특정 사건을 기억하는 게임 내부 변수입니다. 한 번 기록된 플래그는 해당 회차에서 유지됩니다.
- 모든 선택지는 즉각적인 반응을 보여주고 이어지는 장면을 호출합니다. DM 장면은 말풍선으로 표시하고 별도로 기록합니다.

## 중요한 플래그

| 플래그 | 발생 조건 |
|---|---|
| accept | 첫 연락 수락 또는 다음 날 약속 |
| respect | 첫날 휴식 요청 |
| racing | 레이싱에서 두 번째 경기 또는 설명 요청 |
| walk | 함께 하굣길 걷기 |
| honest | 솔직한 감정 또는 갈등 대화 |
| late | 늦은 DM에서 일상 이야기 |
| care | 늦은 DM에서 안부 묻기 |
| rain | 우산을 함께 쓰는 장면 |
| newplace | 새로운 주말 장소 탐색 |
| warm | 관계에 대한 따뜻한 답변 |
| repair | 갈등을 대화하거나 화해하는 흐름 |
| space | 갈등 상황에서 시간을 존중하기 |
| listen | 상대의 이야기를 기다리거나 듣기 |
| confess | 최종 고백 선택 |
| friend | 최종 친구 관계 선택 |
| silent | 마지막 순간 아무 말도 하지 않기 |

## 엔딩의 판정 순서

아래 순서대로 위에서부터 최초 만족하는 조건을 적용합니다.

| 순위 | 엔딩 | 조건 |
|---:|---|---|
| 1 | Distance — 읽지 않은 메시지 | 피로 ≥ 12 |
| 2 | Friendship — 가장 편한 친구 | 마지막 친구 선택(`friend`) |
| 3 | Missed Timing — 끝내 전하지 못한 말 | 마지막 침묵 선택(`silent`) |
| 4 | Hidden — 처음부터 이어진 길 | `racing`, `rain`, `late`, `repair` 모두 + 신뢰 ≥ 19, 설렘 ≥ 11 |
| 5 | True — 우리가 된 날 | 신뢰 ≥ 18, 호감 ≥ 15, 설렘 ≥ 12, 피로 ≤ 5 |
| 6 | Good — 한 걸음 더 가까이 | 신뢰 ≥ 12, 호감 ≥ 9, 설렘 ≥ 7 |
| 7 | Friendship — 가장 편한 친구 | 친밀 ≥ 15, 신뢰 ≥ 9 |
| 8 | Missed Timing — 끝내 전하지 못한 말 | 나머지 |

## 선택지별 트리거 전체 (49개)

| 장면 | 선택 | 수치 변화 | 플래그 | 후속 장면 |
|---|---|---|---|---|
| `prologue` | 1. 좋아. 뭐 할까? | 친밀+3, 호감+2 | `accept` | `race` |
| `prologue` | 2. 오늘은 좀 피곤해서. 내일 어때? | 신뢰+2 | `respect` | `nextday` |
| `prologue` | 3. 읽고 나중에 답장한다. | 피로+2 | — | `nextday` |
| `race` | 1. 좋아. 이번에는 내가 먼저 들어올게. | 친밀+3, 호감+3 | `racing` | `raceB` |
| `race` | 2. 나도 어려운데 좀 알려줄래? | 신뢰+3, 호감+2 | `racing` | `raceB` |
| `race` | 3. 나는 다른 게임이 더 재밌을 것 같아. | 피로+3 | — | `carPhoto` |
| `nextday` | 1. 응. 점심에 보자. | 호감+2, 친밀+2 | `accept` | `carPhoto` |
| `nextday` | 2. 어제 못 놀아서 미안해. | 신뢰+3 | — | `carPhoto` |
| `nextday` | 3. 오늘도 할 일이 좀 있어. | 피로+1 | — | `carPhoto` |
| `school` | 1. ㅋㅋㅋ 다음 것도 보여줘. | 친밀+3, 호감+2 | — | `library` |
| `school` | 2. 영상보다 네 반응이 더 웃겨. | 신뢰+2 | — | `library` |
| `school` | 3. 나 먼저 가야 돼. 나중에 봐. | 피로+1 | — | `library` |
| `walk` | 1. 좋아. 같이 돌아가자. | 친밀+4, 호감+3 | `walk` | `cafe` |
| `walk` | 2. 조금이라면 괜찮아. | 신뢰+3, 친밀+2 | `walk` | `cafe` |
| `walk` | 3. 오늘은 그냥 갈래. 다음에 걷자. | 피로+2 | — | `musicChat` |
| `cafe` | 1. 나도 너랑 있을 때 그래. | 신뢰+3, 설렘+3, 호감+2 | `honest` | `musicChat` |
| `cafe` | 2. 네가 쉬지 않고 말하는 덕분인가 봐.ㅋㅋ | 친밀+3, 호감+1 | — | `musicChat` |
| `cafe` | 3. 그렇구나. 음료 맛있어서 다행이네. | 피로+1 | — | `musicChat` |
| `dmNight` | 1. 오늘 있었던 일 얘기해 줄까? | 친밀+3, 신뢰+2 | `late` | `afterSchool` |
| `dmNight` | 2. 괜찮아? 얘기하고 싶은 일이 있어? | 신뢰+4, 호감+2 | `care` | `afterSchool` |
| `dmNight` | 3. 피곤하면 오늘은 쉬자. 내일 학교에서 봐. | 신뢰+2 | — | `afterSchool` |
| `rain` | 1. 좋아. 대신 둘 다 젖지 않게 쓰자. | 호감+3, 설렘+4, 신뢰+2 | `rain` | `rainB` |
| `rain` | 2. 난 기다렸다가 갈게. 먼저 가. | 신뢰+2 | — | `rainFollow` |
| `rain` | 3. 괜찮아. 가까워서 뛰어갈 수 있어. | 피로+2 | — | `rainFollow` |
| `weekend` | 1. 네가 먹고 싶은 걸로 하자. | 호감+3, 신뢰+2 | — | `weekendPhoto` |
| `weekend` | 2. 처음 가보는 데 골라보자. | 친밀+3, 설렘+2 | `newplace` | `weekendPhoto` |
| `weekend` | 3. 미안. 오래 있긴 좀 어려울 것 같아. | 피로+2 | — | `weekendPhoto` |
| `thought` | 1. 나도 그래. 네 덕분에 요즘 좀 재밌어. | 설렘+4, 호감+2 | `warm` | `festivalPrep` |
| `thought` | 2. 그러게. 안 보면 좀 허전할지도? | 친밀+4, 호감+2 | — | `festivalPrep` |
| `thought` | 3. 타이밍이 잘 맞아서 그런가 봐. | 피로+2 | — | `festivalPrep` |
| `conflict` | 1. 조금 걱정되네. 지금 얘기할 수 있어? | 신뢰+4, 호감+1 | `repair` | `repair` |
| `conflict` | 2. 알겠어. 오늘은 네 할 일부터 해. | 신뢰+3 | `space` | `space` |
| `conflict` | 3. 기다리고 있었는데. 반복되니까 조금 서운해. | 피로+5, 신뢰-2 | — | `hurt` |
| `repair` | 1. 솔직하게 설명해줘서 고마워. 다음부터 서로 얘기하자. | 신뢰+4, 친밀+2 | `repair` | `timeApart` |
| `repair` | 2. 서운하긴 했어. 그래도 이제 알겠어. | 신뢰+3, 호감+2 | `honest` | `timeApart` |
| `repair` | 3. 됐어. 그냥 넘어가자. | 피로+2 | — | `timeApart` |
| `space` | 1. 좋아. 급하게 잡을 필요 없으니까 천천히 정하자. | 신뢰+4, 호감+2 | `repair` | `timeApart` |
| `space` | 2. 그래. 우리 일정 먼저 확인해 보자. | 친밀+2 | — | `timeApart` |
| `space` | 3. 지금은 잘 모르겠어. 좀 더 생각할게. | 피로+2 | — | `timeApart` |
| `hurt` | 1. 내가 너무 날카롭게 말했어. 미안해. | 신뢰+3, 피로-3 | `repair` | `timeApart` |
| `hurt` | 2. 서운했던 건 맞아. 서로 조금 더 얘기해 보자. | 신뢰+2, 피로-1 | `honest` | `timeApart` |
| `hurt` | 3. 지금은 더 이상 이야기하고 싶지 않아. | 피로+5 | — | `timeApart` |
| `quiet` | 1. 말하고 싶을 때 말해. 듣고 있을게. | 신뢰+3, 설렘+3 | `listen` | `lastDM` |
| `quiet` | 2. 나도 얘기하고 싶은 게 있었어. 우리 한번 이야기하자. | 신뢰+3, 설렘+3 | `honest` | `lastDM` |
| `quiet` | 3. 나도 요즘 생각이 많아. 일단 학기부터 끝내야지. | 피로+2 | — | `lastDM` |
| `final` | 1. 좋아해. 친구로서가 아니라, 조금 다른 마음으로. | 설렘+6, 신뢰+1 | `confess` | `resolve` |
| `final` | 2. 네가 하고 싶은 말부터 듣고 싶어. | 신뢰+4, 설렘+2 | `listen` | `resolve` |
| `final` | 3. 앞으로도 서로 좋은 친구로 지내자. | 친밀+3 | `friend` | `resolve` |
| `final` | 4. 아무 말도 하지 못했다. | — | `silent` | `resolve` |

## 대사 개편 방향

- DM: 오가는 말을 짧게 끊고, 답변 사이의 망설임을 별도 메시지와 내레이션으로 표현.
- 일상: 같은 일을 하거나 작은 농담을 나누는 모습 자체에 의미를 부여.
- 갈등: 오해가 생기는 과정과 양쪽의 이야기를 듣는 장면을 중심으로 구성.
- 참고 작품은 대화 방식과 서술의 호흡만 분석했습니다. 실제 작품 대사는 수록하지 않았습니다.

참고: [《달이 아름답다》 리뷰](https://bagogames.com/tsuki-ga-kirei-series-review/amp/), [《향기로운 꽃은 늠름하게 핀다》 원작 공식 페이지](https://shonenmagazine.com/special_page/kaoruhana/), [《푸른 상자》 대사·장면 분석](https://sabukaru-world.com/aonohako-quotes-summary/), [《옆집 천사님 때문에 어느샌가 인간적으로 타락한 사연》 출판사 소개](https://yenpress.com/titles/9781975319236-the-angel-next-door-spoils-me-rotten-vol-1-light-novel).
