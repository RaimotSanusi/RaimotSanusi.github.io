/**
 * Articles & insights. Each article is a list of blocks so you can write
 * new posts without touching any component code.
 */

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string }

export type Article = {
  slug: string
  title: string
  excerpt: string
  metaDescription: string
  topic: string
  date: string
  readingTime: string
  body: ArticleBlock[]
}

export const articles: Article[] = [
  {
    slug: 'outgrowing-your-tools',
    title: 'Why growing service businesses outgrow their tools before their team',
    excerpt:
      'Most operational strain in a growing firm doesn’t come from a lack of people. It comes from systems designed for a business half its size.',
    metaDescription:
      'Why growing professional-services businesses outgrow their tools and processes, and how to recognise when your operating systems need redesigning.',
    topic: 'Operations',
    date: '2026-12-02',
    readingTime: '5 min read',
    body: [
      { type: 'p', text: 'In the early life of a service business, operations are held together by proximity. Everyone sits close to the work, information travels by conversation and the founder can see almost everything that is happening. Tools are chosen quickly to solve immediate problems, and that is the right decision at the time.' },
      { type: 'p', text: 'Growth changes the conditions. More clients, more projects and more people mean more handovers, and every handover is a point where information can be lost. The tools that once felt lightweight begin to feel scattered, and the team starts to compensate with workarounds.' },
      { type: 'h2', text: 'The signs are usually operational, not technical' },
      { type: 'list', items: ['Status updates require asking several people.', 'The same client information exists in three different places.', 'Onboarding a new team member depends on who has time to explain things.', 'Leadership decisions are made on instinct because the data is hard to assemble.'] },
      { type: 'p', text: 'None of these are failures of the people involved. They are signals that the operating system of the business, meaning its processes, responsibilities and tools taken together, was designed for an earlier stage.' },
      { type: 'h2', text: 'Redesign the system, not just the software' },
      { type: 'p', text: 'It is tempting to respond by adopting a new tool. Sometimes that is right, but a new tool on top of an unclear process usually reproduces the same problems in a new interface. The more durable approach is to first understand how work really flows through the business, then design the process, and only then choose and configure the tools that support it.' },
      { type: 'quote', text: 'Tools should follow the process, not define it.' },
      { type: 'p', text: 'For most growing firms this does not require an enterprise platform. It requires clarity on how work should move, a small number of well-connected tools and a team that understands why the system is designed the way it is.' },
    ],
  },
  {
    slug: 'map-before-you-automate',
    title: 'Map the process before you automate it',
    excerpt:
      'Automation magnifies whatever process it’s applied to. A clear map first is the difference between saving time and scaling confusion.',
    metaDescription:
      'Why business process automation should start with process mapping, and a simple approach agencies and consultancies can use before automating workflows.',
    topic: 'Automation',
    date: '2026-12-02',
    readingTime: '4 min read',
    body: [
      { type: 'p', text: 'Automation tools have made it easy to connect applications in an afternoon. That accessibility is valuable, but it also makes it easy to automate a process that nobody has fully examined.' },
      { type: 'p', text: 'When a workflow is unclear, automating it doesn’t remove the confusion. It makes the confusion run faster and become harder to see. Exceptions get missed, data ends up in the wrong place and the automation becomes something the team works around rather than relies on.' },
      { type: 'h2', text: 'A simple mapping approach' },
      { type: 'list', items: ['Choose one workflow with a clear start and end, such as a new client enquiry.', 'Walk through a recent real example with the people involved.', 'Record every step, tool, decision and handover, including the informal ones.', 'Mark where information is re-entered, where work waits and where decisions require judgement.'] },
      { type: 'p', text: 'The result is usually surprising. Steps that seemed essential turn out to be historical habits, and the real bottleneck is often a single unclear handover rather than the manual work everyone assumed was the problem.' },
      { type: 'h2', text: 'Then decide what to automate' },
      { type: 'p', text: 'With a map in place, good automation candidates become obvious: repetitive, rules-based steps with clear inputs and outputs. Steps that need judgement are better supported by better information, including AI-assisted summaries, than replaced entirely.' },
      { type: 'quote', text: 'Automate the predictable. Support the judgement.' },
    ],
  },
  {
    slug: 'what-a-notion-workspace-needs',
    title: 'What a well-designed Notion workspace actually needs',
    excerpt:
      'Notion is flexible enough to become anything, which is exactly why so many workspaces become difficult to use. Structure is the feature.',
    metaDescription:
      'Notion workspace design principles for agencies and service businesses: relational databases, role-based views, templates and ownership.',
    topic: 'Notion',
    date: '2026-12-02',
    readingTime: '4 min read',
    body: [
      { type: 'p', text: 'Notion’s flexibility is its greatest strength and its most common failure point. Without deliberate structure, workspaces accumulate pages, duplicated databases and abandoned templates until people stop trusting what they find.' },
      { type: 'h2', text: 'Four foundations' },
      { type: 'list', items: ['A small number of core relational databases, such as clients, projects, tasks and people, instead of many disconnected tables.', 'Views designed for specific roles, so each person sees what they need without filtering manually.', 'Templates that encode your process, so consistency is the default rather than a reminder.', 'Clear ownership, so every database and section has someone responsible for keeping it accurate.'] },
      { type: 'p', text: 'These foundations matter more than visual polish. A plain workspace with sound structure will outlast a beautiful one that duplicates information.' },
      { type: 'h2', text: 'Design for adoption' },
      { type: 'p', text: 'The best workspace is the one your team uses every day. That means involving people early, keeping navigation shallow and introducing changes gradually with clear guidance. A workspace is an operational system, and like any system it needs to be maintained as the business evolves.' },
    ],
  },
]

export function getArticle(slug: string | undefined) {
  return articles.find((article) => article.slug === slug)
}
