import { render } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'motion/react'
import { MemoryRouter } from 'react-router'

import { SeasonThemeProvider } from '@/app/season-theme'

export function renderWithProviders(
  ui: React.ReactNode,
  { route = '/' }: { readonly route?: string } = {},
) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  })

  return render(
    <MotionConfig reducedMotion="user">
      <QueryClientProvider client={queryClient}>
        <SeasonThemeProvider>
          <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
        </SeasonThemeProvider>
      </QueryClientProvider>
    </MotionConfig>,
  )
}
