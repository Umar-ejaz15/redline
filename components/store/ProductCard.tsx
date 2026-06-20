'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useWishlist } from '@/context/WishlistContext'
import { useCart } from '@/context/CartContext'
import { ProductImage } from '@/components/ui/ProductImage'
import { formatPrice, discountPct } from '@/lib/utils'
import type { Product } from '@/types'

export function ProductCard({ product }: { product: Product }) {
  const { toggleItem, hasItem } = useWishlist()
  const { addItem } = useCart()
  const isWishlisted = hasItem(product.id)
  const [adding, setAdding] = useState(false)
  const discount = discountPct(product.price, product.originalPrice)

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (adding) return
    setAdding(true)
    addItem(product, product.sizes[0])
    setTimeout(() => setAdding(false), 1200)
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleItem(product)
  }

  return (
    <Link href={`/products/${product.slug}`} className="group block cursor-pointer">

      {/* Image */}
      <div
        className="relative overflow-hidden rounded-xl bg-ink-3 border border-line group-hover:border-red/50 transition-base"
        style={{ aspectRatio: '4/3' }}
      >
        <div className="w-full h-full transition-mota ease-out group-hover:scale-[1.04]">
          <ProductImage variant={product.imgVariant} label={product.sku} alt={product.name} />
        </div>

        {/* Badges — top left */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isNew && (
            <span className="inline-block bg-red text-white font-mono font-semibold px-2 py-0.5 rounded text-[9px] tracking-[0.15em] uppercase">
              New
            </span>
          )}
          {product.isRestocked && (
            <span className="inline-block bg-go text-ink font-mono font-semibold px-2 py-0.5 rounded text-[9px] tracking-[0.15em] uppercase">
              Restock
            </span>
          )}
          {discount && (
            <span className="inline-block bg-red-deep text-white font-mono font-semibold px-2 py-0.5 rounded text-[9px] tracking-[0.15em] uppercase">
              −{discount}%
            </span>
          )}
        </div>

        {/* Wishlist — top right */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 z-10 w-10 h-10 flex items-center justify-center rounded-full transition-base border ${
            isWishlisted
              ? 'bg-red border-red text-white'
              : 'bg-ink/70 backdrop-blur-sm border-line text-fg hover:border-red hover:text-red'
          }`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg width="14" height="14" viewBox="0 0 18 18" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
            <path d="M9 15S2 10.5 2 5.8A3.8 3.8 0 0 1 9 4.4 3.8 3.8 0 0 1 16 5.8C16 10.5 9 15 9 15Z" />
          </svg>
        </button>

        {/* Quick Add — slides up on hover (desktop), always visible on mobile */}
        <div className="absolute inset-x-0 bottom-0 translate-y-0 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-300 ease-out z-10">
          <button
            onClick={handleQuickAdd}
            className={`w-full text-white font-mono font-semibold py-3.5 transition-fast text-[11px] uppercase tracking-[0.18em] flex items-center justify-center gap-2 ${
              adding ? 'bg-go text-ink' : 'bg-ink/95 backdrop-blur-sm hover:bg-red'
            }`}
          >
            {adding ? (
              <>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M2 6.5L5 9.5L11 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Added
              </>
            ) : (
              <>
                <svg width="13" height="13" viewBox="0 0 20 22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M6 8V5a4 4 0 0 1 8 0v3"/><rect x="2" y="8" width="16" height="13" rx="1.5"/>
                </svg>
                Quick Add
              </>
            )}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="pt-4 pb-1">
        <p className="font-mono text-[10px] text-fg-mute uppercase tracking-[0.18em] mb-1.5">
          {product.surface} · {product.thickness}
        </p>
        <h3 className="font-display font-semibold text-fg leading-snug mb-2 text-[15px] group-hover:text-red transition-fast line-clamp-2">
          {product.name}
        </h3>

        <div className="flex items-baseline gap-2">
          <span className="font-mono font-semibold text-red text-base">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="font-mono text-fg-mute line-through text-sm">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        <div className="flex flex-wrap gap-1 mt-2.5">
          {product.sizes.slice(0, 5).map((s) => (
            <span
              key={s}
              className="font-mono text-[9px] uppercase tracking-[0.1em] text-fg-dim border border-line px-1.5 py-0.5 rounded"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
