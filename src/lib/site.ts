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
    amazonBook: 'https://www.amazon.com/s?k=Stop+Losing+Yourself+in+Love+Mia+Dessesaure',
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
      href: 'https://www.amazon.com/s?k=Stop+Losing+Yourself+in+Love+Mia+Dessesaure',
    },
  ],
  book: {
    eyebrow: 'Featured Monograph & Published Work',
    title: 'Stop Losing Yourself in Love',
    subtitle: 'A Journey to Wholeness, Boundaries, and Self-Discovery',
    quote:
      '“A revelatory guide to dismantling the quiet erosion of selfhood that so often accompanies passionate romantic partnership.”',
    summary:
      'In her published work, Mia Dessesaure weaves clinical observations, actionable boundary practices, and compassionate self-inquiry. A roadmap for women and empathetic partners seeking deep emotional intimacy while sustaining an inviolable sense of self.',
    excerptTitle: 'Chapter I · The Quiet Surrender',
    excerptParagraphs: [
      'Most of us do not wake up one morning and decide to abandon ourselves. It happens in softer increments—a preference swallowed to keep the peace, an intuition negotiated away so love feels less fragile, a boundary softened before anyone even asked us to move it.',
      'Relational sovereignty is not the refusal of closeness; it is the precondition for real intimacy. When you can remain anchored inside your own values, nervous system, and voice, affection stops feeling like a performance and becomes a genuine meeting between two whole people.',
      'Throughout these pages, we gently trace where self-erasure first learned to look like devotion—and practice returning to yourself without closing your heart.',
    ],
  },
};
