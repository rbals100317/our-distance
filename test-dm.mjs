import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

class Element {
  constructor(){this.classes=new Set();this.classList={add:x=>this.classes.add(x),remove:x=>this.classes.delete(x),contains:x=>this.classes.has(x),toggle:(x,on)=>{if(on===undefined)on=!this.classes.has(x);if(on)this.classes.add(x);else this.classes.delete(x)}};this.style={};this.dataset={};this.children=[];this.textContent='';this.scrollTop=0;this.scrollHeight=100;}
  set innerHTML(html){this.html=html;this.children=[];}
  get innerHTML(){return this.html||'';}
  get lastElementChild(){return this.children.at(-1);}
  append(child){this.children.push(child);}
  addEventListener(){}
}
const elements=new Map();const get=id=>{if(!elements.has(id))elements.set(id,new Element());return elements.get(id)};
const storage=new Map([['distance-settings-v01',JSON.stringify({character:'김윤서',player:'나',speed:'instant'})]]);
const ctx=vm.createContext({window:{},document:{getElementById:get,createElement:()=>new Element(),addEventListener(){}},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},setTimeout,clearTimeout,console});
for(const f of ['scene-art.js','scene-art-extra.js','character-cg.js','story-data.js','story-extra.js','dialogue-rewrite.js','choice-depth.js','school-system.js','graduation-story.js','life-expansion.js','dialogue-polish.js','hobby-rewrite.js','story-followups.js','choice-polish.js'])vm.runInContext(readFileSync(new URL(f,import.meta.url),'utf8'),ctx,{filename:f});
const html=readFileSync(new URL('index.html',import.meta.url),'utf8');
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],ctx,{filename:'index.html'});
const checkpoint=()=>JSON.parse(storage.get('distance-v01')).auto;
const click=(id,index=0)=>get(id).children[index].onclick();
get('newGame').onclick();
assert.match(get('panel').innerHTML,/주인공 이름/);
assert.equal(storage.has('distance-v01'),false,'opening name entry must not overwrite saves');
get('startPlayerName').value='민재';
get('nameForm').onsubmit({preventDefault(){}});
assert.equal(checkpoint().playerName,'민재');
assert.match(get('continueGame').textContent,/민재/);
assert.equal(get('cgFrame').dataset.outfit,'PJ_A');
assert.equal(get('cgLayer').classList.contains('hidden'),false);
assert.equal(get('dmWindow').classList.contains('hidden'),false);
assert.equal(get('textbox').classList.contains('hidden'),true);
for(let i=0;i<11;i++)click('dmActions');
assert.match(get('dmFeed').innerHTML,/유우리 콘서트 예매/);
assert.equal(get('dmActions').children.length,5);
click('dmActions',0);
assert.match(get('dmFeed').innerHTML,/예매 시작할 때 전화해/);
assert.match(get('dmFeed').innerHTML,/전화하면 자리표부터 보여줄게/);
assert.equal(checkpoint().reply.choice,0);
const size=checkpoint().dmLog.length;
get('continueGame').onclick();
assert.equal(checkpoint().dmLog.length,size,'restoring a save must not duplicate the latest DM');
click('dmActions');click('dmActions');
assert.equal(checkpoint().node,'race');
assert.equal(get('dmWindow').classList.contains('hidden'),true);
assert.equal(get('textbox').classList.contains('hidden'),false);
assert.ok(get('app').classList.contains('cg-remote'),'booking concert tickets remotely must use a separate character illustration');
assert.match(get('cgCaption').textContent,/음성 채팅/);
assert.match(get('scene').style.backgroundImage,/study_room-evening\.webp/);
assert.match(get('cgFrame').style.backgroundImage,/face\/neutral\.webp\?v=10.*body\/PJ_A\.webp\?v=10/);
get('dmBtn').onclick();
assert.match(get('panel').innerHTML,/DM 기록/);
assert.match(get('panel').innerHTML,/예매 시작할 때 전화해/);
assert.doesNotMatch(get('panel').innerHTML,/풀다 만 문제집/);
const loadAt=(node,flags=[],line=ctx.window.VN_STORY[node].lines.length-1,dmLog=[])=>{
  const data=JSON.parse(storage.get('distance-v01'));
  data.auto={...data.auto,node,line,flags,reply:null,ended:null,concertTicket:null,scores:{affection:0,trust:0,comfort:0,spark:0,strain:0},log:[],dmLog};
  storage.set('distance-v01',JSON.stringify(data));
  get('continueGame').onclick();
};
loadAt('race');
assert.ok(checkpoint().flags.includes('learnedConcert'));
assert.equal(get('choices').children.filter(c=>c.className==='choice').length,5);
click('choices',0);
click('choices');click('choices');
assert.equal(checkpoint().node,'raceB');
assert.equal(get('choices').children[0].textContent,'반응속도 테스트');
let pendingSignal,paintSignal;
const clickTicket=(stamp=0)=>get('ticketAction').onclick({timeStamp:stamp});
ctx.setTimeout=fn=>(pendingSignal=fn,1);
ctx.clearTimeout=()=>{pendingSignal=null};
ctx.requestAnimationFrame=fn=>(paintSignal=fn,2);
ctx.cancelAnimationFrame=()=>{paintSignal=null};
ctx.performance={now:()=>1000};
click('choices');
clickTicket();
clickTicket();
assert.match(get('ticketHint').textContent,/일찍/);
assert.equal(pendingSignal,null,'a false start must cancel the countdown');
assert.equal(checkpoint().concertTicket,null);
clickTicket();
pendingSignal();
get('closeModal').onclick();
assert.equal(paintSignal,null,'closing the modal must cancel the pending signal frame');
assert.equal(checkpoint().line,0);
for(const [ms,roll,row] of [[0,0,1],[200,0,1],[201,0,2],[400,0,2],[401,0,3],[450,0,3],[451,0,4],[500,0,4],[501,0,5],[550,.5,8],[599,.999,10],[600,0,null],[900,0,null]]){
  loadAt('raceB',[],0);
  vm.runInContext('Math.random=()=>'+roll,ctx);
  click('choices');
  clickTicket();
  pendingSignal();
  paintSignal();
  assert.equal(get('ticketAction').textContent,'예매하기');
  clickTicket(1000+ms);
  assert.equal(checkpoint().concertTicket.ms,ms);
  assert.equal(checkpoint().concertTicket.row,row);
  const result=row===1?'앞줄 2자리':row?`${row}열 2자리`:'통로석 1자리';
  assert.ok(get('panel').innerHTML.includes(result));
  get('ticketContinue').onclick();
  assert.equal(get('choices').children[0].textContent,'계속');
  get('continueGame').onclick();
  assert.equal(checkpoint().concertTicket.row,row,'the assigned seats must survive a reload');
  if(row)assert.ok(get('dialogue').textContent.includes(result));
}
loadAt('raceB',[],0);
click('choices');
clickTicket();
pendingSignal();
paintSignal();
clickTicket(1200);
get('ticketContinue').onclick();
for(let i=0;i<12;i++)click('choices');
assert.match(get('choices').children[0].innerHTML,/나란히 앉아서/);
click('choices');
assert.match(get('dialogue').textContent,/두 자리 예매할게/);
get('continueGame').onclick();
assert.match(get('dialogue').textContent,/두 자리 예매할게/);
Object.assign(ctx,{setTimeout,clearTimeout,requestAnimationFrame:undefined,cancelAnimationFrame:undefined});
loadAt('raceB');
assert.match(get('dialogue').textContent,/아직 결제 버튼/);
for(const [choice,reply] of [[0,/한 자리 예매했어/],[1,/결제 안 하고 기다려/],[2,/여기까지 있어 줘서 고마워/]]){
  loadAt('raceB');
  click('choices',choice);
  assert.match(get('dialogue').textContent,reply);
  assert.equal(checkpoint().reply.next,'morningRoutine');
}
loadAt('carPhoto');
assert.ok(checkpoint().flags.includes('learnedCar'));
assert.ok(checkpoint().flags.includes('learnedTrack'));
assert.ok(checkpoint().flags.includes('learnedConcert'));
loadAt('raceReplay',[],0);
assert.match(get('scene').style.backgroundImage,/f1_yas_marina-sunset\.webp/);
assert.ok(get('app').classList.contains('cg-remote'));
loadAt('trackMemory',['learnedTrack']);
const trackIndex=get('dmActions').children.findIndex(c=>c.innerHTML.includes('야스 마리나'));
assert.ok(trackIndex>=0);
click('dmActions',trackIndex);
assert.equal(checkpoint().scores.affection,2);
assert.ok(checkpoint().flags.includes('rememberTrack'));
assert.match(get('dmFeed').innerHTML,/야스 마리나 좋아한다고 한 거 기억했어/);
loadAt('trackMemory',[]);
assert.ok(get('dmActions').children.every(c=>!c.innerHTML.includes('야스 마리나')));
assert.ok(get('dmActions').children.some(c=>c.innerHTML.includes('오늘 네가 보고 싶은 그랑프리')));
loadAt('carRecall',['learnedCar']);
const carIndex=get('dmActions').children.findIndex(c=>c.innerHTML.includes('애스턴 마틴 발키리'));
assert.ok(carIndex>=0);
click('dmActions',carIndex);
assert.equal(checkpoint().scores.affection,3);
assert.ok(checkpoint().flags.includes('rememberCar'));
assert.match(get('dmFeed').innerHTML,/발키리가 내 최애인 거 기억했어/);
loadAt('musicChat');
assert.ok(checkpoint().flags.includes('learnedMusic'));
assert.ok(checkpoint().flags.includes('learnedArtists'));
const chooseText=(box,text)=>{
  const index=get(box).children.findIndex(c=>c.innerHTML.includes(text));
  assert.ok(index>=0,'choice missing: '+text);
  click(box,index);
};
chooseText('dmActions','왜 좋아하는지 한 줄');
assert.equal(checkpoint().reply.next,'playlistExchange');
get('continueGame').onclick();
click('dmActions');
assert.equal(checkpoint().node,'playlistExchange');
for(let i=1;i<ctx.window.VN_STORY.playlistExchange.lines.length;i++)click('dmActions');
chooseText('dmActions','한 정거장 일찍');
assert.ok(checkpoint().flags.includes('sharedSongStory'));
assert.equal(checkpoint().reply.next,'clubNotice');
loadAt('winterLetter',['sharedSongStory']);
chooseText('dmActions','버스에서 있었던 날');
assert.match(get('dmFeed').innerHTML,/나도 창밖을 보게/);
loadAt('winterLetter',['learnedConcert','learnedArtists']);
const concertIndex=get('dmActions').children.findIndex(c=>c.innerHTML.includes('통로부터 볼까'));
const songsIndex=get('dmActions').children.findIndex(c=>c.innerHTML.includes('J-POP 다섯 곡'));
assert.ok(concertIndex>=0&&songsIndex>=0);
click('dmActions',concertIndex);
assert.ok(checkpoint().flags.includes('rememberConcert'));
assert.equal(checkpoint().scores.affection,2);
loadAt('winterLetter',['learnedArtists']);
click('dmActions',get('dmActions').children.findIndex(c=>c.innerHTML.includes('J-POP 다섯 곡')));
assert.ok(checkpoint().flags.includes('rememberArtists'));
assert.match(get('dmFeed').innerHTML,/수평선.*히어로가 없는 거리.*LOSER.*BOW AND ARROW.*베텔기우스/);
loadAt('winterLetter',[]);
assert.ok(get('dmActions').children.every(c=>!c.innerHTML.includes('통로부터 볼까')&&!c.innerHTML.includes('J-POP 다섯 곡')));
loadAt('winterLetter',['learnedEsports','rememberEsports'],6,[
  {key:'prologue:main:9',day:1,who:'y',text:'오늘 T1 경기 하는데 잠깐 같이 볼래?'},
  {key:'winterLetter:choice:4',day:239,who:'p',text:'T1 경기 보다 케리아 생각났어. 네가 팀원을 챙기는 플레이가 좋다고 했잖아.'},
]);
assert.ok(checkpoint().flags.includes('learnedConcert'));
assert.ok(checkpoint().flags.includes('rememberConcert'));
assert.doesNotMatch(get('dmFeed').innerHTML,/T1|케리아/);
assert.match(get('dmFeed').innerHTML,/유우리 콘서트 예매/);
assert.match(get('dmFeed').innerHTML,/통로부터 볼까/);
loadAt('examOne',[]);
assert.equal(checkpoint().school.exams.length,1);
const exam=checkpoint().school.exams[0].score;
get('continueGame').onclick();
assert.equal(checkpoint().school.exams.length,1);
assert.equal(checkpoint().school.exams[0].score,exam);
loadAt('examReviewOne',[],0);
assert.match(get('dialogue').textContent,/성적표/);
assert.ok(!get('dialogue').textContent.includes('{EXAM_SCORE}'));
get('schoolBtn').onclick();
assert.match(get('panel').innerHTML,/학교생활 기록/);
assert.match(get('panel').innerHTML,/1학기 중간고사/);
loadAt('midDating',[]);
assert.equal(get('choices').children.length,3);
click('choices',0);
assert.equal(checkpoint().relationship,'dating');
assert.equal(checkpoint().ended,null);
assert.equal(checkpoint().reply.next,'newDistance');
get('statusBtn').onclick();
assert.match(get('panel').innerHTML,/상태창/);
assert.match(get('panel').innerHTML,/학교 일정/);
assert.match(get('panel').innerHTML,/연인/);
get('statusAlbum').onclick();
assert.match(get('panel').innerHTML,/추억 앨범/);
assert.match(get('panel').innerHTML,/첫 메시지/);
assert.match(get('panel').innerHTML,/아직 열리지 않은 기억/);
loadAt('graduationPhoto',[],0);
assert.equal(checkpoint().ended,null);
assert.match(get('day').textContent,/340/);
get('statusBtn').onclick();
get('statusAlbum').onclick();
assert.match(get('panel').innerHTML,/졸업 사진/);
loadAt('school',[],3);
assert.equal(get('cgFrame').dataset.outfit,'UNI_A');
assert.ok(get('app').classList.contains('cg-full'));
assert.match(get('scene').style.backgroundImage,/school_classroom-day\.webp/);
const bodyBefore=get('cgFrame').style.backgroundImage.split(', ')[1];
loadAt('school',[],6);
assert.equal(get('cgFrame').style.backgroundImage.split(', ')[1],bodyBefore,'expression changes must keep the same body');
assert.match(get('cgFrame').style.backgroundImage,/face\/happy\.webp/);
loadAt('nextday',[],3);
assert.ok(get('app').classList.contains('cg-full'));
assert.match(get('cgAmbient').style.backgroundImage,/school_corridor-day/);
loadAt('nextday',[],1);
assert.match(get('dialogue').textContent,/민재/);
loadAt('nextday',[],2);
assert.equal(get('speaker').textContent,'민재');
// These scenes use the supplied V11 artwork in gameplay.
const v11BackgroundCases = [
  ['quiet', 'station_platform-evening'],
  ['lateWait', 'station_platform-evening'],
  ['futurePaths', 'station_platform-day'],
  ['festivalClean', 'school_auditorium-day'],
  ['teacherThanks', 'school_auditorium-day'],
  ['graduation', 'school_auditorium-day'],
  ['bookstoreStop', 'bookstore-day'],
  ['holidayDay', 'park_summer-day'],
  ['clubMedia', 'school_clubroom-day'],
  ['termClub', 'school_clubroom-day'],
  ['careerFollow', 'school_counseling-day'],
  ['counselorVisit', 'school_counseling-day'],
  ['rain', 'residential_street-rain'],
  ['rainB', 'residential_street-rain'],
  ['rainFollow', 'home_living-evening'],
];
for (const [id, background] of v11BackgroundCases) {
  loadAt(id);
  const expected = `url("assets/layered/backgrounds/${background}.webp")`;
  assert.equal(get('scene').style.backgroundImage, expected, id);
  assert.equal(get('cgAmbient').style.backgroundImage, expected, id);
  assert.equal(readFileSync(new URL(`assets/layered/backgrounds/${background}.webp`, import.meta.url)).toString('ascii', 8, 12), 'WEBP');
}
loadAt('rain',[],2);
assert.ok(get('app').classList.contains('cg-full'));
assert.doesNotMatch(html, /<canvas\b|rain-effect\.js|VN_SET_RAIN/);
loadAt('sportsDay',[],2);
assert.equal(get('cgFrame').dataset.outfit,'SPORT_B');
loadAt('dmNight',[],1);
assert.equal(get('cgFrame').dataset.outfit,'PJ_B');
assert.equal(get('cgLayer').dataset.time,'night');
assert.ok(get('app').classList.contains('cg-dm'));
assert.ok(!get('app').classList.contains('cg-full'));
loadAt('winterWalk',[],1);
assert.equal(get('cgFrame').dataset.outfit,'WIN_A');
const previous=JSON.parse(storage.get('distance-v01'));
get('newGame').onclick();
assert.deepEqual(JSON.parse(storage.get('distance-v01')),previous,'name entry is non-destructive until submitted');
get('startPlayerName').value='서준';get('nameForm').onsubmit({preventDefault(){}});
assert.equal(checkpoint().playerName,'서준');
storage.set('distance-v01',JSON.stringify(previous));
get('continueGame').onclick();
assert.equal(checkpoint().playerName,'민재','loading an earlier save must restore its own protagonist name');
console.log('DM progression, response bubbles, autosave, restoration, scene switching, and message-only history passed.');
