import Link from 'next/link'
import { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'outline'
  className?: string
  ariaLabel?: string
}

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  ariaLabel,
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
  
  const variants = {
    primary:
      'bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] shadow-lg shadow-[var(--primary-light)]',
    secondary:
      'bg-[var(--bg-elevated)] text-foreground hover:bg-[var(--bg-hover)] border border-[var(--border)]',
    outline:
      'bg-transparent text-foreground border-2 border-[var(--border)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-elevated)]',
  }

  const classes = `${baseStyles} ${variants[variant]} ${className}`

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}

