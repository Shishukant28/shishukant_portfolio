/* ---------------- 9-GAZE CURSOR PORTRAIT ---------------- */
const GAZE=[
 ["assets/portraits/gaze_ul.webp","assets/portraits/gaze_u.webp","assets/portraits/gaze_ur.webp"],
 ["assets/portraits/gaze_l.webp","assets/portraits/gaze_c.webp","assets/portraits/gaze_r.webp"],
 ["assets/portraits/gaze_dl.webp","assets/portraits/gaze_d.webp","assets/portraits/gaze_dr.webp"]
];
const AVATAR="assets/portraits/avatar.webp";
GAZE.flat().forEach(src=>{const im=new Image();im.src=src});
(()=>{
 const pt=$('#pt');let curKey='1-1';
 const updateGaze=(cx,cy)=>{
  if(!pt)return;
  const r=pt.getBoundingClientRect();
  if(!r.width||r.bottom<0||r.top>innerHeight)return;
  const px=r.left+r.width*.5,py=r.top+r.height*.38;
  const dx=(cx-px)/(innerWidth*.35),dy=(cy-py)/(innerHeight*.32);
  const col=dx<-.24?0:dx>.24?2:1;
  const row=dy<-.22?0:dy>.24?2:1;
  const key=row+'-'+col;
  if(key!==curKey){curKey=key;pt.src=GAZE[row][col]}
 };
 addEventListener('pointermove',e=>updateGaze(e.clientX,e.clientY),{passive:true});
 document.addEventListener('mouseleave',()=>{if(curKey!=='1-1'){curKey='1-1';pt.src=GAZE[1][1]}});
})();

/* ---------------- NAV ---------------- */
(()=>{
 const links=$$('#nav a'),pill=$('#pill');let cur='';
 const set=id=>{if(id===cur)return;cur=id;links.forEach(a=>a.classList.toggle('on',a.dataset.t===id));const a=links.find(a=>a.dataset.t===id);if(a){pill.style.width=a.offsetWidth+'px';pill.style.transform=`translateX(${a.offsetLeft-4}px)`}};
 S.nav=()=>{let id='home';links.forEach(a=>{const t=a.dataset.t,s=document.getElementById(t==='skills'?'idea':t);if(!s||s.getBoundingClientRect().top>=innerHeight*.45)return;if(t==='skills'&&prog(s)<.545)return;id=t});set(id)};
 const nk=$('#nsk');if(nk)nk.addEventListener('click',e=>{e.preventDefault();const s=$('#idea');scrollTo({top:s.offsetTop+(s.offsetHeight-innerHeight)*.62,behavior:'smooth'})});
 requestAnimationFrame(()=>{const a=links[0];if(a){pill.style.width=a.offsetWidth+'px';pill.style.transform=`translateX(${a.offsetLeft-4}px)`}});
 const mm=$('#mm'),mb=$('#mb');
 mb.addEventListener('click',()=>{mm.classList.toggle('on');mb.textContent=mm.classList.contains('on')?'Close':'Menu'});
 $$('a',mm).forEach(a=>a.addEventListener('click',()=>{mm.classList.remove('on');mb.textContent='Menu'}));
})();

/* ---------------- HERO ---------------- */
const BWW=['Engineer','Portfolio','Cloud','AI & ML'];
const BW=(m,first)=>{
 const bw=$('#bw');if(!bw)return;const old=bw.querySelector('.ln:not(.gone)');
 const ln=document.createElement('div');ln.className='ln wait';
 ln.innerHTML=[...BWW[m]].map((c,i)=>`<span><i style="--d:${(first?.05:.18)+i*.04}s">${c===' '?'&nbsp;':c}</i></span>`).join('');
 bw.appendChild(ln);
 const fit=()=>{
  bw.style.fontSize='100px';let w=0;
  BWW.forEach(t=>{const p=document.createElement('span');p.style.cssText='position:absolute;visibility:hidden;white-space:nowrap';p.textContent=t;bw.appendChild(p);w=Math.max(w,p.getBoundingClientRect().width);p.remove()});
  const fs=100*innerWidth*.96/Math.max(1,w);bw.style.fontSize=fs+'px';
  const H=bw.parentElement.clientHeight,mob=innerWidth<900;
  bw.style.top=(H*(mob?.48:.44)-fs*.88)+'px';
 };
 fit();if(!window.__bwfit){window.__bwfit=1;addEventListener('resize',fit)}
 if(old){old.querySelectorAll('i').forEach((e,i)=>e.style.setProperty('--d',(i*.035)+'s'));old.classList.add('gone');setTimeout(()=>old.remove(),1400)}
 requestAnimationFrame(()=>requestAnimationFrame(()=>ln.classList.remove('wait')));
};
(()=>{
 const sec=$('#home'),bs=$$('#tg button'),kn=$('#tg i'),hlay=$('#hlay');
 let MODE=0,AUTO=true;
 const knob=()=>{const on=bs[MODE];if(!on)return;kn.style.width=on.offsetWidth+'px';kn.style.transform=`translateX(${on.offsetLeft-5}px)`};
 requestAnimationFrame(knob);if(document.fonts)document.fonts.ready.then(knob);addEventListener('resize',knob);
 const setMode=m=>{if(m===MODE)return;MODE=m;BW(m);bs.forEach((b,i)=>b.classList.toggle('on',i===m));knob()};
 bs.forEach((b,i)=>b.addEventListener('click',()=>{AUTO=false;$('#tgh').style.opacity=0;setMode(i)}));
 if(document.fonts)document.fonts.ready.then(()=>BW(0,true));else BW(0,true);
 S.hero=()=>{
  const p=prog(sec),bw=$('#bw');
  bw.style.transform=`translateY(${p*-18}vh) scale(${1-p*.08})`;bw.style.opacity=1-p*1.2;
  const f=1-seg(p,.15,.55);hlay.style.opacity=f;hlay.style.translate=`0 ${-p*120}px`;
 };
 setTimeout(()=>{if(AUTO&&!RM&&prog(sec)<.6)setMode(1)},1900);
 setTimeout(()=>setInterval(()=>{if(AUTO&&!RM&&prog(sec)<.6)setMode((MODE+1)%BWW.length)},3200),1900);
})();
