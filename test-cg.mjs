import assert from 'node:assert/strict';
import {existsSync,statSync,readFileSync} from 'node:fs';
globalThis.window={};
for(const f of ['scene-art.js','scene-art-extra.js','story-data.js','story-extra.js','dialogue-rewrite.js','choice-depth.js','school-system.js','graduation-story.js','life-expansion.js','dialogue-polish.js','hobby-rewrite.js','story-followups.js','character-cg.js'])await import('./'+f);
const api=window.VN_CG,story=window.VN_STORY;
const manifest=JSON.parse(readFileSync(new URL('./assets/layered/manifest.json',import.meta.url),'utf8'));
const seenOutfits=new Set(),seenMoods=new Set(),seenBackgrounds=new Set();
let scenes=0,lines=0,bytes=0;
const assets=[];
const add=path=>{const file=new URL('./'+path,import.meta.url);assert.ok(existsSync(file),path);bytes+=statSync(file).size;assets.push(path)};
for(const outfit of Object.keys(api.outfits))add('assets/layered/body/'+outfit+'.webp');
for(const mood of api.expressions)add('assets/layered/face/'+mood+'.webp');
for(const bg of api.backgrounds)add('assets/layered/backgrounds/'+bg+'.webp');
assert.equal(assets.length,42);
assert.equal(Object.keys(manifest.outfits).length,14);assert.equal(Object.keys(manifest.emotions).length,7);
assert.deepEqual(api.outfits,manifest.outfits);
assert.deepEqual([...api.backgrounds].sort(),Object.keys(manifest.backgrounds).sort());
for(const [id,node] of Object.entries(story)){
  seenOutfits.add(api.outfitFor(id,node));scenes++;
  const bg=api.backgroundFor(id,node);if(bg){assert.ok(api.backgrounds.includes(bg));seenBackgrounds.add(bg);}
  else assert.match(api.sceneArt(id,node),/^url\("data:image\/svg\+xml,/);
  for(const line of [...node.lines,...(node.choices||[]).flatMap(c=>c.replies||[])]){
    if(line[0]!=='y')continue;
    const mood=api.moodFor(id,line);assert.ok(api.expressions.includes(mood));seenMoods.add(mood);lines++;
  }
  for(let i=0;i<node.lines.length;i++){
    const cg=api.pick(id,node,node,i);
    if(cg){assert.ok(api.outfits[cg.outfit]&&api.expressions[cg.row]===cg.mood);
      for(const url of [cg.body,cg.face]){
        const [path,version]=url.split('?');
        assert.ok(assets.includes(path));assert.equal(version,'v=10');
      }
      assert.ok(['full','remote','dm'].includes(cg.mode));if(node.dm)assert.equal(cg.mode,'dm');else if(node.theme==='watch')assert.equal(cg.mode,'remote');
      const el={style:{},dataset:{}};api.style(el,cg);assert.equal(el.style.backgroundImage,api.layers(cg));assert.equal(el.style.backgroundPosition,api.layerPosition);assert.equal(el.style.backgroundSize,api.layerSize);
      assert.equal(el.dataset.outfit,cg.outfit);assert.equal(el.dataset.mood,cg.mood);}
  }
}
assert.equal(api.count,98);assert.equal(seenOutfits.size,14);assert.equal(seenMoods.size,7);
assert.equal(api.backgroundFor('school',story.school),'school_classroom-day');
assert.equal(api.backgroundFor('library',story.library),'school_classroom-sunset');
assert.equal(api.backgroundFor('firstTermAfternoon',story.firstTermAfternoon),'school_rooftop-sunset');
for(const id of ['race','raceB'])assert.equal(api.backgroundFor(id,story[id]),'study_room-evening');
assert.equal(api.backgroundFor('friendWeekend',story.friendWeekend),'home_living-evening');
assert.equal(api.backgroundFor('raceReplay',story.raceReplay),'f1_yas_marina-sunset');
assert.equal(api.backgroundFor('sportsDay',story.sportsDay),'school_sportsfield-day');
assert.equal(api.backgroundFor('graduationPhoto',story.graduationPhoto),'school_courtyard-day');
assert.equal(api.backgroundFor('gradEnd',story.gradEnd),'school_courtyard-sunset');
assert.equal(api.backgroundFor('winterPark',{day:250,loc:'공원',theme:'park'}),'park_winter-day');
console.log('Layered assets:',assets.length,'Valid combinations:',api.count,'Outfits:',seenOutfits.size,'Expressions:',seenMoods.size,'Mapped supplied backgrounds:',seenBackgrounds.size,'Scenes:',scenes,'Character lines:',lines,'Asset bytes:',bytes);
