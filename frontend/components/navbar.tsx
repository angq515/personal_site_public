"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { navigationContent } from "@/content/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-1 shadow-lg shadow-primary/25 ring-1 ring-white/10">
            <Image
              src="/icon_website3.png"
              alt="Lumen Atelier logo"
              width={32}
              height={32}
              className="rounded-xl"
              priority
            />
          </span>
          <span className="bg-gradient-to-r from-primary via-[#8b5cf6] to-secondary bg-clip-text text-base font-semibold tracking-tight text-transparent transition-transform hover:-translate-y-0.5 sm:text-lg">
            {navigationContent.brand}
          </span>
        </Link>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-0 md:hidden"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>

        <nav className="hidden items-center gap-4 text-sm font-medium md:flex">
          {navigationContent.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative rounded-full px-3 py-1.5 text-white/60 transition-colors hover:text-white",
                pathname === link.href
                  ? "text-white after:absolute after:-bottom-1 after:left-1/2 after:h-1 after:w-full after:-translate-x-1/2 after:rounded-full after:bg-gradient-to-r after:from-primary after:via-[#8b5cf6] after:to-secondary after:content-['']"
                  : ""
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      {isMenuOpen && (
        <nav className="mx-auto mt-2 flex w-full max-w-6xl flex-col gap-1 border-t border-white/10 bg-black/60 px-4 py-4 text-sm font-medium shadow-lg shadow-primary/10 backdrop-blur-xl md:hidden">
          {navigationContent.links.map((link) => (
            <Link
              key={`mobile-${link.href}`}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white",
                pathname === link.href
                  ? "bg-white/10 text-white"
                  : ""
              )}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

