// The 3D scene behind the home-page EV (EVCar.jsx): a see-through blue car shell with the six component slots
// drawn inside it, built from plain three.js shapes (no model files). Drag to turn the car, click a part (or its
// number) to fly the camera to it. Decorative: shapes are illustrative, not engineering drawings.
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

// where each part sits (anchor) and where the camera goes to look at it (cam, relative to the anchor)
export const VIEW = {
  ecu:  { anchor: [1.55, 0.86, 0],     cam: [0.7, 0.85, 1.25] },
  iso:  { anchor: [0.9, 0.56, 0.28],   cam: [0.45, 0.75, 1.0] },
  bms:  { anchor: [-0.3, 0.5, 0],      cam: [0.55, 0.9, 1.2] },
  temp: { anchor: [0.75, 0.5, -0.3],   cam: [0.5, 0.7, 1.05] },
  cur:  { anchor: [-0.9, 0.48, 0.55],  cam: [0.5, 0.6, 1.0] },
  gate: { anchor: [-1.5, 0.95, 0],     cam: [-0.4, 0.9, 1.35] },
}
const HOME = { pos: new THREE.Vector3(3.3, 1.7, 3.8), target: new THREE.Vector3(0, 0.62, 0) }
const PALETTE = {
  light: { body: 0x2d7ff9, bodyOp: 0.1, edge: 0x1f6feb, edgeOp: 0.55, ground: 0x1b3a6b, groundOp: 0.14 },
  dark: { body: 0x58aaff, bodyOp: 0.1, edge: 0x7cc7ff, edgeOp: 0.6, ground: 0x4aa3ff, groundOp: 0.2 },
}

const std = (color, { glow = 0, opacity = 1, metal = 0.3, rough = 0.45 } = {}) => {
  const m = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: glow, metalness: metal, roughness: rough,
    transparent: opacity < 1, opacity })
  m.userData.glow = glow
  return m
}
const edges = (mesh, color, op = 0.9) => {
  const l = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 20), new THREE.LineBasicMaterial({ color, transparent: true, opacity: op }))
  mesh.add(l)
  return mesh
}
const box = (w, h, d, color, opts, at) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), std(color, opts))
  if (at) m.position.set(...at)
  return m
}
const placed = (geo, mat, at) => { const m = new THREE.Mesh(geo, mat); m.position.set(...at); return m }
const line = (pts, color, op = 0.8) => new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts.map((p) => new THREE.Vector3(...p))),
  new THREE.LineBasicMaterial({ color, transparent: true, opacity: op }))

export function createCarScene(host, { theme = 'light', reduced = false, onPick, onProject }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  host.appendChild(renderer.domElement)
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(34, 1, 0.05, 60)
  camera.position.copy(HOME.pos)
  const controls = new OrbitControls(camera, renderer.domElement)
  Object.assign(controls, { enableDamping: true, dampingFactor: 0.08, enablePan: false, enableZoom: false,
    minPolarAngle: 0.25, maxPolarAngle: Math.PI * 0.51, autoRotate: !reduced, autoRotateSpeed: 0.7 })
  controls.target.copy(HOME.target)

  scene.add(new THREE.AmbientLight(0xffffff, 1.5))
  const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(3, 5, 4); scene.add(sun)
  const fill = new THREE.PointLight(0x7cc7ff, 6, 8); fill.position.set(-2, 1.5, -2); scene.add(fill)

  // ---- the see-through shell: a side profile pushed out sideways, drawn as a faint tint and bright edges
  const prof = new THREE.Shape()
  prof.moveTo(-2.2, 0.3); prof.lineTo(-2.3, 0.62)
  prof.quadraticCurveTo(-2.32, 0.88, -2.0, 0.93); prof.lineTo(-1.75, 0.98)
  prof.bezierCurveTo(-1.3, 1.2, -0.9, 1.5, -0.2, 1.5); prof.lineTo(0.35, 1.5)
  prof.bezierCurveTo(0.9, 1.5, 1.2, 1.15, 1.55, 0.98); prof.lineTo(2.0, 0.82)
  prof.quadraticCurveTo(2.35, 0.74, 2.35, 0.5); prof.lineTo(2.3, 0.3); prof.lineTo(-2.2, 0.3)
  const bodyGeo = new THREE.ExtrudeGeometry(prof, { depth: 1.5, bevelEnabled: true, bevelSize: 0.18, bevelThickness: 0.18, bevelSegments: 6, curveSegments: 28 })
  bodyGeo.translate(0, 0, -0.75)
  const bodyMat = new THREE.MeshPhysicalMaterial({ color: PALETTE[theme].body, transparent: true, opacity: 0.1, side: THREE.DoubleSide,
    depthWrite: false, roughness: 0.15, metalness: 0.1, clearcoat: 1 })
  const shell = new THREE.Mesh(bodyGeo, bodyMat); shell.renderOrder = 2
  const edgeMat = new THREE.LineBasicMaterial({ color: PALETTE[theme].edge, transparent: true, opacity: 0.55, depthWrite: false })
  const shellEdges = new THREE.LineSegments(new THREE.EdgesGeometry(bodyGeo, 14), edgeMat); shellEdges.renderOrder = 3
  scene.add(shell, shellEdges)
  // window lines, so the roof reads as glass
  const glassMat = new THREE.LineBasicMaterial({ color: PALETTE[theme].edge, transparent: true, opacity: 0.4, depthWrite: false })
  for (const z of [-0.93, 0.93]) {
    scene.add(line([[-1.6, 1.0, z], [-1.05, 1.36, z], [-0.1, 1.46, z], [0.4, 1.46, z], [0.95, 1.18, z], [1.3, 1.0, z], [-1.6, 1.0, z]], PALETTE[theme].edge, 0.5))
    scene.add(line([[0.05, 1.46, z], [0.05, 1.0, z]], PALETTE[theme].edge, 0.4))
  }

  // ground: a soft round shadow and thin rings
  const gc = document.createElement('canvas'); gc.width = gc.height = 128
  const g2 = gc.getContext('2d'); const gr = g2.createRadialGradient(64, 64, 4, 64, 64, 64)
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g2.fillStyle = gr; g2.fillRect(0, 0, 128, 128)
  const groundMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, depthWrite: false, color: PALETTE[theme].ground, opacity: PALETTE[theme].groundOp * 2 })
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), groundMat); ground.rotation.x = -Math.PI / 2; ground.position.y = 0.001; scene.add(ground)
  const ringMats = [2.9, 3.6].map((r) => {
    const m = new THREE.MeshBasicMaterial({ color: PALETTE[theme].edge, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false })
    const mesh = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.012, 96), m); mesh.rotation.x = -Math.PI / 2; mesh.position.y = 0.002; scene.add(mesh)
    return m
  })

  // ---- wheels, drive unit, lights and cabin details (not clickable)
  const wheels = []
  for (const x of [-1.5, 1.5]) for (const z of [-0.85, 0.85]) {
    const w = new THREE.Group(); w.position.set(x, 0.36, z)
    w.add(edges(new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.1, 14, 36), std(0x16161b, { opacity: 0.8, metal: 0.1, rough: 0.8 })), 0x8d99ad, 0.35))
    const rim = new THREE.Group()
    rim.add(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 28).rotateX(Math.PI / 2), std(0xc9d3e0, { glow: 0.15, metal: 0.7, rough: 0.3 })))
    for (let k = 0; k < 5; k++) {
      const sp = box(0.035, 0.34, 0.06, 0x7d8896, {}); sp.rotation.z = (k * Math.PI * 2) / 5; rim.add(sp)
    }
    w.add(rim); w.userData.rim = rim; wheels.push(w); scene.add(w)
  }
  const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.78, 28).rotateX(Math.PI / 2), std(0x9aa7b8, { opacity: 0.55, metal: 0.8, rough: 0.35 }))
  motor.position.set(-1.5, 0.36, 0); edges(motor, 0xc9d3e0, 0.7); scene.add(motor)
  for (const dz of [-0.26, -0.13, 0, 0.13, 0.26]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.225, 0.012, 8, 28), std(0xd18a3a, { glow: 0.3 })); ring.position.set(-1.5, 0.36, dz); scene.add(ring)
  }
  scene.add(placed(new THREE.CylinderGeometry(0.03, 0.03, 1.7, 10).rotateX(Math.PI / 2), std(0x7d8896), [-1.5, 0.36, 0]))
  const inverter = box(0.58, 0.26, 0.78, 0xe08a1e, { opacity: 0.22, glow: 0.2 }, [-1.5, 0.74, 0]); edges(inverter, 0xffb04a, 0.9); scene.add(inverter)
  for (let k = -2; k <= 2; k++) scene.add(box(0.05, 0.14, 0.05, 0xffc36b, { glow: 0.5 }, [-1.5 + 0.08 * (k % 2), 0.74, k * 0.14]))
  for (const z of [-0.45, 0.45]) scene.add(box(0.05, 0.05, 0.3, 0xdff4ff, { glow: 1.6 }, [2.42, 0.62, z]))   // headlights
  scene.add(box(0.04, 0.045, 1.2, 0xff3b30, { glow: 1.8 }, [-2.47, 0.74, 0]))                                // tail light
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.014, 8, 28), std(0x8d99ad, { glow: 0.1 }))     // steering wheel
  wheel.position.set(0.82, 0.97, -0.38); wheel.rotation.set(-1.05, 0, 0); scene.add(wheel)
  scene.add(box(0.025, 0.2, 0.42, 0x66b8ff, { glow: 0.9, opacity: 0.8 }, [1.0, 0.98, 0]))                    // dash screen

  // the high-voltage cable battery -> inverter, with current drops flowing along it
  const cable = new THREE.CatmullRomCurve3([[1.1, 0.4, 0.52], [0.2, 0.45, 0.55], [-0.9, 0.46, 0.55], [-1.3, 0.5, 0.5], [-1.4, 0.62, 0.3], [-1.45, 0.74, 0.2]].map((p) => new THREE.Vector3(...p)))
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(cable, 64, 0.028, 10), std(0xff8a3d, { glow: 0.35, metal: 0.4 })))
  const drops = Array.from({ length: 12 }, () => new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 10), new THREE.MeshBasicMaterial({ color: 0xfff1c2 })))
  drops.forEach((d) => scene.add(d))
  const battery = new THREE.Group()
  for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) {
    const cell = box(0.29, 0.14, 0.3, 0x1db37a, { glow: 0.28, opacity: 0.55, metal: 0.2 }, [-1.05 + i * 0.3, 0.3, -0.48 + j * 0.32])
    edges(cell, 0x7dffc8, 0.55); battery.add(cell)
  }
  scene.add(battery)

  // ---- the six parts (each one a group, so it can be lit up and clicked)
  const parts = {}
  const part = (id) => { const g = new THREE.Group(); g.userData.id = id; parts[id] = g; scene.add(g); return g }
  const chip = (g, w, h, d, at, color = 0x16161c, glow = 0.1) => { const c = box(w, h, d, color, { glow, metal: 0.5 }, at); edges(c, 0xdfe8f5, 0.5); g.add(c); return c }
  const traces = (g, cx, cy, cz, w, d, color) => {
    for (let k = -3; k <= 3; k++) g.add(line([[cx - w / 2, cy, cz + k * d / 8], [cx - w / 6, cy, cz + k * d / 8], [cx + w / 6, cy, cz + k * d / 16], [cx + w / 2, cy, cz + k * d / 8]], color, 0.7))
  }

  { // 1 ECU MCU: the main computer board
    const g = part('ecu'); const [x, y, z] = VIEW.ecu.anchor
    g.add(edges(box(0.56, 0.03, 0.46, 0x0f6b4a, { glow: 0.35, metal: 0.1 }, [x, y - 0.04, z]), 0x7dffc8, 0.7))
    traces(g, x, y - 0.022, z, 0.52, 0.42, 0xe9c46a)
    chip(g, 0.2, 0.05, 0.2, [x, y, z], 0x1a1a24, 0.9)
    for (const [dx, dz] of [[-0.18, -0.14], [-0.18, 0.12], [0.16, -0.15], [0.16, 0.14], [0, 0.18], [0, -0.18]]) chip(g, 0.07, 0.03, 0.05, [x + dx, y - 0.005, z + dz])
    g.add(box(0.12, 0.07, 0.3, 0xb7c0cc, { metal: 0.8 }, [x + 0.3, y + 0.01, z]))
  }
  { // 2 Digital isolator: a chip with a gap, high-voltage side on one half and low-voltage on the other
    const g = part('iso'); const [x, y, z] = VIEW.iso.anchor
    g.add(edges(box(0.42, 0.02, 0.32, 0x14506b, { glow: 0.3 }, [x, y - 0.04, z]), 0x7cc7ff, 0.7))
    chip(g, 0.13, 0.055, 0.17, [x - 0.085, y, z], 0x7a1f1f, 0.8)
    chip(g, 0.13, 0.055, 0.17, [x + 0.085, y, z], 0x1f4f9a, 0.8)
    g.add(box(0.025, 0.065, 0.19, 0xffffff, { glow: 1.6 }, [x, y, z]))
    for (let k = -3; k <= 3; k++) for (const s of [-1, 1]) g.add(box(0.05, 0.01, 0.014, 0xcfd6df, { metal: 0.9 }, [x + s * 0.17, y - 0.02, z + k * 0.024]))
  }
  { // 3 BMS AFE: the board that reads every battery cell
    const g = part('bms'); const [x, y, z] = VIEW.bms.anchor
    g.add(edges(box(0.62, 0.025, 0.42, 0x0d6a45, { glow: 0.35, metal: 0.1 }, [x, y - 0.04, z]), 0x7dffc8, 0.7))
    traces(g, x, y - 0.026, z, 0.58, 0.38, 0xe9c46a)
    chip(g, 0.17, 0.045, 0.17, [x, y, z], 0x15201a, 0.9)
    for (let k = -3; k <= 3; k++) { chip(g, 0.05, 0.025, 0.05, [x + k * 0.08, y - 0.01, z - 0.17]); chip(g, 0.05, 0.025, 0.05, [x + k * 0.08, y - 0.01, z + 0.17]) }
    for (let k = -2; k <= 1; k++) g.add(line([[x + k * 0.15 + 0.08, y - 0.04, z], [x + k * 0.15 + 0.08, 0.37, z]], 0x7dffc8, 0.8))
  }
  { // 4 Temperature sensor: a probe sitting on the battery
    const g = part('temp'); const [x, y, z] = VIEW.temp.anchor
    g.add(box(0.12, 0.02, 0.12, 0x8d99ad, { metal: 0.7 }, [x, 0.4, z]))
    g.add(placed(new THREE.CylinderGeometry(0.018, 0.018, 0.12, 12), std(0xcfd6df, { metal: 0.8 }), [x, 0.47, z]))
    g.add(placed(new THREE.SphereGeometry(0.055, 18, 18), std(0xff6a3d, { glow: 1.1 }), [x, 0.55, z]))
    g.add(line([[x, 0.4, z], [x - 0.2, 0.41, z + 0.05], [x - 0.5, 0.44, z + 0.2], [-0.35, 0.44, -0.1]], 0xff9d6b, 0.9))
  }
  { // 5 Current sensor: a ring around the high-voltage cable
    const g = part('cur'); const [x, y, z] = VIEW.cur.anchor
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.032, 14, 32), std(0x8da2c4, { glow: 0.5, metal: 0.8, rough: 0.3 }))
    ring.position.set(x, 0.46, z); ring.rotation.y = Math.PI / 2; g.add(edges(ring, 0xdfe8f5, 0.5))
    g.add(box(0.1, 0.05, 0.08, 0x16161c, { glow: 0.5 }, [x, 0.585, z]))
    for (const dz of [-0.025, 0, 0.025]) g.add(box(0.012, 0.1, 0.012, 0xcfd6df, { metal: 0.9 }, [x, 0.65, z + dz]))
  }
  { // 6 Gate driver: the board on top of the inverter that switches its power transistors
    const g = part('gate'); const [x, y, z] = VIEW.gate.anchor
    g.add(edges(box(0.54, 0.025, 0.62, 0x5b3a8c, { glow: 0.35, metal: 0.1 }, [x, y - 0.03, z]), 0xc9a6ff, 0.7))
    traces(g, x, y - 0.015, z, 0.5, 0.58, 0xe9c46a)
    for (const dx of [-0.15, 0, 0.15]) for (const dz of [-0.16, 0.16]) {
      chip(g, 0.1, 0.04, 0.1, [x + dx, y, z + dz], 0x1d1530, 0.9)
      g.add(line([[x + dx, y - 0.04, z + dz], [x + dx, 0.88, z + dz]], 0xffb04a, 0.9))
    }
  }

  // a glowing halo marks the chosen part
  const halo = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 24), new THREE.MeshBasicMaterial({ color: 0x4cd07a, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false }))
  halo.visible = false; scene.add(halo)

  // ---- state, camera moves and the frame loop
  let selected = null
  let tween = null
  const anchors = Object.fromEntries(Object.entries(VIEW).map(([id, v]) => [id, new THREE.Vector3(...v.anchor)]))
  const setGlow = (id, k) => parts[id].traverse((o) => { if (o.material && 'emissiveIntensity' in o.material) o.material.emissiveIntensity = (o.material.userData.glow || 0) * k })
  const fly = (pos, target) => {
    if (reduced) { camera.position.copy(pos); controls.target.copy(target); return }
    tween = { t: 0, dur: 1.15, p0: camera.position.clone(), t0: controls.target.clone(), p1: pos, t1: target }
  }
  function focus(id) {
    selected = id
    for (const k of Object.keys(parts)) setGlow(k, id == null ? 1 : k === id ? 2.4 : 0.35)
    halo.visible = id != null
    if (id) {
      const a = anchors[id]; fly(a.clone().add(new THREE.Vector3(...VIEW[id].cam).multiplyScalar(1.25)), a.clone()); controls.autoRotate = false
    } else { fly(HOME.pos.clone(), HOME.target.clone()); controls.autoRotate = !reduced }
  }
  let resumeTimer = 0
  controls.addEventListener('start', () => { tween = null; controls.autoRotate = false; clearTimeout(resumeTimer) })
  controls.addEventListener('end', () => { clearTimeout(resumeTimer); if (!selected && !reduced) resumeTimer = setTimeout(() => { controls.autoRotate = true }, 3500) })

  const ray = new THREE.Raycaster(); const ptr = new THREE.Vector2(); let down = null
  const el = renderer.domElement
  el.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY] })
  el.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return
    const r = el.getBoundingClientRect()
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
    ray.setFromCamera(ptr, camera)
    const hit = ray.intersectObjects(Object.values(parts), true)[0]
    if (hit) { let o = hit.object; while (o && !o.userData.id) o = o.parent; if (o) onPick?.(o.userData.id) }
  })

  const size = () => {
    const w = host.clientWidth || 600, h = host.clientHeight || 400
    renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(size); ro.observe(host); size()
  let visible = true
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting }); io.observe(host)

  const clock = new THREE.Clock(); const v3 = new THREE.Vector3(); let raf = 0, time = 0
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  function frame() {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(clock.getDelta(), 0.05)
    if (!visible || document.hidden) return
    time += dt
    if (tween) {
      tween.t += dt / tween.dur; const k = ease(Math.min(tween.t, 1))
      camera.position.lerpVectors(tween.p0, tween.p1, k); controls.target.lerpVectors(tween.t0, tween.t1, k)
      if (tween.t >= 1) tween = null
    }
    controls.update()
    if (!reduced) {
      wheels.forEach((w) => { w.userData.rim.rotation.z -= dt * 2.2 })
      drops.forEach((d, i) => { d.position.copy(cable.getPointAt((i / drops.length + time * 0.16) % 1)) })
    }
    // zoomed in: the shell fades further so the part stands out
    const zoom = selected ? 1 : 0
    bodyMat.opacity += ((zoom ? 0.035 : PALETTE[themeName].bodyOp) - bodyMat.opacity) * 0.1
    edgeMat.opacity += ((zoom ? 0.18 : PALETTE[themeName].edgeOp) - edgeMat.opacity) * 0.1
    if (selected) { halo.position.copy(anchors[selected]); halo.scale.setScalar(0.2 + (reduced ? 0 : 0.03 * Math.sin(time * 4))) }
    renderer.render(scene, camera)
    const w = host.clientWidth, h = host.clientHeight
    for (const id of Object.keys(anchors)) {
      v3.copy(anchors[id]).project(camera)
      onProject?.(id, (v3.x * 0.5 + 0.5) * w, (-v3.y * 0.5 + 0.5) * h, v3.z < 1)
    }
  }
  let themeName = theme
  function setTheme(name) {
    themeName = name; const p = PALETTE[name]
    bodyMat.color.setHex(p.body); edgeMat.color.setHex(p.edge); glassMat.color.setHex(p.edge)
    groundMat.color.setHex(p.ground); groundMat.opacity = p.groundOp * 2; ringMats.forEach((m) => m.color.setHex(p.edge))
  }
  frame()

  return {
    focus, setTheme,
    dispose() {
      cancelAnimationFrame(raf); clearTimeout(resumeTimer); ro.disconnect(); io.disconnect(); controls.dispose()
      scene.traverse((o) => { o.geometry?.dispose(); const m = o.material; if (m) (Array.isArray(m) ? m : [m]).forEach((x) => { x.map?.dispose(); x.dispose() }) })
      renderer.dispose(); renderer.domElement.remove()
    },
  }
}
