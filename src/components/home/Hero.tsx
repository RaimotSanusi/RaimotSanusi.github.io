import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { lazy, Suspense, useRef, useState } from 'react'
import { site } from '../../content/site'
import { ButtonLink } from '../ui/ButtonLink'
import { Portrait } from '../ui/Portrait'

const HeroScene = lazy(() => import('../three/HeroScene'))

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    return false
  }
}

const lines = ['Operations that run', 'as well as the work', 'you deliver.']

export function Hero() {
  const reduce = useReducedMotion() ?? false
  const [webgl] = useState(supportsWebGL)
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const sceneY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.2])

  return (
    <section ref={ref} className="relative isolate overflow-hidden" aria-labelledby="hero-title">
      <div className="hairline-grid absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_60%_40%,black,transparent_75%)]" aria-hidden="true" />
      <div className="absolute top-[-20%] right-[-10%] -z-20 size-[60rem] rounded-full bg-wine/20 blur-[140px]" aria-hidden="true" />
      <div className="absolute bottom-[-30%] left-[-20%] -z-20 size-[50rem] rounded-full bg-navy-soft/60 blur-[140px]" aria-hidden="true" />

      {webgl ? (
        <motion.div className="absolute inset-0 -z-10" style={{ y: sceneY, opacity: sceneOpacity }}>
          <Suspense fallback={null}>
            <HeroScene animate={!reduce} />
          </Suspense>
        </motion.div>
      ) : null}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/70 to-transparent lg:via-ink/40"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" aria-hidden="true" />

      <div className="mx-auto grid min-h-[100svh] max-w-7xl items-center gap-12 px-6 pt-32 pb-20 lg:grid-cols-12 lg:px-10 lg:pt-28">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {site.role}
          </motion.p>
          <h1 id="hero-title" className="display text-[3.1rem] sm:text-7xl lg:text-[5.4rem]">
            {lines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${index === 2 ? 'text-wine-bright italic' : ''}`}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.2 + index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="max-w-xl text-lg leading-relaxed text-bone/75"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {site.positioning}
          </motion.p>
          <motion.div
            className="flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <ButtonLink to="/contact/">Book a consultation</ButtonLink>
            <ButtonLink to="/services/" variant="ghost">
              Explore services
            </ButtonLink>
          </motion.div>
          <motion.dl
            className="mt-4 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            {[
              { term: 'Focus', value: 'Service firms' },
              { term: 'Engagement', value: 'Remote-first' },
              { term: 'Regions', value: 'US · UK · CA · AU' },
            ].map((item) => (
              <div key={item.term} className="flex flex-col gap-1">
                <dt className="text-[0.65rem] tracking-[0.2em] text-mist uppercase">{item.term}</dt>
                <dd className="text-sm text-bone">{item.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-xs lg:col-span-4 lg:col-start-9 lg:max-w-none"
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <Portrait className="shadow-[0_40px_120px_-40px_rgb(125_36_51/0.8)] backdrop-blur-sm" />
          <div className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-full bg-ink/80 px-4 py-2.5 ring-1 ring-line backdrop-blur-md ring-inset">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-wine-bright opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-wine-bright" />
            </span>
            <span className="text-xs text-bone/85">{site.availability}</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
