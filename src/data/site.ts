export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
};



export type WorkTechnology = {
  name: string;
  mark: string;
  color: string;
  markColor?: string;
};

type WorkHighlight = string | {
  beforeLink: string;
  linkLabel: string;
  linkHref: string;
  afterLink: string;
};

export type WorkExperienceDetail = ExperienceItem & {
  technologies: WorkTechnology[];
  highlights: WorkHighlight[];
};

export const site = {
  name: "Anubhab Roy Chowdhury",
  shortName: "Anubhab",
  url: "https://your-domain.com",
  email: "anubhabrc4work@gmail.com",
  location: "Mumbai, India",
  headline: "Product Curious.",
  bio: "I like making useful things, understanding why people use them, and turning messy ideas into clear products.",
  avatar: "/anubhab.png",
  socials: [
    {
      label: "X",
      href: "#",
      icon: "x",
      color: "#111111",
    },
    {
      label: "LinkedIn",
      href: "#",
      icon: "linkedin",
      color: "#0A66C2",
    },
    {
      label: "Email",
      href: "mailto:anubhabrc4work@gmail.com",
      icon: "mail",
      color: "#EA4335",
    },
  ],
  experience: [
    {
      company: "Oneture Technologies",
      role: "Associate Software Engineer",
      period: "January 2025 – Present",
      location: "Mumbai, India (On-Site)",
      current: true,
    },
    {
      company: "Independent Projects",
      role: "Product, AI & software experiments",
      period: "2025 – Present",
      location: "Bangalore, India (Remote)",
    },
    {
      company: "Learning in Public",
      role: "Case studies, prototypes & writing",
      period: "Ongoing",
      location: "Bangalore, India (Remote)",
    },
  ] satisfies ExperienceItem[],
  quote: {
    text: "You have a right to perform your prescribed duty, but you are not entitled to the fruits of actions.",
    source: "Bhagavad Gita",
  },
};

export const projects = [
  {
    slug: "emergency-mode",
    kicker: "Product case study",
    title: "Emergency Mode for digital healthcare",
    summary: "A healthcare case study on ambulance dispatch and hospital readiness.",
    description:
      "A future-facing case study on ambulance discovery, dispatch, patient context, hospital readiness, and the journey after admission.",
    status: "Drafting",
  },
  {
    slug: "super-pins",
    kicker: "Product experiment",
    title: "Super Pins",
    summary: "A visual moodboard concept for collecting expressive stickers and inspiration.",
    description:
      "A visual moodboard concept built around expressive stickers, aesthetics, collections, and future social integrations.",
    status: "Exploring",
  },
  {
    slug: "splitbot",
    kicker: "AI prototype",
    title: "Splitbot",
    summary: "An AI prototype for splitting shared expenses through natural conversation.",
    description:
      "A conversational expense-splitting prototype and a sandbox for experimenting with AI-first interaction patterns.",
    status: "Prototype",
  },
];

export const workExperienceDetails: WorkExperienceDetail[] = [
  {
    company: "Oneture Technologies",
    role: "Associate Software Engineer",
    period: "January 2025 – Present",
    location: "Mumbai, India (On-Site)",
    current: true,
    technologies: [
      { name: "Angular", mark: "A", color: "#DD0031" },
      { name: "PrimeNG", mark: "P", color: "#2563EB" },
      { name: "TypeScript", mark: "TS", color: "#3178C6" },
      { name: "JavaScript", mark: "JS", color: "#F7DF1E", markColor: "#111111" },
      { name: "HTML5", mark: "5", color: "#E34F26" },
      { name: "CSS3", mark: "3", color: "#1572B6" },
      { name: "Git", mark: "◆", color: "#F05032" },
      { name: "REST APIs", mark: "API", color: "#F97316" },
    ],
    highlights: [
      {
        beforeLink: "Led a 3-person team to deliver NSDL’s unified FPI-FVCI investor registration platform (",
        linkLabel: "fpi.nsdl.com",
        linkHref: "http://fpi.nsdl.com",
        afterLink: "), used by 12k+ foreign investors, revamping their legacy portal.",
      },
      "Drove product execution from requirement discussions through production delivery, translating business requirements into implementation plans and aligning client/vendor engineering, testing and business stakeholders.",
      "Owned UI/UX decisions for roughly 70% of screens, extending the supplied design language (for a few key pages) across forms, dialogs, reports, and entire workflows.",
      "Oversaw delivery of core features including multi-step forms, role-based access control and audit trails, while contributing hands-on frontend development across form pages like Annexure and modules including Exemption, Renewal and User Management.",
    ],
  },
  {
    company: "Independent Projects",
    role: "Product, AI & software experiments",
    period: "2025 – Present",
    location: "Bangalore, India (Remote)",
    technologies: [
      { name: "Next.js", mark: "N", color: "#111111" },
      { name: "React", mark: "⚛", color: "#61DAFB", markColor: "#062B36" },
      { name: "TypeScript", mark: "TS", color: "#3178C6" },
      { name: "Python", mark: "Py", color: "#3776AB" },
      { name: "FastAPI", mark: "⚡", color: "#009688" },
      { name: "Tailwind", mark: "≈", color: "#06B6D4" },
      { name: "Figma", mark: "F", color: "#F24E1E" },
      { name: "Vercel", mark: "▲", color: "#111111" },
    ],
    highlights: [
      "Exploring product concepts that combine software, AI, interface design, and practical user problems rather than staying inside a single role or discipline.",
      "Building Super Split as a conversational expense-splitting and financial-assistant concept, with AI-first interaction patterns and a WhatsApp-native product direction.",
      "Developing Super Pins as a visual collection and moodboard product, with room for richer social, discovery, and Pinterest-style integrations later.",
      "Using these projects as working product case studies: defining the problem, shaping flows, prototyping, building, testing assumptions, and documenting decisions.",
    ],
  },
  {
    company: "Learning in Public",
    role: "Case studies, prototypes & writing",
    period: "Ongoing",
    location: "Bangalore, India (Remote)",
    technologies: [
      { name: "Figma", mark: "F", color: "#F24E1E" },
      { name: "Notion", mark: "N", color: "#111111" },
      { name: "Next.js", mark: "N", color: "#111111" },
      { name: "Markdown", mark: "M", color: "#6B7280" },
    ],
    highlights: [
      "Turning product observations, technical learnings, and experiments into concise notes and portfolio-ready case studies.",
      "Developing an Emergency Mode healthcare case study around ambulance booking, dispatch, patient context, hospital readiness, and the journey after admission.",
      "Using writing and prototypes to make thinking visible: what problem is being solved, why a decision was made, what changed, and what should be tested next.",
    ],
  },
];
