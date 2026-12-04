import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

export function CaseStudies({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const { labels } = content.caseStudies;

  return (
    <section id="achievements" className="section-block bg-paper">
      <div className="section-shell">
        <SectionHeader
          eyebrow={content.caseStudies.eyebrow}
          title={content.caseStudies.title}
          description={content.caseStudies.description}
        />
        <p
          role="note"
          className="mb-10 max-w-3xl border-l-2 border-gold bg-canvas px-4 py-3 text-sm leading-relaxed text-ink-muted"
        >
          {content.caseStudies.disclaimer}
        </p>
        <div className="grid items-start gap-6 lg:grid-cols-2">
          {content.caseStudies.items.map((item) => (
            <Card key={item.slug} as="article" className="flex flex-col">
              <p className="font-serif text-sm text-gold">{item.number}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                {item.industry}
              </p>
              <h3 className="mt-2 font-serif text-2xl text-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {item.summary}
              </p>
              <div className="mt-5 border-l-2 border-gold bg-canvas px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                  {labels.impact}
                </p>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-navy">
                  {item.impact}
                </p>
              </div>
              <details className="mt-5 border-t border-line pt-4">
                <summary className="cursor-pointer text-sm font-medium text-navy focus-ring">
                  {labels.expand}
                </summary>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-muted">
                  <p>
                    <span className="font-medium text-navy">{labels.challenge}. </span>
                    {item.challenge}
                  </p>
                  <p>
                    <span className="font-medium text-navy">
                      {labels.contribution}.{" "}
                    </span>
                    {item.contribution}
                  </p>
                  <p>
                    <span className="font-medium text-navy">{labels.approach}. </span>
                    {item.approach}
                  </p>
                  <div>
                    <p className="font-medium text-navy">{labels.capabilities}</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {item.capabilities.map((capability) => (
                        <li
                          key={capability}
                          className="rounded-sm border border-line px-2 py-1 text-xs"
                        >
                          {capability}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
