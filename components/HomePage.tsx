import { Hero } from "@/components/sections/Hero";
import { Profile } from "@/components/sections/Profile";
import { Capabilities } from "@/components/sections/Capabilities";
import { Experience } from "@/components/sections/Experience";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Services } from "@/components/sections/Services";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import type { Locale } from "@/lib/locale";

export function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <Profile locale={locale} />
      <CaseStudies locale={locale} />
      <Experience locale={locale} />
      <Capabilities locale={locale} />
      <Services locale={locale} />
      <Education locale={locale} />
      <Contact locale={locale} />
    </>
  );
}
