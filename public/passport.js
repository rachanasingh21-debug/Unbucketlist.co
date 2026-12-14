/* ---------- My Unbucketed passport (client's idea, Dec 2026) ----------
   The bucket list is where you want to go; the passport is where you've been. After a trip, the host tells travellers:
   "go to unbucketlist.co/passport". There they pick the trip, add their best photo, say what they loved and why this photo is
   the one, and where to courier it: we print it as a fridge magnet and send it, on us. Their trip lands as a stamp in the passport.
   Ways in: the passport tab next to "My bucket list" (header bucket button), the little passport on the right edge below the map,
   the footer link, and /passport or #passport.
   Data (Firestore, see firestore.rules): memories/{id} = trip, first name, words, wall yes/no, approved (false until the team
   ticks it in the console) + memories/{id}/parts/{n} = the photo in pieces of up to 900 kB; magnets/{id} = name, phone, email and
   courier address, never readable from the website. The Unbucketed wall (home, above the footer) shows only approved memories. */
(function(){
const $=(s,r=document)=>r.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TR=typeof TRIPS!=='undefined'?TRIPS:[];
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dOf=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const monYear=s=>{const d=dOf(s);return `${MON[d.getMonth()]} ${d.getFullYear()}`};
const range=(a,b)=>{const x=dOf(a),y=dOf(b);return `${x.getDate()} ${MON[x.getMonth()]} – ${y.getDate()} ${MON[y.getMonth()]} ${y.getFullYear()}`};
const store={get(){try{return JSON.parse(localStorage.getItem('ubl-stamps')||'[]')}catch(e){return[]}},add(s){const a=store.get().filter(x=>!(x.id===s.id&&x.dep===s.dep));a.unshift(s);try{localStorage.setItem('ubl-stamps',JSON.stringify(a.slice(0,40)))}catch(e){}}};
const EMBLEM=`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" stroke-width="1.6"/><ellipse cx="24" cy="24" rx="9" ry="21" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M3.5 18h41M3.5 30h41M24 3v42" stroke="currentColor" stroke-width="1.2"/><path d="M24 12c-5 0-8 3.4-8 7.6 0 3.3 2.8 6 5.5 8l1.2 3h2.6l1.2-3c2.7-2 5.5-4.7 5.5-8C32 15.4 29 12 24 12z" fill="currentColor" opacity=".9"/><rect x="21.6" y="32" width="4.8" height="3.6" rx="1" fill="currentColor"/></svg>`;
const name=t=>t.short||t.name;

/* ---------- the passport ---------- */
const pp=document.createElement('div');pp.className='pp';pp.id='passport';pp.hidden=true;
pp.setAttribute('role','dialog');pp.setAttribute('aria-modal','true');pp.setAttribute('aria-label','My Unbucketed passport');
const deps=[];TR.forEach(t=>(t.deps||[]).forEach(d=>deps.push({t,d})));deps.sort((a,b)=>a.d.start<b.d.start?-1:1);
pp.innerHTML=`<div class="pp-book">
  <header class="pp-top"><span class="pp-emb">${EMBLEM}</span><div><small>Unbucketlist</small><b>Unbucketed passport</b></div><button type="button" class="pp-x" aria-label="Close">×</button></header>
  <section class="pp-page" data-page="home">
    <p class="pp-kick">Where you’ve been</p>
    <h2>Back from a trip? <em>Bring it home.</em></h2>
    <p class="pp-lead">Every trip you unbucket with us earns a stamp here. Send us your best photo from it and we’ll print it as a fridge magnet and courier it to you, on us.</p>
    <div class="pp-stamps" id="ppStamps"></div>
    <button type="button" class="btn pp-start">Stamp a trip &amp; get my magnet</button>
    <ol class="pp-how"><li><b>1</b>Pick your best photo</li><li><b>2</b>Tell us why it’s the one</li><li><b>3</b>We print it and courier it to you</li></ol>
  </section>
  <form class="pp-page" data-page="form" hidden novalidate>
    <p class="pp-kick">Visa page · Unbucketed</p>
    <h2>Your <em>magnet</em> moment</h2>
    <label class="pp-f"><span>Which trip did you unbucket?</span>
      <select name="trip" required><option value="">Choose your trip</option>${deps.map(({t,d})=>`<option value="${t.id}|${d.start}">${esc(t.name)} · ${range(d.start,d.end)}</option>`).join('')}</select></label>
    <label class="pp-photo"><input type="file" name="photo" accept="image/*" required>
      <span class="pp-pol"><img alt="" hidden><em><b>+</b>Your best photo from the trip</em><small class="pp-cap"></small></span></label>
    <p class="pp-note" id="ppPhotoNote" hidden></p>
    <label class="pp-f"><span>What did you love most about this trip?</span><textarea name="love" rows="3" maxlength="600" required placeholder="The people, a place, a taste, a moment…"></textarea></label>
    <label class="pp-f"><span>Why this photo? What makes it the one?</span><textarea name="why" rows="3" maxlength="600" required placeholder="What was happening, who was there, why you’ll never forget it"></textarea></label>
    <p class="pp-kick pp-sub">Where should we send your magnet?</p>
    <div class="pp-2"><label class="pp-f"><span>Your name (as booked)</span><input name="name" required maxlength="80" autocomplete="name"></label>
      <label class="pp-f"><span>Phone / WhatsApp</span><input name="phone" required type="tel" minlength="6" maxlength="20" autocomplete="tel" inputmode="tel"></label></div>
    <label class="pp-f"><span>Email <i>(optional)</i></span><input name="email" type="email" maxlength="120" autocomplete="email"></label>
    <label class="pp-f"><span>Address</span><input name="addr1" required maxlength="140" autocomplete="address-line1" placeholder="House, street"></label>
    <label class="pp-f"><span class="vh">Address line 2</span><input name="addr2" maxlength="140" autocomplete="address-line2" placeholder="Area, landmark (optional)"></label>
    <div class="pp-3"><label class="pp-f"><span>City</span><input name="city" required maxlength="60" autocomplete="address-level2"></label>
      <label class="pp-f"><span>State</span><input name="state" required maxlength="60" autocomplete="address-level1"></label>
      <label class="pp-f"><span>PIN code</span><input name="pin" required maxlength="10" inputmode="numeric" autocomplete="postal-code" pattern="[0-9 ]{5,10}"></label></div>
    <label class="pp-f"><span>Country</span><input name="country" required maxlength="60" value="India" autocomplete="country-name"></label>
    <label class="pp-chk"><input type="checkbox" name="wall"><span>Put my photo and words on the <b>Unbucketed wall</b> (first name only)</span></label>
    <label class="pp-chk"><input type="checkbox" name="ok" required><span>I agree to Unbucketlist keeping these details to print and send my magnet (<a href="/privacy#passport" target="_blank" rel="noopener">privacy</a>).</span></label>
    <p class="pp-err" id="ppErr" role="alert" hidden></p>
    <div class="pp-act"><button type="button" class="pp-back">‹ Back</button><button type="submit" class="btn">Stamp my passport</button></div>
  </form>
  <section class="pp-page" data-page="done" hidden>
    <div class="pp-win"><span class="pp-pol pp-pol-done"><img alt=""><small class="pp-cap"></small></span><span class="pp-stamp big" id="ppBig"></span></div>
    <h2 id="ppDoneH"></h2><p class="pp-lead" id="ppDoneP"></p>
    <button type="button" class="btn pp-home">See my passport</button>
  </section>
</div>`;
document.body.appendChild(pp);
const form=$('form',pp),pages=[...pp.querySelectorAll('.pp-page')];
const page=p=>{pages.forEach(x=>x.hidden=x.dataset.page!==p);$('.pp-book',pp).scrollTop=0};
function stampHTML(s,cls=''){return `<span class="pp-stamp ${cls}" style="--r:${s.r||-6}deg"><small>Unbucketed</small><b>${esc(s.name)}</b><small>${esc(s.when)}</small></span>`}
function renderStamps(){const a=store.get();
  $('#ppStamps').innerHTML=a.length?a.map(s=>stampHTML(s)).join(''):`<span class="pp-slot">Your first stamp lands here</span><span class="pp-slot"></span>`}
function open(p='home'){renderStamps();page(p);pp.hidden=false;document.body.classList.add('pp-on');setTimeout(()=>$('.pp-x',pp).focus({preventScroll:true}),50)}
function close(){pp.hidden=true;document.body.classList.remove('pp-on');if(location.hash==='#passport')history.replaceState(null,'',location.pathname==='/passport'?'/':location.pathname+location.search);else if(location.pathname==='/passport')history.replaceState(null,'','/'+location.search)}
window.openPassport=open;
$('.pp-x',pp).addEventListener('click',close);
pp.addEventListener('click',e=>{if(e.target===pp)close()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!pp.hidden)close()});
$('.pp-start',pp).addEventListener('click',()=>page('form'));
$('.pp-back',pp).addEventListener('click',()=>page('home'));
$('.pp-home',pp).addEventListener('click',()=>{form.reset();setPhoto(null);page('home');renderStamps()});

/* ---------- the photo: shrunk in the browser to 2048 px (plenty for a magnet), EXIF rotation applied ---------- */
let photo=null;
function setPhoto(p){photo=p;const img=$('.pp-photo img',pp);if(img.src)URL.revokeObjectURL(img.src);
  if(p){img.src=URL.createObjectURL(p.blob);img.hidden=false;$('.pp-photo',pp).classList.add('has')}else{img.removeAttribute('src');img.hidden=true;$('.pp-photo',pp).classList.remove('has')}}
async function shrink(file){
  let src;try{src=await createImageBitmap(file,{imageOrientation:'from-image'})}catch(e){src=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=URL.createObjectURL(file)})}
  const w=src.width,h=src.height,s=Math.min(1,2048/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);
  c.getContext('2d').drawImage(src,0,0,c.width,c.height);let q=.88,blob;
  do{blob=await new Promise(r=>c.toBlob(r,'image/jpeg',q));q-=.08}while(blob&&blob.size>2.4e6&&q>.5);
  if(!blob)throw new Error('encode');return {blob,w:c.width,h:c.height,orig:Math.max(w,h)}}
form.photo.addEventListener('change',async()=>{const f=form.photo.files[0],note=$('#ppPhotoNote');note.hidden=true;if(!f)return;
  if(!/^image\//.test(f.type)&&!/\.(jpe?g|png|webp|heic|heif)$/i.test(f.name)){note.textContent='That doesn’t look like a photo. Try a JPG or PNG.';note.hidden=false;return}
  try{const p=await shrink(f);setPhoto(p);if(p.orig<900){note.textContent='This photo is quite small, so the magnet may look soft. Have a bigger copy? You can still send this one.';note.hidden=false}}
  catch(e){setPhoto(null);note.textContent='We couldn’t open that photo. Try a JPG or PNG (on iPhone, share it as “Most compatible”).';note.hidden=false}});
const capTrip=()=>{const v=form.trip.value.split('|'),t=TR.find(x=>x.id===v[0]);pp.querySelectorAll('.pp-cap').forEach(c=>c.textContent=t?`${name(t)} · ${monYear(v[1])}`:'')};
form.trip.addEventListener('change',capTrip);

/* ---------- send ---------- */
const SDK='https://www.gstatic.com/firebasejs/10.14.1/';
let dbP=null;
function db(){const C=window.FIREBASE_CONFIG||{};if(!C.apiKey)return Promise.reject(new Error('preview'));
  return dbP||(dbP=Promise.all([import(SDK+'firebase-app.js'),import(SDK+'firebase-firestore.js')]).then(([A,F])=>({F,d:F.getFirestore(A.initializeApp(C))})))}
const PART=900000;
async function send(mem,mag,blob){
  if(window.__ppMock)return new Promise(r=>setTimeout(()=>r('mock'),900));
  const {F,d}=await db(),ref=F.doc(F.collection(d,'memories')),id=ref.id,bytes=new Uint8Array(await blob.arrayBuffer()),n=Math.ceil(bytes.length/PART);
  const b=F.writeBatch(d);
  b.set(ref,{...mem,parts:n,size:bytes.length,approved:false,at:F.serverTimestamp()});
  for(let i=0;i<n;i++)b.set(F.doc(d,'memories',id,'parts',String(i)),{b:F.Bytes.fromUint8Array(bytes.slice(i*PART,(i+1)*PART))});
  b.set(F.doc(d,'magnets',id),{...mag,place:mem.place,dep:mem.dep,status:'new',at:F.serverTimestamp()});
  await b.commit();return id}
form.addEventListener('submit',async e=>{e.preventDefault();const err=$('#ppErr');err.hidden=true;
  const bad=[...form.elements].find(x=>x.willValidate&&!x.checkValidity());
  if(bad||!photo){err.textContent=!photo?'Add your best photo from the trip.':bad.name==='ok'?'Please tick the box so we can keep your details to send the magnet.':`Please fill in “${bad.closest('label')?.querySelector('span')?.textContent||'this'}”.`;err.hidden=false;(bad||form.photo).focus();return}
  const [id,dep]=form.trip.value.split('|'),t=TR.find(x=>x.id===id),v=k=>form[k].value.trim(),first=v('name').split(/\s+/)[0];
  const mem={place:id,placeName:t.name,dep,first,love:v('love'),why:v('why'),wall:form.wall.checked,w:photo.w,h:photo.h};
  const mag={name:v('name'),phone:v('phone'),email:v('email'),addr1:v('addr1'),addr2:v('addr2'),city:v('city'),state:v('state'),pin:v('pin'),country:v('country')};
  const btn=$('button[type=submit]',form);btn.disabled=true;btn.textContent='Stamping…';
  try{await send(mem,mag,photo.blob)}
  catch(x){btn.disabled=false;btn.textContent='Stamp my passport';
    err.textContent=x.message==='preview'?'The passport is in preview: nothing has been sent yet. It goes live soon.':'We couldn’t send it just now. Check your connection and try again (nothing was saved).';err.hidden=false;return}
  btn.disabled=false;btn.textContent='Stamp my passport';
  const s={id,dep,name:name(t),when:monYear(dep),r:Math.round(Math.random()*16-8)};store.add(s);
  $('.pp-pol-done img',pp).src=URL.createObjectURL(photo.blob);capTrip();
  $('#ppBig').outerHTML=stampHTML(s,'big" id="ppBig');
  $('#ppDoneH').innerHTML=`Stamped, <em>${esc(first)}</em>!`;
  $('#ppDoneP').textContent=`${t.name} is in your passport. We’ll check your trip and courier your magnet to ${mag.city} within 2–3 weeks.`;
  page('done')});

/* ---------- ways in ---------- */
const tab=document.createElement('button');tab.type='button';tab.className='pp-tab';tab.setAttribute('aria-label','My Unbucketed passport: get a photo magnet of your trip');
tab.innerHTML=`<span class="pp-mini">${EMBLEM}<small>Passport</small></span>`;document.body.appendChild(tab);
tab.addEventListener('click',()=>open());
let tick=0;const sync=()=>{tick=0;const drawer=document.querySelector('.drawer.open');tab.classList.toggle('show',scrollY>innerHeight*.85&&!drawer&&pp.hidden)};
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(sync)},{passive:true});new MutationObserver(()=>{if(!tick)tick=requestAnimationFrame(sync)}).observe(document.body,{attributes:true,subtree:true,attributeFilter:['class','hidden']});
document.querySelectorAll('[data-passport]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();open()}));
const route=()=>{if(location.hash==='#passport'||location.pathname.replace(/\/$/,'')==='/passport')open()};
addEventListener('hashchange',route);route();

/* ---------- the Unbucketed wall: approved memories only (?wall=demo previews it with sample photos) ---------- */
const wall=document.getElementById('wall');
if(wall){let loaded=false;
  const card=(m,src)=>`<figure class="wl" style="--r:${(m.r||0)}deg"><span class="wl-pic"><img src="${src}" alt="${esc(m.first)}’s photo from ${esc(m.placeName)}" loading="lazy"></span>
    <figcaption><q>${esc(m.why)}</q><small><b>${esc(m.first)}</b> · ${esc(m.placeName)}${m.dep?` · ${monYear(m.dep)}`:''}</small></figcaption>${m.sample?'<i class="wl-sample">Sample</i>':''}</figure>`;
  async function load(){if(loaded)return;loaded=true;let demo=false;try{demo=new URLSearchParams(location.search).get('wall')==='demo'}catch(e){}
    const grid=$('.wall-grid',wall);
    if(demo){const Q=['The whole group went quiet when the clouds opened. Nobody wanted to be the first to talk.','Our host found this spot on day three. I still have the sand in my shoes.','Strangers on day one, family by the last dinner. This is the night it happened.','I said yes to the early start. Best decision of the trip.'],N=['Aanya','Rohan','Meera','Kabir'];
      grid.innerHTML=TR.slice(0,4).map((t,i)=>card({first:N[i],placeName:t.name,dep:t.start,why:Q[i],r:[-3,2,-1.5,3][i],sample:1},t.photos[0])).join('');wall.hidden=false;return}
    try{const {F,d}=await db(),q=await F.getDocs(F.query(F.collection(d,'memories'),F.where('approved','==',true),F.where('wall','==',true),F.limit(24)));
      const ms=q.docs.map(x=>({id:x.id,...x.data()})).filter(m=>m.wall).sort((a,b)=>(b.at?.seconds||0)-(a.at?.seconds||0));if(!ms.length)return;
      const html=await Promise.all(ms.map(async(m,i)=>{const ps=await Promise.all([...Array(m.parts).keys()].map(n=>F.getDoc(F.doc(d,'memories',m.id,'parts',String(n)))));
        const src=URL.createObjectURL(new Blob(ps.map(p=>p.data().b.toUint8Array()),{type:'image/jpeg'}));return card({...m,r:[-3,2,-1.5,3,-2,1.5][i%6]},src)}));
      grid.innerHTML=html.join('');wall.hidden=false}catch(e){}}
  new IntersectionObserver((en,o)=>{if(en.some(x=>x.isIntersecting)){o.disconnect();load()}},{rootMargin:'800px'}).observe(document.querySelector('footer')||wall)}
})();
