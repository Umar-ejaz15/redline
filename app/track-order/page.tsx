'use client'

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { getOrderByNumberAndEmail } from '@/lib/orders'
import type { Order } from '@/types'

const STATUS_STEPS = ['pending', 'confirmed', 'processing', 'shipped', 'delivered']

const STATUS_LABEL: Record<string, string> = {
  pending: 'Order Received',
  confirmed: 'Confirmed',
  processing: 'Processing',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
}

const STATUS_BADGE: Record<string, string> = {
  pending: 'bg-warn/15 text-warn border-warn/30',
  confirmed: 'bg-red/15 text-red border-red/30',
  processing: 'bg-go/15 text-go border-go/30',
  shipped: 'bg-go/15 text-go border-go/30',
  delivered: 'bg-go/20 text-go border-go/40',
  cancelled: 'bg-red/15 text-red border-red/30',
}

const STATUS_DESC: Record<string, string> = {
  pending: 'Your order has been received and is awaiting confirmation.',
  confirmed: 'Order confirmed. We are preparing it for dispatch.',
  processing: 'Your pad is being packed and labeled.',
  shipped: 'Your order is on its way. Tracking number below.',
  delivered: 'Delivered. Enjoy the new surface.',
  cancelled: 'This order has been cancelled. Reach the crew if you need help.',
}

function TrackOrderContent() {
  const searchParams = useSearchParams()
  const [orderNum, setOrderNum] = useState(searchParams.get('order') ?? '')
  const [email, setEmail] = useState(searchParams.get('email') ?? '')
  const [result, setResult] = useState<Order | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault()
    if (!orderNum.trim() || !email.trim()) return
    setLoading(true)
    setError('')
    setResult(null)
    setSearched(true)

    const found = getOrderByNumberAndEmail(orderNum, email)
    if (!found) {
      setError('No order found with those details. Check your order number and email.')
    } else {
      setResult(found)
    }
    setLoading(false)
  }

  const stepIndex = result ? STATUS_STEPS.indexOf(result.status) : -1
  const isFinal = result && ['cancelled'].includes(result.status)

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <p className="font-mono text-red text-[11px] tracking-[0.25em] uppercase mb-3">REDLINE</p>
        <h1 className="font-display text-4xl font-bold text-fg mb-3 tracking-[-0.02em]">Track Your Order</h1>
        <p className="font-body text-fg-dim text-sm leading-relaxed">
          Enter your order number and email to see the latest status.
        </p>
      </div>

      <div className="bg-ink-2 rounded-2xl border border-line p-6 sm:p-8 mb-6">
        <form onSubmit={handleTrack} className="flex flex-col gap-4">
          <div>
            <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute block mb-1.5">Order Number</label>
            <input
              type="text"
              value={orderNum}
              onChange={(e) => setOrderNum(e.target.value.toUpperCase())}
              placeholder="RL-XXXXX-XXX"
              required
              className="w-full border border-line bg-ink-3 text-fg font-mono text-sm focus:outline-none focus:border-red focus:ring-2 focus:ring-red/10 transition-fast px-4 py-3 rounded-lg placeholder:text-fg-mute"
            />
          </div>
          <div>
            <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute block mb-1.5">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="The email used at checkout"
              required
              className="w-full border border-line bg-ink-3 text-fg font-mono text-sm focus:outline-none focus:border-red focus:ring-2 focus:ring-red/10 transition-fast px-4 py-3 rounded-lg placeholder:text-fg-mute"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red text-white font-mono text-xs font-semibold uppercase tracking-[0.18em] py-3.5 rounded-xl hover:bg-red-deep transition-fast disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? (
              <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Searching…</>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <circle cx="8.5" cy="8.5" r="5.5"/><line x1="13.5" y1="13.5" x2="18" y2="18"/>
                </svg>
                Track Order
              </>
            )}
          </button>
        </form>
      </div>

      {searched && error && !loading && (
        <div className="bg-red/10 border border-red/30 rounded-2xl p-6 text-center mb-6">
          <p className="font-body text-sm text-red mb-4">{error}</p>
          <p className="font-body text-xs text-fg-mute">
            Your order number is on your confirmation page (e.g. RL-XXXXX-XXX).{' '}
            <Link href="/contact" className="text-red hover:underline">Contact the crew</Link> if you need help.
          </p>
        </div>
      )}

      {result && !loading && (
        <div className="flex flex-col gap-5">
          <div className="rounded-2xl border border-line bg-ink-2 p-6">
            <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute mb-1">Order</p>
                <p className="font-display text-2xl font-semibold text-fg">{result.orderNumber}</p>
                <p className="font-body text-xs text-fg-mute mt-1">
                  Placed {new Date(result.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              </div>
              <span className={`font-mono text-[10px] font-semibold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full border ${STATUS_BADGE[result.status] ?? STATUS_BADGE.confirmed}`}>
                {STATUS_LABEL[result.status] ?? result.status}
              </span>
            </div>
            <p className="font-body text-sm text-fg leading-relaxed bg-ink-3 rounded-xl px-4 py-3 border border-line">
              {STATUS_DESC[result.status] ?? 'Your order is being handled.'}
            </p>
          </div>

          {!isFinal && stepIndex >= 0 && (
            <div className="bg-ink-2 rounded-2xl border border-line p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute mb-5">Order Progress</p>
              <div className="flex items-center overflow-x-auto pb-1">
                {STATUS_STEPS.map((s, i) => (
                  <div key={s} className="flex items-center shrink-0">
                    <div className="flex flex-col items-center gap-1.5">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-fast border ${i < stepIndex ? 'bg-go text-ink border-go' : i === stepIndex ? 'bg-red text-white border-red ring-4 ring-red/15' : 'bg-ink-3 text-fg-mute border-line'}`}>
                        {i < stepIndex ? (
                          <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                            <path d="M2 7L5.5 10.5L12 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                          </svg>
                        ) : <span className="font-mono text-[10px] font-semibold">{i + 1}</span>}
                      </div>
                      <span className={`font-mono text-[9px] uppercase tracking-[0.12em] whitespace-nowrap ${i <= stepIndex ? 'text-fg font-semibold' : 'text-fg-mute'}`}>
                        {STATUS_LABEL[s]}
                      </span>
                    </div>
                    {i < STATUS_STEPS.length - 1 && (
                      <div className={`w-8 sm:w-14 h-px mx-1.5 mb-5 ${i < stepIndex ? 'bg-go' : 'bg-line'}`} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-ink-2 rounded-2xl border border-line overflow-hidden">
            <div className="px-6 py-4 border-b border-line">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] font-semibold text-fg">Items Ordered</p>
            </div>
            <div className="divide-y divide-line/60">
              {result.items.map((item, i) => (
                <div key={i} className="px-6 py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-body text-sm font-semibold text-fg">{item.product.name}</p>
                    <p className="font-mono text-xs text-fg-mute mt-0.5">
                      {item.size ? `Size ${item.size} · ` : ''}Qty {item.quantity}
                    </p>
                  </div>
                  <p className="font-mono text-sm font-semibold text-fg whitespace-nowrap">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
            <div className="px-6 py-4 border-t border-line bg-ink-3/50 flex flex-col gap-1.5">
              <div className="flex justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute">Shipping</span>
                <span className="font-mono text-sm text-fg">{result.shippingCost === 0 ? 'Free' : `$${result.shippingCost.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-line">
                <span className="font-mono text-xs uppercase tracking-[0.18em] font-semibold text-fg">Total</span>
                <span className="font-display text-lg font-semibold text-fg">${result.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="bg-ink-2 rounded-2xl border border-line p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute mb-3">Shipping Address</p>
            <p className="font-body text-sm text-fg font-semibold">{result.contact.firstName} {result.contact.lastName}</p>
            <p className="font-body text-sm text-fg-dim">{result.shipping.address}</p>
            <p className="font-body text-sm text-fg-dim">{result.shipping.city}, {result.shipping.province} {result.shipping.postal}</p>
          </div>

          <div className="text-center pt-2">
            <Link href="/shop" className="font-mono text-xs uppercase tracking-[0.18em] text-fg-mute hover:text-fg transition-fast">
              Continue Shopping →
            </Link>
          </div>
        </div>
      )}

      {!result && !loading && (
        <div className="text-center mt-6 flex flex-col gap-3">
          <p className="font-body text-xs text-fg-mute">
            Questions?{' '}
            <Link href="/contact" className="text-red hover:underline font-semibold">Contact the crew →</Link>
          </p>
        </div>
      )}
    </div>
  )
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-red border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <TrackOrderContent />
    </Suspense>
  )
}
