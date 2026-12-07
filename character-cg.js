/* 98 Ultra 2X illustrations, individually loaded at their supplied resolution. */
(()=>{
  const expressions=["neutral","happy","shy","sad","angry","interested","sulking"];
  const outfits={
    SPR_A:"봄 · 가디건",SPR_B:"봄 · 후드 일상복",SUM_A:"여름 · 티셔츠",SUM_B:"여름 · 블라우스",
    AUT_A:"가을 · 니트",AUT_B:"가을 · 캐주얼",WIN_A:"겨울 · 패딩",WIN_B:"겨울 · 코트",
    UNI_A:"동복 교복",UNI_B:"하복 교복",SPORT_A:"운동복 · 후드",SPORT_B:"운동복 · 트레이닝",
    PJ_A:"집 · 편안한 잠옷",PJ_B:"밤 · 잠옷"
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
    if(node.theme==="racing")return id==="race"||id==="raceB"?"PJ_A":season(node.day)+(node.day%2?"_B":"_A");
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
  // Full CGs contain their own scenery; a separate panel preserves location continuity.
  function modeFor(id,node){
    if(node.dm)return "dm";
    if(node.theme==="racing")return "remote";
    const outfit=outfitFor(id,node),theme=node.theme;
    // Actual backdrops supplied in the 14 wardrobe sets.
    if(theme==="hallway"&&outfit==="UNI_A")return "full";
    if(theme==="classroom"&&outfit==="UNI_B")return "full";
    if(theme==="gym"&&outfit.startsWith("SPORT_"))return "full";
    if(theme==="park"&&/^(SPR_A|SUM_[AB]|AUT_[AB]|WIN_[AB])$/.test(outfit))return "full";
    if(theme==="cafe"&&outfit==="SPR_B")return "full";
    if(theme==="bedroom"&&id!=="lastStudy"&&outfit.startsWith("PJ_"))return "full";
    return "context";
  }
  function pick(id,base,current,lineIndex,reply=false){
    if(!base||!current)return null;
    const seen=(current.lines||[]).slice(0,lineIndex+1).filter(l=>l[0]==="y");
    const former=reply?(base.lines||[]).filter(l=>l[0]==="y"):[];
    const relevant=seen.at(-1)||former.at(-1);
    if(!relevant&&!(base.lines||[]).some(l=>l[0]==="y")&&!(current.lines||[]).some(l=>l[0]==="y"))return null;
    const outfit=outfitFor(id,base),mood=moodFor(id,relevant),row=expressions.indexOf(mood);
    return {outfit,mood,row,mode:modeFor(id,base),label:outfits[outfit],url:"assets/cg-ultra/"+outfit+"-"+mood+".webp"};
  }
  function style(el,selection){
    if(!el||!selection)return;
    el.style.backgroundImage='url("'+selection.url+'")';
    el.style.backgroundPosition="center";
    el.dataset.outfit=selection.outfit;el.dataset.mood=selection.mood;
  }
  const preloaded=new Set();
  function preload(selection){if(!selection||typeof Image==="undefined"||preloaded.has(selection.url))return;preloaded.add(selection.url);const pic=new Image();pic.decoding="async";pic.src=selection.url;}
  window.VN_CG=Object.freeze({outfits,expressions,outfitFor,moodFor,modeFor,pick,style,preload,count:Object.keys(outfits).length*expressions.length});
})();
