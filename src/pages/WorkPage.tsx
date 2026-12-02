import { CtaBand } from '../components/home/CtaBand'
import { PageHeader } from '../components/layout/PageHeader'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ArticleRow, ProjectCard } from '../components/work/WorkCards'
import { articles } from '../content/articles'
import { projects } from '../content/projects'

export function WorkPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Work & Insights' }]}
        eyebrow="Work & insights"
        title={
          <>
            Projects and thinking on <em className="text-wine-bright">well-run operations</em>
          </>
        }
        intro="Demonstration projects are clearly labelled. They show how each service is approached, using realistic but fictional scenarios."
      />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10" aria-labelledby="projects-heading">
        <div id="projects-heading">
          <SectionHeading eyebrow="Projects" title="Selected projects" />
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-28 lg:px-10" aria-labelledby="insights-heading">
        <div id="insights-heading">
          <SectionHeading eyebrow="Insights" title="Articles & notes" />
        </div>
        <div className="mt-10">
          {articles.map((article, index) => (
            <ArticleRow key={article.slug} article={article} index={index} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  )
}
