/* Unbucketlist: data and pages. The brand's words: your BUCKET LIST (places you've saved), UNBUCKET (go and do it),
   and what every place gives you: GO, TASTE, EXPLORE, TAKE AWAY. Add real photos/videos by filling `image` / `video` (URL or /media/file). */
const CATS = [
  {id:'all',icon:'✦',name:'All'},{id:'beach',icon:'🏝',name:'Beaches'},{id:'mountain',icon:'🏔',name:'Mountains'},
  {id:'culture',icon:'⛩',name:'Culture'},{id:'wild',icon:'🦁',name:'Wild things'},{id:'food',icon:'🍜',name:'Tastes'},{id:'adventure',icon:'🪂',name:'Adventure'}];

/* THE PLACES: places.js (what the place is) + offers.js (its fixed departures, generated from the client's Itinerary Builder sheet).
   A place shows its next departure first; the list and the map follow the departure calendar. */
const OFFERS0=window.OFFERS||{};
const TRIPS=(window.PLACES||[]).filter(p=>(OFFERS0[p.id]||[]).length).map(p=>{const deps=OFFERS0[p.id],d=deps[0],prices=deps.map(x=>x.price).filter(x=>x>0);
  return {image:'',video:'',...p,deps,start:d.start,days:d.days,price:prices.length?Math.min(...prices):null,plan:d.plan}});
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONTH_FULL=['January','February','March','April','May','June','July','August','September','October','November','December'];
const money=n=>'₹'+n.toLocaleString('en-IN');   // prices are in Indian rupees, with Indian digit grouping (₹1,23,500)
// dates: m = month of the next departure (0=Jan); the list runs in departure order
TRIPS.forEach(t=>{t.m=+t.start.slice(5,7)-1});
TRIPS.sort((a,b)=>a.start<b.start?-1:1);
const dOf=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
// "10–18 Apr 2027", "28 May – 6 Jun 2027", "24 Dec 2027 – 2 Jan 2028"
function dateRange(a,b){const x=dOf(a),y=dOf(b),M=i=>MON[i];
  if(x.getFullYear()!==y.getFullYear())return `${x.getDate()} ${M(x.getMonth())} ${x.getFullYear()} – ${y.getDate()} ${M(y.getMonth())} ${y.getFullYear()}`;
  if(x.getMonth()!==y.getMonth())return `${x.getDate()} ${M(x.getMonth())} – ${y.getDate()} ${M(y.getMonth())} ${y.getFullYear()}`;
  return `${x.getDate()}–${y.getDate()} ${M(x.getMonth())} ${y.getFullYear()}`}
const shortDay=s=>{const x=dOf(s);return `${x.getDate()} ${MON[x.getMonth()]} ${x.getFullYear()}`};
TRIPS.forEach(t=>{t.when=t.deps.length>1?t.deps.map(d=>shortDay(d.start).replace(/ \d{4}$/,'')).join(' & ')+' '+t.start.slice(0,4):dateRange(t.deps[0].start,t.deps[0].end);
  t.next=`Departs ${shortDay(t.start)}`;t.fromText=t.price?`from ${money(t.price)}`:'Price coming soon'});

const CREDITS=window.CREDITS||{};
TRIPS.forEach(t=>{t.credits=CREDITS[t.id]||[];t.photos=t.credits.map(c=>'media/'+c.file);if(!t.image&&t.photos.length){t.image=t.photos[0];t.pos=t.credits[0].pos||''}});

const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)];
const wish=new Set(JSON.parse((()=>{try{return localStorage.getItem('ubl-wish')||'[]'}catch(e){return'[]'}})()));
const saveWish=()=>{try{localStorage.setItem('ubl-wish',JSON.stringify([...wish]))}catch(e){}$('#wishCount').textContent=wish.size};
function toggleBucket(id){const t=TRIPS.find(x=>x.id===id),on=!wish.has(id);on?wish.add(id):wish.delete(id);saveWish();document.querySelectorAll('[data-h2]').forEach(b=>b.textContent=bucketLabel(b.dataset.h2));
  toast(on?`${t.name} is on your bucket list`:`${t.name} is off your bucket list`);if(window.mapRefresh)mapRefresh();return on}
const bucketLabel=id=>wish.has(id)?'✓ On my bucket list':'+ My bucket list';
const toast=m=>{let t=$('.toast')||document.body.appendChild(Object.assign(document.createElement('div'),{className:'toast'}));t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2200)};

/* Ambient life for the illustrated scenes: drifting clouds + gliding birds (skipped when real media is set) */
function ambient(){
  const cloud=(y,w,d,dl,o)=>`<i class="cloud" style="--y:${y}%;--w:${w}%;--d:${d}s;--dl:${dl}s;--o:${o}"></i>`;
  const bird=(y,d,dl,sc)=>`<svg class="bird" viewBox="0 0 24 10" style="--y:${y}%;--d:${d}s;--dl:${dl}s;--sc:${sc}" aria-hidden="true"><path d="M1 8 Q6 0 12 6 Q18 0 23 8"/></svg>`;
  return `<div class="amb" aria-hidden="true">${cloud(12,46,70,-12,.55)}${cloud(26,34,95,-48,.4)}${cloud(6,28,120,-70,.3)}${bird(20,26,-4,1)}${bird(28,34,-17,.7)}${bird(16,42,-30,.55)}</div>`;
}

/* A layered SVG landscape + optional real photo/video (media wins when provided) */
function scape(t,id){
  const [a,b,c]=t.land;
  const media=t.video?`<video class="media" src="${t.video}" ${t.image?`poster="${t.image}"`:''} autoplay muted loop playsinline></video>`:t.image?`<img class="media" style="object-position:${t.pos||"50% 50%"}" src="${t.image}" alt="${t.name}" loading="lazy">`:'';
  return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,${t.sky[0]},${t.sky[1]} 55%,${t.sky[2]})"></div>
  <svg class="scape" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
   <circle cx="285" cy="110" r="34" fill="#fff" opacity=".55"/>
   <path d="M0 190 L70 120 L120 175 L190 90 L260 180 L330 130 L400 195 V300 H0Z" fill="${c}" opacity=".55"/>
   <path d="M0 220 Q80 160 160 215 T320 205 T400 225 V300 H0Z" fill="${b}"/>
   <path d="M0 255 Q100 215 200 250 T400 245 V300 H0Z" fill="${a}"/></svg>${media}${ambient()}`;
}

/* ---------- STORY BANNER: a drifting collage of photos, facts and quotes per destination ---------- */
const fmtCoord=t=>`${Math.abs(t.lat).toFixed(1)}°${t.lat<0?'S':'N'} · ${Math.abs(t.lng).toFixed(1)}°${t.lng<0?'W':'E'}`;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function photoTile(t,i,shape){
  const n=t.photos.length, src=n?t.photos[i%n]:'', c=n?t.credits[i%n]:null;
  // "File:Machu_Picchu,_Perú,_2015-07-30,_DD_47.JPG" -> "Machu Picchu, Perú"
  const cap=c?c.caption||c.title.replace(/^File:/,'').replace(/\.\w+$/,'').replace(/_/g,' ').replace(/\(.*?\)/g,'').replace(/(\s*[,\-–]?\s*(\S*\d\S*|[A-Z]{2,3}))+\s*$/,'').trim():t.name;
  const inner=src?`<img src="${src}" alt="${esc(cap)}" loading="lazy">`:scape({...t,image:'',video:''});
  return `<figure class="tile ph ${shape}">${inner}${c?`<figcaption>${esc(cap)}</figcaption>`:''}</figure>`;
}
function storyTiles(t){
  const F=(window.FACTS||{})[t.id]||{q:t.tag,f:[]};
  const fact=(f,i)=>`<div class="tile fact"><small>${t.name} · fact ${String(i+1).padStart(2,'0')}</small><b>${f.k}</b><p>${f.t}</p></div>`;
  const seq=[photoTile(t,0,'tall'), F.f[0]?fact(F.f[0],0):'', `<div class="tile quote"><span>“</span>${F.q}<small>${t.place}</small></div>`,
    photoTile(t,1,'wide'), F.f[1]?fact(F.f[1],1):'', `<div class="tile kraft"><small>${t.next}</small><b>${MONTH_FULL[t.m]}</b><span>${fmtCoord(t)}</span><i>${t.name}</i></div>`,
    photoTile(t,2,'tall'), F.f[2]?fact(F.f[2],2):'', photoTile(t,0,'wide'), F.f[3]?fact(F.f[3],3):''];
  const Y=[18,-26,10,-8,30,-20,6,-30,22,-12];
  return seq.filter(Boolean).map((h,i)=>h.replace('class="tile',`style="--y:${Y[i%10]}px" class="tile`)).join('');
}
function storyBanner(t){
  const tiles=storyTiles(t);
  const cred=t.credits.length?'Photos: '+t.credits.map(c=>`<a href="${c.source}" target="_blank" rel="noopener">${esc(c.author)}</a> (${esc(c.license)})`).join(', ')+', via Wikimedia Commons.':'';
  return `<div class="tale-in">
   <header class="tale-head"><p class="eyebrow">The story of</p><h3>${t.name}</h3><span>${fmtCoord(t)}</span></header>
   <div class="tale-track-wrap" tabindex="0" aria-label="The story of ${esc(t.name)}: swipe or use the arrows"><div class="tale-track">${tiles}${tiles.replace(/class="tile/g,'aria-hidden="true" class="tile')}</div></div>
   <div class="tale-ctl"><button type="button" data-tale="-1" aria-label="Back">‹</button><button type="button" data-tale="0" aria-label="Pause the story">❚❚</button><button type="button" data-tale="1" aria-label="Forward">›</button></div>
   <div class="tale-foot"><p class="tale-lead">${t.story}</p><p class="tale-credit">${cred}</p></div></div>`;
}

/* ---------- 2. THE LIST: one place fills the screen at a time (a story you scroll through) ---------- */
let cat='all';

const stack=$('#reels');
function renderCards(){
  const list=TRIPS.filter(t=>cat==='all'||t.cat.includes(cat)),N=list.length;
  stack.innerHTML=list.map((t,i)=>{const F=((window.FACTS||{})[t.id]||{f:[]}).f[0],n=list[i+1];
   return `<i class="snap" style="top:calc(${i} * var(--vh))" aria-hidden="true"></i>
   <section class="reel" data-i="${i}" data-id="${t.id}" aria-label="${esc(t.name)}">
    <div class="reel-bg">${scape(t)}</div><div class="reel-shade" aria-hidden="true"></div>
    <div class="reel-copy">
     <p class="reel-meta"><span class="reel-no">${String(i+1).padStart(2,'0')}<small> / ${String(N).padStart(2,'0')}</small></span><span>${esc(t.place)}</span><span>${esc(t.when)}</span></p>
     <h3>${esc(t.name)}</h3>
     <p class="reel-hook">${esc(t.hook)}</p>
     ${F?`<p class="reel-fact"><b>${F.k}</b>${F.t}</p>`:''}
     <p class="reel-row"><span>${t.days} days</span><span>${t.price?`from <b>${money(t.price)}</b>`:'<b>Price coming soon</b>'}</span></p>
     <div class="reel-btns"><button class="btn" type="button" data-open="${t.id}">Unbucket ${esc(t.name)}</button><button class="btn ghost" type="button" data-h2="${t.id}">${bucketLabel(t.id)}</button></div>
    </div>
    ${n?`<button class="reel-next" type="button" data-d="${i+1}">Next · ${esc(n.name)}<b>↓</b></button>`:''}
   </section>`}).join('');
  $('#dots').innerHTML=list.map((t,i)=>`<button data-d="${i}" aria-label="${esc(t.name)}"></button>`).join('');
  stackCur=-1;onStack();
}
const toPanel=i=>pager.go(i);
document.body.insertAdjacentHTML('beforeend','<nav class="dots" id="dots" aria-label="Places"></nav>');
stack.addEventListener('click',e=>{
  const o=e.target.closest('[data-open]');if(o)return openTrip(o.dataset.open);
  const h=e.target.closest('[data-h2]');if(h)return toggleBucket(h.dataset.h2);
  const d=e.target.closest('[data-d]');if(d)toPanel(+d.dataset.d);
});
$('#dots').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b)toPanel(+b.dataset.d)});
// as the next place slides up over this one, this one sinks back a little and darkens
let stackCur=-1;
let stackRAF=0;
function onStack(){if(!stackRAF)stackRAF=requestAnimationFrame(()=>{stackRAF=0;stackFrame()})}   // at most once per frame
function stackFrame(){
  const r=stack.getBoundingClientRect(),H=innerHeight,ps=$$('.reel',stack);if(!ps.length)return;
  const h=ps[0].offsetHeight||H;
  ps.forEach((p,i)=>{const top=r.top+i*h,nextTop=top+h,c=Math.min(1,Math.max(0,1-nextTop/h));
    if(Math.abs((p._c??-1)-c)>.004){p._c=c;p.style.setProperty('--c',c.toFixed(3))}   // only touch the places that moved
    if(top<H*.45)p.classList.add('in');
    const onScreen=top<H-2&&nextTop>2&&c<.999;
    if(p.classList.contains('cur')!==onScreen)p.classList.toggle('cur',onScreen);      // only what you can see animates
    const buried=c>=.999&&i<ps.length-1;if(p.classList.contains('buried')!==buried)p.classList.toggle('buried',buried)});
  const i=Math.min(ps.length-1,Math.max(0,Math.round(-r.top/h)));
  if(i!==stackCur){stackCur=i;$$('#dots button').forEach((d,k)=>d.classList.toggle('on',k===i))}
  $('#dots').classList.toggle('show',r.top<H*.5&&r.bottom>H*.5);
}
addEventListener('scroll',onStack,{passive:true});addEventListener('resize',onStack);

/* One place per gesture. Inside the list (from its title to the story below) a swipe, a wheel step or an arrow key
   moves exactly one place; the page never stops half way between two places. Outside it, scrolling is the browser's own. */
const pager=(()=>{
  const stops=()=>{const y=scrollY,a=[$('#pick').getBoundingClientRect().top+y];$$('.snap',stack).forEach(s=>a.push(s.getBoundingClientRect().top+y));a.push($('#story').getBoundingClientRect().top+y);return a.map(Math.round)};
  const busyUI=()=>drawer.classList.contains('open')||!$('#finder').hidden;
  let anim=null,lockUntil=0;
  const nearest=(a,y)=>a.reduce((b,v,i)=>Math.abs(v-y)<Math.abs(a[b]-y)?i:b,0);
  const inRegion=(a,y)=>y>a[0]-4&&y<a[a.length-1]+4;
  function go(y,ms=650){cancelAnimationFrame(anim);const y0=scrollY,t0=performance.now(),d=y-y0;if(Math.abs(d)<1){scrollTo({top:y,behavior:'instant'});return}
    lockUntil=t0+ms+380;
    const step=t=>{const k=Math.min(1,(t-t0)/ms),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;scrollTo({top:y0+d*e,behavior:'instant'});if(k<1)anim=requestAnimationFrame(step);else anim=null};
    anim=requestAnimationFrame(step)}
  function move(dir){const a=stops(),y=scrollY;let i=nearest(a,y);
    if(dir>0&&a[i]<y-4)i--;if(dir<0&&a[i]>y+4)i++;           // between two stops: the nearer one in the gesture's direction
    const j=i+dir;if(j<0||j>=a.length)return false;go(a[j]);return true}
  // mouse wheel / trackpad
  // one gesture = wheel events less than 200 ms apart (a trackpad flick keeps sending them for a second or more): one place per gesture,
  // and a gesture that started above or below the list (scrolling down from the map) only lands on the list's edge, it never skips a place
  let wheelT=0;
  addEventListener('wheel',e=>{const now=performance.now(),fresh=now-wheelT>200;wheelT=now;
    if(e.ctrlKey||busyUI()||e.target.closest('#mapWrap'))return;const a=stops(),y=scrollY;if(!inRegion(a,y))return;
    const dir=Math.sign(e.deltaY);if(!dir)return;
    if((dir<0&&y<=a[0]+4)||(dir>0&&y>=a[a.length-1]-4))return;  // leaving the list: normal scrolling
    e.preventDefault();if(anim||now<lockUntil){lockUntil=Math.max(lockUntil,now+140);return}
    if(!fresh){lockUntil=now+140;const i=nearest(a,y);if(Math.abs(a[i]-y)>3)go(a[i],380);return}   // the tail of a gesture from outside: settle, don't move on
    move(dir)},{passive:false});
  // touch: the page follows the finger, then settles on the next (or same) place
  let t=null;
  addEventListener('touchstart',e=>{if(busyUI()||e.touches.length!==1||e.target.closest('#mapWrap')){t=null;return}const a=stops();
    t={y0:e.touches[0].clientY,x0:e.touches[0].clientX,s0:scrollY,t0:performance.now(),a,on:null,last:e.touches[0].clientY,lt:performance.now(),v:0};cancelAnimationFrame(anim);anim=null},{passive:true});
  addEventListener('touchmove',e=>{if(!t)return;const y=e.touches[0].clientY,dy=y-t.y0,dx=e.touches[0].clientX-t.x0;
    if(t.on===null){if(Math.abs(dy)<6&&Math.abs(dx)<6)return;const a=t.a,s=t.s0,dir=dy<0?1:-1;
      t.on=Math.abs(dy)>Math.abs(dx)&&inRegion(a,s)&&!((dir<0&&s<=a[0]+4)||(dir>0&&s>=a[a.length-1]-4))}
    if(!t.on)return;e.preventDefault();const now=performance.now();t.v=(y-t.last)/Math.max(1,now-t.lt);t.last=y;t.lt=now;
    t.want=Math.max(t.a[0],Math.min(t.a[t.a.length-1],t.s0-dy));
    if(!t.raf)t.raf=requestAnimationFrame(()=>{if(t){t.raf=0;scrollTo({top:t.want,behavior:'instant'})}})},{passive:false});   // follow the finger once per frame
  addEventListener('touchend',()=>{if(!t||!t.on){t=null;return}const dy=t.last-t.y0,a=t.a;let i=nearest(a,t.s0);
    if(dy<-50||t.v<-.35)i=Math.min(a.length-1,i+1);else if(dy>50||t.v>.35)i=Math.max(0,i-1);
    t=null;go(a[i],420)},{passive:true});
  addEventListener('touchcancel',()=>{if(t&&t.on){const a=t.a;go(a[nearest(a,scrollY)],300)}t=null});
  // keys
  addEventListener('keydown',e=>{if(busyUI()||e.target.closest('input,select,textarea,[contenteditable]'))return;const a=stops();if(!inRegion(a,scrollY))return;
    const dir={ArrowDown:1,PageDown:1,' ':e.shiftKey?-1:1,ArrowUp:-1,PageUp:-1}[e.key];if(!dir)return;if(move(dir))e.preventDefault()});
  // a fling from the map (native momentum) must not fly past the first place: catch it on the list's edge the moment it crosses
  let lastY=scrollY,caught=0;
  addEventListener('scroll',()=>{const y=scrollY,py=lastY;lastY=y;if(anim||t||busyUI()||performance.now()<lockUntil)return;
    const a=stops(),top=a[0],end=a[a.length-1],now=performance.now();
    if((py<top-2&&y>top+2)||(now<caught&&y>top+2&&y<top+innerHeight)){caught=caught>now?caught:now+450;scrollTo({top,behavior:'instant'});lastY=top;return}
    if(py>end+2&&y<end-2){scrollTo({top:end,behavior:'instant'});lastY=end}},{passive:true});
  // a scroll that stopped half way (scrollbar drag, find-in-page, a link) settles on the nearest place
  let idle;addEventListener('scroll',()=>{clearTimeout(idle);idle=setTimeout(()=>{if(anim||t||busyUI())return;const a=stops(),y=scrollY;
    if(y>a[0]+4&&y<a[a.length-1]-4){const i=nearest(a,y);if(Math.abs(a[i]-y)>3)go(a[i],380)}},220)},{passive:true});
  // panels are exactly the visible height. CSS 100svh is the height with the phone's address bar showing; once the bar hides (it does as
  // you scroll down from the map) the next place peeked in at the bottom and looked like it was arriving on its own. So measure it.
  let vh=0;const setVH=()=>{const h=innerHeight;if(Math.abs(h-vh)<2)return;const a=stops(),y=scrollY,i=inRegion(a,y)?nearest(a,y):-1;
    vh=h;document.documentElement.style.setProperty('--vh',h+'px');
    if(i>=0&&!anim&&!t){const b=stops();scrollTo({top:b[i],behavior:'instant'});lastY=b[i]}};
  setVH();addEventListener('resize',setVH);if(window.visualViewport)visualViewport.addEventListener('resize',setVH);
  return {go:i=>{const a=stops();go(a[Math.max(0,Math.min(a.length-1,i+1))])}};
})();


/* ---------- 4. STORY ---------- */
const CH=[
 ['Chapter one','It starts with a list.',TRIPS[2]],
 ['Chapter two','Forty places. Zero plans. A note on your phone you never open.',TRIPS[3]],
 ['Chapter three','So we zoom out, and pick one. Just one place at a time.',TRIPS[0]],
 ['Chapter four','Where to go. What to taste. What to bring home. Everything you need to say yes.',TRIPS[5]],
 ['Chapter five','And suddenly your bucket list is one line shorter. That’s unbucketing.',TRIPS[4]]];
$('#storySteps').innerHTML=CH.map((_,i)=>`<div data-s="${i}"></div>`).join('');
let cur=-1;const sb=$('#storyBg'),st=$('#storyText');
function chapter(i){if(i===cur)return;cur=i;const [k,txt,t]=CH[i];st.classList.add('swap');
  setTimeout(()=>{st.innerHTML=`<small>${k}</small>${txt}`;st.classList.remove('swap')},350);
  sb.classList.remove('k');sb.style.background=t.photos&&t.photos.length?`center/cover no-repeat url("${t.photos[0]}"), linear-gradient(180deg,${t.sky.join(',')})`:`linear-gradient(180deg,${t.sky.join(',')})`;requestAnimationFrame(()=>requestAnimationFrame(()=>sb.classList.add('k')))}
{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)chapter(+e.target.dataset.s)}),{threshold:.55});$$('#storySteps div').forEach(d=>o.observe(d))}
chapter(0);

/* ---------- the map hero lives in map.js ---------- */
const nav=$('#nav'),mapHero=$('#top');
const onNav=()=>{const r=document.getElementById('reels').getBoundingClientRect(),overReel=r.top<=2&&r.bottom>=60;   // over a full-screen place the header goes see-through
  nav.classList.toggle('solid',mapHero.getBoundingClientRect().bottom<innerHeight*.5&&!overReel);nav.classList.toggle('over-reel',overReel)};
addEventListener('scroll',onNav,{passive:true});
$('#heroCount').textContent=TRIPS.length;
$('#seeAll').addEventListener('click',()=>$('#pick').scrollIntoView({behavior:'smooth'}));

/* ---------- DESTINATION PAGE (full screen, own link: #ladakh) ---------- */
const drawer=$('#drawer'),sheet=$('#sheet');
let pushed=false;
// payments: pay-config.js holds the switch and the pricing rules (the server uses the same file); pay.js talks to Razorpay
const PAYC=()=>window.PAY||{},payOn=()=>!!(window.Pay&&Pay.ready());
const quoteOf=(place,price,pax,start)=>PAYC().quote?PAYC().quote(place,price,pax,start,isoDay(new Date())):{trip:price*pax,gst:0,tcs:0,total:price*pax,now:price*pax,later:0};
// the booking's money, line by line: trip, GST, TCS, total, then what confirms the seat and what is due later
function sumRows(q,pax,P){
  const row=(a,b,c='')=>`<div${c?` class="${c}"`:''}><dt>${a}</dt><dd>${b}</dd></div>`;
  return (q.gst||q.tcs?row(`Trip, ${pax} traveller${pax>1?'s':''}`,money(q.trip)):'')
    +(q.gst?row(`GST ${P.gstPct}%`,money(q.gst)):'')
    +(q.tcs?row(`TCS ${P.tcsPct}% <small>· claim it back in your tax return</small>`,money(q.tcs)):'')
    +row(q.gst||q.tcs?'Total':'Estimated total',`<b id="bkTotal">${money(q.total)}</b>`,'sum')
    +(q.later?row(`${payOn()?'Pay now':'To confirm your seat'} · deposit${q.tcs?' + TCS':''}`,`<b>${money(q.now)}</b>`,'now')+row(`Balance, due by ${longDay(parseDay(q.dueBy))}`,money(q.later))
      :row(`${payOn()?'Pay now':'To confirm your seat'} · in full <small>(boarding is within ${q.balanceDays||30} days)</small>`,`<b>${money(q.now)}</b>`,'now'));
}
// what a trip includes (inclusions.js) and the short version of the booking terms (numbers from pay-config.js)
function incBlock(t){
  const I=window.INCLUSIONS;if(!I||!PAYC().kindOf)return '';
  const kind=PAYC().kindOf(t.id),C=I.COMMON[kind],X=I[t.id]||{},li=a=>a.map(x=>`<li>${esc(x)}</li>`).join('');
  const know=[...(C.know||[]),...(X.know||[])];
  return `<div class="incs"><div class="inc yes"><h5>Included</h5><ul>${li([...(X.inc||[]),...C.inc])}</ul></div>
    <div class="inc no"><h5>Not included</h5><ul>${li([...(X.exc||[]),...C.exc])}</ul>${know.length?`<h5>Good to know</h5><ul class="know">${li(know)}</ul>`:''}</div></div>`;
}
function termsMini(t){
  const P=PAYC();if(!P.kindOf)return '';
  const kind=P.kindOf(t.id),dom=kind==='domestic',d=P.deposit[kind],sch=P.schengen.indexOf(t.id)>=0,bal=sch?P.balanceDays.schengen:P.balanceDays[kind];
  const dep=d.perPerson?`${money(d.perPerson)} per person`:`${d.pct}% of the trip price (at least ${money(d.minPerPerson)} per person)${P.tcsPct?`, plus ${P.tcsPct}% TCS`:''}`;
  return `<details class="terms-mini"><summary><b>Booking &amp; cancellation</b><span>Deposit ${d.perPerson?money(d.perPerson)+' per person':d.pct+'%'} · balance ${bal} days before · refunds in ${P.refundWorkingDays} working days</span></summary>
   <ul>
    <li><b>Deposit to confirm a seat:</b> ${dep}. The balance is due ${bal} days before boarding${sch?' (Schengen visa window)':''}; inside that, you pay in full.</li>
    <li><b>Changed your mind?</b> Within ${P.coolingOffHours} hours of booking (with 30+ days to go), a full refund less payment fees${dom?'':' and any visa fee already paid'}.</li>
    <li><b>Swap to a friend</b> for free, named at least ${P.swapByDays[kind]} days out. <b>One free date change</b> within ${P.creditNoteMonths} months if you ask ${P.dateChangeDays[kind]}+ days out.</li>
    <li><b>If we cancel</b> (too few travellers, or reasons on our side): 100% back in ${P.refundWorkingDays} working days, or ${P.weCancelCreditPct}% as a credit note.</li>
   </ul>
   <table class="slabs"><caption>If you cancel (share of the trip price)</caption><tbody>${P.cancellation[kind].map(r=>`<tr><th>${esc(r[1])}</th><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table>
   <p class="fine">Visa fees, booked flights, permits, insurance and payment fees are recovered at actual. Refunds go to the original payment mode within ${P.refundWorkingDays} working days. <a href="/terms" target="_blank" rel="noopener">Full booking terms</a> · <a href="/privacy" target="_blank" rel="noopener">Privacy</a></p>
  </details>`;
}
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MON3=MONTH_FULL.map(m=>m.slice(0,3));
const isoDay=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const parseDay=v=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||'');return m?new Date(+m[1],+m[2]-1,+m[3]):null};
const addDays=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const longDay=d=>`${DOW[d.getDay()]} ${d.getDate()} ${MON3[d.getMonth()]} ${d.getFullYear()}`;   // Sat 1 Mar 2027
const flapDay=d=>`${DOW[d.getDay()]} ${String(d.getDate()).padStart(2,'0')} ${MON3[d.getMonth()]}`.toUpperCase();   // SAT 01 MAR
/* The page reads in five numbered steps, most important first:
   01 Go (the journey, day by day, with what to taste / spot / take away at each stop)  02 Ways & prices
   03 Taste · Explore · Take away (small chips, tap to read)  04 The story  05 Unbucket it (the request form) */
const KIND_ICON={taste:'🍲',take:'🎁'};
function placeThings(t,route){
  const B=(window.BUCKET||{})[t.id]||{},wild=(window.WILDLIFE||{})[t.id]||[],stops=route?route.stops:[];
  const dayOf=name=>{const s=stops.find(x=>x[0].toLowerCase()===String(name).toLowerCase());if(!s)return -1;const m=/\d+/.exec(s[3]||'');return m?Math.min(t.plan.length,+m[0])-1:-1};
  const near=(la,lo)=>{let best=null,bd=1e9;for(const s of stops){const d=Math.hypot(s[1]-la,(s[2]-lo)*Math.cos(la*Math.PI/180));if(d<bd){bd=d;best=s}}return best};
  const out=[];
  (B.taste||[]).forEach(x=>out.push({kind:'taste',key:'Taste',icon:KIND_ICON.taste,name:x[0],where:x[1],line:x[2],day:dayOf(x[1])}));
  wild.forEach(w=>{const s=near(w[2],w[3]);out.push({kind:'explore',key:'Explore',icon:w[0],name:w[1],where:`${w[4]} · best ${w[6]}`,line:w[5],day:s?dayOf(s[0]):-1})});
  (B.take||[]).forEach(x=>out.push({kind:'take',key:'Take away',icon:KIND_ICON.take,name:x[0],where:x[1],line:x[2],day:dayOf(x[1])}));
  // each thing shows once in the day by day, on the first day at its stop
  return out.map((x,i)=>({...x,i}));
}
const mini=x=>`<button class="mini k-${x.kind}" type="button" data-thing="${x.i}" aria-expanded="false"><i aria-hidden="true">${x.icon}</i>${esc(x.name)}</button>`;
function renderDest(t){
  // a place's fixed departures (offers.js, from the client's sheet); the page follows the chosen one (t.sel), the next one by default
  const offers=t.deps,soon=isoDay(addDays(new Date(),14));
  const si=Math.min(t.sel||0,offers.length-1),dep=offers[si];t.plan=dep.plan;
  const route=(window.ROUTES||{})[t.id];
  let things=placeThings(t,route);sheet._things=things;
  const idx=TRIPS.indexOf(t),next=TRIPS[(idx+1)%TRIPS.length];
  const head=(n,key,title,sub)=>`<header class="d-head"><span class="d-num" aria-hidden="true">${n}</span><div><p class="eyebrow">${key}</p><h3>${title}</h3>${sub?`<p class="d-sub">${sub}</p>`:''}</div></header>`;
  const stopsLine=route?route.stops.map(s=>esc(s[0])).join(' → ')+(route.loop?' → '+esc(route.stops[0][0]):''):esc(t.story);
  const dayDate=(d,i)=>{const x=addDays(dOf(d.start),i);return `${DOW[x.getDay()]} ${x.getDate()} ${MON[x.getMonth()]}`};
  const daysHTML=d=>d.plan.map((p,i)=>{const here=things.filter(x=>x.day===i);
    return `<li class="day in"><small>Day ${i+1} · ${dayDate(d,i)}</small><h4>${esc(p[0])}</h4><p>${esc(p[1])}</p>${here.length?`<div class="minis">${here.map(mini).join('')}</div><div class="mini-more" hidden></div>`:''}</li>`}).join('');
  const depLine=d=>`${dateRange(d.start,d.end)} · ${d.days} days`;
  const closed=d=>d.start<soon,priced=d=>d.price>0;
  const switcher=offers.length>1?`<div class="dep-switch" role="group" aria-label="Departures">${offers.map((d,i)=>`<button type="button" data-dep="${i}" aria-pressed="${i===si}">${esc(shortDay(d.start))}</button>`).join('')}</div>`:'';
  const tcard=x=>`<article class="tcard k-${x.kind}">${x.kind==='explore'?`<i aria-hidden="true">${x.icon}</i>`:''}<h4>${esc(x.name)}</h4><p class="w">${esc(x.where)}</p><p>${esc(x.line)}</p></article>`;
  const groups=[['taste','Taste','What to eat'],['explore','Explore','Wild things to spot'],['take','Take away','What you bring home']].map(([k,key,title])=>{
    const xs=things.filter(x=>x.kind===k);return xs.length?`<div class="tg k-${k}"><p class="tg-h"><b>${key}</b> ${title}<span>${xs.length}</span></p><div class="tcards">${xs.map(tcard).join('')}</div></div>`:''}).join('');
  const NAV=[['d-go','Go'],['d-ways','Dates & prices'],['d-more','Taste · Explore · Take away'],['d-story','Story'],['d-book','Unbucket it']];
  const offerCard=(o,i)=>`<article class="offer${o.provisional?' prov':''}"><div class="offer-ph">${scape({...t,image:t.photos[i%Math.max(1,t.photos.length)]||'',video:''})}</div>
      <div class="offer-body"><p class="offer-when">${esc(depLine(o))}${o.provisional?' <em>Dates to be confirmed</em>':''}</p><h4>${esc(o.headline||o.name)}</h4>
       ${o.highlights&&o.highlights.length?`<ul class="offer-hl">${o.highlights.map(h=>`<li>${esc(h)}</li>`).join('')}</ul>`:`<p>${esc(o.blurb||'')}</p>`}
       <p class="offer-meta"><span>${o.batch?`Up to ${o.batch} travellers`:'Small group'}${o.difficulty?` · ${esc(o.difficulty)}`:''}</span><b>${priced(o)?`${money(o.price)}<small> / person</small>`:'<small>Price coming soon</small>'}</b></p></div>
      ${closed(o)?'<span class="offer-closed">Booking closed</span>':`<button class="btn" type="button" data-pick="${i}"${priced(o)?'':' disabled'}>${priced(o)?'Choose':'Soon'}</button>`}</article>`;
  sheet.dataset.id=t.id;
  sheet.innerHTML=`<button class="close" data-close aria-label="Back to the map">← Map</button>
   <header class="d-hero">${scape(t)}
    <div class="d-hero-copy"><p class="eyebrow">${t.next} · ${esc(t.place)}</p><h2>${t.name}</h2><p class="d-hook">${t.hook}</p>
     <div class="d-chips"><span>${esc(t.when)}</span><span>${dep.days} days</span><span>${t.fromText}${t.price?' / person':''}</span>${dep.batch?`<span>Up to ${dep.batch} travellers</span>`:''}</div>
     <button class="btn" type="button" data-go-book>Unbucket this for me</button></div>
    <span class="d-scroll" aria-hidden="true">↓</span></header>
   <nav class="d-nav" aria-label="On this page">${NAV.map(([id,l],i)=>`<a href="#${id}" data-jump="${id}"><b>${String(i+1).padStart(2,'0')}</b>${l}</a>`).join('')}</nav>
   <section class="d-sec d-go" id="d-go">${head('01','Go',`The journey · <span id="goLen">${dep.days}</span> days`,stopsLine)}${switcher}
    <div class="go-grid">${route?routeCard(t,route):''}<ol class="tl">${daysHTML(dep)}</ol></div></section>
   <section class="d-sec" id="d-ways">${head('02','Dates & prices',`When to unbucket ${esc(t.name)}`,'Fixed departures in small groups. Prices are per person; what’s included is below.')}
    <div class="offer-list">${offers.map(offerCard).join('')}</div>${incBlock(t)}</section>
   ${groups?`<section class="d-sec" id="d-more">${head('03','Taste · Explore · Take away','What else this place gives you','')}<div class="tgs">${groups}</div></section>`:''}
   <section class="d-sec d-story" id="d-story">${head('04','The story',`${esc(t.tag)}`,'')}<div class="tale in-drawer">${storyBanner(t)}</div></section>
   <section class="d-sec" id="d-book">${head('05','Unbucket it','Pick your departure, and we’ll plan the rest','')}
    <form class="book" id="bookForm" novalidate>
     <div class="p" id="bkPrice"></div>
     <div class="f"><label for="bkOffer">Departure</label><select id="bkOffer">${offers.map((o,i)=>`<option value="${i}"${i===si?' selected':''}${closed(o)?' disabled':''}>${esc(depLine(o))}${o.provisional?' · to be confirmed':''}${closed(o)?' · closed':''}</option>`).join('')}</select></div>
     <div class="f"><label for="bkPax">Travellers</label><select id="bkPax">${[1,2,3,4,5,6,7,8].map(n=>`<option ${n===2?'selected':''}>${n}</option>`).join('')}</select></div>
     <div class="f"><label for="bkStart">Boarding date</label><output id="bkStart" for="bkOffer" class="out"></output><small class="hint" id="bkWhere"></small></div>
     <div class="f"><label for="bkEnd">Unbucketing date</label><output id="bkEnd" for="bkOffer" class="out"></output><small class="hint" id="bkLen"></small></div>
     <div class="f"><label for="bkName">Your name</label><input id="bkName" autocomplete="name" required></div>
     <div class="f"><label for="bkEmail">Email</label><input id="bkEmail" type="email" autocomplete="email" required></div>
     <dl class="total" id="bkSum"></dl>
     <p class="err" id="bkErr" role="alert" hidden></p>
     <button class="btn" type="submit" id="bkGo">Unbucket this for me</button>
     <button class="btn ghost2" type="button" data-save="${t.id}">${bucketLabel(t.id)}</button>
     <p class="fine">${payOn()?'Secure payment by Razorpay: UPI, cards, netbanking and wallets.':'Preview: requests are not collected yet, so nothing is sent.'} By booking you agree to the <a href="/terms" target="_blank" rel="noopener">booking terms</a>.</p>
    </form>${termsMini(t)}</section>
   <nav class="d-next"><button type="button" data-close>← Back to the map</button><button type="button" data-goto="${next.id}">Next: ${next.name} →</button></nav>
   <div class="d-bar"><div><b id="barPrice"></b><small id="barPer"> / person</small><span id="barWhen"></span></div><button class="btn" type="button" data-go-book>Unbucket this</button></div>`;
  sheet.scrollTop=0;
  // the numbered nav shows where you are
  const bar=$('.d-bar',sheet),book=$('#d-book',sheet);
  if(bar&&book)new IntersectionObserver(([e])=>bar.classList.toggle('away',e.isIntersecting),{root:sheet,threshold:.08}).observe(book);
  const links=$$('.d-nav a',sheet);
  const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.dataset.jump===e.target.id));const a=links.find(a=>a.dataset.jump===e.target.id);if(a)a.parentNode.scrollTo({left:a.offsetLeft-a.parentNode.firstElementChild.offsetLeft,behavior:'smooth'})}}),{root:sheet,rootMargin:'-45% 0px -50% 0px'});
  $$('.d-sec',sheet).forEach(s=>so.observe(s));
  initTale(sheet);
  const f=$('#bookForm',sheet),cur=()=>offers[+$('#bkOffer',f).value];
  // one departure drives the day by day, the form and the price bar
  const setDep=i=>{t.sel=i;const d=offers[i];t.plan=d.plan;things=placeThings(t,route);sheet._things=things;
    $('.tl',sheet).innerHTML=daysHTML(d);$('#goLen',sheet).textContent=d.days;
    $$('[data-dep]',sheet).forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.dep===i)));
    if(+$('#bkOffer',f).value!==i){$('#bkOffer',f).value=i}upd()};
  sheet._setDep=setDep;
  const upd=()=>{const o=cur(),pax=+$('#bkPax',f).value,go=$('#bkGo',f);
    $('#bkPrice',f).innerHTML=o.price?`${money(o.price)} <span>/ person</span>`:'Price coming soon';
    $('#barPrice',sheet).textContent=o.price?money(o.price):'Price coming soon';$('#barPer',sheet).hidden=!o.price;$('#barWhen',sheet).textContent=`${dateRange(o.start,o.end)} · ${o.days} days`;
    $('#bkStart',f).textContent=longDay(dOf(o.start));$('#bkEnd',f).textContent=longDay(dOf(o.end));
    $('#bkWhere',f).textContent=o.provisional?'Dates to be confirmed':`${o.batch?`Up to ${o.batch} travellers`:'Small group'}`;
    $('#bkLen',f).textContent=`${o.days} days, ${o.days-1} nights`;
    if(!o.price){$('#bkSum',f).innerHTML='<div class="sum"><dt>Price</dt><dd>Coming soon</dd></div>';go.disabled=true;go.textContent='Price coming soon';return}
    if(!f.dataset.busy){go.disabled=false;go.textContent=payOn()?'':'Unbucket this for me'}
    const P=PAYC(),q=quoteOf(t.id,o.price,pax,o.start);   // the same sums the server charges (pay-config.js)
    $('#bkSum',f).innerHTML=sumRows(q,pax,P);
    if(payOn()&&!f.dataset.busy)go.textContent=`Pay ${money(q.now)} and unbucket it`};
  upd();
  f.addEventListener('change',e=>{if(e.target.id==='bkOffer'){setDep(+e.target.value);return}upd()});
  if(payOn())f.addEventListener('focusin',()=>Pay.preload(),{once:true});   // fetch Razorpay's window while they type
  f.addEventListener('submit',async e=>{
    e.preventDefault();if(f.dataset.busy)return;
    const name=$('#bkName',f).value.trim(),email=$('#bkEmail',f).value.trim(),err=$('#bkErr',f);
    if(!name||!/^\S+@\S+\.\S+$/.test(email)){err.hidden=false;err.textContent=!name?'Add your name so we know who is travelling.':'Add an email address we can reply to, like you@example.com.';return}
    const of=cur(),oi=+$('#bkOffer',f).value,pax=+$('#bkPax',f).value,start=dOf(of.start),end=dOf(of.end);
    if(!of.price){err.hidden=false;err.textContent='This departure has no price yet.';return}
    if(of.start<soon){err.hidden=false;err.textContent='Booking for this departure has closed.';return}
    const q=quoteOf(t.id,of.price,pax,of.start);
    // with payments on: Razorpay takes the deposit (or full amount) first; the board only shows once the server has verified it
    let paid=null;
    if(payOn()){const go=$('#bkGo',f),label=go.textContent;f.dataset.busy=1;go.disabled=true;go.textContent='Opening secure payment…';err.hidden=true;
      try{paid=await Pay.checkout({place:t.id,offer:oi,pax,start:of.start,name,email,description:`${of.name} · ${pax} traveller${pax>1?'s':''} · boarding ${longDay(start)}`})}
      catch(x){err.hidden=false;err.textContent=x.message;
        if(x.code==='verify'){go.textContent='Payment received';return}   // money went through: never offer to pay again
        delete f.dataset.busy;go.disabled=false;go.textContent=label;return}}
    const pq=paid&&paid.quote||q,status=paid?(paid.status==='paid'?'Paid':'Deposit paid'):'Requested';
    // the confirmation: a departure board that flips the journey into place, stop by stop
    const r=route||{stops:[]},names=r.stops.map(x=>x[0]);if(r.loop&&names.length)names.push(names[0]);
    f.classList.add('done');
    f.innerHTML=`<div class="board" role="status">
       <p class="sr">Request ready: ${esc(names.join(', then '))}. Boarding ${longDay(start)}, unbucketing ${longDay(end)}. ${esc(of.name)}, ${pax} traveller${pax>1?'s':''}.</p>
       <p class="bd-eye" aria-hidden="true"><span>Charting your journey</span><i>…</i></p>
       <p class="bd-lab" aria-hidden="true">Full route</p>
       <div class="bd-rows" aria-hidden="true"></div>
       <div class="bd-status" aria-hidden="true"><span class="bd-lab">Boarding</span><div class="bd-row dt"></div><span class="bd-lab">Unbucketing</span><div class="bd-row dt"></div><span class="bd-lab">Status</span><div class="bd-row st"></div></div></div>
     <p class="bd-hi">${paid?'Unbucketed':'Almost unbucketed'}, ${esc(name.split(' ')[0])}.</p>
     <dl class="bd-info"><div><dt>Boarding</dt><dd>${longDay(start)}</dd></div><div><dt>Unbucketing</dt><dd>${longDay(end)}</dd></div>
      <div><dt>Trip</dt><dd>${esc(of.name)} · ${of.days} days</dd></div><div><dt>Travellers</dt><dd>${pax}</dd></div>
      ${paid?`<div><dt>Paid</dt><dd>${money(pq.now)}</dd></div>${pq.later?`<div><dt>Balance, due by ${pq.dueBy?longDay(parseDay(pq.dueBy)):'before boarding'}</dt><dd>${money(pq.later)}</dd></div>`:''}<div class="wide"><dt>Payment reference</dt><dd>${esc(paid.paymentId||'')}</dd></div>`
        :`<div><dt>${q.gst||q.tcs?'Total':'Estimated total'}</dt><dd>${money(q.total)}</dd></div>`}</dl>
     <p class="fine">${paid?`Keep the payment reference for your records. We’ll write to ${esc(email)} to plan the details.`:'This is a preview, so your request was not sent anywhere yet. Booking will open here soon.'}</p>`;
    flapBoard($('.board',f),names,[flapDay(start),flapDay(end)],status);
    const bx=f.getBoundingClientRect(),sx=sheet.getBoundingClientRect();if(bx.top<sx.top+60||bx.top>sx.top+sx.height*.4)sheet.scrollTo({top:sheet.scrollTop+bx.top-sx.top-90,behavior:'smooth'});
  });
}
/* Split-flap departure board: each tile spins through letters and lands, left to right, one row after another */
const FLAP='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
function flapBoard(board,rows,dates,status){
  const box=$('.bd-rows',board),st=$('.bd-row.st',board),eye=$('.bd-eye',board),dts=$$('.bd-row.dt',board);
  const lab=Math.max(0,...$$('.bd-status .bd-lab',board).map(x=>x.getBoundingClientRect().width));
  const W=box.clientWidth||300,longest=Math.max(...rows.map(x=>x.length)),side=Math.max(status.length,...dates.map(x=>x.length));
  const tile=Math.max(13,Math.min(26,Math.floor(W/longest)-3)),tile2=Math.max(12,Math.min(tile,Math.floor((W-lab-14)/side)-3));   // dates and status share the width with their label
  $('.bd-status',board).style.setProperty('--tile',tile2+'px');
  board.style.setProperty('--tile',tile+'px');   // long names get smaller tiles, never wrap
  const tiles=[];let t0=0;
  const row=(el,text,start)=>{[...text.toUpperCase()].forEach((ch,i)=>{const b=document.createElement('b');
    if(ch===' '){b.className='gap';el.appendChild(b);return}
    el.appendChild(b);tiles.push({b,ch,at:start+i*38+380+Math.random()*120,last:0})});return start+text.length*38+500};
  const step=Math.min(420,2600/Math.max(1,rows.length));   // rows overlap a little, so any journey lands in about four seconds
  rows.forEach((name,i)=>{if(i){const a=document.createElement('i');a.className='bd-arrow';a.textContent='↓';box.appendChild(a)}
    const el=document.createElement('div');el.className='bd-row';box.appendChild(el);t0=Math.max(t0,row(el,name,i*step))});
  dates.forEach((d,i)=>{t0=row(dts[i],d,t0-(i?250:150))});   // dates overlap the row before, so the board still lands in about five seconds
  row(st,status,t0+150);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){tiles.forEach(x=>x.b.textContent=x.ch);board.classList.add('landed');eye.firstChild.textContent='Your journey';return}
  const start=performance.now();
  const tick=now=>{const e=now-start;let busy=false;
    for(const x of tiles){if(x.done)continue;if(e>=x.at){x.b.textContent=x.ch;x.done=true;x.b.classList.remove('spin');void x.b.offsetWidth;x.b.classList.add('land');continue}
      busy=true;if(e>x.at-900&&now-x.last>70){x.last=now;x.b.textContent=FLAP[Math.random()*FLAP.length|0];x.b.classList.toggle('spin')}}
    if(busy&&board.isConnected)requestAnimationFrame(tick);else{board.classList.add('landed');eye.firstChild.textContent='Your journey'}};
  requestAnimationFrame(tick);
}
// a small chip opens its story right under its row; tap again (or another chip) to switch
sheet.addEventListener('click',e=>{
  const j=e.target.closest('[data-jump]');if(j){e.preventDefault();const s=$('#'+j.dataset.jump,sheet);if(s)sheet.scrollTo({top:s.offsetTop-54,behavior:'smooth'});return}
  const b=e.target.closest('[data-thing]');if(!b)return;const x=(sheet._things||[])[+b.dataset.thing];if(!x)return;
  const box=b.parentNode.nextElementSibling,open=b.getAttribute('aria-expanded')==='true';
  $$('[data-thing]',b.parentNode).forEach(o=>o.setAttribute('aria-expanded','false'));
  if(open){box.hidden=true;return}
  b.setAttribute('aria-expanded','true');box.hidden=false;
  box.innerHTML=`<span class="mm-k">${x.key}</span><b>${esc(x.name)}</b><small>${esc(x.where)}</small><p>${esc(x.line)}</p>`;
});
/* Route card: the journey as a small schematic (A → B → C ...) with day labels and a legend */
function routeCard(t,r){
  const KC={arrive:'var(--accent)',depart:'var(--accent)',stop:'var(--paper)',side:'var(--label)'};
  // schematic, like a metro map: keeps each stop's direction (north up, east right) but spreads them evenly so labels never pile up
  const narrow=innerWidth<900,n=r.stops.length;
  const rank=vals=>{const o=vals.map((v,i)=>[v,i]).sort((p,q)=>p[0]-q[0]||p[1]-q[1]),out=[];o.forEach(([,i],k)=>out[i]=n>1?k/(n-1):.5);return out};
  const norm=vals=>{const lo=Math.min(...vals),hi=Math.max(...vals);return vals.map(v=>hi-lo<1e-9?.5:(v-lo)/(hi-lo))};
  const xr=rank(r.stops.map(s=>s[2])),yr=rank(r.stops.map(s=>-s[1])),gx=norm(r.stops.map(s=>s[2])),gy=norm(r.stops.map(s=>-s[1]));
  const VW=360,VH=Math.max(260,n*52+40);
  const P=r.stops.map((s,i)=>{const nx=.4*gx[i]+.6*xr[i],ny=.4*gy[i]+.6*yr[i];return [30+nx*120,30+ny*(VH-60)]});
  const seq=r.loop?[...P,P[0]]:P;
  let d=`M${seq[0][0].toFixed(1)},${seq[0][1].toFixed(1)}`;
  for(let i=1;i<seq.length;i++){const [a0,b0]=seq[i-1],[a1,b1]=seq[i];d+=` Q${((a0+a1)/2-(b1-b0)*.12).toFixed(1)},${((b0+b1)/2+(a1-a0)*.12).toFixed(1)} ${a1.toFixed(1)},${b1.toFixed(1)}`}
  const labels=r.stops.map((s,i)=>{const [x,y]=P[i],k=s[5]||'stop',big=k==='arrive'||k==='depart';
    return `<g><circle cx="${x}" cy="${y}" r="9" style="fill:${KC[k]}" class="rc-dot"/><text x="${x}" y="${y+.5}" class="rc-i${k==='stop'?' ink':''}">${i+1}</text>
     <text x="${x+16}" y="${y-3}" class="rc-n">${esc(s[0])}</text><text x="${x+16}" y="${y+11}" class="rc-s">${esc(s[3])}${s[4]?' · '+esc(s[4]):''}</text></g>`}).join('');
  return `<figure class="routecard" aria-label="The ${esc(t.name)} route"><svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Map of the route">
     <path d="${d}" class="rc-path"/>${labels}</svg>
    <figcaption class="rc-legend"><span><i style="background:${KC.arrive}"></i>Start &amp; end</span><span><i style="background:${KC.stop}"></i>Stops</span><span><i style="background:${KC.side}"></i>Side trips</span></figcaption></figure>`;
}
/* Story banner: drifts on its own, but it's yours: swipe or drag it, use ‹ ›, or pause it. It waits while you read, then carries on. */
const TALES=[];let taleRAF=0,taleT=0;
const taleSpeed=()=>innerWidth<760?40:52;   // px per second (was ~22)
function initTale(root){
  const w=$('.tale-track-wrap',root);if(!w||w._tale)return;const tr=$('.tale-track',w);
  const s={w,tr,x:0,hold:0,paused:matchMedia('(prefers-reduced-motion: reduce)').matches,on:false,set:-1,hover:false};w._tale=s;
  const hold=ms=>{s.hold=Math.max(s.hold,performance.now()+ms)};
  ['pointerdown','touchstart','wheel'].forEach(ev=>w.addEventListener(ev,()=>hold(3500),{passive:true}));
  
  w.addEventListener('scroll',()=>{if(Math.abs(w.scrollLeft-s.set)>2){hold(3000);s.x=w.scrollLeft;
    if(w.scrollLeft<2&&!s.drag){const half=tr.scrollWidth/2;s.x=half;s.set=Math.round(half);w.scrollLeft=s.set}}},{passive:true});
  // drag with a mouse, like a finger
  w.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;s.drag={x:e.clientX,l:w.scrollLeft};w.classList.add('grab')});
  addEventListener('pointermove',e=>{if(!s.drag)return;w.scrollLeft=s.drag.l-(e.clientX-s.drag.x);hold(3000)});
  addEventListener('pointerup',()=>{if(s.drag){s.drag=null;w.classList.remove('grab')}});
  const ctl=w.parentNode.querySelector('.tale-ctl');
  if(ctl)ctl.addEventListener('click',e=>{const b=e.target.closest('[data-tale]');if(!b)return;const d=+b.dataset.tale;
    if(!d){s.paused=!s.paused;b.textContent=s.paused?'▶':'❚❚';b.setAttribute('aria-label',s.paused?'Play the story':'Pause the story');return}
    hold(4500);w.scrollBy({left:d*Math.min(300,w.clientWidth*.7),behavior:'smooth'})});
  if(s.paused&&ctl){const b=ctl.querySelector('[data-tale="0"]');b.textContent='▶';b.setAttribute('aria-label','Play the story')}
  new IntersectionObserver(([e])=>{s.on=e.isIntersecting;if(s.on){s.x=w.scrollLeft;kickTales()}}).observe(w);
  TALES.push(s);
}
function kickTales(){if(!taleRAF){taleT=performance.now();taleRAF=requestAnimationFrame(taleTick)}}
function taleTick(now){const dt=Math.min(64,now-taleT);taleT=now;let any=false;
  for(let i=TALES.length-1;i>=0;i--){const s=TALES[i];if(!s.w.isConnected){TALES.splice(i,1);continue}
    if(!s.on)continue;any=true;if(s.paused||s.hover||s.drag||now<s.hold)continue;
    const half=s.tr.scrollWidth/2;s.x+=taleSpeed()*dt/1000;if(s.x>=half)s.x-=half;
    s.set=Math.round(s.x);s.w.scrollLeft=s.set}
  taleRAF=any?requestAnimationFrame(taleTick):0}
function goBook(){const f=$('#bookForm',sheet);if(!f)return;f.scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>$('#bkName',sheet)?.focus({preventScroll:true}),650)}
function openTrip(id,{push=true,book=false}={}){
  const t=TRIPS.find(x=>x.id===id);if(!t)return;
  renderDest(t);
  drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
  if(push&&location.hash!=='#'+id){history.pushState({dest:id},'','#'+id);pushed=true}
  $('.close',sheet).focus({preventScroll:true});
  if(book)setTimeout(goBook,450);
}
function closeTrip({fromHistory=false}={}){
  if(!drawer.classList.contains('open'))return;
  drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');document.body.style.overflow='';
  if(!fromHistory){if(pushed){pushed=false;history.back()}else history.replaceState(null,'',location.pathname)}
}
function routeFromHash(){
  const id=location.hash.slice(1),t=TRIPS.find(x=>x.id===id);
  if(t){if(!drawer.classList.contains('open')||sheet.dataset.id!==id)openTrip(id,{push:false})}
  else closeTrip({fromHistory:true});
}
addEventListener('popstate',()=>{pushed=false;routeFromHash()});
drawer.addEventListener('click',e=>{
  if(e.target.closest('[data-close]'))return closeTrip();
  if(e.target.closest('[data-go-book]'))return goBook();
  const dp=e.target.closest('[data-dep]');if(dp){sheet._setDep&&sheet._setDep(+dp.dataset.dep);return}
  const p=e.target.closest('[data-pick]');if(p){if(sheet._setDep)sheet._setDep(+p.dataset.pick);return goBook()}
  const g=e.target.closest('[data-goto]');if(g){renderDest(TRIPS.find(x=>x.id===g.dataset.goto));history.replaceState({dest:g.dataset.goto},'','#'+g.dataset.goto);return}
  const s=e.target.closest('[data-save]');if(s){toggleBucket(s.dataset.save);s.textContent=bucketLabel(s.dataset.save)}
});
addEventListener('keydown',e=>e.key==='Escape'&&closeTrip());

/* ---------- misc ---------- */
/* ---------- place finder: "What's on your bucket list?" and "My bucket list" ---------- */
const finder=$('#finder'),finderInput=$('#finderInput'),finderList=$('#finderList');let finderMine=false;
function renderFinder(){
  const q=finderInput.value.trim().toLowerCase();
  let list=TRIPS.filter(t=>!q||[t.name,t.place,t.tag,MONTH_FULL[t.m],...t.cat,...((window.ROUTES||{})[t.id]?.stops||[]).map(s=>s[0])].join(' ').toLowerCase().includes(q));
  if(finderMine&&!q)list=list.filter(t=>wish.has(t.id));
  finderList.innerHTML=list.length?list.map(t=>`<li><button type="button" data-fly="${t.id}">${t.photos[0]?`<img src="${t.photos[0]}" alt="" loading="lazy">`:'<i></i>'}
    <span><b>${t.name}</b><small>${t.place} · ${esc(t.when)} · ${t.days} days</small></span>${wish.has(t.id)?'<em>On your list</em>':''}</button></li>`).join('')
   :`<li class="none">${finderMine&&!q?'Your bucket list is empty. Tap + on any place to drop it in.':'We’re not unbucketing that one yet. Try another place, month or mood.'}</li>`;
}
function openFinder(mine){finderMine=mine;finder.classList.toggle('mine',mine);finderInput.value='';$('label',finder).textContent=mine?'My bucket list':'Where do you wanna go?';renderFinder();finder.hidden=false;if(!mine)finderInput.focus({preventScroll:true})}
function closeFinder(){finder.hidden=true}
$('#pillBtn').addEventListener('click',()=>finder.hidden||finderMine?openFinder(false):closeFinder());
$('#wishBtn').addEventListener('click',()=>finder.hidden||!finderMine?openFinder(true):closeFinder());
finderInput.addEventListener('input',renderFinder);
finder.addEventListener('click',e=>{
  if(e.target===finder)return closeFinder();
  if(e.target.closest('[data-passport]'))return closeFinder();   // passport.js opens the passport
  const b=e.target.closest('[data-fly]');if(!b)return;closeFinder();closeTrip();
  scrollTo({top:0,behavior:'smooth'});if(window.mapFlyTo)setTimeout(()=>mapFlyTo(b.dataset.fly),scrollY>40?450:0);else openTrip(b.dataset.fly);
});
addEventListener('keydown',e=>{if(e.key==='Escape')closeFinder()});
$('#notify').addEventListener('submit',e=>{e.preventDefault();toast('Thanks! We’ll help you unbucket one ✈');e.target.reset()});
$('#yr').textContent=new Date().getFullYear();
renderCards();saveWish();
routeFromHash();
