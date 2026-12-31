/* ---------------- WORK SECTION (Desktop Sticky Deck) ---------------- */
(()=>{
 const sec=$('#work'),st=$('.stk',sec),pk=$('#pk'),wc=$('#wc'),wh=$('#wh');
 words(wh);
 const ICK='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5l4 4 8-9"/></svg>';
 const IAR='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h14M12 5l5 5-5 5"/></svg>';
 const IBM='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M5 3h10v14l-5-3.5L5 17z"/></svg>';

 pk.innerHTML=PROJECTS.map((w,i)=>`<div class="pi" data-i="${i}"><span class="ic"></span><span>${w.name}</span></div>`).join('');
 const pis=$$('.pi',pk);
 wc.innerHTML=PROJECTS.map((w,i)=>`<article class="wk"><span class="tab"><em>${String(i+1).padStart(2,'0')}</em>${w.cat} · ${w.stack}</span><div class="cv"><div class="res"><b>${w.metric}</b><small>${w.metricL}</small></div><div class="mk">${w.mockup}</div></div><div class="bd"><div><div class="mt"><span>${w.cat}</span><span>${w.stack}</span><span>${w.yr}</span><span>${w.status}</span></div><h4>${w.name}</h4><p>${w.short}</p></div><button class="go" type="button" data-open="${i}">Inspect build ${ARW}</button></div></article>`).join('');
 const wks=$$('.wk',wc);
 $$('[data-open]',wc).forEach(b=>b.addEventListener('click',()=>openCase(+b.dataset.open)));

 const A0=.08,A1=.94;
 pis.forEach((l,i)=>l.addEventListener('click',()=>{
  const r=sec.getBoundingClientRect();
  scrollTo({top:scrollY+r.top+(sec.offsetHeight-innerHeight)*(A0+.02+i/(PROJECTS.length-1)*(A1-A0-.04)),behavior:'smooth'});
 }));

 S.work=()=>{
  if(isMob())return;
  const r0=sec.getBoundingClientRect();if(r0.bottom<0||r0.top>innerHeight)return;
  const p=prog(sec),W=st.clientWidth;
  setW(wh,seg(p,0,.1));
  const act=seg(p,A0,A1)*(PROJECTS.length-1),ai=Math.round(act);
  $('#wn').textContent=String(ai+1).padStart(2,'0')+' / '+String(PROJECTS.length).padStart(2,'0');
  const isc=Math.min(1,W/1400);
  pis.forEach((e,i)=>{
   const d=i-act,ad=Math.abs(d);
   e.style.transform=`translate(${(ad*ad*7*isc+ad*26*isc)}px,${d*60*isc-24}px) scale(${isc*(1-ad*.03)})`;
   e.style.opacity=cl(1-ad*.22);
   e.style.filter=ad>1.6?`blur(${(ad-1.6)*2.2}px)`:'none';
   const s2=i===ai?'a':i<ai?'c':'b';
   if(e.dataset.s!==s2){
    e.dataset.s=s2;e.classList.toggle('act',s2==='a');
    e.firstElementChild.innerHTML=s2==='a'?IAR:s2==='c'?ICK:IBM;
    const em=e.querySelector('em');
    if(s2==='a'&&!em)e.insertAdjacentHTML('beforeend','<em>Inspect</em>');
    if(s2!=='a'&&em)em.remove();
   }
  });
  wks.forEach((e,i)=>{
   const d=i-act,ad=Math.abs(d);
   e.style.transform=`translateY(${d*100}%) rotate(${d*2}deg) scale(${1-Math.min(ad,1.5)*.22})`;
   e.style.opacity=cl(1-ad*.72);
   e.style.zIndex=d<0?20-Math.round(ad*4):30-Math.round(d*4);
   e.style.pointerEvents=ad<.5?'auto':'none';
  });
 };
})();
