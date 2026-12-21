import { useEffect, useRef } from 'react'

import { cx } from '@/lib/format'

interface AtmosphericShaderProps {
  readonly variant?: 'hero' | 'atlas'
  readonly className?: string
}

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_mode;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = v_uv;
    float t = u_time * 0.085;
    vec2 drift = vec2(t * 0.65, -t * 0.25);
    vec2 pointer = (u_mouse - 0.5) * 0.25;

    float n1 = fbm(uv * 2.4 + drift + pointer * 0.35);
    float n2 = fbm(uv * 4.2 - drift * 0.7 + vec2(n1 * 0.85));
    float mist = smoothstep(0.28, 0.88, n1 * 0.58 + n2 * 0.42);

    vec3 deep = vec3(0.024, 0.114, 0.173);   // #061d2c noche andina
    vec3 sky = vec3(0.475, 0.737, 0.886);    // #79bce2 cielo shilico
    vec3 gold = vec3(0.929, 0.769, 0.467);   // #edc477 oro del carmen

    if (u_mode < 0.5) {
      float sunGlow = exp(-distance(uv, vec2(0.82, 0.78) + pointer * 0.15) * 2.7);
      float topMist = smoothstep(0.15, 0.95, uv.y) * mist;
      vec3 col = mix(deep, sky * 0.75, topMist * 0.48);
      col += gold * (sunGlow * 0.42 + mist * sunGlow * 0.24);
      float alpha = clamp(topMist * 0.32 + sunGlow * 0.22, 0.0, 0.48);
      gl_FragColor = vec4(col, alpha);
    } else {
      float rings = sin((n1 * 4.0 + length(uv - 0.52 - pointer * 0.2) * 8.0 - t * 2.0));
      float line = smoothstep(0.86, 0.99, rings);
      vec3 col = mix(deep, sky, mist * 0.45);
      col = mix(col, gold, line * 0.32);
      float alpha = clamp(mist * 0.35 + line * 0.18, 0.0, 0.45);
      gl_FragColor = vec4(col, alpha);
    }
  }
`

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

/**
 * Textura atmosférica GPU (WebGL GLSL) inspirada en la luz andina de Celendín.
 * Se suspende automáticamente fuera de pantalla, en pestañas ocultas, con Data Saver
 * y con `prefers-reduced-motion: reduce`.
 */
export function AtmosphericShader({ variant = 'hero', className }: AtmosphericShaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || typeof WebGLRenderingContext === 'undefined') return

    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (connection?.saveData) return

    let gl: WebGLRenderingContext | null = null
    try {
      gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' })
    } catch {
      return
    }
    if (!gl) return

    const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
    const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
    if (!vertex || !fragment) {
      if (vertex) gl.deleteShader(vertex)
      if (fragment) gl.deleteShader(fragment)
      return
    }

    const program = gl.createProgram()
    if (!program) {
      gl.deleteShader(vertex)
      gl.deleteShader(fragment)
      return
    }

    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      gl.deleteShader(vertex)
      gl.deleteShader(fragment)
      return
    }

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    )

    const posLoc = gl.getAttribLocation(program, 'a_pos')
    const timeLoc = gl.getUniformLocation(program, 'u_time')
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse')
    const modeLoc = gl.getUniformLocation(program, 'u_mode')

    let mouseX = 0.6
    let mouseY = 0.65
    let targetX = 0.6
    let targetY = 0.65
    let inView = true
    let visible = !document.hidden
    let rafId = 0
    const start = performance.now()
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    function resize() {
      if (!canvas || !gl) return
      const width = Math.max(1, Math.floor(canvas.clientWidth * 0.55))
      const height = Math.max(1, Math.floor(canvas.clientHeight * 0.55))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }
      gl.viewport(0, 0, width, height)
    }

    function drawFrame(now: number) {
      if (!gl) return
      resize()
      mouseX += (targetX - mouseX) * 0.06
      mouseY += (targetY - mouseY) * 0.06

      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.useProgram(program)
      gl.enableVertexAttribArray(posLoc)
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

      gl.uniform1f(timeLoc, (now - start) * 0.001)
      gl.uniform2f(mouseLoc, mouseX, mouseY)
      gl.uniform1f(modeLoc, variant === 'hero' ? 0.0 : 1.0)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    function loop(now: number) {
      if (!inView || !visible || motionQuery.matches) {
        rafId = 0
        return
      }
      drawFrame(now)
      rafId = window.requestAnimationFrame(loop)
    }

    function syncRunning() {
      if (motionQuery.matches) {
        if (rafId) {
          window.cancelAnimationFrame(rafId)
          rafId = 0
        }
        drawFrame(start)
        return
      }
      if (inView && visible && !rafId) {
        rafId = window.requestAnimationFrame(loop)
      } else if ((!inView || !visible) && rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const host = canvas.parentElement
    function handlePointer(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || !host) return
      const rect = host.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      targetX = (event.clientX - rect.left) / rect.width
      targetY = 1 - (event.clientY - rect.top) / rect.height
    }

    function handleVisibility() {
      visible = !document.hidden
      syncRunning()
    }

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(([entry]) => {
            inView = Boolean(entry?.isIntersecting)
            syncRunning()
          })
        : null

    observer?.observe(canvas)
    document.addEventListener('visibilitychange', handleVisibility)
    motionQuery.addEventListener('change', syncRunning)
    host?.addEventListener('pointermove', handlePointer, { passive: true })

    drawFrame(start)
    syncRunning()

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      observer?.disconnect()
      document.removeEventListener('visibilitychange', handleVisibility)
      motionQuery.removeEventListener('change', syncRunning)
      host?.removeEventListener('pointermove', handlePointer)
      gl?.deleteBuffer(buffer)
      gl?.deleteProgram(program)
      gl?.deleteShader(vertex)
      gl?.deleteShader(fragment)
    }
  }, [variant])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cx('pointer-events-none absolute inset-0 size-full', className)}
    />
  )
}
