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
for(const f of ['scene-art.js','scene-art-extra.js','character-cg.js','story-data.js','story-extra.js','dialogue-rewrite.js','choice-depth.js','school-system.js','graduation-story.js','life-expansion.js'])vm.runInContext(readFileSync(new URL(f,import.meta.url),'utf8'),ctx,{filename:f});
const html=readFileSync(new URL('index.html',import.meta.url),'utf8');
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],ctx,{filename:'index.html'});
const checkpoint=()=>JSON.parse(storage.get('distance-v01')).auto;
const click=(id,index=0)=>get(id).children[index].onclick();
get('newGame').onclick();
assert.equal(get('cgFrame').dataset.outfit,'PJ_A');
assert.equal(get('cgLayer').classList.contains('hidden'),false);
assert.equal(get('dmWindow').classList.contains('hidden'),false);
assert.equal(get('textbox').classList.contains('hidden'),true);
for(let i=0;i<11;i++)click('dmActions');
assert.match(get('dmFeed').innerHTML,/머해/);
assert.equal(get('dmActions').children.length,5);
click('dmActions',0);
assert.match(get('dmFeed').innerHTML,/좋아\. 뭐 할까/);
assert.match(get('dmFeed').innerHTML,/오 좋지/);
assert.equal(checkpoint().reply.choice,0);
const size=checkpoint().dmLog.length;
get('continueGame').onclick();
assert.equal(checkpoint().dmLog.length,size,'restoring a save must not duplicate the latest DM');
click('dmActions');click('dmActions');
assert.equal(checkpoint().node,'race');
assert.equal(get('dmWindow').classList.contains('hidden'),true);
assert.equal(get('textbox').classList.contains('hidden'),false);
get('dmBtn').onclick();
assert.match(get('panel').innerHTML,/DM 기록/);
assert.match(get('panel').innerHTML,/좋아\. 뭐 할까/);
assert.doesNotMatch(get('panel').innerHTML,/풀다 만 문제집/);
const loadAt=(node,flags=[],line=ctx.window.VN_STORY[node].lines.length-1)=>{
  const data=JSON.parse(storage.get('distance-v01'));
  data.auto={...data.auto,node,line,flags,reply:null,ended:null,scores:{affection:0,trust:0,comfort:0,spark:0,strain:0},log:[],dmLog:[]};
  storage.set('distance-v01',JSON.stringify(data));
  get('continueGame').onclick();
};
loadAt('carPhoto');
assert.ok(checkpoint().flags.includes('learnedCar'));
assert.ok(checkpoint().flags.includes('learnedTrack'));
loadAt('trackMemory',['learnedTrack']);
const trackIndex=get('dmActions').children.findIndex(c=>c.innerHTML.includes('스파 프랑코샹'));
assert.ok(trackIndex>=0);
click('dmActions',trackIndex);
assert.equal(checkpoint().scores.affection,2);
assert.ok(checkpoint().flags.includes('rememberTrack'));
loadAt('trackMemory',[]);
assert.ok(get('dmActions').children.every(c=>!c.innerHTML.includes('스파 프랑코샹')));
assert.ok(get('dmActions').children.some(c=>c.innerHTML.includes('오늘 네가 달리고 싶은 곳')));
loadAt('carRecall',['learnedCar']);
const carIndex=get('dmActions').children.findIndex(c=>c.innerHTML.includes('911 GT3'));
assert.ok(carIndex>=0);
click('dmActions',carIndex);
assert.equal(checkpoint().scores.affection,3);
assert.ok(checkpoint().flags.includes('rememberCar'));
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
loadAt('sportsDay',[],2);
assert.equal(get('cgFrame').dataset.outfit,'SPORT_B');
loadAt('dmNight',[],1);
assert.equal(get('cgFrame').dataset.outfit,'PJ_B');
assert.equal(get('cgLayer').dataset.time,'night');
loadAt('winterWalk',[],1);
assert.equal(get('cgFrame').dataset.outfit,'WIN_A');
console.log('DM progression, response bubbles, autosave, restoration, scene switching, and message-only history passed.');
