import { PlaceholderImage } from '@/components/ui/PlaceholderImage'

interface ProductImageProps {
  variant?: string
  label?: string
  alt?: string
  className?: string
  sizes?: string
  priority?: boolean
}

export function ProductImage({
  variant = 'red',
  label,
  className = '',
}: ProductImageProps) {
  return <PlaceholderImage variant={variant} label={label} className={className} />
}
