'use client'

import { useState } from 'react'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { siteConfig } from '@/lib/data'

const contactInfo = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="text-red shrink-0 mt-0.5">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="M2 7l10 7 10-7"/>
      </svg>
    ),
    label: 'Email',
    value: siteConfig.email,
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="text-red shrink-0 mt-0.5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.72 12a19.79 19.79 0 0 1-3-8.6A2 2 0 0 1 3.77 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    label: 'Phone',
    value: siteConfig.phone,
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="text-red shrink-0 mt-0.5">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2"/>
      </svg>
    ),
    label: 'Support Hours',
    value: 'Mon–Fri · 9am–6pm PT\nWe reply within one business day',
  },
]

const inputClass = 'w-full border border-line bg-ink-3 text-fg font-body focus:outline-none focus:border-red focus:ring-2 focus:ring-red/10 transition-fast px-4 py-3 rounded-lg placeholder:text-fg-mute'
const labelClass = 'font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute block mb-1.5'

const FAQ = [
  {
    q: 'How long does shipping take?',
    a: 'Orders ship within 24 hours. U.S. delivery takes 3–5 business days. Free shipping on orders over $35.',
  },
  {
    q: 'What is the 30-day glide guarantee?',
    a: 'Try any pad for 30 days. If it does not feel right, send it back for a full refund — no restocking fee, no questions.',
  },
  {
    q: 'Which surface should I pick?',
    a: 'Speed for low-frickness flicks and low DPI arm aim. Control for dead stops, tracking, and high DPI. Hybrid if you want a balance of both.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'We currently ship within the U.S. only. International shipping is coming — follow us on Instagram or Discord for updates.',
  },
  {
    q: 'Can I return a used pad?',
    a: 'Yes — within 30 days, in any condition. The guarantee exists so you can actually play on it before deciding.',
  },
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: { preventDefault(): void }) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        <Breadcrumb items={[{ label: 'Contact' }]} />

        {/* Header */}
        <div className="mt-12 mb-16">
          <p className="font-mono text-red uppercase text-xs font-semibold tracking-[0.2em] mb-4">Get in Touch</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-fg leading-[1.02] tracking-[-0.02em] max-w-3xl">
            Talk to the crew
          </h1>
          <p className="text-fg-dim max-w-2xl text-lg mt-6 leading-relaxed">
            Questions about a pad, an order, or which surface fits your aim? Reach out — we reply within one business day.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-12 items-start">

          {/* Contact info */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 mb-10">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex gap-4 items-start p-6 bg-ink-2 rounded-xl border border-line">
                  {item.icon}
                  <div>
                    <p className="font-mono text-red uppercase text-[10px] font-semibold tracking-[0.2em] mb-2">
                      {item.label}
                    </p>
                    <p className="font-body text-fg whitespace-pre-line leading-relaxed text-sm">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 flex-wrap">
              {[
                { label: 'Instagram', href: siteConfig.instagram, icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z' },
                { label: 'Twitter', href: siteConfig.twitter, icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
                { label: 'Discord', href: siteConfig.discord, icon: 'M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z' },
              ].map(({ label, href, icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-10 h-10 flex items-center justify-center rounded-lg border border-line text-fg-mute hover:border-red hover:text-red transition-fast">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d={icon} /></svg>
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-ink-2 rounded-xl border border-line p-8">
            <h2 className="font-display text-2xl font-bold text-fg mb-6 tracking-[-0.02em]">Send a Message</h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Your Name</label>
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className={inputClass} placeholder="Alex Rivera" />
                </div>
                <div>
                  <label className={labelClass}>Email</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className={inputClass} placeholder="alex@desk.com" />
                </div>
              </div>

              <div>
                <label className={labelClass}>Subject</label>
                <input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required className={inputClass} placeholder="Order question / collaboration / other" />
              </div>

              <div>
                <label className={labelClass}>Message</label>
                <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required rows={6} className={`${inputClass} resize-none`} placeholder="How can we help?" />
              </div>

              <button
                type="submit"
                disabled={sent}
                className={`w-full font-mono font-semibold py-4 rounded-lg uppercase tracking-[0.18em] text-xs transition-fast ${sent ? 'bg-go text-ink' : 'bg-red text-white hover:bg-red-deep'}`}
              >
                {sent ? '✓ Message Sent' : 'Send Message'}
              </button>
            </form>

            {sent && (
              <p className="mt-4 text-center text-go font-mono text-xs uppercase tracking-[0.15em]">Thank you — we will be in touch shortly.</p>
            )}
          </div>
        </div>
      </div>

      {/* Shipping / Returns / FAQ */}
      <div className="border-t border-line bg-ink-2">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

          <div id="shipping" className="scroll-mt-24 mb-16">
            <p className="font-mono text-red uppercase text-xs font-semibold tracking-[0.2em] mb-3">Shipping</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-fg mb-4 tracking-[-0.02em]">Fast, flat, free over $35</h2>
            <p className="font-body text-fg-dim leading-relaxed max-w-2xl">
              All orders ship within 24 hours. U.S. delivery in 3–5 business days. Flat ${siteConfig.shippingFlat} shipping, or free on orders over ${siteConfig.freeShippingThreshold}. Tracking provided once dispatched.
            </p>
          </div>

          <div id="returns" className="scroll-mt-24 mb-16">
            <p className="font-mono text-red uppercase text-xs font-semibold tracking-[0.2em] mb-3">Returns</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-fg mb-4 tracking-[-0.02em]">30-day glide guarantee</h2>
            <p className="font-body text-fg-dim leading-relaxed max-w-2xl">
              Try any pad for 30 days. If it does not feel right, send it back for a full refund — no restocking fee, no questions. A pad is personal; you should be able to play on it before you decide.
            </p>
          </div>

          <div id="faq" className="scroll-mt-24">
            <p className="font-mono text-red uppercase text-xs font-semibold tracking-[0.2em] mb-3">FAQ</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-fg mb-6 tracking-[-0.02em]">Common questions</h2>

            <div className="flex flex-col divide-y divide-line border-y border-line">
              {FAQ.map((item) => (
                <details key={item.q} className="group py-5">
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <span className="font-display text-base font-semibold text-fg pr-4">{item.q}</span>
                    <span className="text-fg-mute font-mono text-lg leading-none transition-transform duration-200 group-open:rotate-45">+</span>
                  </summary>
                  <p className="font-body text-fg-dim text-sm leading-relaxed mt-3 max-w-2xl">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
