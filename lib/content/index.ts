import type { Locale } from "@/lib/locale";
import type { SiteContent } from "@/types/content";
import { en } from "./en";
import { fr } from "./fr";

const contentByLocale: Record<Locale, SiteContent> = { en, fr };

export function getContent(locale: Locale): SiteContent {
  return contentByLocale[locale];
}
