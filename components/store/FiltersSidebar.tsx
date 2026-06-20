'use client'

import { useState } from 'react'
import type { FilterState, SurfaceType } from '@/types'

interface FiltersSidebarProps {
  onFilterChange: (filters: FilterState) => void
  currentFilters: FilterState
}

const categoryOptions = [
  { slug: 'speed-pads',   label: 'Speed' },
  { slug: 'control-pads', label: 'Control' },
  { slug: 'hybrid-pads',  label: 'Hybrid' },
  { slug: 'desk-pads',    label: 'Desk Pads' },
]

const surfaceOptions: { value: SurfaceType; label: string }[] = [
  { value: 'speed',   label: 'Speed' },
  { value: 'control', label: 'Control' },
  { value: 'hybrid',  label: 'Hybrid' },
]

const PRICE_PRESETS = [
  { label: 'Under $20',  min: 0,  max: 20 },
  { label: '$20 – $30',  min: 20, max: 30 },
  { label: '$30 – $45',  min: 30, max: 45 },
  { label: '$45 +',      min: 45, max: 200 },
]

type ExpandedKey = 'category' | 'surface' | 'price'

interface SectionProps {
  label: string
  sectionKey: ExpandedKey
  count?: number
  expanded: Record<ExpandedKey, boolean>
  onToggle: (key: ExpandedKey) => void
}

function FilterSection({ label, sectionKey, count, expanded, onToggle }: SectionProps) {
  return (
    <button
      onClick={() => onToggle(sectionKey)}
      className="flex items-center justify-between w-full py-3.5 group"
    >
      <div className="flex items-center gap-2">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-fg">
          {label}
        </span>
        {count != null && count > 0 && (
          <span className="min-w-4 h-4 px-1 flex items-center justify-center rounded-full bg-red text-white font-mono font-bold text-[8px]">
            {count}
          </span>
        )}
      </div>
      <svg
        width="11" height="11" viewBox="0 0 12 12" fill="none"
        className={`text-fg-mute transition-fast ${expanded[sectionKey] ? 'rotate-180' : ''}`}
      >
        <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}

export function FiltersSidebar({ onFilterChange, currentFilters }: FiltersSidebarProps) {
  const [expanded, setExpanded] = useState<Record<ExpandedKey, boolean>>({
    category: true,
    surface: false,
    price: false,
  })

  const toggle = (s: ExpandedKey) => setExpanded((p) => ({ ...p, [s]: !p[s] }))

  const handleCategory = (slug: string) => {
    const cats = currentFilters.categories.includes(slug)
      ? currentFilters.categories.filter((c) => c !== slug)
      : [...currentFilters.categories, slug]
    onFilterChange({ ...currentFilters, categories: cats })
  }

  const handleSurface = (s: SurfaceType) => {
    const surfaces = currentFilters.surfaces.includes(s)
      ? currentFilters.surfaces.filter((x) => x !== s)
      : [...currentFilters.surfaces, s]
    onFilterChange({ ...currentFilters, surfaces })
  }

  const handlePricePreset = (min: number, max: number) =>
    onFilterChange({ ...currentFilters, priceMin: min, priceMax: max })

  const isPresetActive = (min: number, max: number) =>
    currentFilters.priceMin === min && currentFilters.priceMax === max

  const activeFilterCount =
    currentFilters.categories.length +
    currentFilters.surfaces.length +
    (currentFilters.priceMin > 0 || currentFilters.priceMax < 200 ? 1 : 0)

  const clearAll = () =>
    onFilterChange({ categories: [], priceMin: 0, priceMax: 200, surfaces: [] })

  const sectionProps = { expanded, onToggle: toggle }
  const checkCls = (active: boolean) =>
    `flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-lg transition-fast ${
      active ? 'bg-red/10 text-fg' : 'text-fg-dim hover:bg-ink-3 hover:text-fg'
    }`

  return (
    <div className="w-full">

      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-fg">Filter</span>
          {activeFilterCount > 0 && (
            <span className="font-mono text-[9px] font-bold bg-red text-white px-1.5 py-0.5 rounded-full">{activeFilterCount}</span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button onClick={clearAll} className="font-mono text-[10px] uppercase tracking-[0.15em] text-fg-mute hover:text-red transition-fast">
            Clear
          </button>
        )}
      </div>

      {/* Category */}
      <div className="border-t border-line">
        <FilterSection label="Category" sectionKey="category" count={currentFilters.categories.length} {...sectionProps} />
        {expanded.category && (
          <div className="pb-4 flex flex-col gap-1">
            {categoryOptions.map((cat) => {
              const active = currentFilters.categories.includes(cat.slug)
              return (
                <button key={cat.slug} onClick={() => handleCategory(cat.slug)} className={checkCls(active)}>
                  <span className={`w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 transition-fast ${active ? 'bg-red border-red' : 'border-line'}`}>
                    {active && (
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1 4L3 6L7 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  <span className="font-body text-sm">{cat.label}</span>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Surface */}
      <div className="border-t border-line">
        <FilterSection label="Surface" sectionKey="surface" count={currentFilters.surfaces.length} {...sectionProps} />
        {expanded.surface && (
          <div className="pb-4 flex flex-col gap-1">
            {surfaceOptions.map((opt) => {
              const active = currentFilters.surfaces.includes(opt.value)
              return (
                <button key={opt.value} onClick={() => handleSurface(opt.value)} className={checkCls(active)}>
                  <span className={`w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 transition-fast ${active ? 'bg-red border-red' : 'border-line'}`}>
                    {active && (
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1 4L3 6L7 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  <span className="font-body text-sm">{opt.label}</span>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Price */}
      <div className="border-t border-line">
        <FilterSection
          label="Price"
          sectionKey="price"
          count={currentFilters.priceMin > 0 || currentFilters.priceMax < 200 ? 1 : 0}
          {...sectionProps}
        />
        {expanded.price && (
          <div className="pb-4 flex flex-col gap-1.5">
            {PRICE_PRESETS.map((p) => {
              const active = isPresetActive(p.min, p.max)
              return (
                <button
                  key={p.label}
                  onClick={() => handlePricePreset(p.min, p.max)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-fast ${
                    active ? 'bg-red/10 text-fg' : 'text-fg-dim hover:bg-ink-3 hover:text-fg'
                  }`}
                >
                  <span className="font-body text-sm">{p.label}</span>
                  {active && (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M1.5 5L4 7.5L8.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              )
            })}

            <div className="mt-2 px-1">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-fg-mute mb-2">Custom Range</p>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={currentFilters.priceMin}
                  onChange={(e) => onFilterChange({ ...currentFilters, priceMin: Number(e.target.value) })}
                  className="flex-1 border border-line bg-ink-3 text-fg font-mono text-xs px-3 py-2 rounded-lg focus:outline-none focus:border-red transition-fast w-full"
                  placeholder="Min"
                />
                <span className="text-fg-mute text-xs">—</span>
                <input
                  type="number"
                  value={currentFilters.priceMax}
                  onChange={(e) => onFilterChange({ ...currentFilters, priceMax: Number(e.target.value) })}
                  className="flex-1 border border-line bg-ink-3 text-fg font-mono text-xs px-3 py-2 rounded-lg focus:outline-none focus:border-red transition-fast w-full"
                  placeholder="Max"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-line" />
    </div>
  )
}
