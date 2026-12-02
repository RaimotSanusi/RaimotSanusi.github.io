import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { navigation, site } from '../../content/site'

export function SiteHeader() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useMotionValueEvent(scrollY, 'change', (value) => setScrolled(value > 24))

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled || open ? 'bg-ink/75 shadow-[0_1px_0_0_rgb(236_231_223/0.06)] backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link to="/" className="group flex items-center gap-3" aria-label={`${site.name}, home`}>
            <span className="flex size-9 items-center justify-center rounded-full font-serif text-lg ring-1 ring-wine-bright/50 ring-inset transition-colors group-hover:bg-wine/30">
              RS
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="text-sm font-medium">{site.name}</span>
              <span className="text-[0.68rem] tracking-wide text-mist">{site.shortRole}</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navigation.slice(1).map((item) => (
                <li key={item.href}>
                  <NavLink to={item.href} className="relative block px-4 py-2 text-sm text-bone/75 transition-colors hover:text-bone">
                    {({ isActive }) => (
                      <>
                        <span className={isActive ? 'text-bone' : undefined}>{item.label}</span>
                        {isActive ? (
                          <motion.span
                            layoutId="nav-indicator"
                            className="absolute inset-x-4 -bottom-0.5 h-px bg-wine-bright"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          />
                        ) : null}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact/"
              className="hidden rounded-full bg-bone px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-white lg:inline-flex"
            >
              Book a consultation
            </Link>
            <button
              type="button"
              className="flex size-10 items-center justify-center rounded-full ring-1 ring-line ring-inset md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="fixed inset-x-0 top-18 bottom-0 overflow-y-auto bg-ink/95 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ul className="flex flex-col gap-2 px-6 pt-10">
              {navigation.map((item, index) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.05 * index, ease: [0.16, 1, 0.3, 1], duration: 0.6 } }}
                >
                  <NavLink
                    to={item.href}
                    end={item.href === '/'}
                    className={({ isActive }) =>
                      `block border-b border-line py-4 font-serif text-4xl ${isActive ? 'text-bone' : 'text-bone/60'}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <div className="px-6 py-10">
              <Link to="/contact/" className="inline-flex rounded-full bg-bone px-6 py-3.5 text-sm font-medium text-ink">
                Book a consultation
              </Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
