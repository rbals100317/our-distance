/* Fictional school simulation: study, rest, exams, and sports results. */
(()=>{
  const clamp=(v,min=0,max=100)=>Math.min(max,Math.max(min,Math.round(v)));
  const create=()=>({prep:35,energy:80,sport:10,exams:[],sports:[],entered:[],goal:"아직 고민 중"});
  const grade=score=>score>=92?1:score>=85?2:score>=78?3:score>=70?4:score>=62?5:score>=54?6:score>=45?7:score>=35?8:9;
  function ensure(state){
    if(!state.school||typeof state.school!=="object")state.school=create();
    const s=state.school;
    for(const [k,v] of Object.entries(create()))if(s[k]==null)s[k]=v;
    s.prep=clamp(s.prep);s.energy=clamp(s.energy);s.sport=clamp(s.sport);
    if(!Array.isArray(s.exams))s.exams=[];if(!Array.isArray(s.sports))s.sports=[];if(!Array.isArray(s.entered))s.entered=[];
    if(!state.relationship)state.relationship="undecided";
    return s;
  }
  function apply(state,choice){
    const s=ensure(state);
    for(const [key,value] of Object.entries(choice.school||{})){
      if(["prep","energy","sport"].includes(key))s[key]=clamp(s[key]+Number(value));
      else if(key==="goal")s.goal=String(value);
    }
    if(choice.status)state.relationship=choice.status;
  }
  function enter(state,node,id){
    const s=ensure(state);
    if(s.entered.includes(id))return;
    s.entered.push(id);
    if(node.status)state.relationship=node.status;
    if(node.schoolOnEnter)apply(state,{school:node.schoolOnEnter});
    if(node.exam&&!s.exams.some(e=>e.id===id)){
      const score=clamp(43+s.prep*.44+s.energy*.17,0,100);
      s.exams.push({id,name:node.exam,day:node.day,score,grade:grade(score)});
      s.prep=clamp(20+s.prep*.22);s.energy=clamp(s.energy-9);
    }
    if(node.sports&&!s.sports.some(e=>e.id===id)){
      const score=clamp(40+s.sport*.43+s.energy*.24,0,100);
      const result=score>=85?"매우 좋은 활약":score>=70?"안정적인 활약":"끝까지 참여";
      s.sports.push({id,name:node.sports,day:node.day,score,result});
      s.energy=clamp(s.energy-12);
    }
  }
  function average(state){const s=ensure(state);return s.exams.length?Math.round(s.exams.reduce((a,e)=>a+e.score,0)/s.exams.length):null;}
  function overall(state){const s=ensure(state);return s.exams.length?(s.exams.reduce((a,e)=>a+e.grade,0)/s.exams.length).toFixed(2):"—";}
  function fill(state,text){
    const s=ensure(state),last=s.exams.at(-1),sport=s.sports.at(-1);
    const vals={EXAM_SCORE:last?last.score:"—",EXAM_GRADE:last?last.grade:"—",AVG:average(state)??"—",OVERALL:overall(state),SPORT_RESULT:sport?sport.result:"—"};
    return text.replace(/\{(EXAM_SCORE|EXAM_GRADE|AVG|OVERALL|SPORT_RESULT)\}/g,(_,k)=>String(vals[k]));
  }
  function next(state,choice){
    const q=choice.nextWhen;
    if(q&&Object.entries(q.scores||{}).every(([k,v])=>(state.scores[k]||0)>=v))return q.target;
    return choice.next;
  }
  const relationLabels={undecided:"서로 알아가는 중",dating:"연인",friends:"친구",distance:"잠시 거리를 두는 중"};
  window.VN_SCHOOL=Object.freeze({create,ensure,apply,enter,average,overall,fill,next,grade,relationLabels});
})();
