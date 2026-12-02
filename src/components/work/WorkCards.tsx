import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import type { Article } from '../../content/articles'
import type { Project } from '../../content/projects'
import { Reveal } from '../ui/Reveal'

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <Link
        to={`/work/projects/${project.slug}/`}
        className="group flex h-full flex-col gap-6 rounded-[1.5rem] bg-night p-7 ring-1 ring-line transition-all duration-500 ring-inset hover:-translate-y-1 hover:ring-bone/20 lg:p-8"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-wine/30 px-3 py-1 text-[0.68rem] tracking-wide text-bone ring-1 ring-wine-bright/40 ring-inset">
            {project.kind === 'demonstration' ? 'Demonstration project' : 'Client project'}
          </span>
          <span className="rounded-full px-3 py-1 text-[0.68rem] tracking-wide text-mist ring-1 ring-line ring-inset">{project.status}</span>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-xs tracking-[0.18em] text-brass uppercase">{project.sector}</p>
          <h3 className="font-serif text-3xl leading-tight text-balance">{project.title}</h3>
          <p className="text-sm leading-relaxed text-mist">{project.summary}</p>
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-line pt-5">
          <span className="text-xs text-bone/60">{project.service}</span>
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </div>
      </Link>
    </Reveal>
  )
}

export function ArticleRow({ article, index }: { article: Article; index: number }) {
  return (
    <Reveal delay={index * 0.06}>
      <Link
        to={`/work/insights/${article.slug}/`}
        className="group grid gap-3 border-b border-line py-8 transition-colors hover:border-bone/30 md:grid-cols-12 md:items-baseline md:gap-8"
      >
        <span className="text-xs tracking-[0.18em] text-brass uppercase md:col-span-2">{article.topic}</span>
        <div className="flex flex-col gap-2 md:col-span-7">
          <h3 className="font-serif text-2xl leading-snug text-balance transition-colors group-hover:text-wine-bright md:text-3xl">{article.title}</h3>
          <p className="text-sm leading-relaxed text-mist">{article.excerpt}</p>
        </div>
        <span className="flex items-center gap-3 text-xs text-mist md:col-span-3 md:justify-end">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span aria-hidden="true">·</span>
          {article.readingTime}
        </span>
      </Link>
    </Reveal>
  )
}
