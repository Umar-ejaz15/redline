import Link from 'next/link'
import { ProductImage } from '@/components/ui/ProductImage'
import type { Category } from '@/types'

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link href={`/shop?category=${category.slug}`} className="group block cursor-pointer">
      <div
        className="relative overflow-hidden bg-ink-3 rounded-xl border border-line group-hover:border-red/50 transition-base"
        style={{ aspectRatio: '4/3' }}
      >
        <div className="w-full h-full transition-mota ease-out group-hover:scale-[1.05]">
          <ProductImage variant={category.imgVariant} label={category.name} alt={category.name} />
        </div>

        <div
          className="absolute inset-0 transition-base"
          style={{ background: 'linear-gradient(to top, var(--color-ink) 0%, color-mix(in oklch, var(--color-ink) 30%, transparent) 55%, transparent 100%)' }}
        />

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-display font-bold text-fg text-lg leading-tight">{category.name}</h3>
          <p className="font-body text-xs text-fg-dim mt-1 line-clamp-2">{category.tagline}</p>
          <span className="inline-flex items-center gap-1.5 mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-red">
            Shop
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="transition-base group-hover:translate-x-1">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  )
}
