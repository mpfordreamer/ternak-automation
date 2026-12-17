export type Locale = 'en' | 'id';

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    ecosystem: string;
    projects: string;
    services: string;
    founder: string;
    faq: string;
    cta: string;
    menuLabel: string;
    closeMenu: string;
    home: string;
    contact: string;
    langLabel: string;
  };
  rails: {
    scrollLabel: string;
    statusLabel: string;
    statusCode: string;
  };
  hero: {
    kicker: string;
    titlePrefix: string;
    titleEmphasis: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    pillars: {
      index: string;
      title: string;
      desc: string;
    }[];
  };
  ticker: {
    label: string;
    pause: string;
    resume: string;
  };
  ecosystem: {
    tag: string;
    titlePrefix: string;
    titleEmphasis: string;
    subtitle: string;
    items: {
      number: string;
      partner: string;
      year: string;
      titlePrefix: string;
      titleEmphasis: string;
      summary: string;
      chips: string[];
      diagramTitle: string;
      diagramStatus: string;
      nodes: { label: string; meta: string }[];
      diagramNote: string;
      linkLabel?: string;
      linkUrl?: string;
    }[];
  };
  portfolio: {
    tag: string;
    titlePrefix: string;
    titleEmphasis: string;
    subtitle: string;
    filters: {
      all: string;
      ai: string;
      web: string;
    };
    emptyState: string;
    resetFilter: string;
    visitSite: string;
  };
  services: {
    tag: string;
    titlePrefix: string;
    titleEmphasis: string;
    subtitle: string;
    cta: string;
  };
  founder: {
    tag: string;
    titlePrefix: string;
    titleEmphasis: string;
    role: string;
    name: string;
    fullName: string;
    photoPlaceholder: string;
    bio: string;
    highlights: {
      label: string;
      value: string;
    }[];
    contactNote: string;
    primaryLinkLabel: string;
  };
  tech: {
    tag: string;
    titlePrefix: string;
    titleEmphasis: string;
    subtitle: string;
  };
  faq: {
    tag: string;
    titlePrefix: string;
    titleEmphasis: string;
    expandAll: string;
    collapseAll: string;
  };
  contact: {
    tag: string;
    titleLine1: string;
    titleEmphasis: string;
    subtitle: string;
    emailCta: string;
    portfolioCta: string;
    placeholderNotice: string;
    footerBrand: string;
    footerLinks: {
      ecosystem: string;
      projects: string;
      founder: string;
      faq: string;
    };
  };
}
