interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({ eyebrow, title, subtitle, align = 'left', className = '' }: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'items-center text-center' : 'items-start text-left'

  return (
    <div className={`flex flex-col gap-3 ${alignClass} ${className}`}>
      {eyebrow && (
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-red">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-fg font-semibold leading-[1.05] tracking-[-0.02em]">
        {title}
      </h2>
      {subtitle && (
        <p className="font-body text-fg-dim text-base max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
      <div
        className={`h-px bg-red ${align === 'center' ? 'self-center' : 'self-start'}`}
        style={{ width: 48 }}
      />
    </div>
  )
}
