import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
const hero = document.querySelector('.model')
const mount = hero || document.querySelector('.sculpt')
function start() {
  const renderer = new T.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })
  const root = new T.Scene(),
    cam = new T.OrthographicCamera(-7.1, 7.1, 7.1, -7.1, 0.1, 70)

  const scene = new T.Group()
  let current = scene,
    seed = 18
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  function put(g, c, x, y, z, a = 0, b = 0, d = 0) {
    let m = new T.Mesh(g)
    m.position.set(x, y, z)
    m.rotation.set(a, b, d)
    m.userData.c = c
    current.add(m)
    return m
  }
  function box(x, y, z, w, h, l, c, r = 0, b = 0) {
    return put(
      r ? new RoundedBoxGeometry(w, h, l, 1, r) : new T.BoxGeometry(w, h, l),
      c,
      x,
      y,
      z,
      0,
      b,
    )
  }
  function ball(x, y, z, w, h, l, c) {
    let m = put(new T.SphereGeometry(1, 14, 10), c, x, y, z)
    m.scale.set(w, h, l)
    return m
  }
  function cyl(x, y, z, r, h, c, a = 0, b = 0) {
    return put(new T.CylinderGeometry(r, r, h, 18), c, x, y, z, a, 0, b)
  }
  function group(x, y, z, b, fn) {
    let p = current
    current = new T.Group()
    current.position.set(x, y, z)
    current.rotation.y = b
    p.add(current)
    fn()
    current = p
  }
  const white = 0xfff9ed,
    navy = 0x243953,
    blue = 0xdb0001,
    glass = 0x477598,
    red = 0xf46a34,
    yellow = 0xffad19,
    gray = 0xd4dce1,
    wood = 0xab5e30,
    pi = Math.PI
  if (hero) {
    box(0, -0.35, 0, 9.8, 0.68, 9.8, 0xe5ebfa, 0.32)
    box(0, -0.035, 0, 9.77, 0.21, 9.77, 0x586777, 0.1)
    box(-1.02, 0.1, -1.02, 7.62, 0.22, 7.62, 0xe1dfd6, 0.11)
    for (let i = -4; i <= 4; i++) {
      box(i, 0.077, 3.86, 0.52, 0.014, 0.065, white)
      box(3.86, 0.077, i, 0.065, 0.014, 0.52, white)
    }
    for (let i = 0; i < 6; i++) {
      box(2, 0.08, 3.08 + 0.29 * i, 0.68, 0.016, 0.13, white)
      box(3.08 + 0.29 * i, 0.08, 2, 0.13, 0.016, 0.68, white)
    }
    function tree(x, z, s) {
      cyl(x, 0.21 + s * 0.47, z, 0.105 * s, s * 0.96, wood)
      for (let [u, v, w, r, c] of [
        [0, 1.46, 0, 0.61, 0x65af36],
        [-0.32, 1.25, 0.09, 0.39, 0x83bd33],
        [0.32, 1.29, -0.09, 0.43, 0x439732],
        [0.01, 1.85, 0, 0.41, 0x81bf37],
      ])
        ball(x + u * s, 0.21 + v * s, z + w * s, s * r, s * r * 1.13, s * r, c)
    }
    function flowers(x, y, z, w) {
      box(x, y, z, w, 0.19, 0.27, 0xd17851, 0.025)
      for (let i = 0; i < 5; i++)
        ball(
          x + (w * (i - 2)) / 5,
          y + 0.14 + rand() * 0.08,
          z,
          0.14,
          0.15,
          0.14,
          i % 2 ? 0x549734 : 0x8dc43e,
        )
    }
    function house(x, z, w, l, n, c, accent, shop, rot = 0) {
      group(x, 0.21, z, rot, () => {
        let H = n * 1.46
        box(0, H / 2, 0, w, H, l, c, 0.045)
        box(0, H + 0.04, 0, w + 0.18, 0.14, l + 0.18, white, 0.03)
        box(0, H + 0.11, 0, w - 0.16, 0.04, l - 0.16, 0xa3afbd)
        for (let sign of [-1, 1]) {
          box(0, H + 0.19, sign * (l / 2 - 0.04), w, 0.2, 0.09, white)
          box(sign * (w / 2 - 0.04), H + 0.19, 0, 0.09, 0.2, l, white)
        }
        if (n >= 2) {
          box(-0.47, H + 0.43, -0.31, 1, 0.62, 0.89, c, 0.03)
          box(-0.47, H + 0.75, -0.31, 1.09, 0.09, 0.97, white, 0.025)
          cyl(0.59, H + 0.49, -0.39, 0.36, 0.69, navy)
          for (let i = 0; i < 4; i++) cyl(0.59, H + 0.23 + i * 0.18, -0.39, 0.37, 0.04, 0x425067)
          cyl(0.59, H + 0.86, -0.39, 0.22, 0.06, navy)
        }
        for (let side = 0; side < 4; side++)
          group(0, 0, 0, (side * pi) / 2, () => {
            let W = side % 2 ? l : w,
              Z = (side % 2 ? w : l) / 2
            for (let k = 0; k < n; k++) {
              let y = k * 1.46
              if (k) box(0, y, Z, W + 0.08, 0.1, 0.16, white)
              if (!side && !k && shop) {
                box(0, 0.55, Z, W - 0.37, 1.09, 0.09, navy)
                for (let i = -1; i <= 1; i++)
                  box((i * (W - 0.37)) / 3, 0.57, Z + 0.061, (W - 0.55) / 3, 0.91, 0.04, glass)
                for (let i = 0; i < 11; i++) {
                  let a = (W + 0.08) / 11,
                    X = (i - 5) * a,
                    C = i % 2 ? white : accent
                  box(X, 1.23, Z + 0.22, a, 0.09, 0.57, C).rotation.x = 0.32
                  box(X, 1.075, Z + 0.47, a, 0.19, 0.086, C, 0.04)
                }
                continue
              }
              for (let j of [-1, 1]) {
                let X = W * 0.228 * j,
                  door = !side && k === 0 && j === 1,
                  Y = y + (door ? 0.59 : 0.78),
                  h = door ? 1.18 : 0.8
                box(X, Y, Z, W * 0.307, h + 0.1, 0.078, white)
                box(X, Y, Z + 0.05, W * 0.26, h, 0.05, door ? wood : navy)
                if (!door) {
                  box(X, Y, Z + 0.08, W * 0.22, h - 0.1, 0.035, glass)
                  box(X, Y, Z + 0.11, 0.043, h, 0.04, white)
                  box(X, Y - h * 0.5, Z + 0.09, W * 0.32, 0.08, 0.2, white)
                }
              }
              if (k && !side) {
                box(0, y + 0.06, Z + 0.19, W - 0.15, 0.12, 0.55, white, 0.018)
                box(0, y + 0.3, Z + 0.42, W - 0.24, 0.39, 0.074, accent)
                box(0, y + 0.52, Z + 0.42, W - 0.2, 0.054, 0.1, white)
                flowers(-0.5, y + 0.56, Z + 0.42, 0.69)
              }
            }
          })
      })
    }
    house(-2.79, -2.72, 2.72, 2.42, 2, 0xffbf65, blue, false)
    house(0.27, -2.51, 2.63, 2.57, 3, white, blue, false)
    house(-2.68, 0.48, 2.86, 2.39, 2, 0xffdfae, 0xf35d31, true)
    house(0.46, 0.48, 2.34, 2.36, 1, 0xeb3c32, blue, true)
    for (let [x, z, s] of [
      [-4.22, 2.02, 0.94],
      [-1.03, 2.08, 0.66],
      [2.13, 1.85, 0.98],
      [2.14, -0.81, 0.72],
      [2.18, -3.92, 1.1],
      [-4.21, -0.86, 1.1],
      [-0.99, -0.86, 0.92],
      [-1.22, -4.17, 1],
    ])
      tree(x, z, s)
    for (let i = 0; i < 12; i++)
      ball(-4.52, 0.41, i * 0.52 - 4.1, 0.29, 0.28 + rand() * 0.15, 0.36, 0x73ab37)
    flowers(0.18, 0.325, 2.51, 1.23)
    flowers(2.51, 0.325, -2.12, 1.11)
    function car(x, z, b, c) {
      group(x, 0.08, z, b, () => {
        box(0, 0.36, 0, 1.75, 0.42, 0.86, c, 0.13)
        box(0.06, 0.67, 0, 1.12, 0.44, 0.78, c, 0.12)
        for (let s of [-1, 1]) {
          box(0.06, 0.687, s * 0.39, 0.96, 0.27, 0.028, navy, 0.013)
          box(0.07, 0.69, s * 0.41, 0.07, 0.29, 0.03, c)
          box(0.06 + s * 0.559, 0.68, 0, 0.036, 0.265, 0.66, glass, 0.018)
          for (let i of [-1, 1]) {
            cyl(i * 0.54, 0.19, s * 0.401, 0.191, 0.134, 0x182337, pi / 2)
            cyl(i * 0.54, 0.19, s * 0.47, 0.098, 0.015, gray, pi / 2)
            box(i * 0.865, 0.39, s * 0.246, 0.04, 0.115, 0.18, i === 1 ? white : red, 0.02)
          }
        }
      })
    }
    car(-1.72, 3.47, 0, yellow)
    car(3.49, -2.08, -pi / 2, white)
    for (let [x, z] of [
      [-3.52, 2.61],
      [2.6, 0.26],
      [2.6, -3.32],
    ]) {
      cyl(x, 1.08, z, 0.035, 1.8, navy)
      cyl(x, 0.36, z, 0.076, 0.35, navy)
      box(x, 1.96, z + 0.16, 0.12, 0.087, 0.44, navy, 0.038)
      box(x, 1.91, z + 0.26, 0.1, 0.04, 0.24, white)
    }
  } else {
    const kind = mount.dataset.kind
    function line(x, y, u, v, z, r, c) {
      let t = box((x + u) / 2, (y + v) / 2, z, Math.hypot(x - u, y - v) + r, r, r, c, r * 0.46)
      t.rotation.z = Math.atan2(v - y, u - x)
    }
    function ring(x, y, z, r, t, c) {
      put(new T.TorusGeometry(r, t, 14, 56), c, x, y, z)
    }
    function sheet(x, y, z, c = white) {
      box(x, y, z, 6.6, 8.4, 0.6, c, 0.28)
      for (let i = 0; i < 5; i++)
        box(
          x - (i % 2 ? 0.55 : 0),
          y + 1.05 - i * 0.87,
          z + 0.34,
          i % 2 ? 3.65 : 4.75,
          0.23,
          0.14,
          0xa2beef,
          0.06,
        )
      box(x - 1, y + 2.6, z + 0.36, 2.7, 0.58, 0.14, blue, 0.07)
    }
    function badge(x, y, z, c) {
      cyl(x, y, z, 2, 0.94, c, pi / 2)
      ring(x, y, z + 0.45, 1.75, 0.13, c === blue ? 0x75b2ff : 0xffe98e)
      line(x - 0.93, y, x - 0.26, y - 0.61, z + 0.58, 0.31, white)
      line(x - 0.26, y - 0.61, x + 0.94, y + 0.64, z + 0.58, 0.31, white)
    }
    if (kind === 'tools') {
      box(0, -0.52, 0, 9.2, 5.7, 5.6, blue, 0.55)
      box(0, 1.37, 0, 9.38, 2.12, 5.82, yellow, 0.4)
      box(0, 0.36, 0, 9.36, 0.2, 5.79, navy, 0.06)
      box(0, 3.52, 0, 4.3, 0.63, 1.07, navy, 0.28)
      for (let i of [-1, 1]) {
        box(i * 1.84, 2.94, 0, 0.62, 1.52, 1.07, navy, 0.23)
        box(i * 2.8, 0.27, 2.94, 1.09, 1.75, 0.37, gray, 0.18)
        box(i * 2.8, 0.56, 3.17, 0.72, 0.6, 0.16, navy, 0.05)
      }
      box(0, -1.4, 2.8, 2.75, 0.57, 0.15, white, 0.07)
    } else if (kind === 'mail') {
      box(0, -0.65, 0, 9.6, 6.6, 1.35, blue, 0.47)
      for (let s of [-1, 1]) {
        line(4.33 * s, 2.12, 0, -0.97, 0.7, 0.32, white)
        line(4.19 * s, -3.48, 1.25, -0.29, 0.68, 0.18, 0x76adff)
      }
      badge(3.7, 2.5, 1.1, yellow)
    } else if (kind === 'team') {
      for (let i of [-1, 1])
        group(i * 2.22, i * 0.42, -i * 0.64, i * 0.18, () => {
          ball(0, 1.6, 0, 1.73, 1.84, 1.73, i === 1 ? blue : yellow)
          box(0, -1.86, 0, 4.4, 2.95, 3.35, i === 1 ? blue : yellow, 1.25)
          box(0, -2, 1.67, 1.6, 0.3, 0.12, white, 0.06)
        })
    } else if (kind === 'blog') {
      for (let i = 0; i < 3; i++)
        group(0, i * 1.77 - 1.8, 0, i % 2 ? 0.22 : -0.13, () => {
          let c = [blue, yellow, 0xa50c12][i]
          box(0, 0, 0, 8, 1.5, 6, c, 0.25)
          box(0.12, 0, 0.07, 7.95, 1.04, 6, white, 0.13)
          box(-3.91, 0, 0, 0.54, 1.44, 6, c, 0.2)
          box(1.66, 0.3, 3.15, 0.8, 0.13, 1.1, red, 0.04)
        })
    } else if (kind === 'privacy') {
      box(0, -1, 0, 7, 5.65, 2.6, blue, 0.72)
      put(new T.TorusGeometry(2.22, 0.57, 16, 60, pi), gray, 0, 2.02, 0)
      for (let i of [-1, 1]) cyl(i * 2.22, 1.82, 0, 0.57, 0.66, gray)
      cyl(0, -0.52, 1.31, 0.71, 0.25, white, pi / 2)
      box(0, -1.4, 1.31, 0.55, 1.61, 0.28, white, 0.13)
    } else if (kind === 'copyright') {
      cyl(0, 0, 0, 4.75, 1.5, blue, pi / 2)
      ring(0, 0, 0.75, 4.13, 0.2, 0xf9b396)
      put(new T.TorusGeometry(2.33, 0.47, 18, 64, pi * 1.55), white, 0, 0, 0.92, 0, 0, pi * 0.225)
    } else if (kind === 'about') {
      for (let i = -1; i <= 1; i++) {
        let y = 1.9 + i * 0.94
        box(i * 2.65, y - 3, 0, 2.35, y * 2, 4.7, i === 1 ? blue : 0x85bdff, 0.29)
      }
      line(-4, 1.03, 3.6, 4.86, 0, 0.6, yellow)
      line(3.6, 4.86, 1.56, 5.31, 0, 0.6, yellow)
      line(3.6, 4.86, 3.04, 2.99, 0, 0.6, yellow)
    } else {
      box(-0.75, 0, -0.4, 7.48, 9.2, 1, blue, 0.45)
      sheet(-0.75, 0, 0.38)
      badge(2.3, -1.71, 1.31, kind === 'registration' ? yellow : blue)
    }
  }
  scene.updateMatrixWorld()
  const pos = [],
    norm = [],
    colors = []
  scene.traverse((o) => {
    if (!o.isMesh) return
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry
    g.applyMatrix4(o.matrixWorld)
    const c = new T.Color(o.userData.c)
    for (let i = 0; i < g.attributes.position.count; i++) {
      const j = i * 3,
        p = g.attributes.position.array,
        n = g.attributes.normal.array
      pos.push(p[j], p[j + 1], p[j + 2])
      norm.push(n[j], n[j + 1], n[j + 2])
      colors.push(c.r, c.g, c.b)
    }
  })
  const geom = new T.BufferGeometry()
  for (const [key, data] of [
    ['position', pos],
    ['normal', norm],
    ['color', colors],
  ])
    geom.setAttribute(key, new T.Float32BufferAttribute(data, 3))
  const obj = new T.Mesh(geom, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.67 }))
  root.add(obj)
  obj.castShadow = obj.receiveShadow = true
  const sun = new T.DirectionalLight(0xfff7e9, 2.16)
  sun.position.set(-6, 12, 7)
  sun.castShadow = true
  Object.assign(sun.shadow.camera, { top: 9, bottom: -9, left: -9, right: 9, near: 1, far: 32 })
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.normalBias = 0.028
  sun.shadow.bias = -0.0003
  root.add(sun, new T.HemisphereLight(0xffffff, 0xc5ddff, 1.84))
  const rim = new T.DirectionalLight(0xc3e5ff, 1.24)
  rim.position.set(4, 4, -7)
  root.add(rim)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  const canvas = renderer.domElement
  canvas.setAttribute('aria-hidden', 'true')
  mount.append(canvas)
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches
  let visible = true,
    frame = 0,
    rot = 0,
    tilt = 0,
    angle = 0
  function size() {
    let w = mount.clientWidth
    renderer.setPixelRatio(Math.min(1.85, devicePixelRatio))
    renderer.setSize(w, w, false)
    queue()
  }
  function queue() {
    if (visible && !frame) frame = requestAnimationFrame(draw)
  }
  function draw(time) {
    frame = 0
    const offset = mount.getBoundingClientRect().top
    const target = hero ? Number(mount.dataset.angle || 0) : 0
    angle += (target - angle) * (reduced ? 1 : 0.22)
    const drift = reduced ? 0 : Math.max(-0.6, Math.min(0.6, offset / innerHeight - 0.18))
    if (hero) {
      let a = 0.576 + angle,
        b = 0.49 + tilt * 0.15
      cam.position.set(
        Math.sin(a) * Math.cos(b) * 20,
        1.62 + Math.sin(b) * 20,
        Math.cos(a) * Math.cos(b) * 20,
      )
      cam.lookAt(0, 1.62, 0)
    } else {
      cam.position.set(0, 0, 20)
      cam.lookAt(0, 0, 0)
      const now = reduced ? 0 : time * 0.001
      obj.rotation.set(
        0.19 + tilt * 0.24 + drift * 0.43 + (mount.dataset.kind === 'blog' ? 0.31 : 0),
        -0.34 + rot * 0.51 + drift * 0.9 + Math.sin(now * 0.74) * 0.1,
        -0.1,
      )
      obj.position.y = Math.sin(now * 1.3) * 0.23
    }
    renderer.render(root, cam)
    if (!hero || Math.abs(Math.sin(angle / 2)) > 0.002 || Math.abs(tilt) > 0.025)
      mount.classList.add('rendered')
    else mount.classList.remove('rendered')
    if ((!hero && !reduced) || Math.abs(target - angle) > 0.0004) queue()
  }
  mount.addEventListener('rotate3d', (e) => {
    tilt = e.detail || 0
    queue()
  })
  if (!hero)
    mount.addEventListener('pointermove', (e) => {
      if (reduced) return
      let b = mount.getBoundingClientRect()
      rot = (e.clientX - b.left) / b.width - 0.5
      tilt = (e.clientY - b.top) / b.height - 0.5
      queue()
    })
  canvas.addEventListener('webglcontextlost', () => {
    visible = false
    mount.classList.remove('rendered')
    canvas.remove()
  })
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    queue()
  }).observe(mount)
  new ResizeObserver(size).observe(mount)
  size()
}
if (mount)
  try {
    start()
  } catch (e) {
    console.warn('Using static illustration', e)
  }
