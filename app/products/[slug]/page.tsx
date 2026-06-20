import { redirect } from 'next/navigation'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ProductGrid } from '@/components/store/ProductGrid'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { getProductBySlug, getRelatedProducts } from '@/lib/data'
import { formatPrice, discountPct } from '@/lib/utils'
import { ProductActions } from './ProductActions'
import { ProductGallery } from './ProductGallery'

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) redirect('/shop')

  const related = await getRelatedProducts(product, 4)
  const discount = discountPct(product.price, product.originalPrice)
  const fallbackImages = product.images.length > 0 ? product.images : [product.imgVariant, product.imgVariant, product.imgVariant, product.imgVariant]

  const specs = [
    { k: 'Dimensions', v: product.dimensions },
    { k: 'Thickness',  v: product.thickness },
    { k: 'Weave',      v: product.weave },
    { k: 'Base',       v: product.base },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">

      <Breadcrumb items={[
        { label: 'Shop', href: '/shop' },
        { label: product.category, href: `/shop?category=${product.categorySlug}` },
        { label: product.name },
      ]} />

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-[1.1fr_0.9fr] gap-10 xl:gap-16 items-start">

        {/* Gallery */}
        <div className="group">
          <ProductGallery
            fallbackImages={fallbackImages}
            productName={product.name}
            isNew={product.isNew}
            isRestocked={product.isRestocked}
          />
        </div>

        {/* Info */}
        <div className="flex flex-col lg:sticky lg:top-24">

          <a
            href={`/shop?category=${product.categorySlug}`}
            className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-mute hover:text-red transition-fast mb-3 w-fit"
          >
            {product.category} · {product.surface}
          </a>

          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-fg leading-[1.05] tracking-[-0.02em] mb-2">
            {product.name}
          </h1>

          <p className="font-mono text-fg-mute text-[11px] uppercase tracking-[0.2em] mb-5">SKU · {product.sku}</p>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="font-mono text-2xl font-semibold text-red">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <>
                <span className="font-mono text-fg-mute line-through text-base">{formatPrice(product.originalPrice)}</span>
                <span className="font-mono text-[10px] font-semibold text-red uppercase tracking-[0.15em] bg-red/10 px-2 py-0.5 rounded-full">
                  −{discount}%
                </span>
              </>
            )}
          </div>

          {/* Spec readout */}
          <div className="grid grid-cols-2 gap-px bg-line rounded-xl overflow-hidden border border-line mb-6">
            {specs.map((s) => (
              <div key={s.k} className="bg-ink-2 px-4 py-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-fg-mute mb-1">{s.k}</p>
                <p className="font-mono text-sm text-fg font-medium">{s.v}</p>
              </div>
            ))}
          </div>

          {/* Delivery note */}
          <div className="flex items-center gap-2 mb-6">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="text-red shrink-0">
              <path d="M1 3h15v13H1z"/><path d="M16 8h4l3 4v4h-7V8z"/>
              <circle cx="5.5" cy="18.5" r="1.5"/><circle cx="18.5" cy="18.5" r="1.5"/>
            </svg>
            <p className="font-mono text-[10px] text-fg-dim uppercase tracking-[0.15em]">
              Ships in 24h · <span className="text-red font-semibold">Free over $35</span>
            </p>
          </div>

          <div className="h-px bg-line mb-6" />

          <ProductActions product={product} />
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-24 pt-16 border-t border-line">
          <SectionHeader eyebrow="Keep looking" title="More in this line" align="left" />
          <div className="mt-10">
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </div>
  )
}
