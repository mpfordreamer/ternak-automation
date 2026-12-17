export interface FaqEntry {
  id: string;
  en: {
    question: string;
    answer: string;
  };
  idCopy: {
    question: string;
    answer: string;
  };
}

export const faqs: FaqEntry[] = [
  {
    id: 'scope',
    en: {
      question: 'What types of systems does Ternak Automation build?',
      answer:
        'We focus on three areas proven in our shipped portfolio: vertical ecosystem software (such as SIMANIS for clinics and Alter AI Market for financial intelligence), applied AI agents (Medical Scribe, RAG web chat, WhatsApp concierge), and production web/n8n systems (Laravel, Filament v3, and self-hosted workflow pipelines).',
    },
    idCopy: {
      question: 'Jenis sistem apa saja yang dibangun oleh Ternak Automation?',
      answer:
        'Kami berfokus pada tiga area yang terbukti di portofolio kami: sistem ekosistem vertikal (seperti SIMANIS untuk klinik dan Alter AI Market untuk intelijen finansial), agen AI terapan (Medical Scribe, web chat RAG, concierge WhatsApp), serta sistem web dan n8n siap produksi (Laravel, Filament v3, dan pipeline self-hosted).',
    },
  },
  {
    id: 'ownership',
    en: {
      question: 'Do clients own the self-hosted n8n workflows and source code?',
      answer:
        'Yes. For custom builds, workflows and application repositories are deployed to your own infrastructure with Git branch governance, rather than locking your operations inside proprietary black-box subscriptions.',
    },
    idCopy: {
      question: 'Apakah klien memiliki penuh kode sumber dan workflow n8n self-hosted?',
      answer:
        'Ya. Untuk pengembangan kustom, seluruh workflow dan repositori aplikasi dideploy ke infrastruktur milik Anda dengan tata kelola cabang Git yang rapi, tanpa mengunci operasional Anda di dalam langganan tertutup.',
    },
  },
  {
    id: 'accuracy',
    en: {
      question: 'How do WhatsApp AI agents and RAG pipelines stay accurate to business data?',
      answer:
        'Agents are grounded against structured databases, curated product catalogs, or verified filings instead of open-ended guessing. In hospitality and property flows, database-backed n8n routing separates deterministic booking/lead state from conversational replies.',
    },
    idCopy: {
      question: 'Bagaimana agen AI WhatsApp dan pipeline RAG menjaga akurasi terhadap data bisnis?',
      answer:
        'Agen ditambatkan langsung pada basis data terstruktur, katalog produk terkurasi, atau dokumen resmi daripada menjawab secara acak. Pada alur hospitality dan properti, perutean n8n berbasis database memisahkan status pemesanan atau prospek yang pasti dari balasan percakapan.',
    },
  },
  {
    id: 'partnership',
    en: {
      question: 'Can Ternak Automation collaborate as a technical partner for long-term ventures?',
      answer:
        'Yes. Alongside standalone client deliveries, we co-build multi-year ecosystems such as USADA Tech (SIMANIS + Usada AI) and Ternak Investasi x Mindrisk (Alter AI Market) where engineering ownership spans architecture, AI integration, and release management.',
    },
    idCopy: {
      question: 'Apakah Ternak Automation dapat bermitra secara teknis untuk pengembangan produk jangka panjang?',
      answer:
        'Bisa. Selain pengerjaan proyek klien secara terpisah, kami juga ikut membangun ekosistem jangka panjang seperti USADA Tech (SIMANIS + Usada AI) dan Ternak Investasi x Mindrisk (Alter AI Market) dari sisi arsitektur, integrasi AI, hingga pengelolaan rilis.',
    },
  },
];
