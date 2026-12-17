export type ProjectCategory = 'ai' | 'web';

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  date: string;
  tags: string[];
  url?: string;
  en: {
    categoryLabel: string;
    title: string;
    description: string;
  };
  idCopy: {
    categoryLabel: string;
    title: string;
    description: string;
  };
}

export const projects: ProjectItem[] = [
  {
    id: 'usada-ai-healthcare',
    category: 'ai',
    date: '2026',
    tags: ['Clinical AI', 'Medical Scribe', 'Claim Verification'],
    en: {
      categoryLabel: 'AI & Machine Learning',
      title: 'USADA AI for Healthcare',
      description:
        'Clinical AI suite featuring AI Medical Scribe documentation, automated claim verification, and patient workflow modules integrated with SIMANIS for clinics and hospitals.',
    },
    idCopy: {
      categoryLabel: 'AI & Machine Learning',
      title: 'USADA AI untuk Kesehatan',
      description:
        'Rangkaian AI klinis berisi dokumentasi AI Medical Scribe, verifikasi klaim otomatis, dan modul alur kerja pasien yang terintegrasi dengan SIMANIS untuk klinik dan rumah sakit.',
    },
  },
  {
    id: 'alter-ai-market',
    category: 'ai',
    date: '01/2026',
    tags: ['IDX Filings', 'Market Sentiment', 'Multi-Asset AI'],
    url: 'https://alteraimarket.com/',
    en: {
      categoryLabel: 'AI & Machine Learning',
      title: 'Alter AI Market',
      description:
        'Financial market intelligence platform that parses Indonesia Stock Exchange quarterly filings, corporate disclosures, and market sentiment into structured equity investment memos.',
    },
    idCopy: {
      categoryLabel: 'AI & Machine Learning',
      title: 'Alter AI Market',
      description:
        'Platform intelijen pasar finansial yang memproses laporan kuartalan Bursa Efek Indonesia, keterbukaan informasi emiten, dan sentimen pasar menjadi memo investasi terstruktur.',
    },
  },
  {
    id: 'hospitality-ai-concierge',
    category: 'ai',
    date: '10/2025',
    tags: ['WhatsApp Bot', 'Hospitality', 'Workflow Routing'],
    en: {
      categoryLabel: 'AI & Machine Learning',
      title: 'Hospitality AI Concierge Agent',
      description:
        '24/7 WhatsApp concierge for Bali resorts and villas handling booking inquiries, dynamic trip itineraries, and guest workflow routing.',
    },
    idCopy: {
      categoryLabel: 'AI & Machine Learning',
      title: 'Hospitality AI Concierge Agent',
      description:
        'Layanan concierge WhatsApp 24/7 untuk resor dan vila di Bali yang menangani pertanyaan pemesanan, rencana perjalanan dinamis, dan perutean kebutuhan tamu.',
    },
  },
  {
    id: 'bali-sukla-rag',
    category: 'ai',
    date: '05/2025',
    tags: ['RAG Agent', 'Web Chat', 'Catalog Search'],
    en: {
      categoryLabel: 'AI & Machine Learning',
      title: 'Bali Sukla Customer Service Agent',
      description:
        'RAG-based web chat agent answering customer inquiries and recommending product catalogs around the clock.',
    },
    idCopy: {
      categoryLabel: 'AI & Machine Learning',
      title: 'Bali Sukla Customer Service Agent',
      description:
        'Agen chat web berbasis RAG yang menjawab pertanyaan pelanggan serta merekomendasikan katalog produk secara terus-menerus.',
    },
  },
  {
    id: 'student-retention-optuna',
    category: 'ai',
    date: '05/2025',
    tags: ['Classification', 'Optuna', 'Retention Analytics'],
    en: {
      categoryLabel: 'AI & Machine Learning',
      title: 'Student Retention Prediction Model',
      description:
        'Attrition classification model for Jaya Jaya Institute using Optuna for automated hyperparameter tuning and actionable retention analysis.',
    },
    idCopy: {
      categoryLabel: 'AI & Machine Learning',
      title: 'Model Prediksi Retensi Mahasiswa',
      description:
        'Model klasifikasi atrisi mahasiswa untuk Jaya Jaya Institute menggunakan Optuna untuk penyetelan hyperparameter otomatis dan analisis retensi.',
    },
  },
  {
    id: 'ecommerce-brazilian-bi',
    category: 'ai',
    date: '04/2025',
    tags: ['Streamlit', 'BI Dashboard', 'Cohort Metrics'],
    en: {
      categoryLabel: 'AI & Machine Learning',
      title: 'E-Commerce Brazilian Analytics',
      description:
        'Interactive Streamlit business intelligence dashboard tracking customer buying patterns, payment metrics, and delivery performance.',
    },
    idCopy: {
      categoryLabel: 'AI & Machine Learning',
      title: 'E-Commerce Brazilian Analytics',
      description:
        'Dasbor business intelligence interaktif berbasis Streamlit untuk melacak pola pembelian pelanggan, metrik pembayaran, dan performa pengiriman.',
    },
  },
  {
    id: 'cne-timor-leste',
    category: 'web',
    date: '06/2026 - 08/2026',
    tags: ['Tech Lead', 'Laravel', 'Filament v3', 'MySQL'],
    en: {
      categoryLabel: 'Automation & Web',
      title: 'CNE Timor-Leste Voting & Election Web Platform',
      description:
        'Led multi-module web development and GitLab branch governance as Tech Lead for Timor-Leste national election commission voting platform using Laravel, Filament v3, and MySQL.',
    },
    idCopy: {
      categoryLabel: 'Otomasi & Web',
      title: 'Platform Voting & Pemilu CNE Timor-Leste',
      description:
        'Memimpin pengembangan web multi-modul dan tata kelola cabang GitLab sebagai Tech Lead untuk platform pemungutan suara komisi pemilu nasional Timor-Leste dengan Laravel, Filament v3, dan MySQL.',
    },
  },
  {
    id: 'bulih-bali-conservation',
    category: 'web',
    date: '12/2026',
    tags: ['Laravel', 'SEO', 'Google Maps'],
    url: 'https://bulihbalinusapenida.org',
    en: {
      categoryLabel: 'Automation & Web',
      title: 'Bulih Bali Turtle Conservation Website',
      description:
        'Built and deployed a Laravel conservation website with SEO optimization and Google Maps integration to increase visitor discovery and conservation outreach.',
    },
    idCopy: {
      categoryLabel: 'Otomasi & Web',
      title: 'Website Konservasi Penyu Bulih Bali',
      description:
        'Membangun dan men-deploy website konservasi berbasis Laravel dengan optimasi SEO serta integrasi Google Maps untuk memperluas jangkauan pengunjung dan edukasi konservasi.',
    },
  },
  {
    id: 'community-payment-n8n',
    category: 'web',
    date: '2025 - 2026',
    tags: ['n8n Self-Hosted', 'Telegram', 'Discord', 'Sheets'],
    en: {
      categoryLabel: 'Automation & Web',
      title: 'Automated Community & Payment Systems',
      description:
        'Self-hosted n8n workflows managing membership tracking, payment-to-spreadsheet syncing, and automatic role assignments for Telegram and Discord communities.',
    },
    idCopy: {
      categoryLabel: 'Otomasi & Web',
      title: 'Sistem Otomasi Komunitas & Pembayaran',
      description:
        'Workflow n8n self-hosted yang mengelola pelacakan keanggotaan, sinkronisasi pembayaran ke spreadsheet, dan pemberian peran otomatis untuk komunitas Telegram serta Discord.',
    },
  },
  {
    id: 'whatsapp-property-sales',
    category: 'web',
    date: '2025 - 2026',
    tags: ['n8n', 'WhatsApp', 'Lead Qualification'],
    en: {
      categoryLabel: 'Automation & Web',
      title: 'WhatsApp Property Sales Automation',
      description:
        'Database-backed n8n workflow automating direct-message property sales replies and lead qualification on WhatsApp.',
    },
    idCopy: {
      categoryLabel: 'Otomasi & Web',
      title: 'Otomasi Penjualan Properti WhatsApp',
      description:
        'Workflow n8n berbasis database yang mengotomatisasi balasan pesan langsung penjualan properti dan kualifikasi prospek di WhatsApp.',
    },
  },
  {
    id: 'commercial-web-apps',
    category: 'web',
    date: '2025 - 2026',
    tags: ['Auto Makmur Motors', 'Mind Risk Trading', 'Bali Escape Travel'],
    en: {
      categoryLabel: 'Automation & Web',
      title: 'Commercial Web Applications',
      description:
        'Built and deployed Auto Makmur Motors for automotive services, Mind Risk Trading for position risk calculation and branding, and Bali Escape Travel for Bali tour and wellness packages.',
    },
    idCopy: {
      categoryLabel: 'Otomasi & Web',
      title: 'Aplikasi Web Komersial',
      description:
        'Membangun dan merilis Auto Makmur Motors untuk layanan otomotif, Mind Risk Trading untuk kalkulator risiko posisi serta branding, dan Bali Escape Travel untuk paket wisata dan wellness di Bali.',
    },
  },
];
