import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

type ButtonLinkProps = {
  to: string
  children: ReactNode
  variant?: 'primary' | 'ghost'
  className?: string
}

const styles = {
  primary:
    'bg-bone text-ink hover:bg-white shadow-[0_0_0_1px_rgb(236_231_223/0.2),0_12px_40px_-12px_rgb(125_36_51/0.7)]',
  ghost: 'text-bone ring-1 ring-line ring-inset hover:ring-bone/40 hover:bg-white/[0.03]',
}

export function ButtonLink({ to, children, variant = 'primary', className = '' }: ButtonLinkProps) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-all duration-300 ${styles[variant]} ${className}`}
    >
      <span>{children}</span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  )
}
