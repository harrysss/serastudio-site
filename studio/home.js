(function(){var s=document.querySelector('.stage');if(!s||!matchMedia('(pointer:fine)').matches||
matchMedia('(prefers-reduced-motion: reduce)').matches)return;var x=0,y=0,q=0;
function c(v){return Math.max(-1,Math.min(1,v))}
function f(){q=0;s.style.setProperty('--x',x.toFixed(3));s.style.setProperty('--y',y.toFixed(3))}
document.addEventListener('pointermove',function(e){var r=s.getBoundingClientRect();
x=c((e.clientX-r.left-r.width/2)/(r.width/2));y=c((e.clientY-r.top-r.height/2)/(r.height/2));if(!q)q=requestAnimationFrame(f)});
document.addEventListener('pointerleave',function(){x=y=0;if(!q)q=requestAnimationFrame(f)})})();
