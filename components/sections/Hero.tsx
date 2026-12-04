import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { pathForLocale, type Locale } from "@/lib/locale";
import { site } from "@/lib/site";
import { getContent } from "@/lib/content";

export function Hero({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const home = pathForLocale(locale);

  return (
    <section id="home" className="bg-navy text-white">
      <div className="section-shell grid min-w-0 items-center gap-10 py-12 lg:grid-cols-12 lg:py-20">
        <div className="min-w-0 max-w-full lg:col-span-7">
          <p className="eyebrow text-gold">{content.hero.kicker}</p>
          <h1 className="mt-2 break-words font-serif text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl">
            {content.hero.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            {content.hero.subtitle}
          </p>
          <p className="mt-4 max-w-2xl text-sm font-medium text-gold-soft">
            {content.hero.credential}
          </p>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            {content.hero.intro}
          </p>
          <div className="mt-8 flex min-w-0 max-w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button
              href={`${home}#achievements`}
              variant="inverse"
              className="w-full sm:w-auto"
            >
              {content.hero.ctas.projects}
            </Button>
            <Button
              href={site.cv[locale]}
              variant="secondary"
              className="w-full border-white/30 text-white hover:border-white hover:bg-white/10 sm:w-auto"
            >
              {content.hero.ctas.cv}
            </Button>
          </div>
        </div>
        <div className="mx-auto w-full max-w-xs min-w-0 lg:col-span-5 lg:max-w-sm">
          <div className="rounded-sm border border-gold/40 bg-navy-mid p-2 sm:p-3">
            <Image
              src="/profile.jpg"
              alt={locale === "fr" ? "Portrait professionnel" : "Professional portrait"}
              width={800}
              height={800}
              sizes="(max-width: 1023px) 320px, 384px"
              priority
              className="h-auto w-full rounded-sm object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
