import React, { useRef, useEffect } from 'react'
import * as THREE from 'three'

// ─── Sport configuration registry ───────────────────────────────────────────
const SPORT_CONFIGS = {
  Football: {
    primaryColor: 0x00f2fe,   // cyan
    secondaryColor: 0x4facfe, // blue
    accentColor: 0x00ff87,    // mint
    nodePalette: [0x00f2fe, 0x4facfe, 0x00ff87, 0xff758c],
    buildField: buildFootballField,
    cameraY: 30,
    cameraZ: 45,
    orbitSpeed: 0.03,
  },
  Basketball: {
    primaryColor: 0xff6b35,   // orange
    secondaryColor: 0xff9f1c, // amber
    accentColor: 0xffbe0b,    // yellow
    nodePalette: [0xff6b35, 0xff9f1c, 0xffbe0b, 0xffd166],
    buildField: buildBasketballCourt,
    cameraY: 25,
    cameraZ: 35,
    orbitSpeed: 0.04,
  },
  Cricket: {
    primaryColor: 0x00ff87,   // mint
    secondaryColor: 0x06d6a0, // teal
    accentColor: 0x4facfe,    // blue
    nodePalette: [0x00ff87, 0x06d6a0, 0x4facfe, 0xffd166],
    buildField: buildCricketPitch,
    cameraY: 35,
    cameraZ: 55,
    orbitSpeed: 0.02,
  },
  Kabaddi: {
    primaryColor: 0xff758c,   // pink
    secondaryColor: 0xf72585, // magenta
    accentColor: 0x7209b7,    // purple
    nodePalette: [0xff758c, 0xf72585, 0x7209b7, 0x4cc9f0],
    buildField: buildKabaddiCourt,
    cameraY: 20,
    cameraZ: 35,
    orbitSpeed: 0.05,
  },
  Hockey: {
    primaryColor: 0x4cc9f0,   // sky
    secondaryColor: 0x4361ee, // indigo
    accentColor: 0x3a0ca3,    // deep purple
    nodePalette: [0x4cc9f0, 0x4361ee, 0x00f2fe, 0x00ff87],
    buildField: buildHockeyField,
    cameraY: 28,
    cameraZ: 42,
    orbitSpeed: 0.035,
  },
  Volleyball: {
    primaryColor: 0xffd166,   // yellow
    secondaryColor: 0xef9d00, // gold
    accentColor: 0xff6b35,    // orange
    nodePalette: [0xffd166, 0xef9d00, 0xff6b35, 0x00f2fe],
    buildField: buildVolleyballCourt,
    cameraY: 20,
    cameraZ: 30,
    orbitSpeed: 0.04,
  },
  Rugby: {
    primaryColor: 0x06d6a0,   // emerald
    secondaryColor: 0x1b9aaa, // teal
    accentColor: 0xff758c,    // red-pink
    nodePalette: [0x06d6a0, 0x1b9aaa, 0xff758c, 0xffd166],
    buildField: buildRugbyField,
    cameraY: 32,
    cameraZ: 50,
    orbitSpeed: 0.025,
  },
  Baseball: {
    primaryColor: 0xffd166,   // gold
    secondaryColor: 0xff9f1c, // amber
    accentColor: 0xff6b35,    // orange
    nodePalette: [0xffd166, 0xff9f1c, 0x00ff87, 0x4facfe],
    buildField: buildBaseballDiamond,
    cameraY: 30,
    cameraZ: 40,
    orbitSpeed: 0.03,
  },
}

// ─── Field Builders ──────────────────────────────────────────────────────────

function makeLine(points, color, opacity = 0.5) {
  const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity })
  const geo = new THREE.BufferGeometry().setFromPoints(points)
  return new THREE.Line(geo, mat)
}

function makeCircle(radius, color, opacity = 0.4, segments = 64) {
  const pts = []
  for (let i = 0; i <= segments; i++) {
    const θ = (i / segments) * Math.PI * 2
    pts.push(new THREE.Vector3(Math.cos(θ) * radius, 0, Math.sin(θ) * radius))
  }
  return makeLine(pts, color, opacity)
}

function makeRect(x1, z1, x2, z2, color, opacity = 0.5, closed = true) {
  const pts = [
    new THREE.Vector3(x1, 0, z1),
    new THREE.Vector3(x2, 0, z1),
    new THREE.Vector3(x2, 0, z2),
    new THREE.Vector3(x1, 0, z2),
  ]
  if (closed) pts.push(new THREE.Vector3(x1, 0, z1))
  return makeLine(pts, color, opacity)
}

function buildFootballField(scene, cfg) {
  const W = 46, L = 30
  const P = cfg.primaryColor, S = cfg.secondaryColor, A = cfg.accentColor

  // Boundary
  scene.add(makeRect(-W/2, -L/2, W/2, L/2, P, 0.55))
  // Center line
  scene.add(makeLine([new THREE.Vector3(0,0,-L/2), new THREE.Vector3(0,0,L/2)], S, 0.4))
  // Center circle
  scene.add(makeCircle(6, S, 0.4))

  // Penalty boxes
  const bL = 8, bW = 14
  scene.add(makeRect(-W/2, -bW/2, -W/2+bL, bW/2, S, 0.4))
  scene.add(makeRect(W/2-bL, -bW/2, W/2, bW/2, S, 0.4))

  // 3D Goals
  const goalMat = new THREE.LineBasicMaterial({ color: A, transparent: true, opacity: 0.65 })
  const makeGoal = (xPos, dir) => {
    const gW = 2, gH = 3.5, gL = 6
    const pts = [
      new THREE.Vector3(xPos, 0, -gL/2), new THREE.Vector3(xPos+dir*gW, 0, -gL/2),
      new THREE.Vector3(xPos+dir*gW, 0, gL/2), new THREE.Vector3(xPos, 0, gL/2),
      new THREE.Vector3(xPos, gH, gL/2), new THREE.Vector3(xPos, gH, -gL/2),
      new THREE.Vector3(xPos, 0, -gL/2), new THREE.Vector3(xPos, gH, -gL/2),
      new THREE.Vector3(xPos+dir*gW, gH, -gL/2), new THREE.Vector3(xPos+dir*gW, 0, -gL/2),
      new THREE.Vector3(xPos+dir*gW, gH, -gL/2), new THREE.Vector3(xPos+dir*gW, gH, gL/2),
      new THREE.Vector3(xPos+dir*gW, 0, gL/2), new THREE.Vector3(xPos+dir*gW, gH, gL/2),
      new THREE.Vector3(xPos, gH, gL/2),
    ]
    const geo = new THREE.BufferGeometry().setFromPoints(pts)
    return new THREE.Line(geo, goalMat)
  }
  scene.add(makeGoal(-W/2, -1))
  scene.add(makeGoal(W/2, 1))
}

function buildBasketballCourt(scene, cfg) {
  const W = 28, L = 15
  const P = cfg.primaryColor, S = cfg.secondaryColor, A = cfg.accentColor

  scene.add(makeRect(-W/2, -L/2, W/2, L/2, P, 0.55))
  // Center line
  scene.add(makeLine([new THREE.Vector3(0,0,-L/2), new THREE.Vector3(0,0,L/2)], S, 0.4))
  // Center circle
  scene.add(makeCircle(3.6, S, 0.4))
  // Three-point arcs
  const make3ptArc = (xSide) => {
    const pts = []
    for (let i = 0; i <= 48; i++) {
      const θ = (-Math.PI/2) + (i/48)*Math.PI
      pts.push(new THREE.Vector3(xSide + Math.cos(θ)*6.75, 0, Math.sin(θ)*6.75))
    }
    pts.unshift(new THREE.Vector3(xSide, 0, -L/2))
    pts.push(new THREE.Vector3(xSide, 0, L/2))
    return makeLine(pts, A, 0.4)
  }
  scene.add(make3ptArc(-W/2+1.25))
  scene.add(make3ptArc(W/2-1.25))
  // Paint boxes
  scene.add(makeRect(-W/2, -2.45, -W/2+5.8, 2.45, S, 0.35))
  scene.add(makeRect(W/2-5.8, -2.45, W/2, 2.45, S, 0.35))
  // Hoops (circles above ground)
  const hoopMat = new THREE.LineBasicMaterial({ color: A, transparent: true, opacity: 0.7 })
  const makeHoop = (xPos) => {
    const pts = []
    for (let i = 0; i <= 32; i++) {
      const θ = (i/32)*Math.PI*2
      pts.push(new THREE.Vector3(xPos + Math.cos(θ)*0.45, 3.05, Math.sin(θ)*0.45))
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts)
    return new THREE.Line(geo, hoopMat)
  }
  scene.add(makeHoop(-W/2+1.25))
  scene.add(makeHoop(W/2-1.25))
}

function buildCricketPitch(scene, cfg) {
  const radius = 22
  const P = cfg.primaryColor, S = cfg.secondaryColor, A = cfg.accentColor

  // Oval boundary
  const ovalPts = []
  for (let i = 0; i <= 128; i++) {
    const θ = (i/128)*Math.PI*2
    ovalPts.push(new THREE.Vector3(Math.cos(θ)*radius, 0, Math.sin(θ)*radius*0.65))
  }
  scene.add(makeLine(ovalPts, P, 0.5))

  // 30-yard inner circle
  const innerPts = []
  for (let i = 0; i <= 64; i++) {
    const θ = (i/64)*Math.PI*2
    innerPts.push(new THREE.Vector3(Math.cos(θ)*radius*0.45, 0, Math.sin(θ)*radius*0.45*0.65))
  }
  scene.add(makeLine(innerPts, S, 0.35))

  // Pitch strip
  scene.add(makeRect(-1, -10, 1, 10, A, 0.55))
  // Crease lines
  scene.add(makeLine([new THREE.Vector3(-2, 0, -8.5), new THREE.Vector3(2, 0, -8.5)], P, 0.7))
  scene.add(makeLine([new THREE.Vector3(-2, 0, 8.5), new THREE.Vector3(2, 0, 8.5)], P, 0.7))
  // Stumps (both ends)
  const makeStumps = (z) => {
    for (let i = -1; i <= 1; i++) {
      scene.add(makeLine([new THREE.Vector3(i*0.23, 0, z), new THREE.Vector3(i*0.23, 0.72, z)], A, 0.9))
    }
  }
  makeStumps(-9.1)
  makeStumps(9.1)
}

function buildKabaddiCourt(scene, cfg) {
  const W = 13, L = 10
  const P = cfg.primaryColor, S = cfg.secondaryColor, A = cfg.accentColor

  // Boundary
  scene.add(makeRect(-W/2, -L/2, W/2, L/2, P, 0.55))
  // Mid-line (baulk line)
  scene.add(makeLine([new THREE.Vector3(-W/2,0,0), new THREE.Vector3(W/2,0,0)], A, 0.65))
  // Bonus lines
  scene.add(makeLine([new THREE.Vector3(-W/2,0,-L/2+3), new THREE.Vector3(W/2,0,-L/2+3)], S, 0.4))
  scene.add(makeLine([new THREE.Vector3(-W/2,0,L/2-3), new THREE.Vector3(W/2,0,L/2-3)], S, 0.4))
  // End lines glow
  const endMat = new THREE.LineBasicMaterial({ color: A, transparent: true, opacity: 0.5 })
  const endGeo1 = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-W/2,0,-L/2), new THREE.Vector3(W/2,0,-L/2)])
  const endGeo2 = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-W/2,0,L/2), new THREE.Vector3(W/2,0,L/2)])
  scene.add(new THREE.Line(endGeo1, endMat))
  scene.add(new THREE.Line(endGeo2, endMat))
  // Center dot
  scene.add(makeCircle(0.5, P, 0.8, 32))
}

function buildHockeyField(scene, cfg) {
  const W = 55, L = 27
  const P = cfg.primaryColor, S = cfg.secondaryColor, A = cfg.accentColor

  scene.add(makeRect(-W/2, -L/2, W/2, L/2, P, 0.5))
  // Center line
  scene.add(makeLine([new THREE.Vector3(0,0,-L/2), new THREE.Vector3(0,0,L/2)], S, 0.35))
  // Shooting circles (D-zones)
  const makeDZone = (xPos) => {
    const pts = []
    for (let i = 0; i <= 64; i++) {
      const θ = (-Math.PI/2) + (i/64)*Math.PI
      pts.push(new THREE.Vector3(xPos + Math.cos(θ)*14.63, 0, Math.sin(θ)*14.63))
    }
    pts.unshift(new THREE.Vector3(xPos, 0, -14.63))
    pts.push(new THREE.Vector3(xPos, 0, 14.63))
    return makeLine(pts, A, 0.45)
  }
  scene.add(makeDZone(-W/2+1))
  scene.add(makeDZone(W/2-1))

  // Penalty spot
  const spotMat = new THREE.LineBasicMaterial({ color: A, transparent: true, opacity: 0.8 })
  const makeSpot = (x) => {
    const pts = []
    for (let i = 0; i <= 16; i++) {
      const θ = (i/16)*Math.PI*2
      pts.push(new THREE.Vector3(x + Math.cos(θ)*0.3, 0, Math.sin(θ)*0.3))
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts)
    return new THREE.Line(geo, spotMat)
  }
  scene.add(makeSpot(-W/2+6.4))
  scene.add(makeSpot(W/2-6.4))

  // 3D Goals
  const goalMat = new THREE.LineBasicMaterial({ color: A, transparent: true, opacity: 0.7 })
  const makeGoal = (xPos, dir) => {
    const gW = 1.5, gH = 2.14, gL = 3.66
    const pts = [
      new THREE.Vector3(xPos, 0, -gL/2), new THREE.Vector3(xPos+dir*gW, 0, -gL/2),
      new THREE.Vector3(xPos+dir*gW, gH, -gL/2), new THREE.Vector3(xPos, gH, -gL/2),
      new THREE.Vector3(xPos, 0, -gL/2), new THREE.Vector3(xPos, 0, gL/2),
      new THREE.Vector3(xPos, gH, gL/2), new THREE.Vector3(xPos, gH, -gL/2),
      new THREE.Vector3(xPos+dir*gW, gH, -gL/2), new THREE.Vector3(xPos+dir*gW, gH, gL/2),
      new THREE.Vector3(xPos, gH, gL/2), new THREE.Vector3(xPos, 0, gL/2),
    ]
    const geo = new THREE.BufferGeometry().setFromPoints(pts)
    return new THREE.Line(geo, goalMat)
  }
  scene.add(makeGoal(-W/2, -1))
  scene.add(makeGoal(W/2, 1))
}

function buildVolleyballCourt(scene, cfg) {
  const W = 18, L = 9
  const P = cfg.primaryColor, S = cfg.secondaryColor, A = cfg.accentColor

  // Boundary
  scene.add(makeRect(-W/2, -L/2, W/2, L/2, P, 0.55))
  // Attack lines (3m from center)
  scene.add(makeLine([new THREE.Vector3(-W/2,0,-3), new THREE.Vector3(W/2,0,-3)], S, 0.4))
  scene.add(makeLine([new THREE.Vector3(-W/2,0,3), new THREE.Vector3(W/2,0,3)], S, 0.4))
  // Net (vertical lines)
  const netMat = new THREE.LineBasicMaterial({ color: A, transparent: true, opacity: 0.55 })
  const netH = 2.43
  // Net posts and crossbar
  scene.add(makeLine([new THREE.Vector3(-W/2-0.5, 0, 0), new THREE.Vector3(-W/2-0.5, netH, 0)], A, 0.6))
  scene.add(makeLine([new THREE.Vector3(W/2+0.5, 0, 0), new THREE.Vector3(W/2+0.5, netH, 0)], A, 0.6))
  scene.add(makeLine([new THREE.Vector3(-W/2-0.5, netH, 0), new THREE.Vector3(W/2+0.5, netH, 0)], A, 0.7))
  // Net mesh
  for (let x = -W/2; x <= W/2; x += 1.5) {
    scene.add(makeLine([new THREE.Vector3(x, 0, 0), new THREE.Vector3(x, netH, 0)], A, 0.2))
  }
}

function buildRugbyField(scene, cfg) {
  const W = 70, L = 33
  const P = cfg.primaryColor, S = cfg.secondaryColor, A = cfg.accentColor

  scene.add(makeRect(-W/2, -L/2, W/2, L/2, P, 0.5))
  // In-goal areas (10m each end)
  scene.add(makeRect(-W/2, -L/2, W/2, -L/2+10, S, 0.3))
  scene.add(makeRect(-W/2, L/2-10, W/2, L/2, S, 0.3))
  // Try lines
  scene.add(makeLine([new THREE.Vector3(-W/2,0,-L/2+10), new THREE.Vector3(W/2,0,-L/2+10)], A, 0.55))
  scene.add(makeLine([new THREE.Vector3(-W/2,0,L/2-10), new THREE.Vector3(W/2,0,L/2-10)], A, 0.55))
  // 22m lines
  scene.add(makeLine([new THREE.Vector3(-W/2,0,-L/2+22), new THREE.Vector3(W/2,0,-L/2+22)], S, 0.35))
  scene.add(makeLine([new THREE.Vector3(-W/2,0,L/2-22), new THREE.Vector3(W/2,0,L/2-22)], S, 0.35))
  // Center line
  scene.add(makeLine([new THREE.Vector3(-W/2,0,0), new THREE.Vector3(W/2,0,0)], S, 0.4))
  // H-posts (rugby posts)
  const makeHPosts = (z) => {
    const h = 8, spread = 2.8
    scene.add(makeLine([new THREE.Vector3(-spread, 0, z), new THREE.Vector3(-spread, h, z)], A, 0.7))
    scene.add(makeLine([new THREE.Vector3(spread, 0, z), new THREE.Vector3(spread, h, z)], A, 0.7))
    scene.add(makeLine([new THREE.Vector3(-spread, h*0.45, z), new THREE.Vector3(spread, h*0.45, z)], A, 0.65))
  }
  makeHPosts(-L/2)
  makeHPosts(L/2)
}

function buildBaseballDiamond(scene, cfg) {
  const P = cfg.primaryColor, S = cfg.secondaryColor, A = cfg.accentColor
  const baseDist = 12

  // Diamond infield
  scene.add(makeLine([
    new THREE.Vector3(0,0,0),
    new THREE.Vector3(baseDist,0,baseDist),
    new THREE.Vector3(0,0,baseDist*2),
    new THREE.Vector3(-baseDist,0,baseDist),
    new THREE.Vector3(0,0,0),
  ], P, 0.6))

  // Bases
  const baseMat = new THREE.LineBasicMaterial({ color: A, transparent: true, opacity: 0.85 })
  const makeBase = (x, z) => {
    const s = 0.5
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(x-s,0,z-s), new THREE.Vector3(x+s,0,z-s),
      new THREE.Vector3(x+s,0,z+s), new THREE.Vector3(x-s,0,z+s),
      new THREE.Vector3(x-s,0,z-s),
    ])
    return new THREE.Line(geo, baseMat)
  }
  scene.add(makeBase(0, 0))           // Home
  scene.add(makeBase(baseDist, baseDist))  // 1st
  scene.add(makeBase(0, baseDist*2))   // 2nd
  scene.add(makeBase(-baseDist, baseDist)) // 3rd

  // Pitcher's mound
  scene.add(makeCircle(0.9, S, 0.5, 32))
  const pmGroup = new THREE.Group()
  pmGroup.position.set(0, 0, baseDist)
  const pmLine = makeCircle(0.9, A, 0.7, 32)
  pmLine.position.set(0, 0, baseDist)
  scene.add(pmLine)

  // Outfield arc
  const outfieldPts = []
  for (let i = 0; i <= 64; i++) {
    const θ = (i/64)*Math.PI + Math.PI/4
    outfieldPts.push(new THREE.Vector3(Math.cos(θ)*30, 0, baseDist + Math.sin(θ)*30))
  }
  scene.add(makeLine(outfieldPts, S, 0.35))

  // Foul lines
  scene.add(makeLine([new THREE.Vector3(0,0,0), new THREE.Vector3(25,0,25)], S, 0.3))
  scene.add(makeLine([new THREE.Vector3(0,0,0), new THREE.Vector3(-25,0,25)], S, 0.3))
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function TacticalCanvas({ sport = 'Football', inline = false }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Clean any existing canvas before appending a new one to prevent stacking
    while (container.firstChild) {
      container.removeChild(container.firstChild)
    }

    const cfg = SPORT_CONFIGS[sport] || SPORT_CONFIGS.Football
    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight

    // Scene
    const scene = new THREE.Scene()

    // Camera
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000)
    camera.position.set(0, cfg.cameraY, cfg.cameraZ)
    camera.lookAt(0, 0, 0)

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Build sport-specific field
    cfg.buildField(scene, cfg)

    // ─── Glowing Player Nodes ───
    const nodeCount = sport === 'Kabaddi' ? 12 : sport === 'Volleyball' ? 12 : 18
    const nodes = []
    const nodeSpeeds = []
    const nodeGroup = new THREE.Group()

    // Determine bounds for node placement based on sport
    const boundsMap = {
      Football:   { x: 22, z: 14 },
      Basketball: { x: 13, z: 7 },
      Cricket:    { x: 18, z: 12 },
      Kabaddi:    { x: 6, z: 4.5 },
      Hockey:     { x: 26, z: 12 },
      Volleyball: { x: 8, z: 4 },
      Rugby:      { x: 33, z: 14 },
      Baseball:   { x: 14, z: 14 },
    }
    const bounds = boundsMap[sport] || { x: 20, z: 12 }

    for (let i = 0; i < nodeCount; i++) {
      const nodeGeo = new THREE.SphereGeometry(0.45, 12, 12)
      const color = cfg.nodePalette[i % cfg.nodePalette.length]
      const nodeMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 })
      const mesh = new THREE.Mesh(nodeGeo, nodeMat)
      mesh.position.set(
        (Math.random() - 0.5) * bounds.x * 2,
        0.5 + Math.random() * 1.5,
        (Math.random() - 0.5) * bounds.z * 2
      )
      nodeGroup.add(mesh)
      nodes.push(mesh)
      nodeSpeeds.push(new THREE.Vector3(
        (Math.random() - 0.5) * 0.05,
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.05
      ))
    }
    scene.add(nodeGroup)

    // ─── Connection lines ───
    const connectionMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff, transparent: true, opacity: 0.12
    })
    const maxDist = 12
    let connectionLines = null

    // ─── Mouse Parallax ───
    let targetCameraX = 0
    let targetCameraY = cfg.cameraY

    const handleMouseMove = (e) => {
      const mX = (e.clientX / window.innerWidth) * 2 - 1
      const mY = -(e.clientY / window.innerHeight) * 2 + 1
      targetCameraX = mX * 12
      targetCameraY = cfg.cameraY + (mY * 8)
    }
    window.addEventListener('mousemove', handleMouseMove)

    // ─── Animation Loop ───
    let rafId
    const clock = new THREE.Clock()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const time = clock.getElapsedTime()

      // Move nodes + bounce
      nodes.forEach((node, idx) => {
        const speed = nodeSpeeds[idx]
        node.position.add(speed)
        if (Math.abs(node.position.x) > bounds.x) speed.x *= -1
        if (Math.abs(node.position.z) > bounds.z) speed.z *= -1
        if (node.position.y > 3 || node.position.y < 0.3) speed.y *= -1
        node.position.y += Math.sin(time + idx) * 0.005
      })

      // Rebuild connections
      if (connectionLines) scene.remove(connectionLines)
      const linePoints = []
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          if (nodes[i].position.distanceTo(nodes[j].position) < maxDist) {
            linePoints.push(nodes[i].position.clone())
            linePoints.push(nodes[j].position.clone())
          }
        }
      }
      if (linePoints.length > 0) {
        const cGeo = new THREE.BufferGeometry().setFromPoints(linePoints)
        connectionLines = new THREE.LineSegments(cGeo, connectionMaterial)
        scene.add(connectionLines)
      }

      // Camera smooth follow
      camera.position.x += (targetCameraX - camera.position.x) * 0.05
      camera.position.y += (targetCameraY - camera.position.y) * 0.05
      camera.lookAt(0, 0, 0)

      // Slow orbit
      scene.rotation.y = time * cfg.orbitSpeed

      renderer.render(scene, camera)
    }
    animate()

    // ─── Resize ───
    const handleResize = () => {
      if (!containerRef.current) return
      const w = containerRef.current.clientWidth || window.innerWidth
      const h = containerRef.current.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose()
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
          else obj.material.dispose()
        }
      })
      if (renderer.domElement && renderer.domElement.parentElement) {
        renderer.domElement.parentElement.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [sport, inline])  // Re-run every time sport changes

  return (
    <div
      ref={containerRef}
      data-sport={sport}
      style={inline ? {
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: 240,
        overflow: 'hidden',
        pointerEvents: 'none',
      } : {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
        transition: 'opacity 0.5s ease',
      }}
    />
  )
}
