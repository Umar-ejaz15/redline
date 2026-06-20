interface PadPalette {
  surface: string
  weave: string
  accent: string
  edge: string
}

const PALETTE: Record<string, PadPalette> = {
  red:      { surface: 'linear-gradient(135deg, oklch(0.45 0.20 27) 0%, oklch(0.28 0.10 27) 100%)', weave: 'oklch(0.20 0.06 27)', accent: 'oklch(0.74 0.25 27)', edge: 'oklch(0.55 0.18 27)' },
  crimson:  { surface: 'linear-gradient(135deg, oklch(0.38 0.18 27) 0%, oklch(0.22 0.08 27) 100%)', weave: 'oklch(0.18 0.05 27)', accent: 'oklch(0.68 0.24 27)', edge: 'oklch(0.48 0.16 27)' },
  'red-deep': { surface: 'linear-gradient(135deg, oklch(0.30 0.14 27) 0%, oklch(0.18 0.06 27) 100%)', weave: 'oklch(0.14 0.04 27)', accent: 'oklch(0.62 0.24 27)', edge: 'oklch(0.40 0.12 27)' },
  ember:    { surface: 'linear-gradient(135deg, oklch(0.30 0.10 35) 0%, oklch(0.18 0.04 30) 100%)', weave: 'oklch(0.16 0.04 30)', accent: 'oklch(0.62 0.24 27)', edge: 'oklch(0.40 0.10 32)' },
  carbon:   { surface: 'linear-gradient(135deg, oklch(0.25 0.006 27) 0%, oklch(0.16 0.005 27) 100%)', weave: 'oklch(0.13 0.004 27)', accent: 'oklch(0.62 0.24 27)', edge: 'oklch(0.34 0.006 27)' },
  black:    { surface: 'linear-gradient(135deg, oklch(0.22 0.003 27) 0%, oklch(0.14 0.003 27) 100%)', weave: 'oklch(0.12 0.003 27)', accent: 'oklch(0.62 0.24 27)', edge: 'oklch(0.30 0.004 27)' },
  slate:    { surface: 'linear-gradient(135deg, oklch(0.30 0.006 270) 0%, oklch(0.20 0.005 270) 100%)', weave: 'oklch(0.16 0.004 270)', accent: 'oklch(0.62 0.24 27)', edge: 'oklch(0.38 0.006 270)' },
  oxide:    { surface: 'linear-gradient(135deg, oklch(0.32 0.08 30) 0%, oklch(0.20 0.05 30) 100%)', weave: 'oklch(0.16 0.04 30)', accent: 'oklch(0.66 0.24 27)', edge: 'oklch(0.42 0.10 30)' },
  shadow:   { surface: 'linear-gradient(135deg, oklch(0.28 0.004 27) 0%, oklch(0.17 0.004 27) 100%)', weave: 'oklch(0.14 0.003 27)', accent: 'oklch(0.62 0.24 27)', edge: 'oklch(0.34 0.004 27)' },
}

interface Props {
  variant?: string
  className?: string
  label?: string
}

export function PlaceholderImage({ variant = 'red', className = '', label }: Props) {
  const p = PALETTE[variant] ?? PALETTE['red']

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{ background: p.surface }}
      aria-hidden="true"
    >
      {/* Diagonal weave — cross-hatch fabric texture */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, ${p.weave}1F 0px, ${p.weave}1F 1px, transparent 1px, transparent 4px), repeating-linear-gradient(-45deg, ${p.weave}1F 0px, ${p.weave}1F 1px, transparent 1px, transparent 4px)`,
        }}
      />

      {/* Top-light for dimension */}
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 22% 12%, rgba(255,255,255,0.14) 0%, transparent 55%)' }}
      />

      {/* Stitched edge — inset border */}
      <div
        className="absolute inset-2 rounded-[3px]"
        style={{ border: `1px dashed ${p.edge}66` }}
      />

      {/* The redline — horizontal accent bar */}
      <div className="absolute left-0 right-0 top-[58%] flex items-center px-4">
        <div className="h-px flex-1" style={{ background: `linear-gradient(90deg, transparent, ${p.accent}99 12%, ${p.accent} 40%, ${p.accent} 60%, ${p.accent}55 88%, transparent)` }} />
        <div className="ml-2 w-1.5 h-1.5 rounded-full" style={{ background: p.accent }} />
      </div>

      {/* Corner registration ticks */}
      <div className="absolute top-3 left-3 w-3 h-3" style={{ borderTop: `1px solid ${p.accent}AA`, borderLeft: `1px solid ${p.accent}AA` }} />
      <div className="absolute top-3 right-3 w-3 h-3" style={{ borderTop: `1px solid ${p.accent}AA`, borderRight: `1px solid ${p.accent}AA` }} />

      {/* Brand mark */}
      <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
        <span className="font-mono text-[8px] uppercase tracking-[0.2em]" style={{ color: p.accent, opacity: 0.7 }}>
          REDLINE
        </span>
        {label && (
          <span className="font-mono text-[8px] uppercase tracking-[0.15em]" style={{ color: p.edge }}>
            · {label}
          </span>
        )}
      </div>
    </div>
  )
}
