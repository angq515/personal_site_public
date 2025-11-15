import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export type Project = {
  title: string;
  summary: string;
  tech: string[];
  href: string;
  ctaLabel?: string;
};

export function ProjectCard({
  title,
  summary,
  tech,
  href,
  ctaLabel,
}: Project) {
  return (
    <Card className="group relative flex h-full flex-col justify-between overflow-hidden border border-white/10 bg-white/[0.04] shadow-xl shadow-primary/15 backdrop-blur">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-secondary/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <CardHeader className="relative space-y-3">
        <CardTitle className="text-2xl text-white">{title}</CardTitle>
        <CardDescription className="text-base text-white/70">
          {summary}
        </CardDescription>
      </CardHeader>
      <CardContent className="relative flex flex-wrap gap-2">
        {tech.map((item) => (
          <span
            key={item}
            className="inline-flex items-center rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/70"
          >
            {item}
          </span>
        ))}
      </CardContent>
      <CardFooter className="relative">
        <Button asChild variant="ghost">
          <Link href={href}>{ctaLabel ?? "View Project"}</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}




