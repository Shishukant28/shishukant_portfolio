/* ---------------- 16 TOOLS + 6 MILESTONES (#idea) ---------------- */
const TL=[
 {n:'AWS',c:'Cloud Platform',d:'EC2, S3, IAM, VPC, Route 53, CloudWatch, ALB, Lambda & SageMaker.',y:'Multi-tier & MLOps',svg:'<svg viewBox="0 0 32 32" fill="none"><path d="M5 19.5c6.5 4.8 15.5 4.8 22 0" stroke="#FF9900" stroke-width="2.6" stroke-linecap="round"/><path d="M23.5 18l3.8 1.2-1.2 3.8" stroke="#FF9900" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="16" y="15" text-anchor="middle" fill="#111" font-family="IT,sans-serif" font-weight="700" font-size="11">AWS</text></svg>'},
 {n:'Azure',c:'Cloud Platform',d:'VMs, VNet, Functions, Event Grid, Blob Storage & App Insights.',y:'Serverless & Hybrid',svg:'<svg viewBox="0 0 32 32" fill="none"><path d="M13 6L5 24h7l4-8.5L13 6z" fill="#0078D4"/><path d="M14.5 6l8.5 18h-12l8-3.5L14.5 6z" fill="#50E6FF"/></svg>'},
 {n:'GCP',c:'Cloud Platform',d:'Compute Engine, BigQuery, IAM, APIs & Cloud Functions.',y:'Certified Foundations',svg:'<svg viewBox="0 0 32 32" fill="none"><path d="M11 23h11a5 5 0 0 0 .8-9.9A7 7 0 0 0 9.4 11.5 4.5 4.5 0 0 0 11 23z" stroke="#4285F4" stroke-width="2.4" stroke-linejoin="round"/><circle cx="16" cy="17" r="2.2" fill="#34A853"/></svg>'},
 {n:'Python',c:'Core Language',d:'Primary language for FastAPI, Flask, ML pipelines, ROS 2 & automation.',y:'Daily · Core',svg:'<svg viewBox="0 0 32 32" fill="none"><rect x="9" y="5" width="12" height="11" rx="4" fill="#3776AB"/><rect x="11" y="16" width="12" height="11" rx="4" fill="#FFD43B"/><circle cx="13" cy="9" r="1.2" fill="#fff"/><circle cx="19" cy="23" r="1.2" fill="#111"/></svg>'},
 {n:'Docker',c:'DevOps',d:'Containerized services ensuring reproducible cloud and local builds.',y:'Containers & CI',svg:'<svg viewBox="0 0 32 32" fill="none"><rect x="7" y="13" width="4" height="3.5" rx=".7" fill="#2496ED"/><rect x="12" y="13" width="4" height="3.5" rx=".7" fill="#2496ED"/><rect x="17" y="13" width="4" height="3.5" rx=".7" fill="#2496ED"/><rect x="12" y="8.5" width="4" height="3.5" rx=".7" fill="#2496ED"/><path d="M4 18h21c-.8 5-4.5 8-11 8S5 23 4 18z" fill="#2496ED"/></svg>'},
 {n:'Kubernetes',c:'Orchestration',d:'Container orchestration, scaling, and resilient service deployment.',y:'Cloud-Native',svg:'<svg viewBox="0 0 32 32" fill="none"><polygon points="16,4 26,10 26,22 16,28 6,22 6,10" stroke="#326CE5" stroke-width="2.4" fill="rgba(50,108,229,.1)"/><circle cx="16" cy="16" r="3.5" fill="#326CE5"/></svg>'},
 {n:'FastAPI',c:'Backend APIs',d:'High-speed REST APIs (22+ endpoints in ResolveIQ) with JWT security.',y:'Production APIs',svg:'<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="12" fill="#009688"/><path d="M17.5 8L10.5 17.5h5L14.5 24l7-9.5h-5l1-6.5z" fill="#fff"/></svg>'},
 {n:'React',c:'Front-End',d:'Role-based TypeScript interfaces — 29 pages shipped in ResolveIQ AI.',y:'Full-Stack UI',svg:'<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="2.6" fill="#0EA5E9"/><ellipse cx="16" cy="16" rx="11" ry="4.5" stroke="#0EA5E9" stroke-width="1.8"/><ellipse cx="16" cy="16" rx="11" ry="4.5" stroke="#0EA5E9" stroke-width="1.8" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="11" ry="4.5" stroke="#0EA5E9" stroke-width="1.8" transform="rotate(120 16 16)"/></svg>'},
 {n:'TensorFlow',c:'Deep Learning',d:'Keras & neural NLP intent classification models exposed via Flask.',y:'Deep Learning',svg:'<svg viewBox="0 0 32 32" fill="none"><path d="M16 5l10 5.5v4.5l-6-3.2V26l-4 2.2V11.8L6 15v-4.5L16 5z" fill="#FF6F00"/></svg>'},
 {n:'Scikit-learn',c:'Machine Learning',d:'TF-IDF Linear SVM, Logistic Regression, Naive Bayes & SVR pipelines.',y:'NLP & Regression',svg:'<svg viewBox="0 0 32 32" fill="none"><circle cx="12" cy="18" r="7" fill="#F7931E" opacity=".88"/><circle cx="20" cy="14" r="7" fill="#3499CD" opacity=".88"/></svg>'},
 {n:'OpenCV',c:'Computer Vision',d:'30+ FPS MediaPipe gesture control and depth-camera UGV perception.',y:'Real-Time CV',svg:'<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="9.5" r="4.5" stroke="#EF4444" stroke-width="2.6"/><circle cx="9.5" cy="21" r="4.5" stroke="#22C55E" stroke-width="2.6"/><circle cx="22.5" cy="21" r="4.5" stroke="#3B82F6" stroke-width="2.6"/></svg>'},
 {n:'ROS 2',c:'Autonomous UGV',d:'Gazebo simulation, Nav2 tuning, GPS-denied SLAM & Safety Supervisor.',y:'DrishtiNav',svg:'<svg viewBox="0 0 32 32" fill="none"><circle cx="9" cy="9" r="2.6" fill="#111"/><circle cx="16" cy="9" r="2.6" fill="#111"/><circle cx="23" cy="9" r="2.6" fill="#111"/><circle cx="9" cy="16" r="2.6" fill="#111"/><circle cx="16" cy="16" r="2.6" fill="#2F55FF"/><circle cx="23" cy="16" r="2.6" fill="#111"/><circle cx="9" cy="23" r="2.6" fill="#111"/><circle cx="16" cy="23" r="2.6" fill="#111"/><circle cx="23" cy="23" r="2.6" fill="#111"/></svg>'},
 {n:'SQL',c:'Databases',d:'MySQL, SQL Server, SQLite (20-table schema) & Amazon DynamoDB.',y:'Relational & NoSQL',svg:'<svg viewBox="0 0 32 32" fill="none"><ellipse cx="16" cy="9" rx="9" ry="3.5" stroke="#111" stroke-width="2"/><path d="M7 9v14c0 2 4 3.5 9 3.5s9-1.5 9-3.5V9M7 16c0 2 4 3.5 9 3.5s9-1.5 9-3.5" stroke="#111" stroke-width="2"/></svg>'},
 {n:'GitHub Actions',c:'CI/CD Pipelines',d:'Automated YAML deployments, Jenkins workflows & automated testing.',y:'CI/CD & Git',svg:'<svg viewBox="0 0 32 32" fill="none"><circle cx="10" cy="8" r="3" stroke="#111" stroke-width="2"/><circle cx="10" cy="24" r="3" stroke="#111" stroke-width="2"/><circle cx="22" cy="14" r="3" stroke="#2F55FF" stroke-width="2"/><path d="M10 11v10M22 17c0 4-6 4-12 4" stroke="#111" stroke-width="2"/></svg>'},
 {n:'Linux',c:'Systems & Shell',d:'Shell scripting, PowerShell, network diagnostics & VPC troubleshooting.',y:'Infra Ops',svg:'<svg viewBox="0 0 32 32" fill="none"><rect x="4" y="6" width="24" height="20" rx="4" fill="#111"/><path d="M9 13l4 3-4 3M15 19h7" stroke="#4ADE80" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'},
 {n:'ServiceNow',c:'Enterprise ITSM',d:'Certified System Administrator (CSA) with Flow Designer & ATF.',y:'CSA Certified',svg:'<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="11" stroke="#62D84E" stroke-width="3.2"/><circle cx="16" cy="16" r="4" fill="#0E0E0E"/></svg>'}
];

const MILESTONES=[
 {co:'LNCT University',type:'Education',yr:'Aug 2025 — Jun 2027',dur:'MCA Candidate',loc:'Bhopal, Madhya Pradesh',role:'MCA — AI & Machine Learning',
  ab:'Pursuing Master of Computer Applications focused on AI & Machine Learning, shipping production-style full-stack AI and robotics systems.',
  pj:'<b>ResolveIQ AI &amp; DrishtiNav.</b> Shipped a 29-page FastAPI/React ITSM platform and a ROS 2/Gazebo vision-based UGV autonomy stack.',
  logo:'<img src="assets/logos/lnct.webp" alt="LNCT University logo">'},
 {co:'Samatrix ’26',type:'Hackathon',yr:'2026',dur:'Runner-Up / Winner',loc:'National Hackathon',role:'Data Analytics & Streamlit Lead',
  ab:'Built a data-driven market intelligence solution using real-world PhonePe Pulse datasets covering cleaning, EDA, and statistical modeling.',
  pj:'<b>PulseScope.</b> Interactive Python, SQL &amp; Streamlit platform uncovering digital payment trends and regional growth across India.',
  logo:'<img src="assets/logos/samatrix.webp" alt="Samatrix.io logo">'},
 {co:'AWS Simulation',type:'Cloud Arch',yr:'2025',dur:'Forage & AWS APAC',loc:'Solutions Architecture',role:'Cloud Infrastructure Builder',
  ab:'Completed AWS APAC Solutions Architecture Job Simulation applying the Well-Architected Framework across multi-tier infrastructure.',
  pj:'<b>99.5% Auto-Healing + 40% ML Lift.</b> Built 7-service VPC/ALB/ASG/Route 53 failover infra and an automated EC2/S3/IAM ML pipeline.',
  logo:'<svg viewBox="0 0 64 64" fill="none"><rect x="4" y="4" width="56" height="56" rx="16" fill="#E8612F"/><path d="M16 38c9 7 23 7 32 0" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/><text x="32" y="30" text-anchor="middle" fill="#fff" font-family="IT,sans-serif" font-weight="700" font-size="16">AWS</text></svg>'},
 {co:'MIT-WPU Pune',type:'Education',yr:'Oct 2022 — Jun 2025',dur:'CGPA: 8.02 / 10',loc:'Pune, Maharashtra',role:'B.Sc. in Cloud Computing',
  ab:'Graduated with 8.02 CGPA in Cloud Computing; active member of R.I.D.E., MIT-WPU coordinating university-scale events.',
  pj:'<b>Hybrid Cloud &amp; Azure Serverless.</b> Cut networking cost 20–25% across AWS+Azure VPN architectures and built 30+ FPS OpenCV gesture control.',
  logo:'<img src="assets/logos/mitwpu.webp" alt="MIT-WPU Pune logo">'},
 {co:'Hack MIT-WPU',type:'1st Place',yr:'2023',dur:'72-Hour Sprint · 100+ Teams',loc:'Pune, Maharashtra',role:'Winning Team Lead',
  ab:'Led a team through a 72-hour university hackathon from problem framing and prototyping to the winning final pitch.',
  pj:'<b>Deep Learning NLP Chatbot.</b> Built a TensorFlow/Keras intent-classification model trained on custom JSON data, served via Flask REST API.',
  logo:'<img src="assets/logos/hackmitwpu.webp" alt="Hack MIT-WPU logo">'},
 {co:'GCP & CSA',type:'Certifications',yr:'2024 — 2025',dur:'Verified Credentials',loc:'Multi-Cloud & ITSM',role:'Cloud & System Administration',
  ab:'Validated hands-on enterprise administration and cloud foundations across Google Cloud Platform and ServiceNow.',
  pj:'<b>ServiceNow CSA &amp; GCP Foundations.</b> Flow Designer, Automated Test Framework (ATF), Compute Engine, BigQuery, IAM &amp; Cloud Functions.',
  logo:'<svg viewBox="0 0 64 64" fill="none"><rect x="4" y="4" width="56" height="56" rx="16" fill="#2F55FF"/><path d="M22 33l7 7 14-16" stroke="#fff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
];

(()=>{
 const sec=$('#idea'),st=$('.stk',sec),svg=$('#dsvg'),N=TL.length;
 let h='<defs><linearGradient id="nd" gradientUnits="userSpaceOnUse" x1="0" y1="-40" x2="0" y2="-82"><stop offset="0" stop-color="#F6F5F1" stop-opacity="0"/><stop offset="1" stop-color="#555"/></linearGradient></defs><g id="dring">';
 for(let i=0;i<96;i++){const a=i/96*Math.PI*2;h+=`<line class="tk" x1="${Math.sin(a)*78}" y1="${-Math.cos(a)*78}" x2="${Math.sin(a)*80.5}" y2="${-Math.cos(a)*80.5}" stroke="#C9C9C9" stroke-width=".35"/>`}
 for(let i=0;i<N;i++){const r=i/N*360;h+=`<g transform="rotate(${r})"><line class="nl" x1="0" y1="-38" x2="0" y2="-74" stroke="url(#nd)" stroke-width=".45"/><line class="ps" x1="0" y1="-85" x2="0" y2="-${i%2?95:91}" stroke="#111" stroke-width=".9"/><circle class="pd" cx="0" cy="-${i%2?97:93}" r="3.1" fill="#111"/></g>`}
 for(let i=0;i<N;i++){const a=(i+.5)/N*Math.PI*2;h+=`<circle class="sd" cx="${Math.sin(a)*99}" cy="${-Math.cos(a)*99}" r="1.1" fill="#C4C4C4"/>`}
 svg.innerHTML=h+'</g>';
 const pd=$$('.pd',svg),ps=$$('.ps',svg),nl=$$('.nl',svg),sd=$$('.sd',svg),tk=$$('.tk',svg);

 const box=$('#icos');
 box.innerHTML=TL.map((t,i)=>`<div class="ico" data-i="${i}"><div class="ibx">${t.svg}</div><span>${t.n}</span></div>`).join('');
 const ics=$$('.ico',box);
 const SR=[[.18,-.9,60],[.7,-.68,78],[.3,-.38,66],[.82,-.12,56],[.16,.1,58],[.62,.36,74],[.28,.66,64],[.84,.86,58]];
 const SL=[[.76,-.88,64],[.22,-.64,58],[.6,-.34,78],[.2,-.04,64],[.8,.22,58],[.32,.48,72],[.74,.74,64],[.2,.92,56]];
 const RIGHT=[0,1,2,3,4,5,6,7],LEFT=[15,14,13,12,11,10,9,8],SLOT={};
 RIGHT.forEach((i,k)=>SLOT[i]=[1,SR[k]]);LEFT.forEach((i,k)=>SLOT[i]=[-1,SL[k]]);
 let HV=-1,P=0;const tinfo=$('#tinfo');
 const showTool=i=>{
  HV=i;sec.classList.toggle('hv',i>=0);ics.forEach((e,j)=>e.classList.toggle('on',j===i));
  if(i<0)return;const t=TL[i];
  $('#tii').innerHTML=t.svg;tinfo.querySelector('small').textContent=t.c;tinfo.querySelector('h3').textContent=t.n;tinfo.querySelector('p').textContent=t.d;tinfo.querySelector('em').textContent=t.y;
 };
 ics.forEach((e,i)=>{
  e.addEventListener('mouseenter',()=>{if(P>.12&&P<.32)showTool(i)});
  e.addEventListener('mouseleave',()=>showTool(-1));
  e.addEventListener('click',()=>{if(P>.12&&P<.32)showTool(HV===i?-1:i)});
 });
 const ct1=$('#ct1');words(ct1);const xh=$('#xh');

 const xsvg=$('#xcs'),xbbs=$('#xbbs'),xnd=$('#xnd'),xcw=$('#xcw'),xar=$('#xar'),xcnt=$('#xcnt');
 const XL=['Focus / Role','Institution · Location','Timeline','Overview','Key Deliverable'];
 xbbs.innerHTML=XL.map(l=>`<div class="xbb"><span class="tx"><small>${l}</small><span class="v"></span></span></div>`).join('');
 const XB=$$('.xbb',xbbs);
 xcw.innerHTML=MILESTONES.map(r=>`<div class="xlt"><span class="ty">${r.type}</span><div class="lgm">${r.logo}</div><span class="nm">${r.co}</span></div>`).join('');
 const XC=$$('.xlt',xcw);
 let XA=-1,xlock=0,XG={};
 const xlay=()=>{
  const W=st.clientWidth,H=st.clientHeight;XG={W,H};
  const nx=W*.5,ny=H*.6;xnd.style.left=nx+'px';xnd.style.top=ny+'px';
  const cwW=Math.min(240,W*.17);xcw.style.width=cwW+'px';xcw.style.height=cwW+'px';
  const cx=W*.66,cy=ny-cwW/2;xcw.style.left=cx+'px';xcw.style.top=cy+'px';
  xar.style.left=(W*.5-22)+'px';xar.style.top=(H*.89-22)+'px';
  xcnt.style.left=cx+'px';xcnt.style.top=(cy-30)+'px';
  Object.assign(XG,{nx,ny,cx,cy,ch:cwW,cwW});
  const mw=Math.max(...XB.map(b=>b.offsetWidth||220)),hs=XB.map(b=>b.offsetHeight||44),gp=13;
  const tot=hs.reduce((x,y)=>x+y,0)+gp*(hs.length-1);let y=ny-tot/2;
  XB.forEach((b,i)=>{b.style.left=(W*.33-mw)+'px';b.style.top=(y+hs[i]/2)+'px';y+=hs[i]+gp});
 };
 const xplace=()=>XC.forEach((c,k)=>{const d=k-XA;c.style.transform=`translateY(${d*40}px) scale(${d?.9:1})`;c.style.opacity=d?0:1;c.style.zIndex=10-Math.abs(d)});
 const xfill=(i,anim)=>{
  const r=MILESTONES[i],v=[r.role,`${r.co} · ${r.loc}`,`${r.yr} · ${r.dur}`,r.ab,r.pj];
  XB.forEach((b,k)=>{const put=()=>{b.querySelector('.v').innerHTML=v[k];b.classList.remove('sw');xlay()};if(anim){b.classList.add('sw');setTimeout(put,180+k*35)}else put()});
 };
 const setJ=i=>{if(i===XA)return;const first=XA<0;XA=i;xfill(i,!first);xnd.classList.remove('pulse');void xnd.offsetWidth;xnd.classList.add('pulse');xcnt.textContent=`${String(i+1).padStart(2,'0')} / ${String(MILESTONES.length).padStart(2,'0')} · ${MILESTONES[i].co}`;xplace()};
 const xcurves=()=>{
  if(!XG.W)return;const {W,H,nx,ny,cx,cy,ch}=XG;xsvg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const sr=st.getBoundingClientRect(),nr=75;let s='';
  XB.forEach(b=>{const r=b.getBoundingClientRect();const x=r.right-sr.left,y=r.top-sr.top+r.height/2;const ex=nx-nr,x1=x+22,m=(x1+ex)/2;s+=`<path class="on" d="M${x} ${y} H ${x1} C ${m} ${y}, ${m} ${ny}, ${ex} ${ny}"/><circle class="st" cx="${x}" cy="${y}" r="2.5"/>`});
  s+=`<path class="out" d="M${nx+nr} ${ny} C ${nx+140} ${ny}, ${cx-80} ${cy+ch/2}, ${cx} ${cy+ch/2}"/><circle cx="${cx}" cy="${cy+ch/2}" r="3"/>`;
  xsvg.innerHTML=s;
 };
 xar.addEventListener('click',()=>{xlock=Date.now();setJ((XA+1)%MILESTONES.length)});
 addEventListener('resize',()=>{if(!isMob()){xlay();xplace()}});
 if(document.fonts)document.fonts.ready.then(()=>{xlay();setJ(0);xplace()});else{xlay();setJ(0);xplace()}

 S.idea=()=>{
  if(isMob())return;
  const r0=sec.getBoundingClientRect();if(r0.bottom<0||r0.top>innerHeight)return;
  const r=prog(sec),p=r<.55?.40+r/.55*(.995-.40):.07+(r-.55)/.45*.22;
  const skh=$('#skh');if(skh)skh.style.opacity=r>=.55?1:0;P=p;
  const W=st.clientWidth,H=st.clientHeight;
  if(HV>=0&&(p<=.12||p>=.32))showTool(-1);
  setW(ct1,seg(p,0,.04));const nf=seg(p,.03,.15)*N;
  pd.forEach((e,i)=>{const k=cl(nf-i);e.style.opacity=k;e.setAttribute('r',3.1*(.5+.5*k))});
  ps.forEach((e,i)=>e.style.opacity=cl(nf-i-.3));sd.forEach((e,i)=>e.style.opacity=cl(nf-i-.5));
  const nd=seg(p,.15,.21);nl.forEach((e,i)=>e.style.opacity=cl(nd*1.4-i*.02));tk.forEach((e,i)=>e.style.opacity=cl(nd*96*1.2-i));
  const RR=seg(p,.13,.32)*30;$('#dring').setAttribute('transform',`rotate(${RR})`);
  const c=ease(seg(p,.3,.37)),dial=$('#dial'),dw=dial.clientWidth,ppu=dw/220,cy0=H*.52;
  dial.style.transform=`translate(-50%,-50%) scale(${lerp(1,140/Math.max(1,dw)*.9,c)})`;dial.style.opacity=1-seg(p,.35,.38);
  $('#ctr').style.opacity=1-seg(p,.3,.33);
  const no=seg(p,.35,.39)*(1-seg(p,.42,.46)),node=$('#node');
  node.style.top=lerp(cy0,H*.6,ease(seg(p,.38,.44)))+'px';node.style.opacity=no;node.style.transform=`translate(-50%,-50%) scale(${.6+.4*eo(seg(p,.35,.4))})`;
  const hq=eo(seg(p,.36,.41));xh.style.opacity=hq;xh.style.transform=`translateX(-50%) translateY(${(1-hq)*24}px)`;
  const fo=1-seg(p,.29,.33);
  ics.forEach((e,i)=>{
   const k=cl((nf-i-.4)*1.5),[sg,sl]=SLOT[i];
   const R0=106*ppu+30,AW=Math.max(60,W/2-R0-70);
   const x=W/2+sg*(R0+sl[0]*AW),y=cy0+sl[1]*Math.min(H*.36,dw*.5),sz=sl[2];
   e.style.transform=`translate(-50%,-50%) translate(${x}px,${y+(1-eo(k))*18}px)`;
   e.style.opacity=k*fo;e.style.pointerEvents=k*fo>.5?'auto':'none';
   e.firstElementChild.style.width=e.firstElementChild.style.height=sz+'px';
  });
  const xq=eo(seg(p,.43,.47)),xp=$('#xp');xp.style.opacity=xq;xp.style.pointerEvents=xq>.5?'auto':'none';
  if(Date.now()-xlock>2500)setJ(Math.min(MILESTONES.length-1,Math.floor(seg(p,.45,.98)*MILESTONES.length)));
  if(xq>0)xcurves();$('#xbar').style.width=(seg(p,.45,.98)*100)+'%';
  const fOut=r<.55?1-ease(seg(r,.49,.55)):0,fIn=r>=.55?ease(seg(r,.55,.59)):1;
  xp.style.opacity=(+xp.style.opacity)*fOut;xp.style.transform=`translateY(${-(1-fOut)*60}px)`;
  xh.style.opacity=(+xh.style.opacity)*fOut;xh.style.translate=`0 ${-(1-fOut)*40}px`;
  if(r>=.55){
   ['#dial','#ctr','#skh'].forEach(q=>{const e=$(q);if(e)e.style.opacity=(e.style.opacity===''?1:+e.style.opacity)*fIn});
   box.style.opacity=fIn;box.style.transform=`scale(${.92+.08*fIn})`;dial.style.filter=`blur(${(1-fIn)*8}px)`;
  }else{dial.style.filter='';box.style.transform='';box.style.opacity=''}
 };
})();
