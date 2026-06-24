"use client";

import React from "react";
import { Building2, Laptop, Award, Cpu, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Skills() {
  const skillCategories = [
    {
      title: "Operasional & Pelayanan (Hospitality)",
      description: "Pengelolaan operasional properti, kenyamanan tamu, serta optimalisasi hunian sewa harian dan bulanan.",
      icon: <Building2 className="w-6 h-6 text-[#5BC0BE]" />,
      colorClass: "bg-[#5BC0BE]/5 border-t-4 border-t-[#5BC0BE]",
      hoverClass: "hover:border-[#5BC0BE]/50 hover:shadow-[#5BC0BE]/10 dark:hover:shadow-[#5BC0BE]/5",
      skills: [
        "Operasional Properti",
        "Manajemen Okupansi",
        "Hubungan Pelanggan",
        "Inspeksi Properti",
        "Akuisisi Penyewa",
        "Manajemen Vendor"
      ]
    },
    {
      title: "Administrasi & Teknologi",
      description: "Pencatatan tugas administratif secara terstruktur, manajemen aset, pengadaan, dan penguasaan perangkat lunak kantor.",
      icon: <Laptop className="w-6 h-6 text-[#3A506B]" />,
      colorClass: "bg-[#3A506B]/5 border-t-4 border-t-[#3A506B]",
      hoverClass: "hover:border-[#3A506B]/50 hover:shadow-[#3A506B]/10 dark:hover:shadow-[#3A506B]/5",
      skills: [
        "Sistem PMS (Property Management)",
        "Microsoft Excel",
        "Microsoft Word",
        "Google Workspace",
        "Administrasi Aset",
        "Pengadaan & Inventarisasi"
      ]
    },
    {
      title: "Keahlian Profesional & Interpersonal",
      description: "Komunikasi efektif antar-pribadi, kepemimpinan tim, serta kemampuan pemecahan masalah (problem solving).",
      icon: <Award className="w-6 h-6 text-[#F4A261]" />,
      colorClass: "bg-[#F4A261]/5 border-t-4 border-t-[#F4A261]",
      hoverClass: "hover:border-[#F4A261]/50 hover:shadow-[#F4A261]/10 dark:hover:shadow-[#F4A261]/5",
      skills: [
        "Koordinasi Tim",
        "Pelayanan Pelanggan",
        "Pemecahan Masalah",
        "Komunikasi Efektif",
        "Manajemen Prospek (Lead)",
        "Penyewaan & Pemasaran"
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
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  return (
    <section 
      id="skills" 
      className="relative py-28 pb-40 bg-gradient-to-b from-[#F1F5F9] via-[#F8FAFC] to-[#FAFAFA] dark:from-[#0b0b0b] dark:via-zinc-950 dark:to-[#091118] overflow-hidden"
    >
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_100%,#000_70%,transparent_100%)] -z-10" />

      {/* Decorative Gradient Glows (Lebih Hidup & Modern) */}
      <div className="absolute bottom-[20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-[#5BC0BE]/15 to-[#3A506B]/15 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-gradient-to-br from-[#F4A261]/15 to-[#5BC0BE]/15 blur-3xl -z-10 pointer-events-none" />

      {/* Modern Edge Shape - Left Margin (Concentric Double Circle) */}
      <motion.div
        animate={{ scale: [0.95, 1.05, 0.95], y: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-6 top-1/3 text-[#5BC0BE]/20 dark:text-[#5BC0BE]/10 w-24 h-24 pointer-events-none -z-10 hidden lg:block"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </motion.div>

      {/* Modern Edge Shape - Right Margin (Rotating Outline Triangle) */}
      <motion.div
        animate={{ rotate: 360, y: [0, -10, 0] }}
        transition={{ rotate: { duration: 30, repeat: Infinity, ease: "linear" }, y: { duration: 7, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute right-6 top-1/4 text-[#F4A261]/25 dark:text-[#F4A261]/10 w-20 h-20 pointer-events-none -z-10 hidden lg:block"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <polygon points="50,15 90,85 10,85" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        </svg>
      </motion.div>

      {/* Dotted Patterns */}
      <div className="absolute top-1/4 right-[15%] opacity-30 dark:opacity-15 pointer-events-none -z-10">
        <svg width="80" height="80" fill="currentColor" className="text-[#5BC0BE]">
          <pattern id="skills-dot-pattern" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.5" />
          </pattern>
          <rect width="80" height="80" fill="url(#skills-dot-pattern)" />
        </svg>
      </div>

      {/* Floating Outline Shape - Admin Computer Core */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-[8%] text-[#3A506B]/15 dark:text-[#3A506B]/10 w-16 h-16 pointer-events-none -z-10 hidden md:block"
      >
        <Cpu strokeWidth={1} className="w-full h-full" />
      </motion.div>

      {/* Floating Outline Shape - Shield Checked */}
      <motion.div
        animate={{ y: [0, 15, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-[12%] text-[#5BC0BE]/20 dark:text-[#5BC0BE]/10 w-14 h-14 pointer-events-none -z-10 hidden md:block"
      >
        <ShieldCheck strokeWidth={1} className="w-full h-full" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-black tracking-widest text-[#5BC0BE] uppercase mb-3 block">
            Kemampuan & Keahlian
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] dark:text-zinc-50 tracking-tight leading-none">
            Keahlian Utama & Kompetensi
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-[#5BC0BE] to-[#3A506B] rounded-full mt-4 mx-auto" />
          <p className="text-sm text-[#6B7280] dark:text-zinc-400 mt-5 max-w-xl mx-auto font-medium leading-relaxed">
            Rincian mengenai kompetensi profesional, kecakapan administratif, kemampuan komunikasi, dan keahlian operasional saya.
          </p>
        </div>

        {/* Skill Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className={`p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-800/40 border border-gray-150 dark:border-zinc-800 shadow-sm flex flex-col ${cat.colorClass} ${cat.hoverClass} hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 group`}
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-white dark:bg-zinc-850 flex items-center justify-center shadow-sm shrink-0 border border-gray-100 dark:border-zinc-800 group-hover:scale-105 transition-transform duration-300">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-extrabold text-[#3A506B] dark:text-zinc-150 leading-tight">
                    {cat.title}
                  </h3>
                </div>
              </div>

              <p className="text-xs font-medium text-[#6B7280] dark:text-zinc-400 mb-6 leading-relaxed">
                {cat.description}
              </p>

              {/* Skills Badges */}
              <div className="flex flex-wrap gap-2.5 mt-auto">
                {cat.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="inline-flex items-center text-xs font-bold px-3 py-1.5 rounded-lg bg-gray-50 text-[#3A506B] border border-gray-100 dark:bg-zinc-900/60 dark:text-zinc-300 dark:border-zinc-800 hover:border-[#5BC0BE] hover:text-[#5BC0BE] dark:hover:text-[#5BC0BE] hover:scale-105 transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Wave Dividers at the Bottom (Lengkungan Pembatas Halaman Premium & Berwarna Multi-Layer) */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-[0] pointer-events-none select-none z-20">
        {/* Layer 1: Peach-Blue Gradient Wave (Deep Background) */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[60px] md:h-[95px] opacity-25 dark:opacity-30">
          <path
            d="M0,32C120,42.7,360,64,600,64C840,64,1080,42.7,1320,32C1380,26.7,1440,21.3,1440,21.3L1440,120L0,120Z"
            fill="url(#skills-bottom-grad-1)"
          />
        </svg>
        {/* Layer 2: Teal-Blue Gradient Wave (Middle Accent) */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[50px] md:h-[80px] -mt-[45px] md:-mt-[70px] opacity-20 dark:opacity-25">
          <path
            d="M0,45C180,55,420,35,660,55C900,75,1140,55,1320,45C1380,42,1440,38,1440,38L1440,120L0,120Z"
            fill="url(#skills-bottom-grad-2)"
          />
        </svg>
        {/* Layer 3: Solid Wave blending into next (Education) section */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[70px] -mt-[35px] md:-mt-[60px] text-[#FAFAFA] dark:text-[#0b0b0b] fill-current">
          <path d="M0,32C120,42.7,360,64,600,64C840,64,1080,42.7,1320,32C1380,26.7,1440,21.3,1440,21.3L1440,120L0,120Z"></path>
        </svg>

        {/* Linear Gradients definitions */}
        <svg width="0" height="0" className="absolute">
          <defs>
            <linearGradient id="skills-bottom-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F4A261" />
              <stop offset="50%" stopColor="#3A506B" />
              <stop offset="100%" stopColor="#5BC0BE" />
            </linearGradient>
            <linearGradient id="skills-bottom-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5BC0BE" />
              <stop offset="100%" stopColor="#3A506B" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
