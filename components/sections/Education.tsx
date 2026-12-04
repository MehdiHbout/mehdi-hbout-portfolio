import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

export function Education({ locale }: { locale: Locale }) {
  const content = getContent(locale);

  return (
    <section id="education" className="section-block bg-paper">
      <div className="section-shell">
        <SectionHeader
          eyebrow={content.education.eyebrow}
          title={content.education.title}
        />
        <Card hover={false} className="border-navy/10 bg-navy text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
            {content.education.period}
          </p>
          <h3 className="mt-3 font-serif text-3xl">{content.education.school}</h3>
          <p className="mt-2 text-white/75">{content.education.schoolAlt}</p>
          <p className="mt-4 text-base text-white/90">{content.education.degree}</p>
        </Card>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div>
            <h3 className="font-serif text-xl text-navy">
              {content.education.internshipsTitle}
            </h3>
            <ul className="mt-4 space-y-4">
              {content.education.internships.map((item) => (
                <li key={item.organization} className="text-sm">
                  <p className="font-medium text-navy">{item.organization}</p>
                  <p className="text-ink-muted">{item.role}</p>
                  <p className="text-xs text-ink-muted">{item.period}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-xl text-navy">
              {content.education.certificatesTitle}
            </h3>
            <ul className="mt-4 space-y-4">
              {content.education.certificates.map((item) => (
                <li key={item.title} className="text-sm">
                  <p className="font-medium text-navy">{item.title}</p>
                  <p className="text-ink-muted">
                    {item.issuer} · {item.date}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">{item.note}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-xl text-navy">
              {content.education.languagesTitle}
            </h3>
            <ul className="mt-4 space-y-3">
              {content.education.languages.map((item) => (
                <li key={item.name} className="text-sm">
                  <p className="font-medium text-navy">{item.name}</p>
                  <p className="text-ink-muted">{item.level}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
