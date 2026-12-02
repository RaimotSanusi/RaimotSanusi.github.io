import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { services } from '../../content/services'
import { site } from '../../content/site'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const field =
  'w-full rounded-xl bg-night px-4 py-3.5 text-bone ring-1 ring-line transition-shadow ring-inset placeholder:text-mist/50 focus:ring-brass/70 focus:outline-none'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    if (String(data.get('company_website') ?? '')) return

    if (!site.formEndpoint) {
      const subject = `Consultation enquiry from ${data.get('name')}`
      const body = [
        `Name: ${data.get('name')}`,
        `Email: ${data.get('email')}`,
        `Company: ${data.get('company') || '-'}`,
        `Interested in: ${data.get('service')}`,
        '',
        String(data.get('message')),
      ].join('\n')
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(site.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!response.ok) throw new Error(String(response.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex flex-col items-start gap-4 rounded-[1.5rem] bg-night p-10 ring-1 ring-line ring-inset" role="status">
        <CheckCircle2 className="size-8 text-brass" aria-hidden="true" />
        <h2 className="font-serif text-3xl">Thank you</h2>
        <p className="max-w-md leading-relaxed text-mist">
          {site.formEndpoint
            ? 'Your enquiry has been sent. I’ll be in touch within two working days.'
            : 'Your email app should now be open with your enquiry ready to send. If it didn’t open, email me directly at '}
          {site.formEndpoint ? null : (
            <a className="text-bone underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          )}
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="text-sm text-bone/70 underline underline-offset-4 hover:text-bone">
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate={false}>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm text-bone/80">
            Your name
          </label>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm text-bone/80">
            Work email
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="company" className="text-sm text-bone/80">
            Company <span className="text-mist">(optional)</span>
          </label>
          <input id="company" name="company" autoComplete="organization" className={field} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="service" className="text-sm text-bone/80">
            I&apos;m interested in
          </label>
          <select id="service" name="service" className={field} defaultValue="Not sure yet">
            {services.map((service) => (
              <option key={service.slug}>{service.title}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm text-bone/80">
          What would you like to improve?
        </label>
        <textarea id="message" name="message" required rows={6} className={`${field} resize-y`} />
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Leave this field empty</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      {status === 'error' ? (
        <p role="alert" className="text-sm text-wine-bright">
          Something went wrong sending your enquiry. Please try again or email {site.email}.
        </p>
      ) : null}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="group inline-flex w-fit items-center gap-2 rounded-full bg-bone px-7 py-4 text-sm font-medium text-ink transition-colors hover:bg-white disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : 'Send enquiry'}
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </button>
    </form>
  )
}
