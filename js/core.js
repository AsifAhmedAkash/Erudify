/* CORE ENGINE. Shared by every chapter. Chapters never edit this file. */
const SIMS={},CHS={};
/* Chapter API: registerChapter(id,{g:group label,t:full title,n:short name,T:[topics]}), registerSims({name:{...}}) */
function registerChapter(id,c){CHS[id]=c}
function registerSims(o){Object.assign(SIMS,o)}
const $=s=>document.querySelector(s),H=document.documentElement;
let done={};try{done=JSON.parse(localStorage.getItem('done')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('done',JSON.stringify(done))}catch(e){}};
let th='light';try{th=localStorage.getItem('th')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}catch(e){}
const setTh=t=>{th=t;H.dataset.theme=t;try{localStorage.setItem('th',t)}catch(e){}};setTh(th);
$('#th').onclick=()=>{setTh(th=='dark'?'light':'dark');route()};
const col=k=>getComputedStyle(H).getPropertyValue(k).trim();
const D=(t,b)=>`<div class="def"><b>${t}</b> ${b}</div>`;
let CH='waves';const PB='papers/';let MAN;
const MORE=`<details class="card" id="more"><summary>More past papers</summary><div id="moreBody" class="mu" style="margin-top:8px">Loading…</div></details>`;
const nm=n=>{const m=n.match(/^(.*?)\s+Q(\S+)\s+marks?\s+(\d+)$/i);return m?`${m[1]} · Q${m[2]} · ${m[3]} mark${m[3]==1?'':'s'}`:n};
function wireMore(id){const d=$('#more'),b=$('#moreBody');let ok=0;
const go=async()=>{if(ok)return;ok=1;try{const r=await fetch(PB+'manifest.json?'+Date.now(),{cache:'no-store'});if(r.ok===false)throw new Error('manifest.json not found');MAN=await r.json();const L=(MAN[CH]||{})[id]||[];
if(!L.length){b.textContent=`Nothing listed yet for this topic. Expected folder: ${PB}${CH}/${id}/<paper folder>/qp.png, then run node build-manifest.js.`;return}
b.innerHTML=L.map(f=>{const u=PB+CH+'/'+id+'/'+encodeURIComponent(f.name)+'/';return `<div class="card"><span class="tag">${nm(f.name)}</span><img loading="lazy" src="${u+f.qp}" alt="Question: ${f.name}">`+(f.ms?`<details><summary>Show mark scheme</summary><img loading="lazy" src="${u+f.ms}" alt="Mark scheme: ${f.name}"></details>`:'')+`</div>`}).join('');
b.querySelectorAll('img').forEach(im=>im.onerror=()=>im.replaceWith(document.createTextNode('Image not found: '+im.getAttribute('src'))))}
catch(e){ok=0;b.textContent='Could not load '+PB+'manifest.json. Open the site through a web server (not by double-clicking index.html) and run node build-manifest.js.'}};
d.addEventListener('toggle',()=>{if(d.open)go()})}
const arw=(x,a,b,c,d,col,wd)=>{const an=Math.atan2(d-b,c-a);x.strokeStyle=x.fillStyle=col;x.lineWidth=wd||3;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke();x.beginPath();x.moveTo(c,d);x.lineTo(c-10*Math.cos(an-.4),d-10*Math.sin(an-.4));x.lineTo(c-10*Math.cos(an+.4),d-10*Math.sin(an+.4));x.fill()};
let raf=0;
function mkSim(host,type,hint){const S=SIMS[type],s={},HH=S.H||260;let T=0,pz=false,on=false,last=performance.now();host.innerHTML=`<canvas width="640" height="${HH}" aria-label="Interactive simulation"></canvas><div class="ctl"></div><div class="out"></div><div class="mu">${hint}</div>`;
const cv=host.querySelector('canvas'),x=cv.getContext('2d'),o=host.querySelector('.out');
S.c.forEach(([k,lb,mn,mx,st,v])=>{s[k]=v;const l=document.createElement('label');l.innerHTML=`${lb}: <b></b><input type="range" min="${mn}" max="${mx}" step="${st}" value="${v}">`;const b=l.querySelector('b'),i=l.querySelector('input');b.textContent=v;i.oninput=()=>{s[k]=+i.value;b.textContent=i.value;if(!on||pz)dr(T)};host.querySelector('.ctl').append(l)});
const dr=t=>{x.clearRect(0,0,640,HH);S.draw(x,s,640,HH,t);o.innerHTML=S.out(s)};dr(0);
if(S.anim&&!matchMedia('(prefers-reduced-motion:reduce)').matches){on=true;const bt=document.createElement('button');bt.className='tg';bt.textContent='Pause';bt.onclick=()=>{pz=!pz;bt.textContent=pz?'Play':'Pause'};host.querySelector('.ctl').append(bt);const loop=ts=>{if(!host.isConnected)return;if(!pz)T+=(ts-last)/1000;last=ts;dr(T);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}}
/* ---------- VIEWS ---------- */
const app=$('#app'),stars=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const MA=l=>D('Modelling assumptions','<ul style="margin:6px 0 0;padding-left:20px">'+l.map(i=>`<li>${i}</li>`).join('')+'</ul>');
function home(){app.innerHTML=`<h1>Choose a chapter</h1><p class="mu">Pick a chapter to see its topics.</p>`+Object.entries(CHS).map(([k,c])=>`<p class="mu" style="margin:20px 0 0">${c.g}</p><a class="card" style="display:block;text-decoration:none;color:inherit" href="#/${k}"><h2 style="margin:0">${c.t}</h2><span class="mu">${c.T.length} topics · ${c.T.filter(t=>t.sim||t.page).length} interactive</span></a>`).join('')}
function list(ch){CH=ch;const c=CHS[ch];app.innerHTML=`<a class="bk" href="#/">← All chapters</a><p class="mu" style="margin:8px 0 0">${c.g}</p><h1 style="margin-top:0">${c.n}</h1><p class="mu">Stars show how often a topic is tested. Tick a topic when you have covered it.</p>`+
c.T.map(t=>`<div class="row"><button class="ck ${done[t.id]?'on':''}" data-id="${t.id}" aria-label="Mark ${t.t} complete" aria-pressed="${!!done[t.id]}">${done[t.id]?'✓':''}</button><a href="#/${ch}/${t.id}"><span class="mu">${t.code}</span><br><b class="hd">${t.t}</b>${t.sim||t.page?'':' <span class="tag">soon</span>'}</a>${t.s?`<span class="st" title="Importance ${t.s} of 3">${stars(t.s)}</span>`:'<span class="tag">build your own</span>'}</div>`).join('');
app.querySelectorAll('.ck').forEach(b=>b.onclick=()=>{done[b.dataset.id]=!done[b.dataset.id];save();list(ch)})}
function topic(ch,id){CH=ch;const t=CHS[ch].T.find(z=>z.id==id);if(!t)return list(ch);if(t.page){t.page();return}
let h=`<a class="bk" href="#/${ch}">← ${CHS[ch].n}</a><p class="mu" style="margin:8px 0 0">${t.code} · <span class="st">${stars(t.s)}</span></p><h1 style="margin-top:0">${t.t}</h1>`;
if(!t.sim){app.innerHTML=h+`<div class="card">This topic is not built yet. The same page layout will hold its notes, simulation, quiz and past paper questions.</div>`+MORE;wireMore(id);return}
h+=t.body+`<h2>Explore</h2><div class="sim" id="sim"></div>${t.sim2?'<div class="sim" id="sim2"></div>':''}${t.sim3?'<div class="sim" id="sim3"></div>':''}${t.ex?`<h2>Worked example</h2><div class="card"><p><b>${t.ex[0]}</b></p><ol>${(Array.isArray(t.ex[1])?t.ex[1]:t.ex.slice(1)).map(z=>`<li>${z}</li>`).join('')}</ol></div>`:''}<h2>Quick quiz</h2><div id="quiz"></div><h2>Past paper questions</h2>`+
t.past.map(p=>`<div class="card"><span class="tag">${p[0]}</span><p>${p[1]}</p><details><summary>Show solution and mark scheme</summary><p>${p[2]}</p></details></div>`).join('')+MORE+
`<button class="tg" id="fin">${done[id]?'Completed ✓':'Mark topic as complete'}</button>`;
app.innerHTML=h;wireMore(id);mkSim($('#sim'),t.sim,t.simHint);if(t.sim2)mkSim($('#sim2'),t.sim2,t.hint2);if(t.sim3)mkSim($('#sim3'),t.sim3,t.hint3);
const L={e:'Easy',m:'Medium',h:'Hard'};let sc=0,an=0;const qz=$('#quiz');
t.quiz.forEach((q,i)=>{const d=document.createElement('div');d.className='card';d.innerHTML=`<span class="tag">${L[q[0]]}</span> <b>${i+1}.</b> ${q[1]}`+q[2].map((o,j)=>`<button class="opt" data-j="${j}">${'ABCD'[j]}. ${o}</button>`).join('')+`<div class="ex"><b></b> ${q[4]}</div>`;
d.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(d.dataset.a)return;d.dataset.a=1;an++;const j=+b.dataset.j,ok=j==q[3];sc+=ok;b.classList.add(ok?'ok':'no');d.querySelectorAll('.opt')[q[3]].classList.add('ok');const e=d.querySelector('.ex');e.classList.add('show');e.firstChild.textContent=ok?'Correct.':'Not quite.';sm.textContent=`Score: ${sc} / ${t.quiz.length}${an==t.quiz.length?' — all answered':''}`});qz.append(d)});
const sm=document.createElement('p');sm.className='out';sm.textContent=`Score: 0 / ${t.quiz.length}`;qz.append(sm);
$('#fin').onclick=()=>{done[id]=!done[id];save();$('#fin').textContent=done[id]?'Completed ✓':'Mark topic as complete'}}
function route(){cancelAnimationFrame(raf);const p=location.hash.split('/');scrollTo(0,0);CHS[p[1]]?(p[2]?topic(p[1],p[2]):list(p[1])):home()}
