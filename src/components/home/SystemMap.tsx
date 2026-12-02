import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const nodes = [
  { id: 'crm', label: 'Client records', x: 18, y: 22, text: 'One source of truth for every client, contact and conversation, so nobody has to ask where the latest details live.' },
  { id: 'projects', label: 'Project delivery', x: 82, y: 22, text: 'Work moves through clear stages with owners and due dates, and status is visible without a meeting.' },
  { id: 'intake', label: 'Intake & onboarding', x: 8, y: 62, text: 'Enquiries and new clients follow a repeatable path, from first form to kick-off, with nothing dropped.' },
  { id: 'finance', label: 'Billing & finance', x: 92, y: 62, text: 'Invoicing and payments connect to delivery, so revenue reflects the work actually completed.' },
  { id: 'knowledge', label: 'Knowledge base', x: 30, y: 90, text: 'Processes, templates and decisions are documented where the team already works.' },
  { id: 'reporting', label: 'Reporting', x: 70, y: 90, text: 'Leadership dashboards draw from live operational data instead of manually assembled spreadsheets.' },
]

export function SystemMap() {
  const [active, setActive] = useState(nodes[1].id)
  const current = nodes.find((node) => node.id === active) ?? nodes[0]

  return (
    <section className="relative overflow-hidden border-y border-line bg-night" aria-labelledby="system-heading">
      <div className="hairline-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse,black,transparent_70%)]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 py-28 lg:grid-cols-12 lg:items-center lg:px-10">
        <div className="flex flex-col gap-10 lg:col-span-5">
          <div id="system-heading">
            <SectionHeading
              eyebrow="Connected operations"
              title={
                <>
                  Your tools, working as <em className="text-wine-bright">one system</em>
                </>
              }
              intro="Most growing firms already own good software. The friction lives in the gaps between it. Select a part of the system to see what changes."
            />
          </div>
          <div className="min-h-36 rounded-2xl bg-ink/60 p-6 ring-1 ring-line ring-inset" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col gap-2"
              >
                <p className="font-serif text-2xl">{current.label}</p>
                <p className="text-sm leading-relaxed text-mist">{current.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <Reveal className="lg:col-span-7">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-2xl">
            <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {nodes.map((node) => (
                <line
                  key={node.id}
                  x1="50"
                  y1="56"
                  x2={node.x}
                  y2={node.y}
                  stroke={node.id === active ? '#c25b6a' : '#c4ac84'}
                  strokeOpacity={node.id === active ? 0.9 : 0.3}
                  strokeWidth={node.id === active ? 2 : 1}
                  strokeDasharray="3 4"
                  vectorEffect="non-scaling-stroke"
                  className="animate-dash transition-all duration-500"
                />
              ))}
            </svg>

            <div className="absolute top-[56%] left-1/2 flex size-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-full bg-ink text-center ring-1 ring-wine-bright/50 ring-inset sm:size-40">
              <motion.span
                className="absolute inset-0 rounded-full ring-1 ring-wine-bright/40"
                animate={{ scale: [1, 1.25], opacity: [0.6, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                aria-hidden="true"
              />
              <span className="text-[0.6rem] tracking-[0.2em] text-brass uppercase">Your business</span>
              <span className="font-serif text-xl sm:text-2xl">Operating system</span>
            </div>

            <ul>
              {nodes.map((node) => (
                <li key={node.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${node.x}%`, top: `${node.y}%` }}>
                  <button
                    type="button"
                    onClick={() => setActive(node.id)}
                    onPointerEnter={() => setActive(node.id)}
                    onFocus={() => setActive(node.id)}
                    aria-pressed={node.id === active}
                    className={`rounded-full px-3 py-2 text-xs whitespace-nowrap ring-1 transition-all duration-300 ring-inset sm:px-4 sm:text-sm ${
                      node.id === active ? 'bg-bone text-ink ring-bone' : 'bg-navy/90 text-bone/80 ring-line backdrop-blur hover:ring-bone/30'
                    }`}
                  >
                    {node.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
