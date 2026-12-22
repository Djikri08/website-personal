// ===== EDIT DATA PORTOFOLIO DI SINI =====
const PORTFOLIO = {
  name: "Djikri Ferdiyansyah",
  brand: "Djikri.",
  roles: ["Web Developer", "Programmer", "Frontend Developer"],
  location: "Serang, Banten, Indonesia",
  tagline: "Saya tertarik pada teknologi informasi, pengembangan website, pemrograman, dan sistem informasi.",
  about: "Saya merupakan individu yang memiliki ketertarikan dalam bidang teknologi informasi, pengembangan website, pemrograman, dan sistem informasi. Saya senang membangun website yang rapi, cepat, dan nyaman digunakan, serta terus belajar teknologi baru.",
  photo: "assets/images/profile/profile.jpeg",
  cv: "assets/documents/cv.pdf",
  info: { "Nama": "Djikri Ferdiyansyah", "Domisili": "Serang, Banten", "Profesi": "Web Developer / Programmer", "Email": "djikri48@Gmail.com" },
  interests: ["Web Development", "Pemrograman", "Sistem Informasi", "UI/UX"],
  social: {
    email: "djikri48@Gmail.com",
    whatsapp: "6285930475131",   // format 62xxxxxxxxxx tanpa +
    github: "https://github.com/Djikri08",
    instagram: "https://instagram.com/_frdynsyh28",
    linkedin: "https://www.linkedin.com/in/djikri-ferdiyansyah"
  },
  skills: {
    "Frontend Development": [["HTML5", 90], ["CSS3", 85], ["JavaScript", 80], ["Bootstrap", 85]],
    "Backend Development": [["PHP", 75], ["Node.js", 60]],
    "Database Management": [["MySQL", 75]],
    "Programming Language": [["JavaScript", 80], ["PHP", 75], ["Python", 60]],
    "Tools & Technologies": [["Git & GitHub", 80], ["VS Code", 90], ["Figma", 60]]
  },
  education: [
    { school: "Universitas Serang Raya", level: "S1", major: "Teknik Informatika", start: 2022, end: "Sekarang" },
    { school: "MAN 1 Kota Serang", level: "SMA/SMK", major: "Jurusan IPS", start: 2019, end: 2022 },
    { school: "MTs Al- Fathaniyah", level: "SMP/MTS", major: "", start: 2016, end: 2019 }
  ],
  experience: [
    { role: "E-government (Magang)", place: "Dinas Komunikasi dan Informatika Kota Serang", period: "2024", desc: "Redesain dan merawat fitur website Kota Serang." },
    { role: "Ketua Divisi", place: "Himpunan Teknik Informatika", period: "2024 - 2025", desc: "Mengelola dan mengkordinir kegiatan dari setiap Divisi." },
    { role: "Anggota Organisasi", place: "Himpunan Teknik Informatika", period: "2022 - 2024", desc: "Mengelola kegiatan dan sumber daya manusia(SDM) organisasi." }
  ],
  projects: [
    { id: "web-sekolah", name: "Website Sekolah", image: "assets/images/projects/project_1.png", gallery: [
    "assets/images/projects/project_1.png",
    "assets/images/projects/Project1.png",
    "assets/images/projects/project_2.png"
  ], desc: "Website Sistem Pendukung Keputusan Penilaian Kompetensi Guru .", long: "Ini adalah halaman login dari SI AJEN, website yang saya bangun sebagai proyek skripsi. Sistemnya membantu sekolah menilai dan meranking kompetensi guru secara objektif, menggunakan metode Multi-Attribute Utility Theory (MAUT)", tech: ["HTML", "CSS", "JavaScript"], demo: "#", github: "https://github.com/username/web-sekolah" },
    { id: "apk-ingatin", name: "aplikasi ingatin", image: "assets/images/projects/project2_1.png",gallery: [
    "assets/images/projects/project2_1.png",
    "assets/images/projects/project2.png",
    "assets/images/projects/project2_2.png"
  ], desc: "Aplikasi pengingat tugas .", long: "Ingatin adalah aplikasi Android yang saya buat sebagai proyek tugas kuliah untuk membantu mahasiswa mengelola kesibukan akademiknya biar hidup lebih tenang. Di dalamnya ada fitur pencatatan tugas, jadwal mata kuliah, dan notifikasi pengingat yang muncul ketika deadline tugas sudah mendekat, jadi tidak ada lagi tugas yang terlewat. Tampilan halaman login-nya saya buat simpel dan bersih dengan warna biru tua yang kalem, lengkap dengan form email dan password serta tombol daftar untuk pengguna baru. Aplikasi ini saya uji langsung menggunakan emulator Pixel 9a di Android Studio.", tech: ["AndroidStudio","PHP", "JavaScript"], demo: "#", github: "https://github.com/username/toko-online" },
    { id: "web-sembako", name: "website kasir toko sembako", image: "assets/images/projects/project3_1.png",gallery: [
    "assets/images/projects/project3_1.png",
    "assets/images/projects/project3.png",
    "assets/images/projects/project3_2.png"
  ], desc: "website toko sembako.", long: "WARUNGKU adalah website kasir dan pengelolaan stok warung sembako yang saya bangun sebagai proyek mandiri. Fitur utamanya meliputi kasir (POS) dengan pencarian barang dan scan barcode, manajemen data barang, kategori, dan stok, riwayat serta laporan penjualan dan keuangan, hingga pengelolaan data karyawan. Dashboard-nya menampilkan ringkasan penjualan harian, grafik, dan peringatan otomatis untuk barang yang stoknya menipis. Sistem ini punya dua peran pengguna, yaitu admin dan kasir, dengan tampilan bernuansa hijau yang bersih dan mudah dipakai.", tech: ["PHP", "MySQL"], demo: "#", github: "https://github.com/username/absensi" },
    { id: "revora-automotive", name: "REVORA Automotive", image: "assets/images/projects/revora1.png", gallery: [
    "assets/images/projects/revora1.png",
    "assets/images/projects/revora2.png"
  ], desc: "Website company profile dan CMS untuk bengkel restorasi mobil klasik dan modern.", long: "REVORA Automotive adalah website company profile yang dilengkapi dashboard admin (CMS) untuk bengkel restorasi otomotif premium. Pengunjung dapat menjelajahi layanan, portofolio proyek restorasi dengan dokumentasi sebelum dan sesudah, profil tim, serta mengajukan konsultasi dan estimasi secara online. Admin dapat mengelola seluruh konten dari dashboard, mulai dari layanan, proyek, tim, artikel, hingga pesan dan konsultasi yang masuk. Website tersedia dalam Bahasa Indonesia dan English, dengan mode terang dan gelap.", tech: ["PHP 8.4", "MySQL / MariaDB", "PDO", "HTML5", "CSS3", "JavaScript", "Bootstrap 5"], demo: "#", github: "https://github.com/username/revora-automotive" },
  ],
  certificates: [
    { name: "Web Development", issuer: "BNSP", year: 2026, image: "assets/images/certificates/cert1.jpg", link: "assets/images/certificates/cert1.jpg" },
    { name: "Kuliah Kerja Praktek", issuer: "DISKOMINFO", year: 2024, image: "assets/images/certificates/sertif.jpeg", link: "assets/images/certificates/sertif.jpeg" },
    { name: "Intro to Data Analytics", issuer: "REVOU Mini Course", year: 2026, image: "assets/images/certificates/sertif2.jpg", link: "assets/images/certificates/sertif2.jpg" },
    
  ]
};
