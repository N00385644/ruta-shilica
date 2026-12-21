import { QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'motion/react'

import { MiradorMotionProvider } from '@/components/ui/mirador-motion'
import { SeasonThemeProvider } from '@/app/season-theme'
import { queryClient } from '@/lib/query-client'

export function AppProviders({ children }: { readonly children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <QueryClientProvider client={queryClient}>
        <SeasonThemeProvider>
          <MiradorMotionProvider>{children}</MiradorMotionProvider>
        </SeasonThemeProvider>
      </QueryClientProvider>
    </MotionConfig>
  )
}
