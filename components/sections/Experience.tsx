import { SectionHeader } from "@/components/ui/SectionHeader";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

export function Experience({ locale }: { locale: Locale }) {
  const content = getContent(locale);

  return (
    <section id="experience" className="section-block bg-canvas">
      <div className="section-shell">
        <SectionHeader
          eyebrow={content.experience.eyebrow}
          title={content.experience.title}
          description={content.experience.description}
        />
        <ol className="space-y-12">
          {content.experience.entries.map((entry) => (
            <li key={entry.company} className="min-w-0">
              <div className="border-l-2 border-gold pl-5 sm:pl-7">
                <h3 className="font-serif text-2xl text-navy">{entry.company}</h3>
                <p className="mt-1 text-sm text-ink-muted">{entry.period}</p>
                <div className="mt-6 space-y-8">
                  {entry.roles.map((role) => (
                    <article key={`${role.title}-${role.period}`}>
                      <h4 className="text-lg font-medium text-navy">{role.title}</h4>
                      <p className="mt-1 text-sm text-gold">{role.period}</p>
                      <ul className="mt-4 space-y-2">
                        {role.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="text-sm leading-relaxed text-ink-muted"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
