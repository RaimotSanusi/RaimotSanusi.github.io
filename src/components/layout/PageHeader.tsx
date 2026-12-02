import { ChevronRight } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

type Crumb = { label: string; href?: string }

type PageHeaderProps = {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  crumbs?: Crumb[]
  children?: ReactNode
}

export function PageHeader({ eyebrow, title, intro, crumbs, children }: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      <div className="hairline-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" aria-hidden="true" />
      <div className="absolute -top-40 right-0 -z-10 size-[40rem] rounded-full bg-wine/20 blur-[130px]" aria-hidden="true" />
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pt-40 pb-20 lg:px-10 lg:pt-48 lg:pb-24">
        {crumbs ? (
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-mist">
              {crumbs.map((crumb, index) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  {crumb.href ? (
                    <Link to={crumb.href} className="hover:text-bone">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-bone/80">
                      {crumb.label}
                    </span>
                  )}
                  {index < crumbs.length - 1 ? <ChevronRight className="size-3" aria-hidden="true" /> : null}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <motion.p className="eyebrow" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
          {eyebrow}
        </motion.p>
        <motion.h1
          className="display max-w-5xl text-5xl sm:text-6xl lg:text-[5.2rem]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {title}
        </motion.h1>
        {intro ? (
          <motion.p
            className="max-w-2xl text-lg leading-relaxed text-bone/70"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {intro}
          </motion.p>
        ) : null}
        {children}
      </div>
    </section>
  )
}
