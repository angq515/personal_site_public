import type { Metadata } from "next";
import { aboutContent } from "@/content/about";

export const metadata: Metadata = {
  title: "About | Lumen Atelier",
  description:
    "Learn how Lumen Atelier shapes calm, lightweight web interfaces.",
};

export default function AboutPage() {
  return (
    <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-16 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl shadow-primary/10 backdrop-blur md:p-12">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-16 right-0 h-64 w-64 rounded-full bg-secondary/40 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-primary/35 blur-3xl" />
        </div>
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {aboutContent.heading}
        </h1>
        <div className="mt-8 grid gap-6 text-lg leading-relaxed text-white/70 md:grid-cols-2">
          {aboutContent.bio.map((paragraph) => (
            <div
              key={paragraph}
              className="rounded-2xl border border-white/10 bg-black/30 p-6 shadow-lg shadow-secondary/20"
            >
              {paragraph}
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur">
        <h2 className="text-xl font-semibold uppercase tracking-[0.25em] text-white/70">
          Core Skills
        </h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {aboutContent.skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/80 transition-all hover:-translate-y-0.5 hover:border-primary hover:bg-primary/20 hover:text-white"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}




