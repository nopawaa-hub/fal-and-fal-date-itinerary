const paths={
parking:'M8 21V4h6a5 5 0 1 1 0 10H8',
general:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
categoryBack:'M20 12H4m7-7-7 7 7 7',
coffee:'M3 9h14v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM17 10h2a3 3 0 0 1 0 6h-2M6 3v3m5-3v3m5-3v3',
heart:'M12 21 3 12C-2 4 8 0 12 7c4-7 14-3 9 5z',
bag:'M4 8h16l1 13H3zM8 10V6a4 4 0 0 1 8 0v4',
camera:'M3 7h5l2-3h4l2 3h5v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
film:'M3 5h18v14H3zM7 5v14M17 5v14M3 10h4m10 0h4M3 14h4m10 0h4',

trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7',
route:'M6 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6h11a4 4 0 0 1 0 8H7a3 3 0 1 0 3 3M17 13a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
calendar:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 14h2m4 0h2M8 17h2',
meter:'M3 18a10 10 0 1 1 18 0H3M12 15l5-6M6 12h1m5-6v1',
settings:'M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8zM13 15h4v4h-4z',
plus:'M12 5v14M5 12h14',x:'M5 5l14 14M5 19L19 5',edit:'M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4',
car:'M3 17v-6l3-6h12l3 6v6H3M3 11h18M6 14h1m10 0h1M5 17v2m14-2v2',
bed:'M2 19V6m0 10h20v3m0-3v-5q0-2-3-2h-8v7M2 12h9M5 8h3v4',
food:'M4 3v6q0 4 6 1V3M7 3v18M19 21V3q-5 1-5 11h5',
play:'M8 6h8q4-1 5 6l1 6q-1 4-6-2H8q-5 6-6 2l1-6q1-7 5-6M6 11h4m-2-2v4m7-2h.1m2-2h.1',
moon:'M20 16A10 10 0 0 1 8 3a10 10 0 1 0 12 13',
pin:'M12 22S4 14 4 10a8 8 0 1 1 16 0q0 4-8 12M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
fuel:'M3 21V4h11v17M2 21h13M3 11h11m0 2q3-1 3 2v2a2 2 0 0 0 4 0V8l-4-4',
leaf:'M3 21L15 9M6 18Q-2 5 20 3q2 20-14 15',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',check:'M4 12l5 5L20 6'}
const I=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`,$=id=>document.getElementById(id),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
$('settingsBtn').innerHTML=I('settings')+' Settings'
const places=[
['Suria Pantai','Pantai Dalam',3.102,101.665,'Confirm the handover bay with your host. Use an assigned or visitor space.'],
['1 Utama','Bandar Utama',3.15,101.616,'Use the mall car park and stay parked for lunch and GAMEON.'],
['The Waterfront, Desa ParkCity','Desa ParkCity',3.186,101.627,'Use the Waterfront car park. Walk between the lake and dinner.'],
['SkyAvenue, Genting Highlands','Genting Highlands',3.424,101.795,'Follow signs to resort parking near SkyAvenue. Note the level and lift lobby.'],
['Mid Valley Megamall','Mid Valley',3.118,101.677,'Use mall parking. Photograph the zone and pillar number.'],
['IOI City Mall','Putrajaya',2.97,101.714,'Use the mall car park. Check the directory for the rink or District 21 before choosing a lift.'],
['Anjung Floria','Putrajaya',2.907,101.681,'Look for signed event parking and check garden access before leaving the mall.'],
['Pavilion Kuala Lumpur','Bukit Bintang',3.149,101.714,'Use Pavilion parking. Keep the same bay for lunch and shopping.'],
['Suria KLCC','KLCC',3.158,101.712,'Park under KLCC. Walk to Saloma Link and back if convenient.'],
['Saloma Link','KLCC',3.163,101.709,'Leave the car at KLCC and walk. Allow time to walk back.'],
['Petrol station near Suria Pantai','Pantai Dalam',3.109,101.67,'Choose a nearby station in Maps and keep the receipt.'],
['Central Market Kuala Lumpur','Chinatown',3.145,101.695,'Check the signed car park near the market. Explore on foot.'],
['Batu Caves','Gombak',3.237,101.684,'Follow signs to the temple car park.'],
['Perdana Botanical Gardens','Lake Gardens',3.143,101.684,'Choose a signed lot close to your preferred garden entrance.'],
['The Exchange TRX','Bukit Bintang',3.142,101.719,'Use the mall basement and record the lift lobby.']]
const seed=[
[[330,0,390,'Arrive & rest','bed','Arrive in KL around 5–6 AM. Rest before pickup.',1],[720,0,20,'Rental car pickup','car','Collect the Bezza and record the odometer.',1],[780,1,60,'Lunch at 1 Utama','food'],[840,1,130,'GAMEON racing','play'],[1020,2,90,'Lakeside stroll','leaf'],[1110,2,180,'Dinner & rest','food'],[1290,3,75,'Genting Highlands','moon','Leave 9–10 PM. Enjoy the view and check what’s still open. Only drive back when rested.'],[0,0,0,'Back to Suria Pantai','bed','',1]],
[[600,0,30,'Slow morning','bed','Start later if you need more rest.',1],[660,4,95,'BBQ Town','food'],[810,5,30,'Explore IOI City Mall','pin'],[840,5,135,'Ice skating or District 21','play'],[1020,6,90,'Anjung Floria','leaf'],[1140,6,120,'Dinner nearby','food'],[0,0,0,'Back to Suria Pantai','bed','',1]],
[[660,0,15,'Get ready','bed','',1],[720,7,120,'Hot Crush','food'],[840,7,80,'Shopping & photobooth','play'],[960,8,180,'KLCC & the park','leaf'],[1140,8,45,'Dinner at KLCC','food'],[1200,9,105,'Saloma Link','moon','Walk back to your car at KLCC before leaving.'],[0,0,0,'Back to Suria Pantai','bed','',1]],
[[540,0,90,'Breakfast nearby','food','Walk from your stay.',1],[660,10,25,'Refuel & prepare car','fuel'],[720,0,0,'Rental car return','car','Return the Bezza by noon. Take final photos.',1]]]
const initial={days:seed.map(a=>a.map(([t,p,d,n,k,note='',lock=0])=>({t,p,d,n,k,note,lock}))),extra:[],eff:15,actual:['','','']}
const shared=location.hash.startsWith('#trip='), publicTrip='https://nopawaa-hub.github.io/fal-and-fal-date-itinerary/'
let tripKey, ticket, revision=0, dirty=false, syncing=false, syncConflict=false, sharedKeys={}, changeNo=0
const hex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')
async function unlock(secret){
 if(!/^[a-f0-9]{64}$/.test(secret))throw Error('Invalid link')
 const bytes=Uint8Array.from(secret.match(/../g),v=>parseInt(v,16))
 ticket=hex(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)))
 tripKey=await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['encrypt','decrypt'])
}
async function seal(value){
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv},tripKey,new TextEncoder().encode(JSON.stringify(value)))
 return btoa(Array.from([...iv,...new Uint8Array(encrypted)],v=>String.fromCharCode(v)).join(''))
}
async function unseal(data){
 const bytes=Uint8Array.from(atob(data),s=>s.charCodeAt(0))
 return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},tripKey,bytes.slice(12))))
}
async function rpc(expected,body=null){
 const res=await fetch('https://bfftdxvgdzjatdrcxmfl.supabase.co/rest/v1/rpc/fal_sync',{method:'POST',headers:{apikey:'sb_publishable_Ndg5YKPDYdaAl8GsdX0NIQ_jNm38JAD','Content-Type':'application/json'},body:JSON.stringify({ticket,expected,body}),signal:AbortSignal.timeout(12000),cache:'no-store',referrerPolicy:'no-referrer'})
 if(!res.ok)throw Error('Sync failed')
 return res.json()
}
function sharePanel(){
 return '<section class=sharing><strong>Shared itinerary</strong><p>Anyone with this link can read and edit the trip without signing in. Keep it private.</p>'+(shared?'<button class=outline type=button onclick="copyTrip(this)">Copy shared link</button>':'<label><input type=checkbox name=shareKeys style="width:auto"> Include saved map keys</label><p>Anyone with the link can also use and retrieve included keys. Leave unchecked to keep them on this device.</p><button type=button class=outline onclick="createTrip(this)">Create shared link</button>')+'<p role=status class=shareMsg></p></section>'
}
async function createTrip(btn){
 btn.disabled=true
 const msg=btn.parentElement.querySelector('.shareMsg')
 msg.textContent='Creating a shared copy…'
 try{
  const secret=hex(crypto.getRandomValues(new Uint8Array(32)))
  await unlock(secret)
  const keys=btn.form.elements.shareKeys.checked?{[keyName]:localStorage.getItem(keyName),[geoKey]:localStorage.getItem(geoKey)}:{}
  const result=await rpc(0,await seal({state,keys}))
  if(result.rev!==1)throw Error()
  const url=publicTrip+'#trip='+secret
  btn.dataset.url=url;btn.textContent='Copy shared link';btn.onclick=()=>copyTrip(btn)
  const a=document.createElement('a');a.textContent='Open shared trip';a.href=url;a.rel='noreferrer';btn.after(a)
  msg.textContent='Copy this link before closing. Open it on both phones. The original stays local.'
 }catch{msg.textContent='Could not create a link. Check your connection and retry.'}
 finally{btn.disabled=false}
}
async function copyTrip(btn){
 const url=btn.dataset.url||publicTrip+location.hash
 try{await navigator.clipboard.writeText(url);btn.textContent='Link copied'}catch{prompt('Copy this private trip link',url)}
}
function syncStatus(message){
 const strip=$('syncStrip'),ok=message.endsWith('· Synced'),busy=/Saving|Opening/.test(message)
 $('save').hidden=true
 strip.dataset.status=ok?'ok':busy?'busy':'alert'
 strip.title=message
 $('syncMessage').textContent=ok?'Synced':busy?message.split(' ')[0].replace('Opening','Opening…'):'Check sync'
 $('syncNotice').textContent=ok||busy?'':message
}
function installTrip(data){
 const next=data.state
 if(!Array.isArray(next.days)||next.days.length!==4||!Array.isArray(next.extra)||!Array.isArray(next.actual))throw Error()
 if(!Number.isFinite(next.eff)||next.eff<=0||next.actual.length!==3||next.actual.some(v=>v!==''&&!Number.isFinite(+v)))throw Error()
 next.actual=next.actual.map(v=>v===''?'':+v)
 for(const place of next.extra)if(!Array.isArray(place)||typeof place[0]!=='string'||typeof place[1]!=='string'||place.slice(2,4).some(v=>v!==null&&!Number.isFinite(v)))throw Error()
 for(const list of next.days)for(const stop of list){
  if(!Number.isInteger(stop.p)||stop.p<0||stop.p>=15+next.extra.length||!Number.isFinite(stop.t)||!Number.isFinite(stop.d))throw Error()
  if(typeof stop.k!=='string'||!Object.hasOwn(activityIcons,stop.k))stop.k='pin'
 }
 state=next;sharedKeys=data.keys||{};places.length=15;places.push(...state.extra);expirePlaceCoordinates();clearUndo();render()
}
async function syncTrip(){
 if(!shared||syncing||syncConflict||!tripKey)return
 syncing=true
 const writing=dirty,version=changeNo
 try{
  const result=await rpc(revision,writing?await seal({state,keys:sharedKeys}):null)
  if(result.conflict){syncConflict=true;syncStatus('Another edit arrived. Choose which version to keep.');$('resolveSync').hidden=false;return}
  if(result.missing){syncConflict=true;syncStatus('Trip not found. Check the full link.');return}
  if(!result.rev)throw Error()
  if(writing){revision=result.rev;if(version===changeNo)dirty=false}
  else if(result.body){
   const data=await unseal(result.body)
   if(dirty||modal.open||document.querySelector('.liftPreview'))return
   installTrip(data);revision=result.rev
   $('content').inert=false;$('settingsBtn').disabled=false
  }
  syncStatus(dirty?'Saving…':'Shared trip · Synced')
 }catch{syncStatus(dirty?'Unsaved changes · Keep open to retry':'Shared trip unavailable · Retrying…')}
 finally{syncing=false;if(version!==changeNo&&dirty)void syncTrip()}
}
async function resolveTrip(local){
 if(!confirm(local?'Replace the other edit with your current itinerary?':'Discard your unsaved edits and load the shared version?'))return
 try{
  const current=await rpc(0)
  if(!current.body)throw Error()
  if(!local){installTrip(await unseal(current.body));dirty=false}
  revision=current.rev;syncConflict=false;$('resolveSync').hidden=true;void syncTrip()
 }catch{syncStatus('Could not resolve. Try again when connected.')}
}
async function openShared(){
 $('content').inert=true;$('settingsBtn').disabled=true
 $('tabs').before(Object.assign(document.createElement('div'),{id:'syncNotice',role:'alert'}))
 document.body.append(Object.assign(document.createElement('button'),{id:'syncStrip',type:'button',onclick(){this.classList.toggle('revealed')},innerHTML:'<span id=syncMessage role=status></span>'}))
 $('tabs').before(Object.assign(document.createElement('div'),{innerHTML:'<div id=resolveSync hidden><button onclick="resolveTrip(false)">Load shared</button><button onclick="resolveTrip(true)">Keep mine</button></div>'}))
 syncStatus('Opening shared itinerary…')
 try{await unlock(location.hash.slice(6))}catch{syncStatus('Incomplete link. Reopen the full shared link.');return}
 await syncTrip()
 setInterval(()=>{if(!document.hidden||dirty)void syncTrip()},10000)
 window.addEventListener('offline',()=>{if(!syncConflict)syncStatus('Offline · Keep open to retry')})
 window.addEventListener('online',syncTrip)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)void syncTrip()})
 window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}})
}
window.addEventListener('hashchange',()=>location.reload())

let state=shared?structuredClone(initial):JSON.parse(localStorage.getItem('kl27v1')||'null')||structuredClone(initial),day=0,page=0,plans,km,tot
// Keep the user's itinerary labels and place IDs; expire provider-supplied coordinates.
function expirePlaceCoordinates(){
 let changed=false
 for(const place of state.extra)if(place[5]?.until&&Date.now()>=place[5].until&&(place[2]!==null||place[3]!==null)){place[2]=place[3]=null;changed=true}
 if(changed&&!shared)try{localStorage.setItem('kl27v1',JSON.stringify(state))}catch{}
}
let migratedPlaces=false
for(const place of state.extra)if(place[5]?.id){place[5]={until:place[5].until};migratedPlaces=true}
if(migratedPlaces)try{localStorage.setItem('kl27v1',JSON.stringify(state))}catch{}
expirePlaceCoordinates()
places.push(...state.extra)
const days=['Tuesday','Wednesday','Thursday','Friday'],time=m=>((Math.floor(m/60)%12)||12)+':'+String(m%60).padStart(2,'0')+(m%1440<720?' AM':' PM'),dur=m=>[m>=60?Math.floor(m/60)+'h':'',m%60?m%60+'m':''].join(' ').trim(),lit=k=>(k/state.eff).toFixed(1)
const legs={'0-1':[15,35],'1-2':[8,25],'2-3':[53,75],'0-3':[61,85],'0-4':[6,25],'4-5':[26,45],'5-6':[12,25],'0-6':[31,50],'0-7':[13,40],'7-8':[2,20],'0-8':[11,35],'0-10':[2,10]}
function leg(a,b){
if(a===b)return [0,0]
let l=legs[[Math.min(a,b),Math.max(a,b)].join('-')]
if(l)return l
if(!hasCoords(a)||!hasCoords(b))return [0,0]
let A=places[a],B=places[b],dist=Math.ceil(Math.hypot(A[2]-B[2],A[3]-B[3])*111*([a,b].includes(3)?1.58:1.4))+1
return [dist,Math.ceil((dist*(dist>25?1.35:2.3)+10)/5)*5]}
const isPickup=s=>s?.lock&&(s.eventType==='pickup'||(!s.eventType&&s.n==='Rental car pickup'))
const isEnd=s=>s?.lock&&(s.eventType==='return'||(!s.eventType&&(s.n==='Rental car return'||(!s.t&&s.d===0))))
const movable=s=>!isEnd(s)
function fmtKm(k){return +(Math.round(k*1000)/1000).toFixed(3)}
function driveMinutes(a){return Math.ceil(a.reduce((total,s)=>total+s.driveSeconds,0)/60)}
function plan(list,j){
 const base=timeline(list,j,[])
 const data=driveSections(base).flatMap(sec=>roadResults.get(routeBody(sec))?.legs||Array(sec.ids.length-1).fill(null))
 return data.some(Boolean)?timeline(list,j,data):base
}
function timeline(list,j,data){
let idx=0
let end=0,car=j===0?(list[0]?.p??0):(state.days[j-1].at(-1)?.p??0),walk=false
const pickup=j===0?list.findIndex(isPickup):-1
return list.map((s,i)=>{
let foot=s.p===9&&car===8,[k,m]=foot?[0,15]:leg(car,s.p)
let road=!foot&&car!==s.p?data[idx++]:null
if(road){k=road.meters/1000;m=Math.ceil(road.seconds/60)}
let driveSeconds=road?road.seconds:k?m*60:0
if(walk&&!foot)m+=15
let beforePickup=pickup>=0&&i<=pickup
let start=Math.max(end,s.t||0),depart=start
if(s.p!==3&&!foot&&s.t)depart=Math.max(end,s.t-m)
else if(foot&&s.t)depart=Math.max(end,s.t-m)
if(j===3&&isEnd(s))depart=end
let target=s.returnTarget
if(isEnd(s)&&target!=null)depart=Math.max(end,target-(s.returnMode==='leave'?0:m))
let arrival=isEnd(s)&&target!=null?depart+m:Math.max(s.t||0,depart+m),win=Math.min(2,Math.max(0,j-(depart<720?1:0))),from=car
if(j===0&&depart<720)beforePickup=true
if(!foot)car=s.p
walk=foot;end=s.p===3&&s.tripSpan!=null?Math.max(arrival,depart+s.tripSpan):arrival+s.d
return {...s,j,beforePickup,kms:beforePickup?0:k,routed:!!road,driveSeconds:beforePickup?0:driveSeconds,m,depart,arrival,end,win,from,foot,i}
})}
function calc(){km=[0,0,0];plans=state.days.map(plan);plans.flat().forEach(s=>km[s.win]+=Math.round(s.kms*1000));tot=km.reduce((a,b)=>a+b,0)/1000;km=km.map(m=>m/1000)}
function save(){expirePlaceCoordinates();if(shared){dirty=true;changeNo++;syncStatus("Saving…");render();void syncTrip();return}try{localStorage.setItem('kl27v1',JSON.stringify(state))}catch{$('save').textContent='Storage unavailable · edits last until reload'}render()}
function bar(name,k,cap){return `<div class="row between stat"><span>${name}</span><span><b>${k}</b> / ${cap} km</span></div><div class=bar><div style="width:${Math.min(100,k/cap*100)}%;background:${k>cap?'#9e4356':k>=cap*.9?'#d29324':''}"></div></div>`}
const destination=p=>p>=15&&hasCoords(p)?places[p].slice(2,4).join(','):places[p][0]+', Malaysia'
const maps=s=>`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(namedPoint(s.from))}&destination=${encodeURIComponent(namedPoint(s.p))}&travelmode=${s.foot?'walking':'driving'}`
const title=(t,b='')=>`<div class="row between line"><h2>${t}</h2>${b}</div>`
const editBtn=s=>`<div class=stopActions><button type=button class=icon aria-label="Edit ${esc(s.n)}" onclick="edit(${s.i})">${I('edit')}</button><button type=button class="icon deleteStop" title="Delete stop" aria-label="Delete ${esc(s.n)}" onclick="removeStop(${s.i})">${I('trash')}</button></div>`
function field(label,value){return value?`<div class="field"><span>${label}</span><div>${value}</div></div>`:''}
function detailsFor(s,parking=false){
return field('Activity',esc(s.n))+field('Location',esc([places[s.p][0],s.inside].filter(Boolean).join(' · ')))+field('Notes',esc(s.note||''))+(parking?field('Parking',esc(places[s.p][4]||'')):'')
}
const dailyCap=200
function dayName(i){return 'Day '+(i+1)+' · '+(5+i)+'–'+(6+i)+' Jan'}
function mileageFold(content,scope,values){
 const remaining=values.map((k,i)=>`<div class="row between"><span>Day ${i+1}</span><b class="${k>dailyCap?'red':''}">${fmtKm(Math.abs(dailyCap-k))} km ${k>dailyCap?'over limit':'remaining'}</b></div>`).join('')
 const expanded=document.getElementById(scope)?.open
 return `<details class="mileageFold" id="${scope}" ${expanded?'open':''}><summary>Details ${chevron}</summary><div class="mileageBody"><div class="remainingRows">${remaining}</div>${content}</div></details>`
}
function dailySummary(values){
return values.map((value,i)=>bar(dayName(i),value,dailyCap)).join('')
}
function dailyWarnings(values){
return values.map((value,i)=>{
 if(value<dailyCap)return ''
 const delta=fmtKm(value-dailyCap)
 return '<p class="danger dailyAlert">'+dayName(i)+' · '+(state.actual[i]===''?'Estimated':'Logged')+' '+value+' km · '+(delta?delta+' km over the daily limit':'Daily limit reached')+'</p>'
}).join('')
}
const categories=['Food','Snacks','Accommodation','Parking','Tolls','Activities','Shopping','Car rental','Other']
const rm=n=>'RM '+(n/100).toFixed(2)
const cents=n=>Math.round(+n*100)
const rate=()=>Number.isSafeInteger(state.rate)&&state.rate>0?state.rate:199
const petrol=k=>Math.round(k/state.eff*rate())
const amount=n=>Number.isSafeInteger(n)&&n>=0?n:0
function moneyField(label,name,value,required=false,tip=''){
 if(tip)return '<div class="helpLine">'+moneyField(label,name,value,required)+tip+'</div>'
 return `<label>${label}<input name="${name}" type=number inputmode=decimal min="${required?0.01:0}" max=999999 step=0.01 placeholder="0.00" value="${value?(value/100).toFixed(2):''}" ${required?'required':''}></label>`
}
function itemsOf(s){
 if(Array.isArray(s.items))return s.items.filter(x=>typeof x?.name==='string'&&amount(x.price)>0)
 return categories.map(name=>({name,price:amount(s.costs?.[name])})).filter(x=>x.price)
}
const subtotal=s=>itemsOf(s).reduce((n,x)=>n+x.price,0)
function categoryRows(stops,row){
 const groups=new Map()
 for(const stop of stops)for(const x of itemsOf(stop)){
  if(!groups.has(x.name))groups.set(x.name,[])
  groups.get(x.name).push(x.label||stop.n?{label:x.label||stop.n,price:x.price}:x)
 }
 return Array.from(groups,([name,list])=>row(categoryBadge(iconFor(name))+esc(name),list.reduce((n,x)=>n+x.price,0))+
 list.map(x=>`<div class=receiptLine><span>${esc(x.label||name)}</span><span>${rm(x.price)}</span></div>`).join('')).join('')
}
function iconFor(name){
 const i=categories.indexOf(name)
 if(i>=0)return i
 const x=state.days.flat().flatMap(itemsOf).concat(customExpenses()).find(x=>x.name===name&&Number.isInteger(x.icon))
 return x?.icon??-1
}
const budgetIcons=[
 ['food','#82b84e'],['coffee','#db9752'],['bed','#6088cf'],
 ['parking','#4aa9bd'],['route','#b98062'],['play','#9967d9'],
 ['bag','#de669e'],['car','#449c99'],['general','#84909f']
]
function categoryBadge(index){
 const [icon,color]=index==='new'?['plus','#577b44']:budgetIcons[index]||['heart','#bd6485']
 return `<span class=categoryBadge style="--badge:${color}">${I(icon)}</span>`
}
function chooseBudgetCategory(choices,field,custom,trigger){
 const sheet=document.createElement('dialog')
 sheet.className='budgetPicker'
 sheet.setAttribute('aria-labelledby','categoryHeading')
 const tile=(key,name)=>`<label class=categoryTile><input type=radio name=pick value="${key}" aria-label="${esc(name)}" ${field.value===String(key)?'checked':''}>
 ${categoryBadge(key==='new'?key:iconFor(name))}<span class=categoryTick>${I('check')}</span><span class=categoryText>${esc(name==='Accommodation'?'Stay':name)}</span></label>`
 sheet.innerHTML=`<form><div class="row categoryHeading"><button type=button aria-label="Back" class=icon>${I('categoryBack')}</button><h2 id=categoryHeading>Category</h2></div>
 <div class=categoryScroll><div class=categoryGrid role=radiogroup aria-label="Budget category">${choices.map((name,i)=>tile(i,name)).join('')}${tile('new','Custom')}</div>
 <div class=categoryNew hidden><label>Category name<input name=customName maxlength=50 placeholder="e.g. Photo booth"></label><div class=iconShelf role=radiogroup aria-label="Category icon">${budgetIcons.map(([k],n)=>`<label><input type=radio name=badge value="${n}" aria-label="${categories[n]}" ${n===+(trigger.dataset.icon||0)?'checked':''}>${categoryBadge(n)}</label>`).join('')}</div></div></div>
 <button class="solid full" type=submit>Done</button></form>`
 document.body.append(sheet)
 const form=sheet.querySelector('form'),input=form.elements.customName,extra=sheet.querySelector('.categoryNew')
 input.value=custom.value
 function sync(){
  extra.hidden=form.elements.pick.value!=='new'
  input.required=!extra.hidden
  input.setCustomValidity('')
 }
 sync()
 input.oninput=()=>input.setCustomValidity('')
 form.onchange=e=>{if(e.target.name==='pick'){sync();if(!extra.hidden){input.focus();input.scrollIntoView({block:'nearest'})}}}
 sheet.querySelector('.icon').onclick=()=>sheet.close()
 sheet.onclose=()=>{sheet.remove();trigger.focus({preventScroll:true})}
 form.onsubmit=e=>{
  e.preventDefault()
  let key=form.elements.pick.value
  if(key==='new'){
   const name=input.value.trim()
   if(!name){input.setCustomValidity('Enter a category name.');input.reportValidity();return}
   const existing=choices.indexOf(name)
   if(existing>=0)key=String(existing)
   custom.value=name
  }
  field.value=key
  trigger.dataset.icon=key==='new'?form.elements.badge.value:iconFor(choices[key])
  trigger.innerHTML=categoryBadge(+trigger.dataset.icon)+'<span>'+esc(key==='new'?custom.value:choices[key])+'</span>'+chevron
  sheet.close()
 }
 sheet.showModal()
 sheet.querySelector('input:checked').closest('label').scrollIntoView({block:'nearest'})
}
function customExpenses(){
 return itemsOf({items:state.customExpenses||[]}).filter(x=>typeof x.label==='string'&&(x.scope==='trip'||[0,1,2,3].includes(x.scope)))
}
function expenseRow(x,i,j){
 const label=x.label||x.name
 return `<div class=expenseRow>
 <button type=button class=expense onclick="editCosts(${i},${j})">${categoryBadge(iconFor(x.name))}<span>${esc(label)}${x.label?'<small>'+esc(x.name)+'</small>':''}</span><strong>${rm(x.price)}</strong>${I('edit')}</button>
 <button type=button class="icon expenseDelete" aria-label="Delete ${esc(label)} · ${rm(x.price)}" onclick="deleteExpense(${i},${j})">${I('trash')}</button></div>`
}
function deleteExpense(i,j){
 const stop=i===-1?null:state.days[day][i]
 if(i!==-1&&!stop)return
 const list=stop?itemsOf(stop):customExpenses(),item=list[j]
 if(!item)return
 const label=stop?item.name:item.label
 const context=stop?stop.n:item.scope==='trip'?'Whole trip':(5+item.scope)+' Jan'
 show('Delete budget item?',`<p><b>${esc(label)} · ${rm(item.price)}</b></p><p class=note>${esc(context)}</p>
 <button type=button class="outline full" onclick="dismissEditor()">Cancel</button>`,()=>{
  list.splice(j,1)
  if(stop){stop.items=list;delete stop.costs}
  else state.customExpenses=list
 })
 const submit=modal.querySelector('form .solid')
 submit.textContent='Delete item'
 submit.classList.add('confirmExpenseDelete')
}
function editCosts(i,j=-1){
 const independent=i===-1,extra=customExpenses()
 const s=independent?null:state.days[day][i],items=independent?extra:itemsOf(s),item=items[j]
 function commit(){if(independent)state.customExpenses=items;else{s.items=items;delete s.costs}}
 const choices=[...new Set([...categories,...state.days.flat().flatMap(itemsOf).concat(extra).map(x=>x.name)])]
 const selected=item?choices.indexOf(item.name):0
 const heading=independent?(item?'Edit custom budget':'Add custom budget'):(item?'Edit budget item':'Add budget')
 const intro=independent?`<label>Expense name<input name=label required maxlength=80 placeholder="e.g. Bus tickets" value="${esc(item?.label||'')}"></label>
 <details class=scopeChoice><summary>${item?.scope==='trip'?'Whole trip':(5+(item?.scope??day))+' Jan'} · Change</summary><label>Count toward<select name=scope onchange="this.closest('details').querySelector('summary').textContent=this.selectedOptions[0].textContent">${[0,1,2,3,'trip'].map(k=>`<option value="${k}" ${(item?.scope??day)===k?'selected':''}>${k==='trip'?'Whole trip · 5–8 Jan':days[k]+', '+(5+k)+' Jan'}</option>`).join('')}</select></label></details>`:`<strong>${esc(s.n)}</strong><label>Item name (optional)<input name=label maxlength=80 placeholder="${esc(s.n)}" value="${esc(item?.label||'')}"></label>`
 show(heading,`${intro}
 <input type=hidden name=kind value="${selected}"><input type=hidden name=custom>
 <label for=pickBudgetCategory>Category</label>
 <button type=button class="outline full categoryTrigger" id=pickBudgetCategory aria-haspopup=dialog>${categoryBadge(iconFor(choices[selected]))}<span>${esc(choices[selected])}</span>${chevron}</button>
 ${moneyField('Price (RM)','price',item?.price,true)}
 ${item?'<button class="red outline full" type=button id=deleteItem>Remove item</button>':''}`,v=>{
 const name=v.kind==='new'?v.custom.trim():choices[+v.kind]
 if(!name)return fail('Enter a category name.')
 const entry={name,price:cents(v.price)}
 if(!independent&&v.label?.trim())entry.label=v.label.trim()
 if(!categories.includes(name))entry.icon=v.kind==='new'?Number(trigger.dataset.icon):iconFor(name)
 if(independent){
  entry.label=v.label.trim()
  if(!entry.label)return fail('Enter an expense name.')
  entry.scope=v.scope==='trip'?'trip':Number(v.scope)
  if(entry.scope!=='trip')day=entry.scope
 }
 items.splice(item?j:items.length,item?1:0,entry)
 if(s)openBudgets.add(s)
 commit()
 })
 const trigger=$('pickBudgetCategory'),fields=modal.querySelector('form').elements
 trigger.onclick=()=>chooseBudgetCategory(choices,fields.kind,fields.custom,trigger)
 if(item)$('deleteItem').onclick=()=>{items.splice(j,1);commit();dismissEditor();save()}
}
const openBudgets=new WeakSet()
function toggleBudget(button,i){
 const stop=state.days[day][i],panel=$(button.getAttribute('aria-controls'))
 const open=button.getAttribute('aria-expanded')!=='true'
 if(open)openBudgets.add(stop)
 else openBudgets.delete(stop)
 button.setAttribute('aria-expanded',String(open))
 panel.inert=!open
}
function costList(s,i){
 const items=itemsOf(s),open=openBudgets.has(s),id='expenses-'+day+'-'+i
 return `<div class=expenseGroup>
 <div class=budgetHeader>
 <button type=button class=costStop onclick="toggleBudget(this,${i})" aria-controls="${id}" aria-expanded="${open}"><i class="badge ${s.k}">${I(s.k)}</i><span>${esc(s.n)}<small>${esc(places[s.p][0])}</small></span><b>${rm(subtotal(s))}</b>${chevron}</button>
 <button type=button class=stopPlus onclick="editCosts(${i})" aria-label="Add expense at ${esc(s.n)}">${I('plus')}</button>
 </div>
 <div class=stopExpenses id="${id}" ${open?'':'inert'}><div>${items.length?items.map((x,j)=>expenseRow(x,i,j)).join(''):'<p class=note>No expenses yet. Tap + to add one.</p>'}</div></div></div>`
}
function editLimit(){
 show('Trip budget',moneyField('Total, including fuel (RM)','limit',amount(state.limit),false,tripHelp('Removing a limit','Leave the amount blank and save.')),v=>state.limit=cents(v.limit))
}
function editFuel(){
 show('Fuel estimate',moneyField('Petrol price (RM/L)','rate',rate(),true,tripHelp('Fuel price',`<p>BUDI95 default is RM 1.99/L for eligible drivers. Adjust if your price differs.</p>`))+`<label>Fuel economy (km/L)<input type=number name=eff required min=1 max=60 step=0.1 value="${state.eff}"></label>`,v=>{state.eff=+v.eff;state.rate=cents(v.rate)})
}
// Split each noon-to-noon log across its itinerary dates by planned driving distance.
function fuelByDate(actual){
 const distances=plans.map(()=>0),estimated=plans.map(()=>false)
 actual.forEach((value,i)=>{
  const shares=plans.map(list=>list.reduce((n,s)=>n+(s.win===i?s.kms:0),0))
  const planned=shares.reduce((a,b)=>a+b,0)
  shares.forEach((km,j)=>{
   const fraction=planned?km/planned:Number(i===j)
   distances[j]+=value*fraction
   if(state.actual[i]!==''&&fraction>0)estimated[j]=true
  })
 })
 let cumulative=0,previous=0
 return distances.map((km,j)=>{
  cumulative+=km
  const running=petrol(fmtKm(cumulative)),price=running-previous
  previous=running
  return {km:fmtKm(km),price,estimated:estimated[j]}
 })
}
function driveFigures(k,minutes=null){
 return `<div class="driveFigures">
 <span>Distance<b>${fmtKm(k)} km</b></span>
 <span class=fuelChip>Fuel<b>${lit(k)} L</b></span>
 <span class=priceChip>Est. cost<b>${rm(petrol(k))}</b></span>
 ${minutes===null?'':'<span class=timeChip>Drive time<b>'+(dur(minutes)||'0m')+'</b></span>'}</div>`
}
function fuelPanel(dateFuel,total){
 const {km,price,estimated}=dateFuel
 return `<section class="panel mileagePanel dateFuel"><h3 class=row>${I('fuel')} Estimated fuel · ${day+5} Jan${tripHelp('Fuel calculation',`<p>${km} km at ${state.eff} km/L<br>${rate()===199?'BUDI95':'Custom price'} · ${rm(rate())}/L</p>
 ${estimated?'<p class=note>Logged kilometres are split by planned distance. With no planned drives, they count on the rental start date.</p>':''}`)}</h3>
 <strong>${rm(price)} · ${lit(km)} L</strong>
 <small>Trip total · 5–8 Jan · ${rm(petrol(total))} · ${lit(total)} L</small>

 <button class="outline full" onclick="editFuel()">Edit fuel estimate</button></section>`
}
function budgetPage(k,dateFuel){
 const extra=customExpenses(),daily={items:extra.filter(x=>x.scope===day)}
 const selected=state.days[day].reduce((n,s)=>n+subtotal(s),0)+subtotal(daily)+dateFuel.price
 const stops=state.days.flat(),today=state.days[day],sum=list=>list.reduce((n,s)=>n+subtotal(s),0)
 const total=sum(stops)+subtotal({items:extra})+petrol(k),limit=amount(state.limit),left=limit-total
 const row=(c,n)=>`<div class="row between costLine"><span>${c}</span><b>${rm(n)}</b></div>`
 return `<div class=budgetGrid><section class="panel budgetTop"><div class="row between"><h3>Budget · ${5+day} Jan</h3><button class=outline onclick="editLimit()">${limit?'Edit':'Set'} trip limit</button></div>
 <strong>${rm(selected)}</strong> · including fuel<small>Trip total · 5–8 Jan · ${rm(total)}</small>
 ${limit?`<div class=bar><div style="width:${Math.min(100,100*total/limit)}%;background:${left<0?'#b63661':'#537840'}"></div></div><p class="${left<0?'danger':'note'}">${rm(Math.abs(left))} ${left<0?'over':'left'} · ${rm(limit)} limit</p>`:''}
 </section>
 <section class="panel ledger"><div class="row between"><h3>Expenses${tripHelp('Daily expenses','Tap a stop to show or hide its expenses. Tap + to add a cost or tap an expense to edit it. Whole-trip costs count once in the trip total.')}</h3><button class=solid onclick="editCosts(-1)">${I('plus')} Add expense</button></div>
 ${today.map(costList).join('')}
 ${daily.items.map(x=>expenseRow(x,-1,extra.indexOf(x))).join('')}
 ${extra.some(x=>x.scope==='trip')?'<h4>Whole trip · counted once</h4>'+extra.filter(x=>x.scope==='trip').map(x=>expenseRow(x,-1,extra.indexOf(x))).join(''):''}</section>
 <section class="panel receipt"><h3>Breakdown · ${5+day} Jan</h3>${categoryRows([...today,daily],row)}${row('Fuel',dateFuel.price)}${row('Total',selected)}</section></div>`
}
function render(){
if(lifting){deferredRender=true;return}
const prevTabs=['nav','tabs'].map(id=>$(id).querySelector('.on'))
const oldMap=$('whole')
const widths=Array.from(document.querySelectorAll('#content .bar>div'),el=>({percent:el.parentElement.clientWidth?el.getBoundingClientRect().width/el.parentElement.clientWidth*100:parseFloat(el.style.width),color:getComputedStyle(el).backgroundColor}))
expirePlaceCoordinates();calc();syncRoads()
$('nav').innerHTML=['Itinerary','Budget','Mileage &amp; Fuel'].map((n,i)=>`<button class="${page===i?'on':''}" onclick="page=${i};render();$('tabs').scrollIntoView({block:'nearest'})">${I(['calendar','bag','meter'][i])}${n}</button>`).join('')
$('tabs').innerHTML=days.map((n,i)=>`<button class="${day===i?'on':''}" onclick="day=${i};render()"><span>Day ${i+1}</span><b>${n.slice(0,3)}, ${5+i} Jan</b></button>`).join('')
if(!reduceMotion())['nav','tabs'].forEach((id,i)=>{
 const next=$(id).querySelector('.on'),prior=prevTabs[i]
 if(!prior||prior.textContent===next.textContent)return
 const prev=Array.from($(id).children).find(el=>el.textContent===prior.textContent)
 if(!prev)return
 const dx=prev.offsetLeft-next.offsetLeft
 const timing={duration:340,easing:'cubic-bezier(.2,.85,.25,1)'}
 next.animate([{transform:'scale(.92)',opacity:.55},{transform:'scale(1.035)',offset:.66},{transform:'scale(1)',opacity:1}],timing)
 $('content').animate([{opacity:.55,transform:'translateX('+(dx<0?8:-8)+'px)'},{opacity:1,transform:'none'}],timing)
})
let a=plans[day],r=Math.min(day,2),dist=fmtKm(a.reduce((v,s)=>v+s.kms,0)),drive=driveMinutes(a),actual=km.map((k,i)=>state.actual[i]===''?k:+state.actual[i]),forecast=fmtKm(actual.reduce((a,b)=>a+b,0)),bad=actual[r]>dailyCap
let warning=(plans.flat().some(s=>!s.routed&&s.p!==s.from&&(!hasCoords(s.p)||!hasCoords(s.from)))?'<p class=danger>Some saved coordinates expired. Refresh the destination using online search. Mileage and times exclude unresolved legs until routes are available.</p>':'')+(plans[0].some(s=>isPickup(s)&&s.arrival>720)?'<p class=danger>Pickup would be after noon. Move pickup earlier or shorten the preceding stop.</p>':'')+dailyWarnings(actual.map((v,i)=>i===r?v:0))+(plans[3].at(-1)?.arrival>720?'<p class=danger>Late return predicted. Shorten the final morning.</p>':'')
const dateFuel=fuelByDate(actual)[day]
if(page===1){$('content').innerHTML=warning+budgetPage(+forecast,dateFuel);return}
let add='<button class="full addLast" onclick="edit(-1)">'+I('plus')+' Add stop</button>'
const currentDay=bar(dayName(r),actual[r],dailyCap)+'<small>'+(state.actual[r]===''?'':'Logged · ')+fmtKm(Math.abs(dailyCap-actual[r]))+' km '+(bad?'over limit':'left')+'</small>'+driveFigures(actual[r])
const wholeTrip=`<section class="panel mileagePanel tripMileage">${title('Whole trip',tripHelp('Trip mileage','5–8 January. Each rental day has a separate 200 km limit. Logged distances replace estimates.'))}${bar('5–8 Jan',forecast,600)}<small>${fmtKm(Math.abs(600-forecast))} km ${forecast>600?'over limit':'left'}</small>${driveFigures(forecast)}</section>`
let side=`<section class="panel mileagePanel"><div class="row between"><h3 class=row>${I('meter')} Mileage</h3><span class="${bad?'danger':'tag'}">${bad?'Over limit':I('check')+' Within limit'}</span></div>${currentDay}${mileageFold(`<p class=note>No carryover</p><b>Trip total · ${forecast} / 600 km</b>${mileageSource(plans)}<div class=pair><div><small class=row>${I('clock')} Drive time</small><b>${dur(drive)||'0m'}</b></div><div><small class=row>${I('fuel')} Est. fuel</small><b>${lit(dist)} L · ${rm(petrol(dist))}</b></div></div><p class=note>${5+day} Jan itinerary · ${dist} km. Each drive counts on the rental day it starts.</p><button class="outline full" onclick="page=2;render();window.scrollTo(0,0)">Track mileage</button>`,'sideMileage',actual)}</section>`
let groups=[...new Set(a.map(s=>places[s.p][1]))]
let area=`<section class=panel><h3 class=row>${I('pin')} Stops by area</h3>${groups.map(g=>`<div class=chunk><strong>${esc(g)}</strong><p>${a.filter(s=>places[s.p][1]===g).map(s=>esc(s.n)).join(' · ')}</p></div>`).join('')}</section>`
let list=a.map(s=>tripCard(s,false)).join('')

let breakdown=plans.map((items,index)=>`<div class="row between routeDay"><span>${5+index} Jan<small style="display:block">${roadStatus(items)}</small></span><b>${fmtKm(items.reduce((sum,s)=>sum+s.kms,0))} km</b></div>`).join('')
let mileage=km.map((k,i)=>`<div class=chunk><h3>Day ${i+1} · ${5+i}–${6+i} Jan</h3><small>${state.actual[i]===''?'':'Logged'}</small>${driveFigures(actual[i])}${state.odometer?.[i]?`<small>Before ${esc(state.odometer[i].before)} km · After ${state.odometer[i].after!==''?esc(state.odometer[i].after)+' km':'pending'}</small>`:''}<button class="outline full" style="margin-top:12px" onclick="logKm(${i})">${I('edit')} Log actual km</button><details><summary>Driving legs ${chevron}</summary>${plans.flat().filter(s=>s.win===i&&s.kms).map(s=>`<p>${esc(places[s.from][0])} to ${esc(places[s.p][0])} · ${s.kms} km · ${s.routed?'TomTom':'Estimate'}</p>${mapBox(s.p,s.i,false,s.j)}`).join('')}</details></div>`).join('')
const mapSignature=JSON.stringify([day,state.eff,mapTheme(),satellite,!!mapKey(keyName),loadingRoads,a.map(s=>[s.p,s.n,s.i,s.t,s.depart,s.arrival,s.end,s.m,s.kms,s.routed,s.manualTime,s.returnTarget,s.returnMode]),daySections(a).map(sec=>[routeBody(sec),roadResults.has(routeBody(sec)),roadErrors.get(routeBody(sec))])])
const retain=oldMap&&page!==2&&oldMap.dataset.signature===mapSignature
$('content').innerHTML=warning+`<div class="grid view${page} ${a.length?'hasmap':''}"><section class="panel ${page===2?'mileagePanel':''}">${page===0?title(days[day]+', '+(5+day)+' Jan',tripHelp('Daily driving summary',`Distance · ${dist} km<br>Driving time · ${dur(drive)||'0m'}<br>Estimated fuel · ${lit(dist)} L`))+`<div class=dayFigures>${driveFigures(dist,drive)}</div>`+(list||'<p class=note>No stops yet. Add a destination to start planning.</p>')+(a.length>2?'<button class="outline full" onclick="optimize()">Optimize route</button>':'')+add:title('Daily mileage')+currentDay+mileageFold('<h3>All rental days'+tripHelp('Rental day rules','Each day has a 200 km limit from noon to noon. Unused kilometres expire. Drives count on the day they start. Walking is excluded.')+'</h3>'+dailySummary(actual)+mileage+'<h3>By itinerary date</h3>'+breakdown+mileageSource(plans),'dailyMileage',actual)}</section>${page!==2?dayOverview(a,dist):wholeTrip+fuelPanel(dateFuel,+forecast)}<aside>${page===2?`<button class="outline full" onclick="settings()">Adjust fuel economy</button>`:side+area}${page===2||!a.length?`<h3>Driving notes${tripHelp('Driving notes',drivingNotes(day))}</h3>`:''}</aside></div>`
if(!reduceMotion())document.querySelectorAll('#content .bar>div').forEach((el,i)=>{
 const prev=widths[i],target=parseFloat(el.style.width)
 if(prev&&Math.abs(prev.percent-target)>.05)el.animate([{width:prev.percent+'%',backgroundColor:prev.color},{width:el.style.width,backgroundColor:getComputedStyle(el).backgroundColor}],{duration:1250,easing:'cubic-bezier(.23,.72,.25,1)'})
})
wireCards()
if($('whole')){if(retain)$('whole').replaceWith(oldMap);$('whole').dataset.signature=mapSignature;buildDayMap($('whole'))}
}

let modal=$('modal')
function dismissEditor(){
 if(!modal.open||modal.classList.contains('closing'))return
 if(reduceMotion()||!modal.querySelector('.destinationEditor'))return modal.close()
 modal.classList.add('closing')
 modal.inert=true
 setTimeout(()=>{modal.close();modal.inert=false;modal.classList.remove('closing')},200)
}
modal.oncancel=e=>{e.preventDefault();dismissEditor()}
function show(name,html,fn){
modal.innerHTML=title(name,'<button class=icon aria-label="Close" onclick="dismissEditor()">'+I('x')+'</button>')+`<form>${html}<p id=err class=red role=alert></p><button class="solid full" style="margin-top:14px">Save changes</button></form>`
modal.querySelector('form').onsubmit=e=>{e.preventDefault();if(fn(Object.fromEntries(new FormData(e.target)))!==false){dismissEditor();save()}}
modal.showModal();modal.scrollTop=0}
function backgroundMotion(){
 document.body.classList.toggle('still',localStorage.getItem('falStill')==='yes')
}
backgroundMotion()
function lightSettings(form){
 form.classList.add('lightSettings')
 function help(anchor,nodes,title){
  const row=document.createElement('div')
  row.className='helpLine'
  anchor.before(row);row.append(anchor)
  row.insertAdjacentHTML('beforeend',tripHelp('About '+title,''))
  row.querySelector('.tripHelpBody').append(...nodes)
 }
 const fuel=form.elements.eff.closest('label')
 help(fuel,[fuel.nextElementSibling,fuel.nextElementSibling.nextElementSibling],'fuel and rental times')
 for(const details of form.querySelectorAll('details:not(.themePicker)')){
  const intro=details.querySelector('p'),links=intro.nextElementSibling,counter=details.lastElementChild
  help(details.querySelector('label'),[intro,links,counter],details.hasAttribute('data-geo-settings')?'Geoapify':'TomTom')
 }
 const manual=form.elements.manual.closest('label'),note=manual.nextElementSibling
 help(manual,[note,note.nextElementSibling],'search and key storage')
 const share=form.querySelector('.sharing'),keys=form.elements.shareKeys
 share.querySelector('p').textContent='Anyone with the link can edit.'
 if(keys){
  const warning=keys.closest('label').nextElementSibling
  warning.hidden=true;keys.onchange=()=>warning.hidden=!keys.checked
 }
}
function settings(){show('Trip settings',`${sharePanel()}${keySettings()}<label><input type=checkbox name=still style="width:auto" ${document.body.classList.contains("still")?"checked":""}> Pause background motion</label><label>Fuel economy (km/L)<input name=eff required type=number min=1 max=60 step=0.1 value="${state.eff}"></label><p>15 km/L is a planning assumption. Use your average for a better estimate.</p><p class=note>5 Jan noon to 8 Jan noon · Suria Pantai handover assumed. ${shared?'Trip edits are shared.':'Changes stay on this browser.'}</p><button type=button class=red onclick="if(confirm('Restore the original itinerary and clear budgets and mileage logs?')){clearUndo();state=structuredClone(initial);places.length=15;dismissEditor();save()}">Reset entire trip</button>`,v=>{if(!storeKey(v))return false;localStorage.setItem('falStill',v.still?'yes':'no');backgroundMotion();state.eff=+v.eff});const form=modal.querySelector('form');lightSettings(form);bindKeySettings(form)}
function odoDistance(before,after){
 if(before==='')return after===''?'':null
 if(after==='')return ''
 const delta=fmtKm(Number(after)-Number(before))
 return Number.isFinite(delta)&&delta>=0?delta:null
}
function logKm(i){
 const reading=state.odometer?.[i],previous=state.odometer?.[i-1]?.after
 const manual=!reading&&state.actual[i]!==''
 const fieldKm=(label,name,value)=>`<label>${label} (km)<input name="${name}" type=number inputmode=decimal min=0 max=9999999 step=0.001 placeholder="0" value="${esc(value??'')}"></label>`
 show('Rental day '+(i+1),`<div class=note>Noon ${5+i} Jan to noon ${6+i} Jan${tripHelp('Logging readings',`<small>Save Before now and add After later. Until then, the planned distance applies. Clear the fields to reset this day.</small>`)}</div>
 <label>Log using<select name=method><option value=odo>Odometer</option><option value=direct ${manual?'selected':''}>Distance driven</option></select></label>
 <div id=odoFields>${fieldKm('Before','before',reading?.before)}
 ${previous!=null&&previous!==''?`<button type=button class=outline id=usePrevious>Use previous reading · ${esc(previous)} km</button>`:''}
 ${fieldKm('After','after',reading?.after)}</div>
 <div id=directField>${fieldKm('Distance driven','km',state.actual[i])}</div>
 <p id=odoResult class=tag aria-live=polite></p>
 `,v=>{
 const direct=v.method==='direct',distance=direct?v.km:odoDistance(v.before,v.after)
 if(distance===null)return fail(v.before===''?'Enter the Before reading first.':'After cannot be lower than Before.')
 if(!Array.isArray(state.odometer))state.odometer=[]
 state.odometer[i]=direct||v.before===''?null:{before:v.before,after:v.after}
 state.actual[i]=distance
 })
 const f=modal.querySelector('form').elements
 function preview(){
 const direct=f.namedItem("method").value==='direct',out=$('odoResult')
 $('odoFields').hidden=direct;$('directField').hidden=!direct
 f.before.disabled=f.after.disabled=direct;f.km.disabled=!direct
 const d=direct?f.km.value:odoDistance(f.before.value,f.after.value)
 out.className=d===null||d>dailyCap?'danger':'tag'
 out.textContent=d===null?(f.before.value===''?'Enter Before first.':'After cannot be lower than Before.'):d===''?'Using planned mileage':d+' km driven · '+fmtKm(Math.abs(dailyCap-d))+' km '+(d>dailyCap?'over limit':'left')
 $('err').textContent=''
 }
 if($('usePrevious'))$('usePrevious').onclick=()=>{f.before.value=previous;preview()}
 modal.querySelector('form').oninput=preview
 f.namedItem("method").onchange=preview
 preview()
}

function returnFields(s,i){
let leg=plans[day][i],value=s.returnTarget??forecastTime(leg)
return `<label>Return timing<select name=mode><option value=arrive ${s.returnMode!=='leave'?'selected':''}>Arrive at ${esc(places[s.p][0])}</option><option value=leave ${s.returnMode==='leave'?'selected':''}>Leave previous stop</option></select></label><div class=row><label>Time<input name=target type=time value="${String(Math.floor(value/60)%24).padStart(2,'0')}:${String(value%60).padStart(2,'0')}"></label><label>Date<select name=offset><option value=0>${5+day} Jan</option>${day<3?`<option value=1440 ${value>=1440?'selected':''}>${6+day} Jan</option>`:''}</select></label></div><p>${day===3?'The rental is due by noon on 8 Jan.':'For a return after midnight, choose the following date.'} Clear the time to restore automatic timing.</p><button type=button class=outline onclick="clearReturn(this.form)">Use automatic timing</button>`
}
const activityIcons={heart:'Date',coffee:'Café',food:'Meal',bag:'Shopping',camera:'Photos',leaf:'Nature',play:'Games',film:'Movie',car:'Drive',fuel:'Fuel',bed:'Rest',moon:'Night',pin:'Place'}
function guessIcon(text,fallback='pin'){
 const rules=[
 ['fuel','fuel|petrol|gas station|refuel|minyak'],['coffee','coffee|cafe|matcha|kopi|latte|tea|brunch|dessert'],
 ['food','breakfast|lunch|dinner|supper|eat|food|meal|makan|sarapan|restaurant|restoran|nasi|pizza|ramen'],
 ['film','movie|cinema|film|wayang|gsc|tgv'],['play','game|games|gaming|arcade|bowling|karaoke|sport|badminton|play'],
 ['camera','photo|photos|photography|photoshoot|selfie|museum|gallery|sightseeing'],['bag','shop|shopping|mall|market|pasar|beli'],
 ['bed','rest|sleep|hotel|check in|check out|nap|stay|rehat|tidur'],['car','drive|pickup|pick up|car|parking|rental|return|bus|grab|kereta'],
 ['leaf','park|garden|gardens|nature|hike|hiking|walk|taman|picnic'],['moon','night|sunset|genting|malam'],['heart','date|love|anniversary|romantic|surprise']]
 const t=text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[-_]/g,' ')
 return rules.find(([,words])=>new RegExp('\\b('+words+')\\b').test(t))?.[0]||fallback
}
function activityFields(s){
 return `<div class="activityRow"><label>Activity name<input name=n maxlength=80 value="${esc(s.n)}" placeholder="e.g. Dinner date"></label><label>Icon<button class="iconChoice outline" type=button aria-expanded=false aria-controls=iconGrid></button></label></div>
 <input type=hidden name=iconChoice value="${Object.hasOwn(activityIcons,s.iconChoice)?s.iconChoice:'auto'}"><div hidden id=iconGrid>${Object.entries({auto:'Auto',...activityIcons}).map(([k,title])=>`<button type=button data-symbol="${k}">${I(k==='auto'?'settings':k)}${title}</button>`).join('')}</div>`
}
function wireActivity(s){
 const f=modal.querySelector('form'),btn=f.querySelector('.iconChoice'),grid=$('iconGrid'),field=f.elements.iconChoice
 const update=()=>{const auto=field.value==='auto',k=auto?guessIcon(f.elements.n.value.trim()||(f.elements.p.value==='-1'?f.elements.place.value:places[f.elements.p.value]?.[0])||'',f.elements.n.value===s.n&&!s.iconChoice?s.k:'pin'):field.value
 btn.innerHTML=I(k)+'<span>'+(auto?'Auto':activityIcons[k])+'</span>';btn.setAttribute('aria-label','Choose icon, '+(auto?'automatic ':'')+activityIcons[k])
 grid.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.symbol===field.value)))}
 btn.onclick=()=>{grid.hidden=!grid.hidden;btn.setAttribute('aria-expanded',String(!grid.hidden))}
 grid.onclick=e=>{const b=e.target.closest('button');if(b){field.value=b.dataset.symbol;update();btn.click();btn.focus()}}
 f.addEventListener('input',update);f.updateActivity=update;update()
}
function edit(i,choice){
let list=state.days[day],s=list[i]||{t:0,d:60,n:'',p:1,k:'pin',note:''},other=list.filter((_,idx)=>idx!==i),fixed=isPickup(s)
const oldLeg=plans[day][i],start=oldLeg?plannedTime(oldLeg):[780,660,720,600][day]
const finish=oldLeg?(s.manualTime?start+(s.tripSpan??s.d):oldLeg.end):start+60
let positions=Array.from({length:other.length+1},(_,j)=>j).filter(j=>j<other.length||!isEnd(other.at(-1)))
show(i===-1?'Add stop':'Edit stop',`${activityFields(s)}<div class=destinationEditor><strong>Destination${i===-1?'':placeHelp()}</strong>
${mapBox(s.p,i,true)}
<input type=hidden name=p id=dest value="${i<0?'':s.p}"><input type=hidden name=place><input type=hidden name=lat><input type=hidden name=lng>
<label>Specific place location<input name=inside maxlength=100 placeholder="e.g. Café, Level 2, Lot 215" value="${esc(s.inside||'')}"></label>
<div id=custom hidden><div class=row><input type=hidden name=area><label>Parking notes<input name=park></label></div></div></div>
${isEnd(s)?returnFields(s,i):!fixed?`<div class="row timePair"><label>Start<input type=time name=t required value="${inputClock(start)}"></label><label>End<input type=time name=finish required value="${inputClock(finish)}"></label></div>${day<3?`<label class=nextMorning><input type=checkbox name=tomorrow ${start>=1440?'checked':''}> Start after midnight on ${6+day} Jan</label>`:''}<small id=timeHint></small>`:`<p>${s.t?time(s.t)+' · Fixed time':'Automatic return time'}</p>`}
<label>Notes<input name=note value="${esc(s.note)}"></label>${i>=0?`<button type=button class="red outline full" onclick="removeStop(${i})">${I('trash')} Delete stop</button>`:''}`,v=>{
if(!v.p||modal.querySelector('.mapbox').pendingSearch)return fail('Select a search result or tap the map first.')
let next={...s,note:v.note,inside:v.inside.trim()},timeChanged=modal.querySelector('form').dataset.timeChanged==='yes'
if(!fixed&&!isEnd(s))next.lock=0
if(isEnd(s)){
next.returnMode=v.mode
next.returnTarget=v.target?Number(v.offset)+Number(v.target.slice(0,2))*60+Number(v.target.slice(3)):null
if(s.returnTarget==null&&next.returnTarget===forecastTime(oldLeg)&&v.mode===(s.returnMode||'arrive')&&!timeChanged)next.returnTarget=null
}else if(!fixed){
const from=parseClock(v.t),to=parseClock(v.finish),length=(to-from+1440)%1440
if(!length||length>720)return fail('Choose an end within 12 hours of the start. Earlier clock times count as the next day.')
if(!oldLeg||timeChanged||inputClock(start)!==v.t||inputClock(finish)!==v.finish||!!v.tomorrow!==(start>=1440)||s.p!==+v.p){
 next.manualTime=!!(s.manualTime||!oldLeg||timeChanged||inputClock(start)!==v.t||inputClock(finish)!==v.finish||!!v.tomorrow!==(start>=1440))
 next.t=from+(v.tomorrow?1440:0);next.d=length;delete next.tripSpan
 if(+v.p===3)next.tripSpan=length
}
}
let p=+v.p
if(p===-1){if(!v.place.trim())return fail('Select a destination.')
p=places.length;const meta=modal.querySelector('form').lookupChoice;places.push([v.place,v.area||"Kuala Lumpur",+v.lat,+v.lng,v.park||'Check nearby parking in Maps.',...(meta?[meta]:[])])}
next.p=p;next.n=v.n.trim()&&!(s.p!==p&&v.n===s.n&&s.n===places[s.p][0])?v.n.trim():places[p][0]
if(v.n===s.n&&isEnd(s)&&s.n==='Back to '+places[s.p][0])next.n='Back to '+places[p][0]
if(fixed||isEnd(s))next.eventType=fixed?'pickup':'return'
next.iconChoice=Object.hasOwn(activityIcons,v.iconChoice)?v.iconChoice:'auto'
next.k=next.iconChoice==='auto'?guessIcon(next.n,next.n===s.n&&!s.iconChoice?s.k:'pin'):next.iconChoice
const target=positions.find(j=>other[j]&&!isEnd(other[j])&&other[j].t>next.t)
const insert=i>=0?i:(target??positions.at(-1))
let best=other.toSpliced(insert,0,next)
if(!accept(best)){if(+v.p===-1)places.pop();return false}
if(+v.p===-1)state.extra.push(places[p])
})
 customFields()
 wireActivity(s)
 if(choice)fillPlace(choice)
 mountMap(modal.querySelector('.mapbox'))
 modal.querySelector('form button.full.solid').textContent=i<0?'Add stop':'Save changes'

if($('timeHint')){
 const f=modal.querySelector('form').elements
 const hint=()=>{$('timeHint').textContent=[f.p?.value==='3'?'Start is the departure for Genting.':'',f.finish.value<f.t.value?'Ends the next day.':''].join(' ')}
 f.t.oninput=f.finish.oninput=hint;hint()
}
setupTimeFields(modal.querySelector('form'),oldLeg)
if(i<0)guideStop(modal.querySelector('form'))
}
function guideStop(form){
 const f=form.elements,submit=form.querySelector('button.full.solid'),dest=form.querySelector('.destinationEditor')
 const pages=[[dest],[form.querySelector('.activityRow'),$('iconGrid'),f.note.closest('label')],[form.querySelector('.timePair'),form.querySelector('.nextMorning'),$('timeHint')].filter(Boolean),[]]
 const labels=['Where are you going?','What’s the plan?','When are you going?','Check your stop']
 const head=document.createElement('div'),review=document.createElement('div'),actions=document.createElement('div')
 head.className='guideHead';head.setAttribute('aria-live','polite')
 head.innerHTML='<small></small><div class=progressSteps><i></i><i></i><i></i><i></i></div><div class=recap hidden></div><h3 tabindex="-1"></h3>'
 review.className='guideReview';pages[3].push(review)
 actions.className='guideButtons'
 actions.innerHTML='<button type=button class=outline>Back</button><button type=button>Skip</button><button type=button class=solid>Next</button>'
 const [back,skip,next]=actions.children
 form.classList.add('guided');form.prepend(head);form.insertBefore(review,$('err'));form.append(actions);actions.append(submit)
 const original=form.onsubmit
 let step=0
 const start=f.t.value,finish=f.finish.value
 function showStep(n){
  step=n;$('err').textContent=''
  pages.forEach((nodes,i)=>nodes.forEach(node=>{if(node.id!=='iconGrid'||i!==n)node.hidden=i!==n}))
  $('iconGrid').hidden=true;form.querySelector('.iconChoice').setAttribute('aria-expanded','false')
  head.querySelector('small').textContent=(day+5)+' Jan · Step '+(n+1)+' of 4'
  head.querySelectorAll('i').forEach((el,i)=>el.classList.toggle('done',i<=n))
  const recap=head.querySelector('.recap'),locationName=f.p.value==='-1'?f.place.value:places[f.p.value]?.[0]
  const rows=[['pin',[locationName,f.inside.value.trim()].filter(Boolean).join(' · ')],['car',f.park.disabled?'':f.park.value.trim()]]
  if(n>=2)rows.push([f.iconChoice.value==='auto'?guessIcon(f.n.value||locationName||''):f.iconChoice.value,f.n.value.trim()],['edit',f.note.value.trim()])
  if(n===3)rows.push(['clock',time(parseClock(f.t.value))+' – '+time(parseClock(f.finish.value))+(f.tomorrow?.checked?' · '+(day+6)+' Jan':'')+(f.finish.value<f.t.value?' (+1 day)':'')])
  recap.hidden=n===0
  recap.innerHTML=rows.filter(r=>r[1]).map(([icon,value])=>'<div>'+I(icon)+'<span>'+esc(value)+'</span></div>').join('')
  head.querySelector('h3').textContent=labels[n]
  back.hidden=!n;skip.hidden=n!==1&&n!==2;next.hidden=n===3;submit.hidden=n!==3
  const tip=n===0?placeHelp():n===3?tripHelp('Arrival times','Travel time can shift your arrival.'):
   tripHelp('What does Skip do?',n===1?'Use the place name and an automatic icon.':'Use '+time(parseClock(start))+' – '+time(parseClock(finish))+'.')
  head.querySelector('h3').insertAdjacentHTML('beforeend',tip)
  modal.scrollTop=0
  if(n===0)dest.querySelector('.mapview')?.resizePicker?.()
  if(n)head.querySelector('h3').focus({preventScroll:true})
 }
 function advance(){
  if(step===0){
   if(!f.p.value||dest.querySelector('.mapbox').pendingSearch)return fail('Choose a search result or tap the map first.')
   if(f.p.value==='-1'&&(!f.place.value.trim()||!form.reportValidity()))return fail('Choose a destination on the map.')
  }
  if(step===2){const length=(parseClock(f.finish.value)-parseClock(f.t.value)+1440)%1440;if(!length||length>720)return fail('Choose an end within 12 hours of the start.')}
  if(step<3)showStep(step+1)
 }
 next.onclick=advance;back.onclick=()=>showStep(step-1)
 skip.onclick=()=>{
  if(step===1){f.n.value='';f.note.value='';f.iconChoice.value='auto';form.updateActivity()}
  if(step===2){f.t.value=start;f.finish.value=finish;if(f.tomorrow)f.tomorrow.checked=false;f.t.oninput();f.finish.oninput()}
  advance()
 }
 form.onsubmit=e=>{if(step===3)return original(e);e.preventDefault();advance()}
 dest.querySelector('strong').hidden=true
 showStep(0)
}
function inputClock(m){return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
function parseClock(v){let [h,m]=v.split(':').map(Number);return h*60+m}
function customFields(){let on=$('dest').value==='-1';$('custom').hidden=!on;$('custom').querySelectorAll('input').forEach(el=>{el.disabled=!on;el.required=on&&el.name!=='park'});modal.querySelector('[name=finish]')?.oninput?.()}
function fail(t){if(modal.open){$('err').textContent=t;$('err').scrollIntoView({block:'center'})}else announceMove(t);return false}
function score(a){let r=plan(a,day);return r.reduce((v,s)=>v+s.kms*4+(s.t?((s.p===3?s.depart:s.arrival)-s.t)*3:0),0)+r.at(-1).arrival}
function accept(a){
let old=state.days[day];state.days[day]=a;calc()
let end=plans[day].at(-1)?.arrival||0
let msg=day===3&&end>720?'This would miss the noon return. Choose an earlier or shorter stop.':day<3&&end>1440+plans[day+1][0]?.depart||day>0&&plans[day-1].at(-1)?.arrival>1440+plans[day][0]?.depart?'This overlaps the next itinerary. Adjust the times.':''
if(msg){state.days[day]=old;calc();return fail(msg)}return true}
let deleted=[],undoTimer
function updateUndo(){
let bar=$('undoBar'),last=deleted.at(-1)
clearTimeout(undoTimer)
bar.hidden=!last
if(!last){bar.innerHTML='';return}
bar.innerHTML=`<span>Deleted <b>${esc(last.stop.n)}</b> · ${5+last.day} Jan</span><button type=button onclick="restoreStop()">Undo</button><button class=icon type=button aria-label="Dismiss" onclick="clearUndo()">${I('x')}</button>`
undoTimer=setTimeout(clearUndo,20000)
}
function clearUndo(){deleted=[];updateUndo()}
function removeStop(i){
let list=state.days[day]
if(!list[i])return
let [stop]=list.splice(i,1)
deleted.push({stop,day,i})
if(modal.open)dismissEditor()
save();updateUndo()
}
function restoreStop(){
let action=deleted.pop()
if(!action)return
day=action.day
state.days[day].splice(action.i,0,action.stop)
save();updateUndo()
}
function optimize(){
let a=state.days[day].slice(),best=a,km0=plans[day].reduce((v,s)=>v+s.kms,0)
for(let i=0;i<a.length;i++)for(let j=0;j<a.length;j++){
if(a[i].lock||a[j].lock||a[i].t)continue
let b=a.toSpliced(i,1).toSpliced(j,0,a[i])
if(score(b)<score(best)&&plan(b,day).reduce((v,s)=>v+s.kms,0)<km0)best=b}
let improved=best!==a
show('Route review',`<p class=note>${improved?'Shorter option · '+fmtKm(plan(best,day).reduce((v,s)=>v+s.kms,0))+' km est.':'No shorter move found. Clear a stop’s earliest start to let it move around timed activities.'}</p><p>${best.map(s=>esc(s.n)).join(' · ')}</p>`,()=>accept(best))
modal.querySelector('form button').textContent=improved?'Apply route':'Done'}

let lifting=false,deferredRender=false
const reduceMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const gripIcon='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+[5,12,19].map(y=>'<circle cx="8" cy="'+y+'" r="2"/><circle cx="16" cy="'+y+'" r="2"/>').join('')+'</svg>'
const chevron='<svg class="foldIcon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>'
function overnight(s,finish){
 if(finish<1440)return ''
 const next=plans[s.j+1]?.find(t=>t.p!==t.from)
 if(next&&next.from!==s.p)return '<div class=tomorrow>Next day</div>'
 const link=next&&s.i===plans[s.j].length-1
 return `<div class=tomorrow>Next day${link?`<button onclick="day=${s.j+1};render();$('tabs').scrollIntoView({block:'nearest'})">Depart<br>${time(next.depart)}</button>`:''}</div>`
}
function tripCard(s,mapPage){
 const canMove=movable(s)&&state.days[day].filter(movable).length>1
 const spot=esc([places[s.p][0],s.inside].filter(Boolean).join(' · ')),name=esc(s.n)
 const late=conflict(s)
 const finish=s.manualTime?s.t+(s.tripSpan??s.d):s.end
 const hasEnd=finish>plannedTime(s)&&(!isEnd(s)||departureTime(s))
 const travel=s.m?(s.foot?'Walk':s.beforePickup?'Before pickup':s.kms+' km'+(s.routed?'':' est.'))+' · '+dur(s.m):''
 return `<article class="tripItem" data-index="${s.i}" data-move="${canMove}">
 <div class=when><div class=markers>${canMove?`<button type=button class=grip title="Drag to move or tap for options" aria-label="Move ${name}" aria-expanded=false>${gripIcon}</button>`:''}<span class=stepNo style="background:${pinColor(s.i)}">${s.i+1}</span></div>
 <time aria-label="Start ${stopTime(s)}">${time(plannedTime(s))}</time>${isEnd(s)&&departureTime(s)?'<small>Depart</small>':''}${hasEnd?`<div class=stem></div><time class=endTime aria-label="End ${mapClock(finish)}">${time(finish)}</time>`:''}${overnight(s,finish)}</div>
 <div class=cardBody><div class=cardIntro><div class=stopText><strong><i class="badge ${s.k}">${I(s.k)}</i><span>${mapPage?spot:name}</span></strong>${spot!==name?`<p>${mapPage?name:spot}</p>`:''}</div>${editBtn(s)}</div>
 ${travel?`<small class=journey>${I(s.foot?'pin':'car')}${travel}</small>`:''}
 ${late?`<p class=timingAlert>${late}</p>`:''}
 <div class=detailButtons><button type=button class=detailsToggle aria-expanded=false aria-controls="info-${s.i}">Details ${chevron}</button>${mapPage?`<button type=button class=locate onclick="focusDayStop(${s.i})">${I('pin')} Locate</button>`:''}</div>
 <div class=extraInfo id="info-${s.i}" hidden>${detailsFor(s,true)}
 ${s.m?field('Travel',mapClock(s.depart)+' departure · '+mapClock(s.arrival)+' arrival'+(s.kms?' · Rental day '+(s.win+1):'')):''}
 <a target=_blank rel=noopener href="${s.m?maps(s):openPlace(s.p)}">${I('pin')} Google Maps</a></div></div>
 <div class=moreMap hidden>${mapBox(s.p,s.i)}</div></article>`
}
function announceMove(text){
 let notice=$('moveNotice')
 if(!notice){notice=document.createElement('div');notice.id='moveNotice';notice.setAttribute('role','status');document.body.append(notice)}
 notice.textContent=text;notice.hidden=false;clearTimeout(notice.timer);notice.timer=setTimeout(()=>notice.hidden=true,4000)
}
function reorderNow(from,to){
 const list=state.days[day]
 if(from===to||!list[to]||!movable(list[from])||!movable(list[to]))return
 const slots=list.filter(movable).map(s=>({t:s.t,manualTime:s.manualTime}))
 const moved=list.slice()
 moved.splice(to,0,...moved.splice(from,1))
 let n=0
 const draft=moved.map(s=>{
  if(!movable(s))return s
  const slot=slots[n++]
  return isPickup(s)?s:{...s,lock:0,...slot}
 })
 if(!accept(draft))return
 save()
 const node=document.querySelector('.tripItem[data-index="'+to+'"]')
 node?.querySelector('.grip')?.focus({preventScroll:true})
 node?.scrollIntoView({block:'nearest',behavior:reduceMotion()?'instant':'smooth'})
 node?.classList.add('landed')
}
function toggleMoves(row){
 const open=row.querySelector('.moveOptions')
 closeMoves()
 if(open)return
 const i=Number(row.dataset.index),list=state.days[day]
 const pop=document.createElement('div');pop.className='moveOptions'
 row.querySelector('.grip').setAttribute('aria-expanded','true')
 for(const dir of [-1,1]){
 const b=document.createElement('button');b.type='button';b.innerHTML=chevron+(dir<0?'Move up':'Move down')
 b.disabled=!list[i+dir]||!movable(list[i+dir])
 b.onclick=()=>{closeMoves();reorderNow(i,i+dir)}
 pop.append(b)
 }
 row.append(pop)
}
function closeMoves(){document.querySelectorAll('.moveOptions').forEach(p=>{p.parentElement.querySelector('.grip').setAttribute('aria-expanded','false');p.remove()})}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.moveOptions,.grip'))closeMoves()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMoves()})
function wireCards(){
 document.querySelectorAll('.tripItem').forEach(row=>{
  const trigger=row.querySelector('.detailsToggle'),info=row.querySelector('.extraInfo'),extra=row.querySelector('.moreMap')
  trigger.onclick=()=>{
    const open=info.hidden;trigger.setAttribute('aria-expanded',open)
    info.hidden=extra.hidden=!open
    if(open&&!reduceMotion())info.animate([{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],{duration:230})
  }
  const grip=row.querySelector('.grip')
  if(!grip)return
  grip.onclick=()=>toggleMoves(row)
  grip.onkeydown=e=>{
   if(!['ArrowUp','ArrowDown'].includes(e.key))return
   e.preventDefault();const i=+row.dataset.index;reorderNow(i,i+(e.key==='ArrowUp'?-1:1))
  }
  grip.onpointerdown=e=>liftCard(e,row,grip)
 })
}
function liftCard(e,row,grip){
 if(lifting||!e.isPrimary||e.button!==0)return
 const from=+row.dataset.index,start=e.clientY,rect=row.getBoundingClientRect(),parent=row.parentElement
 const rows=Array.from(parent.querySelectorAll('.tripItem[data-move=true]'))
 const offset=start-rect.top
 let y=start,to=from,drag=false,ghost,raf
 lifting=true
 grip.setPointerCapture(e.pointerId)
 row.classList.add('held')
 function place(){
  const top=Math.max(0,Math.min(innerHeight-50,y-offset))
  ghost.style.top=top+'px'
  let pos=y-parent.getBoundingClientRect().top,dist=Infinity
  rows.forEach(r=>{
   const mid=r.offsetTop+r.offsetHeight/2,d=Math.abs(pos-mid)
   if(d<dist){dist=d;to=+r.dataset.index}
  })
  rows.forEach(r=>{
   let j=+r.dataset.index,delta=j>from&&j<=to?-row.offsetHeight:j<from&&j>=to?row.offsetHeight:0
   r.style.transform=delta?'translateY('+delta+'px)':''
  })
 }
 function run(){
   if(!row.isConnected||!drag)return
   const edge=94
   if(y<edge||y>innerHeight-edge)window.scrollBy(0,y<edge?-12:12)
   place();raf=requestAnimationFrame(run)
 }
 grip.onpointermove=ev=>{
  y=ev.clientY
  if(drag||Math.abs(y-start)<5)return
  drag=true;closeMoves()
  ghost=document.createElement('div');ghost.className='liftPreview'
  ghost.style.cssText='left:'+rect.left+'px;width:'+rect.width+'px'
  const s=plans[day][from]
  ghost.innerHTML='<span class=stepNo>'+(from+1)+'</span><i class="badge '+s.k+'">'+I(s.k)+'</i><div><strong>'+esc(s.n)+'</strong><p>'+stopTime(s)+'</p></div>'
  document.body.append(ghost)
  row.classList.remove('held');row.classList.add('vacant');parent.classList.add('sorting');run()
 }
 function finish(ev){
  cancelAnimationFrame(raf);lifting=false
  grip.onpointerup=grip.onpointercancel=grip.onlostpointercapture=grip.onpointermove=null
  ghost?.remove()
  row.classList.remove('held','vacant');parent.classList.remove('sorting')
  rows.forEach(r=>r.style.transform='')
  if(drag){
    const old=grip.onclick;grip.onclick=null;setTimeout(()=>grip.onclick=old,60)
    if(ev.type==='pointerup')reorderNow(from,to)
  }
  if(deferredRender){deferredRender=false;render()}
 }
 grip.onpointerup=grip.onpointercancel=grip.onlostpointercapture=finish
}
if(shared)void openShared();else render()

// Keep tentative wheel changes separate from the saved itinerary.
function clearReturn(form){
 const input=form.elements.namedItem('target')
 input.value=''
 input.oninput()
}
function setupTimeFields(form,leg){
 const f=form.elements
 const target=f.namedItem('target')
 for(const input of form.querySelectorAll('input[type=time]')){
  const label=input.parentElement.firstChild.textContent.trim()
  const btn=document.createElement('button')
  btn.className='clockField';btn.type='button'
  input.type='hidden';input.after(btn)
  const sync=()=>{
   const value=input.value?time(parseClock(input.value)):'Automatic'
   btn.innerHTML=I('clock')+'<span>'+value+'</span>'
   btn.setAttribute('aria-label',label+' '+value)
  }
  const previous=input.oninput
  input.oninput=()=>{previous?.();sync()}
  sync()
  btn.onclick=()=>chooseTime(input,label,leg)
 }
 if(target){
  f.mode.onchange=()=>{
   if(!target.value)return
   const value=f.mode.value==='leave'?leg.depart:leg.arrival
   target.value=inputClock(value);f.offset.value=String(value>=1440&&day<3?1440:0)
   target.oninput()
  }
 }
}
function chooseTime(input,label,leg){
 const form=input.form,f=form.elements
 const old=parseClock(input.value||inputClock(forecastTime(leg)))
 const sheet=document.createElement('dialog')
 sheet.className='wheelSheet'
 sheet.setAttribute('aria-labelledby','wheelTitle')
 sheet.innerHTML=`<div class=handle></div><div class="row between"><h2 id=wheelTitle>Set ${label.toLowerCase()} time</h2><small>24-hour clock</small></div>
 <div class=clockShortcuts><button data-add="15">+15 min</button><button data-add="30">+30 min</button><button data-add="60">+1 hour</button></div>
 <div class=dials><div role=spinbutton aria-label="Hour" tabindex=0></div><b>:</b><div role=spinbutton aria-label="Minute" tabindex=0></div></div>
 <div class="row clockActions"><button class=outline>Cancel</button><button class=solid>Done</button></div>`
 document.body.append(sheet)
 const columns=sheet.querySelectorAll('[role=spinbutton]')
 const hours=makeDial(columns[0],24,Math.floor(old/60)),minutes=makeDial(columns[1],60,old%60)
 const value=()=>hours.read()*60+minutes.read()
 let carry=0
 sheet.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{
  const next=value()+Number(b.dataset.add)
  if(next>=1440)carry=1
  hours.set(Math.floor(next/60)%24);minutes.set(next%60)
 })
 function close(){
  if(sheet.classList.contains('leaving'))return
  hours.stop();minutes.stop();sheet.classList.add('leaving')
  setTimeout(()=>{sheet.close();sheet.remove()},reduceMotion()?0:150)
 }
 sheet.oncancel=e=>{e.preventDefault();close()}
 sheet.onclick=e=>{if(e.target===sheet&&e.clientY<sheet.getBoundingClientRect().top)close()}
 sheet.querySelector('.outline').onclick=close
 const done=sheet.querySelector('.solid')
 done.onclick=()=>{
  const v=value()
  if(input.name==='t'){
   if(!form.dataset.endEdited){
    f.finish.value=inputClock(v+(parseClock(f.finish.value)-old+1440)%1440)
    f.finish.oninput()
   }
   if(carry&&f.tomorrow)f.tomorrow.checked=true
  }else if(input.name==='finish')form.dataset.endEdited='yes'
  else if(carry&&day<3)f.offset.value='1440'
  form.dataset.timeChanged='yes'
  input.value=inputClock(v);input.oninput()
  close()
 }
 sheet.onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('[role=spinbutton]')){e.preventDefault();done.click()}}
 sheet.showModal()
 columns[0].focus({preventScroll:true})
}
function makeDial(el,count,initial){
 const step=46,wrap=n=>(n%count+count)%count
 let pos=initial,drag=null,timer
 el.setAttribute('aria-valuemin',0);el.setAttribute('aria-valuemax',count-1)
 const rows=Array.from({length:7},()=>el.appendChild(document.createElement('span')))
 const read=()=>wrap(Math.round(pos))
 function paint(){
  el.setAttribute('aria-valuenow',read())
  rows.forEach((row,k)=>{
   const n=Math.round(pos)+k-3,d=n-pos
   row.textContent=String(wrap(n)).padStart(2,'0')
   row.style.transform='translateY('+(d*step)+'px) scale('+(1-Math.min(1,Math.abs(d)*.17))+')'
   row.style.opacity=String(Math.max(0,1-Math.abs(d)*.45))
  })
 }
 let frame=0
 function stop(){cancelAnimationFrame(frame);frame=0;clearTimeout(timer);drag=null}
 function set(n){stop();pos=wrap(Math.round(n));paint()}
 function glide(target,ms){
  stop()
  const start=pos,distance=Math.round(target)-start,epoch=performance.now()
  if(reduceMotion()||Math.abs(distance)<.005)return set(target)
  function tick(now){
   const t=Math.min(1,Math.max(0,(now-epoch)/ms))
   if(t===1)return set(target)
   pos=start+distance*(1-(1-t)**3);paint()
   frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
 }
 paint()
 el.setAttribute('aria-label',count===24?'Hours':'Minutes')
 el.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  const moving=!!frame
  stop();el.focus({preventScroll:true});el.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,y:e.clientY,start:pos,moving,samples:[[e.timeStamp,e.clientY]],moved:false}
 }
 function track(e){
  const samples=drag.samples
  samples.push([e.timeStamp,e.clientY])
  while(samples.length>2&&samples[0][0]<e.timeStamp-95)samples.shift()
  const delta=drag.y-e.clientY
  drag.moved||=Math.abs(delta)>5
  pos=drag.start+delta/step;paint()
 }
 el.onpointermove=e=>{if(drag?.id===e.pointerId)track(e)}
 el.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return
  const idle=e.timeStamp-drag.samples.at(-1)[0]
  track(e)
  if(!drag.moved){
   const offset=drag.moving?0:Math.round((e.clientY-el.getBoundingClientRect().top-el.clientHeight/2)/step)
   return glide(drag.start+offset,165)
  }
  const [t,y]=drag.samples[0],v=(y-e.clientY)/Math.max(16,e.timeStamp-t)/step
  const speed=Math.min(.062,Math.abs(v))
  if(idle>80||speed<.005||reduceMotion())return glide(pos,145)
  const duration=Math.min(760,235+speed*9300)
  glide(pos+Math.sign(v)*speed*duration/3,duration)
 }
 el.onpointercancel=el.onlostpointercapture=e=>{if(drag?.id===e.pointerId)glide(pos,140)}
 el.addEventListener('wheel',e=>{
  e.preventDefault();if(drag)return
  stop();pos+=e.deltaMode?Math.sign(e.deltaY):Math.max(-3,Math.min(3,e.deltaY/70));paint()
  timer=setTimeout(()=>glide(pos,150),85)
 },{passive:false})
 el.onkeydown=e=>{
  const d={ArrowDown:1,ArrowUp:-1,PageDown:5,PageUp:-5,Home:-pos,End:count-1-pos}[e.key]
  if(d!==undefined){e.preventDefault();set(pos+d)}
 }
 return {read,set,stop}
}

// Brief activation feedback for actions that don't retain a selected state.
document.addEventListener('click',event=>{
 const button=event.target.closest('button,summary,a.native')
 if(!button||button.closest('.canvas,.mapview')||button.disabled)return
 button.classList.add('justClicked')
 clearTimeout(button.pressTimeout)
 button.pressTimeout=setTimeout(()=>button.classList.remove('justClicked'),360)
},true)
