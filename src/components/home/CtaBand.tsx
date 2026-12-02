import { site } from '../../content/site'
import { ButtonLink } from '../ui/ButtonLink'
import { Reveal } from '../ui/Reveal'

export function CtaBand({ title = 'Ready for operations that keep up with your growth?' }: { title?: string }) {
  return (
    <section className="px-6 pb-28 lg:px-10" aria-labelledby="cta-heading">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-wine/70 via-navy to-night px-8 py-20 ring-1 ring-line ring-inset sm:px-14 lg:py-24">
        <div className="hairline-grid absolute inset-0 opacity-50 [mask-image:linear-gradient(to_left,black,transparent)]" aria-hidden="true" />
        <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-2xl flex-col gap-5">
            <p className="eyebrow">Start a conversation</p>
            <h2 id="cta-heading" className="display text-4xl sm:text-5xl lg:text-6xl">
              {title}
            </h2>
            <p className="max-w-lg leading-relaxed text-bone/75">
              A free 30-minute consultation to understand how your business runs today and where better systems would help most.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4">
            <ButtonLink to="/contact/">Book a consultation</ButtonLink>
            <a href={`mailto:${site.email}`} className="text-sm text-bone/70 underline underline-offset-4 hover:text-bone">
              or email {site.email}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
