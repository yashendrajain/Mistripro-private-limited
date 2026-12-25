;(() => {
  const mount = document.querySelector('.model,.sculpt')
  if (!mount) return
  function load() {
    const script = document.createElement('script')
    script.src = 'scene.js'
    document.head.append(script)
  }
  if (!window.IntersectionObserver) return load()
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((item) => item.isIntersecting)) {
        io.disconnect()
        load()
      }
    },
    { rootMargin: '400px' },
  )
  io.observe(mount)
})()
