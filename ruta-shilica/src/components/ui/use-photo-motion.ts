import { use, useEffect, useRef, useState } from 'react'

import { MiradorMotion } from '@/components/ui/mirador-motion-context'

export function usePhotoMotion() {
  const preference = use(MiradorMotion)
  const viewport = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(typeof IntersectionObserver === 'undefined')
  const enabled = Boolean(preference && !preference.saveData)

  useEffect(() => {
    const element = viewport.current
    if (!element || !enabled || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(element)
    return () => observer.disconnect()
  }, [enabled])

  return {
    viewport,
    enabled,
    running: Boolean(enabled && preference?.playing && preference.visible && inView),
    playing: preference?.playing ?? false,
    toggle: preference?.toggle,
  }
}
