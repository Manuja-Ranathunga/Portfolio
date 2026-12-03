/**
 * Site-wide identity and links.
 * Edit this file to change your name, intro text, social links or the "Currently" list.
 */

const productionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export type SocialIcon = "github" | "linkedin";
export type NowIcon = "work" | "study" | "build" | "award" | "outdoors";

export const site = {
  name: "Manuja Ranathunga",
  shortName: "Manuja",
  role: "Computer Science & Engineering Undergraduate",
  affiliation: "University of Moratuwa",
  description:
    "Manuja Ranathunga is a Software Engineer Intern at Softlogic BPO Services and a Computer Science & Engineering undergraduate at the University of Moratuwa who builds web backends, event-driven systems, data pipelines and machine learning models.",

  /**
   * Current position: shown as the main line under your name and used for search engines.
   * Set to `undefined` when you're between roles.
   */
  work: {
    title: "Software Engineer Intern",
    company: "Softlogic BPO Services",
    legalName: "Softlogic BPO Services (Pvt) Ltd",
  } as { title: string; company: string; legalName: string } | undefined,

  /** Home page hero. */
  hero: {
    /** Shown under your current position (or as the main line if `work` is not set). */
    subtitle: "Computer Science & Engineering Undergraduate · University of Moratuwa",
    intro:
      "I build software end to end: web backends, event-driven systems, data pipelines and the machine learning models on top of them. I'm specializing in Data Science & Engineering.",
    /** Areas of work shown as small chips under the intro. */
    focus: ["Backend engineering", "Distributed systems", "Data engineering", "Machine learning"],
  },

  /** Absolute URL of the deployed site. Set NEXT_PUBLIC_SITE_URL once you have a domain. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (productionUrl ? `https://${productionUrl}` : "http://localhost:3000"),

  cv: "/cv/Manuja_Ranathunga_CV.pdf",

  /**
   * Show a "media coming soon" placeholder for projects that have no screenshots
   * or videos yet. On while developing; set to `true` to show it on the live site too.
   */
  showMediaPlaceholders: process.env.NODE_ENV !== "production",

  /** Optional. Add an address here to show it on the site. */
  email: undefined as string | undefined,

  socials: [
    { label: "GitHub", href: "https://github.com/Manuja-Ranathunga", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/manuja-ranathunga/", icon: "linkedin" },
  ] as { label: string; href: string; icon: SocialIcon }[],

  nav: [
    { label: "Projects", href: "/projects" },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
  ],

  /**
   * The "Currently" cards on the home page: what you're focused on right now.
   * Keep it to about four items and bump `nowUpdated` whenever you change it.
   */
  nowUpdated: "2026-12-03",
  now: [
    {
      label: "Working",
      icon: "work",
      text: "Software Engineer Intern at Softlogic BPO Services (Pvt) Ltd.",
    },
    {
      label: "Studying",
      icon: "study",
      text: "BSc (Hons) Computer Science & Engineering, specializing in Data Science & Engineering.",
    },
    {
      label: "Completed",
      icon: "build",
      text: "TrendCast, a system that forecasts a YouTube video's first-week views before upload.",
      href: "/projects/trendcast",
    },
    {
      label: "Recently",
      icon: "award",
      text: "Best Paper Award at IEEE MERCon 2026 for research on agricultural price volatility.",
      href: "/projects/agricultural-price-forecasting",
    },
  ] as { label: string; icon: NowIcon; text: string; href?: string }[],
};

export type Site = typeof site;
