import { useEffect, useRef, type ReactNode } from 'react'

import { cx } from '@/lib/format'

type ParticleTone = 'dark' | 'light'
type ParticleDensity = 'hero' | 'section'

interface ParticleTitleProps {
  readonly children: ReactNode
  /** 'light' para títulos claros sobre fondos oscuros; 'dark' si se usa sobre claro. */
  readonly tone?: ParticleTone
  readonly density?: ParticleDensity
  readonly className?: string
}

interface Particle {
  hx: number
  hy: number
  x: number
  y: number
  vx: number
  vy: number
  size: number
  rgb: readonly [number, number, number]
  spriteIndex: number
  phase: number
  driftAmp: number
  ambient: boolean
  sparkle: boolean
  baseAlpha: number
}

const PAD_X = 44
const PAD_Y = 38

const LIGHT_PALETTE: readonly (readonly [number, number, number])[] = [
  [255, 250, 238], // marfil luminoso
  [255, 255, 255], // destello blanco puro
  [162, 198, 255], // azul hielo DeepSeek
  [121, 188, 226], // cielo shilico
  [255, 220, 153], // oro cálido del amanecer
]

const DARK_PALETTE: readonly (readonly [number, number, number])[] = [
  [77, 107, 254], // azul DeepSeek
  [58, 92, 236], // azul intenso
  [107, 140, 255], // periwinkle luminoso
  [38, 56, 102], // pizarra azulada
  [148, 174, 255], // azul hielo
]

function buildGlowSprites(palette: readonly (readonly [number, number, number])[]): HTMLCanvasElement[] {
  const spriteSize = 28
  const half = spriteSize / 2
  return palette.map(([r, g, b]) => {
    const c = document.createElement('canvas')
    c.width = spriteSize
    c.height = spriteSize
    const sctx = c.getContext('2d')
    if (sctx) {
      const grad = sctx.createRadialGradient(half, half, 0, half, half, half)
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.85)`)
      grad.addColorStop(0.28, `rgba(${r}, ${g}, ${b}, 0.36)`)
      grad.addColorStop(0.65, `rgba(${r}, ${g}, ${b}, 0.09)`)
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`)
      sctx.fillStyle = grad
      sctx.fillRect(0, 0, spriteSize, spriteSize)
    }
    return c
  })
}

function sampleWordRects(textEl: HTMLElement, baseRect: DOMRect) {
  const items: Array<{ text: string; left: number; top: number; width: number; height: number }> = []
  const walker = document.createTreeWalker(textEl, NodeFilter.SHOW_TEXT)
  let node = walker.nextNode()

  while (node) {
    const content = node.textContent ?? ''
    const regex = /\S+/g
    let match = regex.exec(content)

    while (match) {
      const range = document.createRange()
      range.setStart(node, match.index)
      range.setEnd(node, match.index + match[0].length)
      const rect = range.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        items.push({
          text: match[0],
          left: rect.left - baseRect.left,
          top: rect.top - baseRect.top,
          width: rect.width,
          height: rect.height,
        })
      }
      match = regex.exec(content)
    }

    node = walker.nextNode()
  }

  return items
}

function createParticles(
  textEl: HTMLElement,
  tone: ParticleTone,
  density: ParticleDensity,
): { particles: Particle[]; width: number; height: number } {
  const rect = textEl.getBoundingClientRect()
  const width = Math.ceil(rect.width)
  const height = Math.ceil(rect.height)
  if (width < 4 || height < 4) {
    return { particles: [], width: 0, height: 0 }
  }

  const offscreen = document.createElement('canvas')
  offscreen.width = width
  offscreen.height = height
  const offCtx = offscreen.getContext('2d', { willReadFrequently: true })
  if (!offCtx) {
    return { particles: [], width, height }
  }

  const style = getComputedStyle(textEl)
  offCtx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
  offCtx.fillStyle = '#000000'
  offCtx.textBaseline = 'alphabetic'
  if ('letterSpacing' in offCtx && style.letterSpacing !== 'normal') {
    ;(offCtx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      style.letterSpacing
  }

  const words = sampleWordRects(textEl, rect)
  for (const word of words) {
    const metrics = offCtx.measureText(word.text)
    const ascent = metrics.actualBoundingBoxAscent || word.height * 0.78
    const descent = metrics.actualBoundingBoxDescent || word.height * 0.22
    const drawY = word.top + (word.height - (ascent + descent)) * 0.5 + ascent
    offCtx.fillText(word.text, word.left, drawY)
  }

  let data: Uint8ClampedArray
  try {
    data = offCtx.getImageData(0, 0, width, height).data
  } catch {
    return { particles: [], width, height }
  }

  const candidates: Array<{ x: number; y: number }> = []
  const step = 2
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const alpha = data[(y * width + x) * 4 + 3] ?? 0
      if (alpha > 96) {
        candidates.push({ x, y })
      }
    }
  }

  const targetCount = density === 'hero' ? 1050 : 650
  const stride = Math.max(1, candidates.length / targetCount)
  const palette = tone === 'light' ? LIGHT_PALETTE : DARK_PALETTE
  const particles: Particle[] = []

  for (let i = 0; i < candidates.length; i += stride) {
    const pt = candidates[Math.floor(i)]
    if (!pt) continue
    const spriteIndex = Math.floor(Math.random() * palette.length)
    const rgb = palette[spriteIndex] ?? palette[0]!
    const ambient = Math.random() < 0.14
    const sparkle = Math.random() < 0.12
    const jitterX = (Math.random() - 0.5) * 1.6
    const jitterY = (Math.random() - 0.5) * 1.6
    const hx = pt.x + PAD_X + jitterX
    const hy = pt.y + PAD_Y + jitterY

    particles.push({
      hx,
      hy,
      x: hx,
      y: hy,
      vx: 0,
      vy: 0,
      size: density === 'hero' ? 0.72 + Math.random() * 0.95 : 0.65 + Math.random() * 0.8,
      rgb,
      spriteIndex,
      phase: Math.random() * Math.PI * 2,
      driftAmp: ambient ? 2.4 + Math.random() * 4.0 : 0.35 + Math.random() * 0.7,
      ambient,
      sparkle,
      baseAlpha: ambient ? 0.35 + Math.random() * 0.36 : 0.08 + Math.random() * 0.16,
    })
  }

  return { particles, width, height }
}

/**
 * Envuelve el texto de títulos destacados sobre fondos oscuros con partículas finas
 * y estela de velocidad al pasar el ratón, manteniendo el texto DOM real y accesible.
 */
export function ParticleTitle({
  children,
  tone = 'light',
  density = 'section',
  className,
}: ParticleTitleProps) {
  const wrapperRef = useRef<HTMLSpanElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    const textEl = textRef.current
    const canvas = canvasRef.current
    if (!wrapper || !textEl || !canvas) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const motionQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null
    if (motionQuery?.matches) return

    const palette = tone === 'light' ? LIGHT_PALETTE : DARK_PALETTE
    const glowSprites = buildGlowSprites(palette)

    let particles: Particle[] = []
    let cw = 0
    let ch = 0
    let dpr = 1
    let rafId = 0
    let disposed = false
    let inView = true
    let visible = !document.hidden

    let pointerInside = false
    let targetX = -9999
    let targetY = -9999
    let smoothX = -9999
    let smoothY = -9999
    let mouseVx = 0
    let mouseVy = 0
    let activeMask = false

    const repelRadius = density === 'hero' ? 132 : 98
    const maskRadius = density === 'hero' ? 134 : 102
    const linkDistance = density === 'hero' ? 32 : 26

    wrapper.style.setProperty('--p-radius', `${maskRadius}px`)

    function rebuild() {
      if (disposed || !textEl || !canvas || !ctx) return
      const result = createParticles(textEl, tone, density)
      if (result.width === 0 || result.height === 0) return

      cw = result.width + PAD_X * 2
      ch = result.height + PAD_Y * 2
      dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.max(1, Math.round(cw * dpr))
      canvas.height = Math.max(1, Math.round(ch * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles = result.particles
    }

    function setActive(next: boolean) {
      if (activeMask === next) return
      activeMask = next
      wrapper!.dataset.active = next ? 'true' : 'false'
    }

    function render(now: number) {
      rafId = 0
      if (disposed || !inView || !visible || motionQuery?.matches) return

      ctx!.clearRect(0, 0, cw, ch)
      const time = now * 0.0015
      const energized: Particle[] = []

      if (pointerInside) {
        if (smoothX < -5000) {
          smoothX = targetX
          smoothY = targetY
        } else {
          smoothX += (targetX - smoothX) * 0.32
          smoothY += (targetY - smoothY) * 0.32
        }
        wrapper!.style.setProperty('--px', `${(smoothX - PAD_X).toFixed(1)}px`)
        wrapper!.style.setProperty('--py', `${(smoothY - PAD_Y).toFixed(1)}px`)
      }

      mouseVx *= 0.86
      mouseVy *= 0.86

      const repelSq = repelRadius * repelRadius
      const useLighter = tone === 'light'

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]!
        let fx = 0
        let fy = 0

        const driftScale = p.ambient ? 1 : pointerInside ? 0.55 : 0.18
        const tx = p.hx + Math.sin(time + p.phase) * p.driftAmp * driftScale
        const ty = p.hy + Math.cos(time * 0.88 + p.phase * 1.37) * p.driftAmp * driftScale

        if (pointerInside) {
          const dx = p.x - smoothX
          const dy = p.y - smoothY
          const distSq = dx * dx + dy * dy
          if (distSq < repelSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq)
            const falloff = 1 - dist / repelRadius
            const strength = falloff * falloff
            const nx = dx / dist
            const ny = dy / dist
            const swirlSign = p.phase > Math.PI ? 1 : -1

            // Dispersión radial + remolino suave + estela direccional del movimiento del ratón
            fx += nx * strength * 3.85 - ny * strength * 1.15 * swirlSign + mouseVx * strength * 0.22
            fy += ny * strength * 3.85 + nx * strength * 1.15 * swirlSign + mouseVy * strength * 0.22
          }
        }

        // Retorno elástico limpio al glifo original
        fx += (tx - p.x) * 0.082
        fy += (ty - p.y) * 0.082

        p.vx = (p.vx + fx) * 0.855
        p.vy = (p.vy + fy) * 0.855
        p.x += p.vx
        p.y += p.vy

        const displacement = Math.hypot(p.x - p.hx, p.y - p.hy)
        const energy = Math.min(1, displacement / 12)

        if (!pointerInside && !p.ambient && energy < 0.03) {
          // En reposo completo solo flotan las motas ambiente para mantener nítido el título
          continue
        }

        let drawAlpha = p.baseAlpha
        let drawSize = p.size

        if (energy > 0.05) {
          drawAlpha = Math.min(0.98, p.baseAlpha + energy * 0.82)
          drawSize = p.size + energy * 0.72
          if (energy > 0.24 && energized.length < 64) {
            energized.push(p)
          }
        } else if (p.ambient) {
          const pulse = 0.5 + 0.5 * Math.sin(time * 1.7 + p.phase * 2.1)
          drawAlpha = p.baseAlpha * (0.45 + 0.65 * pulse)
        }

        if (useLighter) {
          ctx!.globalCompositeOperation = 'lighter'
        }

        // Halo suave pre-renderizado para partículas desplazadas (evita círculos sólidos toscos)
        if (energy > 0.2) {
          const sprite = glowSprites[p.spriteIndex]
          if (sprite) {
            const haloSize = drawSize * (5.2 + energy * 4.4)
            ctx!.globalAlpha = Math.min(0.75, energy * 0.68)
            ctx!.drawImage(sprite, p.x - haloSize * 0.5, p.y - haloSize * 0.5, haloSize, haloSize)
          }
        }

        // Núcleo fino y nítido
        ctx!.globalAlpha = 1
        ctx!.fillStyle = `rgba(${p.rgb[0]}, ${p.rgb[1]}, ${p.rgb[2]}, ${drawAlpha.toFixed(3)})`
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, drawSize, 0, Math.PI * 2)
        ctx!.fill()

        // Destello estelar fino en un pequeño porcentaje de motas muy activas
        if (p.sparkle && energy > 0.48) {
          const ray = drawSize * (2.8 + energy * 2.2)
          ctx!.strokeStyle = `rgba(255, 255, 255, ${(energy * 0.65).toFixed(3)})`
          ctx!.lineWidth = 0.7
          ctx!.beginPath()
          ctx!.moveTo(p.x - ray, p.y)
          ctx!.lineTo(p.x + ray, p.y)
          ctx!.moveTo(p.x, p.y - ray)
          ctx!.lineTo(p.x, p.y + ray)
          ctx!.stroke()
        }

        if (useLighter) {
          ctx!.globalCompositeOperation = 'source-over'
        }
      }

      // Filamentos finos tipo constelación entre partículas cercanas con energía
      if (energized.length > 1) {
        const lineRgb = tone === 'light' ? '185, 214, 255' : '77, 107, 254'
        const maxDistSq = linkDistance * linkDistance
        ctx!.lineWidth = 0.55
        for (let i = 0; i < energized.length; i += 1) {
          const a = energized[i]!
          let links = 0
          for (let j = i + 1; j < energized.length && links < 2; j += 1) {
            const b = energized[j]!
            const dx = a.x - b.x
            const dy = a.y - b.y
            const distSq = dx * dx + dy * dy
            if (distSq < maxDistSq) {
              const dist = Math.sqrt(distSq)
              const alpha = (1 - dist / linkDistance) * (tone === 'light' ? 0.22 : 0.2)
              ctx!.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`
              ctx!.beginPath()
              ctx!.moveTo(a.x, a.y)
              ctx!.lineTo(b.x, b.y)
              ctx!.stroke()
              links += 1
            }
          }
        }
      }

      rafId = window.requestAnimationFrame(render)
    }

    function startLoop() {
      if (rafId || disposed || !inView || !visible || motionQuery?.matches) return
      rafId = window.requestAnimationFrame(render)
    }

    function stopLoop() {
      if (!rafId) return
      window.cancelAnimationFrame(rafId)
      rafId = 0
    }

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return
      const rect = wrapper!.getBoundingClientRect()
      const margin = 52
      const near =
        event.clientX >= rect.left - margin &&
        event.clientX <= rect.right + margin &&
        event.clientY >= rect.top - margin &&
        event.clientY <= rect.bottom + margin

      if (!near) {
        pointerInside = false
        targetX = -9999
        targetY = -9999
        smoothX = -9999
        smoothY = -9999
        setActive(false)
        return
      }

      const localX = event.clientX - rect.left
      const localY = event.clientY - rect.top
      const nextX = localX + PAD_X
      const nextY = localY + PAD_Y

      if (pointerInside) {
        mouseVx = Math.max(-18, Math.min(18, nextX - targetX))
        mouseVy = Math.max(-18, Math.min(18, nextY - targetY))
      }

      pointerInside = true
      targetX = nextX
      targetY = nextY

      const overText =
        event.clientX >= rect.left - 16 &&
        event.clientX <= rect.right + 16 &&
        event.clientY >= rect.top - 16 &&
        event.clientY <= rect.bottom + 16
      setActive(overText)
      startLoop()
    }

    function handlePointerLeave() {
      pointerInside = false
      targetX = -9999
      targetY = -9999
      smoothX = -9999
      smoothY = -9999
      setActive(false)
    }

    function handleVisibility() {
      visible = !document.hidden
      if (visible && inView) {
        startLoop()
      } else {
        stopLoop()
      }
    }

    function handleMotionChange(event: MediaQueryListEvent) {
      if (event.matches) {
        stopLoop()
        setActive(false)
        ctx!.clearRect(0, 0, cw, ch)
      } else {
        rebuild()
        startLoop()
      }
    }

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            rebuild()
          })
        : null

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              inView = Boolean(entry?.isIntersecting)
              if (inView && visible) {
                startLoop()
              } else {
                stopLoop()
              }
            },
            { rootMargin: '80px' },
          )
        : null

    const init = () => {
      if (disposed) return
      rebuild()
      startLoop()
    }

    if (document.fonts?.ready) {
      void document.fonts.ready.then(init)
    } else {
      init()
    }

    resizeObserver?.observe(textEl)
    intersectionObserver?.observe(wrapper)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerleave', handlePointerLeave)
    document.addEventListener('visibilitychange', handleVisibility)
    motionQuery?.addEventListener('change', handleMotionChange)

    return () => {
      disposed = true
      stopLoop()
      resizeObserver?.disconnect()
      intersectionObserver?.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', handlePointerLeave)
      document.removeEventListener('visibilitychange', handleVisibility)
      motionQuery?.removeEventListener('change', handleMotionChange)
    }
  }, [tone, density])

  return (
    <span ref={wrapperRef} className={cx('rs-particle-title', className)} data-active="false">
      <span ref={textRef} className="rs-particle-title-text">
        {children}
      </span>
      <canvas ref={canvasRef} aria-hidden="true" className="rs-particle-canvas" />
    </span>
  )
}
