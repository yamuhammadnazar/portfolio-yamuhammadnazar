import React, { useState, useEffect } from 'react';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('kuliah');
  const [scrollProgress, setScrollProgress] = useState(0);

  // Menghitung persentase progress gulir halaman untuk Scroll Progress Bar
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const currentScroll = window.scrollY;
      setScrollProgress((currentScroll / totalScroll) * 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-slate-950 text-slate-100 antialiased selection:bg-teal-500 selection:text-slate-950 min-h-screen flex flex-col md:flex-row relative overflow-x-hidden font-sans">
      
      {/* Scroll Progress Bar di paling atas layar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-teal-400 to-emerald-400 z-[100] transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      ></div>

      {/* Background Ambient Glow & Professional Grid Pattern */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"></div>

      {/* Top Header untuk Toggle Sidebar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl px-6 h-16 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-slate-300 hover:text-teal-400 focus:outline-none p-2 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-teal-500/50 transition duration-200 shadow-sm"
            title="Toggle Sidebar"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {sidebarOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          <a href="#" className="font-bold text-xl tracking-wider text-teal-400 flex items-center gap-1.5">
            yamuhammadnazar<span className="text-white">.dev</span>
          </a>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-xs font-mono text-teal-300 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
          Ready for Opportunities
        </div>
      </header>

      {/* Sidebar */}
      <aside className={`fixed top-16 bottom-0 left-0 z-40 w-72 bg-slate-950/95 backdrop-blur-2xl border-r border-slate-800/80 p-8 flex flex-col justify-between transition-transform duration-300 ease-in-out shadow-2xl ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-6">Menu Navigasi</div>
          <nav className="flex flex-col space-y-4 text-sm font-medium text-slate-400">
            <a href="#about" onClick={() => setSidebarOpen(false)} className="hover:text-teal-400 hover:translate-x-1.5 transition duration-200 flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xs">01.</span> Tentang Saya
            </a>
            <a href="#education" onClick={() => setSidebarOpen(false)} className="hover:text-teal-400 hover:translate-x-1.5 transition duration-200 flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xs">02.</span> Pendidikan
            </a>
            <a href="#experience" onClick={() => setSidebarOpen(false)} className="hover:text-teal-400 hover:translate-x-1.5 transition duration-200 flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xs">03.</span> Pengalaman
            </a>
            <a href="#organization" onClick={() => setSidebarOpen(false)} className="hover:text-teal-400 hover:translate-x-1.5 transition duration-200 flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xs">04.</span> Organisasi
            </a>
            <a href="#skills" onClick={() => setSidebarOpen(false)} className="hover:text-teal-400 hover:translate-x-1.5 transition duration-200 flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xs">05.</span> Keahlian
            </a>
            <a href="#projects" onClick={() => setSidebarOpen(false)} className="hover:text-teal-400 hover:translate-x-1.5 transition duration-200 flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xs">06.</span> Proyek
            </a>
            <a href="#contact" onClick={() => setSidebarOpen(false)} className="hover:text-teal-400 hover:translate-x-1.5 transition duration-200 flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xs">07.</span> Kontak
            </a>
          </nav>
        </div>

        <div className="text-xs text-slate-500 pt-6 border-t border-slate-900">
          <p>Based in West Kalimantan</p>
          <p className="mt-1 font-mono">&copy; 2026 Ya' Muhammad Nazar</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={`flex-1 flex flex-col min-h-screen pt-16 transition-all duration-300 ease-in-out ${sidebarOpen ? 'md:ml-72' : 'md:ml-0'}`}>

        {/* Hero Section */}
        <section className="min-h-[90vh] flex items-center px-6 md:px-16 py-20 relative animate-fadeIn">
          <div className="max-w-4xl text-left z-10">
            <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold tracking-wide uppercase mb-6 border border-teal-500/30 shadow-sm shadow-teal-500/10 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping"></span>
              Informatics Engineering & Web Developer
            </div>
            
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
              Halo, saya <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-400 to-teal-200 whitespace-nowrap">Ya' Muhammad Nazar.</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed max-w-2xl font-normal">
              Berpengalaman membangun aplikasi web fungsional menggunakan PHP, Laravel, React, serta merancang antarmuka pengguna yang bersih dan intuitif.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-start">
              <a href="#projects" className="px-8 py-4 rounded-xl bg-teal-500 text-slate-950 font-bold hover:bg-teal-400 transition-all duration-300 text-center shadow-lg shadow-teal-500/25 hover:-translate-y-1 hover:scale-[1.02]">
                Lihat Proyek Pilihan
              </a>
              <a href="#contact" className="px-8 py-4 rounded-xl bg-slate-900/90 text-slate-200 font-bold hover:bg-slate-800 transition-all duration-300 text-center border border-slate-800 hover:border-slate-700 shadow-sm hover:-translate-y-1">
                Hubungi Saya
              </a>
            </div>
          </div>
        </section>

        {/* About Section dengan Efek Slide-up */}
        <section id="about" className="py-24 px-6 md:px-16 bg-slate-900/30 relative border-t border-slate-800/40 transition-all duration-700 hover:bg-slate-900/50">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xl">01.</span> Tentang Saya
            </h2>
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-2 text-slate-300 leading-relaxed space-y-4 text-base md:text-lg">
                <p>
                  Saya memiliki latar belakang pendidikan Teknik Informatika dengan ketertarikan mendalam pada teknologi informasi, pengembangan perangkat lunak, dan pemecahan masalah.
                </p>
                <p>
                  Terbiasa merancang dan mengembangkan sistem dari tahap perencanaan hingga deployment. Pengalaman organisasi dan magang turut mengasah kemampuan komunikasi, kerja sama tim, koordinasi, serta tanggung jawab profesional.
                </p>
              </div>
              <div className="bg-gradient-to-b from-slate-900 to-slate-950 p-8 rounded-3xl border border-slate-800/80 text-center shadow-2xl relative overflow-hidden group hover:border-teal-500/50 hover:scale-[1.03] transition-all duration-300">
                <div className="absolute inset-0 bg-teal-500/5 opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none"></div>
                <div className="w-24 h-24 bg-teal-500/10 text-teal-400 border border-teal-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl font-black font-mono shadow-inner group-hover:rotate-6 transition duration-300">
                  YN
                </div>
                <h3 className="font-bold text-white text-lg">Ya' Muhammad Nazar</h3>
                <p className="text-xs text-teal-400 font-mono mt-1">Full-Stack Dev & Designer</p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Stats Section (Achievement Badges Style dengan Hover Efek 3D) */}
        <section className="py-16 px-6 md:px-16 bg-slate-950 border-y border-slate-800/80">
          <div className="max-w-4xl grid sm:grid-cols-2 gap-4">
            
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 flex items-center gap-5 shadow-xl group">
              <div className="text-3xl md:text-4xl font-black text-teal-400 font-mono group-hover:scale-110 transition duration-300 min-w-[90px]">
                3.75
              </div>
              <div>
                <div className="text-xs text-teal-300 font-mono uppercase tracking-wider font-semibold">Prestasi Akademik</div>
                <div className="text-sm text-slate-300 font-medium mt-0.5">IPK S1 Teknik Informatika</div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 flex items-center gap-5 shadow-xl group">
              <div className="text-3xl md:text-4xl font-black text-teal-400 font-mono group-hover:scale-110 transition duration-300 min-w-[90px]">
                1+
              </div>
              <div>
                <div className="text-xs text-teal-300 font-mono uppercase tracking-wider font-semibold">Karier & Magang</div>
                <div className="text-sm text-slate-300 font-medium mt-0.5">Tahun Pengalaman Profesional</div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 flex items-center gap-5 shadow-xl group">
              <div className="text-3xl md:text-4xl font-black text-teal-400 font-mono group-hover:scale-110 transition duration-300 min-w-[90px]">
                5+
              </div>
              <div>
                <div className="text-xs text-teal-300 font-mono uppercase tracking-wider font-semibold">Portofolio</div>
                <div className="text-sm text-slate-300 font-medium mt-0.5">Proyek & Sistem Web Selesai</div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 flex items-center gap-5 shadow-xl group">
              <div className="text-3xl md:text-4xl font-black text-teal-400 font-mono group-hover:scale-110 transition duration-300 min-w-[90px]">
                4+
              </div>
              <div>
                <div className="text-xs text-teal-300 font-mono uppercase tracking-wider font-semibold">Kepemimpinan</div>
                <div className="text-sm text-slate-300 font-medium mt-0.5">Pengalaman Organisasi & Panitia</div>
              </div>
            </div>

          </div>
        </section>

{/* Education Section */}
        <section id="education" className="py-24 px-6 md:px-16 border-b border-slate-800/40">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-10 flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xl">02.</span> Riwayat Pendidikan
            </h2>
            
            <div className="relative pl-8 space-y-12">
              {/* Garis Vertikal Utama */}
              <div className="absolute left-[7px] top-3 bottom-3 w-0.5 bg-teal-500/30"></div>

              {/* Item 1: S1 */}
              <div className="relative group">
                <div className="absolute -left-8 top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-teal-400 group-hover:bg-teal-400 group-hover:scale-125 transition duration-200 z-10 shadow-sm"></div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono text-teal-400 font-semibold uppercase tracking-wider">Strata 1 (S1)</span>
                  <span className="px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-bold font-mono">
                    IPK: 3.75 / 4.00
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mt-1">Teknik Informatika</h3>
                <p className="text-sm text-teal-300 font-medium mt-0.5">Universitas Muhammadiyah Pontianak</p>
                <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                  Fokus mempelajari pengembangan perangkat lunak, algoritma, pemrograman web, manajemen basis data, serta perancangan sistem pendukung keputusan (SPK).
                </p>
              </div>

              {/* Item 2: SMA */}
              <div className="relative group">
                <div className="absolute -left-8 top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-teal-400 group-hover:bg-teal-400 group-hover:scale-125 transition duration-200 z-10 shadow-sm"></div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono text-teal-400 font-semibold uppercase tracking-wider">Sekolah Menengah Atas (SMA)</span>
                </div>
                <h3 className="text-xl font-bold text-white mt-1">Jurusan Ilmu Pengetahuan Alam (IPA)</h3>
                <p className="text-sm text-teal-300 font-medium mt-0.5">SMA Negeri 1 Ngabang</p>
                <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                  Menempuh pendidikan dengan fokus peminatan Ilmu Pengetahuan Alam, membangun dasar logika, analisis sains, dan pemecahan masalah yang kuat.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Experience Section (Riwayat Pekerjaan & Magang dengan Efek Hover Halus) */}
        <section id="experience" className="py-24 px-6 md:px-16 bg-slate-900/30 border-b border-slate-800/40">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-10 flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xl">03.</span> Riwayat Pekerjaan & Magang
            </h2>
            
            <div className="space-y-6">
              
              <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 md:p-8 hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 shadow-xl relative overflow-hidden">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-white">Pengelola Fasilitas Umum Rutan Kelas IIA Pontianak</h3>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/25 inline-block mt-2 font-semibold">
                      Magang &bull; Kementerian Imigrasi dan Pemasyarakatan
                    </span>
                  </div>
                  <span className="text-xs font-mono text-teal-300 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                    Nov 2025 - Saat ini
                  </span>
                </div>
                <p className="text-xs text-slate-400 mb-3 font-mono">Pontianak Tenggara, Kalimantan Barat &bull; Di lokasi</p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Mengelola dan mengoptimalkan penataan fasilitas umum di lingkungan Rutan Kelas IIA Pontianak guna mendukung kenyamanan dan ketertiban operasional fasilitas pemasyarakatan.
                </p>
              </div>

              <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 md:p-8 hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 shadow-xl relative overflow-hidden">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-white">Social Media Manager (Personal Project) | 404TechNotFound</h3>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/25 inline-block mt-2 font-semibold">
                      Freelance / Pekerja Lepas
                    </span>
                  </div>
                  <span className="text-xs font-mono text-teal-300 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                    Jul 2025 - Jun 2026
                  </span>
                </div>
                <p className="text-xs text-slate-400 mb-3 font-mono">Kalimantan Barat &bull; Gabungan &bull; Alat: Meta Business Suite & Canva</p>
                <ul className="text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                  <li>Membuat, mengelola, dan mengembangkan akun Instagram pribadi dengan fokus pada konten edukasi IT & teknologi.</li>
                  <li>Merancang semua materi visual menggunakan Canva dan menerapkan strategi <i>content planning</i> secara konsisten.</li>
                  <li>Berhasil meningkatkan followers organik dan engagement dengan konten yang informatif serta interaktif.</li>
                  <li>Melakukan analisis performa akun secara berkala melalui Instagram Insight.</li>
                </ul>
              </div>

              <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 md:p-8 hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 shadow-xl relative overflow-hidden">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-white">Social Media Designer Intern</h3>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/25 inline-block mt-2 font-semibold">
                      Magang &bull; Diskominfo Kubu Raya
                    </span>
                  </div>
                  <span className="text-xs font-mono text-teal-300 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                    Mar 2025 - Apr 2025
                  </span>
                </div>
                <p className="text-xs text-slate-400 mb-3 font-mono">Kubu Raya &bull; Di lokasi</p>
                <ul className="text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                  <li>Mendesain feed dan story Instagram untuk menyampaikan informasi publik yang menarik serta informatif.</li>
                  <li>Membantu peliputan kegiatan mingguan "Kubu Raya Sepekan" untuk publikasi berita dan dokumentasi visual.</li>
                  <li>Menyesuaikan identitas visual agar mudah dipahami audiens dan sejalan dengan komunikasi instansi.</li>
                </ul>
              </div>

              <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 md:p-8 hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 shadow-xl relative overflow-hidden">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-white">Lecturer Project Assistant & Social Media Specialist</h3>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/25 inline-block mt-2 font-semibold">
                      Paruh Waktu &bull; Universitas Muhammadiyah Pontianak
                    </span>
                  </div>
                  <span className="text-xs font-mono text-teal-300 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                    Jun 2024 - Feb 2025
                  </span>
                </div>
                <p className="text-xs text-slate-400 mb-3 font-mono">Pontianak &bull; Di lokasi &bull; Instagram @kursus.labumptk</p>
                <ul className="text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                  <li>Menyiapkan absensi peserta, mengatur jadwal kegiatan laboratorium, kursus pemrograman C++, dan menempel brosur di mading sekolah.</li>
                  <li>Mengelola konten Instagram @kursus.labumptk secara menyeluruh (feed, reels, story) untuk membangun brand kursus.</li>
                  <li>Mengelola WhatsApp Business untuk pelayanan, komunikasi, dan peningkatan responsivitas calon peserta kursus.</li>
                </ul>
              </div>

              <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 md:p-8 hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 shadow-xl relative overflow-hidden">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-white">Shopee Seller & Social Media Admin</h3>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/25 inline-block mt-2 font-semibold">
                      Pekerja Lepas / Purnawaktu &bull; Shopee & Markas Percetakan
                    </span>
                  </div>
                  <span className="text-xs font-mono text-teal-300 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                    Jul 2020 - Mar 2021
                  </span>
                </div>
                <p className="text-xs text-slate-400 mb-3 font-mono">Ngabang, Kalimantan Barat &bull; Di lokasi</p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Berpengalaman mengelola toko online menggunakan platform Shopee Seller, merawat katalog penjualan, melayani interaksi pelanggan secara responsif, serta mengelola media sosial Markas Percetakan untuk meningkatkan jangkauan bisnis lokal.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Organization Section (Tabbed Navigation) */}
        <section id="organization" className="py-24 px-6 md:px-16 border-b border-slate-800/40">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xl">04.</span> Riwayat Organisasi
            </h2>
            
            {/* Tab Buttons */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={() => setActiveTab('kuliah')}
                className={`px-6 py-3 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300 border shadow-sm ${
                  activeTab === 'kuliah'
                    ? 'bg-teal-500 text-slate-950 border-teal-500 shadow-lg shadow-teal-500/25 scale-105'
                    : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                }`}
              >
                Perguruan Tinggi
              </button>
              <button
                onClick={() => setActiveTab('sma')}
                className={`px-6 py-3 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300 border shadow-sm ${
                  activeTab === 'sma'
                    ? 'bg-teal-500 text-slate-950 border-teal-500 shadow-lg shadow-teal-500/25 scale-105'
                    : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                }`}
              >
                Sekolah Menengah Atas (SMA)
              </button>
            </div>

            {/* Tab Content */}
            <div className="space-y-6">
              
              {activeTab === 'kuliah' && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 md:p-8 hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 shadow-xl">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white">Himpunan Mahasiswa Informatika (HMIF)</h3>
                        <span className="text-xs font-mono px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/25 inline-block mt-2 font-semibold">
                          Sekretaris Himpunan (Okt 2023 - Sep 2024)
                        </span>
                      </div>
                      <span className="text-sm font-medium text-slate-400 font-mono">Universitas Muhammadiyah Pontianak</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Bertanggung jawab atas administrasi keorganisasian, pengelolaan surat-menyurat, koordinasi program kerja, serta membantu kelancaran komunikasi internal dan eksternal himpunan.
                    </p>
                  </div>

                  <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 md:p-8 hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 shadow-xl">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white">Community Service Program (KKN/KKU)</h3>
                        <span className="text-xs font-mono px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/25 inline-block mt-2 font-semibold">
                          Secretary (Jun 2024 - Agu 2024)
                        </span>
                      </div>
                      <span className="text-sm font-medium text-slate-400 font-mono">Desa Mendalok, Sungai Kunyit</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Menyusun proposal kerja, mencatat dan menyusun laporan harian/akhir secara sistematis, berkoordinasi dengan pembimbing serta pemerintah desa, bertindak sebagai moderator seminar hasil, dan mengelola administrasi program KKN.
                    </p>
                  </div>

                  <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 md:p-8 hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 shadow-xl">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white">Panitia 17 Agustus Desa Mendalok</h3>
                        <span className="text-xs font-mono px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/25 inline-block mt-2 font-semibold">
                          Secretary (Agu 2024)
                        </span>
                      </div>
                      <span className="text-sm font-medium text-slate-400 font-mono">Sungai Kunyit, Kalimantan Barat</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Berkoordinasi dengan perangkat desa dalam penyusunan proposal kegiatan peringatan 17 Agustus, mengelola administrasi surat-menyurat, serta mendokumentasikan agenda laporan kegiatan panitia.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'sma' && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 md:p-8 hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 shadow-xl">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white">Palang Merah Remaja (PMR)</h3>
                        <span className="text-xs font-mono px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/25 inline-block mt-2 font-semibold">
                          Ketua Unit Umum & Ketua Diklat
                        </span>
                      </div>
                      <span className="text-sm font-medium text-slate-400 font-mono">SMA Negeri 1 Ngabang</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Memimpin operasional unit umum serta merancang dan mengepalai program pendidikan dan pelatihan (diklat) anggota baru untuk membangun kedisiplinan dan kesiapsiagaan.
                    </p>
                  </div>

                  <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 md:p-8 hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 shadow-xl">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white">Organisasi Siswa Intra Sekolah (OSIS)</h3>
                        <span className="text-xs font-mono px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/25 inline-block mt-2 font-semibold">
                          Sekretaris
                        </span>
                      </div>
                      <span className="text-sm font-medium text-slate-400 font-mono">SMA Negeri 1 Ngabang</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Mengelola administrasi kesekretariatan tingkat sekolah, mencatat hasil rapat koordinasi, serta mendukung pelaksanaan berbagai kegiatan kesiswaan.
                    </p>
                  </div>

                  <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 md:p-8 hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 shadow-xl">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white">Rohani Islam (Rohis)</h3>
                        <span className="text-xs font-mono px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/25 inline-block mt-2 font-semibold">
                          Bendahara
                        </span>
                      </div>
                      <span className="text-sm font-medium text-slate-400 font-mono">SMA Negeri 1 Ngabang</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Mengelola pencatatan keuangan organisasi, menyusun laporan anggaran kegiatan kerohanian, serta memastikan transparansi dana kas berjalan dengan baik.
                    </p>
                  </div>
                </div>
              )}

            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-6 md:px-16 bg-slate-900/30 border-b border-slate-800/40">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-10 flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xl">05.</span> Keahlian & Teknologi
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              
              <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-teal-500/10 text-teal-400 border border-teal-500/25 shadow-sm">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Hard Skills</h3>
                    <p className="text-xs text-slate-400">Keahlian Teknis & Pemrograman</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {['PHP Native', 'Laravel', 'React & Vite', 'Tailwind CSS', 'Bootstrap', 'JavaScript (ES6+)', 'MySQL / Database', 'Figma UI/UX', 'Canva Design', 'Git & GitHub', 'Meta Business Suite', 'Instagram Ads'].map((skill, index) => (
                    <span key={index} className="px-3.5 py-2 rounded-xl bg-slate-950 text-slate-200 text-xs font-semibold border border-slate-800/80 hover:border-teal-400 hover:text-teal-300 hover:bg-teal-500/10 hover:scale-105 transition-all duration-200 flex items-center gap-1.5 shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 hover:border-teal-500/50 hover:-translate-y-1 transition-all duration-300 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-teal-500/10 text-teal-400 border border-teal-500/25 shadow-sm">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Soft Skills</h3>
                    <p className="text-xs text-slate-400">Kemampuan Interpersonal & Organisasi</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {['Komunikasi Efektif', 'Kerja Sama Tim', 'Koordinasi & Organisasi', 'Problem Solving', 'Manajemen Waktu', 'Tanggung Jawab', 'Social Media Marketing', 'Microsoft Word'].map((skill, index) => (
                    <span key={index} className="px-3.5 py-2 rounded-xl bg-slate-950 text-slate-200 text-xs font-semibold border border-slate-800/80 hover:border-teal-400 hover:text-teal-300 hover:bg-teal-500/10 hover:scale-105 transition-all duration-200 flex items-center gap-1.5 shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-6 md:px-16 border-b border-slate-800/40">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-10 flex items-center gap-3">
              <span className="text-teal-400 font-mono text-xl">06.</span> Proyek Pilihan
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 flex flex-col justify-between hover:border-teal-500/50 hover:-translate-y-1.5 transition-all duration-300 shadow-xl">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Sistem Pendukung Keputusan</h3>
                  <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                    Aplikasi web untuk manajemen dan perangkingan data menggunakan metode analitik (seperti AHP/SAW) untuk membantu pengambilan keputusan secara akurat.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-bold font-mono text-teal-400">
                  <span className="px-3 py-1 rounded-xl bg-teal-500/10 border border-teal-500/25">PHP</span>
                  <span className="px-3 py-1 rounded-xl bg-teal-500/10 border border-teal-500/25">Laravel</span>
                  <span className="px-3 py-1 rounded-xl bg-teal-500/10 border border-teal-500/25">Bootstrap</span>
                </div>
              </div>

              <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 flex flex-col justify-between hover:border-teal-500/50 hover:-translate-y-1.5 transition-all duration-300 shadow-xl">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Web Portofolio Modern</h3>
                  <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                    Platform web interaktif yang menampilkan profil keahlian dan riwayat proyek dengan performa tinggi menggunakan React dan Tailwind CSS.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-bold font-mono text-teal-400">
                  <span className="px-3 py-1 rounded-xl bg-teal-500/10 border border-teal-500/25">React</span>
                  <span className="px-3 py-1 rounded-xl bg-teal-500/10 border border-teal-500/25">Tailwind CSS</span>
                  <span className="px-3 py-1 rounded-xl bg-teal-500/10 border border-teal-500/25">Vite</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 md:px-16 text-left bg-slate-900/30">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Mari Terhubung!</h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Punya proyek, kolaborasi, atau sekadar ingin berdiskusi? Jangan ragu untuk mengirimkan pesan melalui email atau terhubung dengan saya.
            </p>
            <a href="mailto:emailmu@example.com" className="inline-block px-8 py-4 rounded-xl bg-teal-500 text-slate-950 font-bold hover:bg-teal-400 transition-all duration-300 shadow-lg shadow-teal-500/25 hover:-translate-y-1 hover:scale-[1.02]">
              Kirim Email
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-6 md:px-16 text-center md:text-left text-xs text-slate-500 border-t border-slate-800 mt-auto bg-slate-950">
          <p>&copy; 2026 Ya' Muhammad Nazar. Built with React, Tailwind CSS & Deployed on Vercel.</p>
        </footer>

      </main>

    </div>
  );
}