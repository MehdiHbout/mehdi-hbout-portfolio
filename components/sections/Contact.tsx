import { Mail, MapPin, Linkedin } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { getContent } from "@/lib/content";
import { site } from "@/lib/site";
import type { Locale } from "@/lib/locale";

export function Contact({ locale }: { locale: Locale }) {
  const content = getContent(locale);

  return (
    <section id="contact" className="section-block bg-canvas">
      <div className="section-shell">
        <div className="rounded-sm border border-navy/10 bg-paper p-6 shadow-quiet sm:p-10">
          <SectionHeader
            eyebrow={content.contact.eyebrow}
            title={content.contact.title}
            description={content.contact.description}
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={site.mailto} className="w-full sm:w-auto">
              {content.hero.ctas.contact}
            </Button>
            <Button href={site.cv.en} variant="secondary" className="w-full sm:w-auto">
              {content.contact.cvEn}
            </Button>
            <Button href={site.cv.fr} variant="secondary" className="w-full sm:w-auto">
              {content.contact.cvFr}
            </Button>
          </div>
          <ul className="mt-8 space-y-3 text-sm text-ink-muted">
            <li className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>
                {content.contact.locationLabel}: {site.location[locale]}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
              <a href={site.mailto} className="hover:text-navy focus-ring">
                {site.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Linkedin className="h-4 w-4 text-gold" aria-hidden="true" />
              <a
                href={site.linkedIn}
                className="hover:text-navy focus-ring"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/mehdi-hbout
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
