import { ArrowUpRight } from 'lucide-react'
import type { PointerEvent } from 'react'
import { Link } from 'react-router'
import { services } from '../../content/services'
import { FlowDiagram } from '../ui/FlowDiagram'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

function track(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`)
}

export function ServicesGrid({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10" aria-labelledby="services-heading">
      <div id="services-heading">
        <SectionHeading
          as={headingLevel}
          align="split"
          eyebrow="Services"
          title={
            <>
              Five ways to make your operations <em className="text-brass">easier to run</em>
            </>
          }
          intro="Each engagement starts with how your business actually works, then designs the systems, workflows and visibility around it."
        />
      </div>

      <ul className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {services.map((service, index) => (
          <Reveal
            key={service.slug}
            delay={index * 0.06}
            className={index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}
          >
            <li className="h-full list-none">
              <Link
                to={`/services/${service.slug}/`}
                onPointerMove={track}
                className="group relative flex h-full flex-col gap-8 overflow-hidden rounded-[1.5rem] bg-night p-7 ring-1 ring-line transition-all duration-500 ring-inset hover:-translate-y-1 hover:ring-bone/20 lg:p-8"
              >
                <div className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
                <div className="relative flex items-start justify-between gap-4">
                  <span className="font-mono text-xs text-brass">{service.index}</span>
                  <span className="flex size-10 items-center justify-center rounded-full ring-1 ring-line transition-all duration-500 ring-inset group-hover:bg-bone group-hover:text-ink">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="relative flex flex-col gap-3">
                  <h3 className="font-serif text-3xl leading-tight text-balance">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-mist">{service.tagline}</p>
                </div>
                <div className="relative mt-auto border-t border-line pt-6">
                  <FlowDiagram compact steps={service.diagram} label={`${service.shortTitle} workflow`} />
                </div>
              </Link>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
