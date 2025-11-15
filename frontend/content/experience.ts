export type ExperienceRole = {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
};

export const experienceContent = {
  heading: "Experience",
  intro:
    "Moments when the studio shaped lightweight tools for thoughtful teams.",
  roles: [
    {
      company: "Paper Finch",
      role: "Product Partner",
      period: "2024 — Present",
      summary:
        "Co-created a calm planning surface with gentle motion cues.",
      highlights: [
        "Sketched low-fi flows before translating them into code",
        "Built a static-first Next.js stack backed by edge-friendly APIs",
        "Documented patterns so new collaborators could extend the work",
      ],
    },
    {
      company: "Northwind Lab",
      role: "Interface Lead",
      period: "2022 — 2024",
      summary:
        "Refined dashboards for research teams needing quick clarity.",
      highlights: [
        "Distilled navigation into focused, minimal panels",
        "Staged data fetching to keep interactions snappy",
        "Facilitated design reviews grounded in usability audits",
      ],
    },
    {
      company: "Brightline Collective",
      role: "Prototype Artist",
      period: "2019 — 2022",
      summary:
        "Delivered experimental microsites for seasonal campaigns.",
      highlights: [
        "Mixed typography explorations with tasteful animation",
        "Automated content updates through headless CMS hooks",
        "Shared tidy documentation so teams could extend the work",
      ],
    },
  ] satisfies ExperienceRole[],
} as const;

