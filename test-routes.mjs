import { readFileSync } from 'node:fs';
globalThis.window={};
await import('./story-data.js');
await import('./story-extra.js');
await import('./dialogue-rewrite.js');
await import('./choice-depth.js');
await import('./scene-art.js');
const html = readFileSync(new URL('./index.html', import.meta.url),'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const cut = script.indexOf('$("newGame").onclick');
const prefix = script.slice(0,cut).replace(/^\s*\(\(\)=>\{/, '');
const make = new Function(prefix + '\nreturn {story,endings,endingKey,allowedChoices,setState(s){state=s}};');
const {story,endings,endingKey,allowedChoices,setState} = make();
let authoredLines=0,choiceReplies=0,choices=0,dmScenes=0;
for(const [key,node] of Object.entries(story)){
  if(!node.lines.length) throw new Error(`empty scene: ${key}`);
  if(!window.SCENE_ART.get(node.theme).startsWith('url("data:image/svg+xml,'))throw new Error(`missing art: ${node.theme}`);
  authoredLines+=node.lines.length;
  if(node.dm)dmScenes++;
  for(const choice of node.choices||[]){if(!choice.replies?.length)throw new Error(`missing reply: ${key}`);choices++;choiceReplies+=choice.replies.length;}
}
const base = {affection:0,trust:0,comfort:0,spark:0,strain:0};
const counts = {}, visited = new Set();
let seed=0xA73BD9;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function play(strategy){
  let key='prologue',scores={...base},flags=[];
  for(let depth=0;depth<45;depth++){
    const node=story[key];if(!node)throw new Error('missing '+key);visited.add(key);
    flags=[...new Set([...flags,...(node.learns||[])])];
    if(node.ending){setState({scores,flags});const result=endingKey();counts[result]=(counts[result]||0)+1;return result;}
    if(!node.choices){key=node.next;continue;}
    const choices=allowedChoices(node,flags);if(!choices.length)throw new Error('no choices '+key);
    const item=strategy?strategy(choices,node,key,flags,scores):choices[Math.floor(rand()*choices.length)];
    if(!choices.includes(item))throw new Error('bad strategy');
    for(const [k,v] of Object.entries(item.delta))scores[k]=Math.max(0,(scores[k]||0)+v);
    if(item.flag)flags=[...new Set([...flags,item.flag])];key=item.next;
  }
  throw new Error('cycle or too many scenes');
}
for(const [key,node] of Object.entries(story)){
  if(node.choices){for(const c of node.choices)if(!story[c.next])throw new Error('broken choice edge '+key);}
  else if(!node.ending&&!story[node.next])throw new Error('missing next '+key);
}
for(let i=0;i<50000;i++)play();
for(let i=0;i<1000;i++)play((choices,node,key)=>choices.find(c=>c.flag?.startsWith('remember'))||choices.find(c=>key==='final'&&c.flag==='confess')||choices.find(c=>key==='conflict'&&c.flag==='repair')||choices[Math.floor(rand()*choices.length)]);
for(const k of Object.keys(endings)) if(!counts[k]) throw new Error(`unreachable: ${k}`);
for(const id of ['prologue','carPhoto','musicChat','dmNight','rainFollow','trackMemory','thought','conflict','space','carRecall','lastDM'])if(!story[id]?.dm)throw new Error(`missing DM scene: ${id}`);
for(const key of Object.keys(story))if(!visited.has(key))throw new Error('unvisited scene '+key);
console.log('Nodes:',Object.keys(story).length,'DM scenes:',dmScenes,'Backgrounds:',window.SCENE_ART.count,'Main dialogue lines:',authoredLines,'Choice reply lines:',choiceReplies,'Choices:',choices,'Endings:',counts,'Simulated complete paths:',Object.values(counts).reduce((a,b)=>a+b,0));
