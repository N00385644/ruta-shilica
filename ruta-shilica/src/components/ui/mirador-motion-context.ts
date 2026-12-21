import { createContext } from 'react'

export const MiradorMotion = createContext<{
  readonly playing: boolean
  readonly saveData: boolean
  readonly visible: boolean
  readonly toggle: () => void
} | null>(null)
