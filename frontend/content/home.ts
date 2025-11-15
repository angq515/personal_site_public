export const homeContent = {
  hero: {
    badge: "Independent Web Studio",
    heading: "Lumen Atelier shares gentle digital experiments.",
    description:
      "Tiny interactive pages with soft motion and clear words. Each build stays simple enough to explore in a minute.",
    primaryCta: { label: "Browse projects", href: "/projects" },
    secondaryCta: { label: "Say hello", href: "/contact" },
  },
  featureCards: [
    {
      title: "Projects",
      description: "Snapshots of playful prototypes and thoughtful tools.",
      cta: "See work",
      href: "/projects",
    },
    {
      title: "Notes",
      description: "Short logs on process, texture, and interface tweaks.",
      cta: "Read notes",
      href: "/blog",
    },
  ],
} as const;

