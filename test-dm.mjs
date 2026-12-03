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
for(const f of ['scene-art.js','story-data.js','story-extra.js'])vm.runInContext(readFileSync(new URL(f,import.meta.url),'utf8'),ctx,{filename:f});
const html=readFileSync(new URL('index.html',import.meta.url),'utf8');
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],ctx,{filename:'index.html'});
const checkpoint=()=>JSON.parse(storage.get('distance-v01')).auto;
const click=(id,index=0)=>get(id).children[index].onclick();
get('newGame').onclick();
assert.equal(get('dmWindow').classList.contains('hidden'),false);
assert.equal(get('textbox').classList.contains('hidden'),true);
for(let i=0;i<7;i++)click('dmActions');
assert.match(get('dmFeed').innerHTML,/뭐 하고 있어/);
assert.equal(get('dmActions').children.length,3);
click('dmActions',0);
assert.match(get('dmFeed').innerHTML,/좋지\. 뭐 하고 놀까/);
assert.match(get('dmFeed').innerHTML,/오예/);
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
assert.match(get('panel').innerHTML,/좋지\. 뭐 하고 놀까/);
assert.doesNotMatch(get('panel').innerHTML,/책상 위의 탁상시계/);
console.log('DM progression, response bubbles, autosave, restoration, scene switching, and message-only history passed.');
