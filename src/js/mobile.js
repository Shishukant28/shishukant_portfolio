/* ---------------- MOBILE VIEWS ---------------- */
(()=>{
 /* Mobile Work */
 const mw=$('#mwork .sec');
 mw.innerHTML=`<div class="sh"><small>Selected work · 6 systems</small><h2>Cloud infra,<br><span>AI/ML &amp; autonomy.</span></h2></div><div class="w3">${PROJECTS.map((p,i)=>`<div class="cd" data-mopen="${i}" style="top:${78+i*10}px"><div class="im">${p.mockup}<div class="badge"><b>${p.metric}</b><small>${p.metricL}</small></div></div><div class="bd"><div><div class="mt">${p.cat} · ${p.yr}</div><h3>${p.name}</h3></div><span class="go">→</span></div></div>`).join('')}</div>`;
 $$('[data-mopen]',mw).forEach(el=>el.addEventListener('click',()=>openCase(+el.dataset.mopen)));

 /* Mobile Experience */
 const mx=$('#mxp .sec');
 mx.innerHTML=`<div class="sh"><small>Journey · 2022 — 2027</small><h2>Where I’ve trained,<br><span>competed &amp; shipped.</span></h2></div><div class="e5t">${MILESTONES.map((r,i)=>`<button type="button" class="${i?'':'on'}">${r.logo}</button>`).join('')}</div><div class="e5p"><div class="e5n"><div class="av"><img src="${AVATAR}" alt="Shishukant Nirala"></div><div class="ln"></div><div class="lg" id="e5lg"></div></div><div class="e5r" id="e5r"></div></div>`;
 const putX=i=>{
  const r=MILESTONES[i];$('#e5lg',mx).innerHTML=r.logo;
  $('#e5r',mx).innerHTML=[['Focus / Role',r.role],['Institution · Location',r.co+' · '+r.loc],['Timeline',r.yr+' · '+r.dur],['Overview',r.ab],['Key Deliverable',r.pj]].map(x=>`<div><span class="k">${x[0]}</span><p class="ab">${x[1]}</p></div>`).join('');
  $$('.e5t button',mx).forEach((b,k)=>b.classList.toggle('on',k===i));
 };
 $$('.e5t button',mx).forEach((b,i)=>b.addEventListener('click',()=>putX(i)));putX(0);

 /* Mobile Skills */
 const ms=$('#msk .sec');
 ms.innerHTML=`<div class="sh"><small>Skills · 16 tools</small><h2>My toolkit,<br><span>from cloud to AI/ML.</span></h2></div><div class="s1">${TL.map((t,i)=>`<button type="button" class="${i?'':'on'}"><span class="mib">${t.svg}</span>${t.n}</button>`).join('')}</div><div class="sinfo" id="s1i"></div>`;
 const putS=i=>{
  const t=TL[i];$('#s1i',ms).innerHTML=`<span class="mib">${t.svg}</span><div><small>${t.c} · ${t.y}</small><b>${t.n}</b><p>${t.d}</p></div>`;
  $$('.s1 button',ms).forEach((b,k)=>b.classList.toggle('on',k===i));
 };
 $$('.s1 button',ms).forEach((b,i)=>b.addEventListener('click',()=>putS(i)));putS(0);

 /* Mobile Contact */
 const mc=$('#mct');
 mc.innerHTML=`<div class="ctx"><div class="ca"><img src="${AVATAR}" alt="Shishukant Nirala"><i></i></div><h2>Have a system to build?<span>Let’s ship it together.</span></h2><div class="bt"><a class="btn mail-btn" id="mEmailBtn" href="https://mail.google.com/mail/?view=cm&fs=1&to=shishukant.work@gmail.com&su=Let%27s%20Connect%20%E2%80%94%20Shishukant%20Nirala" target="_blank" rel="noopener noreferrer"><span class="m-lbl">Email Shishukant →</span><span class="m-box" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><g class="mb-letter"><rect x="9" y="5" width="12" height="9" rx="1.5" fill="#fff"/><path d="M9.5 6.5L15 10.5L20.5 6.5" stroke="#0E0E0E" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M5 16a5 5 0 0 1 5-5h11a5 5 0 0 1 5 5v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8z" stroke="#fff" stroke-width="1.7" fill="#1A1D24"/><path d="M5 16a5 5 0 0 1 10 0v10H7a2 2 0 0 1-2-2v-8z" fill="#2A2F3B" stroke="#fff" stroke-width="1.7"/><rect x="8.5" y="16.5" width="3" height="1.6" rx=".8" fill="#fff"/><g class="mb-flag"><path d="M22 17V9.5h4.5v3.2H22" stroke="#22C55E" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="#22C55E"/></g></svg></span></a><button class="btn o" type="button" id="mCopyBtn">Copy email</button></div><p>MCA (AI &amp; ML) candidate in Bhopal &amp; Varanasi — open to Cloud, DevOps &amp; AI/ML Engineering roles.</p></div>`;
 $('#mCopyBtn').addEventListener('click',()=>copyText('shishukant.work@gmail.com','Copied shishukant.work@gmail.com'));

 const fixLinks=()=>{
  const mob=isMob(),map={'#work':'#mwork','#idea':'#mxp','#contact':'#mct'};
  $$('#mm a').forEach(a=>{if(!a.dataset.h)a.dataset.h=a.getAttribute('href');a.setAttribute('href',mob&&map[a.dataset.h]?map[a.dataset.h]:a.dataset.h)});
 };
 fixLinks();addEventListener('resize',fixLinks);
})();
