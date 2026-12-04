export interface NavItem {
  label: string;
  href: string;
}

export interface Pillar {
  title: string;
  description: string;
}

export interface Role {
  title: string;
  period: string;
  responsibilities: string[];
}

export interface ExperienceEntry {
  company: string;
  period: string;
  roles: Role[];
}

export interface CaseStudy {
  slug: string;
  number: string;
  title: string;
  industry: string;
  summary: string;
  challenge: string;
  contribution: string;
  approach: string;
  impact: string;
  capabilities: string[];
}

export interface CapabilityGroup {
  title: string;
  items: string[];
  exploring?: string[];
}

export interface Service {
  title: string;
  description: string;
  capabilities: string[];
}

export interface Internship {
  organization: string;
  role: string;
  period: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  note: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    siteName: string;
    keywords: string[];
  };
  skipToContent: string;
  nav: NavItem[];
  language: { en: string; fr: string };
  hero: {
    name: string;
    kicker: string;
    subtitle: string;
    tagline: string;
    credential: string;
    intro: string;
    ctas: {
      experience: string;
      projects: string;
      cv: string;
      contact: string;
    };
  };
  profile: {
    eyebrow: string;
    title: string;
    body: string[];
    pillars: Pillar[];
  };
  capabilities: {
    eyebrow: string;
    title: string;
    description: string;
    establishedLabel: string;
    exploringLabel: string;
    groups: CapabilityGroup[];
  };
  experience: {
    eyebrow: string;
    title: string;
    description: string;
    entries: ExperienceEntry[];
  };
  caseStudies: {
    eyebrow: string;
    title: string;
    description: string;
    disclaimer: string;
    labels: {
      challenge: string;
      contribution: string;
      approach: string;
      impact: string;
      capabilities: string;
      expand: string;
    };
    items: CaseStudy[];
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    items: Service[];
  };
  education: {
    eyebrow: string;
    title: string;
    school: string;
    schoolAlt: string;
    degree: string;
    period: string;
    internshipsTitle: string;
    internships: Internship[];
    certificatesTitle: string;
    certificates: Certificate[];
    languagesTitle: string;
    languages: Language[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    locationLabel: string;
    emailLabel: string;
    linkedInLabel: string;
    cvEn: string;
    cvFr: string;
  };
  footer: {
    tagline: string;
    rights: string;
  };
}
