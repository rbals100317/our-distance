/* Layered VN art: 14 bodies, 7 registered face overlays, 29 background illustrations. */
(()=>{
  const expressions=["neutral","happy","shy","sad","angry","interested","sulking"];
  const outfits={
    SPR_A:"봄 A · 블랙 리본 가디건",
    SPR_B:"봄 B · 레몬 윈드브레이커",
    SUM_A:"여름 A · 블루 스트라이프 셔츠",
    SUM_B:"여름 B · 그래픽 크롭 집업",
    AUT_A:"가을 A · 코발트 바시티 재킷",
    AUT_B:"가을 B · 워싱 블루 크롭 후드집업",
    WIN_A:"겨울 A · 아이스 블루 롱패딩",
    WIN_B:"겨울 B · 라벤더 후드 롱코트",
    UNI_A:"교복 A · 가디건 동복",
    UNI_B:"교복 B · 세일러 하복",
    SPORT_A:"운동복 A · 라일락 트랙 세트",
    SPORT_B:"운동복 B · 블루 럭비 트레이닝",
    PJ_A:"잠옷 A · 핑크 체크 파자마",
    PJ_B:"잠옷 B · 하늘색 홈웨어"
  };
  const night=new Set(["dmNight","space","lastDM","winterLetter","graduationDM","lastStudy"]);
  const home=new Set(["prologue","carPhoto","afterCafe","musicChat","rainFollow","thought","conflict","postExamMessage","carRecall","careerDM","weekendPlan","breakDM","weekendCheck","sportsAfter","graduationDM","examRest","vacation","ownWeekend","photoRecall"]);
  const sports=new Set(["clubMove","relayPractice","teamPractice","practiceBreak","sportsDay"]);
  const casual={
    weekend:"SPR_A",weekendPhoto:"SPR_B",bookstoreStop:"SPR_B",holidayDay:"SUM_A",schoolTrip:"AUT_A",fieldPhoto:"AUT_B",
    examRecovery:"AUT_A",datingWeekend:"AUT_B",openWeekend:"AUT_A",winterWalk:"WIN_A",lateDating:"WIN_B",lateTalk:"WIN_B",
    lateDistance:"WIN_A",lateWait:"WIN_A",futurePaths:"WIN_B"
  };
  const schoolThemes=new Set(["classroom","hallway","library","schoolgate","clubroom","auditorium","rooftop","graduationgate"]);
  const uniform=(d)=>d>=59&&d<=153?"UNI_B":"UNI_A";
  const season=(day)=>day<=55?"SPR":day<=120?"SUM":day<=228?"AUT":"WIN";
  function outfitFor(id,node){
    if(night.has(id))return "PJ_B";
    if(sports.has(id)||node.theme==="gym")return id==="sportsDay"||id==="teamPractice"?"SPORT_B":"SPORT_A";
    if(casual[id])return casual[id];
    if(node.dm||home.has(id)){
      if(/늦은 밤|전날 밤|취침|겨울 저녁/.test(node.loc))return "PJ_B";
      if(/저녁|방 안|밤/.test(node.loc)||home.has(id)&&!/낮|오후/.test(node.loc))return "PJ_A";
      return season(node.day)+(node.day%2?"_A":"_B");
    }
    if(node.theme==="watch"||node.theme==="racing")return /저녁|밤/.test(node.loc)||id==="raceReplay"?"PJ_A":season(node.day)+(node.day%2?"_B":"_A");
    if(node.theme==="bedroom"||node.theme==="night")return "PJ_B";
    if(schoolThemes.has(node.theme)||["walk","cafe","rain","rainB","quiet","timeApart","endOfExams"].includes(id))return uniform(node.day);
    return season(node.day)+(node.day%2?"_A":"_B");
  }
  function moodFor(id,line){
    if(!line||line[0]!=="y")return "neutral";
    const t=line[1]||"",m=line[2]||"normal";
    if(["happy","shy","sad","angry","interested","sulking"].includes(m))return m;
    if(m==="upset")return "sad";
    if(/단정하는 건|그렇게 단정|화났|그렇게 말하면|속상해/.test(t))return "angry";
    if(/^(아\.{2,}|\.{3,}|됐어|알겠어\.\.\.)|일부러 그런 건 아닌데|조금 서운/.test(t))return "sulking";
    if(/미안해|미안했|마음이 좀|잘 모르겠는 부분|못 갈 것 같아|너무 늦게|아쉽|마음이 무거/.test(t)&&["conflict","repair","space","hurt","midWait","midDistance","lateDistance","lateTalk","graduation"].includes(id))return "sad";
    if(/부끄럽|떨려|나만 그런 줄|가슴|마음.*말해|좋아해|조금 다른 사이|긴장되/.test(t))return "shy";
    if(/ㅋㅋ|ㅎㅎ|!{2,}|좋았어|재밌었|해냈|성공|드디어|살았다/.test(t))return "happy";
    if(/[?？]$|궁금|어떤|왜 그|뭐 할|뭔데|어때|어떤 느낌/.test(t))return "interested";
    return "neutral";
  }
  const assetRoot="assets/layered/";
  const spriteVersion="?v=10";
  const faceUrl=mood=>assetRoot+"face/"+mood+".webp"+spriteVersion;
  const esportsArena="lol_esports_arena-evening";
  const yasMarina="f1_yas_marina-sunset";
  const watchBackgrounds={friendWeekend:"home_living-evening",raceReplay:yasMarina};
  const backgrounds=["school_classroom-day","school_classroom-sunset","school_corridor-day","school_courtyard-day","school_courtyard-sunset","school_gate-day","school_gym-day","school_library-day","school_rooftop-day","school_rooftop-sunset","school_sportsfield-day","residential_street-day","residential_street-night","cafe-day","park_spring-day","park_autumn-day","park_winter-day","home_living-evening","study_room-evening",esportsArena,yasMarina,
    "station_platform-day","station_platform-evening","school_auditorium-day","bookstore-day",
    "park_summer-day","residential_street-rain","school_clubroom-day","school_counseling-day"];
  function timeFor(id,node){
    const loc=node.loc||"";
    if(night.has(id)||/늦은 밤|전날 밤|밤|취침/.test(loc))return "night";
    if(id==="futurePaths")return "day";
    if(/저녁|해 질|노을|석양|방과 후/.test(loc)||["gradEnd","afterCafe","quiet"].includes(id))return "evening";
    if(/아침|등굣길/.test(loc))return "morning";
    return "day";
  }
  function backgroundFor(id,node){
    const theme=node.theme,time=timeFor(id,node),eve=time==="evening",nighttime=time==="night",s=season(node.day||1);
    if(["relayPractice","teamPractice","sportsDay","endOfExams"].includes(id))return "school_sportsfield-day";
    if(id==="gradEnd")return "school_courtyard-sunset";
    if(id==="graduationPhoto")return "school_courtyard-day";
    if(id==="lastStudy"||id==="examRest"||id==="ownWeekend"||id==="vacation")return "study_room-evening";
    if(theme==="watch")return watchBackgrounds[id]||"study_room-evening";
    if(node.dm||theme==="dm"||theme==="night"||theme==="bedroom")return id==="prologue"||id==="careerDM"||id==="postExamMessage"?"study_room-evening":"home_living-evening";
    if(theme==="classroom")return eve?"school_classroom-sunset":"school_classroom-day";
    if(theme==="clubroom")return id==="counselorVisit"||id==="careerFollow"?"school_counseling-day":"school_clubroom-day";
    if(theme==="station")return eve||nighttime?"station_platform-evening":"station_platform-day";
    if(theme==="auditorium")return "school_auditorium-day";
    if(theme==="bookstore")return "bookstore-day";
    if(theme==="hallway")return "school_corridor-day";
    if(theme==="library")return "school_library-day";
    if(theme==="schoolgate"||theme==="graduationgate")return "school_gate-day";
    if(theme==="gym")return "school_gym-day";
    if(theme==="sportsfield")return "school_sportsfield-day";
    if(theme==="rooftop"||theme==="sunset")return eve||nighttime?"school_rooftop-sunset":"school_rooftop-day";
    if(theme==="rain")return "residential_street-rain";
    if(theme==="street")return nighttime||/저녁|밤/.test(node.loc)?"residential_street-night":"residential_street-day";
    if(theme==="cafe")return "cafe-day";
    if(theme==="park")return {SPR:"park_spring-day",SUM:"park_summer-day",AUT:"park_autumn-day",WIN:"park_winter-day"}[s];
    return null;
  }
  function sceneArt(id,node){const key=backgroundFor(id,node);return key?'url("'+assetRoot+'backgrounds/'+key+'.webp")':window.SCENE_ART.get(node.theme);}
  // The body is always independent of the scene. In voice chat, use a remote portrait.
  function modeFor(id,node){
    if(node.dm)return "dm";
    if(node.theme==="watch"||node.theme==="racing")return "remote";
    if(id==="lastStudy")return "remote";
    return "full";
  }
  function pick(id,base,current,lineIndex,reply=false){
    if(!base||!current)return null;
    const seen=(current.lines||[]).slice(0,lineIndex+1).filter(l=>l[0]==="y");
    const former=reply?(base.lines||[]).filter(l=>l[0]==="y"):[];
    const relevant=seen.at(-1)||former.at(-1);
    if(!relevant&&!(base.lines||[]).some(l=>l[0]==="y")&&!(current.lines||[]).some(l=>l[0]==="y"))return null;
    const outfit=outfitFor(id,base),mood=moodFor(id,relevant),row=expressions.indexOf(mood);
    return {outfit,mood,row,mode:modeFor(id,base),label:outfits[outfit],body:assetRoot+"body/"+outfit+".webp"+spriteVersion,face:faceUrl(mood),background:backgroundFor(id,base)};
  }
  // CSS background position percentages are relative to the free space.
  // Registration: canvas 2048×3072; 640×500 overlay at (750,360).
  const layerSize="31.25% 16.2760416667%, 100% 100%";
  const layerPosition="53.2670454545% 13.9968895801%, center";
  function layers(selection){return 'url("'+selection.face+'"), url("'+selection.body+'")';}
  function style(el,selection){
    if(!el||!selection)return;
    el.style.backgroundImage=layers(selection);
    el.style.backgroundSize=layerSize;
    el.style.backgroundPosition=layerPosition;
    el.style.backgroundRepeat="no-repeat, no-repeat";
    el.dataset.outfit=selection.outfit;el.dataset.mood=selection.mood;
  }
  const preloaded=new Set();
  function warm(url){if(!url||typeof Image==="undefined"||preloaded.has(url))return;preloaded.add(url);const pic=new Image();pic.decoding="async";pic.src=url;}
  function preload(selection){if(!selection)return;warm(selection.body);warm(selection.face);}
  function preloadFaces(){for(const mood of expressions)warm(faceUrl(mood));}
  function preloadScene(id,node){const key=backgroundFor(id,node);if(key)warm(assetRoot+"backgrounds/"+key+".webp");}
  window.VN_CG=Object.freeze({outfits,expressions,backgrounds,outfitFor,moodFor,timeFor,backgroundFor,sceneArt,modeFor,pick,style,layers,layerSize,layerPosition,preload,preloadFaces,preloadScene,count:Object.keys(outfits).length*expressions.length});
})();
