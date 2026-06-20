'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { ProductImage } from '@/components/ui/ProductImage'
import { Wordmark } from '@/components/layout/Header'
import { formatPrice, orderNumber } from '@/lib/utils'
import { siteConfig } from '@/lib/data'
import { saveOrder } from '@/lib/orders'
import type { CartItem, Order } from '@/types'

type PaymentMethod = 'card' | 'paypal' | 'applepay'

const inp = 'w-full bg-ink-3 border border-line text-fg font-body text-sm placeholder:text-fg-mute focus:outline-none focus:border-red focus:ring-2 focus:ring-red/10 transition-fast px-4 py-3 rounded-xl'
const inpErr = 'border-red/60 bg-red/5'
const lbl = 'font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute block mb-1.5'
const errCls = 'font-body text-[11px] text-red mt-1 flex items-center gap-1'

interface FormErrors { [k: string]: string }

function SectionTitle({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-red">{n}</span>
      <h2 className="font-display text-lg font-semibold text-fg">{children}</h2>
    </div>
  )
}

export function CheckoutClient() {
  const router = useRouter()
  const { items, total, clearCart } = useCart()

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('')
  const [zip, setZip] = useState('')
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '' })
  const [method, setMethod] = useState<PaymentMethod | null>(null)
  const [errors, setErrors] = useState<FormErrors>({})
  const [placing, setPlacing] = useState(false)

  const qualifiesFree = total >= siteConfig.freeShippingThreshold
  const shipping = items.length === 0 ? 0 : qualifiesFree ? 0 : siteConfig.shippingFlat
  const grandTotal = total + shipping

  const clr = (k: string) => setErrors((p) => ({ ...p, [k]: '' }))

  const validate = () => {
    const e: FormErrors = {}
    if (!firstName.trim()) e.firstName = 'Required'
    if (!lastName.trim()) e.lastName = 'Required'
    if (!email.trim()) e.email = 'Required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email'
    if (!phone.trim()) e.phone = 'Required'
    if (!address.trim()) e.address = 'Required'
    if (!city.trim()) e.city = 'Required'
    if (!state.trim()) e.state = 'Required'
    if (!zip.trim()) e.zip = 'Required'
    if (!method) e.method = 'Choose a payment method'
    if (method === 'card') {
      if (card.number.replace(/\s/g, '').length < 12) e.cardNumber = 'Enter a valid card number'
      if (!/^\d{2}\s*\/\s*\d{2}$/.test(card.expiry)) e.cardExpiry = 'MM / YY'
      if (card.cvc.length < 3) e.cardCvc = '3 digits'
    }
    setErrors(e)
    if (Object.keys(e).length) {
      document.querySelector('[data-err]')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
    return !Object.keys(e).length
  }

  const placeOrder = () => {
    if (!validate()) return
    setPlacing(true)

    const order: Order = {
      orderNumber: orderNumber(),
      contact: { firstName, lastName, email, phone },
      shipping: { address, city, province: state, postal: zip },
      paymentMethod: method as string,
      items: items.map((item: CartItem) => ({
        product: { id: item.product.id, name: item.product.name, slug: item.product.slug, sku: item.product.sku, price: item.product.price },
        quantity: item.quantity,
        size: item.size ?? null,
      })),
      subtotal: total,
      shippingCost: shipping,
      total: grandTotal,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    }

    try {
      saveOrder(order)
      clearCart()
      router.push(`/order-success?order=${encodeURIComponent(order.orderNumber)}&email=${encodeURIComponent(email)}`)
    } catch {
      setPlacing(false)
      alert('Something went wrong. Please try again.')
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <p className="font-display text-2xl font-semibold text-fg mb-2">Your cart is empty</p>
        <p className="font-body text-fg-dim text-sm mb-8">Add a pad before checking out.</p>
        <Link href="/shop" className="font-mono text-xs uppercase tracking-[0.18em] bg-red text-white px-8 py-3.5 rounded-xl hover:bg-red-deep transition-fast inline-block">
          Browse Pads
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen">

      {/* Top bar */}
      <div className="border-b border-line bg-ink-2">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <Link href="/"><Wordmark /></Link>
          <div className="flex items-center gap-2 text-fg-mute">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em]">Secure Checkout</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 lg:gap-12 items-start">

          {/* LEFT: FORM */}
          <div className="space-y-8">

            {/* Contact */}
            <section>
              <SectionTitle n="01">Contact</SectionTitle>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={lbl}>First Name</label>
                  <input type="text" value={firstName} onChange={(e) => { setFirstName(e.target.value); clr('firstName') }} className={`${inp} ${errors.firstName ? inpErr : ''}`} placeholder="Alex" data-err={errors.firstName || undefined} />
                  {errors.firstName && <p className={errCls}><span>·</span>{errors.firstName}</p>}
                </div>
                <div>
                  <label className={lbl}>Last Name</label>
                  <input type="text" value={lastName} onChange={(e) => { setLastName(e.target.value); clr('lastName') }} className={`${inp} ${errors.lastName ? inpErr : ''}`} placeholder="Rivera" />
                  {errors.lastName && <p className={errCls}><span>·</span>{errors.lastName}</p>}
                </div>
                <div className="col-span-2">
                  <label className={lbl}>Email Address</label>
                  <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); clr('email') }} className={`${inp} ${errors.email ? inpErr : ''}`} placeholder="alex@desk.com" />
                  {errors.email && <p className={errCls}><span>·</span>{errors.email}</p>}
                  <p className="font-body text-[11px] text-fg-mute mt-1.5">Your order confirmation goes here</p>
                </div>
                <div className="col-span-2">
                  <label className={lbl}>Phone Number</label>
                  <input type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); clr('phone') }} className={`${inp} ${errors.phone ? inpErr : ''}`} placeholder="+1 (415) 555-0117" />
                  {errors.phone && <p className={errCls}><span>·</span>{errors.phone}</p>}
                </div>
              </div>
            </section>

            <div className="border-t border-line" />

            {/* Shipping */}
            <section>
              <SectionTitle n="02">Shipping Address</SectionTitle>
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className={lbl}>Street Address</label>
                  <input type="text" value={address} onChange={(e) => { setAddress(e.target.value); clr('address') }} className={`${inp} ${errors.address ? inpErr : ''}`} placeholder="24 Market St, Apt 4B" />
                  {errors.address && <p className={errCls}><span>·</span>{errors.address}</p>}
                </div>
                <div>
                  <label className={lbl}>City</label>
                  <input type="text" value={city} onChange={(e) => { setCity(e.target.value); clr('city') }} className={`${inp} ${errors.city ? inpErr : ''}`} placeholder="San Francisco" />
                  {errors.city && <p className={errCls}><span>·</span>{errors.city}</p>}
                </div>
                <div>
                  <label className={lbl}>State / Province</label>
                  <input type="text" value={state} onChange={(e) => { setState(e.target.value); clr('state') }} className={`${inp} ${errors.state ? inpErr : ''}`} placeholder="CA" />
                  {errors.state && <p className={errCls}><span>·</span>{errors.state}</p>}
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className={lbl}>ZIP / Postal Code</label>
                  <input type="text" value={zip} onChange={(e) => { setZip(e.target.value); clr('zip') }} className={`${inp} ${errors.zip ? inpErr : ''}`} placeholder="94103" />
                  {errors.zip && <p className={errCls}><span>·</span>{errors.zip}</p>}
                </div>
              </div>
            </section>

            <div className="border-t border-line" />

            {/* Payment */}
            <section>
              <SectionTitle n="03">Payment</SectionTitle>
              <p className="font-body text-sm text-fg-mute mb-5">
                Free shipping on orders over ${siteConfig.freeShippingThreshold}.
              </p>

              {errors.method && (
                <div className="flex items-center gap-2 bg-red/10 border border-red/30 rounded-xl px-4 py-3 mb-4">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="text-red shrink-0">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  <p className="font-body text-sm text-red">{errors.method}</p>
                </div>
              )}

              <div className="space-y-2.5 mb-6">
                {([
                  { value: 'card' as PaymentMethod,     label: 'Card',       sub: 'Visa, Mastercard, Amex' },
                  { value: 'paypal' as PaymentMethod,   label: 'PayPal',     sub: 'Pay with your PayPal balance' },
                  { value: 'applepay' as PaymentMethod, label: 'Apple Pay',  sub: 'One-tap on Apple devices' },
                ] as const).map((opt) => {
                  const active = method === opt.value
                  return (
                    <label key={opt.value} className={`flex items-center gap-4 px-4 py-4 rounded-xl border cursor-pointer transition-fast ${active ? 'border-red bg-red/5' : 'border-line hover:border-fg-mute bg-ink-3'}`}>
                      <input type="radio" name="payment" value={opt.value} checked={active} onChange={() => { setMethod(opt.value); clr('method') }} className="sr-only" />
                      <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-fast ${active ? 'border-red bg-red' : 'border-fg-mute'}`}>
                        {active && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-fg">{opt.label}</p>
                        <p className="font-body text-xs text-fg-mute mt-0.5">{opt.sub}</p>
                      </div>
                      {active && (
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0 text-red">
                          <path d="M2 7L5.5 10.5L12 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                        </svg>
                      )}
                    </label>
                  )
                })}
              </div>

              {/* Card fields */}
              {method === 'card' && (
                <div className="grid grid-cols-2 gap-3 bg-ink-3 border border-line rounded-xl p-5">
                  <div className="col-span-2">
                    <label className={lbl}>Card Number</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={card.number}
                      onChange={(e) => { setCard({ ...card, number: formatCardNumber(e.target.value) }); clr('cardNumber') }}
                      className={`${inp} ${errors.cardNumber ? inpErr : ''}`}
                      placeholder="4242 4242 4242 4242"
                      data-err={errors.cardNumber || undefined}
                      maxLength={19}
                    />
                    {errors.cardNumber && <p className={errCls}><span>·</span>{errors.cardNumber}</p>}
                  </div>
                  <div>
                    <label className={lbl}>Expiry</label>
                    <input
                      type="text"
                      value={card.expiry}
                      onChange={(e) => { setCard({ ...card, expiry: formatExpiry(e.target.value) }); clr('cardExpiry') }}
                      className={`${inp} ${errors.cardExpiry ? inpErr : ''}`}
                      placeholder="MM / YY"
                      maxLength={7}
                    />
                    {errors.cardExpiry && <p className={errCls}><span>·</span>{errors.cardExpiry}</p>}
                  </div>
                  <div>
                    <label className={lbl}>CVC</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={card.cvc}
                      onChange={(e) => { setCard({ ...card, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) }); clr('cardCvc') }}
                      className={`${inp} ${errors.cardCvc ? inpErr : ''}`}
                      placeholder="123"
                      maxLength={4}
                    />
                    {errors.cardCvc && <p className={errCls}><span>·</span>{errors.cardCvc}</p>}
                  </div>
                  <p className="col-span-2 font-body text-[11px] text-fg-mute">
                    Demo checkout — no real charge. Use any test card.
                  </p>
                </div>
              )}

              {method === 'paypal' && (
                <div className="bg-ink-3 border border-line rounded-xl p-5">
                  <p className="font-body text-sm text-fg-dim">You will be redirected to PayPal to complete payment (demo).</p>
                </div>
              )}
              {method === 'applepay' && (
                <div className="bg-ink-3 border border-line rounded-xl p-5">
                  <p className="font-body text-sm text-fg-dim">Confirm with Touch ID or Face ID on your device (demo).</p>
                </div>
              )}
            </section>

            <div className="border-t border-line" />

            {/* Total + CTA */}
            <section>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute">Subtotal</span>
                <span className="font-mono text-sm text-fg">{formatPrice(total)}</span>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute">Shipping</span>
                {qualifiesFree ? (
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-go">Free</span>
                ) : (
                  <span className="font-mono text-sm text-fg">{formatPrice(siteConfig.shippingFlat)}</span>
                )}
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-line mb-6">
                <span className="font-mono text-sm uppercase tracking-[0.18em] font-semibold text-fg">Total</span>
                <span className="font-display text-2xl font-semibold text-fg">{formatPrice(grandTotal)}</span>
              </div>

              <button onClick={placeOrder} disabled={placing}
                className="w-full bg-red hover:bg-red-deep active:scale-[0.99] text-white font-mono text-xs font-bold uppercase tracking-[0.18em] py-4 rounded-xl transition-fast disabled:opacity-60 flex items-center justify-center gap-3">
                {placing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Placing Order…
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M5 12h14M13 6l6 6-6 6"/>
                    </svg>
                    Place Order
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-4 sm:gap-5 mt-4 flex-wrap">
                {['Secure Checkout', '30-Day Guarantee', 'Fast Dispatch'].map((t) => (
                  <span key={t} className="font-mono text-[9px] uppercase tracking-[0.15em] text-fg-mute">{t}</span>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT: SUMMARY */}
          <aside className="lg:sticky lg:top-6 space-y-4">
            <div className="bg-ink-2 border border-line rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-line">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] font-semibold text-fg">
                  Your Order · {items.length} item{items.length !== 1 ? 's' : ''}
                </h3>
              </div>

              <div className="divide-y divide-line/60 max-h-72 overflow-y-auto">
                {items.map((item) => (
                  <div key={`${item.product.id}-${item.size}`} className="flex gap-3.5 px-5 py-3.5">
                    <div className="w-16 aspect-4/3 shrink-0 rounded-lg overflow-hidden bg-ink-3 border border-line relative">
                      <ProductImage variant={item.product.imgVariant} label={item.product.sku} alt={item.product.name} sizes="64px" />
                      <span className="absolute -top-1 -right-1 min-w-4.5 h-4.5 px-1 flex items-center justify-center bg-red text-white rounded-full font-mono text-[8px] font-bold">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                      <p className="font-body text-sm font-semibold text-fg leading-snug">{item.product.name}</p>
                      {item.size && <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-fg-mute mt-0.5">Size {item.size}</p>}
                      <p className="font-mono text-sm text-fg font-semibold mt-1">{formatPrice(item.product.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-5 py-4 border-t border-line space-y-2">
                <div className="flex justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-fg-mute">Subtotal</span>
                  <span className="font-mono text-sm text-fg">{formatPrice(total)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-fg-mute">Shipping</span>
                  {qualifiesFree ? (
                    <span className="font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-go">Free</span>
                  ) : (
                    <span className="font-mono text-sm text-fg">{formatPrice(siteConfig.shippingFlat)}</span>
                  )}
                </div>
                <div className="flex justify-between pt-2.5 border-t border-line">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] font-semibold text-fg">Total</span>
                  <span className="font-display text-lg font-semibold text-fg">{formatPrice(grandTotal)}</span>
                </div>
              </div>
            </div>

            <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-ink-2 border border-line rounded-xl hover:border-red transition-fast group">
              <div className="w-9 h-9 rounded-lg bg-go flex items-center justify-center shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M20.52 3.48A11.93 11.93 0 0 0 12.04 0C5.46 0 .12 5.34.1 11.93c0 2.1.55 4.16 1.6 5.97L0 24l6.27-1.65a11.94 11.94 0 0 0 5.77 1.47h.01c6.58 0 11.93-5.34 11.94-11.93 0-3.18-1.24-6.18-3.48-8.41Z"/>
                </svg>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute mb-0.5">Need help?</p>
                <p className="font-body text-sm font-semibold text-fg group-hover:text-red transition-fast">
                  Chat with the crew
                </p>
              </div>
            </a>
          </aside>
        </div>
      </div>
    </div>
  )
}

function formatCardNumber(v: string): string {
  return v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
}

function formatExpiry(v: string): string {
  const d = v.replace(/\D/g, '').slice(0, 4)
  if (d.length <= 2) return d
  return `${d.slice(0, 2)} / ${d.slice(2)}`
}
