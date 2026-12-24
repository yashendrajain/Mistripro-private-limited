;(()=>{
 const btn=$('#menu'),drawer=$('#drawer'),veil=$('#veil')
 const opened=()=>btn.getAttribute('aria-expanded')==='true'
 function setMenu(open){
   btn.setAttribute('aria-expanded',String(open))
   btn.setAttribute('aria-label',open?'Close menu':'Open menu')
   drawer.inert=!open
   drawer.setAttribute('aria-hidden',String(!open))
   veil.hidden=!open
   if(open)drawer.scrollTop=0
 }
 btn.addEventListener('click',()=>setMenu(!opened()))
 document.addEventListener('click',e=>{
   if(opened()&&!e.composedPath().includes(btn)&&(!drawer.contains(e.target)||e.target.closest('a')))setMenu(false)
 })
 document.addEventListener('keydown',e=>{
   if(opened()&&e.key==='Escape'){setMenu(false);btn.focus()}
 })
 document.addEventListener('focusin',e=>{
   if(opened()&&!drawer.contains(e.target)&&!btn.contains(e.target))setMenu(false)
 })
 window.addEventListener('pageshow',e=>{if(e.persisted)setMenu(false)})
 const form=$('.handoff')
 if(form){
   const field=$('#identity')
   form.onsubmit=e=>{
     e.preventDefault()
     field.value=''
     location.assign(form.action)
   }
   window.addEventListener('pagehide',()=>field.value='')
 }
 const splash=$('.splash')
 if(splash){
   try{
     if(sessionStorage.getItem('mp-intro')||location.hash)splash.remove()
     else sessionStorage.setItem('mp-intro','1')
   }catch{}
   splash.onanimationend=e=>{if(e.target===splash)splash.remove()}
 }
 if(reduced||!('IntersectionObserver' in window)){
   all('footer,.bend,.rolegrid article').forEach(el=>el.classList.add('seen','in'))
   return
 }
 const watch=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
   if(isIntersecting){target.classList.add('seen');watch.unobserve(target)}
 }),{rootMargin:'0px 0px -5% 0px'})
 all('.bend,footer').forEach(el=>watch.observe(el))
 const pair=$('.craft')
 if(!pair)return
 // Bow both edges in opposite directions as each photo turns.
 const bow=Array.from({length:21},(_,i)=>Math.sin(i*Math.PI/20))
 const cards=all('.craft .choice')
 let raf=0
 const clamp=x=>Math.min(1,Math.max(0,x))
 function draw(){
   raf=0
   const r=cards[0].parentElement.getBoundingClientRect()
   if(r.bottom<0||r.top>innerHeight)return
   const p=clamp((innerHeight-r.top)/(innerHeight+r.height))
   const curl=Math.pow((p-.5)*2,2)
   cards.forEach((el,i)=>{
     const side=i?1:-1
     el.style.transform='rotateY('+(-side*curl*45)+'deg) rotateZ('+(side*curl*5)+'deg) translateY('+(side*(p-.5)*52)+'px)'
     const depth=(.5-p)*side*15
     const edge=bow.map((v,j)=>j*5+'% '+(Math.abs(depth)+v*depth)+'%')
     const bottom=bow.map((v,j)=>(100-j*5)+'% '+(100-Math.abs(depth)+v*depth)+'%')
     el.style.clipPath='polygon('+edge.concat(bottom).join(',')+')'
     el.style.opacity=clamp(Math.min(p,1-p)*6+.18)
     el.firstElementChild.style.transform='scale(1.13) translateY('+((p-.5)*10)+'%)'
   })
 }
 function request(){if(!raf)raf=requestAnimationFrame(draw)}
 addEventListener('scroll',request,{passive:true})
 addEventListener('resize',request)
 addEventListener('load',request)
 draw()
})()
