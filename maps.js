let satellite=localStorage.getItem('klLayer')==='hybrid'
function mapLayers(){
return `<div class=mapLayers role=group aria-label="Map view"><button type=button aria-pressed="${!satellite}" onclick="setLayer(false)">Map</button><button type=button aria-pressed="${satellite}" onclick="setLayer(true)">Satellite</button></div>`
}
function setLayer(on){
if(satellite===on)return
satellite=on
try{localStorage.setItem('klLayer',on?'hybrid':'roadmap')}catch{}
document.querySelectorAll('.mapLayers').forEach(group=>{
group.firstElementChild.setAttribute('aria-pressed',String(!on))
group.lastElementChild.setAttribute('aria-pressed',String(on))
})
document.querySelectorAll('.mapview,.surface').forEach(view=>{
if(view.swapLayer){view.swapLayer();return}
const frame=view.querySelector(':scope > iframe')
if(frame){let url=new URL(frame.src);url.searchParams.set('t',on?'h':'m');frame.src=url.href}
else view.klMap?.setMapTypeId(on?'hybrid':'roadmap')
})
}
const keyName='kl-google-browser-key'
let googleLoad,authFailed=false
function keySettings(){return `<details><summary>Google Maps · ${localStorage.getItem(keyName)?'Key saved':'Set up'} ${chevron}</summary><p>For testing, paste a Maps Demo Key below without linking billing. For a production key, link billing in Google Cloud. Enable the three APIs below for place search and road routes. Create a key restricted to these two APIs and choose Websites. Allow this address.</p><code style="overflow-wrap:anywhere;user-select:all">${esc(location.origin)}/*</code><a target=_blank rel=noopener href="https://console.cloud.google.com/apis/library/maps-backend.googleapis.com">Maps JavaScript API</a><a target=_blank rel=noopener href="https://console.cloud.google.com/apis/library/places.googleapis.com">Places API (New)</a><a target=_blank rel=noopener href="https://console.cloud.google.com/apis/library/routes.googleapis.com">Routes API</a><p>Demo usage is limited. Standard keys may incur charges. Your key is saved only in this browser.</p><label>Google Maps browser key<input type=password name=mapsKey autocomplete=off placeholder="Demo or restricted browser key"></label>${localStorage.getItem(keyName)?'<label><input type=checkbox style="width:auto" name=clearKey> Remove saved key</label>':''}<label><input type=checkbox name=manual style="width:auto" ${localStorage.getItem('klManual')?'checked':''}> Only search Google when I press Search</label><p>Enable to save requests. Otherwise Google receives your search after you pause typing.</p><a href="https://console.cloud.google.com/google/maps-apis/credentials" target=_blank rel=noopener>Google Maps credentials</a></details>`}
function storeKey(v){if(v.manual)localStorage.setItem("klManual","1");else localStorage.removeItem("klManual");if(v.clearKey)localStorage.removeItem(keyName);else if(v.mapsKey.trim())localStorage.setItem(keyName,v.mapsKey.trim());else return;setTimeout(()=>location.reload(),150)}
function openPlace(p){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(destination(p))}
function mapBox(p,i,editor=false,j=day){
 const attrs=`class=mapbox data-day="${j}" data-p="${p}" data-i="${i}" data-editor="${editor}"`
 return editor?`<section ${attrs}><div class=mapbody></div></section>`:`<details ${attrs} ontoggle="if(this.open)mountMap(this)"><summary>${I('pin')} Map & search ${chevron}</summary><div class=mapbody></div></details>`
}
function refreshPicker(){
 const box=modal.querySelector('.mapbox'),id=+$('dest').value
 if(id>=0){const [name,area,lat,lng]=places[id];box.pickLocation?.({id,name,area,lat,lng})}
 else modal.querySelector('[name=place]').focus()
}
function fillPlace(c){
 const f=modal.querySelector('form').elements
 if(c.id!==undefined){f.p.value=c.id;customFields()}
 else{f.p.value=-1;customFields();f.place.value=c.name;f.area.value=c.area||'Kuala Lumpur';f.lat.value=c.lat.toFixed(6);f.lng.value=c.lng.toFixed(6);f.park.value=c.park||''}
}
function loadGoogle(){
if(googleLoad)return googleLoad
googleLoad=new Promise((resolve,reject)=>{
let script=document.createElement('script')
window.startKLMaps=()=>resolve(window.google.maps)
window.gm_authFailure=()=>{authFailed=true;window.dispatchEvent(new Event('mapautherror'));document.querySelectorAll('.mapbox .mapstatus').forEach(el=>el.textContent='Google rejected the key. Check the API and website restrictions in Settings.');reject(Error('Key rejected'))}
script.onerror=reject
script.src='https://maps.googleapis.com/maps/api/js?loading=async&v=weekly&callback=startKLMaps&key='+encodeURIComponent(localStorage.getItem(keyName))
document.head.append(script)
setTimeout(()=>reject(Error('Map timed out')),12000)
})
return googleLoad}
async function googleMap(view,center,select){
const api=await loadGoogle(),{Map:GoogleMap}=await api.importLibrary('maps')
let map=new GoogleMap(view,{center,zoom:15,mapTypeId:satellite?'hybrid':'roadmap',mapTypeControl:false,streetViewControl:false,fullscreenControl:false,gestureHandling:'greedy'}),mark
view.klMap=map
let current=center
function pin(point){
 current=point
 if(!mark){
 mark=new api.Marker({map,position:point,draggable:true,title:'Drag to adjust location'})
 mark.addListener('dragend',e=>select({name:'Dropped pin',...e.latLng.toJSON(),adjust:true}))
 }else mark.setPosition(point)
 map.panTo(point)
}
pin(center)
map.addListener('click',async e=>{
e.stop?.();let loc=e.latLng.toJSON();select({name:'Dropped pin',...loc,adjust:!e.placeId})
if(e.placeId)try{let {Place}=await api.importLibrary('places'),p=new Place({id:e.placeId});await p.fetchFields({fields:['displayName','location','formattedAddress']});if(current.lat===loc.lat&&current.lng===loc.lng)select(googleResult(p))}catch{}
})
return {pin,async search(q){let {Place}=await api.importLibrary('places'),r=await Place.searchByText({textQuery:q,fields:['displayName','formattedAddress','location'],locationBias:map.getBounds()||{center,radius:25000},region:'my',maxResultCount:8});return r.places.filter(p=>p.location).map(googleResult)}}}
function googleResult(p){return {name:p.displayName,address:p.formattedAddress,area:p.formattedAddress?.split(',').at(-3)?.trim(),...p.location.toJSON()}}
async function mountMap(box){
if(box.loaded)return
box.loaded=true
let {p,i,editor,day:target}=box.dataset,place=places[p],body=box.querySelector('.mapbody'),isEdit=editor==='true',api,selected
body.innerHTML=`<div class=row><input aria-label="Search places" type=search placeholder="Search places in Malaysia"><button type=button class=solid>Search</button></div><div class=hits></div><p class=mapstatus role=status>Loading map…</p>${mapLayers()}<div class=mapview></div><div class=pick></div><a target=_blank rel=noopener href="${openPlace(p)}">Open in Google Maps</a>`
let el=q=>body.querySelector(q),input=el('input'),status=el('.mapstatus'),hits=el('.hits'),view=el('.mapview'),pick=el('.pick'),link=el('a')
let timer,lastQuery='',pending
if(isEdit){
 const f=modal.querySelector('form').elements
 if(f.p.value!==''&&+f.p.value>=0){let id=+f.p.value,[name,area,lat,lng]=places[id];selected={id,name,area,lat,lng}}
 else if(f.p.value==='-1'&&f.lat.value)selected={name:f.place.value,area:f.area.value,lat:+f.lat.value,lng:+f.lng.value}
 box.pickLocation=choose
 const adjust=()=>{if(f.p.value==='-1'&&f.lat.value&&f.lng.value&&f.lat.validity.valid&&f.lng.validity.valid){selected={name:f.place.value,area:f.area.value,lat:+f.lat.value,lng:+f.lng.value};api?.pin({lat:selected.lat,lng:selected.lng})}}
 f.lat.onchange=f.lng.onchange=adjust
}
function choose(c){
clearTimeout(timer);seq++;status.textContent='Location selected.';lastQuery=''
if(c.adjust&&selected){
 const f=isEdit?modal.querySelector('form').elements:null
 const custom=f?.p.value==='-1'
 c={...c,name:custom?f.place.value:selected.name,area:custom?f.area.value:selected.area,park:custom?f.park.value:places[selected.id]?.[4]}
}
selected=c;hits.replaceChildren();api?.pin({lat:c.lat,lng:c.lng})
link.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(c.id!==undefined?destination(c.id):c.lat+','+c.lng)
if(isEdit){
 fillPlace(c)
 input.value=c.name;input.blur()
 status.textContent=api?.preview?'Location selected.':'Selected. Drag the pin or tap the map to adjust.'
 pick.replaceChildren()
 if(c.id!==undefined){
  const adjust=document.createElement('button')
  adjust.type='button';adjust.className='outline';adjust.textContent='Adjust coordinates'
  adjust.onclick=()=>{choose({lat:c.lat,lng:c.lng,adjust:true});modal.querySelector('[name=lat]').focus()}
  pick.append(adjust)
 }
 return
}
pick.innerHTML=`<strong>${esc(c.name)}</strong><p>${esc(c.address||[c.lat.toFixed(5),c.lng.toFixed(5)].join(', '))}</p><div class=row><button type=button class=solid>${isEdit?'Use this location':'Replace location'}</button>${!isEdit?'<button type=button class=outline>Add as stop</button>':''}</div>`
function startEdit(index){day=+target;render();edit(index,selected)};pick.querySelector('button').onclick=()=>isEdit?fillPlace(selected):startEdit(+i)
if(pick.querySelector('.outline'))pick.querySelector('.outline').onclick=()=>startEdit(-1)
}
function results(items){hits.replaceChildren();for(let c of items){let btn=document.createElement('button');btn.type='button';btn.innerHTML=esc(c.name)+'<small>'+esc(c.address||c.area||'')+'</small>';btn.onclick=()=>choose(c);hits.append(btn)}}
let seq=0
function local(q){return places.map(([name,area,lat,lng],id)=>({name,area,lat,lng,id})).filter(c=>q&&(c.name+' '+c.area).toLowerCase().includes(q.toLowerCase())).slice(0,6)}
function suggest(){
clearTimeout(timer)
if(api&&!api.preview&&!authFailed&&!localStorage.getItem('klManual')&&input.value.trim().length>=3)timer=setTimeout(()=>{if(box.isConnected&&(isEdit||box.open)&&input.isConnected)search()},850)
}
input.oninput=()=>{seq++;pick.replaceChildren();results(local(input.value.trim()));suggest()}
input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();search()}}
async function search(){
clearTimeout(timer);let q=input.value.trim(),n=++seq
if(!q)return input.focus()
let found=local(q);results(found)
if(authFailed){status.textContent='Google rejected the key. Check Settings.';return}if(!api){status.textContent='Showing saved places only. Open Google Maps for more results.';link.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+', Malaysia');return}
status.textContent='Searching…'
try{if(q!==lastQuery||!pending){lastQuery=q;pending=api.search(q)}let remote=await pending;if(n!==seq)return;results([...found,...remote]);if(api.preview){pick.replaceChildren();link.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+', Malaysia');status.textContent=found.length?'Choose a saved stop above.':'Google Maps preview only. Enable Google Maps in Settings to select new places.';return}status.textContent='Google Places connected · '+remote.length+' Google results. '+(remote.length?'Select a place or tap the map.':'Try a different name.')}
catch(error){if(n===seq){pending=null;status.textContent=/quota|resource.exhausted|over.query.limit|429/i.test(String(error))?'Google search limit reached. Try a saved place or drop a pin.':'Google search failed. Check key access and quota, or use a saved place.'}}}
el('button').onclick=search;input.onfocus=()=>input.select()
let center={lat:place[2],lng:place[3]};if(isEdit&&$('dest').value==='-1'){let f=modal.querySelector('form').elements;if(f.lat.value&&f.lng.value)center={lat:+f.lat.value,lng:+f.lng.value}}
if(selected)center={lat:selected.lat,lng:selected.lng}
if(selected)input.value=selected.name
try{api=await provider(view,center,choose);if(selected)api.pin({lat:selected.lat,lng:selected.lng});status.textContent=api.preview?'Search saved stops or preview a place in Google Maps. Enable Google Maps in Settings to pick any pin.':authFailed?'Google rejected the key.':localStorage.getItem('klManual')?'Tap to drop a pin or press Search.':'Type 3 letters and pause for Google suggestions, or tap to drop a pin.';if(!selected)suggest()}
catch{status.textContent='Map unavailable. Check Settings or use saved places and coordinates.';view.hidden=true}
}
async function provider(view,center,choose){
if(localStorage.getItem(keyName))return googleMap(view,center,choose)
let frame=document.createElement('iframe')
frame.title='Google Maps location preview'
frame.referrerPolicy='strict-origin-when-cross-origin'
frame.style.cssText='width:100%;height:100%;border:none;display:block'
view.append(frame)
function go(q){frame.src='https://maps.google.com/maps?output=embed&t='+(satellite?'h':'m')+'&z=15&q='+encodeURIComponent(q)}
function pin(pt){go(pt.lat+','+pt.lng)}
pin(center)
return {preview:true,pin,async search(q){go(q+', Malaysia');return []}}
}
const pathRequests=new Map()
function namedPoint(id){
if(id===0)return 'Suria Pantai Residency, Pantai Dalam, Kuala Lumpur, Malaysia'
if(id===1)return '1 Utama Shopping Centre, Bandar Utama, Malaysia'
if(id===10)return 'Petrol station near Suria Pantai Residency, Pantai Dalam, Kuala Lumpur'
return destination(id)
}
function travelList(a,walking=false){
let ids=[a[0]?.from??0]
for(let s of a){
if(!walking&&s.foot)continue
if(ids.at(-1)!==s.p)ids.push(s.p)
}
return ids
}
function nativeRoute(ids,mode='driving'){
if(ids.length===1)return openPlace(ids[0])
let pairs=new URLSearchParams({api:'1',origin:namedPoint(ids[0]),destination:namedPoint(ids.at(-1)),travelmode:mode})
if(ids.length>2)pairs.set('waypoints',ids.slice(1,-1).map(namedPoint).join('|'))
return 'https://www.google.com/maps/dir/?'+pairs
}
function routeLinks(a){
let ids=travelList(a),links=[]
function link(list,name,mode){return `<a class="native" href="${esc(nativeRoute(list,mode))}" target="_blank" rel="noopener">${I('pin')} ${name}</a>`}
if(ids.length<=11)links.push(link(ids,'Open in Google Maps'))
if(ids.length>5)for(let i=0;i<ids.length-1;i+=4)links.push(link(ids.slice(i,i+5),'Mobile route '+(i/4+1)))
for(let sec of daySections(a))if(sec.mode==='WALK')links.push(link(sec.ids,'Walking directions','walking'))
return links.join('')
}
function previewURL(a){
let names=travelList(a).map(namedPoint)
const params=new URLSearchParams({output:'embed',t:satellite?'h':'m',hl:'en',dirflg:'d'})
if(names.length>1){params.set('saddr',names[0]);params.set('daddr',names.slice(1).join(' to:'))}
else params.set('q',names[0])
return 'https://maps.google.com/maps?'+params
}
let numberedMode=true
function mapClock(t){return time(t)+(t>=1440?' +1':'')}
function departureTime(s){return isEnd(s)?s.returnMode==='leave':s.p===3}
function forecastTime(s){return departureTime(s)?s.depart:s.arrival}
function plannedTime(s){
 if(isEnd(s))return s.returnTarget??s.arrival
 return s.manualTime?s.t:forecastTime(s)
}
function stopTime(s){return mapClock(plannedTime(s))}
function conflict(s){
 const actual=forecastTime(s)
 if(actual>plannedTime(s))return 'Earliest '+(departureTime(s)?'departure':'arrival')+' '+mapClock(actual)
 return ''
}
function timeButton(s){
const label='Stop '+(s.i+1)+', '+s.n+', '+(departureTime(s)?'depart ':'')+stopTime(s)
return `<button type=button data-stop="${s.i}" title="${esc(label)}" aria-label="${esc(label)}" onclick="focusDayStop(${s.i})"><span>${s.i+1}</span><time>${stopTime(s)}</time></button>`
}
function dayOverview(a,dist){
if(!a.length)return ''
let mins=driveMinutes(a)
let start=Math.min(a[0].depart,plannedTime(a[0])),finish=a.at(-1).end
return `<section id=whole class="whole panel"><div class="row between maphead"><h3>${I('calendar')} ${5+day} Jan</h3><b>${mapClock(start)} – ${mapClock(finish)}</b></div>${mapLayers()}<div class=surface><div class=canvas></div><div class=pinlayer style="inset:0" hidden></div><div class=mapTimes hidden aria-label="Stop times">${a.map(timeButton).join('')}</div><div class=focuscard role=region aria-label="Selected stop" aria-live=polite hidden></div></div><div class="row between mapstats"><span class=row>${I('car')} ${dur(mins)||'0m'} driving · ${fmtKm(dist)} km</span><button class="all active" data-stop="-1" onclick="focusDayStop(-1)">Full route</button></div><small class="routeSource">${roadStatus(a)}</small><div class=navlinks>${routeLinks(a)}</div><p class=mapmsg role=status>Loading Google Maps…</p>${localStorage.getItem(keyName)?`<button class="outline full" onclick="numberedMode=!numberedMode;render()">${numberedMode?'Google directions':'Show timed pins'}</button>`:''}</section>`}
function focusDayStop(i){
const box=$('whole');if(!box)return
buildDayMap(box);box.selectStop(i)
const surface=box.querySelector('.surface'),r=surface.getBoundingClientRect()
if(r.bottom>innerHeight+20||r.top<0)surface.scrollIntoView({block:'center',behavior:reduceMotion()?'instant':'smooth'})
}
function routePoint(p){return {lat:places[p][2],lng:places[p][3]}}
function daySections(a){
const sections=[]
function add(p,q,mode){
if(p===q)return
let last=sections.at(-1)
if(last&&last.mode===mode&&last.ids.at(-1)===p&&last.ids.length<11)last.ids.push(q)
else sections.push({mode,ids:[p,q]})
}
let prev=a[0]?.from??0
for(let s of a){
if(prev!==s.from)add(prev,s.from,'WALK')
add(s.from,s.p,s.foot?'WALK':'DRIVE')
prev=s.p
}
return sections
}
const roadResults=new Map(),roadErrors=new Map()
let roadGeneration=0,roadSignature='',loadingRoads=false
function routeBody(section){
 const points=section.ids.map(id=>{
   if(id<15)return {address:namedPoint(id)}
   const {lat,lng}=routePoint(id)
   return {location:{latLng:{latitude:lat,longitude:lng}}}
 })
 return JSON.stringify({origin:points[0],destination:points.at(-1),intermediates:points.slice(1,-1),travelMode:section.mode,regionCode:'MY',polylineEncoding:'GEO_JSON_LINESTRING'})
}
function fetchRoad(sec){
 const body=routeBody(sec)
 if(pathRequests.has(body))return pathRequests.get(body)
 const promise=fetch('https://routes.googleapis.com/directions/v2:computeRoutes',{
 method:'POST',headers:{'Content-Type':'application/json','X-Goog-Api-Key':localStorage.getItem(keyName),'X-Goog-FieldMask':'routes.distanceMeters,routes.legs.distanceMeters,routes.legs.duration,routes.legs.startLocation,routes.legs.endLocation,routes.polyline.geoJsonLinestring'},body,signal:AbortSignal.timeout(15000)
 }).then(async response=>{
 if(!response.ok)throw Error(response.status===429?'Google quota reached':response.status===403?'Check Routes API access in Settings':'Route request failed')
 const route=(await response.json()).routes?.[0]
 if(!route?.legs||route.legs.length!==sec.ids.length-1)throw Error('No route returned')
 const legs=route.legs.map(l=>{
 const seconds=parseFloat(l.duration)
 if(!Number.isFinite(seconds)||!Number.isInteger(l.distanceMeters)||l.distanceMeters<0)throw Error('Incomplete route')
 return {meters:l.distanceMeters,seconds,start:l.startLocation?.latLng,end:l.endLocation?.latLng}
 })
 const coords=route.polyline?.geoJsonLinestring?.coordinates||[]
 const data={legs,path:coords.map(([lng,lat])=>({lat,lng}))}
 roadResults.set(body,data)
 return data
 }).catch(e=>{roadErrors.set(body,e.message);throw e})
 pathRequests.set(body,promise)
 return promise
}
async function roadLine(sec){
 const data=await fetchRoad(sec)
 if(!data.path.length)throw Error('No path')
 return data.path
}
function driveSections(a){return daySections(a).filter(sec=>sec.mode==='DRIVE')}
function syncRoads(){
 const active=plans.flatMap(driveSections)
 const key=localStorage.getItem(keyName)
 const signature=JSON.stringify([!!key,active.map(routeBody)])
 if(signature===roadSignature)return
 roadSignature=signature
 const token=++roadGeneration
 const missing=active.filter(sec=>!roadResults.has(routeBody(sec))&&!roadErrors.has(routeBody(sec)))
 loadingRoads=!!key&&missing.length>0
 if(!loadingRoads)return
 Promise.allSettled(missing.map(fetchRoad)).then(()=>{
 if(token!==roadGeneration)return
 loadingRoads=false
 render()
 })
}
function retryRoads(){
 if(!localStorage.getItem(keyName)){settings();modal.querySelector('details').open=true;return}
 roadGeneration++;roadSignature=''
 for(const k of roadErrors.keys())pathRequests.delete(k)
 roadErrors.clear()
 render()
}
function roadStatus(a){
 const drives=a.filter(s=>s.p!==s.from&&!s.foot),verified=drives.filter(s=>s.google).length
 if(!drives.length)return 'No driving'
 if(verified===drives.length)return 'Google Maps'
 if(!localStorage.getItem(keyName))return 'Estimate · no Maps key'
 if(loadingRoads)return 'Estimate · checking Google'
 return verified?'Mixed · '+verified+'/'+drives.length+' Google legs':'Estimate · Google unavailable'
}
function mileageSource(a){
 const all=a.flat(),fallback=all.filter(s=>s.p!==s.from&&!s.foot&&!s.google)
 const error=a.flatMap(driveSections).map(sec=>roadErrors.get(routeBody(sec))).find(Boolean)
 const info=error&&/quota|Routes API/.test(error)?error:''
 return '<div class="roadStatus"><strong>'+roadStatus(all)+'</strong>'+(fallback.length&&!loadingRoads?'<p>'+info+(info?' · ':'')+fallback.length+' estimated driving legs.</p><button class="outline" onclick="retryRoads()">'+(localStorage.getItem(keyName)?'Retry Google Maps':'Set up Google Maps')+'</button>':'')+'</div>'
}
function labelPosition(w,h,x,y,width,height,occupied,points){
let best=Infinity,position
let left=Math.max(5,Math.min(w-width-5,x-width/2)),top=Math.max(6,Math.min(h-height-27,y-height/2))
let xs=[x+13,x-width-13,left,5,w-width-5],ys=[top,y-height-14,y+14,6,h-height-27]
for(let b of occupied){xs.push(b.r+5,b.l-width-5);ys.push(b.b+5,b.t-height-5)}
for(let xx of xs)for(let yy of ys){
let l=Math.round(Math.max(5,Math.min(w-width-5,xx))),t=Math.round(Math.max(6,Math.min(h-height-27,yy))),r=l+width,b=t+height
let score=Math.hypot(Math.max(l-x,0,x-r),Math.max(t-y,0,y-b))+.15*Math.hypot(l+width/2-x,t+height/2-y)
if(score>=best)continue
for(const q of occupied)score+=100*Math.max(0,Math.min(q.r+4,r)-Math.max(l,q.l-4))*Math.max(0,Math.min(q.b+4,b)-Math.max(t,q.t-4))
for(const p of points)if(p.x>l-8&&p.x<r+8&&p.y>t-8&&p.y<b+8)score+=500
if(score<best){best=score;position={l,t,r,b}}
}
return position
}
function speechTail(rect,x,y,selected){
 const {l,r,t,b}=rect
 const horizontal=Math.max(l-x,x-r)>Math.max(t-y,y-b)
 const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v))
 const ax=horizontal?(x<l?l+2:r-2):clamp(x-6,l+21,r-21)
 const ay=horizontal?clamp(y-4,t+19,b-19):(y<t?t+2:b-2)
 const len=Math.hypot(x-ax,y-ay)||1
 const k=Math.min(1,21/len)
 const tx=ax+(x-ax)*k,ty=ay+(y-ay)*k
 const u=horizontal?0:7,v=horizontal?7:0
 const ink='#355529',paper=selected?'#4d3324':'#fff'
 const line=k<1?'<path d="M'+tx+' '+ty+' L'+x+' '+y+'" stroke="white" stroke-width="4"/><path d="M'+tx+' '+ty+' L'+x+' '+y+'" stroke="'+ink+'" stroke-width="2"/>':''
 const path='M'+(ax-u)+' '+(ay-v)+' L'+tx+' '+ty+' Q'+(ax+u*.2)+' '+(ay+v*.2)+' '+(ax+u)+' '+(ay+v)
 return line+'<path d="'+path+'" stroke="'+ink+'" fill="'+paper+'" stroke-linejoin="round" stroke-width="2"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="'+ink+'" stroke="white" stroke-width="1.7"/>'
}
function buildDayMap(box){
if(box.selectStop||!box.isConnected)return
const a=plans[day],sections=daySections(a),get=q=>box.querySelector(q),surface=get('.surface'),canvas=get('.canvas'),layer=get('.pinlayer'),msg=get('.mapmsg'),card=get('.focuscard'),groups=new Map()
let selected=-1,viewer=null,project,fit,disposed=false,motion=0
const anchors=new Map()
for(const sec of driveSections(a)){
 const result=roadResults.get(routeBody(sec))
 result?.legs.forEach((l,index)=>{
 for(const [id,loc] of [[sec.ids[index],l.start],[sec.ids[index+1],l.end]])if(id<15&&loc&&!anchors.has(id))anchors.set(id,{lat:loc.latitude,lng:loc.longitude})
 })
}
for(let s of a){
let pt=anchors.get(s.p)||routePoint(s.p),key=JSON.stringify(pt)
if(!groups.has(key))groups.set(key,{pt,stops:[]})
groups.get(key).stops.push(s)
}
const points=[...groups.values()].map(g=>g.pt)
if(a[0].p!==a[0].from)points.push(routePoint(a[0].from))
layer.innerHTML='<svg></svg>'
const leaders=layer.querySelector('svg')
for(let group of groups.values()){
let div=document.createElement('div');div.className='daypin';div.style.display='none'
div.innerHTML=group.stops.map(timeButton).join('')
layer.append(div);group.div=div
}
function layout(){
if(!viewer||!project||!surface.clientWidth)return
const w=surface.clientWidth,h=surface.clientHeight
let occupied=[{l:w-54,r:w,t:h-175,b:h}],lines=''
if(!card.hidden)occupied.push({l:card.offsetLeft,r:card.offsetLeft+card.offsetWidth,t:card.offsetTop,b:card.offsetTop+card.offsetHeight})
const seen=[]
for(const {pt,div} of groups.values()){
const point=project(pt)
if(!point||point.x<0||point.x>w||point.y<0||point.y>h){div.style.display='none';continue}
div.style.display='flex'
seen.push({...point,x:point.x,y:point.y,div,width:div.offsetWidth,height:div.offsetHeight})
}
seen.sort((a,b)=>b.height-a.height)
for(const {x,y,width,height,div} of seen){
const pos=labelPosition(w,h,x,y,width,height,occupied,seen)
div.style.left=pos.l+'px';div.style.top=pos.t+'px'
occupied.push(pos)
lines+=speechTail(pos,x,y,div.children.length===1&&div.querySelector('.active')!==null)

}
leaders.innerHTML=lines
}
let frame,pendingFrame
function changeFrame(url,overview=false){
 pendingFrame?.remove()
 const next=frame.cloneNode(false)
 pendingFrame=next
 next.style.opacity='0'
 next.style.pointerEvents='none'
 next.onload=()=>{
  if(disposed||pendingFrame!==next)return
  const old=frame
  frame=next;pendingFrame=null
  next.style.opacity='1';next.style.pointerEvents=''
  if(reduceMotion())old.remove()
  else next.animate(overview?[{opacity:0,transform:'scale(1.16)'},{opacity:1,transform:'scale(1)'}]:[{opacity:0},{opacity:1}],{duration:overview?850:460,easing:'ease-in-out'}).onfinish=()=>old.remove()
 }
 next.src=url
 surface.append(next)
}
function stopFlight(){cancelAnimationFrame(motion)}
function flyTo(pt,targetZoom=16,overview=false){
 stopFlight()
 const map=viewer,center=map.getCenter(),z=map.getZoom(),projection=map.getProjection()
 if(!projection||!center||reduceMotion()){map.moveCamera({center:pt,zoom:targetZoom});return}
 const start=projection.fromLatLngToPoint(center),end=projection.fromLatLngToPoint(new google.maps.LatLng(pt))
 const dx=end.x-start.x,dy=end.y-start.y,d=Math.hypot(dx,dy)
 const low=Math.min(z,targetZoom,Math.log2(Math.min(surface.clientWidth,surface.clientHeight)*.75/Math.max(d,.00001)))
 const duration=overview?1100:Math.min(1450,640+(z+targetZoom-2*low)*66)
 const smooth=t=>t*t*(3-2*t)
 const began=performance.now()
 function tick(now){
  if(disposed||viewer!==map)return
  const t=Math.min(1,(now-began)/duration),f=smooth(t)
  const zoom=overview?z+(targetZoom-z)*f:t<.45?z+(low-z)*smooth(t/.45):low+(targetZoom-low)*smooth((t-.45)/.55)
  const pan=overview&&targetZoom<z?f*f:f
  const center=projection.fromPointToLatLng(new google.maps.Point(start.x+dx*pan,start.y+dy*pan))
  map.moveCamera({center,zoom})
  if(t<1)motion=requestAnimationFrame(tick)
 }
 motion=requestAnimationFrame(tick)
}
canvas.addEventListener('pointerdown',stopFlight,true)
canvas.addEventListener('wheel',stopFlight,{passive:true,capture:true})
function fallback(reason){
viewer=null;layer.hidden=true;canvas.hidden=true;get('.mapTimes').hidden=false
if(!frame){
frame=document.createElement('iframe')
frame.title='Google Maps directions for '+(5+day)+' January'
frame.referrerPolicy='strict-origin-when-cross-origin'
frame.allowFullscreen=true
frame.src=previewURL(a);surface.append(frame)
surface.swapLayer=()=>{const url=new URL((pendingFrame||frame).src);url.searchParams.set('t',satellite?'h':'m');changeFrame(url.href)}
}
msg.textContent=(reason?reason+' ':'')+'Tap a time to view the stop.'
}
const note=()=>[a.some(s=>s.p===3)?'Genting shows departure time.':'',a.some(s=>s.arrival>=1440||s.end>=1440)?'+1 means the next day.':''].filter(Boolean).join(' ')
if(note())get('.mapstats').insertAdjacentHTML('afterend','<small class="timeNote">'+note()+'</small>')
function hideCard(){
 card.hidden=true
 surface.style.removeProperty('--cardSpace')
 if(viewer)layout()
}
box.addEventListener('keydown',e=>{if(e.key==='Escape'&&!card.hidden)hideCard()})
box.selectStop=i=>{
 stopFlight()
 selected=i
 box.querySelectorAll('[data-stop]').forEach(b=>{
  const on=+b.dataset.stop===i
  b.classList.toggle('active',on)
  b.setAttribute('aria-pressed',String(on))
 })
 if(i<0){hideCard();if(viewer)fit(true);if(frame){
 get('.mapTimes').scrollTo({top:0,behavior:reduceMotion()?'instant':'smooth'})
 changeFrame(previewURL(a),true)
}return}
 const s=a[i]
 card.hidden=false
 card.innerHTML=`<div class="row between"><strong class="row"><span class=stepNo>${i+1}</span>${stopTime(s)}</strong><div class=row>${editBtn(s)}<button class=icon aria-label="Close stop details">${I('x')}</button></div></div>${field('Location','<strong>'+esc(places[s.p][0])+'</strong>')}${field('Activity',esc(s.n))}${departureTime(s)?'<small>Departure time</small>':''}${conflict(s)?'<p class=timingAlert>'+conflict(s)+'</p>':''}`
 card.querySelector('[aria-label="Close stop details"]').onclick=hideCard
 surface.style.setProperty('--cardSpace',card.offsetHeight+38+'px')
 if(!reduceMotion())card.animate([{opacity:0,transform:'translateY(14px) scale(.98)'},{opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.16,1,.3,1)'})
 if(viewer){layout();flyTo(anchors.get(s.p)||routePoint(s.p))}
 if(frame){
  const rail=get('.mapTimes'),active=rail.querySelector('.active')
  if(active)rail.scrollTo({top:active.offsetTop-(rail.clientHeight-active.offsetHeight)/2,behavior:reduceMotion()?'instant':'smooth'})
  changeFrame('https://maps.google.com/maps?output=embed&t='+(satellite?'h':'m')+'&z=16&q='+encodeURIComponent(namedPoint(s.p)))
 }
}
function authError(){fallback('Google Maps could not verify the key.')}
let resize=new ResizeObserver(()=>{if(viewer){if(selected<0)fit();else layout()}})
resize.observe(surface)
let cleanup=new MutationObserver(()=>{if(!box.isConnected){disposed=true;stopFlight();resize.disconnect();cleanup.disconnect();window.removeEventListener('mapautherror',authError);box.overlay?.setMap(null)}})
cleanup.observe($('content'),{childList:true})
if(loadingRoads&&numberedMode&&localStorage.getItem(keyName)){msg.textContent='Checking Google road distances…';return}
if(!numberedMode||!localStorage.getItem(keyName)){fallback(numberedMode?'Save a Maps key in Settings to attach times to locations.':'');return}
if(authFailed){authError();return}
window.addEventListener('mapautherror',authError)
async function start(){
let api=await loadGoogle(),{Map:GMap}=await api.importLibrary('maps')
if(disposed)return;if(authFailed){authError();return}
let bounds=new api.LatLngBounds();points.forEach(p=>bounds.extend(p))
const map=new GMap(canvas,{center:points[0],isFractionalZoomEnabled:true,zoom:12,streetViewControl:false,mapTypeId:satellite?'hybrid':'roadmap',mapTypeControl:false,fullscreenControl:false,gestureHandling:'greedy',clickableIcons:false,zoomControl:true})
viewer=map;surface.klMap=map;layer.hidden=false;get('.mapTimes').hidden=true
fit=(animated=false)=>{
 const projection=map.getProjection()
 if(!animated||!projection){
  if(points.length===1){map.setCenter(points[0]);map.setZoom(15)}
  else map.fitBounds(bounds,58)
  return
 }
 const sw=projection.fromLatLngToPoint(bounds.getSouthWest()),ne=projection.fromLatLngToPoint(bounds.getNorthEast())
 const center=projection.fromPointToLatLng(new api.Point((sw.x+ne.x)/2,(sw.y+ne.y)/2))
 const w=Math.max(1,surface.clientWidth-116),h=Math.max(1,surface.clientHeight-116)
 const zoom=Math.min(15,Math.log2(Math.min(w/Math.max(.000001,ne.x-sw.x),h/Math.max(.000001,sw.y-ne.y))))
 flyTo(center.toJSON(),map.get('isFractionalZoomEnabled')?zoom:Math.floor(zoom),true)
}
class Layer extends api.OverlayView{
onAdd(){}
onRemove(){}
draw(){if(viewer!==map)return;project=p=>this.getProjection().fromLatLngToContainerPixel(new api.LatLng(p));layout()}
}
box.overlay=new Layer();box.overlay.setMap(map)
if(selected<0)fit();else box.selectStop(selected)
msg.textContent='Finding roads between stops…'
let failed=0
await Promise.all(sections.map(async sec=>{
let path
try{path=await roadLine(sec)}catch{failed++;return}
if(disposed||viewer!==map)return
path.forEach(p=>bounds.extend(p))
let color=sec.mode==='WALK'?'#a645a4':'#4935f5'
new api.Polyline({map,path,strokeColor:sec.mode==='WALK'?'#5d184e':'#211197',strokeWeight:8,strokeOpacity:1,clickable:false,zIndex:1})
new api.Polyline({map,path,strokeColor:color,strokeWeight:5,strokeOpacity:1,clickable:false,zIndex:2,icons:[{icon:{path:api.SymbolPath.FORWARD_CLOSED_ARROW,fillColor:'#fff',fillOpacity:1,strokeColor:color,strokeWeight:1,scale:2.4},offset:'50%',repeat:'115px'}]})
}))
if(disposed||viewer!==map)return
if(failed&&failed===sections.length){msg.textContent='Road directions unavailable. Choose Google directions to see the route.';return}
if(selected<0)fit()
msg.textContent=!sections.length?'All stops are at one location.':failed?'Some legs are unavailable. Open in Google Maps to see driving directions.':'Driving route in blue. Times and distances are estimates.'
}
start().catch(()=>fallback('Google Maps is unavailable.'))
}
