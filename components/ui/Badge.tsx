type BadgeVariant = 'new' | 'restock' | 'sale' | 'featured'

interface BadgeProps {
  variant: BadgeVariant
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  new:      'bg-red text-white',
  restock:  'bg-go text-ink',
  sale:     'bg-red-deep text-white',
  featured: 'bg-ink-3 text-red border border-red/30',
}

const labels: Record<BadgeVariant, string> = {
  new:      'New',
  restock:  'Restock',
  sale:     'Sale',
  featured: 'Featured',
}

export function Badge({ variant, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.15em] rounded ${variantClasses[variant]} ${className}`}
    >
      {labels[variant]}
    </span>
  )
}
