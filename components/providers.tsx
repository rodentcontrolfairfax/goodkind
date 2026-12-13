'use client'

import type { ReactNode } from 'react'
import { StoreProvider } from '@/components/store-context'

export function Providers({ children }: { children: ReactNode }) {
  return <StoreProvider>{children}</StoreProvider>
}
