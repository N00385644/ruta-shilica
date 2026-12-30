import { useEffect, useRef } from 'react'

/**
 * Estela de pintura sobre el fondo del cielo.
 *
 * No dibuja un pincel: solo deja manchas de acuarela con la paleta del cielo
 * (azules, celeste y blanco) que se difuminan solas al pasar el cursor. La capa
 * vive detrás del contenido, es puramente decorativa y no captura eventos.
 *
 * Se suspende con `prefers-reduced-motion`, Data Saver, pestañas ocultas y
 * pantallas táctiles.
 */

type Rgb = readonly [number, number, number]

// Multiply con blanco no deja marca: la paleta solo usa azules visibles.
const PALETTE: readonly Rgb[] = [
  [77, 107, 254], // azul DeepSeek
  [124, 152, 253], // azul periwinkle medio
  [168, 190, 254], // bruma celeste-azul
  [198, 213, 254], // niebla clara
  [54, 84, 218], // índigo vivo
  [36, 52, 94], // pizarra azulada
]

const FADE_PER_FRAME = 0.008
const IDLE_CLEAR_MS = 5200
const FADE_DELAY_MS = 260

interface Point {
  readonly x: number
  readonly y: number
}

function rgba([red, green, blue]: Rgb, alpha: number): string {
  return `rgba(${red}, ${green}, ${blue}, ${alpha.toFixed(3)})`
}

export function SkyPaint() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d', { alpha: true })
    if (!context) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection
    if (motionQuery.matches || connection?.saveData) return

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0
    let running = false
    let lastPaintAt = 0
    let lastPoint: Point | null = null
    let colorIndex = 0
    const queue: Point[] = []

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const nextWidth = Math.max(1, Math.round(window.innerWidth * dpr))
      const nextHeight = Math.max(1, Math.round(window.innerHeight * dpr))
      width = window.innerWidth
      height = window.innerHeight
      if (canvas!.width === nextWidth && canvas!.height === nextHeight) return
      canvas!.width = nextWidth
      canvas!.height = nextHeight
      context!.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function dab(x: number, y: number, angle: number, speed: number) {
      const ctx = context
      if (!ctx) return
      const color = PALETTE[colorIndex++ % PALETTE.length] ?? PALETTE[0]
      if (!color) return

      const radius = 20 + Math.random() * 22
      const alpha = 0.1 + Math.random() * 0.1
      const stretch = 1 + Math.min(speed / 90, 0.9)

      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(angle)
      ctx.scale(stretch, 0.85)

      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius)
      gradient.addColorStop(0, rgba(color, alpha))
      gradient.addColorStop(0.62, rgba(color, alpha * 0.55))
      gradient.addColorStop(1, rgba(color, 0))
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(0, 0, radius, 0, Math.PI * 2)
      ctx.fill()

      // Salpicaduras que dan borde de acuarela, no de pincel.
      const speckles = 2 + Math.floor(Math.random() * 2)
      for (let index = 0; index < speckles; index += 1) {
        const offsetX = (Math.random() - 0.5) * radius * 1.6
        const offsetY = (Math.random() - 0.5) * radius * 1.2
        const speckRadius = radius * (0.12 + Math.random() * 0.18)
        ctx.fillStyle = rgba(color, alpha * 0.7)
        ctx.beginPath()
        ctx.arc(offsetX, offsetY, speckRadius, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.restore()
    }

    function paintSegment(from: Point, to: Point) {
      const deltaX = to.x - from.x
      const deltaY = to.y - from.y
      const distance = Math.hypot(deltaX, deltaY)
      if (distance < 1.5) return
      const angle = Math.atan2(deltaY, deltaX)
      const steps = Math.min(Math.max(Math.round(distance / 16), 1), 14)

      for (let step = 0; step <= steps; step += 1) {
        const ratio = step / steps
        const jitterX = (Math.random() - 0.5) * 14
        const jitterY = (Math.random() - 0.5) * 14
        dab(from.x + deltaX * ratio + jitterX, from.y + deltaY * ratio + jitterY, angle, distance)
      }
    }

    function render(now: number) {
      rafId = 0
      resize()

      if (queue.length > 0) {
        let previous = lastPoint
        for (const point of queue) {
          if (previous) {
            paintSegment(previous, point)
          } else {
            dab(point.x, point.y, 0, 0)
          }
          previous = point
        }
        lastPoint = previous
        queue.length = 0
      }

      const idle = now - lastPaintAt
      if (idle > FADE_DELAY_MS) lastPoint = null

      if (idle > IDLE_CLEAR_MS) {
        context!.clearRect(0, 0, width, height)
        running = false
        return
      }

      context!.globalCompositeOperation = 'destination-out'
      context!.fillStyle = `rgba(0, 0, 0, ${FADE_PER_FRAME})`
      context!.fillRect(0, 0, width, height)
      context!.globalCompositeOperation = 'source-over'

      rafId = window.requestAnimationFrame(render)
    }

    function start() {
      if (running || document.hidden) return
      running = true
      lastPaintAt = performance.now()
      rafId = window.requestAnimationFrame(render)
    }

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || motionQuery.matches) return
      queue.push({ x: event.clientX, y: event.clientY })
      if (queue.length > 32) queue.shift()
      lastPaintAt = performance.now()
      start()
    }

    function handleVisibility() {
      if (!document.hidden) return
      queue.length = 0
      lastPoint = null
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
      running = false
    }

    function handleMotionChange(event: MediaQueryListEvent) {
      if (!event.matches) return
      queue.length = 0
      lastPoint = null
      if (rafId) window.cancelAnimationFrame(rafId)
      rafId = 0
      running = false
      context!.clearRect(0, 0, width, height)
    }

    resize()
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('resize', resize, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)
    motionQuery.addEventListener('change', handleMotionChange)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', handleVisibility)
      motionQuery.removeEventListener('change', handleMotionChange)
      queue.length = 0
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="rs-sky-paint" />
}
