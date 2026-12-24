;(()=>{
  const request='contact.html?topic=Project%20quotation'
  const skill=document.querySelector('#skill')
  if(skill){
    const examples=all('[data-skill]'), more=$('#more')
    skill.onchange=()=>{
      examples.forEach((e,i)=>e.hidden=skill.value?e.dataset.skill!==skill.value:i>2)
      more.hidden=!!skill.value
    }
    more.onclick=()=>{examples.forEach(e=>e.hidden=false);more.hidden=true}
  }
  all('.trades div').forEach(el=>{
    const a=document.createElement('a')
    a.href=request+'&skill='+encodeURIComponent(el.textContent)+'#write'
    a.textContent=el.textContent+' ↗'
    el.lastChild.replaceWith(a)
  })
  if(page==='contact'){
    const topic=$('form').elements.topic
    const templates={
      'Worker registration':['Trade','Locality','Experience','Expected daily rate'],
      'Project quotation':['Trade','Locality','Preferred date'],
      'Contractor enquiry':['Trade','Locality','Crew size','Preferred date'],
      Appointment:['Preferred date','Preferred time','Meeting purpose'],
      Partnership:['Organisation','City']
    }
    const data={}
    topic.onchange=()=>{
      const panel=$('#requestFields')
      panel.replaceChildren()
      for(const name of templates[topic.value]||[]){
        const label=document.createElement('label'),field=document.createElement('input')
        label.textContent=name
        field.name=name
        field.type=name==='Preferred date'?'date':name==='Preferred time'?'time':name==='Crew size'?'number':'text'
        if(field.type==='number')field.min='1'
        if(field.type==='date'){const today=new Date();field.min=new Date(today-today.getTimezoneOffset()*60000).toISOString().slice(0,10)}
        field.maxLength=90
        field.required=true
        field.value=data[name]??(name==='Trade'?params.get('skill')||'':'')
        field.oninput=()=>data[name]=field.value
        label.append(field);panel.append(label)
      }
      $('textarea').placeholder=topic.value==='Worker registration'?'Describe a recent job. Our team will follow up about photos and references.':'Describe what you need and when.'
    }
    topic.onchange()
    if(params.get('crew'))$('textarea').value=params.get('crew').slice(0,1200)
  }
  if(page==='mistripro'){
    const send=document.createElement('a')
    send.className='plain';send.textContent='Request a crew quote ↗'
    const refresh=()=>{
      const summary=all('.counter').filter(r=>+r.querySelector('output').value).map(r=>r.dataset.trade+' × '+r.querySelector('output').value)
      send.hidden=!summary.length
      send.href=request+'&skill=Mixed%20crew&crew='+encodeURIComponent([$('#shift').value,...summary].join('\n'))+'#write'
    }
    $('#planStatus').after(send)
    $('#crewList').addEventListener('click',refresh)
    $('#shift').addEventListener('change',refresh)
    refresh()
  }
  all('.swatch').forEach(b=>b.onclick=async()=>{
    try{await navigator.clipboard.writeText(b.dataset.color);$('#copied').textContent='Copied '+b.dataset.color}
    catch{$('#copied').textContent='Select and copy '+b.dataset.color}
  })
  if(page==='index')all('[data-slide]').forEach(b=>b.onclick=()=>$('#screen'+b.dataset.slide).scrollIntoView({block:'center'}))
  if(!reduced&&matchMedia('(pointer:fine)').matches){
    const hero=$('.campaign')
    if(hero){
      hero.onpointermove=e=>{
        const b=hero.getBoundingClientRect()
        hero.style.transform='perspective(1000px) rotateY('+((e.clientX-b.left)/b.width-.5)*8+'deg) rotateX('+(0.5-(e.clientY-b.top)/b.height)*6+'deg)'
      }
      hero.onpointerleave=()=>hero.style.transform=''
    }
  }
})()
; (async()=>{
  if(!['projects','contact'].includes(page)||location.protocol==='file:')return
  let jobs
  try{
    const response=await fetch('api/jobs')
    if(!response.ok)return
    jobs=await response.json()
    if(!Array.isArray(jobs))return
  }catch{return}
  if(page==='projects'){
    const block=document.createElement('section')
    block.className='wrap block';block.id='openings'
    block.innerHTML='<div class="eyebrow">Project board</div><h2>Open projects</h2><p class="empty">No open projects yet. Register your trade to ask about upcoming work.</p><input type="search" aria-label="Search open projects" placeholder="Search by trade or locality"><div class="rolegrid"></div>'
    $('.paths').before(block)
    const grid=block.querySelector('.rolegrid'),search=block.querySelector('input'),empty=block.querySelector('.empty')
    search.hidden=!jobs.length
    for(const job of jobs){
      const article=document.createElement('article')
      article.innerHTML='<div></div><div><small></small><h3></h3><p></p><a class="plain">Express interest ↗</a></div>'
      article.querySelector('small').textContent=job.area
      article.querySelector('h3').textContent=job.trade
      article.querySelector('p').textContent=job.description
      article.querySelector('a').href='contact.html?topic=Worker%20registration&skill='+encodeURIComponent(job.trade)+'&crew='+encodeURIComponent('I am interested in project #'+job.id+' in '+job.area+'. ')+'#write'
      grid.append(article)
    }
    search.oninput=()=>{
      for(const el of grid.children)el.hidden=!el.textContent.toLowerCase().includes(search.value.toLowerCase().trim())
      empty.hidden=!!grid.querySelector('article:not([hidden])')
      if(jobs.length)empty.textContent='No projects match that search.'
    }
    search.oninput()
    return
  }
  const form=$('form'),submit=form.querySelector('button'),status=document.createElement('output')
  status.setAttribute('aria-live','polite')
  submit.after(status)
  submit.textContent='Save request locally'
  form.querySelector('p').firstChild.textContent='Local preview. Saves to the private inbox on this computer. No email is sent. '
  form.onsubmit=async e=>{
    e.preventDefault()
    submit.disabled=true
    status.textContent='Saving…'
    try{
      const response=await fetch('api/request',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))})
      if(!response.ok)throw Error()
      const receipt=await response.json()
      status.textContent='Saved in the local inbox as request #'+receipt.reference+'. Awaiting review.'
      submit.hidden=true
      form.addEventListener('input',()=>{submit.hidden=false;status.textContent=''},{once:true})
    }catch{status.textContent='Could not save. Keep this draft and contact support@mistriproind.com.'}
    finally{submit.disabled=false}
  }
})()
