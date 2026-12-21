import { useEffect, useRef, useState } from 'react'

import { usePhotoMotion } from '@/components/ui/use-photo-motion'

interface HeroTimelapseProps {
  /** Ruta del video local; se sirve desde `public/`. */
  readonly src: string
  /** Póster y respaldo estático para reduced-motion y Data Saver. */
  readonly poster: string
  readonly width: number
  readonly height: number
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Portada en video: timelapse del Mirador Cristo Redentor.
 *
 * Comparte la preferencia de movimiento del mirador (pausa, Data Saver,
 * pestaña oculta y fuera de pantalla). Con `prefers-reduced-motion` o
 * Data Saver se queda en el póster, sin descargar el video.
 */
export function HeroTimelapse({ src, poster, width, height }: HeroTimelapseProps) {
  const motion = usePhotoMotion()
  const video = useRef<HTMLVideoElement>(null)
  const [reduced, setReduced] = useState(prefersReducedMotion)
  const active = Boolean(motion.enabled && !reduced)
  const running = Boolean(active && motion.running)

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const element = video.current
    if (!element || !active) return
    if (motion.running) {
      void element.play().catch(() => undefined)
    } else {
      element.pause()
    }
  }, [active, motion.running])

  return (
    <div
      ref={motion.viewport}
      className="rs-timelapse"
      data-mode={active ? 'video' : 'poster'}
      data-running={running}
    >
      {active ? (
        <video
          ref={video}
          className="rs-timelapse-media"
          src={src}
          poster={poster}
          width={width}
          height={height}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        />
      ) : (
        <img
          className="rs-timelapse-media"
          src={poster}
          alt=""
          width={width}
          height={height}
          decoding="async"
          fetchPriority="high"
        />
      )}
    </div>
  )
}
