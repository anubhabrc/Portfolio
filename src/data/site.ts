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
  companyUrl?: string;
  technologies: WorkTechnology[];
  highlights: WorkHighlight[];
};

export const site = {
  name: "Anubhab Roy Chowdhury",
  // Vercel provides the production domain at build time, so a custom domain is picked up on the next deploy.
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000",
  email: "anubhabrc4work@gmail.com",
  location: "Mumbai, India",
  headline: "Product Curious.",
  bio: "I like making useful things, understanding why people use them, and turning messy ideas into clear products.",
  avatar: "/anubhab.png",
  socials: [
    {
      label: "X",
      href: "https://x.com/anubhabrc",
      icon: "x",
      color: "#111111",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/anubhabrc/",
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
    company: "Spacenos",
    role: "Frontend Lead Intern",
    period: "January 2024 – April 2024",
    location: "India (Remote)",
    technologies: [],
    highlights: [
      "Acted as product manager and frontend lead, handling client projects. Took two client projects live, including a brand identity site for an IT consulting firm and an online gemstore reseller.",
    ],
  },
  {
    company: "StepOut",
    companyUrl: "https://www.stepout.ai/",
    role: "Frontend Developer Intern",
    period: "August 2022 – December 2022",
    location: "India (Remote)",
    technologies: [],
    highlights: [
      "Led the development of StepOut's primary landing website. Collaborated closely with the design team to propose well-received UI and UX-focused design improvements that were later implemented. Scaled the site to attract 100–150 unique visitors daily post-launch, increasing their total digital engagement by 100%.",
    ],
  },
];
