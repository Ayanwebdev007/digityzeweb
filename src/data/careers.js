// Mirrors the email check in firestore.rules (requires a dot in the domain).
export const EMAIL_PATTERN = String.raw`[^@\s]+@[^@\s]+\.[^@\s]+`;

export const openings = [
  {
    slug: 'business-consultant',
    title: 'Business Consultant',
    type: 'Full-time',
    location: 'India / Remote',
    dept: 'Consulting',
    icon: 'business-consulting',
    hiring: true,
    heroImage:
      'https://knowledgepoint.com/wp-content/uploads/2021/07/AdobeStock_423577327-scaled.jpeg',
    details: {
      jobTitle: 'Business Consultant',
      overview: [
        { label: 'Employment type', value: 'Full-time opportunity (subject to initial evaluation)' },
        { label: 'Compensation', value: 'Commission-based during evaluation' },
        { label: 'Shift', value: 'US Night Shift' },
        { label: 'Location', value: 'Remote - India' },
      ],
      about:
        "As a Business Consultant, you'll be the voice of Digityze International for prospective clients across the USA. You'll connect with businesses, understand what they need, and show them how our software development services can help, working remotely from India on the US night shift.",
      responsibilities: [
        'Contact company-provided leads.',
        'Communicate with prospective US clients.',
        'Understand client requirements and business needs.',
        'Present relevant software development services.',
        'Follow up with prospects and coordinate deal closures.',
      ],
      offer: [
        'Company-provided leads.',
        'Commission on successfully closed deals.',
        'Attractive commission percentage based on project value.',
        'Opportunity to transition into a full-time salaried position after successfully closing 1–2 deals and completing the initial evaluation.',
      ],
      requirements: [
        'Good English communication skills.',
        'Confidence in handling client calls.',
        'Basic understanding of business communication.',
        'Ability to work independently.',
        'Comfortable working US night shifts.',
        'Previous sales or client-handling experience is preferred, not mandatory.',
      ],
    },
  },
  {
    slug: 'technology-architect',
    title: 'Technology Architect',
    type: 'Full-time',
    location: 'India / Remote',
    dept: 'Technology',
    icon: 'technology-consulting',
  },
  {
    slug: 'full-stack-developer',
    title: 'Full-Stack Developer',
    type: 'Full-time',
    location: 'India / Remote',
    dept: 'Engineering',
    icon: 'saas-development',
  },
  {
    slug: 'digital-strategy-analyst',
    title: 'Digital Strategy Analyst',
    type: 'Full-time',
    location: 'India / Remote',
    dept: 'Strategy',
    icon: 'analytics',
  },
  {
    slug: 'product-manager',
    title: 'Product Manager',
    type: 'Full-time',
    location: 'India / Remote',
    dept: 'Product',
    icon: 'target',
  },
];
