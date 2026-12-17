export interface ServiceScope {
  id: string;
  featured?: boolean;
  en: {
    tier: string;
    title: string;
    description: string;
    deliverables: string[];
  };
  idCopy: {
    tier: string;
    title: string;
    description: string;
    deliverables: string[];
  };
}

export const services: ServiceScope[] = [
  {
    id: 'ecosystem',
    en: {
      tier: '01 · Venture Engineering',
      title: 'Ecosystem Co-Build',
      description:
        'Long-term technical architecture and product delivery for domain-focused SaaS platforms alongside your core team.',
      deliverables: [
        'Multi-module Laravel, Filament v3, or TypeScript architecture',
        'Domain database modeling and role governance',
        'Embedded AI agents tailored to industry workflows',
        'Git workflow governance and staged deployment',
      ],
    },
    idCopy: {
      tier: '01 · Rekayasa Ventura',
      title: 'Kolaborasi Ventura Ekosistem',
      description:
        'Arsitektur teknis jangka panjang dan pengembangan produk untuk platform SaaS vertikal bersama tim inti Anda.',
      deliverables: [
        'Arsitektur multi-modul Laravel, Filament v3, atau TypeScript',
        'Pemodelan basis data domain dan tata kelola hak akses',
        'Integrasi agen AI yang disesuaikan dengan alur kerja industri',
        'Tata kelola repositori Git dan deployment bertahap',
      ],
    },
  },
  {
    id: 'ai-rag',
    featured: true,
    en: {
      tier: '02 · Applied Intelligence',
      title: 'Custom AI & RAG Agents',
      description:
        'Production-ready assistants and predictive models grounded directly in your filings, catalogs, or clinical records.',
      deliverables: [
        'RAG web chat & 24/7 WhatsApp concierge agents',
        'Document, financial statement & disclosure parsers',
        'ML classification & Optuna hyperparameter tuning',
        'Interactive Streamlit BI & decision dashboards',
      ],
    },
    idCopy: {
      tier: '02 · Kecerdasan Terapan',
      title: 'Agen AI & RAG Kustom',
      description:
        'Asisten produksi dan model prediktif yang bertumpu langsung pada dokumen, katalog, laporan keuangan, atau catatan klinis Anda.',
      deliverables: [
        'Web chat RAG & agen concierge WhatsApp 24/7',
        'Parser dokumen, laporan keuangan & keterbukaan informasi',
        'Klasifikasi ML & penyetelan hyperparameter Optuna',
        'Dasbor BI interaktif berbasis Streamlit',
      ],
    },
  },
  {
    id: 'automation-web',
    en: {
      tier: '03 · Operations & Web',
      title: 'Workflow Automation & Web',
      description:
        'Self-hosted automation pipelines and high-clarity web platforms engineered so your team owns the infrastructure.',
      deliverables: [
        'Self-hosted n8n workflows & webhook orchestration',
        'Payment-to-sheet syncing and Telegram/Discord roles',
        'WhatsApp lead qualification backed by database',
        'SEO-ready company profiles & Google Maps integration',
      ],
    },
    idCopy: {
      tier: '03 · Operasional & Web',
      title: 'Otomasi Workflow & Web',
      description:
        'Pipeline otomasi self-hosted dan platform web yang dirancang agar tim Anda memiliki kontrol penuh atas infrastruktur.',
      deliverables: [
        'Workflow n8n self-hosted & orkestrasi webhook',
        'Sinkronisasi pembayaran ke spreadsheet & role Telegram/Discord',
        'Kualifikasi prospek WhatsApp terhubung database',
        'Website profil siap SEO & integrasi Google Maps',
      ],
    },
  },
];
