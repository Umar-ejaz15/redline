'use client'

import { useState } from 'react'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="relative overflow-hidden py-24 px-6 bg-ink-2 border-y border-line">
      <div
        className="absolute inset-0 grid-backdrop opacity-40"
        aria-hidden="true"
      />

      <div className="relative max-w-xl mx-auto text-center">
        <p className="font-mono text-red text-[11px] tracking-[0.25em] uppercase mb-4">
          Join the lineup
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-fg leading-[1.1] mb-3 tracking-[-0.02em]">
          Drops, restocks, and the occasional spec deep-dive.
        </h2>
        <p className="font-body text-fg-dim text-sm mb-9 leading-relaxed">
          No spam. One email when a new pad lands or a restock goes live.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row max-w-md mx-auto rounded-lg overflow-hidden border border-line bg-ink">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@desk.com"
            required
            className="flex-1 bg-transparent font-body text-sm text-fg placeholder:text-fg-mute outline-none px-5 py-4"
          />
          <button
            type="submit"
            className="bg-red hover:bg-red-deep text-white font-mono font-semibold text-[11px] tracking-[0.18em] uppercase whitespace-nowrap px-7 py-4 transition-fast"
          >
            {submitted ? '✓ Done' : 'Subscribe'}
          </button>
        </form>

        <p className="font-mono text-fg-mute text-[10px] tracking-[0.15em] uppercase mt-4">
          Unsubscribe anytime
        </p>
      </div>
    </section>
  )
}
