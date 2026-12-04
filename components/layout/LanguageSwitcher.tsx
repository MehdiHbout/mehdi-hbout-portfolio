"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { localeFromPathname } from "@/lib/locale";

export function LanguageSwitcher({
  inverse = false,
}: {
  inverse?: boolean;
}) {
  const pathname = usePathname() || "/";
  const locale = localeFromPathname(pathname);

  const linkClass = (active: boolean) =>
    cn(
      "rounded-sm px-2 py-1 text-xs font-semibold tracking-wider focus-ring",
      inverse
        ? active
          ? "text-gold"
          : "text-white/70 hover:text-white"
        : active
          ? "text-navy"
          : "text-ink-muted hover:text-navy"
    );

  return (
    <div className="flex items-center gap-1" role="navigation" aria-label="Language">
      <Link href="/" hrefLang="en" className={linkClass(locale === "en")}>
        EN
      </Link>
      <span className={inverse ? "text-white/30" : "text-line"} aria-hidden="true">
        /
      </span>
      <Link href="/fr" hrefLang="fr" className={linkClass(locale === "fr")}>
        FR
      </Link>
    </div>
  );
}
