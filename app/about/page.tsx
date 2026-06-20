import { PlaceholderImage } from '@/components/ui/PlaceholderImage'
import { SpecGuide } from '@/components/store/SpecGuide'
import { Button } from '@/components/ui/Button'

const pillars = [
  {
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/>
      </svg>
    ),
    title: 'Fast by default',
    text: 'Motion, page weight, and the path to purchase all feel quick. Hesitation is the enemy of a good setup. We build the site the way we build the pads — no drag, no friction.',
  },
  {
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18"/><path d="M7 14l4-4 3 3 5-6"/>
      </svg>
    ),
    title: 'Honest specs',
    text: 'Dimensions, thickness, weave, base — measured and listed on every pad. No marketing fluff, no mystery surfaces. You know what you are putting your hand on before it arrives.',
  },
  {
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12A9 9 0 1 1 3.5 6.5"/><path d="M3 3v4h4"/>
      </svg>
    ),
    title: '30-day glide guarantee',
    text: 'A pad is personal. You cannot know if the glide is right until you play on it. Try any pad for 30 days — if it misses, send it back for a full refund. No restocking fee, no questions.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <PlaceholderImage variant="red" />
        </div>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, var(--color-ink) 0%, color-mix(in oklch, var(--color-ink) 40%, transparent) 50%, color-mix(in oklch, var(--color-ink) 20%, transparent) 100%)' }} />
        <div className="absolute inset-0 grid-backdrop opacity-40" />

        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-32 lg:py-40">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="block h-px w-8 bg-red" />
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-red">Our Story</span>
            <span className="block h-px w-8 bg-red" />
          </div>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-fg leading-[0.95] tracking-[-0.03em] max-w-3xl">
            We make the pad<br />
            <span className="text-red">under the mouse.</span>
          </h1>
          <p className="text-fg-dim text-base md:text-lg max-w-xl mt-7 leading-relaxed font-body">
            REDLINE builds speed, control, and hybrid mouse pads for the people who live at their desks — engineered, honestly specced, and shipped fast.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="mb-10">
          <p className="font-mono text-red uppercase text-xs font-semibold tracking-[0.2em] mb-3">Who We Are</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-fg leading-tight tracking-[-0.02em]">
            About REDLINE
          </h2>
        </div>

        <div className="space-y-6 text-fg-dim leading-relaxed">
          <p className="text-lg">
            REDLINE started with a simple frustration: most mouse pads are sold on vibes, not specs. You never know the actual dimensions, the weave, the base, or how it will feel until it shows up.
          </p>
          <p className="text-lg">
            We do it differently. Every pad we ship lists the four numbers that change how it feels — dimensions, thickness, weave, and base — measured edge to edge in millimeters. Pick the surface that matches how you aim and you know what is arriving.
          </p>
          <p className="text-lg">
            We make three weaves: speed for low-friction flicks, control for dead stops and tracking, and hybrid for the players who want a little of both. Plus XL desk pads that cover the whole setup in one continuous surface.
          </p>
          <p className="text-lg">
            And because a pad is personal, every order ships with a 30-day glide guarantee. Try it. If it does not feel right, send it back.
          </p>
        </div>
      </section>

      {/* PILLARS */}
      <section className="bg-ink-2 border-y border-line py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-fg tracking-[-0.02em]">What we stand for</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line">
            {pillars.map((p) => (
              <div key={p.title} className="bg-ink-2 p-8 lg:p-10">
                <div className="w-12 h-12 rounded-xl bg-red/10 flex items-center justify-center text-red mb-6">
                  {p.icon}
                </div>
                <h3 className="font-display text-xl font-bold text-fg mb-3">{p.title}</h3>
                <p className="font-body text-fg-dim leading-relaxed text-sm">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPEC GUIDE */}
      <section id="spec-guide" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 scroll-mt-24">
        <div className="mb-10">
          <p className="font-mono text-red uppercase text-xs font-semibold tracking-[0.2em] mb-3">Reference</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-fg leading-tight tracking-[-0.02em]">
            Size & Thickness Guide
          </h2>
          <p className="text-fg-dim max-w-2xl text-base mt-4">
            Dimensions measured edge to edge in millimeters. Pick a thickness based on how much cushion you want under your wrist.
          </p>
        </div>

        <SpecGuide />
      </section>

      {/* CLOSING */}
      <section className="px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-8">
            <span className="block h-px w-8 bg-red" />
            <span className="font-mono text-red text-[11px] font-semibold uppercase tracking-[0.25em]">Our Philosophy</span>
            <span className="block h-px w-8 bg-red" />
          </div>
          <p className="font-display text-2xl md:text-3xl font-bold text-fg leading-relaxed mb-8 tracking-[-0.02em]">
            &ldquo;The pad is the whole setup.<br />
            Everything else sits on top of it.&rdquo;
          </p>
          <Button href="/shop" variant="primary" size="lg" className="px-10">Shop All Pads</Button>
        </div>
      </section>
    </>
  )
}
