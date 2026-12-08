import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export type BriquetteShape = 'cube' | 'hexagonal' | 'finger'

interface ShapeMeta {
  id: BriquetteShape
  label: string
  spec: string
}

const SHAPES: ShapeMeta[] = [
  { id: 'cube', label: 'Cube', spec: '25 × 25 × 25 mm · Shisha' },
  { id: 'hexagonal', label: 'Hexagonal', spec: 'Ø 50 mm · Hollow Core' },
  { id: 'finger', label: 'Finger', spec: 'Ø 22 × 50 mm · Cylindrical' },
]

/**
 * Menghasilkan tekstur prosedural berpori khas arang tempurung kelapa (bump + roughness).
 */
function createCharcoalTexture(): THREE.CanvasTexture {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  if (ctx) {
    ctx.fillStyle = '#808080'
    ctx.fillRect(0, 0, size, size)

    const img = ctx.getImageData(0, 0, size, size)
    const data = img.data
    // Deterministic pseudo-random noise untuk pori-pori arang yang natural
    let seed = 1337
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    for (let i = 0; i < data.length; i += 4) {
      const grain = rand()
      const fine = rand()
      const val = Math.floor(85 + grain * 105 + (fine > 0.92 ? 45 : 0))
      const clamped = Math.min(255, Math.max(20, val))
      data[i] = clamped
      data[i + 1] = clamped
      data[i + 2] = clamped
      data[i + 3] = 255
    }
    ctx.putImageData(img, 0, 0)

    // Garis kompresi halus khas briket cetak
    ctx.strokeStyle = 'rgba(30, 30, 30, 0.18)'
    ctx.lineWidth = 1
    for (let y = 0; y < size; y += 6) {
      ctx.beginPath()
      ctx.moveTo(0, y + rand() * 2)
      ctx.lineTo(size, y + rand() * 2)
      ctx.stroke()
    }
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(2, 2)
  return texture
}

function buildGeometry(shape: BriquetteShape): THREE.BufferGeometry {
  if (shape === 'cube') {
    return new RoundedBoxGeometry(2.15, 2.15, 2.15, 6, 0.16)
  }

  if (shape === 'hexagonal') {
    const outerRadius = 1.25
    const innerRadius = 0.34
    const hexShape = new THREE.Shape()
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3 + Math.PI / 6
      const x = Math.cos(angle) * outerRadius
      const y = Math.sin(angle) * outerRadius
      if (i === 0) hexShape.moveTo(x, y)
      else hexShape.lineTo(x, y)
    }
    hexShape.closePath()

    const hole = new THREE.Path()
    hole.absarc(0, 0, innerRadius, 0, Math.PI * 2, true)
    hexShape.holes.push(hole)

    const geo = new THREE.ExtrudeGeometry(hexShape, {
      depth: 2.3,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.08,
      bevelThickness: 0.08,
      curveSegments: 24,
    })
    geo.center()
    return geo
  }

  // Finger / cylinder briquette
  const geo = new THREE.CylinderGeometry(0.74, 0.74, 2.65, 32, 1)
  geo.rotateZ(Math.PI / 6)
  return geo
}

/**
 * Showcase briket 3D interaktif berbasis Three.js dengan switcher bentuk (Cube, Hexagonal, Finger).
 * Mendukung drag-to-rotate 360°, auto-rotate halus, pencahayaan bara api, dan pause otomatis di luar viewport.
 */
export default function HeroBriquette3D({
  className = '',
  shape: controlledShape,
  onShapeChange,
}: {
  className?: string
  shape?: BriquetteShape
  onShapeChange?: (shape: BriquetteShape) => void
}) {
  const mountRef = useRef<HTMLDivElement>(null)
  const [internalShape, setInternalShape] = useState<BriquetteShape>('cube')
  const [webglError, setWebglError] = useState(false)

  const shape = controlledShape ?? internalShape
  const selectShape = (next: BriquetteShape) => {
    setInternalShape(next)
    onShapeChange?.(next)
  }

  // Ref agar perubahan bentuk bisa di-update tanpa me-recreate WebGLRenderer
  const meshRef = useRef<THREE.Mesh | null>(null)
  const scaleAnimRef = useRef(1)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let disposed = false
    let rafId = 0
    let inView = true

    const width = container.clientWidth || 360
    const height = container.clientHeight || 360

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    } catch {
      setWebglError(true)
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.25
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50)
    camera.position.set(0, 0.35, 6.2)
    camera.lookAt(0, 0, 0)

    // Pencahayaan studio hangat agar tekstur arang terlihat jelas di background cream
    const ambient = new THREE.AmbientLight(0xfff8f0, 0.95)
    scene.add(ambient)

    const hemiLight = new THREE.HemisphereLight(0xfffaf0, 0xd6cfc2, 0.85)
    scene.add(hemiLight)

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8)
    keyLight.position.set(4, 5, 5)
    scene.add(keyLight)

    const coolRim = new THREE.DirectionalLight(0xf1f5f9, 1.2)
    coolRim.position.set(-5, 3, -3)
    scene.add(coolRim)

    const emberLight = new THREE.PointLight(0xd9541e, 5.5, 10, 1.6)
    emberLight.position.set(1.8, -1.9, 2.2)
    scene.add(emberLight)

    const goldRim = new THREE.PointLight(0xf59e0b, 2.8, 10, 1.8)
    goldRim.position.set(-2.2, 1.6, -2.0)
    scene.add(goldRim)

    const texture = createCharcoalTexture()
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#221f1d'),
      roughness: 0.84,
      metalness: 0.14,
      bumpMap: texture,
      bumpScale: 0.05,
      roughnessMap: texture,
    })

    const initialGeo = buildGeometry('cube')
    const mesh = new THREE.Mesh(initialGeo, material)
    mesh.rotation.set(0.42, 0.65, 0.08)
    scene.add(mesh)
    meshRef.current = mesh

    // Interaksi drag-to-rotate dengan inertia
    let isDragging = false
    let prevX = 0
    let prevY = 0
    let velX = 0
    let velY = 0

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true
      prevX = e.clientX
      prevY = e.clientY
      velX = 0
      velY = 0
      container.setPointerCapture?.(e.pointerId)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return
      const dx = e.clientX - prevX
      const dy = e.clientY - prevY
      prevX = e.clientX
      prevY = e.clientY

      velY = dx * 0.0085
      velX = dy * 0.0085
      mesh.rotation.y += velY
      mesh.rotation.x += velX
    }

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return
      isDragging = false
      container.releasePointerCapture?.(e.pointerId)
    }

    container.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp)

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry || disposed) return
      const w = Math.max(1, entry.contentRect.width)
      const h = Math.max(1, entry.contentRect.height)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    })
    resizeObserver.observe(container)

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
      },
      { threshold: 0.01 },
    )
    io.observe(container)

    let lastTime = performance.now()
    const animate = (now: number) => {
      if (disposed) return
      rafId = requestAnimationFrame(animate)
      if (!inView) return

      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      const t = now * 0.001

      if (!isDragging) {
        if (!reducedMotion) {
          mesh.rotation.y += 0.35 * dt + velY
          mesh.rotation.x += velX
          mesh.position.y = Math.sin(t * 1.4) * 0.08
          emberLight.intensity = 6.2 + Math.sin(t * 2.6) * 1.1
        }
        velX *= 0.92
        velY *= 0.92
      }

      // Smooth pop-in saat ganti bentuk briket
      if (scaleAnimRef.current < 1) {
        scaleAnimRef.current = Math.min(1, scaleAnimRef.current + dt * 4.5)
        const s = 0.84 + 0.16 * (1 - Math.pow(1 - scaleAnimRef.current, 3))
        mesh.scale.setScalar(s)
      }

      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      disposed = true
      meshRef.current = null
      cancelAnimationFrame(rafId)
      container.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      resizeObserver.disconnect()
      io.disconnect()
      mesh.geometry.dispose()
      material.dispose()
      texture.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  // Swap geometry secara instan saat user klik switcher
  useEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return
    const nextGeo = buildGeometry(shape)
    mesh.geometry.dispose()
    mesh.geometry = nextGeo
    scaleAnimRef.current = 0
  }, [shape])

  const activeMeta = SHAPES.find((s) => s.id === shape) ?? SHAPES[0]

  if (webglError) return null

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Viewport 3D */}
      <div className="relative aspect-square w-full max-w-[250px] sm:max-w-[320px] lg:max-w-[380px]">
        {/* Glow bara halus & bayangan studio di belakang briket */}
        <div
          className="pointer-events-none absolute inset-8 rounded-full opacity-50 blur-3xl sm:inset-10"
          style={{
            background: 'radial-gradient(circle, rgba(217,84,30,0.28) 0%, rgba(245,158,11,0.12) 50%, transparent 75%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-6 left-1/2 h-6 w-32 -translate-x-1/2 rounded-full bg-black/15 blur-xl sm:bottom-10 sm:h-8 sm:w-44"
          aria-hidden="true"
        />

        <div
          ref={mountRef}
          className="relative z-10 h-full w-full cursor-grab touch-none active:cursor-grabbing"
          role="img"
          aria-label={`Interactive 3D coconut charcoal briquette — ${activeMeta.label}`}
        />
      </div>

      {/* Switcher bentuk briket + spesifikasi singkat */}
      <div className="mt-2 flex flex-col items-center gap-2">
        <div
          className="inline-flex max-w-full items-center gap-1 rounded-industrial border border-line bg-white/80 p-1 shadow-sm backdrop-blur-sm"
          role="tablist"
          aria-label="Briquette shape selector"
        >
          {SHAPES.map((item) => {
            const active = item.id === shape
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectShape(item.id)}
                className={`rounded-[3px] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-all duration-200 sm:px-3.5 sm:text-[11px] sm:tracking-[0.14em] ${
                  active
                    ? 'bg-gold text-white shadow-sm'
                    : 'text-ivory-muted hover:bg-cream-300/70 hover:text-ivory'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        <p className="text-center font-mono text-[9px] uppercase tracking-[0.16em] text-ivory-muted sm:text-[10px] sm:tracking-[0.18em]">
          {activeMeta.spec}
        </p>
      </div>
    </div>
  )
}
