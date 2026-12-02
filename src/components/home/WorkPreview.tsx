import { articles } from '../../content/articles'
import { projects } from '../../content/projects'
import { ButtonLink } from '../ui/ButtonLink'
import { SectionHeading } from '../ui/SectionHeading'
import { ArticleRow, ProjectCard } from '../work/WorkCards'

export function WorkPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10" aria-labelledby="work-heading">
      <div id="work-heading">
        <SectionHeading
          align="split"
          eyebrow="Work & insights"
          title={
            <>
              Systems, shown <em className="text-wine-bright">in practice</em>
            </>
          }
          intro="Demonstration projects that show the thinking behind each service, alongside notes on running a well-organised service business."
        />
      </div>
      <div className="mt-16 grid gap-4 md:grid-cols-2">
        {projects.slice(0, 2).map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
      <div className="mt-16">
        {articles.slice(0, 2).map((article, index) => (
          <ArticleRow key={article.slug} article={article} index={index} />
        ))}
      </div>
      <div className="mt-12">
        <ButtonLink to="/work/" variant="ghost">
          View all work & insights
        </ButtonLink>
      </div>
    </section>
  )
}
