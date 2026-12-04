import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

export function Services({ locale }: { locale: Locale }) {
  const content = getContent(locale);

  return (
    <section id="services" className="section-block bg-canvas">
      <div className="section-shell">
        <SectionHeader
          eyebrow={content.services.eyebrow}
          title={content.services.title}
          description={content.services.description}
        />
        <div className="grid gap-5 md:grid-cols-2">
          {content.services.items.map((service, index) => (
            <Card key={service.title} as="article">
              <p className="font-serif text-sm text-gold">0{index + 1}</p>
              <h3 className="mt-2 font-serif text-xl text-navy">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {service.description}
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-navy">
                {service.capabilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
