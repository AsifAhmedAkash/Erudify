/* TEMPLATE CHAPTER. Copy this folder to chapters/<your-chapter-id>/ and edit.
   Keep the SAME structure. Do not touch js/core.js or other chapters.
   Available helpers: D(title, html) definition box, MA([..]) modelling-assumption box,
   arw(ctx,x1,y1,x2,y2,colour,width) arrow, col('--ac') theme colour, stars(n). */

/* 1) Simulations. Prefix every sim name with the chapter id to avoid clashes (e.g. 'demo_slide'). */
registerSims({
demo_slide:{
  H:300,                       /* optional canvas height in px (default 260). Width is always 640. */
  anim:1,                      /* optional: animated, adds a Pause button. draw() receives time T in seconds. */
  c:[['a','Amount (units)',1,10,1,5]],   /* sliders: [key,label,min,max,step,start] */
  draw(x,s,w,h,T){const c=col;x.fillStyle=c('--ac');x.fillRect(20,h/2-5,s.a*50,10)},  /* s.a = slider value */
  out:s=>`Length = ${s.a*50} px`           /* text under the canvas (HTML allowed) */
}});

/* 2) The chapter. */
registerChapter('demo',{g:'Group label (e.g. Physics (P1))',t:'Full chapter title',n:'Short name',T:[
{id:'D1-first-topic',            /* also the folder name under papers/demo/ . Letters, digits, hyphens only. */
 code:'D.1',t:'First topic',s:3, /* s = importance 1 to 3 stars (0 = no stars) */
 sim:'demo_slide',               /* optional: sim2:'..',hint2:'..',sim3:'..',hint3:'..' for more animations */
 ex:['Worked example question?',['Step 1','Step 2','<b>Answer</b>']],
 body:`<p>Notes with <mark>important parts highlighted</mark>.</p>${D('Definition','what it means')}${MA(['Modelling assumption 1','Modelling assumption 2'])}`,
 simHint:'What the student should try in the animation.',
 quiz:[                          /* exactly 5: easy, easy, medium, hard, hard */
  ['e','Easy question',['A','B','C','D'],0,'Why A is right.'],
  ['e','Easy question',['A','B','C','D'],1,'Why B is right.'],
  ['m','Medium question',['A','B','C','D'],2,'Why C is right.'],
  ['h','Hard question',['A','B','C','D'],3,'Why D is right.'],
  ['h','Hard question',['A','B','C','D'],0,'Why A is right.']],
 past:[                          /* [label with paper and date, question, solution] */
  ['June 2024 · Paper 1 · Q3 · 4 marks','Question text','Mark scheme style solution']]}
]});
