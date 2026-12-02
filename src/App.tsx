import { AnimatePresence, MotionConfig } from 'motion/react'
import { useLocation, useRoutes, type RouteObject } from 'react-router'
import { PageTransition } from './components/layout/PageTransition'
import { SiteFooter } from './components/layout/SiteFooter'
import { SiteHeader } from './components/layout/SiteHeader'
import { useRouteMeta } from './hooks/useRouteMeta'
import { AboutPage } from './pages/AboutPage'
import { ArticlePage } from './pages/ArticlePage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProjectPage } from './pages/ProjectPage'
import { ServicePage } from './pages/ServicePage'
import { ServicesPage } from './pages/ServicesPage'
import { WorkPage } from './pages/WorkPage'

const routes: RouteObject[] = [
  { path: '/', element: <HomePage /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/services', element: <ServicesPage /> },
  { path: '/services/:slug', element: <ServicePage /> },
  { path: '/work', element: <WorkPage /> },
  { path: '/work/projects/:slug', element: <ProjectPage /> },
  { path: '/work/insights/:slug', element: <ArticlePage /> },
  { path: '/contact', element: <ContactPage /> },
  { path: '*', element: <NotFoundPage /> },
]

export function App() {
  const location = useLocation()
  const element = useRoutes(routes, location)
  useRouteMeta(location.pathname)

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only z-[70] rounded bg-bone px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
        <PageTransition key={location.pathname}>{element}</PageTransition>
      </AnimatePresence>
      <SiteFooter />
      <div className="grain" aria-hidden="true" />
    </MotionConfig>
  )
}
