import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Efek partikel bara api / debu arang emas berbasis Three.js untuk latar Hero.
 * Otomatis berhenti saat di luar viewport atau saat pengguna mengaktifkan prefers-reduced-motion.
 */
export default function HeroEmbers({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let disposed = false
    let rafId = 0
    let inView = true

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'high-performance' })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100)
    camera.position.z = 14

    // Tekstur glow lembut agar partikel terlihat seperti bara hangat, bukan kotak tajam
    const spriteCanvas = document.createElement('canvas')
    spriteCanvas.width = 64
    spriteCanvas.height = 64
    const ctx = spriteCanvas.getContext('2d')
    if (ctx) {
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
      grad.addColorStop(0, 'rgba(255, 245, 220, 1)')
      grad.addColorStop(0.28, 'rgba(245, 158, 11, 0.85)')
      grad.addColorStop(0.6, 'rgba(217, 84, 30, 0.35)')
      grad.addColorStop(1, 'rgba(217, 84, 30, 0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, 64, 64)
    }
    const spriteTexture = new THREE.CanvasTexture(spriteCanvas)

    const COUNT = 95
    const positions = new Float32Array(COUNT * 3)
    const colors = new Float32Array(COUNT * 3)
    const speeds = new Float32Array(COUNT)
    const phases = new Float32Array(COUNT)

    const palette = [
      new THREE.Color('#D9541E'),
      new THREE.Color('#F59E0B'),
      new THREE.Color('#FDBA74'),
      new THREE.Color('#FFFBEB'),
    ]

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 24
      positions[i3 + 1] = (Math.random() - 0.5) * 14
      positions[i3 + 2] = (Math.random() - 0.5) * 9

      const c = palette[Math.floor(Math.random() * palette.length)]
      colors[i3] = c.r
      colors[i3 + 1] = c.g
      colors[i3 + 2] = c.b

      speeds[i] = 0.22 + Math.random() * 0.45
      phases[i] = Math.random() * Math.PI * 2
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const material = new THREE.PointsMaterial({
      size: 0.38,
      map: spriteTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })

    const embers = new THREE.Points(geometry, material)
    scene.add(embers)

    const targetMouse = { x: 0, y: 0 }
    const smoothMouse = { x: 0, y: 0 }

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      targetMouse.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      targetMouse.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })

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

      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      if (!inView) return

      const t = now * 0.001
      const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute
      const arr = posAttr.array as Float32Array

      for (let i = 0; i < COUNT; i++) {
        const i3 = i * 3
        arr[i3 + 1] += speeds[i] * dt
        arr[i3] += Math.sin(t * 0.7 + phases[i]) * 0.14 * dt

        if (arr[i3 + 1] > 7.5) {
          arr[i3 + 1] = -7.5
          arr[i3] = (Math.random() - 0.5) * 24
        }
      }
      posAttr.needsUpdate = true

      // Damped mouse parallax
      smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.045
      smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.045

      embers.rotation.y = smoothMouse.x * 0.08
      embers.rotation.x = smoothMouse.y * 0.05
      camera.position.x = smoothMouse.x * 0.45
      camera.position.y = smoothMouse.y * 0.25

      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      resizeObserver.disconnect()
      io.disconnect()
      geometry.dispose()
      material.dispose()
      spriteTexture.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={containerRef} className={`pointer-events-none ${className}`} aria-hidden="true" />
}
