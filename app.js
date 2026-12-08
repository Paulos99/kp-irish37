document.documentElement.classList.add('js');
(function(){
  // reveal images once
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});

  // before/after slider
  var cmp=document.querySelector('.compare');
  if(cmp){var r=cmp.querySelector('.c-range');var setp=function(v){v=Math.max(0,Math.min(100,v));r.value=v;cmp.style.setProperty('--pos',v+'%')};
  r.addEventListener('input',function(){setp(parseFloat(r.value))});
  var drag=false,pid=null;
  var at=function(e){var b=cmp.getBoundingClientRect();setp((e.clientX-b.left)/b.width*100)};
  cmp.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button!==0)return;drag=true;pid=e.pointerId;try{cmp.setPointerCapture(pid)}catch(x){}e.preventDefault();at(e)});
  cmp.addEventListener('pointermove',function(e){if(drag){e.preventDefault();at(e)}});
  var end=function(){drag=false};
  cmp.addEventListener('pointerup',end);cmp.addEventListener('pointercancel',end);}

  // mobile toggle
  var seg=document.querySelector('.seg'),ph=document.querySelector('.ba-mob .phone');
  if(seg){seg.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;seg.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-selected',x===b)});ph.dataset.show=b.dataset.v})}

  // admin scrollytelling (desktop)
  var stage=document.getElementById('stage-img');
  var scenes=document.querySelectorAll('.scene');
  var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&window.innerWidth>760){scenes.forEach(function(s){s.classList.toggle('is-on',s===e.target)});var src=e.target.dataset.img;if(stage.getAttribute('src')!==src){stage.style.opacity=0;setTimeout(function(){stage.src=src;stage.style.opacity=1},180)}}})},{rootMargin:'-45% 0px -45% 0px'});
  scenes.forEach(function(s){so.observe(s)});

  // floating Telegram: hide on hero and final
  var fl=document.querySelector('.tg-float'),vis={};
  var fo=new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target.className.split(' ')[0]]=e.isIntersecting});fl.classList.toggle('hide',!!(vis.hero||vis.final))},{threshold:.25});
  ['.hero','.final'].forEach(function(s){var el=document.querySelector(s);if(el)fo.observe(el)});
})();
