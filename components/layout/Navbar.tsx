"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { HtmlLang } from "@/components/layout/HtmlLang";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { Button } from "@/components/ui/Button";
import { getContent } from "@/lib/content";
import { localeFromPathname, pathForLocale } from "@/lib/locale";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

export function Navbar() {
  const pathname = usePathname() || "/";
  const locale = localeFromPathname(pathname);
  const content = getContent(locale);
  const home = pathForLocale(locale);
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 text-white backdrop-blur-md">
      <HtmlLang locale={locale} />
      <a href="#main-content" className="skip-link">
        {content.skipToContent}
      </a>
      <nav className="section-shell flex h-16 items-center justify-between gap-4">
        <a href={`${home}#home`} className="min-w-0 font-serif text-lg tracking-tight focus-ring">
          {content.hero.name}
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {content.nav.map((item) => (
            <li key={item.href}>
              <a
                href={`${home}${item.href}`}
                className="text-sm text-white/80 transition-colors hover:text-gold focus-ring"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher inverse />
          <Button href={site.cv[locale]} variant="inverse" size="sm">
            {content.hero.ctas.cv}
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher inverse />
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-white focus-ring"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div id="mobile-nav" className="border-t border-white/10 bg-navy lg:hidden">
          <ul className="section-shell space-y-1 py-4">
            {content.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={`${home}${item.href}`}
                  className={cn(
                    "block min-h-11 py-3 text-white/90 focus-ring"
                  )}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <Button href={site.cv[locale]} variant="inverse" className="w-full">
                {content.hero.ctas.cv}
              </Button>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
