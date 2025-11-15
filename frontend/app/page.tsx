import type { Metadata } from "next";
import Link from "next/link";

import { homeContent } from "@/content/home";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const stats = [
  { value: "04", label: "Active prototypes" },
  { value: "12", label: "Notebook entries" },
  { value: "Many", label: "Ideas brewing" },
];

export const metadata: Metadata = {
  title: "Home | Lumen Atelier",
  description:
    "Lumen Atelier shares gentle digital experiments built with simple tools.",
};

export default function Home() {
  return (
    <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 py-16 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-10 shadow-2xl shadow-primary/10 backdrop-blur">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-24 top-0 h-64 w-64 rounded-full bg-primary/40 blur-3xl sm:h-72 sm:w-72" />
          <div className="absolute right-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-secondary/40 blur-3xl sm:h-80 sm:w-80" />
        </div>

        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-8 lg:max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              {homeContent.hero.badge}
            </span>
            <div className="space-y-6">
              <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
                {homeContent.hero.heading}
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
                {homeContent.hero.description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button asChild size="lg">
                <Link href={homeContent.hero.primaryCta.href}>
                  {homeContent.hero.primaryCta.label}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href={homeContent.hero.secondaryCta.href}>
                  {homeContent.hero.secondaryCta.label}
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid w-full max-w-md grid-cols-1 gap-4 sm:grid-cols-3 lg:max-w-none lg:grid-cols-1">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-black/30 p-6 text-center shadow-lg shadow-primary/20"
              >
                <p className="text-3xl font-bold text-white sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-white/60">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {homeContent.featureCards.map((card) => (
          <Card
            key={card.title}
            className="group relative flex flex-col justify-between overflow-hidden border border-white/10 bg-white/[0.03] backdrop-blur"
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-secondary/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <CardHeader className="relative space-y-3">
              <CardTitle className="text-2xl text-white">
                {card.title}
              </CardTitle>
              <CardDescription className="text-base text-white/70">
                {card.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="relative flex-1" />
            <CardFooter className="relative">
              <Button asChild variant="ghost">
                <Link href={card.href}>{card.cta}</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </section>
    </div>
  );
}
