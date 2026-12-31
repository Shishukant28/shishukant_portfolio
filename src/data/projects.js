/* ---------------- PROJECTS DATA & MOCKUPS ---------------- */
const PROJECTS=[
 {
  color:'#5B3DF5',name:'ResolveIQ AI',cat:'Full-Stack · AI/ML',stack:'FastAPI + React',yr:'Jul–Dec 2026',status:'GitHub',
  short:'Role-based enterprise IT service desk with NLP ticket triage, P1–P4 priority engine, and offline RAG runbook assistant.',
  metric:'29 pages',metricL:'22+ FastAPI endpoints',
  repo:'https://github.com/Shishukant28/ResolveIQ',
  bullets:[
   'Engineered a full-stack IT service desk platform with 29 React/TypeScript pages, 22+ FastAPI REST endpoints, and a 20-table normalized SQLite schema automating the ticket lifecycle and SLA tracking.',
   'Built an NLP triage pipeline classifying IT complaints into 8 categories and 32 subcategories using a 5,000-feature TF-IDF Linear SVM trained on 480 samples, benchmarked against Logistic Regression and Naive Bayes.',
   'Designed a hybrid ML + rule-based P1–P4 priority engine, cosine-similarity duplicate-ticket detector, and local RAG assistant over 15 indexed runbooks with a feedback-driven multi-armed bandit.',
   'Secured authentication with JWT (HS256) and PBKDF2-HMAC-SHA256, validated by 21 automated tests.'
  ],
  tags:['Python','FastAPI','React','TypeScript','Scikit-learn','TF-IDF','SQLite','JWT','RAG'],
  mockup:`<div style="position:absolute;inset:0;background:radial-gradient(120% 90% at 20% 0%,#35228F,#120E29 65%,#090814);padding:18px;display:flex;flex-direction:column;justify-content:flex-end;font-family:IT,sans-serif">
   <div style="background:#141521;border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:14px;color:#fff;box-shadow:0 24px 48px rgba(0,0,0,.55)">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><span style="font:600 10px JM,monospace;color:#A89BFF">RESOLVEIQ · ITSM TRIAGE</span><span style="font:500 9px JM,monospace;background:rgba(34,197,94,.16);color:#4ADE80;padding:3px 8px;border-radius:999px">21 TESTS PASS</span></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px">
     <div style="background:rgba(255,255,255,.05);border-radius:9px;padding:8px"><small style="display:block;font-size:9px;color:#9CA3AF">Schema</small><b style="font-size:15px">20 tables</b></div>
     <div style="background:rgba(255,255,255,.05);border-radius:9px;padding:8px"><small style="display:block;font-size:9px;color:#9CA3AF">TF-IDF SVM</small><b style="font-size:15px">8 / 32 cls</b></div>
     <div style="background:rgba(255,255,255,.05);border-radius:9px;padding:8px"><small style="display:block;font-size:9px;color:#9CA3AF">Local RAG</small><b style="font-size:15px">15 runbooks</b></div>
    </div>
    <div style="background:rgba(91,61,245,.16);border:1px solid rgba(168,155,255,.28);border-radius:9px;padding:9px 10px;display:flex;justify-content:space-between;align-items:center;font-size:11px"><span><b>INC-4082</b> · VPN auth timeout</span><span style="background:#EF4444;color:#fff;font:600 9px JM,monospace;padding:2px 7px;border-radius:5px">P1 · SLA</span></div>
   </div>
  </div>`
 },
 {
  color:'#0B7D56',name:'DrishtiNav',cat:'Autonomy · Robotics',stack:'ROS 2 + Gazebo',yr:'2026',status:'Prototype',
  short:'Vision-based autonomous navigation stack for virtual UGV with multi-sensor fusion, GPS-denied SLAM, and Safety Supervisor.',
  metric:'5-state',metricL:'Safety Supervisor',
  repo:'',
  bullets:[
   'Engineered a software-only UGV autonomy prototype in ROS 2 and Gazebo integrating simulated LiDAR, depth-camera evidence, odometry, road-centering, and fail-safe perception monitoring.',
   'Implemented a 5-state situation model with risk assessment, dynamic priority assignment, action selection, and a Safety Supervisor that overrides normal navigation before motion commands reach the virtual UGV.',
   'Integrated multi-sensor evidence fusion, GPS-denied SLAM simulation, corridor-aware obstacle avoidance, structured decision telemetry, and Nav2 local-controller tuning for explainable autonomy.'
  ],
  tags:['Python','ROS 2','Gazebo','Nav2','OpenCV','SLAM','LiDAR Fusion','Safety Supervisor'],
  mockup:`<div style="position:absolute;inset:0;background:radial-gradient(120% 90% at 70% 10%,#0B5E42,#071A15 65%,#050C0B);padding:18px;display:flex;flex-direction:column;justify-content:flex-end">
   <div style="background:#0B1412;border:1px solid rgba(74,222,128,.2);border-radius:14px;padding:14px;color:#fff">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><span style="font:600 10px JM,monospace;color:#4ADE80">DRISHTINAV · ROS 2 / NAV2 HUD</span><span style="font:500 9px JM,monospace;color:#9CA3AF">GPS-DENIED SLAM</span></div>
    <svg viewBox="0 0 280 92" style="width:100%;height:86px;display:block;margin-bottom:8px">
     <path d="M20 82 Q90 66 138 46 T258 14" fill="none" stroke="#22C55E" stroke-width="2.2" stroke-dasharray="5 4"/>
     <circle cx="138" cy="46" r="24" fill="rgba(34,197,94,.12)" stroke="#4ADE80" stroke-width="1"/>
     <circle cx="138" cy="46" r="5" fill="#4ADE80"/>
     <rect x="184" y="26" width="22" height="14" rx="3" fill="rgba(239,68,68,.28)" stroke="#F87171" stroke-width="1.2"/>
     <text x="16" y="18" fill="#86EFAC" font-size="8.5" font-family="JM,monospace">STATE: CORRIDOR_AVOID</text>
     <text x="16" y="31" fill="#9CA3AF" font-size="8" font-family="JM,monospace">SUPERVISOR: OVERRIDE_READY</text>
    </svg>
    <div style="display:flex;gap:6px;font:500 9px JM,monospace;color:#A7F3D0"><span style="background:rgba(34,197,94,.15);padding:3px 7px;border-radius:6px">LiDAR</span><span style="background:rgba(34,197,94,.15);padding:3px 7px;border-radius:6px">Depth Cam</span><span style="background:rgba(34,197,94,.15);padding:3px 7px;border-radius:6px">Odometry</span></div>
   </div>
  </div>`
 },
 {
  color:'#E8612F',name:'AWS Auto-Healing Web App',cat:'Cloud Infra',stack:'AWS · 7 Services',yr:'2025',status:'Verified',
  short:'Production-style multi-tier AWS web architecture with fault-injection recovery, Route 53 failover, and Auto Scaling.',
  metric:'99.5%',metricL:'Fault-injection uptime',
  repo:'',
  bullets:[
   'Architected a multi-tier AWS application across 7 core services: VPC with public/private subnets, NAT Gateway, Application Load Balancer (ALB), Auto Scaling Groups, RDS, Route 53, and CloudWatch.',
   'Configured CloudWatch alarms, health checks, recovery actions, and lifecycle hooks enabling automatic healing of unhealthy EC2 instances.',
   'Implemented Route 53 failover routing and DNS-based load distribution for zero-downtime traffic redirection, achieving 99.5% availability in fault-injection test simulations.',
   'Enabled metrics dashboards, structured logging, and cost optimization via instance right-sizing and storage tier selection.'
  ],
  tags:['AWS VPC','ALB','Auto Scaling','RDS','Route 53','CloudWatch','NAT','Fault Injection'],
  mockup:`<div style="position:absolute;inset:0;background:radial-gradient(120% 90% at 30% 0%,#9A3412,#271009 65%,#120806);padding:18px;display:flex;flex-direction:column;justify-content:flex-end">
   <div style="background:#17100E;border:1px solid rgba(251,146,60,.24);border-radius:14px;padding:14px;color:#fff">
    <div style="display:flex;justify-content:space-between;margin-bottom:10px"><span style="font:600 10px JM,monospace;color:#FDBA74">AWS MULTI-TIER VPC TOPOLOGY</span><span style="font:500 9px JM,monospace;color:#4ADE80">HEALTHY · 99.5%</span></div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px;text-align:center;font-size:10px;margin-bottom:10px">
     <div style="background:rgba(255,255,255,.06);border-radius:8px;padding:8px 4px"><b style="display:block;color:#FDBA74">Route 53</b><small style="color:#9CA3AF;font-size:8.5px">DNS Failover</small></div>
     <div style="background:rgba(255,255,255,.06);border-radius:8px;padding:8px 4px"><b style="display:block;color:#FDBA74">ALB + ASG</b><small style="color:#9CA3AF;font-size:8.5px">Auto-Healing</small></div>
     <div style="background:rgba(255,255,255,.06);border-radius:8px;padding:8px 4px"><b style="display:block;color:#FDBA74">Private RDS</b><small style="color:#9CA3AF;font-size:8.5px">NAT + Subnet</small></div>
    </div>
    <div style="font:500 9.5px JM,monospace;color:#D1D5DB;background:rgba(0,0,0,.35);padding:7px 9px;border-radius:8px">CloudWatch Alarm → Lifecycle Hook → Instance Replaced</div>
   </div>
  </div>`
 },
 {
  color:'#2F55FF',name:'AWS ML Deployment Pipeline',cat:'MLOps · Cloud',stack:'EC2 + S3 + IAM',yr:'2025',status:'Infra',
  short:'End-to-end automated ML deployment pipeline on AWS with secure S3/IAM data flow and asynchronous inference workflows.',
  metric:'−40%',metricL:'Latency & scale lift',
  repo:'',
  bullets:[
   'Built an end-to-end ML deployment pipeline using EC2, S3, IAM, ALB, CloudWatch, and custom Python automation scripts.',
   'Designed secure data flow with least-privilege S3 bucket policies, IAM instance roles, encryption at rest/transit, API-based model execution, and versioned artifact storage.',
   'Optimized EC2 instance families, S3 storage lifecycle policies, and CloudWatch logging dashboards for latency, throughput, and error rates.',
   'Reduced model execution latency and improved scalability by 40% through infrastructure tuning and asynchronous workflows.'
  ],
  tags:['AWS EC2','S3','IAM','ALB','CloudWatch','Python Automation','Async Inference','MLOps'],
  mockup:`<div style="position:absolute;inset:0;background:radial-gradient(120% 90% at 80% 0%,#1E3A8A,#0C1538 65%,#060A1B);padding:18px;display:flex;flex-direction:column;justify-content:flex-end">
   <div style="background:#0E152B;border:1px solid rgba(96,165,250,.24);border-radius:14px;padding:14px;color:#fff">
    <div style="display:flex;justify-content:space-between;margin-bottom:8px"><span style="font:600 10px JM,monospace;color:#93C5FD">MLOPS · CLOUDWATCH TELEMETRY</span><span style="font:500 9px JM,monospace;color:#4ADE80">−40% LATENCY</span></div>
    <svg viewBox="0 0 260 66" style="width:100%;height:62px;display:block;margin-bottom:8px">
     <path d="M0 16 C45 18 70 22 110 38 S190 52 260 54" fill="none" stroke="#60A5FA" stroke-width="2.4"/>
     <path d="M0 16 C45 18 70 22 110 38 S190 52 260 54 L260 66 L0 66Z" fill="rgba(96,165,250,.15)"/>
     <line x1="0" y1="54" x2="260" y2="54" stroke="rgba(255,255,255,.15)" stroke-dasharray="3 3"/>
    </svg>
    <div style="display:flex;justify-content:space-between;font:500 9.5px JM,monospace;color:#BFDBFE"><span>S3 Encrypted Artifacts</span><span>IAM Role Auth</span><span>Async Queue</span></div>
   </div>
  </div>`
 },
 {
  color:'#7C3AED',name:'PulseScope',cat:'Data Analytics',stack:'Python + Streamlit',yr:'Oct 2026',status:'GitHub',
  short:'Digital Payments Market Intelligence platform analyzing PhonePe Pulse datasets for regional growth and transaction insights.',
  metric:'2nd Place',metricL:'Samatrix Hackathon ’26',
  repo:'https://github.com/Shishukant28/pulsescope',
  bullets:[
   'Built a Digital Payments Market Intelligence platform using Python, SQL, and Streamlit to analyze real-world PhonePe Pulse transaction data.',
   'Implemented full data acquisition, cleaning, exploratory data analysis (EDA), and statistical analysis uncovering regional growth patterns and actionable business insights.',
   'Secured Runner-Up (2nd Place) / Winner recognition at the Samatrix Future Coders Hackathon 2026 with a live interactive Streamlit deployment.'
  ],
  tags:['Python','SQL','Streamlit','EDA','Pandas','Data Visualization','PhonePe Pulse'],
  mockup:`<div style="position:absolute;inset:0;background:radial-gradient(120% 90% at 25% 10%,#5B21B6,#1E103C 65%,#0D071B);padding:18px;display:flex;flex-direction:column;justify-content:flex-end">
   <div style="background:#160F29;border:1px solid rgba(196,181,253,.22);border-radius:14px;padding:14px;color:#fff">
    <div style="display:flex;justify-content:space-between;margin-bottom:10px"><span style="font:600 10px JM,monospace;color:#C4B5FD">PULSESCOPE · PAYMENT INTEL</span><span style="font:500 9px JM,monospace;color:#FDE047">STREAMLIT LIVE</span></div>
    <div style="display:flex;align-items:flex-end;gap:8px;height:66px;padding:4px 0 8px">
     <i style="flex:1;height:38%;background:rgba(167,139,250,.35);border-radius:5px"></i>
     <i style="flex:1;height:52%;background:rgba(167,139,250,.5);border-radius:5px"></i>
     <i style="flex:1;height:68%;background:rgba(167,139,250,.65);border-radius:5px"></i>
     <i style="flex:1;height:82%;background:#8B5CF6;border-radius:5px"></i>
     <i style="flex:1;height:100%;background:#C4B5FD;border-radius:5px"></i>
    </div>
    <div style="font:500 9.5px JM,monospace;color:#DDD6FE">PhonePe Pulse · Regional UPI Growth &amp; SQL Aggregations</div>
   </div>
  </div>`
 },
 {
  color:'#C9406C',name:'Twiggy Genie & Vision CV',cat:'AI App · Computer Vision',stack:'JS + OpenCV',yr:'2024–26',status:'GitHub',
  short:'Latest Dec 2026 AI food-discovery app (Twiggy Genie) alongside 3★ Hand Gesture Volume Control running at 30+ FPS.',
  metric:'30+ FPS',metricL:'Latest GitHub Dec ’26',
  repo:'https://github.com/Shishukant28/twiggy-genie',
  bullets:[
   'Twiggy Genie (Dec 2026, JavaScript): AI-powered application built to simplify food discovery and ordering through an intuitive modern web interface.',
   'Hand Gesture Volume Control (3★ on GitHub): Real-time touch-free system volume controller mapping MediaPipe hand landmarks via OpenCV, Flask, NumPy, and PyCaw at 30+ FPS with browser video streaming.',
   'Companion open-source repos on GitHub include Linear_Regression (Linear, Polynomial & SVR benchmarked for AWS SageMaker) and personal portfolio builds.'
  ],
  tags:['JavaScript','Python','OpenCV','MediaPipe','Flask','PyCaw','Scikit-learn','AWS SageMaker'],
  mockup:`<div style="position:absolute;inset:0;background:radial-gradient(120% 90% at 70% 0%,#9D174D,#2B0A1B 65%,#14050D);padding:18px;display:flex;flex-direction:column;justify-content:flex-end">
   <div style="background:#1B0C15;border:1px solid rgba(244,114,182,.25);border-radius:14px;padding:14px;color:#fff">
    <div style="display:flex;justify-content:space-between;margin-bottom:10px"><span style="font:600 10px JM,monospace;color:#F9A8D4">GITHUB REPOS · LATEST PUSHES</span><span style="font:500 9px JM,monospace;color:#4ADE80">DEC 2026</span></div>
    <div style="display:flex;flex-direction:column;gap:7px;font-size:11px">
     <div style="display:flex;justify-content:space-between;background:rgba(255,255,255,.06);padding:8px 10px;border-radius:8px"><b>twiggy-genie</b><span style="color:#F9A8D4;font:500 9.5px JM,monospace">JavaScript · Dec 27</span></div>
     <div style="display:flex;justify-content:space-between;background:rgba(255,255,255,.06);padding:8px 10px;border-radius:8px"><b>Hand-Gesture-Volume-Control</b><span style="color:#FDE047;font:500 9.5px JM,monospace">★ 3 · 30+ FPS</span></div>
    </div>
   </div>
  </div>`
 }
];

/* Case Study Modal logic */
const openCase=i=>{
 const p=PROJECTS[i];if(!p)return;
 $('#cmMeta').textContent=`${p.cat} · ${p.stack} · ${p.yr}`;
 $('#cmTitle').textContent=p.name;
 $('#cmMetric').innerHTML=`<b>${p.metric}</b><span>${p.metricL}</span>`;
 $('#cmLead').textContent=p.short;
 $('#cmList').innerHTML=p.bullets.map(b=>`<li>${b}</li>`).join('');
 $('#cmTags').innerHTML=p.tags.map(t=>`<span>${t}</span>`).join('');
 const acts=$('#cmActions');
 acts.innerHTML=(p.repo?`<a class="btn k" href="${p.repo}" target="_blank" rel="noopener noreferrer">Open on GitHub ${ARW}</a>`:`<a class="btn k" href="https://github.com/Shishukant28?tab=repositories" target="_blank" rel="noopener noreferrer">View GitHub Profile ${ARW}</a>`)+
  `<button class="btn o" type="button" id="cmCopyBtn">Copy email for walkthrough</button>`;
 $('#cmCopyBtn').addEventListener('click',()=>copyText('shishukant.work@gmail.com','Email copied — reach out for a live walkthrough!'));
 $('#cmodalBg').classList.add('on');
};
const closeCase=()=>$('#cmodalBg').classList.remove('on');
$('#cmClose').addEventListener('click',closeCase);
$('#cmodalBg').addEventListener('click',e=>{if(e.target===$('#cmodalBg'))closeCase()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeCase()});
$$('footer [data-case]').forEach(b=>b.addEventListener('click',()=>openCase(+b.dataset.case)));
