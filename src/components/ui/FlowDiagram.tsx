import { motion } from 'motion/react'
import { Fragment } from 'react'

type FlowDiagramProps = {
  steps: string[]
  label: string
  compact?: boolean
}

/** Animated left-to-right workflow diagram used on service cards, service pages and projects. */
export function FlowDiagram({ steps, label, compact = false }: FlowDiagramProps) {
  return (
    <figure aria-label={label} className="w-full">
      <ol className={`flex items-stretch ${compact ? 'gap-0' : 'flex-col gap-0 md:flex-row'}`}>
        {steps.map((step, index) => (
          <Fragment key={step}>
            <motion.li
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`relative flex min-w-0 flex-1 ${compact ? 'flex-col items-center gap-2 text-center' : 'items-center gap-3 rounded-2xl bg-white/[0.03] p-4 ring-1 ring-line ring-inset md:flex-col md:items-start md:gap-4 md:p-5'}`}
            >
              <span
                className={`flex shrink-0 items-center justify-center rounded-full font-mono ring-1 ring-inset ${
                  index === steps.length - 1 ? 'bg-wine/40 text-bone ring-wine-bright/60' : 'bg-navy text-brass ring-brass/30'
                } ${compact ? 'size-7 text-[0.6rem]' : 'size-9 text-xs'}`}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className={compact ? 'text-[0.68rem] leading-tight text-mist' : 'text-sm leading-snug text-bone/85'}>{step}</span>
            </motion.li>
            {index < steps.length - 1 ? (
              <li aria-hidden="true" className={compact ? 'mt-3.5 flex w-6 shrink-0 items-start sm:w-8' : 'flex h-6 items-center justify-center md:h-auto md:w-6'}>
                <svg className={compact ? 'h-1 w-full' : 'h-full w-1 md:h-1 md:w-full'} preserveAspectRatio="none" viewBox="0 0 24 2">
                  <line x1="0" y1="1" x2="24" y2="1" stroke="#c4ac84" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="4 4" className="animate-dash" vectorEffect="non-scaling-stroke" />
                </svg>
              </li>
            ) : null}
          </Fragment>
        ))}
      </ol>
    </figure>
  )
}
