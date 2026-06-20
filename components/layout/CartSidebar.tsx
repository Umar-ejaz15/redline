'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { ProductImage } from '@/components/ui/ProductImage'
import { formatPrice } from '@/lib/utils'
import { siteConfig } from '@/lib/data'

export function CartSidebar() {
  const { items, total, isOpen, closeCart, removeItem, updateQty } = useCart()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart()
    }
    if (isOpen) {
      document.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, closeCart])

  const shippingFlat = siteConfig.shippingFlat
  const freeThreshold = siteConfig.freeShippingThreshold
  const qualifiesFree = total >= freeThreshold
  const shipping = items.length === 0 ? 0 : qualifiesFree ? 0 : shippingFlat
  const estTotal = total + shipping

  return (
    <>
      <div
        className={`fixed inset-0 z-60 bg-ink/70 backdrop-blur-sm transition-base ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`fixed top-0 right-0 z-70 h-full w-full max-w-md bg-ink-2 flex flex-col shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-line">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display text-xl font-semibold text-fg">Your Cart</h2>
            {items.length > 0 && (
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-red text-white font-mono font-bold text-[10px]">
                {items.reduce((s, i) => s + i.quantity, 0)}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="w-10 h-10 flex items-center justify-center rounded-lg text-fg-dim hover:text-red hover:bg-red/5 transition-fast"
            aria-label="Close cart"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 overscroll-contain">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-16">
              <div className="w-20 h-20 rounded-full bg-ink-3 border border-line flex items-center justify-center">
                <svg width="32" height="36" viewBox="0 0 48 56" fill="none" className="text-fg-mute">
                  <path d="M14 18V14A10 10 0 0 1 34 14V18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <rect x="3" y="18" width="42" height="34" rx="2" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-fg mb-1">Your cart is empty</p>
                <p className="font-body text-sm text-fg-dim">Find your next pad</p>
              </div>
              <button
                onClick={closeCart}
                className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-red border-b border-red/60 pb-0.5 hover:text-red-bright transition-fast"
              >
                Browse Pads
              </button>
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-line/60">
              {items.map((item) => (
                <div key={`${item.product.id}-${item.size}`} className="flex gap-4 py-5 first:pt-1">
                  <Link
                    href={`/products/${item.product.slug}`}
                    onClick={closeCart}
                    className="w-20 aspect-4/3 shrink-0 overflow-hidden rounded-lg bg-ink-3 hover-zoom block border border-line"
                  >
                    <ProductImage
                      variant={item.product.imgVariant}
                      label={item.product.sku}
                      alt={item.product.name}
                      sizes="80px"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-fg-mute mb-0.5">
                      {item.product.category}
                    </p>
                    <Link
                      href={`/products/${item.product.slug}`}
                      onClick={closeCart}
                      className="font-body text-sm text-fg hover:text-red transition-fast leading-snug line-clamp-2 font-medium"
                    >
                      {item.product.name}
                    </Link>
                    {item.size && (
                      <span className="inline-block mt-1 bg-ink-3 text-fg-dim font-mono text-[9px] uppercase tracking-[0.15em] px-2 py-0.5 rounded border border-line">
                        Size {item.size}
                      </span>
                    )}

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-line rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQty(item.product.id, item.size, item.quantity - 1)}
                          className="w-9 h-9 flex items-center justify-center text-fg hover:bg-ink-3 transition-fast select-none"
                          aria-label="Decrease quantity"
                        >−</button>
                        <span className="w-9 text-center font-mono text-sm text-fg select-none">{item.quantity}</span>
                        <button
                          onClick={() => updateQty(item.product.id, item.size, item.quantity + 1)}
                          className="w-9 h-9 flex items-center justify-center text-fg hover:bg-ink-3 transition-fast select-none"
                          aria-label="Increase quantity"
                        >+</button>
                      </div>

                      <div className="text-right">
                        <p className="font-mono text-sm font-semibold text-fg">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                        <button
                          onClick={() => removeItem(item.product.id, item.size)}
                          className="font-mono text-[9px] uppercase tracking-[0.15em] text-fg-mute hover:text-red transition-fast mt-0.5"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-line px-5 pt-4 pb-6 space-y-4 bg-ink-3/40">
            {!qualifiesFree && (
              <div className="flex items-center gap-2 bg-red/8 border border-red/20 rounded-lg px-3 py-2">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-red shrink-0">
                  <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.3" />
                  <path d="M6 4v3M6 8.5v.3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
                <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-red">
                  Add {formatPrice(freeThreshold - total)} more for free shipping
                </p>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-fg-mute">Subtotal</span>
                <span className="font-mono text-sm text-fg">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-fg-mute">Shipping</span>
                <div className="text-right">
                  {qualifiesFree ? (
                    <span className="font-mono text-sm text-go">Free</span>
                  ) : (
                    <span className="font-mono text-sm text-fg">{formatPrice(shippingFlat)}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-3 border-t border-line">
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] font-semibold text-fg">Est. Total</span>
              <span className="font-display text-lg font-semibold text-fg">{formatPrice(estTotal)}</span>
            </div>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="flex items-center justify-center gap-2 w-full bg-red text-white font-mono text-xs font-semibold uppercase tracking-[0.18em] py-4 rounded-lg hover:bg-red-deep transition-fast"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
              Checkout
            </Link>

            <button
              onClick={closeCart}
              className="block w-full text-center font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute hover:text-fg transition-fast"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  )
}
