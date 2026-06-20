const features = [
  {
    label: 'Free U.S. Shipping',
    sub: 'On orders over $35',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 3h15v13H1z"/><path d="M16 8h4l3 4v4h-7V8z"/>
        <circle cx="5.5" cy="18.5" r="1.5"/><circle cx="18.5" cy="18.5" r="1.5"/>
      </svg>
    ),
  },
  {
    label: '30-Day Glide Guarantee',
    sub: 'Try it. Send it back if it misses.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12A9 9 0 1 1 3.5 6.5"/><path d="M3 3v4h4"/>
      </svg>
    ),
  },
  {
    label: 'Honest Specs',
    sub: 'Dimensions, weave, base — all measured',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18"/><path d="M7 14l4-4 3 3 5-6"/>
      </svg>
    ),
  },
  {
    label: 'Fast Dispatch',
    sub: 'Ships within 24 hours',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/>
      </svg>
    ),
  },
]

export function FeatureStrip() {
  return (
    <div className="bg-ink-2 border-y border-line py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6">
          {features.map((f, i) => (
            <div
              key={f.label}
              className={`flex items-start gap-3 px-4 sm:px-6 ${i < features.length - 1 ? 'md:border-r border-line' : ''}`}
            >
              <div className="text-red shrink-0 mt-0.5">{f.icon}</div>
              <div>
                <p className="font-mono font-semibold text-fg text-[11px] tracking-[0.15em] uppercase">{f.label}</p>
                <p className="font-body text-fg-dim text-xs mt-0.5 leading-relaxed">{f.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
