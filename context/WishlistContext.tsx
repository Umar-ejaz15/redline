'use client'

import { useWishlistStore } from '@/store/wishlistStore'
import { useUIStore } from '@/store/uiStore'
import type { WishlistItem, Product } from '@/types'

export type { WishlistItem }

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

export function useWishlist() {
  const items         = useWishlistStore((s) => s.items)
  const _toggleItem   = useWishlistStore((s) => s.toggleItem)
  const clearWishlist = useWishlistStore((s) => s.clearWishlist)
  const addToast      = useUIStore((s) => s.addToast)

  const count   = items.length
  const hasItem = (productId: string) => items.some((i) => i.productId === productId)

  const toggleItem = (product: Product) => {
    const alreadyIn = hasItem(product.id)
    _toggleItem(product)
    addToast(
      alreadyIn ? 'Removed from wishlist' : 'Added to wishlist',
      alreadyIn ? 'info' : 'success',
      product.name
    )
  }

  return { items, count, toggleItem, hasItem, clearWishlist }
}
