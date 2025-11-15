import type { Project } from "@/components/project-card";

export const projectsContent = {
  heading: "Projects",
  intro: "Compact snapshots from the studio floor.",
  cards: [
    {
      title: "Quiet Planner",
      summary:
        "A distraction-free schedule pad with soft gradients and roomy type.",
      tech: ["Next.js", "TypeScript", "Tailwind"],
      href: "https://example.com/projects/quiet-planner",
      ctaLabel: "View",
    },
    {
      title: "Field Notes",
      summary:
        "A tiny publishing stack for sharing sketches, color tests, and process clips.",
      tech: ["MDX", "Contentlayer", "Vercel"],
      href: "https://example.com/projects/field-notes",
      ctaLabel: "Explore",
    },
    {
      title: "Tide Clock",
      summary:
        "A looping data viz that follows coastal shifts with gentle easing curves.",
      tech: ["React", "D3.js", "Open data"],
      href: "https://example.com/projects/tide-clock",
      ctaLabel: "See flow",
    },
    {
      title: "Story Grid",
      summary:
        "Modular tiles for showcasing case studies with layered imagery and notes.",
      tech: ["Three.js", "WebGL", "Audio"],
      href: "https://example.com/projects/story-grid",
      ctaLabel: "Open grid",
    },
  ] satisfies Project[],
} as const;

