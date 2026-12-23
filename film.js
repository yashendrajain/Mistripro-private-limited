;(() => {
  const film = document.querySelector('#film')
  const preview = document.querySelector('#preview')
  const phone = preview.querySelector('.demo-phone')
  const screens = [...preview.querySelectorAll('[data-screen]')]
  const motion = window.__anekvaMotion
  const quiet = matchMedia('(prefers-reduced-motion: reduce)')
  const descriptions = [
    'Choose a trade or search for the skill your project needs.',
    'Check the map for workers near your site.',
    'Follow your inspection request and confirm arrival on site.',
    'Explore training videos in Mistri Academy.'
  ]
  screens.forEach((button, index) => button.onclick = () => {
    screens.forEach(item => item.setAttribute('aria-pressed', String(item === button)))
    const img = phone.querySelector('img')
    img.src = 'assets/' + button.dataset.screen + '.webp'
    img.alt = button.textContent.trim().slice(2).trim()
    phone.querySelector('p').textContent = descriptions[index]
    if (!quiet.matches) img.animate([{opacity:.3,transform:'translateY(8px)'},{opacity:1,transform:'none'}],300)
  })
  preview.onpointermove = event => {
    if (quiet.matches || event.pointerType !== 'mouse') return
    const rect = preview.getBoundingClientRect()
    phone.style.setProperty('--rx', (event.clientX / innerWidth - .7)*20 + 'deg')
    phone.style.setProperty('--ry', (.5-(event.clientY-rect.top)/rect.height)*14+'deg')
  }
  preview.onpointerleave = () => phone.removeAttribute('style')
  const stage = film.querySelector('.film-stage')
  const hall = stage.querySelector('.hall')
  const screen = stage.querySelector('.canvas-frame')
  const courtyard=stage.querySelector('.courtyard-photo')
  const doorway=stage.querySelector('.doorway')
  const room=doorway.querySelector('img')
  const motes = stage.querySelector('.motes')
  const plates = stage.querySelector('.plates')
  const next=stage.querySelector('.step')
  const replay=stage.querySelector('.replay')
  const audio=stage.querySelector('audio')
  const sound=stage.querySelector('.sound')
  const toggleAudio = active => {
    sound.setAttribute('aria-label',active?'Turn sound off':'Turn sound on')
    sound.setAttribute('aria-pressed',String(active))
    sound.querySelector('span').textContent = active?'Sound on':'Sound off'
  }
  sound.onclick = async ()=>{
    if(!audio.paused) { audio.pause();return }
    audio.volume=.32
    try{ await audio.play() }catch{ sound.querySelector('span').textContent='Audio unavailable' }
  }
  audio.onplay=()=>toggleAudio(true)
  audio.onpause=()=>toggleAudio(false)
  new IntersectionObserver(([entry])=>{if(!entry.isIntersecting) audio.pause()}).observe(film)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause()})
  if (!motion || quiet.matches) return
  const {ScrollTrigger,lenis,gsap} = motion
  const isTouch = matchMedia('(pointer: coarse)').matches
  if (isTouch) ScrollTrigger.config({ ignoreMobileResize: true })
  stage.insertBefore(screen,courtyard)
  screen.classList.add('projected')
  if (!isTouch) {
    for(let i=0;i<55;i++){
      const dust=document.createElement('i')
      const r=1+Math.random()*1.8
      dust.style.cssText='width:'+r+'px;height:'+r+'px;left:'+Math.random()*100+'%;top:'+Math.random()*115+'%;animation-delay:-'+Math.random()*15+'s;animation-duration:'+(6+Math.random()*10)+'s'
      motes.append(dust)
    }
  } else {
    motes.hidden = true
  }
  const enterButton=document.createElement('button')
  enterButton.type='button'
  enterButton.className='frame-enter'
  enterButton.innerHTML='<span>Enter</span>'
  enterButton.setAttribute('aria-label','Enter the photograph')
  enterButton.onclick=()=>jump(1)
  enterButton.onpointermove=e=>{
    enterButton.style.setProperty('--px',e.offsetX+'px')
    enterButton.style.setProperty('--py',e.offsetY+'px')
  }
  stage.insertBefore(enterButton,plates)
  let width,height,openingWidth,openingHeight,centerY,progress=0,lastMeasuredW=0,travel=1
  function measure(force=false){
    const w=stage.clientWidth
    const h=stage.clientHeight
    // On mobile, ignore URL-bar height-only resizes so the frame never jumps mid-scroll.
    if(!force && isTouch && lastMeasuredW===w && height) return
    lastMeasuredW=w
    width=w
    height=h
    travel=Math.max(1,film.offsetHeight-h)
    openingWidth=hall.offsetWidth*.3662
    openingHeight=hall.offsetHeight*.3648
    centerY=hall.offsetTop
    Object.assign(enterButton.style,{left:'50%',top:centerY+'px',width:openingWidth+'px',height:openingHeight+'px'})
  }
  function camera(p){
    if(!width) measure(true)
    const dive=smooth(clamp(p/.235))
    const scaleEnd=Math.max(width/openingWidth,height/openingHeight)*1.015
    const scale=Math.pow(scaleEnd,dive)
    const y=(centerY-height/2)*(1-dive)+height*.035*Math.sin(dive*Math.PI)
    const w=openingWidth*scale,h=openingHeight*scale
    const sx=Math.min(width,w),sy=Math.min(height,h)
    const x=(width-sx)/2
    const top=(height-sy)/2+y
    const hallY=(y+height/2-centerY).toFixed(2)
    const tx=x.toFixed(2), ty=top.toFixed(2)
    // GPU-composited translate3d keeps both wall and projected frame locked with zero jitter.
    hall.style.transform='translate3d(-50%,-42.8%,0) translate3d(0,'+hallY+'px,0) scale('+scale.toFixed(4)+')'
    hall.style.visibility=dive>=.999?'hidden':'visible'
    screen.style.transform='translate3d('+tx+'px,'+ty+'px,0) scale('+(sx/width).toFixed(5)+','+(sy/height).toFixed(5)+')'
    const ratio=16/9
    const cropX=Math.max(1,ratio*sy/sx)
    const cropY=Math.max(1,1/ratio*sx/sy)
    screen.style.setProperty('--cx',cropX.toFixed(4))
    screen.style.setProperty('--cy',cropY.toFixed(4))
    if(!isTouch){
      motes.style.opacity=1-dive
      motes.style.transform='scale('+(1+dive*.7).toFixed(4)+')'
    }
  }
  if(scrollY<5){
    gsap.from([hall,screen],{opacity:0,duration:.85,ease:'power2.out'})
    gsap.from('.opening h1,.invitation,.step',{y:26,opacity:0,stagger:.13,duration:1,ease:'power3.out',clearProps:'transform,opacity'})
  }
  const clamp=n=>Math.min(1,Math.max(0,n))
  const smooth=x=>x*x*(3-2*x)
  const range=(p,start,end)=>smooth(clamp((p-start)/(end-start)))
  let goal=0, previous=0, raf=0, paused=false
  function seek(self){
    goal=self.progress
    if(!raf&&!paused)raf=requestAnimationFrame(tick)
  }
  function tick(now){
    if(isTouch){
      raf=0
      previous=0
      update(goal)
      return
    }
    const dt=previous?Math.min(34,now-previous):16
    previous=now
    const delta=goal-progress
    update(Math.abs(delta)<.00004?goal:progress+delta*(1-Math.exp(-dt/85)))
    raf=progress===goal?0:requestAnimationFrame(tick)
    if(!raf)previous=0
  }
  function photos(p){
    const arrival=range(p,.19,.32)
    const approach=range(p,.32,.79)
    const threshold=range(p,.60,.81)
    const settle=range(p,.72,1)
    // The second photograph's black door jambs are at x=.37 and .63.
    // Expand the view through them while the exterior moves past the viewer.
    const aspect=width/height
    const coverX=Math.max(1,16/9/aspect), coverY=Math.max(1,aspect*9/16)
    const zoom=1+.12*arrival+.72*approach
    const x=clamp(.13*coverX*zoom)*2
    const y=clamp(.20*coverY*zoom)*2
    const sx=Math.min(1,x)+(1-Math.min(1,x))*threshold
    const sy=Math.min(1,y)+(1-Math.min(1,y))*threshold
    const offset=height*.037*coverY*zoom*(1-threshold)
    const inside=1+.04*threshold+.05*settle
    screen.style.opacity=(1-range(p,.31,.32)).toFixed(4)
    courtyard.style.opacity=arrival.toFixed(4)
    courtyard.style.transform='translate3d(0,0,0) scale('+zoom.toFixed(4)+')'
    doorway.style.opacity=range(p,.56,.66).toFixed(4)
    doorway.style.transform='translate3d(0,'+offset.toFixed(2)+'px,0) scale('+sx.toFixed(5)+','+sy.toFixed(5)+')'
    room.style.transform='translate3d(0,0,0) scale('+(inside/sx).toFixed(5)+','+(inside/sy).toFixed(5)+')'
  }
  function resize(){
    if(isTouch && stage.clientWidth===lastMeasuredW && height) return
    measure(false);camera(progress);photos(progress)
  }
  const copies=[...film.querySelectorAll('.film-copy')]
  const stops=[0,.42,.95]
  const windows=[[0,.119],[.32,.56],[.815,1]]
  let chapter=-1
  function update(p){
    enterButton.hidden=p>.02
    motes.hidden=p>=.235
    if(progress<.235||p<.235)camera(p)
    photos(p)
    progress=p
    stage.style.setProperty('--progress',p)
    const scene=p<.26?0:p<.68?1:2
    plates.hidden=p<.125
    if(chapter!==scene){
      chapter=scene
      Array.from(plates.children).forEach((b,i)=>b.setAttribute("aria-current",String(i===chapter)))
      next.setAttribute('aria-label',['Scroll to step inside','Living room','Explore the app'][chapter])
      next.querySelector('span').textContent=['Scroll to step inside','Living room','Explore the app'][chapter]
    }
    replay.hidden=p<.84
    next.hidden=!replay.hidden
    let shade=0
    copies.forEach((el,i)=>{
      const [start,end]=windows[i]
      const enter=i===0?1:smooth(clamp((p-start)/.05))
      const exit=i===2?0:smooth(clamp((p-end+.055)/.055))
      const alpha=enter*(1-exit)
      shade=Math.max(shade,alpha)
      el.hidden=alpha<=0
      el.inert=alpha<.5
      el.style.opacity=alpha
      el.style.transform='translate3d(0,'+((1-enter)*50-exit*65)+'px,0) scale('+(1+exit*.035)+')'
    })
    stage.style.setProperty('--shade',p<.2?0:.04+.55*shade)
  }
  film.classList.add('running')
  const observer=new ResizeObserver(resize)
  observer.observe(stage)
  const trigger = isTouch ? null : ScrollTrigger.create({
    trigger:film,start:'top top',end:()=>'+='+travel,
    onUpdate:seek,onRefresh:seek
  })
  // On mobile, drive updates directly from passive native scroll inside rAF for zero jitter.
  let onTouchScroll=null
  if(isTouch){
    onTouchScroll=()=>{
      const top=film.getBoundingClientRect().top
      goal=clamp(-top/travel)
      if(!raf&&!paused)raf=requestAnimationFrame(tick)
    }
    window.addEventListener('scroll',onTouchScroll,{passive:true})
    onTouchScroll()
  }
  function jump(i){
    const y=i===3 ? preview.getBoundingClientRect().top+scrollY : film.getBoundingClientRect().top+scrollY+(film.offsetHeight-stage.offsetHeight)*stops[i]
    if(lenis) lenis.scrollTo(y,{duration:i===0?2.2:1.65})
    else scrollTo({top:y,behavior:'smooth'})
  }
  Array.from(plates.children).forEach((b,i)=>b.onclick=()=>jump(i))
  replay.onclick=()=>jump(0)
  next.onclick=()=>jump(chapter+1)
  goal=trigger ? trigger.progress : clamp(-film.getBoundingClientRect().top/Math.max(1,travel))
  measure(true)
  update(goal)
  resize()
  if(!isTouch) ScrollTrigger.refresh()
  window.addEventListener('pagehide',e=>{
    paused=true
    cancelAnimationFrame(raf)
    raf=0
    if(onTouchScroll) window.removeEventListener('scroll',onTouchScroll)
    observer.disconnect()
    if(!e.persisted && trigger) trigger.kill()
  })
  window.addEventListener('pageshow',e=>{
    if(e.persisted){
      paused=false
      observer.observe(stage)
      if(onTouchScroll) window.addEventListener('scroll',onTouchScroll,{passive:true})
      if(trigger) trigger.refresh()
      measure(true)
      resize()
    }
  })
})()
