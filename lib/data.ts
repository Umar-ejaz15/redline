import type { Product, Category, SurfaceType } from '@/types'

export const siteConfig = {
  brand: 'REDLINE',
  tagline: 'Grip. Glide. Win.',
  email: 'crew@redlinepads.com',
  phone: '+1 (415) 555-0117',
  whatsapp: '14155550117',
  instagram: 'https://instagram.com/redlinepads',
  twitter: 'https://twitter.com/redlinepads',
  discord: 'https://discord.gg/redlinepads',
  address: 'San Francisco, CA',
  freeShippingThreshold: 35,
  shippingFlat: 4.95,
  announcement: [
    'Free U.S. shipping over $35',
    'New: Redline S1 speed pad — in stock',
    '30-day glide guarantee',
    'Built for the dark room',
  ],
}

const CATEGORIES: Category[] = [
  {
    id: 'cat-speed',
    slug: 'speed-pads',
    name: 'Speed',
    tagline: 'Low friction. Fast glide. For flicks and 360s.',
    description: 'Low-friction weaves built for low DPI, big arm movements, and fast flicks. Less resistance, more speed.',
    imgVariant: 'red',
  },
  {
    id: 'cat-control',
    slug: 'control-pads',
    name: 'Control',
    tagline: 'High friction. Dead stops. For precision and tracking.',
    description: 'High-friction surfaces that stop on a dime. Built for tactical aim, tracking, and pinpoint placement.',
    imgVariant: 'carbon',
  },
  {
    id: 'cat-hybrid',
    slug: 'hybrid-pads',
    name: 'Hybrid',
    tagline: 'Balanced glide and stop. The all-rounder.',
    description: 'Hybrid weaves that split the difference — enough glide to move, enough stop to trust. The do-everything pad.',
    imgVariant: 'oxide',
  },
  {
    id: 'cat-desk',
    slug: 'desk-pads',
    name: 'Desk Pads',
    tagline: 'Edge-to-edge surface. Full-desk coverage.',
    description: 'XL desk pads that cover the whole setup — keyboard, mouse, the works. One continuous surface.',
    imgVariant: 'shadow',
  },
]

interface RawProduct {
  id: string
  slug: string
  name: string
  sku: string
  price: number
  originalPrice?: number
  categorySlug: string
  description: string
  dimensions: string
  thickness: string
  weave: string
  base: string
  surface: SurfaceType
  weight: string
  color: string
  isNew?: boolean
  isRestocked?: boolean
  isFeatured?: boolean
  imgVariant: string
  sizes: string[]
}

const RAW: RawProduct[] = [
  // ── Speed ────────────────────────────────────────────────────
  {
    id: 'p-redline-s1', slug: 'redline-s1', name: 'Redline S1', sku: 'RL-S1',
    price: 24, categorySlug: 'speed-pads',
    description: 'The flagship speed pad. A loose single-layer weave that drops friction to a minimum so you can flick and reset without fighting the surface. Paired with a 4mm anti-slip base that stays planted through 360s.',
    dimensions: '450 × 400 mm', thickness: '4 mm', weave: 'Single-layer speed', base: 'Anti-slip rubber', surface: 'speed',
    weight: '320 g', color: 'Redline Red', isNew: true, isFeatured: true, imgVariant: 'red',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'p-vanta-speed', slug: 'vanta-speed', name: 'Vanta Speed', sku: 'RL-VS',
    price: 19, categorySlug: 'speed-pads',
    description: 'A no-nonsense speed pad in matte black. The same low-friction weave as the S1 in a quieter colorway for setups that do not need to shout.',
    dimensions: '400 × 350 mm', thickness: '3 mm', weave: 'Single-layer speed', base: 'Anti-slip rubber', surface: 'speed',
    weight: '250 g', color: 'Vanta Black', imgVariant: 'black',
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'p-bolt-x', slug: 'bolt-x', name: 'Bolt X', sku: 'RL-BX',
    price: 22, categorySlug: 'speed-pads',
    description: 'Built for low DPI players who push the mouse around with their whole arm. Extra-tight weave keeps the glide fast and consistent even after months of play.',
    dimensions: '450 × 400 mm', thickness: '4 mm', weave: 'Tight speed', base: 'Anti-slip rubber', surface: 'speed',
    weight: '310 g', color: 'Ember', isRestocked: true, imgVariant: 'ember',
    sizes: ['M', 'L', 'XL'],
  },
  {
    id: 'p-meridian-speed-pro', slug: 'meridian-speed-pro', name: 'Meridian Speed Pro', sku: 'RL-MSP',
    price: 29, originalPrice: 35, categorySlug: 'speed-pads',
    description: 'The Pro takes the speed weave and adds a stitched edge and a denser 5mm base. Heavier, plusher, and built to last a thousand sessions.',
    dimensions: '480 × 420 mm', thickness: '5 mm', weave: 'Pro speed', base: 'Dense rubber', surface: 'speed',
    weight: '420 g', color: 'Crimson', isFeatured: true, imgVariant: 'crimson',
    sizes: ['M', 'L', 'XL'],
  },

  // ── Control ──────────────────────────────────────────────────
  {
    id: 'p-anchor-c2', slug: 'anchor-c2', name: 'Anchor C2', sku: 'RL-AC2',
    price: 24, categorySlug: 'control-pads',
    description: 'High-friction control pad that stops the mouse the moment you stop moving it. The rougher weave grips the skates, so tracking stays glued and flicks end exactly where you intend.',
    dimensions: '450 × 400 mm', thickness: '4 mm', weave: 'Rough control', base: 'Anti-slip rubber', surface: 'control',
    weight: '330 g', color: 'Carbon', isFeatured: true, imgVariant: 'carbon',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'p-grip-one', slug: 'grip-one', name: 'Grip One', sku: 'RL-G1',
    price: 18, categorySlug: 'control-pads',
    description: 'Entry-level control with the same stopping power as the C2, in a thinner 3mm build. A clean, no-frills pad that gets the job done.',
    dimensions: '400 × 350 mm', thickness: '3 mm', weave: 'Rough control', base: 'Anti-slip rubber', surface: 'control',
    weight: '240 g', color: 'Slate', imgVariant: 'slate',
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'p-strata-control', slug: 'strata-control', name: 'Strata Control', sku: 'RL-SC',
    price: 27, categorySlug: 'control-pads',
    description: 'A layered control weave that adds a touch of glide to a high-friction surface. For players who want stopping power without the pad feeling sticky.',
    dimensions: '450 × 400 mm', thickness: '4 mm', weave: 'Layered control', base: 'Anti-slip rubber', surface: 'control',
    weight: '340 g', color: 'Graphite', imgVariant: 'shadow',
    sizes: ['M', 'L', 'XL'],
  },
  {
    id: 'p-apex-control-pro', slug: 'apex-control-pro', name: 'Apex Control Pro', sku: 'RL-ACP',
    price: 34, originalPrice: 42, categorySlug: 'control-pads',
    description: 'The Pro control pad. Thicker 5mm base, stitched edge, and a tuned weave that holds tracking steady through long firefights. The pad for players who do not move the mouse unless they mean it.',
    dimensions: '480 × 420 mm', thickness: '5 mm', weave: 'Pro control', base: 'Dense rubber', surface: 'control',
    weight: '430 g', color: 'Black', isNew: true, imgVariant: 'carbon',
    sizes: ['M', 'L', 'XL'],
  },

  // ── Hybrid ───────────────────────────────────────────────────
  {
    id: 'p-equinox-h', slug: 'equinox-h', name: 'Equinox H', sku: 'RL-EH',
    price: 26, categorySlug: 'hybrid-pads',
    description: 'The hybrid that lives in the middle. Enough glide to flick across the pad, enough friction to stop a track on target. If you do not know whether you want speed or control, start here.',
    dimensions: '450 × 400 mm', thickness: '4 mm', weave: 'Hybrid', base: 'Anti-slip rubber', surface: 'hybrid',
    weight: '320 g', color: 'Oxide Red', isNew: true, isFeatured: true, imgVariant: 'oxide',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'p-vanta-hybrid', slug: 'vanta-hybrid', name: 'Vanta Hybrid', sku: 'RL-VH',
    price: 21, categorySlug: 'hybrid-pads',
    description: 'The Equinox weave in matte black. A balanced surface for setups that stay quiet and players who switch between speed and control within a match.',
    dimensions: '400 × 350 mm', thickness: '3 mm', weave: 'Hybrid', base: 'Anti-slip rubber', surface: 'hybrid',
    weight: '250 g', color: 'Vanta Black', imgVariant: 'black',
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'p-redline-h2', slug: 'redline-h2', name: 'Redline H2', sku: 'RL-H2',
    price: 28, categorySlug: 'hybrid-pads',
    description: 'A slightly faster hybrid — closer to the speed end of the spectrum, with a stitched edge for durability. For hybrid players who lean into the flick.',
    dimensions: '450 × 400 mm', thickness: '4 mm', weave: 'Fast hybrid', base: 'Anti-slip rubber', surface: 'hybrid',
    weight: '330 g', color: 'Redline Red', imgVariant: 'red-deep',
    sizes: ['M', 'L', 'XL'],
  },
  {
    id: 'p-pivot-hybrid', slug: 'pivot-hybrid', name: 'Pivot Hybrid', sku: 'RL-PH',
    price: 23, categorySlug: 'hybrid-pads',
    description: 'A control-leaning hybrid. Stops a little harder than the Equinox, glides a little less. Built for tracking-heavy players who still want to flick when they have to.',
    dimensions: '450 × 400 mm', thickness: '4 mm', weave: 'Control hybrid', base: 'Anti-slip rubber', surface: 'hybrid',
    weight: '330 g', color: 'Ember', isRestocked: true, imgVariant: 'ember',
    sizes: ['M', 'L', 'XL'],
  },

  // ── Desk Pads ────────────────────────────────────────────────
  {
    id: 'p-redline-desk-xl', slug: 'redline-desk-xl', name: 'Redline Desk XL', sku: 'RL-DXL',
    price: 39, categorySlug: 'desk-pads',
    description: 'Edge-to-edge desk coverage with the Redline hybrid weave. One surface for keyboard and mouse, a stitched perimeter, and a 4mm base that keeps the whole pad from sliding. The setup, unified.',
    dimensions: '900 × 400 mm', thickness: '4 mm', weave: 'Hybrid', base: 'Anti-slip rubber', surface: 'hybrid',
    weight: '680 g', color: 'Redline Red', isNew: true, isFeatured: true, imgVariant: 'red',
    sizes: ['Mid', 'Large', 'XL'],
  },
  {
    id: 'p-vanta-desk-pad', slug: 'vanta-desk-pad', name: 'Vanta Desk Pad', sku: 'RL-VD',
    price: 34, categorySlug: 'desk-pads',
    description: 'The full-desk pad in matte black. Same hybrid surface as the Redline Desk XL, in a colorway that disappears under your gear.',
    dimensions: '800 × 300 mm', thickness: '3 mm', weave: 'Hybrid', base: 'Anti-slip rubber', surface: 'hybrid',
    weight: '520 g', color: 'Vanta Black', imgVariant: 'black',
    sizes: ['Mid', 'Large'],
  },
  {
    id: 'p-carbon-desk-900', slug: 'carbon-desk-900', name: 'Carbon Desk 900', sku: 'RL-CD9',
    price: 44, originalPrice: 52, categorySlug: 'desk-pads',
    description: 'A 900mm desk pad with a carbon-patterned control surface. Big enough to cover the widest desks, grippy enough to keep a track steady end to end.',
    dimensions: '900 × 400 mm', thickness: '4 mm', weave: 'Control', base: 'Anti-slip rubber', surface: 'control',
    weight: '700 g', color: 'Carbon', imgVariant: 'carbon',
    sizes: ['Large', 'XL'],
  },
  {
    id: 'p-meridian-desk-pro', slug: 'meridian-desk-pro', name: 'Meridian Desk Pro', sku: 'RL-MDP',
    price: 49, categorySlug: 'desk-pads',
    description: 'The biggest pad we make. 1000 × 500 mm of hybrid surface with a stitched edge and a dense 5mm base. For the desks that hold everything.',
    dimensions: '1000 × 500 mm', thickness: '5 mm', weave: 'Hybrid', base: 'Dense rubber', surface: 'hybrid',
    weight: '940 g', color: 'Crimson', isNew: true, imgVariant: 'crimson',
    sizes: ['Large', 'XL'],
  },
]

const PRODUCTS: Product[] = RAW.map((r) => {
  const cat = CATEGORIES.find((c) => c.slug === r.categorySlug)!
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    sku: r.sku,
    price: r.price,
    originalPrice: r.originalPrice,
    category: cat.name,
    categorySlug: r.categorySlug,
    description: r.description,
    dimensions: r.dimensions,
    thickness: r.thickness,
    weave: r.weave,
    base: r.base,
    surface: r.surface,
    weight: r.weight,
    color: r.color,
    isNew: r.isNew,
    isRestocked: r.isRestocked,
    isFeatured: r.isFeatured,
    imgVariant: r.imgVariant,
    images: [r.imgVariant, r.imgVariant, r.imgVariant, r.imgVariant],
    sizes: r.sizes,
  }
})

export async function getAllProducts(): Promise<Product[]> {
  return PRODUCTS
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return PRODUCTS.find((p) => p.slug === slug) ?? null
}

export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug)
}

export async function getFeaturedProducts(limit = 5): Promise<Product[]> {
  const featured = PRODUCTS.filter((p) => p.isFeatured)
  const rest = PRODUCTS.filter((p) => !p.isFeatured)
  return [...featured, ...rest].slice(0, limit)
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  return PRODUCTS
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit)
}

export async function getCategories(): Promise<Category[]> {
  return CATEGORIES
}

export async function getSiteSettings() {
  return siteConfig
}
