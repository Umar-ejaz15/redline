'use client'

import { useState } from 'react'
import { ProductImage } from '@/components/ui/ProductImage'

interface ProductGalleryProps {
  fallbackImages: string[]
  productName: string
  isNew?: boolean
  isRestocked?: boolean
}

export function ProductGallery({
  fallbackImages,
  productName,
  isNew,
  isRestocked,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const galleryLength = Math.min(fallbackImages.length, 4)

  return (
    <div className="flex flex-col gap-3">

      {/* Main */}
      <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-ink-3 border border-line shadow-[0_30px_60px_-25px_rgba(0,0,0,0.7)]">
        <div className="w-full h-full transition-mota ease-out hover:scale-[1.03]">
          <ProductImage
            variant={fallbackImages[activeIndex] ?? 'red'}
            label={productName}
            alt={`${productName} — view ${activeIndex + 1}`}
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority={activeIndex === 0}
          />
        </div>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
          {isNew && (
            <span className="bg-red text-white font-mono font-semibold text-[9px] uppercase tracking-[0.15em] px-2.5 py-1 rounded">
              New
            </span>
          )}
          {isRestocked && (
            <span className="bg-go text-ink font-mono font-semibold text-[9px] uppercase tracking-[0.15em] px-2.5 py-1 rounded">
              Restock
            </span>
          )}
        </div>

        {/* Arrows */}
        {galleryLength > 1 && (
          <>
            <button
              onClick={() => setActiveIndex((i) => (i - 1 + galleryLength) % galleryLength)}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-ink/70 backdrop-blur-sm rounded-full flex items-center justify-center text-fg opacity-70 md:opacity-0 md:group-hover:opacity-100 hover:bg-ink transition-base border border-line"
              aria-label="Previous image"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M9 2L4 7L9 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              onClick={() => setActiveIndex((i) => (i + 1) % galleryLength)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-ink/70 backdrop-blur-sm rounded-full flex items-center justify-center text-fg opacity-70 md:opacity-0 md:group-hover:opacity-100 hover:bg-ink transition-base border border-line"
              aria-label="Next image"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M5 2L10 7L5 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </>
        )}

        <div className="absolute bottom-4 right-4 bg-ink/70 backdrop-blur-sm text-fg font-mono text-[10px] uppercase tracking-[0.15em] px-2.5 py-1 rounded-full border border-line">
          {activeIndex + 1} / {galleryLength}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-2">
        {Array.from({ length: galleryLength }).map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`aspect-4/3 overflow-hidden rounded-lg transition-base border ${
              i === activeIndex
                ? 'border-red ring-1 ring-red'
                : 'border-line hover:border-fg-mute'
            }`}
            aria-label={`View ${productName} — photo ${i + 1}`}
          >
            <ProductImage
              variant={fallbackImages[i] ?? 'red'}
              label={`${i + 1}`}
              alt={`${productName} thumbnail ${i + 1}`}
              sizes="10vw"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
