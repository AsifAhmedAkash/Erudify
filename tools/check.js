// Run: node tools/check.js   Checks every chapter listed in index.html for structure mistakes.
// Catches typical AI slips: wrong quiz count, answer index out of range, missing simulation, duplicate ids, missing paper folders.
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const files=[...html.matchAll(/<script src="(chapters\/[^"]+)"/g)].map(m=>m[1]);
const SIMS={},CHS={},ctx=vm.createContext({SIMS,CHS,console,registerChapter:(id,c)=>{CHS[id]=c},registerSims:o=>Object.assign(SIMS,o),D:()=>'',MA:()=>'',arw(){},col:()=>'',stars:()=>'',raf:0,lab:()=>{}});
let bad=0,warn=0;const E=m=>{bad++;console.log('ERROR  '+m)},W=m=>{warn++;console.log('warn   '+m)};
for(const f of files){try{vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f})}catch(e){E(f+' cannot load: '+e.message)}}
const ids=new Set();
for(const [cid,c] of Object.entries(CHS)){
 for(const k of ['g','t','n'])if(typeof c[k]!='string'||!c[k])E(`${cid}: missing chapter field ${k}`);
 if(!Array.isArray(c.T)||!c.T.length){E(`${cid}: no topics`);continue}
 for(const t of c.T){const w=`${cid}/${t.id}`;
  if(!/^[A-Za-z0-9-]+$/.test(t.id||''))E(`${w}: id must be letters, digits, hyphens`);
  if(ids.has(t.id))E(`${w}: duplicate topic id`);ids.add(t.id);
  for(const k of ['code','t'])if(!t[k])E(`${w}: missing ${k}`);
  if(![0,1,2,3].includes(t.s))E(`${w}: s must be 0 to 3`);
  if(t.page){if(typeof t.page!='function')E(`${w}: page must be a function`);continue}
  if(!t.sim){W(`${w}: placeholder (no sim), shows as "soon"`);continue}
  for(const k of ['sim','sim2','sim3'])if(t[k]){const S=SIMS[t[k]];if(!S)E(`${w}: simulation "${t[k]}" is not registered`);else{
   if(!Array.isArray(S.c)||typeof S.draw!='function'||typeof S.out!='function')E(`${w}: simulation "${t[k]}" needs c[], draw(), out()`);
   (S.c||[]).forEach(r=>{if(r.length!=6)E(`${w}: slider in "${t[k]}" needs [key,label,min,max,step,start]`)})}}
  if(!t.body)E(`${w}: missing body`);if(!t.simHint)W(`${w}: missing simHint`);
  if(!Array.isArray(t.quiz)||t.quiz.length!=5)E(`${w}: quiz must have exactly 5 questions`);
  else{t.quiz.forEach((q,i)=>{if(q.length!=5)E(`${w}: quiz ${i+1} needs [level,question,options,answerIndex,explanation]`);else{
    if(!'emh'.includes(q[0]))E(`${w}: quiz ${i+1} level must be e, m or h`);
    if(!Array.isArray(q[2])||q[2].length<2||!Number.isInteger(q[3])||q[3]<0||q[3]>=q[2].length)E(`${w}: quiz ${i+1} answer index out of range`)}});
   if(t.quiz.map(q=>q[0]).join('')!='eemhh')W(`${w}: quiz levels are not e,e,m,h,h`)}
  if(t.ex&&!(typeof t.ex[0]=='string'&&(Array.isArray(t.ex[1])||t.ex.slice(1).every(z=>typeof z=='string')&&t.ex.length>1)))E(`${w}: ex must be [question,[steps]]`);
  if(!t.ex)W(`${w}: no worked example`);
  if(!Array.isArray(t.past)||!t.past.length)W(`${w}: no past questions`);else t.past.forEach((p,i)=>{if(p.length!=3||p.some(z=>typeof z!='string'))E(`${w}: past question ${i+1} needs [label,question,solution]`)});
  if(!fs.existsSync(path.join(root,'papers',cid,t.id)))W(`${w}: no papers folder yet (papers/${cid}/${t.id})`)}}
console.log(`\nChapters: ${Object.keys(CHS).join(', ')} | topics: ${ids.size} | errors: ${bad} | warnings: ${warn}`);process.exit(bad?1:0);
