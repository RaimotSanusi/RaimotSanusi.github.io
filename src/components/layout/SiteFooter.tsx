import { Link } from 'react-router'
import { services } from '../../content/services'
import { navigation, site } from '../../content/site'

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative border-t border-line bg-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-12 lg:px-10">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <p className="font-serif text-3xl">{site.name}</p>
          <p className="max-w-sm text-sm leading-relaxed text-mist">{site.positioning}</p>
          <a href={`mailto:${site.email}`} className="w-fit text-sm text-bone underline decoration-wine-bright/60 underline-offset-4 hover:decoration-bone">
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
          <div className="flex flex-col gap-3">
            <p className="text-xs tracking-[0.2em] text-brass uppercase">Navigate</p>
            {navigation.map((item) => (
              <Link key={item.href} to={item.href} className="text-sm text-bone/70 transition-colors hover:text-bone">
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-xs tracking-[0.2em] text-brass uppercase">Services</p>
            {services.map((service) => (
              <Link key={service.slug} to={`/services/${service.slug}/`} className="text-sm text-bone/70 transition-colors hover:text-bone">
                {service.shortTitle}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-xs tracking-[0.2em] text-brass uppercase">Connect</p>
            {site.socials
              .filter((social) => social.href)
              .map((social) => (
                <a
                  key={social.label}
                  href={social.href!}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-bone/70 transition-colors hover:text-bone"
                >
                  {social.label}
                </a>
              ))}
          </div>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-mist/70 sm:flex-row sm:justify-between lg:px-10">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Working remotely with teams in the US, UK, Canada and Australia.</p>
        </div>
      </div>
    </footer>
  )
}
