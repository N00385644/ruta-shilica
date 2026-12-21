import { useEffect, useRef } from 'react'
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DoubleSide,
  FogExp2,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  Sprite,
  SpriteMaterial,
  WebGLRenderer,
} from 'three'

import { cx } from '@/lib/format'

interface AndesSceneProps {
  readonly className?: string
}

interface RidgeOptions {
  readonly width: number
  readonly depth: number
  readonly base: number
  readonly amplitude: number
  readonly seed: number
  readonly color: number
  readonly segments: number
}

function createRandom(seed: number) {
  let state = seed >>> 0
  return function next(): number {
    state = (state + 0x6d2b79f5) >>> 0
    let value = Math.imul(state ^ (state >>> 15), 1 | state)
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

/** Perfil de montaña: suma de ondas suaves, sin datos geográficos reales. */
function ridgeHeight(x: number, options: RidgeOptions): number {
  const { seed, base, amplitude, width } = options
  const u = x / (width / 2)
  const peaks =
    Math.sin(u * 2.3 + seed) * 0.44 +
    Math.sin(u * 5.1 + seed * 1.7) * 0.24 +
    Math.sin(u * 9.7 + seed * 2.9) * 0.11
  const envelope = 1 - u * u * 0.55
  return base + amplitude * (0.45 + peaks) * Math.max(0.25, envelope)
}

function createRidge(options: RidgeOptions): Mesh<BufferGeometry, MeshBasicMaterial> {
  const { width, depth, base, segments } = options
  const positions = new Float32Array((segments + 1) * 2 * 3)
  const indices: number[] = []
  const bottom = base - 10

  for (let index = 0; index <= segments; index += 1) {
    const x = -width / 2 + (width * index) / segments
    const top = ridgeHeight(x, options)
    const offset = index * 6
    positions[offset] = x
    positions[offset + 1] = top
    positions[offset + 2] = depth
    positions[offset + 3] = x
    positions[offset + 4] = bottom
    positions[offset + 5] = depth
  }
  for (let index = 0; index < segments; index += 1) {
    const topLeft = index * 2
    const bottomLeft = topLeft + 1
    const topRight = topLeft + 2
    const bottomRight = topLeft + 3
    indices.push(topLeft, bottomLeft, topRight, topRight, bottomLeft, bottomRight)
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()

  const material = new MeshBasicMaterial({
    color: new Color(options.color),
    side: DoubleSide,
    fog: true,
  })

  return new Mesh(geometry, material)
}

function createStars(
  count: number,
  size: number,
  seed: number,
  minY: number,
  maxY: number,
): Points<BufferGeometry, PointsMaterial> {
  const random = createRandom(seed)
  const positions = new Float32Array(count * 3)
  for (let index = 0; index < count; index += 1) {
    const offset = index * 3
    positions[offset] = (random() - 0.5) * 90
    positions[offset + 1] = minY + random() * (maxY - minY)
    positions[offset + 2] = -32 + random() * 28
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  const material = new PointsMaterial({
    color: new Color(0xfff2da),
    size,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    fog: false,
  })
  return new Points(geometry, material)
}

function createGlow(x: number, y: number, z: number, scale: number, opacity: number): Sprite {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const context = canvas.getContext('2d')
  if (context) {
    const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128)
    gradient.addColorStop(0, 'rgba(255, 232, 178, 0.95)')
    gradient.addColorStop(0.28, 'rgba(255, 205, 128, 0.5)')
    gradient.addColorStop(0.62, 'rgba(240, 150, 84, 0.14)')
    gradient.addColorStop(1, 'rgba(240, 150, 84, 0)')
    context.fillStyle = gradient
    context.fillRect(0, 0, 256, 256)
  }
  const texture = new CanvasTexture(canvas)
  const material = new SpriteMaterial({
    map: texture,
    color: new Color(0xffffff),
    transparent: true,
    opacity,
    depthWrite: false,
    blending: AdditiveBlending,
    fog: false,
  })
  const sprite = new Sprite(material)
  sprite.position.set(x, y, z)
  sprite.scale.set(scale, scale * 0.72, 1)
  return sprite
}

/**
 * Relieve andino nocturno en Three.js: cordilleras en capas, estrellas y un
 * resplandor dorado en el horizonte. Es una ilustración atmosférica, no un
 * mapa ni una reconstrucción del terreno. Se carga de forma diferida.
 */
export default function AndesScene({ className }: AndesSceneProps) {
  const container = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = container.current
    if (!host) return

    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' })
    } catch {
      return
    }

    renderer.setClearColor(0x000000, 0)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.domElement.className = 'rs-andes-canvas'
    renderer.domElement.setAttribute('aria-hidden', 'true')
    host.appendChild(renderer.domElement)

    const scene = new Scene()
    scene.fog = new FogExp2(0x07182a, 0.026)

    const camera = new PerspectiveCamera(40, 1, 0.1, 160)
    camera.position.set(0, 1.1, 13)

    const ridges: readonly RidgeOptions[] = [
      { width: 110, depth: -22, base: 0.9, amplitude: 2.6, seed: 1.3, color: 0x1d3f63, segments: 96 },
      { width: 78, depth: -15, base: 0.35, amplitude: 2.2, seed: 3.9, color: 0x163250, segments: 88 },
      { width: 54, depth: -9.5, base: -0.35, amplitude: 1.9, seed: 6.1, color: 0x0f2741, segments: 80 },
      { width: 38, depth: -5.5, base: -1.1, amplitude: 1.45, seed: 8.4, color: 0x091b2e, segments: 72 },
    ]
    const disposables: Array<() => void> = []
    for (const options of ridges) {
      const mesh = createRidge(options)
      scene.add(mesh)
      disposables.push(() => {
        mesh.geometry.dispose()
        mesh.material.dispose()
      })
    }

    const starsFar = createStars(320, 0.1, 11, 2.5, 26)
    const starsNear = createStars(140, 0.17, 29, 3.2, 20)
    scene.add(starsFar, starsNear)
    for (const cloud of [starsFar, starsNear]) {
      disposables.push(() => {
        cloud.geometry.dispose()
        cloud.material.dispose()
      })
    }

    const glow = createGlow(-11, 4.6, -30, 20, 0.55)
    const core = createGlow(-11, 4.6, -29, 6, 0.7)
    scene.add(glow, core)
    for (const sprite of [glow, core]) {
      disposables.push(() => {
        sprite.material.map?.dispose()
        sprite.material.dispose()
      })
    }

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduced = reducedQuery.matches
    let inView = true
    let looping = false
    let elapsed = 0
    let last = performance.now()
    let targetX = 0
    let targetY = 0

    function renderStatic() {
      camera.position.set(0, 1.1, 13)
      camera.lookAt(0, 1.5, -4)
      renderer.render(scene, camera)
    }

    function frame(now: number) {
      const delta = Math.min((now - last) / 1000, 0.064)
      last = now
      elapsed += delta
      const ease = Math.min(1, delta * 2.4)
      camera.position.x += (targetX - camera.position.x) * ease
      camera.position.y += (1.1 + targetY - camera.position.y) * ease
      camera.lookAt(0, 1.5, -4)
      starsNear.rotation.y = Math.sin(elapsed * 0.03) * 0.035
      glow.material.opacity = 0.5 + Math.sin(elapsed * 0.32) * 0.08
      core.material.opacity = 0.66 + Math.sin(elapsed * 0.5) * 0.1
      renderer.render(scene, camera)
    }

    function sync() {
      const shouldRun = inView && !document.hidden && !reduced
      if (shouldRun && !looping) {
        last = performance.now()
        looping = true
        renderer.setAnimationLoop(frame)
      } else if (!shouldRun && looping) {
        looping = false
        renderer.setAnimationLoop(null)
      }
      if (!looping) renderStatic()
    }

    function resize() {
      const width = host?.clientWidth ?? 0
      const height = host?.clientHeight ?? 0
      if (width === 0 || height === 0) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      if (!looping) renderStatic()
    }

    function handlePointer(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return
      targetX = (event.clientX / window.innerWidth - 0.5) * 1.9
      targetY = (0.5 - event.clientY / window.innerHeight) * 0.7
    }

    function handleReducedChange() {
      reduced = reducedQuery.matches
      sync()
    }

    function handleVisibility() {
      sync()
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(host)

    const intersection = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting)
        sync()
      },
      { threshold: 0.02 },
    )
    intersection.observe(host)

    reducedQuery.addEventListener('change', handleReducedChange)
    document.addEventListener('visibilitychange', handleVisibility)
    window.addEventListener('pointermove', handlePointer, { passive: true })

    host.dataset.ready = 'true'
    resize()
    sync()

    return () => {
      delete host.dataset.ready
      renderer.setAnimationLoop(null)
      resizeObserver.disconnect()
      intersection.disconnect()
      reducedQuery.removeEventListener('change', handleReducedChange)
      document.removeEventListener('visibilitychange', handleVisibility)
      window.removeEventListener('pointermove', handlePointer)
      for (const dispose of disposables) dispose()
      scene.clear()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return (
    <div ref={container} className={cx('rs-andes-scene', className)} aria-hidden="true" />
  )
}
