import Link from 'next/link'
import React from 'react'

type Variant = 'primary' | 'outline' | 'ghost' | 'dark' | 'light'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  href?: string
  children: React.ReactNode
  className?: string
}

const variantClasses: Record<Variant, string> = {
  primary: 'bg-red text-white border border-red hover:bg-red-deep hover:border-red-deep hover:shadow-[0_8px_24px_-8px_oklch(0.62_0.24_27/0.6)]',
  outline: 'bg-transparent text-red border-2 border-red hover:bg-red hover:text-white',
  ghost:   'bg-transparent text-red border-0 hover:underline underline-offset-4',
  dark:    'bg-ink-3 text-fg border border-line hover:border-red hover:text-red',
  light:   'bg-bone text-ink border border-line-light hover:bg-mist',
}

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2.5 text-[11px]',
  md: 'px-6 py-3 text-xs',
  lg: 'px-8 py-3.5 text-xs',
}

const base =
  'inline-flex items-center justify-center gap-2 font-mono font-semibold uppercase tracking-[0.15em] transition-fast cursor-pointer select-none rounded-lg'

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`

  if (href) {
    return <Link href={href} className={classes}>{children}</Link>
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
