import { readFileSync } from 'node:fs';
globalThis.window={};
await import('./story-data.js');
await import('./story-extra.js');
await import('./dialogue-rewrite.js');
await import('./scene-art.js');
const html = readFileSync(new URL('./index.html', import.meta.url),'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const cut = script.indexOf('$("newGame").onclick');
const prefix = script.slice(0,cut).replace(/^\s*\(\(\)=>\{/, '');
const make = new Function(prefix + '\nreturn {story,endings,endingKey,setState(s){state=s}};');
const {story,endings,endingKey,setState} = make();
let authoredLines=0,choiceReplies=0,choices=0,dmScenes=0;
for(const [key,node] of Object.entries(story)){
  if(!node.lines.length) throw new Error(`empty scene: ${key}`);
  if(!window.SCENE_ART.get(node.theme).startsWith('url("data:image/svg+xml,'))throw new Error(`missing art: ${node.theme}`);
  authoredLines+=node.lines.length;
  if(node.dm)dmScenes++;
  for(const choice of node.choices||[]){if(!choice.replies?.length)throw new Error(`missing reply: ${key}`);choices++;choiceReplies+=choice.replies.length;}
}
const base = {affection:0,trust:0,comfort:0,spark:0,strain:0};
const counts = {};
function dfs(key, scores, flags, depth=0){
  if(depth>40) throw new Error('cycle');
  const node=story[key]; if(!node) throw new Error(`missing ${key}`);
  if(node.ending){setState({scores,flags});const result=endingKey();counts[result]=(counts[result]||0)+1;return;}
  if(node.choices) for(const c of node.choices){const next={...scores};for(const [k,v] of Object.entries(c.delta))next[k]=Math.max(0,next[k]+v);dfs(c.next,next,c.flag?[...new Set([...flags,c.flag])]:flags,depth+1);}
  else dfs(node.next,scores,flags,depth+1);
}
dfs('prologue',base,[]);
for(const k of Object.keys(endings)) if(!counts[k]) throw new Error(`unreachable: ${k}`);
for(const id of ['prologue','carPhoto','musicChat','dmNight','rainFollow','thought','conflict','space','lastDM'])if(!story[id]?.dm)throw new Error(`missing DM scene: ${id}`);
console.log('Nodes:',Object.keys(story).length,'DM scenes:',dmScenes,'Backgrounds:',window.SCENE_ART.count,'Main dialogue lines:',authoredLines,'Choice reply lines:',choiceReplies,'Choices:',choices,'Endings:',counts,'Total complete paths:',Object.values(counts).reduce((a,b)=>a+b,0));
