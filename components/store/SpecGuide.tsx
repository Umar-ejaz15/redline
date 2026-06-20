interface Props {
  compact?: boolean
}

export function SpecGuide({ compact = false }: Props) {
  const headClass = 'text-left py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-mute font-semibold'
  const cellClass = 'py-2.5 font-mono text-sm text-fg'
  const cellDim = 'py-2.5 font-body text-sm text-fg-dim'

  return (
    <div className={`grid ${compact ? 'gap-4' : 'gap-6 sm:grid-cols-2'}`}>

      {/* Size & dimensions */}
      <div className={`bg-ink-3 rounded-xl border border-line ${compact ? 'p-4' : 'p-5 sm:p-6'}`}>
        <p className="font-mono text-red uppercase text-[10px] font-semibold tracking-[0.2em] mb-1">Size</p>
        <h3 className="font-display text-base sm:text-lg font-semibold text-fg mb-3">Dimensions</h3>
        <div className="overflow-x-auto -mx-1 px-1">
        <table className="w-full min-w-[280px]">
          <thead>
            <tr className="border-b border-line">
              <th className={headClass}>Size</th>
              <th className={`${headClass} text-left`}>Dimensions</th>
              <th className={`${headClass} text-left`}>Best for</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-line/60">
              <td className={cellClass}>S</td>
              <td className={cellClass}>300 × 250 mm</td>
              <td className={cellDim}>Low space, wrist-only aim</td>
            </tr>
            <tr className="border-b border-line/60">
              <td className={cellClass}>M</td>
              <td className={cellClass}>400 × 350 mm</td>
              <td className={cellDim}>Most desks, mid DPI</td>
            </tr>
            <tr className="border-b border-line/60">
              <td className={cellClass}>L</td>
              <td className={cellClass}>450 × 400 mm</td>
              <td className={cellDim}>Low DPI, arm aim</td>
            </tr>
            <tr>
              <td className={cellClass}>XL</td>
              <td className={cellClass}>600 × 500 mm</td>
              <td className={cellDim}>Big flicks, 360s</td>
            </tr>
          </tbody>
        </table>
        </div>
      </div>

      {/* Thickness & feel */}
      <div className={`bg-ink-3 rounded-xl border border-line ${compact ? 'p-4' : 'p-5 sm:p-6'}`}>
        <p className="font-mono text-red uppercase text-[10px] font-semibold tracking-[0.2em] mb-1">Base</p>
        <h3 className="font-display text-base sm:text-lg font-semibold text-fg mb-3">Thickness & Feel</h3>
        <div className="overflow-x-auto -mx-1 px-1">
        <table className="w-full min-w-[280px]">
          <thead>
            <tr className="border-b border-line">
              <th className={headClass}>Thickness</th>
              <th className={`${headClass} text-left`}>Feel</th>
              <th className={`${headClass} text-left`}>Best for</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-line/60">
              <td className={cellClass}>3 mm</td>
              <td className={cellDim}>Low profile, direct</td>
              <td className={cellDim}>Hard floors, travel</td>
            </tr>
            <tr className="border-b border-line/60">
              <td className={cellClass}>4 mm</td>
              <td className={cellDim}>Balanced, plush</td>
              <td className={cellDim}>Most players (default)</td>
            </tr>
            <tr>
              <td className={cellClass}>5 mm</td>
              <td className={cellDim}>Soft, comfort-heavy</td>
              <td className={cellDim}>Long sessions, wrist comfort</td>
            </tr>
          </tbody>
        </table>
        </div>
      </div>
    </div>
  )
}
