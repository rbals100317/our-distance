import { readFileSync } from 'node:fs';
globalThis.window={};
await import('./story-data.js');
await import('./story-extra.js');
await import('./dialogue-rewrite.js');
await import('./choice-depth.js');
await import('./school-system.js');
await import('./graduation-story.js');
await import('./life-expansion.js');
const beforePolish=Object.fromEntries(Object.entries(window.VN_STORY).map(([id,n])=>[id,{lines:n.lines.length,choices:(n.choices||[]).map(c=>({next:c.next,flag:c.flag,requires:c.requires,requiresStatus:c.requiresStatus,delta:c.delta,school:c.school,status:c.status,nextWhen:c.nextWhen,replies:c.replies.length}))}]));
await import('./dialogue-polish.js');
for(const [id,node] of Object.entries(window.VN_STORY)){
  const stable=JSON.stringify({lines:node.lines.length,choices:(node.choices||[]).map(c=>({next:c.next,flag:c.flag,requires:c.requires,requiresStatus:c.requiresStatus,delta:c.delta,school:c.school,status:c.status,nextWhen:c.nextWhen,replies:c.replies.length}))});
  if(stable!==JSON.stringify(beforePolish[id]))throw Error('save or route compatibility broken: '+id);
  for(const line of [...node.lines,...(node.choices||[]).flatMap(c=>c.replies)])if(!['p','y','n'].includes(line[0])||!line[1]?.trim())throw Error('invalid dialogue in '+id);
}
await import('./hobby-rewrite.js');
for(const [id,node] of Object.entries(window.VN_STORY)){
  const old=beforePolish[id];
  const stable=JSON.stringify({lines:node.lines.length,choices:(node.choices||[]).slice(0,old.choices.length).map(c=>({next:c.next,flag:c.flag,requires:c.requires,requiresStatus:c.requiresStatus,delta:c.delta,school:c.school,status:c.status,nextWhen:c.nextWhen,replies:c.replies.length}))});
  if(stable!==JSON.stringify(old))throw Error('hobby revision changed an existing route: '+id);
  if(node.theme==='racing')throw Error('simulation scene remains: '+id);
}
const music=window.VN_STORY.musicChat.lines.map(l=>l[1]).join(' ');
for(const name of ['유우리','요네즈 켄시','back number','수평선','히어로가 없는 거리','LOSER','BOW AND ARROW','베텔기우스'])if(!music.includes(name))throw Error('missing favorite: '+name);
const f1=window.VN_STORY.carPhoto.lines.map(l=>l[1]).join(' ');
for(const item of ['F1','야스 마리나','애스턴 마틴 발키리','막스 베르스타펜','막스 진짜 광팬'])if(!f1.includes(item))throw Error('missing preference: '+item);
const beforeFollowups=structuredClone(window.VN_STORY);
await import('./story-followups.js');
for(const [id,previous] of Object.entries(beforeFollowups)){
  const current=window.VN_STORY[id];
  const originalChoices=Array.isArray(current.choices)?current.choices.slice(0,previous.choices.length):current.choices;
  if(JSON.stringify({...current,choices:originalChoices})!==JSON.stringify(previous)){
    throw Error('existing scene or saved reply index changed: '+id);
  }
}
// Editorial changes may touch dialogue, but save positions and route rules must stay identical.
const layout=()=>Object.fromEntries(Object.entries({...window.VN_STORY,raceBPair:window.VN_CONCERT_PAIR_SCENE}).map(([id,node])=>[
  id,{
    ...node,
    lines:node.lines.map(([speaker,,mood])=>[speaker,mood]),
    choices:node.choices?.map(({text,replies,...choice})=>({...choice,replies:replies.map(([speaker,,mood])=>[speaker,mood])})),
  },
]));
const beforeChoicePolish=JSON.stringify(layout());
await import('./choice-polish.js');
if(JSON.stringify(layout())!==beforeChoicePolish)throw Error('choice copy edit changed route rules or save indices');
const liveText=Object.values(window.VN_STORY).map(node=>[
  node.loc,node.memory?.title,node.memory?.description,
  ...node.lines.map(line=>line[1]),
  ...(node.choices||[]).flatMap(choice=>[choice.text,...choice.replies.map(line=>line[1])]),
].join(' ')).join('\n');
if(/스파 프랑코샹|오 루주|911 GT3|T1|티원|케리아|e스포츠/.test(liveText))throw Error('superseded favorite in active story');
await import('./scene-art.js');
await import('./scene-art-extra.js');
const html = readFileSync(new URL('./index.html', import.meta.url),'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const cut = script.indexOf('$("newGame").onclick');
const prefix = script.slice(0,cut).replace(/^\s*\(\(\)=>\{/, '');
const make = new Function(prefix + '\nreturn {story,endings,endingKey,allowedChoices,setState(s){state=s}};');
const {story,endings,endingKey,allowedChoices,setState} = make();
const lockedOptions=[
  ['semesterPrep','마지막 줄에 부호 확인하기',['studyChecklist']],
  ['weekendPlan','keptCheckIn',['agreedCheckIn']],
  ['projectAfter','projectRetrospective',['outlinedTogether']],
  ['careerFollow','그때 뭐가 제일 재밌었는지',['projectNote']],
  ['winterLetter','버스에서 있었던 날',['sharedSongStory']],
  ['winterLetter','물 챙겨 준 친구',['thankedSupport']],
  ['gradPrep','albumDraft',['agreedCheckIn','keptCheckIn']],
  ['graduationDM','가족 사진 끝나면',['albumConsent']],
];
for(const [id,marker,flags] of lockedOptions){
  const contains=given=>allowedChoices(story[id],given).some(c=>c.flag===marker||c.next===marker||c.text.includes(marker));
  if(!contains(flags)||flags.some(flag=>contains(flags.filter(f=>f!==flag))))throw Error('incorrect unlock requirements: '+id+' '+marker);
}
if(Object.values(endings).some(ending=>/T1|케리아|e스포츠/.test(ending.text)))throw Error('superseded hobby in ending');
for(const id of ['race','carPhoto','friendWeekend'])if(!story[id].learns.includes('learnedConcert'))throw Error('missing concert memory: '+id);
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
const school=window.VN_SCHOOL;
let seed=0xA73BD9;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function play(strategy){
  let key='prologue',day=1;const state={scores:{...base},flags:[],school:school.create(),relationship:'undecided'};
  for(let depth=0;depth<150;depth++){
    const node=story[key];if(!node)throw new Error('missing '+key);if(node.day<day)throw new Error('story went backward: '+key);
    day=node.day;visited.add(key);school.enter(state,node,key);
    state.flags=[...new Set([...state.flags,...(node.learns||[])])];
    if(node.ending){if(node.day!==340||state.school.exams.length!==4||state.school.sports.length!==1)throw new Error('graduation without school events');setState(state);const result=endingKey();counts[result]=(counts[result]||0)+1;return result;}
    if(!node.choices){key=node.next;continue;}
    const choices=allowedChoices(node,state.flags,state.relationship);if(!choices.length)throw new Error('no choices '+key);
    const item=strategy?strategy(choices,node,key,state.flags,state.scores):choices[Math.floor(rand()*choices.length)];
    if(!choices.includes(item))throw new Error('bad strategy');
    for(const [k,v] of Object.entries(item.delta))state.scores[k]=Math.max(0,(state.scores[k]||0)+v);
    if(item.flag)state.flags=[...new Set([...state.flags,item.flag])];
    school.apply(state,item);key=school.next(state,item);
  }
  throw new Error('cycle or too many scenes');
}
for(const [key,node] of Object.entries(story)){
  if(node.choices){for(const c of node.choices)if(!story[c.next]||(c.nextWhen&&!story[c.nextWhen.target]))throw new Error('broken choice edge '+key);}
  else if(!node.ending&&!story[node.next])throw new Error('missing next '+key);
}
for(let i=0;i<50000;i++)play();
for(let i=0;i<1000;i++)play((choices,node,key)=>choices.find(c=>c.flag?.startsWith('remember'))||choices.find(c=>key==='final'&&c.flag==='midConfess')||choices.find(c=>key==='conflict'&&c.flag==='repair')||choices.find(c=>key==='graduation'&&c.flag==='gradMemory')||choices[Math.floor(rand()*choices.length)]);
for(const k of Object.keys(endings)) if(!counts[k]) throw new Error(`unreachable: ${k}`);
for(const id of ['prologue','carPhoto','musicChat','dmNight','rainFollow','trackMemory','thought','conflict','space','carRecall','lastDM'])if(!story[id]?.dm)throw new Error(`missing DM scene: ${id}`);
for(const key of Object.keys(story))if(key!=='resolve'&&!visited.has(key))throw new Error('unvisited scene '+key);
console.log('Nodes:',Object.keys(story).length,'DM scenes:',dmScenes,'Backgrounds:',window.SCENE_ART.count,'Main dialogue lines:',authoredLines,'Choice reply lines:',choiceReplies,'Choices:',choices,'Endings:',counts,'Simulated complete paths:',Object.values(counts).reduce((a,b)=>a+b,0));
