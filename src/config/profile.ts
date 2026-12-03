/**
 * Everything shown on the About page.
 * Each list renders only when it has entries, so you can leave any of them empty.
 */

export type Entry = {
  title: string;
  org?: string;
  period?: string;
  detail?: string;
  href?: string;
};

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  note?: string;
  links: { label: string; href: string }[];
};

export const profile = {
  bio: [
    "I'm Manuja, a Computer Science & Engineering undergraduate at the University of Moratuwa, specializing in Data Science & Engineering, and currently a Software Engineer Intern at Softlogic BPO Services.",
    "I like working on the whole path from raw data to a product people can use: designing schemas and APIs, wiring up pipelines and event streams, training models, and shipping them behind a clean interface. Recent work includes a system that forecasts YouTube views before a video is uploaded, a predictive-maintenance platform built on event-driven microservices, and research on agricultural price volatility in Sri Lanka.",
    "Away from the keyboard I hike with the Mora Hiking Club and enter the odd coding or robotics competition. I use this site to keep track of what I build and to write about what I'm learning.",
  ],

  /** Internships, jobs, teaching or research roles. Newest first. */
  experience: [
    {
      title: "Software Engineer Intern",
      org: "Softlogic BPO Services (Pvt) Ltd",
      period: "Dec 2026 – present",
    },
  ] as Entry[],

  education: [
    {
      title: "BSc (Hons) in Computer Science & Engineering",
      org: "University of Moratuwa",
      period: "2024 – present",
      detail: "Specializing in Data Science & Engineering.",
    },
    {
      title: "G.C.E. Advanced Level",
      org: "Bandaranayake College, Gampaha",
      period: "2022 (2023)",
      detail: "3 A passes · Z-score 2.2668 · District rank 41 · Island rank 504.",
    },
  ] as Entry[],

  recognition: [
    {
      title: "Best Paper Award, Data Science & AI",
      org: "IEEE MERCon 2026",
      period: "2026",
      href: "/projects/agricultural-price-forecasting",
    },
    {
      title: "Finalist, Sri Lankan Robotic Challenge",
      org: "Electronic Club, University of Moratuwa",
      period: "2025",
    },
    {
      title: "Finalist, UOJ Coders Competition",
      period: "2025",
    },
  ] as Entry[],

  publications: [
    {
      title:
        "When Prices Double in a Week: Forecasting of Agricultural Volatility in Import-Isolated Markets",
      authors:
        "R. Weerasekara, H. Nethmina, M. Ranathunga, V. Wettasinghe, D. Navodya, S. Arumugam, N. Munasinghe, N. de Silva, S. Wickramanayake",
      venue: "Moratuwa Engineering Research Conference (IEEE MERCon)",
      year: "2026",
      note: "Best Paper Award",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2606.29248" },
        { label: "Code", href: "https://github.com/RanugaVW/SL-Vegetable-Price-Forecaster" },
      ],
    },
  ] as Publication[],

  skills: [
    { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "C++", "SQL"] },
    { group: "Backend & web", items: ["FastAPI", "Node.js", "Express", "React", "REST APIs"] },
    {
      group: "Data & ML",
      items: ["Pandas", "NumPy", "SciPy", "scikit-learn", "PyTorch", "XGBoost", "LightGBM", "CatBoost"],
    },
    { group: "Data stores", items: ["PostgreSQL", "MySQL", "MongoDB", "Apache Kafka"] },
    { group: "Tooling", items: ["Docker", "Git", "GitHub Actions"] },
  ],

  activities: [
    { title: "Member, Mora Hiking Club", org: "University of Moratuwa", period: "2024 – present" },
  ] as Entry[],

  certifications: [
    { title: "AWS Academy Graduate: Cloud Foundations", org: "AWS Academy" },
    {
      title: "Intro to Machine Learning, Pandas, Data Cleaning, Feature Engineering",
      org: "Kaggle Learn",
    },
  ] as Entry[],
};
