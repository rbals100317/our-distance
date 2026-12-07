/* V0.6: the relationship is a part of a complete final school year, not its finish line. */
(()=>{
  const S=window.VN_STORY;if(!S)return;
  const y=(t,m="normal")=>["y",t,m],p=t=>["p",t],n=t=>["n",t];
  const C=(text,next,replies,other={})=>({text,next,replies,delta:{},...other});
  const E=(id,chapter,day,loc,theme,lines,choices,next,extra={})=>S[id]={chapter,day,loc,theme,lines,choices:choices||null,next,...extra};
  const redirect=(id,next)=>{if(S[id].choices)for(const c of S[id].choices)c.next=next;else S[id].next=next};
  const school=(id,index,change)=>{const c=S[id].choices?.[index];if(c)c.school={...(c.school||{}),...change}};
  // Earlier choices now affect school life as well as the story.
  school("prologue",0,{prep:3,energy:-3});school("prologue",1,{energy:9});school("prologue",3,{prep:8,energy:-3});
  school("race",0,{energy:-5});school("race",2,{energy:4});school("library",0,{prep:9,energy:-4});school("library",1,{prep:8,energy:-3});school("library",2,{energy:9});
  school("studyBreak",0,{prep:10});school("studyBreak",1,{prep:10});school("studyBreak",2,{prep:6});
  school("dmNight",0,{energy:-7});school("dmNight",1,{energy:-4});school("dmNight",2,{energy:10});school("dmNight",3,{energy:-3});school("dmNight",4,{energy:7});

  // Semester one: exams happen while the original friendship is developing.
  redirect("dmNight","examIntro");
  E("examIntro",2,28,"교실, 중간고사 안내","classroom",[
    n("칠판에 중간고사 범위가 적혔다. 교실 안에서 동시에 한숨이 터졌다."),y("아 잠깐... 이게 전부 범위라고?"),p("그런 것 같은데."),y("진짜 큰일 났다ㅋㅋ. 나 오늘부터 한다."),n("윤서가 시간표를 접어 가방에 넣었다."),y("넌 어떻게 준비할 거야?"),n("좋은 성적도 중요하지만, 무작정 늦게까지 공부하는 건 힘들다. 어떤 계획을 세울까?")
  ],[
    C("범위별로 나눠서 매일 조금씩 공부할래.","examSolo",[y("오 계획적이다. 나도 시간을 나눠봐야지.")],{school:{prep:18,energy:-5},flag:"studyPlan"}),
    C("서로 모르는 문제를 정리해서 같이 보자.","examGroup",[y("좋다! 각자 풀고 헷갈린 것만 물어보자.")],{delta:{comfort:1,trust:1},school:{prep:15,energy:-4},flag:"studyMutual"}),
    C("지금 좀 지쳐서 오늘은 쉬고 내일부터 집중하려고.","examRest",[y("그것도 괜찮지. 컨디션 중요해.")],{school:{prep:7,energy:16},flag:"respect"}),
    C("시간이 부족하니까 중요한 개념부터 집중할래.","examSolo",[y("좋아. 우선순위 정하고 해보자.")],{school:{prep:14,energy:-3}})
  ]);
  E("examSolo",2,29,"방과 후, 교실","classroom",[
    n("책상에 앉아 시험 범위를 세 구간으로 나눴다."),n("몇 문제는 풀 수 있었지만 잘 모르는 개념도 있었다."),y("어? 아직 공부해?"),p("응, 틀린 것만 정리하는 중."),y("오. 나도 틀린 문제 표시해둬야겠다.")],[
    C("틀린 유형을 다시 풀고 일찍 마무리한다.","examOne",[n("틀린 문제를 확인한 뒤 가방을 챙겼다.")],{school:{prep:10,energy:-3}}),
    C("조금 더 공부하되 쉬는 시간도 정한다.","examOne",[n("쉬는 시간을 사이에 두고 한 단원 더 정리했다.")],{school:{prep:14,energy:-9}}),
    C("오늘 할 분량을 끝냈으니 충분히 잔다.","examOne",[n("계획을 지킨 것만으로도 마음이 조금 편해졌다.")],{school:{energy:12}})
  ]);
  E("examGroup",2,29,"조용한 교실, 스터디","classroom",[
    n("둘은 각자 문제를 풀고, 정답 대신 풀이 과정을 비교했다."),y("이 부분 설명해줄래? 나는 자꾸 다른 답이 나오는데."),p("식부터 같이 볼까?"),n("윤서도 네가 놓친 조건을 알려주었다."),y("오. 같이 하니까 빨리 정리되네.")],[
    C("서로 한 문제씩 설명하고 끝내자.","examOne",[y("좋아. 확실히 이해한 건지 확인하자.")],{school:{prep:12,energy:-5},delta:{trust:1}}),
    C("각자 부족한 단원은 따로 복습하자.","examOne",[y("응! 나는 이 단원부터 볼게.")],{school:{prep:14,energy:-7}}),
    C("오늘은 여기까지. 둘 다 컨디션 챙기자.","examOne",[y("오케이. 내일 잘 보자!")],{school:{energy:12}})
  ]);
  E("examRest",2,29,"밤, 방 안","bedroom",[
    n("폰을 내려놓고 일찍 쉬기로 했다. 다음 날 아침에는 머리가 한결 맑았다."),n("시험 전에 약간의 시간이 남았다.")],[
    C("핵심 개념과 오답만 다시 본다.","examOne",[n("짧지만 집중해서 준비했다.")],{school:{prep:12,energy:4}}),
    C("시험장에 일찍 도착해 천천히 준비한다.","examOne",[n("급하게 문제를 외우는 대신 호흡을 가다듬었다.")],{school:{prep:5,energy:7}})
  ]);
  E("examOne",2,30,"중간고사 시험장","classroom",[
    n("시험지가 배부됐다. 교실에는 종이 넘기는 소리밖에 들리지 않았다."),n("쉬운 문제부터 풀고, 어렵던 문제는 표시해두었다."),n("시험 종료 종이 울렸다."),n("며칠 전부터 쌓아 온 준비와 컨디션이 이번 결과를 만들었다.")],null,"examReviewOne",{exam:"1학기 중간고사"});
  E("examReviewOne",2,32,"교실, 중간고사 결과","classroom",[
    n("성적표를 받았다. 이번 시험 점수는 {EXAM_SCORE}점, 게임 내 내신 등급은 {EXAM_GRADE}등급이다."),y("아... 결과 나왔다."),p("어때?"),y("기대했던 문제는 맞았는데 실수한 것도 있더라."),n("윤서가 성적표를 잠시 내려놓았다."),y("다음 시험에는 실수한 부분부터 제대로 봐야지.")],[
    C("틀린 원인이 무엇인지 같이 살펴볼까?","afterSchool",[y("좋아. 점수보다 왜 틀렸는지가 중요하니까.")],{school:{prep:8},delta:{trust:2},flag:"examReview"}),
    C("결과랑 관계없이 수고했어. 오늘은 쉬자.","afterSchool",[y("고마워. 너도 진짜 수고했어.")],{school:{energy:15},delta:{comfort:1}}),
    C("서로 점수를 비교하기보다 각자 다음 목표를 정하자.","afterSchool",[y("그거 좋다. 나는 계산 실수 줄이기!")],{school:{prep:5},delta:{trust:1}})
  ]);
  for(const id of ["repair","space","hurt"])redirect(id,"semesterPrep");
  E("semesterPrep",4,72,"1학기 기말고사 준비","classroom",[
    n("첫 학기를 마무리할 시험이 다가왔다."),y("중간고사 때 실수했던 거 이번엔 꼭 고쳐야지."),p("이번에는 뭐부터 할 거야?"),y("개념부터 다시 보는 중! 근데 시간 부족해."),n("너 역시 공부할 분량이 남아 있다. 서로 돕되 자신의 목표도 지켜야 한다.")],[
    C("서로 헷갈리는 문제를 하나씩 설명하고 각자 공부하자.","semesterExam",[y("좋아. 필요한 부분만 집중해서 보자.")],{school:{prep:24,energy:-7},delta:{trust:1}}),
    C("남은 범위를 정리하고 충분히 자야겠다.","semesterExam",[y("오케이. 내일 컨디션 좋게 보자.")],{school:{prep:18,energy:12}}),
    C("내가 약한 과목을 먼저 집중적으로 공부할래.","semesterExam",[n("약점을 확인하고 필요한 문제를 반복했다.")],{school:{prep:28,energy:-15}}),
    C("오늘은 피로가 쌓여서 복습만 가볍게 한다.","semesterExam",[n("작은 복습을 끝내고 충분히 쉬었다.")],{school:{prep:10,energy:18}})
  ]);
  E("semesterExam",4,74,"기말고사 시험장","classroom",[
    n("시험이 시작됐다. 시간을 보면서 한 문제씩 풀어 갔다."),n("어려운 문제 앞에서 멈췄지만, 남은 시간이 있다는 것을 확인하고 다시 차분하게 풀었다."),n("교실을 나서자 한 학기가 이제 정말 끝나가는 게 느껴졌다.")],null,"semesterResults",{exam:"1학기 기말고사"});
  E("semesterResults",4,75,"1학기 내신 확인","classroom",[
    n("기말고사 결과: {EXAM_SCORE}점 · {EXAM_GRADE}등급."),n("현재까지 시험 평균은 {AVG}점, 게임 내 평균 등급은 {OVERALL}이다."),y("와 이제 끝났다..."),p("한 학기 고생했어."),y("너도! 다음 학기에는 조금 더 잘하고 싶어.")],[
    C("이번에 효과 있었던 공부법을 기억해두자.","timeApart",[y("응. 다음에도 그 방법 써보자.")],{school:{prep:6},flag:"studyReflect"}),
    C("성적은 다음에 더 나아지면 돼. 지금은 쉬자.","timeApart",[y("맞아. 오늘은 진짜 쉬어야겠다.")],{school:{energy:16}}),
    C("다음 학기 목표를 서로 한 가지씩 정해볼까?","timeApart",[y("좋다! 난 실수 줄이는 걸로.")],{delta:{trust:1},school:{prep:5},flag:"schoolGoal"})
  ]);

  // DAY 100 is a midpoint. Even a successful confession leads to more play.
  S.lastDM.loc="여름방학 전, 마지막 수업 주간의 메시지";
  S.lastDM.lines=[
    n("1학기가 거의 끝나 갈 무렵이었다."),y("헐 이번 주 수업 끝나네"),p("진짜 빠르다."),y("처음엔 엄청 길 줄 알았는데ㅋㅋ"),y("아 마지막 날에 시간 있어?"),p("응, 조금."),y("그러면 잠깐 만나자"),y("할 얘기 하나 있어서"),p("알겠어."),y("방학이라서 안 보게 되는 건 좀 아쉽잖아"),n("그 말에 어떤 뜻이 있는지 굳이 먼저 단정하고 싶지는 않았다.")
  ];
  S.final.loc="1학기 마지막 수업일, 옥상";
  S.final.lines=[
    n("1학기의 마지막 수업이 끝났다. 옥상 난간 너머로 여름빛이 반짝였다."),y("왔네."),p("응. 무슨 일이야?"),y("그냥... 방학 전에 얘기하고 싶었어."),n("윤서는 잠시 바람에 흔들리는 머리카락을 정리했다."),y("처음엔 같이 게임할 사람 생겼다고 생각했거든."),y("근데 가끔 웃긴 거 보거나 예쁜 거 보면 네한테도 말해주고 싶어져."),p("..."),y("그게 어떤 마음인지 나도 생각해봤어."),y("그리고 네 생각도 듣고 싶어."),n("아직 한 학기가 남아 있다. 오늘 내리는 대답이 이후의 일상을 전부 정해버릴 필요는 없다.")
  ];
  S.final.choices=[
    C("좋아해. 친구로서와는 조금 다른 마음이야.","midWait",[y("...응. 솔직하게 말해줘서 고마워.","shy"),n("윤서는 잠시 생각을 정리했다.")],{delta:{spark:5,trust:1},flag:"midConfess",nextWhen:{scores:{trust:22,affection:10,spark:8},target:"midDating"}}),
    C("네가 어떤 마음인지 먼저 듣고 싶어.","midWait",[y("응. 천천히 얘기할게.","shy")],{delta:{trust:3,spark:2},flag:"midListen",nextWhen:{scores:{trust:25,affection:12,spark:10},target:"midDating"}}),
    C("나는 지금 좋은 친구로 지내는 게 좋아.","midFriends",[y("알겠어. 솔직하게 말해줘서 고마워.")],{delta:{comfort:2},flag:"midFriend"}),
    C("잠깐만... 아직 뭐라고 해야 할지 모르겠어.","midWait",[y("괜찮아. 천천히 생각해도 돼.")],{flag:"midWait"}),
    C("나는 너를 더 알아가고 싶어. 넌 어떤 관계가 좋을 것 같아?","midWait",[y("고마워. 나도 내 마음을 제대로 말해볼게.")],{delta:{trust:3,spark:3},flag:"midOpen",nextWhen:{scores:{trust:24,affection:11,spark:9},target:"midDating"}}),
    C("지금은 서로 감정을 정리할 시간이 필요할 것 같아.","midWait",[y("응. 무리해서 결정하지 말자.")],{delta:{trust:2},flag:"midWait"}),
    C("지금은 조금 거리를 두고 싶어.","midDistance",[y("알겠어. 너한테 필요한 시간도 존중할게.")],{flag:"midDistance"})
  ];
  E("midDating",5,100,"옥상, 두 사람의 대화","rooftop",[
    n("윤서는 잠시 하늘을 보다가 다시 네 쪽을 향했다."),y("나도 너랑 있으면 좋아."),y("그렇다고 하루 종일 같이 있거나 모든 걸 똑같이 해야 한다고 생각하는 건 아니고."),p("응."),y("서로 바쁜 날도 이해하고, 하고 싶은 말도 할 수 있었으면 좋겠어."),y("우리... 연인으로 만나 보자?","shy"),n("대답은 가벼운 약속처럼 보이지만, 두 사람의 일상에 새로운 의미를 더할 수 있다.")],[
    C("좋아. 서로를 존중하면서 만나 보자.","breakDM",[y("응! 그럼 우리 오늘부터 조금 다른 사이네.","happy")],{status:"dating",delta:{trust:2,spark:3},flag:"startedDating"}),
    C("그 말 듣고 기쁘지만, 조금 더 생각한 뒤 만나고 싶어.","breakDM",[y("그래. 지금 꼭 정할 필요 없지.")],{status:"undecided",delta:{trust:1}}),
    C("마음은 고맙지만 친구로 지내고 싶어.","breakDM",[y("알겠어. 너의 마음도 중요하니까.")],{status:"friends",delta:{trust:1}})
  ]);
  E("midFriends",5,100,"옥상, 편한 친구","rooftop",[
    n("윤서는 잠시 생각하다가 웃었다."),y("친구로 지낸다는 말이 싫지는 않아."),y("우리 지금까지 재밌게 지냈잖아. 이름이 달라지지 않아도 소중한 건 맞지."),p("응."),y("그럼 방학에도 편하게 연락해. 너도 하고 싶은 일 많잖아."),n("두 사람은 앞으로 남은 학교생활을 각자의 속도로 이어가기로 했다.")],null,"breakDM",{status:"friends"});
  E("midWait",5,100,"옥상, 아직 모르는 마음","rooftop",[
    n("윤서는 고개를 끄덕였다."),y("나도 아직 내 마음을 다 아는 건 아닌 것 같아."),y("너랑 있는 게 좋다는 건 맞는데, 바로 어떤 사이인지 정하는 건 조금 어렵네."),p("그럴 수 있지."),y("그럼 너무 서두르지 말고 더 알아가자."),n("어떤 마음도 오늘 당장 완성될 필요는 없었다.")],null,"breakDM",{status:"undecided"});
  E("midDistance",5,100,"옥상, 잠시 거리를 두다","rooftop",[
    n("윤서는 잠깐 말을 멈췄다."),y("알겠어."),y("너도 나도 해야 할 일이 있으니까. 지금은 각자 시간을 보내자."),p("응."),n("둘은 조용히 인사를 나누었다. 남은 학기에 무엇이 변할지는 아직 알 수 없었다.")],null,"breakDM",{status:"distance"});
  S.resolve.ending=false;S.resolve.next="breakDM";S.resolve.lines=[n("한 학기 동안 함께했던 일들을 떠올렸다."),n("하지만 학교생활은 아직 끝나지 않았다. 앞으로의 시간도 두 사람에게 남아 있었다.")];

  E("breakDM",6,105,"여름방학, 방 안","dm",[
    n("방학이 시작됐다. 알림이 도착했다."),y("방학이다아아"),p("드디어."),y("너 방학 계획 있어?"),y("나는 밀린 거 정리하고 게임도 좀 하고 싶음ㅋㅋ"),n("학교에서 만나던 일상이 사라지자, 서로의 시간을 다르게 맞춰야 했다.")],[
    C("나는 공부도 하고 쉬려고. 너도 좋은 방학 보내!","vacation",[y("오케이! 각자 재밌게 보내자")],{school:{prep:7,energy:10}}),
    C("시간 맞으면 같이 할 일 하나 정해볼래?","vacation",[y("좋아. 서로 일정 확인해서 정하자")],{delta:{comfort:2}}),
    C("방학엔 우리도 데이트할 시간 있으면 좋겠다.","vacation",[y("좋지! 근데 할 일부터 잘 끝내고 만나자","happy")],{requiresStatus:"dating",delta:{affection:2,spark:2}}),
    C("당분간은 각자 해야 할 일을 하는 게 좋겠어.","vacation",[y("응. 편할 때 연락해")],{school:{energy:8}})
  ],null,{dm:true,schoolOnEnter:{energy:20}});
  E("vacation",6,112,"여름방학, 일상 계획","bedroom",[
    n("방학은 생각보다 짧다. 해야 할 공부와 쉬고 싶은 마음이 동시에 떠올랐다."),n("윤서도 같은 시간을 보내고 있지만, 하루의 우선순위는 서로 다를 수 있다.")],[
    C("공부할 시간과 쉬는 시간을 나눠 균형 있게 보낸다.","newTerm",[n("작은 계획을 꾸준히 지키며 방학을 보냈다.")],{school:{prep:16,energy:15},flag:"studyPlan"}),
    C("취약 과목을 집중적으로 복습한다.","newTerm",[n("지난 시험에서 놓친 부분을 다시 정리했다.")],{school:{prep:24,energy:-7}}),
    C("이번 주는 충분히 쉬면서 컨디션을 회복한다.","newTerm",[n("잠도 충분히 자고 좋아하는 일들을 즐겼다.")],{school:{prep:5,energy:26}}),
    C("온라인으로 친구와 공부 시간을 맞추되 나머지는 자유롭게 보낸다.","newTerm",[n("서로 부담 없는 시간에 짧게 함께 공부했다.")],{school:{prep:14,energy:10},delta:{comfort:1}})
  ]);
  E("newTerm",6,118,"2학기 첫날, 교실","classroom",[
    n("교실 창문을 열자 익숙한 학교 소리가 돌아왔다."),y("야 오랜만이다!"),p("방학 잘 보냈어?"),y("응. 근데 다시 오니까 갑자기 방학으로 돌아가고 싶어ㅋㅋ"),n("책상 위에 새 시간표가 놓여 있었다."),y("이번 학기는 진짜 마지막 고등학교 생활이네."),p("그러게. 할 일 많겠다."),y("그래도 끝까지 재밌게 보내자.")],[
    C("이번에는 시험 공부를 조금 일찍 시작하려고.","sportsNotice",[y("좋은데? 나도 너무 늦게 시작하지 않아야겠다.")],{school:{prep:10},flag:"schoolGoal"}),
    C("마지막 학기니까 새로운 경험도 많이 해보고 싶어.","sportsNotice",[y("좋다! 나도 같이 할 수 있는 거 있으면 할래.")],{delta:{comfort:1}}),
    C("크게 계획 안 세우고 하루씩 잘 보내려고.","sportsNotice",[y("그것도 좋아. 무리하지 말자.")],{school:{energy:8}})
  ]);
  E("sportsNotice",7,128,"체육대회 종목 신청","classroom",[
    n("체육대회 신청서가 돌아왔다. 반마다 이어달리기, 단체 종목, 응원과 운영을 맡을 학생들이 필요했다."),y("넌 뭐 할 거야?"),p("아직 모르겠어."),y("나도 고민 중. 그냥 잘하는 거만 할지, 새로운 거 해볼지."),n("경기에서 이기는 것도 즐겁지만, 함께하는 사람마다 맡고 싶은 역할이 다르다.")],[
    C("이어달리기에 참가해서 기록을 내보고 싶어.","relayPractice",[y("오 멋있다. 부상 조심하고 연습해!")],{school:{sport:15},flag:"relay"}),
    C("단체 구기 종목에서 팀워크를 맞춰보고 싶어.","teamPractice",[y("좋다! 같이 하는 애들이랑 호흡 맞추자.")],{school:{sport:12},flag:"teamSport"}),
    C("응원과 진행을 맡아서 반 전체를 돕고 싶어.","supportPractice",[y("그것도 진짜 중요하지. 같이 계획 세워보자.")],{school:{sport:11},flag:"support"}),
    C("부담 없이 내가 할 수 있는 작은 역할부터 해볼래.","supportPractice",[y("응. 자신 있는 것부터 하면 되지.")],{school:{sport:8,energy:7},flag:"support"})
  ]);
  E("relayPractice",7,136,"운동장, 이어달리기 연습","park",[
    n("운동장 트랙에서 바통을 넘기는 연습이 시작됐다."),n("첫 연습에서는 타이밍이 맞지 않아 바통을 떨어뜨렸다."),y("괜찮아! 한번 더 하자."),p("손 내미는 위치부터 맞춰야겠다."),n("경쟁심 때문에 무리할지, 팀과 호흡을 맞출지 결정해야 한다.")],[
    C("여러 번 반복해서 바통 타이밍을 맞춘다.","sportsEve",[n("반복할수록 팀의 움직임이 맞아갔다.")],{school:{sport:24,energy:-11}}),
    C("서로의 페이스를 확인하며 무리하지 않고 연습한다.","sportsEve",[y("좋아. 다치지 않는 게 제일 중요하지.")],{school:{sport:19,energy:5},delta:{trust:1}}),
    C("잘 안 되는 부분만 짧게 연습하고 푼다.","sportsEve",[n("집중해서 한 구간을 개선했다.")],{school:{sport:15,energy:10}})
  ]);
  E("teamPractice",7,136,"운동장, 단체 종목 연습","park",[
    n("팀원끼리 위치와 역할을 정했다. 실수할 때마다 분위기가 조금 굳어졌다."),y("다시 해보자. 서로 뭐가 어려웠는지 말하면 되지."),p("그러게."),n("개인의 실력만으로는 모든 순간을 해결할 수 없었다.")],[
    C("각자 잘하는 역할을 물어보고 배치한다.","sportsEve",[n("팀은 각자의 장점을 활용하는 방향을 찾았다.")],{school:{sport:24,energy:-6},delta:{trust:1}}),
    C("게임 흐름을 맞추는 연습 위주로 한다.","sportsEve",[n("서로 움직임을 맞추며 실수를 줄였다.")],{school:{sport:21,energy:-5}}),
    C("짧게 연습하고 휴식을 충분히 취한다.","sportsEve",[y("컨디션 관리도 연습의 일부니까.")],{school:{sport:14,energy:15}})
  ]);
  E("supportPractice",7,136,"교실, 응원 및 진행 준비","classroom",[
    n("경기장 밖에서 맡을 일도 예상보다 많았다. 응원 도구, 시간표, 물, 참가 인원 확인."),y("이거 끝나기 전에 준비물 다 맞춰야 돼."),p("역할 나누자."),n("운동을 잘하는 사람도, 응원하는 사람도 행사의 한 부분이었다.")],[
    C("응원과 준비물 담당을 나눠 모두가 참여할 수 있게 한다.","sportsEve",[y("좋다. 누구 한 명이 다 할 필요는 없지.")],{school:{sport:23,energy:-5},delta:{trust:1}}),
    C("시간표를 정리하고 문제가 생겼을 때 대응할 계획을 세운다.","sportsEve",[n("일정이 명확해지니 준비가 수월해졌다.")],{school:{sport:20,energy:-4}}),
    C("너무 무리하지 않도록 각자 맡은 양을 줄인다.","sportsEve",[y("응. 필요한 것부터 끝내자!")],{school:{sport:15,energy:13}})
  ]);
  E("sportsEve",7,149,"체육대회 전날, 교실","classroom",[
    n("체육대회 전날. 교실에 반 티셔츠와 응원 도구가 놓였다."),y("내일 아침에 일어날 수 있을까..."),p("오늘은 빨리 자야지."),y("맞다ㅋㅋ 너도 준비물 챙겨."),n("마지막 준비를 어떻게 할까?")],[
    C("준비물을 점검하고 컨디션부터 챙긴다.","sportsDay",[n("일찍 잠자리에 들었다.")],{school:{sport:7,energy:20}}),
    C("팀원들이 준비됐는지 확인하고 필요한 것을 정리한다.","sportsDay",[n("마지막 확인이 끝난 뒤 편하게 쉬었다.")],{school:{sport:13,energy:9},flag:"teamCare"}),
    C("부족하다고 느낀 부분을 조금 더 연습한다.","sportsDay",[n("짧게 보완한 뒤 연습을 끝냈다.")],{school:{sport:17,energy:-8}})
  ]);
  E("sportsDay",7,150,"운동장, 체육대회","park",[
    n("운동장에는 반별 깃발과 함성으로 가득했다. 여기저기서 경기와 응원이 동시에 진행됐다."),y("와 오늘 완전 시끄럽다!","happy"),p("그러게. 드디어 시작이네."),n("반 친구들은 각자 맡은 종목과 역할에 집중했다. 모두의 노력으로 경기가 하나씩 끝났다."),n("이번 체육대회에서 너의 활약: {SPORT_RESULT}."),y("수고했어! 결과도 결과지만 같이 준비한 게 재밌었다."),n("남은 시간 동안 무엇을 할까?")],[
    C("아직 경기가 남은 친구들을 응원한다.","sportsAfter",[y("좋아! 마지막까지 응원하자.")],{delta:{comfort:1},flag:"teamCare",school:{energy:-4}}),
    C("열심히 참여했으니 그늘에서 물 마시고 쉰다.","sportsAfter",[y("응, 너무 더워. 천천히 쉬자.")],{school:{energy:18}}),
    C("오늘 도와준 팀원들에게 수고했다는 말을 전한다.","sportsAfter",[n("팀원들도 미소를 지으며 인사를 건넸다.")],{delta:{trust:1},flag:"teamCare"})
  ],null,{sports:"2학기 체육대회"});
  E("sportsAfter",7,151,"체육대회 다음 날, 메시지","dm",[
    n("하루 뒤, 윤서가 메시지를 보냈다."),y("나 어제 너무 열심히 했나 봐"),y("오늘 몸 뻐근함ㅋㅋ"),p("나도 좀."),y("근데 반 애들 다 같이 응원하던 거 재밌지 않았어?"),n("좋았던 것은 순위만이 아니었다.")],[
    C("누가 어떻게 도와줬는지 생각나더라. 너는 어떤 게 기억나?","projectStart",[y("마지막에 다 같이 웃던 게 제일 기억나!")],{delta:{trust:2},flag:"sportsMemory"}),
    C("오늘은 둘 다 쉬자. 운동은 회복도 중요해.","projectStart",[y("맞아. 오늘은 푹 쉬어야겠다")],{school:{energy:15}}),
    C("다음 행사도 서로 하고 싶은 역할을 골라보자.","projectStart",[y("좋다! 또 기회 되면 해보자")],{delta:{comfort:1}})
  ],null,{dm:true});
  E("projectStart",8,160,"수업, 조별 발표 과제","classroom",[
    n("교사가 조별 발표 과제를 안내했다. 조사, 자료 제작, 발표까지 나누어 준비해야 한다."),y("우리 같은 조네?"),p("그러게."),y("너 뭐 맡고 싶어? 난 자료 만드는 거 괜찮은데."),n("서로 맡고 싶은 것과 잘하는 것이 다를 수 있다.")],[
    C("각자 해보고 싶은 역할부터 말하고 나누자.","projectConflict",[y("좋아. 그러면 나는 자료부터 해볼게.")],{school:{prep:14},delta:{trust:2},flag:"projectTeam"}),
    C("나는 발표가 부담돼서 조사 쪽을 맡고 싶어.","projectConflict",[y("응. 그럼 발표는 내가 해보거나 다른 애랑 나누자.")],{school:{prep:13},delta:{trust:1}}),
    C("발표를 맡아서 새로운 경험을 해보고 싶어.","projectConflict",[y("오 좋다! 같이 연습해보자.")],{school:{prep:12,energy:-4},flag:"projectSpeaker"}),
    C("내가 맡을 분량을 명확히 정해서 일정대로 진행하자.","projectConflict",[y("좋지. 서로 헷갈리지 않게 적어두자.")],{school:{prep:11,energy:3}})
  ]);
  E("projectConflict",8,166,"자료 준비, 교실","classroom",[
    n("발표 자료를 확인하다가 두 사람의 의견이 달라졌다."),y("나는 이 설명을 조금 더 넣고 싶은데."),p("난 너무 길어질까 봐 걱정돼."),y("그러네. 둘 다 이유는 있는 것 같다."),n("결론을 빨리 내리는 것보다 각자 왜 그렇게 생각했는지 확인할 수 있을까?")],[
    C("각자 왜 중요하다고 생각하는지 먼저 말해보자.","projectSubmit",[y("좋아. 그럼 내 생각부터 말할게.")],{delta:{trust:2},school:{prep:7},flag:"projectTeam"}),
    C("중요한 내용을 본문에 두고 세부 설명은 따로 정리하자.","projectSubmit",[y("오 그게 균형 좋겠다.")],{school:{prep:9}}),
    C("일단 둘 다 초안을 써보고 팀원들 의견도 듣자.","projectSubmit",[y("그럼 더 나은 쪽을 같이 고를 수 있겠네.")],{school:{prep:9,energy:-5}}),
    C("지금은 피곤하니까 내일 다시 확인하고 정하자.","projectSubmit",[y("응. 내일 차분히 보자.")],{school:{energy:10}})
  ]);
  E("projectSubmit",8,170,"조별 발표일","classroom",[
    n("발표가 끝나자 조원들이 동시에 한숨을 내쉬었다."),y("끝났다!!","happy"),p("수고했어."),y("우리 중간에 의견 다르긴 했는데 그래도 잘 맞췄다."),n("서로의 생각을 존중했던 과정은 결과만큼 오래 기억될 수 있다.")],[
    C("다들 노력해서 잘 마무리한 것 같아.","secondPrep",[y("맞아. 한 명만 잘한 건 아니니까.")],{delta:{trust:1},school:{energy:10}}),
    C("다음 발표 때 보완할 점도 정리해두자.","secondPrep",[y("응! 이번에 느낀 거 기억해두자.")],{school:{prep:10},flag:"projectReflect"}),
    C("오늘은 기분 좋게 마무리하고 쉬자.","secondPrep",[y("좋다! 이제 좀 쉴래.")],{school:{energy:15}})
  ]);
  E("secondPrep",8,176,"2학기 중간고사 준비","classroom",[
    n("다시 시험 기간이 돌아왔다. 운동장도 복도도 평소보다 조용했다."),y("시험 기간은 진짜 빨리 돌아온다니까."),p("이번엔 지난번보다 준비됐어?"),y("완벽하진 않지만 좀 나아졌어."),n("내신 결과는 지금까지의 학업 선택에 따라 달라진다.")],[
    C("오답과 부족한 과목을 집중적으로 정리한다.","secondExam",[n("약점에 시간을 배분했다.")],{school:{prep:26,energy:-9}}),
    C("공부 계획을 균형 있게 세우고 수면도 충분히 확보한다.","secondExam",[n("계획을 끝낸 후 무리하지 않고 쉬었다.")],{school:{prep:21,energy:15}}),
    C("친구들과 문제를 비교하고 각자 부족한 부분을 복습한다.","secondExam",[y("좋아. 설명하면서 이해한 것도 확인해보자.")],{school:{prep:23,energy:-3},delta:{trust:1},flag:"studyMutual"}),
    C("컨디션이 좋지 않아 핵심만 짧게 정리한다.","secondExam",[n("쉬면서 시험을 준비할 수 있도록 밀도 있게 복습했다.")],{school:{prep:13,energy:20}})
  ]);
  E("secondExam",8,181,"2학기 중간고사","classroom",[
    n("문제지를 넘기며 차분하게 한 문제씩 풀었다."),n("어려운 문제에 너무 오래 머무르지 않고 남은 시간을 확인했다."),n("시험이 끝나고 결과를 기다렸다.")],null,"secondResults",{exam:"2학기 중간고사"});
  E("secondResults",8,184,"중간고사 성적표","classroom",[
    n("2학기 중간고사 결과: {EXAM_SCORE}점 · {EXAM_GRADE}등급."),n("누적 평균은 {AVG}점, 평균 등급은 {OVERALL}이다."),y("나 이번에는 좀 다른 방법으로 준비했는데 어땠는지 모르겠다."),n("윤서는 자기 성적표에 표시를 남겼다."),y("잘된 부분은 남겨두고, 나머지는 고쳐야지.")],[
    C("이번 준비에서 뭐가 가장 효과 있었는지 궁금해.","schoolTrip",[y("오답 미리 보는 게 좋았던 것 같아.")],{delta:{trust:2},school:{prep:7},flag:"examReview"}),
    C("나도 다음 시험 목표를 다시 정해봐야겠다.","schoolTrip",[y("응. 마지막 시험도 잘 준비해보자.")],{school:{prep:9},flag:"schoolGoal"}),
    C("서로의 결과는 비교하지 말고 오늘은 푹 쉬자.","schoolTrip",[y("좋아. 오늘 진짜 쉬고 싶어!")],{school:{energy:18}})
  ]);
  E("schoolTrip",9,196,"학교 현장체험학습","street",[
    n("학교에서 현장체험학습을 나왔다. 몇 시간 동안 자유롭게 둘러볼 시간이 생겼다."),y("어디 가보고 싶어?"),p("음, 나는 전시도 좀 보고 싶어."),y("나는 사진 찍을 만한 데 가보고 싶다."),n("서로의 관심사가 다르다. 시간을 어떻게 보낼까?")],[
    C("각자 보고 싶은 곳 하나씩 정해서 둘 다 가보자.","fieldPhoto",[y("오 좋다. 먼저 네가 보고 싶은 데부터 갈까?")],{delta:{trust:2,comfort:1},flag:"mutualPlan"}),
    C("시간이 짧으니까 각자 둘러보고 나중에 만나자.","fieldPhoto",[y("응. 나중에 서로 뭐 봤는지 얘기하자!")],{delta:{trust:1}}),
    C("오늘은 네가 보고 싶다는 풍경이 궁금해서 같이 가볼래.","fieldPhoto",[y("좋아. 근데 다음에는 네가 보고 싶은 데도 가자.")],{delta:{affection:1,comfort:1}}),
    C("나는 전시를 보고 싶어. 다음에 사진도 같이 찍자.","fieldPhoto",[y("좋아. 서로 원하는 거 잘 보고 오자!")],{delta:{trust:1}})
  ]);
  E("fieldPhoto",9,196,"현장체험학습, 공원","park",[
    n("해가 기울기 전, 학생들은 다시 모이는 장소로 걸어갔다."),y("오늘 찍은 사진 봐!"),p("잘 나왔네."),y("그치? 이번엔 진짜 잘 찍었어ㅋㅋ"),n("사진 뒤에는 네가 알지 못했던 윤서의 하루도 있었다.")],[
    C("사진 중에서 가장 마음에 드는 건 뭐야?","careerSurvey",[y("저기 빛 들어온 거! 그 순간이 좋았어.")],{delta:{trust:1},flag:"photoMemory"}),
    C("나도 오늘 재밌었던 거 하나 보여줄게.","careerSurvey",[y("오 보여줘! 뭐 봤어?")],{delta:{comfort:2},flag:"mutualShare"}),
    C("오늘 즐거웠어. 이제 모이는 시간에 맞춰 가자.","careerSurvey",[y("앗 맞다, 늦겠다!")],{school:{energy:5}})
  ]);
  E("careerSurvey",9,210,"진로 상담 전, 교실","classroom",[
    n("진로 설문지가 책상 위에 놓였다. 졸업 이후 어떤 길을 가고 싶은지 적는 칸이 있었다."),y("이거 생각보다 어렵다. 내가 뭘 잘하는지도 모르겠어."),p("아직 꼭 다 정해야 하는 건 아니잖아."),y("맞는 말이네."),n("너는 어떤 방향에 관심이 있는지 생각해본다.")],[
    C("기술·공학 분야를 더 알아보고 싶다.","careerDM",[n("기술과 공학에 대한 관심을 진로 설문지에 기록했다.")],{school:{goal:"기술·공학",prep:6},flag:"careerChosen"}),
    C("예술·콘텐츠 분야에 관심이 있다.","careerDM",[n("좋아하는 것에서 새로운 가능성을 찾아보기로 했다.")],{school:{goal:"예술·콘텐츠",prep:6},flag:"careerChosen"}),
    C("사람을 돕거나 사회를 이해하는 분야를 생각하고 있다.","careerDM",[n("사람들과 함께 일할 수 있는 길을 생각해봤다.")],{school:{goal:"사회·인문",prep:6},flag:"careerChosen"}),
    C("아직 정하지 못했다. 여러 분야를 탐색하고 싶다.","careerDM",[n("지금 결정하지 못해도 살펴볼 시간이 남아 있다.")],{school:{goal:"탐색 중",energy:5}})
  ]);
  E("careerDM",9,215,"저녁, 진로 이야기","dm",[
    y("오늘 진로 설문지 썼잖아"),p("응."),y("너는 나중에 뭐 해보고 싶어?"),n("너는 오늘 생각했던 자신의 방향을 이야기했다."),y("오 그렇구나. 나는 아직 고민 중인데..."),y("자동차 쪽도 재밌고 또 다른 것도 관심 있어서"),n("좋아하는 일과 실제로 하고 싶은 일이 반드시 같을 필요는 없다.")],[
    C("자동차에서 어떤 일을 가장 해보고 싶은지도 궁금해.","winterWalk",[y("음 만들고 테스트하는 거? 근데 더 알아봐야 할 것 같아.")],{delta:{trust:2},flag:"careerInterest"}),
    C("꼭 지금 정할 필요는 없으니 천천히 알아보자.","winterWalk",[y("응! 그 말 들으니까 좀 마음 편해")],{delta:{trust:1}}),
    C("서로 관심 있는 분야를 찾아보고 다음에 이야기하자.","winterWalk",[y("오 좋다. 나도 찾아볼게")],{school:{prep:6},delta:{comfort:1},flag:"careerInterest"}),
    C("내가 좋아하는 분야는 있지만 네가 원하는 길도 따로 있을 수 있지.","winterWalk",[y("맞아. 각자 좋은 방향 찾아야지.")],{delta:{trust:2}})
  ],null,{dm:true});
  redirect("careerDM","weekendPlan");
  E("weekendPlan",9,220,"주말 전, 일상 메시지","dm",[
    n("시험과 진로 준비 사이에 조금 여유가 생겼다."),y("이번 주말 뭐 할 예정이야?"),p("아직 정한 건 별로 없어."),y("그러면 각자 일정 보고 시간 맞으면 뭔가 해볼래?"),n("관계가 변한 만큼 함께 보내는 방식도 조금 달라질 수 있다. 그렇더라도 서로에게는 각자의 주말이 있다.")
  ],[
    C("연인으로서 작은 데이트를 하고 싶어. 시간 맞춰볼까?","datingWeekend",[y("좋지! 막 거창하게 말고 편하게 놀자.")],{requiresStatus:"dating",delta:{affection:2,spark:1},flag:"weekendDate"}),
    C("친구끼리 게임 한 판 하자. 예전처럼!","friendWeekend",[y("오 좋다ㅋㅋ 이번엔 내가 이길 듯")],{requiresStatus:"friends",delta:{comfort:2},flag:"friendActivity"}),
    C("산책하면서 조금 더 이야기하고 싶어.","openWeekend",[y("응. 가까운 곳에서 잠깐 걷자.")],{requiresStatus:"undecided",delta:{trust:1},flag:"sharedPace"}),
    C("이번 주말에는 공부나 쉬는 시간을 갖고 싶어.","ownWeekend",[y("좋아! 각자 할 일 잘하고 다음에 얘기하자.")],{school:{prep:8,energy:14}}),
    C("당분간은 서로 편한 시간을 갖는 게 좋겠어.","ownWeekend",[y("응. 우리 각자 잘 지내자.")],{requiresStatus:"distance",school:{energy:14}})
  ],null,{dm:true});
  E("datingWeekend",9,223,"주말, 작은 카페","cafe",[
    n("연인이 된 뒤 처음으로 여유 있게 만날 시간을 정했다. 카페에 앉자 윤서는 가방에서 작은 일정표를 꺼냈다."),y("나 다음 주 좀 바쁠 것 같아."),p("무슨 일정인데?"),y("과제랑 진로 준비! 그래서 자주 못 볼 수도 있을 듯."),n("사귀고 나서도 만나지 못하는 날이 생길 수 있다."),y("그래도 너한테 말해두고 싶었어."),n("어떤 방식으로 서로의 시간을 함께할까?")
  ],[
    C("알려줘서 고마워. 바쁜 날은 각자 하고 시간 맞을 때 보자.","winterWalk",[y("응! 그렇게 하면 서로 덜 미안하고 좋을 것 같아.")],{delta:{trust:3},flag:"futureRespect",school:{energy:7}}),
    C("나도 공부해야 할 게 많아. 우리 각자 목표를 정하고 응원하자.","winterWalk",[y("좋다. 서로 잘한 거 얘기해 주는 것도 재밌겠다.")],{delta:{trust:2},school:{prep:7}}),
    C("오늘은 같이 있는 이 시간부터 즐기자.","winterWalk",[y("좋아. 다음 일정은 나중에 정하지 뭐.")],{delta:{affection:1,comfort:2}}),
    C("서로 보고 싶어도 일정이 안 맞을 수 있으니 편한 연락 방법을 정해보자.","winterWalk",[y("좋다. 짧게 안부만 전할 수도 있잖아.")],{delta:{trust:2},flag:"futureRespect"})
  ]);
  E("friendWeekend",9,223,"온라인 레이싱, 친구와의 시간","racing",[
    n("오래전 첫 경주에서 웃었던 기억이 떠올랐다. 윤서가 통화에 들어왔다."),y("오랜만이다 진짜! 오늘은 기록 낼 거야."),p("ㅋㅋ 아직 그 말 해?"),y("이번엔 진짜임!"),n("교실에서의 관계에 다른 이름을 붙이지 않아도 같이 즐길 수 있는 일은 많았다.")
  ],[
    C("좋아하는 코스를 고르고 가볍게 달리자.","winterWalk",[y("좋아, 오늘은 승부보다 재미로!")],{delta:{comfort:2}}),
    C("서로 바쁘니까 짧게 한 판 하고 각자 쉬자.","winterWalk",[y("오케이. 딱 한 판!")],{school:{energy:10},delta:{trust:1}}),
    C("이번엔 서로 다른 차로 타보고 느낌을 비교하자.","winterWalk",[y("오 재밌겠다. 네 취향도 궁금해.")],{delta:{comfort:2},flag:"friendActivity"})
  ]);
  E("openWeekend",9,223,"주말, 공원 산책","park",[
    n("주말 공원에서 천천히 걷다 보니 학교 밖에서는 서로가 좋아하는 것들을 더 많이 이야기하게 됐다."),y("우리 그냥 이런 시간 보내는 것도 나쁘지 않은 것 같아."),p("응."),y("꼭 무슨 결론을 내고 만나야 하는 건 아니니까."),n("관계를 급하게 정의하기보다 지금 함께하는 순간을 있는 그대로 바라볼 수 있었다.")
  ],[
    C("요즘 네가 무슨 생각을 하는지 더 알아보고 싶어.","winterWalk",[y("나도. 우리 천천히 이야기하자.")],{delta:{trust:2,spark:1}}),
    C("오늘은 편하게 걷고 나중에 마음을 생각해보자.","winterWalk",[y("좋아. 그게 편할 것 같아.")],{delta:{comfort:2}}),
    C("나도 아직 잘 모르겠어. 그래도 오늘 즐거웠어.","winterWalk",[y("응. 지금은 그것만으로도 괜찮아.")],{delta:{trust:1}})
  ]);
  E("ownWeekend",9,223,"자신의 주말","bedroom",[
    n("이번 주말은 혼자 보냈다. 책을 읽고, 부족한 부분을 복습하고, 잠도 충분히 잤다."),n("누군가에게 진심으로 관심을 갖는다고 해서 모든 시간을 같이 보내야 하는 것은 아니었다."),n("자신의 일상에도 관심을 기울일 수 있을 때, 다른 사람의 일상도 편하게 바라볼 수 있었다.")
  ],[
    C("다음 주를 위한 공부 계획을 정리한다.","winterWalk",[n("무리하지 않을 만한 작은 계획을 세웠다.")],{school:{prep:10,energy:4}}),
    C("좋아하는 취미를 하며 컨디션을 회복한다.","winterWalk",[n("나에게도 필요한 시간이 있었다.")],{school:{energy:17}})
  ]);
  E("winterWalk",10,232,"늦가을, 하굣길","street",[
    n("바람이 조금 차가워졌다. 학교에서 보내는 마지막 계절이 가까워지고 있었다."),y("벌써 시간이 이렇게 됐네."),p("진짜 얼마 안 남았다."),y("졸업하면 학교에서 이렇게 자주 마주치는 것도 없겠지."),n("두 사람은 관계가 어떤 모습이든 각자의 내일이 있다는 사실을 생각했다."),y("우리 앞으로도 서로 편하게 얘기할 수 있으면 좋겠어.")],[
    C("연인으로 지내면서도 각자 목표와 시간을 존중하자.","lateDating",[y("응. 나도 그렇게 만나고 싶어.")],{requiresStatus:"dating",status:"dating",delta:{trust:3,spark:2},flag:"relationshipRenew"}),
    C("나는 지금도 좋은 친구로 남고 싶어.","lateFriends",[y("좋아. 우리 지금처럼 편하게 지내자.")],{status:"friends",delta:{trust:1},flag:"relationshipFriend"}),
    C("서로 더 알아가면서 연애를 고민하고 싶어.","lateTalk",[y("응. 우리 편하게 마음을 얘기해 볼까?")],{delta:{trust:2,spark:2},flag:"relationshipTalk"}),
    C("요즘 생각이 많아서 조금 천천히 지내고 싶어.","lateWait",[y("그럴 수 있지. 각자 시간도 챙기자.")],{status:"undecided",delta:{trust:1}}),
    C("지금은 거리를 두는 게 서로에게 나을 것 같아.","lateDistance",[y("알겠어. 네가 필요로 하는 시간을 존중할게.")],{status:"distance"})
  ]);
  E("lateDating",10,233,"방과 후, 카페","cafe",[
    n("둘은 근처 카페에 잠깐 앉았다."),y("우리 연애하고 나서 오히려 서로 바쁠 땐 편하게 말하게 된 것 같아."),p("나도 그래."),y("좋다. 앞으로도 무리하기보단 이야기하자."),n("누군가와 가까워지는 일에는 각자의 삶을 남겨두는 일도 필요했다.")],null,"winterPrep",{status:"dating"});
  E("lateFriends",10,233,"방과 후, 교실","classroom",[
    n("윤서가 책상 위 문제집을 보며 웃었다."),y("친구니까 편하게 서로 말할 수 있는 거 좋지."),p("그러게."),y("졸업해도 게임 가끔 같이 하는 거다?ㅋㅋ"),n("연애가 아니어도 서로 의미 있는 사람이 될 수 있었다.")],null,"winterPrep",{status:"friends"});
  E("lateTalk",10,233,"조용한 카페","cafe",[
    n("둘은 시간을 정해 이야기를 나누었다."),y("우리 관계에 대해 서로 같은 마음이면 좋겠지만, 꼭 그렇게 되어야 한다고 생각하지는 않아."),p("응."),y("나는 너랑 지내는 게 좋아. 앞으로도 계속 알아가고 싶어."),n("각자의 마음을 확인하는 순간이었다.")],[
    C("나도 좋아해. 서로 합의한 관계로 만나 보자.","winterPrep",[y("좋아. 서두르지 말고 만나자.","shy")],{status:"dating",delta:{trust:2,spark:3},flag:"startedDating"}),
    C("좋은 친구로 남는 게 지금은 더 편해.","winterPrep",[y("응. 그 마음도 존중해.")],{status:"friends",delta:{trust:1}}),
    C("지금은 결정을 내리지 않고 천천히 알아가자.","winterPrep",[y("좋아. 둘 다 편한 속도로.")],{status:"undecided",delta:{trust:2}})
  ]);
  E("lateWait",10,233,"저녁, 기차역","station",[
    n("둘은 열차가 도착할 시간까지 잠시 서 있었다."),y("모든 걸 빨리 정하지 않아도 괜찮겠지."),p("응."),y("그럼 남은 학교생활부터 각자 잘 보내자."),n("미처 결정하지 못한 마음에도 충분한 시간이 필요했다.")],null,"winterPrep",{status:"undecided"});
  E("lateDistance",10,233,"하굣길","street",[
    n("둘은 각자의 일정으로 돌아가기로 했다."),y("고마웠어. 남은 시험 잘 보고."),p("너도."),n("그동안의 마음을 존중하는 일은 함께 있는 것만으로 이루어지지 않았다.")],null,"winterPrep",{status:"distance"});
  E("winterPrep",11,254,"마지막 기말고사 계획","classroom",[
    n("고등학교의 마지막 시험이 다가왔다. 이번 결과로 게임 내 내신이 확정된다."),y("진짜 마지막 시험이라는 게 아직 실감이 안 나."),p("그러니까."),y("나도 그동안 공부했던 것들 다시 복습하려고."),n("지금까지의 노력을 돌아보고 가장 자신에게 맞는 공부 계획을 세워보자.")],[
    C("남은 약점을 집중적으로 복습한다.","lastStudy",[n("중요한 부분을 정리하며 마지막 시험에 대비했다.")],{school:{prep:28,energy:-10}}),
    C("계획을 나눠 공부하면서 수면과 휴식도 챙긴다.","lastStudy",[n("지킬 수 있는 분량을 정하고 꾸준히 실천했다.")],{school:{prep:23,energy:15}}),
    C("친구와 설명을 교환하고 이후 각자 복습한다.","lastStudy",[y("좋다. 각자 모르는 것 하나씩 확인하자.")],{school:{prep:25,energy:-4},delta:{trust:1},flag:"studyMutual"}),
    C("지금 컨디션이 부족해서 휴식을 우선한 뒤 핵심을 본다.","lastStudy",[n("충분히 쉰 다음 핵심 개념에 집중했다.")],{school:{prep:15,energy:23}})
  ]);
  E("lastStudy",11,269,"시험 전날, 방 안","bedroom",[
    n("학교에서 가끔 보던 시험 범위표를 이제는 마지막으로 펼친다."),n("지금 더 문제를 풀 수도 있지만, 충분히 잠드는 것도 준비의 일부다."),y("너 내일 시험 잘 봐! 마지막이니까 후회 없이 하자."),n("무리해서 완벽하려 하기보다 자신이 선택할 수 있는 방법을 고르자.")],[
    C("마지막 오답만 보고 일찍 잔다.","lastExam",[n("필요한 부분만 확인한 뒤 책을 덮었다.")],{school:{prep:13,energy:12}}),
    C("시험 시간 배분과 필요한 준비물을 확인한다.","lastExam",[n("내일의 준비를 마치고 휴식했다.")],{school:{prep:8,energy:17}}),
    C("아직 부족한 단원 하나만 집중해서 공부한다.","lastExam",[n("마지막 단원을 정리하고 공부를 끝냈다.")],{school:{prep:19,energy:-7}})
  ]);
  E("lastExam",11,270,"고등학교 마지막 시험","classroom",[
    n("마지막 문제지를 제출했다."),n("종이 울린 순간 교실에서 작은 환호가 터졌다."),n("더 이상 다음 시험을 기다릴 필요는 없었다. 한 해 동안 쌓아 온 노력은 숫자 이상의 의미를 갖는다.")],null,"lastGrades",{exam:"2학기 기말고사"});
  E("lastGrades",11,276,"최종 내신 통지","classroom",[
    n("마지막 시험 결과: {EXAM_SCORE}점 · {EXAM_GRADE}등급."),n("고등학교 마지막 해의 게임 내 시험 평균은 {AVG}점, 내신 평균은 {OVERALL}등급이다."),y("이제 진짜 시험 다 끝났다."),p("수고했어."),y("너도. 성적이 어떻든 우리가 했던 게 다 없어지는 건 아니잖아."),n("결과만으로 너와 윤서의 가치가 결정되는 것은 아니다.")],[
    C("이번 한 해 내가 배운 것들을 생각해보자.","gradPrep",[n("공부하는 방법과 함께 사람을 이해하는 방법도 조금 배웠다.")],{flag:"schoolReflect"}),
    C("성적이 아쉽더라도 앞으로의 목표를 다시 세우자.","gradPrep",[y("맞아. 다음에 더 알아가고 노력하면 되지.")],{flag:"schoolReflect"}),
    C("오늘은 그동안 노력한 우리를 축하하자.","gradPrep",[y("좋아! 마지막 시험 끝났으니까!","happy")],{school:{energy:20},delta:{comfort:1}})
  ]);
  E("gradPrep",12,290,"졸업앨범 준비, 교실","classroom",[
    n("졸업앨범을 위해 교실에 사진과 메시지가 돌아왔다."),y("와 여기 사진 진짜 옛날이다ㅋㅋ"),p("그때 기억나?"),y("응. 그동안 이런 일들이 있었구나."),n("앨범에 남길 한 문장은 무엇이 좋을까?")],[
    C("함께했던 사소한 순간들이 오래 기억날 것 같아.","futurePaths",[y("좋다. 별일 아닌 날들이 제일 기억나기도 하더라.")],{delta:{comfort:2},flag:"albumMemory"}),
    C("앞으로도 각자가 좋아하는 것을 찾아가면 좋겠어.","futurePaths",[y("그 말 좋다. 각자 하고 싶은 거 꼭 해보자.")],{delta:{trust:2},flag:"futureRespect"}),
    C("졸업해도 서로 편하게 인사할 수 있으면 좋겠어.","futurePaths",[y("응! 너무 부담 없이 잘 지내자.")],{delta:{trust:1},flag:"futureRespect"})
  ]);
  E("futurePaths",12,308,"방과 후, 기차역","station",[
    n("이제 앞으로의 일정이 하나씩 정해지고 있었다. 같은 학교를 졸업해도 각자의 길은 다를 수 있다."),y("졸업하면 서로 시간이 달라지겠지?"),p("아마도."),y("그렇다고 꼭 매일 연락해야 하는 건 아니고... 어떻게 잘 지낼지 생각해봤어."),n("진심으로 관심을 가진다는 건 상대의 내일을 함께 바라는 일이기도 하다.")],[
    C("서로 목표를 존중하면서 시간이 맞을 때 연락하자.","graduationDM",[y("응. 그게 오래 잘 지내는 방법인 것 같아.")],{delta:{trust:3},flag:"futureRespect"}),
    C("연인으로 지내도 서로의 미래를 응원하는 건 변하지 않아.","graduationDM",[y("나도 그래. 각자 잘하고 만나자.")],{requiresStatus:"dating",delta:{trust:3,spark:2},flag:"futureTogether"}),
    C("친구로서 앞으로도 하고 싶은 이야기가 있으면 나누자.","graduationDM",[y("좋아. 가끔 안부 묻는 것도 좋지.")],{requiresStatus:"friends",delta:{comfort:2},flag:"futureRespect"}),
    C("지금은 너무 먼 미래를 정하지 말고 졸업까지 잘 보내자.","graduationDM",[y("응. 남은 날부터 잘 보내자.")],{delta:{trust:1}})
  ]);
  E("graduationDM",12,339,"졸업식 전날, 메시지","dm",[
    n("졸업식 전날 밤, 마지막 교복을 준비했다. 휴대폰에 메시지가 도착했다."),y("내일 졸업 실화냐"),p("드디어."),y("우리 내일 사진 찍자!"),y("아 근데 내일 일정 빡셀 것 같아서 편할 때"),n("한 해 동안의 수많은 작은 기억이 떠올랐다.")],[
    C("좋아. 각자 일정 끝나고 괜찮을 때 사진 찍자.","graduation",[y("오케이! 내일 잘 보내자")],{delta:{trust:2},flag:"albumMemory"}),
    C("그동안 너랑 얘기했던 일들 생각났다. 고마웠어.","graduation",[y("나도! 내일 만나서 얘기하자")],{delta:{affection:1,comfort:1},flag:"sharedGratitude"}),
    C("졸업식은 가족과 친구들도 많이 만나니까 무리하지 말자.","graduation",[y("응! 서로 편할 때 보자")],{delta:{trust:2},flag:"futureRespect"}),
    C("오늘은 일찍 자고 내일 학교에서 봐.","graduation",[y("좋아. 잘 자!")],{school:{energy:13}})
  ],null,{dm:true});
  E("graduation",12,340,"졸업식, 학교","classroom",[
    n("졸업식이 시작됐다. 교실마다 꽃다발과 사진, 서로를 부르는 목소리가 가득했다."),n("선생님의 마지막 인사가 끝나고 학생들은 졸업장을 받아 들었다."),y("우리 진짜 졸업이다!","happy"),p("그러게. 이제 끝났네."),y("끝이라기보다는 이제 각자 시작하는 거지."),n("학교에서의 마지막 날. 윤서는 졸업장을 바라보다가 네 쪽으로 고개를 돌렸다."),y("앞으로 어떻게 지내고 싶어?"),n("가까워지는 것만이 좋은 결말은 아니다. 서로를 이해하고 각자의 미래를 존중하는 마음이 남을 수 있다.")
  ],[
    C("다음에도 서로의 하루가 궁금할 때 편하게 연락하자.","gradEnd",[y("좋아. 우리 앞으로도 잘 지내자.")],{delta:{trust:2},flag:"gradKeep"}),
    C("졸업해도 연인으로 서로의 꿈을 응원하고 싶어.","gradEnd",[y("응. 나도 그렇게 지내고 싶어.","shy"),n("서로의 새로운 생활을 응원하기로 했다.")],{requiresStatus:"dating",delta:{trust:2,spark:2},flag:"gradTogether"}),
    C("앞으로도 소중한 친구로 지내고 싶어.","gradEnd",[y("응. 우리 좋은 친구로 남자.","happy")],{status:"friends",flag:"gradFriend"}),
    C("아직 어떤 관계일지 잘 모르겠지만, 서두르지 말자.","gradEnd",[y("그래. 각자 시간이 필요할 수도 있지.")],{status:"undecided",flag:"gradWait"}),
    C("고마웠어. 지금은 각자의 길을 걸어가고 싶어.","gradEnd",[y("응. 네가 좋은 길을 가면 좋겠어.")],{status:"distance",flag:"gradDistance"}),
    C("한 해 동안 서로 알아간 기억을 간직하고 앞으로도 연락하자.","gradEnd",[y("좋아. 평범한 일들도 오래 기억할 것 같아.")],{delta:{trust:2,comfort:2},flag:"gradMemory"})
  ]);
  E("gradEnd",12,340,"학교 밖, 졸업식 직후","sunset",[
    n("졸업장을 받은 손으로 교문을 밀었다. 익숙했던 풍경이 천천히 뒤로 멀어졌다."),n("학생으로서의 마지막 하루는 끝났지만, 한 사람을 이해하는 과정은 끝나지 않았다."),n("내 마음뿐 아니라 다른 사람의 하루, 좋아하는 것, 고민과 꿈에도 진심으로 관심을 갖는 것."),n("그렇게 우리는 각자의 새로운 내일을 향해 걸어갔다.")
  ],null,null,{ending:true});
})();
