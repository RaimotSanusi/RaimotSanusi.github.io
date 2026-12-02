import { Check } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { CtaBand } from '../components/home/CtaBand'
import { PageHeader } from '../components/layout/PageHeader'
import { ButtonLink } from '../components/ui/ButtonLink'
import { FlowDiagram } from '../components/ui/FlowDiagram'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { getService, services } from '../content/services'
import { NotFoundPage } from './NotFoundPage'

export function ServicePage() {
  const { slug } = useParams()
  const service = getService(slug)
  if (!service) return <NotFoundPage />
  const others = services.filter((item) => item.slug !== service.slug)

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: service.shortTitle }]}
        eyebrow={`Service ${service.index}`}
        title={service.title}
        intro={service.summary}
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <ButtonLink to="/contact/">Discuss this service</ButtonLink>
        </div>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <Reveal className="rounded-[1.5rem] bg-night p-6 ring-1 ring-line ring-inset sm:p-10">
          <p className="mb-8 text-xs tracking-[0.2em] text-brass uppercase">How the system flows</p>
          <FlowDiagram steps={service.diagram} label={`${service.shortTitle} workflow diagram`} />
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-6 pb-24 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Is this for you?" title="Signs you need this" />
        </div>
        <ul className="flex flex-col lg:col-span-6 lg:col-start-7">
          {service.signals.map((signal, index) => (
            <Reveal key={signal} delay={index * 0.05}>
              <li className="flex list-none gap-4 border-b border-line py-5 text-lg text-bone/85">
                <span className="mt-1.5 size-2 shrink-0 rounded-full bg-wine-bright" aria-hidden="true" />
                {signal}
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-night">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <SectionHeading eyebrow="Outcomes" title="What changes for your business" />
          <ul className="mt-14 grid gap-4 md:grid-cols-3">
            {service.outcomes.map((outcome, index) => (
              <Reveal key={outcome.title} delay={index * 0.08} className="h-full">
                <li className="flex h-full list-none flex-col gap-3 rounded-2xl bg-ink/60 p-7 ring-1 ring-line ring-inset">
                  <h3 className="font-serif text-2xl">{outcome.title}</h3>
                  <p className="leading-relaxed text-mist">{outcome.text}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-2 lg:px-10">
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow="Deliverables" title="What you receive" />
          <ul className="flex flex-col gap-3">
            {service.deliverables.map((item) => (
              <li key={item} className="flex gap-3 text-bone/85">
                <Check className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 pt-4">
            <p className="text-xs tracking-[0.2em] text-mist uppercase">Typical tools</p>
            <ul className="flex flex-wrap gap-2">
              {service.tools.map((tool) => (
                <li key={tool} className="rounded-full px-3 py-1.5 text-xs text-bone/80 ring-1 ring-line ring-inset">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow="Process" title="How it runs" />
          <ol className="flex flex-col gap-4">
            {service.process.map((step, index) => (
              <li key={step.title} className="flex gap-5 rounded-2xl bg-night p-6 ring-1 ring-line ring-inset">
                <span className="font-mono text-xs text-brass">{String(index + 1).padStart(2, '0')}</span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-lg font-medium">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-mist">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <p className="mb-6 text-xs tracking-[0.2em] text-mist uppercase">Other services</p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((item) => (
            <li key={item.slug}>
              <Link
                to={`/services/${item.slug}/`}
                className="flex h-full flex-col gap-2 rounded-2xl p-5 ring-1 ring-line transition-colors ring-inset hover:bg-night hover:ring-bone/20"
              >
                <span className="font-mono text-xs text-brass">{item.index}</span>
                <span className="font-serif text-xl leading-snug">{item.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  )
}
