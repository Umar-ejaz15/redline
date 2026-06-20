'use client'

import { useEffect, useState } from 'react'
import { useCart } from '@/context/CartContext'
import { useWishlist } from '@/context/WishlistContext'
import { SpecGuide } from '@/components/store/SpecGuide'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/types'

export function ProductActions({ product }: { product: Product }) {
  const { addItem } = useCart()
  const { toggleItem, hasItem } = useWishlist()
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] ?? '')
  const [qty, setQty] = useState(1)
  const [openAccordion, setOpenAccordion] = useState<string | null>('description')
  const [specOpen, setSpecOpen] = useState(false)
  const isWishlisted = hasItem(product.id)

  useEffect(() => {
    if (!specOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSpecOpen(false) }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [specOpen])

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addItem(product, selectedSize)
  }

  const specRows: [string, string][] = [
    ['Dimensions', product.dimensions],
    ['Thickness',  product.thickness],
    ['Weave',      product.weave],
    ['Base',       product.base],
    ['Surface',    product.surface],
    ['Weight',     product.weight ?? '—'],
    ['Color',      product.color ?? '—'],
  ]

  const accordions = [
    {
      id: 'description',
      label: 'Description',
      content: product.description,
    },
    {
      id: 'specs',
      label: 'Specs & Materials',
      custom: (
        <div className="flex flex-col gap-px bg-line rounded-lg overflow-hidden border border-line">
          {specRows.map(([k, v]) => (
            <div key={k} className="flex justify-between bg-ink-3 px-4 py-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute">{k}</span>
              <span className="font-mono text-sm text-fg font-medium text-right">{v}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'shipping',
      label: 'Shipping & Returns',
      content: 'Ships within 24 hours. Free U.S. shipping on orders over $35. Delivery in 3–5 business days.\n\n30-day glide guarantee: try the pad for 30 days. If it does not feel right, send it back for a full refund — no questions, no restocking fee.',
    },
  ]

  return (
    <div className="flex flex-col gap-6">

      {/* Size selector */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-fg font-semibold">Select Size</span>
          <button
            type="button"
            onClick={() => setSpecOpen(true)}
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-red hover:text-red-bright transition-fast underline-offset-2 hover:underline"
          >
            Size & Thickness Guide
          </button>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`py-3 text-center font-mono text-[11px] font-semibold border rounded-lg transition-fast ${
                selectedSize === size
                  ? 'border-red bg-red text-white'
                  : 'border-line text-fg hover:border-red'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-fg font-semibold block mb-3">Quantity</span>
        <div className="flex items-center border border-line rounded-lg overflow-hidden w-fit">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-10 h-10 flex items-center justify-center text-fg hover:bg-ink-3 transition-fast select-none" aria-label="Decrease">−</button>
          <span className="w-10 text-center font-mono text-sm text-fg select-none">{qty}</span>
          <button onClick={() => setQty((q) => q + 1)} className="w-10 h-10 flex items-center justify-center text-fg hover:bg-ink-3 transition-fast select-none" aria-label="Increase">+</button>
        </div>
      </div>

      {/* CTAs */}
      <div className="flex flex-col gap-2.5">
        <button
          onClick={handleAddToCart}
          className="w-full bg-red text-white font-mono text-xs font-semibold uppercase tracking-[0.18em] py-4 rounded-lg hover:bg-red-deep transition-fast flex items-center justify-center gap-2"
        >
          <svg width="14" height="14" viewBox="0 0 20 22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M6 8V5a4 4 0 0 1 8 0v3"/><rect x="2" y="8" width="16" height="13" rx="1.5"/>
          </svg>
          Add to Cart · {formatPrice(product.price * qty)}
        </button>
        <button
          onClick={() => toggleItem(product)}
          className={`w-full border font-mono text-xs font-semibold uppercase tracking-[0.18em] py-4 rounded-lg transition-fast flex items-center justify-center gap-2 ${
            isWishlisted
              ? 'bg-ink-3 text-red border-red'
              : 'bg-transparent text-fg border-line hover:border-red hover:text-red'
          }`}
        >
          <svg width="13" height="13" viewBox="0 0 18 18" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
            <path d="M9 15S2 10.5 2 5.5A3.5 3.5 0 0 1 9 4.2 3.5 3.5 0 0 1 16 5.5C16 10.5 9 15 9 15Z"/>
          </svg>
          {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
        </button>
      </div>

      {/* Accordions */}
      <div className="mt-1 border-t border-line">
        {accordions.map((acc) => (
          <div key={acc.id} className="border-b border-line">
            <button
              onClick={() => setOpenAccordion(openAccordion === acc.id ? null : acc.id)}
              className="flex items-center justify-between w-full py-4 text-left"
            >
              <span className="font-mono text-xs uppercase tracking-[0.18em] font-semibold text-fg">{acc.label}</span>
              <span className="text-fg font-mono text-lg leading-none transition-transform duration-200" style={{ transform: openAccordion === acc.id ? 'rotate(45deg)' : 'rotate(0deg)' }}>+</span>
            </button>
            {openAccordion === acc.id && (
              <div className="pb-5">
                {acc.custom ? (
                  acc.custom
                ) : (
                  <p className="font-body text-fg-dim text-sm leading-relaxed whitespace-pre-line">{acc.content}</p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Spec guide modal */}
      {specOpen && (
        <div
          className="fixed inset-0 z-60 flex items-end sm:items-center justify-center bg-ink/70 backdrop-blur-sm p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Size and thickness guide"
          onClick={() => setSpecOpen(false)}
        >
          <div
            className="bg-ink-2 w-full sm:max-w-2xl sm:rounded-2xl rounded-t-2xl shadow-2xl max-h-[90vh] overflow-y-auto border border-line"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-ink-2 border-b border-line px-5 sm:px-7 py-4 flex items-center justify-between">
              <div>
                <p className="font-mono text-red uppercase text-[10px] font-semibold tracking-[0.2em]">Reference</p>
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-fg">Size & Thickness Guide</h2>
              </div>
              <button
                type="button"
                onClick={() => setSpecOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full text-fg-dim hover:bg-ink-3 transition-fast"
                aria-label="Close guide"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            <div className="px-5 sm:px-7 py-5">
              <p className="font-body text-fg-dim text-xs sm:text-sm mb-5 leading-relaxed">
                Dimensions are measured edge to edge in millimeters. Pick a thickness based on how much cushion you want under your wrist.
              </p>
              <SpecGuide />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
