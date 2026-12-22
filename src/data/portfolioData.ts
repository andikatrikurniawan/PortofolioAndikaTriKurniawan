export type ProjectCategory = 'Mobile' | 'Web' | 'Desktop';
export type ProjectStatus = 'Selesai' | 'Berjalan' | 'Prototype' | 'Latihan';
export type SkillCategory = 'Mobile' | 'Frontend' | 'Desktop Development' | 'Database' | 'Tools' | 'AI Agents';

export interface ProfileData {
  name: string;
  nameHedline: string;
  initials: string;
  photoUrl: string;
  headline: string;
  subHeadline: string;
  summary: string;
  aboutParagraphs: string[];
  careerInterests: string[];
  institution: string;
  faculty: string;
  program: string;
  degree: string;
  educationStatus: string;
  educationPeriod: string;
  location: string;
  email: string;
  githubHandle: string;
  githubUrl: string;
  linkedinHandle: string;
  linkedinUrl: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  degree: string;
  period: string;
  status: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  type: 'Proyek Mandiri' | 'Akademik' | 'Kolaborasi' | 'Magang';
  description: string;
  deliverables: string[];
}

export type CertificateCategory =
  | 'Flutter & Dart'
  | 'React Native'
  | 'Git & GitHub'
  | 'Webinar & Lainnya';

export interface CertificateItem {
  id: string;
  title: string;
  category: CertificateCategory;
  issuer: string;
  date: string;
  credentialStatus: string;
  credentialCode: string;
  pdfFilename: string;
  pdfUrl: string;
  thumbnailUrl: string;
  topics: string[];
  summary: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  context: string;
  relatedProjects: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  year: string;
  summary: string;
  problemStatement: string;
  objective: string;
  targetUsers: string;
  roleAndContribution: string;
  features: string[];
  technologies: string[];
  previewVariant: 'todo' | 'laundry' | 'warung' | 'calculator' | 'aset';
  repoStatus: string;
  repoUrl?: string;
  demoStatus: string;
  demoUrl?: string;
}

export const PROFILE_DATA: ProfileData = {
  name: 'Andika Tri Kurniawan, S.Kom.',
  nameHedline: 'Andika Tri Kurniawan',
  initials: 'ATK',
  photoUrl: '/assets/aistudio/PasPhotoDika_bd98baae.jpeg',
  headline: 'Mobile Application Development',
  subHeadline: 'Lulusan Baru Teknik Informatika · Universitas Indraprasta PGRI',
  summary:
    'Lulusan baru Teknik Informatika yang mengembangkan aplikasi mobile berbasis Flutter dan sistem perangkat lunak berbasis web dengan fokus pada struktur kode yang rapi, antarmuka yang mudah dipahami, dan solusi yang relevan bagi pengguna.',
  aboutParagraphs: [`
    Lulusan S1 Teknik Informatika Universitas Indraprasta PGRI dengan IPK 3,47, memiliki minat pada bidang Software Development, khususnya Mobile Application Development dan Web Development. Memiliki pengalaman mengembangkan aplikasi berbasis Desktop menggunakan Java, NetBeans, dan MySQL melalui proyek akademik dan Kuliah Kerja Praktik, 
    termasuk sistem inventarisasi peminjaman barang sekolah serta Sistem Pendukung Keputusan menggunakan metode Simple Additive Weighting (SAW). Memahami dasar pengembangan aplikasi menggunakan Flutter dan Dart, serta teknologi pengembangan web. Terbiasa menggunakan Git dan GitHub untuk pengelolaan kode serta memanfaatkan teknologi AI sebagai alat bantu pengembangan perangkat lunak. 
    Memiliki kemampuan analisis, pemecahan masalah, adaptif terhadap teknologi baru, dan mampu bekerja secara mandiri maupun dalam tim.
    `   
  ],
  careerInterests: [
    'Flutter & Mobile Application Development',
    'Front-End Web Developer (React JS & TypeScript)',
    'Desktop Application Development (Java & MySQL)',
  ],
  institution: 'Universitas Indraprasta PGRI',
  faculty: 'Fakultas Teknik dan Ilmu Komputer',
  program: 'Teknik Informatika',
  degree: 'Sarjana (S1)',
  educationStatus: 'Lulusan Baru (Fresh Graduate)',
  educationPeriod: 'Lulusan Baru — Sarjana (S1) Teknik Informatika',
  location: 'Jakarta, Indonesia',
  email: 'andikatrikurniawan199@gmail.com',
  githubHandle: 'github.com/andikatrikurniawan',
  githubUrl: 'https://github.com/andikatrikurniawan',
  linkedinHandle: 'linkedin.com/in/andika-tri-kurniawan',
  linkedinUrl: 'https://www.linkedin.com/in/andika-tri-kurniawan/'
};

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'edu-unindra',
    institution: 'Universitas Indraprasta PGRI (UNINDRA)',
    program: 'Teknik Informatika',
    degree: 'Sarjana (S1)',
    period: 'Lulusan Baru',
    status: 'Lulus / Fresh Graduate',
    highlights: [
      'Mempelajari dasar rekayasa perangkat lunak, struktur data, pemrograman berorientasi objek (Java), serta perancangan basis data relasional (MySQL).',
      'Menyusun dokumentasi kebutuhan produk (PRD) dan perancangan antarmuka sebelum implementasi kode.'
    ]
  }
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'exp-mobile',
    title: 'Kuliah Kerja Praktik (Magang) · Desktop Application Development',
    organization: 'Pengalaman Akademik',
    period: 'Oktober – Desember 2025',
    type: 'Magang',
    description:
      'Melaksanakan kegiatan Kuliah Kerja Praktik secara berkelompok di SDN 14 Ciracas untuk mendukung pengelolaan inventaris dan peminjaman barang sekolah.',
    deliverables: [
      'Melaksanakan kegiatan Kuliah Kerja Praktik secara berkelompok di SDN 14 Ciracas untuk mendukung pengelolaan inventaris dan peminjaman barang sekolah.',
      'Melakukan analisis kebutuhan sistem berdasarkan permasalahan pengelolaan inventaris dan peminjaman barang di lingkungan sekolah.',
      'Merancang dan mengembangkan aplikasi Sistem Inventarisasi Peminjaman Barang Sekolah Berbasis Desktop secara mandiri.',
      'Mengimplementasikan penyimpanan dan pengolahan data menggunakan MySQL.',
      'Menyelesaikan pengembangan aplikasi dan melakukan demonstrasi hasil kepada pihak sekolah.'
    ]
  },
];

export const CERTIFICATE_CATEGORIES: Array<'Semua' | CertificateCategory> = [
  'Semua',
  'Flutter & Dart',
  'React Native',
  'Git & GitHub',
  'Webinar & Lainnya'
];

export const CERTIFICATE_LIST: CertificateItem[] = [
  {
    id: 'cert-react-native-fundamental',
    title: 'React Native Fundamental',
    category: 'React Native',
    issuer: 'MySkill · Apps Development with React Native',
    date: '1 Nov 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261101-bIXSU2kbDdDZhJJaKCrk',
    pdfFilename: 'Sertifikat_React_Native_Fundamental_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/130fcfb5-2707-4371-bd33-e277a09cfaa8-SERTIFIKAT_-_REACT_NATIVE_FUNDAMENTAL_fbf199e3.pdf',
    thumbnailUrl: '/assets/certificates/myskill-react-native-fundamental.png',
    topics: ['React Native', 'Mobile Components', 'Cross-Platform UI', 'JSX'],
    summary:
      'Penyelesaian e-learning MySkill topik Apps Development with React Native mencakup fondasi pengembangan antarmuka dan komponen aplikasi mobile.'
  },
  {
    id: 'cert-react-native-typescript',
    title: 'React Native with TypeScript',
    category: 'React Native',
    issuer: 'MySkill · Apps Development with React Native',
    date: '1 Nov 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261101-1XRfzr8awptCVUFPCVPY',
    pdfFilename: 'Sertifikat_React_Native_with_TypeScript_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/a472477b-3765-4abe-a071-7385607b427b-SERTIFIKAT_-_REACT_NATIVE_WITH_TYPESCRIPT_8e6a14f4.pdf',
    thumbnailUrl: '/assets/certificates/myskill-react-native-typescript.png',
    topics: ['React Native', 'TypeScript', 'Typed Props', 'State Typing'],
    summary:
      'Penyelesaian e-learning MySkill mengenai penerapan TypeScript untuk keamanan tipe data, props komponen, dan struktur kode React Native.'
  },
  {
    id: 'cert-git-github-repository',
    title: 'Git & GitHub Repository',
    category: 'Git & GitHub',
    issuer: 'MySkill · Git and GitHub',
    date: '23 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261023-SRcpGZraM82OIPzw6r04',
    pdfFilename: 'Sertifikat_Git_GitHub_Repository_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/0bb9d7ef-9a8d-4875-a575-253c054e4f0b-SERTIFIKAT_-_GIT___GITHUB_REPOSITORY_98155590.pdf',
    thumbnailUrl: '/assets/certificates/myskill-git-repository.png',
    topics: ['GitHub Repository', 'Branching', 'Remote Push/Pull', 'Collaboration'],
    summary:
      'Pelatihan pengelolaan repositori Git & GitHub meliputi pembuatan repository, sinkronisasi remote, serta alur kolaborasi kode.'
  },
  {
    id: 'cert-intro-git-github',
    title: 'Introduction to Git & GitHub',
    category: 'Git & GitHub',
    issuer: 'MySkill · Git and GitHub',
    date: '23 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261023-ckdSKBO07CjngzGGcdHr',
    pdfFilename: 'Sertifikat_Introduction_to_Git_GitHub_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/9272caff-5177-4f38-982a-76b5a0b58c9c-SERTIFIKAT_-_INTRODUCTION_TO_GIT___GITHUB_c7bb7ad8.pdf',
    thumbnailUrl: '/assets/certificates/myskill-git-intro.png',
    topics: ['Version Control', 'Git Commit', 'Staging Area', 'GitHub Basics'],
    summary:
      'Pengenalan sistem kontrol versi menggunakan Git dan GitHub untuk pencatatan riwayat perubahan kode secara terstruktur.'
  },
  {
    id: 'cert-flutter-sqlite',
    title: 'Applications with Databases (SQLite)',
    category: 'Flutter & Dart',
    issuer: 'MySkill · Apps Development with Flutter',
    date: '20 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261020-5Mx6HDO1Na2VXK7LUPSr',
    pdfFilename: 'Sertifikat_Applications_with_Databases_SQLite_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/80809112-f985-4ad6-9c85-7f1316dbe404-SERTIFIKAT_-_APPLICATIONS_WITH_DATABASES__SQLITE__a6db11bb.pdf',
    thumbnailUrl: '/assets/certificates/myskill-flutter-sqlite.png',
    topics: ['Flutter', 'SQLite', 'Local Persistence', 'CRUD Operations'],
    summary:
      'Implementasi penyimpanan basis data lokal SQLite pada aplikasi Flutter untuk pengelolaan data offline dan operasi CRUD.'
  },
  {
    id: 'cert-flutter-state',
    title: 'Interactivity and State Management',
    category: 'Flutter & Dart',
    issuer: 'MySkill · Apps Development with Flutter',
    date: '18 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261018-F2x477lHdG26pjMOWQA6',
    pdfFilename: 'Sertifikat_Interactivity_and_State_Management_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/935ec3c4-8b22-4ba4-af04-8095f40e3b4a-SERTIFIKAT_-_INTERACTIVITY_AND_STATE_MANAGEMENT_1e01db65.pdf',
    thumbnailUrl: '/assets/certificates/myskill-flutter-state.png',
    topics: ['StatefulWidget', 'User Interaction', 'State Updates', 'Form Input'],
    summary:
      'Pembelajaran interaktivitas antarmuka dan pengelolaan state pada aplikasi mobile Flutter.'
  },
  {
    id: 'cert-flutter-navigation',
    title: 'Navigation and Page Management',
    category: 'Flutter & Dart',
    issuer: 'MySkill · Apps Development with Flutter',
    date: '15 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261015-hsPpoSN2rPPcBnyinn5N',
    pdfFilename: 'Sertifikat_Navigation_and_Page_Management_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/a0c751b1-d7b0-452a-a0e6-891e2fdeda1f-SERTIFIKAT_-_NAVIGATION_AND_PAGE_MANAGEMENT_bba43756.pdf',
    thumbnailUrl: '/assets/certificates/myskill-flutter-navigation.png',
    topics: ['Navigator', 'Named Routes', 'Multi-Screen Flow', 'Argument Passing'],
    summary:
      'Pengaturan perpindahan antar halaman, manajemen tumpukan rute, dan pengiriman data antar layar di Flutter.'
  },
  {
    id: 'cert-flutter-ui',
    title: 'Creating Flexible and Expressive UI',
    category: 'Flutter & Dart',
    issuer: 'MySkill · Apps Development with Flutter',
    date: '15 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261015-rdgbB48mcBZcz8yHZZoD',
    pdfFilename: 'Sertifikat_Creating_Flexible_and_Expressive_UI_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/84a3a334-9166-45a6-9e93-22067b9af6bd-SERTIFIKAT_-_CREATING_FLEXIBLE_AND_EXPRESSIVE_UI_b46f4500.pdf',
    thumbnailUrl: '/assets/certificates/myskill-flutter-ui.png',
    topics: ['Responsive Layout', 'Flex & Expanded', 'Custom Widgets', 'Material UI'],
    summary:
      'Penyusunan tata letak antarmuka Flutter yang fleksibel, responsif, dan ekspresif untuk berbagai ukuran layar perangkat.'
  },
  {
    id: 'cert-flutter-package',
    title: 'Package and Dependency Management',
    category: 'Flutter & Dart',
    issuer: 'MySkill · Apps Development with Flutter',
    date: '14 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261014-wJ9wil4CU17baVsMF6qY',
    pdfFilename: 'Sertifikat_Package_and_Dependency_Management_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/f40a157c-28da-4907-9995-1b6648f66665-SERTIFIKAT_PACKAGE_AND_DEPENDENCY_MANAGEMENT_3625dc99.pdf',
    thumbnailUrl: '/assets/certificates/myskill-flutter-package.png',
    topics: ['pubspec.yaml', 'pub.dev Packages', 'Dependency Versioning', 'Plugins'],
    summary:
      'Manajemen dependensi, konfigurasi pubspec.yaml, dan integrasi paket eksternal pada proyek Flutter.'
  },
  {
    id: 'cert-dart-oop',
    title: 'Objects and Classes in Dart',
    category: 'Flutter & Dart',
    issuer: 'MySkill · Apps Development with Flutter',
    date: '14 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261014-OloSkMUKHfIU5Jihs2Nl',
    pdfFilename: 'Sertifikat_Objects_and_Classes_in_Dart_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/66fb2935-2c37-49b5-adc8-eaadb2f3be1a-SERTIFIKAT_Objects_and_Classes_in_Dart_c3c18298.pdf',
    thumbnailUrl: '/assets/certificates/myskill-dart-oop.png',
    topics: ['OOP Dart', 'Classes & Objects', 'Constructors', 'Inheritance'],
    summary:
      'Penerapan pemrograman berorientasi objek pada bahasa Dart meliputi class, constructor, method, dan pewarisan.'
  },
  {
    id: 'cert-dart-fundamentals',
    title: 'Dart Programming Fundamentals',
    category: 'Flutter & Dart',
    issuer: 'MySkill · Apps Development with Flutter',
    date: '14 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261014-ra8EdFjCXGRoOwmxNEfk',
    pdfFilename: 'Sertifikat_Dart_Programming_Fundamentals_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/98027532-0c82-4771-a08e-f966079cf2e0-SERTIFIKAT_DART_PROGRAMMING_FUNDAMENTALS_b06e9615.pdf',
    thumbnailUrl: '/assets/certificates/myskill-dart-fundamentals.png',
    topics: ['Dart Syntax', 'Null Safety', 'Control Flow', 'Functions'],
    summary:
      'Dasar pemrograman bahasa Dart mencakup tipe data, null safety, alur kontrol, dan fungsi sebagai fondasi Flutter.'
  },
  {
    id: 'cert-gnik-emotional-intelligence',
    title: 'Essential Skills: Emotional Intelligence',
    category: 'Webinar & Lainnya',
    issuer: 'GNIK × Kementerian Ketenagakerjaan RI (Maganghub)',
    date: '7 Okt 2026',
    credentialStatus: 'Pembekalan Magang Nasional · Nilai 75',
    credentialCode: 'GNIK-KEMNAKER-2026',
    pdfFilename: 'Sertifikat_Essential_Skills_Emotional_Intelligence_GNIK.pdf',
    pdfUrl:
      '/assets/aistudio/e8f52a51-a528-45eb-93ed-33405e591296-f25992a1-41aa-424b-9b9c-21cbf18d7250_copy_4c0fa3cf.pdf',
    thumbnailUrl: '/assets/certificates/gnik-emotional-intelligence.png',
    topics: ['Emotional Intelligence', 'Komunikasi Tim', 'Pembekalan Kerja', 'Nilai 75'],
    summary:
      'Sertifikat keberhasilan mengikuti Pembekalan 12+ Essential Skills Program Magang Nasional oleh Gerakan Nasional Indonesia Kompeten (GNIK) & Kemnaker RI.'
  },
  {
    id: 'cert-dunia-coding-vibe-coding',
    title: 'Webinar Series #130 — Vibe Coding',
    category: 'Webinar & Lainnya',
    issuer: 'Dunia Coding',
    date: '9 Jun 2026',
    credentialStatus: 'Peserta Webinar · 2 Jam Pembelajaran',
    credentialCode: 'E-WS130-0001',
    pdfFilename: 'Sertifikat_Webinar_Vibe_Coding_DuniaCoding.pdf',
    pdfUrl:
      '/assets/aistudio/9dea4c15-7aa4-4435-9a81-add98e1772f2-Sertifikat-Andika_Tri_Kurniawan_2f6f8e42.pdf',
    thumbnailUrl: '/assets/certificates/dunia-coding-vibe-coding.png',
    topics: ['AI-Assisted Coding', 'Product Prototyping', 'Web Development', 'Era AI'],
    summary:
      'E-Certificate kepesertaan Webinar Series #130 Dunia Coding bertema "Dari Nol Sampai Cuan: Cara Mulai Vibe Coding dan Hasilkan Uang di Era AI".'
  },
  {
    id: 'cert-unindra-campus-championship',
    title: 'From Campus to Championship',
    category: 'Webinar & Lainnya',
    issuer: 'Prodi Teknik Informatika UNINDRA & SAKAINTEK',
    date: '12 Des 2025',
    credentialStatus: 'Sertifikat Partisipasi · Peserta',
    credentialCode: 'UNINDRA-TI-2025',
    pdfFilename: 'Sertifikat_From_Campus_to_Championship_UNINDRA.pdf',
    pdfUrl:
      '/assets/aistudio/621c9405-d1e2-4600-909f-69577ac1c81c-Sertifikat__partisipasi_from_campus__champions_0bac3521.pdf',
    thumbnailUrl: '/assets/certificates/unindra-campus-championship.png',
    topics: ['Kompetisi Nasional', 'Teknik Informatika', 'UNINDRA', 'SAKAINTEK'],
    summary:
      'Sertifikat partisipasi pada kegiatan "From Campus to Championship: Peluang Berprestasi di Tingkat Nasional" oleh Program Studi Teknik Informatika UNINDRA.'
  }
];

export const SKILL_CATEGORIES: Array<'Semua' | SkillCategory> = [
  'Semua',
  'Mobile',
  'Frontend',
  'Desktop Development',
  'Database',
  'Tools',
  'AI Agents'
];

export const SKILLS_LIST: SkillItem[] = [
  {
    id: 'skill-flutter',
    name: 'Flutter',
    category: 'Mobile',
    context: 'Framework utama untuk membangun UI lintas platform, navigasi halaman, dan aplikasi MVP Android.',
    relatedProjects: ['Flutter To-Do List', 'Warung Dayat Mobile App', 'Chat Application']
  },
  {
    id: 'skill-dart',
    name: 'Dart',
    category: 'Mobile',
    context: 'Bahasa pemrograman untuk logika aplikasi, pemodelan data lokal, dan manajemen state Flutter.',
    relatedProjects: ['Flutter To-Do List', 'Warung Dayat Mobile App']
  },
  {
    id: 'skill-react',
    name: 'React',
    category: 'Frontend',
    context: 'Pembangunan antarmuka web berbasis komponen modular dengan state client-side yang terstruktur.',
    relatedProjects: ['Personal Portfolio Web']
  },
  {
    id: 'skill-typescript',
    name: 'TypeScript',
    category: 'Frontend',
    context: 'Pembangunan antarmuka web berbasis komponen modular dengan state client-side yang terstruktur.',
    relatedProjects: ['Personal Portfolio Web']
  },
  {
    id: 'skill-js',
    name: 'Java',
    category: 'Desktop Development',
    context: 'Pengembangan aplikasi desktop menggunakan Java NetBeans, penerapan konsep pemrograman berorientasi objek (OOP), pengelolaan logika sistem, fitur CRUD, serta implementasi metode Simple Additive Weighting (SAW).',
    relatedProjects: [
    'Sistem Inventarisasi Peminjaman Barang Sekolah',
    'Sistem Pendukung Keputusan Pemilihan Jenis Layanan Laundry Sepatu'
    ]
  },
  {
    id: 'skill-sqlite',
    name: 'SQLite',
    category: 'Database',
    context: 'Penyimpanan data terstruktur secara lokal pada perangkat mobile untuk akses offline.',
    relatedProjects: ['Flutter To-Do List']
  },
  {
    id: 'skill-mysql',
    name: 'MySQL',
    category: 'Database',
    context: 'Perancangan tabel relasional untuk data pelanggan, layanan, dan riwayat transaksi web.',
    relatedProjects: [
    'Sistem Inventarisasi Peminjaman Barang Sekolah',
    'Sistem Pendukung Keputusan Pemilihan Jenis Layanan Laundry Sepatu'
    ]
  },
  {
    id: 'skill-firebase',
    name: 'Firebase',
    category: 'Database',
    context: 'Eksplorasi layanan autentikasi dan sinkronisasi data cloud untuk kebutuhan aplikasi mobile.',
    relatedProjects: ['Chat Application']
  },
  {
    id: 'skill-git',
    name: 'Git & GitHub',
    category: 'Tools',
    context: 'Version control untuk mencatat riwayat perubahan kode dan penyimpanan source code proyek.',
    relatedProjects: ['Seluruh Proyek Portofolio']
  },
  {
    id: 'skill-figma',
    name: 'Figma',
    category: 'Tools',
    context: 'Penyusunan wireframe, user flow, dan design system sebelum tahap penulisan kode.',
    relatedProjects: ['Warung Dayat Mobile App', 'Personal Portfolio']
  },
  {
    id: 'skill-netbeans',
    name: 'NetBeans',
    category: 'Tools',
    context: 'Penggunaan IDE Apache NetBeans untuk mengembangkan aplikasi desktop berbasis Java, menulis dan mengelola kode program, melakukan debugging, serta membangun fitur CRUD dan integrasi database.',
    relatedProjects: [
      'Sistem Inventarisasi Peminjaman Barang Sekolah',
      'Sistem Pendukung Keputusan Pemilihan Jenis Layanan Laundry Sepatu'
    ]
  },
  {
    id: 'skill-drawio',
    name: 'Draw.io',
    category: 'Tools',
    context: 'Penggunaan Draw.io untuk merancang dan memvisualisasikan pemodelan sistem menggunakan diagram UML, seperti Use Case Diagram, Activity Diagram, dan Sequence Diagram, serta membuat flowchart dan alur proses bisnis sebagai dokumentasi perancangan aplikasi sebelum tahap implementasi.',
    relatedProjects: [
      'Sistem Inventarisasi Peminjaman Barang Sekolah',
      'Sistem Pendukung Keputusan Pemilihan Jenis Layanan Laundry Sepatu'
    ]
  },
  {
  id: 'skill-chatgpt',
  name: 'ChatGPT',
  category: 'AI Agents',
  context: 'Penggunaan ChatGPT sebagai AI assistant untuk membantu memahami konsep pemrograman, menganalisis dan menyelesaikan error kode, menyusun struktur aplikasi, menghasilkan solusi teknis, serta membantu proses pengembangan dan dokumentasi perangkat lunak.',
  relatedProjects: [
    'Sistem Inventarisasi Peminjaman Barang Sekolah',
    'Sistem Pendukung Keputusan Pemilihan Jenis Layanan Laundry Sepatu',
    'Flutter To-Do List',
    'Chat Application',
    'Warung Dayat',
    'Konsep PRD'
  ]
},
{
  id: 'skill-Anti',
  name: 'Antigravity',
  category: 'AI Agents',
  context: 'Penggunaan AI-powered development environment untuk membantu proses pengembangan aplikasi, menganalisis struktur project, membuat dan memodifikasi kode program, melakukan debugging, mengoptimalkan komponen aplikasi, serta membantu implementasi fitur berdasarkan kebutuhan pengembangan.',
  relatedProjects: [
    'Portfolio Website',
    'Referensi Design'
  ]
},
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'proj-todo',
    slug: 'flutter-to-do-list',
    title: 'Aplikasi To Do List',
    category: 'Mobile',
    status: 'Selesai',
    year: 'Juni 2026 - November 2026',
    summary:
      'Aplikasi pengelolaan daftar tugas harian berbasis Flutter dengan penyimpanan lokal SQLite agar catatan tetap tersimpan tanpa koneksi internet.',
    problemStatement:
      'Pengguna membutuhkan pencatat tugas yang ringan, cepat dibuka, dan tetap menyimpan daftar pekerjaan secara lokal di perangkat tanpa bergantung pada login atau server eksternal.',
    objective:
      'Menyediakan aplikasi produktivitas sederhana untuk membuat, memperbarui, menandai selesai, dan menghapus tugas harian secara offline.',
    targetUsers: 'Mahasiswa dan pengguna harian yang membutuhkan pencatat tugas ringan di perangkat Android.',
    roleAndContribution:
      'Merancang struktur model data tugas, mengimplementasikan operasi CRUD SQLite pada Flutter, serta menyusun antarmuka daftar tugas yang bersih.',
    features: [
      'Tambah, ubah, dan hapus tugas harian secara lokal',
      'Penandaan status tugas selesai dan belum selesai',
      'Penyimpanan persisten menggunakan basis data SQLite',
      'Filter tampilan tugas untuk memantau prioritas pekerjaan'
    ],
    technologies: ['Flutter', 'Dart', 'SQLite', 'Figma'],
    previewVariant: 'todo',
    repoStatus: 'Tersedia untuk peninjauan lokal di komputer/Handphone pengguna',
    repoUrl: 'https://github.com/andikatrikurniawan/ApssToDoList',
    demoStatus: 'Tampilan UI & arsitektur tersedia pada pratinjau portofolio'
  },
 {
  id: 'proj-laundry',
  slug: 'shoe-laundry-decision-support-system',
  title: 'Sistem Pendukung Keputusan Pemilihan Jenis Layanan Laundry Sepatu',
  category: 'Desktop',
  status: 'Selesai',
  year: 'Maret 2026 - Juni 2026',
  summary:
    'Aplikasi desktop Sistem Pendukung Keputusan (SPK) untuk membantu menentukan rekomendasi jenis layanan laundry sepatu berdasarkan kondisi sepatu menggunakan metode Simple Additive Weighting (SAW).',
  problemStatement:
    'Pemilihan jenis layanan laundry sepatu sering kali dilakukan berdasarkan perkiraan, sehingga diperlukan sistem yang dapat membantu menentukan layanan berdasarkan kondisi material, tingkat kotoran, kerusakan, harga, dan kriteria lainnya.',
  objective:
    'Membangun aplikasi desktop yang dapat mengolah data kondisi sepatu dan menghasilkan rekomendasi jenis layanan laundry sepatu menggunakan metode SAW.',
  targetUsers:
    'Admin atau pengelola usaha laundry sepatu.',
  roleAndContribution:
    'Mengembangkan aplikasi desktop menggunakan Java NetBeans, merancang sistem menggunakan UML, mengelola data alternatif dan kriteria, serta mengimplementasikan perhitungan metode SAW untuk menghasilkan nilai preferensi dan peringkat rekomendasi.',
  features: [
    'Manajemen data alternatif dan kriteria',
    'Pengelolaan bobot kriteria',
    'Perhitungan normalisasi matriks SAW',
    'Perhitungan nilai preferensi setiap alternatif',
    'Perankingan hasil rekomendasi jenis layanan',
    'Penyajian hasil keputusan berdasarkan nilai tertinggi'
  ],
  technologies: [
    'Java',
    'Apache NetBeans',
    'Database',
    'UML',
    'Simple Additive Weighting (SAW)'
  ],
  previewVariant: 'laundry',
  repoStatus: 'Sudah dipublikasikan',
  repoUrl: 'https://github.com/andikatrikurniawan/AppsPemilihanJenisLayananSepatu',
  demoStatus: 'Aplikasi desktop Sudah Selesai dan dapat dijalankan secara lokal di komputer pengguna'
},
  {
    id: 'proj-warung',
    slug: 'warung-dayat-mobile-app',
    title: 'Warung Dayat Mobile App',
    category: 'Mobile',
    status: 'Berjalan',
    year: 'Oktober 2026 - Sekarang',
    summary:
      'Aplikasi mobile bertema warung dengan navigasi kategori menu, pengelolaan keranjang belanja, dan konsep pemindaian/tampilan QR untuk kemudahan transaksi.',
    problemStatement:
      'UMKM warung membutuhkan alur pemesanan dan penghitungan total belanja yang lebih praktis serta modern bagi pelanggan reguler.',
    objective:
      'Membuat prototipe aplikasi mobile yang memudahkan pemilihan item warung, kalkulasi keranjang otomatis, dan alur konfirmasi QR.',
    targetUsers: 'Pelanggan warung harian dan pengelola UMKM lokal.',
    roleAndContribution:
      'Menyusun wireframe antarmuka di Figma dan membangun halaman navigasi menu, state keranjang belanja, serta layar fitur QR di Flutter.',
    features: [
      'Katalog menu dan kategori produk kebutuhan warung',
      'Keranjang belanja interaktif dengan perhitungan subtotal otomatis',
      'Alur tampilan kode QR untuk simulasi konfirmasi pesanan',
      'Navigasi bawah (bottom navigation) antar layar utama'
    ],
    technologies: ['Flutter', 'Dart', 'Firebase', 'Figma'],
    previewVariant: 'warung',
    repoStatus: 'Prototipe internal & artefak UI',
    repoUrl: 'https://github.com/andikatrikurniawan/AppsWarkop',
    demoStatus: 'Simulasi layar Login, Register, menu, keranjang, dan QR tersedia di detail proyek'
  },
      {
      id: 'proj-calculator',
      slug: 'calculator-pro',
      title: 'Calculator Pro',
      category: 'Mobile',
      status: 'Selesai',
      year: 'Agustus 2025 - September 2025',
      summary:
        'Proyek latihan pengembangan aplikasi kalkulator mobile dengan antarmuka modern, fitur perhitungan aritmatika, serta pengelolaan input angka dan operator secara interaktif.',
      problemStatement:
        'Dibutuhkan aplikasi kalkulator mobile yang mampu melakukan operasi perhitungan aritmatika dasar dengan antarmuka sederhana, responsif, dan mudah digunakan.',
      objective:
        'Memahami implementasi logika perhitungan matematika, pengelolaan state aplikasi, penanganan input angka dan operator, serta pengembangan antarmuka mobile menggunakan Flutter.',
      targetUsers:
        'Pengguna yang membutuhkan aplikasi kalkulator sederhana untuk melakukan perhitungan matematika sehari-hari.',
      roleAndContribution:
        'Mengembangkan antarmuka aplikasi kalkulator, mengimplementasikan tombol angka dan operator matematika, membangun logika proses perhitungan, serta mengelola state untuk menampilkan hasil perhitungan secara interaktif.',
      features: [
        'Antarmuka kalkulator dengan desain modern dan responsif',
        'Input angka 0–9 melalui tombol kalkulator',
        'Operasi aritmatika dasar (penjumlahan, pengurangan, perkalian, dan pembagian)',
        'Tombol sama dengan untuk memproses dan menampilkan hasil perhitungan',
        'Fitur clear untuk menghapus seluruh input perhitungan',
        'Pengelolaan state untuk memperbarui tampilan angka dan hasil secara dinamis',
        'Penanganan kesalahan input dan operasi perhitungan'
      ],
      technologies: ['Flutter', 'Dart'],
      previewVariant: 'calculator',
      repoStatus:
        'Proyek latihan pembelajaran pengembangan aplikasi mobile menggunakan Flutter.',
      repoUrl: '',
      demoStatus:
        'Berfokus pada implementasi antarmuka kalkulator, logika aritmatika, dan pengelolaan state aplikasi.'
    },
  {
  id: 'proj-inventory',
  slug: 'school-equipment-inventory-system',
  title: 'Sistem Inventarisasi Peminjaman Barang Sekolah',
  category: 'Desktop',
  status: 'Selesai',
  year: 'September 2025 - Desember 2025',
  summary:
    'Aplikasi desktop untuk membantu proses pengelolaan inventarisasi dan peminjaman barang sekolah, yang dikembangkan sebagai proyek Kuliah Kerja Praktek (KKP) di SDN 14 Ciracas.',
  problemStatement:
    'Pengelolaan inventarisasi dan peminjaman barang sekolah membutuhkan pencatatan yang terstruktur agar data barang dan aktivitas peminjaman dapat dikelola dengan lebih mudah.',
  objective:
    'Membangun aplikasi desktop untuk mendukung pengelolaan data inventaris barang sekolah dan proses peminjaman barang.',
  targetUsers:
    'Petugas atau pengelola inventaris barang sekolah.',
  roleAndContribution:
    'Berkontribusi dalam kegiatan KKP secara tim dan bertanggung jawab secara mandiri pada bagian pengembangan aplikasi, mulai dari penulisan kode program hingga implementasi fitur sistem.',
  features: [
    'Pengelolaan data inventaris barang',
    'Pencatatan data peminjaman barang',
    'Pengelolaan data terkait inventaris sekolah',
    'Pengelolaan informasi peminjaman barang'
  ],
  technologies: [
    'Java',
    'Apache NetBeans',
    'Database'
  ],
  previewVariant: 'aset',
  repoStatus: 'Sudah dipublikasikan',
  repoUrl: 'https://github.com/andikatrikurniawan/AppInventarisasiSekolah.com',
  demoStatus: 'Aplikasi desktop Sudah Selesai dan dapat dijalankan secara lokal di komputer pengguna'
},
];

export interface CvSkillGroup {
  label: string;
  value: string;
}

export interface CvLanguageItem {
  name: string;
  level: string;
  proficiencyPercent: number;
}

export interface RelevantCourseworkItem {
  title: string;
  grade: string;
}

export interface CvProjectEntry {
  id: string;
  title: string;
  period: string;
  bullets: string[];
  technologies: string[];
  status: string;
}

export interface CvCertificationEntry {
  id: string;
  title: string;
  meta: string;
  description: string;
}

export interface CvDocumentData {
  fullName: string;
  roleTitle: string;
  phone: string;
  github: string;
  email: string;
  websiteUrl: string;
  summary: string;
  education: {
    institution: string;
    program: string;
    period: string;
    gpa: string;
    highlights: string[];
  };
  relevantCoursework: string[];
  technicalSkills: CvSkillGroup[];
  workExperience: {
    title: string;
    period: string;
    bullets: string[];
  };
  academicProject: {
    title: string;
    period: string;
    description: string;
  };
  softSkills: string[];
  certifications: CvCertificationEntry[];
  projects: CvProjectEntry[];
  languages: CvLanguageItem[];
}

export const RELEVANT_COURSEWORK_LIST: RelevantCourseworkItem[] = [
  { title: 'Object-Oriented Programming', grade: 'A' },
  { title: 'Database Systems', grade: 'A-' },
  { title: 'Software Engineering', grade: 'A' },
  { title: 'Data Structures', grade: 'A-' },
  { title: 'Basic Web Programming', grade: 'A' },
  { title: 'Advanced Web Programming', grade: 'A' }
];

export const SOFT_SKILLS_LIST: string[] = [
  'Mampu menganalisis permasalahan dan menentukan solusi secara sistematis.',
  'Mampu beradaptasi dengan lingkungan kerja dan mempelajari teknologi baru.',
  'Mampu menyampaikan informasi dan berkomunikasi secara efektif.',
  'Mampu bekerja secara kolaboratif maupun mandiri dalam menyelesaikan tugas.',
  'Memiliki rasa tanggung jawab dan komitmen terhadap tugas yang diberikan.',
  'Memiliki pengalaman sebagai ketua pelaksana kegiatan hari kemerdekaan di lingkungan rumah.'
];

export const LANGUAGE_LIST: CvLanguageItem[] = [
  {
    name: 'Bahasa Indonesia',
    level: 'Tingkat Profesional',
    proficiencyPercent: 100
  },
  {
    name: 'Bahasa Inggris',
    level: 'Tingkat Dasar',
    proficiencyPercent: 45
  }
];

export const CV_DATA: CvDocumentData = {
  fullName: 'ANDIKA TRI KURNIAWAN, S.KOM',
  roleTitle: 'MOBILE APPLICATION DEVELOPMENT',
  phone: '+62 895-3928-65740',
  github: 'https://github.com/andikatrikurniawan',
  email: 'andikatrikurniawan199@gmail.com',
  websiteUrl: 'https://portofolio-andikatrikurniawan.andikadev.workers.dev',
  summary:
    'Lulusan S1 Teknik Informatika Universitas Indraprasta PGRI dengan IPK 3,47, memiliki minat dan fokus pada bidang Software Development, khususnya Mobile Application Development. Memiliki pengalaman dalam pengembangan aplikasi berbasis mobile menggunakan Flutter dan Dart, serta pemanfaatan database SQLite dan Firebase. Memahami konsep pemrograman berorientasi objek, perancangan basis data, dan pengembangan perangkat lunak melalui pengalaman proyek akademik maupun Kuliah Kerja Praktik. Memiliki kemampuan analisis, pemecahan masalah, serta mampu bekerja secara mandiri maupun dalam tim. ',
  education: {
    institution: 'Universitas Indraprasta PGRI',
    program: 'Teknik Informatika',
    period: '2022–2026',
    gpa: '3.47',
    highlights: [
      'Mempelajari dasar rekayasa perangkat lunak, struktur data, pemrograman berorientasi objek (Java), serta perancangan basis data relasional (MySQL).',
      'Menyusun dokumentasi kebutuhan produk (PRD) dan perancangan antarmuka sebelum implementasi kode.'
    ]
  },
  relevantCoursework: RELEVANT_COURSEWORK_LIST.map((item) => `${item.title} (${item.grade})`),
  technicalSkills: [
    { label: 'Bahasa Pemrograman', value: 'Dart, Java, TypeScript, JavaScript' },
    { label: 'Frameworks', value: 'Flutter, React' },
    { label: 'Database', value: 'MySQL, SQLite, Firebase' },
    { label: 'Web Technologies', value: 'HTML, CSS, Tailwind CSS' },
    { label: 'Development Tools', value: 'VS Code, Android Studio, NetBeans, Git & GitHub' },
    { label: 'AI Assisted Development', value: 'ChatGPT, Antigravity, Claude' }
  ],
  workExperience: {
    title: 'Kuliah Kerja Praktik (Magang) · Desktop Application Developer',
    period: 'Okt–Desember 2025',
    bullets: [
      'Melaksanakan kegiatan Kuliah Kerja Praktik secara berkelompok di SDN 14 Ciracas untuk mendukung pengelolaan inventaris dan peminjaman barang sekolah.',
      'Melakukan analisis kebutuhan sistem berdasarkan permasalahan pengelolaan inventaris dan peminjaman barang di lingkungan sekolah.',
      'Merancang dan mengembangkan aplikasi Sistem Inventarisasi Peminjaman Barang Sekolah Berbasis Desktop secara mandiri.',
      'Mengimplementasikan penyimpanan dan pengolahan data menggunakan MySQL.',
      'Menyelesaikan pengembangan aplikasi dan melakukan demonstrasi hasil kepada pihak sekolah.'
    ]
  },
  academicProject: {
    title: 'Sistem Pendukung Keputusan Pemilihan Jenis Layanan Laundry Sepatu',
    period: 'Maret–Juni 2026',
    description:
      'Merancang dan mengembangkan Sistem Pendukung Keputusan (SPK) berbasis desktop untuk merekomendasikan layanan pencucian sepatu yang sesuai dengan menggunakan metode Simple Additive Weighting (SAW). Menerapkan evaluasi multi-kriteria untuk menentukan peringkat alternatif layanan berdasarkan faktor-faktor seperti bahan sepatu, tingkat kekotoran, kondisi kerusakan, waktu pengerjaan, dan biaya layanan. Sistem ini membantu administrator dalam memberikan rekomendasi layanan yang lebih objektif dan terstruktur.'
  },
  softSkills: SOFT_SKILLS_LIST,
  certifications: [
    {
      id: 'cv-cert-gnik',
      title: 'Essential Skills: Emotional Intelligence',
      meta: 'GNIK × Kementerian Ketenagakerjaan RI (Maganghub) · 2026',
      description:
        'Sertifikat keberhasilan mengikuti Pembekalan 12+ Essential Skills Program Magang Nasional oleh Gerakan Nasional Indonesia Kompeten (GNIK) & Kemnaker RI.'
    },
    {
      id: 'cv-cert-dart-fundamentals',
      title: 'Dart Programming Fundamentals',
      meta: 'MySkill · Apps Development with Flutter · 2026',
      description:
        'Dasar pemrograman bahasa Dart mencakup tipe data, null safety, alur kontrol, dan fungsi sebagai fondasi Flutter.'
    },
    {
      id: 'cv-cert-dart-oop',
      title: 'Objects and Classes in Dart',
      meta: 'MySkill · Apps Development with Flutter · 2026',
      description:
        'Penerapan pemrograman berorientasi objek pada bahasa Dart meliputi class, constructor, method, dan pewarisan.'
    },
    {
      id: 'cv-cert-react-native',
      title: 'React Native with TypeScript',
      meta: 'MySkill · Apps Development with React Native · 2026',
      description:
        'Penyelesaian e-learning MySkill topik Apps Development with React Native mencakup fondasi pengembangan antarmuka dan komponen aplikasi mobile.'
    },
    {
      id: 'cv-cert-flutter-sqlite',
      title: 'Applications with Databases (SQLite)',
      meta: 'MySkill · Apps Development with Flutter · 2026',
      description:
        'Implementasi penyimpanan basis data lokal SQLite pada aplikasi Flutter untuk pengelolaan data offline dan operasi CRUD.'
    },
    {
      id: 'cv-cert-git-repo',
      title: 'Git & GitHub Repository',
      meta: 'MySkill · Git and GitHub · 2026',
      description:
        'Pelatihan pengelolaan repositori Git & GitHub meliputi pembuatan repository, sinkronisasi remote, serta alur kolaborasi kode.'
    },
    {
      id: 'cv-cert-unindra',
      title: 'From Campus to Championship',
      meta: 'Prodi Teknik Informatika UNINDRA & SAKAINTEK · 2026',
      description:
        'Sertifikat partisipasi pada kegiatan "From Campus to Championship: Peluang Berprestasi di Tingkat Nasional" oleh Program Studi Teknik Informatika UNINDRA.'
    }
  ],
  projects: [
    {
      id: 'cv-proj-todo',
      title: 'APLIKASI TO DO LIST',
      period: 'Juni–November 2026',
      bullets: [
        'Mengembangkan aplikasi manajemen tugas harian berbasis mobile menggunakan Flutter dan Dart untuk membantu pengguna mengatur aktivitas sehari-hari.',
        'Mengimplementasikan fitur tambah, edit, hapus, dan pemantauan progres tugas.',
        'Menggunakan penyimpanan lokal untuk menyimpan data langsung pada perangkat sehingga aplikasi dapat digunakan tanpa koneksi internet.'
      ],
      technologies: ['Mobile', 'Flutter', 'Dart', 'SQLite', 'Figma'],
      status: 'Selesai'
    },
    {
      id: 'cv-proj-warung',
      title: 'WARUNG DAYAT MOBILE APP',
      period: 'Oktober–Sekarang 2026',
      bullets: [
        'Mengembangkan prototipe aplikasi pemesanan produk warung berbasis mobile menggunakan Flutter dan Dart untuk memudahkan pelanggan melihat katalog produk, memilih barang, dan melakukan pemesanan.',
        'Merancang antarmuka pengguna menggunakan Figma serta mengimplementasikan fitur katalog menu, keranjang belanja dengan perhitungan subtotal otomatis, simulasi konfirmasi pesanan melalui kode QR, dan navigasi antarhalaman.',
        'Menggunakan Firebase sebagai teknologi pendukung pengembangan aplikasi.'
      ],
      technologies: ['Mobile', 'Flutter', 'Dart', 'Firebase', 'Figma'],
      status: 'Berjalan'
    },
    {
      id: 'cv-proj-calc',
      title: 'APLIKASI CALCULATOR PRO',
      period: 'Agustus–September 2025',
      bullets: [
        'Mengembangkan aplikasi kalkulator berbasis mobile menggunakan Flutter dan Dart dengan antarmuka yang sederhana, modern, dan responsif.',
        'Mengimplementasikan fungsi perhitungan aritmatika dasar, meliputi penjumlahan, pengurangan, perkalian, dan pembagian.',
        'Mengelola input angka dan operator matematika serta state aplikasi untuk memproses dan menampilkan hasil perhitungan secara interaktif.'
      ],
      technologies: ['Mobile', 'Flutter', 'Dart'],
      status: 'Selesai'
    }
  ],
  languages: LANGUAGE_LIST
};
