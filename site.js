const paths={
arrow:'M4 12h16m-7-7 7 7-7 7',up:'M5 19 19 5M5 5h14v14',menu:'M3 8h18M3 16h18',close:'M5 5l14 14M5 19 19 5',
bolt:'M14 2 4 14h7l-1 8 10-12h-7Z', paint:'M3 4h14v7H3zM17 7h4v7h-10v3M10 17h2v5h-2z',
tool:'M21 5a6 6 0 0 1-7.7 7.7l-8 8a2 2 0 0 1-3-3l8-8A6 6 0 0 1 18 2l-4 4 3 3Z',
hat:'M2 17v3h20v-3zM4 17v-2a8 8 0 0 1 6-8M20 17v-2a8 8 0 0 0-6-8M10 12V5h4v7',
hammer:'m3 20 10-11 2 2L5 22ZM8 6l4-4 5 2 5 5-4 4-5-5Z',
home:'M3 10 12 2l9 8v11h-6v-7H9v7H3Z',leaf:'M4 20 15 9M6 18C-3 5 15 7 20 2c2 12-1 21-14 16Z',
ac:'M2 5h20v10H2ZM6 12h12M8 18l-1 3m5-3v3m4-3 1 3',
spin:'M6 8 2 11l4 3M2 11C2 5 22 5 22 12c0 4-7 6-13 5',pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 0-6 0 3 3 0 1 0 6 0Z',mail:'M2 5h20v14H2zM2 6l10 8L22 6'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'
const page=document.body.dataset.page
const list=items=>items.map(([h,p],i)=>`<div class="line"><small>0${i+1}</small><div><h3>${h}</h3><p>${p}</p></div></div>`).join('')
const flows=[
[['Find the right skill','Search by trade or a familiar Hinglish term. Filter nearby workers by distance, skill and availability.'],['Book an inspection','Add your site location and a photo. Pay the ₹99 inspection fee via Razorpay or your MistriPro wallet. When a worker accepts, their details appear in My Bookings.'],['Agree on a quote','Share the arrival code when the worker reaches the site. Discuss the scope, materials and labour price before approving any work.'],['Confirm the finish','Check the work and pay the worker directly. Share the completion code to close the job, download a PDF invoice and leave a rating.']],
[['Set up your profile','Select your skills and submit your identity details for verification. The worker dashboard opens after approval.'],['Choose when to work','Go online to appear in nearby searches. Review incoming job alerts and accept or decline within five minutes.'],['Inspect the site','Check the address and site photo in My Jobs. Enter the customer’s arrival code on site and agree on the scope and price together.'],['Close the job','Collect your agreed payment directly and enter the completion code. Track milestones in Earnings and use the Worker Academy for training.']]]
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
function menu(open){$('#menu').setAttribute('aria-expanded',open);$('#menu').innerHTML=icon(open?'close':'menu');$('#nav').classList.toggle('open',open)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const params=new URLSearchParams(location.search), reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
document.addEventListener('click',e=>{if(!e.target.closest('header'))menu(false)})
if(page==='index'){
 const m=$('.model'),town=$('.town'),frames=[town.src]
 let angle=0,base=0,start=null,y=0
 function turn(i,tilt=0){
  angle=i
  const pos=(Math.round(i)%48+48)%48
  m.dataset.angle=i*Math.PI/24
  m.dispatchEvent(new CustomEvent('rotate3d',{detail:tilt}))
  const src=frames[pos]||('assets/town'+String(pos).padStart(2,'0')+'.webp')
  if(!m.querySelector('canvas')||!pos)town.src=src
  m.setAttribute('aria-valuenow',pos);m.setAttribute('aria-valuetext',pos*7.5+' degrees')
  m.classList.toggle('turned',pos!==0||Math.abs(tilt)>.1)
 }
 m.onpointerdown=e=>{start=e.clientX;y=e.clientY;base=angle;m.setPointerCapture(e.pointerId)}
 m.onpointermove=e=>{if(start!==null)turn(base+(e.clientX-start)*36/m.clientWidth,Math.max(-1,Math.min(1,(e.clientY-y)/120)))}
 m.onlostpointercapture=()=>{start=null;turn(Math.round(angle))}
 m.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();turn(e.key==='Home'?Math.round(angle/48)*48:e.key==='End'?47:angle+(e.key==='ArrowLeft'?-1:1))}}
 all('[data-step]').forEach(el=>el.onclick=()=>turn(angle+Number(el.dataset.step)*3))
}
if(page==='mistripro'){
 const tabs=all('.tabs button'),groups=all('[data-group]'),search=$('#search')
 tabs.forEach((b,i)=>b.onclick=()=>{tabs.forEach(x=>x.setAttribute('aria-pressed',x===b));$('#flow').innerHTML=list(flows[i])})
 if(params.get('role')==='worker')tabs[1].click()
 let group=0
 function filter(){let count=0;for(let d of all('.trades div')){d.hidden=(group&&Number(d.dataset.cat)!==group)||!d.textContent.toLowerCase().includes(search.value.toLowerCase().trim());if(!d.hidden)count++}$('#empty').hidden=!!count}
 groups.forEach((b,i)=>b.onclick=()=>{group=i;groups.forEach(x=>x.setAttribute('aria-pressed',x===b));filter()})
 search.oninput=filter
 const q={bolt:'electrician',tool:'plumber',hammer:'carpenter',paint:'painter',hat:'mason',ac:'AC technician',leaf:'gardener'}
 if(Object.hasOwn(q,params.get('trade'))){search.value=q[params.get('trade')];filter()}
 const inputs=all('.receipt input')
 for(const el of inputs)el.oninput=()=>{$('#sum').textContent=inputs.some(e=>!e.validity.valid)?'Check amounts':(99+inputs.reduce((s,i)=>s+Number(i.value),0)).toLocaleString('en-IN',{style:'currency',currency:'INR',minimumFractionDigits:0,maximumFractionDigits:2})}
 all('[data-slide]').forEach(b=>b.onclick=()=>$('#screen'+b.dataset.slide).scrollIntoView({block:'center'}))
}
if(page==='blog'){
 const btns=all('[data-filter]')
 btns.forEach((b,i)=>b.onclick=()=>{btns.forEach(x=>x.setAttribute('aria-pressed',x===b));all('[data-tag]').forEach(x=>x.hidden=!!i&&x.dataset.tag!==b.dataset.filter)})
}
if(page==='contact'){
 const form=$('form'),topic=form.elements.topic
 const value=params.has('to')?params.get('to')+' Jain':params.get('topic')
 if([...topic.options].some(o=>o.value===value))topic.value=value
 form.onsubmit=e=>{e.preventDefault();const f=new FormData(form);location.href='mailto:mistripro.ind@gmail.com?subject='+encodeURIComponent(f.get('topic'))+'&body='+encodeURIComponent([...f].filter(([k])=>!['topic','name','email','message'].includes(k)).map(([k,v])=>k+' — '+v).join('\n')+'\n'+f.get('message')+'\n\n'+f.get('name')+'\n'+f.get('email'))}
}
if(page==='registration')$('#copy').onclick=async()=>{
 const number=$('dd').innerText
 try{await navigator.clipboard.writeText(number);$('#copied').textContent='Copied to clipboard'}
 catch{getSelection().selectAllChildren($('dd'));$('#copied').textContent='Number selected. Use Copy on your device.'}
}
const anim=all('main h1,main h2,main h3,main p,main small,main .eyebrow,main .actions,.rolegrid article,.tile,.cards a,.founders article,.events article,.story>div:last-child,.questions details,.legal section,.line,.receipt,.record,.features .row,.tour h2,.block>h2,.mapArt')
if(!reduced&&'IntersectionObserver' in window){
 const observer=new IntersectionObserver(items=>items.forEach(v=>{if(v.isIntersecting){v.target.classList.add('in');observer.unobserve(v.target)}}),{rootMargin:'0px 0px 5% 0px'})
 anim.forEach(el=>{el.classList.add('rise');observer.observe(el)})
 document.addEventListener('focusin',e=>e.target.closest('.rise')?.classList.add('in'))
}
const floaters=all('.mini img,.mapArt img:first-child,.portrait img,.articleArt img,.duo .device,.mobile-shot img,.ocean .device,.model')
const steps=all('.captions article'),panels=all('.frame'),pager=all('[data-slide]'),legal=all('.legal section'),jump=all('.legal aside a')
let pending=false,lastSlide=-1
function scrollUpdate(){
 pending=false
 const H=innerHeight
 $('header').classList.toggle('scrolled',scrollY>32)
 document.documentElement.style.setProperty('--pct',Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-H)))
 if(!reduced)floaters.forEach((el,i)=>{
  const b=el.parentElement.getBoundingClientRect(),d=(H/2-b.top-b.height/2)/H
  const px=el.matches('.model')?20:el.matches('.mobile-shot img')?10:32
  el.style.setProperty('--dy',Math.min(1,Math.max(-1,d))*px*(i%2===0?1:-1)+'px')
 })
 const ev=$('.events')
 if(ev)ev.style.setProperty('--played',reduced?1:Math.max(0,Math.min(1,(H*.68-ev.getBoundingClientRect().top)/ev.offsetHeight)))
 if(steps.length){
  let ix=0
  steps.forEach((e,i)=>{if(e.getBoundingClientRect().top<H*.55)ix=i})
  if(ix!==lastSlide){lastSlide=ix;steps.forEach((el,i)=>{el.classList.toggle('current',i===ix);panels[i].classList.toggle('active',i===ix);pager[i].setAttribute('aria-pressed',i===ix)})}
 }
 if(legal.length){let chosen=0;legal.forEach((el,i)=>{if(el.getBoundingClientRect().top<innerHeight*.36)chosen=i});jump.forEach((el,i)=>el.classList.toggle('active',i===chosen))}
}
function schedule(){if(!pending){pending=true;requestAnimationFrame(scrollUpdate)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('load',schedule);scrollUpdate()
// Pointer-responsive arrow field based on the supplied Onward Summit motion concept.
for(const canvas of all('.band canvas')){
 const ctx=canvas.getContext('2d'),host=canvas.parentElement
 let active=false,raf=0,x=-500,y=-500,pulse=-5000,w,h
 function resize(){w=host.clientWidth;h=host.clientHeight;canvas.width=w*1.5;canvas.height=h*1.5;ctx.setTransform(1.5,0,0,1.5,0,0);draw(0)}
 function draw(t){
  ctx.clearRect(0,0,w,h);ctx.lineWidth=1.5;ctx.strokeStyle='#f9e7cb'
  for(let a=16;a<w;a+=29)for(let b=16;b<h;b+=29){
   let d=Math.hypot(a-x,b-y),f=Math.max(0,1-d/170),wave=Math.exp(-Math.pow((d-(t-pulse)*.37)/50,2))
   let r=-.7+Math.sin((a+b)*.009+t*.0007)*.48
   r+=Math.atan2(Math.sin(Math.atan2(b-y,a-x)-r),Math.cos(Math.atan2(b-y,a-x)-r))*f+wave
   ctx.save();ctx.translate(a,b);ctx.rotate(r);ctx.globalAlpha=Math.min(.95,.045+.51*Math.pow(a/w,3)+f*.35+wave*.41)
   ctx.beginPath();ctx.moveTo(-4,0);ctx.lineTo(5,0);ctx.moveTo(1,-4);ctx.lineTo(5,0);ctx.lineTo(1,4);ctx.stroke();ctx.restore()
  }
 }
 function tick(t){if(!active||reduced||document.hidden){raf=0;return}draw(t);raf=requestAnimationFrame(tick)}
 function wake(){if(!raf&&!reduced&&active)raf=requestAnimationFrame(tick)}
 new ResizeObserver(resize).observe(host)
 new IntersectionObserver(([e])=>{active=e.isIntersecting;wake()}).observe(host)
 document.addEventListener('visibilitychange',wake)
 host.onpointermove=e=>{let b=host.getBoundingClientRect();x=e.clientX-b.left;y=e.clientY-b.top}
 host.onpointerleave=()=>{x=y=-500}
 host.onpointerdown=e=>{host.onpointermove(e);pulse=performance.now()}
}
if(page==='mistripro'){
 const rows=all('.counter'),copy=$('#planCopy'),status=$('#planStatus')
 const values=()=>rows.map(row=>[row.dataset.trade,Number(row.querySelector('output').textContent)])
 for(const row of rows){
  let count=row.querySelector('output'),buttons=row.querySelectorAll('button')
  buttons.forEach(b=>b.onclick=()=>{
   const amount=Math.max(0,Math.min(99,Number(count.textContent)+Number(b.dataset.change)))
   count.textContent=amount;buttons[0].disabled=amount===0;buttons[1].disabled=amount===99
   const total=values().reduce((n,t)=>n+t[1],0)
   $('#headcount').textContent=total+(total===1?' worker':' workers')
   copy.disabled=!total;status.textContent=''
  })
 }
 $('#shift').onchange=()=>status.textContent=''
 copy.onclick=async()=>{
  const text=['Crew plan · '+$('#shift').value,...values().filter(([,n])=>n).map(([t,n])=>t+' × '+n),$('#headcount').textContent].join('\n')
  try{await navigator.clipboard.writeText(text);status.textContent='Crew plan copied.'}catch{status.textContent=text;getSelection().selectAllChildren(status)}
 }
}
