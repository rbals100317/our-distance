import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('./index.html', import.meta.url),'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const cut = script.indexOf('$("newGame").onclick');
const prefix = script.slice(0,cut).replace(/^\s*\(\(\)=>\{/, '');
const make = new Function(prefix + '\nreturn {story,endings,endingKey,setState(s){state=s}};');
const {story,endings,endingKey,setState} = make();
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
console.log('Nodes:',Object.keys(story).length,'Endings:',counts,'Total complete paths:',Object.values(counts).reduce((a,b)=>a+b,0));
