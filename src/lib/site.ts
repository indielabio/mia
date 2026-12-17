export const site = {
  brand: {
    fullName: 'Mia Dessesaure, LCSW',
    tagline: 'Online Psychotherapy · NY',
  },
  contact: {
    phoneDisplay: '(929) 684-0752',
    phoneHref: 'tel:+19296840752',
    hours: 'By Appointment Only',
  },
  links: {
    headway: 'https://care.headway.co/providers/mia-dessesaure',
    psychologyToday:
      'https://www.psychologytoday.com/us/therapists/mia-dessesaure-bronx-ny/1612306',
    zocdoc: 'https://www.zocdoc.com/practice/mia-dessesaure-therapy-148918',
    linkedin: 'https://www.linkedin.com/in/mia-dessesaure-lcsw-89a3b358/',
    amazonBook: 'https://www.amazon.com/Stop-Losing-Yourself-Love-Relationship/dp/B0HPZRPHP7',
  },
  navLinks: [
    { label: 'Founder', href: '#founder' },
    { label: 'Practice', href: '#practice' },
    { label: 'The Book', href: '#book' },
    { label: 'Portals', href: '#portals' },
    { label: 'Inquire', href: '#inquire' },
  ],
  highlights: [
    {
      title: '100% Virtual Practice',
      text: 'Private, HIPAA-secure video sessions anywhere in New York—no commute or office visit.',
    },
    {
      title: 'Insurance & Availability',
      text: 'Accepting individual & couples clients. In-network benefits verified seamlessly via Headway.',
    },
    {
      title: 'Credentials',
      text: 'NYS Licensed Clinical Social Worker (LCSW) · 8+ Years Clinical Experience.',
    },
  ],
  stats: [
    { value: 'LCSW', label: 'New York Licensed' },
    { value: '8+ Years', label: 'Clinical Practice' },
    { value: 'Integrative', label: 'Relational · CBT' },
  ],
  pillars: [
    {
      tag: 'Boundaries & Attachment',
      title: 'Relational Sovereignty',
      description:
        'Deconstruct codependency, people-pleasing, and porous boundaries so you can build honest connection without losing yourself.',
    },
    {
      tag: 'Unconscious Blueprints',
      title: 'Psychodynamic Insight',
      description:
        'Uncover early relational patterns to interrupt cycles of anxiety, self-sabotage, imposter feelings, and harsh inner critique.',
    },
    {
      tag: 'Nervous System & CBT',
      title: 'Somatic & Mindful Grounding',
      description:
        'Gentle nervous system regulation and mindfulness-informed CBT for burnout, hypervigilance, depression, and grief.',
    },
    {
      tag: 'Repair & Depth',
      title: 'Couples & Intimacy',
      description:
        'Reframe conflict into deeper connection—navigating vulnerability, family dynamics, communication blocks, and trust restoration.',
    },
  ],
  focusAreas: [
    'Anxiety',
    'Depression',
    'Women’s Issues',
    'Relationship Issues',
    'Trauma & PTSD',
    'ADHD',
    'Life Transitions',
    'Grief & Loss',
    'Family Conflict',
    'Stress & Burnout',
    'Coping Skills',
    'LGBTQ+ Affirming',
  ],
  portals: [
    {
      name: 'Psychology Today',
      kind: 'Verified Registry',
      description:
        'Official NYS Licensed Clinical Social Worker profile, modalities & credentials.',
      href: 'https://www.psychologytoday.com/us/therapists/mia-dessesaure-bronx-ny/1612306',
    },
    {
      name: 'Zocdoc Registry',
      kind: 'Direct Scheduling',
      description:
        'Real-time online booking, virtual intake availability & verified client reviews.',
      href: 'https://www.zocdoc.com/practice/mia-dessesaure-therapy-148918',
    },
    {
      name: 'Headway Network',
      kind: 'Insurance & Care',
      description:
        'Verify in-network insurance coverage (Aetna, Anthem BCBS, Cigna, Oxford, Oscar, UnitedHealthcare, Empire Plan & more).',
      href: 'https://care.headway.co/providers/mia-dessesaure',
    },
    {
      name: 'Amazon Edition',
      kind: 'Published Workbook',
      description: 'Stop Losing Yourself in Love: The Relationship Recovery & Self-Trust Toolkit.',
      href: 'https://www.amazon.com/Stop-Losing-Yourself-Love-Relationship/dp/B0HPZRPHP7',
    },
    {
      name: 'LinkedIn Profile',
      kind: 'Clinical Background',
      description: 'Clinical experience, licensure, and professional background across New York.',
      href: 'https://www.linkedin.com/in/mia-dessesaure-lcsw-89a3b358/',
    },
  ],
  book: {
    isbn: 'ISBN 979-8-1663-2896-0',
    title: 'Stop Losing Yourself in Love',
    subtitle: 'The Relationship Recovery & Self-Trust Toolkit',
    quote: '“You can love deeply without losing yourself.”',
    summary:
      'A therapist-informed workbook designed to help you recognize unhealthy relationship patterns, rebuild self-trust, strengthen boundaries, and reconnect with your identity—whether you are questioning a relationship, navigating separation, or healing after heartbreak.',
    backCover: [
      'Have you ever loved someone so deeply that you slowly lost yourself? You question your feelings, replay conversations, and apologize just to keep the peace.',
      'Somewhere along the way, your needs, boundaries, and sense of self begin to disappear. It’s time to find your way back to yourself.',
    ],
  },
};

export const pad = (i: number) => String(i + 1).padStart(2, '0');
