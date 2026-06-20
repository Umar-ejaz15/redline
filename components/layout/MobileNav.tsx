'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { Wordmark } from './Header'

interface MobileNavProps {
  isOpen: boolean
  onClose: () => void
}

const navLinks = [
  { label: 'Speed',     href: '/shop?category=speed-pads' },
  { label: 'Control',   href: '/shop?category=control-pads' },
  { label: 'Hybrid',    href: '/shop?category=hybrid-pads' },
  { label: 'Desk Pads', href: '/shop?category=desk-pads' },
  { label: 'About',     href: '/about' },
  { label: 'Contact',   href: '/contact' },
]

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    if (isOpen) {
      document.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  return (
    <>
      <div
        className={`fixed inset-0 z-60 bg-ink/70 backdrop-blur-sm transition-base ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed top-0 left-0 z-70 h-full w-[min(300px,86vw)] bg-ink-2 flex flex-col shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-line">
          <Link href="/" onClick={onClose} aria-label="REDLINE — Home">
            <Wordmark />
          </Link>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-md text-fg-dim hover:text-red transition-fast"
            aria-label="Close menu"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <line x1="2" y1="2" x2="14" y2="14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
              <line x1="14" y1="2" x2="2" y2="14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <nav className="flex flex-col py-3 overflow-y-auto flex-1">
          {navLinks.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              onClick={onClose}
              className="group flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-fg-dim hover:text-red hover:bg-red/5 transition-fast px-5 py-4 border-b border-line/40"
            >
              <span className="h-px w-4 bg-line group-hover:w-6 group-hover:bg-red transition-base" />
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="px-5 py-4 border-t border-line flex items-center gap-5">
          <Link
            href="/account"
            onClick={onClose}
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute hover:text-red transition-fast"
          >
            Account
          </Link>
          <span className="w-px h-3 bg-line" aria-hidden="true" />
          <Link
            href="/wishlist"
            onClick={onClose}
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute hover:text-red transition-fast"
          >
            Wishlist
          </Link>
        </div>
      </div>
    </>
  )
}
