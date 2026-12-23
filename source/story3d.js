import * as THREE from 'three'

// 100yearsmonet.com-inspired interactive 3D WebGL scroll-storytelling world for MistriPro.
// Every scroll chapter glides the camera, shifts atmospheric light & water reflections,
// and activates floating trade beacons across a miniature Indian neighbourhood.
const section = document.querySelector('#story3d')
const mount = document.querySelector('#story3dCanvas')
const chapters = [...document.querySelectorAll('.story3d-chapter')]
const navDots = [...document.querySelectorAll('[data-story-dot]')]
const progressFill = document.querySelector('.story3d-bar-fill')

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const touch = window.matchMedia('(pointer: coarse)').matches

function initStory3D() {
  if (!section || !mount) return

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas: mount, antialias: !touch, alpha: false, powerPreference: 'high-performance' })
  } catch {
    fallback()
    return
  }

  renderer.setPixelRatio(Math.min(touch ? 1.25 : 1.5, window.devicePixelRatio || 1))
  renderer.shadowMap.enabled = !touch
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.9

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x140a0c)
  scene.fog = new THREE.FogExp2(0x140a0c, 0.022)

  const camera = new THREE.PerspectiveCamera(42, 1, 0.2, 140)
  camera.position.set(16, 12, 22)

  // Lights that evolve through each narrative chapter
  const hemi = new THREE.HemisphereLight(0xffd7c2, 0x161428, 1.0)
  scene.add(hemi)

  const keyLight = new THREE.DirectionalLight(0xffe0c4, 2.2)
  keyLight.position.set(14, 22, 16)
  keyLight.castShadow = true
  keyLight.shadow.mapSize.set(1024, 1024)
  Object.assign(keyLight.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 2, far: 60 })
  scene.add(keyLight)

  const rimLight = new THREE.PointLight(0xf85e34, 26, 48, 1.4)
  rimLight.position.set(-12, 10, -10)
  scene.add(rimLight)

  const glowBeaconLight = new THREE.PointLight(0x00bb88, 14, 34, 1.5)
  glowBeaconLight.position.set(6, 6, 6)
  scene.add(glowBeaconLight)

  // Reflective horizon water / mirror plane (Monet 100 tribute)
  const waterGeo = new THREE.PlaneGeometry(180, 180, 48, 48)
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x18212b,
    metalness: 0.78,
    roughness: 0.18,
    envMapIntensity: 1.0,
  })
  const water = new THREE.Mesh(waterGeo, waterMat)
  water.rotation.x = -Math.PI / 2
  water.position.y = -0.35
  water.receiveShadow = true
  scene.add(water)
  const waterBasePos = waterGeo.attributes.position.array.slice()

  // Floating architectural island plinth
  const world = new THREE.Group()
  scene.add(world)

  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(16.5, 0.75, 16.5),
    new THREE.MeshStandardMaterial({ color: 0x20222a, roughness: 0.65, metalness: 0.25 })
  )
  plinth.position.y = 0.05
  plinth.receiveShadow = true
  plinth.castShadow = true
  world.add(plinth)

  // Crisp glowing rim outline around plinth
  const rimFrame = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(16.7, 0.8, 16.7)),
    new THREE.LineBasicMaterial({ color: 0xf85e34, transparent: true, opacity: 0.6 })
  )
  rimFrame.position.y = 0.05
  world.add(rimFrame)

  // Street grid & zebra markings
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x121319, roughness: 0.9 })
  const hRoad = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.08, 2.4), roadMat)
  hRoad.position.set(0, 0.45, 2.2)
  hRoad.receiveShadow = true
  world.add(hRoad)
  const vRoad = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 15.6), roadMat)
  vRoad.position.set(2.2, 0.45, 0)
  vRoad.receiveShadow = true
  world.add(vRoad)

  // Stylized neighbourhood buildings (each responds subtly to light & scroll)
  const buildingDefs = [
    [-4.2, -3.4, 3.8, 5.4, 3.6, 0xf2eee5, 0xf85e34], // Hero corner building
    [-0.4, -4.0, 2.8, 7.6, 2.9, 0x252834, 0xe9f954], // Tall studio tower
    [-4.3, 5.4, 3.5, 3.2, 2.6, 0xe9f954, 0x121216],  // Citron workshop shop
    [5.4, -3.8, 3.1, 4.5, 3.2, 0x173d47, 0x00bb88],  // Petrol services hub
    [5.5, 5.3, 2.9, 2.7, 2.9, 0xd8d1ff, 0x121216],   // Lavender residence
    [-0.6, 5.6, 2.6, 3.8, 2.4, 0xf85e34, 0xffffff],  // Vermilion corner shop
    [5.4, 0.0, 2.2, 2.0, 1.8, 0x2f3240, 0xe9f954],   // Utility depot
    [-4.8, 0.2, 2.4, 2.3, 2.1, 0xebe6d9, 0x00bb88],  // Courtyard house
  ]

  const beacons = []
  const winMat = new THREE.MeshBasicMaterial({ color: 0xffe49e })
  const winMatDark = new THREE.MeshBasicMaterial({ color: 0x7de8cb })

  buildingDefs.forEach(([x, z, w, h, d, bodyCol, accentCol], idx) => {
    const g = new THREE.Group()
    g.position.set(x, 0.42, z)

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color: bodyCol, roughness: 0.48, metalness: 0.14 })
    )
    body.position.y = h / 2
    body.castShadow = true
    body.receiveShadow = true
    g.add(body)

    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.18, 0.24, d + 0.18),
      new THREE.MeshStandardMaterial({ color: accentCol, roughness: 0.35, metalness: 0.25 })
    )
    cap.position.y = h + 0.12
    g.add(cap)

    // Wireframe architectural overlay edges
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.04, h + 0.04, d + 0.04)),
      new THREE.LineBasicMaterial({ color: accentCol, transparent: true, opacity: 0.28 })
    )
    edges.position.y = h / 2
    g.add(edges)

    // Glowing windows
    const rows = Math.max(1, Math.floor(h / 1.5))
    for (let r = 0; r < rows; r++) {
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.62, 0.18, d + 0.06),
        idx % 2 === 0 ? winMat : winMatDark
      )
      strip.position.y = 1.0 + r * 1.25
      g.add(strip)
    }

    // Floating chapter beacon orb above key buildings
    if (idx < 5) {
      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.46, 0),
        new THREE.MeshStandardMaterial({
          color: accentCol,
          emissive: accentCol,
          emissiveIntensity: 0.9,
          roughness: 0.15,
          metalness: 0.6,
        })
      )
      orb.position.set(0, h + 1.8, 0)
      g.add(orb)
      beacons.push({ orb, baseY: h + 1.8, phase: idx * 1.3 })

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.92, 0.04, 10, 40),
        new THREE.MeshBasicMaterial({ color: accentCol, transparent: true, opacity: 0.55 })
      )
      ring.rotation.x = Math.PI / 2
      ring.position.set(0, h + 0.55, 0)
      g.add(ring)
    }

    world.add(g)
  })

  // Sweeping glowing route arcs connecting the neighbourhood (visualizing booking matches!)
  const arcColors = [0xf85e34, 0xe9f954, 0x00bb88, 0xd8d1ff]
  const arcPairs = [
    [new THREE.Vector3(-4.2, 6.2, -3.4), new THREE.Vector3(5.4, 5.2, -3.8)],
    [new THREE.Vector3(5.4, 5.2, -3.8), new THREE.Vector3(5.5, 3.6, 5.3)],
    [new THREE.Vector3(-4.3, 4.0, 5.4), new THREE.Vector3(-0.4, 8.2, -4.0)],
    [new THREE.Vector3(-0.6, 4.5, 5.6), new THREE.Vector3(5.5, 3.6, 5.3)],
  ]
  const arcMeshes = []
  arcPairs.forEach(([a, b], i) => {
    const mid = a.clone().lerp(b, 0.5)
    mid.y += 4.2 + i * 0.7
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b)
    const geo = new THREE.TubeGeometry(curve, 48, 0.075, 8, false)
    const mat = new THREE.MeshBasicMaterial({ color: arcColors[i], transparent: true, opacity: 0.8 })
    const mesh = new THREE.Mesh(geo, mat)
    world.add(mesh)
    arcMeshes.push(mesh)
  })

  // Floating Monet-style glowing lily/lantern atmospheric particles
  const pCount = 260
  const pPositions = new Float32Array(pCount * 3)
  for (let i = 0; i < pCount; i++) {
    pPositions[i * 3] = (Math.random() - 0.5) * 44
    pPositions[i * 3 + 1] = Math.random() * 18 - 0.2
    pPositions[i * 3 + 2] = (Math.random() - 0.5) * 44
  }
  const pGeo = new THREE.BufferGeometry()
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3))
  const pMat = new THREE.PointsMaterial({ color: 0xffe29a, size: 0.16, transparent: true, opacity: 0.72 })
  const particles = new THREE.Points(pGeo, pMat)
  scene.add(particles)

  // Chapter Camera States & Atmospheric Palettes (0 -> 4)
  const states = [
    { pos: [17.5, 11.5, 22.0], look: [-1.5, 3.0, 0.0], bg: 0x16070a, rim: 0xf85e34, key: 0xffd7c0, water: 0x1a1118 },
    { pos: [-16.0, 14.5, 17.5], look: [0.0, 3.6, -1.0], bg: 0x0d1c2e, rim: 0x3b82f6, key: 0xdbeeff, water: 0x0d2136 },
    { pos: [4.5, 9.0, 21.0], look: [1.5, 3.4, -0.5], bg: 0x26150a, rim: 0xe9f954, key: 0xffe6a6, water: 0x22170d },
    { pos: [18.5, 12.5, -13.5], look: [0.0, 3.2, 0.5], bg: 0x071e1a, rim: 0x00bb88, key: 0xc2ffeb, water: 0x09241f },
    { pos: [-6.0, 19.5, 22.5], look: [0.0, 2.2, 0.0], bg: 0x0e0c18, rim: 0xd8d1ff, key: 0xf2edff, water: 0x121022 },
  ]

  let scrollP = 0
  let smoothP = 0
  let pointerX = 0
  let pointerY = 0
  let activeIdx = -1
  const cBg = new THREE.Color()
  const cNextBg = new THREE.Color()
  const cRim = new THREE.Color()
  const cNextRim = new THREE.Color()
  const cKey = new THREE.Color()
  const cNextKey = new THREE.Color()
  const cWat = new THREE.Color()
  const cNextWat = new THREE.Color()

  // Measure only when layout changes, never in the middle of a scroll frame
  let sectionTop = 0, sectionRange = 1, width = 0, height = 0
  function resize() {
    sectionTop = section.getBoundingClientRect().top + window.scrollY
    // The canvas uses svh, so a mobile address bar sliding away does not reallocate it
    const w = mount.clientWidth
    const h = mount.clientHeight
    sectionRange = Math.max(1, section.offsetHeight - h)
    if (!w || !h || (w === width && h === height)) return
    width = w
    height = h
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h, false)
  }
  new ResizeObserver(resize).observe(document.body)

  function updateScroll() {
    scrollP = Math.max(0, Math.min(1, (window.scrollY - sectionTop) / sectionRange))
  }

  window.addEventListener('resize', resize, { passive: true })
  section.addEventListener('pointermove', (e) => {
    pointerX = (e.clientX / window.innerWidth - 0.5) * 2
    pointerY = (e.clientY / window.innerHeight - 0.5) * 2
  })

  // Click chapter dots to scroll smoothly to that exact narrative stop
  navDots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      const targetY = section.offsetTop + (i / (chapters.length - 1)) * (section.offsetHeight - window.innerHeight)
      if (window.__anekvaMotion?.lenis) {
        window.__anekvaMotion.lenis.scrollTo(targetY, { duration: 1.1 })
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' })
      }
    })
  })

  resize()
  updateScroll()

  let isVisible = true
  const io = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting
  }, { rootMargin: '120px' })
  io.observe(section)

  const beaconScale = new THREE.Vector3()
  let last = 0

  function render(now) {
    const dt = last ? Math.min(64, now - last) : 16.7
    last = now
    if (!isVisible) return
    const t = now * 0.001
    // Lenis already smooths the wheel, so only a light, frame-rate independent ease here.
    // Touch scrolling is native, so it gets a little more.
    updateScroll()
    smoothP += (scrollP - smoothP) * (1 - Math.exp(-dt / (window.__anekvaMotion?.lenis && !touch ? 45 : 90)))

    // Determine active story chapter (0..4)
    const scaled = smoothP * (states.length - 1)
    const i0 = Math.min(states.length - 2, Math.floor(scaled))
    const i1 = i0 + 1
    const frac = scaled - i0
    const ease = frac * frac * (3 - 2 * frac)

    const chIdx = Math.min(chapters.length - 1, Math.round(scaled))
    if (chIdx !== activeIdx) {
      activeIdx = chIdx
      chapters.forEach((el, idx) => el.classList.toggle('is-active', idx === chIdx))
      navDots.forEach((el, idx) => el.setAttribute('aria-pressed', String(idx === chIdx)))
    }
    if (progressFill) progressFill.style.transform = `scaleX(${Math.max(0.03, smoothP)})`

    // Interpolate camera spline + gentle mouse parallax
    const s0 = states[i0], s1 = states[i1]
    const px = THREE.MathUtils.lerp(s0.pos[0], s1.pos[0], ease) + (reduced ? 0 : pointerX * 2.1)
    const py = THREE.MathUtils.lerp(s0.pos[1], s1.pos[1], ease) - (reduced ? 0 : pointerY * 1.1)
    const pz = THREE.MathUtils.lerp(s0.pos[2], s1.pos[2], ease)
    camera.position.set(px, py, pz)
    camera.lookAt(
      THREE.MathUtils.lerp(s0.look[0], s1.look[0], ease),
      THREE.MathUtils.lerp(s0.look[1], s1.look[1], ease),
      THREE.MathUtils.lerp(s0.look[2], s1.look[2], ease)
    )

    // Dynamic Monet-style atmosphere transitions
    cBg.setHex(s0.bg).lerp(cNextBg.setHex(s1.bg), ease)
    cRim.setHex(s0.rim).lerp(cNextRim.setHex(s1.rim), ease)
    cKey.setHex(s0.key).lerp(cNextKey.setHex(s1.key), ease)
    cWat.setHex(s0.water).lerp(cNextWat.setHex(s1.water), ease)
    scene.background.copy(cBg)
    scene.fog.color.copy(cBg)
    rimLight.color.copy(cRim)
    keyLight.color.copy(cKey)
    waterMat.color.copy(cWat)

    // Living world motion
    if (!reduced) {
      world.rotation.y = smoothP * Math.PI * 0.45 + Math.sin(t * 0.18) * 0.04
      beacons.forEach(({ orb, baseY, phase }, idx) => {
        orb.rotation.y = t * 1.2 + phase
        orb.position.y = baseY + Math.sin(t * 1.8 + phase) * 0.28
        const s = idx === chIdx ? 1.42 : 0.92
        orb.scale.lerp(beaconScale.setScalar(s), 0.1)
      })
      arcMeshes.forEach((m, i) => {
        m.material.opacity = 0.28 + 0.62 * Math.max(0, Math.sin(t * 1.6 - i * 1.2))
      })
      particles.rotation.y = t * 0.03
      // Subtle living ripples across the reflective water plane
      const posAttr = waterGeo.attributes.position
      // Still water on phones: skips re-uploading 2,400 vertices every frame
      for (let i = 0; !touch && i < posAttr.count; i++) {
        const bx = waterBasePos[i * 3]
        const by = waterBasePos[i * 3 + 1]
        posAttr.array[i * 3 + 2] = Math.sin(bx * 0.22 + t * 0.9) * 0.16 + Math.cos(by * 0.2 + t * 0.7) * 0.14
      }
      if (!touch) posAttr.needsUpdate = true
    }

    renderer.render(scene, camera)
  }

  // Compile shaders and draw once now, so the first scroll into this section is ready
  renderer.compile(scene, camera)
  render(performance.now())

  // Share GSAP's frame loop so the camera draws after Lenis has moved the page
  const gsap = window.__anekvaMotion?.gsap
  if (gsap) {
    smoothP = scrollP
    gsap.ticker.add(() => render(performance.now()))
  } else {
    const loop = (now) => { render(now); requestAnimationFrame(loop) }
    requestAnimationFrame(loop)
  }
}

function fallback() {
  section.classList.add('is-fallback')
  if (reduced) return
  const update=()=>{
    const p=Math.min(1,Math.max(0,-section.getBoundingClientRect().top/Math.max(1,section.offsetHeight-innerHeight)))
    const active=Math.round(p*(chapters.length-1))
    chapters.forEach((el,i)=>el.classList.toggle('is-active',active===i))
    navDots.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===active)))
    progressFill.style.transform='scaleX('+p+')'
  }
  navDots.forEach((el,i)=>el.onclick=()=>{
    const top=scrollY+section.getBoundingClientRect().top+i/(chapters.length-1)*(section.offsetHeight-innerHeight)
    scrollTo({top,behavior:'smooth'})
  })
  addEventListener('scroll',update,{passive:true})
  update()
}
// Build the scene during the loading screen, not in the middle of a scroll
if (reduced) fallback()
else {
  window.__story3dReady = new Promise((resolve) => setTimeout(() => {
    try { initStory3D() } finally { resolve() }
  }, 60))
}
