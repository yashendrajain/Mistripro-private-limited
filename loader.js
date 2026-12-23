// Loading screen: waits for the film photographs, fonts and 3D scene before showing the page.
;(() => {
  const loader = document.querySelector('#loader')
  if (!loader) return
  const root = document.documentElement
  const bar = loader.querySelector('i')
  const count = loader.querySelector('b')
  const lenis = window.__anekvaMotion?.lenis
  root.classList.add('is-loading')
  lenis?.stop()

  const images = [...document.querySelectorAll('#film .hall img, #film .courtyard-photo, #film .doorway img, #preview img')]
  const tasks = images.map(img => {
    img.loading = 'eager'
    return img.decode().catch(() => {})
  })
  tasks.push(document.fonts?.ready || Promise.resolve())
  tasks.push(window.__story3dReady || Promise.resolve())

  let done = 0, finished = false
  const show = () => {
    const p = done / tasks.length
    bar.style.transform = 'scaleX(' + p + ')'
    count.textContent = Math.round(p * 100) + '%'
  }
  const finish = () => {
    if (finished) return
    finished = true
    root.classList.remove('is-loading')
    lenis?.start()
    loader.classList.add('is-done')
    setTimeout(() => loader.remove(), 600)
    window.__anekvaMotion?.ScrollTrigger.refresh()
  }
  tasks.forEach(task => Promise.resolve(task).finally(() => { done++; show() }))
  Promise.allSettled(tasks).then(finish)
  // Never trap a visitor on a slow connection
  setTimeout(finish, 12000)
})()
