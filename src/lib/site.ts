export const site = {
  brand: {
    name: 'Mia Dessesaure',
    credentials: 'LCSW',
    fullName: 'Mia Dessesaure, LCSW',
    subtitle: 'Psychotherapy & Studio',
    license: 'New York State Licensed Clinical Social Worker',
    experience: '7+ Years Clinical Experience',
  },
  contact: {
    phoneDisplay: '(929) 684-0752',
    phoneHref: 'tel:9296840752',
    location: 'Bronx, NY 10475',
    region: 'New York City & Telehealth Across NY State',
    hours: 'By Appointment Only',
  },
  links: {
    booking: 'https://care.headway.co/providers/mia-dessesaure',
    headway: 'https://care.headway.co/providers/mia-dessesaure',
    psychologyToday:
      'https://www.psychologytoday.com/us/therapists/mia-dessesaure-bronx-ny/1612306',
    zocdoc: 'https://www.zocdoc.com/practice/mia-dessesaure-therapy-148918',
    linkedin: 'https://www.linkedin.com/in/mia-dessesaure-lcsw-89a3b358/',
    amazonBook: 'https://www.amazon.com/Stop-Losing-Yourself-Love-Relationship/dp/B0HPZRPHP7',
  },
  navLinks: [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'practice', label: 'Practice & Offerings', href: '#practice' },
    { id: 'book', label: 'The Book', href: '#book' },
    { id: 'directory', label: 'Portals & Registry', href: '#directory' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
  philosophyPillars: [
    {
      title: 'Relational Sovereignty',
      description:
        'Deconstruct chronic codependency, people-pleasing, and porous emotional boundaries to establish honest, enduring communion with others without sacrificing self.',
      tone: 'primary' as const,
      icon: 'heart' as const,
    },
    {
      title: 'Psychodynamic Insight',
      description:
        'Uncover unconscious blueprints and early relational patterns to break cycles of anxiety, self-sabotage, imposter feelings, and internalized critique.',
      tone: 'secondary' as const,
      icon: 'mind' as const,
    },
    {
      title: 'Somatic & Mindful Grounding',
      description:
        'Gentle nervous system re-attunement and mindfulness-informed CBT for adults and creatives navigating burnout, hypervigilance, depression, and unexpressed grief.',
      tone: 'tertiary' as const,
      icon: 'lotus' as const,
    },
    {
      title: 'Couples & Intimacy',
      description:
        'Reframing conflict into an invitation for deeper connection. Navigate vulnerability, family dynamics, communication paralysis, and trust restoration.',
      tone: 'neutral' as const,
      icon: 'connection' as const,
    },
  ],
  clinicalFocusAreas: [
    'Anxiety',
    'Depression',
    "Women's Issues",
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
  directories: [
    {
      category: 'Registry',
      title: 'Psychology Today',
      description: 'Official verified clinical social worker profile, modalities, and credentials.',
      href: 'https://www.psychologytoday.com/us/therapists/mia-dessesaure-bronx-ny/1612306',
    },
    {
      category: 'Appointments',
      title: 'Zocdoc Registry',
      description: 'Direct online scheduling, verified client feedback, and intake availability.',
      href: 'https://www.zocdoc.com/practice/mia-dessesaure-therapy-148918',
    },
    {
      category: 'Insurance',
      title: 'Headway Network',
      description: 'Verify in-network insurance benefits and manage appointments with ease.',
      href: 'https://care.headway.co/providers/mia-dessesaure',
    },
    {
      category: 'Author Page',
      title: 'Amazon Monograph',
      description: 'Explore "Stop Losing Yourself in Love", reader reviews, and published work.',
      href: 'https://www.amazon.com/Stop-Losing-Yourself-Love-Relationship/dp/B0HPZRPHP7',
    },
  ],
  book: {
    eyebrow: 'Featured Workbook & Published Guide',
    title: 'Stop Losing Yourself in Love',
    subtitle: 'The Relationship Recovery & Self-Trust Toolkit',
    quote: '“You can love deeply without losing yourself.”',
    summary:
      'A therapist-informed workbook designed to help you recognize unhealthy relationship patterns, rebuild self-trust, strengthen boundaries, and reconnect with your identity—whether you are questioning your relationship, navigating separation, or healing after heartbreak.',
    excerptTitle: 'From the Back Cover · Inside the Toolkit',
    excerptParagraphs: [
      'Have you ever loved someone so deeply that you slowly lost yourself? You question your feelings, replay conversations, and apologize just to keep the peace. Somewhere along the way, your needs, boundaries, and sense of self begin to disappear. It’s time to find your way back to yourself.',
      'Stop Losing Yourself in Love is a therapist-informed workbook designed to help you recognize unhealthy relationship patterns, rebuild self-trust, strengthen boundaries, and reconnect with your identity.',
      'Whether you’re questioning your relationship, navigating separation, or healing after heartbreak, this toolkit offers practical exercises to help you move forward. You can love deeply without losing yourself.',
    ],
  },
};
