export type SurfaceType = 'speed' | 'control' | 'hybrid'

export interface Product {
  id: string
  slug: string
  name: string
  sku: string
  price: number
  originalPrice?: number
  category: string
  categorySlug: string
  description: string
  dimensions: string
  thickness: string
  weave: string
  base: string
  surface: SurfaceType
  weight?: string
  color?: string
  isNew?: boolean
  isRestocked?: boolean
  isFeatured?: boolean
  imgVariant: string
  images: string[]
  sizes: string[]
}

export interface Category {
  id: string
  slug: string
  name: string
  tagline: string
  description?: string
  imgVariant: string
}

export interface CartItem {
  product: Product
  quantity: number
  size?: string
}

export interface WishlistItem {
  productId: string
  product: Product
}

export interface FilterState {
  categories: string[]
  priceMin: number
  priceMax: number
  surfaces: SurfaceType[]
}

export interface OrderItem {
  product: { id: string; name: string; slug: string; sku: string; price: number }
  quantity: number
  size: string | null
}

export interface Order {
  orderNumber: string
  contact: { firstName: string; lastName: string; email: string; phone: string }
  shipping: { address: string; city: string; province: string; postal: string }
  paymentMethod: string
  items: OrderItem[]
  subtotal: number
  shippingCost: number
  total: number
  status: string
  createdAt: string
}
