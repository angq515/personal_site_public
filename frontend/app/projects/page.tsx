import type { Metadata } from "next";
import { projectsContent } from "@/content/projects";
import { ProjectCard } from "@/components/project-card";

export const metadata: Metadata = {
  title: "Projects | Lumen Atelier",
  description:
    "Selected prototypes and studies from the Lumen Atelier desk.",
};

export default function ProjectsPage() {
  return (
    <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-16 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl shadow-primary/10 backdrop-blur md:p-12">
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {projectsContent.heading}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/70">
          {projectsContent.intro}
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        {projectsContent.cards.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </div>
  );
}




