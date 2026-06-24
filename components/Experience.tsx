"use client";

import React from "react";
import { Calendar, Briefcase, ChevronRight, Building, Award } from "lucide-react";
import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      role: "Assistant Property Manager",
      company: "PT Behomy Solusi Property",
      period: "Sept 2025 – Present",
      color: "border-l-4 border-l-[#5BC0BE]",
      hoverClass: "hover:shadow-[#5BC0BE]/15 hover:border-[#5BC0BE]/40 dark:hover:border-[#5BC0BE]/30",
      points: [
        "Mendukung manajemen operasional harian di 5 properti hospitality.",
        "Mengawasi operasional untuk 94 kamar sewa harian dan 18 kamar sewa bulanan.",
        "Mengoordinasikan dan mengawasi 17 staf operasional di divisi Front Office, Housekeeping, dan operasional properti.",
        "Menjaga performa tingkat hunian (occupancy rate) mingguan di atas 85% untuk unit hybrid.",
        "Mengelola kegiatan pengadaan barang (procurement), kontrol inventaris, dan administrasi aset properti.",
        "Mengoperasikan aktivitas pemasaran dan penyewaan untuk 18 unit apartemen.",
        "Mengoordinasikan kegiatan pemeliharaan (maintenance) untuk memastikan kesiapan operasional properti harian."
      ]
    },
    {
      role: "Front Office / Receptionist",
      company: "Behomy Cibinong Suite",
      period: "Jan 2024 – Aug 2025",
      color: "border-l-4 border-l-[#3A506B]",
      hoverClass: "hover:shadow-[#3A506B]/15 hover:border-[#3A506B]/40 dark:hover:border-[#3A506B]/30",
      points: [
        "Melayani lebih dari 30 tamu setiap hari terkait reservasi, check-in, check-out, dan menjawab pertanyaan tamu.",
        "Mengelola transaksi reservasi dan check-in harian dengan akurasi operasional tinggi.",
        "Berkontribusi menjaga rating kepuasan properti di kisaran 4.5–4.6 bintang di platform OTA utama.",
        "Mengelola data tamu, dokumentasi reservasi, dan laporan administratif menggunakan Property Management System (PMS).",
        "Mengoordinasikan permintaan tamu dengan tim housekeeping dan operasional untuk pelayanan maksimal."
      ]
    },
    {
      role: "Staf Housekeeping",
      company: "Behomy Cibinong Suite",
      period: "Jan 2024 – Dec 2024",
      color: "border-l-4 border-l-gray-400",
      hoverClass: "hover:shadow-gray-400/15 hover:border-gray-400/40 dark:hover:border-zinc-700/50",
      points: [
        "Menjaga kebersihan kamar tamu dan area publik sesuai standar pelayanan hospitality.",
        "Mempersiapkan kamar, amenities, dan fasilitas untuk memastikan kesiapan hunian bagi tamu.",
        "Melakukan inspeksi kamar secara berkala dan melaporkan kendala pemeliharaan jika diperlukan.",
        "Mendukung kenyamanan tamu secara keseluruhan melalui pemeliharaan kebersihan yang konsisten."
      ]
    },
    {
      role: "Boarding House Caretaker",
      company: "Behomy Cibinong Suite",
      period: "Jul 2023 – Dec 2023",
      color: "border-l-4 border-l-[#F4A261]",
      hoverClass: "hover:shadow-[#F4A261]/15 hover:border-[#F4A261]/40 dark:hover:border-[#F4A261]/30",
      points: [
        "Mengelola operasional harian properti rumah kos dengan kapasitas 7 kamar.",
        "Menjaga tingkat hunian sekitar 60% melalui layanan bantuan penghuni dan pengawasan operasional.",
        "Menangani proses onboarding penghuni kos, mulai dari check-in hingga check-out.",
        "Mengoordinasikan permintaan pemeliharaan kamar dan memastikan kenyamanan para penghuni kos."
      ]
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  return (
    <section 
      id="experience" 
      className="relative py-28 pb-40 bg-gradient-to-b from-[#F0F9FF]/50 via-[#F8FAFC] to-[#F1F5F9]/50 dark:from-[#09151e] dark:via-zinc-950 dark:to-[#071317] border-b border-gray-100 dark:border-zinc-900/60 overflow-hidden"
    >
      {/* Decorative Gradient Glows (Lebih Hidup & Modern) */}
      <div className="absolute top-[30%] right-[-10%] w-[400px] h-[400px] rounded-full bg-gradient-to-br from-[#3A506B]/15 to-[#5BC0BE]/15 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-5%] w-[350px] h-[350px] rounded-full bg-gradient-to-tr from-[#5BC0BE]/15 to-[#F4A261]/15 blur-3xl -z-10 pointer-events-none" />

      {/* Modern Edge Shape - Left Margin (Rotating Outline Hexagon) */}
      <motion.div
        animate={{ rotate: -360, y: [0, -10, 0] }}
        transition={{ rotate: { duration: 28, repeat: Infinity, ease: "linear" }, y: { duration: 6.5, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute left-6 top-1/4 text-[#3A506B]/15 dark:text-[#3A506B]/10 w-20 h-20 pointer-events-none -z-10 hidden lg:block"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" stroke="currentColor" strokeWidth="2.5" strokeDasharray="4 4" />
        </svg>
      </motion.div>

      {/* Modern Edge Shape - Right Margin (Diagonal Dashed Accents) */}
      <motion.div
        animate={{ x: [0, 8, 0], y: [0, 8, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-8 top-1/3 text-[#5BC0BE]/20 dark:text-[#5BC0BE]/10 w-24 h-24 pointer-events-none -z-10 hidden lg:block"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full" stroke="currentColor" strokeWidth="2">
          <line x1="10" y1="10" x2="90" y2="90" strokeDasharray="6 6" />
          <line x1="30" y1="10" x2="90" y2="70" strokeDasharray="6 6" />
          <line x1="10" y1="30" x2="70" y2="90" strokeDasharray="6 6" />
        </svg>
      </motion.div>

      {/* Decorative grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] -z-10" />

      {/* Dotted shapes */}
      <div className="absolute top-1/3 left-10 opacity-30 dark:opacity-15 pointer-events-none -z-10">
        <svg width="100" height="80" fill="currentColor" className="text-[#3A506B]">
          <pattern id="exp-dot-pattern" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" />
          </pattern>
          <rect width="100" height="80" fill="url(#exp-dot-pattern)" />
        </svg>
      </div>

      {/* Floating property shape */}
      <motion.div
        animate={{ y: [0, -15, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-[12%] text-[#3A506B]/15 dark:text-[#3A506B]/10 w-16 h-16 pointer-events-none -z-10 hidden md:block"
      >
        <Building strokeWidth={1} className="w-full h-full" />
      </motion.div>

      {/* Floating award shape */}
      <motion.div
        animate={{ y: [0, 15, 0], scale: [1, 0.95, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-[12%] text-[#F4A261]/20 dark:text-[#F4A261]/10 w-14 h-14 pointer-events-none -z-10 hidden md:block"
      >
        <Award strokeWidth={1} className="w-full h-full" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        {/* Header */}
        <div className="text-center md:text-left mb-16">
          <span className="text-xs font-black tracking-widest text-[#5BC0BE] uppercase mb-3 block">
            Riwayat Pekerjaan
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] dark:text-zinc-50 tracking-tight leading-none">
            Pengalaman Kerja
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-[#5BC0BE] to-[#3A506B] rounded-full mt-4 mx-auto md:mx-0" />
          <p className="text-sm text-[#6B7280] dark:text-zinc-400 mt-5 max-w-xl font-medium leading-relaxed">
            Catatan komprehensif mengenai kontribusi profesional saya di bidang pelayanan, administrasi, dan manajemen operasional.
          </p>
        </div>

        {/* Responsive Grid/Carousel Container */}
        {/* Mobile: scrollable slider | Desktop: grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 md:gap-8 scrollbar-none"
        >
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className={`shrink-0 w-[85vw] sm:w-[500px] md:w-auto snap-center flex flex-col bg-white dark:bg-zinc-900/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-150 dark:border-zinc-800 ${exp.color} ${exp.hoverClass} p-6 md:p-8 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300`}
            >
              {/* Header */}
              <div className="flex justify-between items-start gap-4 mb-4">
                <div>
                  <h3 className="font-extrabold text-lg sm:text-xl text-[#3A506B] dark:text-zinc-100 leading-snug">
                    {exp.role}
                  </h3>
                  <p className="text-xs font-bold text-[#5BC0BE] mt-1.5 flex items-center gap-1.5 uppercase tracking-wider">
                    <Briefcase className="w-4 h-4" />
                    {exp.company}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#6B7280] dark:text-zinc-400 bg-gray-50 dark:bg-zinc-800 px-3 py-1.5 rounded-full whitespace-nowrap uppercase tracking-wider border border-gray-100 dark:border-zinc-850">
                  <Calendar className="w-3.5 h-3.5" />
                  {exp.period}
                </span>
              </div>

              {/* Bullet Points */}
              <ul className="space-y-3 mt-4 flex-1">
                {exp.points.map((pt, pIdx) => (
                  <li key={pIdx} className="flex gap-2.5 items-start text-xs sm:text-sm text-[#6B7280] dark:text-zinc-400 leading-relaxed font-medium">
                    <ChevronRight className="w-4 h-4 text-[#5BC0BE] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile Swipe Hint */}
        <div className="flex justify-center items-center gap-2 mt-4 md:hidden text-xs text-[#9CA3AF] dark:text-zinc-500 font-bold uppercase tracking-wider">
          <span>Geser kiri untuk melihat lainnya</span>
          <span className="animate-bounce-horizontal">→</span>
        </div>
      </div>

      {/* Wave Dividers at the Bottom (Lengkungan Pembatas Halaman Premium & Berwarna Multi-Layer) */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-[0] pointer-events-none select-none z-20">
        {/* Layer 1: Teal-Blue Gradient Wave (Deep Background) */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[60px] md:h-[95px] opacity-25 dark:opacity-30">
          <path
            d="M0,0 C240,40 480,80 720,80 C960,80 1200,40 1440,0 L1440,120 L0,120 Z"
            fill="url(#exp-bottom-grad-1)"
          />
        </svg>
        {/* Layer 2: Blue-Peach Gradient Wave (Middle Accent - slightly shifted) */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[50px] md:h-[80px] -mt-[45px] md:-mt-[70px] opacity-20 dark:opacity-25">
          <path
            d="M0,15 C200,55 400,95 720,55 C1040,15 1240,55 1440,15 L1440,120 L0,120 Z"
            fill="url(#exp-bottom-grad-2)"
          />
        </svg>
        {/* Layer 3: Solid Wave blending into next (Skills) section */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[70px] -mt-[35px] md:-mt-[60px] text-[#F1F5F9] dark:text-[#0b0b0b] fill-current">
          <path d="M0,0 C240,40 480,80 720,80 C960,80 1200,40 1440,0 L1440,120 L0,120 Z"></path>
        </svg>

        {/* Linear Gradients definitions */}
        <svg width="0" height="0" className="absolute">
          <defs>
            <linearGradient id="exp-bottom-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5BC0BE" />
              <stop offset="100%" stopColor="#3A506B" />
            </linearGradient>
            <linearGradient id="exp-bottom-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3A506B" />
              <stop offset="50%" stopColor="#F4A261" />
              <stop offset="100%" stopColor="#5BC0BE" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
