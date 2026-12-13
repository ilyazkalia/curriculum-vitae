/**
 * ============================================================================
 * PUSAT DATA WEB CV — ILYAZ KALIA
 * ============================================================================
 * Semua teks, foto, cuplikan video, project, pengalaman, dan kontak ada di sini.
 */

export const CV_DATA = {
  // 1. IDENTITAS UTAMA
  profile: {
    name: "Ilyaz Kalia",
    handle: "@ilyazkalia",
    role: "AI Creative Developer & Media Producer",
    tagline:
      "Mengembangkan website berbasis AI dan animasi prosedural yang memadukan kode, visual, dan pesan yang sampai ke audiens.",
    statusText: "AVAILABLE FOR PROJECTS",
    location: "Tangerang, Indonesia (UTC+7)",
    // Nanti pas di rumah, taruh foto profil di folder `assets/` lalu ganti path di bawah ini:
    avatarUrl: "./assets/avatar-placeholder.svg",
    avatarAlt: "Foto Profil Ilyaz Kalia",
    email: "ilyazkalia02@gmail.com",
    // Isi nomor WA format internasional tanpa '+' (contoh: "6281234567890") agar tombol WhatsApp otomatis muncul
    whatsappNumber: "6281310924253",
    whatsappMessage: "Halo Ilyaz, saya melihat Web CV Anda dan tertarik untuk berdiskusi.",
    marqueeItems: [
      "AI CREATIVE DEVELOPER",
      "PROCEDURAL ANIMATION",
      "WENING UNIVERSE",
      "EDUCATIONAL MEDIA",
      "AVAILABLE FOR COLLABORATION"
    ]
  },

  // 2. SLIDE CUPLIKAN PENDEK 9:16 (VERTICAL CLIP DECK DI HERO)
  clips: [
    {
      id: "clip-nalar",
      series: "NALAR // EP.15",
      title: "Kenapa WiFi Tembus Tembok?",
      caption: "Visual explainer sains & teknologi dengan animasi prosedural.",
      videoUrl: "./assets/clips/nalar_clip.mp4",
      ambientColor: "rgba(226, 194, 117, 0.28)",
      accentHex: "#E2C275",
      tag: "EXPLAINER"
    },
    {
      id: "clip-ruangrindu",
      series: "RUANG RINDU // EP.15",
      title: "Kota Wening — Alek & Juli",
      caption: "Komedi romantis abstrak 3D low-poly yang dibangun dari kode.",
      videoUrl: "./assets/clips/ruangrindu_clip.mp4",
      ambientColor: "rgba(200, 109, 81, 0.28)",
      accentHex: "#C86D51",
      tag: "3D LOW-POLY"
    },
    {
      id: "clip-arsipkelam",
      series: "ARSIP KELAM // FILE 022",
      title: "Shadow-Puppet Horror",
      caption: "Animasi horor siluet 2.5D dengan pencahayaan atmosferik per frame.",
      videoUrl: "./assets/clips/arsipkelam_clip.mp4",
      ambientColor: "rgba(155, 72, 72, 0.30)",
      accentHex: "#D16666",
      tag: "2.5D HORROR"
    },
    {
      id: "clip-sekretech",
      series: "SEKRE TECH // EP.02",
      title: "IT Cyber Community",
      caption: "Serial edukasi teknologi bergaya 2.5D indie-comic cutout.",
      videoUrl: "./assets/clips/sekretech_clip.mp4",
      ambientColor: "rgba(116, 152, 168, 0.28)",
      accentHex: "#7498A8",
      tag: "TECH EDU"
    }
  ],

  // 3. TENTANG SAYA (MANIFESTO)
  about: {
    headline: "Berawal dari rasa penasaran, sekarang jadi kebiasaan belajar setiap hari.",
    paragraphs: [
      "Saya menggabungkan website AI dan animasi prosedural bukan sekadar mengikuti tren, tetapi karena memang menikmati proses eksplorasi dan belajar hal baru setiap hari.",
      "Bagi saya, hal terpenting dari sebuah karya adalah pesannya sampai. Lewat proyek edukasi seperti NALAR, tujuannya sederhana: membuat topik yang terdengar rumit menjadi lebih ringan dipahami dan bermanfaat untuk teman-teman di media sosial."
    ],
    quickStats: [
      { label: "FOKUS", value: "Creative AI & Motion" },
      { label: "KARYA AKTIF", value: "Wening Universe" },
      { label: "DOMISILI", value: "Tangerang, ID" },
      { label: "PRINSIP", value: "Kejelasan Pesan" }
    ]
  },

  // 4. SKILL CHIPS (ARENA GRAVITASI — SESUAI STACK NYATA GRAVITY)
  // tone: "gold" | "obsidian" | "ivory" | "terracotta"
  gravitySkills: [
    { label: "JavaScript", tone: "gold" },
    { label: "HTML5 & CSS3", tone: "obsidian" },
    { label: "Python", tone: "ivory" },
    { label: "Three.js / WebGL", tone: "terracotta" },
    { label: "Canvas 2D", tone: "obsidian" },
    { label: "FFmpeg", tone: "ivory" },
    { label: "Procedural Motion", tone: "gold" },
    { label: "AI Workflows", tone: "ivory" },
    { label: "Storyboarding", tone: "obsidian" },
    { label: "VO Direction", tone: "terracotta" },
    { label: "UI/UX Systems", tone: "ivory" },
    { label: "Git & GitHub", tone: "gold" }
  ],

  // 5. SELECTED WORKS / KARYA PILIHAN
  projects: [
    {
      id: "proj-nalar",
      year: "2026",
      title: "NALAR",
      category: "Educational Animation • Wening Universe",
      summary:
        "Serial edukasi visual yang membahas sains, teknologi, dan fenomena sehari-hari agar mudah dicerna di media sosial.",
      description:
        "NALAR adalah serial edukasi visual yang dirancang untuk menjawab rasa ingin tahu seputar sains dan teknologi secara ringkas. Diproduksi dengan riset naskah terstruktur, pengarahan voice-over AI, dan animasi prosedural berbasis kode agar pesan edukasinya tersampaikan dengan jelas.",
      role: "Creator & Technical Producer",
      stack: ["JavaScript", "Canvas 2D", "FFmpeg", "AI Voice-Over"],
      metrics: "Serial Edukasi Aktif • Format Vertikal 9:16",
      imageUrl: "./assets/thumb-nalar.jpg",
      primaryLabel: "INSTAGRAM ↗",
      liveUrl: "https://www.instagram.com/nalar.wening",
      secondaryLabel: "TIKTOK ↗",
      repoUrl: "https://www.tiktok.com/@nalar.wening"
    },
    {
      id: "proj-ruangrindu",
      year: "2026",
      title: "Ruang Rindu",
      category: "3D Low-Poly Comedy • Wening Universe",
      summary:
        "Serial komedi romantis abstrak 3D low-poly berlatar Kota Wening tentang keseharian Alek dan Juli.",
      description:
        "Ruang Rindu memadukan penulisan dialog yang ringan dengan visual 3D low-poly prosedural yang dibangun dari kode. Mulai dari tata panggung, pergerakan kamera, ekspresi karakter, hingga sinkronisasi audio dirakit secara terprogram.",
      role: "Creator, Writer & 3D Coder",
      stack: ["Three.js", "JavaScript", "FFmpeg", "Procedural Rigging"],
      metrics: "15+ Episode • 3D Code-Driven Animation",
      imageUrl: "./assets/thumb-ruangrindu.jpg",
      primaryLabel: "INSTAGRAM ↗",
      liveUrl: "https://www.instagram.com/ruangrindu.wening",
      secondaryLabel: "TIKTOK ↗",
      repoUrl: "https://www.tiktok.com/@ruangrindu.wening"
    },
    {
      id: "proj-arsipkelam",
      year: "2026",
      title: "Arsip Kelam",
      category: "2.5D Shadow-Puppet Horror • Wening Universe",
      summary:
        "Serial horor atmosferik bergaya siluet 2.5D dengan tata cahaya dramatis dan panggung berdimensi kedalaman.",
      description:
        "Arsip Kelam mengeksplorasi penceritaan horor melalui gaya wayang bayangan 2.5D. Seluruh panggung Z-depth, animasi sendi karakter, pencahayaan per frame, dan atmosfer suara dibangun langsung lewat kode hingga ekspor video vertikal.",
      role: "Creator & Pipeline Developer",
      stack: ["JavaScript", "2.5D Canvas", "FFmpeg", "Sound Design"],
      metrics: "22+ File Episode • 2.5D Shadow-Puppet Engine",
      imageUrl: "./assets/thumb-arsipkelam.jpg",
      primaryLabel: "INSTAGRAM ↗",
      liveUrl: "https://www.instagram.com/arsipkelams",
      secondaryLabel: "TIKTOK ↗",
      repoUrl: "https://www.tiktok.com/@arsipkelam_"
    }
  ],

  // 6. PENDEKATAN KERJA (SECTION 03 / HOW I WORK)
  workflow: [
    {
      index: "01",
      title: "Build Without Bloat",
      tag: "ENGINEERING",
      description:
        "Merancang website yang ringan, cepat, dan terstruktur rapi tanpa ketergantungan library yang tidak perlu."
    },
    {
      index: "02",
      title: "Motion With Purpose",
      tag: "INTERACTION",
      description:
        "Setiap animasi dan transisi dibuat memiliki fungsi visual yang memperjelas cerita, bukan sekadar hiasan."
    },
    {
      index: "03",
      title: "Message First",
      tag: "STORYTELLING",
      description:
        "Teknologi dan AI hanyalah alat; fokus utamanya tetap memastikan pesan karya tersampaikan dengan jelas ke audiens."
    }
  ],

  // 7. PENGALAMAN, ORGANISASI & PENDIDIKAN (LOG TIMELINE)
  // type: "WORK" | "ORG" | "EDU"
  experience: [
    {
      period: "AGS 2023 — SEKARANG",
      role: "Staff",
      place: "FajarJayaStorindo",
      type: "WORK",
      highlights: [
        "Bergabung sejak 6 Agustus 2023 dan aktif menjalankan tanggung jawab sebagai Staff hingga saat ini."
      ]
    },
    {
      period: "2021 — 2024",
      role: "Kepala Departemen (2023–2024) • Anggota (2021–2024)",
      place: "IT Cyber Community (ITC)",
      type: "ORG",
      highlights: [
        "Mengelola seluruh divisi di bawah departemen dan mengoordinasikan para kepala divisi dalam menjalankan program kerja.",
        "Aktif berkontribusi sejak 2021 hingga estafet kepengurusan diserahkan kepada generasi berikutnya pada tahun 2024."
      ]
    },
    {
      period: "LULUS 2021",
      role: "Sekolah Menengah Atas (SMA)",
      place: "SMAN 17 Kabupaten Tangerang",
      type: "EDU",
      highlights: [
        "Menyelesaikan pendidikan menengah atas pada tahun 2021."
      ]
    }
  ],

  // 8. LINK SOSIAL & KONTAK
  socials: [
    { label: "GitHub", url: "https://github.com/ilyazkalia", handle: "/ilyazkalia" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/ilyaz-kalia-199b08157", handle: "/in/ilyaz-kalia" },
    { label: "Instagram", url: "https://www.instagram.com/yaz_kalia", handle: "@yaz_kalia" },
    { label: "TikTok", url: "https://www.tiktok.com/@ilyazkalia", handle: "@ilyazkalia" }
  ]
};
