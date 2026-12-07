/* V0.5: fictional preferences, thoughtful dilemmas, and story callbacks. */
(()=>{
  const S=window.VN_STORY;if(!S)return;
  const y=(t,m="normal")=>["y",t,m],p=t=>["p",t],n=t=>["n",t];
  const c=(text,next,delta={},flag=null,replies=[],requires=null)=>({text,next,delta,flag,replies,...(requires?{requires}:{} )});
  const reflect=(id,text)=>S[id].lines.push(n(text));
  const add=(id,...choices)=>S[id].choices.push(...choices);
  const turn=(id,...choices)=>{S[id].choices=choices;delete S[id].next;};
  const tune=(id,i,delta)=>{S[id].choices[i].delta=delta;};
  // The protagonist can be interested in someone while still keeping their own time and boundaries.
  for(const [id,i,delta] of [
    ["prologue",1,{trust:2}],["prologue",2,{}],["race",2,{comfort:1}],["nextday",2,{trust:1}],
    ["school",2,{}],["walk",2,{trust:1}],["cafe",2,{comfort:1}],["dmNight",2,{trust:2}],
    ["rain",1,{trust:2}],["rain",2,{}],["weekend",2,{trust:1}],["thought",2,{comfort:1}],
    ["conflict",2,{trust:1,strain:1}],["repair",2,{strain:1}],["space",2,{}],
    ["hurt",2,{strain:1}],["quiet",2,{}]
  ])tune(id,i,delta);

  reflect("prologue","숙제도 아직 남아 있다. 지금 당장 노는 것만이 관심을 표현하는 방법일까?");
  add("prologue",
    c("숙제 끝나고 20분 정도 같이 놀래?","race",{trust:2,comfort:1},"respect",[y("좋아. 끝내고 편할 때 알려줘!"),n("서로의 시간을 확인한 뒤 약속을 잡았다.")]),
    c("오늘은 게임보다 그냥 잠깐 얘기하고 싶어.","nextday",{comfort:2},"smallTalk",[y("오, 그것도 좋아"),y("오늘 무슨 일 있었는데?")]));

  reflect("race","승부 자체도 재미있지만, 윤서는 왜 이 게임을 그렇게 좋아하는 걸까?");
  add("race",
    c("근데 넌 레이싱에서 뭐가 제일 재밌어?","raceB",{trust:2,comfort:1},"curiosity",[y("아, 난 한 바퀴 준비한 대로 완벽하게 돌았을 때!"),y("그 순간이 진짜 기분 좋아.")]),
    c("이번엔 기록 말고 같이 천천히 달려보자.","raceB",{comfort:3},"sharedPace",[y("오 그거 재밌겠다. 경쟁 안 하는 것도 나쁘지 않지.","happy")]));
  turn("raceB",
    c("오늘 네가 가장 재밌었던 코너가 어디였어?","carPhoto",{trust:1,comfort:1},"trackTalk",[y("마지막 코너! 딱 맞았을 때 기분 좋았어.")]),
    c("나 오늘 실수 많이 했지만 재밌었어.","carPhoto",{affection:1,comfort:2},"sharedJoy",[y("나도ㅋㅋ 기록은 나중에 다시 내자.")]),
    c("내일 일정 있어서 먼저 잘게. 다음에 또 하자.","carPhoto",{trust:1},"respect",[y("응, 잘 자. 내일 봐!")]));

  reflect("nextday","약속을 잡는 게 기쁠 때도 있지만, 내가 편한 시간과 상대가 편한 시간은 다를 수 있다.");
  add("nextday",
    c("점심은 조금 어렵고 방과 후 잠깐 어때?","carPhoto",{trust:2},"respect",[y("응. 시간 맞으면 그렇게 하자.")]),
    c("오늘은 네가 먼저 하고 싶은 거 정해봐.","carPhoto",{comfort:1,trust:1},"curiosity",[y("음... 아직 모르겠어. 생각해 볼게!")]));

  // These preferences belong to the fictional character in the game only.
  S.carPhoto.lines.splice(S.carPhoto.lines.length-1,0,
    y("근데 내 최애는 포르쉐 911 GT3야"),p("그 차 좋아하는 이유 있어?"),y("그냥 자연흡기 엔진 소리가 너무 좋더라"),
    y("서킷은 스파 프랑코샹!"),y("오 루주 올라가는 느낌이 좋아서 ㅋㅋ"),p("아 기억해둘게."));
  S.carPhoto.learns=["learnedCar","learnedTrack"];
  reflect("carPhoto","내가 좋아하는 것과 같은 이유로 윤서도 그 차를 좋아할 거라고 생각했지만, 이유는 조금 달랐다.");
  turn("carPhoto",
    c("엔진 소리 중에 특히 어떤 느낌이 좋아?","school",{trust:2,comfort:1},"carDetail",[y("고회전 올라갈 때! 기계적인 소리가 되게 좋음"),y("다음에 영상 하나 보여줄게")]),
    c("좋아하는 차가 생긴 계기가 있었어?","school",{trust:2},"carDetail",[y("예전에 서킷 영상 보다가 알게 됐어"),y("그때부터 계속 관심 갔지")]),
    c("나는 다른 차가 더 좋은데 네 취향도 이해돼.","school",{comfort:2},"differentTaste",[y("그치ㅋㅋ 사람마다 다르니까!"),y("네가 좋아하는 차도 나중에 보여줘")]),
    c("오케이! 오늘은 좀 피곤해서 나중에 더 얘기하자.","school",{trust:1},"respect",[y("ㅇㅋㅇㅋ 잘 쉬어!")]));

  reflect("school","윤서가 즐거워하는 이유가 뭔지 알고 싶기도 하고, 나도 내 이야기를 하고 싶다.");
  add("school",
    c("이 영상은 어떤 부분이 제일 웃겼어?","library",{trust:1,comfort:2},"noticeHumor",[y("여기! 이 표정이랑 타이밍이 완벽하잖아ㅋㅋ")]),
    c("나도 오늘 너한테 보여주고 싶은 게 있어.","library",{comfort:3},"mutualShare",[y("오 뭐야? 빨리 보여줘!","happy")]));
  reflect("library","같이 있다고 해서 반드시 계속 이야기를 해야 하는 건 아닐지도 모른다.");
  turn("library",
    c("각자 하던 거 계속하자. 끝나면 같이 나가자.","studyBreak",{comfort:2,trust:1},"quietTogether",[y("좋아. 근데 나 졸면 깨워줘.","happy")]),
    c("너 오늘 뭐 공부하는지 궁금해.","studyBreak",{trust:1},"studyAsk",[y("지금은 수학. 여기 부분이 조금 헷갈려.")]),
    c("먼저 집에 갈게. 남은 공부 잘해.","studyBreak",{trust:1},"respect",[y("응, 내일 봐!")]));
  reflect("studyBreak","정답을 바로 알려 주는 게 도움이 될까, 윤서가 직접 풀도록 기다리는 게 좋을까?");
  turn("studyBreak",
    c("힌트부터 줄게. 네 방식으로 한번 생각해 봐.","walk",{trust:2},"studyMutual",[y("오 좋다. 내가 한번 풀어볼게.")]),
    c("내가 풀었던 방법을 보여줄게. 다르면 같이 비교하자.","walk",{comfort:2,trust:1},"studyMutual",[y("응! 서로 방식 비교하는 거 괜찮네.")]),
    c("지금은 나도 막혔어. 선생님께 같이 물어보자.","walk",{trust:2},"honestLearning",[y("그게 더 빠르겠다ㅋㅋ 같이 가자.")]));

  reflect("walk","돌아가는 길을 제안한 이유가 산책인지, 대화하고 싶은 건지 굳이 단정할 필요는 없다.");
  add("walk",
    c("좋아. 너 오늘 가보고 싶었던 곳 있어?","cafe",{trust:2,comfort:1},"walk",[y("저기 골목에 작은 카페 있던데! 한번 볼래?")]),
    c("오늘은 집에 일찍 가야 해. 대신 다음에 내가 먼저 물어볼게.","musicChat",{trust:2},"respect",[y("좋아! 일찍 가야 하면 어쩔 수 없지.")]));

  S.cafe.lines.splice(7,0,y("난 복숭아 아이스티가 제일 무난하게 좋더라. 오늘은 다른 거 먹어보려고!"));
  S.cafe.learns=["learnedDrink"];
  reflect("cafe","기쁜 말이지만, 바로 특별한 의미라고 생각하지 않아도 된다. 어떤 이야기를 듣고 싶은지 내가 먼저 정할 수 있을까?");
  add("cafe",
    c("어떤 순간에 그렇게 편하다고 느꼈어?","musicChat",{trust:3},"cafeDetail",[y("아, 말하다가 멈춰도 어색하지 않은 거?"),y("그냥 내가 하고 싶은 얘기를 해도 괜찮은 느낌.")]),
    c("나도 편해. 그래도 혼자 있고 싶은 날은 편하게 말해줘.","musicChat",{trust:3,comfort:1},"respect",[y("좋아. 너도 그런 날 있으면 말해.","happy")]));
  S.musicChat.learns=["learnedMusic"];
  reflect("musicChat","노래를 추천하는 건 쉽다. 그런데 그 사람이 어떤 부분에서 마음이 움직였는지 듣는 건 다른 일이다.");
  turn("musicChat",
    c("마지막 부분에서 정확히 뭐가 좋았어?","dmNight",{trust:2,comfort:1},"musicDetail",[y("처음엔 조용하다가 마지막에 확 펼쳐지는 느낌"),y("그게 뭔가 좋더라")]),
    c("좋아했다니 다행이야. 네 추천도 꼭 듣고 싶어.","dmNight",{comfort:2,affection:1},"musicShare",[y("ㅇㅋ! 내일 하나 보내줄게")]),
    c("나는 가사 쪽이 좋았어. 네 감상이랑 좀 다르네.","dmNight",{comfort:2},"differentTaste",[y("오 그러네. 사람마다 듣는 포인트가 다르구나ㅋㅋ")]),
    c("오늘은 여기까지 듣고 쉬어야겠다. 내일 얘기하자.","dmNight",{trust:1},"respect",[y("응! 잘 쉬어")]));

  reflect("dmNight","지금은 피곤하다. 그래도 마음에 걸리는 게 있다. 내가 무리하지 않고 이야기를 들어줄 방법이 있을까?");
  add("dmNight",
    c("나 조금 피곤한데 10분은 괜찮아. 어떤 얘기부터 할래?","afterSchool",{trust:3,comfort:1},"late",[y("10분이면 충분해 ㅋㅋ"),y("오늘 있었던 일 하나만 얘기할게")]),
    c("지금은 길게 못 듣지만 내일 점심에 만나서 듣고 싶어.","afterSchool",{trust:3},"followUp",[y("좋아. 내일 얘기하자"),y("너도 푹 자!")]));

  turn("afterSchool",
    c("고마워. 근데 네가 어떻게 찾았어?","vending",{comfort:1,trust:1},"noticeHelp",[y("책상 옮기다가 발견했어. 딱 네 거 같더라.")]),
    c("네가 챙겨줘서 정말 다행이야. 덕분에 살았다.","vending",{affection:1,trust:1},"gratitude",[y("ㅋㅋ 다음부터 잘 챙기는 걸로!")]),
    c("나중에 네가 필요한 것도 있으면 말해 줘.","vending",{trust:1},"mutualCare",[y("오케이. 서로 도와주는 거지.")]));
  reflect("vending","지난번 카페에서 무슨 음료를 좋아한다고 했었지? 확실하지 않다면 물어봐도 괜찮다.");
  turn("vending",
    c("오늘 마시고 싶은 게 어떤 쪽이야?","rain",{trust:2},"curiosity",[y("음, 시원하고 달달한 거! 그걸로 볼래.")]),
    c("레몬에이드 같은 거 어때?","rain",{comfort:1},"drinkSuggest",[y("오 상큼한 것도 좋지. 좀 고민해 볼게.")]),
    c("복숭아 아이스티 어때?","rain",{affection:2,trust:1,comfort:1},"rememberDrink",[y("엥 그거 좋아한다고 말한 거 기억했어?ㅋㅋ"),y("오늘은 그거 먹을까!","happy")],"learnedDrink"),
    c("딸기 우유 괜찮을 것 같은데.","rain",{comfort:1},"drinkSuggest",[y("가끔 먹으면 맛있지. 오늘은 차 종류도 고민 중이야.")]),
    c("너 고를 때까지 나는 옆에서 기다릴게.","rain",{comfort:2},"quietTogether",[y("중대한 결정이니까 조금만 기다려ㅋㅋ","happy")]));

  reflect("rain","같은 우산을 쓰는 것만이 유일한 선택은 아니다. 둘 다 편하게 갈 수 있는 방법을 생각해 보자.");
  add("rain",
    c("우산 작아 보이는데 버스 정류장까지 같이 가면 어때?","rainB",{trust:2,comfort:1},"rain",[y("오 그 정도면 괜찮겠다. 같이 가자!")]),
    c("혹시 네가 빨리 가야 하는 거면 먼저 가도 돼. 난 기다릴 수 있어.","rainFollow",{trust:2},"respect",[y("고마워. 오늘은 약속 있어서 먼저 갈게. 나중에 봐!")]));
  turn("rainB",
    c("비 싫어한다고 했는데 어떤 점이 제일 별로야?","rainFollow",{trust:2},"rainDetail",[y("신발 젖는 거랑 길 미끄러운 거! 그게 싫어.")]),
    c("지금은 그냥 이 소리 들으면서 걸어도 좋겠다.","rainFollow",{comfort:2,spark:1},"quietTogether",[y("응. 나도 그렇게 생각했어.","shy")]),
    c("다음엔 둘 다 우산 챙겼는지 확인하자.","rainFollow",{trust:1},"rememberRain",[y("ㅋㅋ 좋다. 서로 잊지 말자.")]));

  // First delayed memory check: the track was mentioned on DAY 5.
  const trackMemory={chapter:3,day:45,loc:"저녁, 레이싱 약속",theme:"dm",dm:true,lines:[
    n("며칠 뒤 윤서에게 온라인 레이싱을 하자는 연락이 왔다."),y("오늘 시간 좀 남는데 같이 한 바퀴 돌래?"),
    p("좋아. 어디 달릴까?"),y("음 너가 하나 골라봐 ㅋㅋ"),n("전에 좋아하는 서킷을 말해줬던 것 같은데. 뭐였더라?")
  ],choices:[
    c("몬차 어때? 빠르게 달리는 게 재밌으니까.","weekend",{comfort:1},"tryMonza",[y("오 몬차도 좋아. 오늘은 거기 가볼까?")]),
    c("스즈카는 어때? 코너가 재미있잖아.","weekend",{comfort:1},"trySuzuka",[y("스즈카 괜찮지! 오늘 한번 해보자")]),
    c("스파 프랑코샹으로 할까?","weekend",{affection:2,comfort:2,trust:1},"rememberTrack",[y("헐 거기 내가 좋아한다고 했던 거 기억했어?"),y("좋아 스파 가자!!")],"learnedTrack"),
    c("뉘르부르크링 어때? 긴 코스로 가보자.","weekend",{comfort:1},"tryRing",[y("오 좋지! 오늘 여유 있으면 가볼까?")]),
    c("오늘 네가 달리고 싶은 곳은 어디야?","weekend",{trust:2},"currentPreference",[y("오늘은 스파 가고 싶어. 그쪽 괜찮아?"),n("좋아하는 것이 항상 같은 것은 아니니까 직접 물어보는 것도 괜찮다.")]),
    c("난 오늘 쉬고 싶어. 다음에 같이 하자.","weekend",{trust:1},"respect",[y("ㅇㅋ! 다음에 시간 맞을 때 하자")])
  ]};
  S.trackMemory=trackMemory;
  reflect("rainFollow","약속을 잡기 전, 둘이 무엇을 하고 싶은지 먼저 확인해볼까?");
  turn("rainFollow",
    c("주말에 네가 가보고 싶은 곳 있어?","trackMemory",{trust:1},"curiosity",[y("공원 쪽 작은 가게 구경해보고 싶어!")]),
    c("난 시간은 되는데 오래는 못 있어. 시간 먼저 정하자.","trackMemory",{trust:2},"respect",[y("좋아. 둘 다 편한 시간으로!")]),
    c("나도 어디든 좋지만 날씨랑 일정 보고 정하자.","trackMemory",{comfort:1},"sharedPlan",[y("ㅇㅋ! 나도 일정 확인해볼게")]));

  reflect("weekend","내가 직접 고르는 것도 좋고, 윤서가 원하는 걸 알아보는 것도 좋다. 서로 다른 취향을 함께 즐길 방법은 없을까?");
  add("weekend",
    c("서로 먹고 싶은 거 하나씩 말하고 중간 지점 찾자.","weekendPhoto",{trust:2,comfort:1},"mutualPlan",[y("오 괜찮다! 그럼 나부터 말할게.")]),
    c("오늘은 가볍게 가까운 데만 둘러보는 건 어때?","weekendPhoto",{trust:1,comfort:1},"sharedPace",[y("좋아! 부담 없이 놀다 가자.")]));
  reflect("weekendPhoto","사진은 같은 순간을 담았지만 우리는 그 순간을 다르게 기억할 수도 있다.");
  turn("weekendPhoto",
    c("너한테 그날 가장 기억에 남는 순간은 뭐였어?","thought",{trust:2,spark:1},"memoryStory",[y("음... 계획 없이 걷다가 웃었던 거! 그게 제일 기억나.")]),
    c("내가 기억하는 순간은 네가 사진 못 찍는다고 웃던 때야.","thought",{comfort:2,affection:1},"sharedMemory",[y("아 그거ㅋㅋ 왜 그런 것만 기억하는데!","happy")]),
    c("그 사진 언제 한번 같이 다시 보자.","thought",{comfort:1},"sharedMemory",[y("좋아. 다음에 보여줄게.")]));

  reflect("thought","윤서가 자주 만난다는 말을 꺼냈다. 하지만 그 말에 내가 원하는 의미를 마음대로 붙여도 될까?");
  add("thought",
    c("나도 재밌어. 너한테도 지금 지내는 방식이 편해?","festivalPrep",{trust:3,affection:1},"honest",[y("응. 서로 부담 없이 만나서 좋음"),y("그게 오래 갔으면 좋겠어")]),
    c("나도 네가 궁금해지는 때가 많아졌어. 천천히 알아가자.","festivalPrep",{trust:2,spark:2},"warm",[y("뭐야 오늘 말 예쁘게 한다ㅋㅋ"),y("좋아. 천천히!")]));
  reflect("festivalPrep","도와주고 싶어도 윤서가 맡은 일을 전부 대신하는 게 꼭 좋은 건 아닐 수 있다.");
  turn("festivalPrep",
    c("어느 부분을 도와주면 제일 편할까?","festivalDay",{trust:2},"askHelp",[y("글자 위치 맞춰줄 수 있어? 그러면 내가 붙일게.")]),
    c("나도 해야 할 일이 있어서 15분 정도 도와줄게.","festivalDay",{trust:2},"respect",[y("고마워! 그 정도면 충분해.")]),
    c("각자 잘하는 부분을 나눠서 해보자.","festivalDay",{comfort:2},"studyMutual",[y("오 좋아. 서로 시간 아끼자!")]));
  turn("festivalDay",
    c("아까부터 바빴지. 쉬었다 갈래?","conflict",{trust:2},"noticeTired",[y("조금 쉬면 좋겠네. 고마워.")]),
    c("다른 친구들이랑 준비하던 것도 마저 하고 와.","conflict",{trust:2},"respect",[y("응! 끝내고 나중에 보자.")]),
    c("우리 같이 만든 안내판 사진 하나 찍어둘까?","conflict",{comfort:2,spark:1},"festivalMemory",[y("좋다! 그거 오래 기억날 것 같아.")]),
    c("지난번 문제 풀 때처럼 서로 잘하는 거 나눠서 마지막까지 해보자.","conflict",{affection:1,trust:2},"rememberStudy",[y("아 그때 기억나네ㅋㅋ 응, 같이 하자!")],"studyMutual"));

  reflect("conflict","약속이 취소되어 서운하다. 그 감정을 숨길 필요는 없지만, 상대의 사정을 다 안다고 생각해서도 안 된다.");
  add("conflict",
    c("기다리고 있었어서 조금 아쉬워. 네가 괜찮을 때 이야기하자.","repair",{trust:3,strain:0},"repair",[y("응... 이해해줘서 고마워"),y("내가 왜 늦게 말했는지도 설명할게")]),
    c("지금 자세히 말 안 해도 돼. 하지만 다음엔 미리 알려줄 수 있을까?","repair",{trust:3},"repair",[y("맞아. 미리 말했어야 했어"),y("다음엔 그렇게 할게")]),
    c("오늘 못 오는 거 보니까 나랑 약속이 중요하지 않은 거네.","hurt",{strain:5,trust:-2},"assumption",[y("그렇게 단정하는 건 좀 속상해"),y("나중에 얘기하자")]));
  reflect("repair","서운했던 일을 지워 버릴 필요는 없다. 나도 윤서도 서로의 마음을 듣고 다음 약속을 정할 수 있을까?");
  add("repair",
    c("우리 둘 다 바쁠 수 있으니까 다음에는 먼저 일정 확인하자.","timeApart",{trust:3,strain:-2},"repair",[y("응. 그게 좋겠다.")]),
    c("내가 원한 건 무조건 만나는 게 아니라 미리 알려주는 거였어.","timeApart",{trust:3,strain:-2},"honest",[y("알겠어. 네가 무슨 뜻으로 말한 건지 이제 알 것 같아.")]));
  reflect("space","대답을 기다린 시간 동안 나도 내 마음을 생각했다. 다시 만나는 데 서두를 필요는 없다.");
  add("space",
    c("지금은 약속보다 네가 좀 나아졌다니 다행이야.","timeApart",{trust:2},"repair",[y("그 말 고마워. 나중에 둘 다 편할 때 보자")]),
    c("다음에는 우리가 가능한 날을 함께 정해보자.","timeApart",{trust:2,comfort:1},"mutualPlan",[y("좋아! 서로 일정 먼저 보고 정하자")]));
  reflect("hurt","서로 다른 생각을 가질 수 있다. 나는 내가 느낀 감정을 말하면서도 상대의 이야기를 들을 수 있을까?");
  add("hurt",
    c("내가 네 사정을 몰랐어. 지금은 어떻게 생각하는지 듣고 싶어.","timeApart",{trust:3,strain:-3},"repair",[y("고마워. 나도 솔직하게 말할게.")]),
    c("지금은 마음을 차분히 정리하고 내일 다시 말하자.","timeApart",{trust:2,strain:-1},"respect",[y("응. 그때 다시 얘기하자.")]));
  turn("timeApart",
    c("요즘 네가 끝내고 싶었던 일들은 좀 괜찮아졌어?","quiet",{trust:2},"followUp",[y("응! 아직 좀 남았는데 이제는 괜찮아.")]),
    c("나도 요즘 시간이 부족했어. 둘 다 무리하지 말자.","quiet",{trust:2},"mutualCare",[y("맞아. 그렇게 하자.")]),
    c("오늘 기분은 좀 어때?","quiet",{comfort:1,trust:1},"curiosity",[y("오늘은 괜찮아. 날씨도 좋고!")]));
  reflect("quiet","들어주고 싶다. 하지만 답을 강요하거나 내가 듣고 싶은 말을 미리 상상하지 않는 게 더 중요할지도 모른다.");
  add("quiet",
    c("어떤 얘기든 괜찮아. 내가 마음대로 판단하지 않게 노력할게.","lastDM",{trust:3},"listen",[y("고마워. 그럼 생각 정리하고 말할게.")]),
    c("나도 아직 내 마음을 다 모르겠어. 조금 천천히 얘기해 보자.","lastDM",{trust:2,spark:1},"honest",[y("응. 나도 그런 것 같아.")]));

  // Second delayed preference check, weeks after the original DM.
  S.carRecall={chapter:5,day:89,loc:"저녁, 메시지",theme:"dm",dm:true,lines:[
    n("학기가 끝나기 전, 윤서가 차량 사진을 보냈다."),y("요즘 폰 배경화면 바꾸려는데"),y("예쁜 차 사진으로 하고 싶음"),
    p("어떤 차로 할 건데?"),y("아직 못 고름ㅋㅋ"),n("한참 전 얘기했던 차량이 생각났다. 기억이 맞을까?")
  ],choices:[
    c("720S 같은 슈퍼카 사진은 어때?","lastDM",{comfort:1},"carSuggest",[y("오 그것도 예쁘겠다. 후보에 넣어볼게")]),
    c("닛산 GT-R 사진으로 해보는 건 어때?","lastDM",{comfort:1},"carSuggest",[y("오 GT-R 좋지 ㅋㅋ 사진 찾아볼게")]),
    c("포르쉐 911 GT3 사진 어때?","lastDM",{affection:3,trust:1},"rememberCar",[y("와 내가 좋아한다고 했던 거 진짜 기억했어?ㅋㅋ"),y("맞아. GT3로 해볼까!")],"learnedCar"),
    c("너 지금 가장 마음에 드는 사진부터 골라봐.","lastDM",{trust:2},"currentPreference",[y("좋아. 실제 사진 보고 고르는 게 맞겠다!")]),
    c("지난번 말한 차가 생각이 안 나. 다시 알려줄래?","lastDM",{trust:1},"honestMemory",[y("ㅋㅋ 포르쉐 911 GT3!"),y("근데 다른 차들도 좋아해")])
  ]};
  for(const q of S.quiet.choices)q.next="carRecall";
  reflect("lastDM","이번 학기를 돌아보니 기억해둔 이야기보다 더 중요한 것은 그 이야기를 했던 사람이 실제로 어떤 마음이었는지였을까.");
  turn("lastDM",
    c("응. 마지막 날 편하게 얘기하자.","final",{trust:2},"listen",[y("좋아! 그때 봐")]),
    c("나도 하고 싶은 이야기가 있어. 우리 서로 이야기하자.","final",{spark:2,trust:1},"honest",[y("응! 뭔가 조금 긴장되네ㅋㅋ")]),
    c("지난번 노래, 처음 잔잔하게 시작하는 부분이 좋다고 했었나?","final",{comfort:1},"musicRecallAttempt",[y("아 난 마지막에 소리 커지는 부분 좋아했어! 처음도 괜찮긴 했지 ㅋㅋ")],"learnedMusic"),
    c("지난번 노래 마지막에 소리 커지는 부분 있잖아. 오늘 다시 들었어.","final",{affection:2,trust:1},"rememberMusic",[y("헐 내가 그 부분 좋아한다고 했던 거 기억했어?"),y("나도 그 노래 요즘 가끔 듣게 됨")],"learnedMusic"),
    c("마지막 날이라고 뭐든 결정할 필요는 없어. 천천히 이야기하자.","final",{trust:2},"respect",[y("응. 편하게 만나자!")]));

  reflect("final","나는 지금 무엇을 바라는 걸까? 윤서의 마음을 알고 싶은 건지, 내가 원하는 답을 듣고 싶은 건지 구분해야 한다. 어떤 답이든 상대의 마음은 상대의 것이다.");
  add("final",
    c("나는 너를 더 알아가고 싶어. 너는 어떤 관계가 좋을 것 같아?","resolve",{trust:4,spark:3},"openTalk",[y("고마워. 나도 내 마음을 먼저 말해볼게.","shy"),n("둘은 서로의 생각을 하나씩 이야기했다.")]),
    c("아직 내 감정을 정리할 시간이 필요해. 답을 서두르지 말자.","resolve",{trust:2},"silent",[y("응. 그럴 수 있지."),n("둘은 오늘 당장 결론을 내릴 필요는 없다고 생각했다.")]),
    c("지금은 서로의 시간을 위해 조금 거리를 두고 싶어.","resolve",{trust:1},"distanceChoice",[y("...알겠어. 네가 그렇게 느낀 이유도 존중할게."),n("두 사람은 조용히 인사했다.")]));
  S.resolve.lines.push(n("사람에게 관심을 갖는다는 것은 좋아하는 것을 외워 정답을 맞히는 것만은 아니다. 그 사람이 어떤 시간을 보내고 무엇을 소중하게 여기는지 계속 궁금해하고, 달라지는 마음도 존중하는 일이었다."));
})();
