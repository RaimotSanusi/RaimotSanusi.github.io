import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const steps = [
  { title: 'Discover', text: 'A structured look at how work actually moves today: people, handovers, tools and the places things slow down.' },
  { title: 'Design', text: 'A clear operating model and system blueprint, agreed with you before anything is built.' },
  { title: 'Build', text: 'Workspaces, automations and dashboards configured inside the tools your team already uses.' },
  { title: 'Embed', text: 'Documentation, training and a review period so the new way of working becomes the normal way.' },
]

export function Process() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section className="mx-auto grid max-w-7xl gap-16 px-6 py-28 lg:grid-cols-12 lg:px-10" aria-labelledby="process-heading">
      <div id="process-heading" className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
        <SectionHeading
          eyebrow="How we work"
          title={
            <>
              A calm, <em className="text-brass">structured</em> way to change how work gets done
            </>
          }
          intro="No disruption for its own sake. Every engagement follows the same four stages, scaled to the size of the problem."
        />
      </div>
      <ol ref={ref} className="relative flex flex-col gap-4 lg:col-span-6 lg:col-start-7">
        <div className="absolute top-6 bottom-6 left-[1.6rem] w-px bg-line" aria-hidden="true">
          <motion.div className="h-full w-full origin-top bg-gradient-to-b from-brass to-wine-bright" style={{ scaleY }} />
        </div>
        {steps.map((step, index) => (
          <Reveal key={step.title} delay={index * 0.05}>
            <li className="relative flex list-none gap-6 rounded-2xl p-2">
              <span className="relative z-10 flex size-[3.2rem] shrink-0 items-center justify-center rounded-full bg-ink font-mono text-xs text-brass ring-1 ring-brass/40 ring-inset">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-2 pt-2.5 pb-8">
                <h3 className="font-serif text-3xl">{step.title}</h3>
                <p className="max-w-md leading-relaxed text-mist">{step.text}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
