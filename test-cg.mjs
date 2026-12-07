import assert from 'node:assert/strict';
import {existsSync,statSync} from 'node:fs';
globalThis.window={};
for(const f of ['story-data.js','story-extra.js','dialogue-rewrite.js','choice-depth.js','school-system.js','graduation-story.js','life-expansion.js','character-cg.js'])await import('./'+f);
const api=window.VN_CG,story=window.VN_STORY;
const seenOutfits=new Set(),seenMoods=new Set();
let scenes=0,lines=0,bytes=0;
for(const [outfit] of Object.entries(api.outfits)){
  const file=new URL('./assets/cg/'+outfit+'.webp',import.meta.url);
  assert.ok(existsSync(file));bytes+=statSync(file).size;
  for(const mood of api.expressions){
    const el={style:{},dataset:{}},row=api.expressions.indexOf(mood);
    api.style(el,{outfit,mood,row,url:'assets/cg/'+outfit+'.webp'});
    assert.equal(el.dataset.outfit,outfit);assert.equal(el.dataset.mood,mood);
    assert.equal(el.style.backgroundPosition,'50% '+(row/6*100)+'%');
  }
}
for(const [id,node] of Object.entries(story)){
  seenOutfits.add(api.outfitFor(id,node));scenes++;
  for(const line of [...node.lines,...(node.choices||[]).flatMap(c=>c.replies||[])]){
    if(line[0]!=='y')continue;
    const mood=api.moodFor(id,line);assert.ok(api.expressions.includes(mood));seenMoods.add(mood);lines++;
  }
  for(let i=0;i<node.lines.length;i++){
    const cg=api.pick(id,node,node,i);
    if(cg)assert.ok(api.outfits[cg.outfit]&&api.expressions[cg.row]===cg.mood);
  }
}
assert.equal(api.count,98);assert.equal(seenOutfits.size,14);assert.equal(seenMoods.size,7);
console.log('CG assets:',api.count,'Outfits in scene map:',seenOutfits.size,'Expressive categories:',seenMoods.size,'Scenes:',scenes,'Character lines:',lines,'Asset bytes:',bytes);
