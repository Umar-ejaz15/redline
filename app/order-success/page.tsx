'use client'

import { Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { getOrderByNumber } from '@/lib/orders'

function OrderSuccessContent() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get('order') ?? '—'
  const email = searchParams.get('email') ?? ''
  const order = getOrderByNumber(orderNumber)

  const trackUrl = `/track-order?order=${encodeURIComponent(orderNumber)}&email=${encodeURIComponent(email)}`

  return (
    <div className="max-w-lg mx-auto px-4 py-20 flex flex-col items-center text-center">

      <div className="w-20 h-20 rounded-full border-2 border-red/50 flex items-center justify-center mb-7 bg-red/5">
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none" className="text-red">
          <path d="M8 20L16 28L32 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <p className="font-mono text-red text-[11px] tracking-[0.25em] uppercase mb-3">Order Confirmed</p>

      <h1 className="font-display text-3xl md:text-4xl font-bold text-fg leading-tight mb-3 tracking-[-0.02em]">
        The pad is on its way.
      </h1>

      <p className="font-body text-fg-dim text-sm mb-8 leading-relaxed max-w-sm">
        Your order has been received. We dispatch within 24 hours — you will get a tracking number once it ships.
      </p>

      <div className="bg-ink-2 border border-line rounded-2xl px-8 py-5 mb-6 w-full">
        <p className="font-mono text-fg-mute text-[10px] tracking-[0.2em] uppercase mb-2">Order Number</p>
        <p className="font-display text-3xl font-semibold text-fg select-all">{orderNumber}</p>
        <p className="font-body text-xs text-fg-mute mt-2">Save this to track your order</p>
      </div>

      <div className="flex items-center gap-6 mb-8 flex-wrap justify-center">
        <div className="flex items-center gap-2 text-fg-dim">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
          </svg>
          <span className="font-mono text-xs uppercase tracking-[0.12em]">3–5 business days</span>
        </div>
        <div className="flex items-center gap-2 text-fg-dim">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.72 12a19.79 19.79 0 0 1-3-8.6A2 2 0 0 1 3.77 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          <span className="font-mono text-xs uppercase tracking-[0.12em]">Confirmation sent to {email || 'your email'}</span>
        </div>
      </div>

      {order && (
        <div className="w-full bg-ink-2 border border-line rounded-2xl p-5 mb-6 text-left">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute mb-3">Summary</p>
          <div className="flex flex-col gap-2">
            {order.items.map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="font-body text-fg">{item.product.name}{item.size ? ` · ${item.size}` : ''} × {item.quantity}</span>
                <span className="font-mono text-fg">${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between pt-3 mt-3 border-t border-line">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] font-semibold text-fg">Total</span>
            <span className="font-display text-lg font-semibold text-fg">${order.total.toFixed(2)}</span>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 w-full mb-6">
        <Link href={trackUrl}
          className="flex-1 inline-flex items-center justify-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] bg-red text-white hover:bg-red-deep transition-fast px-6 py-4 rounded-xl">
          <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <circle cx="8.5" cy="8.5" r="5.5"/><line x1="13.5" y1="13.5" x2="18" y2="18"/>
          </svg>
          Track This Order
        </Link>
        <Link href="/shop"
          className="flex-1 inline-flex items-center justify-center font-mono text-xs font-semibold uppercase tracking-[0.18em] border border-line text-fg hover:border-red transition-fast px-6 py-4 rounded-xl">
          Continue Shopping
        </Link>
      </div>

      <div className="w-full bg-red/8 border border-red/20 rounded-2xl p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-red mb-2 font-semibold">30-Day Glide Guarantee</p>
        <p className="font-body text-sm text-fg leading-relaxed">
          Try the pad for 30 days. If it does not feel right, send it back for a full refund.
        </p>
      </div>
    </div>
  )
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-red border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <OrderSuccessContent />
    </Suspense>
  )
}
