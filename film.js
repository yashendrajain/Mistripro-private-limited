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
  const canvas = stage.querySelector('canvas')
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
  const ctx=canvas.getContext('2d')
  if(!ctx)return
  // Keep the bitmap at display resolution during the dive. Only the opening
  // aperture is cropped, so the gallery never needs a multi-screen canvas.
  stage.insertBefore(screen,motes)
  screen.classList.add('projected')
  for(let i=0;i<55;i++){
    const dust=document.createElement('i')
    const r=1+Math.random()*1.8
    dust.style.cssText='width:'+r+'px;height:'+r+'px;left:'+Math.random()*100+'%;top:'+Math.random()*115+'%;animation-delay:-'+Math.random()*15+'s;animation-duration:'+(6+Math.random()*10)+'s'
    motes.append(dust)
  }
  const enterButton=document.createElement('button')
  enterButton.type='button'
  enterButton.className='frame-enter'
  enterButton.innerHTML='<span>Enter</span>'
  enterButton.setAttribute('aria-label','Enter the framed film')
  enterButton.onclick=()=>jump(1)
  enterButton.onpointermove=e=>{
    enterButton.style.setProperty('--px',e.offsetX+'px')
    enterButton.style.setProperty('--py',e.offsetY+'px')
  }
  stage.insertBefore(enterButton,plates)
  let width,height,openingWidth,openingHeight,centerY,progress=0
  function measure(){
    width=stage.clientWidth
    height=stage.clientHeight
    openingWidth=hall.offsetWidth*.3662
    openingHeight=hall.offsetHeight*.3648
    centerY=hall.offsetTop
    Object.assign(enterButton.style,{left:'50%',top:centerY+'px',width:openingWidth+'px',height:openingHeight+'px'})
  }
  function camera(p){
    if(!width) measure()
    const dive=smooth(clamp(p/.235))
    const scaleEnd=Math.max(width/openingWidth,height/openingHeight)*1.015
    const scale=Math.pow(scaleEnd,dive)
    const y=(centerY-height/2)*(1-dive)+height*.035*Math.sin(dive*Math.PI)
    const w=openingWidth*scale,h=openingHeight*scale
    const sx=Math.min(width,w),sy=Math.min(height,h)
    const x=(width-sx)/2
    const top=(height-sy)/2+y
    // The wall and the image share the same optical centre until the
    // frame leaves the screen. Crop the film progressively on phones.
    hall.style.transform='translate(-50%,-42.8%) translateY('+(y+height/2-centerY)+'px) scale('+scale+')'
    hall.style.visibility=dive===1?'hidden':'visible'
    screen.style.transform='translate3d('+x+'px,'+top+'px,0) scale('+sx/width+','+sy/height+')'
    const ratio=16/9
    const cropX=Math.max(1,ratio*sy/sx)
    const cropY=Math.max(1,1/ratio*sx/sy)
    screen.style.setProperty('--cx',cropX)
    screen.style.setProperty('--cy',cropY)
    motes.style.opacity=1-dive
    motes.style.transform='scale('+(1+dive*.7)+')'
  }
  if(scrollY<5){
    gsap.from([hall,screen],{opacity:0,duration:.85,ease:'power2.out'})
    gsap.from('.opening h1,.invitation,.step',{y:26,opacity:0,stagger:.13,duration:1,ease:'power3.out',clearProps:'transform,opacity'})
  }
  const small = innerWidth <= 760 || navigator.connection?.saveData
  const variant = small ? 'small' : 'wide'
  const limit = small ? 15 : 22
  const last = 251
  const cache = new Map(), pending = new Set(), failed = new Set()
  let target = 0, direction = 1, drawn = -1, raf = 0, paused = false
  const clamp = n => Math.min(1,Math.max(0,n))
  const smooth = x => x*x*(3-2*x)
  function schedule(){
    if (!paused && !raf) raf = requestAnimationFrame(paint)
  }
  function priority(i){
    const delta = (i-target)*direction
    return delta>=0 ? delta : -delta<=4 ? -delta+.5 : limit-delta
  }
  function load(i){
    pending.add(i)
    const img = new Image()
    img.decoding = 'async'
    img.src = 'assets/film/'+variant+'/'+String(i).padStart(3,'0')+'.webp'
    img.decode().then(()=>{
      if (paused) return
      cache.set(i,img)
      if(cache.size > limit){
        const far = [...cache.keys()].sort((a,b)=>priority(b)-priority(a))[0]
        cache.delete(far)
      }
    }).catch(()=>failed.add(i)).finally(()=>{ pending.delete(i); schedule() })
  }
  function paint(){
    raf = 0
    // Always prioritise the requested frame, even after a large scroll jump.
    const queue = [target]
    for (let n=1;n<limit-4;n++){
      queue.push(target+direction*n)
      if(n<=4) queue.push(target-direction*n)
    }
    for(const i of queue){
      if(pending.size >= 4) break
      if(i>=0 && i<=last && !cache.has(i) && !pending.has(i) && !failed.has(i)) load(i)
    }
    let best = drawn
    for(const i of cache.keys()) if(best<0 || Math.abs(i-target)<Math.abs(best-target)) best=i
    if(best<0 || best===drawn) return
    const image = cache.get(best)
    const w=canvas.width,h=canvas.height
    ctx.drawImage(image,0,0,w,h)
    drawn=best
    canvas.dataset.frame=best
  }
  function resize(){
    measure();camera(progress)
    canvas.width=small?864:1600
    canvas.height=small?486:900
    drawn=-1
    schedule()
  }
  const copies=[...film.querySelectorAll('.film-copy')]
  const stops=[0,.38,.60,.94]
  const windows=[[0,.119],[.27,.48],[.50,.68],[.845,1]]
  let chapter=-1
  function update(p){
    enterButton.hidden=p>.02
    progress=p
    camera(p)
    const frame=Math.round(last*clamp((p-.16)/.59))
    if(target!==frame){
      direction=Math.sign(frame-target)
      target=frame
      schedule()
    }
    const reveal=smooth(clamp((p-.65)/.17))
    stage.style.setProperty('--cut',100*(1-reveal)+'%')
    stage.style.setProperty('--glow',Math.sin(Math.PI*reveal))
    stage.style.setProperty('--progress',p)
    const scene=p<.20?0:p<.49?1:p<.76?2:3
    plates.hidden=p<.125
    if(chapter!==scene){
      chapter=scene
      Array.from(plates.children).forEach((b,i)=>b.setAttribute("aria-current",String(i===chapter)))
      next.setAttribute('aria-label',['Scroll to step inside','The trades','Finished home','Explore the app'][chapter])
      next.querySelector('span').textContent=['Scroll to step inside','The trades','Finished home','Explore the app'][chapter]
    }
    replay.hidden=p<.84
    next.hidden=!replay.hidden
    let shade=0
    copies.forEach((el,i)=>{
      const [start,end]=windows[i]
      const enter=i===0?1:smooth(clamp((p-start)/.05))
      const exit=i===3?0:smooth(clamp((p-end+.055)/.055))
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
  observer.observe(canvas)
  const trigger=ScrollTrigger.create({
    trigger:film,start:'top top',end:()=>'+='+(film.offsetHeight-stage.offsetHeight),
    onUpdate:self=>update(self.progress),onRefresh:self=>update(self.progress)
  })
  function jump(i){
    const y=i===4 ? preview.getBoundingClientRect().top+scrollY : film.getBoundingClientRect().top+scrollY+(film.offsetHeight-stage.offsetHeight)*stops[i]
    if(lenis) lenis.scrollTo(y,{duration:i===0?1.85:1.3})
    else scrollTo({top:y,behavior:'smooth'})
  }
  Array.from(plates.children).forEach((b,i)=>b.onclick=()=>jump(i))
  replay.onclick=()=>jump(0)
  next.onclick=()=>jump(chapter+1)
  update(trigger.progress)
  resize()
  ScrollTrigger.refresh()
  window.addEventListener('pagehide',e=>{
    paused=true
    cancelAnimationFrame(raf)
    raf=0
    cache.clear()
    observer.disconnect()
    if(!e.persisted) trigger.kill()
  })
  window.addEventListener('pageshow',e=>{
    if(e.persisted){ paused=false;observer.observe(canvas);trigger.refresh();resize() }
  })
})()
