import { useEffect, useState } from 'react'

import { MiradorMotion } from '@/components/ui/mirador-motion-context'

type Connection = EventTarget & { readonly saveData?: boolean }

export function MiradorMotionProvider({ children }: { readonly children: React.ReactNode }) {
  const connection = (navigator as Navigator & { connection?: Connection }).connection
  const [playing, setPlaying] = useState(true)
  const [saveData, setSaveData] = useState(() => Boolean(connection?.saveData))
  const [visible, setVisible] = useState(() => !document.hidden)

  useEffect(() => {
    const updateVisibility = () => setVisible(!document.hidden)
    const updateConnection = () => setSaveData(Boolean(connection?.saveData))
    document.addEventListener('visibilitychange', updateVisibility)
    connection?.addEventListener('change', updateConnection)
    return () => {
      document.removeEventListener('visibilitychange', updateVisibility)
      connection?.removeEventListener('change', updateConnection)
    }
  }, [connection])

  return (
    <MiradorMotion.Provider
      value={{ playing, saveData, visible, toggle: () => setPlaying((current) => !current) }}
    >
      {children}
    </MiradorMotion.Provider>
  )
}
