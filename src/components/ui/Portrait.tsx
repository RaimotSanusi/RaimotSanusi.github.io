import { UserRound } from 'lucide-react'
import { site } from '../../content/site'

/**
 * Shows the professional photograph set in `site.portrait`, or a designed
 * placeholder frame until a real photograph is supplied.
 */
export function Portrait({ className = '' }: { className?: string }) {
  return (
    <figure
      className={`relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-navy ring-1 ring-line ring-inset ${className}`}
    >
      {site.portrait ? (
        <img
          src={site.portrait}
          alt={`Portrait of ${site.name}`}
          className="size-full object-cover"
          width={800}
          height={1000}
          loading="eager"
        />
      ) : (
        <div className="hairline-grid relative flex size-full flex-col items-center justify-center gap-4 bg-gradient-to-b from-navy-soft/70 to-night p-8 text-center">
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-wine/25 to-transparent" aria-hidden="true" />
          <div className="relative flex size-20 items-center justify-center rounded-full ring-1 ring-bone/15 ring-inset">
            <UserRound aria-hidden="true" className="size-8 text-bone/40" strokeWidth={1.25} />
          </div>
          <figcaption className="relative flex flex-col gap-1">
            <span className="text-xs font-medium tracking-[0.2em] text-bone/60 uppercase">Portrait placeholder</span>
            <span className="text-xs text-mist/70">Professional photograph to be added</span>
          </figcaption>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-bone/10 ring-inset" aria-hidden="true" />
    </figure>
  )
}
