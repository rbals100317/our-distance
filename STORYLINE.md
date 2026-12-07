# 우리 사이의 거리 — 스토리라인 및 트리거 (DEMO 0.6)

**메인 메시지: 남에게 진심으로 관심을 갖자.**

> 스포일러 포함. 모든 인물, 취향, 대사 및 관계 수치는 창작 게임 내부 설정입니다. 실제 인물이나 학교 성적을 예측하는 방법이 아닙니다.

## 학년 전체의 이야기

| 기간 | 주요 사건 | 중요한 변화 |
|---|---|---|
| DAY 1–32 | 첫 DM, 레이싱, 학교, 첫 중간고사 | 학업과 관계의 균형 |
| DAY 33–75 | 우산, 주말, 행사, 갈등, 기말고사 | 기억과 서로의 사정 이해 |
| DAY 76–100 | 마지막 1학기, 관계 확인 | 고백은 결말이 아닌 중간 분기 |
| DAY 105–151 | 방학, 새 학기, 체육대회 | 연인·친구·유보·거리 관계별 생활 |
| DAY 160–184 | 조별과제, 2학기 중간고사 | 의견 조율, 내신 관리 |
| DAY 196–233 | 체험학습, 진로 상담, 주말, 관계 재확인 | 각자의 미래와 서로의 선택 |
| DAY 254–276 | 마지막 시험, 최종 내신 | 노력과 성장의 확인 |
| DAY 290–340 | 졸업앨범, 진로, 마지막 연락, 졸업식 | 6개 결말 중 하나 |

## 학업 시스템

- 준비도, 컨디션, 행사 준비도는 각각 0~100입니다. 시작값은 35, 80, 10입니다.
- 공부, 휴식, 협력, 행사 준비 선택은 해당 수치를 다르게 변경합니다. 모든 시험은 준비도와 컨디션에 따라 게임용 점수를 산출합니다.
- 시험 점수 = 반올림(43 + 준비도 × 0.44 + 컨디션 × 0.17), 범위 0~100. 시험 이후 준비도 일부와 컨디션이 감소합니다.
- 게임용 등급은 92/85/78/70/62/54/45/35점을 기준으로 1~9등급이며, 실제 학교 내신과는 무관합니다.
- 네 번의 시험 점수 및 등급을 기록하고 누적 평균을 표시합니다. 학업 성적은 연애 엔딩의 합격 조건이 아닙니다.
- 체육대회에서 이어달리기, 단체 종목, 응원/운영을 맡을 수 있습니다. 행사 준비도와 컨디션이 활약에 영향을 줍니다.
- 진로 선택은 학교생활 기록에 표시됩니다. 학교 버튼에서 모든 기록을 확인합니다.

## 관계 변경 분기

- DAY 100: 고백/관계 고민/친구/거리 선택. 이전의 관계 변화에 따라 서로 마음을 확인할 수 있으며, 연인이 되더라도 이야기는 계속됩니다.
- DAY 220: 관계에 따라 데이트, 친구끼리 레이싱, 편안한 산책, 또는 나의 주말 등 서로 다른 장면을 선택합니다.
- DAY 232–233: 서로의 관계와 미래를 다시 확인합니다. 연애, 친구, 유보, 거리를 두는 흐름 사이에서 변화할 수 있습니다.
- DAY 340: 졸업식의 선택과 그때의 관계가 결말을 결정합니다.

## 취향 기억 시스템

| 취향 | 배우는 날 | 기억하는 날 | 보상 |
|---|---|---|---|
| 포르쉐 911 GT3 | 5일 | 89일 | 호감 +3 |
| 스파 프랑코샹 | 5일 | 45일 | 호감 +2 |
| 복숭아 아이스티 | 17일 | 35일 | 호감 +2 |
| 노래 마지막 부분 | 22일 | 96일 | 호감 +2 |

기억해둔 취향을 다시 자연스럽게 언급할 수 있습니다. 자신의 시간과 상대의 선택을 존중하는 것도 중요합니다.

## 졸업 엔딩 판정

| 순위 | 조건 | 엔딩 |
|---:|---|---|
| 1 | 졸업식 친구 선택 | Friendship |
| 2 | 졸업식 관계를 아직 결정하지 않음 | Missed Timing |
| 3 | 졸업식 거리 선택 또는 현재 거리 관계 | Distance |
| 4 | 졸업식 기억 선택, 기억 플래그 3개 이상, 미래 존중 플래그, 신뢰 35 이상 | Hidden |
| 5 | 연인 관계로 관계 유지, 신뢰 35 이상 | True |
| 6 | 연인 관계로 관계 유지, 그 외 | Good |
| 7 | 친구 관계 | Friendship |
| 8 | 유보 관계에서 신뢰 30·호감 9·설렘 7 이상 | Good |
| 9 | 친밀 18 이상 | Friendship |
| 10 | 나머지 | Missed Timing |

## 전체 장면 순서

총 86개 장면(기존 세이브 호환 장면 포함), 286개 선택지.
### 프롤로그 · 평범했던 어느 날

| Day | 장면 | 장소 | 다음 |
|---:|---|---|---|
| 1 | `prologue` | 저녁, 방 안 · DM | `race` / `nextday` |

### Chapter 1 · 익숙함

| Day | 장면 | 장소 | 다음 |
|---:|---|---|---|
| 1 | `race` | 온라인 레이싱 | `raceB` / `carPhoto` |
| 1 | `raceB` | 온라인 레이싱 | `carPhoto` |
| 2 | `nextday` | 아침, 학교 복도 | `carPhoto` |
| 5 | `carPhoto` | 저녁, 방 안 · DM | `school` |
| 8 | `school` | 점심시간, 교실 | `library` |
| 12 | `library` | 방과 후, 조용한 교실 | `studyBreak` |
| 14 | `studyBreak` | 방과 후, 교실 | `walk` |

### Chapter 2 · 사소한 특별함

| Day | 장면 | 장소 | 다음 |
|---:|---|---|---|
| 17 | `walk` | 방과 후, 골목길 | `cafe` / `musicChat` |
| 17 | `cafe` | 골목의 작은 카페 | `musicChat` |
| 22 | `musicChat` | 저녁, 메시지 · DM | `dmNight` |
| 26 | `dmNight` | 늦은 밤, 방 안 · DM | `examIntro` |
| 28 | `examIntro` | 교실, 중간고사 안내 | `examSolo` / `examGroup` / `examRest` |
| 29 | `examSolo` | 방과 후, 교실 | `examOne` |
| 29 | `examGroup` | 조용한 교실, 스터디 | `examOne` |
| 29 | `examRest` | 밤, 방 안 | `examOne` |
| 30 | `examOne` | 중간고사 시험장 · 시험 | `examReviewOne` |
| 32 | `examReviewOne` | 교실, 중간고사 결과 | `afterSchool` |
| 33 | `afterSchool` | 학교 복도, 저녁 | `vending` |
| 35 | `vending` | 학교, 복도 끝 자판기 | `rain` |

### Chapter 3 · 이름 없는 감정

| Day | 장면 | 장소 | 다음 |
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

| Day | 장면 | 장소 | 다음 |
|---:|---|---|---|
| 67 | `conflict` | 저녁, 메시지 · DM | `repair` / `space` / `hurt` |
| 68 | `repair` | 다음 날, 학교 복도 | `semesterPrep` |
| 70 | `space` | 늦은 밤, 방 안 · DM | `semesterPrep` |
| 70 | `hurt` | 비어 있는 교실 | `semesterPrep` |
| 72 | `semesterPrep` | 1학기 기말고사 준비 | `semesterExam` |
| 74 | `semesterExam` | 기말고사 시험장 · 시험 | `semesterResults` |
| 75 | `semesterResults` | 1학기 내신 확인 | `timeApart` |
| 76 | `timeApart` | 저녁, 골목길 | `quiet` |
| 81 | `quiet` | 하교 시간, 기차역 | `carRecall` |

### Chapter 5 · 한 걸음

| Day | 장면 | 장소 | 다음 |
|---:|---|---|---|
| 89 | `carRecall` | 저녁, 메시지 · DM | `lastDM` |
| 96 | `lastDM` | 여름방학 전, 마지막 수업 주간의 메시지 · DM | `final` |
| 100 | `final` | 1학기 마지막 수업일, 옥상 | `midWait` / `midDating` / `midFriends` / `midDistance` |
| 100 | `resolve` | 옥상, 해 질 무렵 | `breakDM` |
| 100 | `midDating` | 옥상, 두 사람의 대화 | `breakDM` |
| 100 | `midFriends` | 옥상, 편한 친구 | `breakDM` |
| 100 | `midWait` | 옥상, 아직 모르는 마음 | `breakDM` |
| 100 | `midDistance` | 옥상, 잠시 거리를 두다 | `breakDM` |

### Chapter 6 · 새로운 학기

| Day | 장면 | 장소 | 다음 |
|---:|---|---|---|
| 105 | `breakDM` | 여름방학, 방 안 · DM | `vacation` |
| 112 | `vacation` | 여름방학, 일상 계획 | `newTerm` |
| 118 | `newTerm` | 2학기 첫날, 교실 | `sportsNotice` |

### Chapter 7 · 함께하는 운동장

| Day | 장면 | 장소 | 다음 |
|---:|---|---|---|
| 128 | `sportsNotice` | 체육대회 종목 신청 | `relayPractice` / `teamPractice` / `supportPractice` |
| 136 | `relayPractice` | 운동장, 이어달리기 연습 | `sportsEve` |
| 136 | `teamPractice` | 운동장, 단체 종목 연습 | `sportsEve` |
| 136 | `supportPractice` | 교실, 응원 및 진행 준비 | `sportsEve` |
| 149 | `sportsEve` | 체육대회 전날, 교실 | `sportsDay` |
| 150 | `sportsDay` | 운동장, 체육대회 · 체육대회 | `sportsAfter` |
| 151 | `sportsAfter` | 체육대회 다음 날, 메시지 · DM | `projectStart` |

### Chapter 8 · 서로 다른 공부

| Day | 장면 | 장소 | 다음 |
|---:|---|---|---|
| 160 | `projectStart` | 수업, 조별 발표 과제 | `projectConflict` |
| 166 | `projectConflict` | 자료 준비, 교실 | `projectSubmit` |
| 170 | `projectSubmit` | 조별 발표일 | `secondPrep` |
| 176 | `secondPrep` | 2학기 중간고사 준비 | `secondExam` |
| 181 | `secondExam` | 2학기 중간고사 · 시험 | `secondResults` |
| 184 | `secondResults` | 중간고사 성적표 | `schoolTrip` |

### Chapter 9 · 각자의 꿈

| Day | 장면 | 장소 | 다음 |
|---:|---|---|---|
| 196 | `schoolTrip` | 학교 현장체험학습 | `fieldPhoto` |
| 196 | `fieldPhoto` | 현장체험학습, 공원 | `careerSurvey` |
| 210 | `careerSurvey` | 진로 상담 전, 교실 | `careerDM` |
| 215 | `careerDM` | 저녁, 진로 이야기 · DM | `weekendPlan` |
| 220 | `weekendPlan` | 주말 전, 일상 메시지 · DM | `datingWeekend` / `friendWeekend` / `openWeekend` / `ownWeekend` |
| 223 | `datingWeekend` | 주말, 작은 카페 | `winterWalk` |
| 223 | `friendWeekend` | 온라인 레이싱, 친구와의 시간 | `winterWalk` |
| 223 | `openWeekend` | 주말, 공원 산책 | `winterWalk` |
| 223 | `ownWeekend` | 자신의 주말 | `winterWalk` |

### Chapter 10 · 변해가는 관계

| Day | 장면 | 장소 | 다음 |
|---:|---|---|---|
| 232 | `winterWalk` | 늦가을, 하굣길 | `lateDating` / `lateFriends` / `lateTalk` / `lateWait` / `lateDistance` |
| 233 | `lateDating` | 방과 후, 카페 | `winterPrep` |
| 233 | `lateFriends` | 방과 후, 교실 | `winterPrep` |
| 233 | `lateTalk` | 조용한 카페 | `winterPrep` |
| 233 | `lateWait` | 저녁, 기차역 | `winterPrep` |
| 233 | `lateDistance` | 하굣길 | `winterPrep` |

### Chapter 11 · 마지막 시험

| Day | 장면 | 장소 | 다음 |
|---:|---|---|---|
| 254 | `winterPrep` | 마지막 기말고사 계획 | `lastStudy` |
| 269 | `lastStudy` | 시험 전날, 방 안 | `lastExam` |
| 270 | `lastExam` | 고등학교 마지막 시험 · 시험 | `lastGrades` |
| 276 | `lastGrades` | 최종 내신 통지 | `gradPrep` |

### Chapter 12 · 우리의 졸업

| Day | 장면 | 장소 | 다음 |
|---:|---|---|---|
| 290 | `gradPrep` | 졸업앨범 준비, 교실 | `futurePaths` |
| 308 | `futurePaths` | 방과 후, 기차역 | `graduationDM` |
| 339 | `graduationDM` | 졸업식 전날, 메시지 · DM | `graduation` |
| 340 | `graduation` | 졸업식, 학교 | `gradEnd` |
| 340 | `gradEnd` | 학교 밖, 졸업식 직후 | 엔딩 |

## 선택지별 상세 트리거

| 장면 | 선택지 | 관계 변화 | 학교 변화 | 조건 / 플래그 | 다음 |
|---|---|---|---|---|---|
| `prologue` | 1. 좋아. 뭐 할까? | 친밀+3, 호감+2 | 준비도+3, 컨디션-3 | `accept` | `race` |
| `prologue` | 2. 오늘은 좀 피곤해서. 내일 어때? | 신뢰+2 | 컨디션+9 | `respect` | `nextday` |
| `prologue` | 3. 읽고 나중에 답장한다. | — | — | — | `nextday` |
| `prologue` | 4. 숙제 끝나고 20분 정도 같이 놀래? | 신뢰+2, 친밀+1 | 준비도+8, 컨디션-3 | `respect` | `race` |
| `prologue` | 5. 오늘은 게임보다 그냥 잠깐 얘기하고 싶어. | 친밀+2 | — | `smallTalk` | `nextday` |
| `race` | 1. 좋아. 이번에는 내가 먼저 들어올게. | 친밀+3, 호감+3 | 컨디션-5 | `racing` | `raceB` |
| `race` | 2. 나도 어려운데 좀 알려줄래? | 신뢰+3, 호감+2 | — | `racing` | `raceB` |
| `race` | 3. 나는 다른 게임이 더 재밌을 것 같아. | 친밀+1 | 컨디션+4 | — | `carPhoto` |
| `race` | 4. 근데 넌 레이싱에서 뭐가 제일 재밌어? | 신뢰+2, 친밀+1 | — | `curiosity` | `raceB` |
| `race` | 5. 이번엔 기록 말고 같이 천천히 달려보자. | 친밀+3 | — | `sharedPace` | `raceB` |
| `raceB` | 1. 오늘 네가 가장 재밌었던 코너가 어디였어? | 신뢰+1, 친밀+1 | — | `trackTalk` | `carPhoto` |
| `raceB` | 2. 나 오늘 실수 많이 했지만 재밌었어. | 호감+1, 친밀+2 | — | `sharedJoy` | `carPhoto` |
| `raceB` | 3. 내일 일정 있어서 먼저 잘게. 다음에 또 하자. | 신뢰+1 | — | `respect` | `carPhoto` |
| `nextday` | 1. 응. 점심에 보자. | 호감+2, 친밀+2 | — | `accept` | `carPhoto` |
| `nextday` | 2. 어제 못 놀아서 미안해. | 신뢰+3 | — | — | `carPhoto` |
| `nextday` | 3. 오늘도 할 일이 좀 있어. | 신뢰+1 | — | — | `carPhoto` |
| `nextday` | 4. 점심은 조금 어렵고 방과 후 잠깐 어때? | 신뢰+2 | — | `respect` | `carPhoto` |
| `nextday` | 5. 오늘은 네가 먼저 하고 싶은 거 정해봐. | 친밀+1, 신뢰+1 | — | `curiosity` | `carPhoto` |
| `carPhoto` | 1. 엔진 소리 중에 특히 어떤 느낌이 좋아? | 신뢰+2, 친밀+1 | — | `carDetail` | `school` |
| `carPhoto` | 2. 좋아하는 차가 생긴 계기가 있었어? | 신뢰+2 | — | `carDetail` | `school` |
| `carPhoto` | 3. 나는 다른 차가 더 좋은데 네 취향도 이해돼. | 친밀+2 | — | `differentTaste` | `school` |
| `carPhoto` | 4. 오케이! 오늘은 좀 피곤해서 나중에 더 얘기하자. | 신뢰+1 | — | `respect` | `school` |
| `school` | 1. ㅋㅋㅋ 다음 것도 보여줘. | 친밀+3, 호감+2 | — | — | `library` |
| `school` | 2. 영상보다 네 반응이 더 웃겨. | 신뢰+2 | — | — | `library` |
| `school` | 3. 나 먼저 가야 돼. 나중에 봐. | — | — | — | `library` |
| `school` | 4. 이 영상은 어떤 부분이 제일 웃겼어? | 신뢰+1, 친밀+2 | — | `noticeHumor` | `library` |
| `school` | 5. 나도 오늘 너한테 보여주고 싶은 게 있어. | 친밀+3 | — | `mutualShare` | `library` |
| `library` | 1. 각자 하던 거 계속하자. 끝나면 같이 나가자. | 친밀+2, 신뢰+1 | 준비도+9, 컨디션-4 | `quietTogether` | `studyBreak` |
| `library` | 2. 너 오늘 뭐 공부하는지 궁금해. | 신뢰+1 | 준비도+8, 컨디션-3 | `studyAsk` | `studyBreak` |
| `library` | 3. 먼저 집에 갈게. 남은 공부 잘해. | 신뢰+1 | 컨디션+9 | `respect` | `studyBreak` |
| `studyBreak` | 1. 힌트부터 줄게. 네 방식으로 한번 생각해 봐. | 신뢰+2 | 준비도+10 | `studyMutual` | `walk` |
| `studyBreak` | 2. 내가 풀었던 방법을 보여줄게. 다르면 같이 비교하자. | 친밀+2, 신뢰+1 | 준비도+10 | `studyMutual` | `walk` |
| `studyBreak` | 3. 지금은 나도 막혔어. 선생님께 같이 물어보자. | 신뢰+2 | 준비도+6 | `honestLearning` | `walk` |
| `walk` | 1. 좋아. 같이 돌아가자. | 친밀+4, 호감+3 | — | `walk` | `cafe` |
| `walk` | 2. 조금이라면 괜찮아. | 신뢰+3, 친밀+2 | — | `walk` | `cafe` |
| `walk` | 3. 오늘은 그냥 갈래. 다음에 걷자. | 신뢰+1 | — | — | `musicChat` |
| `walk` | 4. 좋아. 너 오늘 가보고 싶었던 곳 있어? | 신뢰+2, 친밀+1 | — | `walk` | `cafe` |
| `walk` | 5. 오늘은 집에 일찍 가야 해. 대신 다음에 내가 먼저 물어볼게. | 신뢰+2 | — | `respect` | `musicChat` |
| `cafe` | 1. 나도 너랑 있을 때 그래. | 신뢰+3, 설렘+3, 호감+2 | — | `honest` | `musicChat` |
| `cafe` | 2. 네가 쉬지 않고 말하는 덕분인가 봐.ㅋㅋ | 친밀+3, 호감+1 | — | — | `musicChat` |
| `cafe` | 3. 그렇구나. 음료 맛있어서 다행이네. | 친밀+1 | — | — | `musicChat` |
| `cafe` | 4. 어떤 순간에 그렇게 편하다고 느꼈어? | 신뢰+3 | — | `cafeDetail` | `musicChat` |
| `cafe` | 5. 나도 편해. 그래도 혼자 있고 싶은 날은 편하게 말해줘. | 신뢰+3, 친밀+1 | — | `respect` | `musicChat` |
| `musicChat` | 1. 마지막 부분에서 정확히 뭐가 좋았어? | 신뢰+2, 친밀+1 | — | `musicDetail` | `dmNight` |
| `musicChat` | 2. 좋아했다니 다행이야. 네 추천도 꼭 듣고 싶어. | 친밀+2, 호감+1 | — | `musicShare` | `dmNight` |
| `musicChat` | 3. 나는 가사 쪽이 좋았어. 네 감상이랑 좀 다르네. | 친밀+2 | — | `differentTaste` | `dmNight` |
| `musicChat` | 4. 오늘은 여기까지 듣고 쉬어야겠다. 내일 얘기하자. | 신뢰+1 | — | `respect` | `dmNight` |
| `dmNight` | 1. 오늘 있었던 일 얘기해 줄까? | 친밀+3, 신뢰+2 | 컨디션-7 | `late` | `examIntro` |
| `dmNight` | 2. 괜찮아? 얘기하고 싶은 일이 있어? | 신뢰+4, 호감+2 | 컨디션-4 | `care` | `examIntro` |
| `dmNight` | 3. 피곤하면 오늘은 쉬자. 내일 학교에서 봐. | 신뢰+2 | 컨디션+10 | — | `examIntro` |
| `dmNight` | 4. 나 조금 피곤한데 10분은 괜찮아. 어떤 얘기부터 할래? | 신뢰+3, 친밀+1 | 컨디션-3 | `late` | `examIntro` |
| `dmNight` | 5. 지금은 길게 못 듣지만 내일 점심에 만나서 듣고 싶어. | 신뢰+3 | 컨디션+7 | `followUp` | `examIntro` |
| `examIntro` | 1. 범위별로 나눠서 매일 조금씩 공부할래. | — | 준비도+18, 컨디션-5 | `studyPlan` | `examSolo` |
| `examIntro` | 2. 서로 모르는 문제를 정리해서 같이 보자. | 친밀+1, 신뢰+1 | 준비도+15, 컨디션-4 | `studyMutual` | `examGroup` |
| `examIntro` | 3. 지금 좀 지쳐서 오늘은 쉬고 내일부터 집중하려고. | — | 준비도+7, 컨디션+16 | `respect` | `examRest` |
| `examIntro` | 4. 시간이 부족하니까 중요한 개념부터 집중할래. | — | 준비도+14, 컨디션-3 | — | `examSolo` |
| `examSolo` | 1. 틀린 유형을 다시 풀고 일찍 마무리한다. | — | 준비도+10, 컨디션-3 | — | `examOne` |
| `examSolo` | 2. 조금 더 공부하되 쉬는 시간도 정한다. | — | 준비도+14, 컨디션-9 | — | `examOne` |
| `examSolo` | 3. 오늘 할 분량을 끝냈으니 충분히 잔다. | — | 컨디션+12 | — | `examOne` |
| `examGroup` | 1. 서로 한 문제씩 설명하고 끝내자. | 신뢰+1 | 준비도+12, 컨디션-5 | — | `examOne` |
| `examGroup` | 2. 각자 부족한 단원은 따로 복습하자. | — | 준비도+14, 컨디션-7 | — | `examOne` |
| `examGroup` | 3. 오늘은 여기까지. 둘 다 컨디션 챙기자. | — | 컨디션+12 | — | `examOne` |
| `examRest` | 1. 핵심 개념과 오답만 다시 본다. | — | 준비도+12, 컨디션+4 | — | `examOne` |
| `examRest` | 2. 시험장에 일찍 도착해 천천히 준비한다. | — | 준비도+5, 컨디션+7 | — | `examOne` |
| `examReviewOne` | 1. 틀린 원인이 무엇인지 같이 살펴볼까? | 신뢰+2 | 준비도+8 | `examReview` | `afterSchool` |
| `examReviewOne` | 2. 결과랑 관계없이 수고했어. 오늘은 쉬자. | 친밀+1 | 컨디션+15 | — | `afterSchool` |
| `examReviewOne` | 3. 서로 점수를 비교하기보다 각자 다음 목표를 정하자. | 신뢰+1 | 준비도+5 | — | `afterSchool` |
| `afterSchool` | 1. 고마워. 근데 네가 어떻게 찾았어? | 친밀+1, 신뢰+1 | — | `noticeHelp` | `vending` |
| `afterSchool` | 2. 네가 챙겨줘서 정말 다행이야. 덕분에 살았다. | 호감+1, 신뢰+1 | — | `gratitude` | `vending` |
| `afterSchool` | 3. 나중에 네가 필요한 것도 있으면 말해 줘. | 신뢰+1 | — | `mutualCare` | `vending` |
| `vending` | 1. 오늘 마시고 싶은 게 어떤 쪽이야? | 신뢰+2 | — | `curiosity` | `rain` |
| `vending` | 2. 레몬에이드 같은 거 어때? | 친밀+1 | — | `drinkSuggest` | `rain` |
| `vending` | 3. 복숭아 아이스티 어때? | 호감+2, 신뢰+1, 친밀+1 | — | `rememberDrink` / 기억:learnedDrink | `rain` |
| `vending` | 4. 딸기 우유 괜찮을 것 같은데. | 친밀+1 | — | `drinkSuggest` | `rain` |
| `vending` | 5. 너 고를 때까지 나는 옆에서 기다릴게. | 친밀+2 | — | `quietTogether` | `rain` |
| `rain` | 1. 좋아. 대신 둘 다 젖지 않게 쓰자. | 호감+3, 설렘+4, 신뢰+2 | — | `rain` | `rainB` |
| `rain` | 2. 난 기다렸다가 갈게. 먼저 가. | 신뢰+2 | — | — | `rainFollow` |
| `rain` | 3. 괜찮아. 가까워서 뛰어갈 수 있어. | — | — | — | `rainFollow` |
| `rain` | 4. 우산 작아 보이는데 버스 정류장까지 같이 가면 어때? | 신뢰+2, 친밀+1 | — | `rain` | `rainB` |
| `rain` | 5. 혹시 네가 빨리 가야 하는 거면 먼저 가도 돼. 난 기다릴 수 있어. | 신뢰+2 | — | `respect` | `rainFollow` |
| `rainB` | 1. 비 싫어한다고 했는데 어떤 점이 제일 별로야? | 신뢰+2 | — | `rainDetail` | `rainFollow` |
| `rainB` | 2. 지금은 그냥 이 소리 들으면서 걸어도 좋겠다. | 친밀+2, 설렘+1 | — | `quietTogether` | `rainFollow` |
| `rainB` | 3. 다음엔 둘 다 우산 챙겼는지 확인하자. | 신뢰+1 | — | `rememberRain` | `rainFollow` |
| `rainFollow` | 1. 주말에 네가 가보고 싶은 곳 있어? | 신뢰+1 | — | `curiosity` | `trackMemory` |
| `rainFollow` | 2. 난 시간은 되는데 오래는 못 있어. 시간 먼저 정하자. | 신뢰+2 | — | `respect` | `trackMemory` |
| `rainFollow` | 3. 나도 어디든 좋지만 날씨랑 일정 보고 정하자. | 친밀+1 | — | `sharedPlan` | `trackMemory` |
| `trackMemory` | 1. 몬차 어때? 빠르게 달리는 게 재밌으니까. | 친밀+1 | — | `tryMonza` | `weekend` |
| `trackMemory` | 2. 스즈카는 어때? 코너가 재미있잖아. | 친밀+1 | — | `trySuzuka` | `weekend` |
| `trackMemory` | 3. 스파 프랑코샹으로 할까? | 호감+2, 친밀+2, 신뢰+1 | — | `rememberTrack` / 기억:learnedTrack | `weekend` |
| `trackMemory` | 4. 뉘르부르크링 어때? 긴 코스로 가보자. | 친밀+1 | — | `tryRing` | `weekend` |
| `trackMemory` | 5. 오늘 네가 달리고 싶은 곳은 어디야? | 신뢰+2 | — | `currentPreference` | `weekend` |
| `trackMemory` | 6. 난 오늘 쉬고 싶어. 다음에 같이 하자. | 신뢰+1 | — | `respect` | `weekend` |
| `weekend` | 1. 네가 먹고 싶은 걸로 하자. | 호감+3, 신뢰+2 | — | — | `weekendPhoto` |
| `weekend` | 2. 처음 가보는 데 골라보자. | 친밀+3, 설렘+2 | — | `newplace` | `weekendPhoto` |
| `weekend` | 3. 미안. 오래 있긴 좀 어려울 것 같아. | 신뢰+1 | — | — | `weekendPhoto` |
| `weekend` | 4. 서로 먹고 싶은 거 하나씩 말하고 중간 지점 찾자. | 신뢰+2, 친밀+1 | — | `mutualPlan` | `weekendPhoto` |
| `weekend` | 5. 오늘은 가볍게 가까운 데만 둘러보는 건 어때? | 신뢰+1, 친밀+1 | — | `sharedPace` | `weekendPhoto` |
| `weekendPhoto` | 1. 너한테 그날 가장 기억에 남는 순간은 뭐였어? | 신뢰+2, 설렘+1 | — | `memoryStory` | `thought` |
| `weekendPhoto` | 2. 내가 기억하는 순간은 네가 사진 못 찍는다고 웃던 때야. | 친밀+2, 호감+1 | — | `sharedMemory` | `thought` |
| `weekendPhoto` | 3. 그 사진 언제 한번 같이 다시 보자. | 친밀+1 | — | `sharedMemory` | `thought` |
| `thought` | 1. 나도 그래. 네 덕분에 요즘 좀 재밌어. | 설렘+4, 호감+2 | — | `warm` | `festivalPrep` |
| `thought` | 2. 그러게. 안 보면 좀 허전할지도? | 친밀+4, 호감+2 | — | — | `festivalPrep` |
| `thought` | 3. 타이밍이 잘 맞아서 그런가 봐. | 친밀+1 | — | — | `festivalPrep` |
| `thought` | 4. 나도 재밌어. 너한테도 지금 지내는 방식이 편해? | 신뢰+3, 호감+1 | — | `honest` | `festivalPrep` |
| `thought` | 5. 나도 네가 궁금해지는 때가 많아졌어. 천천히 알아가자. | 신뢰+2, 설렘+2 | — | `warm` | `festivalPrep` |
| `festivalPrep` | 1. 어느 부분을 도와주면 제일 편할까? | 신뢰+2 | — | `askHelp` | `festivalDay` |
| `festivalPrep` | 2. 나도 해야 할 일이 있어서 15분 정도 도와줄게. | 신뢰+2 | — | `respect` | `festivalDay` |
| `festivalPrep` | 3. 각자 잘하는 부분을 나눠서 해보자. | 친밀+2 | — | `studyMutual` | `festivalDay` |
| `festivalDay` | 1. 아까부터 바빴지. 쉬었다 갈래? | 신뢰+2 | — | `noticeTired` | `conflict` |
| `festivalDay` | 2. 다른 친구들이랑 준비하던 것도 마저 하고 와. | 신뢰+2 | — | `respect` | `conflict` |
| `festivalDay` | 3. 우리 같이 만든 안내판 사진 하나 찍어둘까? | 친밀+2, 설렘+1 | — | `festivalMemory` | `conflict` |
| `festivalDay` | 4. 지난번 문제 풀 때처럼 서로 잘하는 거 나눠서 마지막까지 해보자. | 호감+1, 신뢰+2 | — | `rememberStudy` / 기억:studyMutual | `conflict` |
| `conflict` | 1. 조금 걱정되네. 지금 얘기할 수 있어? | 신뢰+4, 호감+1 | — | `repair` | `repair` |
| `conflict` | 2. 알겠어. 오늘은 네 할 일부터 해. | 신뢰+3 | — | `space` | `space` |
| `conflict` | 3. 기다리고 있었는데. 반복되니까 조금 서운해. | 신뢰+1, 피로+1 | — | — | `hurt` |
| `conflict` | 4. 기다리고 있었어서 조금 아쉬워. 네가 괜찮을 때 이야기하자. | 신뢰+3, 피로0 | — | `repair` | `repair` |
| `conflict` | 5. 지금 자세히 말 안 해도 돼. 하지만 다음엔 미리 알려줄 수 있을까? | 신뢰+3 | — | `repair` | `repair` |
| `conflict` | 6. 오늘 못 오는 거 보니까 나랑 약속이 중요하지 않은 거네. | 피로+5, 신뢰-2 | — | `assumption` | `hurt` |
| `repair` | 1. 솔직하게 설명해줘서 고마워. 다음부터 서로 얘기하자. | 신뢰+4, 친밀+2 | — | `repair` | `semesterPrep` |
| `repair` | 2. 서운하긴 했어. 그래도 이제 알겠어. | 신뢰+3, 호감+2 | — | `honest` | `semesterPrep` |
| `repair` | 3. 됐어. 그냥 넘어가자. | 피로+1 | — | — | `semesterPrep` |
| `repair` | 4. 우리 둘 다 바쁠 수 있으니까 다음에는 먼저 일정 확인하자. | 신뢰+3, 피로-2 | — | `repair` | `semesterPrep` |
| `repair` | 5. 내가 원한 건 무조건 만나는 게 아니라 미리 알려주는 거였어. | 신뢰+3, 피로-2 | — | `honest` | `semesterPrep` |
| `space` | 1. 좋아. 급하게 잡을 필요 없으니까 천천히 정하자. | 신뢰+4, 호감+2 | — | `repair` | `semesterPrep` |
| `space` | 2. 그래. 우리 일정 먼저 확인해 보자. | 친밀+2 | — | — | `semesterPrep` |
| `space` | 3. 지금은 잘 모르겠어. 좀 더 생각할게. | — | — | — | `semesterPrep` |
| `space` | 4. 지금은 약속보다 네가 좀 나아졌다니 다행이야. | 신뢰+2 | — | `repair` | `semesterPrep` |
| `space` | 5. 다음에는 우리가 가능한 날을 함께 정해보자. | 신뢰+2, 친밀+1 | — | `mutualPlan` | `semesterPrep` |
| `hurt` | 1. 내가 너무 날카롭게 말했어. 미안해. | 신뢰+3, 피로-3 | — | `repair` | `semesterPrep` |
| `hurt` | 2. 서운했던 건 맞아. 서로 조금 더 얘기해 보자. | 신뢰+2, 피로-1 | — | `honest` | `semesterPrep` |
| `hurt` | 3. 지금은 더 이상 이야기하고 싶지 않아. | 피로+1 | — | — | `semesterPrep` |
| `hurt` | 4. 내가 네 사정을 몰랐어. 지금은 어떻게 생각하는지 듣고 싶어. | 신뢰+3, 피로-3 | — | `repair` | `semesterPrep` |
| `hurt` | 5. 지금은 마음을 차분히 정리하고 내일 다시 말하자. | 신뢰+2, 피로-1 | — | `respect` | `semesterPrep` |
| `semesterPrep` | 1. 서로 헷갈리는 문제를 하나씩 설명하고 각자 공부하자. | 신뢰+1 | 준비도+24, 컨디션-7 | — | `semesterExam` |
| `semesterPrep` | 2. 남은 범위를 정리하고 충분히 자야겠다. | — | 준비도+18, 컨디션+12 | — | `semesterExam` |
| `semesterPrep` | 3. 내가 약한 과목을 먼저 집중적으로 공부할래. | — | 준비도+28, 컨디션-15 | — | `semesterExam` |
| `semesterPrep` | 4. 오늘은 피로가 쌓여서 복습만 가볍게 한다. | — | 준비도+10, 컨디션+18 | — | `semesterExam` |
| `semesterResults` | 1. 이번에 효과 있었던 공부법을 기억해두자. | — | 준비도+6 | `studyReflect` | `timeApart` |
| `semesterResults` | 2. 성적은 다음에 더 나아지면 돼. 지금은 쉬자. | — | 컨디션+16 | — | `timeApart` |
| `semesterResults` | 3. 다음 학기 목표를 서로 한 가지씩 정해볼까? | 신뢰+1 | 준비도+5 | `schoolGoal` | `timeApart` |
| `timeApart` | 1. 요즘 네가 끝내고 싶었던 일들은 좀 괜찮아졌어? | 신뢰+2 | — | `followUp` | `quiet` |
| `timeApart` | 2. 나도 요즘 시간이 부족했어. 둘 다 무리하지 말자. | 신뢰+2 | — | `mutualCare` | `quiet` |
| `timeApart` | 3. 오늘 기분은 좀 어때? | 친밀+1, 신뢰+1 | — | `curiosity` | `quiet` |
| `quiet` | 1. 말하고 싶을 때 말해. 듣고 있을게. | 신뢰+3, 설렘+3 | — | `listen` | `carRecall` |
| `quiet` | 2. 나도 얘기하고 싶은 게 있었어. 우리 한번 이야기하자. | 신뢰+3, 설렘+3 | — | `honest` | `carRecall` |
| `quiet` | 3. 나도 요즘 생각이 많아. 일단 학기부터 끝내야지. | — | — | — | `carRecall` |
| `quiet` | 4. 어떤 얘기든 괜찮아. 내가 마음대로 판단하지 않게 노력할게. | 신뢰+3 | — | `listen` | `carRecall` |
| `quiet` | 5. 나도 아직 내 마음을 다 모르겠어. 조금 천천히 얘기해 보자. | 신뢰+2, 설렘+1 | — | `honest` | `carRecall` |
| `carRecall` | 1. 720S 같은 슈퍼카 사진은 어때? | 친밀+1 | — | `carSuggest` | `lastDM` |
| `carRecall` | 2. 닛산 GT-R 사진으로 해보는 건 어때? | 친밀+1 | — | `carSuggest` | `lastDM` |
| `carRecall` | 3. 포르쉐 911 GT3 사진 어때? | 호감+3, 신뢰+1 | — | `rememberCar` / 기억:learnedCar | `lastDM` |
| `carRecall` | 4. 너 지금 가장 마음에 드는 사진부터 골라봐. | 신뢰+2 | — | `currentPreference` | `lastDM` |
| `carRecall` | 5. 지난번 말한 차가 생각이 안 나. 다시 알려줄래? | 신뢰+1 | — | `honestMemory` | `lastDM` |
| `lastDM` | 1. 응. 마지막 날 편하게 얘기하자. | 신뢰+2 | — | `listen` | `final` |
| `lastDM` | 2. 나도 하고 싶은 이야기가 있어. 우리 서로 이야기하자. | 설렘+2, 신뢰+1 | — | `honest` | `final` |
| `lastDM` | 3. 지난번 노래, 처음 잔잔하게 시작하는 부분이 좋다고 했었나? | 친밀+1 | — | `musicRecallAttempt` / 기억:learnedMusic | `final` |
| `lastDM` | 4. 지난번 노래 마지막에 소리 커지는 부분 있잖아. 오늘 다시 들었어. | 호감+2, 신뢰+1 | — | `rememberMusic` / 기억:learnedMusic | `final` |
| `lastDM` | 5. 마지막 날이라고 뭐든 결정할 필요는 없어. 천천히 이야기하자. | 신뢰+2 | — | `respect` | `final` |
| `final` | 1. 좋아해. 친구로서와는 조금 다른 마음이야. | 설렘+5, 신뢰+1 | — | `midConfess` | `midWait` / midDating |
| `final` | 2. 네가 어떤 마음인지 먼저 듣고 싶어. | 신뢰+3, 설렘+2 | — | `midListen` | `midWait` / midDating |
| `final` | 3. 나는 지금 좋은 친구로 지내는 게 좋아. | 친밀+2 | — | `midFriend` | `midFriends` |
| `final` | 4. 잠깐만... 아직 뭐라고 해야 할지 모르겠어. | — | — | `midWait` | `midWait` |
| `final` | 5. 나는 너를 더 알아가고 싶어. 넌 어떤 관계가 좋을 것 같아? | 신뢰+3, 설렘+3 | — | `midOpen` | `midWait` / midDating |
| `final` | 6. 지금은 서로 감정을 정리할 시간이 필요할 것 같아. | 신뢰+2 | — | `midWait` | `midWait` |
| `final` | 7. 지금은 조금 거리를 두고 싶어. | — | — | `midDistance` | `midDistance` |
| `midDating` | 1. 좋아. 서로를 존중하면서 만나 보자. | 신뢰+2, 설렘+3 | — | `startedDating` / 관계변경:dating | `breakDM` |
| `midDating` | 2. 그 말 듣고 기쁘지만, 조금 더 생각한 뒤 만나고 싶어. | 신뢰+1 | — | 관계변경:undecided | `breakDM` |
| `midDating` | 3. 마음은 고맙지만 친구로 지내고 싶어. | 신뢰+1 | — | 관계변경:friends | `breakDM` |
| `breakDM` | 1. 나는 공부도 하고 쉬려고. 너도 좋은 방학 보내! | — | 준비도+7, 컨디션+10 | — | `vacation` |
| `breakDM` | 2. 시간 맞으면 같이 할 일 하나 정해볼래? | 친밀+2 | — | — | `vacation` |
| `breakDM` | 3. 방학엔 우리도 데이트할 시간 있으면 좋겠다. | 호감+2, 설렘+2 | — | 관계:dating | `vacation` |
| `breakDM` | 4. 당분간은 각자 해야 할 일을 하는 게 좋겠어. | — | 컨디션+8 | — | `vacation` |
| `vacation` | 1. 공부할 시간과 쉬는 시간을 나눠 균형 있게 보낸다. | — | 준비도+16, 컨디션+15 | `studyPlan` | `newTerm` |
| `vacation` | 2. 취약 과목을 집중적으로 복습한다. | — | 준비도+24, 컨디션-7 | — | `newTerm` |
| `vacation` | 3. 이번 주는 충분히 쉬면서 컨디션을 회복한다. | — | 준비도+5, 컨디션+26 | — | `newTerm` |
| `vacation` | 4. 온라인으로 친구와 공부 시간을 맞추되 나머지는 자유롭게 보낸다. | 친밀+1 | 준비도+14, 컨디션+10 | — | `newTerm` |
| `newTerm` | 1. 이번에는 시험 공부를 조금 일찍 시작하려고. | — | 준비도+10 | `schoolGoal` | `sportsNotice` |
| `newTerm` | 2. 마지막 학기니까 새로운 경험도 많이 해보고 싶어. | 친밀+1 | — | — | `sportsNotice` |
| `newTerm` | 3. 크게 계획 안 세우고 하루씩 잘 보내려고. | — | 컨디션+8 | — | `sportsNotice` |
| `sportsNotice` | 1. 이어달리기에 참가해서 기록을 내보고 싶어. | — | 행사 준비도+15 | `relay` | `relayPractice` |
| `sportsNotice` | 2. 단체 구기 종목에서 팀워크를 맞춰보고 싶어. | — | 행사 준비도+12 | `teamSport` | `teamPractice` |
| `sportsNotice` | 3. 응원과 진행을 맡아서 반 전체를 돕고 싶어. | — | 행사 준비도+11 | `support` | `supportPractice` |
| `sportsNotice` | 4. 부담 없이 내가 할 수 있는 작은 역할부터 해볼래. | — | 행사 준비도+8, 컨디션+7 | `support` | `supportPractice` |
| `relayPractice` | 1. 여러 번 반복해서 바통 타이밍을 맞춘다. | — | 행사 준비도+24, 컨디션-11 | — | `sportsEve` |
| `relayPractice` | 2. 서로의 페이스를 확인하며 무리하지 않고 연습한다. | 신뢰+1 | 행사 준비도+19, 컨디션+5 | — | `sportsEve` |
| `relayPractice` | 3. 잘 안 되는 부분만 짧게 연습하고 푼다. | — | 행사 준비도+15, 컨디션+10 | — | `sportsEve` |
| `teamPractice` | 1. 각자 잘하는 역할을 물어보고 배치한다. | 신뢰+1 | 행사 준비도+24, 컨디션-6 | — | `sportsEve` |
| `teamPractice` | 2. 게임 흐름을 맞추는 연습 위주로 한다. | — | 행사 준비도+21, 컨디션-5 | — | `sportsEve` |
| `teamPractice` | 3. 짧게 연습하고 휴식을 충분히 취한다. | — | 행사 준비도+14, 컨디션+15 | — | `sportsEve` |
| `supportPractice` | 1. 응원과 준비물 담당을 나눠 모두가 참여할 수 있게 한다. | 신뢰+1 | 행사 준비도+23, 컨디션-5 | — | `sportsEve` |
| `supportPractice` | 2. 시간표를 정리하고 문제가 생겼을 때 대응할 계획을 세운다. | — | 행사 준비도+20, 컨디션-4 | — | `sportsEve` |
| `supportPractice` | 3. 너무 무리하지 않도록 각자 맡은 양을 줄인다. | — | 행사 준비도+15, 컨디션+13 | — | `sportsEve` |
| `sportsEve` | 1. 준비물을 점검하고 컨디션부터 챙긴다. | — | 행사 준비도+7, 컨디션+20 | — | `sportsDay` |
| `sportsEve` | 2. 팀원들이 준비됐는지 확인하고 필요한 것을 정리한다. | — | 행사 준비도+13, 컨디션+9 | `teamCare` | `sportsDay` |
| `sportsEve` | 3. 부족하다고 느낀 부분을 조금 더 연습한다. | — | 행사 준비도+17, 컨디션-8 | — | `sportsDay` |
| `sportsDay` | 1. 아직 경기가 남은 친구들을 응원한다. | 친밀+1 | 컨디션-4 | `teamCare` | `sportsAfter` |
| `sportsDay` | 2. 열심히 참여했으니 그늘에서 물 마시고 쉰다. | — | 컨디션+18 | — | `sportsAfter` |
| `sportsDay` | 3. 오늘 도와준 팀원들에게 수고했다는 말을 전한다. | 신뢰+1 | — | `teamCare` | `sportsAfter` |
| `sportsAfter` | 1. 누가 어떻게 도와줬는지 생각나더라. 너는 어떤 게 기억나? | 신뢰+2 | — | `sportsMemory` | `projectStart` |
| `sportsAfter` | 2. 오늘은 둘 다 쉬자. 운동은 회복도 중요해. | — | 컨디션+15 | — | `projectStart` |
| `sportsAfter` | 3. 다음 행사도 서로 하고 싶은 역할을 골라보자. | 친밀+1 | — | — | `projectStart` |
| `projectStart` | 1. 각자 해보고 싶은 역할부터 말하고 나누자. | 신뢰+2 | 준비도+14 | `projectTeam` | `projectConflict` |
| `projectStart` | 2. 나는 발표가 부담돼서 조사 쪽을 맡고 싶어. | 신뢰+1 | 준비도+13 | — | `projectConflict` |
| `projectStart` | 3. 발표를 맡아서 새로운 경험을 해보고 싶어. | — | 준비도+12, 컨디션-4 | `projectSpeaker` | `projectConflict` |
| `projectStart` | 4. 내가 맡을 분량을 명확히 정해서 일정대로 진행하자. | — | 준비도+11, 컨디션+3 | — | `projectConflict` |
| `projectConflict` | 1. 각자 왜 중요하다고 생각하는지 먼저 말해보자. | 신뢰+2 | 준비도+7 | `projectTeam` | `projectSubmit` |
| `projectConflict` | 2. 중요한 내용을 본문에 두고 세부 설명은 따로 정리하자. | — | 준비도+9 | — | `projectSubmit` |
| `projectConflict` | 3. 일단 둘 다 초안을 써보고 팀원들 의견도 듣자. | — | 준비도+9, 컨디션-5 | — | `projectSubmit` |
| `projectConflict` | 4. 지금은 피곤하니까 내일 다시 확인하고 정하자. | — | 컨디션+10 | — | `projectSubmit` |
| `projectSubmit` | 1. 다들 노력해서 잘 마무리한 것 같아. | 신뢰+1 | 컨디션+10 | — | `secondPrep` |
| `projectSubmit` | 2. 다음 발표 때 보완할 점도 정리해두자. | — | 준비도+10 | `projectReflect` | `secondPrep` |
| `projectSubmit` | 3. 오늘은 기분 좋게 마무리하고 쉬자. | — | 컨디션+15 | — | `secondPrep` |
| `secondPrep` | 1. 오답과 부족한 과목을 집중적으로 정리한다. | — | 준비도+26, 컨디션-9 | — | `secondExam` |
| `secondPrep` | 2. 공부 계획을 균형 있게 세우고 수면도 충분히 확보한다. | — | 준비도+21, 컨디션+15 | — | `secondExam` |
| `secondPrep` | 3. 친구들과 문제를 비교하고 각자 부족한 부분을 복습한다. | 신뢰+1 | 준비도+23, 컨디션-3 | `studyMutual` | `secondExam` |
| `secondPrep` | 4. 컨디션이 좋지 않아 핵심만 짧게 정리한다. | — | 준비도+13, 컨디션+20 | — | `secondExam` |
| `secondResults` | 1. 이번 준비에서 뭐가 가장 효과 있었는지 궁금해. | 신뢰+2 | 준비도+7 | `examReview` | `schoolTrip` |
| `secondResults` | 2. 나도 다음 시험 목표를 다시 정해봐야겠다. | — | 준비도+9 | `schoolGoal` | `schoolTrip` |
| `secondResults` | 3. 서로의 결과는 비교하지 말고 오늘은 푹 쉬자. | — | 컨디션+18 | — | `schoolTrip` |
| `schoolTrip` | 1. 각자 보고 싶은 곳 하나씩 정해서 둘 다 가보자. | 신뢰+2, 친밀+1 | — | `mutualPlan` | `fieldPhoto` |
| `schoolTrip` | 2. 시간이 짧으니까 각자 둘러보고 나중에 만나자. | 신뢰+1 | — | — | `fieldPhoto` |
| `schoolTrip` | 3. 오늘은 네가 보고 싶다는 풍경이 궁금해서 같이 가볼래. | 호감+1, 친밀+1 | — | — | `fieldPhoto` |
| `schoolTrip` | 4. 나는 전시를 보고 싶어. 다음에 사진도 같이 찍자. | 신뢰+1 | — | — | `fieldPhoto` |
| `fieldPhoto` | 1. 사진 중에서 가장 마음에 드는 건 뭐야? | 신뢰+1 | — | `photoMemory` | `careerSurvey` |
| `fieldPhoto` | 2. 나도 오늘 재밌었던 거 하나 보여줄게. | 친밀+2 | — | `mutualShare` | `careerSurvey` |
| `fieldPhoto` | 3. 오늘 즐거웠어. 이제 모이는 시간에 맞춰 가자. | — | 컨디션+5 | — | `careerSurvey` |
| `careerSurvey` | 1. 기술·공학 분야를 더 알아보고 싶다. | — | 진로: 기술·공학, 준비도+6 | `careerChosen` | `careerDM` |
| `careerSurvey` | 2. 예술·콘텐츠 분야에 관심이 있다. | — | 진로: 예술·콘텐츠, 준비도+6 | `careerChosen` | `careerDM` |
| `careerSurvey` | 3. 사람을 돕거나 사회를 이해하는 분야를 생각하고 있다. | — | 진로: 사회·인문, 준비도+6 | `careerChosen` | `careerDM` |
| `careerSurvey` | 4. 아직 정하지 못했다. 여러 분야를 탐색하고 싶다. | — | 진로: 탐색 중, 컨디션+5 | — | `careerDM` |
| `careerDM` | 1. 자동차에서 어떤 일을 가장 해보고 싶은지도 궁금해. | 신뢰+2 | — | `careerInterest` | `weekendPlan` |
| `careerDM` | 2. 꼭 지금 정할 필요는 없으니 천천히 알아보자. | 신뢰+1 | — | — | `weekendPlan` |
| `careerDM` | 3. 서로 관심 있는 분야를 찾아보고 다음에 이야기하자. | 친밀+1 | 준비도+6 | `careerInterest` | `weekendPlan` |
| `careerDM` | 4. 내가 좋아하는 분야는 있지만 네가 원하는 길도 따로 있을 수 있지. | 신뢰+2 | — | — | `weekendPlan` |
| `weekendPlan` | 1. 연인으로서 작은 데이트를 하고 싶어. 시간 맞춰볼까? | 호감+2, 설렘+1 | — | `weekendDate` / 관계:dating | `datingWeekend` |
| `weekendPlan` | 2. 친구끼리 게임 한 판 하자. 예전처럼! | 친밀+2 | — | `friendActivity` / 관계:friends | `friendWeekend` |
| `weekendPlan` | 3. 산책하면서 조금 더 이야기하고 싶어. | 신뢰+1 | — | `sharedPace` / 관계:undecided | `openWeekend` |
| `weekendPlan` | 4. 이번 주말에는 공부나 쉬는 시간을 갖고 싶어. | — | 준비도+8, 컨디션+14 | — | `ownWeekend` |
| `weekendPlan` | 5. 당분간은 서로 편한 시간을 갖는 게 좋겠어. | — | 컨디션+14 | 관계:distance | `ownWeekend` |
| `datingWeekend` | 1. 알려줘서 고마워. 바쁜 날은 각자 하고 시간 맞을 때 보자. | 신뢰+3 | 컨디션+7 | `futureRespect` | `winterWalk` |
| `datingWeekend` | 2. 나도 공부해야 할 게 많아. 우리 각자 목표를 정하고 응원하자. | 신뢰+2 | 준비도+7 | — | `winterWalk` |
| `datingWeekend` | 3. 오늘은 같이 있는 이 시간부터 즐기자. | 호감+1, 친밀+2 | — | — | `winterWalk` |
| `datingWeekend` | 4. 서로 보고 싶어도 일정이 안 맞을 수 있으니 편한 연락 방법을 정해보자. | 신뢰+2 | — | `futureRespect` | `winterWalk` |
| `friendWeekend` | 1. 좋아하는 코스를 고르고 가볍게 달리자. | 친밀+2 | — | — | `winterWalk` |
| `friendWeekend` | 2. 서로 바쁘니까 짧게 한 판 하고 각자 쉬자. | 신뢰+1 | 컨디션+10 | — | `winterWalk` |
| `friendWeekend` | 3. 이번엔 서로 다른 차로 타보고 느낌을 비교하자. | 친밀+2 | — | `friendActivity` | `winterWalk` |
| `openWeekend` | 1. 요즘 네가 무슨 생각을 하는지 더 알아보고 싶어. | 신뢰+2, 설렘+1 | — | — | `winterWalk` |
| `openWeekend` | 2. 오늘은 편하게 걷고 나중에 마음을 생각해보자. | 친밀+2 | — | — | `winterWalk` |
| `openWeekend` | 3. 나도 아직 잘 모르겠어. 그래도 오늘 즐거웠어. | 신뢰+1 | — | — | `winterWalk` |
| `ownWeekend` | 1. 다음 주를 위한 공부 계획을 정리한다. | — | 준비도+10, 컨디션+4 | — | `winterWalk` |
| `ownWeekend` | 2. 좋아하는 취미를 하며 컨디션을 회복한다. | — | 컨디션+17 | — | `winterWalk` |
| `winterWalk` | 1. 연인으로 지내면서도 각자 목표와 시간을 존중하자. | 신뢰+3, 설렘+2 | — | `relationshipRenew` / 관계:dating / 관계변경:dating | `lateDating` |
| `winterWalk` | 2. 나는 지금도 좋은 친구로 남고 싶어. | 신뢰+1 | — | `relationshipFriend` / 관계변경:friends | `lateFriends` |
| `winterWalk` | 3. 서로 더 알아가면서 연애를 고민하고 싶어. | 신뢰+2, 설렘+2 | — | `relationshipTalk` | `lateTalk` |
| `winterWalk` | 4. 요즘 생각이 많아서 조금 천천히 지내고 싶어. | 신뢰+1 | — | 관계변경:undecided | `lateWait` |
| `winterWalk` | 5. 지금은 거리를 두는 게 서로에게 나을 것 같아. | — | — | 관계변경:distance | `lateDistance` |
| `lateTalk` | 1. 나도 좋아해. 서로 합의한 관계로 만나 보자. | 신뢰+2, 설렘+3 | — | `startedDating` / 관계변경:dating | `winterPrep` |
| `lateTalk` | 2. 좋은 친구로 남는 게 지금은 더 편해. | 신뢰+1 | — | 관계변경:friends | `winterPrep` |
| `lateTalk` | 3. 지금은 결정을 내리지 않고 천천히 알아가자. | 신뢰+2 | — | 관계변경:undecided | `winterPrep` |
| `winterPrep` | 1. 남은 약점을 집중적으로 복습한다. | — | 준비도+28, 컨디션-10 | — | `lastStudy` |
| `winterPrep` | 2. 계획을 나눠 공부하면서 수면과 휴식도 챙긴다. | — | 준비도+23, 컨디션+15 | — | `lastStudy` |
| `winterPrep` | 3. 친구와 설명을 교환하고 이후 각자 복습한다. | 신뢰+1 | 준비도+25, 컨디션-4 | `studyMutual` | `lastStudy` |
| `winterPrep` | 4. 지금 컨디션이 부족해서 휴식을 우선한 뒤 핵심을 본다. | — | 준비도+15, 컨디션+23 | — | `lastStudy` |
| `lastStudy` | 1. 마지막 오답만 보고 일찍 잔다. | — | 준비도+13, 컨디션+12 | — | `lastExam` |
| `lastStudy` | 2. 시험 시간 배분과 필요한 준비물을 확인한다. | — | 준비도+8, 컨디션+17 | — | `lastExam` |
| `lastStudy` | 3. 아직 부족한 단원 하나만 집중해서 공부한다. | — | 준비도+19, 컨디션-7 | — | `lastExam` |
| `lastGrades` | 1. 이번 한 해 내가 배운 것들을 생각해보자. | — | — | `schoolReflect` | `gradPrep` |
| `lastGrades` | 2. 성적이 아쉽더라도 앞으로의 목표를 다시 세우자. | — | — | `schoolReflect` | `gradPrep` |
| `lastGrades` | 3. 오늘은 그동안 노력한 우리를 축하하자. | 친밀+1 | 컨디션+20 | — | `gradPrep` |
| `gradPrep` | 1. 함께했던 사소한 순간들이 오래 기억날 것 같아. | 친밀+2 | — | `albumMemory` | `futurePaths` |
| `gradPrep` | 2. 앞으로도 각자가 좋아하는 것을 찾아가면 좋겠어. | 신뢰+2 | — | `futureRespect` | `futurePaths` |
| `gradPrep` | 3. 졸업해도 서로 편하게 인사할 수 있으면 좋겠어. | 신뢰+1 | — | `futureRespect` | `futurePaths` |
| `futurePaths` | 1. 서로 목표를 존중하면서 시간이 맞을 때 연락하자. | 신뢰+3 | — | `futureRespect` | `graduationDM` |
| `futurePaths` | 2. 연인으로 지내도 서로의 미래를 응원하는 건 변하지 않아. | 신뢰+3, 설렘+2 | — | `futureTogether` / 관계:dating | `graduationDM` |
| `futurePaths` | 3. 친구로서 앞으로도 하고 싶은 이야기가 있으면 나누자. | 친밀+2 | — | `futureRespect` / 관계:friends | `graduationDM` |
| `futurePaths` | 4. 지금은 너무 먼 미래를 정하지 말고 졸업까지 잘 보내자. | 신뢰+1 | — | — | `graduationDM` |
| `graduationDM` | 1. 좋아. 각자 일정 끝나고 괜찮을 때 사진 찍자. | 신뢰+2 | — | `albumMemory` | `graduation` |
| `graduationDM` | 2. 그동안 너랑 얘기했던 일들 생각났다. 고마웠어. | 호감+1, 친밀+1 | — | `sharedGratitude` | `graduation` |
| `graduationDM` | 3. 졸업식은 가족과 친구들도 많이 만나니까 무리하지 말자. | 신뢰+2 | — | `futureRespect` | `graduation` |
| `graduationDM` | 4. 오늘은 일찍 자고 내일 학교에서 봐. | — | 컨디션+13 | — | `graduation` |
| `graduation` | 1. 다음에도 서로의 하루가 궁금할 때 편하게 연락하자. | 신뢰+2 | — | `gradKeep` | `gradEnd` |
| `graduation` | 2. 졸업해도 연인으로 서로의 꿈을 응원하고 싶어. | 신뢰+2, 설렘+2 | — | `gradTogether` / 관계:dating | `gradEnd` |
| `graduation` | 3. 앞으로도 소중한 친구로 지내고 싶어. | — | — | `gradFriend` / 관계변경:friends | `gradEnd` |
| `graduation` | 4. 아직 어떤 관계일지 잘 모르겠지만, 서두르지 말자. | — | — | `gradWait` / 관계변경:undecided | `gradEnd` |
| `graduation` | 5. 고마웠어. 지금은 각자의 길을 걸어가고 싶어. | — | — | `gradDistance` / 관계변경:distance | `gradEnd` |
| `graduation` | 6. 한 해 동안 서로 알아간 기억을 간직하고 앞으로도 연락하자. | 신뢰+2, 친밀+2 | — | `gradMemory` | `gradEnd` |

## 창작 방향

대사는 독자적으로 작성되었습니다. 관계를 유지하는 데 있어 상대를 진심으로 이해하는 태도와 자기 자신의 시간, 학업, 목표를 존중하는 태도를 함께 표현합니다.
