/* CHAPTER: Electricity (Physics P1). Helpers, simulations, then topics. */
function elecAx(x,ox,oy,W,H,xl,yl){const c=col;x.strokeStyle=c('--mu');x.lineWidth=1.5;x.beginPath();x.moveTo(ox,oy-H);x.lineTo(ox,oy);x.lineTo(ox+W,oy);x.stroke();x.fillStyle=c('--mu');x.font='12px sans-serif';x.fillText(xl,ox+W-70,oy+16);x.fillText(yl,ox+6,oy-H+10)}
const eF=v=>v==0?'0':(Math.abs(v)>=1e6||Math.abs(v)<.01)?v.toExponential(2):String(+(+v.toPrecision(3)));
const eMAT=[['Copper',1.7e-8],['Aluminium',2.8e-8],['Constantan',4.9e-7],['Nichrome',1.1e-6]],eN=[['Copper',8.5e28],['Doped silicon (typical)',1e25]],eNAME=['Ohmic resistor (10 Ω)','Filament lamp','Diode','NTC thermistor'];
const eIV=(k,V)=>k==1?V/10:k==2?.13*Math.sign(V)*Math.pow(Math.abs(V),.6):k==3?1e-4*(Math.exp(V/.09)-1):V/(20/(1+.8*V*V)+2);
registerSims({
elec_flow:{anim:1,c:[['I','Current I (A)',.5,5,.5,2],['t','Time t (s)',1,60,1,10]],
draw(x,s,w,h,T){const c=col,y=h/2,sp=25*s.I;x.strokeStyle=c('--ln');x.lineWidth=14;x.beginPath();x.moveTo(30,y);x.lineTo(610,y);x.stroke();
x.fillStyle=c('--ac');for(let i=0;i<20;i++){const px=30+(((i*29-T*sp)%580)+580)%580;x.beginPath();x.arc(px,y,5,0,7);x.fill()}
x.strokeStyle=c('--w2');x.lineWidth=2;x.beginPath();x.moveTo(320,y-40);x.lineTo(320,y+40);x.stroke();arw(x,60,y-48,170,y-48,c('--w2'),3);
x.fillStyle=c('--w2');x.font='13px sans-serif';x.fillText('conventional current I',60,y-58);x.fillStyle=c('--ac');x.fillText('electrons move the opposite way',380,y+55);x.fillStyle=c('--w2');x.fillText('count the charge passing here',230,y+70)},
out:s=>`Q = It = ${s.I*s.t} C &nbsp; Number of electrons N = Q/e = ${(s.I*s.t/1.6e-19).toExponential(2)}`},
elec_energy:{anim:1,c:[['V','Cell emf / pd (V)',1,12,1,6],['Q','Charge Q (C)',1,10,1,3]],
draw(x,s,w,h,T){const c=col,L=100,R=540,Tp=60,B=220,a=B-Tp,b=R-L,per=2*a+2*b,u=(T*90)%per;let px,py,e;
if(u<a){px=L;py=B-u;e=u/a}else if(u<a+b){px=L+u-a;py=Tp;e=1}else if(u<2*a+b){px=R;py=Tp+u-a-b;e=1-(u-a-b)/a}else{px=R-(u-2*a-b);py=B;e=0}
x.strokeStyle=c('--mu');x.lineWidth=3;x.strokeRect(L,Tp,b,a);x.fillStyle=c('--cv');x.fillRect(L-18,Tp+45,36,70);x.strokeStyle=c('--ac');x.lineWidth=4;x.strokeRect(L-18,Tp+45,36,70);
x.fillRect(R-18,Tp+45,36,70);x.strokeStyle=c('--w2');x.strokeRect(R-18,Tp+45,36,70);x.font='13px sans-serif';x.fillStyle=c('--ac');x.fillText('cell (emf): energy IN',L+30,Tp+85);x.fillStyle=c('--w2');x.fillText('resistor (pd): energy OUT',R-190,Tp+85);
x.fillStyle=`hsl(40,95%,${30+40*e}%)`;x.beginPath();x.arc(px,py,11,0,7);x.fill();x.fillStyle=c('--fg');x.fillText(`${(e*s.V).toFixed(1)} J per coulomb`,Math.min(px+16,R-60),py-14)},
out:s=>`Each coulomb gains ${s.V} J in the cell and loses ${s.V} J in the resistor. W = QV = ${s.Q} × ${s.V} = <b>${s.Q*s.V} J</b>`},
elec_iv:{c:[['k','Component (1 resistor, 2 lamp, 3 diode, 4 thermistor)',1,4,1,2],['V','Voltage V (V)',-3,3,.1,1.5]],
draw(x,s,w,h){const c=col,ox=320,oy=h/2,X=v=>ox+v*85,Y=i=>oy-Math.max(-.6,Math.min(.6,i))*200;x.strokeStyle=c('--ln');x.beginPath();x.moveTo(40,oy);x.lineTo(600,oy);x.moveTo(ox,8);x.lineTo(ox,h-8);x.stroke();
x.fillStyle=c('--mu');x.font='12px sans-serif';x.fillText('V (V)',570,oy-6);x.fillText('I (A)',ox+6,16);x.strokeStyle=c('--ac');x.lineWidth=3;x.beginPath();for(let v=-3;v<=3.001;v+=.05){const px=X(v),py=Y(eIV(s.k,v));v<-2.99?x.moveTo(px,py):x.lineTo(px,py)}x.stroke();
x.fillStyle=c('--w2');x.beginPath();x.arc(X(s.V),Y(eIV(s.k,s.V)),7,0,7);x.fill()},
out:s=>{const I=eIV(s.k,s.V);return `${eNAME[s.k-1]}: V = ${s.V} V, I = ${eF(I)} A, R = V/I = ${Math.abs(I)<1e-6||s.V==0?'(not defined here)':eF(s.V/I)+' Ω'}`+(s.k==2?'. The lamp heats up, so its resistance rises with V.':s.k==3?'. A diode conducts one way only, above about 0.6 V.':s.k==4?'. Heating by the current lowers its resistance.':'. Straight line through the origin: R is constant.')}},
elec_res:{c:[['m','Material (1 Cu, 2 Al, 3 Constantan, 4 Nichrome)',1,4,1,4],['L','Length L (m)',.5,5,.5,2],['d','Diameter d (mm)',.2,2,.1,.4]],
draw(x,s,w,h){const c=col,len=60+s.L*80,th=6+s.d*14,x0=(640-len)/2,y=h/2;x.fillStyle=c('--w2');x.fillRect(x0,y-th/2,len,th);arw(x,x0-50,y,x0-5,y,c('--ac'),3);arw(x,x0+len+5,y,x0+len+50,y,c('--ac'),3);
x.fillStyle=c('--fg');x.font='13px sans-serif';x.fillText(`L = ${s.L} m`,x0+len/2-30,y-th/2-16);x.fillText(`d = ${s.d} mm`,x0+len/2-30,y+th/2+24);x.fillText(eMAT[s.m-1][0],x0,y+th/2+50)},
out:s=>{const r=eMAT[s.m-1][1],A=Math.PI*(s.d*1e-3/2)**2;return `ρ = ${r.toExponential(1)} Ω m &nbsp; A = ${A.toExponential(2)} m² &nbsp; R = ρL/A = <b>${eF(r*s.L/A)} Ω</b>`}},
elec_drift:{anim:1,c:[['m','Material (1 Cu, 2 Si)',1,2,1,1],['I','Current I (A)',.1,5,.1,1],['A','Cross-section A (mm²)',.5,5,.5,1]],
draw(x,s,w,h,T){const c=col,y=h/2,n=eN[s.m-1][1],v=s.I/(n*s.A*1e-6*1.6e-19),sp=40*Math.log10(1+v*1e5),N=s.m==1?40:6,gap=580/N;x.fillStyle=c('--ln');x.fillRect(30,y-45,580,90);
x.fillStyle=c('--mu');for(let i=0;i<9;i++)for(let j=0;j<3;j++){x.beginPath();x.arc(60+i*65,y-30+j*30,6,0,7);x.fill()}
x.fillStyle=c('--ac');for(let i=0;i<N;i++){const px=30+(((i*gap-T*sp)%580)+580)%580,py=y-35+((i*37)%70);x.beginPath();x.arc(px,py,3.5,0,7);x.fill()}
x.fillStyle=c('--fg');x.font='13px sans-serif';x.fillText(eN[s.m-1][0]+(s.m==1?': very many carriers':': far fewer carriers'),30,y-60);x.fillText('grey = fixed ions, blue = charge carriers (not to scale)',30,y+70)},
out:s=>{const n=eN[s.m-1][1],v=s.I/(n*s.A*1e-6*1.6e-19);return `n = ${n.toExponential(1)} m⁻³ &nbsp; v = I/(nAq) = <b>${v.toExponential(2)} m/s</b>`}},
elec_sensor:{c:[['k','Sensor (1 thermistor, 2 LDR)',1,2,1,1],['x','Temperature (°C) or light level (0 to 100)',0,100,1,25]],
R:(k,v)=>k==1?1000*Math.exp(-.04*(v-25)):20000/(1+v/5),
draw(x,s,w,h){const c=col,f=SIMS.elec_sensor.R,m=f(s.k,0),ox=70,oy=h-30,W=500,H=h-70;elecAx(x,ox,oy,W,H,s.k==1?'temperature (°C)':'light level','R (Ω)');
x.strokeStyle=c('--ac');x.lineWidth=3;x.beginPath();for(let v=0;v<=100;v++){const px=ox+v*5,py=oy-f(s.k,v)/m*H;v?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();x.fillStyle=c('--w2');x.beginPath();x.arc(ox+s.x*5,oy-f(s.k,s.x)/m*H,7,0,7);x.fill()},
out:s=>`${s.k==1?'NTC thermistor':'LDR'}: R = <b>${eF(SIMS.elec_sensor.R(s.k,s.x))} Ω</b>. More heat or light frees more charge carriers, so resistance falls.`},
elec_sp:{c:[['p','Arrangement (0 series, 1 parallel)',0,1,1,0],['V','Supply V (V)',3,24,1,12],['a','R₁ (Ω)',1,50,1,10],['b','R₂ (Ω)',1,50,1,20],['d','R₃ (Ω)',1,50,1,30]],
calc(s){const R=[s.a,s.b,s.d];if(!s.p){const T=R[0]+R[1]+R[2],I=s.V/T;return{T,I:[I,I,I],V:R.map(r=>I*r)}}return{T:1/(1/R[0]+1/R[1]+1/R[2]),I:R.map(r=>s.V/r),V:[s.V,s.V,s.V]}},
draw(x,s,w,h){const c=col,k=SIMS.elec_sp.calc(s),mi=Math.max(...k.I);x.font='13px sans-serif';[0,1,2].forEach(i=>{const bx=90+i*190;x.fillStyle=c('--w2');x.fillRect(bx,h-40-k.V[i]/s.V*150,50,k.V[i]/s.V*150);x.fillStyle=c('--ac');x.fillRect(bx+60,h-40-k.I[i]/mi*150,50,k.I[i]/mi*150);
x.fillStyle=c('--fg');x.fillText('R'+(i+1),bx+45,h-20);x.fillText(eF(k.V[i])+' V',bx-4,h-46-k.V[i]/s.V*150);x.fillText(eF(k.I[i])+' A',bx+60,h-46-k.I[i]/mi*150)});
x.fillStyle=c('--w2');x.fillText('orange: pd',20,18);x.fillStyle=c('--ac');x.fillText('blue: current',100,18)},
out:s=>{const k=SIMS.elec_sp.calc(s);return `${s.p?'Parallel: same pd, currents add':'Series: same current, pds add'} &nbsp; Total R = <b>${eF(k.T)} Ω</b> &nbsp; Total current = ${eF(s.V/k.T)} A`}},
elec_kvl:{c:[['E','Cell emf E (V)',3,24,1,12],['a','R₁ (Ω)',1,50,1,10],['b','R₂ (Ω)',1,50,1,20]],
draw(x,s,w,h){const c=col,I=s.E/(s.a+s.b),v1=I*s.a,v2=I*s.b,i1=s.E/s.a,i2=s.E/s.b,mi=i1+i2,u=130/s.E,k=130/mi,y=h-40;x.font='13px sans-serif';
x.fillStyle=c('--ac');x.fillRect(70,y-s.E*u,50,s.E*u);x.fillStyle=c('--w2');x.fillRect(150,y-v1*u,50,v1*u);x.fillStyle=c('--st');x.fillRect(150,y-(v1+v2)*u,50,v2*u);
x.fillStyle=c('--fg');x.fillText('emf',80,y+16);x.fillText('V₁ + V₂',148,y+16);x.fillText(`${s.E} V = ${eF(v1)} + ${eF(v2)}`,70,18);
x.fillStyle=c('--ac');x.fillRect(380,y-mi*k,50,mi*k);x.fillStyle=c('--w2');x.fillRect(460,y-i1*k,50,i1*k);x.fillStyle=c('--st');x.fillRect(460,y-mi*k,50,i2*k);
x.fillStyle=c('--fg');x.fillText('I in',390,y+16);x.fillText('I₁ + I₂',458,y+16);x.fillText(`${eF(mi)} A = ${eF(i1)} + ${eF(i2)}`,380,18);x.fillText('voltages rule (series loop)',70,h-6);x.fillText('current rule (parallel junction)',380,h-6)},
out:s=>`Series loop: sum of emfs = sum of pds. Parallel junction: current in = current out.`},
elec_pd:{c:[['V','Input voltage Vin (V)',3,24,1,9],['a','R₁ (kΩ)',1,50,1,6],['b','R₂ (kΩ)',1,50,1,3],['L','Load across R₂ (kΩ, 0 = none)',0,50,1,0]],
eff:s=>s.L>0?s.b*s.L/(s.b+s.L):s.b,
draw(x,s,w,h){const c=col,e=SIMS.elec_pd.eff(s),vo=s.V*e/(s.a+e),u=1.1,x0=110,t=30;x.fillStyle=c('--w2');x.fillRect(x0,t,60,s.a*u*2.2);x.fillStyle=c('--ac');x.fillRect(x0,t+s.a*u*2.2+10,60,s.b*u*2.2);
x.fillStyle=c('--fg');x.font='13px sans-serif';x.fillText('R₁ '+s.a+' kΩ',x0+70,t+s.a*u*1.1);x.fillText('R₂ '+s.b+' kΩ',x0+70,t+s.a*u*2.2+10+s.b*u*1.1);x.fillText('Vin = '+s.V+' V',20,t+6);x.fillText('0 V',20,h-14);
const bx=380,bh=h-60;x.fillStyle=c('--ln');x.fillRect(bx,30,60,bh);x.fillStyle=c('--ac');x.fillRect(bx,30+bh*(1-vo/s.V),60,bh*vo/s.V);x.fillStyle=c('--fg');x.fillText('Vout = '+eF(vo)+' V',bx-10,22);x.fillText('Vin',bx+66,40)},
out:s=>{const e=SIMS.elec_pd.eff(s),vo=s.V*s.b/(s.a+s.b);return `Unloaded Vout = Vin·R₂/(R₁+R₂) = ${eF(vo)} V`+(s.L>0?` &nbsp; With the load: R₂ and the load in parallel = ${eF(e)} kΩ, so Vout = <b>${eF(s.V*e/(s.a+e))} V</b> (it falls)`:'')}},
elec_emf:{c:[['E','emf E (V)',1,12,.5,6],['r','Internal resistance r (Ω)',0,5,.1,1],['R','Load R (Ω)',.5,20,.5,5]],
draw(x,s,w,h){const c=col,I=s.E/(s.R+s.r),V=s.E-I*s.r,ox=80,oy=h-35,W=500,H=h-70,im=s.E/Math.max(s.r,.2),X=i=>ox+i/im*W,Y=v=>oy-v/s.E*H;elecAx(x,ox,oy,W,H,'I (A)','terminal pd V (V)');
x.strokeStyle=c('--ac');x.lineWidth=3;x.beginPath();x.moveTo(X(0),Y(s.E));x.lineTo(X(im),Y(s.E-im*s.r));x.stroke();x.fillStyle=c('--fg');x.font='13px sans-serif';x.fillText('E = '+s.E+' V',ox+8,Y(s.E)-6);
x.fillStyle=c('--w2');x.beginPath();x.arc(X(I),Y(V),7,0,7);x.fill();x.setLineDash([4,4]);x.strokeStyle=c('--w2');x.beginPath();x.moveTo(X(I),Y(V));x.lineTo(X(I),oy);x.moveTo(X(I),Y(V));x.lineTo(ox,Y(V));x.stroke();x.setLineDash([])},
out:s=>{const I=s.E/(s.R+s.r);return `I = E/(R+r) = ${eF(I)} A &nbsp; Terminal pd V = E − Ir = <b>${eF(s.E-I*s.r)} V</b> &nbsp; Lost volts Ir = ${eF(I*s.r)} V &nbsp; Graph gradient = −r = ${-s.r} Ω`}},
elec_pow:{c:[['V','Voltage V (V)',1,24,1,12],['R','Resistance R (Ω)',1,100,1,24]],
draw(x,s,w,h){const c=col,ox=70,oy=h-35,W=500,H=h-70,pm=s.V*s.V;elecAx(x,ox,oy,W,H,'R (Ω)','power P (W)');x.strokeStyle=c('--ac');x.lineWidth=3;x.beginPath();for(let r=1;r<=100;r++){const px=ox+r*5,py=oy-(s.V*s.V/r)/pm*H;r>1?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();
x.fillStyle=c('--w2');x.beginPath();x.arc(ox+s.R*5,oy-(s.V*s.V/s.R)/pm*H,7,0,7);x.fill()},
out:s=>{const I=s.V/s.R,P=s.V*I;return `I = V/R = ${eF(I)} A &nbsp; P = IV = I²R = V²/R = <b>${eF(P)} W</b> &nbsp; Energy in 1 minute = ${eF(P*60)} J`}}
});
const eBK=t=>`Book review question · ${t} (answer written for this site)`,eP='Practice (written for this site)';
registerChapter('electricity',{g:'Physics (P1)',t:'Electric circuits',n:'Electricity',T:[
{id:'4A1-electric-current',code:'4A.1',t:'Electric current',s:3,sim:'elec_flow',
ex:['An ammeter reads 1.42 A for one hour. How many electrons pass through it? (e = 1.60×10⁻¹⁹ C)',['Time = 3600 s','Q = It = 1.42 × 3600 = 5.11×10³ C','N = Q/e = 5.11×10³ / 1.60×10⁻¹⁹ = <b>3.2×10²² electrons</b>']],
body:`${D('Electric current','the <mark>rate of flow of charge</mark>: I = ΔQ/Δt. Unit: ampere (A). 1 A = 1 coulomb per second, so 1 C = 1 A s.')}
<p>Charge comes in multiples of the electron charge: <mark>Q = ne</mark>, with e = 1.60×10⁻¹⁹ C. Combining the two: I = ne/t, so the number of electrons passing in time t is N = It/e.</p>
<p><mark>Conventional current</mark> flows from the positive terminal to the negative. Electrons carry the charge in metals and move the <em>opposite</em> way. An ammeter is connected in <b>series</b>.</p>`,
simHint:'Change the current. The electrons move faster, so more charge passes the dashed line each second. The readout counts the charge and number of electrons.',
quiz:[['e','What is the SI unit of electric charge?',['ampere','coulomb','volt','ohm'],1,'The coulomb (C). 1 C = 1 A s.'],
['e','A current of 5.0 A flows for 4.0 s. How much charge passes?',['1.25 C','9.0 C','20 C','0.80 C'],2,'Q = It = 5.0 × 4.0 = 20 C.'],
['m','How many electrons pass a point each second when the current is 0.80 A?',['5.0×10¹⁸','1.3×10⁻²⁰','8.0×10⁻¹⁹','1.3×10¹⁹'],0,'N = I/e = 0.80 / 1.60×10⁻¹⁹ = 5.0×10¹⁸ per second.'],
['h','A current of 3.0 mA flows for 2.0 minutes. Roughly how many electrons pass?',['2.3×10¹⁸','1.4×10²⁰','2.3×10¹⁵','3.6×10²¹'],0,'t = 120 s, Q = 3.0×10⁻³ × 120 = 0.36 C. N = 0.36 / 1.60×10⁻¹⁹ = 2.3×10¹⁸.'],
['h','The same charge passes a point in half the time. What happens to the current?',['halves','doubles','unchanged','quadruples'],1,'I = Q/t. Halving t doubles I.']],
past:[[eBK('4A review Q2'),'An ammeter reads 1.42 A. How many electrons pass through the ammeter in one hour?','Q = 1.42 × 3600 = 5112 C. N = 5112 / 1.60×10⁻¹⁹ = <b>3.2×10²²</b>.'],
[eP,'A current of 0.50 A flows for 2.0 minutes. Find the charge that passes and say in which direction the electrons move compared with conventional current.','Q = It = 0.50 × 120 = <b>60 C</b>. Electrons move in the direction <b>opposite</b> to conventional current (from negative to positive terminal).']]},
{id:'4A2-energy-transfer',code:'4A.2',t:'Electrical energy transfer: emf and pd',s:3,sim:'elec_energy',
ex:['A 12 V battery moves 3.0 C round a circuit. How much energy does the battery transfer to the charge?',['V = W/Q, so W = QV','W = 3.0 × 12 = <b>36 J</b>']],
body:`${D('Potential difference (pd)','the <mark>energy transferred from electrical energy to other forms per unit charge</mark> passing between two points: V = W/Q. Unit: volt, 1 V = 1 J C⁻¹.')}${D('Electromotive force (emf)','the <mark>energy transferred to the charge per unit charge by the source</mark> (from chemical or other energy to electrical): E = W/Q.')}
<p>So <mark>W = QV</mark>. emf is energy <em>put in</em> to each coulomb by the cell. pd is energy <em>taken out</em> of each coulomb by a component.</p>
${D('Electronvolt','1 eV is the kinetic energy gained by an electron accelerated through 1 V: <mark>1 eV = 1.60×10⁻¹⁹ J</mark>.')}`,
simHint:'Follow the glowing charge. It gains energy in the cell (emf) and loses it in the resistor (pd). The readout gives W = QV.',
quiz:[['e','Which unit is equivalent to the volt?',['A h','C s⁻¹','J C⁻¹','J s⁻¹'],2,'V = W/Q, so 1 V = 1 J C⁻¹.'],
['e','What is the energy supplied by a cell to each coulomb of charge called?',['pd','resistance','emf','power'],2,'That is the emf.'],
['m','A 12 V battery moves 3.0 C of charge. What energy is transferred?',['4.0 J','36 J','15 J','0.25 J'],1,'W = QV = 3.0 × 12 = 36 J.'],
['h','An electron is accelerated from rest through a pd of 200 V. How much kinetic energy does it gain?',['3.2×10⁻¹⁷ J','1.3×10⁻²¹ J','200 J','3.2×10⁻²¹ J'],0,'W = eV = 1.60×10⁻¹⁹ × 200 = 3.2×10⁻¹⁷ J (200 eV).'],
['h','A 9.0 V cell drives 2.0 C round a circuit where the external pd is 8.1 V. How much energy is wasted inside the cell?',['1.8 J','16.2 J','18 J','0.9 J'],0,'Lost volts = 9.0 − 8.1 = 0.9 V. Energy wasted = 2.0 × 0.9 = 1.8 J.']],
past:[[eBK('4A review Q1'),'Which of these is a unit equivalent to the volt? A Ah B C s⁻¹ C J C⁻¹ D J s⁻¹','<b>C: J C⁻¹</b>, because V = W/Q.'],
[eBK('4A review Q5'),'Explain, in terms of energy, the difference between potential difference (pd) and electromotive force (emf). [2]','emf is the energy transferred <b>to</b> each unit charge by the source (e.g. chemical to electrical) (1). pd is the energy transferred <b>from</b> electrical energy to other forms per unit charge in a component (1).']]},
{id:'4A3-current-voltage',code:'4A.3',t:'Resistance and I–V characteristics',s:3,sim:'elec_iv',
ex:['A filament lamp passes 0.50 A when the pd across it is 6.0 V, and 0.30 A at 3.0 V. Find its resistance at each pd and explain the difference.',['R = V/I','At 6.0 V: R = 6.0/0.50 = <b>12 Ω</b>','At 3.0 V: R = 3.0/0.30 = <b>10 Ω</b>','At 6.0 V the filament is hotter, so its resistance is higher.']],
body:`${D('Resistance','R = V/I, the pd across a component per unit current through it. Unit: ohm (Ω).')}${D('Ohm’s law','for a metallic conductor at <mark>constant temperature</mark>, the current is directly proportional to the pd across it.')}
<p>An <b>ohmic</b> conductor gives a straight I–V line through the origin. Other components:</p>
<p><mark>Filament lamp:</mark> the line bends towards the V-axis. More current heats the filament, ions vibrate more, collisions rise, so R increases.<br><mark>Diode:</mark> almost no current in reverse and below about 0.6 V forward, then current rises steeply. It conducts in one direction only.<br><mark>NTC thermistor:</mark> more current heats it, more carriers are freed, R falls, so the graph curves upward.</p>
<p>The resistance at a point is V/I there, not the gradient.</p>`,
simHint:'Choose each component and drag the voltage across both signs. Watch R = V/I change for the lamp and thermistor but not the resistor, and see the diode block negative voltage.',
quiz:[['e','A component has 12 V across it and 0.50 A through it. What is its resistance?',['6.0 Ω','24 Ω','0.042 Ω','12.5 Ω'],1,'R = V/I = 12/0.50 = 24 Ω.'],
['e','Ohm’s law applies to a metal conductor only if which quantity stays constant?',['temperature','current','voltage','length of the circuit'],0,'I ∝ V only at constant temperature.'],
['m','A lamp has I = 0.30 A at 3.0 V. What is R?',['0.10 Ω','0.90 Ω','10 Ω','9.0 Ω'],2,'R = 3.0/0.30 = 10 Ω.'],
['h','Which component conducts almost no current for negative voltages but a large current above about 0.6 V?',['filament lamp','diode','fixed resistor','NTC thermistor'],1,'That is a diode’s I–V characteristic.'],
['h','Why does the I–V graph of a filament lamp curve towards the V-axis?',['The current heats the filament and its resistance rises','The filament cools as V rises','The filament’s resistivity drops to zero','More conduction electrons are released'],0,'More V → more I → hotter filament → more ion vibration → higher R, so I rises more slowly.']],
past:[[eBK('4A review Q3'),'Which is a correct explanation for the shape of the current–voltage graph of a filament bulb?','<b>Increased voltage increases the current, which raises the temperature, increasing the resistance.</b>'],
[eBK('4A review Q10'),'(a) State Ohm’s law. [2] (b) Sketch resistance against pd for a fixed resistor and a filament lamp. [2] (c) Explain why a filament lamp does not obey Ohm’s law. [2]','(a) The current through a metallic conductor is directly proportional to the pd across it, provided the temperature is constant.<br>(b) Resistor: a horizontal line. Lamp: a line rising as V increases.<br>(c) The current heats the filament, so its temperature is not constant; its resistance rises, so I is not proportional to V.']]},
{id:'4A4-resistivity',code:'4A.4',t:'Resistivity',s:3,sim:'elec_res',
ex:['A nichrome wire (ρ = 1.1×10⁻⁶ Ω m) is 2.0 m long with diameter 0.40 mm. Find its resistance.',['A = π(d/2)² = π(0.20×10⁻³)² = 1.26×10⁻⁷ m²','R = ρL/A = 1.1×10⁻⁶ × 2.0 / 1.26×10⁻⁷','R = <b>17.5 Ω</b> (about 18 Ω)']],
body:`${D('Resistivity (ρ)','a property of a <mark>material</mark> (not of a particular wire): ρ = RA/L, unit Ω m.')}
<p>Resistance of a wire: <mark>R = ρL/A</mark>. Double the length, and R doubles. Double the cross-sectional area, and R halves. Double the <em>diameter</em>, and the area quadruples, so R falls to a quarter.</p>
<p><b>Resistance</b> depends on the object (material, length, area). <b>Resistivity</b> depends only on the material and temperature. That is why resistivity is used to identify a material.</p>
<p>Practical: measure R for several lengths of wire. A graph of R against L is a straight line through the origin with <mark>gradient = ρ/A</mark>. Measure the diameter with a micrometer at several places.</p>`,
simHint:'Pick a material and change L and d. Doubling d should cut R to a quarter. Compare copper with nichrome.',
quiz:[['e','What is the SI unit of resistivity?',['Ω','Ω m','Ω m⁻¹','S m'],1,'ρ = RA/L, so Ω × m² / m = Ω m.'],
['e','A wire’s length is doubled with the same area. R becomes…',['half','double','four times','unchanged'],1,'R ∝ L.'],
['m','A nichrome wire (1.1×10⁻⁶ Ω m) is 2.0 m long with diameter 0.40 mm. What is R?',['17.5 Ω','8.8 Ω','70 Ω','0.18 Ω'],0,'A = 1.26×10⁻⁷ m². R = 1.1×10⁻⁶ × 2.0 / 1.26×10⁻⁷ = 17.5 Ω.'],
['h','The diameter of a wire is doubled (same length and material). What happens to R?',['R/2','R/4','2R','4R'],1,'A ∝ d², so A × 4 and R is divided by 4.'],
['h','Wire X has resistance R. Wire Y has the same resistivity but is twice as long and has twice the diameter. What is Y’s resistance?',['R/2','R','2R','R/4'],0,'R_Y = ρ(2L)/(4A) = R/2.']],
past:[[eBK('4A review Q4'),'Two wires are made of the same material. Wire X has resistance R. Wire Y is twice as long and has twice the diameter of X. What is the resistance of Y?','Length × 2 gives R × 2. Area × 4 gives R ÷ 4. So R_Y = <b>R/2</b>.'],
[eBK('4A review Q8 (values restated)'),'(a) Explain the difference between resistance and resistivity. [2] (b) Copper has resistivity 1.7×10⁻⁸ Ω m. A copper wire is 0.50 m long with cross-sectional area 1.0×10⁻⁶ m². Calculate its resistance. [2]','(a) Resistance depends on the dimensions and material of a particular object; resistivity is a property of the material only (at a given temperature).<br>(b) R = ρL/A = 1.7×10⁻⁸ × 0.50 / 1.0×10⁻⁶ = <b>8.5×10⁻³ Ω</b>.']]},
{id:'4A5-conduction',code:'4A.5',t:'Conduction and the drift velocity',s:2,sim:'elec_drift',
ex:['A copper wire has cross-sectional area 1.0×10⁻⁶ m² and carries 5.0 A. n = 8.5×10²⁸ m⁻³ and q = 1.60×10⁻¹⁹ C. Find the drift velocity.',['I = nAvq, so v = I/(nAq)','v = 5.0 / (8.5×10²⁸ × 1.0×10⁻⁶ × 1.60×10⁻¹⁹)','v = 5.0 / 13 600 = <b>3.7×10⁻⁴ m/s</b>']],
body:`${D('Transport equation','<mark>I = nAvq</mark>, where n = number of charge carriers per unit volume, A = cross-sectional area, v = mean drift velocity, q = charge on each carrier.')}
<p>In a metal n is huge (about 10²⁹ m⁻³), so a normal current needs only a <mark>tiny drift velocity</mark> (fractions of a mm per second). The electrons move randomly very fast, with a small average drift superimposed by the field.</p>
<p>In a <b>semiconductor</b> n is far smaller, so the <mark>same current needs a much larger v</mark>.</p>
<p><b>Why metal resistance rises with temperature:</b> the lattice ions vibrate more, so electrons collide more often. n barely changes. In a <b>semiconductor</b>, heating frees many more carriers, n increases a lot, so resistance falls.</p>`,
simHint:'Switch between copper and silicon at the same current. Fewer carriers means each must drift much faster. The animation is not to scale.',
quiz:[['e','In I = nAvq, what does v represent?',['voltage','mean drift velocity','speed of light','volume'],1,'v is the mean drift velocity of the charge carriers.'],
['e','Why is the drift velocity in a metal so small?',['n is very large','The current is tiny','Electrons are heavy','q is small'],0,'With a huge number of carriers, each only needs to move slowly.'],
['m','Copper (n = 8.5×10²⁸ m⁻³), A = 2.0×10⁻⁶ m², I = 3.4 A. What is v?',['1.3×10⁻⁴ m/s','7.4×10⁻⁵ m/s','1.3×10⁻² m/s','2.7×10⁴ m/s'],0,'v = 3.4 / (8.5×10²⁸ × 2.0×10⁻⁶ × 1.6×10⁻¹⁹) = 1.25×10⁻⁴ m/s.'],
['h','The same current flows through copper and silicon wires of equal size. Why is the drift velocity larger in silicon?',['Silicon has far fewer charge carriers per unit volume','Silicon carries more charge per carrier','Silicon is hotter','Silicon is a better conductor'],0,'v = I/(nAq). Smaller n means larger v.'],
['h','Why does the resistance of a metal increase as its temperature rises?',['Ions vibrate more, so electrons collide more often','More electrons are released','The metal gets longer','The electrons are heavier'],0,'More lattice vibrations cause more collisions, reducing the drift velocity for a given pd.']],
past:[[eBK('4A review Q7 (values restated from the scan)'),'A gold strip of cross-sectional area 3.0×10⁻⁸ m² carries 8.0 mA. n = 6.0×10²⁸ m⁻³. (a) Show that the drift velocity is about 3×10⁻⁵ m/s. (b) A silicon sample of the same dimensions carrying the same current has v ≈ 0.2 m/s. Compare and explain. (c) State and explain how the resistance of silicon changes as temperature increases.','(a) v = I/(nAq) = 8.0×10⁻³ / (6.0×10²⁸ × 3.0×10⁻⁸ × 1.60×10⁻¹⁹) = <b>2.8×10⁻⁵ m/s</b>.<br>(b) The silicon value is about 10⁴ times larger because silicon has far fewer charge carriers per unit volume, so each must move faster (v ∝ 1/n).<br>(c) The resistance <b>decreases</b>: heating frees more charge carriers, so n increases.']]},
{id:'4A6-semiconductors',code:'4A.6',t:'Semiconductors, sensors and superconductivity',s:2,sim:'elec_sensor',
ex:['A thermistor’s resistance falls from 2700 Ω to 370 Ω as it is warmed. Explain this and say how an LDR behaves.',['Heating gives electrons enough energy to break free from their atoms, so more charge carriers are available (n increases)','More carriers means a larger current for the same pd, so the resistance falls','An LDR works the same way with light: photons free carriers, so its resistance falls as light intensity rises']],
body:`<p>At room temperature a <b>semiconductor</b> has few free charge carriers. Energy from heat or light frees more, so <mark>resistance falls as temperature or light level rises</mark>.</p>
${D('NTC thermistor','a resistor whose resistance <mark>decreases as temperature increases</mark>.')}${D('LDR (light-dependent resistor)','a resistor whose resistance <mark>decreases as light intensity increases</mark>.')}
<p>A <b>hole</b> is a missing electron in the lattice. It behaves like a positive charge carrier. A <b>diode</b> is made by joining two kinds of semiconductor and lets current pass in one direction.</p>
${D('Superconductor','a material whose resistance falls to <mark>exactly zero below a critical temperature</mark>, so current can flow with no energy transfer to heat.')}`,
simHint:'Choose a thermistor or an LDR and slide temperature or light level. Resistance falls steeply at first.',
quiz:[['e','What happens to the resistance of an NTC thermistor when its temperature rises?',['increases','decreases','stays constant','becomes infinite'],1,'More carriers are freed, so R falls.'],
['e','What happens to the resistance of an LDR when it is brighter?',['falls','rises','unchanged','doubles'],0,'Light frees more carriers.'],
['m','Why does heating reduce the resistance of a semiconductor?',['More charge carriers are released','The ions vibrate less','The wire gets shorter','The current falls'],0,'n increases a lot, outweighing the extra collisions.'],
['h','What is special about a superconductor below its critical temperature?',['Its resistance is zero','Its resistance doubles','It becomes an insulator','It stops conducting'],0,'R = 0, so currents flow without heating.'],
['h','A semiconductor’s hole is best described as…',['an electron with extra energy','a missing electron that acts like a positive carrier','a proton','a gap in the wire'],1,'Electrons move into the gap, so the hole appears to move as a positive charge.']],
past:[[eP,'Explain why the resistance of a thermistor decreases when its temperature increases. [3]','Heating gives electrons energy to leave their atoms (1). The number of free charge carriers per unit volume n increases (1). With more carriers the current for a given pd rises, so resistance falls (1).']]},
{id:'4B1-series-parallel',code:'4B.1',t:'Series and parallel circuits',s:3,sim:'elec_sp',
ex:['A 4.0 Ω resistor is in series with a 6.0 Ω and 3.0 Ω pair in parallel. The supply is 12 V. Find the total resistance and the current from the supply.',['Parallel pair: 1/R = 1/6.0 + 1/3.0 = 1/2.0, so R = 2.0 Ω','Total R = 4.0 + 2.0 = <b>6.0 Ω</b>','I = V/R = 12/6.0 = <b>2.0 A</b>']],
body:`<p><b>Series:</b> <mark>the same current</mark> flows through every component; the pds add up: V = V₁ + V₂ + …; <mark>R = R₁ + R₂ + …</mark></p>
<p><b>Parallel:</b> <mark>the same pd</mark> is across every branch; the currents add up: I = I₁ + I₂ + …; <mark>1/R = 1/R₁ + 1/R₂ + …</mark></p>
<p>Adding a resistor in parallel always <mark>reduces</mark> the total resistance, because there is another path for the current. The total is always smaller than the smallest branch.</p>${D('Voltmeter and ammeter','a voltmeter is connected in <b>parallel</b> (ideal: infinite resistance); an ammeter in <b>series</b> (ideal: zero resistance).')}`,
simHint:'Switch between series and parallel with the same three resistors. Watch which quantity stays equal: current in series, pd in parallel.',
quiz:[['e','In a series circuit, which quantity is the same everywhere?',['pd','current','power','resistance'],1,'The same current flows through all series components.'],
['e','In a parallel circuit, which quantity is the same across each branch?',['pd','current','resistance','energy'],0,'Each branch is connected across the same two points.'],
['m','Resistors of 6.0 Ω and 3.0 Ω are in parallel. What is the total resistance?',['9.0 Ω','4.5 Ω','2.0 Ω','0.50 Ω'],2,'1/R = 1/6 + 1/3 = 1/2, so R = 2.0 Ω.'],
['h','A 4.0 Ω resistor is in series with a 6.0 Ω and 3.0 Ω parallel pair across 12 V. What is the supply current?',['2.0 A','3.0 A','1.0 A','6.0 A'],0,'R = 4.0 + 2.0 = 6.0 Ω; I = 12/6.0 = 2.0 A.'],
['h','A third resistor is added in parallel with two others. The total resistance…',['decreases','increases','stays the same','doubles'],0,'More paths for current means a lower total resistance.']],
past:[[eP,'Three resistors of 10 Ω, 20 Ω and 30 Ω are connected in parallel across a 12 V supply. Find the total resistance and the current in the 20 Ω resistor.','1/R = 1/10 + 1/20 + 1/30 = 11/60, so R = <b>5.5 Ω</b>. Each branch has 12 V, so I = 12/20 = <b>0.60 A</b>.']]},
{id:'4B2-kirchhoff',code:'4B.2',t:'Kirchhoff’s laws',s:2,sim:'elec_kvl',
ex:['A 12 V cell is in series with resistors of 4.0 Ω and 8.0 Ω. Find the current and the pd across each.',['Voltages rule: emf = sum of pds, so 12 = I(4.0 + 8.0)','I = <b>1.0 A</b>','V₁ = 1.0 × 4.0 = <b>4.0 V</b>, V₂ = 1.0 × 8.0 = <b>8.0 V</b>; check: 4.0 + 8.0 = 12 V']],
body:`${D('Kirchhoff’s first law (current rule)','at any junction, the <mark>sum of currents into the junction equals the sum of currents out</mark>. It is conservation of charge.')}${D('Kirchhoff’s second law (voltages rule)','around any closed loop, the <mark>sum of the emfs equals the sum of the pds</mark>. It is conservation of energy.')}
<p>Use the first law to find unknown branch currents. Use the second law to find unknown pds or emfs. Take care with direction: a current leaving a junction counts opposite to one entering.</p>`,
simHint:'Left: stacked pds always add up to the emf. Right: two branch currents always add up to the supply current.',
quiz:[['e','Kirchhoff’s first law is a consequence of conservation of…',['energy','charge','momentum','mass'],1,'Charge cannot be created or destroyed at a junction.'],
['e','Kirchhoff’s second law is a consequence of conservation of…',['energy','charge','momentum','power'],0,'Energy gained from emfs equals energy lost in pds around a loop.'],
['m','3.0 A and 1.2 A flow into a junction. A third wire carries the rest away. What is its current?',['1.8 A','4.2 A','0.4 A','3.6 A'],1,'In = out: 3.0 + 1.2 = 4.2 A.'],
['h','A 12 V cell is connected in series with two resistors. The pd across one is 5.0 V. What is it across the other?',['7.0 V','5.0 V','17 V','2.4 V'],0,'Sum of pds = emf: 12 − 5.0 = 7.0 V.'],
['h','A 9.0 V cell drives resistors of 3.0 Ω and 6.0 Ω in series. What is the pd across the 6.0 Ω resistor?',['3.0 V','6.0 V','9.0 V','1.0 V'],1,'I = 9.0/9.0 = 1.0 A. V = 1.0 × 6.0 = 6.0 V.']],
past:[[eP,'A cell of emf 6.0 V is connected to a 2.0 Ω and a 4.0 Ω resistor in parallel. Find the current from the cell using Kirchhoff’s first law.','Each branch has 6.0 V. I₁ = 6.0/2.0 = 3.0 A, I₂ = 6.0/4.0 = 1.5 A. Current from the cell = I₁ + I₂ = <b>4.5 A</b>.']]},
{id:'4B3-potential-dividers',code:'4B.3',t:'Potential dividers',s:3,sim:'elec_pd',
ex:['A 9.0 V supply is connected across R₁ = 6.0 kΩ in series with R₂ = 3.0 kΩ. What is the pd across R₂?',['V_out = V_in × R₂/(R₁ + R₂)','V_out = 9.0 × 3.0/(6.0 + 3.0)','V_out = <b>3.0 V</b>']],
body:`<p>Two resistors in series share the supply pd in the ratio of their resistances. <mark>V_out = V_in × R₂ / (R₁ + R₂)</mark>, where V_out is across R₂.</p>
<p><b>Sensor circuits:</b> replace one resistor with an NTC thermistor or an LDR. As temperature or light changes, the sensor’s resistance changes and so does V_out. A thermistor as R₂: temperature rises, R₂ falls, so V_out falls.</p>
<p><mark>Loading:</mark> a load connected across R₂ is in parallel with it, which reduces the effective R₂ and so <mark>reduces V_out</mark>. A <b>potentiometer</b> is a variable potential divider: a slider taps off any fraction of the supply from 0 to V_in.</p>`,
simHint:'Change R₁ and R₂ and watch the output bar. Then add a load across R₂ and see V_out drop.',
quiz:[['e','Which formula gives V_out across R₂ in a potential divider?',['V_in R₁/(R₁+R₂)','V_in R₂/(R₁+R₂)','V_in (R₁+R₂)/R₂','V_in R₁R₂'],1,'The pd shares in proportion to resistance.'],
['e','A potential divider has two equal resistors. V_out is…',['V_in','half of V_in','zero','double V_in'],1,'Equal resistance gives equal pds.'],
['m','V_in = 9.0 V, R₁ = 6.0 kΩ, R₂ = 3.0 kΩ. What is V_out across R₂?',['3.0 V','6.0 V','4.5 V','1.5 V'],0,'9.0 × 3.0/9.0 = 3.0 V.'],
['h','An NTC thermistor is R₂ (output across it). What happens to V_out as temperature rises?',['falls','rises','stays the same','reverses'],0,'The thermistor’s resistance falls, so its share of the supply falls.'],
['h','R₁ = R₂ = 1.0 kΩ, V_in = 9.0 V. A 1.0 kΩ load is connected across R₂. What is V_out now?',['3.0 V','4.5 V','6.0 V','9.0 V'],0,'R₂ ∥ load = 0.50 kΩ. V_out = 9.0 × 0.50/(1.0 + 0.50) = 3.0 V (was 4.5 V).']],
past:[[eP,'A potential divider uses a 10 kΩ resistor and an LDR. The output is taken across the LDR. Explain what happens to the output pd when the LDR is placed in bright light. [3]','In bright light the LDR’s resistance decreases (1). Its share of the total resistance falls (1). So the pd across it, V_out, <b>decreases</b> (1).']]},
{id:'4B4-emf-internal-resistance',code:'4B.4',t:'emf and internal resistance',s:3,sim:'elec_emf',
ex:['A cell of emf 1.5 V and internal resistance 0.50 Ω is connected to a 2.5 Ω resistor. Find the current and the terminal pd.',['E = I(R + r), so I = 1.5/(2.5 + 0.50) = <b>0.50 A</b>','Lost volts = Ir = 0.50 × 0.50 = 0.25 V','Terminal pd V = E − Ir = 1.5 − 0.25 = <b>1.25 V</b>']],
body:`<p>Every source has <mark>internal resistance r</mark>, so it cannot deliver its full emf to the circuit.</p>
${D('Terminal pd','<mark>V = E − Ir</mark>. The pd across the cell’s terminals (and across the load) is the emf minus the <b>lost volts</b> Ir.')}
<p>Also <mark>E = I(R + r)</mark>, with R the external resistance. A larger current means more lost volts, so the terminal pd falls. With a short circuit (R ≈ 0) the current is E/r.</p>
<p><b>Practical:</b> vary R (a variable resistor), measure V and I, and plot V against I. The graph is a straight line: <mark>y-intercept = E, gradient = −r</mark>. Do not draw a voltmeter across r: it is inside the cell.</p>`,
simHint:'Change r and R. Watch the operating point slide along the line. A larger r makes the line steeper and the terminal pd fall.',
quiz:[['e','What does Ir represent?',['lost volts','the emf','the load pd','the power'],0,'The pd across the internal resistance.'],
['e','What is the formula for terminal pd?',['V = E + Ir','V = E − Ir','V = E/Ir','V = Ir − E'],1,'Terminal pd = emf − lost volts.'],
['m','E = 1.5 V, r = 0.50 Ω, R = 2.5 Ω. What is the terminal pd?',['1.25 V','1.5 V','0.25 V','1.75 V'],0,'I = 0.50 A, V = 1.5 − 0.25 = 1.25 V.'],
['h','On a graph of terminal pd against current, what does the gradient equal?',['E','−r','r/E','−E/r'],1,'V = E − Ir: gradient = −r, intercept = E.'],
['h','A 1.5 V cell has internal resistance 0.50 Ω. What current flows when the terminals are shorted?',['0.75 A','3.0 A','1.0 A','0.33 A'],1,'I = E/r = 1.5/0.50 = 3.0 A.']],
past:[[eP,'A battery of emf 12 V is connected to an 11 Ω resistor. The terminal pd is 11 V. Calculate the internal resistance. [3]','Lost volts = 12 − 11 = 1.0 V (1). I = V/R = 11/11 = 1.0 A (1). r = lost volts / I = 1.0/1.0 = <b>1.0 Ω</b> (1).']]},
{id:'4B5-electrical-power',code:'4B.5',t:'Power in electric circuits',s:3,sim:'elec_pow',
ex:['A kettle is rated 2.0 kW at 230 V. Find the current, the resistance, and the energy transferred in 3.0 minutes.',['P = IV, so I = 2000/230 = <b>8.7 A</b>','R = V²/P = 230²/2000 = <b>26 Ω</b>','E = Pt = 2000 × 180 = <b>3.6×10⁵ J</b> (360 kJ)']],
body:`${D('Electrical power','the rate of energy transfer: <mark>P = IV</mark>. Combining with V = IR: <mark>P = I²R = V²/R</mark>. Unit: watt (W). Energy: <mark>W = Pt = IVt</mark>.')}
<p>Use <mark>P = I²R</mark> when the current is the same (series) and <mark>P = V²/R</mark> when the pd is the same (parallel).</p>${D('Efficiency','useful output energy (or power) divided by total input: <mark>efficiency = useful output / total input</mark> (× 100 for %).')}
<p>Power dissipated in a resistor is lost as heat. This is why current in power lines is kept small by using a high voltage.</p>`,
simHint:'With V fixed, a larger R gives a smaller P. Compare the dot on the P–R curve at different resistances.',
quiz:[['e','What is the unit of power?',['joule','watt','volt','coulomb'],1,'1 W = 1 J s⁻¹.'],
['e','The current through a fixed resistor doubles. What happens to its power?',['×2','×4','×½','unchanged'],1,'P = I²R, so I × 2 means P × 4.'],
['m','A 2.0 kW kettle runs on 230 V. What is the current?',['8.7 A','0.12 A','460 A','115 A'],0,'I = P/V = 2000/230 = 8.7 A.'],
['h','A device takes 80 W and gives out 60 W of useful power. What is the efficiency?',['75%','133%','25%','60%'],0,'60/80 = 0.75, which is 75%.'],
['h','Resistors of 4.0 Ω and 12 Ω are in series. What is the ratio of power in the 4.0 Ω to that in the 12 Ω?',['1:3','3:1','1:1','9:1'],0,'Same current: P = I²R, so the ratio is 4:12 = 1:3.']],
past:[[eP,'A 12 V battery supplies a 6.0 Ω heater for 5.0 minutes. Calculate (a) the power and (b) the energy transferred. [4]','(a) P = V²/R = 144/6.0 = <b>24 W</b> (2). (b) E = Pt = 24 × 300 = <b>7.2×10³ J</b> (2).']]}
]});
