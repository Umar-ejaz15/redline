import { Button } from '@/components/ui/Button'
import { FeatureStrip } from '@/components/store/FeatureStrip'
import { CategoryCard } from '@/components/store/CategoryCard'
import { EditorialCard } from '@/components/store/EditorialCard'
import { ProductGrid } from '@/components/store/ProductGrid'
import { NewsletterSection } from '@/components/store/NewsletterSection'
import { Hero3D } from '@/components/Hero3D'
import { getFeaturedProducts, getCategories } from '@/lib/data'

const SPOTLIGHTS = [
  { title: 'The Speed Build',   subtitle: 'Low friction for big flicks and 360s.',        imgVariant: 'red',    href: '/shop?category=speed-pads' },
  { title: 'The Control Setup', subtitle: 'Dead stops and glued tracking.',               imgVariant: 'carbon', href: '/shop?category=control-pads' },
  { title: 'Edge-to-Edge',      subtitle: 'Desk pads that cover the whole setup.',        imgVariant: 'shadow', href: '/shop?category=desk-pads' },
  { title: 'The Hybrid Lane',   subtitle: 'When you want a little of both.',              imgVariant: 'oxide',  href: '/shop?category=hybrid-pads' },
]

const SPECS = [
  { k: 'Dimensions', v: 'Measured edge to edge, in mm.' },
  { k: 'Thickness',  v: '3, 4, or 5 mm — chosen per pad.' },
  { k: 'Weave',      v: 'Speed, control, or hybrid surface.' },
  { k: 'Base',       v: 'Anti-slip rubber, stays planted.' },
]

export default async function HomePage() {
  const [featured, categories] = await Promise.all([
    getFeaturedProducts(5),
    getCategories(),
  ])

  return (
    <>
      {/* ──────────────────────────────────────────────────────────────
          HERO — 3D mouse on a reflective red pad, centered text
      ─────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden min-h-[88vh] min-h-[88dvh] flex items-center justify-center">
        {/* 3D backdrop */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Hero3D />
        </div>

        {/* contrast overlays (keep text readable over the 3D scene) */}
        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 42%, var(--color-overlay) 0%, var(--color-overlay-soft) 38%, transparent 72%)' }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-48 z-[1] pointer-events-none"
          style={{ background: 'linear-gradient(to top, var(--color-ink), transparent)' }}
          aria-hidden="true"
        />

        {/* Centered copy */}
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto py-24">
          <div className="inline-flex items-center gap-2 mb-6 animate-fade-up">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-red animate-live" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-red" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-dim">
              In stock · Ships within 24h
            </span>
          </div>

          <h1 className="font-display font-bold text-fg leading-[0.95] tracking-[-0.03em] text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] animate-fade-up [animation-delay:80ms]">
            Built for the<br />
            <span className="relative inline-block">
              <span className="text-red">dark room</span>
              <span className="absolute left-0 right-0 bottom-1.5 h-[3px] bg-red animate-redline" />
            </span>
            .
          </h1>

          <p className="font-body text-fg-dim text-lg mt-7 max-w-xl mx-auto leading-relaxed animate-fade-up [animation-delay:160ms]">
            Speed, control, and hybrid mouse pads engineered for the people who live at their desks. Honest specs. 30-day glide guarantee.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-9 justify-center animate-fade-up [animation-delay:240ms]">
            <Button href="/shop?category=speed-pads" variant="primary" size="lg" className="px-8">
              Shop Speed
            </Button>
            <Button href="/shop?category=control-pads" variant="outline" size="lg" className="px-8">
              Shop Control
            </Button>
          </div>
        </div>
      </section>

      <FeatureStrip />

      {/* ──────────────────────────────────────────────────────────────
          CATEGORIES
      ─────────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-28">
        <div className="flex items-end justify-between gap-6 mb-12 flex-wrap">
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-fg leading-[1.02] tracking-[-0.02em]">
              Find your surface
            </h2>
            <p className="font-body text-fg-dim text-base mt-3 max-w-lg">
              Four weaves, one job: put the right pad under your hand.
            </p>
          </div>
          <Button href="/shop" variant="dark" size="sm">All Pads</Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <div key={cat.id} className="animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
              <CategoryCard category={cat} />
            </div>
          ))}
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────
          FEATURED
      ─────────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-line">
        <div className="flex items-end justify-between gap-6 mb-12 flex-wrap">
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-fg leading-[1.02] tracking-[-0.02em]">
              Featured pads
            </h2>
            <p className="font-body text-fg-dim text-base mt-3 max-w-lg">
              The ones we put on our own desks.
            </p>
          </div>
          <Button href="/shop" variant="dark" size="sm">Browse all</Button>
        </div>

        <ProductGrid products={featured} columns={5} />
      </section>

      {/* ──────────────────────────────────────────────────────────────
          SPEC STRIP — engineered, not decorated
      ─────────────────────────────────────────────────────────────── */}
      <section className="bg-ink-2 border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-fg leading-[1.05] tracking-[-0.02em]">
                We measure everything we ship.
              </h2>
              <p className="font-body text-fg-dim text-base mt-4 leading-relaxed max-w-md">
                No marketing fluff. Every pad lists the four numbers that actually change how it feels under your hand.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-px bg-line">
              {SPECS.map((s) => (
                <div key={s.k} className="bg-ink-2 p-6 sm:p-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-red mb-2">{s.k}</p>
                  <p className="font-body text-fg text-sm leading-relaxed">{s.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────
          SPOTLIGHTS
      ─────────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-28">
        <div className="mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-fg leading-[1.02] tracking-[-0.02em]">
            Built for your build
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {SPOTLIGHTS.map((s, i) => (
            <div key={s.title} className="animate-scale-up" style={{ animationDelay: `${i * 80}ms` }}>
              <EditorialCard title={s.title} subtitle={s.subtitle} imgVariant={s.imgVariant} href={s.href} />
            </div>
          ))}
        </div>
      </section>

      <NewsletterSection />

      {/* ──────────────────────────────────────────────────────────────
          CLOSING CTA
      ─────────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="relative overflow-hidden rounded-2xl bg-ink-2 border border-line p-10 md:p-16">
          <div
            className="absolute -top-24 -right-16 w-80 h-80 rounded-full opacity-30 pointer-events-none"
            style={{ background: 'radial-gradient(circle, oklch(0.62 0.24 27 / 0.6) 0%, transparent 65%)' }}
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-2xl">
            <h3 className="font-display text-3xl md:text-5xl font-bold text-fg leading-[1.05] tracking-[-0.02em] mb-4">
              Stop fighting your surface.
            </h3>
            <p className="font-body text-fg-dim text-base md:text-lg mb-8 max-w-xl leading-relaxed">
              Pick the weave that matches how you aim. 30 days to send it back if it misses.
            </p>
            <Button href="/shop" variant="primary" size="lg" className="px-10">
              Shop All Pads
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
