'use client'

import { useState, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { FiltersSidebar } from '@/components/store/FiltersSidebar'
import { ProductGrid } from '@/components/store/ProductGrid'
import type { Product, Category, FilterState } from '@/types'

const defaultFilters: FilterState = {
  categories: [],
  priceMin: 0,
  priceMax: 200,
  surfaces: [],
}

const ITEMS_PER_PAGE = 12

interface ShopClientProps {
  products: Product[]
  categories: Category[]
}

function ShopContent({ products, categories }: ShopClientProps) {
  const searchParams  = useSearchParams()
  const categoryParam = searchParams.get('category') ?? ''
  const filterParam   = searchParams.get('filter') ?? ''
  const queryParam    = searchParams.get('q') ?? ''

  const [filters, setFilters] = useState<FilterState>({
    ...defaultFilters,
    categories: categoryParam ? [categoryParam] : [],
  })
  const [sortBy, setSortBy] = useState('newest')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filterKey = `${JSON.stringify(filters)}-${sortBy}-${categoryParam}-${filterParam}-${queryParam}`
  const [pageState, setPageState] = useState({ key: filterKey, page: 1 })
  const page = pageState.key === filterKey ? pageState.page : 1

  const currentCategory = categoryParam
    ? categories.find((c) => c.slug === categoryParam)
    : null

  const filtered = useMemo(() => {
    let result = [...products]

    if (filterParam === 'new') result = result.filter((p) => p.isNew)

    if (queryParam) {
      const q = queryParam.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.weave.toLowerCase().includes(q) ||
          p.surface.toLowerCase().includes(q)
      )
    }

    const activeCats =
      filters.categories.length > 0
        ? filters.categories
        : categoryParam
        ? [categoryParam]
        : []

    if (activeCats.length > 0)
      result = result.filter((p) => activeCats.includes(p.categorySlug))

    if (filters.surfaces.length > 0)
      result = result.filter((p) => filters.surfaces.includes(p.surface))

    result = result.filter(
      (p) => p.price >= filters.priceMin && p.price <= filters.priceMax
    )

    if (sortBy === 'price-asc')  result.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price)
    if (sortBy === 'newest')     result.sort((a) => (a.isNew ? -1 : 1))

    return result
  }, [filters, sortBy, categoryParam, filterParam, queryParam, products])

  const totalPages     = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  const paginatedItems = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  const pageTitle =
    filterParam === 'new'
      ? 'New Arrivals'
      : currentCategory?.name ??
        (queryParam ? `Results for "${queryParam}"` : 'All Pads')

  const pageDesc =
    filterParam === 'new'
      ? 'The latest pads to land at REDLINE.'
      : currentCategory?.description ??
        'Speed, control, and hybrid pads — find the one that matches how you aim.'

  const goToPage = (n: number) => {
    setPageState({ key: filterKey, page: n })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const pageNumbers = useMemo(() => {
    if (totalPages <= 7)
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    const pages: (number | '…')[] = []
    if (page <= 4) {
      pages.push(1, 2, 3, 4, 5, '…', totalPages)
    } else if (page >= totalPages - 3) {
      pages.push(1, '…', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages)
    } else {
      pages.push(1, '…', page - 1, page, page + 1, '…', totalPages)
    }
    return pages
  }, [page, totalPages])

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20">
        <Breadcrumb
          items={
            currentCategory
              ? [{ label: 'Shop', href: '/shop' }, { label: currentCategory.name }]
              : filterParam === 'new'
              ? [{ label: 'New Arrivals' }]
              : [{ label: 'Shop' }]
          }
        />

        <div className="mt-10 mb-10">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-fg leading-[1.02] tracking-[-0.02em] mb-3">
            {pageTitle}
          </h1>
          <p className="text-fg-dim text-base max-w-2xl">{pageDesc}</p>
        </div>

        <div className="flex gap-8 items-start">
          {/* Sidebar */}
          <aside className="hidden lg:block w-56 shrink-0 sticky top-28">
            <FiltersSidebar onFilterChange={setFilters} currentFilters={filters} />
          </aside>

          <div className="flex-1 min-w-0">
            {/* Controls */}
            <div className="flex items-center justify-between mb-6 pb-5 border-b border-line gap-4 flex-wrap">
              <p className="font-mono text-xs font-medium text-fg-mute uppercase tracking-[0.15em]">
                {filtered.length} {filtered.length === 1 ? 'Pad' : 'Pads'}
                {totalPages > 1 && (
                  <span className="ml-2 text-fg-mute/70">· Page {page}/{totalPages}</span>
                )}
              </p>

              <div className="flex items-center gap-3">
                <button
                  className="lg:hidden px-5 py-2.5 bg-red text-white font-mono text-xs font-semibold uppercase tracking-[0.15em] rounded-lg hover:bg-red-deep transition-fast"
                  onClick={() => setFiltersOpen((v) => !v)}
                >
                  {filtersOpen ? 'Close' : 'Filter'}
                </button>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-ink-3 border border-line text-fg font-mono text-sm focus:outline-none focus:border-red cursor-pointer px-4 py-2.5 rounded-lg transition-fast"
                >
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: Low → High</option>
                  <option value="price-desc">Price: High → Low</option>
                </select>
              </div>
            </div>

            {/* Active chips */}
            {filters.categories.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {filters.categories.map((cat) => {
                  const c = categories.find((x) => x.slug === cat)
                  return c ? (
                    <button
                      key={cat}
                      onClick={() =>
                        setFilters((prev) => ({
                          ...prev,
                          categories: prev.categories.filter((x) => x !== cat),
                        }))
                      }
                      className="inline-flex items-center gap-2 bg-red/10 border border-red/30 text-fg px-3 py-1.5 rounded-full font-mono text-xs uppercase tracking-[0.12em] hover:bg-red/20 transition-fast"
                    >
                      {c.name}
                      <span className="text-base leading-none">×</span>
                    </button>
                  ) : null
                })}
              </div>
            )}

            {filters.surfaces.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {filters.surfaces.map((s) => (
                  <button
                    key={s}
                    onClick={() =>
                      setFilters((prev) => ({
                        ...prev,
                        surfaces: prev.surfaces.filter((x) => x !== s),
                      }))
                    }
                    className="inline-flex items-center gap-2 bg-red/10 border border-red/30 text-fg px-3 py-1.5 rounded-full font-mono text-xs uppercase tracking-[0.12em] hover:bg-red/20 transition-fast"
                  >
                    {s}
                    <span className="text-base leading-none">×</span>
                  </button>
                ))}
              </div>
            )}

            {/* Mobile filters */}
            {filtersOpen && (
              <div className="lg:hidden mb-8 px-5 py-4 border border-line bg-ink-2 rounded-xl">
                <FiltersSidebar onFilterChange={setFilters} currentFilters={filters} />
              </div>
            )}

            <ProductGrid products={paginatedItems} columns={4} />

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-16 flex flex-col items-center gap-4">
                <div className="flex items-center gap-1.5 flex-wrap justify-center">
                  <button
                    onClick={() => goToPage(page - 1)}
                    disabled={page === 1}
                    className="flex items-center gap-1.5 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] border border-line rounded-lg text-fg hover:border-red transition-fast disabled:opacity-30 disabled:cursor-not-allowed"
                    aria-label="Previous page"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M9 11L5 7l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Prev
                  </button>

                  {pageNumbers.map((p, i) =>
                    p === '…' ? (
                      <span key={`ellipsis-${i}`} className="w-10 h-10 flex items-center justify-center font-mono text-xs text-fg-mute">
                        …
                      </span>
                    ) : (
                      <button
                        key={p}
                        onClick={() => goToPage(p as number)}
                        className={`w-10 h-10 flex items-center justify-center font-mono text-xs font-semibold rounded-lg border transition-fast ${
                          page === p
                            ? 'bg-red border-red text-white'
                            : 'border-line text-fg hover:border-red'
                        }`}
                        aria-label={`Page ${p}`}
                        aria-current={page === p ? 'page' : undefined}
                      >
                        {p}
                      </button>
                    )
                  )}

                  <button
                    onClick={() => goToPage(page + 1)}
                    disabled={page === totalPages}
                    className="flex items-center gap-1.5 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] border border-line rounded-lg text-fg hover:border-red transition-fast disabled:opacity-30 disabled:cursor-not-allowed"
                    aria-label="Next page"
                  >
                    Next
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>

                <p className="font-mono text-[10px] text-fg-mute uppercase tracking-[0.15em]">
                  Showing {(page - 1) * ITEMS_PER_PAGE + 1}–{Math.min(page * ITEMS_PER_PAGE, filtered.length)} of {filtered.length}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export function ShopClient(props: ShopClientProps) {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <div className="w-10 h-10 border-2 border-red border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="font-display text-xl font-semibold text-fg">Loading pads…</p>
        </div>
      }
    >
      <ShopContent {...props} />
    </Suspense>
  )
}

