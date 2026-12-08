/* Optional scenes and callbacks that build on the existing school-year routes. */
(()=>{
  const story=window.VN_STORY;
  const reply=(text,mood)=>["y",text,mood||"normal"];
  const option=(text,next,delta,response,extra={})=>({
    text,next,delta,replies:[reply(response)],...extra,
  });

  story.playlistExchange={
    chapter:2,day:23,loc:"저녁, 서로의 노래 · 메시지",theme:"dm",dm:true,
    lines:[
      ["n","보내려던 노래 링크에 한 줄을 덧붙였다. 이 곡을 처음 들은 건 시험을 망친 날 집에 돌아오는 버스에서였다."],
      ["y","아까 네가 말한 부분까지 들었어. 중간에 악기 소리가 한 번 싹 사라지더라."],
      ["p","응. 이상하게 그때부터 버스 창문 밖이 보였어."],
      ["y","지금도 그날 생각나? 나는 노래 한 번 듣고 나면 그때 날씨까지 따라올 때가 있거든."],
      ["n","윤서는 추가로 곡을 보내지 않았다. 메시지 입력 표시가 잠깐 켜졌다가 꺼졌다."],
      ["y","그날 얘기하고 싶으면 듣고 싶어. 오늘은 곡만 들어도 좋고."],
    ],
    choices:[
      option("그날 집에 들어가기 싫어서 한 정거장 일찍 내렸어.", "clubNotice",{trust:2,comfort:1},"바로 집에 들어가고 싶지 않은 날 있지. 나중에 내가 그런 날에도 얘기해도 돼?",{flag:"sharedSongStory"}),
      option("오늘은 곡까지만. 대신 네가 어떤 날에 수평선을 듣는지 궁금해.", "clubNotice",{trust:1,comfort:2},"응. 나는 하루 종일 일이 꼬인 날에 틀어. 가만히 걷다 보면 집까지는 갈 수 있더라."),
    ],
  };
  story.musicChat.choices.push(
    option("나한테도 특별한 곡이 있어. 내일 왜 좋아하는지 한 줄 써서 보내도 돼?", "playlistExchange",{comfort:1},"좋아. 어떤 노래인지도, 네가 거기에 무슨 말을 붙일지도 궁금해."),
    option("오늘은 새 곡을 더 고르기보다 네가 고른 한 곡만 끝까지 듣고 싶어.", "clubNotice",{trust:1,comfort:1},"그럼 다 듣고도 얘기 안 해도 돼. 나도 잠깐 휴대폰 내려둘게."),
  );

  story.examDebrief={
    chapter:2,day:32,loc:"방과 후, 첫 오답 정리 · 도서관",theme:"library",
    lines:[
      ["n","시험지를 펼치자 윤서가 지우개를 집어 들어 내 쪽으로 밀었다."],
      ["y","난 여기서 마이너스를 하나 빼먹었어. 너도 보여 주고 싶은 문제 있으면 하나만 보자."],
      ["p","나는 막히니까 그냥 번호부터 넘겼어. 뒤에 다시 온다는 걸 잊었고."],
      ["y","그럼 네 시험지는 넘긴 문제에 점 하나 찍어 두면 어떨까? 나는 계산 줄마다 부호 다시 볼게."],
      ["n","답을 고친 뒤, 윤서는 시험지 한쪽에 조그맣게 네모를 그렸다."],
      ["y","다음 시험 전에 이 네모 생각나면 나한테도 한 번만 말해 줘."],
    ],
    choices:[
      option("시험 전날에 서로 하나씩만 알려 주자. 내 건 넘긴 문제 표시하기.", "afterSchool",{trust:2},"좋아. 내 건 마지막 줄에 부호 확인하기. 둘 다 길게 안 보내는 거야.",{flag:"studyChecklist",school:{prep:4,energy:-2}}),
      option("알림은 따로 안 맞추고, 오늘 정리한 것만 챙겨 갈래.", "afterSchool",{comfort:1},"응. 네 시험지는 가져가. 보다가 물어보고 싶은 거 있으면 그때 연락해."),
    ],
  };
  story.examReviewOne.choices.push(
    option("성적표 말고, 아깝다고 한 문제 하나만 같이 볼래?", "examDebrief",{trust:1},"좋아. 다음에 뭘 다르게 하면 좋을지부터 같이 보자."),
    option("오늘은 시험지 덮고 쉬자. 내일 다시 봐도 되잖아.", "afterSchool",{comfort:1},"그래. 시험지 접고 나니까 좀 배고픈 것 같아.",{school:{energy:5}}),
  );
  story.semesterPrep.choices.push(
    option("시험 앞두고 한 가지만. 윤서야, 마지막 줄에 부호 확인하기.", "semesterExam",{trust:1},"그래, 그리고 너는 넘긴 문제에 점 찍기. 이번엔 둘 다 잊지 말자.",{requires:"studyChecklist",school:{prep:5,energy:1}}),
  );

  story.checkInAgreement={
    chapter:4,day:71,loc:"저녁, 약속을 바꾸는 법 · 메시지",theme:"dm",dm:true,
    lines:[
      ["n","다음 날, 지난번 약속이 적힌 달력을 지우다 윤서에게 메시지를 보냈다."],
      ["y","나도 아까 그 생각 했어. 아직 어떻게 될지 몰라도 ‘늦어질 수도 있어’라고 먼저 보내면 될까?"],
      ["p","응. 그럼 나도 계속 기다려야 할지 정할 수 있을 것 같아."],
      ["y","근데 네가 기다리는 게 싫은 날에는 먼저 다른 일 해도 돼. 나도 그게 편해."],
      ["n","다음 약속 날짜는 여전히 비어 있었다. 답장을 쓰려다, 우리가 꼭 정해야 하는 게 날짜만은 아니라는 생각이 들었다."],
      ["y","내가 바쁠 때 너한테 바라는 거 말했으니까, 네가 바라는 것도 하나 알려 줄래?"],
    ],
    choices:[
      option("늦어질 것 같으면 한 줄만 보내 줘. 나도 답 기다리며 계속 비워 두지는 않을게.", "semesterPrep",{trust:2,comfort:1},"응. 길게 설명할 틈이 없을 때도 한 줄은 보낼 수 있어. 너도 편하게 그렇게 해 줘.",{flag:"agreedCheckIn"}),
      option("별도로 약속을 더 만들기보단, 다음에 우리 둘 다 여유 있을 때 보자.", "semesterPrep",{comfort:2},"그래. 시험 끝나고 둘 다 좀 여유 생기면 그때 얘기하자."),
    ],
  };
  story.repair.choices.push(
    option("다음에 일정이 애매할 때 어떻게 먼저 알려 줄지 같이 정하고 싶어.", "checkInAgreement",{trust:1},"응. 오늘은 서로 할 일 하고, 내일 저녁에 그 얘기만 잠깐 할까?"),
  );
  story.space.choices.push(
    option("다음 약속 날짜보다, 둘 중 누가 못 갈 때 어떻게 연락할지 먼저 정할래?", "checkInAgreement",{trust:1},"좋아. 네가 언제까지 기다려야 할지 모르게 두고 싶진 않아."),
  );
  story.weekendPlan.choices.push(
    option("아직 일정이 확실하지 않으면 토요일에 한 줄씩 보내자. 그때 맞으면 보자.", "openWeekend",{trust:2,comfort:1},"응. 나 토요일 오전에 집 일정 확인하고 알려 줄게. 너도 바뀌면 말해 줘.",{requires:"agreedCheckIn",flag:"keptCheckIn"}),
  );

  story.sportsThanks={
    chapter:7,day:154,loc:"점심시간, 응원석 사진 · 복도",theme:"hallway",
    lines:[
      ["n","어제 함께 봤던 사진을 들고 게시판 앞으로 돌아왔다. 사진 구석에서 누군가 종이컵을 나르고 있었다."],
      ["y","우리 반 애한테 물 가져다주던 친구다. 나는 그때 내가 마신 물만 기억했는데."],
      ["p","잘 안 보이는 데에서도 할 일이 많았네."],
      ["y","응. 나도 다음에 행사할 때 물부터 챙겨 둘까 봐."],
      ["n","윤서는 반 단체 채팅방을 열었다가 이내 화면을 껐다."],
      ["y","다 같이 보는 데에 쓰면 쑥스러울 수도 있겠다. 만나서 말할까?"],
    ],
    choices:[
      option("복도에서 만나면 네가 뭘 봤는지 직접 말해 주자.", "projectStart",{trust:1,comfort:1},"응. 그날 물이 진짜 고마웠다고 말할래. 나도 좀 일찍 말할걸.",{flag:"thankedSupport"}),
      option("먼저 물어보고, 괜찮다고 하면 사진도 보내 주자.", "projectStart",{trust:2},"좋아. 누군가 사진에서 자기 모습을 봐 주는 건 기분 좋을 수도 있잖아.",{flag:"thankedSupport"}),
    ],
  };
  story.sportsMoment.choices.push(
    option("이 사진에 물 챙겨 주던 애가 있어. 내일 같이 찾아서 고맙다고 하자.", "sportsThanks",{comfort:1},"좋아. 난 응원하는 사람들만 봤는데, 사진 보니까 뒤에 계속 서 있더라."),
  );

  story.projectRetrospective={
    chapter:8,day:173,loc:"점심시간, 발표 자료 다시 보기 · 도서관",theme:"library",
    lines:[
      ["n","윤서가 발표 자료에서 삭제한 슬라이드를 다시 열었다. 글자가 작은 데도 몇 줄에는 형광펜이 칠해져 있었다."],
      ["y","나 이 문단은 아직 아까워. 내가 제일 오래 찾아본 부분이라서."],
      ["p","나는 발표가 길어질까 봐 그 생각은 못 했어. 어느 문장이 제일 남았으면 했어?"],
      ["y","여기. 발표한 애 말고 자료 찾는 애가 뭘 해냈는지 보여 주는 줄이야."],
      ["n","윤서는 준비 기간에 팀원들이 남긴 댓글을 한 번 더 열어 봤다."],
      ["y","다음에 같이 하면 처음부터 서로 한 줄씩 꼭 넣고 싶은 거 물어볼래."],
    ],
    choices:[
      option("빠진 문장은 한 줄로 줄여서 팀 자료에 따로 남겨 둘까?", "secondPrep",{trust:2},"좋아. 누가 다시 보고 싶을 때 어디 있는지 찾을 수 있게 제목도 달아 놓자.",{flag:"projectNote"}),
      option("발표는 끝났으니까 오늘은 네가 왜 그 줄을 골랐는지만 듣고 싶어.", "secondPrep",{comfort:2},"응. 이 자료 찾느라 꽤 돌아다녔거든. 어디서 처음 봤는지부터 얘기해 줄게.",{flag:"projectNote"}),
    ],
  };
  story.projectConflict.choices.push(
    option("시간은 내가 재 볼게. 네가 꼭 남기고 싶은 문장부터 골라 줄래?", "projectSubmit",{trust:1,comfort:1},"응. 세 줄 다는 필요 없을 것 같아. 이 문장은 같이 읽어 보고 싶어.",{flag:"outlinedTogether"}),
  );
  story.projectAfter.choices.push(
    option("발표용으로 같이 줄였던 자료, 빠진 부분을 나중에 다시 볼래?", "projectRetrospective",{trust:1},"응. 내가 왜 끝까지 그 줄을 남기고 싶었는지 너한테 말하고 싶었어.",{requires:"outlinedTogether"}),
  );
  story.careerFollow.choices.push(
    option("발표 자료에서 남기고 싶었던 문장 있잖아. 그때 뭐가 제일 재밌었는지도 적어 볼까?", "weekendPlan",{trust:1,comfort:1},"나 자료 찾고 사람들 얘기 들어보는 게 좋았어. 진로 칸에도 일단 그렇게 써 둘래.",{requires:"projectNote"}),
  );

  story.winterLetter.choices.push(
    option("너랑 노래 듣고 버스에서 있었던 날을 얘기했던 게 기억나.", "counselorVisit",{trust:2,comfort:1},"나도 그날 네가 보내 준 노래 가끔 들어. 버스에서 들으면 악기 소리 없어지는 데서 나도 창밖을 보게 되더라.",{requires:"sharedSongStory"}),
    option("사진 보고 물 챙겨 준 친구를 같이 찾아갔던 날. 나는 그런 게 이상하게 오래 남아.", "counselorVisit",{trust:1,comfort:2},"맞아. 그 친구가 물 모자랄까 봐 두 번이나 다녀왔다고 했지. 물어보기 전엔 몰랐어.",{requires:"thankedSupport"}),
  );

  story.albumDraft={
    chapter:12,day:294,loc:"방과 후, 졸업앨범 문장 · 교실",theme:"classroom",
    lines:[
      ["n","복도에서 윤서와 헤어지기 전에 앨범에 쓸 문장을 작은 종이에 적었다."],
      ["y","이거 받은 건 나인데, 내가 직접 고쳐도 돼?"],
      ["p","응. 어디가 마음에 걸렸어?"],
      ["y","우리가 약속 바꾸던 날 얘기는 앨범보다 내가 따로 갖고 싶어. 다른 사람들 읽으면 어떻게 설명해야 할지 모르겠어서."],
      ["n","옆 반에서 사진 찍는 소리가 났다. 윤서는 종이를 접지 않고 내가 다시 읽을 수 있게 펼쳐 두었다."],
      ["y","나는 네가 시간 안 되면 한 줄 남겨 주던 게 고마웠어. 그 말은 앨범에 써도 괜찮을 것 같아."],
    ],
    choices:[
      option("그럼 고마웠던 한 줄만 쓰고, 자세한 얘기는 이 종이에 남기자.", "albumMessages",{trust:2,comfort:1},"좋아. 종이는 내가 갖고 있어도 돼? 졸업하고 나면 한 번 더 읽고 싶어.",{flag:"albumConsent"}),
      option("종이는 네가 가져가. 앨범에는 졸업식 날 같이 사진 찍자는 말만 남기자.", "albumMessages",{trust:1,comfort:2},"응. 그러면 사진 찍을 시간도 미리 한 줄 보내자. 이번에도.",{flag:"albumConsent"}),
    ],
  };
  story.gradPrep.choices.push(
    option("우리 일정 바뀔 때 한 줄씩 먼저 보내던 얘기를 앨범에 써도 될까?", "albumDraft",{trust:1},"써 보고 둘이 먼저 읽자. 어느 부분까지 남기면 좋을지 같이 정하고 싶어.",{requires:["agreedCheckIn","keptCheckIn"]}),
  );
  story.graduationDM.choices.push(
    option("내일 사진 찍기 전에 한 줄 보낼게. 가족 사진 끝나면 답 줘.", "graduation",{trust:1,comfort:1},"응. 종이 아직 갖고 있어. 내일 만나면 네가 쓴 줄부터 다시 보여 줄게.",{requires:"albumConsent"}),
  );
})();
