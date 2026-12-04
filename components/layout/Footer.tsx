"use client";

import { usePathname } from "next/navigation";
import { getContent } from "@/lib/content";
import { localeFromPathname } from "@/lib/locale";
import { site } from "@/lib/site";

export function Footer() {
  const pathname = usePathname() || "/";
  const locale = localeFromPathname(pathname);
  const content = getContent(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy/10 bg-navy text-white">
      <div className="section-shell flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-serif text-xl">{content.hero.name}</p>
          <p className="mt-1 text-sm text-white/70">{content.footer.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <a
            href={site.linkedIn}
            className="text-white/80 hover:text-gold focus-ring"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href={site.mailto} className="text-white/80 hover:text-gold focus-ring">
            {site.email}
          </a>
        </div>
      </div>
      <div className="section-shell border-t border-white/10 py-4 text-xs text-white/50">
        © {year} {content.hero.name}. {content.footer.rights}
      </div>
    </footer>
  );
}
