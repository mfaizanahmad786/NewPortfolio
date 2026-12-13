/**
 * Editable site copy. Long-form project and article bodies live in
 * `data/content.json` (extracted from the reference) and are shaped by `lib/content.ts`.
 * Swap names, links, and blurbs here first.
 */

import { testimonials } from "./testimonials";

export const site = {
  name: "Faizan",
  title: "Faizan",
  description:
    "Faizan is a Software Engineer at Saak Remit, building scalable software and AI-powered tools.",
  email: "mfaizanahmad009@gmail.com",
  emailHref: "mailto:mfaizanahmad009@gmail.com",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-faizan-ahmad-a8b886308/" },
    { label: "GitHub", href: "https://github.com/mfaizanahmad786" },
  ],
  nav: [
    { label: "Home", href: "/#hero-section" },
    { label: "About Me", href: "/#bio-section" },
    { label: "Services", href: "/#services" },
    { label: "Works", href: "/work" },
    { label: "Contact", href: "/#contact" },
  ],
  hero: {
    title: ["SOFTWARE", "ENGINEER"],
    year: "©2026",
    portrait: "/media/haSjyjpt7FyCjJUBvXtmzCMSEQg.png",
    star: "/media/OLDYsHB9RMavvQrkVRNy08ZXYE.png",
    bolt: "/media/lIIjRX5gxRdY7UWw5wqIXicPOA.png",
  },
  bio: {
    greeting: ["Hi, I’m", "Faizan."],
    role: "AI Engineer & Full-Stack Developer.",
    currentLabel: "Currently at",
    company: "Saak Remit",
    position: "Software Engineer",
    location: "Remote, UK",
    // **double asterisks** mark the bold phrases.
    tagline:
      "I build **scalable software** and **AI-powered tools** that turn complex workflows into simple, reliable products.",
    cta: "Explore projects",
    ctaHref: "/#projects",
  },
  services: {
    heading: "Services",
    items: [
      {
        title: "Website Development",
        description: "Fast, polished websites and web apps built in Next.js, from freelance builds to Speed Speak.",
        tags: ["Next.js", "Web Apps", "Performance"],
      },
      {
        title: "Enterprise Software Development",
        description: "Internal tools and fintech platforms, like the digital wallet and remittance app at Saak Remit.",
        tags: ["Internal Tools", "Fintech", "Remittance"],
      },
      {
        title: "E-commerce Solutions",
        description: "Storefronts with secure payments and a checkout that makes buying effortless.",
        tags: ["Storefronts", "Payments", "Checkout"],
      },
      {
        title: "AI-Native Software",
        description: "Multi-agent workflows, custom Claude skills and MCP integrations that do real work.",
        tags: ["Multi-Agent", "Claude Skills", "MCP"],
      },
    ],
  },
  projectsSection: {
    heading: "Featured Projects",
    cta: "View All Work",
    href: "/work",
  },
  testimonials,
  contact: {
    heading: "Let’s talk.",
    body: "Have a project or need help? Fill out the form, and we'll get back to you soon.",
    fields: {
      name: "Name",
      namePlaceholder: "Enter your name",
      email: "Email",
      emailPlaceholder: "Enter your email",
      project: "Your Project",
      projectPlaceholder: "Tell us about your project",
      submit: "Submit",
    },
  },
  footer: {
    role: ["AI Engineer &", "Full-Stack Developer."],
    explore: "Explore",
    getInTouch: "Get in touch",
    copyrightName: "Muhammad Faizan Ahmad",
    farewell: "See you around.",
    backToTop: "Back to top",
    caption: "Finally, some traffic on my website.",
    crowdDescription:
      "45 illustrated pedestrians in black-and-white ink, students, workers and older people in casual clothes and shalwar kameez, walk past in two rows. Faizan stands still among them in a black shirt, loose black trousers and emerald sneakers. People pass in front of him.",
  },
  workPage: {
    title: "My Brightest Creations",
    description:
      "A showcase of my latest projects, highlighting thoughtful design, clear strategy, and impactful results.",
  },
  moreProjects: "More Projects",
};

export const projectOrder = [
  "speedspeak",
  "trexfer-pos",
  "khatm-quran-app",
  "sigmen-website",
  "brosplit",
  "flygo",
  "najm",
  "damas",
  "kavi",
  "sham",
  "aiwings",
  "abjad",
  "fasselh",
] as const;

export const liveLinks: Record<string, string> = {
  speedspeak: "https://www.speedspeak.co.uk/",
  damas: "https://framer.link/KhRj2A5?duplicateType=siteTemplate",
  najm: "https://framer.link/iij2V3q?duplicateType=siteTemplate",
  kavi: "https://kavi-template.framer.website/",
  sham: "https://framer.link/Kf2Jejr?duplicateType=siteTemplate",
  aiwings: "https://aiwings.io/",
  "sigmen-website": "https://www.sigmen.com/",
  brosplit: "https://brosplit.fit/",
  flygo: "https://flygo-liart.vercel.app/",
  abjad: "https://framer.link/7SZ272J?duplicateType=siteTemplate",
  fasselh: "https://framer.link/QI5toer?duplicateType=siteTemplate",
};

export type ExtraLink = { label: string; url: string };

// Optional additional links shown beside the Live Link on a project page.
export const extraLinks: Record<string, ExtraLink[]> = {
  brosplit: [{ label: "Instagram", url: "https://www.instagram.com/brospllit/" }],
};

export const liveNotes: Record<string, string> = {
  "trexfer-pos": "Confidential, no public link",
  "khatm-quran-app": "Private repository, no public link",
};

