"use client";

import React from "react";
import Image from "next/image";
import { GraduationCap, Award, MapPin, Briefcase, FileText, KeyRound, Building, Layers } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  return (
    <section
      id="about"
      className="relative py-28 pb-40 bg-gradient-to-b from-white via-[#F8FAFC] to-[#F0F9FF]/50 dark:from-zinc-900 dark:via-zinc-950 dark:to-[#09151e] overflow-hidden"
    >
      {/* Premium Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] -z-10" />

      {/* Decorative Gradient Glows */}
      <div className="absolute top-[20%] left-[-15%] w-[450px] h-[450px] rounded-full bg-gradient-to-br from-[#5BC0BE]/15 to-[#3A506B]/15 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-[#3A506B]/15 to-[#F4A261]/15 blur-3xl -z-10 pointer-events-none" />

      {/* Modern Edge Shape - Left Margin (Tilted Dashed Diamond/Square) */}
      <motion.div
        animate={{ rotate: 360, y: [0, 10, 0] }}
        transition={{ rotate: { duration: 25, repeat: Infinity, ease: "linear" }, y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute left-4 top-1/3 text-[#5BC0BE]/20 dark:text-[#5BC0BE]/10 w-24 h-24 pointer-events-none -z-10 hidden lg:block"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <rect x="15" y="15" width="70" height="70" rx="12" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 6" />
        </svg>
      </motion.div>

      {/* Modern Edge Shape - Right Margin (Concentric Rings) */}
      <motion.div
        animate={{ scale: [1, 1.05, 1], y: [0, -12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-6 top-1/2 text-[#3A506B]/20 dark:text-[#3A506B]/10 w-28 h-28 pointer-events-none -z-10 hidden lg:block"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" />
          <circle cx="50" cy="50" r="24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="50" cy="50" r="8" stroke="currentColor" strokeWidth="3" />
        </svg>
      </motion.div>

      {/* Background SVG Curve Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none -z-10 opacity-50 dark:opacity-30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M 1500,100 C 1200,300 900,100 600,400 C 300,700 400,200 -100,500"
          stroke="url(#about-line-grad)"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <defs>
          <linearGradient id="about-line-grad" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5BC0BE" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#3A506B" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#F4A261" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>

      {/* Floating dot patterns */}
      <div className="absolute top-12 right-[12%] opacity-35 dark:opacity-15 pointer-events-none -z-10">
        <svg width="80" height="80" fill="currentColor" className="text-[#3A506B]">
          <pattern id="about-dot-pattern" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" />
          </pattern>
          <rect width="80" height="80" fill="url(#about-dot-pattern)" />
        </svg>
      </div>

      {/* Floating Outline Shape - Admin File */}
      <motion.div
        animate={{ y: [0, 15, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-[8%] text-[#3A506B]/15 dark:text-[#3A506B]/10 w-16 h-16 pointer-events-none -z-10 hidden md:block"
      >
        <FileText strokeWidth={1} className="w-full h-full" />
      </motion.div>

      {/* Floating Outline Shape - Key Round */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-[8%] text-[#5BC0BE]/20 dark:text-[#5BC0BE]/10 w-16 h-16 pointer-events-none -z-10 hidden md:block"
      >
        <KeyRound strokeWidth={1} className="w-full h-full" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        {/* Section Header */}
        <div className="mb-16 text-center lg:text-left">
          <span className="text-xs font-black tracking-widest text-[#5BC0BE] uppercase mb-3 block">
            Perjalanan Karir
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] dark:text-zinc-50 tracking-tight leading-none">
            Tentang Saya & Ringkasan Karir
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-[#5BC0BE] to-[#3A506B] rounded-full mt-4 mx-auto lg:mx-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Image Column */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-first">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-[340px] md:max-w-[380px] aspect-[380/480] group"
            >
              {/* Floating Decorative Backdrop */}
              <motion.div
                animate={{ rotate: [0, -6, 6, 0], scale: [1, 0.98, 1.02, 1] }}
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-2 rounded-[34px] bg-gradient-to-tr from-[#3A506B] via-[#5BC0BE] to-[#F4A261] opacity-45 blur-md -z-10 group-hover:opacity-65 transition-opacity duration-500"
              />
              
              <div className="relative w-full h-full rounded-[28px] overflow-hidden shadow-xl bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-800 z-10">
                <Image
                  src="/hendrik-2.svg"
                  alt="Hendrik Prasetya About Photo 2"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-w-[380px]) 100vw, 380px"
                />
              </div>

              {/* Floating Property Managed Badge (About Section) */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -left-6 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-gray-200/50 dark:border-zinc-800 p-3.5 rounded-2xl shadow-xl shadow-[#3A506B]/10 z-20 hidden sm:flex items-center gap-3 hover:scale-105 transition-transform"
              >
                <div className="w-9 h-9 rounded-xl bg-[#3A506B]/10 flex items-center justify-center text-[#3A506B] dark:text-[#5BC0BE] shrink-0">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#6B7280] dark:text-zinc-400 leading-none uppercase tracking-wider">Properti</p>
                  <p className="text-xs font-black text-[#3A506B] dark:text-white mt-1">5 Aktif Dikelola</p>
                </div>
              </motion.div>

              {/* Floating Units Managed Badge (About Section) */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-6 -right-6 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-gray-200/50 dark:border-zinc-800 p-3.5 rounded-2xl shadow-xl shadow-[#5BC0BE]/10 z-20 hidden sm:flex items-center gap-3 hover:scale-105 transition-transform"
              >
                <div className="w-9 h-9 rounded-xl bg-[#5BC0BE]/15 flex items-center justify-center text-[#5BC0BE] shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#6B7280] dark:text-zinc-400 leading-none uppercase tracking-wider">Unit</p>
                  <p className="text-xs font-black text-[#3A506B] dark:text-white mt-1">110+ Hunian</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Text Content Column */}
          <div className="lg:col-span-7 flex flex-col justify-center order-2">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.p 
                variants={itemVariants}
                className="text-[#6B7280] dark:text-zinc-400 leading-relaxed mb-8 text-base sm:text-lg font-medium"
              >
                Saya adalah seorang profesional yang aktif memadukan latar belakang di bidang Administrasi Perkantoran, Ilmu Komunikasi, dan Manajemen Operasional Properti. Melalui perpaduan keterampilan administratif yang terstruktur, kompetensi komunikasi interpersonal yang kuat, serta pengalaman mengelola operasional harian properti, saya berkomitmen untuk mendukung efisiensi kerja tim dan memastikan pelayanan prima yang berorientasi pada kepuasan pelanggan.
              </motion.p>

              {/* Education and details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {/* UT */}
                <motion.div 
                  variants={itemVariants}
                  className="flex gap-4 p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 shadow-sm hover:shadow-md hover:border-[#5BC0BE]/30 dark:hover:border-[#5BC0BE]/20 hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#5BC0BE]/10 flex items-center justify-center text-[#5BC0BE] shrink-0 group-hover:scale-110 transition-transform">
                    <GraduationCap className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#3A506B] dark:text-zinc-100 text-sm leading-snug">
                      Universitas Terbuka
                    </h3>
                    <p className="text-xs text-[#6B7280] dark:text-zinc-400 mt-1 font-semibold">
                      S1 Ilmu Komunikasi
                    </p>
                    <p className="text-[10px] text-[#9CA3AF] dark:text-zinc-500 mt-1.5 font-bold uppercase tracking-wider">
                      2024 - Sekarang | IPK 3.44
                    </p>
                  </div>
                </motion.div>

                {/* SMK */}
                <motion.div 
                  variants={itemVariants}
                  className="flex gap-4 p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 shadow-sm hover:shadow-md hover:border-[#5BC0BE]/30 dark:hover:border-[#5BC0BE]/20 hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#5BC0BE]/10 flex items-center justify-center text-[#5BC0BE] shrink-0 group-hover:scale-110 transition-transform">
                    <GraduationCap className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#3A506B] dark:text-zinc-100 text-sm leading-snug">
                      SMK Yasidik Parakansalak
                    </h3>
                    <p className="text-xs text-[#6B7280] dark:text-zinc-400 mt-1 font-semibold">
                      Otomatisasi & Tata Kelola Perkantoran (OTKP)
                    </p>
                    <p className="text-[10px] text-[#9CA3AF] dark:text-zinc-500 mt-1.5 font-bold uppercase tracking-wider">
                      2020 - 2023
                    </p>
                  </div>
                </motion.div>

                {/* Certification */}
                <motion.div 
                  variants={itemVariants}
                  className="flex gap-4 p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 shadow-sm hover:shadow-md hover:border-[#F4A261]/30 dark:hover:border-[#F4A261]/20 hover:-translate-y-1 transition-all duration-300 sm:col-span-2 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#F4A261]/10 flex items-center justify-center text-[#F4A261] shrink-0 group-hover:scale-110 transition-transform">
                    <Award className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#3A506B] dark:text-zinc-100 text-sm leading-snug">
                      Sertifikasi Staf FO & HK
                    </h3>
                    <p className="text-xs text-[#6B7280] dark:text-zinc-400 mt-1 font-semibold">
                      PT Behomy Solusi Property • Agustus 2025
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Extra Meta Cards */}
              <motion.div 
                variants={itemVariants}
                className="flex flex-wrap gap-x-8 gap-y-4 pt-4 border-t border-gray-100 dark:border-zinc-800/80"
              >
                <div className="flex items-center gap-2.5 text-sm text-[#6B7280] dark:text-zinc-400 font-bold hover:text-[#5BC0BE] transition-colors">
                  <MapPin className="w-4.5 h-4.5 text-[#5BC0BE]" />
                  Bogor, Indonesia
                </div>
                <div className="flex items-center gap-2.5 text-sm text-[#6B7280] dark:text-zinc-400 font-bold hover:text-[#5BC0BE] transition-colors">
                  <Briefcase className="w-4.5 h-4.5 text-[#5BC0BE]" />
                  PT Behomy Solusi Property
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Wave Dividers at the Bottom of About (Lengkungan Pembatas Halaman Premium & Berwarna Multi-Layer) */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-[0] pointer-events-none select-none z-20">
        {/* Layer 1: Teal-Blue Gradient Wave (Deep Background) */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[60px] md:h-[95px] opacity-25 dark:opacity-30">
          <path
            d="M0,32 C240,70 480,100 720,100 C960,100 1200,70 1440,32 L1440,120 L0,120 Z"
            fill="url(#about-bottom-grad-1)"
          />
        </svg>
        {/* Layer 2: Peach-Teal Gradient Wave (Middle Accent) */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[50px] md:h-[80px] -mt-[45px] md:-mt-[70px] opacity-20 dark:opacity-25">
          <path
            d="M0,45 C200,75 440,95 720,95 C1000,95 1240,75 1440,45 L1440,120 L0,120 Z"
            fill="url(#about-bottom-grad-2)"
          />
        </svg>
        {/* Layer 3: Solid Wave blending into next (Experience) section */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[70px] -mt-[35px] md:-mt-[60px] text-[#F0F9FF]/50 dark:text-[#09151e] fill-current">
          <path d="M0,32 C240,70 480,100 720,100 C960,100 1200,70 1440,32 L1440,120 L0,120 Z"></path>
        </svg>

        {/* Linear Gradients definitions */}
        <svg width="0" height="0" className="absolute">
          <defs>
            <linearGradient id="about-bottom-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5BC0BE" />
              <stop offset="100%" stopColor="#3A506B" />
            </linearGradient>
            <linearGradient id="about-bottom-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F4A261" />
              <stop offset="100%" stopColor="#5BC0BE" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
