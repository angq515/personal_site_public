import type { Metadata } from "next";

import { experienceContent } from "@/content/experience";
import { CardDescription } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Experience | Lumen Atelier",
  description:
    "A concise timeline of collaborations shaped by Lumen Atelier.",
};
export default function ExperiencePage() {
  return (
    <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-16 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl shadow-primary/10 backdrop-blur md:p-12">
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {experienceContent.heading}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/70">
          {experienceContent.intro}
        </p>
      </section>

      <div className="relative rounded-3xl border border-white/10 bg-black/30 p-8 shadow-2xl shadow-secondary/20 backdrop-blur">
        <div className="pointer-events-none absolute inset-y-0 left-12 top-0 hidden w-px bg-gradient-to-b from-secondary via-white/40 to-primary md:block" />
        <div className="md:ml-8">
          {experienceContent.roles.map((role, index) => (
            <div
              key={`${role.company}-${role.period}`}
              className="relative pb-12 last:pb-0"
            >
              <div className="relative flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/[0.05] px-6 py-6 shadow-lg shadow-primary/15 md:flex-row md:items-start">
                <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-secondary">
                  <span className="inline-flex h-3 w-3 shrink-0 rounded-full bg-gradient-to-br from-primary to-secondary shadow-[0_0_20px] shadow-primary/50" />
                  <span>{role.period}</span>
                </div>
                <div className="space-y-4">
                  <div>
                    <h2 className="text-2xl font-semibold text-white">
                      {role.role}
                    </h2>
                    <CardDescription className="text-sm font-medium uppercase tracking-wide text-white/60">
                      {role.company}
                    </CardDescription>
                  </div>
                  <p className="text-base text-white/70">{role.summary}</p>
                  <ul className="grid gap-3 text-sm text-white/75 md:grid-cols-2">
                    {role.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 rounded-xl border border-white/10 bg-black/30 p-4"
                      >
                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-primary to-secondary" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {index !== experienceContent.roles.length - 1 && (
                <div className="absolute inset-x-6 bottom-3 hidden h-px bg-gradient-to-r from-transparent via-white/20 to-transparent md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}




