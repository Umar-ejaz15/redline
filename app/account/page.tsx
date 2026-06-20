'use client'

import { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { useWishlist } from '@/context/WishlistContext'
import { getAllOrders } from '@/lib/orders'
import type { Order } from '@/types'

const subscribe = () => () => {}
const getOrdersClient = () => getAllOrders()
const getOrdersServer = (): Order[] => []

const STATUS_LABEL: Record<string, string> = {
  pending: 'Received',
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

export default function AccountPage() {
  const { count: wishlistCount } = useWishlist()
  const orders = useSyncExternalStore(subscribe, getOrdersClient, getOrdersServer)
  const mounted = useSyncExternalStore(subscribe, () => true, () => false)

  if (!mounted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-red border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-10">
        <p className="font-mono text-red text-[11px] tracking-[0.25em] uppercase mb-1">My Account</p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-fg tracking-[-0.02em]">Your desk, your orders</h1>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
        <Link href="/track-order" className="group bg-ink-2 border border-line rounded-2xl p-6 hover:border-red transition-fast">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-red/10 flex items-center justify-center text-red">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
                <rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/>
              </svg>
            </div>
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-fg">Track an Order</p>
              <p className="font-body text-fg-mute text-xs mt-0.5">By order number + email</p>
            </div>
          </div>
        </Link>

        <Link href="/wishlist" className="group bg-ink-2 border border-line rounded-2xl p-6 hover:border-red transition-fast">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-red/10 flex items-center justify-center text-red">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21C12 21 4 16 4 9.5A5 5 0 0 1 12 6a5 5 0 0 1 8 3.5C20 16 12 21 12 21Z"/>
              </svg>
            </div>
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-fg">Wishlist</p>
              <p className="font-body text-fg-mute text-xs mt-0.5">{wishlistCount} saved</p>
            </div>
          </div>
        </Link>

        <Link href="/shop" className="group bg-ink-2 border border-line rounded-2xl p-6 hover:border-red transition-fast">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-red/10 flex items-center justify-center text-red">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
                <line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
            </div>
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-fg">Shop Pads</p>
              <p className="font-body text-fg-mute text-xs mt-0.5">Browse the lineup</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Orders */}
      <div className="flex items-end justify-between mb-6">
        <h2 className="font-display text-2xl font-bold text-fg">Recent Orders</h2>
        {orders.length > 0 && (
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute">{orders.length} on this device</span>
        )}
      </div>

      {orders.length === 0 ? (
        <div className="bg-ink-2 border border-line rounded-2xl p-10 text-center">
          <div className="w-14 h-14 rounded-full bg-ink-3 border border-line flex items-center justify-center text-fg-mute mx-auto mb-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
              <rect x="9" y="3" width="6" height="4" rx="1"/>
            </svg>
          </div>
          <p className="font-display text-lg font-semibold text-fg mb-1">No orders yet</p>
          <p className="font-body text-fg-dim text-sm mb-6">Orders you place on this device show up here.</p>
          <Link href="/shop" className="font-mono text-xs uppercase tracking-[0.18em] bg-red text-white px-7 py-3.5 rounded-xl hover:bg-red-deep transition-fast inline-block">
            Browse Pads
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((o) => (
            <div key={o.orderNumber} className="bg-ink-2 border border-line rounded-2xl p-6">
              <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
                <div>
                  <p className="font-display text-lg font-semibold text-fg">{o.orderNumber}</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute mt-0.5">
                    {new Date(o.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })} · {o.items.length} item{o.items.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <span className={`font-mono text-[10px] font-semibold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full border ${STATUS_BADGE[o.status] ?? STATUS_BADGE.confirmed}`}>
                  {STATUS_LABEL[o.status] ?? o.status}
                </span>
              </div>

              <div className="flex flex-col gap-2 mb-4">
                {o.items.map((item, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="font-body text-fg-dim">{item.product.name}{item.size ? ` · ${item.size}` : ''} × {item.quantity}</span>
                    <span className="font-mono text-fg">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-line">
                <span className="font-display text-lg font-semibold text-fg">${o.total.toFixed(2)}</span>
                <Link
                  href={`/track-order?order=${encodeURIComponent(o.orderNumber)}&email=${encodeURIComponent(o.contact.email)}`}
                  className="font-mono text-[10px] uppercase tracking-[0.18em] text-red hover:text-red-bright transition-fast"
                >
                  Track →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
