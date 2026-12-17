import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    title: 'Ternak Automation | AI & Automation Engineering Studio',
    description:
      'Startup profile and engineering portfolio of Ternak Automation, founded by Dewa Mahesta. Clinical AI suites, market intelligence platforms, n8n workflows, and production web systems.',
  },
  nav: {
    ecosystem: 'Ecosystem',
    projects: 'Projects',
    services: 'Services',
    founder: 'Founder',
    faq: 'FAQ',
    cta: 'Discuss Project',
    menuLabel: 'Menu',
    closeMenu: 'Close navigation menu',
    home: 'Home',
    contact: 'Contact',
    langLabel: 'Switch language',
  },
  rails: {
    scrollLabel: 'Scroll',
    statusLabel: 'Studio',
    statusCode: 'TRK',
  },
  hero: {
    kicker: 'Ternak Automation · Founded by Dewa Mahesta',
    titlePrefix: 'Automation systems built to',
    titleEmphasis: 'run in production',
    subtitle:
      'We engineer clinical AI suites, financial market intelligence platforms, and automated business workflows built for clinics, institutions, and growing teams.',
    primaryCta: 'Discuss a Project',
    secondaryCta: 'Inspect Shipped Work',
    pillars: [
      {
        index: '01',
        title: 'Ecosystem Ventures',
        desc: 'SIMANIS (USADA Tech) & Alter AI Market',
      },
      {
        index: '02',
        title: 'Applied AI & RAG',
        desc: 'Medical Scribe, IDX Parsing & WhatsApp Agents',
      },
      {
        index: '03',
        title: 'Web & n8n Systems',
        desc: 'Laravel, Filament v3, Self-Hosted Workflows',
      },
    ],
  },
  ticker: {
    label: 'Verified Capabilities & Production Stack',
    pause: 'Pause',
    resume: 'Play',
  },
  ecosystem: {
    tag: 'Ecosystem Play',
    titlePrefix: 'Flagship ventures built for',
    titleEmphasis: 'vertical operations',
    subtitle:
      'Two active 2026 ecosystem builds combining domain-specific workflows with dedicated AI agents.',
    items: [
      {
        number: '01',
        partner: 'USADA Tech · 2026',
        year: '2026',
        titlePrefix: 'SIMANIS & Usada AI for',
        titleEmphasis: 'clinics and hospitals',
        summary:
          'A medical management system named SIMANIS integrated with the Usada AI agent. Includes AI Medical Scribe documentation, automated claim verification, and intelligent patient workflow modules.',
        chips: ['SIMANIS', 'Usada AI', 'Medical Scribe', 'Claim Verification'],
        diagramTitle: 'USADA Tech Architecture',
        diagramStatus: '2026 Ecosystem',
        nodes: [
          { label: 'SIMANIS Core System', meta: 'Clinic & Hospital Ops' },
          { label: 'Usada AI Medical Scribe', meta: 'Clinical Documentation' },
          { label: 'Automated Claim Verification', meta: 'Patient Workflow Routing' },
        ],
        diagramNote: 'Architecture summary from project inventory',
      },
      {
        number: '02',
        partner: 'Ternak Investasi x Mindrisk · 2026',
        year: '2026',
        titlePrefix: 'Alter AI Market for',
        titleEmphasis: 'multi-asset intelligence',
        summary:
          'An AI-powered trading and investment platform combining real-time crypto, forex, and equity market data with automated financial statement analysis and structured IDX filing memos.',
        chips: ['Crypto & Forex', 'IDX Filings', 'Financial Analysis', 'Live Platform'],
        diagramTitle: 'Alter AI Market Pipeline',
        diagramStatus: 'Live Deployment',
        nodes: [
          { label: 'Market Feeds (Crypto, Forex, Stocks)', meta: 'Real-Time Ingestion' },
          { label: 'IDX Filing & Disclosure Parser', meta: 'Quarterly Statements' },
          { label: 'Structured Equity Memos', meta: 'Sentiment + Fundamentals' },
        ],
        diagramNote: 'Live deployment: alteraimarket.com',
        linkLabel: 'Visit alteraimarket.com',
        linkUrl: 'https://alteraimarket.com/',
      },
    ],
  },
  portfolio: {
    tag: 'Shipped Portfolio',
    titlePrefix: 'Systems engineered across',
    titleEmphasis: 'AI, data, and web',
    subtitle:
      'Every project below reflects actual systems delivered across healthcare, capital markets, hospitality, elections, conservation, and SMEs.',
    filters: {
      all: 'All Projects',
      ai: 'AI & Machine Learning',
      web: 'Automation & Web',
    },
    emptyState: 'No projects match this filter yet.',
    resetFilter: 'Show All Projects',
    visitSite: 'Open Live Site',
  },
  services: {
    tag: 'Collaboration Models',
    titlePrefix: 'How teams work with',
    titleEmphasis: 'Ternak Automation',
    subtitle:
      'Engagements are scoped around working deliverables, clear ownership, and maintainability.',
    cta: 'Request Scope Call',
  },
  founder: {
    tag: 'Founder & Lead Engineer',
    titlePrefix: 'Led directly by',
    titleEmphasis: 'Dewa Mahesta',
    role: 'Founder & Principal Engineer',
    name: 'Dewa Mahesta',
    fullName: 'I Dewa Gede Mahesta Parawangsa',
    photoPlaceholder: 'Founder Portrait Placeholder (demahesta.my.id)',
    bio: 'Information Systems graduate from Universitas Pendidikan Ganesha (UNDIKSHA) with background as an Automation Engineer, Tech Lead, and applied AI researcher across deep learning segmentation, LSTM signal classification, and multilingual NLP. Direct bio copy from demahesta.my.id can be updated once provided.',
    highlights: [
      {
        label: 'Academic & Research',
        value: 'UNDIKSHA Information Systems; published work on U-Net/DeepLabV3+, LSTM EEG, and XLM-RoBERTa.',
      },
      {
        label: 'Engineering Leadership',
        value: 'Tech Lead on CNE Timor-Leste voting platform (Laravel, Filament v3, MySQL, GitLab governance).',
      },
      {
        label: 'AI & Automation Delivery',
        value: 'Production RAG chatbots, 24/7 WhatsApp concierge flows, Optuna ML tuning, and self-hosted n8n.',
      },
      {
        label: 'Ecosystem Building',
        value: 'Co-building SIMANIS / Usada AI (Healthcare) and Alter AI Market (Financial Intelligence).',
      },
    ],
    contactNote: 'Direct social links and personal bio from demahesta.my.id are reserved for owner confirmation.',
    primaryLinkLabel: 'Contact via Studio Inquiry',
  },
  tech: {
    tag: 'Core Infrastructure',
    titlePrefix: 'Technologies verified across',
    titleEmphasis: 'deployed projects',
    subtitle:
      'Tools selected from actual deliveries in our portfolio rather than generic buzzword stacks.',
  },
  faq: {
    tag: 'Frequently Asked',
    titlePrefix: 'Practical questions before',
    titleEmphasis: 'starting a build',
    expandAll: 'Expand All',
    collapseAll: 'Collapse All',
  },
  contact: {
    tag: 'Start a Conversation',
    titleLine1: 'Need an AI workflow or',
    titleEmphasis: 'production web system?',
    subtitle:
      'Share your operational bottleneck or venture concept. We scope architecture, timelines, and deployment ownership clearly from day one.',
    emailCta: 'Email Consultation [REAL DATA]',
    portfolioCta: 'Review Portfolio',
    placeholderNotice:
      'Note: Direct email, WhatsApp link, and official logo mark are held as placeholders pending founder confirmation.',
    footerBrand: 'Ternak Automation · 2026',
    footerLinks: {
      ecosystem: 'Ecosystem',
      projects: 'Projects',
      founder: 'Founder',
      faq: 'FAQ',
    },
  },
};
