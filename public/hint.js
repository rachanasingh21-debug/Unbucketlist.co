/* First-visit guide for the map (client: people were missing that the map zooms). Three designs to compare, ?hint=a|b|c:
   a  a welcome card: "Let's unbucket your bucket list" with three tiny steps and a Start exploring button
   b  show, don't tell: a pinch gesture plays over the map (a mouse + Ctrl on laptops) and the + / − buttons glow
   c  a guided first flight: the map breathes in and out once and the next trip's pin says "Tap me to fly in"
   Each shows once the balloon has gone, goes away the moment the visitor touches the map, and (once chosen) shows once per browser. */
(function(){
  let H=null;try{H=new URLSearchParams(location.search).get('hint')}catch(e){}
  if(!['a','b','c'].includes(H))return;
  const wrap=document.getElementById('mapWrap'),btns=document.querySelector('.map-btns');if(!wrap)return;
  const touch=matchMedia('(pointer:coarse)').matches,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let el=null,raf=0,gone=false,timer=0;
  const PINCH=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V12m0-1.5v-6a1.5 1.5 0 0 1 3 0v6m0-1a1.5 1.5 0 0 1 3 0v1.5m0 0a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.3a6 6 0 0 1-4.8-2.4L4.6 16a1.5 1.5 0 0 1 2.3-1.9L8 15.3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const MOUSE=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="3" width="11" height="18" rx="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 7v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  const PIN=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="10" r="2.6" fill="currentColor"/></svg>`;
  const PLANE=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15.5v-2l-8-5V3.8a1.5 1.5 0 0 0-3 0v4.7l-8 5v2l8-2.5v5.2l-2 1.5V21l3.5-1 3.5 1v-1.3l-2-1.5V13z" fill="currentColor"/></svg>`;
  const zoomLine=touch?'Pinch or tap + to zoom':'Use + and − (or Ctrl + scroll) to zoom';

  function show(){
    if(gone||scrollY>120||document.querySelector('.drawer.open'))return;
    if(H==='a'){
      el=document.createElement('div');el.className='mhint mh-a';el.setAttribute('role','dialog');el.setAttribute('aria-label','How to explore the map');
      el.innerHTML=`<p class="mh-eye">Welcome aboard</p><h3>Your next trip is <em>on this map.</em></h3>
        <ol><li><i>${touch?PINCH:MOUSE}</i><span>${zoomLine}</span></li><li><i>${PIN}</i><span>Tap a pin to fly in</span></li><li><i>${PLANE}</i><span>Follow the journey, day by day</span></li></ol>
        <button type="button" class="mh-go">Start exploring</button>`;
      el.querySelector('.mh-go').addEventListener('click',()=>bye());
      wrap.appendChild(el);
    }else if(H==='b'){
      el=document.createElement('div');el.className='mhint mh-b';el.setAttribute('aria-hidden','true');
      el.innerHTML=touch?`<div class="mh-hand"><span class="f1"></span><span class="f2"></span></div><p>Pinch the map to explore</p>`
        :`<div class="mh-mouse">${MOUSE}<b>Ctrl</b></div><p>Zoom in with + or Ctrl + scroll</p>`;
      wrap.appendChild(el);btns&&btns.classList.add('mh-glow');
    }else{
      const ids=(typeof TRIPS!=='undefined'?TRIPS:[]).map(t=>t.id),hc=document.getElementById('heroCopy'),hb=hc?hc.getBoundingClientRect().bottom-wrap.getBoundingClientRect().top:0;
      const W=wrap.clientWidth,Hh=wrap.clientHeight;
      const id=ids.find(i=>{const p=window.mapScreenPos&&mapScreenPos(i);return p&&p.x>110&&p.x<W-110&&p.y>hb+70&&p.y<Hh-140});
      if(!id)return;
      el=document.createElement('div');el.className='mhint mh-c';el.setAttribute('aria-hidden','true');
      el.innerHTML=`<span class="mh-ring"></span><p><b>Psst…</b> tap me to fly in <i>${PLANE}</i></p>`;
      wrap.appendChild(el);btns&&btns.classList.add('mh-glow');
      const follow=()=>{const p=mapScreenPos(id);if(p&&el){el.style.transform=`translate(${p.x}px,${p.y}px)`}raf=requestAnimationFrame(follow)};follow();
      if(!reduce&&window.mapZoomBy){setTimeout(()=>!gone&&mapZoomBy(1.35),700);setTimeout(()=>!gone&&mapZoomBy(1/1.35),2300)}   // the map breathes once, so people see it moves
    }
    requestAnimationFrame(()=>el&&el.classList.add('in'));
    timer=setTimeout(bye,H==='a'?14000:9000);
  }
  function bye(){
    if(gone)return;gone=true;clearTimeout(timer);cancelAnimationFrame(raf);btns&&btns.classList.remove('mh-glow');
    if(el){const e=el;e.classList.remove('in');setTimeout(()=>e.remove(),500)}
  }
  // the visitor found it: any touch on the map, a zoom button, the search pill or a scroll
  const cv=document.getElementById('map');
  cv&&cv.addEventListener('pointerdown',bye,{passive:true});
  cv&&cv.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey)bye()},{passive:true});
  btns&&btns.addEventListener('click',bye);
  document.getElementById('pillBtn')?.addEventListener('click',bye);
  addEventListener('scroll',()=>{if(scrollY>160)bye()},{passive:true});
  addEventListener('hashchange',bye);
  // after the balloon has gone and the opening glide has settled
  let started=false;const go=()=>{if(started)return;started=true;setTimeout(show,2700)};
  addEventListener('mapready',go);setTimeout(go,9000);
})();
