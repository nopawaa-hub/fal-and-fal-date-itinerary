(()=>{
 const header=document.querySelector('header'),path=document.querySelector('#join path')
 const rows=['nav','tabs'].map(id=>document.getElementById(id))
 let current,frame
 // Trace one silhouette. Each turn is tangent to an invisible circle.
 path.style.stroke='none'
 header.querySelectorAll('#join rect').forEach(rect=>rect.remove())
 function draw([a,b,y,c,d,z,top,bottom]){
   const mid=(y+z)/2
   // For distant selections, widen the neck into a bridge in the row gap.
   const overlap=Math.min(b,d)-Math.max(a,c)
   const half=Math.min(8,(z-y)/2)*Math.max(-1,Math.min(1,(overlap-24)/16))
   const left=c>a?mid-half:mid+half
   const right=d>b?mid+half:mid-half
   const points=[[a,top,10],[b,top,10],
     [b,right,18],[d,right,12],[d,bottom,13],[c,bottom,13],
     [c,left,18],[a,left,12]]
   let outline=''
   points.forEach(([x,y,r],i)=>{
     const [px,py]=points[(i+7)%8], [nx,ny]=points[(i+1)%8]
     const dx=x-px,dy=y-py,ex=nx-x,ey=ny-y
     const radius=Math.min(r,Math.hypot(dx,dy)/2,Math.hypot(ex,ey)/2)
     outline+=(i?'L':'M')+(x-radius*Math.sign(dx))+' '+(y-radius*Math.sign(dy))
     if(radius)outline+='A'+radius+' '+radius+' 0 0 '+(dx*ey>dy*ex?1:0)+' '+
       (x+radius*Math.sign(ex))+' '+(y+radius*Math.sign(ey))
   })
   path.setAttribute('d',outline+'Z')
   header.classList.add('joined')
 }
 function update(animate){
   const selected=rows.map(row=>row.querySelector('button.on'))
   if(selected.some(el=>!el))return
   const [a,b]=selected.map(el=>el.getBoundingClientRect()),h=header.getBoundingClientRect()
   const target=[a.left-h.left,a.right-h.left,a.bottom-h.top,b.left-h.left,b.right-h.left,b.top-h.top,a.top-h.top,b.bottom-h.top]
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
