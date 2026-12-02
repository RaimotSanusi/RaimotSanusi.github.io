import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  as?: 'h1' | 'h2'
  align?: 'left' | 'split'
}

export function SectionHeading({ eyebrow, title, intro, as: Heading = 'h2', align = 'left' }: SectionHeadingProps) {
  const size = Heading === 'h1' ? 'text-5xl sm:text-6xl lg:text-7xl' : 'text-4xl sm:text-5xl lg:text-6xl'
  return (
    <Reveal
      className={
        align === 'split'
          ? 'flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16'
          : 'flex max-w-3xl flex-col gap-6'
      }
    >
      <div className="flex max-w-3xl flex-col gap-6">
        <p className="eyebrow">{eyebrow}</p>
        <Heading className={`display ${size}`}>{title}</Heading>
      </div>
      {intro ? <p className="max-w-md text-base leading-relaxed text-mist lg:text-lg">{intro}</p> : null}
    </Reveal>
  )
}
