import Link from 'next/link'
import { ProductImage } from '@/components/ui/ProductImage'

interface EditorialCardProps {
  title: string
  subtitle?: string
  imgVariant?: string
  href?: string
}

export function EditorialCard({
  title,
  subtitle,
  imgVariant = 'red',
  href = '/shop',
}: EditorialCardProps) {
  return (
    <Link
      href={href}
      className="group block relative overflow-hidden cursor-pointer rounded-xl border border-line hover:border-red/50 transition-base"
      style={{ aspectRatio: '4/5' }}
    >
      <div className="absolute inset-0 transition-mota ease-out group-hover:scale-[1.06]">
        <ProductImage variant={imgVariant} label={title} alt={title} sizes="(max-width: 640px) 50vw, 25vw" />
      </div>

      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, color-mix(in oklch, var(--color-ink) 88%, transparent) 0%, color-mix(in oklch, var(--color-ink) 10%, transparent) 55%, transparent 100%)' }}
      />

      <div className="absolute bottom-0 left-0 right-0 p-5">
        <span
          className="block h-px bg-red transition-base mb-3"
          style={{ width: 28 }}
          data-line
        />
        <p className="font-display font-bold text-fg text-lg leading-tight">{title}</p>
        {subtitle && (
          <p className="font-body text-fg-dim text-xs mt-1.5 leading-relaxed line-clamp-2">{subtitle}</p>
        )}
      </div>

      <style>{`
        a:hover [data-line] { width: 48px !important; }
      `}</style>
    </Link>
  )
}
