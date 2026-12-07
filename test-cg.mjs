import assert from 'node:assert/strict';
import {existsSync,statSync} from 'node:fs';
globalThis.window={};
for(const f of ['story-data.js','story-extra.js','dialogue-rewrite.js','choice-depth.js','school-system.js','graduation-story.js','life-expansion.js','dialogue-polish.js','character-cg.js'])await import('./'+f);
const api=window.VN_CG,story=window.VN_STORY;
const seenOutfits=new Set(),seenMoods=new Set();
let scenes=0,lines=0,bytes=0;
for(const [outfit] of Object.entries(api.outfits)){
  for(const mood of api.expressions){
    const url='assets/cg-ultra/'+outfit+'-'+mood+'.webp';
    const file=new URL('./'+url,import.meta.url);
    assert.ok(existsSync(file),url);bytes+=statSync(file).size;
    const el={style:{},dataset:{}},row=api.expressions.indexOf(mood);
    api.style(el,{outfit,mood,row,url});
    assert.equal(el.dataset.outfit,outfit);assert.equal(el.dataset.mood,mood);
    assert.equal(el.style.backgroundPosition,'center');
    assert.equal(el.style.backgroundImage,'url("'+url+'")');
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
    if(cg){assert.ok(api.outfits[cg.outfit]&&api.expressions[cg.row]===cg.mood);assert.ok(existsSync(new URL('./'+cg.url,import.meta.url)),cg.url);assert.ok(['full','context','remote','dm'].includes(cg.mode));if(node.dm)assert.equal(cg.mode,'dm');else if(node.theme==='racing')assert.equal(cg.mode,'remote');else if(['rain','station','street'].includes(node.theme))assert.equal(cg.mode,'context');}
  }
}
assert.equal(api.count,98);assert.equal(seenOutfits.size,14);assert.equal(seenMoods.size,7);
console.log('CG assets:',api.count,'Outfits in scene map:',seenOutfits.size,'Expressive categories:',seenMoods.size,'Scenes:',scenes,'Character lines:',lines,'Asset bytes:',bytes);
