import { siteConfig } from '@/lib/data'

export function AnnouncementBar() {
  const items = siteConfig.announcement
  const segments = items.map((item, i) => (
    <span key={i} className="inline-flex items-center gap-5 px-5">
      <span className="w-1 h-1 rounded-full bg-red" aria-hidden="true" />
      {item}
    </span>
  ))

  return (
    <div
      className="h-9 overflow-hidden flex items-center select-none shrink-0 bg-ink-2 border-b border-line"
      aria-label="Store announcements"
    >
      <div
        className="animate-marquee flex whitespace-nowrap font-mono text-fg-dim text-[10px] tracking-[0.2em] uppercase"
        aria-hidden="true"
      >
        {segments}
        {segments}
      </div>
    </div>
  )
}
