export type ProjectCategory = 'semua' | 'web' | 'kelistrikan' | 'operasional';

export interface ExpertisePillar {
  index: string;
  title: string;
  description: string;
  keywords: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  context?: string;
  description: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'semua'>;
  categoryLabel: string;
  year: string;
  visualType: 'photo' | 'thermal-diagram' | 'fifo-diagram';
  imageSrc?: string;
  imageAlt?: string;
  featured?: boolean;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  tools: string[];
  externalUrl?: string;
  externalLabel?: string;
}

export const PROFILE = {
  brand: 'Wafi.',
  fullName: 'Mochammad Wafi Zainudin',
  domain: 'mochwafi.my.id',
  location: 'Jawa Tengah, Indonesia',
  degree: 'S1 Teknik Elektro',
  heroHeadline:
    'Merancang sistem, mengelola logistik, dan membangun antarmuka web.',
  heroSubheadline:
    'Saya Mochammad Wafi Zainudin, lulusan S1 Teknik Elektro asal Jawa Tengah. Berpengalaman dalam operasional gudang, administrasi data, dan pengembangan web front-end.',
  aboutLead:
    'Pendekatan kerja saya bertumpu pada kejelasan struktur—baik saat menyusun pencatatan stok FIFO di lapangan, menelaah performa termal instalasi listrik, maupun merancang halaman web yang cepat dan mudah dibaca.',
  email: 'mochwafizainudin@gmail.com',
  phoneDisplay: '082323042434',
  whatsappUrl: 'https://wa.me/6282323042434',
  githubUrl: 'https://github.com/mochwafi',
  portfolioLiveUrl: 'https://mochwafi.github.io/my-portfolio/',
  linkedinUrl: 'https://www.linkedin.com/in/mochwafi',
  footerHeadline:
    'Mari membangun sesuatu bersama atau berdiskusi tentang peluang kerja.',
  copyright: '© 2026 Mochammad Wafi Zainudin. Hak cipta dilindungi.',
};

export const SUMMARY_METRICS = [
  { label: 'Rentang Pengalaman', value: '2018 – 2026' },
  { label: 'Latar Pendidikan', value: 'S1 Teknik Elektro' },
  { label: 'Proyek Pilihan', value: '4 Karya' },
  { label: 'Basis Domisili', value: 'Jawa Tengah, ID' },
];

export const EXPERTISE_PILLARS: ExpertisePillar[] = [
  {
    index: '01',
    title: 'Logistik & Administrasi',
    description:
      'Manajemen gudang transit alat berat, penerapan sistem inventaris FIFO, pelacakan rantai pasok, serta pengolahan data operasional dengan Microsoft Excel tingkat lanjut.',
    keywords: ['Gudang Transit', 'Inventaris FIFO', 'Microsoft Excel'],
  },
  {
    index: '02',
    title: 'Teknik & Keselamatan (K3/HSE)',
    description:
      'Berlandaskan pendidikan S1 Teknik Elektro dengan riset pengujian termal kabel listrik serta perhatian konsisten terhadap prosedur keselamatan dan kesehatan kerja (K3/HSE).',
    keywords: ['S1 Teknik Elektro', 'Uji Termal Kabel', 'Standar K3/HSE'],
  },
  {
    index: '03',
    title: 'Pengembangan Web',
    description:
      'Membangun antarmuka web yang bersih, responsif, dan ringan menggunakan HTML, CSS, dan JavaScript untuk kebutuhan portofolio maupun alat bantu administrasi digital.',
    keywords: ['HTML & CSS', 'JavaScript', 'GitHub Pages'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2025 – 2026',
    role: 'Staf Admin & Operasional',
    organization: 'SPPG Jiken 1',
    context: 'Program Makan Bergizi Gratis',
    description:
      'Mengelola inventaris bahan pangan cepat saji, menerapkan rotasi stok FIFO, menyusun penjadwalan staf harian, serta mengelola pencatatan penggajian secara tertib.',
    highlights: [
      'Rotasi stok harian berbasis prinsip FIFO untuk menjaga kualitas bahan pangan.',
      'Rekapitulasi jadwal kerja dan administrasi penggajian staf operasional.',
    ],
  },
  {
    period: '2018 – 2021',
    role: 'Kepala Gudang / Admin & HR',
    organization: 'PT Sarana GSS Trembul',
    description:
      'Mengawasi operasional gudang transit alat berat, menjalankan daftar periksa barang masuk dan keluar, serta menyusun dokumentasi barang rusak untuk kebutuhan audit internal.',
    highlights: [
      'Pengawasan alur penerimaan, penyimpanan, dan pengeluaran perlengkapan alat berat.',
      'Dokumentasi kondisi fisik barang serta pelaporan ketidaksesuaian secara berkala.',
    ],
  },
  {
    period: 'Magang',
    role: 'Peserta Magang Teknik Elektro',
    organization: 'PLN Blora',
    description:
      'Mendukung kegiatan operasional jaringan distribusi tenaga listrik serta membantu penyusunan dokumentasi teknis lapangan bersama tim pemeliharaan.',
    highlights: [
      'Observasi alur kerja distribusi kelistrikan dan prosedur keselamatan lapangan.',
      'Pendampingan pencatatan data teknis dan arsip pemeliharaan jaringan.',
    ],
  },
];

export const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'web', label: 'Web Dev' },
  { id: 'kelistrikan', label: 'Kelistrikan' },
  { id: 'operasional', label: 'Operasional & Data' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'personal-portfolio',
    index: '01',
    title: 'Portofolio Pribadi',
    subtitle: 'Desain front-end & publikasi statis',
    category: 'web',
    categoryLabel: 'Web Dev',
    year: '2026',
    visualType: 'photo',
    imageSrc: '/src/assets/images/portfolio_workspace_mono_1798164914325.jpg',
    imageAlt:
      'Meja kerja minimalis bernuansa monokrom dengan laptop menampilkan halaman web bergaya grid editorial',
    featured: true,
    summary:
      'Perancangan antarmuka web portofolio pribadi yang minimalis dan responsif, dipublikasikan melalui GitHub Pages pada mochwafi.github.io/my-portfolio/.',
    problem:
      'Diperlukan ruang digital terpusat yang merangkum pengalaman lintas bidang—logistik, teknik elektro, dan web development—secara ringkas tanpa membebani pengunjung dengan tampilan ramai.',
    approach:
      'Mengusung sistem grid editorial dengan tipografi tegas, kontras monokrom yang tenang, serta kode front-end statis yang cepat dimuat baik di ponsel maupun desktop.',
    outcome:
      'Halaman portofolio aktif dan mudah diakses secara publik sebagai referensi utama saat melamar posisi profesional maupun menjalin kolaborasi.',
    tools: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    externalUrl: 'https://mochwafi.github.io/my-portfolio/',
    externalLabel: 'Kunjungi Situs Langsung',
  },
  {
    id: 'thermal-testing-analysis',
    index: '02',
    title: 'Analisis Pengujian Termal Kabel',
    subtitle: 'Skripsi S1 Teknik Elektro (NYM & NYA)',
    category: 'kelistrikan',
    categoryLabel: 'Kelistrikan',
    year: 'Skripsi',
    visualType: 'thermal-diagram',
    summary:
      'Studi perbandingan kinerja termal kabel instalasi listrik tipe NYM dan NYA pada tiga merek komersial: Eterna, Supreme, dan Hakamitsu.',
    problem:
      'Perbedaan konstruksi isolasi dan mutu material antar merek kabel dapat memengaruhi peningkatan suhu penghantar saat dibebani arus listrik, sehingga berimplikasi pada keselamatan instalasi.',
    approach:
      'Menyusun pengujian terstruktur membandingkan respons suhu kabel NYM (berinti ganda/selubung luar) dan NYA (berinti tunggal isolasi PVC) untuk merek Eterna, Supreme, dan Hakamitsu dalam kondisi pengujian terkendali.',
    outcome:
      'Kerangka analisis komparatif yang membantu mengevaluasi karakteristik termal kabel sebagai pertimbangan keandalan dan aspek keselamatan K3 kelistrikan.',
    tools: ['Pengujian Termal', 'Analisis Komparatif', 'Kabel NYM & NYA', 'Dokumentasi Riset'],
  },
  {
    id: 'receipt-admin-template',
    index: '03',
    title: 'Template Struk & Administrasi Digital',
    subtitle: 'Alat bantu operasional Yuli Service',
    category: 'web',
    categoryLabel: 'Web Dev',
    year: 'Tooling',
    visualType: 'photo',
    imageSrc: '/src/assets/images/receipt_tooling_mono_1798164914660.jpg',
    imageAlt:
      'Susunan lembar struk layanan cetak bergaya minimalis di atas permukaan batu abu-abu bersama pena hitam dan penggaris baja',
    summary:
      'Template struk digital siap cetak yang dirancang khusus untuk mendukung kerapian administrasi dan pencatatan transaksi layanan lokal (Yuli Service).',
    problem:
      'Pencatatan nota layanan secara manual membutuhkan waktu lebih lama, berisiko menghasilkan rincian yang tidak konsisten, dan sulit dirapikan untuk arsip harian.',
    approach:
      'Membuat tata letak struk terstruktur dengan hierarki informasi yang jelas—tanggal, rincian jasa, kuantitas, serta total—yang dioptimalkan untuk pencetakan langsung dari browser.',
    outcome:
      'Proses penerbitan bukti transaksi menjadi lebih rapi, seragam, dan profesional bagi pelanggan maupun arsip internal Yuli Service.',
    tools: ['HTML', 'CSS Print Layout', 'JavaScript'],
  },
  {
    id: 'inventory-data-tracking',
    index: '04',
    title: 'Sistem Pelacakan Inventaris & Data',
    subtitle: 'Alur FIFO & gudang transit berbasis Excel',
    category: 'operasional',
    categoryLabel: 'Operasional & Data',
    year: '2018 – 2026',
    visualType: 'fifo-diagram',
    summary:
      'Perancangan alur pencatatan stok terstruktur berbasis Microsoft Excel untuk operasional gudang transit alat berat dan logistik bahan pangan FIFO.',
    problem:
      'Arus barang masuk dan keluar yang tinggi menuntut pencatatan yang disiplin agar stok lama segera digunakan (FIFO), selisih barang mudah ditelusuri, dan kondisi barang rusak terdokumentasi akurat.',
    approach:
      'Membagi pencatatan menjadi tahapan verifikasi berurutan: penerimaan dan daftar periksa fisik, input buku stok terstandar, penandaan urutan FIFO, hingga rekapitulasi laporan keluar dan berita acara kerusakan.',
    outcome:
      'Menghadirkan visibilitas persediaan yang lebih tertib dan mempercepat proses penyusunan laporan operasional berkala.',
    tools: ['Microsoft Excel', 'Metode FIFO', 'Checklist Inspeksi', 'Rekapitulasi Data'],
  },
];
