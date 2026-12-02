import { useParams } from 'react-router'
import { CtaBand } from '../components/home/CtaBand'
import { PageHeader } from '../components/layout/PageHeader'
import { ArticleRow, formatDate } from '../components/work/WorkCards'
import { articles, getArticle, type ArticleBlock } from '../content/articles'
import { site } from '../content/site'
import { NotFoundPage } from './NotFoundPage'

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case 'h2':
      return <h2 className="pt-6 font-serif text-3xl text-bone sm:text-4xl">{block.text}</h2>
    case 'list':
      return (
        <ul className="flex flex-col gap-3 border-l border-wine-bright/50 pl-6 text-lg text-bone/80">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    case 'quote':
      return <blockquote className="py-4 font-serif text-3xl leading-snug text-brass italic">{block.text}</blockquote>
    default:
      return <p>{block.text}</p>
  }
}

export function ArticlePage() {
  const { slug } = useParams()
  const article = getArticle(slug)
  if (!article) return <NotFoundPage />
  const more = articles.filter((item) => item.slug !== article.slug).slice(0, 2)

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Work & Insights', href: '/work/' }, { label: article.topic }]}
        eyebrow={article.topic}
        title={article.title}
        intro={article.excerpt}
      >
        <p className="flex flex-wrap items-center gap-3 text-sm text-mist">
          <span>By {site.name}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{article.readingTime}</span>
        </p>
      </PageHeader>
      <article className="prose-article mx-auto flex max-w-3xl flex-col gap-6 px-6 py-20">
        {article.body.map((block, index) => (
          <Block key={index} block={block} />
        ))}
      </article>
      {more.length ? (
        <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10" aria-label="More insights">
          <p className="text-xs tracking-[0.2em] text-mist uppercase">Keep reading</p>
          {more.map((item, index) => (
            <ArticleRow key={item.slug} article={item} index={index} />
          ))}
        </section>
      ) : null}
      <CtaBand />
    </>
  )
}
