import { ButtonLink } from '../components/ui/ButtonLink'

export function NotFoundPage() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden">
      <div className="hairline-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse,black,transparent_70%)]" aria-hidden="true" />
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 pt-24 text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="display text-6xl sm:text-7xl">
          This page isn&apos;t part of <em className="text-wine-bright">the system</em>
        </h1>
        <p className="max-w-md text-mist">The page you were looking for has moved or no longer exists.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink to="/">Back to home</ButtonLink>
          <ButtonLink to="/contact/" variant="ghost">
            Contact
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
