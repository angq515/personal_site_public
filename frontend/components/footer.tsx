import { footerContent } from "@/content/footer";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black/40 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-white/60 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
        <p className="font-semibold text-white/70">
          &copy; {year} {footerContent.owner}. {footerContent.legal}
        </p>
        <p className="max-w-lg text-pretty text-white/60">
          {footerContent.tagline}
        </p>
      </div>
    </footer>
  );
}

