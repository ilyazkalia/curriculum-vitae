/**
 * ============================================================================
 * PUSAT DATA WEB CV (EDIT FILE INI AJA UNTUK GANTI KONTEN)
 * ============================================================================
 * Semua teks, foto, cuplikan video, project, pengalaman, dan kontak ada di sini.
 */

export const CV_DATA = {
  // 1. IDENTITAS UTAMA
  profile: {
    name: "NAMA LENGKAP LU",          // Contoh: "Yazid Rahman"
    handle: "@username_lu",           // Contoh: "@yaz.dev"
    role: "Creative Developer & Visual Storyteller",
    tagline: "Merancang produk web & animasi prosedural yang nggak cuma jalan, tapi berkarakter.",
    statusText: "AVAILABLE FOR PROJECTS",
    location: "Indonesia (UTC+7)",
    // Taruh file foto lu di folder `assets/` lalu ganti path di bawah ini.
    avatarUrl: "./assets/avatar-placeholder.svg",
    avatarAlt: "Foto Profil",
    email: "email.lu@domain.com",
    marqueeItems: [
      "CREATIVE DEVELOPER",
      "PROCEDURAL ANIMATION",
      "WENING UNIVERSE",
      "INTERACTIVE WEB",
      "AVAILABLE FOR COLLABORATION"
    ]
  },

  // 2. SLIDE CUPLIKAN PENDEK 9:16 (VERTICAL CLIP DECK DI HERO)
  // ambientColor: warna aura background yang otomatis berubah mengikuti slide aktif
  clips: [
    {
      id: "clip-nalar",
      series: "NALAR // EP.15",
      title: "Kenapa WiFi Tembus Tembok?",
      caption: "Visual explainer sains & teknologi dengan animasi prosedural.",
      videoUrl: "./assets/clips/nalar_clip.mp4",
      ambientColor: "rgba(226, 194, 117, 0.28)", // Champagne Gold
      accentHex: "#E2C275",
      tag: "EXPLAINER"
    },
    {
      id: "clip-ruangrindu",
      series: "RUANG RINDU // EP.15",
      title: "Kota Wening — Alek & Juli",
      caption: "Komedi romantis abstrak 3D low-poly yang dibangun dari kode.",
      videoUrl: "./assets/clips/ruangrindu_clip.mp4",
      ambientColor: "rgba(200, 109, 81, 0.28)", // Warm Terracotta
      accentHex: "#C86D51",
      tag: "3D LOW-POLY"
    },
    {
      id: "clip-arsipkelam",
      series: "ARSIP KELAM // FILE 022",
      title: "Shadow-Puppet Horror",
      caption: "Animasi horor siluet 2.5D dengan pencahayaan atmosferik per frame.",
      videoUrl: "./assets/clips/arsipkelam_clip.mp4",
      ambientColor: "rgba(155, 72, 72, 0.30)", // Deep Crimson
      accentHex: "#D16666",
      tag: "2.5D HORROR"
    },
    {
      id: "clip-sekretech",
      series: "SEKRE TECH // EP.02",
      title: "IT Cyber Community",
      caption: "Serial edukasi teknologi bergaya 2.5D indie-comic cutout.",
      videoUrl: "./assets/clips/sekretech_clip.mp4",
      ambientColor: "rgba(116, 152, 168, 0.28)", // Slate Mist Blue
      accentHex: "#7498A8",
      tag: "TECH EDU"
    }
  ],

  // 3. TENTANG LU (MANIFESTO / BIO SINGKAT)
  about: {
    headline: "Gua nggak bikin web atau konten yang kelihatan kayak template sejuta umat.",
    paragraphs: [
      "Ganti paragraf ini dengan cerita singkat tentang siapa lu, apa fokus utama lu sekarang, dan kenapa lu suka ngerjain gabungan antara kode dan visual.",
      "Paragraf kedua bisa lu isi dengan pendekatan kerja lu—misalnya bagaimana lu membangun sistem animasi, web interaktif, atau produk digital yang punya identitas kuat."
    ],
    quickStats: [
      { label: "FOKUS", value: "Creative Tech & Motion" },
      { label: "UNIVERSE", value: "4 Serial Aktif" },
      { label: "BASE", value: "Indonesia / Remote" },
      { label: "PENDEKATAN", value: "Anti-Template" }
    ]
  },

  // 4. SKILL CHIPS (ARENA GRAVITASI INTERAKTIF)
  // tone: "gold" | "obsidian" | "ivory" | "terracotta"
  gravitySkills: [
    { label: "JavaScript / TS", tone: "gold" },
    { label: "HTML5 & CSS3", tone: "obsidian" },
    { label: "Procedural Motion", tone: "ivory" },
    { label: "Three.js / WebGL", tone: "terracotta" },
    { label: "FFmpeg Pipeline", tone: "obsidian" },
    { label: "React / Next.js", tone: "ivory" },
    { label: "UI/UX Systems", tone: "gold" },
    { label: "Python", tone: "ivory" },
    { label: "Git & CI/CD", tone: "obsidian" },
    { label: "Storyboarding", tone: "terracotta" },
    { label: "Canvas 2D", tone: "ivory" },
    { label: "Problem Solving", tone: "gold" }
  ],

  // 5. SELECTED WORKS / PROJECT PILIHAN
  projects: [
    {
      id: "proj-01",
      year: "2026",
      title: "Project Unggulan Pertama",
      category: "Interactive Web / Product",
      summary: "Deskripsi singkat 1-2 kalimat tentang apa yang lu bangun dan masalah apa yang diselesain.",
      description: "Penjelasan lebih detail buat muncul di modal saat project diklik. Ceritain tantangan teknis, solusi yang lu ambil, dan hasil akhirnya.",
      role: "Lead Developer & Designer",
      stack: ["JavaScript", "Canvas API", "CSS Grid"],
      metrics: "10k+ Monthly Users • 99 Lighthouse Score",
      imageUrl: "./assets/project-placeholder-1.svg",
      liveUrl: "https://github.com/username-lu",
      repoUrl: "https://github.com/username-lu"
    },
    {
      id: "proj-02",
      year: "2025",
      title: "Eksperimen Visual / Tooling",
      category: "Creative Coding / Pipeline",
      summary: "Tool atau eksperimen interaktif yang nunjukin sisi kreatif sekaligus skill teknis lu.",
      description: "Ceritain arsitektur atau trik unik di balik project ini. Cocok buat nunjukin cara lu mikir sebagai engineer atau kreator.",
      role: "Solo Creator",
      stack: ["TypeScript", "WebGL", "Node.js"],
      metrics: "Open Source • Automated Render Pipeline",
      imageUrl: "./assets/project-placeholder-2.svg",
      liveUrl: "https://github.com/username-lu",
      repoUrl: "https://github.com/username-lu"
    },
    {
      id: "proj-03",
      year: "2024",
      title: "Sistem Aplikasi Fullstack",
      category: "Fullstack / Dashboard",
      summary: "Platform manajemen atau aplikasi nyata yang pernah lu kerjain untuk klien atau komunitas.",
      description: "Jelasin dampak bisnis/komunitas dari project ini—misalnya mempercepat workflow 3x lipat atau dipakai aktif oleh tim.",
      role: "Fullstack Engineer",
      stack: ["React", "PostgreSQL", "Tailwind"],
      metrics: "3x Faster Workflow • Production Ready",
      imageUrl: "./assets/project-placeholder-3.svg",
      liveUrl: "https://github.com/username-lu",
      repoUrl: "https://github.com/username-lu"
    }
  ],

  // 6. CARA KERJA / PILLARS (SECTION 03 / HOW I WORK)
  workflow: [
    {
      index: "01",
      title: "Build Without Bloat",
      tag: "ENGINEERING",
      description: "Bikin produk web yang ringan, cepat, dan terstruktur rapi tanpa ketergantungan library yang nggak perlu."
    },
    {
      index: "02",
      title: "Motion With Purpose",
      tag: "INTERACTION",
      description: "Setiap animasi dan transisi punya fungsi taktil yang bikin user betah eksplorasi, bukan sekadar rame."
    },
    {
      index: "03",
      title: "Ship & Iterate",
      tag: "DELIVERY",
      description: "Fokus dari ide mentah sampai live di production—rapi di kode, jelas di hasil, gampang dikembangkan lagi."
    }
  ],

  // 7. PENGALAMAN, ORGANISASI & PENDIDIKAN (LOG TIMELINE)
  // type: "WORK" | "ORG" | "EDU"
  experience: [
    {
      period: "2025 — SEKARANG",
      role: "Creative / Fullstack Developer",
      place: "Nama Perusahaan / Studio / Freelance",
      type: "WORK",
      highlights: [
        "Membangun interface web interaktif dengan performa tinggi dan animasi halus.",
        "Merancang pipeline produksi konten visual berbasis kode."
      ]
    },
    {
      period: "2024 — SEKARANG",
      role: "Pengurus / Divisi Kreatif & Teknologi",
      place: "IT Cyber Community (ITC) Universitas Pamulang",
      type: "ORG",
      highlights: [
        "Menginisiasi project kolaborasi web & konten teknologi untuk komunitas.",
        "Membantu koordinasi workshop dan pengembangan anggota baru."
      ]
    },
    {
      period: "2023 — 2025",
      role: "Frontend Engineer",
      place: "Nama Startup / Komunitas Tech",
      type: "WORK",
      highlights: [
        "Mengembangkan fitur utama aplikasi web dari desain hingga deployment.",
        "Optimasi loading speed dan aksesibilitas."
      ]
    },
    {
      period: "2021 — 2025",
      role: "S1 Teknik Informatika / Jurusan Lu",
      place: "Nama Universitas Lu",
      type: "EDU",
      highlights: [
        "Aktif di komunitas IT & mengerjakan berbagai project kolaborasi."
      ]
    }
  ],

  // 8. LINK SOSIAL & KONTAK
  socials: [
    { label: "GitHub", url: "https://github.com/username-lu", handle: "/username-lu" },
    { label: "LinkedIn", url: "https://linkedin.com/in/username-lu", handle: "/in/username-lu" },
    { label: "Instagram", url: "https://instagram.com/username-lu", handle: "@username-lu" },
    { label: "X / Twitter", url: "https://x.com/username-lu", handle: "@username-lu" }
  ]
};
