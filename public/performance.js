;(()=>{
 const mount=document.querySelector('.model,.sculpt')
 if(mount){
  function load(){
   const script=document.createElement('script')
   script.src='scene.js'
   document.head.append(script)
  }
  if(!window.IntersectionObserver)load()
  else{
   const io=new IntersectionObserver(entries=>{
    if(entries.some(item=>item.isIntersecting)){io.disconnect();load()}
   },{rootMargin:'400px'})
   io.observe(mount)
  }
 }
 // Minimal scroll progress line + subtle desktop magnetic nudge on buttons
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
 const bar=document.getElementById('progress')
 if(bar){
  let tick=0
  const sync=()=>{
   tick=0
   const max=document.documentElement.scrollHeight-window.innerHeight
   const p=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0
   bar.style.transform='scaleX('+p.toFixed(4)+')'
   bar.style.transformOrigin='left'
  }
  window.addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(sync)},{passive:true})
  sync()
 }
 if(!reduced&&window.matchMedia('(hover: hover) and (pointer: fine)').matches){
  for(const btn of document.querySelectorAll('.btn')){
   btn.addEventListener('pointermove',e=>{
    const r=btn.getBoundingClientRect()
    const x=((e.clientX-r.left)/r.width-.5)*6
    const y=((e.clientY-r.top)/r.height-.5)*4
    btn.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)'
   })
   btn.addEventListener('pointerleave',()=>{btn.style.transform=''})
  }
 }
})()
