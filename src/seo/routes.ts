import { articles } from '../content/articles.ts'
import { projects } from '../content/projects.ts'
import { services } from '../content/services.ts'
import { site } from '../content/site.ts'

export type RouteMeta = {
  path: string
  title: string
  description: string
  ogType: 'website' | 'article' | 'profile'
  jsonLd: Record<string, unknown>[]
  priority: number
}

const suffix = ` | ${site.name}`

const person = {
  '@type': 'Person',
  '@id': `${site.url}/#person`,
  name: site.name,
  url: `${site.url}/`,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  sameAs: site.socials.flatMap((social) => (social.href ? [social.href] : [])),
}

const professionalService = {
  '@type': 'ProfessionalService',
  '@id': `${site.url}/#business`,
  name: `${site.name}: ${site.shortRole}`,
  url: `${site.url}/`,
  description: site.positioning,
  founder: { '@id': `${site.url}/#person` },
  areaServed: site.regions.map((name) => ({ '@type': 'Country', name })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: service.title, url: `${site.url}/services/${service.slug}/` },
    })),
  },
}

function graph(...nodes: Record<string, unknown>[]) {
  return [{ '@context': 'https://schema.org', '@graph': nodes }]
}

function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  }
}

export function getRouteMeta(): RouteMeta[] {
  const routes: RouteMeta[] = [
    {
      path: '/',
      title: `${site.name}: Business Operations Systems & Intelligent Workflow Design`,
      description:
        'Business systems design, workflow automation and Notion workspace implementation for growing agencies, consultancies and professional-services firms.',
      ogType: 'website',
      jsonLd: graph(person, professionalService, {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: `${site.url}/`,
        name: site.name,
        publisher: { '@id': `${site.url}/#person` },
      }),
      priority: 1,
    },
    {
      path: '/about/',
      title: `About${suffix}`,
      description:
        'How Raimot Sanusi approaches business operations: understanding the work first, then designing systems, workflows and automation that fit.',
      ogType: 'profile',
      jsonLd: graph({ '@type': 'ProfilePage', mainEntity: person }, breadcrumbs([{ name: 'Home', path: '/' }, { name: 'About', path: '/about/' }])),
      priority: 0.8,
    },
    {
      path: '/services/',
      title: `Services${suffix}`,
      description:
        'Operations systems design, Notion workspace implementation, AI workflow automation and project management systems for service businesses.',
      ogType: 'website',
      jsonLd: graph(professionalService, breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services/' }])),
      priority: 0.9,
    },
    ...services.map<RouteMeta>((service) => ({
      path: `/services/${service.slug}/`,
      title: `${service.title}${suffix}`,
      description: service.metaDescription,
      ogType: 'website',
      jsonLd: graph(
        {
          '@type': 'Service',
          name: service.title,
          description: service.summary,
          serviceType: service.shortTitle,
          provider: { '@id': `${site.url}/#person` },
          areaServed: site.regions,
          url: `${site.url}/services/${service.slug}/`,
        },
        breadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services/' },
          { name: service.shortTitle, path: `/services/${service.slug}/` },
        ]),
      ),
      priority: 0.8,
    })),
    {
      path: '/work/',
      title: `Work & Insights${suffix}`,
      description:
        'Self-initiated system demonstrations and practical articles on business operations, workflow automation and Notion workspaces.',
      ogType: 'website',
      jsonLd: graph(breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Work & Insights', path: '/work/' }])),
      priority: 0.8,
    },
    ...projects.map<RouteMeta>((project) => ({
      path: `/work/projects/${project.slug}/`,
      title: `${project.title}${suffix}`,
      description: project.metaDescription,
      ogType: 'article',
      jsonLd: graph(
        {
          '@type': 'CreativeWork',
          name: project.title,
          description: project.summary,
          creator: { '@id': `${site.url}/#person` },
          url: `${site.url}/work/projects/${project.slug}/`,
        },
        breadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Work & Insights', path: '/work/' },
          { name: project.title, path: `/work/projects/${project.slug}/` },
        ]),
      ),
      priority: 0.7,
    })),
    ...articles.map<RouteMeta>((article) => ({
      path: `/work/insights/${article.slug}/`,
      title: `${article.title}${suffix}`,
      description: article.metaDescription,
      ogType: 'article',
      jsonLd: graph(
        {
          '@type': 'Article',
          headline: article.title,
          description: article.metaDescription,
          datePublished: article.date,
          author: { '@id': `${site.url}/#person`, '@type': 'Person', name: site.name },
          mainEntityOfPage: `${site.url}/work/insights/${article.slug}/`,
        },
        breadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Work & Insights', path: '/work/' },
          { name: article.title, path: `/work/insights/${article.slug}/` },
        ]),
      ),
      priority: 0.7,
    })),
    {
      path: '/contact/',
      title: `Contact${suffix}`,
      description:
        'Discuss a business systems, workflow automation, Notion or project management project with Raimot Sanusi.',
      ogType: 'website',
      jsonLd: graph({ '@type': 'ContactPage', about: person }, breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact/' }])),
      priority: 0.7,
    },
  ]
  return routes
}

export const notFoundMeta: RouteMeta = {
  path: '/404/',
  title: `Page not found${suffix}`,
  description: 'The page you were looking for could not be found.',
  ogType: 'website',
  jsonLd: [],
  priority: 0,
}

export function normalisePath(pathname: string) {
  return pathname.endsWith('/') ? pathname : `${pathname}/`
}

export function findRouteMeta(pathname: string) {
  const path = normalisePath(pathname)
  return getRouteMeta().find((route) => route.path === path)
}
