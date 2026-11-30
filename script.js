(function(){
function fb(t){var a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();try{document.execCommand("copy")}catch(e){}a.remove()}
function copy(t,b){var s=b.querySelector("span")||b,o=s.textContent;
function ok(){s.textContent="Copied";b.classList.add("done");setTimeout(function(){s.textContent=o;b.classList.remove("done")},1400)}
if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(ok,function(){fb(t);ok()})}else{fb(t);ok()}}
document.addEventListener("click",function(e){var b=e.target.closest("[data-code]");if(b&&!b.disabled)copy(b.dataset.code,b)});
var q=document.getElementById("q");
if(q){var c=document.getElementById("fcty"),m=document.getElementById("fmin"),rows=document.querySelectorAll("#tb tr"),none=document.getElementById("none");
function f(){var t=q.value.trim().toLowerCase(),n=0;rows.forEach(function(r){var ok=(!t||r.dataset.n.indexOf(t)>-1)&&(!c||!c.value||r.dataset.c===c.value)&&(!m||+r.dataset.d>=+m.value);r.hidden=!ok;if(ok)n++});none.hidden=n>0}
q.oninput=f;if(c)c.onchange=f;if(m)m.onchange=f;
var go=document.getElementById("go");if(go)go.onclick=function(){document.getElementById("all").scrollIntoView()}}
var P=window.PC,hc=document.getElementById("hc");
if(P&&P.length&&hc){var fc=document.getElementById("fcard"),dots=document.getElementById("dots"),i=0,paused=false,tm;
function show(k){i=k;var d=P[k];
fc.innerHTML='<div class="slide"><div class="top coupon-hero-top"><div class="coupon-store"><span class="coupon-store-mark">'+d.name.split(" ").map(function(x){return x[0]}).join("").slice(0,2)+'</span><span class="nm">'+d.name+'</span></div><span class="bdg">EXCLUSIVE COUPON</span></div><div class="bot coupon-hero-bot"><p class="pc">'+(d.discount?d.discount+'%':'CODE')+'<small>'+(d.discount?'OFF':'')+'</small></p><p class="ship">A special discount for PepCoupons readers</p><div class="coupon-code-row"><button class="cbtn" type="button" data-code="'+d.code+'"><code>'+d.code+'</code><span>Copy code</span></button></div><a class="gl coupon-deal-link" href="https://disguisedalpha.com/?coupon=PEPCOUPONS" target="_blank" rel="sponsored noopener">Get deal <span aria-hidden="true">↗</span></a></div></div>';
[].forEach.call(dots.children,function(b,j){b.setAttribute("aria-current",j===k?"true":"false")})}
function auto(){clearInterval(tm);if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;tm=setInterval(function(){if(!paused)show((i+1)%P.length)},4500)}
P.forEach(function(d,k){var b=document.createElement("button");b.type="button";b.setAttribute("aria-label","Show "+d.name);b.onclick=function(){show(k);auto()};dots.appendChild(b)});
hc.onmouseenter=function(){paused=true};hc.onmouseleave=function(){paused=false};
hc.addEventListener("focusin",function(){paused=true});hc.addEventListener("focusout",function(){paused=false});
hc.addEventListener("click",function(e){if(e.target.closest("[data-code]")){paused=true;setTimeout(function(){paused=false},2500)}});
show(0);auto()}
})();
