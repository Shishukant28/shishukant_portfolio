/* ---------------- CREDENTIALS & HIGHLIGHTS MAP (#people) ---------------- */
(()=>{
 const sec=$('#people'),map=$('#pmap'),svg=$('#pmsvg'),st=$('.stk',sec);
 const MAP=MAP_DOTS;
 const T=[
  {n:'Hack MIT-WPU 2023',img:'assets/credentials/hackmitwpu.webp',r:'1st Place · 100+ Teams',c:'#0E0E0E',bg:'linear-gradient(135deg,#18181B,#3F3F46)',big:'#1',tag:'72-HR HACKATHON',q:'Led a team from problem framing to final pitch with a Flask-served TensorFlow/Keras NLP Chatbot.',city:'Pune',xy:[701,210],pin:[145,325],a:-6,ini:'H1'},
  {n:'Samatrix Future Coders',img:'assets/credentials/samatrix.webp',r:'Runner-Up (2nd) · 2026',c:'#7C3AED',bg:'linear-gradient(135deg,#5B21B6,#8B5CF6)',big:'2nd',tag:'DATA + STREAMLIT',q:'Built PulseScope on real-world PhonePe Pulse data covering cleaning, EDA, SQL & Streamlit deployment.',city:'Bhopal',xy:[708,195],pin:[300,335],a:5,ini:'SF'},
  {n:'ServiceNow CSA',img:'assets/credentials/servicenow.webp',r:'Certified System Admin',c:'#0B7D56',bg:'linear-gradient(135deg,#065F46,#10B981)',big:'CSA',tag:'ENTERPRISE ITSM',q:'Hands-on certification covering ServiceNow administration, Flow Designer, and Automated Test Framework (ATF).',city:'Enterprise',xy:[210,162],pin:[430,295],a:-4,ini:'SN'},
  {n:'Google Cloud Foundations',img:'assets/credentials/gcp.webp',r:'GCP Verified Certificate',c:'#2F55FF',bg:'linear-gradient(135deg,#1D4ED8,#3B82F6)',big:'GCP',tag:'CLOUD INFRA',q:'Verified fundamentals across Compute Engine, BigQuery, IAM, Cloud Functions, APIs, and network security.',city:'Cloud',xy:[485,95],pin:[575,285],a:6,ini:'GC'},
  {n:'AWS APAC Simulation',img:'assets/credentials/aws.webp',r:'Solutions Architecture',c:'#E8612F',bg:'linear-gradient(135deg,#C2410C,#F97316)',big:'AWS',tag:'FORAGE & AWS',q:'Applied the AWS Well-Architected Framework across EC2, S3, VPC, IAM, and Elastic Load Balancing.',city:'APAC',xy:[835,245],pin:[725,380],a:-5,ini:'AW'},
  {n:'GitHub Open Source',img:'assets/credentials/github.webp',r:'8 Public Repos · Dec 2026',c:'#C9406C',bg:'linear-gradient(135deg,#9D174D,#EC4899)',big:'8+',tag:'GITHUB.COM/SHISHUKANT28',q:'Active builds including ResolveIQ, Twiggy Genie (Dec 2026), PulseScope, Linear Regression & Hand Gesture Control (3★).',city:'Global',xy:[524,115],pin:[870,315],a:4,ini:'GH'}
 ];
 svg.innerHTML=MAP.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2.6" fill="#D3CFC6"/>`).join('')+
  T.map(t=>`<line x1="${t.xy[0]}" y1="${t.xy[1]}" x2="${t.pin[0]}" y2="${t.pin[1]}" stroke="${t.c}" stroke-width="1.4" stroke-dasharray="4 4" opacity="0"/>`).join('');
 const lines=$$('line',svg);
 const cities=T.map(t=>{const d=document.createElement('div');d.className='pcity';d.style.left=t.xy[0]/10+'%';d.style.top=t.xy[1]/4.8+'%';d.innerHTML=`<span>${t.city}</span>`;map.appendChild(d);return d});
 const cs=T.map(t=>{
  const d=document.createElement('div');d.className='ppc';d.style.setProperty('--pc',t.c);
  d.innerHTML=`<div class="pcard-art"><img src="${t.img}" alt="${t.n}"></div><q>${t.q}</q><div class="pw2"><span class="pdot" style="background:${t.c}">${t.ini}</span><div><b>${t.n}</b><small>${t.r}</small></div></div>`;
  $('#pcards').appendChild(d);return d;
 });
 S.people=()=>{
  const r0=sec.getBoundingClientRect();if(r0.bottom<0||r0.top>innerHeight)return;
  const p=prog(sec),mob=isMob(),W=st.clientWidth,H=st.clientHeight;
  const mr=map.getBoundingClientRect(),sr=st.getBoundingClientRect();
  const n=T.length,L=.9/n,sm=mob?.32:.46;
  cs.forEach((d,i)=>{
   const t=T[i],a=.03+i*L;
   const up=ease(seg(p,a,a+L*.4)),fly=ease(seg(p,a+L*.62,a+L*1.05));
   const w=d.offsetWidth,h=d.offsetHeight,cx=W/2,cy=H*(mob?.55:.56);
   const pxu=mob?150+(t.pin[0]-120)/760*700:t.pin[0];
   const px=mr.left-sr.left+pxu/1000*mr.width,py=mr.top-sr.top+t.pin[1]/480*mr.height;
   const x=lerp(cx,px,fly),y=lerp(cy+(1-up)*H,py,fly),sc=lerp(1,sm,fly),rot=lerp(t.a+(1-up)*18,t.a,fly);
   d.style.transform=`translate(${x-w/2}px,${y-h/2}px) rotate(${rot}deg) scale(${sc})`;
   d.style.opacity=up>0?1:0;d.style.zIndex=fly>=1?4:20+i;
   lines[i].setAttribute('x2',pxu);lines[i].setAttribute('opacity',fly>.95?.9:0);
   cities[i].style.background=fly>.95?t.c:'#0E0E0E';cities[i].style.transform=`scale(${up>0&&fly<1?1.5:1})`;
  });
 };
})();
