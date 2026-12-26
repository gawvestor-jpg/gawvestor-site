export const SITE = {
  name: 'Gawvestor',
} as const

export const HERO = {
  name: 'Gawvestor',
  tagline: 'Stocks, Tech & Personal Finance',
} as const

export const SOCIAL_LINKS = [
  {
    label: 'TikTok',
    handle: '@gawvestor',
    hook: 'Stock picks & explainers',
    description: 'Stock picks and investing explainers',
    href: 'https://www.tiktok.com/@gawvestor',
  },
  {
    label: 'Instagram',
    handle: '@gawvestor',
    hook: 'Behind-the-scenes content',
    description: 'Behind-the-scenes and short-form breakdowns',
    href: 'https://www.instagram.com/gawvestor',
  },
  {
    label: 'YouTube',
    handle: '@gawvestor',
    hook: 'In-depth video breakdowns',
    description: 'Long-form videos and deeper dives',
    href: 'https://www.youtube.com/@gawvestor',
  },
] as const

export const ABOUT = {
  eyebrow: 'About',
  body: 'Gawvestor covers investing, markets, technology, and personal finance — breaking down what’s happening and why it matters.',
  pillars: ['Investing', 'Markets', 'Technology', 'Personal Finance'],
} as const

export const RESOURCES = {
  eyebrow: 'Resources',
  heading: 'What I actually use',
  // Footnote covers affiliate disclosure for every item in this list.
  disclosure: 'Some links are affiliate links — I may earn a commission at no extra cost to you.',
  items: [
    {
      name: 'Free SIE Exam Prep',
      description: 'The study tool I built for my SIE: lessons, adaptive practice, flashcards, and timed 75-question exams. Free, no signup.',
      href: '/sie/',
    },
    {
      name: 'TradingView',
      description: 'Real-time charts and market analysis. Free tier covers everything I show on camera.',
      href: 'https://www.tradingview.com/?aff_id=168754',
    },
  ],
} as const

export const WORK_WITH = {
  eyebrow: 'Partnerships',
  heading: 'Work With Gawvestor',
  body: 'Sponsored content, affiliate partnerships, and creator collaborations across finance, investing, technology, and personal finance.',
  cta: 'Work Together',
  note: 'Media kit available on request.',
} as const

export const NEWSLETTER = {
  heading: 'Get my emails',
  subheading: 'What I’m watching and new free guides. Unsubscribe anytime.',
} as const

export const FOOTER = {
  email: 'hello@gawvestor.com',
  copyrightName: 'Gawvestor',
  disclaimerNote:
    "Everything here is for education and entertainment. Some links on this page are affiliate links that earn me a commission at no extra cost to you.",
  links: [
    { label: '3 paycheck months in 2027', href: '/3-paycheck-months-2027' },
    { label: 'Best first credit card', href: '/best-first-credit-card' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Disclaimer', href: '/disclaimer' },
  ],
} as const

export const LEGAL = {
  // NOTE (internal, not shown on site): this copy has not been reviewed by an
  // attorney. It's reasonable boilerplate for an educational finance creator,
  // but get it reviewed once paid 1:1 calls and brand deals are running —
  // especially the FTC/SEC/FINRA-facing disclosure language.
  lastUpdated: 'December 26, 2026',
  disclaimer: [
    'Brandon Gaw is a content creator and is not a registered investment advisor, broker-dealer, or financial planner.',
    'Content on this site and associated social media is for educational and entertainment purposes only and does not constitute financial, investment, tax, or legal advice.',
    'Viewers should consult a licensed professional before making investment decisions.',
    'Any stocks, companies, or investments mentioned are not recommendations to buy or sell.',
    'Some links on this site (such as Money.com offers) are affiliate links. Brandon Gaw may earn a commission if you sign up through them, at no extra cost to you.',
  ],
  privacy: [
    {
      heading: 'Information we collect',
      body: 'When you fill out the contact form on this site, we collect the information you provide directly, such as your name, company, email address, and message content. If you ask for a free guide or the weekly email, we collect your email address, your first name if you give it, and which guide you asked for. That list is stored with Kit (kit.com), our email provider. Messages from the contact form reach us through Formspree (formspree.io). We do not collect payment information, and we do not knowingly collect information from children under 13.',
    },
    {
      heading: 'Cookies',
      body: 'This site may use cookies or similar local storage technologies to remember basic preferences and to understand how visitors use the site. You can disable cookies in your browser settings; doing so may affect some site functionality.',
    },
    {
      heading: 'Analytics',
      body: 'We use Cloudflare Web Analytics, which counts page visits without cookies or cross-site tracking. We also keep an anonymous tally of which links on this site get tapped (for example, how many times a link card was opened). These counts are not tied to you, your IP address, or any identifier. Links to Money.com carry a short label, such as which app you came from and which page the link was on, so we can see which pages earn. The label does not identify you.',
    },
    {
      heading: 'How we use your information',
      body: 'Information submitted through forms on this site is used to respond to your inquiry, evaluate media and partnership requests, or send you the guide and emails you signed up for. You can unsubscribe from any email. We do not sell your personal information to third parties.',
    },
    {
      heading: 'Data requests & contact',
      body: `To request access to, correction of, or deletion of your personal data, contact ${FOOTER.email}. We will respond to verified requests within a reasonable time as required by applicable law.`,
    },
  ],
  terms: [
    {
      heading: 'Acceptance of terms',
      body: 'By accessing or using this website, you agree to be bound by these Terms of Service. If you do not agree, please do not use this site.',
    },
    {
      heading: 'No investment advice',
      body: 'Content on this site is provided for educational and entertainment purposes only and does not constitute financial, investment, tax, or legal advice. See the Disclaimer page for more detail.',
    },
    {
      heading: 'Limitation of liability',
      body: 'To the fullest extent permitted by law, Brandon Gaw shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of this site or reliance on any content published on it.',
    },
    {
      heading: 'Changes to these terms',
      body: 'These Terms may be updated from time to time. Continued use of the site after changes are posted constitutes acceptance of the revised Terms.',
    },
    {
      heading: 'Contact',
      body: `Questions about these Terms can be sent to ${FOOTER.email}.`,
    },
  ],
} as const
