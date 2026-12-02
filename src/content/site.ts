/**
 * Central site configuration.
 * Update contact details and social links here — every page reads from this file.
 */

export type SocialLink = {
  label: string
  /** Set to null to show it as "coming soon" on the contact page and hide it elsewhere. */
  href: string | null
  handle?: string
}

export const site = {
  name: 'Raimot Sanusi',
  url: 'https://raimotsanusi.github.io',
  role: 'Business Operations Systems & Intelligent Workflow Design',
  shortRole: 'Operations Systems & Workflow Design',
  positioning:
    'I help growing professional-services businesses organise their operations, connect their tools and build intelligent workflows that make work easier to manage and scale.',
  availability: 'Taking on new projects',
  regions: ['United States', 'United Kingdom', 'Canada', 'Australia'],

  /** Replace with a professional domain address when available. */
  email: 'oyinraimot2020@gmail.com',

  /**
   * Optional form-handling endpoint (for example a Formspree form URL such as
   * "https://formspree.io/f/xxxxxxx"). While empty, the enquiry form opens the
   * visitor's email app with their enquiry pre-filled instead of submitting.
   */
  formEndpoint: '',

  /**
   * Path to your professional photograph, e.g. "/images/raimot-portrait.jpg"
   * (place the file in /public/images). While null, a designed placeholder is shown.
   */
  portrait: null as string | null,

  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/raimot-sanusi-ba8954267', handle: 'Raimot Sanusi' },
    { label: 'GitHub', href: 'https://github.com/RaimotSanusi', handle: '@RaimotSanusi' },
    { label: 'Instagram', href: null },
  ] satisfies SocialLink[],
} as const

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/' },
  { label: 'Work & Insights', href: '/work/' },
  { label: 'Contact', href: '/contact/' },
] as const
