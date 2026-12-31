/* ---------------- CONTACT & FOOTER ---------------- */
(()=>{
 const sec=$('#contact'),ch=$('#ch');words(ch);
 $('#copyEmailBtn').addEventListener('click',()=>copyText('shishukant.work@gmail.com','Copied shishukant.work@gmail.com'));
 S.contact=()=>{
  if(isMob())return;
  const r=sec.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  const p=prog(sec);
  setW(ch,seg(p,0,.35));$('#cbt').style.opacity=seg(p,.3,.5);$('#cp').style.opacity=seg(p,.4,.6);
  const c=$('#cav'),q=seg(p,0,.25);c.style.opacity=q;c.style.transform=`translateX(-50%) scale(${.7+.3*q})`;
  $('#cso').style.opacity=seg(p,.5,.7);
 };
 const f=$('#fbig'),L='SHISHUKANT'.split('');
 f.innerHTML=L.map(c=>`<span>${c}</span>`).join('');
 const sp=$$('span',f),amp=[1.6,.5,2.1,.9,1.4,1.9,.7,1.2,1.5,.8];
 S.foot=()=>{
  const r=f.getBoundingClientRect(),q=cl(1-(r.bottom-innerHeight+40)/(innerHeight*.75));
  sp.forEach((s,i)=>{const k=lerp(.2,1,eo(q))+amp[i%amp.length]*Math.sin(q*Math.PI)*.5;s.style.transform=`scaleY(${k.toFixed(3)})`});
 };
 const clk=$('#clk');
 const tick=()=>{try{clk.textContent=new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true})}catch(e){clk.textContent=new Date().toLocaleTimeString()}};
 tick();setTimeout(()=>{tick();setInterval(tick,1000)},1000-(Date.now()%1000));
})();

/* ---------------- ANIMATED MAILBOX -> GMAIL COMPOSE ---------------- */
(()=>{
 const GMAIL_URL='https://mail.google.com/mail/?view=cm&fs=1&to=shishukant.work@gmail.com&su=Let%27s%20Connect%20%E2%80%94%20Shishukant%20Nirala';
 $$('.mail-btn').forEach(btn=>{
  btn.addEventListener('click',e=>{
   e.preventDefault();
   if(btn.classList.contains('is-mail'))return;
   btn.classList.add('is-mail');
   setTimeout(()=>btn.classList.add('is-launch'),620);
   setTimeout(()=>{
    const w=window.open(GMAIL_URL,'_blank','noopener,noreferrer');
    if(!w)location.href=GMAIL_URL;
    showToast('Opening Gmail compose…');
   },820);
   setTimeout(()=>btn.classList.remove('is-mail','is-launch'),1500);
  });
 });
})();
