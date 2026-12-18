/**
 * ─────────────────────────────────────────────────────────────
 *  SIGNATURE PORTFOLIO — YOUR CONTENT
 *  Everything you see on the site comes from this one file.
 *  Change the text, add or remove items, save, and you're done.
 * ─────────────────────────────────────────────────────────────
 */

/* ── 1. Theme ─────────────────────────────────────────────── */
export const theme = {
  /** 'light' or 'dark': what visitors see first (they can switch with the toggle). */
  defaultMode: 'light' as 'light' | 'dark',
  /** 'indigo' | 'emerald' | 'coral' | 'amber' — or add your own in app/globals.css */
  accent: 'indigo' as Accent,
  /** Shows the colour switcher in the footer. Handy for a demo; set to false for your real site. */
  showAccentSwitcher: true,
}
export type Accent = 'indigo' | 'emerald' | 'coral' | 'amber'

/* ── 2. You ───────────────────────────────────────────────── */
export const profile = {
  name: 'Jordan Hale',
  /** Short name or initials for the logo. */
  logo: 'Jordan Hale',
  role: 'Product designer & front-end developer',
  location: 'Remote · Working worldwide',
  email: 'hello@jordanhale.design',
  /** Set to false to hide the "Available for work" badge. */
  available: true,
  availabilityText: 'Available for new projects',
  /** Leave empty ('') to hide the CV button. Put your PDF in /public and link it here, e.g. '/jordan-hale-cv.pdf'. */
  resumeUrl: '',
  /** Your portrait. Replace the file in /public/images/portrait/ or change the path. */
  portrait: '/images/portrait/portrait.jpg',
  /** Optional second photo for the About page. Leave empty ('') to reuse the portrait. */
  aboutPhoto: '/images/portrait/at-work.jpg',
  /** Your live site address, used for SEO and share previews. */
  siteUrl: 'https://signature-portfolio.vercel.app',
}

export const socials: { label: string; href: string; icon: SocialIcon }[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
  { label: 'Dribbble', href: 'https://dribbble.com/', icon: 'dribbble' },
  { label: 'GitHub', href: 'https://github.com/', icon: 'github' },
  { label: 'X', href: 'https://x.com/', icon: 'x' },
]
export type SocialIcon = 'linkedin' | 'dribbble' | 'github' | 'x' | 'instagram' | 'behance' | 'youtube'

export const nav = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

/* ── 3. Home page ─────────────────────────────────────────── */
export const hero = {
  /** 'image' = full-screen photo hero (default) · 'split' = text on the left, portrait card on the right. */
  layout: 'image' as 'image' | 'split',
  /** Background photo for the 'image' layout. A wide (16:9) photo with space for text works best. */
  image: '/images/site/hero.jpg',
  /** Wrap ONE word or phrase in *stars* to style it as the italic accent. */
  headline: 'Designing *calm, useful* products people love to use',
  intro:
    'I help startups and growing teams turn complex ideas into clear, beautiful websites and apps, from the first sketch to the final line of code.',
  primaryCta: { label: 'View my work', href: '/work' },
  secondaryCta: { label: 'Get in touch', href: '/contact' },
}

/** Big sentence on the home page; its words light up as visitors scroll. Star a phrase for the accent. */
export const statement = 'I believe great products feel *effortless*. Every screen, word and interaction should make someone’s day a little easier.'

export const stats = [
  { value: '8+', label: 'Years designing and building' },
  { value: '60+', label: 'Projects shipped' },
  { value: '20+', label: 'Happy clients worldwide' },
  { value: '4.9', label: 'Average client rating' },
]

/** Names shown in the "Trusted by" strip. Use real clients, or remove the strip by emptying this list. */
export const clients = ['Northwind', 'Lumina', 'Kestrel', 'Fieldnote', 'Orbitly', 'Halcyon', 'Parcel&Co']

export const services: { title: string; text: string; icon: ServiceIcon; image: string }[] = [
  { title: 'Product design', text: 'User flows, wireframes and polished interfaces for web and mobile apps, tested with real users.', icon: 'layers', image: '/images/site/service-product.jpg' },
  { title: 'Websites', text: 'Fast, responsive marketing sites that explain what you do and turn visitors into customers.', icon: 'monitor', image: '/images/site/service-websites.jpg' },
  { title: 'Front-end development', text: 'Clean, accessible React and Next.js code that matches the design down to the pixel.', icon: 'code', image: '/images/site/service-dev.jpg' },
  { title: 'Design systems', text: 'Reusable components, tokens and documentation so your team can ship faster and stay consistent.', icon: 'grid', image: '/images/site/service-systems.jpg' },
]
export type ServiceIcon = 'layers' | 'monitor' | 'code' | 'grid' | 'pen' | 'phone' | 'chart' | 'spark'

export const experience = [
  { role: 'Independent designer & developer', company: 'Self-employed', period: '2022 — Now', text: 'Partnering with startups and agencies on product design and front-end builds.' },
  { role: 'Senior product designer', company: 'Orbitly', period: '2019 — 2022', text: 'Led design for the analytics platform, from research to a shared design system.' },
  { role: 'UI designer & developer', company: 'Kestrel Studio', period: '2017 — 2019', text: 'Designed and built marketing sites and web apps for clients across three continents.' },
  { role: 'Junior web designer', company: 'Fieldnote Agency', period: '2016 — 2017', text: 'Started out designing landing pages and email campaigns.' },
]

/** `photo` is optional: leave it '' to show initials instead. */
export const testimonials = [
  { quote: 'Jordan took our messy idea and turned it into a product our users genuinely enjoy. Clear thinking, beautiful work and always on time.', name: 'Amara Okafor', role: 'Founder, Lumina', photo: '/images/site/client-1.jpg' },
  { quote: 'The rare designer who can also ship the code. Our new site loads in under a second and sign-ups went up within the first month.', name: 'Daniel Brooks', role: 'Head of Marketing, Northwind', photo: '/images/site/client-2.jpg' },
  { quote: 'Calm, organised and incredibly detailed. Working with Jordan felt like having a senior teammate from day one.', name: 'Marcus Bell', role: 'Product Lead, Halcyon', photo: '/images/site/client-3.jpg' },
]

/** Photo banners at the top of the inner pages, and behind the contact banner before the footer. */
export const banners = {
  work: '/images/site/banner-work.jpg',
  about: '/images/site/banner-about.jpg',
  contact: '/images/site/banner-contact.jpg',
  cta: '/images/site/cta.jpg',
}

/* ── 4. Projects ──────────────────────────────────────────── */
/**
 * Each project gets a card on the Work page and its own case-study page at /work/<slug>.
 * Images live in /public/images/work/. `featured: true` puts it on the home page.
 */
export const categories = ['Web', 'Mobile', 'Product', 'Branding'] as const
export type Category = (typeof categories)[number]

export type Project = {
  slug: string
  title: string
  summary: string
  category: Category
  year: string
  client: string
  role: string
  services: string[]
  cover: string
  gallery: string[]
  featured?: boolean
  liveUrl?: string
  challenge: string
  approach: { title: string; text: string }[]
  results: { value: string; label: string }[]
}

export const projects: Project[] = [
  {
    slug: 'lumen-banking',
    title: 'Lumen Banking App',
    summary: 'A friendlier mobile bank for first-time savers, built around simple goals instead of jargon.',
    category: 'Mobile',
    year: '2026',
    client: 'Lumina',
    role: 'Lead product designer',
    services: ['Product design', 'Prototyping', 'Design system'],
    cover: '/images/work/lumen-cover.jpg',
    gallery: ['/images/work/lumen-1.jpg', '/images/work/lumen-2.jpg'],
    featured: true,
    challenge:
      'Young savers found banking apps confusing and intimidating. Lumina wanted an app that made saving feel simple and even a little fun, without losing the trust a bank needs.',
    approach: [
      { title: 'Listen first', text: 'Twelve interviews with first-time savers showed that goals, not balances, kept people motivated.' },
      { title: 'Design around goals', text: 'The home screen became a set of savings goals with clear progress, and everything else moved one tap away.' },
      { title: 'Test and refine', text: 'Three rounds of prototype testing cut the time to set up a first goal from four minutes to under one.' },
    ],
    results: [
      { value: '+42%', label: 'Goal completion' },
      { value: '4.8', label: 'App Store rating' },
      { value: '-60%', label: 'Support tickets' },
    ],
  },
  {
    slug: 'orbit-analytics',
    title: 'Orbit Analytics',
    summary: 'A clear, fast dashboard that helps product teams see what their users actually do.',
    category: 'Product',
    year: '2025',
    client: 'Orbitly',
    role: 'Senior product designer',
    services: ['UX research', 'Dashboard design', 'Front-end'],
    cover: '/images/work/orbit-cover.jpg',
    gallery: ['/images/work/orbit-1.jpg', '/images/work/orbit-2.jpg'],
    featured: true,
    challenge:
      'The old dashboard showed everything at once, so nobody could find what mattered. Teams were exporting data to spreadsheets just to answer simple questions.',
    approach: [
      { title: 'Map the questions', text: 'We listed the ten questions teams ask most and designed one clear view for each.' },
      { title: 'Calm the interface', text: 'A quieter colour system and a strict type scale let the important numbers stand out.' },
      { title: 'Build it properly', text: 'Reusable chart components in React kept every view fast and consistent.' },
    ],
    results: [
      { value: '3×', label: 'Faster to insight' },
      { value: '-70%', label: 'Data exports' },
      { value: '92%', label: 'Weekly active teams' },
    ],
  },
  {
    slug: 'kora-coffee',
    title: 'Kora Coffee',
    summary: 'A warm brand and online shop for a specialty coffee roaster, from logo to checkout.',
    category: 'Branding',
    year: '2025',
    client: 'Kora Coffee Roasters',
    role: 'Brand & web designer',
    services: ['Brand identity', 'Website', 'E-commerce'],
    cover: '/images/work/kora-cover.jpg',
    gallery: ['/images/work/kora-1.jpg', '/images/work/kora-2.jpg'],
    featured: true,
    challenge:
      'Kora roasted excellent coffee but looked like every other roaster online. They needed a brand with personality and a shop that made reordering effortless.',
    approach: [
      { title: 'Find the voice', text: 'A warm, earthy palette and hand-drawn details tell the story of each origin.' },
      { title: 'Shop made simple', text: 'Product pages lead with taste notes, and subscriptions take two taps.' },
      { title: 'Launch together', text: 'Packaging, social templates and the site all launched in the same week.' },
    ],
    results: [
      { value: '+58%', label: 'Online sales' },
      { value: '2.1×', label: 'Repeat orders' },
      { value: '35%', label: 'On subscription' },
    ],
  },
  {
    slug: 'atlas-travel',
    title: 'Atlas Travel',
    summary: 'A booking website that makes planning a multi-city trip feel as easy as booking one.',
    category: 'Web',
    year: '2024',
    client: 'Atlas Journeys',
    role: 'Designer & front-end developer',
    services: ['Web design', 'Next.js build', 'CMS'],
    cover: '/images/work/atlas-cover.jpg',
    gallery: ['/images/work/atlas-1.jpg', '/images/work/atlas-2.jpg'],
    featured: true,
    challenge:
      'Customers loved Atlas trips but dropped off during booking. The old flow asked for everything up front and broke on phones.',
    approach: [
      { title: 'One step at a time', text: 'Booking became five short steps with a running summary, so nothing felt overwhelming.' },
      { title: 'Phone first', text: 'Every screen was designed for a phone, then scaled up for larger screens.' },
      { title: 'Fast everywhere', text: 'A Next.js build with optimised images loads in under a second on 4G.' },
    ],
    results: [
      { value: '+33%', label: 'Completed bookings' },
      { value: '0.9s', label: 'Average load time' },
      { value: '68%', label: 'Bookings on mobile' },
    ],
  },
  {
    slug: 'fieldnote-journal',
    title: 'Fieldnote Journal',
    summary: 'A quiet journaling app with gentle prompts that help people build a daily writing habit.',
    category: 'Mobile',
    year: '2024',
    client: 'Fieldnote',
    role: 'Product designer',
    services: ['Product design', 'Illustration', 'Prototyping'],
    cover: '/images/work/fieldnote-cover.jpg',
    gallery: ['/images/work/fieldnote-1.jpg', '/images/work/fieldnote-2.jpg'],
    challenge:
      'Most people who download a journaling app stop within a week. Fieldnote wanted to help them keep going without nagging.',
    approach: [
      { title: 'Small daily wins', text: 'A single prompt each day, with a streak that forgives a missed day.' },
      { title: 'A calm space', text: 'Soft colours, generous spacing and no clutter make writing feel restful.' },
      { title: 'Private by design', text: 'Clear privacy controls built trust from the very first screen.' },
    ],
    results: [
      { value: '+2.4×', label: '30-day retention' },
      { value: '11 min', label: 'Average session' },
      { value: '4.9', label: 'Play Store rating' },
    ],
  },
  {
    slug: 'nova-health',
    title: 'Nova Health',
    summary: 'A patient portal that puts appointments, results and messages in one clear place.',
    category: 'Product',
    year: '2023',
    client: 'Nova Clinics',
    role: 'UX designer',
    services: ['UX research', 'Product design', 'Accessibility'],
    cover: '/images/work/nova-cover.jpg',
    gallery: ['/images/work/nova-1.jpg', '/images/work/nova-2.jpg'],
    challenge:
      'Patients used three different systems to book, check results and message their doctor. Many simply phoned instead, overloading the front desk.',
    approach: [
      { title: 'One home', text: 'A single dashboard shows the next appointment, new results and unread messages.' },
      { title: 'Accessible for all', text: 'Large text options, high contrast and screen-reader support were built in from the start.' },
      { title: 'Plain language', text: 'Every label and message was rewritten so anyone could understand it.' },
    ],
    results: [
      { value: '-45%', label: 'Phone calls' },
      { value: '81%', label: 'Patients signed up' },
      { value: 'AA', label: 'WCAG compliant' },
    ],
  },
]

/* ── 5. About page ────────────────────────────────────────── */
export const about = {
  headline: 'Hi, I’m Jordan. I design and build *thoughtful* digital products',
  storyTitle: 'Where design and *code* meet',
  bio: [
    'I’m a product designer and front-end developer with more than eight years of experience helping teams turn ideas into products people enjoy using.',
    'I work best where design and code meet. Because I build what I design, the details survive all the way to launch, and nothing gets lost in a hand-off.',
    'Outside of work you’ll find me sketching in cafés, reading about typography, or planning the next trip somewhere new.',
  ],
  skills: [
    { group: 'Design', items: ['Product design', 'UX research', 'Wireframing', 'Prototyping', 'Design systems', 'Accessibility'] },
    { group: 'Development', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Headless CMS'] },
    { group: 'Ways of working', items: ['Workshops', 'User testing', 'Remote collaboration', 'Mentoring'] },
  ],
  tools: ['Figma', 'Framer', 'VS Code', 'Notion', 'Linear', 'Vercel', 'GitHub', 'Webflow'],
  education: [
    { title: 'BA in Interaction Design', place: 'University of the Arts', year: '2016' },
    { title: 'Google UX Design Certificate', place: 'Coursera', year: '2018' },
    { title: 'Accessibility Specialist (CPACC)', place: 'IAAP', year: '2022' },
  ],
  values: [
    { title: 'Clarity over cleverness', text: 'If a user has to think about the interface, it isn’t finished yet.' },
    { title: 'Design that ships', text: 'I design with real code in mind, so what you approve is what goes live.' },
    { title: 'Open communication', text: 'Regular updates, honest timelines and no surprises.' },
  ],
}

/* ── 6. Contact page ──────────────────────────────────────── */
export const contact = {
  headline: 'Have a project in mind? *Let’s talk*',
  intro: 'Tell me a little about what you’re working on. I reply to every message within one working day.',
  steps: [
    { title: 'Say hello', text: 'Send a short note about your project, goals and timeline.' },
    { title: 'Quick call', text: 'We’ll have a 30-minute chat to see if we’re a good fit.' },
    { title: 'Clear proposal', text: 'You get a simple plan with scope, timeline and price.' },
  ],
  faqs: [
    { q: 'What kind of projects do you take on?', a: 'Websites, web apps and mobile apps, from early ideas to redesigns of existing products.' },
    { q: 'How long does a project usually take?', a: 'A marketing site usually takes 3–6 weeks. Product work depends on scope; we’ll agree a timeline before we start.' },
    { q: 'Do you work with clients in other time zones?', a: 'Yes. I work with clients around the world and keep things moving with clear updates and a few shared hours.' },
    { q: 'Can you work with my existing team?', a: 'Absolutely. I often join teams as a design partner or front-end developer alongside in-house engineers.' },
  ],
}

/* ── 7. SEO ───────────────────────────────────────────────── */
export const seo = {
  title: 'Jordan Hale — Product designer & front-end developer',
  description: 'Portfolio of Jordan Hale, a product designer and front-end developer creating calm, useful websites and apps for teams worldwide.',
}
