// ============================================================
// DATA PORTOFOLIO (PLACEHOLDER)
// Edit file ini untuk mengganti nama, bio, riwayat, proyek,
// sertifikat, penghargaan, galeri foto, dan tautan sosial media.
// ============================================================

export const profileData = {
  greeting: "Hi, I'm",
  firstName: 'Nur',
  lastName: 'Zaskia',
  fullName: 'Nur Zaskia',
  role: 'Web Developer & UI/UX Designer',
  bio: 'Sebagai mahasiswa Universitas Dipa Makassar yang aktif di UKM Dipanegara Computer Club (DCC), saat ini saya fokus mengeksplorasi teknologi dan menciptakan berbagai karya kreatif seputar IT yang bermanfaat dan berdampak.',
  cvUrl: '#', // Ganti dengan path file PDF di /public/cv.pdf atau URL Google Drive
  heroVideo: '/videos/hero-bg.mp4',
  heroImage: '/images/hero-slide-1.jpg',
  heroImages: [
    '/images/hero-slide-1.jpg',
    '/images/hero-slide-2.jpg',
  ],
  aboutPortrait: '/images/about-photo-1.jpg',
  aboutPortraitAlt: '/images/about-photo-2.jpg',
  contactPortrait: '/images/about-photo-1.jpg',
  heroTitleTop: 'WELCOME TO MY',
  heroTitleBottom: 'PORTFOLIO',
  socials: [
    {
      name: "Let's Connect",
      platform: 'on LinkedIn',
      url: 'https://linkedin.com',
      key: 'linkedin',
    },
    {
      name: 'Instagram',
      platform: '@username.kamu',
      url: 'https://instagram.com',
      key: 'instagram',
    },
    {
      name: 'GitHub',
      platform: '@username-kamu',
      url: 'https://github.com',
      key: 'github',
    },
    {
      name: 'TikTok',
      platform: '@usernamekamu',
      url: 'https://tiktok.com',
      key: 'tiktok',
    },
  ],
};

export const educationData = [
  {
    id: 1,
    school: 'Universitas Dipa Makassar',
    degree: 'Information Technology / Computer Science',
    subtitle: 'Mahasiswa',
    type: 'Undergraduate',
    period: '2024 - Present',
    badge: 'UDM',
    color: 'from-rose-600 to-red-800',
  },
  {
    id: 2,
    school: 'SMK / SMA Asal Kamu',
    degree: 'Teknik Komputer & Jaringan / IPA',
    subtitle: 'Sekolah Menengah',
    type: 'Alumni',
    period: '2021 - 2024',
    badge: 'SMK',
    color: 'from-zinc-700 to-rose-700',
  },
];

export const experienceData = [
  {
    id: 1,
    company: 'UKM Dipanegara Computer Club (DCC)',
    role: 'Anggota Aktif',
    location: 'Universitas Dipa Makassar',
    type: 'Organisasi',
    period: '2025 - Present',
    badge: 'DCC',
    color: 'from-rose-700 to-purple-800',
  },
  {
    id: 2,
    company: 'Developer Community on Campus',
    role: 'Core Member / Lead',
    location: 'Kampus',
    type: 'Community',
    period: '2025 - 2026',
    badge: 'DC',
    color: 'from-red-700 to-rose-500',
  },
  {
    id: 3,
    company: 'Event Teknologi Tahunan',
    role: 'Staff Technology | UI/UX Designer',
    location: 'Fakultas Ilmu Komputer',
    type: 'Committee',
    period: '2025',
    badge: 'TX',
    color: 'from-slate-800 to-rose-700',
  },
  {
    id: 4,
    company: 'Laboratorium Pemrograman',
    role: 'Teaching Assistant : Basic Web & Java',
    location: 'Kampus',
    type: 'Academic',
    period: '2024 - 2025',
    badge: 'TA',
    color: 'from-rose-800 to-zinc-800',
  },
  {
    id: 5,
    company: 'Perusahaan Teknologi / Studio',
    role: 'Network & Frontend Intern',
    location: 'Kota Kamu',
    type: 'Internship',
    period: '2023',
    badge: 'PT',
    color: 'from-purple-800 to-rose-600',
  },
];

export const projectsData = [
  {
    id: 'p1',
    title: 'RujukCepat Website',
    description:
      'Platform ekosistem digital terintegrasi yang menghubungkan layanan kesehatan, rumah sakit, dan apotek dalam satu aplikasi web modern.',
    tags: ['React', 'Tailwind CSS', 'Node.js'],
    accent: 'from-emerald-500 to-teal-600',
    softBg: 'bg-emerald-50',
    demoUrl: '#',
    repoUrl: '#',
    year: '2026',
    highlights: [
      'Antarmuka pencarian rumah sakit & antrean real-time',
      'Dashboard admin responsif dengan visualisasi data',
      'Desain mobile-first untuk akses cepat pasien',
    ],
  },
  {
    id: 'p2',
    title: 'RisetIn Platform',
    description:
      'Platform digital berbasis AI yang mempercepat proses hilirisasi penelitian dengan menghubungkan mahasiswa, industri, dan mentor.',
    tags: ['Next.js', 'TypeScript', 'AI API'],
    accent: 'from-blue-600 to-indigo-600',
    softBg: 'bg-blue-50',
    demoUrl: '#',
    repoUrl: '#',
    year: '2025',
    highlights: [
      'Rekomendasi kolaborasi riset otomatis',
      'Manajemen dokumen & tracking milestone tim',
      'UI bersih dengan fokus keterbacaan tinggi',
    ],
  },
  {
    id: 'p3',
    title: 'Luma APPS',
    description:
      'Aplikasi asisten produktivitas kampus untuk membantu mahasiswa mengatur jadwal kuliah, tugas, dan catatan harian secara terpadu.',
    tags: ['React', 'Framer Motion', 'Firebase'],
    accent: 'from-violet-500 to-purple-600',
    softBg: 'bg-violet-50',
    demoUrl: '#',
    repoUrl: '#',
    year: '2025',
    highlights: [
      'Pengingat deadline tugas dengan prioritas pintar',
      'Mode gelap & terang otomatis',
      'Sinkronisasi jadwal antar perangkat',
    ],
  },
  {
    id: 'p4',
    title: 'FinTrack Dashboard',
    description:
      'Aplikasi pelacak keuangan pribadi interaktif dengan grafik pengeluaran bulanan, target tabungan, dan ekspor laporan otomatis.',
    tags: ['Vite', 'Tailwind CSS', 'Chart.js'],
    accent: 'from-amber-500 to-orange-600',
    softBg: 'bg-amber-50',
    demoUrl: '#',
    repoUrl: '#',
    year: '2025',
    highlights: [
      'Ringkasan cashflow harian, mingguan, bulanan',
      'Kategori pengeluaran yang dapat dikustomisasi',
      'Penyimpanan lokal cepat tanpa login wajib',
    ],
  },
  {
    id: 'p5',
    title: 'Katalog UMKM Lokal',
    description:
      'Landing page dan katalog produk digital untuk UMKM lokal dengan fitur keranjang sederhana dan pemesanan langsung via WhatsApp.',
    tags: ['React', 'Tailwind CSS', 'WhatsApp API'],
    accent: 'from-rose-500 to-pink-600',
    softBg: 'bg-rose-50',
    demoUrl: '#',
    repoUrl: '#',
    year: '2024',
    highlights: [
      'Filter kategori & pencarian instan produk',
      'Optimasi kecepatan dan SEO dasar',
      'Checkout langsung ke WhatsApp penjual',
    ],
  },
  {
    id: 'p6',
    title: 'StudyMate AI Notes',
    description:
      'Alat bantu belajar berbasis web untuk merangkum materi kuliah, membuat flashcards otomatis, dan latihan kuis interaktif.',
    tags: ['React', 'OpenAI API', 'CSS'],
    accent: 'from-cyan-500 to-blue-600',
    softBg: 'bg-cyan-50',
    demoUrl: '#',
    repoUrl: '#',
    year: '2024',
    highlights: [
      'Ringkasan otomatis dari teks materi panjang',
      'Mode flashcard interaktif dengan animasi flip',
      'Riwayat belajar tersimpan otomatis',
    ],
  },
];

export const certificatesData = [
  {
    id: 'c1',
    title: 'Certificate of Speaker — Pemateri Web & Design',
    issuer: 'Himpunan Mahasiswa Informatika',
    date: 'Jan 2026',
    credentialId: 'CERT-2026-001',
    theme: 'from-rose-600 via-pink-500 to-amber-400',
    badge: 'SPEAKER',
  },
  {
    id: 'c2',
    title: 'Certificate of Appreciation — Community Member',
    issuer: 'Developer Group on Campus',
    date: 'Nov 2025',
    credentialId: 'GDG-2025-104',
    theme: 'from-amber-400 via-emerald-400 to-blue-500',
    badge: 'COMMUNITY',
  },
  {
    id: 'c3',
    title: 'Sertifikat Kompetensi — Generative AI Fundamentals',
    issuer: 'Digital Talent Academy',
    date: 'Sep 2025',
    credentialId: 'AI-2025-882',
    theme: 'from-blue-600 via-cyan-500 to-indigo-600',
    badge: 'KOMPETENSI',
  },
  {
    id: 'c4',
    title: 'Frontend Web Developer Learning Path',
    issuer: 'Online Coding Academy',
    date: 'Jul 2025',
    credentialId: 'FE-2025-419',
    theme: 'from-slate-800 via-blue-700 to-sky-500',
    badge: 'FRONTEND',
  },
  {
    id: 'c5',
    title: 'UI/UX Design Mastery Bootcamp',
    issuer: 'Design Studio Indonesia',
    date: 'Mar 2025',
    credentialId: 'UIX-2025-210',
    theme: 'from-violet-600 via-purple-500 to-fuchsia-500',
    badge: 'UI/UX',
  },
  {
    id: 'c6',
    title: 'Java Programming Teaching Assistant',
    issuer: 'Fakultas Ilmu Komputer',
    date: 'Des 2024',
    credentialId: 'TA-2024-093',
    theme: 'from-teal-600 via-emerald-500 to-cyan-500',
    badge: 'ACADEMIC',
  },
];

export const awardsData = [
  {
    id: 'a1',
    title: 'Finalis Lomba UI/UX Nasional 2026',
    issuer: 'Kompetisi Teknologi Mahasiswa',
    date: '2026',
    rank: 'FINALIST',
    theme: 'from-blue-700 via-blue-600 to-sky-400',
  },
  {
    id: 'a2',
    title: 'Best Category in UI/UX Designer',
    issuer: 'National Design Challenge',
    date: '2025',
    rank: 'BEST UI/UX',
    theme: 'from-slate-900 via-amber-500 to-yellow-400',
  },
  {
    id: 'a3',
    title: 'Juara 2 Hackathon Inovasi Digital',
    issuer: 'Festival Kreativitas Nasional',
    date: '2025',
    rank: '2ND PLACE',
    theme: 'from-indigo-700 via-blue-600 to-cyan-400',
  },
  {
    id: 'a4',
    title: 'Top 10 Tim Terbaik Business Plan',
    issuer: 'Startup Campus Competition',
    date: '2024',
    rank: 'TOP 10',
    theme: 'from-emerald-700 via-teal-500 to-lime-400',
  },
  {
    id: 'a5',
    title: 'Penghargaan Mahasiswa Aktif Berprestasi',
    issuer: 'Fakultas Ilmu Komputer',
    date: '2024',
    rank: 'HONOREE',
    theme: 'from-violet-700 via-purple-600 to-pink-500',
  },
];

export const galleryPhotos = [
  {
    id: 'g1',
    caption: 'Workshop & Sharing Session 2026',
    rotate: -7,
    gradient: 'from-slate-800 via-blue-900 to-indigo-800',
    emoji: '🎤',
  },
  {
    id: 'g2',
    caption: 'Dokumentasi Tim Kompetisi',
    rotate: 4,
    gradient: 'from-emerald-700 via-teal-600 to-sky-600',
    emoji: '🏆',
  },
  {
    id: 'g3',
    caption: 'Event Komunitas Kampus',
    rotate: -3,
    gradient: 'from-amber-500 via-orange-500 to-rose-500',
    emoji: '📸',
  },
  {
    id: 'g4',
    caption: 'Panitia Festival Teknologi',
    rotate: 6,
    gradient: 'from-violet-700 via-purple-600 to-indigo-600',
    emoji: '🚀',
  },
];

export const initialComments = [
  {
    id: 'cm1',
    name: 'zahra',
    date: 'Oct 28, 2026',
    message: 'izin buat jadi referensi ya kak',
    avatar: '',
  },
  {
    id: 'cm2',
    name: 'laurela',
    date: 'Oct 26, 2026',
    message: 'kerenn bang',
    avatar: '',
  },
  {
    id: 'cm3',
    name: 'rn',
    date: 'Oct 24, 2026',
    message: 'izin buat referensi',
    avatar: '',
  },
  {
    id: 'cm4',
    name: 'Nisaa',
    date: 'Oct 21, 2026',
    message: 'Izin buat Refrensi, muncul di fyp kak bdw keren bang peter portofolionya',
    avatar: '',
  },
  {
    id: 'cm5',
    name: 'rapael',
    date: 'Oct 20, 2026',
    message: 'kerenn king',
    avatar: '',
  },
];
