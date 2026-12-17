(()=>{'use strict';
 const header=document.getElementById('cd-header'), curtain=document.getElementById('cd-member-curtain');
 const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 let last=Math.max(0,scrollY), direction=0, distance=0, leaving=false, navigatingUntil=0;
 const show=()=>header.classList.remove('cd-header-hidden');
 function onScroll(){const y=Math.max(0,scrollY),delta=y-last;last=y;if(y<30||performance.now()<navigatingUntil){show();distance=0;return}if(!delta)return;const next=Math.sign(delta);if(next!==direction){direction=next;distance=0}distance+=Math.abs(delta);if(distance>=12){header.classList.toggle('cd-header-hidden',direction>0);distance=0}}
 addEventListener('scroll',onScroll,{passive:true});
 header.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();navigatingUntil=performance.now()+1000;show();const target=document.querySelector(a.hash);if(a.id==='cd-home'){scrollTo({top:0,behavior:reduced()?'instant':'smooth'})}else if(target){target.scrollIntoView({behavior:reduced()?'instant':'smooth',block:'start'})}}));
 function reveal(){leaving=false;curtain.classList.remove('cd-depart');requestAnimationFrame(()=>requestAnimationFrame(()=>curtain.classList.add('cd-clear')));show();last=Math.max(0,scrollY);distance=0}
 reveal();addEventListener('pageshow',e=>{if(e.persisted)reveal()});
 document.querySelectorAll('[data-cd-exit]').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();if(leaving)return;leaving=true;curtain.classList.remove('cd-clear');curtain.classList.add('cd-depart');setTimeout(()=>location.assign(a.href),reduced()?0:1250)}));
})();
