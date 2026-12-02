/**
 * Services. Add, remove or reorder entries here — the Services page, service
 * detail pages, navigation, sitemap and structured data all update automatically.
 */

export type Service = {
  slug: string
  index: string
  title: string
  shortTitle: string
  tagline: string
  summary: string
  metaDescription: string
  signals: string[]
  outcomes: { title: string; text: string }[]
  deliverables: string[]
  process: { title: string; text: string }[]
  tools: string[]
  /** Labels used by the small system diagram on the service card. */
  diagram: string[]
}

export const services: Service[] = [
  {
    slug: 'business-operations-systems',
    index: '01',
    title: 'Business Operations Systems & Workflow Design',
    shortTitle: 'Operations Systems',
    tagline: 'See how work really moves through your business, then redesign it on purpose.',
    summary:
      'A structured review of how work flows through your business, from first enquiry to final invoice, followed by a clear operating system design: processes, responsibilities, handovers and the tools that support them.',
    metaDescription:
      'Business systems design for growing professional-services firms: process mapping, workflow design and an operating model your team can actually follow.',
    signals: [
      'Important work lives in people’s heads, inboxes or private spreadsheets.',
      'Every client project is run slightly differently depending on who leads it.',
      'Handovers between sales, delivery and finance regularly lose information.',
      'You have added tools over time, but nobody is sure which one is the source of truth.',
    ],
    outcomes: [
      { title: 'A shared map of operations', text: 'A visual, agreed picture of how work moves through the business and where it stalls.' },
      { title: 'Defined workflows', text: 'Documented, repeatable workflows with clear owners, triggers and handover points.' },
      { title: 'A rational tool stack', text: 'Recommendations on which tools to keep, connect, consolidate or retire.' },
      { title: 'A practical roadmap', text: 'A prioritised implementation plan sized to your team’s capacity.' },
    ],
    deliverables: [
      'Current-state process maps',
      'Pain-point and bottleneck analysis',
      'Future-state workflow design',
      'Roles and responsibilities matrix',
      'Tool-stack assessment',
      'Phased implementation roadmap',
    ],
    process: [
      { title: 'Discover', text: 'Interviews and walkthroughs with the people who do the work, plus a review of existing tools and documents.' },
      { title: 'Map', text: 'Current-state maps that make the real process, with its workarounds and gaps, visible to everyone.' },
      { title: 'Design', text: 'A simpler future-state workflow, designed around how your team needs to operate as it grows.' },
      { title: 'Plan', text: 'A phased roadmap with clear priorities, owners and the systems needed to support each phase.' },
    ],
    tools: ['Process mapping', 'Miro / FigJam', 'Notion', 'Google Workspace', 'Microsoft 365'],
    diagram: ['Enquiry', 'Proposal', 'Delivery', 'Invoice'],
  },
  {
    slug: 'notion-workspace-design',
    index: '02',
    title: 'Notion Workspace Design & Implementation',
    shortTitle: 'Notion Workspaces',
    tagline: 'One connected workspace for clients, projects, knowledge and team operations.',
    summary:
      'Design and build of a structured Notion workspace that connects clients, projects, tasks, documentation and internal knowledge, so your team works from one organised, reliable system.',
    metaDescription:
      'Notion workspace implementation for agencies, consultancies and service businesses: connected databases, client portals, SOPs and team dashboards.',
    signals: [
      'Your Notion has grown organically and is now hard to navigate.',
      'Client, project and task information is duplicated across pages.',
      'New team members struggle to find processes and templates.',
      'You want a single place to see what is happening across the business.',
    ],
    outcomes: [
      { title: 'Connected databases', text: 'Relational databases for clients, projects, tasks and resources that reference each other instead of duplicating data.' },
      { title: 'Role-based views', text: 'Dashboards tailored to leadership, project leads and individual contributors.' },
      { title: 'Repeatable templates', text: 'Project, meeting and SOP templates that make consistency the default.' },
      { title: 'Adoption support', text: 'Documentation and walkthroughs so the workspace is actually used after launch.' },
    ],
    deliverables: [
      'Workspace architecture and information design',
      'Relational database build',
      'Dashboards and filtered views',
      'Project and SOP templates',
      'Migration of existing content',
      'Team guide and handover session',
    ],
    process: [
      { title: 'Audit', text: 'Review of your current workspace, documents and the workflows Notion needs to support.' },
      { title: 'Architect', text: 'Information architecture: databases, relations, properties and the views each role needs.' },
      { title: 'Build', text: 'Workspace build, templates and migration of the content worth keeping.' },
      { title: 'Adopt', text: 'Team walkthroughs, written guidance and a review period to refine what is used day to day.' },
    ],
    tools: ['Notion', 'Notion databases & automations', 'Notion API', 'Make', 'Zapier'],
    diagram: ['Clients', 'Projects', 'Tasks', 'Wiki'],
  },
  {
    slug: 'ai-workflow-automation',
    index: '03',
    title: 'AI Workflow Automation & Integrations',
    shortTitle: 'AI Automation',
    tagline: 'Connect your tools and remove repetitive admin, with people in the loop where it matters.',
    summary:
      'Practical automation that connects the tools you already use and applies AI where it genuinely helps, such as triaging enquiries, drafting summaries or routing information, with clear human review points.',
    metaDescription:
      'Workflow automation for agencies and professional-services firms: tool integrations, business process automation and carefully scoped AI-assisted workflows.',
    signals: [
      'Your team copies the same information between tools every day.',
      'Enquiries, onboarding or reporting depend on someone remembering a manual step.',
      'You are curious about AI but want it applied responsibly and usefully.',
      'Existing automations break silently and nobody knows how they work.',
    ],
    outcomes: [
      { title: 'Connected tools', text: 'Information flows between your CRM, project tools, forms and communication channels automatically.' },
      { title: 'Less manual admin', text: 'Repetitive steps are handled by documented, monitored automations.' },
      { title: 'Useful AI assistance', text: 'AI applied to specific tasks, with human review where judgement is required.' },
      { title: 'Maintainable automations', text: 'Every workflow is documented, named clearly and built to be understood by your team.' },
    ],
    deliverables: [
      'Automation opportunity assessment',
      'Integration and workflow design',
      'Automation build and testing',
      'AI-assisted steps with review points',
      'Error handling and notifications',
      'Automation documentation',
    ],
    process: [
      { title: 'Identify', text: 'Find the repetitive, rules-based work where automation will have the clearest effect.' },
      { title: 'Design', text: 'Design each workflow end to end, including data, triggers, exceptions and human checkpoints.' },
      { title: 'Build', text: 'Build and test automations in your tools, with logging and failure notifications.' },
      { title: 'Document', text: 'Hand over clear documentation so your team understands and can maintain every workflow.' },
    ],
    tools: ['Make', 'Zapier', 'n8n', 'OpenAI & Anthropic APIs', 'Webhooks & APIs'],
    diagram: ['Trigger', 'Enrich', 'AI step', 'Review'],
  },
  {
    slug: 'project-management-systems',
    index: '04',
    title: 'Project Management Systems',
    shortTitle: 'Project Systems',
    tagline: 'A delivery system that shows what is happening, who owns it and what comes next.',
    summary:
      'Design and setup of a project management system tailored to how your service business delivers work, covering intake, planning, capacity, status reporting and project close-out.',
    metaDescription:
      'Project management systems for service businesses: structured delivery workflows, capacity visibility, status reporting and consistent project templates.',
    signals: [
      'It is hard to see the status of every project without asking around.',
      'Deadlines slip because work is not visible until it is late.',
      'Project leads use different tools or structures for similar work.',
      'You cannot easily tell whether the team has capacity for new work.',
    ],
    outcomes: [
      { title: 'Consistent delivery', text: 'Standardised project structures and stages that every project lead can follow.' },
      { title: 'Visible status', text: 'Live views of project health, upcoming deadlines and blocked work.' },
      { title: 'Capacity awareness', text: 'A clearer picture of workload so new work can be planned realistically.' },
      { title: 'Lighter reporting', text: 'Status updates drawn from the system instead of assembled by hand.' },
    ],
    deliverables: [
      'Delivery workflow and stage design',
      'Project and task templates',
      'Capacity and workload views',
      'Status and reporting dashboards',
      'Intake and prioritisation process',
      'Team onboarding and guidance',
    ],
    process: [
      { title: 'Understand', text: 'Learn how projects are sold, scoped, delivered and closed in your business today.' },
      { title: 'Structure', text: 'Define stages, templates, statuses and the information each project needs.' },
      { title: 'Configure', text: 'Set up the system in the right tool for your team, with the views each role needs.' },
      { title: 'Embed', text: 'Introduce the system to the team, gather feedback and refine it in use.' },
    ],
    tools: ['Notion', 'ClickUp', 'Asana', 'Monday.com', 'Airtable'],
    diagram: ['Intake', 'Plan', 'Deliver', 'Close'],
  },
]

export function getService(slug: string | undefined) {
  return services.find((service) => service.slug === slug)
}
