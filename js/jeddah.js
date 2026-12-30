/* Jeddah only: the dive on nature.html, the month tanks on the home page, the ships on food.html */
(function(){
'use strict';
var d=document,$=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
/* انزل تحت */
var dv=$('#dive');
if(dv){dv.classList.add('js-dive');
 var L=$$('.dv-l li',dv),r=$('input',dv),g=$('.dv-g i',dv),bs=$$('[data-dv]',dv),n=0,C=[[40,178,206],[19,120,196],[18,63,170],[10,36,114],[5,16,58],[2,6,24]];
 var col=function(m){var t=m<=0?0:Math.min(1,Math.log(1+m/12)/Math.log(1+2300/12))*(C.length-1),i=Math.min(C.length-2,Math.floor(t)),f=t-i;return'rgb('+C[i].map(function(v,k){return Math.round(v+(C[i+1][k]-v)*f)}).join(',')+')'};
 var go=function(k){n=Math.max(0,Math.min(L.length-1,k));L.forEach(function(x,i){x.classList.toggle('on',i===n)});var x=L[n];r.value=n;r.setAttribute('aria-valuetext',$('.dv-m',x).textContent.replace('متر',' متر')+'، '+$('h3',x).textContent);
  g.parentNode.style.setProperty('--p',4+n/(L.length-1||1)*92);dv.dataset.v=x.dataset.v;dv.style.backgroundColor=col(+x.dataset.m);bs.forEach(function(b){b.disabled=b.dataset.dv==='1'?n===L.length-1:n===0})};
 r.addEventListener('input',function(){go(+r.value)});bs.forEach(function(b){b.addEventListener('click',function(){go(n+(+b.dataset.dv))})});go(0)}
/* وش حرارة البحر؟ */
var w=$('#when');
if(w){var M=JSON.parse(w.dataset.months),tb=$$('[data-m]',w),set=function(k){var m=M[k];$('#tk-m').textContent=m[0];$('#tk-a').textContent='النهار '+m[1]+'° والليل '+m[4]+'°';$('#tk-s').textContent='البحر '+m[2]+'°';$('#tk-p').textContent=m[3];tb.forEach(function(b,i){b.setAttribute('aria-pressed',String(i===k))})};
 tb.forEach(function(b,i){b.addEventListener('click',function(){set(i)})});set(new Date(Date.now()+108e5).getUTCMonth())}
/* من وين جت السفرة؟ */
var s=$('#ships');
if(s){var S=JSON.parse(s.dataset.ships),cb=$$('.sb [data-s]',s),gs=$$('.sm [data-s]',s),t=$('.sm-t',s);
 cb.forEach(function(b){b.addEventListener('click',function(){var k=+b.dataset.s;cb.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});gs.forEach(function(x){x.classList.toggle('on',+x.dataset.s===k)});gs[k].parentNode.appendChild(gs[k]);$('b',t).textContent=S[k][0]+': '+S[k][1];$('span',t).textContent=S[k][2]})})}
})();
