import { Info } from 'lucide-react'
import { useParams } from 'react-router'
import { CtaBand } from '../components/home/CtaBand'
import { PageHeader } from '../components/layout/PageHeader'
import { FlowDiagram } from '../components/ui/FlowDiagram'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { getProject } from '../content/projects'
import { NotFoundPage } from './NotFoundPage'

export function ProjectPage() {
  const { slug } = useParams()
  const project = getProject(slug)
  if (!project) return <NotFoundPage />
  const demo = project.kind === 'demonstration'

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Work & Insights', href: '/work/' }, { label: project.title }]}
        eyebrow={`${project.sector} · ${project.service}`}
        title={project.title}
        intro={project.summary}
      >
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-wine/30 px-3 py-1 text-xs text-bone ring-1 ring-wine-bright/40 ring-inset">
            {demo ? 'Demonstration project' : 'Client project'}
          </span>
          <span className="rounded-full px-3 py-1 text-xs text-mist ring-1 ring-line ring-inset">{project.status}</span>
        </div>
      </PageHeader>

      {demo ? (
        <div className="mx-auto max-w-7xl px-6 pt-12 lg:px-10">
          <p className="flex gap-3 rounded-2xl bg-navy/60 p-5 text-sm leading-relaxed text-bone/80 ring-1 ring-line ring-inset">
            <Info className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" />
            This is a demonstration project based on a realistic but fictional scenario. It shows how I would approach the problem; it is not a record of client work or measured results.
          </p>
        </div>
      ) : null}

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="The challenge" title="Where things were breaking" />
        </div>
        <Reveal className="lg:col-span-6 lg:col-start-7">
          <p className="text-lg leading-relaxed text-bone/80">{project.challenge}</p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <Reveal className="rounded-[1.5rem] bg-night p-6 ring-1 ring-line ring-inset sm:p-10">
          <p className="mb-8 text-xs tracking-[0.2em] text-brass uppercase">Designed workflow</p>
          <FlowDiagram steps={project.workflow} label={`${project.title} workflow diagram`} />
        </Reveal>
      </section>

      <section className="border-y border-line bg-night">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <SectionHeading eyebrow="Approach" title="How the system was designed" />
          <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {project.approach.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06} className="h-full">
                <li className="flex h-full list-none flex-col gap-3 rounded-2xl bg-ink/60 p-7 ring-1 ring-line ring-inset">
                  <span className="font-mono text-xs text-brass">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="font-serif text-2xl">{step.title}</h3>
                  <p className="leading-relaxed text-mist">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-3 lg:px-10">
        <div className="flex flex-col gap-4">
          <h2 className="text-xs tracking-[0.2em] text-brass uppercase">System components</h2>
          <ul className="flex flex-col gap-2 text-bone/85">
            {project.components.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-xs tracking-[0.2em] text-brass uppercase">Tools</h2>
          <ul className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <li key={tool} className="rounded-full px-3 py-1.5 text-xs text-bone/80 ring-1 ring-line ring-inset">
                {tool}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-xs tracking-[0.2em] text-brass uppercase">Key takeaways</h2>
          <ul className="flex flex-col gap-3 text-sm leading-relaxed text-mist">
            {project.learnings.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Facing a similar challenge in your business?" />
    </>
  )
}
