import type { Dictionary } from './types';

export const id: Dictionary = {
  meta: {
    title: 'Ternak Automation | Studio Rekayasa AI & Otomasi',
    description:
      'Profil startup dan portofolio rekayasa Ternak Automation yang didirikan oleh Dewa Mahesta. Rangkaian AI klinis, intelijen pasar finansial, workflow n8n, dan sistem web produksi.',
  },
  nav: {
    ecosystem: 'Ekosistem',
    projects: 'Proyek',
    services: 'Layanan',
    founder: 'Pendiri',
    faq: 'FAQ',
    cta: 'Diskusi Proyek',
    menuLabel: 'Menu',
    closeMenu: 'Tutup menu navigasi',
    home: 'Beranda',
    contact: 'Kontak',
    langLabel: 'Ganti bahasa',
  },
  rails: {
    scrollLabel: 'Scroll',
    statusLabel: 'Studio',
    statusCode: 'TRK',
  },
  hero: {
    kicker: 'Ternak Automation · Didirikan oleh Dewa Mahesta',
    titlePrefix: 'Sistem otomasi yang dirancang',
    titleEmphasis: 'siap produksi',
    subtitle:
      'Kami merancang rangkaian AI klinis, platform intelijen pasar finansial, dan alur kerja bisnis otomatis untuk klinik, institusi, serta tim yang sedang bertumbuh.',
    primaryCta: 'Konsultasi Proyek',
    secondaryCta: 'Lihat Karya Terpasang',
    pillars: [
      {
        index: '01',
        title: 'Ventura Ekosistem',
        desc: 'SIMANIS (USADA Tech) & Alter AI Market',
      },
      {
        index: '02',
        title: 'AI Terapan & RAG',
        desc: 'Medical Scribe, Parser BEI & Agen WhatsApp',
      },
      {
        index: '03',
        title: 'Sistem Web & n8n',
        desc: 'Laravel, Filament v3, Workflow Self-Hosted',
      },
    ],
  },
  ticker: {
    label: 'Kapabilitas Terverifikasi & Stack Produksi',
    pause: 'Jeda',
    resume: 'Putar',
  },
  ecosystem: {
    tag: 'Ecosystem Play',
    titlePrefix: 'Ventura unggulan untuk',
    titleEmphasis: 'operasional vertikal',
    subtitle:
      'Dua pengembangan ekosistem aktif tahun 2026 yang memadukan alur kerja spesifik industri dengan agen AI terdedikasi.',
    items: [
      {
        number: '01',
        partner: 'USADA Tech · 2026',
        year: '2026',
        titlePrefix: 'SIMANIS & Usada AI untuk',
        titleEmphasis: 'klinik dan rumah sakit',
        summary:
          'Sistem manajemen medis bernama SIMANIS yang terintegrasi dengan agen AI Usada AI. Mencakup dokumentasi AI Medical Scribe, verifikasi klaim otomatis, dan modul alur kerja pasien.',
        chips: ['SIMANIS', 'Usada AI', 'Medical Scribe', 'Verifikasi Klaim'],
        diagramTitle: 'Arsitektur USADA Tech',
        diagramStatus: 'Ekosistem 2026',
        nodes: [
          { label: 'Sistem Inti SIMANIS', meta: 'Operasional Klinik & RS' },
          { label: 'Usada AI Medical Scribe', meta: 'Dokumentasi Klinis' },
          { label: 'Verifikasi Klaim Otomatis', meta: 'Alur Kerja Pasien' },
        ],
        diagramNote: 'Ringkasan arsitektur berdasarkan inventaris proyek',
      },
      {
        number: '02',
        partner: 'Ternak Investasi x Mindrisk · 2026',
        year: '2026',
        titlePrefix: 'Alter AI Market untuk',
        titleEmphasis: 'intelijen multi-aset',
        summary:
          'Platform intelijen trading dan investasi berbasis AI yang memadukan data pasar kripto, forex, dan saham secara real-time dengan analisis laporan keuangan otomatis serta memo keterbukaan BEI.',
        chips: ['Kripto & Forex', 'Laporan BEI', 'Analisis Keuangan', 'Platform Live'],
        diagramTitle: 'Pipeline Alter AI Market',
        diagramStatus: 'Sudah Live',
        nodes: [
          { label: 'Feed Pasar (Kripto, Forex, Saham)', meta: 'Ingesti Real-Time' },
          { label: 'Parser Laporan & Keterbukaan BEI', meta: 'Laporan Kuartalan' },
          { label: 'Memo Ekuitas Terstruktur', meta: 'Sentimen + Fundamental' },
        ],
        diagramNote: 'Implementasi aktif: alteraimarket.com',
        linkLabel: 'Kunjungi alteraimarket.com',
        linkUrl: 'https://alteraimarket.com/',
      },
    ],
  },
  portfolio: {
    tag: 'Portofolio Terpasang',
    titlePrefix: 'Sistem yang dibangun lintas',
    titleEmphasis: 'AI, data, dan web',
    subtitle:
      'Setiap proyek di bawah ini merepresentasikan sistem nyata di bidang kesehatan, pasar modal, hospitality, pemilu, konservasi, dan bisnis komersial.',
    filters: {
      all: 'Semua Proyek',
      ai: 'AI & Machine Learning',
      web: 'Otomasi & Web',
    },
    emptyState: 'Belum ada proyek yang cocok dengan filter ini.',
    resetFilter: 'Tampilkan Semua Proyek',
    visitSite: 'Buka Situs Live',
  },
  services: {
    tag: 'Model Kolaborasi',
    titlePrefix: 'Cara tim bermitra dengan',
    titleEmphasis: 'Ternak Automation',
    subtitle:
      'Setiap kolaborasi disusun berdasarkan artefak kerja nyata, kepemilikan sistem yang jelas, dan kemudahan pemeliharaan.',
    cta: 'Ajukan Diskusi Cakupan',
  },
  founder: {
    tag: 'Pendiri & Lead Engineer',
    titlePrefix: 'Dipimpin langsung oleh',
    titleEmphasis: 'Dewa Mahesta',
    role: 'Pendiri & Principal Engineer',
    name: 'Dewa Mahesta',
    fullName: 'I Dewa Gede Mahesta Parawangsa',
    photoPlaceholder: 'Placeholder Foto Pendiri (demahesta.my.id)',
    bio: 'Lulusan Sistem Informasi Universitas Pendidikan Ganesha (UNDIKSHA) dengan latar belakang sebagai Automation Engineer, Tech Lead, dan peneliti AI terapan di bidang segmentasi citra deep learning, klasifikasi sinyal LSTM, dan NLP multibahasa. Salinan bio langsung dari demahesta.my.id dapat diperbarui setelah dikonfirmasi.',
    highlights: [
      {
        label: 'Akademik & Riset',
        value: 'Sistem Informasi UNDIKSHA; publikasi riset U-Net/DeepLabV3+, LSTM EEG, dan XLM-RoBERTa.',
      },
      {
        label: 'Kepemimpinan Teknis',
        value: 'Tech Lead platform pemilu CNE Timor-Leste (Laravel, Filament v3, MySQL, tata kelola GitLab).',
      },
      {
        label: 'Implementasi AI & Otomasi',
        value: 'Chatbot RAG produksi, concierge WhatsApp 24/7, tuning ML Optuna, dan n8n self-hosted.',
      },
      {
        label: 'Pengembangan Ekosistem',
        value: 'Membangun SIMANIS / Usada AI (Kesehatan) dan Alter AI Market (Intelijen Finansial).',
      },
    ],
    contactNote: 'Tautan sosial resmi dan bio lengkap dari demahesta.my.id menunggu konfirmasi pemilik.',
    primaryLinkLabel: 'Hubungi via Konsultasi Studio',
  },
  tech: {
    tag: 'Infrastruktur Inti',
    titlePrefix: 'Teknologi yang teruji di',
    titleEmphasis: 'proyek terpasang',
    subtitle:
      'Perangkat lunak dan kerangka kerja yang benar-benar digunakan dalam pengiriman proyek kami.',
  },
  faq: {
    tag: 'Pertanyaan Umum',
    titlePrefix: 'Hal penting sebelum',
    titleEmphasis: 'memulai proyek',
    expandAll: 'Buka Semua',
    collapseAll: 'Tutup Semua',
  },
  contact: {
    tag: 'Mulai Percakapan',
    titleLine1: 'Butuh alur kerja AI atau',
    titleEmphasis: 'sistem web siap produksi?',
    subtitle:
      'Ceritakan hambatan operasional atau konsep produk Anda. Kami merumuskan arsitektur, lini masa, dan kepemilikan deployment secara jelas sejak awal.',
    emailCta: 'Konsultasi Email [REAL DATA]',
    portfolioCta: 'Tinjau Portofolio',
    placeholderNotice:
      'Catatan: Alamat email resmi, tautan WhatsApp, dan logo final sementara memakai placeholder hingga dikonfirmasi pendiri.',
    footerBrand: 'Ternak Automation · 2026',
    footerLinks: {
      ecosystem: 'Ekosistem',
      projects: 'Proyek',
      founder: 'Pendiri',
      faq: 'FAQ',
    },
  },
};
