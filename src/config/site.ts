/**
 * Site-wide identity and links.
 * Edit this file to change your name, intro, social links or the "Now" list.
 */

const productionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Manuja Ranathunga",
  shortName: "Manuja",
  role: "Computer Science & Engineering undergraduate",
  affiliation: "University of Moratuwa",
  description:
    "Manuja Ranathunga is a Computer Science & Engineering undergraduate at the University of Moratuwa who builds web backends, event-driven systems, data pipelines and machine learning models.",

  /** Absolute URL of the deployed site. Set NEXT_PUBLIC_SITE_URL once you have a domain. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (productionUrl ? `https://${productionUrl}` : "http://localhost:3000"),

  cv: "/cv/Manuja_Ranathunga_CV.pdf",

  /** Optional. Add an address here to show it on the site. */
  email: undefined as string | undefined,

  socials: [
    { label: "GitHub", href: "https://github.com/Manuja-Ranathunga" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/manuja-ranathunga/" },
  ],

  nav: [
    { label: "Projects", href: "/projects" },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
  ],

  /**
   * The "Now" list on the home page: what you're up to at the moment.
   * Keep it short and bump `nowUpdated` whenever you change it.
   */
  nowUpdated: "2026-12-01",
  now: [
    {
      label: "Studying",
      text: "Computer Science & Engineering at the University of Moratuwa, specializing in Data Science & Engineering.",
    },
    {
      label: "Building",
      text: "TrendCast, a system that forecasts a YouTube video's first-week views before it is uploaded.",
      href: "/projects/trendcast",
    },
    {
      label: "Recently",
      text: "Won a Best Paper Award at IEEE MERCon 2026 for our research on agricultural price volatility.",
      href: "/projects/agricultural-price-forecasting",
    },
    {
      label: "Off-screen",
      text: "Hiking with the Mora Hiking Club.",
    },
  ] as { label: string; text: string; href?: string }[],
};

export type Site = typeof site;
