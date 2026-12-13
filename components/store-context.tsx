'use client'
import { createContext, useContext } from 'react'
import type { ReactNode } from 'react'
import { products } from '@/lib/products'
import type { Product } from '@/lib/products'
export type { Product }
const StoreContext = createContext<{ products: Product[] }>({ products })
export function StoreProvider({ children }: { children: ReactNode }) {
  return <StoreContext.Provider value={{ products }}>{children}</StoreContext.Provider>
}
export function useStore() { return useContext(StoreContext) }
