import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/locale";

export function Capabilities({ locale }: { locale: Locale }) {
  const content = getContent(locale);

  return (
    <section id="capabilities" className="section-block bg-paper">
      <div className="section-shell">
        <SectionHeader
          eyebrow={content.capabilities.eyebrow}
          title={content.capabilities.title}
          description={content.capabilities.description}
        />
        <div className="grid gap-5 md:grid-cols-2">
          {content.capabilities.groups.map((group) => (
            <Card key={group.title} as="article" hover={false}>
              <h3 className="font-serif text-xl text-navy">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-sm border border-line bg-canvas px-2.5 py-1 text-xs text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              {group.exploring && group.exploring.length > 0 ? (
                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                    {content.capabilities.exploringLabel}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {group.exploring.map((item) => (
                      <li
                        key={item}
                        className="rounded-sm border border-gold/30 bg-gold/5 px-2.5 py-1 text-xs text-navy"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
