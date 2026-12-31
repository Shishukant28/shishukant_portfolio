const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),seg=(p,a,b)=>cl((p-a)/(b-a)),lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,eo=t=>1-Math.pow(1-t,3);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMob=()=>innerWidth<900;
const S={};
function prog(sec){const r=sec.getBoundingClientRect();return cl(-r.top/Math.max(1,r.height-innerHeight))}
const ARW='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';

function words(el){el.innerHTML=el.innerHTML.split(/(<span[^>]*>|<\/span>|<br>)/).map(t=>/^</.test(t)?t:t.replace(/(\S+)/g,'<span class="w">$1</span>')).join('')}
function setW(el,q){const ws=$$('.w',el),n=ws.length;ws.forEach((w,i)=>{const k=cl(q*(n+3)-i,0,1);w.style.opacity=k;w.style.filter=k<1?`blur(${(1-k)*8}px)`:'none';w.style.transform=`translateY(${(1-k)*12}px)`})}

/* Toast + Clipboard helper */
let toastTimer=null;
function showToast(msg){
 const t=$('#toast');t.textContent=msg;t.classList.add('on');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('on'),2400);
}
function copyText(text,label){
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(text).then(()=>showToast(label||'Copied: '+text)).catch(()=>fallbackCopy(text,label));
 }else fallbackCopy(text,label);
}
function fallbackCopy(text,label){
 const ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;left:-9999px;top:0';
 document.body.appendChild(ta);ta.select();
 try{document.execCommand('copy');showToast(label||'Copied: '+text)}catch(e){showToast(text)}
 ta.remove();
}
