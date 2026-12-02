import { CtaBand } from '../components/home/CtaBand'
import { PageHeader } from '../components/layout/PageHeader'
import { Portrait } from '../components/ui/Portrait'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { site } from '../content/site'

const principles = [
  { title: 'Operations first, tools second', text: 'Software decisions come after understanding how work, decisions and responsibility actually flow through your business.' },
  { title: 'Built to be owned', text: 'Every system is documented and explained so your team can run, adapt and improve it without depending on me.' },
  { title: 'Calm, measurable change', text: 'Improvements are introduced in stages, with clear before-and-after measures, so the business keeps running while it gets better.' },
  { title: 'Intelligence with judgement', text: 'Automation and AI are used where they remove repetitive effort, not where they replace the judgement your clients pay for.' },
]

export function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
        eyebrow="About"
        title={
          <>
            I design the systems that let service businesses <em className="text-wine-bright">grow without the chaos</em>
          </>
        }
        intro={site.positioning}
      />

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-28 lg:grid-cols-12 lg:px-10">
        <Reveal className="lg:col-span-4">
          <Portrait className="lg:sticky lg:top-32" />
        </Reveal>
        <div className="flex flex-col gap-8 text-lg leading-relaxed text-bone/80 lg:col-span-7 lg:col-start-6">
          <Reveal>
            <p className="font-serif text-3xl leading-snug text-bone sm:text-4xl">
              Growing professional-services firms rarely struggle because of a lack of talent. They struggle because the way work is organised hasn&apos;t kept pace with the business.
            </p>
          </Reveal>
          <Reveal>
            <p>
              I&apos;m {site.name}, and I work with agencies, consultancies, studios and other service businesses to bring structure to their operations. That means mapping how work really happens, designing clearer processes and connecting the tools a team relies on every day.
            </p>
          </Reveal>
          <Reveal>
            <p>
              My work sits between operations and technology. I build workspaces, client onboarding flows, automations and reporting dashboards, and I design them around the people who will use them. The goal is always the same: less time chasing information, and more time doing the work your clients value.
            </p>
          </Reveal>
          <Reveal>
            <p>
              I work remotely with founders and operations leads across the {site.regions.slice(0, -1).join(', ')} and {site.regions.at(-1)}.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-night">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <SectionHeading eyebrow="Principles" title="How I approach every engagement" />
          <ul className="mt-16 grid gap-px overflow-hidden rounded-[1.5rem] bg-line ring-1 ring-line ring-inset sm:grid-cols-2">
            {principles.map((principle, index) => (
              <li key={principle.title} className="flex flex-col gap-4 bg-night p-8 lg:p-10">
                <span className="font-mono text-xs text-brass">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="font-serif text-3xl">{principle.title}</h3>
                <p className="leading-relaxed text-mist">{principle.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-28">
        <CtaBand title="Let’s look at how your business runs today." />
      </div>
    </>
  )
}
