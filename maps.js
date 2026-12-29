let helpSerial=0
function tripHelp(label,content){
 const id='trip-tip-'+(++helpSerial)
 return `<button type="button" class="infoMark" aria-label="${label}" aria-expanded="false" aria-controls="${id}" aria-haspopup="dialog"><span aria-hidden="true">i</span></button><div popover="manual" role="dialog" aria-label="${label}" class="tripPop" id="${id}" hidden><div class="popTop"><b>${label}</b><button type="button" class="popClose" aria-label="Close help">×</button></div><div class="tripHelpBody">${content}</div></div>`
}
;(()=>{
 let active,delay
 function clear(){
  clearTimeout(delay)
  if(!active)return
  const {mark,pop}=active
  active=null
  mark.setAttribute('aria-expanded','false')
  if(pop.hidePopover && pop.isConnected && pop.matches(':popover-open'))pop.hidePopover()
  pop.hidden=true
 }
 function place(){
  if(!active)return
  const {mark,pop}=active
  if(!mark.isConnected||!mark.getClientRects().length)return clear()
  const r=mark.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight
  const x=Math.min(innerWidth-w-12,Math.max(12,r.left+(r.width-w)/2))
  const y=r.bottom+h+18<=innerHeight?r.bottom+5:r.top-h-5
  pop.style.left=x+'px'
  pop.style.top=Math.max(12,Math.min(innerHeight-h-12,y))+'px'
 }
 function open(mark,pinned){
  clearTimeout(delay)
  if(active?.mark===mark){active.pinned ||= pinned;return}
  clear()
  const pop=document.getElementById(mark.getAttribute('aria-controls'))
  if(!pop)return
  active={mark,pop,pinned}
  pop.hidden=false
  pop.showPopover?.()
  mark.setAttribute('aria-expanded','true')
  place()
 }
 document.addEventListener('pointerover',e=>{
  if(e.pointerType!=='mouse')return
  const mark=e.target.closest('.infoMark')
  if(active&&!active.mark.isConnected)clear()
  if(mark&&!active?.pinned)open(mark,false)
  if(active?.pop.contains(e.target))clearTimeout(delay)
 })
 document.addEventListener('pointerout',e=>{
  if(active&&!active.pinned&&(active.mark.contains(e.target)||active.pop.contains(e.target))){
   clearTimeout(delay)
   delay=setTimeout(clear,220)
  }
 })
 document.addEventListener('pointerdown',e=>{
  if(active&&!active.pop.contains(e.target)&&!active.mark.contains(e.target))clear()
 },true)
 document.addEventListener('click',e=>{
  const mark=e.target.closest('.infoMark')
  if(mark){
   e.preventDefault()
   if(active?.mark===mark&&active.pinned)clear()
   else open(mark,true)
  }else if(e.target.closest('.popClose')){
   const target=active?.mark
   clear()
   target?.focus({preventScroll:true})
  }
 })
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&active){
   e.preventDefault();e.stopPropagation()
   const target=active.mark
   clear();target.focus({preventScroll:true})
  }
 },true)
 document.addEventListener('toggle',e=>{
  if(active?.pop===e.target&&e.newState==='closed')clear()
 },true)
 document.addEventListener('scroll',e=>{
  if(active&&e.target!==active.pop)place()
 },true)
 window.addEventListener('resize',place)
})()
function mapKey(k){return localStorage.getItem(k)||(typeof sharedKeys==='object'?sharedKeys[k]:null)}
const pinColors=['#476b39','#ad4266','#365d97','#905425','#76509b','#007973','#ac3b30','#64562c','#9b428d','#286e87','#684034','#536194']
function pinColor(i){return pinColors[i]||'hsl('+Math.round(i*137.508%360)+',58%,34%)'}
const mapTheme=()=>localStorage.getItem('falMapStyle')||'night'
function streetPaint(){
 if(satellite||mapTheme()==='classic')return {}
 return mapTheme()==='mono'?{'raster-saturation':-1,'raster-contrast':-.12}:{'raster-saturation':-.38,'raster-hue-rotate':-16,'raster-contrast':-.09,'raster-brightness-min':.06}
}
// TomTom provides map tiles and routing; TomTom and Geoapify provide independent search results.
let satellite=localStorage.getItem('klLayer')==='hybrid'
const keyName='kl-tomtom-browser-key', usageKey='kl-tomtom-usage-v1', geoKey='kl-geoapify-browser-key', geoUsageKey='kl-geoapify-usage-v1', geoLimit=2700
try{for(const k of ['kl-google-browser-key','kl-demo-usage-v1','kl-demo-blocks'])localStorage.removeItem(k)}catch{}
let mapLibrary, providerFailures={}
function mapLayers(){return `<div class=mapLayers role=group aria-label="Map view"><button type=button aria-pressed="${!satellite}" onclick="setLayer(false)">Map</button><button type=button aria-pressed="${satellite}" onclick="setLayer(true)">Satellite</button></div>`}
function setLayer(on){
 if(satellite===on)return
 satellite=on;localStorage.setItem('klLayer',on?'hybrid':'roadmap')
 document.querySelectorAll('.mapLayers').forEach(g=>{g.firstElementChild.setAttribute('aria-pressed',String(!on));g.lastElementChild.setAttribute('aria-pressed',String(on))})
 document.querySelectorAll('.layerTile').forEach(updateLayerTile)
 document.querySelectorAll('.mapview,.surface').forEach(v=>v.swapLayer?.())
}
function localUsage(){try{return JSON.parse(localStorage.getItem(usageKey)||'{}')}catch{return {}}}
function usageMonth(){return new Date().toISOString().slice(0,7)}
function count(api){const u=localUsage();return u.month===usageMonth()?Number(u[api]||0):0}
const limits={Search:2250,Routes:18000,Tiles:180000}
function takeRequest(api){
 if(!mapKey(keyName))throw Error('Set up your TomTom key in Settings.')
 if(providerFailures[api])throw Error(providerFailures[api])
 if(count(api)>=limits[api]){providerFailures[api]='Local '+api+' request budget reached this month.';throw Error(providerFailures[api])}
 let u=localUsage();if(u.month!==usageMonth())u={month:usageMonth()}
 u[api]=(u[api]||0)+1;localStorage.setItem(usageKey,JSON.stringify(u))
}
function issue(api,status){
 let e=api+' request failed'+(status?' (HTTP '+status+')':'')
 if(status===401||status===403)e=api+' access denied ('+status+'). Check the key and allowed domain.'
 if(status===429)e=api+' limit reached (429). Check TomTom Analytics before retrying.'
 if(status===401||status===403||status===429)providerFailures[api]=e
 return e
}
function manualSearch(){return localStorage.getItem('klManualV2')==='1'}
function geoDay(){return new Intl.DateTimeFormat('en-CA',{timeZone:'UTC',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
function geoCount(){try{let u=JSON.parse(localStorage.getItem(geoUsageKey)||'{}');return u.day===geoDay()?Number(u.count||0):0}catch{return 0}}
function takeGeoRequest(){
 if(!mapKey(geoKey))throw Error('Add a Geoapify key in Settings.')
 if(providerFailures.Geoapify)throw Error(providerFailures.Geoapify)
 if(geoCount()>=geoLimit)throw Error('Geoapify local daily search budget reached.')
 localStorage.setItem(geoUsageKey,JSON.stringify({day:geoDay(),count:geoCount()+1}))
}
function searchConfigured(){return !!(mapKey(keyName)||mapKey(geoKey))}
function colourPicker(){
 const themes=[
  ['night','Midnight',['#24304b','#496780','#98b2ce']],
  ['soft','Fal & Fal pastels',['#a0bf92','#f1d6df','#b7deea']],
  ['matchaBrown','Matcha Brown'],['matchaStrawberry','Matcha Strawberry'],
  ['strawberryChocolate','Strawberry Chocolate'],
  ['classic','Original',['#a9cf91','#86c6ef','#ffce76']],
  ['mono','Greyscale',['#505050','#999','#e0e0e0']]
 ]
 const current=themes.find(t=>t[0]===mapTheme())||themes[0]
 const preview=([id,name,tones])=>{
  const p=mapPalettes[id]
  const colours=tones||[p.trees,p.major,p.blocks]
  return `<span class=swatches aria-hidden=true>${colours.map(c=>'<i style="background:'+c+'"></i>').join('')}</span><span>${esc(name)}</span>`
 }
 return `<div class=themeLabel>Street map colours</div><details class=themePicker>
 <summary><span class=themePreview>${preview(current)}</span>${chevron}</summary>
 <input type=hidden name=streetStyle value="${current[0]}">
 ${themes.map(t=>`<button type=button aria-pressed="${t===current}" value="${t[0]}" onclick="pickTheme(this)"><span class=themePreview>${preview(t)}</span>${I('check')}</button>`).join('')}</details>`
}
function pickTheme(button){
 const picker=button.closest('details'),summary=picker.querySelector('summary')
 picker.querySelector('input').value=button.value
 for(const b of picker.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===button))
 summary.firstElementChild.replaceWith(button.firstElementChild.cloneNode(true))
 picker.open=false
 summary.focus({preventScroll:true})
}
function keySettings(){return `${colourPicker()}<details><summary>TomTom Maps · ${mapKey(keyName)?'Key saved':'Set up'} ${chevron}</summary><p>TomTom supplies maps, satellite, road routes and destination search. MapLibre renders the map.</p><label>TomTom key<input type=password name=mapsKey autocomplete=off placeholder="${mapKey(keyName)?'••••••••  Saved on this browser':'Paste your TomTom API key'}"></label><p role=status data-status="mapsKey">${mapKey(keyName)?'Leave blank to keep your key. Save changes to replace it.':'New keys save automatically when pasted.'}</p>${mapKey(keyName)?'<label><input type=checkbox name=clearKey style="width:auto"> Remove saved key</label>':''}<p>Browser request counters this month: ${Object.keys(limits).map(api=>api+' '+count(api)+'/'+limits[api]).join(' · ')}.</p></details><details data-geo-settings><summary>Geoapify Search · ${mapKey(geoKey)?'Key saved':'Set up'} ${chevron}</summary><p>Search both providers for more places. Geoapify can find places even if TomTom search fails. It uses a separate free account and key.</p><p><a href="https://myprojects.geoapify.com/" target="_blank" rel="noopener">Get a free Geoapify API key</a></p><label>Geoapify key<input type=password name=geoKey autocomplete=off placeholder="${mapKey(geoKey)?'••••••••  Saved on this browser':'Paste your Geoapify API key'}"></label><p role=status data-status="geoKey">${mapKey(geoKey)?'Leave blank to keep your key. Save changes to replace it.':'New keys save automatically when pasted.'}</p>${mapKey(geoKey)?'<label><input type=checkbox name=clearGeoKey style="width:auto"> Remove saved key</label>':''}<p>Browser searches today: ${geoCount()}/${geoLimit} (local safeguard, not official account usage).</p></details><label><input type=checkbox name=manual style="width:auto" ${manualSearch()?'checked':''}> Search only on tap</label><p>Restrict keys to the site's domain if supported. Keys stay in this browser on this site. GitHub Pages and the private site need separate setup.</p><code style="overflow-wrap:anywhere">${esc(location.origin)}</code>${Object.values(providerFailures).map(e=>'<p class=note>'+esc(e)+'</p>').join('')}`}
const keyFields=[[keyName,'mapsKey','clearKey'],[geoKey,'geoKey','clearGeoKey']]
function writeKey(key,value){
 if(value)localStorage.setItem(key,value)
 else localStorage.removeItem(key)
 if(localStorage.getItem(key)!==(value||null))throw Error('Storage unavailable')
}
function bindKeySettings(form){
 const initial=keyFields.map(([key])=>localStorage.getItem(key))
 for(const [key,name] of keyFields){
  const input=form.elements[name],status=form.querySelector('[data-status='+name+']')
  function saveNew(){
   const value=input.value.trim()
   if(!value||localStorage.getItem(key))return
   try{
    writeKey(key,value)
    input.value='';input.placeholder='••••••••  Saved on this browser'
    status.textContent='Saved on this browser. Close settings to use your key.'
    const summary=input.closest('details').querySelector('summary')
    summary.firstChild.nodeValue=summary.firstChild.nodeValue.replace('Set up','Key saved')
   }catch{status.textContent='Could not save the key. Check browser storage and try again.'}
  }
  input.addEventListener('input',e=>{if(e.inputType==='insertFromPaste'||e.inputType==='insertReplacementText')saveNew()})
  input.addEventListener('change',saveNew)
 }
 modal.addEventListener('close',()=>{
  if(keyFields.some(([key],i)=>localStorage.getItem(key)!==initial[i])&&!shared)location.reload()
 },{once:true})
}
function storeKey(v){
 try{
  for(const [key,name,clear] of keyFields){
   const value=v[name]?.trim()
   if(v[clear])writeKey(key,null)
   else if(value)writeKey(key,value)
  }
  if(v.streetStyle)localStorage.setItem('falMapStyle',v.streetStyle)
  localStorage.setItem('klManualV2',v.manual?'1':'0')
  return true
 }catch{return fail('Could not save settings. Check that this site can store data in your browser.')}
}
// These are external navigation URLs, never API calls or embedded map requests.
function openPlace(p){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(destination(p))}
function loadMapLibre(){
 if(!mapLibrary){
 const css=document.createElement('link');css.rel='stylesheet';css.href='https://unpkg.com/maplibre-gl@6.23.1/dist/maplibre-gl.css';document.head.append(css)
 mapLibrary=import('https://unpkg.com/maplibre-gl@6.23.1/dist/maplibre-gl.mjs').catch(()=>{mapLibrary=null;throw Error('MapLibre could not load. Check your connection.')})
 }
 return mapLibrary
}
function tileStyle(){
 const key=encodeURIComponent(mapKey(keyName)||'')
 const base='https://api.tomtom.com/maps/orbis/display/'
 const tiles=satellite?base+'satellite/tile/{z}/{x}/{y}?apiVersion=2&key='+key:base+'raster/tile/{z}/{x}/{y}?apiVersion=2&style=street-light&tileSize=256&key='+key
 return {version:8,sources:{basemap:{type:'raster',tiles:[tiles],tileSize:256,maxzoom:satellite?19:22,attribution:'© <a href="https://www.tomtom.com/" target="_blank" rel="noopener">TomTom</a> · © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'+(satellite?' · Vantor':'')}},layers:[{id:'basemap',type:'raster',source:'basemap',paint:streetPaint()}]}
}

function tintStyle(style){
 if(!style.layers?.length||!Object.values(style.sources||{}).some(src=>src.type==='vector'))throw Error('No vector layers')
 for(const l of style.layers){
  const id=(l.id+' '+l['source-layer']).toLowerCase(),p=l.paint??={}
  if(l.type==='background')p['background-color']='#fff8f2'
  if(l.type==='fill'){
   const color=/water|ocean|lake|river/.test(id)?'#b7deea':/building/.test(id)?'#f1d6df':/forest|wood/.test(id)?'#a0bf92':/park|grass|garden|green|vegetation/.test(id)?'#c6dcb0':/residential|urban|landcover/.test(id)?'#fbefe9':null
   if(color)p['fill-color']=color
  }
  if(l.type==='line'&&/road|street|motorway|highway/.test(id))p['line-color']=/case|casing|outline/.test(id)?'#e2cfbd':/motorway|trunk|highway/.test(id)?'#edc799':'#fffefa'
  if(l.type==='symbol'&&l.layout?.['text-field'])Object.assign(p,{'text-color':/water|river/.test(id)?'#326477':'#553929','text-halo-color':'#fffaf4','text-halo-width':1.4})
 }
 return style
}
const mapPalettes={
 matchaBrown:{land:'#f4f3de',blocks:'#e9edcf',buildings:'#d6bda4',trees:'#95b17a',parks:'#bbd394',water:'#9ecfc5',major:'#a56b49',minor:'#fff8e8',edge:'#c49c76',text:'#513529',poi:'#476039'},
 matchaStrawberry:{land:'#fff6f0',blocks:'#fbe9e4',buildings:'#f2c5d2',trees:'#93ba79',parks:'#c6e1a4',water:'#acd9d2',major:'#dc7095',minor:'#fffdf4',edge:'#d999ab',text:'#3c5531',poi:'#9f395d'},
 strawberryChocolate:{land:'#fff2ee',blocks:'#fae1e5',buildings:'#deb6a7',trees:'#c69b88',parks:'#ebbdc5',water:'#b4d5df',major:'#a05543',minor:'#ffcfde',edge:'#cf8299',text:'#563127',poi:'#a33359'}
}
function paintPalette(l,id,p,c,hybrid,road){
 if(l.type==='background')p['background-color']=c.land
 if(l.type==='fill'){
  p['fill-color']=/water|ocean|lake|river/.test(id)?c.water:/building/.test(id)?c.buildings:/forest|wood/.test(id)?c.trees:/park|grass|garden|green|vegetation/.test(id)?c.parks:/residential|urban|commercial/.test(id)?c.blocks:c.land
 }
 if(l.type==='line'&&road.test(id)){
  const outline=/case|casing|outline|border/.test(id)
  p['line-color']=outline?c.edge:/motorway|highway|trunk|primary/.test(id)?c.major:c.minor
 }
 if(l.type==='symbol'&&l.layout?.['text-field']&&!/shield/.test(id)){
  const poi=/poi|amenity|shop|hotel|restaurant|station|transit|attraction/.test(id)
  Object.assign(p,{'text-color':hybrid?c.land:poi?c.poi:c.text,'text-halo-color':hybrid?c.text:c.land,'text-halo-width':1.5})
 }
}
// Mute the basemap after palette selection, preserving contrast and opacity.
function mutedRoad(hex){
 const rgb=hex.slice(1).match(/../g).map(c=>parseInt(c,16))
 const grey=.21*rgb[0]+.72*rgb[1]+.07*rgb[2]
 return '#'+rgb.map(v=>Math.round(.55*v+.45*grey).toString(16).padStart(2,'0')).join('')
}
const streetStyles=new Map()
async function styledMap(){
 const hybrid=satellite,theme=mapTheme(),dark=hybrid||theme==='night'
 if(!hybrid&&theme==='mono')return tileStyle()
 const key=mapKey(keyName),name='basic_street-'+(dark?'dark':'light'),id=name+key
 if(!streetStyles.has(id))streetStyles.set(id,fetch('https://api.tomtom.com/maps/orbis/assets/styles/0.*/style?apiVersion=1&map='+name+'&key='+encodeURIComponent(key),{signal:AbortSignal.timeout(8000),cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).catch(()=>{streetStyles.delete(id);return null}))
 const style=structuredClone(await streetStyles.get(id))
 if(!style?.layers?.length||!Object.values(style.sources||{}).some(s=>s.type==='vector'))return tileStyle()
 if(!dark&&theme==='soft')tintStyle(style)
 const road=/road|street|motorway|highway|transportation|carriageway|trunk|primary|secondary|local route/
 const label=l=>(l.id+' '+l['source-layer']).toLowerCase()
 if(hybrid){
  const base=tileStyle()
  style.sources.falPhoto=base.sources.basemap
  style.layers=[{...base.layers[0],id:'fal-photo',source:'falPhoto'},...style.layers.filter(l=>l.type==='symbol'||l.type==='line'&&road.test(label(l)))]
 }
 for(const l of style.layers){
  const id=label(l),p=l.paint??={}
  if(l.type==='background'&&dark)p['background-color']='#19283e'
  if(l.type==='line'&&road.test(id)){
   const outline=/case|casing|outline|border/.test(id)
   p['line-color']=outline?(dark?'#402338':'#d89aad'):/motorway|highway|trunk|primary/.test(id)?'#f69abd':dark?'#ba7998':'#ffd6e3'
   if(hybrid)p['line-opacity']=outline ? .95 : .85
   else if(typeof p['line-opacity']==='number'){
    const alpha=p['line-opacity']
    if(alpha>0&&alpha<1)p['line-opacity']=alpha+(1-alpha)*.5
   }
  }
  if(mapPalettes[theme])paintPalette(l,id,p,mapPalettes[theme],hybrid,road)
  if(l.type==='line'&&road.test(id))p['line-color']=mutedRoad(p['line-color'])
  if(l.type!=='symbol')continue
  const poi=/poi|point.of.interest|amenity|shop|hotel|restaurant|station|transit|attraction/.test(id)
  if(poi&&l.layout?.['icon-image']){
   if(l.minzoom>11)l.minzoom=Math.max(11,l.minzoom-1.5)
   l.layout['icon-padding']=1
   if(l.layout['text-field']){l.layout['text-optional']=true;l.layout['icon-optional']=true}
  }
  if(!mapPalettes[theme]&&dark&&l.layout?.['text-field']&&!/shield/.test(id))Object.assign(p,{'text-color':poi?'#ffe0ee':'#f9fbff','text-halo-color':'#101e30','text-halo-width':1.5})
 }
 return style
}
// Distances, transverse offsets and animation speed are all in CSS pixels.
function driveScale(zoom){
 const t=Math.max(0,Math.min(1,(zoom-10)/5)),k=t*t*(3-2*t)
 const laneRadius=1.8+2.7*k
 return {laneRadius,radius:1.25*laneRadius,period:72+98*k,speed:9+41*k}
}
// Work in flat Mercator map pixels, before bearing and pitch are applied.
function groundPoint(lng,lat){
 return [lng/360,-Math.asinh(Math.tan(lat*Math.PI/180))/(2*Math.PI)]
}
function routePlane(map,w,h){
 const center=map.getCenter(),origin=groundPoint(center.lng,center.lat)
 const scale=512*2**map.getZoom()
 const local=([x,y])=>({x:(x-origin[0])*scale,y:(y-origin[1])*scale})
 // Recover the ground-plane homography from four public MapLibre projections.
 // Project the entire strip in the shader, including edges and rounded joins.
 const size=Math.min(100,h/4,w/4)
 function sample(x,y){
  return map.project([(origin[0]+size*x/scale)*360,
   Math.atan(Math.sinh(-2*Math.PI*(origin[1]+size*y/scale)))*180/Math.PI])
 }
 const a=sample(0,0),b=sample(1,0),c=sample(0,1),d=sample(1,1)
 const bx=b.x-d.x,by=b.y-d.y,cx=c.x-d.x,cy=c.y-d.y
 const dx=a.x-b.x-c.x+d.x,dy=a.y-b.y-c.y+d.y,det=bx*cy-by*cx
 const g=(dx*cy-dy*cx)/det,k=(bx*dy-by*dx)/det
 const matrix=new Float32Array([
  (b.x*(1+g)-a.x)/size,(b.y*(1+g)-a.y)/size,g/size,
  (c.x*(1+k)-a.x)/size,(c.y*(1+k)-a.y)/size,k/size,
  a.x,a.y,1
 ])
 const corners=[[0,0],[w,0],[0,h],[w,h]].map(pt=>{
  const p=map.unproject(pt)
  return local(groundPoint(p.lng,p.lat))
 })
 const extent=Math.min(8*Math.max(w,h),Math.ceil(Math.max(...corners.map(p=>Math.hypot(p.x,p.y))))+90)
 return {matrix,local,extent,origin,scale}
}
// Public Mapzen Terrarium tiles. Only coarse tile indices leave the browser.
const terrainTiles=new Map()
function terrainTile(x,y){
 const key=x+'/'+y
 if(terrainTiles.has(key))return terrainTiles.get(key)
 const pending=fetch('https://s3.amazonaws.com/elevation-tiles-prod/terrarium/11/'+key+'.png',{signal:AbortSignal.timeout(9000),referrerPolicy:'no-referrer'})
 .then(async response=>{
  if(!response.ok)throw Error('Terrain unavailable')
  const bitmap=await createImageBitmap(await response.blob(),{colorSpaceConversion:'none'})
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=256
  const ctx=canvas.getContext('2d')
  ctx.drawImage(bitmap,0,0);bitmap.close()
  const data=ctx.getImageData(0,0,256,256).data
  const heights=new Float32Array(65536)
  for(let i=0;i<heights.length;i++)heights[i]=data[i*4]*256+data[i*4+1]+data[i*4+2]/256-32768
  return heights
 }).catch(()=>{terrainTiles.delete(key);return null})
 if(terrainTiles.size>=32)terrainTiles.delete(terrainTiles.keys().next().value)
 terrainTiles.set(key,pending)
 return pending
}
async function sampleGround(legs){
 const tiles=new Map(),samples=[]
 for(const leg of legs)for(const point of leg.coords){
  const u=(point[0]+.5)*2048,v=(point[1]+.5)*2048,x=Math.floor(u),y=Math.floor(v)
  const key=x+'/'+y
  if(!tiles.has(key))tiles.set(key,{x,y})
  samples.push({point,tile:tiles.get(key),x:(u-x)*256,y:(v-y)*256})
 }
 if(tiles.size>32)return null
 await Promise.all([...tiles.values()].map(async tile=>{tile.data=await terrainTile(tile.x,tile.y)}))
 if([...tiles.values()].some(t=>!t.data))return null
 let min=Infinity,max=-Infinity
 for(const {point,tile,x,y} of samples){
  const i=Math.floor(x),j=Math.floor(y)
  const row=k=>tile.data[k*256+i]*(1-x+i)+tile.data[k*256+Math.min(i+1,255)]*(x-i)
  const height=row(j)*(1-y+j)+row(Math.min(j+1,255))*(y-j)
  min=Math.min(min,height);max=Math.max(max,height);point[2]=height
 }
 for(const {point} of samples)point[2]=Math.max(0,point[2]-min)
 return {min:Math.round(min),max:Math.round(max)}
}
// Distance-weighted simplification and corner rounding only affect display.
function overviewPath(points,zoom){
 const amount=Math.max(0,Math.min(1,(15-zoom)/5))
 if(!amount||points.length<3)return points
 const kept=[points[0]]
 for(let i=1;i<points.length-1;i++){
  if(points[i].d-kept.at(-1).d>=amount*1.65)kept.push(points[i])
 }
 kept.push(points.at(-1))
 return kept.map((p,i)=>{
  const span=Math.min(8*amount,p.d-kept[0].d,kept.at(-1).d-p.d)
  if(span<=0)return p
  let x=p.x,y=p.y,sum=1
  for(const dir of [-1,1])for(let j=i+dir;kept[j];j+=dir){
   const q=kept[j],w=1-Math.abs(q.d-p.d)/span
   if(w<=0)break
   x+=q.x*w;y+=q.y*w;sum+=w
  }
  return {...p,x:x/sum,y:y/sum}
 })
}
// Shared endpoints stay on the terrain. Only the later traversal rises locally.
function terrainZ(alt=0){return 3+18*Math.tanh(alt/1050)}
function liftOverlaps(runs,r){
 const grid=new Map(),cell=2*r,rise=1.15*r
 const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
 const key=(x,y)=>x*1048576+y
 for(const run of runs){
  const pts=run.coords,first=pts[0],last=pts.at(-1)
  if(pts.length<2)continue
  // Nearby segments share a channel. Ignore ordinary joins at a common stop.
  for(const p of pts){
   const ix=Math.floor(p.x/cell),iy=Math.floor(p.y/cell)
   p.lift=0
   if((run.start&&p.d-first.d<cell)||(run.end&&last.d-p.d<cell))continue
   for(let x=ix-1;x<=ix+1;x++)for(let y=iy-1;y<=iy+1;y++){
    const bucket=grid.get(key(x,y))
    if(!bucket)continue
    for(const q of bucket){
     if(q.id===run.id)continue
     const distance=Math.hypot(q.x-p.x,q.y-p.y)
     const weight=ease((cell-distance)/r)
     p.lift=Math.max(p.lift,(q.lift+rise)*weight)
    }
   }
  }
  // Ease over path distance, independent of the routing service's vertex density.
  // Keep the approach and departure level at each actual stop.
  const ramp=44+5*r
  for(let i=0;i<pts.length;i++){
   const p=pts[i]
   let lift=p.lift
   for(const dir of [-1,1])for(let j=i+dir;pts[j];j+=dir){
    const q=pts[j],gap=Math.abs(q.d-p.d)
    if(gap>=ramp)break
    lift=Math.max(lift,q.lift*ease(1-gap/ramp))
   }
   const approach=run.start?p.d-first.d:Infinity
   const departure=run.end?last.d-p.d:Infinity
   p.extra=lift*ease((Math.min(approach,departure)-cell)/ramp)
   p.z+=p.extra
  }
  for(const p of pts){
   const k=key(Math.floor(p.x/cell),Math.floor(p.y/cell))
   if(!grid.has(k))grid.set(k,[])
   grid.get(k).push({x:p.x,y:p.y,id:run.id,lift:p.extra})
  }
 }
}
function groundLanes(legs,local,extent,r,zoom=15){
 const runs=[],step=1.35*r
 for(const [id,leg] of legs.entries()){
  let prev,total=0,run=null
  for(const coord of leg.coords){
   const p=local(coord);p.alt=coord[2]||0
   if(!prev){prev=p;continue}
   const dx=p.x-prev.x,dy=p.y-prev.y,len=Math.hypot(dx,dy)
   if(!len)continue
   let lo=0,hi=1
   for(const [x,v] of [[prev.x,dx],[prev.y,dy]]){
    if(!v){if(Math.abs(x)>extent)hi=-1;continue}
    const a=(-extent-x)/v,b=(extent-x)/v
    lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b))
   }
   if(hi>lo){
    if(!run||lo>0){run={rgb:leg.rgb,coords:[],id,start:total===0&&lo===0};runs.push(run)}
    const n=Math.ceil((hi-lo)*len/step)
    for(let j=run.coords.length?1:0;j<=n;j++){
     const t=lo+(hi-lo)*j/n,x=prev.x+t*dx,y=prev.y+t*dy
     const alt=prev.alt+t*(p.alt-prev.alt)
     run.coords.push({x,y,d:total+t*len,z:terrainZ(alt)})
    }
   }
   if(hi<1||hi<=lo)run=null
   total+=len;prev=p
  }
  if(run)run.end=true
 }
 for(const run of runs)run.coords=overviewPath(run.coords,zoom)
 liftOverlaps(runs,r)
 return runs
}
const driveVertex=`#version 300 es
precision highp float;
layout(location=0) in vec2 position;
layout(location=1) in vec2 path;
layout(location=2) in vec3 color;
layout(location=3) in float heightPx;
uniform float tilt;
uniform float shadow;
uniform vec2 viewport;
uniform mat3 ground;
out vec2 route;
out vec3 ink;
void main(){
 vec3 p=ground*vec3(position,1.);
 // The ground shadow and the raised deck share identical road coordinates.
 float lift=heightPx*tilt;
 if(shadow>3.5 && shadow<4.5){
  p.y-=lift;
 }else if(shadow>2.5){
  // Extrude along the camera's projected world-up axis, including foreshortening.
  float depth=max(0.,path.x)*54.*sqrt(max(0.,1.-tilt*tilt))*length(vec2(ground[0].z,ground[1].z))/max(.001,tilt);
  p.z-=depth;
  p.xy-=vec2(0.,lift)+viewport*.5*depth;
 }else if(shadow>1.5){p.xy+=vec2(.6,1.4+lift*.025);}
 else {
  p.y-=lift;
  if(shadow>.5)p.y+=1.8*tilt;
 }
 if(shadow<2.5 && path.x<0.)p.x+=path.y*p.z;
 gl_Position=vec4(p.xy/viewport*vec2(2.,-2.)+vec2(-1.,1.)*p.z,0.,p.z);
 route=path;ink=color;
 // A longer sightline through the curved edges gives them more opacity.
 if(shadow>2.5 && path.x>=0. && (shadow<3.5 || shadow>4.5)){
  vec2 normal=vec2(cos(path.y),sin(path.y));
  vec2 across=normalize(vec2(ground[0].x,ground[1].x)-viewport.x*.5*vec2(ground[0].z,ground[1].z));
  float edge=abs(dot(normal,across));
  route.y=.73+.68*pow(edge,5.);
 }
}`
const driveFragment=`#version 300 es
precision highp float;
in vec2 route;
in vec3 ink;
uniform float offset;
uniform float shadow;
uniform float blendScale;
uniform float period;
uniform float radius;
out vec4 pixel;
float tint(float repeatPx){
 float p=fract(route.x/repeatPx-offset);
 float white=p<.15?mix(.70,.50,p/.15):
             p<.30?mix(.50,.25,(p-.15)/.15):
             mix(.25,0.,clamp((p-.30)/.20,0.,1.));
 // A semicircular boundary within the stroke, never a separate cap sprite.
 float x=p*repeatPx;
 float boundary=length(vec2(x,route.y))-radius;
 if(route.x-x>.001)white*=smoothstep(-.4,.4,boundary);
 return white;
}
void main(){
 // Crisp coin-style rim under the selected line. No lateral glow.
 if(shadow>3.5 && shadow<4.5){pixel=vec4(1.);return;}
 if(shadow>2.5){
  // Negative height tags the solid coin. The column uses premultiplied alpha.
  if(route.x<0.){pixel=vec4(ink*route.y,1.);return;}
  float alpha=(1.-smoothstep(0.,1.,route.x))*.44*route.y;
  pixel=vec4(ink*alpha,alpha);return;
 }
 if(shadow>1.5){pixel=vec4(0.,0.,0.,.14);return;}
 if(route.x<0.){pixel=vec4(ink*.42,.62);return;}
 if(shadow>.5){pixel=vec4(ink*.48,1.);return;}
 float white=mix(tint(period),tint(period*.5),blendScale);
 pixel=vec4(mix(ink,vec3(1.),white),1.);
}`
function driveMesh(legs,r){
 const line=[],ranges=[]
 for(const leg of legs){
  const start=line.length/8
  const rgb=leg.rgb,points=[]
  for(const coord of leg.coords){
   const {x,y,d}=coord,a=points.at(-1)
   if(a){
    const len=Math.hypot(x-a.x,y-a.y)
    if(!len)continue
    a.u=(x-a.x)/len;a.v=(y-a.y)/len
   }
   points.push({x,y,d,z:coord.z||0})
  }
  if(points.length<2)continue
  const vertex=(x,y,d,t,z)=>line.push(x,y,d,t,...rgb,z)
  // Thin vertical ties keep each deck visually anchored at its actual stops.
  for(const p of [points[0],points.at(-1)]){
   const tie=(side,z)=>vertex(p.x,p.y,-1,side,z)
   tie(-1,0);tie(1,0);tie(1,p.z)
   tie(-1,0);tie(1,p.z);tie(-1,p.z)
  }
  function fan(a,start,sweep){
   const n=Math.ceil(Math.abs(sweep)*5)
   for(let j=0;j<n;j++){
    vertex(a.x,a.y,a.d,0,a.z)
    for(const k of [j,j+1]){
     const angle=start+sweep*k/n
     vertex(a.x+r*Math.cos(angle),a.y+r*Math.sin(angle),a.d,r,a.z)
    }
   }
  }
  for(let i=0;i<points.length-1;i++){
   const a=points[i],b=points[i+1],{u,v}=a
   const edge=(p,t)=>vertex(p.x-v*t,p.y+u*t,p.d,t,p.z)
   edge(a,r);edge(a,-r);edge(b,r);edge(b,r);edge(a,-r);edge(b,-r)
   const angle=Math.atan2(v,u)
   if(!i)fan(a,angle+Math.PI/2,Math.PI)
   if(i===points.length-2)fan(b,angle-Math.PI/2,Math.PI)
   else{
    const turn=Math.atan2(u*b.v-v*b.u,u*b.u+v*b.v)
    if(Math.abs(turn)>.001)fan(b,angle-Math.sign(turn)*Math.PI/2,turn)
   }
  }
  ranges.push([start,line.length/8-start,leg.id])
 }
 return {vertices:new Float32Array(line),ranges}
}
const coinLift=3.25,coinRadius=6.8,coinReachPx=coinRadius*1.14
function stopMesh(stops,local,extent){
 const out=[],sides=48,radius=coinRadius,thickness=4.5,height=54
 for(const {point,rgb,z=3} of stops){
  const {x,y}=local(point)
  if(Math.max(Math.abs(x),Math.abs(y))>extent)continue
  const ring=Array.from({length:sides},(_,i)=>{
   const a=i*2*Math.PI/sides
   return [x+radius*Math.cos(a),y+radius*Math.sin(a),.62+.14*Math.cos(a),a]
  })
  const vertex=([u,v],dz,t,shade,color=rgb)=>out.push(u,v,t,shade,...color,z+coinLift+dz-thickness)
  function wall(a,b,beam){
   const put=(p,top)=>beam?vertex(p,thickness+height*top,top,p[3]):vertex(p,thickness*top,-1,p[2])
   put(a,0);put(b,0);put(b,1)
   put(a,0);put(b,1);put(a,1)
  }
  // Draw the rim, then its lid, then both faces of the translucent shell.
  for(let i=0;i<sides;i++)wall(ring[i],ring[(i+1)%sides],false)
  for(let i=0;i<sides;i++){
   vertex([x,y],thickness,-1,1)
   vertex(ring[i],thickness,-1,1)
   vertex(ring[(i+1)%sides],thickness,-1,1)
  }
  // White annulus sits on the coin face, outside the translucent column.
  const rim=(p,outer)=>vertex(outer?[x+(p[0]-x)*1.23,y+(p[1]-y)*1.23]:p,thickness,-1,1,[1,1,1])
  for(let i=0;i<sides;i++){
   const a=ring[i],b=ring[(i+1)%sides]
   rim(a,false);rim(a,true);rim(b,true)
   rim(a,false);rim(b,true);rim(b,false)
  }
  for(let i=0;i<sides;i++)wall(ring[i],ring[(i+1)%sides],true)
 }
 return new Float32Array(out)
}
// Test the visible centreline in CSS pixels, including terrain and overlap ramps.
function hitDrives(runs,m,tilt,point){
 const hits=new Map()
 for(const {id,coords} of runs){
  let a
  for(const {x,y,z} of coords){
   const w=m[2]*x+m[5]*y+m[8]
   if(w<=0){a=null;continue}
   const b={x:(m[0]*x+m[3]*y+m[6])/w,y:(m[1]*x+m[4]*y+m[7]-z*tilt)/w}
   if(a){
    const dx=b.x-a.x,dy=b.y-a.y,u=point.x-a.x,v=point.y-a.y
    const t=Math.max(0,Math.min(1,(u*dx+v*dy)/(dx*dx+dy*dy||1)))
    const d=Math.hypot(u-t*dx,v-t*dy)
    if(d<=13&&d<(hits.get(id)??Infinity))hits.set(id,d)
   }
   a=b
  }
 }
 const nearest=Math.min(...hits.values())
 return [...hits.keys()].filter(id=>hits.get(id)<=nearest+5)
  .sort((a,b)=>hits.get(a)-hits.get(b)||b-a)
}
function driveHighlight(runs,id,r){
 const selected=runs.filter(run=>run.id===id)
 const rim=driveMesh(selected,r+1.1).vertices
 const wall=[]
 for(const {coords,rgb} of selected){
  // Sweep the stop column along both edges of the selected road. Adjacent
  // sections share their cross-section so bends have no internal end caps.
  const sections=[]
  for(let i=0;i<coords.length;i++){
   const p=coords[i],a=coords[i-1]||p,b=coords[i+1]||p
   const normal=Math.atan2(b.y-a.y,b.x-a.x)+Math.PI/2
   sections.push([1,-1].map(sign=>({
    x:p.x+sign*r*Math.cos(normal),y:p.y+sign*r*Math.sin(normal),
    z:p.z,angle:normal+(sign<0?Math.PI:0)
   })))
  }
  const put=(p,h)=>wall.push(p.x,p.y,h,p.angle,...rgb,p.z+54*h)
  for(let i=1;i<sections.length;i++)for(let side=0;side<2;side++){
   const a=sections[i-1][side],b=sections[i][side]
   put(a,0);put(b,0);put(b,1)
   put(a,0);put(b,1);put(a,1)
  }
 }
 const vertices=new Float32Array(rim.length+wall.length)
 vertices.set(rim);vertices.set(wall,rim.length)
 return {vertices,base:rim.length/8,side:wall.length/8}
}
function legSummary(meters,seconds,target,ends){
 const k=meters/1000
 const [from,to]=ends.map(p=>esc(places[p][0]))
 return `<div><b aria-label="Stop ${target+1}">${target+1}</b><strong><span title="${from}">${from}</span><span title="${to}">→ ${to}</span></strong><button type=button aria-label="Close route summary">×</button></div>
 <small><span>${fmtKm(k)} km</span><span>${dur(Math.ceil(seconds/60))||'0m'}</span><span>≈${(k/state.eff).toFixed(2)} L</span></small>`
}
function installDriveLayer(map,features,pins,refreshLabels){
 const driving=features.filter(f=>f.properties.mode==='DRIVE')
 if(!driving.length&&!pins.length)return false
 const canvas=document.createElement('canvas'),host=map.getContainer()
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,depth:false})
 if(!gl)return false
 const program=gl.createProgram(),buffer=gl.createBuffer()
 for(const [type,src] of [[gl.VERTEX_SHADER,driveVertex],[gl.FRAGMENT_SHADER,driveFragment]]){
  const shader=gl.createShader(type)
  gl.shaderSource(shader,src);gl.compileShader(shader);gl.attachShader(program,shader);gl.deleteShader(shader)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS)){
  gl.deleteBuffer(buffer);gl.deleteProgram(program);return false
 }
 // Resolve the existing CSS colours (including generated HSL) once per leg.
 const swatch=document.createElement('canvas').getContext('2d',{willReadFrequently:true})
 const beamBuffer=gl.createBuffer()
 let chosen=-1,runs=[],projection,highlight
 const info=document.createElement('div')
 info.className='legWindow';info.hidden=true;info.setAttribute('role','status')
 host.parentElement.append(info)
 function positionSummary(x=info.offsetLeft,y=info.offsetTop){
  const surface=info.parentElement
  info.style.left=Math.max(0,Math.min(surface.clientWidth-info.offsetWidth,x))+'px'
  info.style.top=Math.max(0,Math.min(surface.clientHeight-info.offsetHeight,y))+'px'
 }
 const summaryResize=new ResizeObserver(()=>{if(info.isConnected&&!info.hidden)positionSummary()})
 summaryResize.observe(info.parentElement)
 summaryResize.observe(info)
 info.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||e.target.closest('button'))return
  const x=info.offsetLeft,y=info.offsetTop
  info.setPointerCapture(e.pointerId)
  info.onpointermove=m=>{
   if(m.pointerId===e.pointerId)positionSummary(x+m.clientX-e.clientX,y+m.clientY-e.clientY)
  }
  info.onlostpointercapture=()=>info.onpointermove=null
 })
 function selectLeg(id){
  info.hidden=id<0
  if(id>=0){
   host.parentElement.querySelector('.focuscard:not([hidden]) [aria-label="Close stop details"]')?.click()
   const {meters,seconds,target,ends,ink}=driving[id].properties
   info.style.setProperty('--leg',ink)
   info.innerHTML=legSummary(meters,seconds,target,ends)
   if(chosen<0)positionSummary(10,10)
   else positionSummary()
   info.querySelector('button').onclick=clear
  }
  chosen=id;highlight=null;schedule()
 }
 function pick(e){
  if(!projection)return
  const ids=hitDrives(runs,projection.matrix,projection.tilt,e.point)
  // Repeat taps cycle through coincident legs, then clear the selection.
  selectLeg(ids[ids.indexOf(chosen)+1]??-1)
 }
 function clear(){if(chosen!==-1)selectLeg(-1)}
 function escape(e){if(e.key==='Escape')clear()}
 host.clearDrive=clear
 host.addEventListener('keydown',escape)
 map.on('click',pick)
 const coins=gl.createBuffer()
 let coinCount=0
 const stops=pins.map(pin=>{
  const {pt,stop,stops}=pin
  swatch.fillStyle=pinColor(stop.i);swatch.fillRect(0,0,1,1)
  return {pin,ids:stops.map(s=>s.p),point:groundPoint(pt.lng,pt.lat),rgb:Array.from(swatch.getImageData(0,0,1,1).data.slice(0,3),c=>c/255)}
 })
 const legs=driving.map(f=>{
  swatch.fillStyle=f.properties.ink;swatch.fillRect(0,0,1,1)
  return {ends:f.properties.ends,coords:f.geometry.coordinates.map(([lng,lat])=>groundPoint(lng,lat)),rgb:Array.from(swatch.getImageData(0,0,1,1).data.slice(0,3),c=>c/255)}
 })
 canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1'
 canvas.setAttribute('aria-hidden','true')
 host.insertBefore(canvas,host.querySelector('.maplibregl-control-container'))
 gl.useProgram(program)
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
 function bind(target){
 gl.bindBuffer(gl.ARRAY_BUFFER,target)
 for(const [i,size,byte] of [[0,2,0],[1,2,8],[2,3,16],[3,1,28]]){
  gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,size,gl.FLOAT,false,32,byte)
 }
 }
 const uniform=name=>gl.getUniformLocation(program,name)
 const tiltLoc=uniform('tilt'),shadowLoc=uniform('shadow'),blendLoc=uniform('blendScale')
 const periodLoc=uniform('period'),radiusLoc=uniform('radius')
 const viewport=uniform('viewport'),offset=uniform('offset'),ground=uniform('ground')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let dirty=true,active=true,removed=false,frame=0,count=0,scale,phase=0,last=null,cache=null,ranges=[]
 function draw(now){
  frame=0
  if(removed||!active||document.hidden)return
  if(dirty){
   dirty=false
   const w=host.clientWidth,h=host.clientHeight
   if(!w||!h)return
   const native=map.getCanvas()
   if(canvas.width!==native.width||canvas.height!==native.height){
    canvas.width=native.width;canvas.height=native.height
   }
   gl.viewport(0,0,canvas.width,canvas.height);gl.uniform2f(viewport,w,h)
   scale=driveScale(map.getZoom())
   // Fixed map-distance octaves keep phase anchored while zooming.
   const zoom=map.getZoom(),octave=zoom-10+Math.log2(72/scale.period)
   const low=Math.floor(octave),fraction=octave-low
   gl.uniform1f(periodLoc,72*2**(zoom-10-low))
   gl.uniform1f(blendLoc,fraction*fraction*(3-2*fraction))
   const tilt=Math.sin(map.getPitch()*Math.PI/180)
   gl.uniform1f(tiltLoc,tilt)
   gl.uniform1f(radiusLoc,scale.radius)
   const plane=routePlane(map,w,h)
   const m=plane.matrix,shift=cache&&plane.local(cache.origin)
   if(cache&&cache.scale===plane.scale&&Math.max(Math.abs(shift.x),Math.abs(shift.y))+plane.extent<=cache.extent){
    // Translate the cached ground mesh while panning, pitching or rotating.
    for(let i=0;i<3;i++)m[i+6]+=m[i]*shift.x+m[i+3]*shift.y
   }else{
    cache={origin:plane.origin,scale:plane.scale,extent:plane.extent+220}
    runs=groundLanes(legs,plane.local,cache.extent,scale.laneRadius,zoom)
    highlight=null
    const mesh=driveMesh(runs,scale.radius)
    bind(buffer)
    gl.bufferData(gl.ARRAY_BUFFER,mesh.vertices,gl.DYNAMIC_DRAW)
    count=mesh.vertices.length/8;ranges=mesh.ranges
    const vertices=stopMesh(stops,plane.local,cache.extent)
    bind(coins);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.DYNAMIC_DRAW)
    coinCount=vertices.length/8
   }
   projection={matrix:m,tilt}
   gl.uniformMatrix3fv(ground,false,m)
  }
  gl.clear(gl.COLOR_BUFFER_BIT)
  if(!motion.matches&&last!==null)phase=(phase+(now-last)*.001*scale.speed/scale.period)%1
  last=now
  gl.uniform1f(offset,motion.matches?0:phase)
  bind(buffer)
  gl.uniform1f(shadowLoc,2)
  gl.drawArrays(gl.TRIANGLES,0,count)
  function stroke(start,size){
   gl.uniform1f(shadowLoc,1);gl.drawArrays(gl.TRIANGLES,start,size)
   gl.uniform1f(shadowLoc,0);gl.drawArrays(gl.TRIANGLES,start,size)
  }
  for(const [start,size,id] of ranges)if(id!==chosen)stroke(start,size)
  if(chosen!==-1){
   bind(beamBuffer)
   if(!highlight){
    highlight=driveHighlight(runs,chosen,scale.radius)
    gl.bufferData(gl.ARRAY_BUFFER,highlight.vertices,gl.DYNAMIC_DRAW)
   }
   gl.uniform1f(shadowLoc,4);gl.drawArrays(gl.TRIANGLES,0,highlight.base)
   bind(buffer)
   for(const [start,size,id] of ranges)if(id===chosen){
    gl.uniform1f(shadowLoc,0);gl.drawArrays(gl.TRIANGLES,start,size)
   }
   bind(beamBuffer)
   gl.uniform1f(shadowLoc,5);gl.drawArrays(gl.TRIANGLES,highlight.base,highlight.side)
  }
  bind(coins);gl.uniform1f(shadowLoc,3)
  gl.drawArrays(gl.TRIANGLES,0,coinCount)
  if(!motion.matches&&count)schedule()
 }
 function schedule(){if(!frame&&!removed&&active&&!document.hidden)frame=requestAnimationFrame(draw)}
 function update(){dirty=true;schedule()}
 const observer=new IntersectionObserver(entries=>{active=entries[0].isIntersecting;schedule()})
 observer.observe(host)
 motion.addEventListener('change',schedule)
 document.addEventListener('visibilitychange',schedule)
 map.on('move',update);map.on('resize',update)
 map.once('remove',()=>{
  removed=true;cancelAnimationFrame(frame);observer.disconnect()
  map.off('click',pick);host.removeEventListener('keydown',escape)
  summaryResize.disconnect();info.remove();delete host.clearDrive;gl.deleteBuffer(beamBuffer)
  motion.removeEventListener('change',schedule)
  document.removeEventListener('visibilitychange',schedule)
  gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteBuffer(coins);canvas.remove()
 })
 if(legs.length)sampleGround(legs).then(range=>{
  if(removed)return
  const source=host.closest('.whole')?.querySelector('.routeSource')
  if(source){
   const note=document.createElement('small')
   note.style.display='block'
   note.textContent=(legs.length>1?'Later drives rise at overlaps. ':'')+(range?'Estimated terrain · '+range.min+'–'+range.max+' m · ':'Terrain unavailable · Visual layers only')
   if(range){
    note.append('Mapzen terrain')
   }
   source.after(note)
  }
  // Share one endpoint elevation across arrivals, departures and repeat visits.
  for(const stop of stops){
   const ends=[]
   for(const leg of legs)leg.ends.forEach((id,i)=>{
    if(stop.ids.includes(id))ends.push(i?leg.coords.at(-1):leg.coords[0])
   })
   if(!ends.length)continue
   const alt=ends[0][2]||0
   for(const pt of ends)pt[2]=alt
   stop.z=stop.pin.z=terrainZ(alt)
  }
  cache=null;update();refreshLabels()
 }).catch(()=>{})
 schedule()
 return true
}
function routeArrow(map){
 if(map.hasImage('fal-forward'))return
 const c=document.createElement('canvas');c.width=24;c.height=24
 const ctx=c.getContext('2d')
 ctx.strokeStyle='white';ctx.lineWidth=4;ctx.lineJoin=ctx.lineCap='round'
 ctx.beginPath();ctx.moveTo(7,4);ctx.lineTo(16,12);ctx.lineTo(7,20);ctx.stroke()
 map.addImage('fal-forward',ctx.getImageData(0,0,24,24),{pixelRatio:2})
}
async function createMap(container,center,zoom=14){
 const [maplibre,style]=await Promise.all([loadMapLibre(),styledMap()])
 if(!container.isConnected)throw Error('Map closed')
 const map=new maplibre.Map({container,style,center:[center.lng,center.lat],zoom,attributionControl:true,maxZoom:20,transformRequest:(url,type)=>{
 if(url.startsWith('https://api.tomtom.com/')){
  if(type==='Tile')takeRequest('Tiles')
  const u=new URL(url);u.searchParams.set('key',mapKey(keyName));url=u.href
 }
 return {url}
 }})
 const zone=container.closest('.surface,.pickerFrame')||container
 function contain(e){if(e.cancelable&&(e.type.startsWith('gesture')||e.touches.length>1))e.preventDefault()}
 for(const type of ['touchmove','gesturestart','gesturechange'])zone.addEventListener(type,contain,{passive:false,capture:true})
 let vector=Object.values(style.sources).some(src=>src.type==='vector')
 let revision=0
 container.swapLayer=async()=>{const id=++revision,updated=await styledMap();if(id!==revision||!container.isConnected)return;vector=Object.values(updated.sources).some(src=>src.type==='vector');map.setStyle(updated,{diff:false})}
 map.on('error',e=>{if(vector&&container.isConnected&&e.sourceId&&map.getSource(e.sourceId)?.type==='vector'&&[401,403].includes(e.error?.status)){vector=false;map.setStyle(tileStyle(),{diff:false})}})
 map.addControl(new maplibre.NavigationControl({showCompass:false}),'top-right')
 return {map,maplibre}
}
async function searchPlaces(q,typeahead=false,center={lat:3.139,lng:101.687}){
 takeRequest('Search')
 const params=new URLSearchParams({key:mapKey(keyName),countrySet:'MY',limit:'8',lat:String(center.lat),lon:String(center.lng),typeahead:String(typeahead)})
 const res=await fetch('https://api.tomtom.com/search/2/search/'+encodeURIComponent(q)+'.json?'+params,{signal:AbortSignal.timeout(12000),cache:'no-store'})
 if(!res.ok)throw Error(issue('Search',res.status))
 const data=await res.json()
 return (data.results||[]).filter(r=>Number.isFinite(r.position?.lat)&&Number.isFinite(r.position?.lon)).map(r=>({lookup:true,source:'TomTom',name:r.poi?.name||r.address?.freeformAddress||q,address:r.address?.freeformAddress,area:r.address?.municipality||r.address?.municipalitySubdivision||'Kuala Lumpur',lat:r.position.lat,lng:r.position.lon}))
}
async function searchGeo(q,typeahead=false,center={lat:3.139,lng:101.687}){
 takeGeoRequest()
 const params=new URLSearchParams({text:q,format:'json',limit:'8',filter:'countrycode:my',bias:'proximity:'+center.lng+','+center.lat,apiKey:mapKey(geoKey)})
 const res=await fetch('https://api.geoapify.com/v1/geocode/'+(typeahead?'autocomplete':'search')+'?'+params,{signal:AbortSignal.timeout(12000),cache:'no-store'})
 if(!res.ok){let e='Geoapify search failed (HTTP '+res.status+').';if([401,403,429].includes(res.status)){e=res.status===429?'Geoapify rate limit reached. Check your account quota.':'Geoapify access denied. Check your key and domain restrictions.';providerFailures.Geoapify=e}throw Error(e)}
 const data=await res.json()
 return (data.results||[]).filter(r=>Number.isFinite(r.lat)&&Number.isFinite(r.lon)).map(r=>({lookup:true,source:'Geoapify',name:r.name||r.address_line1||r.formatted||q,address:r.formatted||r.address_line2||'',area:r.city||r.county||r.state||'Malaysia',lat:r.lat,lng:r.lon}))
}
function searchWords(text){
 return String(text||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\b(residensi|residences?|residency)\b/g,'residence').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
}
function rankPlaces(items,q,center={lat:3.139,lng:101.687}){
 const query=searchWords(q)
 if(!query)return []
 const tokens=query.split(' '),core=tokens.filter(t=>t!=='residence')
 const terms=core.length?core:tokens
 return items.map((c,index)=>{
  const name=searchWords(c.name),words=name.split(' '),address=searchWords([c.address,c.area].join(' ')).split(' ')
  const match=t=>words.includes(t)?10:words.some(w=>w.startsWith(t))?7:address.includes(t)?4:address.some(w=>w.startsWith(t))?2:0
  const scores=terms.map(match)
  const score=(name===query?150:name.startsWith(query)?90:name.includes(query)?70:0)
   +(tokens.every(t=>words.includes(t))?55:0)+(scores.every(Boolean)?30:0)
   +scores.reduce((a,b)=>a+b,0)+(name===terms.join(' ')?20:0)
  return {c,index,score,matched:scores.every(Boolean),distance:Math.hypot(c.lat-center.lat,c.lng-center.lng)}
 }).filter(r=>r.c.lookup||r.matched).sort((a,b)=>b.score-a.score||a.distance-b.distance||a.index-b.index).map(r=>r.c)
}
function distinctSearch(items){
 const norm=s=>(s||'').toLowerCase().replace(/[^a-z0-9]/g,'')
 return items.filter((c,i)=>!items.slice(0,i).some(a=>norm(a.name)===norm(c.name)&&Math.hypot(a.lat-c.lat,a.lng-c.lng)<.001))
}
async function searchProviders(q,typeahead,center){
 const providers=[]
 if(mapKey(keyName))providers.push({name:'TomTom',run:()=>searchPlaces(q,typeahead,center)})
 if(mapKey(geoKey))providers.push({name:'Geoapify',run:()=>searchGeo(q,typeahead,center)})
 return Promise.all(providers.map(async p=>{try{return {name:p.name,items:await p.run()}}catch(e){return {name:p.name,items:[],error:e.message}}}))
}
function settingsLink(container){const b=document.createElement('button');b.type='button';b.className='outline';b.textContent='TomTom settings';b.onclick=()=>{if(modal.open){modal.close();modal.classList.remove('closing');modal.inert=false}settings();modal.querySelector('details').open=true};container.append(b)}
async function pickerMap(view,center,select,status){
 const {map,maplibre}=await createMap(view,center,15)
 view.resizePicker=()=>map.resize()
 let marker=new maplibre.Marker({color:'#4a713a',draggable:true}).setLngLat([center.lng,center.lat]).addTo(map)
 const point=ll=>({lat:ll.lat,lng:ll.lng,adjust:true,name:'Dropped pin'})
 marker.on('dragend',()=>select(point(marker.getLngLat())))
 map.on('click',e=>select(point(e.lngLat)))

 map.on('error',e=>{if(e.sourceId&&view.isConnected)status.textContent=providerFailures.Tiles||'Map tiles unavailable. Check the TomTom key or connection. Search still works.'})
 const dialog=view.closest('dialog');let cleaned=false;const release=()=>{if(cleaned)return;cleaned=true;observer.disconnect();dialog?.removeEventListener('close',release);map.remove()};const observer=new MutationObserver(()=>{if(!view.isConnected)release()});dialog?.addEventListener('close',release,{once:true})
 observer.observe(document.body,{subtree:true,childList:true})
 return {pin(pt){if(Number.isFinite(pt.lat)&&Number.isFinite(pt.lng)){marker.setLngLat([pt.lng,pt.lat]);map.easeTo({center:[pt.lng,pt.lat],duration:reduceMotion()?0:450})}},map}
}
function mapBox(p,i,editor=false,j=day){
 const attrs=`class=mapbox data-day="${j}" data-p="${p}" data-i="${i}" data-editor="${editor}"`
 return editor?`<section ${attrs}><div class=mapbody></div></section>`:`<details ${attrs} ontoggle="if(this.open)mountMap(this)"><summary>${I('pin')} Map & search ${chevron}</summary><div class=mapbody></div></details>`
}
function updateLayerTile(btn){
 const next=satellite?'Street':'Satellite'
 btn.dataset.mode=next
 btn.setAttribute('aria-label','Switch to '+next.toLowerCase()+' map')
 btn.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/></svg>'+next
}
function fillPlace(c){
 const f=modal.querySelector('form').elements
 f.p.form.lookupChoice=c.lookup?{until:Date.now()+29*86400000}:null
 if(c.id!==undefined){f.p.value=c.id;customFields()}
 else{f.p.value=-1;customFields();f.place.value=c.name;f.place.placeholder='';f.area.value=c.area||'Kuala Lumpur';f.lat.value=c.lat.toFixed(6);f.lng.value=c.lng.toFixed(6);f.park.value=c.park||''}
 f.p.form.updateActivity?.()
}
function placeHelp(){return tripHelp('Finding a place',(manualSearch()?'Press Search after typing. ':'Results appear as you type. ')+'Choose a result or tap the map. Drag the pin to adjust.'+(!mapKey(geoKey)?' Add Geoapify in Settings for more results.':''))}
async function mountMap(box){
if(box.loaded)return
box.loaded=true
let {p,i,editor,day:target}=box.dataset,place=places[p],body=box.querySelector('.mapbody'),isEdit=editor==='true',api,selected
body.innerHTML=`<div class=row><input aria-label="Search places" type=search placeholder="Search places in Malaysia"><button type=button class=solid>Search</button></div><div class=hits></div><p class=mapstatus role=status>Loading TomTom map…</p>${mapLayers()}<div class=mapview></div><div class=pick></div><a target=_blank rel=noopener href="${openPlace(p)}">Open in Google Maps</a>`
let el=q=>body.querySelector(q),input=el('input'),status=el('.mapstatus'),hits=el('.hits'),view=el('.mapview'),pick=el('.pick'),link=el('a')
let timer
const searchButton=el('button'),frame=document.createElement('div'),overlay=document.createElement('div'),tile=document.createElement('button')
frame.className='pickerFrame';overlay.className='pickerOverlay';tile.className='layerTile';tile.type='button'
tile.onclick=()=>setLayer(!satellite);updateLayerTile(tile)
searchButton.setAttribute('aria-label','Search');searchButton.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>'
if(!isEdit)status.insertAdjacentHTML('afterend',placeHelp())
el('.mapLayers').remove();overlay.append(input.parentElement,hits);frame.append(view,overlay,tile);body.prepend(frame)
if(isEdit){
 const f=modal.querySelector('form').elements
 if(f.p.value!==''&&+f.p.value>=0){let id=+f.p.value,[name,area,lat,lng]=places[id];selected={id,name,area,lat,lng}}
 else if(f.p.value==='-1'&&f.lat.value)selected={name:f.place.value,area:f.area.value,lat:+f.lat.value,lng:+f.lng.value}
 box.pickLocation=choose
 const adjust=()=>{if(f.p.value==='-1'&&f.lat.value&&f.lng.value&&f.lat.validity.valid&&f.lng.validity.valid){selected={name:f.place.value,area:f.area.value,lat:+f.lat.value,lng:+f.lng.value};api?.pin({lat:selected.lat,lng:selected.lng})}}
 f.lat.onchange=f.lng.onchange=()=>{f.p.form.lookupChoice=null;adjust()}
}
function choose(c){
if(!box.isConnected)return
clearTimeout(timer);seq++;status.textContent='Location selected.'
if(c.adjust&&selected){
 const f=isEdit?modal.querySelector('form').elements:null
 const custom=f?.p.value==='-1'
 c={...c,name:custom?f.place.value:selected.name,area:custom?f.area.value:selected.area,park:custom?f.park.value:places[selected.id]?.[4]}
}
box.pendingSearch=false;selected=c;hits.replaceChildren();api?.pin({lat:c.lat,lng:c.lng})
link.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(c.id!==undefined?destination(c.id):c.lat+','+c.lng)
if(isEdit){
 fillPlace(c)
 input.value=c.name;input.blur()
 status.textContent='Location selected.'
 pick.replaceChildren()
 return
}
pick.innerHTML=`<strong>${esc(c.name)}</strong><p>${esc(c.address||[c.lat.toFixed(5),c.lng.toFixed(5)].join(', '))}</p><div class=row><button type=button class=solid>${isEdit?'Use this location':'Replace location'}</button>${!isEdit?'<button type=button class=outline>Add as stop</button>':''}</div>`
function startEdit(index){day=+target;render();edit(index,selected)};pick.querySelector('button').onclick=()=>isEdit?fillPlace(selected):startEdit(+i)
if(pick.querySelector('.outline'))pick.querySelector('.outline').onclick=()=>startEdit(-1)
}
function results(items){hits.replaceChildren();hits.scrollTop=0;for(let c of items){let btn=document.createElement('button');btn.type='button';btn.innerHTML=esc(c.name)+'<small>'+esc(c.address||c.area||'')+' · '+esc(c.source||'Itinerary')+'</small>';btn.onclick=()=>choose(c);hits.append(btn)}if(items.some(c=>c.lookup)){const credit=document.createElement('small');credit.innerHTML=(items.some(c=>c.source==='TomTom')?'Search data © TomTom':'')+(items.some(c=>c.source==='Geoapify')?' · <a href="https://www.geoapify.com/" target="_blank" rel="noopener" style="display:inline;padding:0;min-height:0;border:0;background:none;font-size:inherit">Powered by Geoapify</a> · © OpenStreetMap contributors':'');credit.style.cssText='display:block;color:#4d3324;padding:5px';hits.append(credit)}}
const chips=document.createElement('div')
chips.className='placeChips'
for(const [icon,term] of [['food','Food'],['coffee','Café'],['car','Parking'],['fuel','Petrol'],['bed','Hotels']]){
 const chip=document.createElement('button');chip.type='button';chip.innerHTML=I(icon)+term
 chip.onclick=()=>{input.value=term;input.oninput();search()}
 chips.append(chip)
}
overlay.append(chips)
let seq=0
function local(q){return rankPlaces(places.map(([name,area,lat,lng],id)=>({name,area,lat,lng,id})).filter(c=>hasCoords(c.id)),q).slice(0,6)}
function suggest(){
 clearTimeout(timer)
 if(searchConfigured()&&!manualSearch()&&input.value.trim().length>=3)timer=setTimeout(()=>{if(box.isConnected&&(isEdit||box.open))search(true)},400)
}
input.oninput=()=>{box.pendingSearch=true;seq++;status.textContent="";pick.replaceChildren();results(local(input.value.trim()));suggest()}
input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();search()}}
async function search(typeahead=false){
 clearTimeout(timer);const q=input.value.trim(),n=++seq
 if(!q)return input.focus()
 const found=local(q);results(found)
 if(!searchConfigured()){status.textContent='Add a TomTom or Geoapify key in Settings to search online. You can still search your itinerary.';return}
 status.textContent='Searching '+[mapKey(keyName)?'TomTom':'',mapKey(geoKey)?'Geoapify':''].filter(Boolean).join(' and ')+'…'
 const center=api?.map?.getCenter()
 const response=await searchProviders(q,typeahead===true,center?{lat:center.lat,lng:center.lng}:undefined)
 if(n!==seq||!box.isConnected)return
 const remote=response.flatMap(p=>p.items),errors=response.filter(p=>p.error).map(p=>p.name+': '+p.error)
 results(distinctSearch(rankPlaces([...found,...remote],q,center||undefined)))
 status.textContent=(remote.length?'Choose a result to pin it.':'No online results. Try a more specific name or address.')+(errors.length?' '+errors.join(' '):'')
}
searchButton.onclick=search;input.onfocus=()=>input.select()
let center=hasCoords(+p)?{lat:place[2],lng:place[3]}:{lat:3.139,lng:101.687};if(isEdit&&$('dest').value==='-1'){let f=modal.querySelector('form').elements;if(f.lat.value&&f.lng.value)center={lat:+f.lat.value,lng:+f.lng.value}}
if(selected&&Number.isFinite(selected.lat)&&Number.isFinite(selected.lng))center={lat:selected.lat,lng:selected.lng}
if(selected)input.value=selected.name
if(!mapKey(keyName)){tile.hidden=true;status.textContent='Add your TomTom key for the map. You can still search using Geoapify if configured.';settingsLink(view);return}
try{api=await pickerMap(view,center,choose,status);if(selected)api.pin(selected);status.textContent=''}
catch(error){status.textContent=error.message;settingsLink(view)}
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
return link(ids,'Open in Google Maps')

}
function mapClock(t){return time(t)+(t>=1440?' · Next day':'')}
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
function drivingNotes(day){return `<p class=note>${['Park once at 1 Utama and once at the Waterfront. Leave extra fuel margin for the Genting climb.','Combine both mall activities before heading to the gardens.','Walk from KLCC to Saloma Link and back to avoid another parking search.','Refuel near the handover point and leave time for inspection.'][day]}</p><small>TomTom supplies road distances and driving times when available. Estimated legs use preset distances or a road allowance. Detours can change actual mileage.</small>`}
function dayOverview(a,dist){
if(!a.length)return ''
let mins=driveMinutes(a)
let start=Math.min(a[0].depart,plannedTime(a[0])),finish=a.at(-1).end
return `<section id=whole class="whole panel"><div class="row between maphead"><h3>${I('calendar')} ${5+day} Jan${tripHelp('Map & driving notes','<div class="routeSource">Tap a route to highlight it. Tap again to cycle through overlapping drives or tap elsewhere to clear. Tap a numbered pin for stop details.</div>'+drivingNotes(day))}</h3><b>${mapClock(start)} – ${mapClock(finish)}</b></div>${mapLayers()}<div class=surface><div class=canvas></div><div class=pinlayer style="inset:0" hidden></div><div class=focuscard role=region aria-label="Selected stop" aria-live=polite hidden></div></div><div class="row between mapstats"><span class=row>${I('car')} ${dur(mins)||'0m'} driving · ${fmtKm(dist)} km</span><button class="all active" data-stop="-1" onclick="focusDayStop(-1)">Full route</button></div>${roadStatus(a)==='TomTom'?'':'<small class="routeStatus">'+roadStatus(a)+'</small>'}
<div class=navlinks>${routeLinks(a)}</div><p class=mapmsg role=status>Loading TomTom…</p></section>`}
function focusDayStop(i){
const box=$('whole');if(!box)return
buildDayMap(box);box.selectStop(i)
const surface=box.querySelector('.surface'),r=surface.getBoundingClientRect()
if(r.bottom>innerHeight+20||r.top<0)surface.scrollIntoView({block:'center',behavior:reduceMotion()?'instant':'smooth'})
}
function hasCoords(p){return Number.isFinite(places[p]?.[2])&&Number.isFinite(places[p]?.[3])}
function routePoint(p){return {lat:places[p][2],lng:places[p][3]}}
function daySections(a){
const sections=[]
function add(p,q,mode,index){
if(p===q)return
let last=sections.at(-1)
if(last&&last.mode===mode&&last.ids.at(-1)===p&&last.ids.length<11){last.ids.push(q);last.targets.push(index)}
else sections.push({mode,ids:[p,q],targets:[index]})
}
let prev=a[0]?.from??0
for(let s of a){
if(prev!==s.from)add(prev,s.from,'WALK',s.i)
add(s.from,s.p,s.foot?'WALK':'DRIVE',s.i)
prev=s.p
}
return sections
}
const roadResults=new Map(),roadErrors=new Map()
let roadGeneration=0,roadSignature='',loadingRoads=false
function routeBody(sec){return JSON.stringify({mode:sec.mode,points:sec.ids.map(routePoint)})}
let roadQueue=Promise.resolve(),displayedRoutes=new Set()
function fetchRoad(sec){
 const body=routeBody(sec)
 if(roadResults.has(body))return Promise.resolve(roadResults.get(body))
 if(pathRequests.has(body))return pathRequests.get(body)
 if(roadErrors.has(body))return Promise.reject(Error(roadErrors.get(body)))
 const promise=roadQueue.catch(()=>{}).then(async()=>{
 if(!displayedRoutes.has(body))throw Error('Route changed')
 if(!sec.ids.every(hasCoords))throw Error('Refresh the missing destination coordinates.')
 takeRequest('Routes')
 const coordinates=sec.ids.map(id=>{const p=routePoint(id);return p.lat+','+p.lng}).join(':')
 const params=new URLSearchParams({key:mapKey(keyName),travelMode:sec.mode==='WALK'?'pedestrian':'car',routeType:'fastest',traffic:sec.mode==='WALK'?'false':'true',routeRepresentation:'polyline'})
 const res=await fetch('https://api.tomtom.com/routing/1/calculateRoute/'+coordinates+'/json?'+params,{signal:AbortSignal.timeout(15000),cache:'no-store'})
 if(!res.ok)throw Error(issue('Routes',res.status))
 const r=(await res.json()).routes?.[0]
 if(!r?.legs||r.legs.length!==sec.ids.length-1)throw Error('No complete TomTom route returned.')
 const legs=r.legs.map(l=>{
 const meters=l.summary?.lengthInMeters,seconds=l.summary?.travelTimeInSeconds
 if(!Number.isFinite(meters)||meters<0||!Number.isFinite(seconds)||seconds<0)throw Error('Incomplete route')
 return {meters,seconds,coords:(l.points||[]).map(p=>[p.longitude,p.latitude]),start:l.points?.[0],end:l.points?.at(-1)}
 })
 const data={legs,path:r.legs.flatMap(l=>(l.points||[]).map(p=>({lat:p.latitude,lng:p.longitude})))}
 if(displayedRoutes.has(body))roadResults.set(body,data);return data
 }).catch(e=>{if(displayedRoutes.has(body))roadErrors.set(body,providerFailures.Routes||e.message);throw e}).finally(()=>pathRequests.delete(body))
 pathRequests.set(body,promise);roadQueue=promise.catch(()=>{}).then(()=>new Promise(r=>setTimeout(r,350)));return promise
}
async function roadLine(sec){
 const data=await fetchRoad(sec)
 if(!data.path.length)throw Error('No path')
 return data.path
}
function driveSections(a){return daySections(a).filter(sec=>sec.mode==='DRIVE')}
function syncRoads(){
 const active=plans.flatMap(driveSections).concat(page!==0?[]:daySections(plans[day]).filter(s=>s.mode==='WALK'))
 displayedRoutes=new Set(active.map(routeBody))
 for(const k of roadResults.keys())if(!displayedRoutes.has(k))roadResults.delete(k)
 for(const k of roadErrors.keys())if(!displayedRoutes.has(k))roadErrors.delete(k)
 const key=mapKey(keyName)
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
 if(!mapKey(keyName)){settings();modal.querySelector('details').open=true;return}
 if(providerFailures.Routes||count('Routes')>=limits.Routes){alert(providerFailures.Routes||'Local Routes request budget reached. Wait for the monthly allowance to renew.');return}
 roadGeneration++;roadSignature=''
 for(const k of roadErrors.keys())pathRequests.delete(k)
 roadErrors.clear()
 render()
}
function roadStatus(a){
 const drives=a.filter(s=>s.p!==s.from&&!s.foot),verified=drives.filter(s=>s.routed).length
 if(!drives.length)return 'No driving'
 if(verified===drives.length)return 'TomTom'
 if(!mapKey(keyName))return 'Estimate · no Maps key'
 if(loadingRoads)return 'Estimate · checking TomTom'
 return verified?'Mixed · '+verified+'/'+drives.length+' TomTom legs':'Estimate · TomTom unavailable'
}
function mileageSource(a){
 const all=a.flat(),fallback=all.filter(s=>s.p!==s.from&&!s.foot&&!s.routed)
 const error=a.flatMap(driveSections).map(sec=>roadErrors.get(routeBody(sec))).find(Boolean)
 const info=providerFailures.Routes||error||''
 return '<div class="roadStatus"><strong>'+roadStatus(all)+'</strong>'+(fallback.length&&!loadingRoads?'<p>'+esc(info)+(info?' · ':'')+fallback.length+' estimated driving legs.</p><button class="outline" onclick="retryRoads()">'+(mapKey(keyName)?'Retry TomTom':'Set up TomTom')+'</button>':'')+'</div>'
}
// Occupancy integral gives constant-time route overlap checks for each label.
function routeMask(viewer,features,w,h){
 const step=4,cols=Math.ceil(w/step)+1,rows=Math.ceil(h/step)+1
 const grid=new Uint32Array(cols*rows)
 for(const f of features){
  let prev
  for(const coord of f.geometry.coordinates){
   const p=viewer.project(coord)
   if(prev){
    const dx=p.x-prev.x,dy=p.y-prev.y
    let lo=0,hi=1
    for(const [x,v,size] of [[prev.x,dx,w],[prev.y,dy,h]]){
     if(!v){if(x<0||x>size)hi=-1;continue}
     const a=-x/v,b=(size-x)/v
     lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b))
    }
    if(hi>=lo){
     const n=Math.max(1,Math.ceil((hi-lo)*Math.hypot(dx,dy)/3))
     for(let j=0;j<=n;j++){
      const t=lo+(hi-lo)*j/n,x=1+Math.floor((prev.x+dx*t)/step),y=1+Math.floor((prev.y+dy*t)/step)
      if(x>0&&y>0&&x<cols&&y<rows)grid[y*cols+x]=1
     }
    }
   }
   prev=p
  }
 }
 for(let y=1;y<rows;y++)for(let x=1;x<cols;x++){
  const i=y*cols+x;grid[i]+=grid[i-1]+grid[i-cols]-grid[i-cols-1]
 }
 return (l,t,r,b)=>{
  const x=Math.max(0,Math.floor((l-7)/step)),y=Math.max(0,Math.floor((t-7)/step))*cols
  const X=Math.min(cols-1,Math.ceil((r+7)/step)),Y=Math.min(rows-1,Math.ceil((b+7)/step))*cols
  return grid[Y+X]+grid[y+x]-grid[Y+x]-grid[y+X]
 }
}
function labelPosition(w,h,x,y,width,height,occupied,points,mask){
let best=Infinity,position
let left=Math.max(5,Math.min(w-width-5,x-width/2)),top=Math.max(6,Math.min(h-height-27,y-height/2))
let xs=[left,x+13,x-width-13,5,w-width-5],ys=[y-height-14,top,y+14,6,h-height-27]
xs.push(x-width-36,x+36);ys.push(y-height-40,y+40)
for(let b of occupied){xs.push(b.r+5,b.l-width-5);ys.push(b.b+5,b.t-height-5)}
for(let xx of xs)for(let yy of ys){
let l=Math.round(Math.max(5,Math.min(w-width-5,xx))),t=Math.round(Math.max(6,Math.min(h-height-27,yy))),r=l+width,b=t+height
let score=Math.hypot(Math.max(l-x,0,x-r),Math.max(t-y,0,y-b))+.15*Math.hypot(l+width/2-x,t+height/2-y)
if(l===left&&b<=y)score-=3
if(score>=best)continue
if(mask)score+=mask(l,t,r,b)*110
for(const q of occupied)score+=100*Math.max(0,Math.min(q.r+4,r)-Math.max(l,q.l-4))*Math.max(0,Math.min(q.b+4,b)-Math.max(t,q.t-4))
for(const p of points)if(p.x>l-8&&p.x<r+8&&p.y>t-8&&p.y<b+8)score+=500
if(score<best){best=score;position={l,t,r,b}}
}
return position
}
function speechTail(rect,x,y,selected,ink,coinReach){
 if(coinReach){
  const dx=(rect.l+rect.r)/2-x,dy=(rect.t+rect.b)/2-y
  const reach=coinReach/(Math.hypot(dx,dy)||1)
  x+=dx*reach;y+=dy*reach
 }
 const {l,r,t,b}=rect
 const horizontal=Math.max(l-x,x-r)>Math.max(t-y,y-b)
 const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v))
 const ax=horizontal?(x<l?l+2:r-2):clamp(x-6,l+21,r-21)
 const ay=horizontal?clamp(y-4,t+19,b-19):(y<t?t+2:b-2)
 const len=Math.hypot(x-ax,y-ay)||1
 const k=Math.min(1,21/len)
 const tx=ax+(x-ax)*k,ty=ay+(y-ay)*k
 const u=horizontal?0:7,v=horizontal?7:0
 const paper=selected?ink:'#fff'
 const line=k<1?'<path d="M'+tx+' '+ty+' L'+x+' '+y+'" stroke="white" stroke-width="4"/><path d="M'+tx+' '+ty+' L'+x+' '+y+'" stroke="'+ink+'" stroke-width="2"/>':''
 const path='M'+(ax-u)+' '+(ay-v)+' L'+tx+' '+ty+' Q'+(ax+u*.2)+' '+(ay+v*.2)+' '+(ax+u)+' '+(ay+v)
 return line+'<path d="'+path+'" stroke="'+ink+'" fill="'+paper+'" stroke-linejoin="round" stroke-width="2"/>'+(coinReach?'':'<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+ink+'" stroke="white" stroke-width="1.7"/>')
}
// Join the displayed ends at one coin without mutating TomTom's cached polyline.
function fuseEndpoints(coords,ids,anchors){
 const result=coords.slice()
 ids.forEach((id,i)=>{
  const pt=anchors.get(id),end=i?coords.at(-1):coords[0]
  if(!pt||pt.lng===end[0]&&pt.lat===end[1])return
  const joint=[pt.lng,pt.lat]
  if(i)result.push(joint)
  else result.unshift(joint)
 })
 return result
}
function buildDayMap(box){
if(box.selectStop||!box.isConnected)return
const a=plans[day],sections=daySections(a),get=q=>box.querySelector(q),surface=get('.surface'),canvas=get('.canvas'),layer=get('.pinlayer'),msg=get('.mapmsg'),card=get('.focuscard')
let hasCoins=false,selected=-1,viewer=null,project,fit,disposed=false
const features=[]
// Use the rendered road endpoint even for user-created destinations whose
// saved coordinates can be inside a building or across a car park.
const anchors=new Map()
for(const sec of [...driveSections(a),...sections.filter(s=>s.mode==='WALK')]){
 const result=roadResults.get(routeBody(sec))
 result?.legs.forEach(({coords},index)=>{
  if(coords.length<2)return
  for(const [id,[lng,lat]] of [[sec.ids[index],coords[0]],[sec.ids[index+1],coords.at(-1)]]){
   if(!anchors.has(id))anchors.set(id,{lng,lat})
  }
 })
}
const allPins=a.map(stop=>({stop,pt:anchors.get(stop.p)||routePoint(stop.p)})).filter(({pt})=>Number.isFinite(pt.lat)&&Number.isFinite(pt.lng))
const pins=[]
for(const pin of allPins){
 const group=pins.find(g=>g.stop.p===pin.stop.p||Math.hypot(g.pt.lat-pin.pt.lat,g.pt.lng-pin.pt.lng)<.00005)
 if(group){group.stops.push(pin.stop);anchors.set(pin.stop.p,group.pt)}
 else pins.push({...pin,stops:[pin.stop]})
}
const points=[...new Map(pins.map(({pt})=>[pt.lat+','+pt.lng,pt])).values()]
if(a[0].p!==a[0].from&&hasCoords(a[0].from))points.push(routePoint(a[0].from))
if(!points.length)points.push({lat:3.139,lng:101.687})
layer.innerHTML='<svg></svg>'
const leaders=layer.querySelector('svg')
for(const pin of pins){
let div=document.createElement('div');div.className='daypin';div.style.display='none'
div.style.setProperty('--pin',pinColor(pin.stop.i));div.innerHTML=pin.stops.map(timeButton).join('')
for(const b of div.children)b.style.setProperty('--pin',pinColor(+b.dataset.stop))
layer.append(div);pin.div=div
}
function layout(){
if(!viewer||!project||!surface.clientWidth)return
const w=surface.clientWidth,h=surface.clientHeight
let occupied=[{l:w-54,r:w,t:0,b:94}],lines=''
if(!card.hidden)occupied.push({l:card.offsetLeft,r:card.offsetLeft+card.offsetWidth,t:card.offsetTop,b:card.offsetTop+card.offsetHeight})
const seen=[],pinPlane=hasCoins?routePlane(viewer,w,h):null
for(const {pt,div,z=3} of pins){
const point=project(pt)
if(point&&hasCoins){
 const origin=pinPlane.origin,p=groundPoint(pt.lng,pt.lat)
 const m=pinPlane.matrix,scale=pinPlane.scale
 const depth=1+scale*((p[0]-origin[0])*m[2]+(p[1]-origin[1])*m[5])
 if(depth>0){
  const pitch=viewer.getPitch()*Math.PI/180
  point.y-=(z+coinLift)*Math.sin(pitch)/depth
  div.coinReach=coinReachPx/depth
 }
}
if(!point||point.x<0||point.x>w||point.y<0||point.y>h){div.style.display='none';continue}
div.style.display='flex'
seen.push({...point,x:point.x,y:point.y,div,width:div.offsetWidth,height:div.offsetHeight})
}
const mask=viewer.isMoving()?null:routeMask(viewer,features,w,h)
seen.sort((a,b)=>b.height-a.height)
for(const {x,y,width,height,div} of seen){
const moving=viewer.isMoving(),offset=div.pinOffset
const pos=moving&&offset?{l:x+offset.x,t:y+offset.y,r:x+offset.x+width,b:y+offset.y+height}:labelPosition(w,h,x,y,width,height,occupied,seen,mask)
if(!moving||!offset)div.pinOffset={x:pos.l-x,y:pos.t-y}
div.style.transform='translate3d('+pos.l+'px,'+pos.t+'px,0)'
occupied.push(pos)
lines+=speechTail(pos,x,y,div.children.length===1&&div.querySelector('.active')!==null,div.style.getPropertyValue('--pin'),hasCoins&&(div.coinReach||coinReachPx))

}
leaders.innerHTML=lines
}
const note=()=>[a.some(s=>s.p===3)?'Genting shows departure time.':''].filter(Boolean).join(' ')
if(note())get('.mapstats').insertAdjacentHTML('afterend','<small class="timeNote">'+note()+'</small>')
function hideCard(){
 card.hidden=true
 surface.style.removeProperty('--cardSpace')
 if(viewer)layout()
}
box.addEventListener('keydown',e=>{if(e.key==='Escape'&&!card.hidden)hideCard()})
box.selectStop=i=>{
 canvas.clearDrive?.()
 viewer?.stop()
 selected=i
 box.querySelectorAll('[data-stop]').forEach(b=>{
  const on=+b.dataset.stop===i
  b.classList.toggle('active',on)
  b.setAttribute('aria-pressed',String(on))
 })
 if(i<0){hideCard();if(viewer)fit(true);return}
 const s=a[i]
 card.hidden=false
 card.innerHTML=`<div class="row between"><strong class="row"><span class=stepNo>${i+1}</span>${stopTime(s)}</strong><div class=row>${editBtn(s)}<button class=icon aria-label="Close stop details">${I('x')}</button></div></div>${field('Location','<strong>'+esc([places[s.p][0],s.inside].filter(Boolean).join(' · '))+'</strong>')}${field('Activity',esc(s.n))}${departureTime(s)?'<small>Departure time</small>':''}${conflict(s)?'<p class=timingAlert>'+conflict(s)+'</p>':''}`
 card.querySelector('[aria-label="Close stop details"]').onclick=hideCard
 surface.style.setProperty('--cardSpace',card.offsetHeight+38+'px')
 if(!reduceMotion())card.animate([{opacity:0,transform:'translateY(14px) scale(.98)'},{opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.16,1,.3,1)'})
 if(viewer){layout();const pt=anchors.get(s.p)||routePoint(s.p);if(Number.isFinite(pt.lat)&&Number.isFinite(pt.lng))viewer.flyTo({center:[pt.lng,pt.lat],zoom:16,duration:reduceMotion()?0:950})}
}
const resize=new ResizeObserver(()=>{if(viewer){viewer.resize();layout()}})
resize.observe(surface)
const cleanup=new MutationObserver(()=>{if(!box.isConnected){disposed=true;resize.disconnect();cleanup.disconnect();viewer?.remove()}})
cleanup.observe($('content'),{childList:true,subtree:true})
if(!mapKey(keyName)){msg.textContent='Add a TomTom API key to enable the live map and road calculations.';settingsLink(canvas);return}
if(loadingRoads){msg.textContent='Calculating TomTom road distances…';return}
async function start(){
 const {map}=await createMap(canvas,points[0],12)
 if(disposed){map.remove();return}
 viewer=map;project=p=>map.project([p.lng,p.lat]);layer.hidden=false
 const bounds=points.map(p=>[p.lng,p.lat])
 for(const sec of sections){
 const result=roadResults.get(routeBody(sec))
 result?.legs.forEach(({coords:coordinates,meters,seconds},index)=>{
  if(coordinates.length<2)return
  coordinates=fuseEndpoints(coordinates,sec.ids.slice(index,index+2),anchors)
  bounds.push(...coordinates)
  features.push({type:'Feature',properties:{meters,seconds,target:sec.targets[index],mode:sec.mode,ends:sec.ids.slice(index,index+2),ink:pinColor(sec.targets[index])},geometry:{type:'LineString',coordinates}})
 })
 }
 const boxBounds=bounds.reduce((b,p)=>[[Math.min(b[0][0],p[0]),Math.min(b[0][1],p[1])],[Math.max(b[1][0],p[0]),Math.max(b[1][1],p[1])]],[[Infinity,Infinity],[-Infinity,-Infinity]])
 fit=(animated=false)=>map.fitBounds(boxBounds,{padding:65,maxZoom:15,duration:animated&&!reduceMotion()?1000:0})
 hasCoins=installDriveLayer(map,features,pins,layout)
 const staticRoutes=hasCoins?features.filter(f=>f.properties.mode!=='DRIVE'):features
 function drawRoutes(){
 if(!staticRoutes.length)return
 if(!map.isStyleLoaded()||map.getSource('day-route'))return
 map.addSource('day-route',{type:'geojson',data:{type:'FeatureCollection',features:staticRoutes}})
 map.addLayer({id:'day-route-casing',type:'line',source:'day-route',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#fff7fa','line-width':9}})
 map.addLayer({id:'day-route-line',type:'line',source:'day-route',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':['get','ink'],'line-width':6.5}})
 routeArrow(map)
 map.addLayer({id:'day-route-direction',filter:['==',['get','mode'],'WALK'],source:'day-route',type:'symbol',layout:{'symbol-placement':'line','symbol-spacing':54,'icon-image':'fal-forward','icon-size':0.8,'icon-rotation-alignment':'map','icon-keep-upright':false,'icon-allow-overlap':true,'icon-ignore-placement':true}})
 }
 map.on('style.load',drawRoutes);map.on('idle',drawRoutes);map.on('load',drawRoutes);map.on('move',layout);map.on('moveend',layout);map.on('resize',layout)
 map.on('error',e=>{if(e.sourceId&&!disposed)msg.textContent=providerFailures.Tiles||'TomTom map tiles unavailable. Check the key and connection.'})
 surface.swapLayer=canvas.swapLayer
 fit();if(selected>=0)box.selectStop(selected)
 msg.textContent=features.length===sections.reduce((n,s)=>n+s.targets.length,0)?'':'Some routes are unavailable. Mileage uses estimates for missing legs.'
}
start().catch(e=>{if(!disposed){msg.textContent=e.message;settingsLink(canvas)}})
}

;(() => {
 const dates=document.getElementById('tabs'),header=document.querySelector('header')
 if(!dates||!header)return
 function measure(){
  const h=Math.ceil(header.getBoundingClientRect().height)
  const style=document.documentElement.style
  style.setProperty('--fal-head',h+'px')
  style.setProperty('--fal-stack',(h+dates.offsetHeight+12)+'px')
 }
 measure()
 const resize=new ResizeObserver(measure)
 resize.observe(header);resize.observe(dates)
 let timer
 function wake(){
  clearTimeout(timer)
  dates.classList.remove('dateIdle')
  timer=setTimeout(()=>dates.classList.add('dateIdle'),3000)
 }
 for(const event of ['pointerdown','focusin','click','keydown'])dates.addEventListener(event,wake,true)
 document.getElementById('nav')?.addEventListener('click',wake,true)
 window.addEventListener('pageshow',wake)
 wake()
})()
