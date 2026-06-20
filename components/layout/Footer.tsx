import Link from 'next/link'
import { Wordmark } from './Header'
import { siteConfig } from '@/lib/data'

const SHOP = [
  { label: 'Speed Pads',     href: '/shop?category=speed-pads' },
  { label: 'Control Pads',   href: '/shop?category=control-pads' },
  { label: 'Hybrid Pads',    href: '/shop?category=hybrid-pads' },
  { label: 'Desk Pads',      href: '/shop?category=desk-pads' },
  { label: 'New Arrivals',   href: '/shop?filter=new' },
]

const SUPPORT = [
  { label: 'Contact',        href: '/contact' },
  { label: 'Track Order',    href: '/track-order' },
  { label: 'Shipping',       href: '/contact#shipping' },
  { label: 'Returns',        href: '/contact#returns' },
  { label: 'FAQ',            href: '/contact#faq' },
]

const COMPANY = [
  { label: 'About',          href: '/about' },
  { label: 'Account',        href: '/account' },
  { label: 'Wishlist',       href: '/wishlist' },
]

function FooterLinks({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {links.map((l) => (
        <li key={l.href + l.label}>
          <Link
            href={l.href}
            className="font-body text-sm text-fg-dim hover:text-red transition-fast"
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function Footer() {
  return (
    <footer className="bg-ink-2 border-t border-line mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">

        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 lg:gap-8 mb-12">

          {/* Brand */}
          <div className="col-span-2">
            <Wordmark className="mb-5" />
            <p className="font-body text-sm text-fg-dim leading-relaxed max-w-xs mb-6">
              Mouse pads and desk pads engineered for the dark room. Speed, control, and hybrid weaves — built for the people who live at their desks.
            </p>
            <div className="flex gap-3">
              {[
                { label: 'Instagram', href: siteConfig.instagram, icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z' },
                { label: 'Twitter', href: siteConfig.twitter, icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
                { label: 'Discord', href: siteConfig.discord, icon: 'M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z' },
              ].map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-line text-fg-mute hover:border-red hover:text-red transition-fast"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d={icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-fg mb-5">Shop</h4>
            <FooterLinks links={SHOP} />
          </div>

          {/* Support */}
          <div>
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-fg mb-5">Support</h4>
            <FooterLinks links={SUPPORT} />
          </div>

          {/* Company */}
          <div>
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-fg mb-5">Company</h4>
            <FooterLinks links={COMPANY} />
          </div>
        </div>

        <div className="h-px bg-line mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-fg-mute tracking-[0.12em]">
            &copy; {new Date().getFullYear()} REDLINE. Built for the dark room.
          </p>
          <div className="flex gap-6 flex-wrap justify-center sm:justify-end">
            {['Privacy', 'Terms', 'Glide Guarantee'].map((label) => (
              <Link
                key={label}
                href="#"
                className="font-mono text-[11px] text-fg-mute hover:text-red transition-fast tracking-[0.12em]"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
