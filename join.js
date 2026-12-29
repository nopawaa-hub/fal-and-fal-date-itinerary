(()=>{
 const header=document.querySelector('header'),path=document.querySelector('#join path')
 const rows=['nav','tabs'].map(id=>document.getElementById(id))
 let current,frame
 function draw([a,b,y,c,d,z,top,bottom]){
   const [upper,lower]=document.querySelectorAll('#join rect')
   for(const [rect,x,t,w,height] of [[upper,a-10,top,b-a+20,y-top],[lower,c-13,z,d-c+26,bottom-z]]){
     for(const [key,value] of Object.entries({x,y:t,width:w,height}))rect.setAttribute(key,value)
   }
   header.classList.add('joined')
   const mid=(y+z)/2
   path.setAttribute('d',`M${a} ${y-1} H${b} C${b} ${mid},${d} ${mid},${d} ${z+1} H${c} C${c} ${mid},${a} ${mid},${a} ${y-1}Z`)
 }
 function update(animate){
   const selected=rows.map(row=>row.querySelector('button.on'))
   if(selected.some(el=>!el))return
   const [a,b]=selected.map(el=>el.getBoundingClientRect()),h=header.getBoundingClientRect()
   const target=[a.left-h.left+10,a.right-h.left-10,a.bottom-h.top,b.left-h.left+13,b.right-h.left-13,b.top-h.top,a.top-h.top,b.bottom-h.top]
   cancelAnimationFrame(frame)
   if(!current||!animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return draw(current=target)
   const from=current,start=performance.now()
   function tick(now){
     const t=Math.min(1,Math.max(0,(now-start)/340)),u=1-(1-t)**3
     draw(current=target.map((x,i)=>from[i]+(x-from[i])*u))
     if(t<1)frame=requestAnimationFrame(tick)
   }
   frame=requestAnimationFrame(tick)
 }
 const changes=new MutationObserver(()=>update(true))
 const size=new ResizeObserver(()=>update(false))
 rows.forEach(row=>{changes.observe(row,{childList:true});size.observe(row)})
 size.observe(header)
 document.fonts.ready.then(()=>update(false))
 update(false)
})()
