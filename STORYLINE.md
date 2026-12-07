# 우리 사이의 거리 — 스토리라인 및 트리거 (DEMO 0.5)

**메인 메시지: 남에게 진심으로 관심을 갖자.**

> 스포일러 포함. 모든 인물, 취향, 대사 및 관계 수치는 창작 게임 내부 설정입니다. 실제 인물의 감정을 평가하거나 예측하는 방법이 아닙니다.

## 스토리 개요

| 구간 | 주요 사건 | 핵심 질문 |
|---|---|---|
| DAY 1–14 | 첫 DM, 레이싱, 자동차, 학교와 공부 | 상대가 좋아하는 이유를 알아볼 수 있을까? |
| DAY 17–35 | 산책, 카페, 노래, 늦은 연락, 자판기 | 관심과 무리한 맞춰주기는 어떻게 다른가? |
| DAY 38–63 | 비 오는 길, 서킷 선택, 주말, 학교 행사 | 사소한 취향을 기억하고 서로의 이야기를 나눌 수 있는가? |
| DAY 67–81 | 약속 취소, 갈등과 대화, 기차역 | 내 감정과 다른 사람의 사정을 함께 볼 수 있는가? |
| DAY 89–100 | 자동차 사진, 마지막 DM, 옥상 | 원하는 답을 얻기보다 상대의 생각을 들을 수 있는가? |

## 기억 트리거

| 취향 또는 경험 | 처음 배우는 장면 | 다시 떠올리는 장면 | 효과 |
|---|---|---|---|
| 포르쉐 911 GT3 | DAY 5 자동차 DM | DAY 89 자동차 사진 | 호감 +3, 신뢰 +1 |
| 스파 프랑코샹 | DAY 5 자동차 DM | DAY 45 레이싱 DM | 호감 +2, 친밀 +2, 신뢰 +1 |
| 복숭아 아이스티 | DAY 17 카페 방문 | DAY 35 자판기 | 호감 +2, 신뢰 +1, 친밀 +1 |
| 노래의 마지막 부분이 커지는 느낌 | DAY 22 음악 DM | DAY 96 마지막 DM | 호감 +2, 신뢰 +1 |
| 함께 공부한 방식 | DAY 14 공부 | DAY 63 학교 행사 | 호감 +1, 신뢰 +2 |
| 비 오는 날의 경험 | DAY 38 우산 | DAY 38 빗길 대화 | 신뢰 +1 |

취향을 읽은 장면에 도달하면 해당 기억 선택지를 해금합니다. 다른 취향을 제안하거나 기억나지 않아 다시 물어보는 것도 자연스러운 선택입니다. 개인적인 시간을 존중하고 상대의 현재 희망을 다시 확인하는 선택에는 불필요한 감점이 없습니다.

## 전체 장면과 분기

### 프롤로그 · 평범했던 어느 날

| Day | 장면 ID | 장소 | 다음 장면 |
|---:|---|---|---|
| 1 | `prologue` | 저녁, 방 안 · DM | `race` / `nextday` |

### Chapter 1 · 익숙함

| Day | 장면 ID | 장소 | 다음 장면 |
|---:|---|---|---|
| 1 | `race` | 온라인 레이싱 | `raceB` / `carPhoto` |
| 1 | `raceB` | 온라인 레이싱 | `carPhoto` |
| 2 | `nextday` | 아침, 학교 복도 | `carPhoto` |
| 5 | `carPhoto` | 저녁, 방 안 · DM | `school` |
| 8 | `school` | 점심시간, 교실 | `library` |
| 12 | `library` | 방과 후, 조용한 교실 | `studyBreak` |
| 14 | `studyBreak` | 방과 후, 교실 | `walk` |

### Chapter 2 · 사소한 특별함

| Day | 장면 ID | 장소 | 다음 장면 |
|---:|---|---|---|
| 17 | `walk` | 방과 후, 골목길 | `cafe` / `musicChat` |
| 17 | `cafe` | 골목의 작은 카페 | `musicChat` |
| 22 | `musicChat` | 저녁, 메시지 · DM | `dmNight` |
| 26 | `dmNight` | 늦은 밤, 방 안 · DM | `afterSchool` |
| 33 | `afterSchool` | 학교 복도, 저녁 | `vending` |
| 35 | `vending` | 학교, 복도 끝 자판기 | `rain` |

### Chapter 3 · 이름 없는 감정

| Day | 장면 ID | 장소 | 다음 장면 |
|---:|---|---|---|
| 38 | `rain` | 방과 후, 비 오는 거리 | `rainB` / `rainFollow` |
| 38 | `rainB` | 빗속의 거리 | `rainFollow` |
| 39 | `rainFollow` | 다음 날 저녁, 메시지 · DM | `trackMemory` |
| 45 | `trackMemory` | 저녁, 레이싱 약속 · DM | `weekend` |
| 50 | `weekend` | 주말, 공원 | `weekendPhoto` |
| 53 | `weekendPhoto` | 주말 이후, 공원 | `thought` |
| 57 | `thought` | 저녁, 메시지 · DM | `festivalPrep` |
| 61 | `festivalPrep` | 행사 준비, 교실 | `festivalDay` |
| 63 | `festivalDay` | 학교 행사, 복도 | `conflict` |

### Chapter 4 · 어긋난 타이밍

| Day | 장면 ID | 장소 | 다음 장면 |
|---:|---|---|---|
| 67 | `conflict` | 저녁, 메시지 · DM | `repair` / `space` / `hurt` |
| 68 | `repair` | 다음 날, 학교 복도 | `timeApart` |
| 70 | `space` | 늦은 밤, 방 안 · DM | `timeApart` |
| 70 | `hurt` | 비어 있는 교실 | `timeApart` |
| 76 | `timeApart` | 저녁, 골목길 | `quiet` |
| 81 | `quiet` | 하교 시간, 기차역 | `carRecall` |

### Chapter 5 · 한 걸음

| Day | 장면 ID | 장소 | 다음 장면 |
|---:|---|---|---|
| 89 | `carRecall` | 저녁, 메시지 · DM | `lastDM` |
| 96 | `lastDM` | 저녁, 마지막 주의 메시지 · DM | `final` |
| 100 | `final` | 옥상, 해 질 무렵 | `resolve` |
| 100 | `resolve` | 옥상, 해 질 무렵 | 엔딩 |

## 게임 시스템

모든 수치는 0부터 시작합니다. 각 선택은 수치와 사건 플래그를 변경할 수 있습니다. 아래는 소설적 분기를 위한 규칙이며, 연애에서 일률적인 정답을 뜻하지 않습니다. 설정상 쉬고 싶거나 약속을 거절하거나 솔직하게 서운하다고 하는 행동은 그 자체로 부정적인 선택이 아닙니다.

## 엔딩 조건 (판정 우선순위)

| 순서 | 엔딩 | 조건 |
|---:|---|---|
| 1 | Friendship | 최종 친구 선택 |
| 2 | Missed Timing | 마지막 침묵 또는 감정을 정리할 시간 선택 |
| 3 | Distance | 마지막 거리 두기 선택, 또는 오해의 단정이 해결되지 않은 상태에서 피로 5 이상 |
| 4 | Hidden | 6개 기억 플래그 중 3개 이상, 화해 경험, 신뢰 30 이상, 설렘 10 이상 |
| 5 | True | 신뢰 30 이상, 호감 15 이상, 설렘 12 이상, 피로 4 이하 |
| 6 | Good | 신뢰 19 이상, 호감 9 이상, 설렘 7 이상 |
| 7 | Friendship | 친밀 18 이상, 신뢰 12 이상 |
| 8 | Missed Timing | 나머지 |

## 선택지별 트리거 (143개)

| 장면 | 선택지 | 수치 변화 | 플래그 | 조건 | 다음 장면 |
|---|---|---|---|---|---|
| `prologue` | 1. 좋아. 뭐 할까? | 친밀+3, 호감+2 | `accept` | — | `race` |
| `prologue` | 2. 오늘은 좀 피곤해서. 내일 어때? | 신뢰+2 | `respect` | — | `nextday` |
| `prologue` | 3. 읽고 나중에 답장한다. | — | — | — | `nextday` |
| `prologue` | 4. 숙제 끝나고 20분 정도 같이 놀래? | 신뢰+2, 친밀+1 | `respect` | — | `race` |
| `prologue` | 5. 오늘은 게임보다 그냥 잠깐 얘기하고 싶어. | 친밀+2 | `smallTalk` | — | `nextday` |
| `race` | 1. 좋아. 이번에는 내가 먼저 들어올게. | 친밀+3, 호감+3 | `racing` | — | `raceB` |
| `race` | 2. 나도 어려운데 좀 알려줄래? | 신뢰+3, 호감+2 | `racing` | — | `raceB` |
| `race` | 3. 나는 다른 게임이 더 재밌을 것 같아. | 친밀+1 | — | — | `carPhoto` |
| `race` | 4. 근데 넌 레이싱에서 뭐가 제일 재밌어? | 신뢰+2, 친밀+1 | `curiosity` | — | `raceB` |
| `race` | 5. 이번엔 기록 말고 같이 천천히 달려보자. | 친밀+3 | `sharedPace` | — | `raceB` |
| `raceB` | 1. 오늘 네가 가장 재밌었던 코너가 어디였어? | 신뢰+1, 친밀+1 | `trackTalk` | — | `carPhoto` |
| `raceB` | 2. 나 오늘 실수 많이 했지만 재밌었어. | 호감+1, 친밀+2 | `sharedJoy` | — | `carPhoto` |
| `raceB` | 3. 내일 일정 있어서 먼저 잘게. 다음에 또 하자. | 신뢰+1 | `respect` | — | `carPhoto` |
| `nextday` | 1. 응. 점심에 보자. | 호감+2, 친밀+2 | `accept` | — | `carPhoto` |
| `nextday` | 2. 어제 못 놀아서 미안해. | 신뢰+3 | — | — | `carPhoto` |
| `nextday` | 3. 오늘도 할 일이 좀 있어. | 신뢰+1 | — | — | `carPhoto` |
| `nextday` | 4. 점심은 조금 어렵고 방과 후 잠깐 어때? | 신뢰+2 | `respect` | — | `carPhoto` |
| `nextday` | 5. 오늘은 네가 먼저 하고 싶은 거 정해봐. | 친밀+1, 신뢰+1 | `curiosity` | — | `carPhoto` |
| `carPhoto` | 1. 엔진 소리 중에 특히 어떤 느낌이 좋아? | 신뢰+2, 친밀+1 | `carDetail` | — | `school` |
| `carPhoto` | 2. 좋아하는 차가 생긴 계기가 있었어? | 신뢰+2 | `carDetail` | — | `school` |
| `carPhoto` | 3. 나는 다른 차가 더 좋은데 네 취향도 이해돼. | 친밀+2 | `differentTaste` | — | `school` |
| `carPhoto` | 4. 오케이! 오늘은 좀 피곤해서 나중에 더 얘기하자. | 신뢰+1 | `respect` | — | `school` |
| `school` | 1. ㅋㅋㅋ 다음 것도 보여줘. | 친밀+3, 호감+2 | — | — | `library` |
| `school` | 2. 영상보다 네 반응이 더 웃겨. | 신뢰+2 | — | — | `library` |
| `school` | 3. 나 먼저 가야 돼. 나중에 봐. | — | — | — | `library` |
| `school` | 4. 이 영상은 어떤 부분이 제일 웃겼어? | 신뢰+1, 친밀+2 | `noticeHumor` | — | `library` |
| `school` | 5. 나도 오늘 너한테 보여주고 싶은 게 있어. | 친밀+3 | `mutualShare` | — | `library` |
| `library` | 1. 각자 하던 거 계속하자. 끝나면 같이 나가자. | 친밀+2, 신뢰+1 | `quietTogether` | — | `studyBreak` |
| `library` | 2. 너 오늘 뭐 공부하는지 궁금해. | 신뢰+1 | `studyAsk` | — | `studyBreak` |
| `library` | 3. 먼저 집에 갈게. 남은 공부 잘해. | 신뢰+1 | `respect` | — | `studyBreak` |
| `studyBreak` | 1. 힌트부터 줄게. 네 방식으로 한번 생각해 봐. | 신뢰+2 | `studyMutual` | — | `walk` |
| `studyBreak` | 2. 내가 풀었던 방법을 보여줄게. 다르면 같이 비교하자. | 친밀+2, 신뢰+1 | `studyMutual` | — | `walk` |
| `studyBreak` | 3. 지금은 나도 막혔어. 선생님께 같이 물어보자. | 신뢰+2 | `honestLearning` | — | `walk` |
| `walk` | 1. 좋아. 같이 돌아가자. | 친밀+4, 호감+3 | `walk` | — | `cafe` |
| `walk` | 2. 조금이라면 괜찮아. | 신뢰+3, 친밀+2 | `walk` | — | `cafe` |
| `walk` | 3. 오늘은 그냥 갈래. 다음에 걷자. | 신뢰+1 | — | — | `musicChat` |
| `walk` | 4. 좋아. 너 오늘 가보고 싶었던 곳 있어? | 신뢰+2, 친밀+1 | `walk` | — | `cafe` |
| `walk` | 5. 오늘은 집에 일찍 가야 해. 대신 다음에 내가 먼저 물어볼게. | 신뢰+2 | `respect` | — | `musicChat` |
| `cafe` | 1. 나도 너랑 있을 때 그래. | 신뢰+3, 설렘+3, 호감+2 | `honest` | — | `musicChat` |
| `cafe` | 2. 네가 쉬지 않고 말하는 덕분인가 봐.ㅋㅋ | 친밀+3, 호감+1 | — | — | `musicChat` |
| `cafe` | 3. 그렇구나. 음료 맛있어서 다행이네. | 친밀+1 | — | — | `musicChat` |
| `cafe` | 4. 어떤 순간에 그렇게 편하다고 느꼈어? | 신뢰+3 | `cafeDetail` | — | `musicChat` |
| `cafe` | 5. 나도 편해. 그래도 혼자 있고 싶은 날은 편하게 말해줘. | 신뢰+3, 친밀+1 | `respect` | — | `musicChat` |
| `musicChat` | 1. 마지막 부분에서 정확히 뭐가 좋았어? | 신뢰+2, 친밀+1 | `musicDetail` | — | `dmNight` |
| `musicChat` | 2. 좋아했다니 다행이야. 네 추천도 꼭 듣고 싶어. | 친밀+2, 호감+1 | `musicShare` | — | `dmNight` |
| `musicChat` | 3. 나는 가사 쪽이 좋았어. 네 감상이랑 좀 다르네. | 친밀+2 | `differentTaste` | — | `dmNight` |
| `musicChat` | 4. 오늘은 여기까지 듣고 쉬어야겠다. 내일 얘기하자. | 신뢰+1 | `respect` | — | `dmNight` |
| `dmNight` | 1. 오늘 있었던 일 얘기해 줄까? | 친밀+3, 신뢰+2 | `late` | — | `afterSchool` |
| `dmNight` | 2. 괜찮아? 얘기하고 싶은 일이 있어? | 신뢰+4, 호감+2 | `care` | — | `afterSchool` |
| `dmNight` | 3. 피곤하면 오늘은 쉬자. 내일 학교에서 봐. | 신뢰+2 | — | — | `afterSchool` |
| `dmNight` | 4. 나 조금 피곤한데 10분은 괜찮아. 어떤 얘기부터 할래? | 신뢰+3, 친밀+1 | `late` | — | `afterSchool` |
| `dmNight` | 5. 지금은 길게 못 듣지만 내일 점심에 만나서 듣고 싶어. | 신뢰+3 | `followUp` | — | `afterSchool` |
| `afterSchool` | 1. 고마워. 근데 네가 어떻게 찾았어? | 친밀+1, 신뢰+1 | `noticeHelp` | — | `vending` |
| `afterSchool` | 2. 네가 챙겨줘서 정말 다행이야. 덕분에 살았다. | 호감+1, 신뢰+1 | `gratitude` | — | `vending` |
| `afterSchool` | 3. 나중에 네가 필요한 것도 있으면 말해 줘. | 신뢰+1 | `mutualCare` | — | `vending` |
| `vending` | 1. 오늘 마시고 싶은 게 어떤 쪽이야? | 신뢰+2 | `curiosity` | — | `rain` |
| `vending` | 2. 레몬에이드 같은 거 어때? | 친밀+1 | `drinkSuggest` | — | `rain` |
| `vending` | 3. 복숭아 아이스티 어때? | 호감+2, 신뢰+1, 친밀+1 | `rememberDrink` | `learnedDrink` | `rain` |
| `vending` | 4. 딸기 우유 괜찮을 것 같은데. | 친밀+1 | `drinkSuggest` | — | `rain` |
| `vending` | 5. 너 고를 때까지 나는 옆에서 기다릴게. | 친밀+2 | `quietTogether` | — | `rain` |
| `rain` | 1. 좋아. 대신 둘 다 젖지 않게 쓰자. | 호감+3, 설렘+4, 신뢰+2 | `rain` | — | `rainB` |
| `rain` | 2. 난 기다렸다가 갈게. 먼저 가. | 신뢰+2 | — | — | `rainFollow` |
| `rain` | 3. 괜찮아. 가까워서 뛰어갈 수 있어. | — | — | — | `rainFollow` |
| `rain` | 4. 우산 작아 보이는데 버스 정류장까지 같이 가면 어때? | 신뢰+2, 친밀+1 | `rain` | — | `rainB` |
| `rain` | 5. 혹시 네가 빨리 가야 하는 거면 먼저 가도 돼. 난 기다릴 수 있어. | 신뢰+2 | `respect` | — | `rainFollow` |
| `rainB` | 1. 비 싫어한다고 했는데 어떤 점이 제일 별로야? | 신뢰+2 | `rainDetail` | — | `rainFollow` |
| `rainB` | 2. 지금은 그냥 이 소리 들으면서 걸어도 좋겠다. | 친밀+2, 설렘+1 | `quietTogether` | — | `rainFollow` |
| `rainB` | 3. 다음엔 둘 다 우산 챙겼는지 확인하자. | 신뢰+1 | `rememberRain` | — | `rainFollow` |
| `rainFollow` | 1. 주말에 네가 가보고 싶은 곳 있어? | 신뢰+1 | `curiosity` | — | `trackMemory` |
| `rainFollow` | 2. 난 시간은 되는데 오래는 못 있어. 시간 먼저 정하자. | 신뢰+2 | `respect` | — | `trackMemory` |
| `rainFollow` | 3. 나도 어디든 좋지만 날씨랑 일정 보고 정하자. | 친밀+1 | `sharedPlan` | — | `trackMemory` |
| `trackMemory` | 1. 몬차 어때? 빠르게 달리는 게 재밌으니까. | 친밀+1 | `tryMonza` | — | `weekend` |
| `trackMemory` | 2. 스즈카는 어때? 코너가 재미있잖아. | 친밀+1 | `trySuzuka` | — | `weekend` |
| `trackMemory` | 3. 스파 프랑코샹으로 할까? | 호감+2, 친밀+2, 신뢰+1 | `rememberTrack` | `learnedTrack` | `weekend` |
| `trackMemory` | 4. 뉘르부르크링 어때? 긴 코스로 가보자. | 친밀+1 | `tryRing` | — | `weekend` |
| `trackMemory` | 5. 오늘 네가 달리고 싶은 곳은 어디야? | 신뢰+2 | `currentPreference` | — | `weekend` |
| `trackMemory` | 6. 난 오늘 쉬고 싶어. 다음에 같이 하자. | 신뢰+1 | `respect` | — | `weekend` |
| `weekend` | 1. 네가 먹고 싶은 걸로 하자. | 호감+3, 신뢰+2 | — | — | `weekendPhoto` |
| `weekend` | 2. 처음 가보는 데 골라보자. | 친밀+3, 설렘+2 | `newplace` | — | `weekendPhoto` |
| `weekend` | 3. 미안. 오래 있긴 좀 어려울 것 같아. | 신뢰+1 | — | — | `weekendPhoto` |
| `weekend` | 4. 서로 먹고 싶은 거 하나씩 말하고 중간 지점 찾자. | 신뢰+2, 친밀+1 | `mutualPlan` | — | `weekendPhoto` |
| `weekend` | 5. 오늘은 가볍게 가까운 데만 둘러보는 건 어때? | 신뢰+1, 친밀+1 | `sharedPace` | — | `weekendPhoto` |
| `weekendPhoto` | 1. 너한테 그날 가장 기억에 남는 순간은 뭐였어? | 신뢰+2, 설렘+1 | `memoryStory` | — | `thought` |
| `weekendPhoto` | 2. 내가 기억하는 순간은 네가 사진 못 찍는다고 웃던 때야. | 친밀+2, 호감+1 | `sharedMemory` | — | `thought` |
| `weekendPhoto` | 3. 그 사진 언제 한번 같이 다시 보자. | 친밀+1 | `sharedMemory` | — | `thought` |
| `thought` | 1. 나도 그래. 네 덕분에 요즘 좀 재밌어. | 설렘+4, 호감+2 | `warm` | — | `festivalPrep` |
| `thought` | 2. 그러게. 안 보면 좀 허전할지도? | 친밀+4, 호감+2 | — | — | `festivalPrep` |
| `thought` | 3. 타이밍이 잘 맞아서 그런가 봐. | 친밀+1 | — | — | `festivalPrep` |
| `thought` | 4. 나도 재밌어. 너한테도 지금 지내는 방식이 편해? | 신뢰+3, 호감+1 | `honest` | — | `festivalPrep` |
| `thought` | 5. 나도 네가 궁금해지는 때가 많아졌어. 천천히 알아가자. | 신뢰+2, 설렘+2 | `warm` | — | `festivalPrep` |
| `festivalPrep` | 1. 어느 부분을 도와주면 제일 편할까? | 신뢰+2 | `askHelp` | — | `festivalDay` |
| `festivalPrep` | 2. 나도 해야 할 일이 있어서 15분 정도 도와줄게. | 신뢰+2 | `respect` | — | `festivalDay` |
| `festivalPrep` | 3. 각자 잘하는 부분을 나눠서 해보자. | 친밀+2 | `studyMutual` | — | `festivalDay` |
| `festivalDay` | 1. 아까부터 바빴지. 쉬었다 갈래? | 신뢰+2 | `noticeTired` | — | `conflict` |
| `festivalDay` | 2. 다른 친구들이랑 준비하던 것도 마저 하고 와. | 신뢰+2 | `respect` | — | `conflict` |
| `festivalDay` | 3. 우리 같이 만든 안내판 사진 하나 찍어둘까? | 친밀+2, 설렘+1 | `festivalMemory` | — | `conflict` |
| `festivalDay` | 4. 지난번 문제 풀 때처럼 서로 잘하는 거 나눠서 마지막까지 해보자. | 호감+1, 신뢰+2 | `rememberStudy` | `studyMutual` | `conflict` |
| `conflict` | 1. 조금 걱정되네. 지금 얘기할 수 있어? | 신뢰+4, 호감+1 | `repair` | — | `repair` |
| `conflict` | 2. 알겠어. 오늘은 네 할 일부터 해. | 신뢰+3 | `space` | — | `space` |
| `conflict` | 3. 기다리고 있었는데. 반복되니까 조금 서운해. | 신뢰+1, 피로+1 | — | — | `hurt` |
| `conflict` | 4. 기다리고 있었어서 조금 아쉬워. 네가 괜찮을 때 이야기하자. | 신뢰+3, 피로0 | `repair` | — | `repair` |
| `conflict` | 5. 지금 자세히 말 안 해도 돼. 하지만 다음엔 미리 알려줄 수 있을까? | 신뢰+3 | `repair` | — | `repair` |
| `conflict` | 6. 오늘 못 오는 거 보니까 나랑 약속이 중요하지 않은 거네. | 피로+5, 신뢰-2 | `assumption` | — | `hurt` |
| `repair` | 1. 솔직하게 설명해줘서 고마워. 다음부터 서로 얘기하자. | 신뢰+4, 친밀+2 | `repair` | — | `timeApart` |
| `repair` | 2. 서운하긴 했어. 그래도 이제 알겠어. | 신뢰+3, 호감+2 | `honest` | — | `timeApart` |
| `repair` | 3. 됐어. 그냥 넘어가자. | 피로+1 | — | — | `timeApart` |
| `repair` | 4. 우리 둘 다 바쁠 수 있으니까 다음에는 먼저 일정 확인하자. | 신뢰+3, 피로-2 | `repair` | — | `timeApart` |
| `repair` | 5. 내가 원한 건 무조건 만나는 게 아니라 미리 알려주는 거였어. | 신뢰+3, 피로-2 | `honest` | — | `timeApart` |
| `space` | 1. 좋아. 급하게 잡을 필요 없으니까 천천히 정하자. | 신뢰+4, 호감+2 | `repair` | — | `timeApart` |
| `space` | 2. 그래. 우리 일정 먼저 확인해 보자. | 친밀+2 | — | — | `timeApart` |
| `space` | 3. 지금은 잘 모르겠어. 좀 더 생각할게. | — | — | — | `timeApart` |
| `space` | 4. 지금은 약속보다 네가 좀 나아졌다니 다행이야. | 신뢰+2 | `repair` | — | `timeApart` |
| `space` | 5. 다음에는 우리가 가능한 날을 함께 정해보자. | 신뢰+2, 친밀+1 | `mutualPlan` | — | `timeApart` |
| `hurt` | 1. 내가 너무 날카롭게 말했어. 미안해. | 신뢰+3, 피로-3 | `repair` | — | `timeApart` |
| `hurt` | 2. 서운했던 건 맞아. 서로 조금 더 얘기해 보자. | 신뢰+2, 피로-1 | `honest` | — | `timeApart` |
| `hurt` | 3. 지금은 더 이상 이야기하고 싶지 않아. | 피로+1 | — | — | `timeApart` |
| `hurt` | 4. 내가 네 사정을 몰랐어. 지금은 어떻게 생각하는지 듣고 싶어. | 신뢰+3, 피로-3 | `repair` | — | `timeApart` |
| `hurt` | 5. 지금은 마음을 차분히 정리하고 내일 다시 말하자. | 신뢰+2, 피로-1 | `respect` | — | `timeApart` |
| `timeApart` | 1. 요즘 네가 끝내고 싶었던 일들은 좀 괜찮아졌어? | 신뢰+2 | `followUp` | — | `quiet` |
| `timeApart` | 2. 나도 요즘 시간이 부족했어. 둘 다 무리하지 말자. | 신뢰+2 | `mutualCare` | — | `quiet` |
| `timeApart` | 3. 오늘 기분은 좀 어때? | 친밀+1, 신뢰+1 | `curiosity` | — | `quiet` |
| `quiet` | 1. 말하고 싶을 때 말해. 듣고 있을게. | 신뢰+3, 설렘+3 | `listen` | — | `carRecall` |
| `quiet` | 2. 나도 얘기하고 싶은 게 있었어. 우리 한번 이야기하자. | 신뢰+3, 설렘+3 | `honest` | — | `carRecall` |
| `quiet` | 3. 나도 요즘 생각이 많아. 일단 학기부터 끝내야지. | — | — | — | `carRecall` |
| `quiet` | 4. 어떤 얘기든 괜찮아. 내가 마음대로 판단하지 않게 노력할게. | 신뢰+3 | `listen` | — | `carRecall` |
| `quiet` | 5. 나도 아직 내 마음을 다 모르겠어. 조금 천천히 얘기해 보자. | 신뢰+2, 설렘+1 | `honest` | — | `carRecall` |
| `carRecall` | 1. 720S 같은 슈퍼카 사진은 어때? | 친밀+1 | `carSuggest` | — | `lastDM` |
| `carRecall` | 2. 닛산 GT-R 사진으로 해보는 건 어때? | 친밀+1 | `carSuggest` | — | `lastDM` |
| `carRecall` | 3. 포르쉐 911 GT3 사진 어때? | 호감+3, 신뢰+1 | `rememberCar` | `learnedCar` | `lastDM` |
| `carRecall` | 4. 너 지금 가장 마음에 드는 사진부터 골라봐. | 신뢰+2 | `currentPreference` | — | `lastDM` |
| `carRecall` | 5. 지난번 말한 차가 생각이 안 나. 다시 알려줄래? | 신뢰+1 | `honestMemory` | — | `lastDM` |
| `lastDM` | 1. 응. 마지막 날 편하게 얘기하자. | 신뢰+2 | `listen` | — | `final` |
| `lastDM` | 2. 나도 하고 싶은 이야기가 있어. 우리 서로 이야기하자. | 설렘+2, 신뢰+1 | `honest` | — | `final` |
| `lastDM` | 3. 지난번 노래, 처음 잔잔하게 시작하는 부분이 좋다고 했었나? | 친밀+1 | `musicRecallAttempt` | `learnedMusic` | `final` |
| `lastDM` | 4. 지난번 노래 마지막에 소리 커지는 부분 있잖아. 오늘 다시 들었어. | 호감+2, 신뢰+1 | `rememberMusic` | `learnedMusic` | `final` |
| `lastDM` | 5. 마지막 날이라고 뭐든 결정할 필요는 없어. 천천히 이야기하자. | 신뢰+2 | `respect` | — | `final` |
| `final` | 1. 좋아해. 친구로서가 아니라, 조금 다른 마음으로. | 설렘+6, 신뢰+1 | `confess` | — | `resolve` |
| `final` | 2. 네가 하고 싶은 말부터 듣고 싶어. | 신뢰+4, 설렘+2 | `listen` | — | `resolve` |
| `final` | 3. 앞으로도 서로 좋은 친구로 지내자. | 친밀+3 | `friend` | — | `resolve` |
| `final` | 4. 아무 말도 하지 못했다. | — | `silent` | — | `resolve` |
| `final` | 5. 나는 너를 더 알아가고 싶어. 너는 어떤 관계가 좋을 것 같아? | 신뢰+4, 설렘+3 | `openTalk` | — | `resolve` |
| `final` | 6. 아직 내 감정을 정리할 시간이 필요해. 답을 서두르지 말자. | 신뢰+2 | `silent` | — | `resolve` |
| `final` | 7. 지금은 서로의 시간을 위해 조금 거리를 두고 싶어. | 신뢰+1 | `distanceChoice` | — | `resolve` |

## 참고한 창작 방식

- 《달이 아름답다》: 현실적인 메시지의 호흡과 망설임.
- 《향기로운 꽃은 늠름하게 핀다》: 서로를 존중하는 갈등 해결.
- 《푸른 상자》: 일상적인 행동과 노력에서 느껴지는 감정.
- 《옆집 천사님》: 사소한 생활 장면을 통해 관계의 변화 표현.

실제 작품의 대사는 복제하지 않았습니다.
