'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { ProductImage } from '@/components/ui/ProductImage'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/lib/utils'
import { siteConfig } from '@/lib/data'

export default function CartPage() {
  const { items, total, removeItem, updateQty } = useCart()
  const [promo, setPromo] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)

  const handlePromo = (e: { preventDefault(): void }) => {
    e.preventDefault()
    if (promo.trim()) setPromoApplied(true)
  }

  const qualifiesFree = total >= siteConfig.freeShippingThreshold
  const shipping = items.length === 0 ? 0 : qualifiesFree ? 0 : siteConfig.shippingFlat
  const discountedTotal = promoApplied ? Math.floor(total * 0.9) : total
  const grandTotal = discountedTotal + shipping

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 flex flex-col items-center justify-center text-center gap-5">
        <div className="w-20 h-20 rounded-full border border-line flex items-center justify-center text-fg-mute mb-2">
          <svg width="32" height="36" viewBox="0 0 48 56" fill="none">
            <path d="M14 18V14A10 10 0 0 1 34 14V18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <rect x="3" y="18" width="42" height="34" rx="2" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
        </div>
        <p className="font-mono text-red text-[11px] tracking-[0.25em] uppercase">Your Cart</p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-fg">Your cart is empty</h1>
        <p className="font-body text-fg-dim text-sm max-w-sm">Find the pad that matches how you aim.</p>
        <Button href="/shop" variant="primary" size="lg">Browse Pads</Button>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-20">
      <Breadcrumb items={[{ label: 'Shop', href: '/shop' }, { label: 'Cart' }]} />

      <div className="mt-8 mb-10 border-b border-line pb-5 flex items-baseline justify-between">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-fg tracking-[-0.02em]">Shopping Cart</h1>
        <span className="font-mono text-fg-mute text-xs uppercase tracking-[0.15em]">{items.length} {items.length === 1 ? 'Item' : 'Items'}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10 items-start">

        {/* Items */}
        <div className="flex flex-col divide-y divide-line">
          {items.map((item) => (
            <div key={`${item.product.id}-${item.size}`} className="flex gap-5 py-6">
              <div className="w-28 aspect-4/3 shrink-0 overflow-hidden rounded-lg bg-ink-3 border border-line">
                <ProductImage variant={item.product.imgVariant} label={item.product.sku} alt={item.product.name} sizes="112px" />
              </div>

              <div className="flex-1 flex flex-col gap-1 min-w-0">
                <Link href={`/products/${item.product.slug}`} className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute hover:text-red transition-fast">
                  {item.product.category}
                </Link>
                <Link href={`/products/${item.product.slug}`} className="font-display text-base font-semibold text-fg hover:text-red transition-fast leading-snug">
                  {item.product.name}
                </Link>
                {item.size && (
                  <span className="inline-block bg-ink-3 text-fg-dim font-mono text-[9px] uppercase tracking-[0.15em] w-fit px-2 py-0.5 rounded border border-line mt-0.5">
                    Size {item.size}
                  </span>
                )}
                <p className="font-mono text-red font-semibold mt-1">{formatPrice(item.product.price)}</p>

                <div className="flex items-center gap-4 mt-3 flex-wrap">
                  <div className="flex items-center border border-line rounded-lg overflow-hidden">
                    <button onClick={() => updateQty(item.product.id, item.size, item.quantity - 1)} className="w-10 h-10 flex items-center justify-center text-fg hover:bg-ink-3 transition-fast select-none">−</button>
                    <span className="w-10 text-center font-mono text-sm text-fg select-none">{item.quantity}</span>
                    <button onClick={() => updateQty(item.product.id, item.size, item.quantity + 1)} className="w-10 h-10 flex items-center justify-center text-fg hover:bg-ink-3 transition-fast select-none">+</button>
                  </div>
                  <button onClick={() => removeItem(item.product.id, item.size)} className="font-mono text-[10px] uppercase tracking-[0.15em] text-fg-mute hover:text-red transition-fast">Remove</button>
                </div>
              </div>

              <div className="text-right shrink-0">
                <p className="font-mono text-fg font-semibold">{formatPrice(item.product.price * item.quantity)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:sticky lg:top-24 bg-ink-2 rounded-2xl border border-line p-7">
          <h2 className="font-display text-xl font-semibold text-fg mb-6">Order Summary</h2>

          <div className="flex flex-col gap-3 mb-5">
            <div className="flex justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-fg-mute">Subtotal</span>
              <span className="font-mono text-sm text-fg">{formatPrice(total)}</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-fg-mute">Shipping</span>
              <div className="text-right">
                {qualifiesFree ? (
                  <span className="font-mono text-sm text-go">Free</span>
                ) : (
                  <>
                    <span className="font-mono text-sm text-fg block">{formatPrice(siteConfig.shippingFlat)}</span>
                    <span className="font-mono text-[9px] text-red uppercase tracking-[0.12em]">Free over ${siteConfig.freeShippingThreshold}</span>
                  </>
                )}
              </div>
            </div>
            {promoApplied && (
              <div className="flex justify-between text-red">
                <span className="font-mono text-xs uppercase tracking-[0.15em]">Discount (10%)</span>
                <span className="font-mono text-sm">−{formatPrice(Math.floor(total * 0.1))}</span>
              </div>
            )}
          </div>

          <div className="border-t border-line pt-4 mb-6">
            <div className="flex justify-between items-baseline">
              <span className="font-mono text-xs uppercase tracking-[0.15em] font-semibold text-fg">Total</span>
              <span className="font-display text-xl font-semibold text-fg">{formatPrice(grandTotal)}</span>
            </div>
          </div>

          <form onSubmit={handlePromo} className="flex mb-6 rounded-lg overflow-hidden border border-line">
            <input
              type="text"
              value={promo}
              onChange={(e) => setPromo(e.target.value)}
              placeholder="Promo code"
              className="flex-1 bg-ink-3 text-fg font-mono text-sm focus:outline-none focus:border-red px-3 py-2.5 placeholder:text-fg-mute"
            />
            <button type="submit" className="bg-ink-3 text-fg font-mono text-[10px] uppercase tracking-[0.15em] hover:bg-ink hover:text-red transition-fast px-4 border-l border-line">
              Apply
            </button>
          </form>

          <Link
            href="/checkout"
            className="block w-full text-center bg-red text-white font-mono text-xs font-semibold uppercase tracking-[0.18em] py-4 rounded-lg hover:bg-red-deep transition-fast"
          >
            Proceed to Checkout
          </Link>

          <div className="mt-4 text-center">
            <Link href="/shop" className="font-mono text-[10px] uppercase tracking-[0.15em] text-fg-mute hover:text-fg transition-fast">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
