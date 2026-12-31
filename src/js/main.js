/* ---------------- MAIN RAF LOOP + CURSOR + SCROLL BAR ---------------- */
function loop(t){for(const k in S){try{S[k](t)}catch(e){}}requestAnimationFrame(loop)}
requestAnimationFrame(loop);

(()=>{
 const sb=$('#sbar'),cu=$('#cur'),cd=$('#curd');
 let mx=-99,my=-99,cx=-99,cy=-99;
 addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cu.classList.add('on');cd.classList.add('on');cd.style.transform=`translate(${mx}px,${my}px)`},{passive:true});
 document.addEventListener('mouseleave',()=>{cu.classList.remove('on');cd.classList.remove('on')});
 addEventListener('mouseover',e=>{cu.classList.toggle('big',!!e.target.closest('a,button,.pi,.ico,.cd'))});
 $$('#cbt .btn, .cta, .brand').forEach(b=>{
  b.classList.add('mg');
  b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.25}px)`});
  b.addEventListener('mouseleave',()=>b.style.transform='');
 });
 const tick=()=>{
  cx+=(mx-cx)*.18;cy+=(my-cy)*.18;cu.style.transform=`translate(${cx}px,${cy}px)`;
  const gr=$('.grain'),wk=$('#idea');
  if(gr)gr.style.opacity=scrollY<(wk?wk.offsetTop+wk.offsetHeight-innerHeight*.5:innerHeight*1.1)?0:'';
  const h=document.documentElement;
  sb.style.transform=`scaleX(${scrollY/Math.max(1,h.scrollHeight-innerHeight)})`;
  requestAnimationFrame(tick);
 };
 tick();
})();
