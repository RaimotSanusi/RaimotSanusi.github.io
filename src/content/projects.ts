/**
 * Projects & case studies.
 * Set `kind` to 'client' only for real client work you have permission to share.
 * 'demonstration' projects are always labelled as self-initiated on the site.
 */

export type Project = {
  slug: string
  kind: 'demonstration' | 'client'
  status: 'Completed' | 'In progress' | 'Concept'
  title: string
  sector: string
  service: string
  summary: string
  metaDescription: string
  challenge: string
  approach: { title: string; text: string }[]
  components: string[]
  /** Stages shown in the animated workflow diagram on the project page. */
  workflow: string[]
  tools: string[]
  learnings: string[]
}

export const projects: Project[] = [
  {
    slug: 'agency-client-delivery-system',
    kind: 'demonstration',
    status: 'Completed',
    title: 'Client Delivery Operating System for a Creative Agency',
    sector: 'Marketing & creative agencies',
    service: 'notion-workspace-design',
    summary:
      'A connected Notion workspace modelling how a mid-sized creative agency could manage clients, projects, tasks, approvals and team capacity from one place.',
    metaDescription:
      'A self-initiated demonstration: a Notion client delivery system for a creative agency, connecting clients, projects, approvals and capacity.',
    challenge:
      'Agencies often run delivery across email, chat threads, spreadsheets and a project tool that only some people update. This demonstration explores how a single relational workspace could give leadership, account managers and creatives the view each of them needs, without duplicating information.',
    approach: [
      { title: 'Model the agency', text: 'Defined a fictional 25-person agency with retainer and project clients, and mapped its delivery lifecycle.' },
      { title: 'Design the data', text: 'Designed relational databases for clients, projects, deliverables, tasks, approvals and people.' },
      { title: 'Build role-based views', text: 'Created dashboards for leadership, account management and individual contributors.' },
      { title: 'Templatise delivery', text: 'Built project templates that generate standard stages, tasks and approval checkpoints.' },
    ],
    components: ['Client directory', 'Project tracker', 'Deliverables & approvals', 'Capacity view', 'SOP library', 'Leadership dashboard'],
    workflow: ['Brief', 'Scope', 'Produce', 'Approve', 'Deliver'],
    tools: ['Notion', 'Notion formulas', 'Notion automations'],
    learnings: [
      'Approval status deserves its own database. It is the most common source of delivery delays.',
      'Role-based dashboards matter more for adoption than the underlying structure.',
    ],
  },
  {
    slug: 'consultancy-enquiry-triage-workflow',
    kind: 'demonstration',
    status: 'In progress',
    title: 'AI-Assisted Enquiry Triage for a Consultancy',
    sector: 'Business consultancies',
    service: 'ai-workflow-automation',
    summary:
      'An automation workflow that captures new enquiries, enriches them, uses AI to draft a structured summary and routes them to the right person, with a human review step before any reply.',
    metaDescription:
      'A self-initiated demonstration: an AI-assisted enquiry intake and triage workflow for a consultancy, with human review before responses.',
    challenge:
      'Consultancies receive enquiries through web forms, email and referrals, often in different formats. Partners spend time reading, qualifying and forwarding them. This demonstration explores how intake could be standardised and assisted by AI while keeping people responsible for every decision.',
    approach: [
      { title: 'Standardise intake', text: 'Designed a single structured intake that all enquiry sources feed into.' },
      { title: 'Enrich and summarise', text: 'Added an AI step that drafts a structured summary and suggested service fit from the enquiry text.' },
      { title: 'Route with rules', text: 'Applied transparent routing rules based on service area and enquiry type.' },
      { title: 'Keep people in the loop', text: 'Required human review before any response or CRM status change.' },
    ],
    components: ['Unified intake form', 'Enrichment step', 'AI summary draft', 'Routing rules', 'Review queue', 'CRM record'],
    workflow: ['Capture', 'Enrich', 'Summarise', 'Route', 'Review'],
    tools: ['Make', 'OpenAI API', 'Notion', 'Gmail', 'Slack'],
    learnings: [
      'AI summaries are most useful when the output follows a fixed structure the team agreed on beforehand.',
      'Logging every automated step makes the system easier to trust and debug.',
    ],
  },
  {
    slug: 'recruitment-pipeline-system',
    kind: 'demonstration',
    status: 'Concept',
    title: 'Recruitment Pipeline & Placement Workflow',
    sector: 'Recruitment firms',
    service: 'project-management-systems',
    summary:
      'A concept system for a boutique recruitment firm that connects client roles, candidate pipelines, interview scheduling and placement follow-up in one visible workflow.',
    metaDescription:
      'A self-initiated concept: a recruitment pipeline and placement workflow system connecting roles, candidates and interview stages.',
    challenge:
      'Small recruitment teams juggle many open roles, each with its own candidate pipeline and client expectations. This concept explores how a shared pipeline system could make every role’s status visible and reduce follow-up tasks that get missed.',
    approach: [
      { title: 'Map the placement lifecycle', text: 'Outlined stages from role intake through to post-placement check-ins.' },
      { title: 'Design the pipeline', text: 'Designed linked role and candidate pipelines with consistent stage definitions.' },
      { title: 'Plan automations', text: 'Identified reminders and status updates suitable for automation.' },
      { title: 'Define reporting', text: 'Specified the views a recruitment lead needs to manage workload across roles.' },
    ],
    components: ['Role intake', 'Candidate pipeline', 'Interview tracker', 'Client updates', 'Placement follow-up'],
    workflow: ['Role', 'Source', 'Interview', 'Offer', 'Place'],
    tools: ['Airtable', 'Notion', 'Zapier', 'Google Calendar'],
    learnings: ['Concept stage: findings will be added once the build is complete.'],
  },
]

export function getProject(slug: string | undefined) {
  return projects.find((project) => project.slug === slug)
}
