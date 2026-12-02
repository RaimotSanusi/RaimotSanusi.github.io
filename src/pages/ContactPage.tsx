import { Mail } from 'lucide-react'
import { PageHeader } from '../components/layout/PageHeader'
import { ContactForm } from '../components/contact/ContactForm'
import { Reveal } from '../components/ui/Reveal'
import { site } from '../content/site'

export function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
        eyebrow="Contact"
        title={
          <>
            Let&apos;s talk about how your business <em className="text-wine-bright">runs</em>
          </>
        }
        intro="Tell me a little about your firm and what feels harder than it should. I reply to every enquiry within two working days."
      />
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-12 lg:px-10">
        <Reveal className="lg:col-span-7">
          <ContactForm />
        </Reveal>
        <aside className="flex flex-col gap-10 lg:col-span-4 lg:col-start-9">
          <div className="flex flex-col gap-3">
            <h2 className="text-xs tracking-[0.2em] text-brass uppercase">Email</h2>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-lg break-all text-bone hover:text-wine-bright">
              <Mail className="size-5 shrink-0" aria-hidden="true" />
              {site.email}
            </a>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-xs tracking-[0.2em] text-brass uppercase">Elsewhere</h2>
            <ul className="flex flex-col">
              {site.socials.map((social) => (
                <li key={social.label} className="flex items-center justify-between border-b border-line py-4">
                  <span className="text-bone/85">{social.label}</span>
                  {social.href ? (
                    <a href={social.href} target="_blank" rel="noreferrer" className="text-sm text-mist hover:text-bone">
                      {'handle' in social && social.handle ? social.handle : 'Visit'}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="text-sm text-mist/60">Coming soon</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl bg-night p-6 ring-1 ring-line ring-inset">
            <h2 className="font-serif text-2xl">What happens next</h2>
            <ol className="flex flex-col gap-2 text-sm leading-relaxed text-mist">
              <li>1. I review your enquiry and reply within two working days.</li>
              <li>2. We book a free 30-minute consultation.</li>
              <li>3. You receive a short summary with recommended next steps.</li>
            </ol>
          </div>
        </aside>
      </section>
    </>
  )
}
