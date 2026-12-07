/* V0.7: everyday scenes, distinct elective routes, and quieter character moments. */
(()=>{
  const S=window.VN_STORY;if(!S)return;
  const y=(text,m="normal")=>["y",text,m],p=text=>["p",text],n=text=>["n",text];
  const C=(text,next,replies,extra={})=>({text,next,replies,delta:{},...extra});
  const E=(id,chapter,day,loc,theme,lines,choices,next,extra={})=>S[id]={chapter,day,loc,theme,lines,choices:choices||null,next,...extra};
  function splice(sources,oldNext,id){for(const source of sources){const a=S[source];if(a.choices)for(const c of a.choices){if(c.next===oldNext)c.next=id;if(c.nextWhen?.target===oldNext)c.nextWhen.target=id;}else if(a.next===oldNext)a.next=id;}}
  function memory(id,title,description){S[id].memory={title,description};}

  E("morningRoutine",1,3,"등굣길, 학교 정문","schoolgate",[
    n("평소보다 조금 일찍 학교에 도착했다. 교문 앞에는 가방을 메고 걸어가는 학생들이 있었다."),y("어? 벌써 왔어?"),p("오늘은 좀 일찍 일어났어."),y("대단하다. 난 알람 세 개 끄고 겨우 일어났는데ㅋㅋ"),n("윤서는 가방을 한쪽 어깨에 고쳐 멨다."),y("아침에 일찍 오니까 학교가 약간 다른 곳 같지 않아?"),p("조용하긴 하네."),y("맞아. 이 시간도 꽤 괜찮은 듯."),n("아무 약속 없이 마주치는 순간이 새로운 일상의 일부가 되었다.")
  ],[
    C("오늘은 같이 교실까지 가자.","carPhoto",[y("좋아! 근데 걸으면서 졸 수도 있음ㅋㅋ")],{delta:{comfort:1}}),
    C("아침에 어떤 걸 할 때 기분이 좋아?","carPhoto",[y("음... 조용히 노래 듣는 거? 그럼 좀 정신 차려.")],{delta:{trust:1},flag:"morningSong"}),
    C("나는 오늘 준비할 게 있어서 먼저 갈게.","carPhoto",[y("ㅇㅋ! 이따 봐.")],{school:{prep:3}})
  ]);splice(["race","raceB","nextday"],"carPhoto","morningRoutine");

  E("lunchPause",1,9,"점심시간, 교실","classroom",[
    n("점심식사를 마치고 돌아오니 교실 한쪽에 창문이 열려 있었다."),y("너 점심 먹었어?"),p("응. 너는?"),y("먹었는데 아직 뭔가 먹고 싶어."),p("금방 먹었잖아."),y("그러니까 문제지ㅋㅋ"),n("윤서는 잠깐 창밖을 바라봤다."),y("너 이런 별거 아닌 얘기 하는 거 안 지겨워?"),n("가끔은 멋진 말을 하기보다 짧은 대화를 나누는 것이 더 편할지도 모른다.")
  ],[
    C("아니. 평소에 무슨 생각하는지 듣는 것도 재밌어.","library",[y("뭐야ㅋㅋ 그럼 내 별말 다 들어야 됨.")],{delta:{comfort:2}}),
    C("별말도 좋지만 너도 내 얘기 들어줘야 돼.","library",[y("당연하지! 오늘 뭐 있었어?")],{delta:{trust:1,comfort:1}}),
    C("나는 조금 조용히 쉬고 싶은데 같이 있어도 괜찮아?","library",[y("응! 나도 잠깐 멍 때릴래.")],{school:{energy:6},delta:{trust:1}})
  ]);splice(["school"],"library","lunchPause");
  E("libraryNotes",1,13,"학교 도서관","library",[
    n("도서관의 창가에는 오후 햇빛이 길게 들어왔다. 윤서는 책을 고르다가 멈춰 섰다."),y("이거 표지는 예쁜데 내용 어떨까?"),p("한번 읽어봐."),y("그냥 표지만 보고 고르면 실패할 확률 높지 않아?"),n("책장을 몇 장 넘겨보는 윤서의 얼굴이 제법 진지했다."),y("나는 한 번 마음에 들면 끝까지 읽는 편이긴 해."),p("어떤 이야기 좋아해?"),y("음... 읽고 나서 계속 생각나는 거."),n("취향은 단순히 제목 하나가 아니라 어떤 감정을 좋아하는지에도 달려 있었다.")
  ],[
    C("어떤 부분이 오래 남는 이야기가 좋아?","studyBreak",[y("인물들이 왜 그렇게 행동했는지 생각할 수 있는 거!")],{delta:{trust:2},flag:"bookDetail"}),
    C("우리 각자 마음에 드는 책 한 권씩 골라보자.","studyBreak",[y("좋다. 서로 추천하면 재밌겠네.")],{delta:{comfort:2},school:{prep:3}}),
    C("나는 오늘 공부할 자료를 찾고 있었어. 같이 둘러볼까?","studyBreak",[y("오케이. 나도 필요한 책 찾아봐야지.")],{school:{prep:7}})
  ]);splice(["library"],"studyBreak","libraryNotes");
  E("afterCafe",2,19,"저녁, 메시지","dm",[
    n("늦은 저녁, 윤서가 잠깐 메시지를 보내왔다."),y("오늘 집 오는 길에 카페 앞 지나감"),p("그래?"),y("지난번에는 시간 진짜 빨리 갔던 듯"),y("별거 안 했는데ㅋㅋ"),p("그러게."),n("화면 위로 새로운 메시지가 올라왔다."),y("다음에도 시간 맞으면 어디든 같이 가보자"),n("기억에 남는 순간은 반드시 거창한 장소에서 시작되지는 않는다.")
  ],[
    C("좋아. 다음에는 네가 가보고 싶은 데도 알려줘.","musicChat",[y("ㅇㅋ! 나중에 찾아볼게")],{delta:{trust:1}}),
    C("다음엔 복숭아 아이스티 있는 곳도 찾아보자.","musicChat",[y("헐 그거 기억했네ㅋㅋ 나쁘지 않다!")],{requires:"learnedDrink",delta:{affection:1},flag:"rememberDrink"}),
    C("이번 주는 조금 바쁠 것 같아. 다음 주에 얘기하자.","musicChat",[y("응! 편할 때 알려줘")],{school:{energy:5},delta:{trust:1}})
  ],null,{dm:true});splice(["cafe"],"musicChat","afterCafe");
  E("clubNotice",2,24,"동아리 활동 안내, 복도","hallway",[
    n("복도 벽에는 짧은 동아리 체험 안내가 붙어 있었다."),y("이거 봐. 이번 주에 체험할 수 있대."),p("뭐 할 생각이야?"),y("음, 만들거나 체험할 수 있는 것도 재밌어 보여."),n("한정된 시간 안에 어떤 활동을 경험할지 선택해야 했다."),y("같은 거 꼭 안 해도 돼. 다녀와서 얘기하면 되잖아.")
  ],[
    C("영상이나 사진 만드는 체험에 가볼래.","clubMedia",[y("오 멋지다. 결과 나오면 보여줘!")],{flag:"clubCreative"}),
    C("도서실의 책 소개 활동을 해보고 싶어.","clubReading",[y("오, 어떤 책 소개하는지 궁금하다.")],{school:{prep:5}}),
    C("운동 체험을 해보고 싶어.","clubMove",[y("좋다! 너무 무리하지 말고.")],{school:{sport:10,energy:-4}}),
    C("오늘은 동아리보다 쉬거나 공부할 시간이 필요해.","dmNight",[y("응. 꼭 다 참가해야 하는 건 아니지.")],{school:{energy:9,prep:3}})
  ]);splice(["musicChat"],"dmNight","clubNotice");
  E("clubMedia",2,25,"미디어 동아리 체험실","clubroom",[
    n("짧은 영상 하나를 만드는 활동이었다. 카메라를 잡자 평소와 다르게 사물이 보이기 시작했다."),n("빛이 들어오는 방향과 소리가 어디에서 들리는지 관찰했다."),y("오, 보여줘!"),p("아직 별거 아닌데."),y("그래도 직접 만든 거잖아."),n("완성도뿐 아니라 누군가가 어떤 시선으로 세상을 바라보는지도 볼 수 있었다.")
  ],[
    C("내가 마음에 들었던 장면을 보여준다.","dmNight",[y("와 이거 분위기 좋다!")],{delta:{comfort:2},flag:"creativeMemory"}),
    C("다음에 네가 찍고 싶은 장면도 같이 생각해 보자.","dmNight",[y("오 좋아. 나도 해보고 싶어!")],{delta:{trust:1}})
  ]);
  E("clubReading",2,25,"도서관, 책 소개 활동","library",[
    n("책을 읽는 이유가 모두 같지는 않았다. 좋아하는 인물을 소개하는 학생도, 새로 알게 된 사실을 말하는 학생도 있었다."),y("오늘 뭐 했어?"),p("책 소개하는 활동."),y("오 무슨 책 소개했는데?"),n("너는 오늘 가장 생각에 남았던 부분을 얘기했다."),y("다음에 나도 읽어볼까 봐.")
  ],[
    C("왜 그 이야기가 마음에 남았는지 설명한다.","dmNight",[y("아, 네가 그렇게 생각했구나.")],{delta:{trust:1},school:{prep:4}}),
    C("윤서에게도 추천하고 싶은 책이 있는지 물어본다.","dmNight",[y("있어! 다음에 찾아서 알려줄게.")],{delta:{comfort:1},flag:"bookDetail"})
  ]);
  E("clubMove",2,25,"체육관, 스포츠 체험","gym",[
    n("체육관 바닥의 발소리가 울렸다. 새로운 종목에서는 잘되는 것보다 어려운 것이 많았다."),n("반복할 때마다 작은 감각이 달라졌다."),y("오늘 많이 움직였지?"),p("응. 생각보다 힘들더라."),y("ㅋㅋ 고생했네. 그래도 재밌었어?"),n("새로운 경험에서 어떤 것을 느꼈는지 떠올려본다.")
  ],[
    C("못하던 게 조금씩 나아지는 게 재밌었어.","dmNight",[y("그거 진짜 좋은 느낌이지!")],{school:{sport:7},delta:{comfort:1}}),
    C("오늘은 피곤한데, 그래도 해보길 잘했어.","dmNight",[y("그럼 오늘은 푹 쉬어!")],{school:{energy:12}})
  ]);
  E("examWait",2,31,"시험 결과 기다리는 날, 교실","classroom",[
    n("시험은 끝났지만 결과는 아직 알 수 없었다."),y("나 어제 그 문제 계속 생각남."),p("나도 한 문제 생각났어."),y("괜히 답 찾아봤는데 더 헷갈려ㅋㅋ"),n("이미 끝난 시험을 되짚을 수도 있지만, 지금 할 수 있는 것은 한정되어 있었다."),y("너는 결과 기다릴 때 뭐 해?")
  ],[
    C("일단 잘 쉬고 결과 나오면 차분하게 확인해.","examReviewOne",[y("그게 낫겠다. 지금 더 생각해도 안 바뀌니까.")],{school:{energy:12}}),
    C("어려웠던 것만 적어두고 다음 시험을 준비해.","examReviewOne",[y("오. 다음에 복습하기 좋겠다.")],{school:{prep:6}}),
    C("오늘은 시험 말고 좋아하는 일에 시간을 쓰자.","examReviewOne",[y("좋다! 잠깐 기분 전환하자.")],{delta:{comfort:1},school:{energy:10}})
  ]);splice(["examOne"],"examReviewOne","examWait");
  E("hallwayErrand",2,36,"방과 후, 학교 복도","hallway",[
    n("교실에서 나올 때 윤서가 쌓인 자료를 들고 있었다."),y("아 이거 어디로 가져가야 하지?"),p("선생님이 말해주지 않았어?"),y("말해준 것 같은데 기억이 안 나ㅋㅋ"),n("도와줄 기회였지만 어떤 도움이 필요한지는 직접 물어보는 편이 낫다."),y("너 혹시 바빠?")
  ],[
    C("시간 괜찮아. 어디까지 같이 가져갈까?","rain",[y("고마워! 저기 복도 끝까지만.")],{delta:{trust:2}}),
    C("직접 확인할 수 있게 선생님께 여쭤 보자.","rain",[y("오 좋다. 괜히 틀린 데 갖다 놓으면 안 되지.")],{delta:{trust:1}}),
    C("나 할 일이 있어서 먼저 갈게. 다음에 도울게.","rain",[y("응! 괜찮아. 나도 금방 할 수 있어.")],{school:{prep:5}})
  ]);splice(["vending"],"rain","hallwayErrand");
  E("weekendCheck",3,42,"주말 일정, 메시지","dm",[
    n("주말 계획을 정하자는 이야기가 다시 나왔다."),y("너 이번 주말 몇 시쯤 시간 돼?"),p("아직 확인 중."),y("나 오전에는 할 일 있어서 오후가 좋아"),p("알겠어."),n("대화는 약속을 정하는 작은 일이지만 서로의 상황을 알아가는 기회이기도 했다."),y("너도 편한 시간 말해줘!")
  ],[
    C("오후에 가능한 시간을 확인해서 알려줄게.","trackMemory",[y("좋아! 시간 맞으면 보자.")],{delta:{trust:1}}),
    C("내가 오후에 두 시간 정도 가능해. 짧게 만나도 괜찮아?","trackMemory",[y("응, 충분하지!")],{delta:{comfort:1}}),
    C("일정이 아직 확실하지 않아. 미리 약속을 정하지 말자.","trackMemory",[y("ㅇㅋ. 확실할 때 정하는 게 좋지")],{school:{energy:5}})
  ],null,{dm:true});splice(["rainFollow"],"trackMemory","weekendCheck");
  E("raceReplay",3,47,"온라인 레이싱, 기록 이야기","racing",[
    n("지난 경주의 기록을 다시 보게 되었다."),y("봐봐 나 이 코너 조금 빨라졌어."),p("어디?"),y("여기 진입할 때! 예전에는 너무 늦게 들어갔거든."),n("윤서에게 좋아하는 취미는 단순한 결과 이상의 의미가 있었다."),y("이렇게 조금씩 나아지는 게 진짜 재밌더라."),p("그렇구나."),n("너도 결과보다 어떤 과정이 좋았는지 생각해본다.")
  ],[
    C("그 과정이 재밌다는 말 이해돼. 어떤 부분부터 연습했어?","weekend",[y("일단 타이밍부터 맞춰봤어! 다음에 보여줄게.")],{delta:{trust:2}}),
    C("스파에서 좋아했던 구간도 다시 달려보면 좋겠다.","weekend",[y("오 거기 기억했어? 다음에 한번 가보자!")],{requires:"learnedTrack",delta:{affection:1},flag:"rememberTrack"}),
    C("나도 내가 좋아하는 분야에서 그런 경험이 있었어.","weekend",[y("오! 무슨 경험인데?")],{delta:{comfort:2}})
  ]);splice(["trackMemory"],"weekend","raceReplay");
  E("bookstoreStop",3,55,"골목의 소형 서점","bookstore",[
    n("집으로 가는 길에 작은 서점이 있었다. 윤서는 창문에 진열된 책을 보고 걸음을 멈췄다."),y("여기 예쁘다."),p("그러게. 들어가볼래?"),y("잠깐만 둘러보고 싶어."),n("문을 열자 책과 종이 냄새가 잔잔하게 퍼졌다."),y("이런 데 있으면 시간이 느리게 가는 것 같아."),n("서로 다른 책장으로 향했다가 다시 만났다."),y("너 뭐 골랐어?")
  ],[
    C("내가 고른 책을 보여주고 윤서의 선택도 물어본다.","thought",[y("오 그거 재밌어 보이는데? 나는 이거!")],{delta:{comfort:2}}),
    C("전에 읽고 오래 생각나는 이야기가 좋다고 했지. 이런 책은 어때?","thought",[y("헐 기억했네? 한번 펼쳐봐야겠다.")],{requires:"bookDetail",delta:{affection:1},flag:"rememberBook"}),
    C("오늘은 구경만 하고 나중에 다시 오자.","thought",[y("좋아. 다음에 시간 많을 때!")],{school:{energy:5}})
  ]);splice(["weekendPhoto"],"thought","bookstoreStop");
  E("festivalClean",3,65,"행사 후 정리, 강당","auditorium",[
    n("행사가 끝난 강당에는 의자와 종이, 정리해야 할 물건이 남아 있었다."),y("와 끝나고 정리하니까 진짜 행사 끝난 게 실감 난다."),p("그러게."),y("내가 만든 것도 버리려니까 뭔가 아깝네."),n("윤서는 안내판의 모서리를 살짝 쓰다듬었다."),y("그래도 사진 찍어놨으니까 됐지."),n("완성된 결과보다 같이 준비했던 시간에 더 마음이 남을 수 있다.")
  ],[
    C("잘 마무리했으니 같이 정리하고 끝내자.","conflict",[y("좋아. 깔끔하게 하고 가자!")],{delta:{trust:1},school:{energy:-3}}),
    C("어떤 순간이 제일 즐거웠는지 물어본다.","conflict",[y("다 같이 웃던 때! 그런 게 제일 기억나.")],{delta:{trust:1},flag:"festivalMemory"}),
    C("지금 지쳤다면 먼저 쉬어도 괜찮아.","conflict",[y("고마워. 조금만 더 하고 쉴게.")],{delta:{comfort:1}})
  ]);splice(["festivalDay"],"conflict","festivalClean");
  E("postExamMessage",4,78,"저녁, 메시지","dm",[
    n("시험과 약속 문제로 바빴던 며칠이 지나갔다."),y("요즘 좀 정신없었지"),p("응, 그런 것 같아."),y("근데 시험 끝나니까 조금 살 것 같아"),y("너도 괜찮아?"),n("서로가 생각했던 것과 느꼈던 것이 같지는 않을 수 있다."),p("응. 조금씩 정리되는 중이야."),y("다행이다. 우리 무리하지 말자.")
  ],[
    C("지금 네가 가장 하고 싶은 일은 뭐야?","quiet",[y("일단 잠 좀 실컷 자고 싶음ㅋㅋ")],{delta:{trust:1}}),
    C("나도 며칠은 내 일정 정리하고 싶어.","quiet",[y("ㅇㅋ 각자 잘 정리하고 얘기하자")],{school:{prep:4,energy:8}}),
    C("결과보다 지금 서로 괜찮은지가 더 중요하네.","quiet",[y("맞아. 그렇게 생각해줘서 고마워")],{delta:{trust:2}})
  ],null,{dm:true});splice(["timeApart"],"quiet","postExamMessage");
  E("classNotes",4,85,"방과 후, 도서관","library",[
    n("지난 단원의 필기를 정리하며 책장을 넘겼다. 윤서는 다른 책상에서 노트를 뒤적이고 있었다."),y("어? 너 그 자료 있어?"),p("응. 여기 있어."),y("고마워! 나 이 부분 놓쳤거든."),n("윤서는 필요한 부분을 확인하고 노트를 다시 돌려주었다."),y("나도 네가 필요한 거 있으면 알려줄게."),n("도움을 주고받는 관계가 당연한 의무처럼 느껴지지 않도록 작은 고마움을 표현한다.")
  ],[
    C("나도 헷갈리는 부분 있어. 같이 확인해보자.","carRecall",[y("좋아! 서로 설명해보자.")],{school:{prep:8},delta:{trust:1}}),
    C("그 자료 잘 활용하고, 모르는 건 편하게 물어봐.","carRecall",[y("응 고마워!")],{delta:{comfort:1}}),
    C("나는 먼저 할 일이 있어서 가볼게. 필요한 건 사진 보내줄게.","carRecall",[y("ㅇㅋ! 다음에 봐.")],{school:{prep:4}})
  ]);splice(["quiet"],"carRecall","classNotes");
  E("firstTermAfternoon",5,92,"해 질 무렵, 학교 옥상","rooftop",[
    n("학기 마지막 주를 앞두고 잠깐 옥상에 올라갔다. 아직 해가 다 지지 않았다."),y("하늘 색 되게 예쁘다."),p("그러네."),y("처음 학교 왔을 때도 이렇게 보였나?"),n("그동안 서로의 시간을 얼마나 자주 알아차렸는지 생각했다."),y("아직 할 거 남았지만 방학 가까워지니까 좋기도 하고 아쉽기도 해."),n("아쉬운 마음을 꼭 없애야 하는 것은 아니었다.")
  ],[
    C("너한테 이번 학기 기억나는 일은 뭐였어?","lastDM",[y("음, 그냥 편하게 같이 얘기한 날들이 제일 기억나.")],{delta:{trust:1,comfort:1}}),
    C("나는 우리가 학교에서 같이 웃었던 순간들이 좋았어.","lastDM",[y("ㅋㅋ 그러게. 별거 아닌 일도 많았는데.")],{delta:{affection:1}}),
    C("방학에는 각자 하고 싶은 걸 많이 해보자.","lastDM",[y("응! 각자 재밌게 보내고 또 얘기하자.")],{delta:{trust:1},school:{energy:5}})
  ]);splice(["carRecall"],"lastDM","firstTermAfternoon");
  E("newDistance",6,102,"다음 날, 낮의 메시지","dm",[
    n("오래전에는 답장을 받는 것만으로도 조금 들뜨곤 했다. 이제는 그 마음도 달라질 수 있다는 것을 알게 됐다."),y("어제 얘기하고 오늘은 좀 이상하더라"),p("어떤 느낌인데?"),y("아 그냥 생각이 좀 많았어"),y("근데 어쨌든 남은 학교생활 잘 보내고 싶어"),n("어제의 관계 확인이 오늘의 모든 일상을 바꾸는 것은 아니었다.")
  ],[
    C("연인이라도 서로 편하게 지내는 게 좋겠어.","breakDM",[y("응! 너무 갑자기 다 바꿀 필요는 없지")],{requiresStatus:"dating",delta:{trust:2}}),
    C("친구로서도 앞으로 이런 이야기 편하게 나누자.","breakDM",[y("좋아. 친구인 건 계속 변하지 않으니까")],{requiresStatus:"friends",delta:{comfort:2}}),
    C("천천히 지내면서 생각을 더 해보자.","breakDM",[y("응 그렇게 하자")],{requiresStatus:"undecided",delta:{trust:1}}),
    C("각자의 시간이 필요하다면 그것도 괜찮아.","breakDM",[y("고마워. 서로 잘 지내자")],{school:{energy:5}})
  ],null,{dm:true});splice(["resolve","midDating","midFriends","midWait","midDistance"],"breakDM","newDistance");
  E("holidayDay",6,109,"여름방학, 오후의 공원","park",[
    n("방학 중의 공원에는 평일인데도 산책하는 사람들이 여럿이었다."),n("학교에 없으니 스스로 정할 수 있는 시간이 많아졌다."),y("방학 시작하고 뭐 했어?"),p("조금 하고 싶은 것들이 있었어."),y("나도! 근데 생각보다 할 일 없이 보내는 시간도 좋더라."),n("서로의 방학은 같은 모양일 필요가 없었다.")
  ],[
    C("하고 싶었던 취미를 좀 더 발전시켜보고 싶어.","vacation",[y("좋다! 나중에 어떻게 됐는지 알려줘.")],{school:{energy:8}}),
    C("새 학기 전에 부족한 과목을 복습하고 싶어.","vacation",[y("오. 무리하지 않는 선에서 하면 좋지.")],{school:{prep:8}}),
    C("너는 방학 중에서 어떤 시간이 가장 좋았어?","vacation",[y("아무 계획 없이 음악 들은 날! 그게 좋았어.")],{delta:{trust:1}})
  ]);splice(["breakDM"],"vacation","holidayDay");
  E("termClub",6,121,"2학기 동아리, 학교 특별실","clubroom",[
    n("동아리 시간에 한 해 동안 남은 활동을 계획하기로 했다."),y("마지막 학기라니까 왠지 이번엔 제대로 해보고 싶다."),p("무슨 활동 하고 싶어?"),y("다 같이 뭔가 하나 만드는 거? 나중에 기억에도 남잖아."),n("혼자서 잘하는 것도, 여럿이 각자의 역할을 맡는 것도 다른 경험이었다."),y("너는 뭐 해보고 싶어?")
  ],[
    C("내가 잘하는 걸 활용해서 조원들을 돕고 싶어.","libraryVolunteer",[y("좋다! 필요한 부분 정해서 해보자.")],{school:{prep:6},delta:{trust:1}}),
    C("우리 각자 한 가지씩 새로운 활동을 해보자.","libraryVolunteer",[y("좋지! 해보고 어땠는지도 얘기하자.")],{delta:{comfort:1},flag:"clubExperience"}),
    C("이번 학기에는 공부 시간을 우선하고 싶어.","libraryVolunteer",[y("응. 계획 잘 맞춰서 하자.")],{school:{prep:9}})
  ]);splice(["newTerm"],"sportsNotice","termClub");
  E("libraryVolunteer",6,124,"도서관, 책 정리","library",[
    n("도서관에서 잠시 책을 정리하는 일을 도왔다. 자주 읽히는 책과 오래된 책은 서로 다른 자리에 놓였다."),y("나 이렇게 책 정리하는 거 처음 해본다."),p("은근 할 게 많네."),y("누가 계속 정리해줬으니까 우리가 읽을 수 있었던 거겠지."),n("평소에 눈에 띄지 않았던 사람들의 일을 생각하게 됐다."),y("다 끝나면 잠깐 쉬자!")
  ],[
    C("빠진 책이 없는지 함께 확인한다.","sportsNotice",[y("좋아. 마지막까지 잘 정리하자.")],{school:{prep:4},delta:{trust:1}}),
    C("서로 담당한 부분을 나눠서 효율적으로 마무리한다.","sportsNotice",[y("응! 금방 끝나겠다.")],{school:{energy:4},delta:{comfort:1}}),
    C("오늘 도와준 사람들에게도 고맙다고 인사한다.","sportsNotice",[n("작은 인사를 나누고 도서관을 나왔다.")],{flag:"gratitude"})
  ]);
  E("practiceBreak",7,141,"체육대회 준비, 체육관","gym",[
    n("며칠 동안 연습과 행사 준비가 이어졌다. 체육관 모퉁이에 앉아 잠깐 쉬었다."),y("아 오늘 진짜 힘들다."),p("많이 했어?"),y("응. 근데 준비 잘되고 있어서 재밌긴 해."),n("몸이 보내는 신호를 무시할 필요는 없었다."),y("너도 괜찮아?")
  ],[
    C("지금은 물 마시고 충분히 쉬자.","sportsEve",[y("좋아. 조금 쉬고 다시 하자.")],{school:{energy:17,sport:4}}),
    C("각자 힘든 부분이 뭔지 확인하고 준비 방법을 바꿔보자.","sportsEve",[y("오 좋다. 필요한 연습만 하자.")],{school:{sport:10,energy:4},delta:{trust:1}}),
    C("나는 오늘 여기까지 할래. 내일 다시 준비할게.","sportsEve",[y("응! 컨디션도 중요하지.")],{school:{energy:13}})
  ]);splice(["relayPractice","teamPractice","supportPractice"],"sportsEve","practiceBreak");
  S.sportsDay.theme="sportsfield";
  E("sportsMoment",7,153,"체육대회 사진, 학교 복도","hallway",[
    n("체육대회 사진이 게시판에 붙었다. 웃으며 뛰는 학생, 응원하는 학생, 물을 건네는 학생이 보였다."),y("어 저기 우리 있다ㅋㅋ"),p("표정 봐."),y("아 진짜 웃기네."),n("처음에는 경기 결과만 보였지만 사진에는 더 많은 순간이 담겨 있었다."),y("다들 진짜 열심히 했구나."),n("다른 사람이 어떤 역할을 했는지 알아차리는 것이 함께한 시간의 의미를 더해주었다.")
  ],[
    C("네가 제일 좋아하는 사진은 어떤 거야?","projectStart",[y("다 같이 웃고 있는 거. 그게 진짜 좋다!")],{delta:{trust:1},flag:"sportsMemory"}),
    C("우리 반 친구들 수고한 순간도 좋게 나왔네.","projectStart",[y("맞아. 경기 안 하는 애들도 많이 도와줬지.")],{delta:{comfort:1},flag:"teamCare"}),
    C("이 사진 한 장 기억해두고 이제 다음 과제 준비하자.","projectStart",[y("앗 맞다 과제...ㅋㅋ")],{school:{prep:6}})
  ]);splice(["sportsAfter"],"projectStart","sportsMoment");
  E("projectResearch",8,163,"학교 도서관, 자료 조사","library",[
    n("발표에 쓸 자료를 찾으려고 도서관에 모였다."),y("이거는 내용이 괜찮은 것 같은데."),p("출처를 한번 확인해보자."),y("아 맞네. 그냥 아무거나 쓰면 안 되지."),n("각자 찾은 자료를 서로 비교하고 필요한 내용만 골랐다."),y("서로 보는 포인트가 달라서 다행이다."),n("다양한 관점은 일을 복잡하게 만들기도 하지만 더 나은 결과로 이어질 수 있다.")
  ],[
    C("자료의 핵심을 서로 설명하고 맞는 내용을 정리한다.","projectConflict",[y("좋아. 왜 필요한지 먼저 말해보자.")],{school:{prep:10},delta:{trust:1}}),
    C("각자 찾은 자료를 나중에 검토할 수 있게 정리해둔다.","projectConflict",[y("응! 그러면 편하겠다.")],{school:{prep:9}}),
    C("지금 필요한 자료만 고르고 잠깐 쉬었다 하자.","projectConflict",[y("좋아. 너무 오래 보면 더 헷갈려ㅋㅋ")],{school:{prep:5,energy:8}})
  ]);splice(["projectStart"],"projectConflict","projectResearch");
  E("projectAfter",8,172,"발표 후, 학교 복도","hallway",[
    n("발표가 끝난 뒤 복도에서 윤서와 다시 만났다."),y("너 발표할 때 안 떨렸어?"),p("조금은 떨렸어."),y("나도! 생각보다 사람들 많아 보여서."),n("누군가가 잘해낸 모습을 볼 때, 그 과정에 있었던 긴장이나 어려움은 보이지 않을 수 있다."),y("그래도 하고 나니까 속 시원하더라.")
  ],[
    C("떨렸는데 끝까지 해낸 게 멋졌어.","secondPrep",[y("고마워! 너도 진짜 수고했어.")],{delta:{trust:1}}),
    C("어떤 부분이 특히 아쉬웠는지 듣고 싶어.","secondPrep",[y("시간 배분! 다음에는 연습 더 해보고 싶어.")],{school:{prep:7},delta:{trust:1}}),
    C("다 끝났으니까 오늘은 가볍게 쉬자.","secondPrep",[y("좋아. 시험 전까지 조금 쉬어야지.")],{school:{energy:10}})
  ]);splice(["projectSubmit"],"secondPrep","projectAfter");
  E("examRecovery",8,187,"시험 후, 조용한 카페","cafe",[
    n("시험이 끝나고 잠시 쉬는 시간을 가졌다."),y("드디어 문제집 안 봐도 되는 날이다."),p("하루 정도는 마음 편하네."),y("진짜 그래서 행복함ㅋㅋ"),n("성적을 이야기하지 않아도 함께 편히 쉬는 시간이 가치 있었다."),y("근데 다음에도 공부 어떻게 할지는 정리해놓을까?")
  ],[
    C("오늘은 쉬고 내일 한 가지씩 복습할 계획을 세우자.","schoolTrip",[y("좋다. 오늘은 쉬는 날!")],{school:{energy:16,prep:3}}),
    C("서로 효과 있었던 공부법을 이야기해보자.","schoolTrip",[y("오케이. 나 이번에는 오답 보는 게 괜찮았어.")],{school:{prep:7},delta:{trust:1}}),
    C("공부 말고 오늘 하고 싶은 얘기부터 하자.","schoolTrip",[y("오 좋아! 오늘은 다른 얘기 하자.")],{delta:{comfort:2},school:{energy:8}})
  ]);splice(["secondResults"],"schoolTrip","examRecovery");
  E("photoRecall",9,201,"체험학습 이후, 메시지","dm",[
    n("며칠 전 사진을 정리하다가 윤서에게서 연락이 왔다."),y("사진 다시 봤는데 그때 날씨 진짜 좋았네"),p("그러게."),y("이상하게 다시 보면 그날 냄새나 소리도 생각나는 듯"),n("사진에 담긴 풍경과 함께 각자 느꼈던 감정이 떠올랐다."),y("너는 어떤 장면이 가장 기억나?")
  ],[
    C("네가 좋아하던 빛이 들어온 사진 기억나.","libraryFuture",[y("헐 그거! 맞아 나 그 사진 제일 좋아했어")],{requires:"photoMemory",delta:{affection:1},flag:"photoMemory"}),
    C("나한텐 우리가 각자 구경하고 다시 만난 순간이 좋았어.","libraryFuture",[y("그때 재밌었지! 서로 얘기할 것도 많았고")],{delta:{comfort:2}}),
    C("네가 기억하는 장면도 궁금해.","libraryFuture",[y("나한테는 마지막에 같이 걷던 게 제일 좋았어")],{delta:{trust:1}})
  ],null,{dm:true});splice(["fieldPhoto"],"careerSurvey","photoRecall");
  E("libraryFuture",9,205,"도서관, 진로 자료","library",[
    n("진로와 관련된 책들이 전시된 코너를 지나갔다."),y("생각보다 직업 종류 되게 많다."),p("알고 있는 것보다 훨씬 많겠지."),y("근데 내가 뭘 좋아하는지도 아직 잘 모르겠어."),n("미래는 하나의 정답이라기보다 선택하며 알아가는 과정일 수 있었다."),y("너는 어떤 일 하고 있을 때 시간 가는 줄 몰라?")
  ],[
    C("흥미 있었던 경험을 하나 이야기해준다.","careerSurvey",[y("오, 네가 그런 걸 좋아하는 줄 몰랐어.")],{delta:{comfort:1}}),
    C("나도 아직 고민 중이야. 같이 알아볼까?","careerSurvey",[y("좋다! 어떤 게 있는지 찾아보자.")],{school:{prep:5},delta:{trust:1}}),
    C("지금 하고 싶은 것부터 하나씩 경험해보려고.","careerSurvey",[y("그것도 괜찮겠다. 천천히!")],{delta:{trust:1}})
  ]);
  E("careerFollow",9,218,"진로 탐색, 학교 특별실","clubroom",[
    n("진로 체험 자료를 살펴볼 기회가 생겼다. 여러 분야에서 실제로 어떤 일들을 하는지 알아봤다."),y("이렇게 보니까 내가 생각한 거랑 좀 다르네."),p("어떤 부분이?"),y("좋아하는 취미랑 일로 하는 건 차이가 있는 것 같아서."),n("상대가 좋아하는 일에 관심을 갖는다면, 그 사람이 어떤 삶을 원하는지도 함께 들을 수 있다."),y("아직 결정 안 했지만 더 알아보고 싶어.")
  ],[
    C("어떤 경험을 해보면 도움이 될지 같이 생각해보자.","weekendPlan",[y("좋아. 작은 체험부터 해보면 될 듯!")],{school:{prep:5},delta:{trust:2}}),
    C("네가 원하는 방식으로 결정할 때까지 기다릴게.","weekendPlan",[y("고마워. 나도 천천히 찾아볼게.")],{delta:{trust:1}}),
    C("나도 내 진로에 대해 조금 더 구체적으로 찾아볼래.","weekendPlan",[y("응! 서로 각자 열심히 하자.")],{school:{prep:8}})
  ]);splice(["careerDM"],"weekendPlan","careerFollow");
  E("weekendAfter",9,226,"평일의 교실","classroom",[
    n("주말이 끝나자 다시 학교의 일상이 돌아왔다."),y("주말 잘 보냈어?"),p("응. 너는?"),y("나도 나름 잘 보냈어."),n("서로 함께했는지 여부와 관계없이 각자의 시간에는 새로운 이야기들이 있었다."),y("뭐 재밌는 일 있었으면 얘기해줘.")
  ],[
    C("내 일상을 얘기하고 윤서의 주말도 듣는다.","winterWalk",[y("오 재밌다. 나도 오늘 있었던 거 얘기해줄게.")],{delta:{comfort:2}}),
    C("나는 당분간 공부를 조금 더 집중하고 싶어.","winterWalk",[y("응 좋지. 네 계획 잘 지켜!")],{school:{prep:8}}),
    C("지금은 서로의 시간이 조금 더 필요할 수도 있겠다.","winterWalk",[y("그럴 수 있지. 편할 때 얘기하자.")],{school:{energy:6},delta:{trust:1}})
  ]);splice(["datingWeekend","friendWeekend","openWeekend","ownWeekend"],"winterWalk","weekendAfter");
  E("winterLetter",10,239,"겨울 저녁, 메시지","night",[
    n("차가운 공기 속에서 집에 도착했다. 화면에 짧은 메시지가 떠 있었다."),y("요즘 날씨 진짜 춥다"),p("그러게. 손 얼겠어."),y("아 근데 전에 우리 처음 게임했던 날도 생각나더라"),y("그때부터 꽤 많이 지났네"),n("그 말에 한 해 동안 이어진 기억들이 조금씩 떠올랐다."),y("너는 그동안 어떤 게 제일 기억나?")
  ],[
    C("처음 레이싱하던 날 네가 웃던 게 기억나.","counselorVisit",[y("아ㅋㅋ 그날 진짜 웃겼지")],{delta:{comfort:1}}),
    C("네가 자연흡기 엔진 소리를 좋아한다고 설명하던 날도 기억나.","counselorVisit",[y("와 그거 아직 기억해? 진짜 오래됐는데")],{requires:"learnedCar",delta:{affection:1},flag:"rememberCar"}),
    C("같이 공부하거나 각자 할 일을 응원했던 순간들도 좋았어.","counselorVisit",[y("응. 그런 조용한 시간도 괜찮았어")],{delta:{trust:1},flag:"schoolReflect"}),
    C("오늘은 피곤하니까 내일 더 이야기하자.","counselorVisit",[y("좋아. 잘 쉬어!")],{school:{energy:10}})
  ],null,{dm:true});splice(["lateDating","lateFriends","lateTalk","lateWait","lateDistance"],"winterPrep","winterLetter");
  E("counselorVisit",10,248,"진로 상담실","clubroom",[
    n("졸업을 앞두고 마지막 진로 상담을 받을 시간이 왔다."),n("어떤 과목이 좋았고 어떤 경험에서 흥미를 느꼈는지 돌아봤다."),y("상담받고 나니까 오히려 좀 마음이 편해졌어."),p("왜?"),y("지금 선택한 게 앞으로 다 정하는 건 아니라고 해서."),n("앞으로의 방향을 정하는 것과 앞으로의 삶을 전부 예측하는 것은 다른 일이었다."),y("너는 상담 어땠어?")
  ],[
    C("내가 관심 있는 분야를 조금 더 구체적으로 생각했어.","winterPrep",[y("좋다! 다음엔 네가 해보고 싶은 것도 얘기해줘.")],{school:{prep:6},flag:"careerChosen"}),
    C("아직 확실하지 않지만 탐색할 수 있다는 게 마음 편했어.","winterPrep",[y("나도 같은 생각 했어.")],{school:{energy:7},delta:{trust:1}}),
    C("내가 할 수 있는 작은 준비 하나부터 시작하려고.","winterPrep",[n("멀리 있는 목표 대신 당장 할 수 있는 일을 정했다.")],{school:{prep:9}})
  ]);
  E("lastExamEve",11,263,"도서관, 마지막 자습","library",[
    n("이제 시험 준비를 하는 달도 마지막이었다. 도서관에서는 서로의 필기와 문제집이 조용히 움직였다."),y("이렇게 공부하는 것도 이제 끝이라고 생각하니까 좀 이상하다."),p("마지막 시험 끝나면 실감 나겠지."),y("응. 그래도 이번에는 할 수 있는 만큼 해보고 싶어."),n("서로의 경쟁보다 어제보다 나아졌는지가 더 중요할 수 있었다."),y("너 오늘은 어디까지 할 거야?")
  ],[
    C("공부할 범위를 정하고 시간 되면 마칠래.","lastStudy",[y("좋아. 계획대로 해보자.")],{school:{prep:10,energy:6}}),
    C("틀린 문제만 다시 풀어보고 싶어.","lastStudy",[y("오답이 중요하지. 나도 해봐야겠다.")],{school:{prep:13,energy:-3}}),
    C("남은 공부는 내일 계획에 맞추고 오늘은 쉬자.","lastStudy",[y("응. 컨디션 챙기자.")],{school:{energy:17,prep:4}})
  ]);splice(["winterPrep"],"lastStudy","lastExamEve");
  E("endOfExams",11,281,"시험 후, 학교 운동장","sportsfield",[
    n("시험이 모두 끝난 뒤 학교 운동장에 나왔다. 학생들은 한결 여유로운 얼굴을 하고 있었다."),y("와. 이제 다시 시험 보는 일은 없네."),p("고등학교에서는 그렇지."),y("기분 이상하다. 작년에는 이런 날이 올 줄 몰랐는데."),n("이제 숫자로 평가되는 학교생활의 마지막이 가까웠다."),y("우리 진짜 고생했다.")
  ],[
    C("성적과 상관없이 끝까지 해낸 우리를 축하하자.","gradPrep",[y("좋아! 이제 진짜 좀 쉬자.")],{school:{energy:12},delta:{comfort:1}}),
    C("앞으로도 각자의 관심사를 더 발전시켜보자.","gradPrep",[y("응. 이제 새로운 것도 많이 해보고 싶어.")],{flag:"futureRespect"}),
    C("한 해 동안 내가 바뀐 부분을 생각해보고 싶어.","gradPrep",[n("작년과 달라진 모습들을 하나씩 떠올렸다.")],{flag:"schoolReflect"})
  ]);splice(["lastGrades"],"gradPrep","endOfExams");
  E("albumMessages",12,299,"졸업앨범 메시지, 교실","classroom",[
    n("졸업앨범에 서로의 짧은 메시지를 적는 시간이 생겼다."),y("너 글 써주라. 너무 진지하면 나 웃을 수도 있음ㅋㅋ"),p("뭐 써야 되는데?"),y("그냥 아무거나 기억나는 거."),n("한 해를 몇 줄로 정리하는 것은 생각보다 어려웠다."),n("상대가 어떤 사람이었는지, 어떤 시간을 함께 보냈는지를 떠올렸다.")
  ],[
    C("함께했던 작은 일들이 오래 남을 것 같다고 적는다.","futurePaths",[y("뭐야 좀 감동인데? 고마워!")],{delta:{affection:1,comfort:1},flag:"albumMemory"}),
    C("앞으로 네가 하고 싶은 일을 마음껏 해보라고 적는다.","futurePaths",[y("좋다. 너도 꼭 하고 싶은 거 해!")],{delta:{trust:2},flag:"futureRespect"}),
    C("언제든 힘들면 천천히 이야기해도 된다고 적는다.","futurePaths",[y("응. 고마워. 나도 그렇게 생각해.")],{delta:{trust:1}})
  ]);splice(["gradPrep"],"futurePaths","albumMessages");
  E("futureOpenDay",12,318,"마지막 하굣길, 학교 정문","schoolgate",[
    n("학교를 졸업한 뒤에도 이 길을 똑같이 걸을 수는 있겠지만, 같은 학생으로 걷지는 못할 것이다."),y("여기도 얼마 안 남았네."),p("그러게."),y("나중에 여기 다시 올 수 있을까?"),n("어떤 기억은 돌아오는 것으로 이어지고, 어떤 기억은 멀리서 마음속에 간직하는 것으로 이어진다."),y("우리 각자 잘 지내면 좋겠다.")
  ],[
    C("각자 달라지는 모습을 천천히 알아가자.","teacherThanks",[y("응. 그렇게 할 수 있으면 좋겠다.")],{delta:{trust:2},flag:"futureRespect"}),
    C("오늘은 학교를 천천히 돌아보고 싶어.","teacherThanks",[y("좋아. 잠깐 같이 걸을까?")],{delta:{comfort:1},flag:"albumMemory"}),
    C("지금까지의 추억만으로도 충분히 소중해.","teacherThanks",[y("응. 지나온 시간은 없어지지 않으니까.")],{flag:"sharedGratitude"})
  ]);splice(["futurePaths"],"graduationDM","futureOpenDay");
  E("teacherThanks",12,334,"학교 강당, 졸업식 준비","auditorium",[
    n("졸업식 준비를 위해 강당에 학생들이 모였다. 낯익은 선생님들의 모습도 보였다."),y("이제 선생님 뵙는 것도 얼마 안 남았네."),p("그러게."),y("맨날 수업 시간 길다고 생각했는데, 이제 마지막이네."),n("한 해 동안 함께했던 사람들 중에는 매일 대화를 나누지 않았어도 기억에 남는 이들이 있었다."),y("나도 감사하다고 말하고 가야겠다.")
  ],[
    C("그동안 가르쳐주시고 도와주신 분들께 인사하자.","graduationDM",[n("작지만 진심을 담아 감사 인사를 전했다.")],{flag:"gratitude"}),
    C("같이 지낸 친구들에게 고마웠던 일을 이야기하자.","graduationDM",[y("좋다. 다들 고생 많았지.")],{delta:{comfort:1},flag:"sharedGratitude"}),
    C("오늘은 졸업 준비물을 확인하고 내일을 기다린다.","graduationDM",[n("졸업식 준비를 마쳤다.")],{school:{energy:7}})
  ]);
  S.graduation.theme="auditorium";
  E("graduationPhoto",12,340,"졸업식 직후, 학교 정문","graduationgate",[
    n("교문 근처에 모인 사람들은 저마다 사진을 남기고 있었다."),y("여기서 마지막 사진 찍을까?"),p("좋아."),n("같이 찍든, 각자의 사진을 남기든 이 순간은 하나의 마침표였다."),y("한 해 진짜 빨리 지났다."),n("그동안 알게 된 윤서의 취향, 몰랐던 고민, 서로가 다르다는 사실까지 떠올랐다."),y("앞으로도 네가 하고 싶은 거 잘 해."),p("너도."),n("사진의 셔터 소리가 짧게 들렸다.")
  ],[
    C("오늘의 풍경을 마음에 남기고 졸업한다.","gradEnd",[n("마지막으로 학교를 돌아본 뒤 교문을 나섰다.")]),
    C("함께한 모든 시간에 고마움을 전한다.","gradEnd",[y("나도 고마워. 앞으로 잘 지내.")]),
    C("각자의 새로운 시작을 조용히 응원한다.","gradEnd",[n("앞으로의 날들을 서로의 속도로 걸어가기로 했다.")])
  ]);splice(["graduation"],"gradEnd","graduationPhoto");

  // Cards are unlocked by actual visited scenes, not by raising a hidden score.
  for(const [id,title,description] of [
    ["prologue","첫 메시지","평범한 하루에 도착한 작은 알림."],["raceB","출발선의 웃음","승부보다 웃음이 기억에 남은 첫 경주."],
    ["carPhoto","서로 다른 취향","좋아하는 차와 서킷을 알아간 날."],["libraryNotes","햇빛이 드는 도서관","책을 고르던 조용한 오후."],
    ["cafe","창가의 두 잔","편안한 대화가 오래 이어진 날."],["examReviewOne","첫 번째 성적표","서로의 결과보다 노력에 관심을 가진 날."],
    ["rainB","작은 우산","같은 빗소리를 들으며 걸었던 길."],["bookstoreStop","골목의 서점","책장 사이에서 발견한 취향."],
    ["festivalDay","우리가 만든 안내판","함께 준비하고 즐겼던 학교 행사."],["midDating","새로운 관계","마음을 이야기하고 서로의 선택을 확인한 순간."],
    ["midFriends","가까운 친구","관계의 이름보다 함께한 시간이 중요했던 날."],["sportsDay","체육대회","모두가 각자의 역할을 다했던 운동장."],
    ["projectSubmit","함께 만든 발표","서로 다른 의견을 나누고 완성한 과제."],["schoolTrip","학교 밖의 하루","각자의 취향을 존중하며 보낸 체험학습."],
    ["careerSurvey","아직 써 내려가는 미래","졸업 후 어떤 길을 갈지 생각해 본 날."],["datingWeekend","두 사람의 주말","연인이 된 뒤 서로의 일정을 존중하던 시간."],
    ["lastGrades","마지막 성적표","결과보다 오래 남은 한 해의 노력."],["albumMessages","한 줄의 메시지","졸업앨범에 남긴 진심."],
    ["graduationPhoto","졸업 사진","학생으로 함께한 마지막 순간."]
  ])memory(id,title,description);
})();
