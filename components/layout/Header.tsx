'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { useWishlist } from '@/context/WishlistContext'
import { MobileNav } from './MobileNav'
import { SearchOverlay } from './SearchOverlay'
import { ThemeToggle } from './ThemeSync'

const NAV = [
  { label: 'Speed',     href: '/shop?category=speed-pads' },
  { label: 'Control',   href: '/shop?category=control-pads' },
  { label: 'Hybrid',    href: '/shop?category=hybrid-pads' },
  { label: 'Desk Pads', href: '/shop?category=desk-pads' },
  { label: 'About',     href: '/about' },
]

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <span className="relative flex items-center justify-center w-6 h-6 rounded-md bg-ink-3 border border-line">
        <span className="block h-px w-3.5 bg-red" />
        <span className="absolute right-1 w-1 h-1 rounded-full bg-red-bright" />
      </span>
      <span className="font-display font-bold tracking-[-0.02em] text-fg leading-none">
        RED<span className="text-red">LINE</span>
      </span>
    </span>
  )
}

export function Header() {
  const { count: cartCount, openCart } = useCart()
  const { count: wishlistCount } = useWishlist()
  const [scrolled, setScrolled] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const iconCls = 'text-fg-dim hover:text-red transition-fast'
  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-base ${
          scrolled
            ? 'bg-ink/90 backdrop-blur-md border-b border-line shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]'
            : 'bg-ink/60 backdrop-blur-sm border-b border-line/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18">

            {/* ── LEFT ──────────────────────────────────────────────────── */}
            <div className="flex items-center gap-3 lg:min-w-44">
              <button
                onClick={() => setMobileNavOpen(true)}
                className="lg:hidden flex flex-col justify-center gap-[5px] w-10 h-10 -ml-2 text-fg"
                aria-label="Open navigation"
              >
                <span className="block h-px w-5 rounded-full bg-current" />
                <span className="block h-px w-3.5 rounded-full bg-current" />
                <span className="block h-px w-5 rounded-full bg-current" />
              </button>

              <Link href="/" className="hidden lg:block" aria-label="REDLINE — Home">
                <Wordmark />
              </Link>
            </div>

            {/* ── CENTER ────────────────────────────────────────────────── */}
            <div className="flex-1 flex justify-center">
              <Link href="/" className="lg:hidden" aria-label="REDLINE — Home">
                <Wordmark />
              </Link>

              <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Main navigation">
                {NAV.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="relative font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-fg-dim hover:text-fg transition-fast group whitespace-nowrap"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-red transition-base group-hover:w-full" />
                  </Link>
                ))}
              </nav>
            </div>

            {/* ── RIGHT ─────────────────────────────────────────────────── */}
            <div className="flex items-center justify-end gap-0.5 sm:gap-1 lg:min-w-44">

              <button
                onClick={() => setSearchOpen(true)}
                className={`p-3 rounded-lg transition-fast hover:scale-105 ${iconCls}`}
                aria-label="Search"
              >
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <circle cx="8.5" cy="8.5" r="5.5"/><line x1="13.5" y1="13.5" x2="18" y2="18"/>
                </svg>
              </button>

              <ThemeToggle />

              <Link
                href="/wishlist"
                className={`hidden sm:flex relative p-3 rounded-lg transition-fast hover:scale-105 ${iconCls}`}
                aria-label={`Wishlist${wishlistCount > 0 ? `, ${wishlistCount} items` : ''}`}
              >
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 17.5C10 17.5 3.5 13.5 3.5 8A3.5 3.5 0 0 1 10 5a3.5 3.5 0 0 1 6.5 3c0 5.5-6.5 9.5-6.5 9.5Z"/>
                </svg>
                {wishlistCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 min-w-3.5 h-3.5 px-1 flex items-center justify-center rounded-full bg-red text-white font-mono font-bold text-[8px]">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link
                href="/account"
                className={`relative p-3 rounded-lg transition-fast hover:scale-105 ${iconCls}`}
                aria-label="Account"
              >
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="10" cy="7" r="4"/>
                  <path d="M3 19c0-4 3.1-7 7-7s7 3 7 7"/>
                </svg>
              </Link>

              <button
                onClick={openCart}
                className={`relative p-3 rounded-lg transition-fast hover:scale-105 ${iconCls}`}
                aria-label={`Cart, ${cartCount} items`}
              >
                <svg width="18" height="19" viewBox="0 0 20 22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M6 8V5a4 4 0 0 1 8 0v3"/>
                  <rect x="2" y="8" width="16" height="13" rx="1.5"/>
                </svg>
                {cartCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 min-w-3.5 h-3.5 px-1 flex items-center justify-center rounded-full bg-red text-white font-mono font-bold text-[8px]">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileNav isOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}

