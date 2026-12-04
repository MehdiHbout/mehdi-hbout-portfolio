import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

export function Profile({ locale }: { locale: Locale }) {
  const content = getContent(locale);

  return (
    <section id="profile" className="section-block bg-canvas">
      <div className="section-shell">
        <SectionHeader
          eyebrow={content.profile.eyebrow}
          title={content.profile.title}
        />
        <div className="max-w-3xl space-y-4 text-base leading-relaxed text-ink-muted">
          {content.profile.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {content.profile.pillars.map((pillar, index) => (
            <Card key={pillar.title} as="article">
              <p className="font-serif text-sm text-gold">0{index + 1}</p>
              <h3 className="mt-2 font-serif text-xl text-navy">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {pillar.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
